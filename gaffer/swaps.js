// Gaffer: substitutions on the screen of a match. Making one stops the match, and until it goes on every one can be taken back or given to somebody else.
{
  const G = Gaffer, U = G.UI, { esc, actions } = U, { last } = G.Tactics, $ = id => document.getElementById(id);
  const live = () => { const L = G.Live.L; return L && !L.done && !L.X.done && L.half !== 'pk' ? L : null; };

  /** The changes that are not final yet, each with a button to take it back. Empty when there are none. */
  function list() {
    const open = live()?.X.open() || [];
    if (!open.length) return '';
    return `<div class="swaps"><h3>Not final yet</h3><p class="small">You can still change your mind until the match goes on.</p><ul>${open.map(q => `<li><span><b>${esc(last(q.inn))}</b> <span>for ${esc(last(q.out))}</span></span>${q.hurt ? '<small>injured, choose another man on the board</small>' : q.must ? '<small>somebody has to stand in goal</small>' : `<button class="btn" data-do="lvback:${q.inn.i}">Take back</button>`}</li>`).join('')}</ul></div>`;
  }
  /** A small panel after one tap: what has been changed, and on with the match. */
  const panel = () => `<div class="panel" id="lv-swaps">${list() || '<h3>Changes</h3><p>Nothing is changed. Everybody stays on.</p>'}<div class="endbar"><button class="go wide" data-do="lvplay">Back to the match</button></div><p><button class="link" data-do="lvchange">Change tactics or players first</button></p></div>`;

  /** Draws whatever shows the team: the board if it is open, the talk at half-time, or the small panel. */
  function redraw(L) {
    if (!L.P.busy) L.P.sync();
    if ($('gf-pitch')) G.Live.refresh();
    else if (L.half) G.Breaks.show();
    else { $('lv-p').innerHTML = panel(); $('lv-swaps').scrollIntoView({ block: 'nearest' }); }
    G.Live.buttons(); G.Touch.controls(); G.Touch.show();
  }
  /** Does the work, brings the commentary in line with it and stops the match. False when it was not possible. */
  function change(work) {
    const L = live();
    if (!L) return false;
    const was = [...L.X.ev], o = L.X.outlook(L.score);
    if (!work(L.X)) return false;
    L.was = o; L.film = null; L.run = false;
    G.Live.untold(was.filter(e => !L.X.ev.includes(e)));
    G.Live.told(L.X.ev.filter(e => !was.includes(e)));
    return true;
  }
  const bring = (out, inn) => change(X => X.sub(out, inn));
  Object.assign(actions, {
    lvback(id) { if (change(X => X.back(+id))) redraw(live()); },
    lvsub() { if (bring(+$('lv-out').value, +$('lv-in').value)) redraw(live()); },
    lvtip(v) { const [a, b] = v.split(':').map(Number); if (bring(a, b)) redraw(live()); },
  });
  actions.lvswap = v => { G.Touch.shut(); actions.lvtip(v); };
  Object.assign(G, { Swaps: { list, bring } });
}
