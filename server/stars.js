// What the teams of all managers in the ranking say together: who scores most, who was dearest, who is bought again and again. Only managers who are in the ranking and let everybody see their team count.
const SHOWN = 10, FRESH = 12e4, STALE = 6e5, cache = require('./cache'); // milliseconds, see cache.js: these lists may be a few minutes behind
function stars(pool, now = Date.now) {
  const kept = cache({ ttl: FRESH, stale: STALE, now });
  async function read() {
    const [scorers] = await pool.query(`SELECT u.username AS manager, m.club, s.name, s.position, s.goals, s.played FROM squads s JOIN managers m ON m.user_id = s.user_id AND m.open JOIN settings t ON t.user_id = s.user_id AND t.shows JOIN users u ON u.id = s.user_id WHERE s.goals > 0 ORDER BY s.goals DESC, s.played, s.player, s.user_id LIMIT ${SHOWN}`);
    const [dearest] = await pool.query(`SELECT u.username AS manager, v.club, v.name, v.season, v.fee FROM moves v JOIN managers m ON m.user_id = v.user_id AND m.open JOIN settings t ON t.user_id = v.user_id AND t.shows JOIN users u ON u.id = v.user_id WHERE v.way = 'i' AND v.fee > 0 ORDER BY v.fee DESC, v.user_id, v.n LIMIT ${SHOWN}`);
    const [wanted] = await pool.query(`SELECT MAX(v.name) AS name, COUNT(DISTINCT v.user_id) AS managers, MAX(v.fee) AS fee FROM moves v JOIN managers m ON m.user_id = v.user_id AND m.open JOIN settings t ON t.user_id = v.user_id AND t.shows JOIN players p ON p.id = v.player AND p.name = v.name WHERE v.way IN ('i', 's') GROUP BY v.player HAVING managers > 1 ORDER BY managers DESC, fee DESC, v.player LIMIT ${SHOWN}`); // `players`: a boy from an academy has a number that means somebody else in another career
    return { scorers, dearest, wanted };
  }
  return { show: () => kept.get('all', read), gone: () => kept.clear() };
}
module.exports = { stars };
