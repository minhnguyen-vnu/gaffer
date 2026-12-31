// Gaffer: the squad page. The board with the eleven and the bench, the tactics beside it, and a way back from every change.
{
  const G = Gaffer, U = G.UI, T = G.Tactics, A = G.Assistant, B = G.Board, N = G.Lineup, { esc, screens, actions } = U, { surname } = B;
  const STEPS = 20; // so many changes can be taken back
  const st = () => U.state, me = () => G.club(G.W.me), tell = t => setTimeout(() => U.toast(t)); // after the page has been drawn again, which clears old messages
  const percent = o => Math.round(o[0] * 100), mine = id => G.player(id)?.c === G.W.me;

  // ---------- taking a change back ----------
  let past = []; // [{ w, was, now, win }]: the world, the team before, how the change left it, and the chance to win before it
  /** The team of this moment as text. When it is not what the last change left behind, or one of the men before it has left the club, there is nothing to take back. */
  const state = () => { const p = G.Squads.active(); return JSON.stringify([p.id, G.W.step, p.tac, p.xi, p.shape, G.W.force]); };
  const last = () => { const l = past[past.length - 1]; return l && l.w === G.W && l.now === state() && l.was.xi.every(id => id < 0 || mine(id)) ? l : null; };
  /** Every change on this page goes through here. `work` returns false when nothing was done. */
  function act(work) {
    const was = A.keep(), before = state(), win = chance(), go = last();
    if (work() === false) return false;
    const now = state();
    if (now === before) return true;
    past = [...(go ? past : []), { w: G.W, was, now, win }].slice(-STEPS);
    G.soon();
    return true;
  }
  function undo() {
    const l = last();
    if (!l) return false;
    past = past.slice(0, -1);
    st().sel = null;
    return A.back(l.was) && (G.soon(), true);
  }

  // ---------- what the board may do here ----------
  /** The chance to win the next match in percent, now or after a change: { swap: [a, b] } or { place: [s, spot] }. Null when there is no match to come. */
  function chance({ swap, place } = {}) {
    const m = A.match(), c = me();
    if (!m) return null;
    let xi = c.xi || G.repairXI(c), { tac } = c;
    if (swap) { const [a, b] = swap; xi = xi.map(id => id === a ? b : id === b ? a : id); }
    if (place) { const [s, { ps, x, y }] = place; tac = { ...tac, slots: G.slotsOf(tac).map((q, i) => i === s ? [ps, x, y] : q) }; }
    return percent(A.odds(m, xi, tac));
  }
  /** Why these two cannot change places, in words. Empty when they can. */
  function may(a, b) {
    const { xi } = me(), men = [a, b].map(G.player), out = men.find(p => !G.ready(p) && !xi.includes(p.i)), to = [xi.indexOf(b), xi.indexOf(a)];
    if (out) return `${out.n} is not available.`;
    const wrong = men.find((p, i) => to[i] >= 0 && (p.pos === 'GK') !== (to[i] === 0));
    return !wrong ? '' : wrong.pos === 'GK' ? 'A goalkeeper only plays in goal.' : 'Only a goalkeeper can go in goal.';
  }
  function swap(a, b) {
    const { xi } = me();
    if (!xi.includes(a) && !xi.includes(b)) return false;
    const no = may(a, b);
    if (no) { tell(no); return false; }
    return act(() => {
      const gone = G.Squads.edit(xi.map(id => id === a ? b : id === b ? a : id));
      if (gone.length) tell(`${gone.map(p => surname(p.n)).join(' and ')} no longer ${gone.length > 1 ? 'have places' : 'has a place'} in this squad. Swap him back in when he is ready.`);
    });
  }
  const copy = slots => slots.map(q => [...q]);
  function place(s, { ps, x, y }) {
    return act(() => {
      const c = me(), slots = c.tac.slots ||= copy(G.slotsOf(c.tac));
      G.Squads.hold();
      slots[s] = [ps, x, y];
      G.Squads.active().shape = copy(slots);
    });
  }
  /** Draws the page again. The bench stays where it was, and the keyboard on its man. */
  function redraw() {
    const strip = document.getElementById('gf-strip')?.scrollLeft || 0, at = document.activeElement?.closest?.('main [data-do], main [data-in]')?.dataset;
    U.show('squad', true);
    const el = document.getElementById('gf-strip');
    if (el) el.scrollLeft = strip;
    if (at) [...U.root.querySelectorAll('main [data-do], main [data-in]')].find(q => at.do ? q.dataset.do === at.do : q.dataset.in === at.in)?.focus({ preventScroll: true });
  }
  const desk = {
    men: () => { const c = me(), xi = c.xi || G.repairXI(c); return G.slotsOf(c.tac).map(([ps, x, y], s) => ({ s, id: xi[s], ps, x, y, tired: 0 })); },
    has: mine, may, swap, place, chance, redraw, open: id => actions.player(id),
  };

  // ---------- the shape ----------
  /** Which formation is in use: its name, or 'own'. */
  const shapeNow = () => me().tac.slots ? 'own' : me().tac.f;
  /** One of the formations, or 'own' for the shape the manager has made himself. The eleven take the places that suit them best. The one in use changes nothing. */
  function setShape(v) {
    const c = me(), plan = G.Squads.active();
    if (v === shapeNow()) return;
    if (v === 'own') c.tac.slots = copy(c.tac.slots || plan.shape || G.slotsOf(c.tac));
    else { if (c.tac.slots) plan.shape = copy(c.tac.slots); c.tac.f = v; delete c.tac.slots; }
    G.Squads.reshape();
  }
  /** What a shape would be worth, without choosing it: { slots, win }. */
  function tryShape(v) {
    const was = A.keep();
    try { setShape(v); return { slots: copy(G.slotsOf(me().tac)), win: chance() }; } finally { A.back(was); }
  }
  const shapeOf = c => c.tac.slots ? G.shapeName(c.tac.slots) : c.tac.f.split(' ')[0];

  // ---------- the page ----------
  const TRAIN = [['balanced', 'Balanced'], ['attack', 'Attack'], ['defence', 'Defence'], ['passing', 'Passing'], ['fitness', 'Fitness']];
  const PARTS = [['team', 'Team'], ['men', 'Players'], ['stats', 'Statistics'], ['sets', 'Saved squads']];
  const BACK = '<path d="M7.500 4L3.500 8l4 4M4 8h7.500a4.500 4.500 0 0 1 0 9H7"/>';
  const seg = (name, label, opts, cur) => `<label for="gf-${name}">${label}<select id="gf-${name}" data-in="${name}">${opts.map(([v, t]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const told = (name, label, opts, cur, k) => seg(name, label, opts, cur).replace('</label>', `<small class="tip">${G.Guide.hint(k, cur)}</small></label>`); // what this choice does, in plain words

  /** The bar above the pitch while nobody is held: which squad, which shape, the chance to win, and the way back. */
  function head(c) {
    const win = chance(), l = last(), d = l && l.win != null && win != null ? win - l.win : 0, f = shapeOf(c);
    return `${U.planPick()}<button class="shape" data-do="shapes" aria-label="Formation ${f}. Choose another">${f}</button>${win == null ? '' : `<div class="win"><small>Win</small><b>${win}%${d ? ` <em class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</em>` : ''}</b></div>`}<button class="back" data-do="undo" ${l ? '' : 'disabled'}>${U.icon(BACK)}<span>Undo</span></button>`;
  }
  /** Below the bench: the role of the chosen man, or how the board works. */
  function under(c) {
    const s = c.xi.indexOf(st().sel);
    if (s < 1) return '<p>Drag a player, or tap two to swap them.</p><button class="btn alt" data-do="bestxi">Pick the best eleven for me</button>';
    const p = G.player(st().sel), now = G.slotsOf(c.tac)[s][0];
    return `<label for="gf-role2">${esc(p.n)} plays as<select id="gf-role2" data-in="rolefor">${G.POS.slice(1).map(k => `<option value="${k}" ${k === now ? 'selected' : ''}>${G.POS_NAME[k]} (${N.worth(p, k)})</option>`).join('')}</select></label>`;
  }
  /** The bench, the best first. When a man on the pitch is chosen: the best for his place first. */
  function bench(c) {
    const s = c.xi.indexOf(st().sel), at = s < 0 ? null : G.slotsOf(c.tac)[s][0], fit = p => at && (p.pos === 'GK') !== (at === 'GK') ? -99 : G.today(p, at || p.pos);
    return B.strip(G.squad(c.id).filter(p => !c.xi.includes(p.i)).sort((a, b) => G.ready(b) - G.ready(a) || fit(b) - fit(a)), c, 'slot', at);
  }
  function board(c) {
    const xi = G.repairXI(c);
    return B.bar(head(c)) + B.field(G.slotsOf(c.tac).map(([ps, x, y], s) => { const p = G.player(xi[s]); return p && { s, p, ps, x, y, r: N.worth(p, ps), fit: p.fit, then: G.fit(p) }; }).filter(Boolean), c, 'slot') + bench(c);
  }
  let planned = false; // whether the plan for the score is open: a new drawing of the page must not close it
  document.addEventListener('toggle', e => { if (e.target.matches?.('details.script')) planned = e.target.open; }, true);
  const planCount = () => { const F = G.Foresight, n = F.STATES.filter(([k]) => F.of(k) !== null).length; return n ? `${n}/${F.STATES.length}` : ''; };
  /** What the bench does by itself when the score asks for it. */
  function script() {
    const F = G.Foresight;
    return `<details class="script" ${planned ? 'open' : ''}><summary>Plan for the score <small id="gf-if-n">${planCount()}</small></summary><p class="fine">The bench does it by itself, also when you skip to the end. What you change yourself after that minute counts more, until the next goal.</p><div class="tact">${F.STATES.map(([k, , t]) => `<label for="gf-if-${k}">${t}<select id="gf-if-${k}" data-in="ifscore_${k}"><option value="">Go on as before</option>${T.MOODS.map(m => `<option value="${m}" ${F.of(k) === m ? 'selected' : ''}>${T.MENTALITY[m].n}</option>`).join('')}</select></label>`).join('')}</div></details>`;
  }
  screens.squad = () => {
    const W = G.W, c = me(), view = PARTS.some(([k]) => k === st().sq) ? st().sq : 'team';
    const tabs = `<div class="seg tabs slide" role="group" aria-label="Parts of this page">${PARTS.map(([k, t]) => `<button data-do="squadview:${k}" aria-pressed="${k === view}">${t}</button>`).join('')}</div>`;
    if (view === 'stats') return `${tabs}<section class="panel">${U.teamStats()}</section>`;
    if (view === 'sets') return `${tabs}${U.planSettings()}`;
    if (view === 'men') return `${tabs}${U.roster(seg('train', 'Training focus', TRAIN, W.train))}`;
    queueMicrotask(B.mark); // when the page stands: a chosen man is still chosen
    return `${tabs}<div class="team"><section class="panel field1">${board(c)}<div class="under">${under(c)}</div></section>
      <section class="panel odds1">${U.standIns()}${U.chances()}</section>
      <section class="panel tact1"><div class="sh"><h3>Tactics</h3><button class="link" data-do="aide">Ask my assistant</button></div>
      <div class="tact">${told('mentality', 'Mentality', T.MOODS.map(i => [i, T.MENTALITY[i].n]), c.tac.m, 'm')}${told('style', 'Style of play', T.STYLES, c.tac.s, 's')}${told('line', 'Defensive line', T.LINES, c.tac.l, 'l')}${told('focus', 'Attack', T.FOCUS, c.tac.w, 'w')}${told('tackle', 'Tackling', T.TACKLE, c.tac.k, 'k')}${told('tempo', 'Possession', T.TEMPO, c.tac.p ?? 2, 'p')}</div>
      ${script()}${U.reasons()}</section></div>`;
  };

  /** Change one instruction and say at once what it does to the chances. */
  function tune(k, v) {
    const was = chance();
    act(() => { me().tac[k] = v; }); redraw();
    const now = chance();
    if (now != null) U.toast(`${now === was ? `No difference: still ${now}% to win.` : `${now > was ? 'Better' : 'Worse'}: ${now}% to win, it was ${was}%.`} ${G.Guide.hint(k, v)}`);
  }
  Object.assign(actions, {
    slot: B.tap,
    squadview(k) { st().sq = k; st().sel = null; U.show('squad'); },
    undo() { if (last()) B.change(undo); },
    bestxi() { st().sel = null; B.change(() => act(() => { const c = me(); G.Squads.edit(G.autoXI(G.squad(c.id), c.tac)); })); },
    rolefor(v) {
      const men = desk.men(), m = men.find(q => q.id === st().sel);
      if (!m || m.ps === 'GK') return;
      const [x, y] = N.room(v, men.filter(q => q !== m && q.ps !== 'GK'));
      st().sel = null; // the bar shows what it did, and the way back
      B.change(() => place(m.s, { ps: v, x, y }));
      U.root.querySelector(`.pitch [data-s="${m.s}"]`)?.focus({ preventScroll: true });
    },
    mentality(v) { tune('m', +v); }, style(v) { tune('s', v); }, line(v) { tune('l', +v); }, focus(v) { tune('w', v); }, tackle(v) { tune('k', +v); }, tempo(v) { tune('p', +v); },
    train(v) { G.W.train = v; G.save(); },
    ...Object.fromEntries(G.Foresight.STATES.map(([k]) => [`ifscore_${k}`, v => { G.Foresight.set(k, v === '' ? null : +v); G.save(); document.getElementById('gf-if-n').textContent = planCount(); }])),
    /** A new man gets the place where he brings the most. The way back is the same as for any other change. */
    putin(id) {
      const p = G.player(+id), at = p && p.c === G.W.me && G.Squads.fits(p);
      if (!at) return U.toast(`${p?.n || 'He'} is not available.`);
      U.closeSheet(); st().sel = null; st().sq = 'team';
      if (swap(p.i, at.out.i) !== false) tell(`${p.n} plays instead of ${at.out.n}.`);
      U.show('squad');
    },
    /** All players, the new ones marked. */
    seesquad() { U.closeSheet(); Object.assign(st(), { sel: null, sq: 'men', rline: 'NEW' }); U.show('squad'); },
  });
  // Ctrl+Z, or Cmd+Z on a Mac.
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'z' && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && !st().live && document.getElementById('gf-pitch') && !U.root.querySelector('.sheet') && !G.Drag.on) { e.preventDefault(); actions.undo(); } });
  Object.assign(G, { Team: { desk, act, setShape, tryShape, shapeNow, shapeOf } });
}
