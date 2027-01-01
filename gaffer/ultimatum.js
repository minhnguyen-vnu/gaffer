// Gaffer: before the board lets a manager go it calls him in and says what it wants to see: so many points from the next league matches. During a season nobody loses his job without that; when it ends, the target decides.
{
  const G = Gaffer, { clamp } = G;
  const LOW = 17, FROM = 14, SPAN = 4, FEWEST = 2; // the trust at which they call him in; the first steps of a season are too early; how many matches he gets, and for how few they do not bother
  const HARD = .8, RELIEF = 42;                    // the share of what one may expect that they ask for; the trust he has when he makes it
  const now = () => { const w = G.W.warn; return w && typeof w === 'object' && !w.out ? w : null; };
  /** The next league matches of the manager: [is it at home, opponent]. */
  function ahead(n) {
    const W = G.W, L = W.lg[G.club(W.me).lg], me = W.me;
    return L ? L.rounds.flatMap(r => r.filter(f => f.length === 2 && f.includes(me))).slice(0, n).map(f => [f[0] === me, G.club(f[0] === me ? f[1] : f[0])]) : [];
  }
  /** What one may expect of these matches in points, by how strong the clubs are. */
  const due = l => G.sum(l, ([home, c]) => clamp(1.35 + (G.club(G.W.me).rep - c.rep + (home ? 1.5 : -1.5)) * .12, .3, 2.5));
  /** After every league match of the manager's team. `points`: what it brought. */
  function after(points) {
    const W = G.W, w = now(), say = t => G.Market.news(t, 1);
    if (W.relaxed) { delete W.warn; return; }
    if (w) {
      w.got += points; w.left--;
      if (w.got >= w.need) { delete W.warn; W.conf = Math.max(W.conf, RELIEF); say('You have done what the board asked for. They give you time again.'); }
      else if (w.left < 1 || w.got + w.left * 3 < w.need) { W.warn = { out: 1 }; W.conf = 0; }
      return;
    }
    const l = ahead(SPAN);
    if (W.conf > LOW || W.step <= FROM || l.length < FEWEST) return; // so late in the season the end of it decides
    W.warn = { left: l.length, got: 0, need: clamp(Math.round(due(l) * HARD), l.length > 2 ? 3 : 2, l.length * 2) };
    W.inbox = W.inbox.filter(m => m.id !== 'summon'); W.inbox.unshift({ k: 'event', id: 'summon', p: -1, t: 'The board has called you in' });
    say(`The board wants ${W.warn.need} points from the next ${l.length} league matches. Otherwise it will look for somebody else.`);
  }
  /** One more match, when the board agrees to wait. */
  function wait() { const w = now(); if (w && ahead(w.left + 1).length > w.left) w.left++; }
  /** They have let him go. */
  const over = () => !G.W.relaxed && !!G.W.warn?.out;
  /** What a file brings along. */
  function clean(w) {
    const q = w.warn, whole = v => Number.isInteger(v) && v >= 0 && v < 20;
    if (q === undefined) return;
    if (q && typeof q === 'object' && q.out) w.warn = { out: 1 };
    else if (q && typeof q === 'object' && whole(q.left) && q.left && whole(q.got) && whole(q.need) && q.need) w.warn = { left: q.left, got: q.got, need: q.need };
    else delete w.warn;
  }
  Object.assign(G, { Ultimatum: { now, after, wait, over, clean } });
}
