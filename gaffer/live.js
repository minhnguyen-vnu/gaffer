// Gaffer, part 7: moving time forward and the live match screen.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, T = G.Tactics, { esc, crest, actions, pos } = U, { last } = T;
  const SPEEDS = [['1×', 1], ['2×', 2], ['4×', 4], ['Key moments', 1.4]], KEY = 3, SKIM = .07, CARDED = { yellow: 'gets a yellow card', red: 'is sent off', injury: 'is hurt' };
  let L = null;                // the live match on screen
  let speed = 0;
  const $ = id => document.getElementById(id);
  const mySide = () => L.mine ? L.X.a : L.X.h, theirs = () => L.mine ? L.X.h : L.X.a;

  // ---------- the Continue button ----------
  actions.go = () => {
    if (G.Save.blocked) return G.Save.ask(); // another tab has played on: that comes first
    const W = G.W, step = W.cal[W.step];
    U.state.talk = null; U.closeSheet();
    if (U.passing) return U.stopDays();
    if (G.Days.left()) return U.pass();
    if (step.k === 'end') return G.Pages.seasonEnd();
    const m = step.k === 'pre' ? null : S.matches(step).find(x => x.h === W.me || x.a === W.me);
    if (m) return kickOff(m);
    U.pass(); // nobody waits for us today: the days go on
  };

  // ---------- kick-off ----------
  const near = (a, b) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 130; };
  function kits(h, a) {
    const one = U.safeColor(h.c1), two = [a.c1, a.c2, '#ffffff', '#111111'].map(U.safeColor).find(c => !near(c, one));
    return [one, two];
  }
  function kickOff(m) {
    G.Club.keepers();
    const W = G.W, X = G.Match.create(G.club(m.h), G.club(m.a), m.opts);
    G.Pitch.forget();
    L = { m, X, run: true, kits: kits(X.h.c, X.a.c), half: false, mine: m.h === W.me ? 0 : 1, done: false, score: [0, 0], skim: 0, on: null, quiet: false, plan: W.plan };
    L.P = G.Play.create(X, seen);
    L.P.onWhistle = n => { if (!L.quiet) whistle(n); };
    Object.assign(L.P.due, { title: 'KICK-OFF', sub: G.Breaks.way(L) });
    L.P.onKick = (i, ok) => { L.kicks = L.P.pens.map(k => k.filter(Boolean).length); board(); if (ok && !L.quiet) roar(i === L.mine); };
    U.state.live = true;
    draw();
    G.Touch.start();
    if (G.Guide.fresh()) { L.wait = true; L.run = false; buttons(); } // the first match begins when the manager says so
    feed([{ m: 0, t: 'ko', i: -1, text: `${m.label} at ${m.opts.neutral ? 'a neutral ground' : X.h.c.ground}. We are under way.` }]);
  }
  const whistle = n => { for (let i = 0; i < n; i++) G.Sound.tone({ f: 2300, to: 2200, t: .22, type: 'square', v: .05, at: i * .28 }); };
  const roar = big => { G.Sound.crowd({ t: big ? 2.2 : .8, v: big ? .3 : .12, f: 700, to: 420, q: .5 }); if (big) [60, 64, 67, 72].forEach((n, i) => G.Sound.note(n, { at: i * .09, t: .5, v: .1, type: 'triangle', wet: true })); };

  function draw() {
    const { X } = L;
    U.root.innerHTML = `<div class="live"><div><div class="score"><div class="t"><span>${esc(X.h.c.n)}</span>${crest(X.h.c, 44)}</div><div class="s" aria-live="polite"><span id="lv-s">0-0</span><small id="lv-m">Kick-off</small></div><div class="t">${crest(X.a.c, 44)}<span>${esc(X.a.c.n)}</span></div></div>
      <div class="two"><div><canvas id="lv-c" aria-label="Match view"></canvas><div class="onball" id="lv-o"></div><div class="ctl" id="lv-b"></div></div><div><div id="lv-p"></div><div id="lv-t"></div><div class="seg" id="lv-q"></div><ul class="feed" id="lv-f"></ul><div class="feed" id="lv-w" hidden></div><div class="feed" id="lv-d" hidden></div></div></div></div></div>`;
    U.root.scrollTop = 0;
    L.cv = $('lv-c');
    L.cv.addEventListener('click', e => { if (L && !L.done && !L.film) { const b = L.cv.getBoundingClientRect(), a = G.Pitch.at(L.cv, L.P, e.clientX - b.left, e.clientY - b.top); if (a) G.Touch.pick(a); } });
    board(); buttons(); numbers();
  }
  /** Score and clock. The score shown is the one the manager has seen, never ahead of the picture. */
  function board() {
    const { X, P } = L, agg = L.m.opts.agg, [h, a] = L.score;
    $('lv-s').textContent = `${h}-${a}`;
    let t = 'Full-time';
    if (!L.done) { const s = Math.max(0, X.min - 1 + P.clock); t = L.half ? { ht: 'Half-time', et: 'Extra time', pk: 'Penalties' }[L.half] : X.plus ? `${X.min}+${X.plus}` : X.min ? `${Math.floor(s)}:${String(Math.floor(s % 1 * 60)).padStart(2, '0')}` : 'Kick-off'; }
    else if (X.pens) t = `${X.pens[0]}-${X.pens[1]} on penalties`;
    if (!L.done && L.kicks) t = `Penalties ${L.kicks[0]}-${L.kicks[1]}`;
    if (agg) t += ` · ${h + agg[0]}-${a + agg[1]} on aggregate`;
    if (L.clock !== t) $('lv-m').textContent = L.clock = t;
  }
  function numbers() {
    const { X } = L, share = Math.round(X.poss / Math.max(1, X.ticks) * 100) || 50;
    const duel = (n, a, b, sh = a + b ? a / (a + b) * 100 : 50) => `<span></span><small>${n}</small><span></span><span>${a}</span><div class="meter" role="img" aria-label="${n}"><i style="width:${sh}%;background:${L.kits[0]}"></i><i style="width:${100 - sh}%;background:${L.kits[1]}"></i></div><span>${b}</span>`;
    const via = i => { const v = X.via[i], n = v[0] + v[1] + v[2]; return n ? T.SIDES.map((s, l) => `${s} <b>${v[l]}</b>`).join(', ') : 'none yet'; };
    $('lv-d').innerHTML = `<div class="duel">${duel('Possession %', share, 100 - share)}${duel('Shots', X.h.shots, X.a.shots)}${duel('On target', X.h.ot, X.a.ot)}${duel('Corners', X.h.cor, X.a.cor)}${duel('Fouls', X.h.fouls, X.a.fouls)}${duel('Offside', X.h.offs, X.a.offs)}${duel('Yellow cards', X.h.yel, X.a.yel)}${duel('Expected goals', +X.h.xg.toFixed(1), +X.a.xg.toFixed(1))}</div>${momentum()}<p class="via">Your attacks: ${via(L.mine)}<br>Their attacks: ${via(1 - L.mine)}</p>`;
  }
  /** Who was on top, minute by minute: our bars go up, theirs go down. */
  function momentum() {
    const f = L.X.flow, sign = L.mine ? -1 : 1, n = Math.max(96, f.length);
    if (f.length < 3) return '';
    const bars = f.map((_, i) => { const w = f.slice(Math.max(0, i - 2), i + 3), v = Math.max(-1, Math.min(1, sign * w.reduce((a, b) => a + b, 0) / w.length)), h = Math.abs(v) * 28 + 1; return `<rect x="${i * 4}" y="${v > 0 ? 30 - h : 30}" width="3" height="${h.toFixed(1)}" fill="${v > 0 ? '#ffc93c' : '#8fb0ff'}"/>`; }).join('');
    const goals = L.X.ev.filter(e => e.t === 'goal' && e.shown).map(e => { const us = e.i === L.mine; return `<circle cx="${e.n * 4 - 2}" cy="${us ? 5 : 55}" r="4.5" fill="#fff"/>`; }).join('');
    return `<div class="flow"><b>Who is on top</b><svg viewBox="0 0 ${n * 4} 60" preserveAspectRatio="none" role="img" aria-label="Momentum by minute">${bars}<path d="M0 30H${n * 4}${L.X.breaks.map(b => `M${b * 4} 0V60`).join('')}" stroke="#ffffff55" fill="none"/>${goals}</svg><small><i style="background:#ffc93c"></i>You <i style="background:#8fb0ff"></i>Them <i style="background:#fff"></i>Goal</small></div>`;
  }
  /** Who has the ball, with his face, in words below the pitch. */
  function onBall() {
    const { P, X } = L, a = P.actors.get(P.hold ?? P.shooter ?? P.next ?? P.card?.id ?? P.down), to = P.next !== null && P.from != null ? P.actors.get(P.from) : null;
    const text = P.text || (a && a.id === P.card?.id ? CARDED[P.card.t] : a && a.id === P.down ? 'was fouled' : ''), key = `${a?.id}|${text}|${to?.id}`;
    if (L.on === key) return;
    L.on = key;
    if (!a) { $('lv-o').innerHTML = ''; return; }
    const c = [X.h, X.a][a.i].c, who = to || a, line = who !== a ? `${esc(text)} <b>${esc(last(a.p))}</b>` : esc(text) || `${G.POS_NAME[a.pos].toLowerCase()}, ${esc(c.n)}`;
    $('lv-o').innerHTML = `<span class="pic">${U.portrait(who.p, { c1: L.kits[who.i], c2: L.kits[who.i] })}</span><span><b>${esc(who.p.n)}</b> ${line}</span>`;
  }
  function buttons() {
    if (L.wait) { $('lv-b').innerHTML = G.Guide.coach(); return; }
    const spot = L.shoot || L.half === 'pk'; // for the penalties there is nothing left to change
    $('lv-t').hidden = spot || L.done;
    $('lv-b').innerHTML = L.X.done && !L.P.busy ? '' : `${L.half ? '' : `<button class="btn" data-do="lvpause" aria-pressed="${!L.run}">${L.run ? 'Pause' : 'Play on'}</button>`}${SPEEDS.map(([n], i) => `<button class="btn" data-do="lvspeed:${i}" aria-pressed="${i === speed}">${n}</button>`).join('')}${spot ? '' : '<button class="btn" data-do="lvchange">Formation and subs</button>'}<button class="btn" data-do="lvskip">Skip to the end</button>${L.film ? '<button class="btn" data-do="lvlive">Back to the match</button>' : L.clips?.length ? `<button class="btn" data-do="lvagain:${L.clips.length - 1}">See the goal again</button>` : ''}<button class="btn" data-do="lvhelp" aria-label="Help for the match">?</button>`;
  }
  function feed(list) {
    const ul = $('lv-f');
    for (const e of list) {
      const li = document.createElement('li');
      li.className = e.x ? `${e.t} plus` : e.t;
      const a = document.createElement('span'), b = document.createElement('span');
      a.textContent = e.m ? G.Referee.when(e) : '';
      const c = e.i >= 0 ? [L.X.h, L.X.a][e.i].c : null;
      b.textContent = (e.t === 'goal' ? `GOAL for ${c.n}! ` : e.t === 'sub' || e.t === 'tac' ? `${c.n}: ` : '') + e.text + (e.t === 'goal' && e.s >= 0 ? ` Assist: ${last(G.player(e.s))}.` : '');
      li.append(a, b);
      ul.prepend(li);
    }
  }

  // ---------- one minute ----------
  /** Called at the moment an event is visible on the pitch: only then does it reach the scoreboard. */
  function seen(e) {
    if (e.shown) return;
    e.shown = true;
    feed([e]);
    if (e.t === 'goal') { L.score = e.score; G.Replay.goal(L, e); if (!L.quiet) roar(e.i === L.mine); board(); }
    else if (['save', 'miss'].includes(e.t) && !L.quiet) roar(false);
    if (e.t === 'injury' && e.i === L.mine && !L.quiet) L.stop = true;
  }
  /** When a minute has been played out: numbers, half-time, full-time. */
  function after() {
    const { X, P } = L, brk = P.left?.find(e => ['ht', 'et', 'eh', 'pk'].includes(e.t))?.t;
    (P.left || []).forEach(seen); P.left = null;
    numbers();
    if (X.done) return finish();
    G.Touch.tick();
    if (brk && !L.quiet) {
      L.half = brk; L.stop = false;
      if (brk === 'eh') return G.Breaks.resume(L); // only the ends change, nobody waits
      L.run = false; board(); buttons();
      return G.Breaks.show();
    }
    if (L.stop) { L.stop = false; P.sync(); L.run = false; buttons(); changes('An injury. Do you want to change anything?'); }
  }
  // ---------- changes during the match ----------
  const name = (p, extra) => `<option value="${p.i}">${esc(p.n)}, ${p.pos} ${Math.round(p.o)}${extra}</option>`;
  /** The bench, best replacement for this position first. */
  const incoming = (s, slot) => [...s.bench].sort((a, b) => G.today(b, slot.pos) - G.today(a, slot.pos)).map(p => name(p, '')).join('');
  function changes(note = '') {
    if (L.X.done) return;
    const s = mySide(), o = L.X.outlook(L.score), old = L.was, seg = (label, act, list, cur) => `<span class="lab">${label}</span><div class="btns tight">${list.map(([v, t]) => `<button class="btn" data-do="${act}:${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
    const legs = x => x.p.fit - x.tired * 4 + (x.pos === 'GK' ? 200 : 0) + (x.sub ? 100 : 0), off = [...s.on].sort((a, b) => legs(a) - legs(b)), plans = G.W.plans;
    const step = (a, b) => old && Math.abs(a - b) >= .05 ? ` <small>(was ${b.toFixed(1)})</small>` : '';
    $('lv-p').innerHTML = `<div class="panel"><h3>Changes</h3>${note ? `<p><b>${note}</b></p>` : ''}
      <div class="look"><div><small>Goals you can expect per match</small><b>${o.us.toFixed(1)}</b>${step(o.us, old?.us)}</div><div><small>Goals they can expect</small><b>${o.them.toFixed(1)}</b>${step(o.them, old?.them)}</div></div>
      ${U.oddsBar(o.odds)}${G.LiveBoard.html()}<ul class="why">${T.reasons(s, theirs()).slice(0, 3).map(U.reason).join('')}</ul>
      <div class="opts"><label for="lv-form">Formation<select id="lv-form" data-in="lvform">${s.tac.slots ? `<option value="" selected>My own shape</option>` : ''}${Object.keys(G.FORMATIONS).map(f => `<option value="${f}" ${!s.tac.slots && f === s.tac.f ? 'selected' : ''}>${f}${G.FORMATION_NOTE[f] ? `, ${G.FORMATION_NOTE[f]}` : ''}</option>`).join('')}</select></label></div>
      ${plans.length > 1 ? seg('Switch to the shape and tactics of', 'lvplan', plans.map(p => [p.id, esc(p.n)]), L.plan) : ''}
      ${seg('Mentality', 'lvset:m', T.MENTALITY.map((m, i) => [i, m.n]), s.tac.m)}${seg('Style', 'lvset:s', T.STYLES, s.tac.s)}${seg('Defensive line', 'lvset:l', T.LINES, s.tac.l)}${seg('Attack', 'lvset:w', T.FOCUS, s.tac.w)}${seg('Tackling', 'lvset:k', T.TACKLE, s.tac.k)}${seg('Possession', 'lvset:p', T.TEMPO, s.tac.p ?? 2)}
      ${s.subs ? `<div class="opts"><label for="lv-out">Off<select id="lv-out" data-in="lvout">${off.map(x => name(x.p, `, legs ${Math.max(5, Math.round(x.p.fit - x.tired * 4))}%`)).join('')}</select></label><label for="lv-in">On<select id="lv-in">${incoming(s, off[0])}</select></label></div><div class="btns"><button class="btn" data-do="lvsub">Make the substitution (${s.subs} left)</button>` : '<p>You have no substitutions left.</p><div class="btns">'}<button class="btn" data-do="lvplay">Back to the match</button></div></div>`;
  }
  /** Change something, then show what it did to the expected goals. */
  function adjust(work) { const o = L.X.outlook(L.score); work(); L.was = o; if (!L.P.busy) L.P.sync(); changes(); G.Touch.controls(); G.Touch.show(); }
  Object.assign(actions, {
    lvagain(i) { if (L && G.Replay.play(L, +i) && !L.done) buttons(); },
    lvlive() { if (!L) return; G.Replay.stop(L); if (!L.done) buttons(); },
    lvhelp() { if (!L) return; if (L.film) actions.lvlive(); if (L.run) actions.lvpause(); actions.help('live'); },
    lvpause() { if (L.half || L.done) return; if (L.wait) return actions.lvplay(); if (L.film) return actions.lvlive(); L.run = !L.run; if (L.run) $('lv-p').innerHTML = ''; buttons(); },
    lvspeed(i) { speed = +i; buttons(); },
    lvchange() { if (L.done || L.X.done || L.half === 'pk') return; L.film = null; U.state.sel = null; L.run = false; L.was = null; buttons(); changes(); },
    lvplay() { L.wait = false; L.film = null; U.state.sel = null; $('lv-p').innerHTML = ''; if (L.half) return G.Breaks.show(); L.run = true; buttons(); },
    lvset(v) { const [k, x] = v.split(':'); adjust(() => L.X.retune({ [k]: ['m', 'l', 'k', 'p'].includes(k) ? +x : x })); },
    lvplan(id) { const p = G.W.plans.find(q => q.id === +id); if (p) adjust(() => { L.X.reshape(T.clean(p.tac)); L.plan = p.id; }); },
    lvform(f) { if (!f || !Object.hasOwn(G.FORMATIONS, f)) return; adjust(() => { L.X.reshape(T.clean({ ...mySide().tac, f, slots: null })); L.plan = null; }); },
    lvout(v) { const s = mySide(), slot = s.on.find(x => x.p.i === +v); if (slot) $('lv-in').innerHTML = incoming(s, slot); },
    lvsub() { const n = L.X.ev.length; if (L.X.sub(+$('lv-out').value, +$('lv-in').value)) { told(L.X.ev.slice(n)); adjust(() => {}); L.was = null; } },
    lvtalk(i) { const [, k] = L.lines[+i]; if (!L.half) return; L.X.talk(Math.random() < .72 ? k : 2 - k); $('lv-p').innerHTML = ''; G.Breaks.resume(L); buttons(); },
    lvskip() {
      if (L.done) return;
      G.Replay.flush(L); L.wait = false; L.film = null; L.half = false; L.quiet = true; L.stop = false; $('lv-p').innerHTML = '';
      L.P.cut(); (L.P.left || []).forEach(seen); L.P.left = null;
      L.X.assist();
      while (!L.X.done) L.X.step().forEach(seen);
      after();
    },
    lvdone() { L = null; U.state.sel = null; U.state.live = false; if (M.sacked()) { M.news('The board has let you go.', 1); G.Pages.jobs(); } else U.show('home'); },
  });

  // Space stops and starts the match, 1 to 4 set the speed.
  addEventListener('keydown', e => {
    if (!L || L.done || L.half || e.metaKey || e.ctrlKey || e.altKey || e.repeat || !L.cv?.isConnected || U.root.querySelector('.sheet') || e.target.closest?.('input, select, button, a, [role=dialog]')) return;
    if (e.code === 'Space') { e.preventDefault(); actions.lvpause(); } else if (/^[1-4]$/.test(e.key)) actions.lvspeed(+e.key - 1);
  });

  // ---------- full-time ----------
  const count = (n, word) => n ? `${n} ${word}${n > 1 ? 's' : ''}` : '';
  /** Marks for one team. Long names and long lists of deeds wrap inside their own column. */
  const marks = s => `<ul class="rates">${[...s.on, ...s.off].sort((a, b) => b.r - a.r).map(x => { const did = [count(x.g, 'goal'), count(x.as, 'assist'), x.red ? 'sent off' : x.y1 ? 'booked' : '', x.hurt ? 'injured' : ''].filter(Boolean).join(', '); return `<li>${pos(x.pos)}<span>${esc(x.p.n)}${did ? `<small>${did}</small>` : ''}</span><b>${x.r.toFixed(1)}</b></li>`; }).join('')}</ul>`;
  function verdict(s, o) {
    const l = [0, 1, 2].map(q => L.X.via[L.mine][q]), n = l[0] + l[1] + l[2], top = l.indexOf(Math.max(...l)), first = T.reasons(s, o)[0], d = s.goals - o.goals, luck = d - (s.xg - o.xg);
    return `<p>${n ? `Most of your attacks came ${top === 1 ? 'through the middle' : `down the ${T.SIDES[top]}`} (${l[top]} of ${n}). ` : ''}${first ? `${first.t} ` : ''}${luck > 1.1 ? 'You took your chances better than they did.' : luck < -1.1 ? 'The chances were there, the finishing was not.' : 'The result was about fair.'}</p>`;
  }
  function finish() {
    if (L.done) return;
    L.done = true; L.run = false; L.half = false;
    const { X } = L, W = G.W, best = G.Match.best(X), step = W.cal[W.step], m = L.m, s = mySide(), o = theirs(), report = verdict(s, o);
    L.score = [X.h.goals, X.a.goals];
    whistle(3);
    M.news(`${m.label}: ${X.h.c.n} ${X.h.goals}-${X.a.goals} ${X.a.c.n}${X.pens ? ` (${X.pens[0]}-${X.pens[1]} on penalties)` : ''}.`, 1);
    const others = M.playStep(X), same = others.filter(q => !q.own && q.comp === m.comp && q.key === m.key);
    U.noteMatch(X, m, W.cal.indexOf(step));
    const reached = G.Goals.check(X);
    G.save();
    board(); numbers(); buttons(); $('lv-o').style.display = 'none';
    const out = m.opts.knockout && X.winner() !== W.me, through = m.opts.knockout && !out, final = step.r === (m.comp === 'C' ? 4 : 8) && (m.comp === 'C' || m.comp === 'K');
    if (through && final) roar(true);
    $('lv-p').innerHTML = `<div class="panel"><h3>${through && final ? 'You won the cup!' : through ? 'You are through' : out ? 'You are out' : 'Full-time'}</h3><p>Best on the pitch: <b>${esc(best.p.n)}</b>, ${best.r.toFixed(1)}</p>${report}${reached.length ? `<p class="cmp"><b>Goal reached:</b> ${reached.map(t => t.toLowerCase()).join(', ')}. The board is pleased.</p>` : ''}<p><button class="btn" data-do="lvdone">Continue</button></p>${G.Replay.list(L)}${marks(s)}</div>${same.length ? `<div class="panel"><h3>Other results</h3><ul class="res">${same.map(q => `<li><span>${esc(G.club(q.h).n)}</span><b>${q.s[0]}-${q.s[1]}</b><span>${esc(G.club(q.a).n)}</span></li>`).join('')}</ul></div>` : ''}`;
    for (const id of ['lv-f', 'lv-w', 'lv-q', 'lv-t']) $(id).hidden = true;
    $('lv-d').hidden = false;
    U.root.scrollTop = 0;
  }

  // ---------- every frame ----------
  /** In "Key moments" the quiet minutes fly by and only the chances are played out. */
  function skim(dt) {
    const { X, P } = L;
    L.skim += dt;
    while (L.skim > SKIM && !P.busy) {
      L.skim -= SKIM;
      P.begin();
      if (!P.left.some(e => ['goal', 'save', 'miss', 'red', 'injury', 'tac', 'pens'].includes(e.t) || (e.t === 'off' && e.goal))) { P.cut(); after(); if (!L || !L.run) return; }
    }
    if (!P.busy) board();
  }
  function frame(dt) {
    if (!L || !L.cv?.isConnected) return;
    const { P } = L;
    if (L.film) { if (G.Replay.frame(L, dt)) return; if (!L.done) buttons(); }
    if (L.run) {
      const n = L.clips?.length;
      if (P.busy) { if (!P.tick(dt * SPEEDS[speed][1])) after(); }
      else if (speed === KEY) { skim(dt); if (L && !P.busy) P.tick(dt); }
      else { P.begin(); P.tick(dt * SPEEDS[speed][1]); }
      if (!L) return;
      G.Replay.note(L, dt * SPEEDS[speed][1]);
      if (L.clips?.length !== n && !L.done) buttons();
      if (!L.done) board();
      if (!L.done) onBall();
    }
    G.Pitch.draw(L.cv, P, L.kits, L.mine);
  }
  /** Show events that did not come from the running minute, such as a substitution. */
  const told = list => { list.forEach(e => { e.shown = true; }); feed(list); };
  /** Bring an open changes panel up to date after a substitution made elsewhere. */
  const refresh = () => { if ($('gf-pitch')) changes(); };
  /** The board is about to change something: remember the chances of this moment, to show them beside the new ones. */
  const mark = () => { L.was = L.X.outlook(L.score); };
  const moved = () => { if (!L || L.done) return; L.P.sync(); changes(); G.Touch.controls(); G.Touch.show(); };
  G.Live = { frame, told, refresh, buttons, mark, moved, reset() { L = null; }, get L() { return L; } };
}
