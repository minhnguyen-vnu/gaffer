// Gaffer: what the manager can do while the ball is rolling. Possession, courage, shouts, and the state of every player with one-tap substitutions.
{
  const G = Gaffer, U = G.UI, T = G.Tactics, { esc, actions, pos, meter } = U, $ = id => document.getElementById(id);
  const live = () => G.Live.L, mine = L => L.mine ? L.X.a : L.X.h;
  const TABS = [['feed', 'Commentary'], ['men', 'Players'], ['stats', 'Numbers']];
  const SHOUTS = [['on', 'Come on!'], ['calm', 'Stay calm'], ['time', 'Waste time']];
  const MORE = [['s', 'Style of play', () => T.STYLES], ['l', 'Defensive line', () => T.LINES], ['w', 'Attack', () => T.FOCUS], ['k', 'Tackling', () => T.TACKLE]];
  const energy = x => Math.max(5, Math.round(x.p.fit - x.tired * 4));
  /** Goals and assists of a player, counting only what the manager has already seen on the pitch. */
  const counted = (id, key, word) => { const n = live().X.ev.filter(e => e.t === 'goal' && e.shown && e[key] === id).length; return n ? `${n} ${word}${n > 1 ? 's' : ''}` : ''; };
  const gauge = e => `${meter(e, e < 45 ? 'lo' : e < 65 ? 'md' : '')}<small>${e}%</small>`;
  const deeds = x => [counted(x.p.i, 'p', 'goal'), counted(x.p.i, 's', 'assist'), x.y1 && 'booked', x.busy && `follows ${esc(T.last(G.player(mine(live()).guard)))}`].filter(Boolean).join(', ');
  let tab = 'feed', open = null, more = false;     // the player whose substitutes are shown

  /** Controls under the pitch. They work at once, without stopping the match. */
  function controls() {
    const L = live(), t = mine(L).tac;
    $('lv-t').innerHTML = `<div class="touch"><div id="lv-word"></div><div class="dial2"><label for="lv-tempo">Possession <output id="lv-tn">${T.TEMPO[t.p ?? 2][1]}</output></label><input type="range" id="lv-tempo" min="0" max="4" step="1" value="${t.p ?? 2}" data-in="lvtempo" aria-valuetext="${T.TEMPO[t.p ?? 2][1]}"><div class="ends"><span>Keep the ball</span><span>Go forward fast</span></div></div>
      <div class="dial2"><label for="lv-brave">How brave <output id="lv-bn">${T.MENTALITY[t.m].n}</output></label><input type="range" id="lv-brave" min="0" max="${T.MOODS.length - 1}" step="1" value="${T.MOODS.indexOf(t.m)}" data-in="lvbrave" aria-valuetext="${T.MENTALITY[t.m].n}"><div class="ends"><span>Everyone back</span><span>All-out attack</span></div></div>
      <div><span class="lab">Shout</span><div class="btns">${SHOUTS.map(([k, n]) => `<button class="btn" data-do="lvshout:${k}">${n}</button>`).join('')}</div></div>
      <details id="lv-m"${more ? ' open' : ''}><summary>More instructions</summary><div class="tact">${MORE.map(([k, n, list]) => `<label for="lv-now-${k}">${n}<select id="lv-now-${k}" data-in="lvnow_${k}">${list().map(([v, name]) => `<option value="${v}" ${String(v) === String(t[k]) ? 'selected' : ''}>${name}</option>`).join('')}</select></label>`).join('')}<label for="lv-now-g">Mark tightly<select id="lv-now-g" data-in="lvguard"></select></label></div></details>
      <p id="lv-e" aria-live="polite"></p><div id="lv-a"></div></div>`;
    guards(); $('lv-m').addEventListener('toggle', e => { more = e.target.open; });
    effect(); advise();
  }
  /** The men of the other team one can put somebody on. Only written again when they change, so that an open list stays open. */
  function guards() {
    const L = live(), el = $('lv-now-g');
    if (!el) return;
    const now = mine(L).guard ?? '', l = G.Shadow.stars(L.X, L.mine), extra = now !== '' && !l.some(x => x.p.i === now) ? (L.mine ? L.X.h : L.X.a).on.filter(x => x.p.i === now) : [], all = [...l, ...extra], key = all.map(x => x.p.i).join();
    if (el.dataset.key !== key) { el.dataset.key = key; el.innerHTML = `<option value="">Nobody</option>${all.map(x => `<option value="${x.p.i}">${esc(T.last(x.p))}, ${x.pos} ${Math.round(G.today(x.p, x.pos))}</option>`).join('')}`; }
    if (el.value !== String(now)) el.value = String(now);
  }
  /** What the ball and the chances look like right now, so that a change can be seen working. */
  function effect(text) {
    const L = live(), el = $('lv-e');
    if (!L || !el) return;
    const k = L.X.keep, share = k.length ? k.reduce((a, b) => a + b, 0) / k.length : .5, us = Math.round((L.mine ? 1 - share : share) * 100), o = L.X.outlook(), now = T.share(L.X.h, L.X.a);
    const w = L.X.watch?.lam, from = (i, v) => `${w && Math.abs(w[i] - v) >= .05 ? `${w[i].toFixed(1)} → ` : ''}${v.toFixed(1)}`; // while a change is being judged
    const line = `The ball is yours ${us}% of the time${k.length > 2 ? ` (heading for ${Math.round((L.mine ? 1 - now : now) * 100)}%)` : ''}. Expected goals per match: you ${from(0, o.us)}, them ${from(1, o.them)}.`;
    el.innerHTML = `${text ? `<span>${esc(text)}</span> ` : ''}<span>${line}</span>`; // two pieces: each has its own translation
  }

  /** The assistant's tip. The line is only rebuilt when his advice changes, so a tap never misses. */
  const TALK = 6; // the minute until which the first words still reach them
  const speech = L => `<div class="sayso"><span class="lab">What do you tell them?</span><div class="btns">${G.Speech.SAY[G.Speech.moment(L.X, L.score)].map(([t], i) => `<button class="btn" data-do="lvsay:${i}">${t}</button>`).join('')}</div></div>`;
  function advise() { const el = $('lv-a'), L = live(), t = el && U.liveTips(), top = $('lv-word'), first = L?.X.min < TALK && !L.X.heard && !L.X.done; if (top && !first) top.innerHTML = ''; else if (top && !top.innerHTML) top.innerHTML = speech(L); if (el && el.dataset.tip !== t) { el.dataset.tip = t; el.innerHTML = t; } }

  // ---------- the tabs beside the pitch ----------
  function tabs() { $('lv-q').innerHTML = TABS.map(([k, n]) => `<button data-do="lvtab:${k}" aria-pressed="${k === tab}">${n}</button>`).join(''); }
  function show() {
    const L = live();
    if (!L || L.done) return;
    tabs();
    $('lv-f').hidden = tab !== 'feed'; $('lv-w').hidden = tab !== 'men'; $('lv-d').hidden = tab !== 'stats';
    if (tab === 'men') men();
  }
  function men() {
    const L = live(), s = mine(L), order = [...s.on].sort((a, b) => a.y - b.y);
    $('lv-w').innerHTML = `<p class="small">Tap a player to take him off. ${s.subs} ${s.subs === 1 ? 'substitution' : 'substitutions'} left. You can also tap him on the pitch.</p><ul class="men">${order.map(x => {
      const e = energy(x), bench = open === x.p.i ? [...s.bench].sort((a, b) => G.today(b, x.pos) - G.today(a, x.pos)).slice(0, 6) : null, did = deeds(x);
      return `<li><button data-do="lvman:${x.p.i}" data-did="${did}" aria-expanded="${!!bench}">${pos(x.pos)}<span class="nm"><b>${esc(T.last(x.p))}</b>${did ? `<small>${did}</small>` : ''}</span><span class="en">${gauge(e)}</span><strong>${x.r.toFixed(1)}</strong></button>${bench ? `<div class="btns">${s.subs || L.X.open().some(q => q.inn === x.p) ? bench.map(p => `<button class="btn" data-do="lvswap:${x.p.i}:${p.i}">${esc(T.last(p))}, ${p.pos} ${Math.round(G.today(p, x.pos))}</button>`).join('') || 'Nobody is left on the bench.' : 'You have no substitutions left.'}</div>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  /** After every minute: new numbers in the same rows, so that a tap never lands on a row being rebuilt. */
  function tick() {
    if (open !== null && !mine(live()).on.some(x => x.p.i === open)) { open = null; if (tab === 'men') men(); }
    else if (tab === 'men') fresh();
    brave(); guards(); effect(); advise();
  }
  /** The bench may have changed the courage by itself, as planned. */
  function brave() { const m = mine(live()).tac.m, el = $('lv-brave'), at = T.MOODS.indexOf(m); if (el && +el.value !== at) { el.value = at; slide('lv-bn', el, T.MENTALITY[m].n); } }
  function fresh() {
    const on = mine(live()).on, rows = [...document.querySelectorAll('#lv-w [data-do^="lvman:"]')], list = rows.map(r => on.find(x => x.p.i === +r.dataset.do.slice(6)));
    if (rows.length !== on.length || list.some((x, i) => !x || rows[i].dataset.did !== deeds(x))) { if (open === null) men(); return; }
    list.forEach((x, i) => { const e = energy(x); rows[i].querySelector('.en').innerHTML = gauge(e); rows[i].querySelector('strong').textContent = x.r.toFixed(1); });
  }
  /** A player tapped on the pitch: ours opens his row, theirs introduces himself. */
  function pick(a) {
    const s = mine(live()), x = s.on.find(q => q.p === a.p);
    if (!x) { U.toast(`${a.p.n}, ${(G.POS_NAME?.[a.pos] || a.pos).toLowerCase()}, ${Math.round(G.today(a.p, a.pos))}`); return; }
    tab = 'men'; open = x.p.i; show();
    document.querySelector(`[data-do="lvman:${x.p.i}"]`)?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function start() { tab = 'feed'; open = null; controls(); show(); }

  /** One instruction, at once. What it means is said in the line below. */
  const tune = (k, v) => { const L = live(); if (!L || L.done || L.X.done) return; L.X.retune({ [k]: v }); effect(G.Guide.hint(k, v)); advise(); };
  for (const [k] of MORE) actions[`lvnow_${k}`] = v => tune(k, ['l', 'k'].includes(k) ? +v : v);
  /** A slider and its word. */
  const slide = (id, el, n) => { $(id).textContent = n; el.setAttribute('aria-valuetext', n); };
  Object.assign(actions, {
    lvtab(k) { tab = k; open = null; show(); },
    lvman(id) { open = open === +id ? null : +id; men(); },
    lvguard(v) { const L = live(); if (!L || L.done) return; effect(L.X.shadow(v === '' ? null : +v)); guards(); },
    lvtempo(v, el) { slide('lv-tn', el, T.TEMPO[+v][1]); tune('p', +v); },
    lvbrave(v, el) { const m = T.MOODS[+v]; slide('lv-bn', el, T.MENTALITY[m].n); tune('m', m); },
    /** What the assistant proposes. */
    lvdo(q) { const [k, v] = q.split(':'), L = live(); if (!L || L.X.done) return; if (L.half || $('lv-out')) { L.X.retune({ [k]: k === 's' ? v : +v }); if (L.half) G.Breaks.show(); else actions.lvchange(); return; } tune(k, k === 's' ? v : +v); const said = $('lv-e').textContent; controls(); $('lv-e').textContent = said; },
    lvshout(k) { const L = live(); if (!L || L.X.done || !L.X.min) return; effect(L.X.shout(k)); },
  });
  Object.assign(G, { Touch: { speech, start, tick, controls, show, pick, shut() { open = null; } } });
}
