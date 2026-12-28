// Gaffer: "Can you get him?" on the page of another club's player, in words a newcomer understands.
{
  const G = Gaffer, U = G.UI, T = G.Stance, { esc, actions } = U, REASONS = 4;
  const SAYS = [c => `Make ${c} an offer.`, c => `${c} would sell him for the right price.`, c => `${c} want a lot of money for him, and they will not come down much.`, c => `${c} will not sell him. That can change when he wants to leave.`, c => `${c} will not sell him, whatever you pay.`];
  /** What could make it easier one day. */
  function hint(p, s) {
    const W = G.W, w = W.cal[W.step]?.w ?? 0;
    if (s.level < T.CLOSED || s.never) return '';
    if (p.ct > W.season + 1) return `In the summer of ${p.ct} he has one year left on his contract. Clubs sell more easily then.`;
    return w >= 12 && !s.rival ? 'Try again in the summer. Clubs hold on to their best men during the season.' : '';
  }
  function panel(p) {
    if (p.c < 0 || p.c === G.W.me || p.lp >= 0) return '';
    const s = T.of(p), c = esc(G.club(p.c).n), no = T.silent(p), h = hint(p, s);
    return `<div class="chance c${s.level}"><h3 class="sub">Can you get him?</h3><div class="steps" aria-hidden="true">${T.LEVELS.map((_, i) => `<i class="${i <= s.level ? 'on' : ''}"></i>`).join('')}</div><p><b>${s.name}.</b> ${s.never ? `${c} will not sell him to a rival, whatever you pay.` : SAYS[s.level](c)}</p>
      <ul class="why">${s.why.slice(0, REASONS).map(([good, t]) => `<li class="${good ? 'good' : 'bad'}">${esc(t)}</li>`).join('')}</ul>${h ? `<p>${h}</p>` : ''}
      ${s.level < 2 ? '' : no ? (T.heart(p) ? '' : s.never ? '' : `<p>${esc(no)}</p>`) : `<div class="btns"><button class="btn alt" data-do="woo:${p.i}">Let him know you want him</button></div><p class="fine">He may ask his club to let him go. Or they get angry and hold on even more. One try a year for each player.</p>`}</div>`;
  }
  /** The price in a list of players: a man who is not for sale has none. */
  const tag = p => T.closed(p) ? '<span class="nfs">Not for sale</span>' : G.money(G.Market.price(p));
  actions.woo = id => { const p = G.player(+id); if (!p) return; const r = T.approach(p); G.save(); actions.player(id, r.text); };
  Object.assign(U, { chance: panel, priceTag: tag });
}
