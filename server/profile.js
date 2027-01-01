// The page of a manager: his team, his last matches, his seasons, who came and who left. Only who is in the ranking shows it to everybody; members of a table of friends see each other's.
const Refusal = require('./refusal'), SHOWN = 15, MATCHES = 10, SCORER = 5, STARS = 5; // SCORER: goals in a season from which on a man is in the list of the best
function profile(pool) {
  /** Who has this name, and may `asker` see him? */
  async function find(name, asker) {
    const [[u]] = typeof name === 'string' && name ? await pool.execute('SELECT u.id, u.username, COALESCE(m.open, 0) AS open, COALESCE(t.shows, 0) AS shows FROM users u LEFT JOIN managers m ON m.user_id = u.id LEFT JOIN settings t ON t.user_id = u.id WHERE u.username = ?', [name.slice(0, 30)]) : [[]];
    if (!u) return null;
    if (u.open || u.id === asker) return u;
    const [[friend]] = asker ? await pool.execute('SELECT 1 AS yes FROM circle_members a JOIN circle_members b ON b.circle_id = a.circle_id WHERE a.user_id = ? AND b.user_id = ? LIMIT 1', [asker, u.id]) : [[]];
    return friend ? u : null;
  }
  /** Everything on the page of this account. */
  async function page(id) {
    const [[m]] = await pool.execute('SELECT club, season, played, won, drawn, lost, trophies, points FROM managers WHERE user_id = ?', [id]);
    const [seasons] = await pool.query(`SELECT season, club, league, place, teams, played, won, drawn, lost, trophies FROM seasons WHERE user_id = ? ORDER BY season DESC LIMIT ${SHOWN}`, [id]);
    const [signings] = await pool.query(`SELECT season, player, name, fee FROM moves WHERE user_id = ? AND way = 'i' ORDER BY fee DESC, n LIMIT ${SHOWN}`, [id]);
    const [moves] = await pool.query(`SELECT season, way, player, name, other, fee FROM moves WHERE user_id = ? ORDER BY n DESC LIMIT ${SHOWN}`, [id]);
    const [squad] = await pool.query('SELECT player, name, position, age, shirt, captain, overall, played, goals, assists, rating FROM squads WHERE user_id = ? ORDER BY overall DESC, player', [id]);
    const [results] = await pool.query(`SELECT season, competition, club, opponent, home, scored, conceded, pens_for, pens_against FROM results WHERE user_id = ? ORDER BY season DESC, step DESC LIMIT ${MATCHES}`, [id]);
    const [best] = await pool.query(`SELECT season, club, name, played, goals, assists FROM yearbook WHERE user_id = ? AND goals >= ${SCORER} ORDER BY goals DESC, assists DESC, played, season LIMIT ${STARS}`, [id]);
    const numbers = r => ({ ...r, trophies: r.trophies.split('.').map(Number) });
    return { now: m ? numbers(m) : null, seasons: seasons.map(numbers), signings, moves, results, best, squad: squad.map(p => ({ ...p, overall: Number(p.overall), rating: p.rating === null ? null : Number(p.rating) })) };
  }
  /** The page as `asker` may see it: whoever joined before this existed has not agreed to show his team. */
  const seen = (who, asker, all) => who.shows || who.id === asker ? all : { ...all, moves: [], squad: [], results: [], best: [] };
  const hidden = () => new Refusal(404, 'no-manager'); // the same answer for a name nobody has and for one who does not want to be seen
  return { find, page, seen, hidden };
}
module.exports = { profile };
