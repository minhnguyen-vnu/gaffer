// Gaffer: the back button of the phone. It closes the open dialog, then leads from any page to the home page, and only from there out of the game.
{
  const G = Gaffer, U = G.UI;
  const own = window.top === window; // inside another page the history belongs to that page
  let deep = own ? +history.state?.gaffer || 0 : 0; // so many steps of ours stand in the history: a refresh keeps them
  let ours = 0;                      // steps we take back ourselves, because the manager closed something with a tap
  let timer = 0;
  const has = q => !!U.root?.querySelector(q);
  /** How many steps back there are from here to the home page. */
  const want = () => (has('.sheet') ? 1 : 0) + (U.state.live || (has('.top') && U.state.tab !== 'home') ? 1 : 0);
  /** Brings the history in line with what is on the screen. */
  function settle() {
    timer = 0;
    if (ours) return; // the browser is still on its way back
    const to = want();
    try {
      while (deep < to) history.pushState({ gaffer: ++deep }, '');
      if (deep > to) { ours = deep - to; deep = to; history.go(-ours); }
    } catch { /* this browser does not let us: the button leaves the game, as before */ }
  }
  /** Something has opened or closed. A dialog often gives way to the next one, so only the end of it counts. */
  const changed = () => { if (own && !timer) timer = setTimeout(settle); };
  addEventListener('popstate', e => {
    if (!own) return;
    if (ours) { ours = 0; return changed(); }
    const now = +e.state?.gaffer || 0, forward = now > deep;
    deep = now;
    if (forward) return changed(); // there is nothing to open again
    if (has('.sheet')) U.closeSheet();
    else if (U.state.live) U.toast(G.Live.L?.done ? 'Go back to the club first.' : 'The match is kept. Press back once more to leave the game.');
    else if (has('.top') && U.state.tab !== 'home') U.actions.tab('home');
    changed();
  });
  Object.assign(G, { Back: { changed } });
}
