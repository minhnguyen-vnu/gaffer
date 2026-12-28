// Gaffer: the tactics board. Drag a player anywhere on the pitch and the position follows from the spot; drop him on another to swap.
{
  const G = Gaffer, U = G.UI, T = G.Tactics, { FORMATIONS } = G, { esc, pos, rt, meter, screens, actions } = U;
  const st = () => U.state, me = () => G.club(G.W.me), surname = n => { const w = n.split(' '); return w.length > 1 ? w.slice(1).join(' ') : n; };
  const top = y => 97 - y * .97, up2y = t => (97 - t) / .97;      // pitch height to screen percent, and back
  const LINES = '<svg viewBox="0 0 70 84" preserveAspectRatio="none" fill="none" stroke="#ffffff99" stroke-width=".5" aria-hidden="true"><path d="M2 2h66v80H2zM2 42h66M18 82V69h34v13M27 82v-5h16v5M18 2v13h34V2M27 2v5h16V2"/><circle cx="35" cy="42" r="8"/></svg>';
  const legs = p => U.legs(p);
  /** How at home he is there: a warning colour when he is clearly out of position. */
  const ease = (p, ps) => { const f = G.familiar(p.pos, ps); return f >= .94 ? '' : f >= .9 ? 'so' : 'off'; };

  /** The pitch with its men: [{ s, p, ps, x, y, r, fit }]. `act` is what a tap does. */
  function field(slots, c, act) {
    const low = f => /"(then )?(md|lo)"/.test(f); // the bar of a man with fresh legs says nothing: it stays away
    return `<div class="pitch" id="gf-pitch">${LINES}<div class="zone" id="gf-zone" hidden></div>${slots.map(({ s, p, ps, x, y, r, fit, then }) => `<button class="slot ${st().sel === p.i ? 'on' : ''}" style="left:${x}%;top:${top(y)}%" data-do="${act}:${p.i}" data-s="${s}" aria-label="${esc(p.n)}, ${G.POS_NAME[ps]}, ${r}">${U.portrait(p, c, true)}<em class="${ease(p, ps)}">${ps}</em><i class="num">${r}</i><b>${esc(surname(p.n))}</b>${(f => low(f) ? f : '')(legs({ fit, then }))}</button>`).join('')}</div>`;
  }
  function pitch(c) {
    const xi = G.repairXI(c);
    return field(G.slotsOf(c.tac).map(([ps, x, y], s) => { const p = G.player(xi[s]); return p && { s, p, ps, x, y, r: Math.round(G.today(p, ps)), fit: p.fit, then: G.fit(p) }; }).filter(Boolean), c, 'slot');
  }
  const strip = (men, c, act) => `<div class="strip" id="gf-strip">${men.map(p => `<button class="chip ${st().sel === p.i ? 'on' : ''} ${G.ready(p) ? '' : 'out'}" data-do="${act}:${p.i}" data-p="${p.i}" aria-label="${esc(p.n)}, ${G.POS_NAME[p.pos]}, ${p.o}">${U.portrait(p, c, true)}<i class="num">${p.o}</i><b>${esc(surname(p.n))}</b><em>${G.ready(p) ? p.pos : p.inj ? 'injured' : 'banned'}</em></button>`).join('')}</div>`;
  const benchStrip = c => strip(G.squad(c.id).filter(p => !c.xi.includes(p.i)).sort((a, b) => G.ready(b) - G.ready(a) || G.today(b) - G.today(a)), c, 'slot');

  // ---------- changing the shape ----------
  const custom = c => (c.tac.slots ||= G.slotsOf(c.tac).map(q => [...q]));
  /** Spots for a chosen role, so the shape can be changed without dragging. */
  const SPOTS = { LB: [[14, 25], [10, 46]], RB: [[86, 25], [90, 46]], CB: [[50, 18], [37, 20], [63, 20], [26, 20], [74, 20]], DM: [[50, 38], [36, 40], [64, 40]], CM: [[50, 50], [32, 50], [68, 50]], AM: [[50, 64], [34, 65], [66, 65]], LW: [[17, 76], [14, 60]], RW: [[83, 76], [86, 60]], ST: [[50, 84], [37, 82], [63, 82]] };
  /** The place on the pitch under a finger: [position, x, y]. */
  const spotAt = (x, y) => { const a = Math.round(G.clamp(x, 7, 93)), b = Math.round(G.clamp(y, 13, 90)); return [G.detect(a, b), a, b]; };
  function place(s, x, y) {
    const slots = custom(me());
    G.Squads.hold(s, me().xi[s]);
    slots[s] = spotAt(x, y);
    G.Squads.active().shape = slots.map(q => [...q]);
    return slots[s][0];
  }
  const tell = t => setTimeout(() => U.toast(t)); // after the page has been drawn again, which clears old messages
  function swap(a, b) {
    const c = me(), xi = [...c.xi], i = xi.indexOf(a), j = xi.indexOf(b), P = [a, b].map(G.player), out = P.find(p => !G.ready(p) && !xi.includes(p.i));
    if (i < 0 && j < 0) return false;
    if (out) { tell(`${out.n} is not available.`); return false; }
    if ((i === 0 || j === 0) && P[0].pos !== P[1].pos) { tell('Only a goalkeeper can go in goal.'); return false; }
    if (i >= 0) xi[i] = b; if (j >= 0) xi[j] = a;
    const gone = G.Squads.edit(xi);
    if (gone.length) tell(`${gone.map(p => surname(p.n)).join(' and ')} no longer ${gone.length > 1 ? 'have places' : 'has a place'} in this squad. Swap him back in when he is ready.`);
    return true;
  }
  const redraw = () => { const strip = document.getElementById('gf-strip')?.scrollLeft || 0; U.show('squad', true); const el = document.getElementById('gf-strip'); if (el) el.scrollLeft = strip; };

  // ---------- dragging ----------
  // The same dragging serves two boards: the squad page and, during a match, the men on the pitch.
  const squadDesk = { spot: s => G.slotsOf(me().tac)[s][0], place, swap, redraw, shape: () => G.shapeName(me().tac.slots), save: () => G.soon() };
  const desk = () => st().live ? G.LiveBoard.desk : squadDesk;
  const EDGE = 110; // the bars at the top and the bottom of a phone
  let drag = null, hush = false;
  function down(e) {
    const el = e.target.closest?.('.slot,.chip');
    if (!el || e.button || e.isPrimary === false || !document.getElementById('gf-pitch')) return;
    const s = el.dataset.s === undefined ? -1 : +el.dataset.s;
    drag = { el, s, id: +el.dataset.do.split(':')[1], x: e.clientX, y: e.clientY, on: false, pid: e.pointerId };
  }
  function begin() {
    const { el } = drag, r = el.getBoundingClientRect();
    drag.on = true;
    drag.ghost = el.cloneNode(true);
    drag.ghost.removeAttribute('data-do');
    Object.assign(drag.ghost.style, { position: 'fixed', left: 0, top: 0, width: r.width + 'px', zIndex: 40, pointerEvents: 'none', margin: 0 });
    drag.ghost.classList.add('ghost');
    U.root.append(drag.ghost);
    el.classList.add('lifted');
  }
  /** Where on the pitch the finger is, and whose place that is. */
  function aim(e) {
    const r = document.getElementById('gf-pitch').getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = up2y((e.clientY - r.top) / r.height * 100);
    const inside = x > -3 && x < 103 && e.clientY > r.top - 10 && e.clientY < r.bottom + 10;
    let hit = null, near = r.width * .085;
    for (const q of document.querySelectorAll('.slot:not(.ghost)')) { if (q === drag.el) continue; const b = q.getBoundingClientRect(), d = Math.hypot(b.left + b.width / 2 - e.clientX, b.top + b.height * .4 - e.clientY); if (d < near) { near = d; hit = q; } }
    if (!inside && drag.s >= 0) hit = [...document.querySelectorAll('.chip')].find(q => { const b = q.getBoundingClientRect(); return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom; }) || null;
    return { x, y, inside, hit };
  }
  /** Scroll along when the finger nears the top or bottom edge. */
  function creep(e) { const r = U.root.getBoundingClientRect(), k = e.clientY > r.bottom - EDGE ? 12 : e.clientY < r.top + EDGE ? -12 : 0; if (k) U.root.scrollTop += k; }
  function movePtr(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return; begin(); }
    e.preventDefault();
    creep(e);
    const a = aim(e), zone = document.getElementById('gf-zone');
    drag.ghost.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-55%) scale(1.12)`;
    document.querySelectorAll('.slot.target,.chip.target').forEach(q => q.classList.remove('target'));
    a.hit?.classList.add('target');
    const free = a.inside && !a.hit && drag.s > 0, ps = a.hit?.dataset.s !== undefined ? desk().spot(+a.hit.dataset.s) : free ? G.detect(G.clamp(a.x, 7, 93), G.clamp(a.y, 13, 90)) : null;
    zone.hidden = !ps;
    if (ps) { const p = G.player(drag.id); zone.textContent = `${G.POS_NAME[ps]}, ${Math.round(G.today(p, ps))}`; drag.ghost.querySelector('em').textContent = ps; }
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    const d = drag, a = d.on && e.type === 'pointerup' ? aim(e) : null;
    drag = null;
    if (!d.on) return;
    d.ghost.remove(); d.el.classList.remove('lifted');
    hush = true; setTimeout(() => { hush = false; }, 40); // the click that follows a drag is not a click
    if (!document.getElementById('gf-pitch')) return;
    if (!a) return; // the finger is scrolling: leave the page alone, or the scrolling stops
    const other = a.hit && +a.hit.dataset.do.split(':')[1], p = G.player(d.id);
    let text = '';
    if (other != null) { desk().swap(d.id, other); }
    else if (a.inside && d.s === 0) text = 'Your goalkeeper stays in goal.';
    else if (a.inside && d.s > 0) { const ps = desk().place(d.s, a.x, a.y); text = `${surname(p.n)} plays as ${/^[aeiou]/i.test(G.POS_NAME[ps]) ? 'an' : 'a'} ${G.POS_NAME[ps].toLowerCase()}. Your shape is now ${desk().shape()}.`; }
    else if (a.inside) text = `Drop ${surname(p.n)} on the player he should replace.`;
    st().sel = null;
    desk().redraw(); desk().save();
    if (text) U.toast(text);
  }
  addEventListener('pointerdown', down);
  addEventListener('pointermove', movePtr, { passive: false });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener('click', e => { if (hush) { e.stopPropagation(); e.preventDefault(); hush = false; } }, true);

  // ---------- the squad page ----------
  const ORDER = Object.fromEntries(G.POS.map((p, i) => [p, i]));
  function rolePicker(c) {
    const s = c.xi.indexOf(st().sel);
    if (s < 1) return '';
    const p = G.player(st().sel), now = G.slotsOf(c.tac)[s][0];
    return `<label for="gf-role2">${esc(p.n)} plays as<select id="gf-role2" data-in="rolefor">${G.POS.slice(1).map(k => `<option value="${k}" ${k === now ? 'selected' : ''}>${G.POS_NAME[k]} (${Math.round(G.today(p, k))})</option>`).join('')}</select></label>`;
  }
  const TRAIN = [['balanced', 'Balanced'], ['attack', 'Attack'], ['defence', 'Defence'], ['passing', 'Passing'], ['fitness', 'Fitness']];
  screens.squad = () => {
    const W = G.W, c = me(), xi = G.repairXI(c), list = [...G.squad(W.me)].sort((a, b) => ORDER[a.pos] - ORDER[b.pos] || b.o - a.o), { squadHead, row } = G.Pages;
    const seg = (name, label, opts, cur) => `<label for="gf-${name}">${label}<select id="gf-${name}" data-in="${name}">${opts.map(([v, t]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    const told = (name, label, opts, cur, k) => seg(name, label, opts, cur).replace('</label>', `<small class="tip">${G.Guide.hint(k, cur)}</small></label>`); // what this choice does, in plain words
    const sel = st().sel != null && G.player(st().sel), own = c.tac.slots || G.Squads.active().shape;
    const shapes = [...(own ? [['own', `My own shape (${G.shapeName(own)})`]] : []), ...Object.keys(FORMATIONS).map(f => [f, G.FORMATION_NOTE[f] ? `${f.split(' ')[0]}, ${G.FORMATION_NOTE[f]}` : f])];
    const view = ['men', 'stats', 'sets'].includes(st().sq) ? st().sq : 'team', views = `<div class="seg tabs slide" role="group" aria-label="Parts of this page">${[['team', 'Team'], ['men', 'Players'], ['stats', 'Statistics'], ['sets', 'Saved squads']].map(([k, t]) => `<button data-do="squadview:${k}" aria-pressed="${k === view}">${t}</button>`).join('')}</div>`;
    if (view === 'men') return `${views}<section class="panel"><div class="opts short">${seg('train', 'Training focus', TRAIN, W.train)}</div><h3>In the team</h3><div class="scroll"><table class="mans">${squadHead(true)}${list.filter(p => xi.includes(p.i)).map(p => row(p, true)).join('')}</table></div></section>
      <section class="panel"><h3>On the bench and in the stands</h3><div class="scroll"><table class="mans">${squadHead(true)}${list.filter(p => !xi.includes(p.i)).map(p => row(p, true)).join('')}</table></div></section>`;
    if (view === 'stats') return `${views}<section class="panel">${U.teamStats()}</section>`;
    if (view === 'sets') return `${views}${U.planSettings()}`;
    const line = sel ? `<b>${esc(sel.n)}</b><button class="link" data-do="player:${sel.i}">Open his page</button><span>Tap who he should swap with</span>` : '<span>Drag a player, or tap two to swap them.</span>';
    return `${views}<div class="team"><section class="panel odds1">${U.planPick()}${U.standIns()}${U.chances()}</section>
      <section class="panel field1">${pitch(c)}<p class="pickline">${line}</p>${benchStrip(c)}${rolePicker(c)}</section>
      <section class="panel tact1"><div class="sh"><h3>Tactics</h3><button class="link" data-do="aide">Ask my assistant</button></div>
      <div class="tact">${seg('formation', 'Formation', shapes, c.tac.slots ? 'own' : c.tac.f)}${told('mentality', 'Mentality', T.MENTALITY.map((m, i) => [i, m.n]), c.tac.m, 'm')}${told('style', 'Style of play', T.STYLES, c.tac.s, 's')}${told('line', 'Defensive line', T.LINES, c.tac.l, 'l')}${told('focus', 'Attack', T.FOCUS, c.tac.w, 'w')}${told('tackle', 'Tackling', T.TACKLE, c.tac.k, 'k')}${told('tempo', 'Possession', T.TEMPO, c.tac.p ?? 2, 'p')}</div>
      ${U.reasons()}<button class="btn alt" data-do="bestxi">Pick the best eleven for me</button></section></div>`;
  };
  function pickOrSwap(id) {
    const a = st().sel, b = +id, xi = me().xi;
    if (a == null) st().sel = b;
    else if (a === b) { st().sel = null; redraw(); return actions.player(id); }
    else if (!xi.includes(a) && !xi.includes(b)) st().sel = b;
    else { st().sel = null; if (swap(a, b)) G.save(); }
    redraw();
  }
  /** Change one instruction and say at once what it does to the chances. */
  function tune(k, v) {
    const does = G.Guide.hint(k, v), win = () => { const p = U.preview(); return p && Math.round(p.odds[0] * 100); }, was = win();
    me().tac[k] = v; redraw(); G.soon();
    const now = win();
    if (now != null) U.toast(`${now === was ? `No difference: still ${now}% to win.` : `${now > was ? 'Better' : 'Worse'}: ${now}% to win, it was ${was}%.`} ${does}`);
  }
  Object.assign(actions, {
    slot: pickOrSwap,
    squadview(k) { st().sq = k; st().sel = null; U.show('squad'); },
    bestxi() { const c = me(); G.Squads.edit(G.autoXI(G.squad(c.id), c.tac)); st().sel = null; redraw(); G.soon(); },
    formation(v) { const c = me(); if (v === 'own') c.tac.slots = (c.tac.slots || G.Squads.active().shape || G.slotsOf(c.tac)).map(q => [...q]); else { if (c.tac.slots) G.Squads.active().shape = c.tac.slots.map(q => [...q]); c.tac.f = v; delete c.tac.slots; } G.Squads.reshape(); redraw(); G.soon(); },
    rolefor(v) {
      const c = me(), s = c.xi.indexOf(st().sel), slots = G.slotsOf(c.tac), gap = ([x, y]) => Math.min(...slots.map((q, i) => i === s ? 99 : Math.hypot(q[1] - x, q[2] - y)));
      const [x, y] = SPOTS[v].find(q => gap(q) > 11) || SPOTS[v][0];
      place(s, x, y); redraw(); G.soon();
    },
    mentality(v) { tune('m', +v); }, style(v) { tune('s', v); }, line(v) { tune('l', +v); }, focus(v) { tune('w', v); }, tackle(v) { tune('k', +v); }, tempo(v) { tune('p', +v); },
    train(v) { G.W.train = v; G.save(); },
  });
  Object.assign(G, { Board: { field, strip, spotAt } });
}
