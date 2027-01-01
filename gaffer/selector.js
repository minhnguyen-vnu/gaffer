// Gaffer: the manager of a national team. In a summer with a tournament a country may ask him; he chooses the eleven and how they play, and leads them match by match. His club does not notice.
{
  const G = Gaffer, { clamp } = G, N = G.Nations, T = G.Tactics;
  const ASK = 3, ABOVE = 1, HOME = 4, FRESH = 96, STOPS = [45, 65], KEPT = 20; // countries that ask; how much better than his own name they may be; the same for the country he works in; legs on the day of a match; minutes at which he may change something; summers that are remembered
  let game = null; // the match that is being played, only in memory: after a refresh it begins again
  /** The job of this summer, or null: { s: season, t: tournament, of: [countries that ask], k: his country or null, tac, xi, log: [[round, opponent, for, against, penalties]] }. */
  const job = () => { const n = G.W?.nation; if (game && game.own !== G.W) game = null; /* another career has been opened */ return n && n.s === G.W.season ? n : null; };
  /** Somebody asks him, or nobody does. Of the tournaments that are ready one may wait for him. */
  function invite(ready, all) {
    const W = G.W, by = N.byName(all), top = G.Fame.level(), home = G.club(W.me).ctry;
    const offers = ready.map(t => [t, t.teams.filter(k => by.get(k).v <= top + (k === home ? HOME : ABOVE)).sort((a, b) => (b === home) - (a === home) || by.get(b).v - by.get(a).v).slice(0, ASK)]).filter(([, l]) => l.length);
    const best = offers.find(([, l]) => l[0] === home) || offers.sort((a, b) => by.get(b[1][0]).v - by.get(a[1][0]).v)[0];
    if (!best) return null;
    W.nation = { s: W.season, t: best[0], of: best[1], k: null, tac: null, xi: null, log: [] };
    return best[0];
  }
  const team = k => N.byName(N.teams()).get(k), slots = tac => G.slotsOf(tac.f);
  /** He takes the job. */
  function take(k) {
    const n = job(), x = n?.of.includes(k) && team(k);
    if (!x) return;
    n.k = k; n.tac = T.clean({ f: '4-3-3', m: 1, s: 'balanced' }); n.xi = G.autoXI(x.men, n.tac);
  }
  /** Another instruction: `f` shape, `m` mentality, `s` style. Another shape brings the best eleven for it. */
  function set(what, v) {
    const n = job();
    if (!n?.tac || !['f', 'm', 's'].includes(what) || (game && what === 'f')) return;
    n.tac = T.clean({ ...n.tac, [what]: what === 'm' ? +v : v });
    if (what === 'f' && !game) n.xi = G.autoXI(team(n.k).men, n.tac);
    if (game && !game.M.done) inside(M => M.retune({ m: n.tac.m, s: n.tac.s }));
  }
  /** Another man in this place. Whoever stood somewhere else changes places with him. */
  function put(slot, id) {
    const n = job(), men = n?.xi && team(n.k).men;
    if (!men?.some(p => p.i === id) || !(slot >= 0 && slot < 11) || game) return;
    const was = n.xi.indexOf(id);
    n.xi = n.xi.map((i, s) => s === slot ? id : s === was ? n.xi[slot] : i);
  }
  /** The next match: { round, opp, stage }, or null when he is out or it is over. */
  function next() {
    const n = job(), p = n?.k && N.pairs(n.t).find(x => x.includes(n.k));
    return p ? { opp: p[0] === n.k ? p[1] : p[0], stage: n.t.left ? N.REACH[6 - Math.log2(n.t.left.length)] : N.REACH[0], knockout: !!n.t.left } : null;
  }

  /** Can it go on? A country may have lost too many men; then the tournament is called off. Whoever is hurt makes room for another. */
  function sound(all) {
    const n = job(), by = n && (all || N.byName(N.teams()));
    if (!n) return false;
    if (!n.t.teams.every(k => by.has(k))) { game = null; delete G.W.nation; return false; }
    if (n.k && !game) { // only his place is given to somebody else: the others were chosen by the manager
      const men = by.get(n.k).men, places = slots(n.tac);
      n.xi.forEach((id, s) => {
        if (men.some(p => p.i === id)) return;
        const at = places[s][0], best = men.filter(p => !n.xi.includes(p.i)).sort((a, b) => (b.pos === 'GK') - (a.pos === 'GK') ? ((at === 'GK') === (a.pos === 'GK') ? -1 : 1) : G.rate(b, at) - G.rate(a, at))[0];
        n.xi = n.xi.map((i, q) => q === s ? best.i : i);
      });
    }
    return true;
  }

  // ---------- a match ----------
  /** The engine needs a world with two clubs: for a moment it gets a small one with copies of the men, so that nothing of the match touches the career. */
  function inside(f) { const W = G.W; G.W = game.W; try { return f(game.M); } finally { G.W = W; } }
  function kick() {
    const n = sound() && job(), x = n && next();
    if (!x || game) return;
    const men = (k, c) => team(k).men.map(p => ({ i: p.i, n: p.n, pos: p.pos, a: [...p.a], o: p.o, pot: p.pot, form: p.form, mor: clamp(p.mor, 40, 90), nat: p.nat, age: p.age, c, lp: -1, fit: FRESH, inj: 0, ban: 0, st: [0, 0, 0, 0], y: 0, v: 0, w: 0 })), a = men(n.k, 0), b = men(x.opp, 1);
    const club = (id, k, tac, xi) => ({ id, n: N.name(k), ctry: k, lg: null, tier: 1, rep: team(k).v, form: [], tac, xi });
    const clubs = [club(0, n.k, T.clean(n.tac), [...n.xi]), club(1, x.opp, T.clean({ f: '4-3-3', m: 1, s: 'balanced' }), null)];
    game = { own: G.W, W: { season: G.W.season, step: 0, me: -1, clubs, players: [...a, ...b], log: {} }, M: null, x, at: 0 };
    const W = G.W; G.W = game.W;
    try { clubs[1].xi = G.autoXI(b, clubs[1].tac); game.M = G.Match.create(clubs[0], clubs[1], { neutral: true, own: true, auto: true, led: 0, knockout: x.knockout }); } finally { G.W = W; }
    on();
  }
  /** Plays on to the next stop, or to the end. */
  function on() {
    if (!job() || !game) return;
    const stop = STOPS[game.at++] ?? Infinity;
    inside(M => { while (!M.done && M.min < stop || (stop === STOPS[0] && !M.ev.some(e => e.t === 'ht'))) M.step(); });
    if (game.M.done) over();
  }
  /** What can be seen of the match: { us, them, min, goals: [minute, side, name], shots, done, pens }. */
  function look() {
    if (!job() || !game) return null;
    const M = game.M, name = id => game.W.players.find(p => p.i === id)?.n || '';
    return { opp: game.x.opp, stage: game.x.stage, us: M.h.goals, them: M.a.goals, min: M.min, half: game.at === 1, shots: [M.h.shots, M.a.shots], ball: Math.round(M.poss / Math.max(1, M.ticks) * 100), goals: M.ev.filter(e => e.t === 'goal').map(e => [e.m, e.i, name(e.p)]), reds: M.ev.filter(e => e.t === 'red').map(e => [e.m, e.i, name(e.p)]), done: M.done, pens: M.pens };
  }
  /** It is over: the other matches of that round are played too. */
  function over() {
    const n = job(), M = game.M, all = N.teams(), x = game.x, pens = !!M.pens, won = M.h.goals > M.a.goals || (pens && M.pens[0] > M.pens[1]);
    N.advance(n.t, N.byName(all), { k: n.k, s: [M.h.goals, M.a.goals], pens, won, by: M.ev.filter(e => e.t === 'goal' && e.p >= 0).map(e => e.p) });
    n.log = [...n.log, [x.stage, x.opp, M.h.goals, M.a.goals, pens ? (won ? 1 : 2) : 0]];
  }
  /** The manager has seen the result. */
  const seen = () => { if (game?.M.done) game = null; };
  /** The summer is over for him, or he does not want to: the rest is played without him, and the news are written. */
  function finish() {
    const n = sound() && job();
    if (!n) return;
    const W = G.W, all = N.teams(), t = N.finish(n.t, N.byName(all)), far = n.k ? t.reach[n.k] : 0, cup = N.CUPS[t.cup].n, land = n.k && N.name(n.k);
    game = null;
    const news = N.conclude(t, all);
    if (n.k && far === 6) G.Honours.award(`${cup} winners`, `${land}, ${W.season}`); // with a comma, so that the country is translated by itself
    if (n.k) news.push(far === 6 ? `You have won the ${cup} with ${land}!` : `You reached the ${N.REACH[far]} of the ${cup} with ${land}.`);
    if (n.k) W.coached = [[W.season, t.cup, n.k, far], ...led()].slice(0, KEPT);
    delete W.nation;
    news.forEach(x => G.Market.news(x, 1));
  }
  /** The countries he has led: [[year, tournament, country, how far]], the newest first. */
  const led = () => (Array.isArray(G.W?.coached) ? G.W.coached : []).filter(one);
  // ---------- from a file ----------
  const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, land = k => typeof k === 'string' && Object.hasOwn(N.LANDS, k), lands = l => Array.isArray(l) && l.every(land);
  function whole(n, w) {
    const t = n?.t, cup = t && typeof t.cup === 'string' && Object.hasOwn(N.CUPS, t.cup) && N.CUPS[t.cup], plain = o => o && typeof o === 'object' && !Array.isArray(o);
    if (!cup || n.s !== w.season || !lands(t.teams) || t.teams.length !== cup.size || new Set(t.teams).size !== cup.size || !int(t.round, 0, 3)) return false;
    const has = k => t.teams.includes(k), six = Math.log2(t.left?.length || 1), e = t.end;
    if (e !== null && !(plain(e) && t.round === 3 && has(e.win) && has(e.second) && e.win !== e.second && Array.isArray(e.s) && e.s.length === 2 && e.s.every(v => int(v, 0, 40)) && typeof e.pens === 'boolean')) return false;
    return Array.isArray(t.groups) && t.groups.length === cup.size / 4 && t.groups.every(g => lands(g) && g.length === 4 && g.every(has)) && new Set(t.groups.flat()).size === cup.size
      && plain(t.tab) && plain(t.reach) && plain(t.goals) && t.teams.every(k => Array.isArray(t.tab[k]) && t.tab[k].length === 3 && t.tab[k].every(v => int(v, -99, 99)) && int(t.reach[k], 0, 6)) && Object.entries(t.goals).every(([i, v]) => /^\d+$/.test(i) && int(v, 1, 99))
      && (t.round === 3) === (t.left !== null) && (t.left === null || (lands(t.left) && t.left.every(has) && new Set(t.left).size === t.left.length && int(six, e ? 0 : 1, e ? 0 : 4)))
      && lands(n.of) && n.of.length <= ASK && n.of.every(has) && Array.isArray(n.log) && n.log.length < 9 && n.log.every(l => Array.isArray(l) && l.length === 5 && N.REACH.includes(l[0]) && has(l[1]) && int(l[2], 0, 40) && int(l[3], 0, 40) && int(l[4], 0, 2))
      && (n.k === null || (has(n.k) && Array.isArray(n.xi) && n.xi.length === 11 && new Set(n.xi).size === 11 && n.xi.every(i => w.players.some(p => p.i === i && p.nat === n.k))));
  }
  const one = r => Array.isArray(r) && r.length === 4 && int(r[0], 2000, 9999) && typeof r[1] === 'string' && Object.hasOwn(N.CUPS, r[1]) && land(r[2]) && int(r[3], 0, 6);
  function clean(w) { if (w.coached !== undefined) w.coached = Array.isArray(w.coached) ? w.coached.filter(one).slice(0, KEPT) : []; if (w.nation === undefined) return; if (!whole(w.nation, w)) delete w.nation; else if (w.nation.k) w.nation.tac = T.clean(w.nation.tac); }
  Object.assign(G, { Selector: { job, sound, invite, take, set, put, next, kick, on, look, seen, finish, led, team, slots, clean } });
}
