// Gaffer: the events of the calendar. What stands in the diary before it happens, what happens on a day, and the decisions that belong to a date.
{
  const G = Gaffer, S = G.Season, D = G.Days, M = G.Market, { clamp, rnd, pick, money } = G;
  const DRAW_AFTER = 2, BIG_GAP = 9, SURPRISE = .085, PRE = 45, YOUTH = [2, 15], BOARD = [[10, 10], [1, 10]], XMAS = [11, 24], STAY = 14, CALL = 7;
  const mine = () => G.squad(G.W.me), mood = d => mine().forEach(p => { p.mor = clamp(p.mor + d, 10, 100); }), board = d => { G.W.conf = clamp(G.W.conf + d, 0, 100); };
  const cash = k => G.Ledger.pay(k < 0 ? 'other' : 'deal', k), scale = () => Math.round(Math.max(500, Math.round(G.club(G.W.me).rep - 63) * 260) * G.coin(G.club(G.W.me)));
  const legs = d => mine().forEach(p => { p.fit = clamp(p.fit + d, 20, 100); }), form = (l, d) => l.forEach(p => { p.form = clamp(p.form + d, 4, 9.5); });
  const games = () => S.schedule().map(m => ({ ...m, d: D.index(m.date), o: G.club(m.h === G.W.me ? m.a : m.h) }));

  // ---------- decisions with a date ----------
  const other = m => G.club(m.o) || G.club(G.W.me);
  Object.assign(M.EVENTS, {
    camp: { fixed: 1, t: 'Training camp', b: () => 'The new season is some weeks away. Where do you want to prepare your team?',
      o: [['In the mountains', () => { mine().forEach(p => { p.a[7] = Math.min(99, +(p.a[7] + .8).toFixed(1)); G.refresh(p); }); mood(-2); return 'Long runs and thin air. Everybody has more stamina now.'; }], ['On tour in Asia', () => { cash(scale() * 4); legs(-12); mood(3); return `Full stadiums and ${money(scale() * 4)} for the club. The legs are heavier.`; }], ['At home, with the young ones', () => { mine().filter(p => p.age < 22).forEach(p => { for (let i = 0; i < 8; i++) p.a[i] = Math.min(99, +(p.a[i] + .5).toFixed(1)); G.refresh(p); }); return 'Your young players have made a step forward.'; }]] },
    talk: { fixed: 1, t: 'Press conference', b: (p, m) => `Tomorrow you play ${other(m).n}. The reporters ask what they can expect.`,
      o: [['"We are going to win"', () => { mood(4); G.W.brag = 1; return 'Your players like it. Now you have to win.'; }], ['"They are the favourites"', (p, m) => { const under = other(m).rep > G.club(G.W.me).rep; mood(under ? 3 : -3); return under ? 'That takes the pressure off your team.' : 'Your players wonder why you make them small.'; }], ['"I only talk about my team"', () => { form(mine(), .05); return 'Short and calm. Your team stays focused.'; }]] },
    report: { fixed: 1, t: 'Meeting with the board', b: () => { const c = G.W.conf, pos = S.position(); return `${pos ? `You are ${S.ordinal(pos)}. ` : ''}${c < 35 ? 'The board is worried and wants to hear your plan.' : c < 65 ? 'The board is satisfied so far and asks how you want to go on.' : 'The board is delighted and asks what you need.'}`; },
      o: [['"We will reach the target"', () => { board(4); G.W.brag = 1; return 'They like to hear that. Win the next match, or they will remember it.'; }], ['"I need money for the team"', () => { if (Math.random() < G.W.conf / 100) { cash(scale() * 3); return `They agree and add ${money(scale() * 3)}.`; } board(-3); return 'Not now, they say.'; }], ['"Thank the players, not me"', () => { mood(5); return 'Your players hear about it and smile.'; }]] },
    xmas: { fixed: 1, t: 'Christmas', b: () => 'The players would like to be at home with their families for two days.',
      o: [['Two days off', () => { for (const d of [1, 2]) D.setPlan(D.now() + d, 'rest'); mood(7); return 'The training ground is quiet. Everybody comes back happy.'; }], ['One day off', () => { D.setPlan(D.now() + 1, 'rest'); mood(2); return 'A short Christmas, but a Christmas.'; }], ['Training as usual', () => { form(mine(), .1); mood(-7); return 'They train well. Nobody sings.'; }]] },
    call: { fixed: 1, t: 'Another club wants you', b: (p, m) => { const c = other(m); return `${c.n} have let their manager go. They stand ${S.ordinal(S.position(c.id))} in the ${G.LEAGUES[c.lg]?.name || 'league'} and want you at once.`; },
      o: [['Stay here', () => { board(6); mood(3); return 'The board and your players are glad that you stay.'; }]] },
    late: { who: () => pick(mine().filter(p => p.age < 26 && !p.inj)), t: 'Late again', b: p => `${p.n} came late to training for the third time.`,
      o: [['He pays a fine', p => { p.mor -= 6; form([p], .1); return 'He pays, and he is on time from now on.'; }], ['A quiet word', p => { const ok = Math.random() < .6; if (ok) p.mor += 6; else mood(-2); return ok ? 'A sick child at home. He thanks you for asking.' : 'The others think you are too soft.'; }], ['Extra laps', p => { p.fit = clamp(p.fit - 12, 20, 100); p.a[7] = Math.min(99, p.a[7] + .5); G.refresh(p); return 'Ten rounds in the rain. He gets the message.'; }]] },
    row: { who: () => pick(mine().filter(p => p.o > 72 && !p.inj)), t: 'A row in training', b: p => `${p.n} and a team-mate went for each other after a hard tackle.`,
      o: [['Both shake hands', () => { mood(2); return 'Done and forgotten.'; }], ['Send him home for today', p => { p.mor -= 9; mood(3); return 'The others respect it. He does not.'; }], ['Say nothing', () => { const ok = Math.random() < .5; mood(ok ? 1 : -5); return ok ? 'By dinner they are joking about it.' : 'The mood is bad for days.'; }]] },
    paper: { who: () => mine().filter(p => p.lp < 0).sort((a, b) => b.o - a.o)[Math.floor(rnd(4))], t: 'In the newspaper', b: p => `A newspaper writes that ${p.n} wants to leave.`,
      o: [['Talk to him at once', p => { p.mor += 8; return 'He laughs about it. He is happy here.'; }], ['"He is not for sale"', p => { const ok = p.mor > 50; p.mor += ok ? 5 : -5; return ok ? 'He likes that you fight for him.' : 'He would have liked to be asked first.'; }], ['Ignore it', p => { p.mor -= 4; return 'The story is gone after two days. He noticed that you said nothing.'; }]] },
    fans: { t: 'The fans invite you', b: () => 'The supporters ask you to an evening with questions and beer.',
      o: [['You go', () => { board(3); return 'You stay until midnight. They sing your name.'; }], ['You send two players', () => { mood(3); return 'A nice evening for everybody.'; }], ['No time', () => { board(-2); return 'They are disappointed.'; }]] },
    doctor: { who: () => pick(mine().filter(p => p.inj > 1)), t: 'The doctor asks', b: p => `${p.n} could come back a week earlier, with a small risk.`,
      o: [['Take the risk', p => { if (Math.random() < .3) { p.inj += 2; return 'It was too early. He is out for two more weeks.'; } p.inj--; p.fit = Math.min(p.fit, 75); return 'It works. He is back a week earlier.'; }], ['Give him time', p => { p.mor += 5; return 'He is thankful for your patience.'; }]] },
    video: { t: 'The analysts', b: () => 'Your analysts have found a weakness in many teams of your league. It costs an afternoon to practise.',
      o: [['Practise it', () => { form(mine(), .12); legs(-3); return 'Your team knows exactly where to run now.'; }], ['Keep the routine', () => { legs(3); return 'A normal, quiet afternoon.'; }]] },
    school: { t: 'A visit', b: () => 'A hospital for children asks if some players could come by this afternoon.',
      o: [['The whole team goes', () => { mood(5); legs(-2); board(1); return 'Many photos and many smiles, on both sides.'; }], ['Two players go', () => { mood(2); return 'The children are happy.'; }]] },
    boots: { who: () => pick(mine().filter(p => p.pos === 'ST' || p.pos === 'LW' || p.pos === 'RW')), t: 'Extra shooting', b: p => `${p.n} wants to stay longer and practise his shooting.`,
      o: [['Stay with him', p => { p.a[1] = Math.min(99, +(p.a[1] + .8).toFixed(1)); G.refresh(p); p.mor += 4; p.fit = clamp(p.fit - 5, 20, 100); return 'Fifty shots, and most of them go in.'; }], ['Send him home to rest', p => { p.fit = clamp(p.fit + 6, 0, 100); return 'Rest is training too.'; }]] },
  });
  /** A decision for the manager. It can be answered until the day `till`; after that nobody waits for it any more. */
  const card = (id, till, extra = {}) => { const E = M.EVENTS[id]; G.W.inbox = [{ k: 'event', id, p: -1, t: E.t, till, ...extra }, ...G.W.inbox]; D.note('talk', E.t); };
  const expire = d => { const W = G.W; if (W.inbox.some(m => m.k === 'event' && m.till < d)) W.inbox = W.inbox.filter(m => !(m.k === 'event' && m.till < d)); if (W.inbox.some(m => m.k === 'youth') && !G.Youth.boys().length) W.inbox = W.inbox.filter(m => m.k !== 'youth'); };
  /** In his first weeks a new manager gets to his first match without being stopped. */
  const newcomer = () => !G.W.career.p;

  // ---------- what is known in advance ----------
  /** Days on which a cup round is drawn: two days after the round before it. */
  function draws() {
    const W = G.W, cup = W.cup[G.club(W.me).ctry], out = []; // a cup with 16 clubs has no round of 32
    for (const s of W.cal) {
      const d = D.stepDay(s) + DRAW_AFTER;
      if (s.k === 'C' && s.r < 4 && (s.r || cup?.rounds[0]?.length !== 0)) out.push([d, `${cup?.name || 'Cup'}: draw for the ${S.CUP_NAMES[s.r + 1].toLowerCase()}`]);
      if ((s.k === 'E' && s.r === 7) || (s.k === 'K' && s.r % 2 && s.r < 8)) out.push([d, `${S.EU.ucl}: draw for the ${(s.k === 'E' ? S.EU_NAMES[0] : S.EU_NAMES[(s.r + 1) / 2]).toLowerCase()}`]);
    }
    return out;
  }
  /** Matches that bring the reporters: finals, rivals and European knock-out nights, not too close together. */
  function pressDays(list = games()) {
    const me = G.club(G.W.me), out = [];
    let was = -99;
    for (const m of list) if ((m.neutral || G.Stance.rivals(me, m.o) || G.W.cal[m.step].k === 'K') && m.d - was >= BIG_GAP) { out.push([m.d - 1, m]); was = m.d; }
    return out;
  }
  const friend = d => { const me = G.club(G.W.me), l = G.W.clubs.filter(c => c.ctry !== me.ctry && Math.abs(c.rep - me.rep) < 9 && G.squad(c.id).length > 16); return l.length ? l[(G.W.season * 7 + d * 13) % l.length] : null; };
  /** Players with a birthday: the date of birth is kept, the age changes in summer. */
  const birthdays = () => mine().filter(p => /^\d{4}-\d\d-\d\d$/.test(p.dob || '')).map(p => [D.at(+p.dob.slice(5, 7) - 1, +p.dob.slice(8)), p]);

  /** The diary of the whole season as { day: [[kind, text]] }, without the matches. Worked out once per day. */
  let memo = {};
  function diary() {
    const W = G.W, key = `${W.season}|${W.step}|${W.me}|${W.day}|${mine().length}|${W.build?.k}${W.build?.left}`;
    if (memo.key === key && memo.W === W) return memo.days;
    const days = {}, add = (d, k, t) => { (days[d] ||= []).push([k, t]); }, me = G.club(W.me), end = D.stepDay(W.cal.at(-1));
    D.windows().forEach(([a, b], i) => { if (i) add(a, 'window', 'The transfer window opens.'); add(b, 'deadline', 'Deadline day: the transfer window closes tonight.'); });
    if (D.date(0) && W.cal[0].k === 'pre') { add(0, 'window', 'The transfer window is open.'); add(D.CAMP, 'camp', 'Training camp'); for (const d of D.FRIENDLIES) { const o = friend(d); if (o) add(d, 'friendly', `Friendly against ${o.n}`); } }
    draws().forEach(([d, t]) => add(d, 'draw', t));
    pressDays().forEach(([d, m]) => add(d, 'press', `Press conference before the match against ${m.o.n}`));
    BOARD.forEach(b => add(D.at(...b), 'board', 'Meeting with the board'));
    add(D.at(...XMAS), 'xmas', 'Christmas');
    add(D.at(0, 1), 'paper', 'From today, players whose contract ends in June may talk to other clubs.');
    add(D.at(...YOUTH), 'youth', 'Youth day: the best boys of your academy');
    for (const m of [8, 9, 10, 11, 0, 1, 2, 3, 4]) add(D.at(m, 1), 'award', 'Player and manager of the month');
    D.breaks().forEach(([a, b]) => { add(a, 'nation', 'Your internationals leave for their national teams.'); add(b, 'nation', 'Your internationals come back.'); });
    birthdays().forEach(([d, p]) => add(d, 'cake', `Birthday of ${p.n}`));
    if (W.build && Number.isFinite(W.build.left) && Object.hasOwn(G.Club.FACILITIES, W.build.k)) { const s = W.cal[W.step + W.build.left - 1]; if (s) add(D.stepDay(s), 'build', `The new ${G.Club.FACILITIES[W.build.k][0].toLowerCase()} is ready.`); }
    add(end, 'end', 'The last day of the season');
    for (const d in days) if (+d > end || +d < 0) delete days[d];
    memo = { W, key, days };
    return days;
  }
  /** What stands in the diary for a day: what has happened on days gone by, what is planned on the others. */
  const on = d => d <= D.now() && D.entries(d).length ? D.entries(d) : d < D.now() ? [] : diary()[d] || [];

  // ---------- what happens on a day ----------
  let halt = false;
  const stop = () => { halt = true; };
  function market(d) {
    const W = G.W;
    if (!D.inWindow(d)) { if (W.inbox.some(m => m.k === 'offer')) W.inbox = W.inbox.filter(m => m.k !== 'offer'); return; }
    const last = D.deadline(d), n = d < PRE ? .6 : d < 100 ? 1 : 1.9, deals = Math.floor(n + Math.random()) + (last ? 6 : 0), had = W.inbox.length;
    M.trade(deals); M.suitors(d < PRE ? .06 : last ? .8 : .14);
    if (W.inbox.length > had) D.note('offer', W.inbox.at(-1).t);
    if (last) { D.note('deadline', 'Deadline day: the transfer window closes tonight.'); stop(); }
  }
  function friendly(d) {
    const W = G.W, o = friend(d), me = G.club(W.me);
    if (!o) return;
    const X = G.Match.create(me, o, { auto: true, neutral: true }).run(), a = X.h.goals, b = X.a.goals, played = [...X.h.on, ...X.h.off].map(x => x.p);
    form(played, a > b ? .15 : a < b ? -.1 : .05); played.forEach(p => { p.fit = clamp(p.fit - 6, 20, 100); });
    D.note('friendly', `Friendly: ${me.n} ${a}-${b} ${o.n}`); M.news(`Friendly: ${me.n} ${a}-${b} ${o.n}.`, 1);
  }
  function comeBack() {
    const men = mine().filter(p => D.called(p) && !p.inj);
    if (!men.length) return;
    const hero = pick(men), hurt = Math.random() < .25 ? pick(men.filter(p => p !== hero)) : null;
    men.forEach(p => { p.fit = clamp(p.fit - rnd(4, 14), 30, 100); });
    form([hero], .35); hero.mor = clamp(hero.mor + 6, 10, 100);
    if (hurt) hurt.inj = 1 + Math.floor(rnd(2));
    const t = `${men.length === 1 ? 'One player is' : `${men.length} of your players are`} back from the national teams. ${hero.n} played very well.${hurt ? ` ${hurt.n} comes back injured.` : ''}`;
    D.note('nation', t); M.news(t, 1);
  }
  /** Everything that belongs to day `d`. Called once, when the day begins. */
  function today(d) {
    const W = G.W; expire(d);
    const plan = diary()[d] || [], has = k => plan.find(e => e[0] === k), say = k => { const e = has(k); if (e) D.note(...e); };
    halt = false;
    G.Club.keepers();
    if (D.date(d).getDate() === 1 && W.step) { const n = W.news.length ? W.news[0] : null; G.Honours.close(W.cal[W.step - 1], W.cal[W.step]); for (const x of W.news.slice(0, 2)) if (x !== n && /of the month/.test(x.t)) D.note('award', x.t); }
    market(d);
    if (D.date(d).getDate() === 1 && W.step && !W.inbox.some(m => m.k === 'event')) { const c = G.Fame.suitor(); if (c) { G.Fame.wooed(); card('call', d + CALL, { o: c.id }); M.news(`${c.n} want you as their manager.`, 1); stop(); } }
    if (has('window')) say('window');
    if (has('camp')) { if (newcomer()) say('camp'); else card('camp', D.stepDay(W.cal[W.step + 1]) - 1); }
    if (has('friendly')) friendly(d);
    if (has('draw')) { const top = W.news[0]; if (G.Cups.draws()) { memo = {}; D.redraw(); const own = W.news.slice(0, W.news.indexOf(top) < 0 ? 4 : W.news.indexOf(top)).filter(x => x.me); if (own.length) { own.forEach(x => D.note('draw', x.t)); stop(); } else say('draw'); } }
    if (has('press')) { const m = pressDays().find(x => x[0] === d); if (m && d === D.due() - 1) card('talk', D.due(), { o: m[1].o.id }); }
    if (has('board')) card('report', d + STAY);
    if (has('xmas')) card('xmas', d + 1);
    if (has('paper')) { const n = mine().filter(p => p.ct <= W.season && p.lp < 0).length; if (n) { const t = `${n === 1 ? 'One of your players' : `${n} of your players`} may talk to other clubs from today: ${n === 1 ? 'his contract ends' : 'their contracts end'} in June.`; D.note('paper', t); M.news(t, 1); } }
    if (d >= D.at(...YOUTH)) { const n = W.inbox.length; G.Youth.call(); if (W.inbox.length > n) D.note('youth', 'Youth day: the best boys of your academy'); }
    for (const [a, b] of D.breaks()) { if (d === a) { const n = mine().filter(D.called).length; if (n) { const t = `${n === 1 ? 'One of your players leaves' : `${n} of your players leave`} for the national teams.`; D.note('nation', t); } } if (d === b) comeBack(); }
    for (const e of plan) if (e[0] === 'cake') D.note(...e);
    birthdays().filter(([b]) => b === d).forEach(([, p]) => { p.mor = clamp(p.mor + 4, 10, 100); });
    if (d < D.due() && W.step && !W.inbox.some(m => m.k === 'event') && !plan.some(e => ['press', 'draw', 'youth', 'board', 'xmas'].includes(e[0]))) { const n = W.inbox.length; M.decide(SURPRISE); if (W.inbox.length > n) { W.inbox = [{ ...W.inbox[0], till: d + STAY }, ...W.inbox.slice(1)]; D.note('talk', W.inbox[0].t); } }
  }

  Object.assign(G, { Diary: { on, diary, today, games, expire, newcomer, get halt() { return halt; } } });
}
