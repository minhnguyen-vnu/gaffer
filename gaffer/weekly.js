// Gaffer: the team of the matchday. After every matchday of the manager's league the best eleven by their marks, goals count a little more; own men in it are proud of it.
{
  const G = Gaffer, GOAL = .25, LEAST = 11, PROUD = 2;
  let men = []; // of the matchday that is being played: [player, club, mark, goals]
  /** A match of the manager's league is over. */
  function note(X) { for (const s of [X.h, X.a]) for (const x of [...s.on, ...s.off]) men.push([x.p, s.c.id, x.r, x.g]); }
  /** All matches of that day are over. `round` counts from 0. */
  function close(round) {
    const W = G.W, { SHAPE, FITS } = G.Honours, all = men.map(m => [...m, m[2] + m[3] * GOAL]).sort((a, b) => b[4] - a[4] || a[0].i - b[0].i), taken = new Set(), l = []; men = [];
    for (const own of [true, false]) SHAPE.forEach(([q, x, y], at) => { // everybody in his own position first, then whoever can play there
      if (l[at]) return;
      const m = all.find(([p]) => !taken.has(p.i) && (own ? p.pos === q : FITS[q].includes(p.pos)));
      if (m) { taken.add(m[0].i); l[at] = { i: m[0].i, n: m[0].n, c: m[1], r: +m[2].toFixed(1), x, y }; }
    });
    if (l.filter(Boolean).length < LEAST) return;
    W.week = { s: W.season, lg: G.club(W.me).lg, r: round, l };
    const ours = l.filter(x => x.c === W.me), names = ours.map(x => x.n);
    for (const x of ours) { const p = G.player(x.i); if (p) p.mor = G.clamp(p.mor + PROUD, 10, 100); }
    if (names.length) G.Market.news(`Team of the matchday: ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]} of your team ${names.length > 1 ? 'are' : 'is'} in it.`, 1);
  }
  const int = v => Number.isInteger(v) && v >= 0, num = v => Number.isFinite(v) && v >= 0 && v <= 100;
  const whole = w => w && typeof w === 'object' && int(w.s) && int(w.r) && typeof w.lg === 'string' && Array.isArray(w.l) && w.l.length === LEAST && w.l.every(x => x && typeof x.n === 'string' && x.n.length < 80 && int(x.i) && int(x.c) && num(x.r) && num(x.x) && num(x.y));
  /** The eleven of this matchday of this league, or null: only the newest one is kept. */
  const of = (lg, round) => { const w = G.W.week; return whole(w) && w.s === G.W.season && w.lg === lg && w.r === round ? w.l : null; };
  function clean(w) { if (w.week !== undefined && !(whole(w.week) && w.week.l.every(x => w.clubs[x.c]))) delete w.week; }
  Object.assign(G, { Weekly: { note, close, of, clean } });
}
