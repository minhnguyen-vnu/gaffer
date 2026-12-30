// Gaffer: milestones. Things worth remembering that a manager does for the first time, from the first win to the Champions League. Some are read from what the career knows, the others are noted when they happen.
{
  const G = Gaffer, { sum } = G, GOAL = 1, GIANT = 4, LATE = 88, BOY = 18, BIG_FEE = 50000, MANY_GOALS = 30, ABOVE = 5; // BIG_FEE in thousands
  const GROUPS = { first: 'First steps', match: 'Matches', season: 'Seasons', cup: 'Trophies' };
  const won = (f, kind) => f.cups[G.Fame.KINDS.indexOf(kind)];
  /** [group, name, what it takes, how far the manager is (nothing when it is noted at the moment it happens), and how far he has to get] */
  const LIST = {
    win: ['first', 'First win', 'Win a match.', f => f.w, 1],
    deal: ['first', 'First signing', 'Bring in a player.', f => f.deals, 1],
    boy: ['first', 'Trust in youth', 'A player of 18 or younger scores for you.'],
    month: ['first', 'Man of the moment', 'Become manager of the month.', f => f.months, 1],
    hat: ['match', 'Hat-trick', 'One of your players scores three in a match.'],
    big: ['match', 'No mercy', 'Win a match by five goals.', f => f.margin, 5],
    back: ['match', 'Never say die', 'Win after being two goals down.'],
    late: ['match', 'At the last moment', 'Win with a goal in the 88th minute or later.'],
    giant: ['match', 'Giant killers', 'Beat a much stronger club.'],
    pens: ['match', 'Nerves of steel', 'Win a penalty shoot-out.'],
    run10: ['match', 'Hard to beat', 'Go 10 matches without a defeat.', f => f.run, 10],
    run25: ['match', 'A fortress', 'Go 25 matches without a defeat.', f => f.run, 25],
    w50: ['match', 'Fifty wins', 'Win 50 matches.', f => f.w, 50],
    w200: ['match', 'Two hundred wins', 'Win 200 matches.', f => f.w, 200],
    over: ['season', 'Beyond all hopes', 'Finish five places above what your squad was worth.'],
    up: ['season', 'Going up', 'Win promotion.', f => f.ups, 1],
    goals: ['season', 'Goal machine', 'One of your players scores 30 goals in a season.'],
    boot: ['season', 'Golden boot', 'The top scorer of the league plays for you.'],
    sale: ['season', 'Good business', 'Sell a player for €50m or more.', f => f.sale, 1],
    s5: ['season', 'Five seasons', 'Finish five seasons.', f => f.seasons, 5],
    s10: ['season', 'Ten seasons', 'Finish ten seasons.', f => f.seasons, 10],
    second: ['cup', 'Second division title', 'Win a second division.', f => won(f, 'second'), 1],
    cup: ['cup', 'Cup winners', 'Win the cup of a country.', f => won(f, 'cup'), 1],
    league: ['cup', 'League champions', 'Win a first division.', f => won(f, 'first'), 1],
    uel: ['cup', 'Europa League', 'Win the Europa League.', f => won(f, 'uel'), 1],
    ucl: ['cup', 'Kings of Europe', 'Win the Champions League.', f => won(f, 'ucl'), 1],
    double: ['cup', 'The double', 'Win two trophies in one season.', f => f.most, 2],
    treble: ['cup', 'The treble', 'Win three trophies in one season.', f => f.most, 3],
    clean: ['cup', 'Invincible', 'Win a league without a defeat.'],
    lands: ['cup', 'At home everywhere', 'Win the first division of two countries.', f => f.lands, 2],
  };
  const plain = o => o && typeof o === 'object' && !Array.isArray(o);
  /** What the career knows by itself. */
  function facts() {
    const W = G.W, b = G.Honours.book(), titles = W.trophies.map(t => t[0]);
    return {
      w: W.career.w, run: b.best, margin: b.win ? b.win[0] - b.win[1] : 0, deals: W.deals || 0, months: G.Honours.awards().filter(a => a[0] === 'Manager of the month').length,
      cups: G.Fame.tally().t, seasons: W.history.length, ups: W.history.filter(h => h.promoted).length, most: Math.max(0, ...W.history.map(h => h.won.length)),
      sale: (W.moves || []).filter(m => m[1] === 'o' && m[5] >= BIG_FEE).length, lands: Object.values(G.LEAGUES).filter(l => l.cup && titles.includes(l.name)).length,
    };
  }
  let fresh = [], whose = null; // reached since the page last asked, and in which career
  const mine = () => (plain(G.W.medals) ? G.W.medals : {});
  function reach(ids) {
    const W = G.W, got = ids.filter(id => !Object.hasOwn(mine(), id));
    if (!got.length) return;
    W.medals = { ...mine(), ...Object.fromEntries(got.map(id => [id, [W.season, W.me]])) };
    for (const id of got) G.Market.news(`Milestone: ${LIST[id][1]}.`, 1);
    fresh = whose === W ? [...fresh, ...got] : got; whose = W;
  }
  const due = f => Object.keys(LIST).filter(id => LIST[id][3]?.(f) >= LIST[id][4]);
  /** Looks for what has been reached. A career from before there were milestones gets those of its past at once, without a word for each. */
  function check() {
    const W = G.W;
    if (plain(W.medals)) return reach(due(facts()));
    const past = due(facts());
    W.medals = Object.fromEntries(past.map(id => [id, [0, -1]])); // nobody knows when
    if (past.length) G.Market.news(`New: milestones. You have already reached ${past.length} of ${Object.keys(LIST).length}; they are on the club page.`, 1);
  }
  /** After a match of the manager, for what only the match itself knows. */
  function match(X) {
    const i = X.h.c.id === G.W.me ? 0 : 1, us = i ? X.a : X.h, them = i ? X.h : X.a, men = [...us.on, ...us.off], goals = X.ev.filter(e => e.t === 'goal'), ids = [];
    if (men.some(x => x.g >= 3)) ids.push('hat');
    if (men.some(x => x.g >= GOAL && x.p.age <= BOY)) ids.push('boy');
    if (X.pens && X.pens[i] > X.pens[1 - i]) ids.push('pens');
    if (us.goals > them.goals) {
      let up = 0, low = 0;
      for (const e of goals) { up += e.i === i ? 1 : -1; low = Math.min(low, up); }
      const last = goals[goals.length - 1];
      if (low <= -2) ids.push('back');
      if (last?.i === i && last.m >= LATE && us.goals - them.goals === 1) ids.push('late');
      if (them.c.rep - us.c.rep >= GIANT) ids.push('giant');
    }
    reach(ids); check();
  }
  /** At the end of a season. `rep` is its report, `lost` how many league matches were lost: by now the club may be in another league, or in none. */
  function season(rep, lost) {
    const W = G.W, ids = [];
    if (rep.pos === 1 && lost === 0) ids.push('clean');
    if (rep.boot[3] === W.me) ids.push('boot');
    if (G.squad(W.me).some(p => p.st[1] >= MANY_GOALS)) ids.push('goals');
    if (W.target.pos - rep.pos >= ABOVE) ids.push('over');
    reach(ids); check();
  }
  /** Every milestone: { id, group, name, what, at: [season, club] or null, now, goal }. */
  function all() {
    const f = facts(), m = mine();
    return Object.entries(LIST).map(([id, [group, name, what, how, goal]]) => ({ id, group, name, what, at: m[id] || null, now: how ? Math.min(goal, how(f)) : 0, goal: goal || 1 }));
  }
  /** What has been reached since the last call. */
  function news() { const l = whose === G.W ? fresh : []; fresh = []; return l.map(id => LIST[id][1]); }
  function clean(w) {
    if (w.medals === undefined) return;
    w.medals = plain(w.medals) ? Object.fromEntries(Object.entries(w.medals).filter(([id, v]) => Object.hasOwn(LIST, id) && Array.isArray(v) && v.length === 2 && v.every(Number.isInteger) && (v[1] === -1 || w.clubs[v[1]]))) : {};
  }
  Object.assign(G, { Medals: { GROUPS, match, season, check, all, news, clean } });
}
