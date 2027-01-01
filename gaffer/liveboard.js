// Gaffer: the board during a match. The same as on the squad page, but it moves the men who are on the pitch right now.
{
  const G = Gaffer, U = G.UI, { actions } = U, { last } = G.Tactics, B = G.Board, N = G.Lineup;
  const st = () => U.state, X = () => G.Live.L.X, side = () => G.Live.L.mine ? X().a : X().h;
  /** The men on the pitch, goalkeeper first: the board counts on that order. */
  const men = () => [...side().on].sort((a, b) => (b.pos === 'GK') - (a.pos === 'GK'));
  const fresh = p => X().open().some(q => q.inn === p); // he has just come on, and the match has not gone on since: somebody else may still come instead
  const energy = x => Math.max(5, Math.round(x.p.fit - x.tired * 4));

  function html() {
    const s = side(), c = s.c;
    const slots = men().map((x, i) => ({ s: i, p: x.p, ps: x.pos, x: x.x, y: x.y, r: N.worth(x.p, x.pos, x.tired), fit: energy(x) })), sel = men().find(x => x.p.i === st().sel), at = sel?.pos;
    const fit = p => at && (p.pos === 'GK') !== (at === 'GK') ? -99 : G.today(p, at || p.pos), bench = [...s.bench].sort((a, b) => fit(b) - fit(a));
    queueMicrotask(B.mark); // when the panel stands: a chosen man is still chosen
    return `<p class="small">Drag a player to move him, or onto a team-mate to swap. ${s.subs ? 'Drag a substitute onto a player to bring him on.' : 'You have no substitutions left.'} Only for this match.</p>
      ${B.bar(`<b class="shape">${desk.shape()}</b><div class="win"><small>Substitutions left</small><b>${s.subs}</b></div>`)}${B.field(slots, c, 'lvslot')}${s.subs || X().open().length ? B.strip(bench, c, 'lvslot', at) : ''}`;
  }

  // ---------- what the board may do here ----------
  const tell = t => setTimeout(() => U.toast(t));
  /** The two on the pitch or on the bench: [the one who goes off, the one who comes on]. Null when both are on the pitch, or neither. */
  function sub(a, b) {
    const s = side(), on = id => s.on.find(x => x.p.i === id), P = [on(a), on(b)];
    if (!P[0] === !P[1]) return null;
    return [P[0] || P[1], s.bench.find(p => p.i === (P[0] ? b : a))];
  }
  /** Why these two cannot change places, in words. Empty when they can. */
  function may(a, b) {
    const s = side(), pair = sub(a, b);
    if (!pair) { const [p, q] = [a, b].map(id => s.on.find(x => x.p.i === id)); return p && q && (p.pos === 'GK') !== (q.pos === 'GK') ? 'Your goalkeeper stays in goal.' : ''; }
    const [out, man] = pair;
    if (!man) return 'He is not on the bench.';
    if (!s.subs && !fresh(out.p)) return 'You have no substitutions left.';
    return (man.pos === 'GK') === (out.pos === 'GK') ? '' : man.pos === 'GK' ? 'A goalkeeper only plays in goal.' : 'Only a goalkeeper can go in goal.';
  }
  function swap(a, b) {
    const no = may(a, b), pair = sub(a, b);
    if (no) { tell(no); return false; }
    if (!pair) { G.Live.mark(); return X().trade(a, b); }
    const [out, man] = pair;
    if (!G.Swaps.bring(out.p.i, man.i)) return false;
    tell(`${last(man)} comes on for ${last(out.p)}.`);
    return true;
  }
  const desk = {
    men: () => men().map((x, s) => ({ s, id: x.p.i, ps: x.pos, x: x.x, y: x.y, tired: x.tired })),
    place(s, { ps, x, y }) { G.Live.mark(); return X().move(men()[s].p.i, ps, x, y); },
    has: id => side().on.some(x => x.p.i === id) || side().bench.some(p => p.i === id),
    may, swap,
    chance: () => null, // the bar of this board says what the eleven gains
    shape: () => G.shapeName(men().map(x => [x.pos, x.x, x.y])),
    redraw() { const el = document.getElementById('gf-strip'), at = el?.scrollLeft || 0; G.Live.moved(); const now = document.getElementById('gf-strip'); if (now) now.scrollLeft = at; },
  };
  actions.lvslot = B.tap;
  Object.assign(G, { LiveBoard: { html, desk } });
}
