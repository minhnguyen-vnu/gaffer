// The open matches: every evening everybody in the ranking who shows his team meets one other manager of about the same level. The level is an Elo number: who beats a better one climbs more.
const allOrNothing = require('./together'), { nightOf, nextAt } = require('./league');
const STEP = 24, SPREAD = 400, LOWEST = 100, HIGHEST = 9999; // points that one match can move; difference at which the better one wins ten times out of eleven
const AGAIN = 4, TOP = 20, MINE = 6, FRESH = 2e4, DAY = 864e5; // evenings until two may meet again; managers in the table; matches on the page; milliseconds the table is kept
const chance = (a, b) => 1 / (1 + 10 ** ((b - a) / SPREAD));
/** The levels of both after a match. What one wins the other loses. */
function after(a, b, [x, y]) {
  const d = Math.round(STEP * ((x > y ? 1 : x < y ? 0 : .5) - chance(a, b))), level = v => Math.min(HIGHEST, Math.max(LOWEST, v));
  return [level(a + d), level(b - d)];
}
/** Who meets whom: neighbours by level who have not met lately, [{ id, level, played }]. `met` has 'id id' for both directions. With an odd number the one rests who has played most. */
function neighbours(list, met) {
  const l = [...list].sort((a, b) => b.level - a.level || a.id - b.id), pairs = [];
  if (l.length % 2) l.splice(l.indexOf(l.reduce((m, r) => r.played >= m.played ? r : m)), 1);
  while (l.length) { const a = l.shift(), i = Math.max(0, l.findIndex(b => !met.has(`${a.id} ${b.id}`))); pairs.push([a, ...l.splice(i, 1)]); }
  return pairs;
}
/** `games`: what league.js knows about teams and matches. */
function arena(pool, games, now = Date.now, complain = () => {}) {
  const THERE = 'FROM managers m JOIN users u ON u.id = m.user_id JOIN settings s ON s.user_id = m.user_id AND s.shows JOIN teams t ON t.user_id = m.user_id WHERE m.open';
  let work = null, table = null, until = 0;
  async function evening() {
    const night = nightOf(now());
    await pool.execute('INSERT IGNORE INTO arena (id, night) VALUES (1, ?)', [night]); // the very first one is the next evening
    const [[last]] = await pool.execute('SELECT night < ? AS due FROM arena WHERE id = 1', [night]);
    if (!last.due) return 0;
    const [there] = await pool.query(`SELECT m.user_id, m.user_id AS id, m.level, m.duels AS played, t.club, t.version, t.side ${THERE}`), by = new Map(there.map(r => [r.id, r]));
    const [lately] = await pool.execute('SELECT home, away FROM duels WHERE circle_id IS NULL AND night > ?', [new Date(Date.parse(`${night}T00:00:00Z`) - AGAIN * DAY).toISOString().slice(0, 10)]), met = new Set(lately.flatMap(d => [`${d.home} ${d.away}`, `${d.away} ${d.home}`]));
    const pairs = there.length > 1 ? neighbours(there, met) : [], sides = new Map();
    for (const r of pairs.flat()) sides.set(r.id, await games.side(r));
    const ok = pairs.filter(p => p.every(r => sides.get(r.id).team)), reports = ok.length ? await games.play(ok.map(p => p.map(r => sides.get(r.id)))) : [];
    return allOrNothing(pool, async db => {
      const [[row]] = await db.execute('SELECT night < ? AS due FROM arena WHERE id = 1 FOR UPDATE', [night]);
      if (!row.due) return 0;
      const [still] = await db.query('SELECT user_id FROM managers WHERE open'), open = new Set(still.map(r => r.user_id));
      let n = 0;
      for (const [i, [a, b]] of ok.entries()) {
        if (!reports[i] || !open.has(a.id) || !open.has(b.id)) continue;
        await games.write(db, null, night, { user_id: a.id, ...sides.get(a.id) }, { user_id: b.id, ...sides.get(b.id) }, reports[i]);
        const levels = after(a.level, b.level, reports[i].score);
        for (const [k, r] of [a, b].entries()) await db.execute('UPDATE managers SET level = ?, duels = duels + 1 WHERE user_id = ?', [levels[k], r.id]);
        n++;
      }
      await db.execute('UPDATE arena SET night = ? WHERE id = 1', [night]);
      table = null;
      return n;
    });
  }
  const tonight = () => work ??= evening().catch(e => { complain('The open matches were not played', e); return 0; }).finally(() => { work = null; });
  async function best() {
    if (table && now() < until) return table;
    const [rows] = await pool.query(`SELECT m.user_id AS id, u.username AS name, t.club, t.strength, m.level, m.duels AS played ${THERE} ORDER BY m.level DESC, m.duels DESC, m.user_id LIMIT ${TOP}`);
    until = now() + FRESH;
    return table = rows.map(r => ({ ...r, strength: Number(r.strength) }));
  }
  /** For the page: { next, ready, rows, me: { place, level, played }, last }. */
  async function show(id) {
    const rows = await best(), [[me]] = id ? await pool.execute(`SELECT m.level, m.duels AS played, (SELECT COUNT(*) ${THERE} AND m.level > x.level) + 1 AS place FROM managers x JOIN managers m ON m.user_id = x.user_id JOIN settings s ON s.user_id = x.user_id AND s.shows JOIN teams t ON t.user_id = x.user_id WHERE x.user_id = ? AND x.open`, [id]) : [[]];
    const [last] = id ? await pool.query(`SELECT a.username AS home, b.username AS away, d.home_club AS homeClub, d.away_club AS awayClub, DATE_FORMAT(d.night, '%Y-%m-%d') AS night, d.report, d.played_at AS at FROM duels d JOIN users a ON a.id = d.home JOIN users b ON b.id = d.away
      JOIN settings x ON x.user_id = d.home AND x.shows JOIN settings y ON y.user_id = d.away AND y.shows JOIN managers p ON p.user_id = d.home AND p.open JOIN managers q ON q.user_id = d.away AND q.open WHERE d.circle_id IS NULL AND (d.home = ? OR d.away = ?) ORDER BY d.id DESC LIMIT ${MINE}`, [id, id]) : [[]];
    return { next: nextAt(now()), ready: !!me, me: me || null, rows: rows.map(({ id: _, ...r }) => r), last: last.map(({ report, ...d }) => ({ ...d, ...JSON.parse(report) })) };
  }
  return { tonight, show, gone: () => { table = null; }, idle: async () => { await work; } };
}
module.exports = { arena, after, neighbours };
