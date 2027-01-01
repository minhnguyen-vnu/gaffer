// Gaffer, part 3: calendar, leagues, domestic cups, European competitions and the turn of the season.
{
  const G = Gaffer, { LEAGUES, clamp, rnd, pick, gauss, sum, shuffle } = G;
  const WEEKS = 42, FEWEST_MEN = 16, OWN_WORK = .45;
  const EU_WEEKS = [3, 5, 8, 10, 13, 15, 21, 22], EU_KO = { 25: 0, 26: 1, 28: 2, 29: 3, 32: 4, 33: 5, 35: 6, 36: 7, 41: 8 };
  const CUP_WEEKS = { 7: 0, 17: 1, 24: 2, 30: 3, 40: 4 };
  const CUP_NAMES = ['Round of 32', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final'];
  const EU_NAMES = ['Knockout play-off', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final'];
  const EU = { ucl: 'Champions League', uel: 'Europa League' };
  // The weekends without a league match, by the number of rounds, and the Wednesdays on which a league with more than 38 rounds plays too.
  const OFF = { 46: [2, 31, 40, 41], 42: [2, 31, 40, 41], 38: [2, 31, 40, 41], 34: [2, 11, 19, 20, 27, 31, 40, 41], 26: [0, 1, 2, 8, 13, 18, 22, 23, 24, 25, 31, 35, 38, 39, 40, 41] };
  const WEDNESDAYS = { 46: [4, 9, 12, 16, 19, 23, 27, 34], 42: [9, 16, 23, 34] }, FULL_CUP = 32, HALF_CUP = 16;

  const row = () => ({ p: 0, w: 0, d: 0, l: 0, f: 0, a: 0, pts: 0 });
  const table = teams => Object.fromEntries(teams.map(t => [t, row()]));
  function record(tab, h, a, hg, ag) {
    const H = tab[h], A = tab[a];
    H.p++; A.p++; H.f += hg; H.a += ag; A.f += ag; A.a += hg;
    if (hg > ag) { H.w++; A.l++; H.pts += 3; } else if (hg < ag) { A.w++; H.l++; A.pts += 3; } else { H.d++; A.d++; H.pts++; A.pts++; }
  }
  const sorted = tab => Object.keys(tab).map(Number).sort((x, y) => { const X = tab[x], Y = tab[y]; return Y.pts - X.pts || (Y.f - Y.a) - (X.f - X.a) || Y.f - X.f || G.club(y).rep - G.club(x).rep; });

  function roundRobin(teams) {
    const t = shuffle(teams), n = t.length, half = [];
    for (let r = 0; r < n - 1; r++) {
      const day = [];
      for (let i = 0; i < n / 2; i++) { const a = t[i], b = t[n - 1 - i]; day.push((i === 0 ? r % 2 : i % 2) ? [b, a] : [a, b]); }
      half.push(day);
      t.splice(1, 0, t.pop());
    }
    return [...half, ...half.map(d => d.map(([h, a]) => [a, h]))];
  }
  /** Eight league-phase rounds: nobody meets a club from home or the same club twice. */
  function europeRounds(teams) {
    for (let attempt = 0; attempt < 400; attempt++) {
      const met = new Set(), homes = Object.fromEntries(teams.map(t => [t, 0])), rounds = [];
      const same = (a, b) => G.club(a).ctry === G.club(b).ctry && G.club(a).ctry !== 'OTH';
      for (let r = 0; r < 8; r++) {
        let day = null;
        for (let k = 0; k < 60 && !day; k++) {
          const left = shuffle(teams), list = [];
          while (left.length) {
            const a = left.pop(), j = left.findIndex(b => !same(a, b) && !met.has(a < b ? a + '-' + b : b + '-' + a));
            if (j < 0) break;
            list.push([a, left.splice(j, 1)[0]]);
          }
          if (list.length === teams.length / 2) day = list;
        }
        if (!day) break;
        rounds.push(day.map(([a, b]) => { met.add(a < b ? a + '-' + b : b + '-' + a); const [h, w] = homes[a] < homes[b] || (homes[a] === homes[b] && Math.random() < .5) ? [a, b] : [b, a]; homes[h]++; return [h, w]; }));
      }
      if (rounds.length === 8) return rounds;
    }
    return Array.from({ length: 8 }, () => { const t = shuffle(teams); return Array.from({ length: teams.length / 2 }, (_, i) => [t[i * 2], t[i * 2 + 1]]); });
  }

  const date = (week, mid) => { const y = G.W.season, d = new Date(y, 7, 22); d.setDate(22 + ((6 - d.getDay() + 7) % 7) + week * 7 - (mid ? 3 : 0)); return d; };
  const when = (d, o = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) => window.Lang ? Lang.date(d, o) : d.toLocaleDateString('en-GB', o);
  const seasonName = (y = G.W.season) => `${y}/${String(y + 1).slice(2)}`;

  function calendar() {
    const cal = [{ k: 'pre', w: -1 }];
    for (let w = 0; w < WEEKS; w++) {
      const e = EU_WEEKS.indexOf(w);
      if (e >= 0) cal.push({ k: 'E', w, r: e, mid: 1 });
      if (w in EU_KO && w !== 41) cal.push({ k: 'K', w, r: EU_KO[w], mid: 1 });
      if (w in CUP_WEEKS && w !== 40) cal.push({ k: 'C', w, r: CUP_WEEKS[w], mid: 1 });
      if (WEDNESDAYS[46].includes(w) && G.leagues().some(k => LEAGUES[k].up)) cal.push({ k: 'L', w, mid: 1 });
      if (!OFF[38].includes(w)) cal.push({ k: 'L', w });
      if (w === 40) cal.push({ k: 'C', w, r: 4 });
      if (w === 41) cal.push({ k: 'K', w, r: 8 });
    }
    cal.push({ k: 'end', w: 41 });
    return cal;
  }
  /** Which round a league with `n` rounds plays on this step, or -1. */
  function roundOf(n, { w, mid }) {
    const off = OFF[n], extra = WEDNESDAYS[n] || [];
    if (mid ? !extra.includes(w) : off.includes(w)) return -1;
    return w - off.filter(x => x < w).length + extra.filter(x => x < w || (x === w && !mid)).length;
  }
  /** The clubs of a national cup: 32 of them, or 16 where a country has fewer. The first division goes first, then the best of the others; reserve sides stay at home. The manager's club is always there. */
  function cupField(k) {
    const W = G.W, first = c => c.id === W.me ? 2 : c.tier === 1 ? 1 : 0, all = W.clubs.filter(c => c.ctry === k && (c.own === undefined || c.id === W.me)).sort((a, b) => first(b) - first(a) || b.rep - a.rep);
    return all.slice(0, all.length < FULL_CUP ? HALF_CUP : FULL_CUP).map(c => c.id);
  }
  /** A new cup. One with 16 clubs starts with the round of 16, and its first round stays empty. */
  const newCup = k => { const alive = shuffle(cupField(k)); return { name: LEAGUES[k].cup, alive, rounds: alive.length < FULL_CUP ? [[]] : [], win: null }; };
  const inWindow = () => G.Days.inWindow();

  function startSeason() {
    const W = G.W;
    W.step = 0; W.closed = 0; W.seen = {}; W.cal = calendar(); W.lg = {}; W.cup = {}; W.eu = {}; W.talks = {}; delete W.warn;
    for (const k of G.leagues()) {
      const L = LEAGUES[k], teams = W.clubs.filter(c => c.lg === k).map(c => c.id);
      if (!OFF[(teams.length - 1) * 2]) throw new Error(`${L.name} cannot be played with ${teams.length} clubs`);
      W.lg[k] = { teams, rounds: roundRobin(teams), tab: table(teams) };
      if (L.cup) W.cup[k] = newCup(k);
    }
    for (const k of ['ucl', 'uel']) {
      const teams = entrants(k);
      W.eu[k] = { teams, rounds: europeRounds(teams), tab: table(teams), ko: [], win: null };
    }
    for (const c of W.clubs) c.form = [];
    for (const p of W.players) { p.st = [0, 0, 0, 0]; delete p.by; delete p.leg; p.y = 0; p.ban = 0; p.fit = 92 + rnd(8); }
    W.log = {}; // the manager's own matches, by step
    W.split = W.season; // from here on goals are also counted per competition
    for (const c of W.clubs) while (G.squad(c.id).length < FEWEST_MEN) academy(c); // a few small clubs are short of players in the data
    W.target = target(W.me);
    G.Clause.write(!W.clauses && !W.history.length);
    G.Ledger.book(); // a new career, too, begins its books with the season
    G.Cups.draws();
    G.People.mark(true);
    G.Days.season(true);
    W.startValue = Math.round(sum(G.squad(W.me), p => p.v));
  }
  function entrants(k) {
    const W = G.W;
    // First season: the real 2026/27 field, topped up to 36 where a club is outside this game's data.
    if (!W.euNext) { const real = W.clubs.filter(c => c.eu === (k === 'ucl' ? 1 : 2)).map(c => c.id); return fill(real, k === 'ucl' ? W.clubs.filter(c => c.eu === 2).map(c => c.id) : W.clubs.filter(c => c.eu === 1).map(c => c.id)); }
    return fill(W.euNext[k], W.euNext[k === 'ucl' ? 'uel' : 'ucl']);
  }
  const EUROPE_ABROAD = new Set(['OTH']);
  function fill(ids, taken) {
    const ucl = G.W.eu.ucl?.teams || [], out = [...new Set(ids)].filter(id => !ucl.includes(id)).slice(0, 36), spare = G.W.clubs.filter(c => EUROPE_ABROAD.has(c.ctry) && c.uefa !== 0 && !out.includes(c.id) && !taken.includes(c.id) && !ucl.includes(c.id)).sort((a, b) => b.rep - a.rep);
    while (out.length < 36 && spare.length) out.push(spare.shift().id);
    return out;
  }
  const PROUD = .5, PATIENT = .15; // how much a better and a worse last season counts for what they want now
  /** What the board asks for. `late`: the manager comes in the middle of a season, and what has happened so far is not his fault. */
  function target(id, late) {
    const W = G.W, c = G.club(id), teams = W.lg[c.lg].teams, strong = [...teams].sort((a, b) => G.Stature.pull(G.club(b)) - G.Stature.pull(G.club(a))).indexOf(id) + 1, n = teams.length, L = W.lg[c.lg];
    const h = W.history[0], last = h?.club === c.n && h.league === LEAGUES[c.lg].name && h.season === seasonName(W.closed ? W.season : W.season - 1) && Number.isInteger(h.pos) ? h.pos : strong, due = Math.round(strong + (last - strong) * (last < strong ? PROUD : PATIENT));
    const gone = late ? Math.min(1, L.tab[id].p / L.rounds.length) : 0, rank = Math.max(due, Math.round(due + (position(id) - due) * Math.min(1, gone * 1.4)));
    const safe = n - LEAGUES[c.lg].down, up = c.own === undefined ? LEAGUES[c.lg].up || 0 : 0;
    if (up && rank <= up) return { pos: rank, slack: up, text: 'Win promotion' };
    if (rank < 3) return { pos: rank, slack: rank + 1, text: rank === 1 ? 'Finish in the top two' : 'Finish in the top three' };
    if (rank <= 4) return { pos: rank, slack: 5, text: 'Finish in the top five' };
    if (rank <= 8) return { pos: rank, slack: rank + 3, text: `Finish in the top ${rank + 2}` };
    if (rank <= Math.min(13, safe - 2)) return { pos: rank, slack: Math.min(safe, rank + 3), text: 'A comfortable mid-table finish' };
    return { pos: Math.min(rank, safe), slack: safe, text: 'Stay up' };
  }

  // ---------- fixtures of a calendar step ----------
  /** Every match of a step: [{ h, a, comp, label, opts, done(M) }] */
  function matches(step = G.W.cal[G.W.step]) {
    const W = G.W, out = [];
    if (step.k === 'K' || step.k === 'C') G.Cups.draws();
    if (step.k === 'L') for (const [k, L] of Object.entries(W.lg)) {
      const r = roundOf(L.rounds.length, step);
      if (r < 0) continue;
      for (const f of L.rounds[r]) if (f.length === 2) out.push({ h: f[0], a: f[1], comp: 'L', key: k, label: `${LEAGUES[k].name}, matchday ${r + 1}`, opts: {}, done: M => { f.push(M.h.goals, M.a.goals); record(L.tab, f[0], f[1], f[2], f[3]); } });
    }
    if (step.k === 'E') for (const [k, E] of Object.entries(W.eu)) for (const f of E.rounds[step.r]) if (f.length === 2) out.push({ h: f[0], a: f[1], comp: 'E', key: k, label: `${EU[k]}, matchday ${step.r + 1}`, opts: {}, done: M => { f.push(M.h.goals, M.a.goals); record(E.tab, f[0], f[1], f[2], f[3]); } });
    if (step.k === 'K') for (const [k, E] of Object.entries(W.eu)) {
      const n = Math.floor(step.r / 2), final = step.r === 8, second = step.r % 2 === 1;
      for (const t of E.ko[n].ties) {
        if (final) { if (t.w == null) out.push({ h: t.a, a: t.b, comp: 'K', key: k, label: `${EU[k]} final`, opts: { neutral: true, knockout: true }, done: M => { t.l1 = [M.h.goals, M.a.goals]; t.pens = M.pens; t.w = M.winner(); E.win = t.w; } }); }
        else if (!second) { if (!t.l1) out.push({ h: t.a, a: t.b, comp: 'K', key: k, label: `${EU[k]}, ${EU_NAMES[n].toLowerCase()}, first leg`, opts: {}, done: M => { t.l1 = [M.h.goals, M.a.goals]; } }); }
        else if (t.w == null) out.push({ h: t.b, a: t.a, comp: 'K', key: k, label: `${EU[k]}, ${EU_NAMES[n].toLowerCase()}, second leg`, opts: { knockout: true, agg: [t.l1[1], t.l1[0]] }, done: M => { t.l2 = [M.a.goals, M.h.goals]; t.pens = M.pens && [M.pens[1], M.pens[0]]; t.w = M.winner(); } });
      }
    }
    if (step.k === 'C') for (const [k, C] of Object.entries(W.cup)) {
      for (const t of C.rounds[step.r] || []) if (t.w == null) out.push({ h: t.a, a: t.b, comp: 'C', key: k, label: `${C.name}, ${CUP_NAMES[step.r].toLowerCase()}`, opts: { knockout: true, neutral: step.r === 4 }, done: M => { t.s = [M.h.goals, M.a.goals]; t.pens = M.pens; t.w = M.winner(); C.alive = C.alive.filter(x => x !== (t.w === t.a ? t.b : t.a)); if (step.r === 4) C.win = t.w; } });
    }
    return out;
  }
  /** The manager's next fixture from the current step on, for the home screen. */
  function nextFixture() {
    const W = G.W;
    for (let i = W.step; i < W.cal.length; i++) {
      const s = W.cal[i];
      if (s.k === 'K' || s.k === 'C') { if (i !== W.step && !drawn(s)) continue; }
      const m = matches(s).find(x => x.h === W.me || x.a === W.me);
      if (m) return { ...m, step: s, date: date(s.w, s.mid), now: i === W.step && !G.Days.left() };
    }
    return null;
  }
  /** Every match of the manager's season that is known so far, played or not. */
  function schedule(id = G.W.me) {
    const W = G.W, out = [], own = x => x[0] === id || x[1] === id;
    W.cal.forEach((s, step) => {
      const add = (label, comp, h, a, score, pens) => out.push({ step, date: date(Math.max(0, s.w), s.mid), label, comp, h, a, s: score || null, pens: pens || null, neutral: (s.k === 'C' && s.r === 4) || (s.k === 'K' && s.r === 8) });
      if (s.k === 'L') for (const [k, L] of Object.entries(W.lg)) { const r = L.teams.includes(id) ? roundOf(L.rounds.length, s) : -1, f = r >= 0 && L.rounds[r].find(own); if (f) add(`${LEAGUES[k].name}, matchday ${r + 1}`, 'L', f[0], f[1], f.length > 2 && [f[2], f[3]]); }
      if (s.k === 'E') for (const [k, E] of Object.entries(W.eu)) { const f = E.rounds[s.r]?.find(own); if (f) add(`${EU[k]}, matchday ${s.r + 1}`, 'E', f[0], f[1], f.length > 2 && [f[2], f[3]]); }
      if (s.k === 'C') for (const C of Object.values(W.cup)) { const t = C.rounds[s.r]?.find(x => x.a === id || x.b === id); if (t) add(`${C.name}, ${CUP_NAMES[s.r].toLowerCase()}`, 'C', t.a, t.b, t.s, t.pens); }
      if (s.k === 'K') for (const [k, E] of Object.entries(W.eu)) {
        const n = Math.floor(s.r / 2), t = E.ko[n]?.ties.find(x => x.a === id || x.b === id);
        if (!t) continue;
        const name = `${EU[k]}${s.r === 8 ? ' final' : `, ${EU_NAMES[n].toLowerCase()}`}`;
        if (s.r % 2 === 0) add(name, 'E', t.a, t.b, t.l1, s.r === 8 && t.pens); else add(name, 'E', t.b, t.a, t.l2 && [t.l2[1], t.l2[0]], t.pens && [t.pens[1], t.pens[0]]);
      }
    });
    return out;
  }
  const drawn = s => s.k === 'C' ? !!G.W.cup[G.club(G.W.me).ctry]?.rounds[s.r] : s.k === 'K' ? !!G.W.eu.ucl.ko[Math.floor(s.r / 2)] && (s.r % 2 === 0 || !!G.W.eu.ucl.ko[Math.floor(s.r / 2)].ties[0].l1) : true;

  const position = (id = G.W.me) => { const c = G.club(id); return c.lg ? sorted(G.W.lg[c.lg].tab).indexOf(id) + 1 : 0; };
  const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  // ---------- after each round: growth (recovery happens day by day, see days.js) ----------
  /** Weekly growth and decline. A season adds up to roughly +4 for a talented regular. `effort` is how much the manager's team has trained: 1 is usual. */
  function develop(effort = 1) {
    G.People.mark();
    const W = G.W, focus = { attack: [1, 3], defence: [4, 5], fitness: [0, 7], passing: [2, 3] }[W.train];
    for (const p of W.players) {
      const mine = p.c === W.me;
      let ch = 0;
      G.Renewal.fade(p);
      if (p.o < p.pot && p.age < 29) ch = .03 + (p.pot - p.o) * .011 * (p.age < 22 ? 1.2 : .8) * (p.st[0] > 4 ? 1.25 : .7) * G.Renewal.speed(p);
      if (mine) ch *= (1 + .1 * G.Club.levels().t) * G.Staff.growth(p) * effort;
      if (!ch || Math.random() > .5) continue;
      const own = mine ? G.People.focus(p) : null, i = own != null && Math.random() < OWN_WORK ? own : mine && focus && Math.random() < .5 ? pick(focus) : Math.floor(rnd(8));
      p.a[i] = clamp(+(p.a[i] + ch * (ch < .5 ? 5 : 3) * rnd(.5, 1.5)).toFixed(1), 15, 99);
      G.refresh(p);
      if (mine && focus && p.age < 30 && Math.random() < .12) { const j = pick(focus); p.a[j] = Math.min(99, p.a[j] + .3); G.refresh(p); }
    }
  }

  // ---------- the end of a season ----------
  /** The places in Europe that the league `k` with the final table `s` has earned go into `next`. */
  function places(k, s, next) {
    const W = G.W, L = LEAGUES[k], cup = W.cup[k].win, late = cup != null && G.club(cup).lg === k && s.indexOf(cup) >= L.ucl + L.uel;
    let q = 0, e = 0;
    if (!L.uel) return;
    for (const id of s) { if (next.ucl.includes(id)) continue; if (q < L.ucl) { next.ucl.push(id); q++; } else if (e < L.uel - (late ? 1 : 0)) { next.uel.push(id); e++; } }
    if (cup != null && G.club(cup).own === undefined && ![...next.ucl, ...next.uel].includes(cup)) next.uel.push(cup);
  }
  /** Up and down in one country. Below the last division that is played wait a few clubs, and the best of them come up. A reserve side only plays in the second division while its first team is in the first. Gives who came `up` to the first division and went `down` from it, and who had to `leave` the second. */
  function turn(k) {
    const W = G.W, L = LEAGUES[k], b = G.leagues().includes(L.below) ? L.below : null, set = (c, tier, lg) => { c.tier = tier; c.lg = lg; };
    const waiting = (tier, n, may = () => true) => W.clubs.filter(c => c.ctry === k && c.tier === tier && may(c)).map(c => [c.rep + gauss() * 2.2, c]).sort((x, y) => y[0] - x[0]).slice(0, n).map(x => x[1]);
    const down = sorted(W.lg[k].tab).slice(-L.down).map(G.club);
    if (!b) { const up = waiting(2, L.down); down.forEach(c => set(c, 2, null)); up.forEach(c => set(c, 1, k)); return { up, down, leave: [] }; }
    const second = sorted(W.lg[b].tab).map(G.club), up = second.filter(c => c.own === undefined).slice(0, L.down), rest = second.filter(c => !up.includes(c));
    const above = id => up.some(c => c.id === id) || (G.club(id).lg === k && !down.some(c => c.id === id)), may = c => c.own === undefined || above(c.own);
    const leave = [...new Set([...rest.filter(c => !may(c)), ...rest.slice(-LEAGUES[b].down)])], come = waiting(3, leave.length, may);
    leave.splice(come.length); // never more than can be replaced
    down.forEach(c => set(c, 2, b)); up.forEach(c => set(c, 1, k)); leave.forEach(c => set(c, 3, null)); come.forEach(c => set(c, 2, b));
    return { up, down, leave };
  }
  function closeSeason() {
    const W = G.W, me = G.club(W.me), rep = { season: seasonName(), club: me.n, pos: position(), of: W.lg[me.lg].teams.length, league: LEAGUES[me.lg].name, target: W.target.text, won: [], champs: [], down: [], up: [] };
    rep.met = rep.pos <= W.target.slack;
    rep.team = G.Honours.eleven(me.lg); // before anybody goes up or down
    [rep.mvp, rep.young] = G.Honours.prizes(me.lg);
    for (const [x, title] of [[rep.mvp, 'Player of the season'], [rep.young, 'Young player of the season']]) if (x?.[3] === W.me) G.Honours.award(title, `${x[0]}, ${rep.season}`);
    // The best of the manager's own league. Goals are counted for each competition since December 2026; the season in which an older career came along has only all together.
    const { teams, tab } = W.lg[me.lg], league = W.players.filter(p => teams.includes(p.c)), own = W.split === W.season, count = i => p => own ? p.by?.L?.[i] || 0 : p.st[i + 1], top = (f, l) => [...l].sort((a, b) => f(b) - f(a))[0];
    [rep.boot, rep.maker] = [0, 1].map(i => (p => [p.n, count(i)(p), G.club(p.c).n, p.c])(top(count(i), league)));
    const lost = tab[W.me].l;
    const next = { ucl: [], uel: [] };
    if (W.eu.ucl.win != null) next.ucl.push(W.eu.ucl.win);
    if (W.eu.uel.win != null && !next.ucl.includes(W.eu.uel.win)) next.ucl.push(W.eu.uel.win);
    for (const k of G.leagues()) {
      const L = LEAGUES[k], s = sorted(W.lg[k].tab);
      if (L.cup || k === me.lg) rep.champs.push([L.name, G.club(s[0]).n]);
      if (s[0] === W.me) rep.won.push(L.name);
      if (L.cup) places(k, s, next);
      if (L.cup && W.cup[k].win === W.me) rep.won.push(L.cup);
    }
    const second = me.lg !== me.ctry; // before anybody moves
    for (const k of G.leagues()) if (LEAGUES[k].cup) { const { up, down, leave } = turn(k), out = second ? leave : down; if (k === me.ctry) Object.assign(rep, { up: up.map(c => c.n), down: out.map(c => c.n), relegated: out.includes(me), promoted: up.includes(me) }); }
    for (const k of ['ucl', 'uel']) if (W.eu[k].win === W.me) rep.won.push(EU[k]);
    rep.champs.push([EU.ucl, G.club(W.eu.ucl.win).n], [EU.uel, G.club(W.eu.uel.win).n]);
    rep.world = G.Globe.best(rep.champs);
    if (rep.world[0]) { const [n, c, , , id] = rep.world[0]; G.Market.news(`Best player in the world: ${n} (${c}).`, id === W.me ? 1 : 0); if (id === W.me) G.Honours.award('Best player in the world', `${n}, ${rep.season}`); }
    const abroad = W.clubs.filter(c => c.ctry === 'OTH' && c.uefa !== 0 && !next.ucl.includes(c.id) && !next.uel.includes(c.id)).sort((a, b) => b.rep + gauss() * 2 - a.rep - gauss() * 2).map(c => c.id);
    while (next.ucl.length < 36 && abroad.length) next.ucl.push(abroad.shift());
    while (next.uel.length < 36 && abroad.length) next.uel.push(abroad.shift());
    W.euNext = { ucl: next.ucl.slice(0, 36), uel: next.uel.slice(0, 36) };
    const mine = G.squad(W.me).filter(p => p.st[0] > 9);
    rep.star = mine.length ? (p => [p.n, (p.st[3] / p.st[0]).toFixed(2)])(top(p => p.st[3] / p.st[0], mine)) : null;
    const men = G.Annals.lines([G.Annals.years()[0]]), most = i => (x => [x.n, x.v[i]])([...men].sort((a, b) => b.v[i] - a.v[i])[0]);
    if (men.length) rep.best = [most(G.Annals.GOALS), most(G.Annals.ASSISTS)];
    rep.won.forEach(t => W.trophies.push([t, rep.season, me.n]));
    W.history.unshift(rep);
    W.closed = 1; G.Fans.season(rep);
    G.Medals.season(rep, lost);
    return rep;
  }
  const FIRST = ['Luca', 'Noah', 'Mateo', 'Hugo', 'Leo', 'Adam', 'Theo', 'Oscar', 'Samuel', 'Marco', 'Jonas', 'Elias', 'Rafael', 'Ivan', 'Enzo', 'Tom', 'Milan', 'Nico', 'Felix', 'Amir', 'Daniel', 'Victor', 'Pablo', 'Karim', 'Emil'];
  const LAST = { ENG: ['Ashdown', 'Whitlock', 'Marsden', 'Hartwell', 'Kingsley', 'Pembury', 'Thornley'], ESP: ['Arribas', 'Montalvo', 'Quintana', 'Salcedo', 'Verdejo', 'Lozoya'], ITA: ['Bellandi', 'Corsini', 'Fabbrini', 'Marchesi', 'Rovelli', 'Tarducci'], GER: ['Brandner', 'Eichholz', 'Kestner', 'Lindauer', 'Rothfuss', 'Weidmann'], FRA: ['Aubertin', 'Chastel', 'Delorme', 'Fontenay', 'Marchand', 'Verdier'], OTH: ['Horvat', 'Nilsen', 'Pereira', 'Demir', 'Kovac', 'Aydin', 'Lopes'],
    POR: ['Abrantes', 'Bettencourt', 'Carvalhal', 'Figueira', 'Louro', 'Quaresma'], NED: ['Bakhuis', 'Dijkgraaf', 'Hoogland', 'Kuipers', 'Terpstra', 'Verhagen'], BEL: ['Claessens', 'Delvaux', 'Goossens', 'Lambrechts', 'Renard', 'Wouters'], TUR: ['Akbulut', 'Çetinkaya', 'Erdemli', 'Karaca', 'Özdemir', 'Yalçın'] };
  // In Vietnam the family name comes first and the given name last.
  const FAMILY = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô'], MIDDLE = ['Văn', 'Đức', 'Minh', 'Quang', 'Hữu', 'Thanh', 'Ngọc', 'Tuấn', 'Xuân', 'Công'], GIVEN = ['An', 'Bảo', 'Cường', 'Đạt', 'Dũng', 'Hiếu', 'Hùng', 'Khang', 'Long', 'Nam', 'Phong', 'Phúc', 'Quân', 'Sơn', 'Thắng', 'Tiến', 'Toàn', 'Trung', 'Việt'];
  /** A name of this country. `a`, `b` and `c` (from 0 to 1) say which one. */
  const boyName = (ctry, a = Math.random(), b = Math.random(), c = Math.random()) => { const at = (l, x) => l[Math.min(l.length - 1, Math.floor(x * l.length))]; return ctry === 'VIE' ? `${at(FAMILY, a)} ${at(MIDDLE, b)} ${at(GIVEN, c)}` : `${at(FIRST, a)} ${at(LAST[ctry] || LAST.OTH, b)}`; };
  const NAT = { ENG: 'ENG', ESP: 'ESP', ITA: 'ITA', GER: 'GER', FRA: 'FRA', POR: 'POR', NED: 'NED', BEL: 'BEL', TUR: 'TUR', VIE: 'VIE', OTH: 'POR' };
  /** A boy of 17 from the academy of a club. With `wait` he is only presented: `enrol` makes him a player of the club. */
  function academy(c, only, wait) {
    const W = G.W, plus = c.id === W.me ? G.Club.levels(c).a : 0, pos = only || pick(G.POS), plain = clamp(c.rep - rnd(12, 22) + plus * 1.2, 46, 72), gift = G.Renewal.gift(plain), o = gift?.o ?? plain;
    const p = { i: -1, n: boyName(c.ctry), dob: '', age: 17, nat: NAT[c.ctry], pos, c: c.id, v: 0, ct: W.season + 3, foot: pick(['right', 'right', 'left']), h: pos === 'GK' || pos === 'CB' ? 188 : 178, lp: -1, ls: null, a: Array.from({ length: 8 }, () => clamp(o + gauss() * 7, 25, 85)), pot: 0, est: 2, fit: 95, form: 6.7, mor: 70, inj: 0, ban: 0, y: 0, st: [0, 0, 0, 0] };
    const k = o / G.rate(p); p.a = p.a.map(v => +clamp(v * k, 20, 90).toFixed(1));
    G.refresh(p);
    p.pot = Math.max(p.o, gift?.pot ?? Math.round(clamp(p.o + rnd(8, 24) + plus * .8 + (Math.random() < .08 ? 8 : 0), p.o, 93)));
    p.v = G.worth(p); p.w = G.wageFor(p, c);
    return wait ? p : enrol(p, c.id);
  }
  function enrol(p, id) {
    const W = G.W;
    p.i = Math.max(...W.byId.keys()) + 1; p.c = id;
    W.players.push(p); W.byId.set(p.i, p); G.squad(id).push(p);
    return p;
  }
  /** Birthdays, loans home, contracts, retirements, youth, budgets; then the new fixtures. */
  const FEWEST = 18, PILLARS = 7, RENEW = .85;
  /** @param fresh true when the manager has just arrived: the club has then trimmed its squad like every other club. */
  function rollover(fresh = false) {
    const W = G.W, me = W.me, news = [];
    G.Annals.close();
    W.season++; W.inbox = []; // last season's questions are over
    if (G.Growth?.due()) news.push(G.Growth.join());
    const pillars = new Set(W.clubs.filter(c => c.id !== me).flatMap(c => [...G.squad(c.id)].sort((a, b) => Math.max(b.o, b.age < 22 ? b.pot - 5 : 0) - Math.max(a.o, a.age < 22 ? a.pot - 5 : 0)).slice(0, PILLARS)).map(p => p.i));
    for (const p of [...W.players]) {
      p.age++; p.paid = 0;
      if (p.lp >= 0) { const back = p.lp; p.lp = -1; delete p.opt; if (back !== p.c && G.club(back)) { if (back === me) G.Ledger.moved('h', p, p.c); else if (p.c === me) G.Ledger.moved('g', p, back); G.move(p, back); G.Settle.back(p); } }
      if (G.Renewal.stops(p)) { if (p.c === me) { news.push(p.bye ? `${p.n} has ended his career, as he said he would.` : `${p.n} has retired.`); G.Ledger.moved('t', p, -1); } p.gone = 1; G.move(p, -1); continue; }
      if (pillars.has(p.i) && p.c >= 0 && p.c !== me && p.age < 34 && p.ct - W.season <= 1 && Math.random() < RENEW) p.ct = W.season + 3 + Math.floor(rnd(2)); // clubs do not let the contracts of their best men run out
      if (p.c >= 0 && p.ct < W.season) {
        if (p.c === me) { news.push(`${p.n} left on a free transfer: his contract ran out.`); G.Ledger.moved('e', p, -1); G.move(p, -1); p.free = 1; }
        else if (Math.random() < .86) p.ct = W.season + 1 + Math.floor(rnd(4)); else { p.free = 1; G.move(p, -1); }
      }
      if (p.c >= 0) { const target = G.worth(p); p.v = Math.round((p.v * .45 + target * .55) / 50) * 50; }
    }
    W.players = W.players.filter(p => !p.gone); W.byId = new Map(W.players.map(p => [p.i, p]));
    // free agents find clubs; every squad gets a couple of academy graduates
    for (const p of W.players) if (p.c < 0 && Math.random() < .7) { const c = pick(W.clubs.filter(q => q.id !== me && Math.abs(q.rep - p.o) < 5 && G.squad(q.id).length < 30)); if (c) { p.free = 0; p.ct = W.season + 2; G.move(p, c.id); p.w = G.wageFor(p, c); } }
    for (const c of W.clubs) {
      if (c.id === me) G.Youth.summer(c).forEach(p => { G.Ledger.moved('y', p, me); news.push(`${p.n} (${p.age}, ${p.pos}) steps up from your academy.`); });
      else for (let i = G.Renewal.boys(G.squad(c.id).length); i > 0; i--) academy(c);
    }
    // A summer in which many contracts end must not leave the manager without a team.
    const men = G.squad(me), start = men.length;
    while (men.length < FEWEST || men.filter(p => p.pos === 'GK').length < 2) {
      const want = men.filter(p => p.pos === 'GK').length < 2 ? 'GK' : G.slotsOf(G.club(me).tac).map(q => q[0]).filter(q => q !== 'GK').sort((a, b) => men.filter(p => p.pos === a).length - men.filter(p => p.pos === b).length)[0];
      G.Ledger.moved('y', academy(G.club(me), want), me);
    }
    if (men.length > start) news.push(`So many players have left that ${men.length - start === 1 ? 'one more boy comes' : `${men.length - start} more boys come`} up from the academy. Find some new men soon.`);
    G.Renewal.reserves();
    for (const [c, got] of G.Renewal.strengthen()) if (c.lg === G.club(me).lg) news.push(`${c.n} ${W.lg[c.lg]?.teams.includes(c.id) ? 'want to do better' : 'have come up'} and sign ${got.length > 1 ? `${got.slice(0, -1).join(', ')} and ${got.at(-1)}` : got[0]}.`);
    for (const c of W.clubs) { const left = c.budget; G.setupClubSeason(c, left); }
    for (const c of W.clubs) if (c.id !== me || fresh) for (const p of [...G.squad(c.id)].filter(q => q.pos !== 'GK').sort((a, b) => a.o - b.o).slice(0, Math.max(0, G.squad(c.id).length - 30))) { const to = pick(W.clubs.filter(q => q.id !== me && q.rep < c.rep && G.squad(q.id).length < 28)); if (to) G.move(p, to.id); }
    G.Club.keepers(); // nobody spends July without a goalkeeper
    startSeason();
    G.Days.season(false); // from the first of July
    G.Dugout.summer();
    return news;
  }
  const FRESH = .75, KEEP = [.7, .3]; // new money in summer; what stays of the old: of a usual budget, and of everything above it
  /** What the manager may keep of last year's transfer money. A club does not pile up money for ever: it pays debts and builds. */
  const kept = (left, usual) => Math.min(left, usual) * KEEP[0] + Math.max(0, left - usual) * KEEP[1];
  G.setupClubSeason = (c, left) => {
    const W = G.W, mine = c.id === W.me, f = c.tac.f;
    const rep = W.history[0], own = rep?.club === c.n, bonus = mine ? ((own ? rep.won.length * 18 + (rep.met ? 12 : -6) : 0) + (W.euNext.ucl.includes(c.id) ? 25 : W.euNext.uel.includes(c.id) ? 8 : 0)) * 1000 * G.coin(c) : 0;
    const tac = { ...c.tac };
    G.setupClub(c);
    if (mine) { c.tac = tac; c.tac.f = f; c.budget = Math.round(Math.max(3000 * G.coin(c), c.budget * FRESH + kept(left, c.budget) + bonus)); c.wageCap = Math.max(Math.round((G.wages(c.id) + G.Staff.wages()) * 1.08), c.wageCap || 0); }
    for (const p of G.squad(c.id)) if (!mine) p.w = G.wageFor(p, c);
    if (mine) G.Ledger.book(); // the new season begins with this budget
  };

  Object.assign(G, { Season: { ROUNDS: Object.keys(OFF).map(Number), EU, EU_NAMES, CUP_NAMES, startSeason, matches, schedule, nextFixture, sorted, position, ordinal, roundOf, date, when, seasonName, inWindow, develop, closeSeason, rollover, academy, enrol, target, boyName } });
}
