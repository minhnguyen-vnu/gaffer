// What a manager has done against one club in all seasons of his career. The game itself keeps only the matches of the present season; the table `results` has them all.
const LAST = 5, MOST = 65535, Refusal = require('./refusal');
const clubOf = text => { const n = /^\d{1,5}$/.test(text ?? '') ? Number(text) : NaN; if (!(n <= MOST)) throw new Refusal(400, 'form'); return n; };
function against(pool) {
  async function show(id, club) {
    const [[all]] = await pool.execute('SELECT COUNT(*) AS played, COALESCE(SUM(scored > conceded), 0) AS won, COALESCE(SUM(scored = conceded), 0) AS drawn, COALESCE(SUM(scored), 0) AS scored, COALESCE(SUM(conceded), 0) AS conceded, MAX(career) AS career, MIN(season) AS since FROM results WHERE user_id = ? AND opponent = ?', [id, club]);
    const [last] = await pool.execute(`SELECT season, competition, club, home, scored, conceded, pens_for, pens_against FROM results WHERE user_id = ? AND opponent = ? ORDER BY season DESC, step DESC LIMIT ${LAST}`, [id, club]);
    return { career: all.career, since: all.since, last, ...Object.fromEntries(['played', 'won', 'drawn', 'scored', 'conceded'].map(k => [k, Number(all[k])])) };
  }
  return { show };
}
module.exports = { against, clubOf };
