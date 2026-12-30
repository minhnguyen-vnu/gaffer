// Gaffer: where the manager is. After a refresh the game opens on the page he was looking at, not on the front page.
{
  const G = Gaffer, U = G.UI, KEY = 'arcade.gaffer.place'; // in sessionStorage: every tab has its own place, and a new tab starts at the front page
  /** What the pages remember about themselves in `U.state`. Open sheets and half-made choices are not among it. */
  const KEPT = ['tab', 'sq', 'comp', 'compview', 'euview', 'matchday', 'mapFrom', 'month', 'day', 'so', 'sc', 'sy', 'club', 'lead', 'mk', 'rsort', 'rline', 'fq', 'fpos', 'flg', 'fwho', 'fmax', 'fage', 'fsort', 'fn', 'fopen'];
  let fresh = false; // the page has just come back, and nobody has touched it yet

  const read = () => { try { const p = JSON.parse(sessionStorage.getItem(KEY)); return p && typeof p === 'object' ? p : null; } catch { return null; } };
  const write = p => { try { if (p) sessionStorage.setItem(KEY, JSON.stringify(p)); else sessionStorage.removeItem(KEY); } catch { /* then a refresh leads to the front page, as in a new tab */ } };
  const career = () => `${G.W.me}|${G.W.season}`;
  /** Notes the place when the page goes away. On the front page there is nothing to come back to. */
  function note() {
    const s = U.state;
    if (!U.root || !G.W?.cal || !(s.playing || s.live)) return write(null);
    write({ career: career(), at: Object.fromEntries(KEPT.map(k => [k, s[k]])), y: Math.round(U.root.scrollTop), live: !!s.live, ended: !!G.W.closed });
  }
  /** Goes back to the place of before. False when there is none, or no career that can be opened. */
  function back() {
    const p = read();
    if (!p || !G.load()) return false;
    const known = p.career === career() && Object.hasOwn(U.screens, p.at?.tab);
    try {
      if (known) Object.assign(U.state, Object.fromEntries(KEPT.map(k => [k, p.at[k]])));
      U.goOn(known ? p.at.tab : 'home');
      if (known && p.ended && G.W.cal[G.W.step].k === 'end') G.Pages.seasonEnd();
      else if (known) U.root.scrollTop = p.y || 0;
    } catch { U.actions.resume(); } // a page that cannot be shown again must not keep him out of his career
    fresh = true;
    if (p.live && known) { if (G.Halted.waiting()) U.actions.go(); else U.toast('The match was not finished. It starts again from the beginning.'); }
    return true;
  }
  addEventListener('pagehide', note);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') note(); }); // a phone may close the page without a word
  addEventListener('pointerdown', () => { fresh = false; }, true);
  addEventListener('keydown', () => { fresh = false; }, true);
  Object.assign(G, { Place: { back, note, get fresh() { return fresh; } } });
}
