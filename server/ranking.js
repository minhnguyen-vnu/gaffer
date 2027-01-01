// The ranking of managers. Only who wants to be in it is in it. What is ranked comes from the game of the player, so it is only as honest as he is: here it is checked that it could be true.
const again = require('./again'), cache = require('./cache'), Refusal = require('./refusal');
const WORTH = [200, 120, 150, 60, 50], WIN = 3, DRAW = 1; // the same as in gaffer/fame.js: Champions League, Europa League, first division, cup, second division
const FIRST = 2026, LAST = 2126, CLUBS = 5000, GAMES = 80, SHOWN = 50, FRESH = 2e4, STALE = 4e4; // GAMES: more nobody plays in a season. FRESH, STALE: see cache.js

/** Twelve numbers with dots between them, as `Fame.line` writes them, or null. */
function tallyOf(text) {
  if (typeof text !== 'string' || !/^\d{1,5}(\.\d{1,5}){10}$/.test(text)) return null;
  const [club, season, p, w, d, l, ...t] = text.split('.').map(Number), seasons = season - FIRST + 1;
  if (club >= CLUBS || season < FIRST || season > LAST || w + d + l !== p || p > seasons * GAMES || t.some(n => n > seasons) || t[2] + t[4] > seasons) return null;
  return { club, season, p, w, d, l, t, points: w * WIN + d * DRAW + t.reduce((sum, n, i) => sum + n * WORTH[i], 0) };
}
function ranking(pool, now = Date.now) {
  const kept = cache({ ttl: FRESH, stale: STALE, most: 2000, now }); // the best ones, and the places of those who look
  const row = x => [x.club, x.season, x.p, x.w, x.d, x.l, x.t.join('.'), x.points];
  const NEWER = 'club = n.club, season = n.season, played = n.played, won = n.won, drawn = n.drawn, lost = n.lost, trophies = n.trophies, points = n.points, updated_at = UTC_TIMESTAMP()';
  const put = (id, x, open) => again(() => pool.execute(`INSERT INTO managers (user_id, club, season, played, won, drawn, lost, trophies, points, open) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE ${NEWER}${open ? ', open = TRUE' : ''}`, [id, ...row(x), open]));
  /** Puts somebody into the ranking that everybody sees, or brings him up to date. */
  async function enter(id, x) { await put(id, x, true); kept.clear(); }
  /** With every career that is saved, but only for those who are in the ranking or in a table of friends. Asked first and by itself: together with the writing it would lock what others want to write. */
  async function update(id, x) {
    const [[{ part }]] = await pool.execute('SELECT EXISTS (SELECT 1 FROM managers WHERE user_id = ?) OR EXISTS (SELECT 1 FROM circle_members WHERE user_id = ?) AS part', [id, id]);
    if (part) { await put(id, x, false); kept.drop(id); } // the list of the best may be a little behind, his own line not
  }
  /** Takes away the results of somebody who takes part in nothing any more. Who has played open matches keeps the level, seen by nobody: or leaving and coming back would wash it clean. */
  const forget = id => again(() => pool.execute('DELETE FROM managers WHERE user_id = ? AND NOT open AND duels = 0 AND NOT EXISTS (SELECT 1 FROM circle_members WHERE user_id = ?)', [id, id]));
  async function leave(id) { await pool.execute('UPDATE managers SET open = FALSE WHERE user_id = ?', [id]); await forget(id); kept.clear(); }
  const COLUMNS = 'm.club, m.season, m.played, m.won, m.trophies, m.points';
  const shown = ({ username, club, season, played, won, trophies, points }) => ({ name: username, club, season, played, won, trophies: trophies.split('.').map(Number), points });
  async function best() {
    const [top] = await pool.query(`SELECT u.username, ${COLUMNS} FROM managers m JOIN users u ON u.id = m.user_id WHERE m.open ORDER BY m.points DESC, m.played, m.user_id LIMIT ${SHOWN}`), [[{ n }]] = await pool.query('SELECT COUNT(*) AS n FROM managers WHERE open');
    return { top: top.map(shown), all: n };
  }
  async function placeOf(id) {
    const [[me]] = await pool.execute(`SELECT u.username, ${COLUMNS}, (SELECT COUNT(*) FROM managers x WHERE x.open AND (x.points > m.points OR (x.points = m.points AND (x.played < m.played OR (x.played = m.played AND x.user_id < m.user_id))))) + 1 AS place FROM managers m JOIN users u ON u.id = m.user_id WHERE m.user_id = ? AND m.open`, [id]);
    return me ? { ...shown(me), place: me.place } : null;
  }
  /** The best managers, how many there are, and where `id` stands. */
  async function show(id) { const [list, me] = await Promise.all([kept.get('best', best), id ? kept.get(id, () => placeOf(id)) : null]); return { ...list, me }; }
  return { enter, update, note: update, forget, leave, show, gone: () => kept.clear(), stats: kept.stats };
}
/** What somebody sent who wants to be in it. */
function newEntry({ tally }) {
  const x = tallyOf(tally);
  if (!x) throw new Refusal(400, 'form');
  return x;
}
module.exports = { ranking, tallyOf, newEntry, WORTH };
