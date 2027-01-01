// Gaffer, part 7: moving time forward and the live match screen.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, T = G.Tactics, { esc, crest, actions, pos } = U, { last } = T;
  const SPEEDS = [['1×', 1], ['2×', 2], ['4×', 4], ['Key moments', 1.4]], KEY = 3, SKIM = .07, CARDED = { yellow: 'gets a yellow card', red: 'is sent off', injury: 'is hurt' };
  const SURE = 3000; // milliseconds in which the second tap counts
  const OURS = '#7fcf97', THEIRS = '#8b97a5'; // the bars of who is on top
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
    if (G.Selector.job()) return G.Nation.open(); // a national team waits for an answer, or for its coach
    if (G.Days.left()) return U.pass();
    if (step.k === 'end') return G.Pages.seasonEnd();
    const m = step.k === 'pre' ? null : S.matches(step).find(x => x.h === W.me || x.a === W.me);
    if (m) return kickOff(m);
    U.pass(); // nobody waits for us today: the days go on
  };

  // ---------- kick-off ----------
  function kickOff(m) {
    G.Club.keepers();
    const W = G.W, kept = G.Halted.find(m), X = G.Match.create(G.club(m.h), G.club(m.a), m.opts, kept?.X);
    G.Pitch.forget();
    L = { m, X, w: W, run: true, kits: U.kits(X.h.c, X.a.c), half: false, mine: m.h === W.me ? 0 : 1, done: false, score: [0, 0], skim: 0, on: null, quiet: false, plan: W.plan };
    L.P = G.Play.create(X, seen); L.P.sky = X.h.sky;
    L.P.onWhistle = n => { if (!L.quiet) whistle(n); };
    Object.assign(L.P.due, { title: 'KICK-OFF', sub: G.Breaks.way(L) });
    L.P.onKick = (i, ok) => { L.kicks = L.P.pens.map(k => k.filter(Boolean).length); board(); if (ok && !L.quiet) roar(i === L.mine); };
    U.state.live = true;
    if (kept) G.Halted.carryOn(L, kept);
    draw();
    G.Back.changed();
    G.Touch.start();
    awake(true);
    if (kept) return goOn();
    if (G.Guide.fresh()) { L.wait = true; L.run = false; buttons(); } // the first match begins when the manager says so
    feed([{ m: 0, t: 'ko', i: -1, text: `${m.label} at ${m.opts.neutral ? 'a neutral ground' : X.h.c.ground}. We are under way.` }, ...(G.Weather.of(X.h).say ? [{ m: 0, t: 'look', i: -1, text: G.Weather.of(X.h).say }] : [])]);
  }
  /** A match that was cut short: it waits until the manager is ready, or is in the break it was in. */
  function goOn() {
    feed(L.X.ev);
    if (L.X.done) return finish();
    L.run = false; L.wait = !L.half; board(); buttons();
    if (L.half) G.Breaks.show();
  }
  /** A phone must not go dark while nobody touches it. The lock is lost with the page, so it is asked for again when the page comes back. */
  let lock = null;
  function awake(on) {
    lock?.then(l => l?.release()).catch(() => {}); lock = null;
    if (on && document.visibilityState === 'visible') lock = navigator.wakeLock?.request('screen').catch(() => null) ?? null;
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && L && !L.done && L.cv?.isConnected) awake(true); });
  const whistle = n => { for (let i = 0; i < n; i++) G.Sound.tone({ f: 2300, to: 2200, t: .22, type: 'square', v: .05, at: i * .28 }); };
  const roar = big => { G.Sound.crowd({ t: big ? 2.2 : .8, v: big ? .3 : .12, f: 700, to: 420, q: .5 }); if (big) [60, 64, 67, 72].forEach((n, i) => G.Sound.note(n, { at: i * .09, t: .5, v: .1, type: 'triangle', wet: true })); };

  function draw() {
    const { X } = L, side = (s, i) => `<div class="t" style="--k:${U.onInk(L.kits[i])}">${crest(s.c, 34)}<span>${esc(U.shortName(s.c))}</span></div>`;
    U.root.innerHTML = `<div class="live"><div><div class="score">${side(X.h, 0)}<div class="s" aria-live="polite"><span id="lv-s">0-0</span><small id="lv-m">Kick-off</small></div>${side(X.a, 1)}</div>
      <div class="two"><div><canvas id="lv-c" aria-label="Match view"></canvas><div class="onball" id="lv-o"></div><div class="ctl" id="lv-b"></div></div><div><div id="lv-p"></div><div id="lv-t"></div><div class="seg" id="lv-q"></div><ul class="feed" id="lv-f"></ul><div class="feed" id="lv-w" hidden></div><div class="feed" id="lv-d" hidden></div><p id="lv-h"><button class="link" data-do="lvhelp">How to lead your team from here</button></p></div></div></div></div>`;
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
    const duel = (n, a, b, sh = a + b ? a / (a + b) * 100 : 50) => `<span></span><small>${n}</small><span></span><span>${a}</span><div class="meter" role="img" aria-label="${n}"><i style="width:${sh}%;background:${U.onInk(L.kits[0])}"></i><i style="width:${100 - sh}%;background:${U.onInk(L.kits[1])}"></i></div><span>${b}</span>`;
    const via = i => { const v = X.via[i], n = v[0] + v[1] + v[2]; return n ? T.SIDES.map((s, l) => `${s} <b>${v[l]}</b>`).join(', ') : 'none yet'; };
    $('lv-d').innerHTML = `<div class="duel">${duel('Possession %', share, 100 - share)}${duel('Shots', X.h.shots, X.a.shots)}${duel('On target', X.h.ot, X.a.ot)}${duel('Corners', X.h.cor, X.a.cor)}${duel('Fouls', X.h.fouls, X.a.fouls)}${duel('Offside', X.h.offs, X.a.offs)}${duel('Yellow cards', X.h.yel, X.a.yel)}${duel('Expected goals', +X.h.xg.toFixed(1), +X.a.xg.toFixed(1))}</div>${momentum()}<p class="via">Your attacks: ${via(L.mine)}<br>Their attacks: ${via(1 - L.mine)}</p>`;
  }
  /** Who was on top, minute by minute: our bars go up, theirs go down. */
  function momentum() {
    const f = L.X.flow, sign = L.mine ? -1 : 1, n = Math.max(96, f.length);
    if (f.length < 3) return '';
    const bars = f.map((_, i) => { const w = f.slice(Math.max(0, i - 2), i + 3), v = Math.max(-1, Math.min(1, sign * w.reduce((a, b) => a + b, 0) / w.length)), h = Math.abs(v) * 28 + 1; return `<rect x="${i * 4}" y="${v > 0 ? 30 - h : 30}" width="3" height="${h.toFixed(1)}" fill="${v > 0 ? OURS : THEIRS}"/>`; }).join('');
    const goals = L.X.ev.filter(e => e.t === 'goal' && e.shown).map(e => { const us = e.i === L.mine; return `<circle cx="${e.n * 4 - 2}" cy="${us ? 5 : 55}" r="4.5" fill="#fff"/>`; }).join('');
    return `<div class="flow"><b>Who is on top</b><svg viewBox="0 0 ${n * 4} 60" preserveAspectRatio="none" role="img" aria-label="Momentum by minute">${bars}<path d="M0 30H${n * 4}${L.X.breaks.map(b => `M${b * 4} 0V60`).join('')}" stroke="#ffffff55" fill="none"/>${goals}</svg><small><i style="background:${OURS}"></i>You <i style="background:${THEIRS}"></i>Them <i style="background:#fff"></i>Goal</small></div>`;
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
  const ART = { pause: '<path d="M6.500 4v12M13.500 4v12"/>', play: '<path d="M6 3.500l10 6.500-10 6.500z"/>', subs: '<path d="M3 7h12M11.500 3.500L15 7l-3.500 3.500M17 13H5M8.500 9.500L5 13l3.500 3.500"/>', end: '<path d="M4 4l8 6-8 6zM15 4v12"/>' };
  /** The controls below the pitch: a picture and a word each. The speed is a list on a phone and four buttons where there is room. */
  function buttons() {
    const el = $('lv-b'), spot = L.shoot || L.half === 'pk', cell = (act, art, word) => `<button data-do="${act}">${U.icon(ART[art])}<span>${word}</span></button>`; // for the penalties there is nothing left to change
    $('lv-t').hidden = !L.wait && (spot || L.done);
    const pace = `<label class="pace"><b>${speed === KEY ? '★' : SPEEDS[speed][0]}</b><span>Speed</span><select data-in="lvspeed" aria-label="Speed">${SPEEDS.map(([n], i) => `<option value="${i}" ${i === speed ? 'selected' : ''}>${n}</option>`).join('')}</select></label><div class="paces" role="group" aria-label="Speed">${SPEEDS.map(([n], i) => `<button data-do="lvspeed:${i}" aria-pressed="${i === speed}">${n}</button>`).join('')}</div>`;
    const again = L.film ? '<button class="again" data-do="lvlive">Back to the match</button>' : L.clips?.length ? `<button class="again" data-do="lvagain:${L.clips.length - 1}">See the goal again</button>` : '';
    const html = L.wait ? L.X.min ? '<button class="go wide" data-do="lvplay">Play on</button>' : G.Guide.coach() : L.X.done && !L.P.busy ? '' : `<div class="ctls">${L.half ? '' : cell('lvpause', L.run ? 'pause' : 'play', L.run ? 'Pause' : 'Play on')}${pace}${spot ? '' : cell('lvchange', 'subs', 'Changes')}${cell('lvend', 'end', L.sure ? 'Tap again' : 'To the end')}</div>${again}`;
    if (el.drawn !== html) el.innerHTML = el.drawn = html; // an open list stays open
  }
  const lines = new WeakMap(); // event -> its line in the commentary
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
      ul.prepend(li); lines.set(e, li);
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
    if (!L.quiet && G.Sound.on && (e.t === 'goal' || (['red', 'injury'].includes(e.t) && e.i === L.mine))) navigator.vibrate?.(e.t === 'goal' && e.i === L.mine ? [70, 60, 160] : 90); // a phone in the pocket or without sound
  }
  /** When a minute has been played out: numbers, half-time, full-time. */
  function after() {
    const { X, P } = L, brk = P.left?.find(e => ['ht', 'et', 'eh', 'pk'].includes(e.t))?.t;
    (P.left || []).forEach(seen); P.left = null;
    numbers();
    if (X.done) return finish();
    G.Touch.tick();
    if (!L.cried && L.mine === 0 && !L.m.opts?.neutral) { const text = G.Fans.cry(X.min, L.score); if (text) { L.cried = 1; feed([{ m: X.min, t: 'look', i: 0, text }]); } }
    if (brk && !L.quiet) {
      L.half = brk; L.stop = false;
      if (brk === 'eh') return G.Breaks.resume(L); // only the ends change, nobody waits
      L.run = false; board(); buttons();
      return G.Breaks.show();
    }
    G.Halted.note(L);
    if (L.stop) { L.stop = false; P.sync(); L.run = false; buttons(); changes('An injury. Do you want to change anything?'); }
  }
  // ---------- changes during the match ----------
  const name = (p, extra) => `<option value="${p.i}">${esc(p.n)}, ${p.pos} ${Math.round(p.o)}${extra}</option>`;
  /** The bench, best replacement for this position first. */
  const incoming = (s, slot) => [...s.bench].sort((a, b) => G.today(b, slot.pos) - G.today(a, slot.pos)).map(p => name(p, '')).join('');
  function changes(note = '') {
    if (L.X.done) return;
    const s = mySide(), o = L.X.outlook(L.score), old = L.was, tac = s.tac, plans = G.W.plans, shapes = [...(tac.slots ? [['', 'My own shape']] : []), ...Object.keys(G.FORMATIONS).map(f => [f, `${f}${G.FORMATION_NOTE[f] ? `, ${G.FORMATION_NOTE[f]}` : ''}`])];
    const pick = (label, act, list, cur) => `<label for="lv-${act}">${label}<select id="lv-${act}" data-in="${act}">${list.map(([v, t]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    const legs = x => x.p.fit - x.tired * 4 + (x.pos === 'GK' ? 200 : 0) + (x.sub ? 100 : 0), off = [...s.on].sort((a, b) => legs(a) - legs(b));
    const step = (a, b) => old && Math.abs(a - b) >= .05 ? ` <small>(was ${b.toFixed(1)})</small>` : '';
    $('lv-p').innerHTML = `<div class="panel"><h3>Changes</h3>${note ? `<p><b>${note}</b></p>` : ''}${G.LiveBoard.html()}${G.Swaps.list()}
      ${s.subs || L.X.open().length ? `<div class="opts subs"><label for="lv-out">Off<select id="lv-out" data-in="lvout">${off.map(x => name(x.p, `, legs ${Math.max(5, Math.round(x.p.fit - x.tired * 4))}%`)).join('')}</select></label><label for="lv-in">On<select id="lv-in">${incoming(s, off[0])}</select></label></div><button class="btn alt wide" data-do="lvsub">Make the substitution (${s.subs} left)</button>` : '<p>You have no substitutions left.</p>'}
      <h3>Tactics</h3>${U.oddsBar(o.odds)}<div class="look"><div><small>Goals you can expect per match</small><b>${o.us.toFixed(1)}</b>${step(o.us, old?.us)}</div><div><small>Goals they can expect</small><b>${o.them.toFixed(1)}</b>${step(o.them, old?.them)}</div></div>
      <div class="tact">${plans.length > 1 ? pick('Shape and tactics of', 'lvplan', [...(plans.some(p => p.id === L.plan) ? [] : [['', 'My own shape']]), ...plans.map(p => [p.id, esc(p.n)])], L.plan ?? '') : ''}${pick('Formation', 'lvform', shapes, tac.slots ? '' : tac.f)}${pick('Mentality', 'lvset_m', T.MOODS.map(i => [i, T.MENTALITY[i].n]), tac.m)}${pick('Style of play', 'lvset_s', T.STYLES, tac.s)}${pick('Defensive line', 'lvset_l', T.LINES, tac.l)}${pick('Attack', 'lvset_w', T.FOCUS, tac.w)}${pick('Tackling', 'lvset_k', T.TACKLE, tac.k)}${pick('Possession', 'lvset_p', T.TEMPO, tac.p ?? 2)}</div>
      <ul class="why">${T.reasons(s, theirs()).slice(0, 3).map(U.reason).join('')}</ul><div class="endbar"><button class="go wide" data-do="lvplay">Back to the match</button></div></div>`;
  }
  /** Change something, then show what it did to the expected goals. */
  function adjust(work) { const o = L.X.outlook(L.score); work(); L.was = o; if (!L.P.busy) L.P.sync(); const at = document.activeElement?.id; changes(); $(at)?.focus({ preventScroll: true }); G.Touch.controls(); G.Touch.show(); }
  Object.assign(actions, {
    lvagain(i) { if (L && G.Replay.play(L, +i) && !L.done) buttons(); },
    lvlive() { if (!L) return; G.Replay.stop(L); if (!L.done) buttons(); },
    lvhelp() { if (!L) return; if (L.film) actions.lvlive(); if (L.run) actions.lvpause(); actions.help('live'); },
    lvpause() { if (L.half || L.done) return; if (L.wait) return actions.lvplay(); if (L.film) return actions.lvlive(); L.run = !L.run; if (L.run) $('lv-p').innerHTML = ''; buttons(); },
    lvspeed(i) { speed = +i; buttons(); },
    lvchange() { if (L.done || L.X.done || L.half === 'pk') return; L.film = null; U.state.sel = null; L.run = false; L.was = null; buttons(); changes(); },
    lvplay() { L.wait = false; L.film = null; U.state.sel = null; $('lv-p').innerHTML = ''; if (L.half) return G.Breaks.show(); L.run = true; buttons(); },
    lvplan(id) { const p = G.W.plans.find(q => q.id === +id); if (p) adjust(() => { L.X.reshape(T.clean(p.tac)); L.plan = p.id; }); },
    lvform(f) { if (!f || !Object.hasOwn(G.FORMATIONS, f)) return; adjust(() => { L.X.reshape(T.clean({ ...mySide().tac, f, slots: null })); L.plan = null; }); },
    lvout(v) { const s = mySide(), slot = s.on.find(x => x.p.i === +v); if (slot) $('lv-in').innerHTML = incoming(s, slot); },
    lvtalk(i) { if (!L?.half) return; const r = G.Speech.say(L.X, +i, L.score); $('lv-p').innerHTML = ''; G.Breaks.resume(L); buttons(); if (r) feed([{ m: L.X.min, t: 'look', i: L.mine, text: r.text }]); },
    /** Before the match has really begun, and when it is over. */
    lvsay(i, el) { if (!L) return; const r = G.Speech.say(L.X, +i, L.score); if (!r) return; const box = el.closest('.sayso'); if (L.done) G.save(); if (box && L.done) box.innerHTML = `<p>${esc(r.text)}</p>`; if (!L.done) { feed([{ m: L.X.min, t: 'look', i: L.mine, text: r.text }]); G.Touch.tick(); } },
    /** One tap would end the match for good, so it takes two. */
    lvend() { if (!L || L.done) return; if (L.sure) return actions.lvskip(); const now = L; L.sure = true; buttons(); setTimeout(() => { now.sure = false; if (L === now && !L.done) buttons(); }, SURE); },
    lvskip() {
      if (L.done) return;
      G.Replay.flush(L); L.wait = false; L.film = null; L.half = false; L.quiet = true; L.stop = false; $('lv-p').innerHTML = '';
      L.P.cut(); (L.P.left || []).forEach(seen); L.P.left = null;
      L.X.assist(); L.left = L.X.ev.length;
      while (!L.X.done) L.X.step().forEach(seen);
      after();
    },
    lvdone() { L = null; U.state.sel = null; U.state.live = false; if (M.sacked()) { M.news('The board has let you go.', 1); G.Pages.jobs(); } else U.show('home'); },
  });

  for (const k of ['m', 's', 'l', 'w', 'k', 'p']) actions[`lvset_${k}`] = v => adjust(() => L.X.retune({ [k]: ['s', 'w'].includes(k) ? v : +v }));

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
  /** Who the assistant has changed since the manager skipped to the end, and why. */
  function relieved() {
    const l = L.left === undefined ? [] : L.X.ev.slice(L.left).filter(e => e.t === 'sub' && e.i === L.mine);
    return l.length ? `<div class="panel"><h3>Changes by your assistant</h3><ul class="news">${l.map(e => `<li>${G.Referee.when(e)} ${esc(e.text)}</li>`).join('')}</ul></div>` : '';
  }
  const DID = { 1: ['good', 'It worked'], 0: ['', 'Hardly any difference'], [-1]: ['bad', 'It did not help'] };
  /** What the manager has changed, and what came of it. */
  const diary = M => M.diary?.length ? `<h3 class="sub">What your changes did</h3><ul class="did">${M.diary.map(q => `<li><small>${q.min}'</small><span>${q.list.map(t => `<span>${esc(t)}</span>`).join(', ')}<small class="${DID[q.d][0]}"><span>${DID[q.d][1]}</span> · <span>shots ${q.us}-${q.them} after it</span></small></span></li>`).join('')}</ul>` : '';
  function finish() {
    if (L.done) return;
    L.done = true; L.run = false; L.half = false; awake(false);
    G.Halted.clear();
    const { X } = L, W = G.W, best = G.Match.best(X), step = W.cal[W.step], m = L.m, s = mySide(), o = theirs(), report = verdict(s, o), people = m.opts?.neutral ? 0 : G.Fans.crowd(X.h.c, X.a.c, m.comp);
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
    $('lv-p').innerHTML = `<div class="endbar"><button class="go wide" data-do="lvdone">Back to the club</button>${U.story(W.cal.indexOf(step)) ? `<button class="btn alt" data-do="share:match:${W.cal.indexOf(step)}">Share</button>` : ''}</div><div class="panel"><h3>${through && final ? 'You won the cup!' : through ? 'You are through' : out ? 'You are out' : 'Full-time'}</h3><p>Best on the pitch: <b>${esc(best.p.n)}</b>, ${best.r.toFixed(1)}</p>${people ? `<p class="fine">${Lang.num(people)} people in the ground</p>` : ''}${report}${reached.length ? `<p class="cmp"><b>Goal reached:</b> ${reached.map(t => `<span>${t}</span>`).join('. ')}. <span>The board is pleased.</span></p>` : ''}${diary(L.X)}${G.Replay.list(L)}${G.Touch.speech(L)}${marks(s)}</div>${relieved()}${same.length ? `<div class="panel"><h3>Other results</h3><ul class="res">${same.map(q => `<li><span>${esc(G.club(q.h).n)}</span><b>${q.s[0]}-${q.s[1]}</b><span>${esc(G.club(q.a).n)}</span></li>`).join('')}</ul></div>` : ''}`;
    for (const id of ['lv-f', 'lv-w', 'lv-q', 'lv-t', 'lv-h']) $(id).hidden = true;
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
  /** A change was taken back: its line goes as well, and a picture that still runs does not bring it back. */
  const untold = list => { for (const e of list) { e.shown = true; lines.get(e)?.remove(); if (L.P.left) L.P.left = L.P.left.filter(q => q !== e); } };
  /** Bring an open changes panel up to date after a substitution made elsewhere. */
  const refresh = () => { if ($('gf-pitch')) changes(); };
  /** The board is about to change something: remember the chances of this moment, to show them beside the new ones. */
  const mark = () => { L.was = L.X.outlook(L.score); };
  const moved = () => { if (!L || L.done) return; L.P.sync(); changes(); G.Touch.controls(); G.Touch.show(); };
  G.Live = { frame, told, untold, refresh, buttons, mark, moved, reset() { L = null; }, get L() { return L; } };
}
