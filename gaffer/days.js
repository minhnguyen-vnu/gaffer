// Gaffer: the calendar. The season is lived day by day: training, recovery, transfers and events all happen on a date.
// `W.day` is today, counted from 1 July of the season. Without it (a career from before the calendar) today is the day of the next round.
{
  const G = Gaffer, S = G.Season, { clamp, rnd, pick } = G, DAY = 864e5, num = Number.isFinite;
  const PLANS = {
    rest: { n: 'Day off', t: 'The most recovery, and everybody is happy. Nobody improves.', fit: 1.5, work: 0, mor: .5 },
    light: { n: 'Recovery', t: 'Easy running and massage. Tired legs come back.', fit: 1.25, work: .5 },
    train: { n: 'Training', t: 'A normal day. Your players recover and improve.', fit: 1, work: 1 },
    tactics: { n: 'Match plan', t: 'You practise for the next opponent. Your team plays a little better in that match.', fit: .85, work: .7, prep: 1 },
    hard: { n: 'Hard training', t: 'Young players improve faster. Costs strength, and somebody can get hurt.', fit: .25, work: 1.9, risk: .004 },
  };
  const USUAL = .8, PREP = 2, AWAY = .6, TRIP = 9, FRIENDLIES = [16, 26, 37], CAMP = 6, LEAVE = 9;

  // ---------- dates ----------
  const zero = (y = G.W.season) => new Date(y, 6, 1), index = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - zero()) / DAY);
  const date = i => { const d = zero(); d.setDate(1 + i); return d; };
  const at = (month, day) => index(new Date(G.W.season + (month < 6 ? 1 : 0), month, day)); // months from 0
  const stepDay = s => index(S.date(s.w, s.mid));
  /** The day of the next round. */
  const due = () => { const s = G.W.cal[G.W.step]; return s ? stepDay(s) : 0; };
  const last = () => { const s = G.W.cal[G.W.step - 1]; return s ? stepDay(s) : -1; };
  /** Today. A damaged or missing number means the day of the next round. */
  const now = () => { const d = G.W.day; return Number.isInteger(d) && d <= due() && d >= Math.max(0, last()) ? d : due(); };
  const left = () => due() - now();

  // ---------- transfer windows ----------
  const WINDOWS = () => [[0, at(8, 1)], [at(0, 1), at(1, 1)]];
  const inWindow = (d = now()) => WINDOWS().some(([a, b]) => d >= a && d <= b);
  const deadline = (d = now()) => WINDOWS().some(([, b]) => d === b);

  // ---------- training ----------
  const plans = () => { const w = G.W.drill; return w && typeof w === 'object' && !Array.isArray(w) ? w : {}; };
  /** The days of the manager's own matches: all of them as a set, and the next one that is still to be played. */
  function fixtures() {
    const W = G.W, key = `${W.season}|${W.step}|${W.me}|${W.day}`;
    if (memo.key !== key || memo.W !== W) { const l = S.schedule(), next = l.find(m => !m.s); memo = { key, W, set: new Set(l.map(m => index(m.date))), next: next ? Math.max(index(next.date), now()) : null }; }
    return memo;
  }
  const ownDays = () => fixtures().set;
  /** The day of the manager's own next match; without one, the day of the next round. */
  const target = () => fixtures().next ?? due();
  let memo = {}, ahead = {};
  /** The fixtures have changed (a draw): the days ahead are worked out anew. */
  const redraw = () => { memo = {}; ahead = {}; };
  /** What the assistant plans for a day: recovery after a match, the match plan before one, training on the others. */
  const usual = d => { const own = ownDays(); return own.has(d - 1) ? 'light' : own.has(d + 1) ? 'tactics' : 'train'; };
  const plan = d => ownDays().has(d) ? 'match' : Object.hasOwn(PLANS, plans()[d]) ? plans()[d] : usual(d);
  function setPlan(d, k) {
    if (!Number.isInteger(d) || d <= now() || d > now() + 60 || ownDays().has(d)) return false;
    const next = Object.fromEntries(Object.entries(plans()).filter(([i]) => +i > now()));
    if (Object.hasOwn(PLANS, k) && k !== usual(d)) next[d] = k; else delete next[d];
    G.W.drill = next;
    return true;
  }

  // ---------- strength ----------
  /** Energy that comes back in a normal day: about 14 in three days, all of a match in a week. */
  const rest = p => (3.4 + p.a[7] / 60) * G.Nations.weary(p);
  /** How much a player gets back on a day. `own` players follow the plan of that day. */
  function gain(p, d) {
    const base = rest(p);
    if (p.c !== G.W.me) return base;
    const k = plan(d), care = (1 + .04 * G.Club.levels().m) * G.Staff.legs();
    return base * care * (G.W.train === 'fitness' ? 1.3 : 1) * (k === 'match' ? 1 : away(p) ? AWAY : PLANS[k].fit);
  }
  /**
   * The days up to the manager's next match, added up once: how much of a normal day's recovery the own team gets on them.
   * Internationals (`duty`) recover less while they are away, and come back tired: `home` is what they get after that.
   */
  function span() {
    const W = G.W, a = ahead, med = (1 + .04 * G.Club.levels().m) * G.Staff.legs();
    if (a.W === W && a.step === W.step && a.day === W.day && a.drill === W.drill && a.train === W.train && a.me === W.me && a.med === med) return a;
    const from = now() + 1, to = target(), care = med * (W.train === 'fitness' ? 1.3 : 1), back = breaks().map(b => b[1]).filter(d => d >= from && d <= to).at(-1);
    let own = 0, prep = 0, duty = 0, home = 0;
    for (let d = from; d <= to; d++) {
      const k = plan(d), v = (k === 'match' ? 1 : PLANS[k].fit) * care, w = onDuty(d) ? AWAY * care : v;
      own += v; if (d > back) home += w; else duty += w;
      if (PLANS[k]?.prep) prep++;
    }
    return ahead = { W, step: W.step, day: W.day, drill: W.drill, train: W.train, me: W.me, med, n: Math.max(0, to - from + 1), others: Math.max(0, due() - now()), own, duty, home, back, prep };
  }
  /** His strength on the day of the manager's next match, if he does what is planned until then. */
  function fitThen(p) {
    if (!G.W?.cal?.[G.W.step]) return p.fit; // no season yet
    const s = span(), base = rest(p), up = (from, days) => Math.min(100, from + base * days);
    if (!s.n) return p.fit;
    if (p.c !== G.W.me) return s.back === undefined || s.back > due() || p.inj || !called(p) ? up(p.fit, s.others) : up(Math.max(30, up(p.fit, s.back - now()) - TRIP), due() - s.back); // theirs are away as well
    if (p.inj || !called(p)) return up(p.fit, s.own);
    return s.back === undefined ? up(p.fit, s.duty) : up(Math.max(30, up(p.fit, s.duty) - TRIP), s.home);
  }
  /** How well the team knows its plan for the next match: practice so far and what is still planned. */
  const prepThen = () => Math.min(PREP, prep() + span().prep);

  // ---------- national teams ----------
  /** The weeks in which no league plays belong to the national teams: [first day, last day]. */
  let weeksOff = {};
  function breaks() {
    const W = G.W;
    if (weeksOff.cal !== W.cal || weeksOff.s !== W.season) weeksOff = { cal: W.cal, s: W.season, l: freeWeeks() };
    return weeksOff.l;
  }
  function freeWeeks() {
    const W = G.W, weeks = new Set(W.cal.filter(s => s.k !== 'pre' && s.k !== 'end').map(s => s.w));
    return [2, 31].filter(w => !weeks.has(w)).map(w => { const sat = index(S.date(w)); return [sat - 5, sat + 2]; });
  }
  const CALLED = 23, FAIR = 71; // so many for each country; of countries without a team of their own in this game only men who are better than this
  let nations = {};
  /** Is he one of the best of his country? */
  function called(p) {
    const W = G.W;
    if (nations.W !== W || nations.s !== W.season) {
      const by = new Map();
      for (const q of W.players) if (q.c >= 0) { if (!by.has(q.nat)) by.set(q.nat, []); by.get(q.nat).push(q); }
      nations = { W, s: W.season, set: new Set([...by.values()].flatMap(l => l.sort((a, b) => b.o - a.o).slice(0, CALLED)).filter(q => q.o > FAIR || G.Nations.LANDS[q.nat]).map(q => q.i)) };
    }
    return nations.set.has(p.i);
  }
  const onDuty = (d = now()) => breaks().some(([a, b]) => d >= a && d < b), away = p => onDuty() && called(p) && !p.inj;

  // ---------- one day ----------
  const news = (t, me = 0) => G.Market.news(t, me);
  /** What happened to the manager's own club, for the calendar: { day: [[kind, text]] }. */
  function note(kind, text) { const W = G.W, d = now(), l = book(); W.diary = { ...l, [d]: [...entries(d), [kind, text]].slice(-6) }; }
  const book = () => { const b = G.W.diary; return b && typeof b === 'object' && !Array.isArray(b) ? b : {}; };
  const entries = d => (Array.isArray(book()[d]) ? book()[d] : []).filter(e => Array.isArray(e) && typeof e[0] === 'string' && typeof e[1] === 'string');

  /** He is out for so many weeks from today. `hd` is the day of the week on which a week of his is over; without it, on Sundays. */
  const heals = p => Number.isInteger(p.hd) && p.hd >= 0 && p.hd < 7 ? p.hd : 0;
  function hurt(p, weeks) { p.inj = weeks; G.Ailing.begin(p, weeks); p.hd = date(now()).getDay(); }
  function bodies(d) {
    const W = G.W, k = plan(d), P = PLANS[k], today = date(d).getDay(), down = [];
    for (const p of W.players) {
      p.fit = clamp(p.fit + gain(p, d), 0, 100);
      p.mor += (62 - p.mor) * (p.mor > 62 ? .011 : .0045); // joy fades sooner than anger
      if (p.inj && today === heals(p) && --p.inj === 0) { delete p.hd; const t = G.Ailing.end(p); if (p.c !== W.me) continue; note('fit', `${p.n} is fit again.`); news(t, 1); }
      if (p.set) G.Settle.day(p);
      if (p.c !== W.me) { if (p.c >= 0 && !p.inj && G.Ailing.unlucky(p)) hurt(p, G.Ailing.weeks()); continue; }
      if (!P) continue;
      if (P.mor) p.mor = clamp(p.mor + P.mor, 10, 100);
      if (!p.inj && !away(p) && ((P.risk && Math.random() < P.risk) || (P.work && G.Ailing.unlucky(p)))) down.push(p);
    }
    for (const p of down.slice(0, 1)) { hurt(p, P.risk ? 1 + Math.floor(rnd(3)) : G.Ailing.weeks()); note('hurt', `${p.n} gets hurt in training.`); news(`${p.n} gets hurt in training: ${G.Ailing.name(p)}. Out for ${p.inj} ${p.inj > 1 ? 'weeks' : 'week'}.`, 1); }
    const w = work();
    W.work = [w[0] + (P ? P.work : USUAL), w[1] + 1];
    if (P?.prep) W.prep = Math.min(PREP, prep() + 1);
  }
  const work = () => Array.isArray(G.W.work) && G.W.work.length === 2 && G.W.work.every(num) ? G.W.work : [0, 0];
  /** How much the team has trained since the last growth: 1 is the usual amount. */
  function effort() { const [a, n] = work(); G.W.work = [0, 0]; return n ? clamp(a / n / USUAL, .4, 1.7) : 1; }
  const prep = () => Number.isInteger(G.W.prep) ? clamp(G.W.prep, 0, PREP) : 0;

  /** Live one day. The rounds themselves are played by `playStep`; this is everything between them. */
  function live() {
    const W = G.W, d = now() + 1;
    if (d > due()) return false;
    W.day = d;
    bodies(d);
    G.Diary.today(d);
    return true;
  }
  /** Live every day up to the next round. */
  function reach() { while (now() < due()) live(); }
  /** After a round: today is its day, and the next one lies ahead. What was practised for the own match (`own`) is used up by it. */
  function played(step, own) { G.W.day = stepDay(step); if (own) G.W.prep = 0; }
  /** A new club has its own diary and its own training. */
  function moved() { const W = G.W; W.drill = {}; W.diary = {}; W.work = [0, 0]; W.prep = 0; redraw(); }
  function season(first) { const W = G.W; if (first) delete W.day; else W.day = 0; moved(); nations = {}; }

  Object.assign(G, { fit: fitThen, Days: { PLANS, FRIENDLIES, CAMP, LEAVE, PREP, date, index, at, now, due, last, left, stepDay, inWindow, deadline, windows: WINDOWS, plan, usual, setPlan, gain, fitThen, breaks, onDuty, called, away, hurt, note, entries, effort, prep, prepThen, live, reach, played, moved, redraw, target, TRIP, season } });
}
