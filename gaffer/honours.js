// Gaffer: what is remembered. Awards of the month, the team of the season, and the records of the manager.
{
  const G = Gaffer, S = G.Season, M = G.Market, { clamp } = G, BEST = 6, ENOUGH = 3, GOAL = .25, PLEASED = 3, YOUNG = 21;
  const SHAPE = [['GK', 50, 5], ['LB', 14, 25], ['CB', 37, 20], ['CB', 63, 20], ['RB', 86, 25], ['CM', 24, 47], ['CM', 50, 42], ['CM', 76, 47], ['LW', 17, 74], ['ST', 50, 82], ['RW', 83, 74]];
  /** Who may stand where in the team of the season. */
  const FITS = { GK: ['GK'], LB: ['LB', 'RB'], RB: ['RB', 'LB'], CB: ['CB'], CM: ['CM', 'DM', 'AM'], LW: ['LW', 'RW', 'AM'], RW: ['RW', 'LW', 'AM'], ST: ['ST'] };
  const plain = o => o && typeof o === 'object' && !Array.isArray(o), num = Number.isFinite;

  // ---------- the month ----------
  /** Marks of the present month in the manager's league: { id: [matches, sum of marks, goals] }. */
  function month() {
    const W = G.W, s = W.cal[W.step], d = S.date(Math.max(0, s.w), s.mid), key = `${G.club(W.me).lg}|${d.getFullYear()}-${d.getMonth()}`;
    const good = o => plain(o) && Object.values(o).every(v => Array.isArray(v) && v.length === 3 && v.every(num));
    if (!plain(W.mon) || W.mon.key !== key || !good(W.mon.p) || !good(W.mon.t)) W.mon = { key, p: {}, t: {}, own: 0 };
    return W.mon;
  }
  /** Called for every finished league match of the manager's league. */
  function note(X) {
    const m = month(), d = X.h.goals - X.a.goals;
    if (X.h.c.id === G.W.me || X.a.c.id === G.W.me) m.own = (m.own || 0) + 1; // matches he led himself
    [[X.h, d], [X.a, -d]].forEach(([s, gd]) => {
      const t = m.t[s.c.id] ||= [0, 0, 0]; t[0]++; t[1] += gd > 0 ? 3 : gd ? 0 : 1; t[2] += gd;
      for (const x of [...s.on, ...s.off]) { const p = m.p[x.p.i] ||= [0, 0, 0]; p[0]++; p[1] = +(p[1] + x.r).toFixed(1); p[2] += x.g; }
    });
  }
  /** At the end of a month: the manager and the player of the month. `step` is the one just played, `next` the one to come. */
  function close(step, next) {
    const W = G.W, m = W.mon, a = S.date(Math.max(0, step.w), step.mid), b = next && S.date(next.w, next.mid);
    if (!plain(m?.t) || !plain(m.p) || (b && next.k !== 'end' && a.getMonth() === b.getMonth())) return;
    const lg = G.club(W.me).lg, name = G.LEAGUES[lg]?.name, title = a.toLocaleDateString('en-GB', { month: 'long' });
    const club = Object.entries(m.t).filter(([id, t]) => t[0] >= ENOUGH && (+id !== W.me || m.own === t[0])).sort((x, y) => y[1][1] / y[1][0] - x[1][1] / x[1][0] || y[1][2] - x[1][2])[0];
    const score = p => p[1] / p[0] + p[2] / p[0] * GOAL, man = Object.entries(m.p).map(([i, v]) => [G.player(+i), v]).filter(([p, v]) => p && v[0] >= ENOUGH).sort((x, y) => score(y[1]) - score(x[1]))[0];
    W.mon = null;
    if (!club || !man || !name || !m.key.startsWith(`${lg}|`)) return;
    const mine = +club[0] === W.me, ours = man[0].c === W.me;
    if (ours) { man[0].mor = clamp(man[0].mor + 6, 10, 100); award('Player of the month', `${man[0].n}, ${title} ${a.getFullYear()}`); }
    M.news(`${name}, player of the month in ${title}: ${man[0].n}${man[0].c >= 0 ? ` of ${ours ? 'your team' : G.club(man[0].c).n}` : ''}.`, ours ? 1 : 0);
    if (mine) { W.conf = clamp(W.conf + PLEASED, 0, 100); award('Manager of the month', `${title} ${a.getFullYear()}`); }
    M.news(`${name}, manager of the month in ${title}: ${mine ? 'you!' : `the manager of ${G.club(+club[0]).n}`}`, mine ? 1 : 0);
  }
  const award = (t, d) => { const W = G.W; W.awards = [[t, d], ...awards()].slice(0, 40); };
  const awards = () => (Array.isArray(G.W.awards) ? G.W.awards : []).filter(a => Array.isArray(a) && typeof a[0] === 'string' && typeof a[1] === 'string');

  // ---------- the team of the season ----------
  /** The best eleven of a league by average mark, for players with at least half of the matches: [[name, club id, mark, place on the pitch]]. */
  function eleven(lg) {
    const W = G.W, list = W.players.filter(p => p.c >= 0 && W.lg[lg].teams.includes(p.c)), most = Math.max(1, ...list.map(p => p.st[0])), good = list.filter(p => p.st[0] >= most * .5).map(p => [p, p.st[3] / p.st[0]]).sort((a, b) => b[1] - a[1]), places = SHAPE.map(() => null);
    // From the best mark down: everybody takes a free place he can play in, his own position first.
    for (const [p, r] of good) {
      const free = i => !places[i], own = SHAPE.findIndex((q, i) => free(i) && q[0] === p.pos), at = own >= 0 ? own : SHAPE.findIndex((q, i) => free(i) && FITS[q[0]].includes(p.pos));
      if (at >= 0) places[at] = { n: p.n, c: p.c, r: +r.toFixed(2), x: SHAPE[at][1], y: SHAPE[at][2] };
      if (places.every(Boolean)) break;
    }
    return places.filter(Boolean);
  }

  /** The player of the season of a league and the best one of 21 or younger: [[name, mark, club, club id], the same], null for nobody. Goals count too, as in the awards of the month. */
  function prizes(lg) {
    const W = G.W, list = W.players.filter(p => p.c >= 0 && W.lg[lg].teams.includes(p.c)), most = Math.max(1, ...list.map(p => p.st[0]));
    const score = p => p.st[3] / p.st[0] + p.st[1] / p.st[0] * GOAL, good = list.filter(p => p.st[0] >= most * .5).sort((a, b) => score(b) - score(a));
    return [good[0], good.find(p => p.age <= YOUNG)].map(p => p ? [p.n, (p.st[3] / p.st[0]).toFixed(2), G.club(p.c).n, p.c] : null);
  }

  // ---------- the manager's records ----------
  /** The book of records. A career from before it existed starts with this season: the numbers of the men who were here from its first day, and the reports for those who came later. */
  const whole = b => plain(b) && plain(b.men) && num(b.run) && num(b.best) && (b.win === null || (Array.isArray(b.win) && num(b.win[0]) && num(b.win[1]) && typeof b.win[2] === 'string')) && (b.buy === null || (Array.isArray(b.buy) && typeof b.buy[0] === 'string' && num(b.buy[1])));
  function book() {
    const W = G.W, b = W.book;
    if (whole(b)) return b;
    const out = W.book = { men: {}, run: 0, best: 0, win: null, buy: null };
    const all = G.club(W.me).lg ? S.schedule().filter(x => x.s) : [], led = all.slice(Math.max(0, all.length - W.career.p)); // matches before he took the club are not his
    for (const m of led) {
      const l = W.log?.[m.step], home = m.h === W.me;
      result(out, home ? m.s[0] : m.s[1], home ? m.s[1] : m.s[0], home ? m.a : m.h);
      if (l && Array.isArray(l.r)) for (const x of l.r) if (Array.isArray(x) && G.player(x[0])?.paid) man(out, x[0], x[3], x[4]);
    }
    if (led.length === all.length) for (const p of G.squad(W.me)) if (!p.paid && p.bor !== W.season && p.st[0]) out.men[p.i] = [p.n, p.st[0], p.st[1], p.st[2]];
    return out;
  }
  function man(b, id, g, a) {
    const p = G.player(id);
    if (!p) return;
    const m = b.men[id] ||= [p.n, 0, 0, 0];
    m[1]++; m[2] += num(g) ? g : 0; m[3] += num(a) ? a : 0;
  }
  function result(b, f, a, opp) {
    b.run = f < a ? 0 : b.run + 1; b.best = Math.max(b.best, b.run);
    if (f > a && (!b.win || f - a > b.win[0] - b.win[1] || (f - a === b.win[0] - b.win[1] && f > b.win[0]))) b.win = [f, a, G.club(opp).n, S.seasonName()];
  }
  /** Called after every match of the manager. */
  function own(X) {
    if (!whole(G.W.book)) return void book(); // a new book already knows this match
    const b = book(), home = X.h.c.id === G.W.me, us = home ? X.h : X.a, them = home ? X.a : X.h;
    result(b, us.goals, them.goals, them.c.id);
    for (const x of [...us.on, ...us.off]) man(b, x.p.i, x.g, x.as);
    const list = Object.entries(b.men);
    if (list.length > 150) b.men = Object.fromEntries(list.sort((x, y) => y[1][1] + y[1][2] * 3 - x[1][1] - x[1][2] * 3).slice(0, 100)); // long careers keep the names that matter
  }
  function bought(p, cost) { const b = book(); if (cost > (b.buy?.[1] || 0)) b.buy = [p.n, cost, S.seasonName()]; }
  /** The best of the book for one column: 1 matches, 2 goals, 3 assists. */
  const leaders = (k, n = 3) => Object.values(book().men).filter(m => Array.isArray(m) && num(m[k]) && m[k] > 0).sort((a, b) => b[k] - a[k]).slice(0, n);

  Object.assign(G, { Honours: { note, close, award, awards, prizes, eleven, book, own, bought, leaders, BEST, SHAPE, FITS } });
}
