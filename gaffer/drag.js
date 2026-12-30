// Gaffer: dragging men on the board, with a finger or a mouse. The held man follows the pointer, the board says what would happen, and letting go does it.
{
  const G = Gaffer, U = G.UI, B = G.Board, N = G.Lineup, st = () => U.state, pitch = () => document.getElementById('gf-pitch'), strip = () => document.getElementById('gf-strip');
  const SLACK = 7;                  // pixels before a press becomes a drag
  const FLICK = 80;                 // a finger that moves up or down sooner than this many ms wants to scroll the page
  const SWIPE = 250;                // from the bench every drag goes up, so there it is the whole stroke that tells: nobody finds a place on the pitch in so few ms
  const EDGE = 90, CREEP = 14;      // near the bars at the top and the bottom of the screen the page comes along
  const ABOVE = 36;                 // a man held with a finger stands above it, where he can be seen
  const REACH = [.095, 46];         // how close to a team-mate counts as "on him": a share of the pitch, and the most in pixels
  const SLOWER = .9975, STILL = .04; // a flick runs out: speed left after each ms, and the speed at which it stops (px/ms)
  let drag = null, hush = false, coasting = 0;

  // ---------- picking up ----------
  function down(e) {
    coasting++; // a finger on the screen stops a page that is still running
    const el = e.target.closest?.('.pitch .slot, .strip .chip');
    if (e.isPrimary === false || e.button) return;
    if (drag) stop(true);
    if (!el || !pitch()) return;
    drag = { el, s: el.dataset.s === undefined ? -1 : +el.dataset.s, id: B.idOf(el), x: e.clientX, y: e.clientY, at: e.timeStamp, touch: e.pointerType === 'touch', pid: e.pointerId, mode: '' };
  }
  function lift() {
    const { el, id, touch } = drag, r = el.getBoundingClientRect(), ghost = el.cloneNode(true);
    ghost.removeAttribute('data-do'); ghost.querySelector('.gain')?.remove(); ghost.classList.remove('on', 'cannot');
    ghost.classList.add('ghost'); ghost.setAttribute('aria-hidden', 'true');
    ghost.style.width = `${r.width}px`;
    U.root.append(ghost);
    Object.assign(drag, { mode: 'drag', ghost, up: touch ? ABOVE : 0, men: B.desk().men(), key: '', chosen: st().sel ?? null });
    el.classList.add('lifted');
    st().sel = null; document.querySelectorAll('.pitch .on, .strip .on').forEach(q => q.classList.remove('on'));
    B.weigh(id); B.hold(id);
    pitch().insertAdjacentHTML('beforeend', '<i class="rule v" hidden></i><i class="rule h" hidden></i><i class="land" hidden></i>');
    buzz();
    requestAnimationFrame(frame);
  }
  const buzz = () => { if (drag?.touch) navigator.vibrate?.(8); };

  // ---------- on the way ----------
  /** What is below the held man: { other, el, no } on somebody, { spot } on the grass, or nothing. */
  function aim() {
    const D = B.desk(), r = pitch().getBoundingClientRect(), cx = drag.nx, cy = drag.ny - drag.up, x = (cx - r.left) / r.width * 100, y = B.up2y((cy - r.top) / r.height * 100);
    const men = drag.men, own = men.find(m => m.s === drag.s), on = el => { const other = B.idOf(el); return { el, other, no: D.may(drag.id, other) }; };
    if (x > -3 && x < 103 && cy > r.top - 10 && cy < r.bottom + 10) {
      const far = m => Math.hypot(r.width * m.x / 100 + r.left - cx, r.height * B.top(m.y) / 100 + r.top - cy), near = men.filter(m => m !== own).map(m => ({ m, d: far(m) })).sort((a, b) => a.d - b.d), slot = m => pitch().querySelector(`.slot[data-s="${m.s}"]`);
      if (!own) { const q = near.find(n => !D.may(drag.id, n.m.id)); return q ? on(slot(q.m)) : { no: D.may(drag.id, near[0].m.id) }; } // from the bench: whoever is nearest and may go
      if (near[0].d < Math.min(r.width * REACH[0], REACH[1])) return on(slot(near[0].m));
      if (own.ps === 'GK') return { no: 'Your goalkeeper stays in goal.' };
      return { spot: N.settle(x, y, near.map(n => n.m).filter(m => m.ps !== 'GK')) };
    }
    if (!own) return {};
    const chip = [...document.querySelectorAll('.strip .chip')].find(q => { const b = q.getBoundingClientRect(); return cx > b.left && cx < b.right && cy > b.top - 6 && cy < b.bottom + 6; });
    return chip ? on(chip) : {};
  }
  /** Shows it. Most frames nothing has changed, and then there is nothing to do. */
  function show(a) {
    const key = a.el ? `on${a.other}` : a.spot ? `${a.spot.ps}${a.spot.x},${a.spot.y}` : a.no || '-';
    if (key === drag.key) return;
    const D = B.desk(), { men, id, s, ghost } = drag, own = men.find(m => m.s === s), box = pitch(), [v, h, land] = ['.rule.v', '.rule.h', '.land'].map(q => box.querySelector(q)), last = drag.target;
    if (!v) return; // the page was drawn again below the finger
    drag.key = key;
    if (last !== a.el) { last?.classList.remove('target', 'leaves'); if (last) last.style.translate = ''; drag.target = a.el; if (a.el) buzz(); }
    v.hidden = h.hidden = land.hidden = true;
    drag.el.classList.toggle('away', !!a.el && !a.no);
    let ps = own?.ps || G.player(id).pos;
    if (a.no) B.refuse(a.no);
    else if (a.el) {
      const to = men.find(m => m.id === a.other), change = N.trade(men, id, a.other);
      a.el.classList.add('target');
      if (own && to) { ps = to.ps; const r = box.getBoundingClientRect(); a.el.style.translate = `${(own.x - to.x) / 100 * r.width}px ${(B.top(own.y) - B.top(to.y)) / 100 * r.height}px`; } // he already walks over to the free place
      else if (to) { ps = to.ps; a.el.classList.add('leaves'); }
      B.compare(change, D.chance({ swap: [id, a.other] }));
    } else if (a.spot) {
      ps = a.spot.ps;
      const { x, y, lines } = a.spot;
      Object.assign(land.style, { left: `${x}%`, top: `${B.top(y)}%` }); land.textContent = ps; land.hidden = false;
      if (lines.x != null) { v.style.left = `${lines.x}%`; v.hidden = false; }
      if (lines.y != null) { h.style.top = `${B.top(lines.y)}%`; h.hidden = false; }
      B.compare(N.shift(men, id, ps), D.chance({ place: [s, a.spot] }));
    } else B.hold(id);
    Object.assign(ghost.querySelector('em'), { textContent: ps, className: B.ease(G.player(id), ps) });
    ghost.querySelector('.num').textContent = N.worth(G.player(id), ps, own?.tired);
  }
  function frame() {
    if (drag?.mode !== 'drag') return;
    if (!drag.el.isConnected) { const { pid } = drag; stop(true); drag = { pid, mode: 'dead' }; return; } // the page was drawn again: what was held is not there any more
    const r = U.root.getBoundingClientRect(), y = drag.ny, k = y > r.bottom - EDGE ? 1 : y < r.top + EDGE ? -1 : 0, s = strip();
    if (k) U.root.scrollTop += k * CREEP;
    if (s && drag.s >= 0) { const b = s.getBoundingClientRect(); if (y - drag.up > b.top && y - drag.up < b.bottom) { if (drag.nx > b.right - 40) s.scrollLeft += CREEP / 2; else if (drag.nx < b.left + 40) s.scrollLeft -= CREEP / 2; } }
    drag.ghost.style.transform = `translate(${drag.nx}px,${drag.ny - drag.up}px) translate(-50%,-46%) scale(1.12)`;
    show(aim());
    requestAnimationFrame(frame);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.mode) {
      if (Math.hypot(dx, dy) < SLACK) return;
      if (drag.touch && drag.s < 0 && Math.abs(dx) > Math.abs(dy)) return; // sideways over the bench: the browser slides it, and says so in a moment
      Object.assign(drag, { nx: e.clientX, ny: e.clientY });
      // A man covers a good part of the pitch, and on him the page does not scroll by itself: a quick stroke up or down is meant for the page.
      if (drag.touch && drag.s >= 0 && e.timeStamp - drag.at < FLICK && Math.abs(dy) > Math.abs(dx) * 1.2) Object.assign(drag, { mode: 'scroll', from: U.root.scrollTop, v: 0, t: e.timeStamp });
      else lift();
    }
    if (drag.mode === 'scroll') {
      const dt = e.timeStamp - drag.t;
      if (dt > 0) drag.v = drag.v * .4 + (drag.ny - e.clientY) / dt * .6;
      Object.assign(drag, { ny: e.clientY, t: e.timeStamp });
      U.root.scrollTop = drag.from - dy;
    } else Object.assign(drag, { nx: e.clientX, ny: e.clientY });
    if (e.cancelable) e.preventDefault();
  }
  function coast(v) {
    const mine = ++coasting; // it also ends at the end of the page, and when something else has scrolled
    let y = U.root.scrollTop, t = performance.now();
    const go = now => { if (mine !== coasting || Math.abs(U.root.scrollTop - y) > 2) return; const dt = Math.min(50, now - t); t = now; y += v * dt; v *= SLOWER ** dt; U.root.scrollTop = y; if (Math.abs(v) > STILL) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }

  // ---------- letting go ----------
  /** The board without the held man. `home`: he goes back to his place, `fly`: so that it can be seen. */
  function stop(home, fly = home) {
    const d = drag;
    drag = null;
    if (d?.mode !== 'drag') return;
    B.plain(); B.duel('');
    document.querySelectorAll('.rule, .land').forEach(el => el.remove());
    if (d.target) { d.target.classList.remove('target', 'leaves'); d.target.style.translate = ''; }
    const back = () => { d.ghost.remove(); d.el.classList.remove('lifted', 'away'); };
    if (home && d.chosen != null && pitch()) { st().sel = d.chosen; document.querySelector(`[data-do$=":${d.chosen}"]:is(.pitch .slot, .strip .chip)`)?.classList.add('on'); B.mark(); }
    if (!fly || B.still.matches || !d.el.isConnected) return back();
    const g = d.ghost.getBoundingClientRect(), r = d.el.getBoundingClientRect(), now = d.ghost.style.transform;
    d.el.classList.remove('away'); d.ghost.classList.add('goes');
    d.ghost.animate([{ transform: now }, { transform: `translate(${r.left - g.left}px,${r.top - g.top}px) ${now}` }], { duration: B.GLIDE, easing: B.EASE }).finished.then(back, back);
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    const d = drag, { mode } = d;
    if (mode) { hush = true; setTimeout(() => { hush = false; }, 40); } // the click that follows a drag is not a click
    if (mode === 'scroll') { drag = null; if (e.type === 'pointerup' && e.timeStamp - d.t < 60) coast(d.v); return; }
    if (mode !== 'drag') { drag = null; return; }
    if (e.type !== 'pointerup' || !pitch()) return stop(true); // the finger is scrolling: leave the page alone, or the scrolling stops
    const time = e.timeStamp - d.at, way = d.y - e.clientY;
    if (d.touch && d.s < 0 && time < SWIPE && Math.abs(way) > Math.abs(e.clientX - d.x)) { stop(true, false); U.root.scrollTop += way; coast(way / Math.max(1, time)); return; }
    Object.assign(d, { nx: e.clientX, ny: e.clientY });
    const D = B.desk(), a = aim(), own = d.men.find(m => m.s === d.s), same = a.spot && a.spot.ps === own.ps && a.spot.x === own.x && a.spot.y === own.y;
    if (a.no || same || (!a.el && !a.spot)) { stop(true); if (a.no) U.toast(a.no); return; }
    d.ghost.style.transform = `translate(${d.nx}px,${d.ny - d.up}px) translate(-50%,-46%)`;
    const r = d.ghost.getBoundingClientRect();
    stop(false);
    B.change(() => a.el ? D.swap(d.id, a.other) : D.place(d.s, a.spot), { id: d.id, r });
  }
  addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: false });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener('blur', () => stop(true));
  addEventListener('keydown', e => { if (e.key === 'Escape' && drag?.mode === 'drag') { const { pid } = drag; e.stopPropagation(); stop(true); drag = { pid, mode: 'dead' }; } }, true);
  addEventListener('click', e => { if (hush) { e.stopPropagation(); e.preventDefault(); hush = false; } }, true);

  Object.assign(G, { Drag: { get on() { return drag?.mode === 'drag'; } } });
}
