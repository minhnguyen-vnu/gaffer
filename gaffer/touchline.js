// Gaffer: what the manager can do while the ball is rolling. Possession, courage, shouts, and the state of every player with one-tap substitutions.
{
  const G = Gaffer, U = G.UI, T = G.Tactics, { esc, actions, pos, meter } = U, $ = id => document.getElementById(id);
  const live = () => G.Live.L, mine = L => L.mine ? L.X.a : L.X.h;
  const TABS = [['feed', 'Commentary'], ['men', 'Players'], ['stats', 'Numbers']];
  const SHOUTS = [['on', 'Come on!'], ['calm', 'Stay calm'], ['time', 'Waste time']];
  const energy = x => Math.max(5, Math.round(x.p.fit - x.tired * 4));
  /** Goals and assists of a player, counting only what the manager has already seen on the pitch. */
  const counted = (id, key, word) => { const n = live().X.ev.filter(e => e.t === 'goal' && e.shown && e[key] === id).length; return n ? `${n} ${word}${n > 1 ? 's' : ''}` : ''; };
  const gauge = e => `${meter(e, e < 45 ? 'lo' : e < 65 ? 'md' : '')}<small>${e}%</small>`;
  const deeds = x => [counted(x.p.i, 'p', 'goal'), counted(x.p.i, 's', 'assist'), x.y1 && 'booked'].filter(Boolean).join(', ');
  let tab = 'feed', open = null;     // the player whose substitutes are shown

  /** Controls under the pitch. They work at once, without stopping the match. */
  function controls() {
    const L = live(), t = mine(L).tac;
    $('lv-t').innerHTML = `<div class="touch"><div class="dial2"><label for="lv-tempo">Possession <output id="lv-tn">${T.TEMPO[t.p ?? 2][1]}</output></label><input type="range" id="lv-tempo" min="0" max="4" step="1" value="${t.p ?? 2}" data-in="lvtempo" aria-valuetext="${T.TEMPO[t.p ?? 2][1]}"><div class="ends"><span>Keep the ball</span><span>Go forward fast</span></div></div>
      <div><span class="lab">How brave</span><div class="btns">${T.MENTALITY.map((m, i) => `<button class="btn" data-do="lvbrave:${i}" aria-pressed="${t.m === i}">${m.n}</button>`).join('')}</div></div>
      <div><span class="lab">Shout</span><div class="btns">${SHOUTS.map(([k, n]) => `<button class="btn" data-do="lvshout:${k}">${n}</button>`).join('')}</div></div>
      <p id="lv-e" aria-live="polite"></p><div id="lv-a"></div></div>`;
    effect(); advise();
  }
  /** What the ball and the chances look like right now, so that a change can be seen working. */
  function effect(text) {
    const L = live(), el = $('lv-e');
    if (!L || !el) return;
    const k = L.X.keep, share = k.length ? k.reduce((a, b) => a + b, 0) / k.length : .5, us = Math.round((L.mine ? 1 - share : share) * 100), o = L.X.outlook(), now = T.share(L.X.h, L.X.a);
    const line = `The ball is yours ${us}% of the time${k.length > 2 ? ` (heading for ${Math.round((L.mine ? 1 - now : now) * 100)}%)` : ''}. Expected goals per match: you ${o.us.toFixed(1)}, them ${o.them.toFixed(1)}.`;
    el.textContent = text ? `${text} ${line}` : line;
  }

  /** The assistant's tip. The line is only rebuilt when his advice changes, so a tap never misses. */
  function advise() { const el = $('lv-a'), t = el && U.liveTips(); if (el && el.dataset.tip !== t) { el.dataset.tip = t; el.innerHTML = t; } }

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
      return `<li><button data-do="lvman:${x.p.i}" data-did="${did}" aria-expanded="${!!bench}">${pos(x.pos)}<span class="nm"><b>${esc(T.last(x.p))}</b>${did ? `<small>${did}</small>` : ''}</span><span class="en">${gauge(e)}</span><strong>${x.r.toFixed(1)}</strong></button>${bench ? `<div class="btns">${s.subs ? bench.map(p => `<button class="btn" data-do="lvswap:${x.p.i}:${p.i}">${esc(T.last(p))}, ${p.pos} ${Math.round(G.today(p, x.pos))}</button>`).join('') || 'Nobody is left on the bench.' : 'You have no substitutions left.'}</div>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  /** After every minute: new numbers in the same rows, so that a tap never lands on a row being rebuilt. */
  function tick() {
    if (open !== null && !mine(live()).on.some(x => x.p.i === open)) { open = null; if (tab === 'men') men(); }
    else if (tab === 'men') fresh();
    effect(); advise();
  }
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

  const tune = (k, v, text) => { const L = live(); if (!L || L.done || L.X.done) return; L.X.retune({ [k]: v }); effect(text); };
  Object.assign(actions, {
    lvtab(k) { tab = k; open = null; show(); },
    lvman(id) { open = open === +id ? null : +id; men(); },
    lvswap(v) { const L = live(), [a, b] = v.split(':').map(Number), n = L.X.ev.length; if (L.X.done || !L.X.sub(a, b)) return; open = null; G.Live.told(L.X.ev.slice(n)); G.Live.refresh(); men(); effect(); advise(); },
    lvtempo(v, el) { const n = T.TEMPO[+v][1]; $('lv-tn').textContent = n; el.setAttribute('aria-valuetext', n); tune('p', +v); },
    lvbrave(v) { tune('m', +v); document.querySelectorAll('[data-do^="lvbrave"]').forEach((b, i) => b.setAttribute('aria-pressed', i === +v)); },
    lvshout(k) { const L = live(); if (!L || L.X.done || !L.X.min) return; effect(L.X.shout(k)); },
  });
  Object.assign(G, { Touch: { start, tick, controls, show, pick } });
}
