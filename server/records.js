// The records of a table of friends: who had the best season, the season with the most trophies, the dearest signing, and the most goals of one man in a season (of those who show their team). The numbers come from the careers themselves (facts.js), nobody can claim them.
const LEAST = 30, SEVERAL = 2; // matches of a season that counts; managers who make a comparison
const perMatch = r => (r.won * 3 + r.drawn) / r.played, sum = text => text.split('.').reduce((a, n) => a + +n, 0);
const most = (list, worth) => list.reduce((best, r) => !best || worth(r) > worth(best) ? r : best, null);

/** For tables, each a list of [number of the account, name]: a list of records, or null where there is nothing to compare yet. */
async function records(pool, tables) {
  const ids = [...new Set(tables.filter(l => l.length >= SEVERAL).flat().map(([id]) => id))];
  if (!ids.length) return tables.map(() => null);
  const [[seasons], [signings], [scorers]] = await Promise.all([
    pool.query('SELECT user_id, season, club, played, won, drawn, lost, trophies FROM seasons WHERE user_id IN (?) AND played >= ? ORDER BY season, user_id', [ids, LEAST]),
    pool.query("SELECT user_id, season, name, fee FROM (SELECT s.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY fee DESC, season, player) AS place FROM moves s WHERE way = 'i' AND user_id IN (?)) t WHERE place = 1 AND fee > 0 ORDER BY season, user_id", [ids]),
    pool.query('SELECT user_id, season, name, goals, played FROM (SELECT y.*, ROW_NUMBER() OVER (PARTITION BY y.user_id ORDER BY goals DESC, played, season, player) AS place FROM yearbook y JOIN settings s ON s.user_id = y.user_id AND s.shows WHERE y.user_id IN (?)) t WHERE place = 1 AND goals > 0 ORDER BY season, user_id', [ids]),
  ]);
  return tables.map(l => {
    if (l.length < SEVERAL) return null;
    const names = new Map(l), of = list => list.filter(r => names.has(r.user_id)), best = most(of(seasons), perMatch), rich = most(of(seasons).filter(r => sum(r.trophies)), r => sum(r.trophies)), dear = most(of(signings), r => r.fee), goals = most(of(scorers), r => r.goals);
    const season = r => r && { name: names.get(r.user_id), season: r.season, club: r.club };
    const all = { best: best && { ...season(best), points: best.won * 3 + best.drawn, played: best.played }, trophies: rich && { ...season(rich), n: sum(rich.trophies) }, dear: dear && { name: names.get(dear.user_id), season: dear.season, player: dear.name, fee: dear.fee }, ...(goals && { goals: { name: names.get(goals.user_id), season: goals.season, player: goals.name, n: goals.goals } }) };
    return best || dear || goals ? all : null;
  });
}
module.exports = { records };
