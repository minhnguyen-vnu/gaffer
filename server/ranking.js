// The ranking of managers. Only who wants to be in it is in it. What is ranked comes from the game of the player, so it is only as honest as he is: here it is checked that it could be true.
const Refusal = require('./refusal');
const WORTH = [200, 120, 150, 60, 50], WIN = 3, DRAW = 1; // the same as in gaffer/fame.js: Champions League, Europa League, first division, cup, second division
const FIRST = 2026, LAST = 2126, CLUBS = 5000, GAMES = 80, SHOWN = 50, FRESH = 2e4; // GAMES: more nobody plays in a season

/** Twelve numbers with dots between them, as `Fame.line` writes them, or null. */
function tallyOf(text) {
  if (typeof text !== 'string' || !/^\d{1,5}(\.\d{1,5}){10}$/.test(text)) return null;
  const [club, season, p, w, d, l, ...t] = text.split('.').map(Number), seasons = season - FIRST + 1;
  if (club >= CLUBS || season < FIRST || season > LAST || w + d + l !== p || p > seasons * GAMES || t.some(n => n > seasons) || t[2] + t[4] > seasons) return null;
  return { club, season, p, w, d, l, t, points: w * WIN + d * DRAW + t.reduce((sum, n, i) => sum + n * WORTH[i], 0) };
}
function ranking(pool, now = Date.now) {
  let list = null, at = 0; // the best ones, for a short while
  const row = x => [x.club, x.season, x.p, x.w, x.d, x.l, x.t.join('.'), x.points];
  /** Puts somebody in, or brings him up to date. */
  async function enter(id, x) {
    await pool.execute(`INSERT INTO managers (user_id, club, season, played, won, drawn, lost, trophies, points) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) AS n
      ON DUPLICATE KEY UPDATE club = n.club, season = n.season, played = n.played, won = n.won, drawn = n.drawn, lost = n.lost, trophies = n.trophies, points = n.points, updated_at = UTC_TIMESTAMP()`, [id, ...row(x)]);
    list = null;
  }
  /** With every career that is saved, but only for those who are in it. */
  const update = (id, x) => pool.execute('UPDATE managers SET club = ?, season = ?, played = ?, won = ?, drawn = ?, lost = ?, trophies = ?, points = ?, updated_at = UTC_TIMESTAMP() WHERE user_id = ?', [...row(x), id]);
  async function leave(id) { await pool.execute('DELETE FROM managers WHERE user_id = ?', [id]); list = null; }
  const COLUMNS = 'm.club, m.season, m.played, m.won, m.trophies, m.points';
  const shown = ({ username, club, season, played, won, trophies, points }) => ({ name: username, club, season, played, won, trophies: trophies.split('.').map(Number), points });
  /** The best managers, how many there are, and where `id` stands. */
  async function show(id) {
    let best = list; // another request may let go of the list while this one waits
    if (!best || now() - at > FRESH) {
      const [top] = await pool.query(`SELECT u.username, ${COLUMNS} FROM managers m JOIN users u ON u.id = m.user_id ORDER BY m.points DESC, m.played, m.user_id LIMIT ${SHOWN}`);
      const [[{ n }]] = await pool.query('SELECT COUNT(*) AS n FROM managers');
      list = best = { top: top.map(shown), all: n }; at = now();
    }
    const [[me]] = id ? await pool.execute(`SELECT u.username, ${COLUMNS}, (SELECT COUNT(*) FROM managers x WHERE x.points > m.points OR (x.points = m.points AND (x.played < m.played OR (x.played = m.played AND x.user_id < m.user_id)))) + 1 AS place FROM managers m JOIN users u ON u.id = m.user_id WHERE m.user_id = ?`, [id]) : [[]];
    return { ...best, me: me ? { ...shown(me), place: me.place } : null };
  }
  return { enter, update, leave, show };
}
/** What somebody sent who wants to be in it. */
function newEntry({ tally }) {
  const x = tallyOf(tally);
  if (!x) throw new Refusal(400, 'form');
  return x;
}
module.exports = { ranking, tallyOf, newEntry, WORTH };
