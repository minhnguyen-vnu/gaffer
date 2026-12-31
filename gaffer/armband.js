// Gaffer: shirt number and armband on the page of a player.
{
  const G = Gaffer, U = G.UI, C = G.Captain, { esc, actions } = U;
  const heard = v => v >= 75 ? 'Everybody listens to him.' : v >= 50 ? 'Most of them listen to him.' : v >= 30 ? 'A few of them listen to him.' : 'Hardly anybody listens to him yet.';
  /** For the manager's own players. */
  function part(p) {
    if (p.c !== G.W.me) return '';
    const now = C.chosen(), no = C.of(p), men = new Map(G.squad(G.W.me).map(q => [C.of(q), q]));
    const numbers = Array.from({ length: C.MOST }, (_, i) => i + 1).map(n => { const q = men.get(n); return `<option value="${n}" ${n === no ? 'selected' : ''}>${n}${q && q !== p ? `, ${esc(q.n)}` : ''}</option>`; }).join('');
    const band = p.lp >= 0 ? '<p>He is only on loan, so he cannot be the captain.</p>' : now === p ? `<p><b>He is your captain.</b> ${heard(C.voice(p))}</p>`
      : `<p>${heard(C.voice(p))} With a strong captain on the pitch a defeat weighs less on the team.</p><button class="btn alt" data-do="armband:${p.i}">Make him the captain</button>${now ? `<p class="fine">${esc(now.n)} will be hurt to lose the armband.</p>` : ''}`;
    return `<details><summary>Shirt number and armband</summary><div class="personal"><label for="gf-no">Shirt number<select id="gf-no" data-in="shirt" data-p="${p.i}">${numbers}</select></label><div>${band}</div></div></details>`;
  }
  Object.assign(actions, {
    shirt(v, el) { const p = G.player(+el.dataset.p), r = p && C.give(p, +v); if (!r) return; G.save(); actions.player(p.i, r.with ? `He wears number ${v} now, and ${r.with.n} takes number ${r.with.no}.` : `He wears number ${v} now.`); },
    armband(id) { const p = G.player(+id); if (!C.name(p)) return; G.save(); actions.player(id, `${p.n} is your new captain.`); },
  });
  Object.assign(U, { armband: part });
}
