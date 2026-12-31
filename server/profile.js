// The page of a manager: his seasons and his dearest signings. Only who is in the ranking shows it to everybody; members of a table of friends see each other's.
const Refusal = require('./refusal'), SHOWN = 15;
function profile(pool) {
  /** Who has this name, and may `asker` see him? */
  async function find(name, asker) {
    const [[u]] = typeof name === 'string' && name ? await pool.execute('SELECT u.id, u.username, COALESCE(m.open, 0) AS open FROM users u LEFT JOIN managers m ON m.user_id = u.id WHERE u.username = ?', [name.slice(0, 30)]) : [[]];
    if (!u) return null;
    if (u.open || u.id === asker) return u;
    const [[friend]] = asker ? await pool.execute('SELECT 1 AS yes FROM circle_members a JOIN circle_members b ON b.circle_id = a.circle_id WHERE a.user_id = ? AND b.user_id = ? LIMIT 1', [asker, u.id]) : [[]];
    return friend ? u : null;
  }
  /** Everything on the page of this account. */
  async function page(id) {
    const [[m]] = await pool.execute('SELECT club, season, played, won, drawn, lost, trophies, points FROM managers WHERE user_id = ?', [id]);
    const [seasons] = await pool.query(`SELECT season, club, league, place, teams, played, won, drawn, lost, trophies FROM seasons WHERE user_id = ? ORDER BY season DESC LIMIT ${SHOWN}`, [id]);
    const [signings] = await pool.query(`SELECT season, player, name, fee FROM signings WHERE user_id = ? ORDER BY fee DESC, player LIMIT ${SHOWN}`, [id]);
    const numbers = r => ({ ...r, trophies: r.trophies.split('.').map(Number) });
    return { now: m ? numbers(m) : null, seasons: seasons.map(numbers), signings };
  }
  const hidden = () => new Refusal(404, 'no-manager'); // the same answer for a name nobody has and for one who does not want to be seen
  return { find, page, hidden };
}
module.exports = { profile };
