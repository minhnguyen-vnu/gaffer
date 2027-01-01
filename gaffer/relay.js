// Gaffer: the match in progress goes along to the account, so that it can be finished on another device. It is sent when it begins, in every break, once a minute while it is played, and when the page is left.
{
  const G = Gaffer, U = G.UI, A = G.Account, H = G.Halted, GAP = 60000, MOVED = 'gaffer.moved';
  let sent = 0, mark = null, half = null, line = Promise.resolve(), known = null; // when the last one went and what it was; one request after the other; the career and account that was asked for
  const send = (k, leaving) => { line = line.then(() => A.live(k, leaving)).catch(() => {}); };
  H.onNote((k, leaving) => {
    if (!A.user) return;
    if (!k) { if (mark) { mark = half = null; send(null); } return; } // only a match that was sent, or that came from there
    const now = Date.now();
    if (!leaving && k.mark === mark && k.half === half && now - sent < GAP) return;
    sent = now; mark = k.mark; half = k.half;
    send(k, leaving);
  });
  /** Asks the account for a match that was begun elsewhere. */
  async function ask() {
    if (!A.user) return;
    const W = G.W, r = await A.live(), L = U.state.live ? G.Live.L : null;
    if (!r.live || G.W !== W || (U.state.live && (!L || L.done || L.quiet)) || !H.offer(r.live, L)) return;
    if (L) { try { sessionStorage.setItem(MOVED, '1'); } catch { /* then without a word */ } return location.reload(); } // the same match has been played further elsewhere: begin again from there
    mark = r.live.mark;
    if (U.state.playing && !U.passing && !U.root.querySelector('.sheet')) U.show(U.state.tab, true); // the yellow button leads to it
  }
  /** Once for every career and account, and again when the page is looked at after a while: he may have played in between. */
  function look(again = false) {
    const key = A.user && G.W?.cal && A.state === 'ok' ? `${A.user.username}|${G.W.id}|${G.W.season}|${G.W.step}` : null;
    if (!key || (key === known && !again)) return;
    known = key;
    ask();
  }
  setTimeout(() => { try { if (sessionStorage.getItem(MOVED)) { sessionStorage.removeItem(MOVED); U.toast('You have played this match further on another device. It goes on from there.'); } } catch { /* no storage, no word */ } }, 600);
  A.onChange(() => look());
  A.onTake(() => look(true));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') look(true); });
}
