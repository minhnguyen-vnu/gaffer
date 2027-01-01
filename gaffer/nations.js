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
  const ROUNDS = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
  /** A tournament that has not begun, or null when a country has too few men. It is plain data, countries by their three letters, so that it can be saved in the middle. */
  function begin(cup, all) {
    const list = field(all, CUPS[cup]);
    if (list.length < CUPS[cup].size) return null; // after many years a country may have too few men
    const n = list.length / 4, groups = Array.from({ length: n }, () => []);
    for (let pot = 0; pot < 4; pot++) G.shuffle(list.slice(pot * n, pot * n + n)).forEach((t, i) => groups[i].push(t.k)); // one of each strength in every group
    return { cup, teams: list.map(t => t.k), groups, tab: Object.fromEntries(list.map(t => [t.k, [0, 0, 0]])), reach: Object.fromEntries(list.map(t => [t.k, 0])), goals: {}, round: 0, left: null, end: null };
  }
  /** Who meets whom now: [[country, country]], or nothing when it is over. */
  const pairs = t => t.end ? [] : t.left ? t.left.slice(0, t.left.length / 2).map((k, i) => [k, t.left[t.left.length - 1 - i]]) : t.groups.flatMap(g => ROUNDS[t.round].map(([a, b]) => [g[a], g[b]]));
  const order = (t, by) => (a, b) => { const x = t.tab[a], y = t.tab[b]; return y[0] - x[0] || y[1] - x[1] || y[2] - x[2] || (by.get(b)?.v || 0) - (by.get(a)?.v || 0); };
  /** Plays one round. `mine`: the match that the manager has led, { k, s: [for, against], pens, won, by: [ids of his scorers and theirs] }. */
  function advance(t, by, mine = null) {
    const next = [];
    for (const [a, b] of pairs(t)) {
      const own = mine && (mine.k === a || mine.k === b), flip = own && mine.k === b, scorers = new Map();
      const r = own ? { s: flip ? [mine.s[1], mine.s[0]] : mine.s, pens: mine.pens, win: mine.won === flip ? b : a } : (({ s, pens, win }) => ({ s, pens, win: win.k }))(play(by.get(a), by.get(b), scorers, !!t.left));
      for (const [id, g] of own ? mine.by.map(i => [i, 1]) : [...scorers].map(([p, g]) => [p.i, g])) t.goals[id] = (t.goals[id] || 0) + g;
      if (!t.left) [[a, 0], [b, 1]].forEach(([k, i]) => { const c = t.tab[k], d = r.s[i] - r.s[1 - i]; c[0] += d > 0 ? 3 : d ? 0 : 1; c[1] += d; c[2] += r.s[i]; });
      else { next.push(own ? (mine.won ? mine.k : mine.k === a ? b : a) : r.win); if (t.left.length === 2) t.end = { win: next[0], second: next[0] === a ? b : a, s: next[0] === a ? r.s : [r.s[1], r.s[0]], pens: !!r.pens }; }
    }
    if (t.left) t.left = next;
    else if (++t.round === ROUNDS.length) { // the first two of every group, and the best thirds until it is a power of two; the best meets the last
      const by3 = order(t, by), sorted = t.groups.map(g => [...g].sort(by3)), place = i => sorted.map(g => g[i]).sort(by3), need = 2 ** Math.ceil(Math.log2(t.groups.length * 2));
      t.left = [...place(0), ...place(1), ...place(2).slice(0, need - t.groups.length * 2)];
    }
    for (const k of t.left || []) t.reach[k] = 6 - Math.log2(t.left.length);
    return t;
  }
  const finish = (t, by) => { while (!t.end) advance(t, by); return t; };
  const byName = all => new Map(all.map(t => [t.k, t]));
  /** The man with most goals: [player, goals]. Who has stopped in the meantime is forgotten. */
  const scorer = t => Object.entries(t.goals).map(([i, n]) => [G.player(+i), n]).filter(([p]) => p).sort((x, y) => y[1] - x[1] || y[0].o - x[0].o)[0] || null;
  /** A whole tournament at once, or null. */
  function tournament(cup, all) { const t = begin(cup, all); return t && finish(t, byName(all)); }
  /** A tournament is over: who was there is tired, the champions are happy, and it is written down. Gives the news, the most important last. */
  function conclude(t, all) {
    const W = G.W, by = byName(all), { n } = CUPS[t.cup], own = [], news = [], best = scorer(t), { win, second, s, pens } = t.end;
    const first = t.groups.length && 6 - Math.ceil(Math.log2(t.groups.length * 2)), played = far => ROUNDS.length + Math.max(0, Math.min(far, 5) - first + 1); // the round after the groups, and how many matches that makes
    for (const k of t.teams) for (const p of by.get(k)?.xi || []) G.Caps.add(p, played(t.reach[k]), t.goals[p.i] || 0);
    for (const k of t.teams) for (const p of by.get(k)?.men || []) {
      const far = t.reach[k];
      if (far) p.tour = [W.season, t.cup, far];
      if (far === 6) p.mor = clamp(p.mor + 14, 10, 100);
      if (p.c === W.me) own.push([p, far]);
    }
    if (best) W.nats = [[W.season, t.cup, win, second, s, pens ? 1 : 0, [best[0].n, best[0].nat, best[1]]], ...past()].slice(0, KEPT);
    news.push(`${n} ${W.season}: ${name(win)} beat ${name(second)} ${s[0]}-${s[1]}${pens ? ' on penalties' : ''} in the final.`);
    if (best) news.push(`Top scorer of the ${n}: ${best[0].n} (${name(best[0].nat)}), ${best[1]} goals.`);
    for (const [p, far] of own.filter(([, f]) => f > 2).sort((a, b) => a[1] - b[1]).slice(-4)) news.push(far === 6 ? `${p.n} has won the ${n} with ${name(p.nat)}.` : `${p.n} reached the ${REACH[far]} of the ${n} with ${name(p.nat)}.`);
    if (own.length) news.push(own.length > 1 ? `${own.length} of your players were at the ${n}. Whoever went far has tired legs until November.` : `${own[0][0].n} was at the ${n}.`);
    return news;
  }
  /** The summer between two seasons: plays what is due and gives the news. A country may want the manager for it: that tournament waits for him (selector.js). */
  function summer() {
    const W = G.W, due = cups(W.season);
    for (const p of W.players) delete p.tour;
    delete W.nation;
    if (!due.length) return [];
    const all = teams(), ready = due.map(cup => begin(cup, all)).filter(Boolean), asked = G.Selector.invite(ready, all);
    return ready.filter(t => t !== asked).flatMap(t => conclude(finish(t, byName(all)), all));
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
  Object.assign(G, { Nations: { CUPS, LANDS, REACH, ROUNDS, name, cups, teams, byName, field, play, begin, pairs, order, advance, finish, conclude, scorer, tournament, summer, weary, word, past, clean } });
}
