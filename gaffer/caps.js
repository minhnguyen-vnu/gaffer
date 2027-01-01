// Gaffer: the matches of the national teams during the season. In the two weeks without a league every country plays twice, and whoever plays and scores there has it in his own numbers: `p.caps` is [matches, goals] since the career began.
{
  const G = Gaffer, { rnd, clamp, pick } = G, MATCHES = 2, LIMIT = 400, WEARY = [4, 14], LEFT = 30; // matches in one week; what nobody can have more of; strength that the journey costs, and what is left at least
  const caps = p => Array.isArray(p.caps) && p.caps.length === 2 && p.caps.every(v => Number.isInteger(v) && v >= 0 && v <= LIMIT) ? p.caps : [0, 0];
  const add = (p, n, g = 0) => { const [m, k] = caps(p); p.caps = [Math.min(LIMIT, m + n), Math.min(LIMIT, k + g)]; };
  /** Who plays whom: at random, but within a continent as long as there are two. */
  function pairs(all) {
    const land = t => G.Nations.LANDS[t.k][1], list = all.map(t => [land(t), Math.random(), t]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]).map(x => x[2]);
    return Array.from({ length: list.length >> 1 }, (_, i) => [list[2 * i], list[2 * i + 1]]);
  }
  /** One week of all countries. Gives the goals of everybody who has scored: Map of player and number. */
  function week() {
    const all = G.Nations.teams().map(t => ({ ...t, xi: t.xi.filter(p => p.c < 0 || G.Days.called(p)) })).filter(t => t.xi.length), goals = new Map();
    for (let i = 0; i < MATCHES; i++) for (const [a, b] of pairs(all)) { G.Nations.play(a, b, goals); [...a.xi, ...b.xi].forEach(p => add(p, 1)); }
    for (const [p, n] of goals) add(p, 0, n);
    return goals;
  }
  /** They come home, those of the other clubs too: everybody is tired. Returns the goals. */
  function home() {
    const goals = week();
    for (const p of G.W.players) if (p.c >= 0 && !p.inj && G.Days.called(p)) p.fit = clamp(p.fit - rnd(...WEARY), LEFT, 100);
    return goals;
  }
  /** What the men of the manager have done, in words, the best first; and who was the best of them. */
  function told(men, goals) {
    const list = men.filter(p => goals.get(p)).sort((a, b) => goals.get(b) - goals.get(a) || b.o - a.o), hero = list[0] || pick(men);
    return { hero, lines: list.length ? list.slice(0, 2).map(p => `${p.n} scored ${goals.get(p) === 1 ? 'a goal' : `${goals.get(p)} goals`} for ${G.Nations.name(p.nat)}.`) : [`${hero.n} played very well for ${G.Nations.name(hero.nat)}.`] };
  }
  /** Keeps only what can be right in a career from a file. */
  function clean(w) { for (const p of w.players) if (p.caps !== undefined && caps(p) !== p.caps) delete p.caps; }
  Object.assign(G, { Caps: { caps, add, week, home, told, clean } });
}
