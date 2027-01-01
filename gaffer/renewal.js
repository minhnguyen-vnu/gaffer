// Gaffer: how the world of football renews itself. Who fades with the years, who stops, which boy is born with a gift, and how the weak sides of a division get new men in summer.
{
  const G = Gaffer, { clamp, rnd, pick, gauss } = G;
  // What a year takes away from the rating: hardly anything at 29, a point at 31, two and a half at 34. Goalkeepers are four years behind.
  const FADES = [0, .2, .5, .9, 1.4, 1.9, 2.4, 2.9], FROM = 28, KEEPERS = 4, ROUNDS = 38;
  const FIRST_TO_GO = [1.9, .6, .4, 1, .6, .9, 1.3, 2.1];   // pace and stamina first, passing last: in the order of G.ATTR
  const GIFTED = .008, GIFT = [85, 95], AHEAD = [3, 9];      // how many boys are born with a gift, how far it can take them, and how much better they already are
  const STOPS = 33, GOOD = 78, SIGNINGS = 5, CORE = 14, FLOOR = .65; // the age after which men stop; new men for a weak side in one summer; men that make a side; which place of a division is good enough

  /** Some last longer than others: from 0.6 to 1.4, always the same for the same man. */
  const lasting = p => .6 + (p.i * 7919 % 97) / 96 * .8;
  /** One round of getting older. */
  function fade(p) {
    const d = FADES[clamp(p.age - FROM - (p.pos === 'GK' ? KEEPERS : 0), 0, FADES.length - 1)] * lasting(p) / ROUNDS * rnd(.4, 1.6);
    if (!d) return;
    p.a = p.a.map((v, i) => clamp(Math.floor((v - d * FIRST_TO_GO[i]) * 10 + Math.random()) / 10, 15, 99)); // one decimal, or every career would grow: right on average
    G.refresh(p);
  }
  /** Whoever is grown up and still far from good enough for his club goes on with amateurs somewhere. Never a man of the manager. */
  const PLAYER = 75; // whoever is this good finds a club in a first division
  const drops = p => (p.o < PLAYER || p.age > 33) && p.c >= 0 && p.c !== G.W.me && p.age > 23 && p.o < G.club(p.c).rep - (p.age > 29 ? 3 : 10) && Math.random() < (p.age > 31 ? .45 : .35);
  /** Whoever has a contract with the manager plays until it ends: nobody signs in May and stops in June. */
  const bound = p => p.c === G.W.me && p.ct >= G.W.season;
  /** Does he stop this summer? Good men play on for longer, and a man without a club does not wait for ever. */
  const stops = p => !!p.bye || p.age > 40 || (!bound(p) && ages(p));
  const ages = p => drops(p) || (p.age > STOPS && Math.random() < (p.age - STOPS - (p.pos === 'GK' ? 2 : 0)) * (p.o > GOOD ? .06 : .14)) || (p.c < 0 && p.age > 31 && Math.random() < .5);
  /** Talent speeds a boy up: whoever can become a star gets there in four or five years. */
  const speed = p => p.age < 23 ? 1 + clamp(p.pot - 80, 0, 15) * .05 : 1;
  /** A boy of the academy may have a gift: { o, pot } with which he starts, or null. */
  const gift = o => Math.random() < GIFTED ? { o: o + rnd(...AHEAD), pot: Math.round(clamp(GIFT[0] + Math.abs(gauss()) * 3.5, ...GIFT)) } : null;
  /** How many boys step up at a club of the computer with so many men. */
  const boys = n => Math.max(23 - n, Math.random() < .5 ? 2 : 1);

  const core = c => { const l = G.squad(c.id).map(p => p.o).sort((a, b) => b - a).slice(0, CORE); return G.sum(l, v => v) / Math.max(1, l.length); };
  /** The place in the team that needs a better man most, and how good the present one is. */
  function gap(c) {
    const list = G.squad(c.id);
    return G.slotsOf(c.tac).map(([pos]) => [pos, Math.max(0, ...list.map(p => p.pos === pos || G.familiar(p.pos, pos) > .95 ? G.rate(p, pos) : 0))]).sort((a, b) => a[1] - b[1])[Math.floor(rnd(3))];
  }
  /** Weak sides of the first divisions, most of all those that have just come up, use the money of the summer. Gives [club, [names]] for each. */
  function strengthen() {
    const W = G.W, news = [];
    for (const k of G.leagues().filter(q => G.LEAGUES[q].cup)) {
      const men = W.clubs.filter(c => c.lg === k), order = men.map(core).sort((a, b) => b - a), aim = order[Math.floor(order.length * FLOOR)] - 1;
      for (const c of men.filter(q => q.id !== W.me && core(q) < aim)) {
        const got = [];
        for (let n = 0; n < SIGNINGS && core(c) < aim && G.squad(c.id).length < 33; n++) {
          const [pos, level] = gap(c), far = c.uefa === 0;
          // reserves of better clubs, good men of smaller ones, and whoever is free
          const list = W.players.filter(p => p.pos === pos && p.c !== W.me && p.c !== c.id && p.lp < 0 && !p.paid && !G.Settle.lately(p) && p.o > level + 1 && p.o < aim + 5 && p.age > 19 && p.age < 33 && (p.c < 0 || ((G.club(p.c).uefa === 0) === far && G.squad(p.c).length > 21 && (G.Stature.comes(p, c) || G.squad(p.c).filter(q => q.o > p.o).length > 12))));
          const p = list.length && pick(list.sort((a, b) => b.o - a.o).slice(0, 12));
          if (!p) continue;
          if (p.c >= 0) p.paid = p.v;
          p.free = 0; p.listed = 0; p.ct = W.season + 2 + Math.floor(rnd(3)); p.w = G.wageFor(p, c); p.mor = 70;
          G.move(p, c.id); got.push(p.n);
        }
        if (got.length) news.push([c, got]);
      }
    }
    return news;
  }
  const READY = 21, OLDEST = 24, FULL = 25; // the place in the first team that a man of the reserves has to be good enough for; from this age on nobody is a boy any more; men in a squad
  /** Reserve sides: whoever is good enough goes up to the first team, and boys who do not play there come down. Without this they would grow as strong as the clubs of a first division. */
  function reserves() {
    for (const r of G.W.clubs.filter(c => c.own !== undefined && c.id !== G.W.me && c.own !== G.W.me)) {
      const top = G.club(r.own), bar = [...G.squad(top.id)].sort((a, b) => b.o - a.o)[READY - 1]?.o ?? 0;
      for (const p of G.squad(r.id).filter(q => q.pos !== 'GK' && q.lp < 0 && q.o > bar).sort((a, b) => b.o - a.o)) { G.move(p, top.id); G.Settle.back(p); p.w = G.wageFor(p, top); }
      for (const p of G.squad(r.id).filter(q => q.pos !== 'GK' && q.age >= OLDEST && q.o > r.rep)) { const to = G.pick(G.W.clubs.filter(c => c.id !== G.W.me && c.own === undefined && c.ctry === r.ctry && Math.abs(c.rep - p.o) < 4 && G.squad(c.id).length < 30)); if (to) { G.move(p, to.id); p.ct = G.W.season + 2; p.w = G.wageFor(p, to); } }
      for (const p of G.squad(top.id).filter(q => q.pos !== 'GK' && q.age < 21 && q.o < bar).sort((a, b) => a.o - b.o)) { if (G.squad(r.id).length >= FULL || G.squad(top.id).length <= FULL) break; G.move(p, r.id); G.Settle.back(p); }
    }
  }
  Object.assign(G, { Renewal: { reserves, fade, stops, speed, gift, boys, strengthen } });
}
