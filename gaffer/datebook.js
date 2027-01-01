// Gaffer: the calendar page. A month at a glance, a panel for every day with its events and its training, and the days that pass one after the other.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, D = G.Days, { esc, crest, actions, screens, meter } = U, { clamp } = G;
  const PACE = 260, FAST = 90, LONG = 12, LOG = 8, st = () => U.state, $ = id => document.getElementById(id);
  let pace = null;          // milliseconds for a day; null lets the game choose
  let run = null;           // the days that are passing now: { to, timer, log }
  let since = -1e9;         // when the days last began or stopped
  const HASTE = 450;        // a second tap this soon was meant for the button that stood there before

  // ---------- small pictures ----------
  const ART = {
    draw: '<circle cx="10" cy="10" r="7"/><path d="M10 6.5l3.3 2.4-1.3 3.9H8l-1.300-3.900z"/>', press: '<rect x="7.500" y="2.500" width="5" height="9" rx="2.500"/><path d="M4.500 9.500a5.500 5.500 0 0 0 11 0M10 15v3M7 18h6"/>', deadline: '<circle cx="10" cy="10.500" r="7"/><path d="M10 6.500v4l2.800 1.800M7.500 1.800h5"/>', window: '<path d="M3 7h13M12.500 3.500L16 7l-3.500 3.500M17 13H4M7.500 9.500L4 13l3.500 3.500"/>',
    youth: '<circle cx="10" cy="5.500" r="3"/><path d="M4.500 17.500q0-7 5.500-7t5.500 7M10 12.500v3M8.500 14h3"/>', award: '<path d="M6 3h8v5q0 4-4 4t-4-4zM10 12v5M6.500 17h7"/>', nation: '<path d="M4 18V3M4 4h11l-2.500 3.500L15 11H4"/>', cake: '<path d="M3.500 17v-6h13v6zM10 11V6.500M10 4.500V3M3.500 14q2 1.500 3.300 0 1.600 1.500 3.200 0 1.600 1.500 3.200 0 1.600 1.500 3.300 0"/>',
    camp: '<path d="M2 17l6-11 3.500 6 2-3L18 17z"/>', friendly: '<path d="M7 3L2.500 5.500 4 9l2-.8V17h8V8.200l2 .8 1.500-3.500L13 3q-3 2.400-6 0z"/>', board: '<path d="M3 7h14v9.500H3zM7.500 7V4.500h5V7M3 11h14"/>', xmas: '<path d="M10 2l4.500 6h-2l3.500 5H4l3.500-5h-2zM10 13v4.500"/>', paper: '<path d="M4 3h12v14H4zM7 7h6M7 10h6M7 13h4"/>', build: '<path d="M3 17V9l7-5 7 5v8M8 17v-5h4v5"/>',
    end: '<path d="M4 18V3h12l-3 4 3 4H4"/>', fit: '<path d="M10 4v12M4 10h12"/>', hurt: '<path d="M5 5l10 10M15 5L5 15"/>', offer: '<circle cx="10" cy="10" r="7"/><path d="M13 7.500q-1-1.300-2.700-1.300Q7 6.200 7 10t3.300 3.800q1.700 0 2.700-1.300M5.800 9h4.500M5.800 11h4.500"/>', talk: '<path d="M3 4h14v9.500H9L5.500 17v-3.500H3z"/>',
  };
  const DRILL = { rest: '<path d="M14.500 12.500A6.500 6.500 0 1 1 8 4a5.200 5.200 0 0 0 6.500 8.500z"/>', light: '<path d="M10 2.500q5 6 5 9.500a5 5 0 0 1-10 0q0-3.500 5-9.500z"/>', train: '<path d="M10 3l4.500 13h-9zM3.500 16.500h13M8 10h4"/>', tactics: '<path d="M4 4l4 4M8 4L4 8"/><circle cx="14" cy="14" r="2.500"/><path d="M6 11q0 4 5 4M14 9V4M12 6l2-2 2 2"/>', hard: '<path d="M2.500 10h15M5 6v8M15 6v8M7 7.500v5M13 7.500v5"/>' };
  const pic = (art, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true">${art}</svg>`;
  const OWN = { match: 1, press: 1, camp: 1, board: 1, youth: 1, xmas: 1, deadline: 1, talk: 1 }; // events that need the manager himself

  // ---------- words ----------
  const long = d => S.when(D.date(d), { weekday: 'long', day: 'numeric', month: 'long' });
  const dist = d => { const n = d - D.now(); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 0 ? `In ${n} days` : `${-n} days ago`; };
  const games = () => new Map(G.Diary.games().map(m => [m.d, m]));
  const mark = m => { if (!m.s) return ''; const home = m.h === G.W.me, d = (home ? 1 : -1) * (m.s[0] - m.s[1]), r = d > 0 ? 'W' : d < 0 ? 'L' : 'D'; return r; };
  const ours = m => m.h === G.W.me ? m.s : [m.s[1], m.s[0]];
  const where = m => m.neutral ? 'neutral ground' : m.h === G.W.me ? 'at home' : 'away';

  // ---------- one month ----------
  const dot = t => /[.!?]$/.test(t) ? t : `${t}.`; // several things in one label, each a sentence of its own
  const monthOf = d => { const x = D.date(d); return x.getFullYear() * 12 + x.getMonth(); };
  const shown = () => st().month ?? monthOf(D.now());
  function cell(d, m, map, sel) {
    const now = D.now(), date = D.date(d), g = map.get(d), list = G.Diary.on(d).filter(e => e[0] !== 'award' || d <= now), inMonth = monthOf(d) === m, r = g && mark(g), duty = D.onDuty(d);
    const icons = list.filter((e, i) => ART[e[0]] && list.findIndex(q => q[0] === e[0]) === i).sort((a, b) => (OWN[b[0]] || 0) - (OWN[a[0]] || 0)).slice(0, 3), drill = !g && d > now && d <= now + 13 && !duty ? D.plan(d) : null;
    const say = [long(d), g && `${g.s ? '' : 'match '}${where(g)} against ${g.o.n}${g.s ? `, ${ours(g).join('-')}` : ''}`, ...list.map(e => e[1])].filter(Boolean).map(dot).join(' ');
    return `<button class="cday ${inMonth ? '' : 'far'} ${d < now ? 'past' : ''} ${d === now ? 'now' : ''} ${d === sel ? 'sel' : ''} ${g ? 'game' : ''} ${duty ? 'duty' : ''}" data-do="cday:${d}" aria-label="${esc(say)}" ${d === now ? 'aria-current="date"' : ''} aria-pressed="${d === sel}"><i class="nr">${date.getDate()}</i>${g ? `<span class="opp">${crest(g.o, 30)}${g.s ? `<b class="${r}">${ours(g).join('-')}</b>` : `<b>${g.neutral ? 'N' : g.h === G.W.me ? 'H' : 'A'}</b>`}</span>` : ''}<span class="ics">${icons.map(e => pic(ART[e[0]], OWN[e[0]] ? 'own' : '')).join('')}${drill ? pic(DRILL[drill], 'dr') : ''}</span></button>`;
  }
  function month(sel) {
    const m = shown(), first = D.index(new Date(Math.floor(m / 12), m % 12, 1)), lead = (D.date(first).getDay() + 6) % 7, days = new Date(Math.floor(m / 12), m % 12 + 1, 0).getDate(), n = Math.ceil((lead + days) / 7) * 7, map = games(), max = D.stepDay(G.W.cal.at(-1));
    const names = Array.from({ length: 7 }, (_, i) => S.when(new Date(2026, 5, 1 + i), { weekday: 'short' })); // 1 June 2026 is a Monday
    return `<div class="monthbar"><button class="round" data-do="cmonth:-1" aria-label="Month before" ${m <= monthOf(0) ? 'disabled' : ''}>‹</button><h2>${S.when(D.date(first), { month: 'long', year: 'numeric' })}</h2><button class="round" data-do="cmonth:1" aria-label="Next month" ${m >= monthOf(max) ? 'disabled' : ''}>›</button></div>
      <div class="cgrid" role="group" aria-label="${S.when(D.date(first), { month: 'long', year: 'numeric' })}">${names.map(w => `<span class="wd" aria-hidden="true">${w}</span>`).join('')}${Array.from({ length: n }, (_, i) => cell(first - lead + i, m, map, sel)).join('')}</div>`;
  }

  // ---------- one day ----------
  const line = e => `<li>${pic(ART[e[0]] || ART.talk, OWN[e[0]] ? 'own' : '')}<span>${esc(e[1])}</span></li>`;
  /** How strong the eleven will be on the day of the next match, with the training that is planned. */
  function shape() {
    const men = G.Squads.lineup().xi.map(G.player).filter(Boolean), avg = f => Math.round(G.sum(men, f) / Math.max(1, men.length)), a = avg(p => p.fit), b = avg(p => G.fit(p)), n = D.prepThen(), target = D.target(), when = S.when(D.date(target), { weekday: 'long' }), ahead = target > D.now();
    return `<div class="teamfit"><p><b>Strength of your team</b> ${a}% today${ahead ? `, <b>${b}% on ${when}</b>` : ''}</p>${U.legs({ fit: a, then: b })}${n && ahead ? `<p class="fine">${n > 1 ? 'Your team will know the match plan very well.' : 'Your team will have practised the match plan.'}</p>` : ''}</div>`;
  }
  function drills(d) {
    const cur = D.plan(d), usual = D.usual(d);
    if (D.onDuty(d)) return '<p class="fine">Your internationals are with their national teams. The others train as usual.</p>';
    return `<h3 class="sub">Training on this day</h3><div class="drills" role="group" aria-label="Training on this day">${Object.entries(D.PLANS).map(([k, P]) => `<button data-do="drill:${d}:${k}" aria-pressed="${k === cur}">${pic(DRILL[k])}<span><b>${P.n}</b>${k === usual ? ' <small>chosen by your assistant</small>' : ''}${k === cur ? `<small class="tx">${P.t}</small>` : ''}</span></button>`).join('')}</div>${shape()}`;
  }
  function side(d) {
    const W = G.W, now = D.now(), g = games().get(d), list = G.Diary.on(d), next = [...games().values()].find(m => !m.s), end = D.stepDay(W.cal.at(-1)), today = d === now;
    const match = g ? `<div class="dgame">${crest(g.o, 44)}<div><b>${esc(g.o.n)}</b><small>${esc(g.label)}, ${where(g)}</small></div>${g.s ? `<strong class="${mark(g)}">${ours(g).join('-')}</strong>` : ''}</div>${g.s && W.log?.[g.step] ? `<p><button class="btn alt" data-do="report:${g.step}">Match report</button></p>` : ''}` : '';
    const rounds = !g && d >= now && W.cal.slice(W.step).some(s => s.k !== 'pre' && s.k !== 'end' && D.stepDay(s) === d) ? '<p class="fine">Other clubs play on this day.</p>' : '';
    const nothing = !g && !list.length && !rounds ? `<p>${d < now ? 'Nothing special happened.' : 'Nothing in the diary yet.'}</p>` : '';
    const cards = today && W.inbox.length ? `<div class="waits">${U.inboxCards()}</div>` : '';
    const go = d > now && d <= end ? (next && d > next.d ? `<button class="btn alt" data-do="cgo:${next.d}">Go to your next match</button>` : `<button class="btn" data-do="cgo:${d}">Go to this day</button>`) : '';
    const play = today && g && !g.s ? '<button class="btn alt" data-do="tab:home">See my chances</button>' : '';
    const step = today && !play && W.cal[W.step].k !== 'end' ? '<button class="btn alt" data-do="oneday">One day on</button>' : '';
    return `<div class="panel dayp"><small class="lab">${dist(d)}</small><h2>${long(d)}</h2>${match}${list.length ? `<ul class="devents">${list.map(line).join('')}</ul>` : ''}${U.friendlyPart(d)}${rounds}${nothing}${cards}${go || play || step ? `<div class="btns">${play}${go}${step}</div>` : ''}${d > now && !g && d <= Math.min(end, now + 60) ? drills(d) : today && !g ? shape() : ''}</div>`;
  }
  /** While days pass: what has happened on the way. */
  const diary = () => `<div class="panel dayp" aria-live="polite"><small class="lab">${dist(D.now())}</small><h2>${long(D.now())}</h2><p>${run.to != null && run.to !== D.due() ? `On the way to ${long(run.to)}.` : `The next round is in ${U.many(D.left(), 'day')}.`}</p><ul class="devents">${run.log.slice(-LOG).reverse().map(([d, e]) => `<li>${pic(ART[e[0]] || ART.talk, OWN[e[0]] ? 'own' : '')}<span><small>${S.when(D.date(d), { weekday: 'short', day: 'numeric', month: 'short' })}</small> ${esc(e[1])}</span></li>`).join('') || `<li>${pic(DRILL.rest)}<span>Quiet days so far.</span></li>`}</ul>${shape()}</div>`;
  const body = () => { const sel = run ? D.now() : st().day ?? D.now(); return `<div class="two cal"><div id="cal-m">${month(sel)}<p class="fine">Tap a day to see it.</p></div><div id="cal-d">${run ? diary() : side(sel)}</div></div>`; };
  screens.calendar = () => body();

  // ---------- a week on the home page ----------
  const WORD = { press: 'Press', draw: 'Draw', deadline: 'Last day', youth: 'Youth', camp: 'Camp', friendly: 'Friendly', board: 'Board', xmas: 'Xmas', nation: 'Nations', build: 'Building', end: 'End' };
  const DOES = { rest: 'Rest', light: 'Easy', train: 'Train', tactics: 'Plan', hard: 'Hard' };
  /** One day in a word or a crest: a match, something in the diary, or what the team does. */
  function glance(d, map) {
    const g = map.get(d), e = G.Diary.on(d).find(q => WORD[q[0]]), date = D.date(d), say = [long(d), g && `match ${where(g)} against ${g.o.n}`, e?.[1], !g && !e && !D.onDuty(d) && D.PLANS[D.plan(d)]?.n].filter(Boolean).map(dot).join(' ');
    const what = g ? `${crest(g.o, 26)}<b class="${mark(g)}">${g.s ? ours(g).join('-') : g.neutral ? 'Neutral' : g.h === G.W.me ? 'Home' : 'Away'}</b>` : `<b class="${e && OWN[e[0]] ? 'own' : e ? '' : 'calm'}">${e ? WORD[e[0]] : D.onDuty(d) ? 'Nations' : DOES[D.plan(d)] || ''}</b>`;
    return `<button class="${g ? 'game' : ''}" data-do="openday:${d}" aria-label="${esc(say)}" ${d === D.now() ? 'aria-current="date"' : ''}><small>${S.when(date, { weekday: 'short' })}</small><i>${date.getDate()}</i>${what}</button>`;
  }
  function strip() {
    const now = D.now(), map = games();
    return `<section class="panel wk"><div class="sh"><h3>Next seven days</h3><button class="link" data-do="tab:calendar">Calendar</button></div><div class="week">${Array.from({ length: 7 }, (_, i) => glance(now + i, map)).join('')}</div></section>`;
  }

  // ---------- letting time pass ----------
  const ownMatch = () => { const W = G.W, s = W.cal[W.step]; return s.k !== 'pre' && s.k !== 'end' && S.matches(s).some(m => m.h === W.me || m.a === W.me); };
  /** One step forward. Returns why the days have to stop, or null. */
  function onward(to) {
    const W = G.W, had = new Set(W.inbox), eager = G.Diary.newcomer(), card = () => !eager && W.inbox.some(m => !had.has(m));
    if (!D.left()) {
      if (W.cal[W.step].k === 'end') return 'end';
      if (ownMatch()) return 'match';
      M.playStep(null); // the others play today
      return card() ? 'card' : null;
    }
    D.live();
    if (run) run.log.push(...D.entries(D.now()).map(e => [D.now(), e]));
    if (!D.left() && ownMatch()) return 'match';
    if (card() || (G.Diary.halt && !eager)) return 'card';
    return to != null && D.now() >= to ? 'there' : null;
  }
  function paint() {
    const m = $('cal-m'), d = $('cal-d');
    if (!m || !d) return;
    const t = document.createElement('div'), at = document.activeElement, held = (m.contains(at) || d.contains(at)) && at.dataset.do; t.innerHTML = body();
    m.innerHTML = t.querySelector('#cal-m').innerHTML; d.innerHTML = t.querySelector('#cal-d').innerHTML;
    if (held) [...m.querySelectorAll('[data-do]'), ...d.querySelectorAll('[data-do]')].find(el => el.dataset.do === held)?.focus({ preventScroll: true }); // the keyboard stays where it was
    U.today();
  }
  function begin(to = null) {
    if (run) return stop();
    if (G.Selector.job()) return G.Nation.open();
    U.closeSheet();
    Object.assign(st(), { day: null, month: null, sel: null });
    run = { to, log: [], timer: 0 }; since = performance.now();
    const quick = pace === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quick) { let why = null; for (let i = 0; i < 400 && !why; i++) why = onward(to); return arrive(why); }
    U.show('calendar');
    tick();
  }
  function tick() {
    if (!run) return;
    if (!U.root?.isConnected || !st().playing) { run = null; return; }
    if (G.Save.blocked) return stop(); // another tab has played on
    const why = onward(run.to);
    st().month = null;
    if (why) return arrive(why);
    paint();
    G.Sound.tone({ f: 620, to: 560, t: .035, type: 'triangle', v: .03 });
    run.timer = setTimeout(tick, pace ?? (D.left() > LONG ? FAST : PACE));
  }
  function arrive(why) {
    clearTimeout(run?.timer); run = null; since = performance.now();
    G.save();
    st().day = null; st().month = null;
    if (why === 'end') return actions.go();
    U.show(why === 'there' || (why === 'card' && G.W.inbox.length) ? 'calendar' : 'home');
    if (why === 'card' && matchMedia('(max-width:900px)').matches) $('cal-d')?.scrollIntoView({ block: 'start' }); // the decision is in the panel of the day, below the month
    if (why === 'match') { const fx = S.nextFixture(), o = fx && G.club(fx.h === G.W.me ? fx.a : fx.h); if (o) U.toast(`Match day. You play ${o.n}.`); }
  }
  /** The manager stops the days himself. */
  function stop() { if (!run) return; clearTimeout(run.timer); run = null; since = performance.now(); G.save(); U.show('calendar', true); }

  Object.assign(actions, {
    cday(d) { st().day = +d; paint(); if (matchMedia('(max-width:900px)').matches) $('cal-d')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
    openday(d) { Object.assign(st(), { day: +d, month: monthOf(+d), sel: null }); U.show('calendar'); },
    cmonth(n) { const m = shown() + +n; st().month = clamp(m, monthOf(0), monthOf(D.stepDay(G.W.cal.at(-1)))); paint(); },
    cgo(d) { begin(+d); },
    /** To the next day. If other clubs play today, their round is played first. */
    oneday() { if (run) return; const next = D.now() + 1; let why = null; for (let i = 0; i < 3 && !why; i++) why = onward(next); arrive(why || 'there'); },
    drill(v) { const [d, k] = v.split(':'); if (D.setPlan(+d, k)) { paint(); G.soon(); } },
  });
  Object.assign(U, {
    weekStrip: strip, pass: begin, stopDays: stop, tooSoon: () => pace !== 0 && performance.now() - since < HASTE,
    /** Go straight to the next match of the manager, without watching the days. */
    toMatch() { run = null; for (let i = 0; i < 400; i++) { const why = onward(null); if (why === 'match' || why === 'end') break; } G.save(); },
  });
  Object.defineProperties(U, { passing: { get: () => !!run }, pace: { get: () => pace, set: v => { pace = v; } } });
}
