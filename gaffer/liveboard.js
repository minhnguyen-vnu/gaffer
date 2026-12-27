// Gaffer: the tactics board during a match. Same dragging as on the squad page, but it moves the men who are on the pitch right now.
{
  const G = Gaffer, U = G.UI, { esc, actions } = U, { last } = G.Tactics, B = G.Board;
  const st = () => U.state, X = () => G.Live.L.X, side = () => G.Live.L.mine ? X().a : X().h;
  /** The men on the pitch, goalkeeper first: the board counts on that order. */
  const men = () => [...side().on].sort((a, b) => (b.pos === 'GK') - (a.pos === 'GK'));
  const energy = x => Math.max(5, Math.round(x.p.fit - x.tired * 4));

  function html() {
    const s = side(), c = s.c;
    const slots = men().map((x, i) => ({ s: i, p: x.p, ps: x.pos, x: x.x, y: x.y, r: Math.round(G.today(x.p, x.pos) - x.tired), fit: energy(x) }));
    const bench = [...s.bench].sort((a, b) => G.today(b) - G.today(a));
    return `<p class="small">${st().sel != null && G.player(st().sel) ? `<b>${esc(last(G.player(st().sel)))}</b> selected. Tap the player he should swap with.` : `Drag a player to move him, or onto a team-mate to swap. ${s.subs ? `Drag a substitute onto a player to bring him on (${s.subs} left).` : 'You have no substitutions left.'} Only for this match.`}</p>
      ${B.field(slots, c, 'lvslot')}${s.subs ? B.strip(bench, c, 'lvslot') : ''}`;
  }

  // ---------- what the board may do here ----------
  const tell = t => setTimeout(() => U.toast(t));
  function swap(a, b) {
    const s = side(), on = id => s.on.find(x => x.p.i === id), P = [on(a), on(b)];
    if (!P[0] && !P[1]) return false;
    if (P[0] && P[1]) {
      if ((P[0].pos === 'GK') !== (P[1].pos === 'GK')) { tell('Your goalkeeper stays in goal.'); return false; }
      G.Live.mark(); X().trade(a, b);
      return true;
    }
    const [out, inn] = P[0] ? [P[0], b] : [P[1], a], man = s.bench.find(p => p.i === inn);
    if (!man) return false;
    if (!s.subs) { tell('You have no substitutions left.'); return false; }
    if ((man.pos === 'GK') !== (out.pos === 'GK')) { tell('Only a goalkeeper can go in goal.'); return false; }
    const n = X().ev.length;
    G.Live.mark();
    if (!X().sub(out.p.i, inn)) return false;
    G.Live.told(X().ev.slice(n));
    tell(`${last(man)} comes on for ${last(out.p)}.`);
    return true;
  }
  const desk = {
    spot: s => men()[s].pos,
    place(s, x, y) { const spot = B.spotAt(x, y); G.Live.mark(); X().move(men()[s].p.i, ...spot); return spot[0]; },
    swap,
    shape: () => G.shapeName(men().map(x => [x.pos, x.x, x.y])),
    redraw() { const el = document.getElementById('gf-strip'), at = el?.scrollLeft || 0; G.Live.moved(); const now = document.getElementById('gf-strip'); if (now) now.scrollLeft = at; },
    save() {},
  };
  actions.lvslot = v => {
    const a = st().sel, b = +v;
    if (a == null) st().sel = b;
    else { st().sel = null; if (a !== b && !swap(a, b) && !side().on.some(x => x.p.i === a || x.p.i === b)) st().sel = b; }
    desk.redraw();
  };
  Object.assign(G, { LiveBoard: { html, desk } });
}
