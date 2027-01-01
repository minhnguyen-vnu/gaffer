// Reads careers with the rules of the game itself: this runs in a thread of its own (see facts.js), so that a big career holds up nobody. A career comes from a player, so it is checked as the game checks a file.
const { parentPort } = require('worker_threads'), G = require('./rules'), { teamOf, duels } = require('./duel');
const SEASONS = 30, LONGEST = 80, MEN = 80, MOST = 4e9;
const whole = (v, most) => Number.isInteger(v) && v >= 0 && v <= most, count = v => whole(v, 65535) ? v : 0;

/** One finished season out of the report the game keeps of it: [year, club, league, place, teams, played, won, drawn, lost, trophies], or null. */
function season(w, r) {
  const year = Number(String(r?.season).slice(0, 4)), club = w.clubs.findIndex(c => c.n === r?.club), league = Object.keys(G.LEAGUES).find(k => G.LEAGUES[k].name === r?.league);
  if (!whole(year, 65535) || club < 0 || !league || !whole(r.pos, 255) || !whole(r.of, 255)) return null;
  const y = w.annals?.years.find(q => q.s === year && q.c === club && !q.old), [p, won, d, l] = y ? G.Annals.record([y]) : [], t = G.Fame.KINDS.map(() => 0);
  for (const name of Array.isArray(r.won) ? r.won : []) t[G.Fame.KINDS.indexOf(G.Fame.kindOf(name))]++;
  return [year, club, league, r.pos, r.of, count(p), count(won), count(d), count(l), t.join('.')];
}
const nameOf = v => [...String(v)].slice(0, LONGEST).join(''), fits = (...list) => list.every(([v, most]) => whole(v, most));
/** Who came and who left, the oldest first: [n, season, way, player, name, other club, fee, club]. */
const movesOf = w => [...(w.moves || [])].reverse().filter(([year, , id, , , fee]) => fits([year, 65535], [id, MOST], [fee, MOST])).map(([year, way, id, name, other, fee, club], n) => [n, year, way, id, nameOf(name), other < 0 ? null : other, fee, club]);
/** The team: [player, name, position, age, shirt, captain, how good, value, matches, goals, assists, mark]. */
const squadOf = w => G.squad(w.me).slice(0, MEN).map(p => {
  const [, m, g, a, r] = G.Annals.legs(p).find(l => l[0] === w.me) || [0, 0, 0, 0, 0];
  return [p.i, nameOf(p.n), p.pos, p.age, whole(p.no, 255) ? p.no : null, w.capt === p.i, Math.round(p.o * 10) / 10, Math.round(p.v), count(m), count(g), count(a), m ? Math.round(r / m * 100) / 100 : null];
}).filter(([id, , , age, , , good, value, , , , mark]) => fits([id, MOST], [age, 255], [value, MOST]) && good >= 0 && good < 1000 && (mark === null || (mark >= 0 && mark < 100)));
/** The matches of this season and the last one that the manager led: [season, step, career, day, competition, club, opponent, home, scored, conceded, penalties for, against]. */
const resultsOf = w => [...(w.done || []), ...G.Annals.played()].map(([season, step, ...rest]) => [season, step, w.id ?? null, ...rest]).filter(r => fits([r[0], 65535], [r[1], 65535], [r[8], 255], [r[9], 255]) && /^\d{4}-\d\d-\d\d$/.test(r[3]) && (r[10] === null || fits([r[10], 255], [r[11], 255])));
/** What every man of the manager's team did in every season: [season, club, player, name, position, matches, goals, assists, average mark]. Years that are only known together are left out. */
const yearsOf = w => (w.annals?.years || []).filter(y => !y.old).slice(0, SEASONS).flatMap(y => G.Annals.lines([y]).slice(0, MEN).map(m => [y.s, y.c, m.id, nameOf(m.n), G.POS.includes(m.pos) ? m.pos : '', count(m.v[0]), count(m.v[1]), count(m.v[2]), m.rated ? Math.min(10, Math.round(m.v[3] / m.rated * 100) / 100) : null])).filter(([s, c, id, , , n]) => n && fits([s, 65535], [c, 65535], [id, MOST]));
/** What the database keeps of a career, or with `only` nothing but the team: { line, now, seasons, moves, squad, results, lands, years, team }. `line` are the numbers for the ranking, `now` says where the career is. */
function facts(bytes, only) {
  const w = G.Save.read(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('utf8')); // unpacked already, see thread.js
  G.W = w;
  try {
    if (only) return { club: w.me, team: teamOf(w) };
    const seasons = new Map(w.history.slice(0, SEASONS).map(r => season(w, r)).filter(Boolean).map(s => [s[0], s]));
    return { line: G.Fame.line(G.Fame.tally(w)), seasons: [...seasons.values()], moves: movesOf(w), squad: squadOf(w), results: resultsOf(w), lands: G.Selector.led(), years: yearsOf(w), team: teamOf(w), now: { career: typeof w.id === 'string' ? w.id.slice(0, 16) : null, season: w.season, step: w.step, club: w.me } };
  } finally { G.W = null; }
}
parentPort.on('message', ({ n, data, team, pairs, bye }) => {
  if (bye) return parentPort.close(); // nothing holds the thread any more, and it ends by itself
  try { parentPort.postMessage({ n, answer: pairs ? duels(pairs) : facts(data, team) }); } catch (e) { parentPort.postMessage({ n, error: String(e?.message).slice(0, 200) }); }
});
