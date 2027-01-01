// Gaffer: a match that was cut short. A phone may close the page at any moment, so every minute is written down, and the match goes on where it stopped.
{
  const G = Gaffer, KEY = 'arcade.gaffer.live', BREAKS = ['ht', 'et', 'eh', 'pk'], MOST = 3; // MOST: matches of other careers that are kept as well
  /** Which match of which career: anything else that is found there is of no use. */
  const mark = m => { const W = G.W; return [W.id || '', W.season, W.step, W.me, W.career.p, m.comp, m.h, m.a].join('|'); };
  /** Every career has a place of its own, or a lost match could be started anew by playing another career in between. */
  const place = (id = G.W?.id) => id ? `${KEY}.${id}` : KEY;
  const read = () => { try { const k = JSON.parse(localStorage.getItem(place())); return k && typeof k === 'object' ? k : null; } catch { return null; } };
  let heard = () => {}; // told when the match is written down (the match, whether the page closes) and when it is over (null): relay.js
  const drop = () => { try { localStorage.removeItem(place()); } catch { /* nothing was kept either */ } };
  function clear() { drop(); heard(null); }
  /** The room is needed: of the matches of other careers only the newest stay. */
  function tidy() {
    const others = Object.keys(localStorage).filter(k => k.startsWith(`${KEY}.`) && k !== place()), when = k => { try { return +JSON.parse(localStorage.getItem(k)).at || 0; } catch { return 0; } };
    if (others.length > MOST) others.map(k => [when(k), k]).sort((a, b) => b[0] - a[0]).slice(MOST).forEach(([, k]) => localStorage.removeItem(k));
  }
  function write(k) { try { if (localStorage.getItem(place()) === null) tidy(); localStorage.setItem(place(), JSON.stringify(k)); } catch { /* no room left: then the match starts again, as it did before */ } }
  /** Writes the match down as it is now. `half`: the break the manager is in, or one that has begun but not been seen. */
  function note(L = G.Live?.L, leaving = false) {
    if (!L || L.done || L.quiet || L.w !== G.W) return; // `w`: another career may have been opened since
    const half = L.half || L.P.left?.find(e => BREAKS.includes(e.t))?.t || null;
    const k = { at: Date.now(), mark: mark(L.m), half, plan: L.plan ?? null, kickers: L.kickers || null, X: L.X.freeze() };
    write(k);
    heard(k, leaving);
  }
  /** Everybody who is in it still has to exist. Who has been sold since plays it to the end: otherwise letting one man go would start a lost match again. */
  const whole = X => [X.h, X.a].every(s => [...s.on, ...s.off].every(x => G.player(x.p)) && s.bench.every(i => G.player(i)) && s.on.length > 6);
  /** The match `m` as it was left, or null. */
  function find(m) {
    const k = m && G.W ? read() : null;
    try { return k?.mark === mark(m) && whole(k.X) ? k : null; } catch { return null; }
  }
  const today = () => { const W = G.W, step = W?.cal?.[W.step]; return !step || W.closed || step.k === 'end' || step.k === 'pre' ? undefined : G.Season.matches(step).find(x => x.h === W.me || x.a === W.me); };
  /** A match from another device. It is taken when it is the one that comes next here, and further than what is kept here, or than the one on the screen (`L`). Like a file it loses everything that could be markup. */
  function offer(from, L) {
    try {
      const m = today(), k = JSON.parse(JSON.stringify(from), (_, v) => typeof v === 'string' ? v.replace(/[<>"]/g, '') : v);
      if (!m || !k || k.mark !== mark(m) || !whole(k.X) || !(k.X.ticks > (L ? L.X.ticks : find(m)?.X.ticks ?? 0))) return false;
      if (L) L.quiet = true; // what is on the screen is not written down any more
      write(k);
      return !!find(m);
    } catch { return false; } // it is not a match, or not of this version of the game
  }
  /** The match of today that waits for the manager to come back, for the yellow button. */
  function waiting() {
    const m = today();
    return !m || G.Days.left() ? null : find(m);
  }
  /** Brings a new screen to where the old one was: the ends the teams play to, the score, and what has been said. */
  function carryOn(L, k) {
    const { X, P } = L, gone = X.ev.filter(e => BREAKS.includes(e.t)).map(e => e.t);
    if (k.half) gone.pop(); // this one is still to come
    for (const b of gone) if (b !== 'pk') P.half(b === 'et' ? 0 : 1, true);
    X.ev.forEach(e => { e.shown = true; });
    L.score = [X.h.goals, X.a.goals]; L.plan = k.plan; L.kickers = k.kickers || undefined; L.half = k.half || false; L.shoot = gone.includes('pk');
    P.sync();
    if (P.due) Object.assign(P.due, { title: 'ON WE GO', sub: G.Breaks.way(L) });
  }
  addEventListener('pagehide', () => note(undefined, true));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') note(undefined, true); });
  Object.assign(G, { Halted: { note, find, waiting, carryOn, clear, offer, onNote(f) { heard = f; } } });
}
