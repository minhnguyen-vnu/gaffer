// Gaffer: the knock-out rounds of every cup. Draws a round as soon as it can be drawn, lays the rounds out as a map to the final, and says where a club stands.
{
  const G = Gaffer, S = G.Season, MATCHDAYS = 8, FINAL = 4, SIZES = { eu: [8, 8, 4, 2, 1], cup: [16, 8, 4, 2, 1] };
  const decided = ties => ties.every(t => t.w != null), has = (t, id) => t.a === id || t.b === id, pairs = l => Array.from({ length: l.length / 2 }, (_, i) => [l[i * 2], l[i * 2 + 1]]);
  const coin = () => Math.random() < .5, tie = (a, b) => ({ a, b, w: null });

  // ---------- draws ----------
  /**
   * The road to a European final from the final table `s`. Places 1 and 2, 3 and 4 and so on go to opposite halves, so the two best can only meet in the final.
   * Each of the top eight waits for one play-off. `mix` draws who of each pair goes where; without it the table decides.
   */
  function roads(s, mix) {
    const two = k => { const q = [s[k * 2], s[k * 2 + 1]]; return mix && coin() ? q.reverse() : q; }, seeds = Array(8), ties = Array(8);
    [0, 3, 2, 1].forEach((k, at) => {
      const top = two(k), high = two(7 - k), low = two(8 + k);
      [at, 7 - at].forEach((pos, i) => { seeds[pos] = top[i]; ties[pos] = tie(low[i], high[i]); });
    });
    return { seeds, ties };
  }
  /** The top eight in the order of the map. A career from before the map existed gets the order of its table. */
  const seedsOf = (E, s) => { const top = s.slice(0, 8); return Array.isArray(E.seeds) && E.seeds.length === 8 && top.every(id => E.seeds.includes(id)) ? E.seeds : roads(s, false).seeds; };
  function europe(E, n) {
    const s = S.sorted(E.tab);
    if (!n) { const r = roads(s, true); E.seeds = r.seeds; return r.ties; }
    const win = E.ko[n - 1].ties.map(t => t.w);
    if (n === 1) return seedsOf(E, s).map((b, i) => tie(win[i], b));
    return pairs(win).map(([x, y]) => s.indexOf(x) > s.indexOf(y) ? tie(x, y) : tie(y, x)); // the better one of the table plays the second match at home
  }
  /** Domestic cups draw every round anew. The smaller club plays at home in the early rounds. */
  function cup(C, r) {
    return pairs(G.shuffle(C.alive)).map(([x, y]) => { const X = G.club(x).tier, Y = G.club(y).tier; return r > 2 || X > Y ? tie(x, y) : Y > X || coin() ? tie(y, x) : tie(x, y); });
  }
  /** Draw every round that can be drawn now, and tell the manager about his own part in it. True when something was drawn. */
  function draws() {
    const W = G.W;
    let any = false;
    for (const [k, E] of Object.entries(W.eu)) {
      const n = E.ko.length;
      if (n > FINAL || !(n ? decided(E.ko[n - 1].ties) : Object.values(E.tab).every(t => t.p >= MATCHDAYS))) continue;
      E.ko.push({ name: S.EU_NAMES[n], ties: europe(E, n) }); any = true;
      tell(S.EU[k], S.EU_NAMES[n], E.ko[n].ties, !n && E.teams.includes(W.me) && S.sorted(E.tab).indexOf(W.me) + 1);
    }
    for (const C of Object.values(W.cup)) {
      const r = C.rounds.length;
      if (r > FINAL || (r && !decided(C.rounds[r - 1]))) continue;
      C.rounds.push(cup(C, r)); any = true;
      tell(C.name, S.CUP_NAMES[r], C.rounds[r]);
    }
    return any;
  }
  function tell(name, round, ties, place) {
    const me = G.W.me, t = ties.find(x => has(x, me)), news = G.Market.news;
    if (t) { const o = G.club(t.a === me ? t.b : t.a); return news(`${name} draw: you meet ${o.n} in the ${round.toLowerCase()}.`, 1); }
    if (place && place <= 8) news(`${name}: you finished ${S.ordinal(place)} and go straight to the round of 16.`, 1);
    else if (place) news(`${name}: you finished ${S.ordinal(place)}. Your European season is over.`, 1);
  }

  // ---------- the map ----------
  const dates = (E, n) => G.W.cal.filter(s => E ? s.k === 'K' && Math.floor(s.r / 2) === n : s.k === 'C' && s.r === n).map(s => S.date(s.w, s.mid));
  /**
   * `first` is the first round that is played: 1 in a cup with 16 clubs.
   * One column per round, with the ties in the order in which their winners meet. Rounds that are not drawn yet hold empty ties that know where their clubs come from (`from`).
   * Before a European knock-out phase starts, the map shows what the present table would mean (`guess`). Null when there is nothing to show at all.
   */
  function tree(key) {
    const W = G.W, E = W.eu[key], C = E ? null : W.cup[key.slice(1)], sizes = E ? SIZES.eu : SIZES.cup, names = E ? S.EU_NAMES : S.CUP_NAMES, table = E && S.sorted(E.tab), first = C && C.rounds[0]?.length === 0 ? 1 : 0;
    const guess = !!E && !E.ko.length, plan = guess ? roads(table, false) : null, rounds = guess ? [plan.ties] : E ? E.ko.map(k => k.ties) : C.rounds;
    if (!rounds.length || (guess && !Object.values(E.tab).some(t => t.p))) return null;
    const cols = [], seeds = plan ? plan.seeds : E ? seedsOf(E, table) : null;
    let order = [...rounds.at(-1)];
    for (let r = rounds.length - 1; r >= first; r--) {
      cols[r] = order;
      const before = rounds[r - 1], winner = id => before.find(t => t.w === id) || { a: null, b: null, w: null };
      if (r > first) order = E && r === 1 ? order.map(t => winner(t.a)) : order.flatMap(t => [winner(t.a), winner(t.b)].sort((x, y) => before.indexOf(x) - before.indexOf(y))); // clubs keep their place from draw to draw
    }
    for (let r = rounds.length; r <= FINAL; r++) cols[r] = Array.from({ length: sizes[r] }, (_, i) => ({ a: null, b: E && r === 1 ? seeds[i] : null, w: null, from: !E ? null : r === 1 ? [cols[0][i]] : [cols[r - 1][i * 2], cols[r - 1][i * 2 + 1]] }));
    if (first) cols[0] = [];
    return { key, first, europe: !!E, name: E ? S.EU[key] : C.name, guess, drawn: guess ? 0 : rounds.length, cols, names, dates: names.map((_, n) => dates(E, n)), win: E ? E.win : C.win };
  }
  /** Goals of a tie, both matches added up; null before it has begun. */
  const score = t => t.s ? t.s : t.l1 ? [t.l1[0] + (t.l2?.[0] || 0), t.l1[1] + (t.l2?.[1] || 0)] : null;

  /** Where a club stands in a cup: { name, state: 'in' | 'out' | 'won', text }, or null when it does not take part. */
  function road(key, id = G.W.me) {
    const W = G.W, E = W.eu[key], C = E ? null : W.cup[key.slice(1)], rounds = E ? E.ko.map(k => k.ties) : C.rounds, names = E ? S.EU_NAMES : S.CUP_NAMES, name = E ? S.EU[key] : C.name;
    if (E ? !E.teams.includes(id) : !C.alive.includes(id) && !rounds.some(r => r.some(t => has(t, id)))) return null;
    if ((E || C).win === id) return { name, state: 'won', text: 'You won it.' };
    const at = rounds.findLastIndex(r => r.some(t => has(t, id))), place = E ? S.sorted(E.tab).indexOf(id) + 1 : 0;
    if (at < 0) {
      if (!E) return { name, state: 'in', text: 'The first round is not drawn yet.' };
      const left = MATCHDAYS - E.tab[id].p, where = `${S.ordinal(place)} of ${E.teams.length}`;
      if (left === MATCHDAYS) return { name, state: 'in', text: `${MATCHDAYS} matches to play in the league phase.` };
      if (!rounds.length) return { name, state: 'in', text: `${where}, ${left} ${left === 1 ? 'match' : 'matches'} to go in the league phase.` };
      const wait = place <= 8 && rounds[0][seedsOf(E, S.sorted(E.tab)).indexOf(id)];
      return wait ? { name, state: 'in', text: `Straight into the round of 16, against ${G.club(wait.a).n} or ${G.club(wait.b).n}.` } : { name, state: 'out', text: `Out after the league phase, ${where}.` };
    }
    const t = rounds[at].find(x => has(x, id)), mine = t.a === id, o = G.club(mine ? t.b : t.a).n, s = score(t), res = s && (mine ? `${s[0]}-${s[1]}` : `${s[1]}-${s[0]}`), round = names[at];
    if (t.w == null) return { name, state: 'in', text: `${round} against ${o}${s ? `, ${res} after the first match` : ''}.` };
    return t.w === id ? { name, state: 'in', text: `Through to the next round after beating ${o}.` } : { name, state: 'out', text: `Out in the ${round.toLowerCase()} against ${o}, ${res}${t.pens ? ' and penalties' : ''}.` };
  }

  Object.assign(G, { Cups: { draws, tree, road, score } });
}
