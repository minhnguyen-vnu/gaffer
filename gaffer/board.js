// Gaffer: the board. Draws the pitch with its men, the bench and the bar above them, and shows what a change would bring before it is made.
// Two pages use it and lend it a "desk" that knows what may be done: the squad page (team.js) and, during a match, the men on the pitch (liveboard.js).
{
  const G = Gaffer, U = G.UI, N = G.Lineup, { esc, actions } = U, GLIDE = 240, EASE = 'cubic-bezier(.2,.8,.25,1)';
  const st = () => U.state, $ = id => document.getElementById(id), surname = n => { const w = n.split(' '); return w.length > 1 ? w.slice(1).join(' ') : n; };
  const desk = () => st().live ? G.LiveBoard.desk : G.Team.desk;
  const top = y => 97 - y * .97, up2y = t => (97 - t) / .97;      // pitch height to screen percent, and back
  const LINES = '<svg viewBox="0 0 70 84" preserveAspectRatio="none" fill="none" stroke="#ffffff99" stroke-width=".5" aria-hidden="true"><path d="M2 2h66v80H2zM2 42h66M18 82V69h34v13M27 82v-5h16v5M18 2v13h34V2M27 2v5h16V2"/><circle cx="35" cy="42" r="8"/></svg>';
  /** How at home he is there: a warning colour when he is clearly out of position. */
  const ease = (p, ps) => { const f = G.familiar(p.pos, ps); return f >= .94 ? '' : f >= .9 ? 'so' : 'off'; };
  const low = f => /"(then )?(md|lo)"/.test(f) ? f : ''; // the bar of a man with fresh legs says nothing: it stays away

  // ---------- drawing ----------
  /** The pitch with its men: [{ s, p, ps, x, y, r, fit, then }]. `act` is what a tap does. */
  function field(slots, c, act) {
    const capt = c.id === G.W.me ? G.Captain.wearer(slots.map(x => x.p.i)) : null;
    return `<div class="pitch" id="gf-pitch">${LINES}${slots.map(({ s, p, ps, x, y, r, fit, then }) => `<button class="slot ${st().sel === p.i ? 'on' : ''}" style="left:${x}%;top:${top(y)}%" data-do="${act}:${p.i}" data-s="${s}" aria-label="${esc(p.n)}, ${G.POS_NAME[ps]}, ${r}">${U.portrait(p, c, true)}${p === capt ? '<i class="cap" role="img" aria-label="Captain">C</i>' : ''}<em class="${ease(p, ps)}">${ps}</em><i class="num">${r}</i><b>${esc(surname(p.n))}</b>${low(U.legs({ fit, then }))}</button>`).join('')}</div>`;
  }
  /** The bench. `at` is the position somebody is wanted for: then the number says how good each man is there. */
  const strip = (men, c, act, at) => `<div class="strip" id="gf-strip">${men.map(p => { const ps = at && (p.pos === 'GK') === (at === 'GK') ? at : p.pos, r = N.worth(p, ps); return `<button class="chip ${st().sel === p.i ? 'on' : ''} ${G.ready(p) ? '' : 'out'}" data-do="${act}:${p.i}" data-p="${p.i}" aria-label="${esc(p.n)}, ${G.POS_NAME[ps]}, ${r}">${U.portrait(p, c, true)}<i class="num">${r}</i><b>${esc(surname(p.n))}</b><em>${G.ready(p) ? p.pos : p.inj ? 'injured' : 'banned'}</em>${low(U.legs(p))}</button>`; }).join('')}</div>`;
  /** The bar above the pitch. While somebody is held it compares, otherwise it shows `head`. */
  const bar = head => `<div class="brd" id="gf-brd"><div class="idle">${head}</div><div class="trial" id="gf-duel" role="status" hidden></div></div>`;

  // ---------- what a change would bring ----------
  const nodes = () => [...document.querySelectorAll('.pitch .slot, .strip .chip')], idOf = el => +el.dataset.do.split(':')[1];
  const signed = d => d > 0 ? `+${d}` : `−${-d}`, tone = d => d > 0 ? 'up' : d < 0 ? 'dn' : '';
  const man = l => `<span><b translate="no">${esc(surname(l.p.n))}</b> ${l.ps ? `<i>${l.ps}</i> <strong>${l.now}</strong>${l.was != null && l.now !== l.was ? ` <em class="${tone(l.now - l.was)}">${signed(l.now - l.was)}</em>` : ''}` : '<small>to the bench</small>'}</span>`;
  function duel(html) { const el = $('gf-duel'); if (!el) return; el.hidden = !html; el.innerHTML = html || ''; $('gf-brd').classList.toggle('busy', !!html); }
  /** Both men with their numbers, and what it does to the chance to win. Where that is not known the bar says what the eleven gains. */
  function compare(change, win) {
    const was = win == null ? null : desk().chance(), d = win == null ? change.gain : win - was;
    duel(`<div class="both">${change.list.map(man).join('')}</div><div class="win"><small>${win == null ? 'Team' : 'Win'}</small><b class="${tone(d)}">${win == null ? d ? signed(d) : '=' : d ? `${was}% → ${win}%` : `${win}%`}</b></div>`);
  }
  const refuse = text => duel(`<p>${esc(text)}</p>`);
  /** Somebody is held, and nothing is below him yet. A chosen man can also be opened and put back. */
  function hold(id, chosen) {
    const p = G.player(id), m = desk().men().find(q => q.id === id), ps = m?.ps || p.pos;
    if (!m && !G.ready(p)) duel(`<p>${esc(p.n)} is not available.</p>${chosen ? tools(id) : ''}`);
    else duel(`<div class="both">${man({ p, ps, now: N.worth(p, ps, m?.tired), was: null })}<small>${m ? m.ps === 'GK' ? 'Only another goalkeeper can take his place.' : chosen ? 'Now tap a place.' : 'Let go on a player or a free spot.' : chosen ? 'Now tap who he replaces.' : 'Let go on the player he should replace.'}</small></div>${chosen ? tools(id) : ''}`);
  }
  const tools = id => `${desk().open ? `<button class="link" data-do="player:${id}">Profile</button>` : ''}<button class="round" data-do="unpick" aria-label="Choose nobody">✕</button>`;

  /** Every place says what the eleven gains if the held man goes there, and the pitch shows where he feels at home. */
  function weigh(id) {
    const D = desk(), men = D.men(), held = men.find(m => m.id === id), on = i => men.some(m => m.id === i);
    plain();
    if (!$('gf-pitch')) return;
    $('gf-pitch').classList.add('held');
    for (const el of nodes()) {
      const other = idOf(el);
      if (other === id || (!held && !on(other))) continue; // two men on the bench have nothing to change
      if (D.may(id, other)) { el.classList.add('cannot'); continue; }
      const { gain } = N.trade(men, id, other), u = document.createElement('u');
      u.className = `gain ${tone(gain)}`; u.textContent = gain ? signed(gain) : '=';
      el.append(u);
    }
    if (held && held.ps !== 'GK') $('gf-pitch').firstElementChild.insertAdjacentHTML('beforebegin', `<svg class="heat" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${N.zones().map(z => { const y = z.y1 > 99 ? 0 : top(z.y1), end = z.y0 ? top(z.y0) : 100; return `<rect class="${N.ease(G.player(id), z.ps)}" x="${z.x0}" y="${y}" width="${z.x1 - z.x0}" height="${end - y}"/>`; }).join('')}</svg>`);
  }
  function plain() {
    document.querySelectorAll('.pitch .gain, .strip .gain, .heat').forEach(el => el.remove());
    document.querySelectorAll('.cannot').forEach(el => el.classList.remove('cannot'));
    $('gf-pitch')?.classList.remove('held');
  }
  /** After a page has been drawn: the man who was chosen with a tap is still chosen. */
  function mark() {
    const id = st().sel;
    if (id == null || !$('gf-pitch')) return;
    if (!desk().has(id)) { st().sel = null; return; } // sold, released, or off the pitch by now
    weigh(id); hold(id, true);
  }

  // ---------- moving ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  /** Where everybody stands now, so that he can glide from there to his new place. */
  const spots = () => new Map(nodes().map(el => [idOf(el), { r: el.getBoundingClientRect(), slot: el.dataset.s !== undefined }]));
  function glide(from) {
    if (still.matches) return;
    for (const el of nodes()) {
      const was = from.get(idOf(el)), r = el.getBoundingClientRect(), slot = el.dataset.s !== undefined;
      if (!was) continue;
      const dx = was.r.left + was.r.width / 2 - r.left - r.width / 2, dy = was.r.top - r.top;
      if (was.slot !== slot && !was.held) el.animate([{ opacity: 0, scale: .7 }, { opacity: 1, scale: 1 }], { duration: GLIDE, easing: EASE });
      else if (Math.hypot(dx, dy) > 2) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0px 0px' }], { duration: GLIDE, easing: EASE });
    }
  }
  /** Does something to the board, draws it again and lets everybody walk to his place. `held`: where the dragged man was let go. */
  function change(work, held) {
    const from = spots(), done = work();
    if (held && done !== false) from.set(held.id, { r: held.r, held: true });
    desk().redraw();
    glide(from);
    return done;
  }

  // ---------- tapping ----------
  /** The first tap chooses a man, the second one says with whom he changes places. */
  function tap(v) {
    const D = desk(), a = st().sel, b = +v, on = id => D.men().some(m => m.id === id);
    if (a === b) { st().sel = null; D.redraw(); return D.open?.(b); }
    if (a == null || (!on(a) && !on(b))) { st().sel = b; return D.redraw(); }
    const no = D.may(a, b);
    if (no) return U.toast(no); // he stays chosen: somebody else may do
    st().sel = null;
    change(() => D.swap(a, b));
  }
  actions.unpick = () => { st().sel = null; desk().redraw(); };
  /** A tap on the grass sends the chosen man there. */
  addEventListener('click', e => {
    const el = $('gf-pitch'), id = st().sel;
    if (!el || id == null || !el.contains(e.target) || e.target.closest('.slot')) return;
    const D = desk(), men = D.men(), m = men.find(q => q.id === id), r = el.getBoundingClientRect();
    if (!m || m.ps === 'GK') return U.toast(m ? 'Your goalkeeper stays in goal.' : `Tap the player ${surname(G.player(id).n)} should replace.`);
    st().sel = null;
    change(() => D.place(m.s, N.settle((e.clientX - r.left) / r.width * 100, up2y((e.clientY - r.top) / r.height * 100), men.filter(q => q !== m && q.ps !== 'GK'))));
  });
  /** With a mouse the bar compares as soon as the pointer is on somebody. */
  addEventListener('pointerover', e => {
    const id = st().sel;
    if (id == null || e.pointerType !== 'mouse' || e.buttons || !$('gf-pitch') || e.target.closest?.('#gf-brd, .sheet')) return; // the bar itself has buttons for him: they stay
    const D = desk(), men = D.men(), el = e.target.closest?.('.pitch .slot, .strip .chip'), other = el && idOf(el), on = i => men.some(m => m.id === i);
    if (!el || other === id || (!on(id) && !on(other))) return hold(id, true);
    const no = D.may(id, other);
    if (no) refuse(no); else compare(N.trade(men, id, other), D.chance({ swap: [id, other] }));
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && st().sel != null && $('gf-pitch') && !U.root.querySelector('.sheet')) actions.unpick(); }, true); // before the sheet hears of it: Escape closes the sheet or puts the man back, not both

  Object.assign(G, { Board: { field, strip, bar, desk, ease, weigh, plain, hold, compare, refuse, duel, mark, change, tap, idOf, surname, top, up2y, still, GLIDE, EASE } });
}
