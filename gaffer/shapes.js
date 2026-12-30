// Gaffer: choosing a formation from small pictures of the pitch, each with the chance to win the next match.
{
  const G = Gaffer, U = G.UI, B = G.Board, { actions } = U, OWN = 'own';
  /** A pitch the size of a stamp, a dot for every man. */
  const stamp = slots => `<svg viewBox="0 0 70 84" aria-hidden="true"><path class="g" d="M0 0h70v84H0z"/><path class="l" d="M0 42h70M22 0v9h26V0M22 84v-9h26v9"/><circle class="l" cx="35" cy="42" r="8"/>${slots.map(([, x, y]) => `<circle class="m" cx="${(x * .7).toFixed(1)}" cy="${(B.top(y) * .84).toFixed(1)}" r="3.600"/>`).join('')}</svg>`;
  function sheet() {
    const { tac } = G.club(G.W.me), own = tac.slots || G.Squads.active().shape, now = G.Team.shapeNow();
    const list = [...(own ? [OWN] : []), ...Object.keys(G.FORMATIONS)].map(f => ({ f, name: f === OWN ? G.shapeName(own) : f.split(' ')[0], note: f === OWN ? 'My own shape' : G.FORMATION_NOTE[f] || '', ...G.Team.tryShape(f) }));
    const most = Math.max(...list.map(x => x.win ?? 0));
    U.sheet(`<h2>Formation</h2><p>Your eleven take the places that suit them best.</p><div><div class="shapes">${list.map(({ f, name, note, slots, win }) => `<button data-do="shape:${f}" aria-pressed="${f === now}">${stamp(slots)}<b>${name}</b>${note ? `<small>${note}</small>` : ''}${win == null ? '' : `<span class="${win === most ? 'most' : ''}">Win ${win}%</span>`}</button>`).join('')}</div></div>`);
  }
  Object.assign(actions, {
    shapes: sheet,
    shape(f) { if (f !== OWN && !Object.hasOwn(G.FORMATIONS, f)) return; U.closeSheet(); U.state.sel = null; B.change(() => G.Team.act(() => G.Team.setShape(f))); },
  });
}
