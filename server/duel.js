// A match between two managers, played with the engine of the game: the team of each as it stands in his career, with his eleven and his instructions. It runs in the thread of reader.js.
const G = require('./rules');
const LEAST = 7, BENCH = 9, FRESH = 96, BEST = 99, WORST = 12; // men without whom nobody plays; men on the bench; everybody comes with fresh legs; strengths
const nameOf = v => [...String(v)].slice(0, 80).join(''), within = (v, a, b, or) => Number.isFinite(v) ? G.clamp(v, a, b) : or;

/** The team of a career, ready for a match: { strength, tac, men }, or null when there are too few. The first eleven men stand in the places of `tac`, the others sit on the bench. Call it last: the line-up for the next day may change the career. */
function teamOf(w) {
  const c = G.club(w.me), xi = [...G.repairXI(c)].filter(i => G.player(i)), ids = [...xi, ...G.bench(c, xi, BENCH)];
  if (xi.length < LEAST) return null;
  const men = ids.map(G.player).map(p => [nameOf(p.n), G.POS.includes(p.pos) ? p.pos : 'CM', p.a.slice(0, 8).map(v => within(v, WORST, BEST, 50)), within(p.form, 4, 9.5, 6.7), within(p.mor, 10, 100, 60), nameOf(p.nat).slice(0, 3), within(p.set, 0, 3, 0)]);
  const best = xi.map(G.player).map(p => p.o);
  return { strength: best.length ? Math.round(best.reduce((a, b) => a + b, 0) / best.length * 10) / 10 : 0, tac: G.Tactics.clean(structuredClone(c.tac)), men };
}
/** Plays { team, club } against { team, club } on neutral ground: { score, goals: [minute, side, scorer, who passed], shots, xg, ball, reds: [minute, side, name], best: [side, name, mark] }. */
function duel(...both) {
  const D = globalThis.GafferData, players = [], clubs = both.map(({ team, club }, c) => {
    const ids = team.men.map(([n, pos, a, form, mor, nat, set], k) => { const p = { i: c * 100 + k, n, pos, a, form, mor, nat, set, c, fit: FRESH, age: 25, inj: 0, ban: 0, st: [0, 0, 0, 0], y: 0, v: 0, w: 0, pot: 0 }; players.push(G.refresh(p)); return p.i; });
    return { id: c, n: D.clubs[club]?.[0] || '', ctry: 'ENG', lg: null, tier: 1, rep: team.strength, form: [], tac: G.Tactics.clean(structuredClone(team.tac)), xi: ids.slice(0, 11) };
  });
  G.W = { season: 2026, step: 0, me: -1, clubs, players, cal: [], log: {} };
  try {
    const M = G.Match.create(clubs[0], clubs[1], { neutral: true, own: true, auto: true }).run(), name = i => G.player(i)?.n ?? null, sides = [M.h, M.a], star = G.Match.best(M);
    return {
      score: sides.map(s => s.goals), shots: sides.map(s => s.shots), xg: sides.map(s => Math.round(s.xg * 10) / 10), ball: Math.round(M.poss / M.ticks * 100),
      goals: M.ev.filter(e => e.t === 'goal').map(e => [e.m, e.i, name(e.p), name(e.s)]),
      reds: M.ev.filter(e => e.t === 'red').map(e => [e.m, e.i, name(e.p)]),
      best: [star.p.c, star.p.n, Math.round(Math.min(10, star.r) * 10) / 10],
    };
  } finally { G.W = null; }
}
/** Several matches. One that cannot be played is null, and the others go on. */
const duels = pairs => pairs.map(([a, b]) => { try { return duel(a, b); } catch { return null; } });
module.exports = { teamOf, duel, duels };
