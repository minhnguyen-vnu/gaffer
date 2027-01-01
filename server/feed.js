// What has happened to the managers of a table of friends: who signed whom, who won something, who won by how much. It is found when a career is read (facts.js), so nobody can make it up, and only those who let others see their team are in it.
const DEAR = 25000, ROUT = 5, SHOWN = 8, RECENT = 30, FRESH = 2; // thousands of euros for a signing that is worth a word; goals by which a match is won that is; lines of a table; days; days for the front page
const FAR = 3; // from the quarter-final on (N.REACH in nations.js) it is worth a word what somebody has done with a country
const EARLY = 3; // matches after which a career has a past
const LAST = 2; // seasons that are looked at: what is older is no news
/** The rows that a career gives: [kind, season, ref, club, other, name, amount]. `f`: what reader.js found in it. */
function newsIn(f) {
  const since = f.now.season - LAST + 1, best = Math.max(0, ...f.moves.filter(m => m[2] === 'i').map(m => m[6])), out = [];
  for (const [, season, way, player, name, other, fee, club] of f.moves) if (way === 'i' && season >= since && fee >= DEAR) out.push(['buy', season, player, club, other, name, fee]);
  for (const [season, club, league, place, , , , , , trophies] of f.seasons) if (season >= since) {
    trophies.split('.').forEach((n, i) => { if (+n) out.push(['won', season, i, club, null, league, place]); });
    if (!trophies.split('.').some(Number)) out.push(['end', season, 0, club, null, league, place]);
  }
  for (const [season, step, , , , club, opponent, , scored, conceded] of f.results) if (season >= since && scored - conceded >= ROUT) out.push(['rout', season, step, club, opponent, null, scored * 100 + conceded]);
  for (const [year, cup, land, far] of f.lands || []) if (year >= since && far >= FAR) out.push(['land', year, 0, f.now.club, null, `${land} ${cup}`, far]);
  return out.map(r => best && r[0] === 'buy' && r[6] === best ? ['top', ...r.slice(1)] : r);
}
const once = r => `${r[0] === 'top' ? 'buy' : r[0]} ${r[1]} ${r[2]}`; // his dearest signing stays the same piece of news when somebody else is dearer later
/** Has it only just begun? Then what he has bought before his first match is news. */
const young = f => !f.seasons.length && +f.line.split('.')[2] <= EARLY;
/** Writes down what is new. A career that is seen for the first time has a past, and that is no news: it goes in quietly, with a line that says it has been seen. Careers without a name (`career` is empty) cannot be told apart, so nothing of them is news. */
async function keep(db, id, career, f) {
  await db.execute('DELETE FROM feed WHERE user_id = ? AND career <> ? AND at < UTC_TIMESTAMP() - INTERVAL 30 DAY', [id, career]);
  const [known] = await db.execute('SELECT kind, season, ref FROM feed WHERE user_id = ? AND career = ?', [id, career]), had = new Set(known.map(r => once([r.kind, r.season, r.ref])));
  const quiet = !career || (!known.length && !young(f)), fresh = [...(known.length ? [] : [['seen', 0, 0, f.now.club, null, null, 0]]), ...newsIn(f)].filter(r => !had.has(once(r)));
  if (fresh.length) await db.query('INSERT IGNORE INTO feed (user_id, career, quiet, kind, season, ref, club, other, name, amount) VALUES ?', [fresh.map(r => [id, career, quiet || r[0] === 'seen', ...r])]);
}
const COLUMNS = 'f.user_id, f.kind, f.season, f.ref, f.club, f.other, f.name, f.amount, f.at';
const shown = ({ user_id: _, ...r }, name) => ({ who: name, ...r });
/** For tables, each a list of [number of the account, name]: what has happened lately, the newest first. */
async function feeds(pool, tables) {
  const ids = [...new Set(tables.flat().map(([id]) => id))];
  if (!ids.length) return tables.map(() => []);
  const [rows] = await pool.query(`SELECT * FROM (SELECT ${COLUMNS}, f.id, ROW_NUMBER() OVER (PARTITION BY f.user_id ORDER BY f.id DESC) AS nth FROM feed f JOIN settings s ON s.user_id = f.user_id AND s.shows WHERE f.user_id IN (?) AND NOT f.quiet AND f.at > UTC_TIMESTAMP() - INTERVAL ${RECENT} DAY) t WHERE nth <= ${SHOWN} ORDER BY id DESC`, [ids]);
  return tables.map(l => { const names = new Map(l); return rows.filter(r => names.has(r.user_id)).slice(0, SHOWN).map(({ id, nth, ...r }) => shown(r, names.get(r.user_id))); });
}
/** The newest thing that a friend of this account has done in the last days, for the front page, or null. */
async function latest(pool, id) {
  const [[r]] = await pool.execute(`SELECT ${COLUMNS}, u.username FROM feed f JOIN users u ON u.id = f.user_id JOIN settings s ON s.user_id = f.user_id AND s.shows
    WHERE f.user_id <> ? AND NOT f.quiet AND f.kind <> 'end' AND f.at > UTC_TIMESTAMP() - INTERVAL ${FRESH} DAY AND EXISTS (SELECT 1 FROM circle_members a JOIN circle_members b ON b.circle_id = a.circle_id WHERE a.user_id = ? AND b.user_id = f.user_id) ORDER BY f.id DESC LIMIT 1`, [id, id]);
  if (!r) return null;
  const { username, ...rest } = r;
  return shown(rest, username);
}
module.exports = { newsIn, keep, feeds, latest };
