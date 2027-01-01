// Gaffer: the summers of the national teams. Every four years the World Cup, two years later the European Championship and the Copa América, played with the men of this career. Who went far there has had no holiday: until November his legs recover more slowly. A champion comes back happy.
{
  const G = Gaffer, { clamp, gauss, weighted } = G;
  // [name, confederation]: E Europe, S South America, N North America, F Africa, A Asia
  const LANDS = Object.fromEntries(`ESP Spain E|FRA France E|ENG England E|GER Germany E|POR Portugal E|NED Netherlands E|ITA Italy E|BEL Belgium E|NOR Norway E|TUR Turkey E|SWE Sweden E|SUI Switzerland E|SRB Serbia E|DEN Denmark E|CRO Croatia E|POL Poland E|UKR Ukraine E|AUT Austria E|GRE Greece E|SCO Scotland E|WAL Wales E|CZE Czech Republic E|IRL Ireland E|HUN Hungary E|BIH Bosnia and Herzegovina E|GEO Georgia E|SVK Slovakia E|KOS Kosovo E|ALB Albania E|SVN Slovenia E|ISL Iceland E|NIR Northern Ireland E|ROU Romania E|ISR Israel E|FIN Finland E
BRA Brazil S|ARG Argentina S|URU Uruguay S|COL Colombia S|ECU Ecuador S|CHI Chile S|VEN Venezuela S|USA United States N|CAN Canada N|MEX Mexico N|JAM Jamaica N|CUW Curaçao N
MAR Morocco F|CIV Ivory Coast F|SEN Senegal F|NGA Nigeria F|ALG Algeria F|CMR Cameroon F|GHA Ghana F|COD DR Congo F|MLI Mali F|BFA Burkina Faso F|GUI Guinea F|EGY Egypt F|TUN Tunisia F|CPV Cape Verde F
JPN Japan A|KOR South Korea A|AUS Australia A|KSA Saudi Arabia A|VIE Vietnam A`.split(/[|\n]/).map(l => [l.slice(0, 3), [l.slice(4, -2), l.at(-1)]]));
  const CUPS = { W: { n: 'World Cup', size: 32, quota: { E: 13, S: 6, N: 3, F: 6, A: 4 } }, E: { n: 'European Championship', size: 24, quota: { E: 24 } }, A: { n: 'Copa América', size: 8, quota: { S: 5, N: 3 } } };
  const SQUAD = 26, LEAST = 16, LUCK = 1.6, GOALS = 1.28, GAP = .07, KEPT = 12; // LESS: what a man recovers less for every round that he survived, and in which months (July is 6). Men a country takes along; men without whom it cannot play; how much qualifying is a matter of luck; goals of two equal teams; what a point of strength is worth; tournaments that are remembered
  const REACH = ['group stage', 'round of 32', 'round of 16', 'quarter-final', 'semi-final', 'final', 'title'], LESS = .05, MONTHS = [6, 7, 8, 9], EYE = { ST: 1, LW: .7, RW: .7, AM: .6, CM: .3, DM: .15, LB: .08, RB: .08, CB: .1, GK: 0 };
  const name = k => LANDS[k]?.[0] || k;
  /** Which tournaments are played in the summer of this year. */
  const cups = year => year % 4 === 2 ? ['W'] : year % 4 === 0 ? ['E', 'A'] : [];
  /** Every country that has a team, with its men and how strong it is. */
  function teams() {
    const by = new Map();
    for (const p of G.W.players) if (LANDS[p.nat] && !p.inj) by.set(p.nat, [...(by.get(p.nat) || []), p]);
    return [...by].map(([k, l]) => {
      const men = l.sort((a, b) => b.o - a.o).slice(0, SQUAD), keeper = l.find(p => p.pos === 'GK'), all = men.includes(keeper) || !keeper ? men : [...men.slice(0, -1), keeper];
      const xi = G.autoXI(all, '4-3-3').map(G.player).filter(Boolean);
      return { k, men: all, xi, v: G.sum(xi, p => p.o) / Math.max(1, xi.length), n: l.length, keeper };
    }).filter(t => t.n >= LEAST && t.keeper && t.xi.length === 11);
  }
  const DREAM = .15; // Vietnam at a World Cup: most of the strong countries of Asia have no men in this game, or it would be there every time
  /** Who has qualified. */
  function field(all, { size, quota }) {
    const list = all.filter(t => t.k !== 'VIE' || Math.random() < DREAM).map(t => ({ ...t, form: t.v + gauss() * LUCK })).sort((a, b) => b.form - a.form), took = Object.entries(quota).flatMap(([c, n]) => list.filter(t => LANDS[t.k][1] === c).slice(0, n));
    return [...took, ...list.filter(t => !took.includes(t) && quota[LANDS[t.k][1]])].slice(0, size).sort((a, b) => b.v - a.v);
  }
  const poisson = m => { const stop = Math.exp(-m); let n = 0, p = Math.random(); while (p > stop) { n++; p *= Math.random(); } return n; };
  /** One match: [goals, goals], and who scored. In a knockout a draw goes to penalties. */
  function play(a, b, scorers, knockout) {
    const s = [[a, b], [b, a]].map(([x, y]) => poisson(clamp(GOALS * Math.exp(GAP * (x.v - y.v)), .2, 4)));
    [a, b].forEach((t, i) => { for (let g = 0; g < s[i]; g++) { const p = weighted(t.xi, q => EYE[q.pos] * (q.o / 80) ** 4); scorers.set(p, (scorers.get(p) || 0) + 1); } });
    return { s, pens: knockout && s[0] === s[1], win: s[0] > s[1] || (s[0] === s[1] && Math.random() < .5) ? a : b };
  }
  /** A whole tournament, or null. Gives { cup, win, second, s, pens, best: [player, goals], reach: how far each country came }. */
  function tournament(cup, all) {
    const list = field(all, CUPS[cup]);
    if (list.length < CUPS[cup].size) return null; // after many years a country may have too few men
    const n = list.length / 4, groups = Array.from({ length: n }, () => []), scorers = new Map(), reach = new Map(), table = new Map(list.map(t => [t, [0, 0, 0]]));
    for (let pot = 0; pot < 4; pot++) G.shuffle(list.slice(pot * n, pot * n + n)).forEach((t, i) => groups[i].push(t)); // one of each strength in every group
    for (const g of groups) for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const { s } = play(g[i], g[j], scorers); [[g[i], 0], [g[j], 1]].forEach(([t, k]) => { const r = table.get(t), d = s[k] - s[1 - k]; r[0] += d > 0 ? 3 : d ? 0 : 1; r[1] += d; r[2] += s[k]; }); }
    const order = (a, b) => { const x = table.get(a), y = table.get(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2] || b.v - a.v; }, sorted = groups.map(g => [...g].sort(order)), firsts = sorted.map(g => g[0]), seconds = sorted.map(g => g[1]), need = 2 ** Math.ceil(Math.log2(n * 2));
    for (const t of list) reach.set(t.k, 0);
    let left = [...firsts.sort(order), ...seconds.sort(order), ...sorted.map(g => g[2]).sort(order).slice(0, need - n * 2)], last = null;
    while (left.length > 1) { // the best against the last, as far as it goes
      const stage = 6 - Math.log2(left.length), half = left.length / 2, next = [];
      for (const t of left) reach.set(t.k, stage);
      for (let i = 0; i < half; i++) { const a = left[i], b = left[left.length - 1 - i], r = play(a, b, scorers, true); last = { a, b, ...r }; next.push(r.win); }
      left = next;
    }
    reach.set(left[0].k, 6);
    const second = last.win === last.a ? last.b : last.a, best = [...scorers].sort((x, y) => y[1] - x[1] || y[0].o - x[0].o)[0];
    return { cup, win: last.win.k, second: second.k, s: last.win === last.a ? last.s : [last.s[1], last.s[0]], pens: last.pens, best, reach, list };
  }
  /** The summer between two seasons: plays what is due, notes who was there and gives the news for the manager, the most important last. */
  function summer() {
    const W = G.W, news = [], due = cups(W.season);
    for (const p of W.players) delete p.tour;
    if (!due.length) return news;
    const all = teams();
    for (const cup of due) {
      const t = tournament(cup, all), { n } = CUPS[cup], own = [];
      if (!t) continue;
      for (const team of t.list) for (const p of team.men) {
        const far = t.reach.get(team.k);
        if (far) p.tour = [W.season, cup, far];
        if (far === 6) p.mor = clamp(p.mor + 14, 10, 100);
        if (p.c === W.me) own.push([p, far]);
      }
      W.nats = [[W.season, cup, t.win, t.second, t.s, t.pens ? 1 : 0, [t.best[0].n, t.best[0].nat, t.best[1]]], ...past()].slice(0, KEPT);
      news.push(`${n} ${W.season}: ${name(t.win)} beat ${name(t.second)} ${t.s[0]}-${t.s[1]}${t.pens ? ' on penalties' : ''} in the final.`, `Top scorer of the ${n}: ${t.best[0].n} (${name(t.best[0].nat)}), ${t.best[1]} goals.`);
      for (const [p, far] of own.filter(([, f]) => f > 2).sort((a, b) => a[1] - b[1]).slice(-4)) news.push(far === 6 ? `${p.n} has won the ${n} with ${name(p.nat)}.` : `${p.n} reached the ${REACH[far]} of the ${n} with ${name(p.nat)}.`);
      if (own.length) news.push(own.length > 1 ? `${own.length} of your players were at the ${n}. Whoever went far has tired legs until November.` : `${own[0][0].n} was at the ${n}.`);
    }
    return news;
  }
  const toured = (t, season) => Array.isArray(t) && t.length === 3 && t[0] === season && !!CUPS[t[1]] && Number.isInteger(t[2]) && t[2] > 0 && t[2] < REACH.length;
  const tired = p => !!p.tour && toured(p.tour, G.W.season) && MONTHS.includes(G.Days.date(G.Days.now()).getMonth());
  /** How much of the usual recovery he has: 1, or less after a long summer. */
  const weary = p => tired(p) ? 1 - LESS * p.tour[2] : 1;
  /** That in words, for his page, or null. */
  const word = p => !tired(p) ? null : `He ${p.tour[2] === 6 ? `won the ${CUPS[p.tour[1]].n}` : `reached the ${REACH[p.tour[2]]} of the ${CUPS[p.tour[1]].n}`} this summer and had no holiday: he recovers ${Math.round(LESS * p.tour[2] * 100)}% more slowly until November.`;
  const whole = r => Array.isArray(r) && r.length === 7 && Number.isInteger(r[0]) && CUPS[r[1]] && LANDS[r[2]] && LANDS[r[3]] && Array.isArray(r[4]) && r[4].length === 2 && r[4].every(v => Number.isInteger(v) && v >= 0 && v < 40) && (r[5] === 0 || r[5] === 1) && Array.isArray(r[6]) && typeof r[6][0] === 'string' && r[6][0].length < 80 && !!LANDS[r[6][1]] && Number.isInteger(r[6][2]);
  /** Earlier tournaments, the newest first. */
  const past = () => (Array.isArray(G.W?.nats) ? G.W.nats : []).filter(whole);
  function clean(w) { if (w.nats !== undefined) w.nats = Array.isArray(w.nats) ? w.nats.filter(whole).slice(0, KEPT) : []; for (const p of w.players) if (p.tour !== undefined && !toured(p.tour, w.season)) delete p.tour; }
  Object.assign(G, { Nations: { CUPS, LANDS, REACH, name, cups, teams, field, tournament, summer, weary, word, past, clean } });
}
