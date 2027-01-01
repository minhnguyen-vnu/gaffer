// The league of every table of friends. Each evening the server plays one round with the teams as the managers have left them, and a new month begins from nothing. Two managers can also meet whenever they like; that does not count for the league.
const allOrNothing = require('./together'), Refusal = require('./refusal'), { keepTeam } = require('./facts');
const HOUR = 13, DAY = 864e5, FRIENDLIES = 10, SHOWN = 8, KEPT = 95; // the evening in UTC: 20:00 in Vietnam; friendly matches of one manager in 24 hours; last matches on the page; days a match is kept
/** The evening that has come last, as the day in UTC: '2027-01-05'. */
const nightOf = now => new Date(now - HOUR * 36e5).toISOString().slice(0, 10);
const nextAt = now => new Date(Date.parse(`${nightOf(now)}T00:00:00Z`) + DAY + HOUR * 36e5).toISOString();
/** Who meets whom on this evening: everybody meets everybody in turn. With an odd number one of them rests. */
function pairsOf(ids, night) {
  const l = ids.length % 2 ? [...ids, null] : [...ids], n = l.length - 1, turn = Math.round(Date.parse(`${night}T00:00:00Z`) / DAY);
  if (n < 1) return [];
  const rest = l.slice(1), k = turn % n, ring = [l[0], ...rest.slice(k), ...rest.slice(0, k)];
  return Array.from({ length: l.length / 2 }, (_, i) => [ring[i], ring[n - i]]).filter(p => !p.includes(null)).map(([a, b], i) => (turn + i) % 2 ? [b, a] : [a, b]);
}
/** The table out of matches [{ home, away, score }], for the accounts `ids`, the best first. */
function standing(ids, matches) {
  const of = id => {
    const mine = matches.filter(m => m.home === id || m.away === id).map(m => m.home === id ? m.score : [m.score[1], m.score[0]]), count = f => mine.filter(f).length, won = count(([a, b]) => a > b), drawn = count(([a, b]) => a === b), add = i => mine.reduce((t, s) => t + s[i], 0);
    return { id, played: mine.length, won, drawn, lost: mine.length - won - drawn, scored: add(0), conceded: add(1), points: won * 3 + drawn };
  };
  return ids.map(of).sort((a, b) => b.points - a.points || (b.scored - b.conceded) - (a.scored - a.conceded) || b.scored - a.scored || a.id - b.id);
}
/** `ask` asks the thread that knows the rules: see thread.js. */
function league(pool, ask, now = Date.now, complain = () => {}) {
  const READY = 'JOIN settings s ON s.user_id = m.user_id AND s.shows JOIN teams t ON t.user_id = m.user_id'; // only who lets others see his team
  /** The team as the manager has left it, { club, team }. A new line-up alone does not make the server read a career: here it has to. */
  async function side(r) {
    try {
      const [[s]] = await pool.execute('SELECT version, data FROM saves WHERE user_id = ? AND version <> ?', [r.user_id, r.version]);
      if (s) { const x = await ask({ data: s.data, team: true }); await keepTeam(pool, r.user_id, s.version, x.club, x.team); return x; }
    } catch (e) { complain('A team could not be read', e); } // then it plays as it was
    return { club: r.club, team: JSON.parse(r.side) };
  }
  const play = pairs => ask({ pairs });
  const write = (db, circle, night, a, b, r) => db.execute('INSERT INTO duels (circle_id, night, home, away, home_club, away_club, home_goals, away_goals, report, played_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [circle, night, a.user_id, b.user_id, a.club, b.club, r.score[0], r.score[1], JSON.stringify(r), new Date(now())]);
  /** One round of one table. Whoever asks a second time finds it played. */
  async function round(circle, night) {
    const [there] = await pool.execute(`SELECT m.user_id, t.club, t.version, t.side FROM circle_members m ${READY} WHERE m.circle_id = ? ORDER BY m.joined_at, m.user_id`, [circle]);
    const by = new Map(there.map(r => [r.user_id, r])), pairs = pairsOf([...by.keys()], night).map(p => p.map(id => by.get(id)));
    if (!pairs.length) return 0;
    const sides = new Map();
    for (const r of pairs.flat()) sides.set(r.user_id, await side(r)); // one after the other: careers are big
    const games = pairs.filter(p => p.every(r => sides.get(r.user_id).team)), reports = games.length ? await play(games.map(p => p.map(r => sides.get(r.user_id)))) : [];
    return allOrNothing(pool, async db => {
      const [[c]] = await db.execute('SELECT night IS NULL OR night < ? AS due FROM circles WHERE id = ? FOR UPDATE', [night, circle]);
      if (!c?.due) return 0;
      const [still] = await db.execute('SELECT user_id FROM circle_members WHERE circle_id = ?', [circle]), in_ = new Set(still.map(r => r.user_id));
      for (const [i, [a, b]] of games.entries()) if (reports[i] && in_.has(a.user_id) && in_.has(b.user_id)) await write(db, circle, night, { user_id: a.user_id, ...sides.get(a.user_id) }, { user_id: b.user_id, ...sides.get(b.user_id) }, reports[i]);
      await db.execute('UPDATE circles SET night = ? WHERE id = ?', [night, circle]);
      return games.length;
    });
  }
  let work = null;
  /** Plays what is still to be played of the last evening. An evening on which the server was off is not made up for. */
  function tonight() {
    return work ??= (async () => {
      const night = nightOf(now());
      await pool.execute('UPDATE circles SET night = ? WHERE night IS NULL', [night]); // tables from before there was a league begin with the next evening
      const [due] = await pool.execute(`SELECT c.id FROM circles c JOIN circle_members m ON m.circle_id = c.id ${READY} WHERE c.night < ? GROUP BY c.id HAVING COUNT(*) > 1`, [night]);
      for (const { id } of due) await round(id, night).catch(e => complain('The evening of a table was not played', e));
      return due.length;
    })().finally(() => { work = null; });
  }
  const playing = new Set(); // one friendly match at a time for each account, or the limit could be passed
  /** A friendly match against somebody in the same table, at once. Gives its report. */
  async function friendly(id, ...rest) {
    if (playing.has(id)) throw new Refusal(429, 'enough');
    playing.add(id);
    try { return await meet(id, ...rest); } finally { playing.delete(id); }
  }
  async function meet(id, code, name) {
    const [there] = await pool.execute('SELECT m.circle_id, m.user_id, u.username, t.club, t.version, t.side, COALESCE(s.shows, 0) AS shows FROM circles c JOIN circle_members m ON m.circle_id = c.id JOIN users u ON u.id = m.user_id LEFT JOIN teams t ON t.user_id = m.user_id LEFT JOIN settings s ON s.user_id = m.user_id WHERE c.code = ?', [code]);
    const me = there.find(r => r.user_id === id), other = there.find(r => r.username === name && r.user_id !== id);
    if (!me || !other) throw new Refusal(404, 'no-table');
    for (const r of [me, other]) if (!r.side || !r.shows) throw new Refusal(409, r === me ? 'no-team' : 'no-rival');
    const [[{ n }]] = await pool.execute('SELECT COUNT(*) AS n FROM duels WHERE home = ? AND night IS NULL AND played_at > ?', [id, new Date(now() - DAY)]);
    if (n >= FRIENDLIES) throw new Refusal(429, 'enough');
    const a = await side(me), b = await side(other), [report] = a.team && b.team ? await play([[a, b]]) : [];
    if (!report) throw new Refusal(409, a.team ? 'no-rival' : 'no-team');
    await write(pool, me.circle_id, null, { user_id: me.user_id, ...a }, { user_id: other.user_id, ...b }, report);
    return { home: me.username, away: other.username, homeClub: a.club, awayClub: b.club, at: new Date(now()), night: null, ...report };
  }
  /** For the page of each of these tables [{ id, members: [{ id, name }] }]: { next, rows, ready, rival, champion, last }. */
  async function show(me, circles) {
    if (!circles.length) return [];
    const ids = circles.map(c => c.id), night = nightOf(now()), month = night.slice(0, 7), before = new Date(Date.parse(`${month}-01T00:00:00Z`) - DAY).toISOString().slice(0, 7), next = nextAt(now());
    const [ready] = await pool.query(`SELECT m.circle_id, m.user_id, t.club, t.strength FROM circle_members m ${READY} WHERE m.circle_id IN (?) ORDER BY m.joined_at, m.user_id`, [ids]);
    const [played] = await pool.query("SELECT circle_id, DATE_FORMAT(night, '%Y-%m-%d') AS night, home, away, home_goals, away_goals FROM duels WHERE circle_id IN (?) AND night >= ?", [ids, `${before}-01`]);
    const [last] = (await Promise.all(ids.map(id => pool.query(`SELECT d.circle_id, DATE_FORMAT(d.night, '%Y-%m-%d') AS night, d.home, d.away, d.home_club, d.away_club, d.report, d.played_at FROM duels d WHERE d.circle_id = ? ORDER BY d.home = ? OR d.away = ? DESC, d.id DESC LIMIT ${SHOWN}`, [id, me, me])))).reduce(([all], [l]) => [[...all, ...l]], [[]]);
    return circles.map(c => {
      const names = new Map(c.members.map(m => [m.id, m.name])), fit = ready.filter(r => r.circle_id === c.id), clubs = new Map(fit.map(r => [r.user_id, r])), list = played.filter(d => d.circle_id === c.id).map(d => ({ ...d, score: [d.home_goals, d.away_goals] }));
      const of = m => list.filter(d => d.night.startsWith(m)), now_ = of(month), was = of(before), first = was.length ? standing([...names.keys()], was)[0] : null;
      const inIt = [...names.keys()].filter(id => clubs.has(id) || now_.some(d => d.home === id || d.away === id)), pair = pairsOf(fit.map(r => r.user_id), next.slice(0, 10)).find(p => p.includes(me));
      return {
        next, month, ready: clubs.has(me), rival: pair ? names.get(pair.find(id => id !== me)) : null, champion: first?.played ? names.get(first.id) : null,
        rows: standing(inIt, now_).map(({ id, ...r }) => ({ name: names.get(id), club: clubs.get(id)?.club ?? null, strength: clubs.has(id) ? Number(clubs.get(id).strength) : null, ...r })),
        last: last.filter(d => d.circle_id === c.id && clubs.has(d.home) && clubs.has(d.away)).map(d => ({ home: names.get(d.home), away: names.get(d.away), homeClub: d.home_club, awayClub: d.away_club, night: d.night, at: d.played_at, ...JSON.parse(d.report) })).sort((a, b) => b.at - a.at),
      };
    });
  }
  /** The newest match of this account in a league, for the front page: { home, away, score, night } or null. */
  async function latest(id) {
    const [[d]] = await pool.execute("SELECT a.username AS home, b.username AS away, d.home_goals, d.away_goals, DATE_FORMAT(d.night, '%Y-%m-%d') AS night, d.circle_id IS NULL AS open FROM duels d JOIN users a ON a.id = d.home JOIN users b ON b.id = d.away WHERE (d.home = ? OR d.away = ?) AND d.night IS NOT NULL AND (d.circle_id IS NOT NULL OR (SELECT COUNT(*) FROM managers m JOIN settings s ON s.user_id = m.user_id AND s.shows WHERE m.open AND m.user_id IN (d.home, d.away)) = 2) ORDER BY d.night DESC, d.id DESC LIMIT 1", [id, id]);
    return d ? { home: d.home, away: d.away, score: [d.home_goals, d.away_goals], night: d.night, open: !!d.open } : null;
  }
  const sweep = () => pool.execute('DELETE FROM duels WHERE played_at < ?', [new Date(now() - KEPT * DAY)]);
  return { side, play, write, night: () => nightOf(now()), tonight, friendly, show, latest, sweep, idle: async () => { await work; } };
}
module.exports = { league, pairsOf, standing, nightOf, nextAt };
