// Gaffer: the captain and the numbers on the shirts. The armband is worn by the man the manager has chosen, or by the one the others listen to most; with him on the pitch a defeat weighs less on the team.
{
  const G = Gaffer, { clamp } = G, SOFTENS = .6, CHEER = 3, HURT = 5, MOST = 99; // SOFTENS: how much of a defeat the best captain takes away
  // The numbers that go with a position, the first one for the best man there.
  const USUAL = { GK: [1, 13, 31], RB: [2, 22, 12], CB: [4, 5, 15, 26], LB: [3, 23, 33], DM: [6, 16, 28], CM: [8, 14, 18, 25], AM: [10, 20, 30], RW: [7, 17, 27], LW: [11, 19, 21], ST: [9, 29, 24] };
  const mine = () => G.squad(G.W.me), own = p => !!p && p.c === G.W.me;

  // ---------- the armband ----------
  /** How much the others listen to him, from 5 to 99: age, class, and years at the club. */
  function voice(p) {
    const years = new Set((p.past || []).filter(l => l[1] === p.c).map(l => l[0])).size;
    return Math.round(clamp(38 + (p.age - 24) * 4 + (p.o - G.club(p.c).rep) * 2.5 + years * 5, 5, 99));
  }
  /** The man the manager has chosen, or null. */
  const chosen = () => { const p = G.player(G.W.capt); return own(p) && p.lp < 0 ? p : null; };
  /** Who wears it among these men (ids): the chosen one, or the strongest voice. */
  function wearer(ids) {
    const c = chosen(), men = ids.map(G.player).filter(own);
    return c && ids.includes(c.i) ? c : men.sort((a, b) => voice(b) - voice(a) || a.i - b.i)[0] || null;
  }
  /** Gives it to somebody. Who has to hand it over is hurt more than the new one is pleased. */
  function name(p) {
    const was = chosen();
    if (!own(p) || p.lp >= 0 || was === p) return false;
    if (was) was.mor = clamp(was.mor - HURT, 10, 100);
    p.mor = clamp(p.mor + CHEER, 10, 100);
    G.W.capt = p.i;
    return true;
  }
  /** What is left of the weight of a defeat for the manager's team, from .4 to 1. `side` is a side of match.js. */
  function weight(side) {
    if (side.c.id !== G.W.me) return 1;
    const c = wearer([...side.on, ...side.off].filter(x => x.mins > 0).map(x => x.p.i));
    return c ? 1 - SOFTENS * voice(c) / 100 : 1;
  }

  // ---------- the numbers ----------
  const good = n => Number.isInteger(n) && n >= 1 && n <= MOST;
  /** Everybody gets a number, and nobody has the same as somebody else. The best men choose first. */
  function number() {
    const taken = new Set(), without = [];
    for (const p of [...mine()].sort((a, b) => b.o - a.o || a.i - b.i)) if (good(p.no) && !taken.has(p.no)) taken.add(p.no); else without.push(p);
    for (const p of without) {
      let n = USUAL[p.pos].find(x => !taken.has(x));
      for (let i = 32; !n && i <= MOST; i++) if (!taken.has(i)) n = i;
      p.no = n || Array.from({ length: MOST }, (_, i) => i + 1).find(i => !taken.has(i)); taken.add(p.no);
    }
  }
  const of = p => { if (!good(p.no)) number(); return p.no; };
  /** He gets this number. Whoever had it takes his: { with } says who that is. */
  function give(p, n) {
    if (!own(p) || !good(n)) return null;
    number();
    const other = mine().find(q => q.no === n && q !== p) || null;
    if (other) other.no = p.no;
    p.no = n;
    return { with: other };
  }
  /** What a file brings along. */
  function clean(w) {
    if (w.capt !== undefined && !Number.isInteger(w.capt)) delete w.capt;
    for (const p of w.players) if (p.no !== undefined && !good(p.no)) delete p.no;
  }
  Object.assign(G, { Captain: { MOST, voice, chosen, wearer, name, weight, number, of, give, clean } });
}
