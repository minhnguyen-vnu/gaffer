// Gaffer: the weather of a match. It follows from the country, the month and the round, so the forecast is always right and nothing has to be saved. It changes what an instruction is worth, for both teams.
{
  const G = Gaffer, CLEAR = 0;
  // `own`: what a way of playing is worth in it; `goals`: all goals; `tired`: how much faster the legs go; `say`: for the manager
  const KINDS = [
    { n: 'Dry' },
    { n: 'Rain', own: { possession: 1.02 }, say: 'Light rain: the ball runs fast, which suits short passes.' },
    { n: 'Heavy rain', own: { possession: .91, press: 1.04, direct: 1.09 }, fast: .95, goals: .96, tired: 1.07, say: 'Heavy rain: short passes get stuck, long balls work better.' },
    { n: 'Strong wind', own: { direct: .9, possession: 1.03 }, goals: .97, say: 'Strong wind: long balls fly anywhere, keep it on the ground.' },
    { n: 'Snow', own: { possession: .88, counter: .95, direct: 1.1 }, fast: .93, goals: .93, tired: 1.1, say: 'Snow: passing is hard, and legs get heavy. Long balls work better.' },
    { n: 'Great heat', own: { press: .92, possession: 1.05 }, fast: .96, goals: .97, tired: 1.16, say: 'Great heat: legs tire fast. Keep the ball and do not run after it.' },
  ];
  // How often in a hundred matches, [rain, heavy rain, wind, snow, heat], for the months from January to December.
  const NORTH = { winter: [26, 8, 9, 4, 0], spring: [18, 5, 6, 0, 0], summer: [13, 5, 2, 0, 6] }, SOUTH = { winter: [17, 7, 4, 1, 0], spring: [12, 4, 4, 0, 3], summer: [5, 3, 1, 0, 24] };
  const EAST = { winter: [14, 1, 2, 0, 2], spring: [14, 8, 1, 0, 26], summer: [16, 22, 2, 0, 30] }, LAND = { ESP: SOUTH, ITA: SOUTH, POR: SOUTH, TUR: SOUTH, VIE: EAST };
  const SEASON = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'summer', 'spring', 'winter', 'winter'];
  const dice = (a, b, c) => { let t = Math.imul(a * 7919 + b * 104729 + c * 31 + 17, 0x6D2B79F5); t = Math.imul(t ^ t >>> 15, 1 | t); return ((t ^ t >>> 13) >>> 0) / 4294967296; };
  /** The weather at the ground of `home` in this round, by its place in the calendar: the next match of the manager may be some rounds away. Before the season nothing is at stake, and it is always dry. */
  function at(home, step = G.W?.step) {
    const W = G.W, s = W?.cal?.[step];
    if (!s || s.k === 'pre' || s.k === 'end') return CLEAR;
    const list = (LAND[home.ctry] || NORTH)[SEASON[G.Season.date(s.w, s.mid).getMonth()]];
    let v = dice(W.season, step, home.id) * 100;
    for (const [i, part] of list.entries()) { v -= part; if (v < 0) return i + 1; }
    return CLEAR;
  }
  /** Both teams play in the same weather. */
  function on(h, a, sky = at(h.c)) { h.sky = sky; a.sky = sky; }
  /** The forecast for a match of the fixture list: `h` and `a` are the sides at home and away. */
  const forecast = (h, a, fx) => on(h, a, at(h.c, G.W.cal.indexOf(fx.step)));
  const of = side => KINDS[side.sky] || KINDS[CLEAR], tiring = side => of(side).tired || 1;
  /** What it does to the plan of this side: [own chances, words], or null. */
  function effect(side) {
    const k = of(side), t = side.tac, quick = (t.p ?? 2) > 2 ? k.fast || 1 : 1, v = (k.own?.[t.s] || 1) * quick;
    return k.n === 'Dry' ? null : [v * (k.goals || 1), v, k.say];
  }
  Object.assign(G, { Weather: { KINDS, at, on, forecast, of, tiring, effect } });
}
