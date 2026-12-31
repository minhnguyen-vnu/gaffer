// Gaffer: the dressing room on the page of a player. What he trains by himself, a word in private, how he has grown, and borrowing players from other clubs.
{
  const G = Gaffer, U = G.UI, P = G.People, { money } = G, { esc, actions } = U;
  const growth = p => { const d = P.grown(p); return d ? `<small class="grow ${d > 0 ? '' : 'dn'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</small>` : ''; };
  /** Can he still get better, in words? */
  const outlook = p => p.age >= 29 ? 'At his age he does not improve any more.' : p.o >= p.pot ? 'He has reached the best he can be.' : p.age < 22 ? 'Young players improve fastest, above all when they play.' : 'He improves faster when he plays.';

  /** For the manager's own players. */
  function personal(p) {
    if (p.c !== G.W.me) return '';
    const names = p.pos === 'GK' ? G.GK_ATTR : G.ATTR, now = P.focus(p), wait = P.waits(p), d = P.grown(p);
    const mood = p.mor > 75 ? 'happy' : p.mor > 50 ? 'content' : p.mor > 32 ? 'unsettled' : 'unhappy', form = !p.st[0] ? 'He has not played this season.' : p.form >= 7 ? 'He has played well lately.' : p.form >= 6.3 ? 'His last matches were average.' : 'He has played badly lately.';
    return `<details><summary>Training and a word in private</summary><div class="personal">${p.lp >= 0 ? '' : `<label for="gf-ptrain">What he trains most<select id="gf-ptrain" data-in="ptrain" data-p="${p.i}"><option value="">The same as the team</option>${names.map((n, i) => `<option value="${i}" ${i === now ? 'selected' : ''}>${n} (${Math.round(p.a[i])})</option>`).join('')}</select><small class="tip">${outlook(p)}${d ? ` This season: ${d > 0 ? '+' : '−'}${Math.abs(d)}.` : ''}</small></label>`}
      <div><p>He is ${mood}. ${form}</p>${wait ? `<p>You spoke to him not long ago. You can do it again in ${U.many(wait, 'round')}.</p>` : `<div class="btns"><button class="btn alt" data-do="word:${p.i}:praise">Praise him</button><button class="btn alt" data-do="word:${p.i}:push">Ask for more</button></div>`}</div></div></details>`;
  }
  const borrow = p => G.Season.inWindow() && p.c >= 0 && p.lp < 0 && !G.Stance.closed(p) ? `<div class="btns lendb"><button class="btn alt" data-do="borrow:${p.i}">Borrow until the summer (${money(P.fee(p))})</button>${P.refuses(p) ? '</div>' : `<button class="btn alt" data-do="borrow:${p.i}:right">Borrow with the right to buy (${money(P.dearer(p))})</button></div><p class="fine">With the right to buy you can keep him for ${money(P.fixed(p))}, on any day until the summer.</p>`}` : '';
  /** The players here on loan who may be bought, for the contract page. */
  function options() {
    const l = P.options();
    return l.length ? `<section class="panel"><h3>On loan, with the right to buy</h3><p>The price holds until the summer. Then they go back.</p><div class="scroll"><table>${l.map(p => `<tr data-do="player:${p.i}" tabindex="0"><td>${U.pos(p.pos)}</td><td class="nmc">${esc(p.n)}<small>${esc(G.club(p.lp).n)}, ${p.age}</small></td><td class="n">${money(p.opt)}</td><td class="n">${U.rt(p.o)}</td></tr>`).join('')}</table></div></section>` : '';
  }

  /** The players who could be borrowed now, for the transfer page. A text when nobody can. */
  function lenders() {
    const W = G.W, me = G.club(W.me);
    if (!G.Season.inWindow()) return 'Loans are possible when the transfer window is open, in summer and in January.';
    if (P.borrowed().length >= P.LOANS) return `You have borrowed ${P.LOANS} players already. That is the most you can have.`;
    if (G.squad(W.me).length >= G.Market.MAX_SQUAD) return `Your squad is full: ${G.squad(W.me).length} players, and ${G.Market.MAX_SQUAD} is the most. Let somebody go first.`;
    if (G.Market.room() <= 0) return 'You have no room for another wage. Sell somebody, or ask the board for more room on the Club page.';
    const useful = me.rep - 6, l = W.players.filter(p => p.c >= 0 && p.c !== W.me && p.lp < 0 && p.o >= useful && !P.refuses(p));
    return l.length ? l : 'No club would lend you a useful player now. Look at your money and your wage room, or try again later.';
  }
  Object.assign(actions, {
    ptrain(v, el) { const p = G.player(+el.dataset.p); if (!p) return; P.train(p, v === '' ? null : +v); G.save(); U.toast(v === '' ? 'He trains with the team again.' : `He now works on ${(p.pos === 'GK' ? G.GK_ATTR : G.ATTR)[+v].toLowerCase()}.`); },
    word(v) { U.state.sure = null; const [id, kind] = v.split(':'), t = P.word(G.player(+id), kind); G.save(); actions.player(id, t); },
    borrow(v, el) { if (!U.sure(el, 'Tap again to borrow him')) return; const [id, right] = v.split(':'), r = P.borrow(G.player(+id), !!right); if (!r.ok) return actions.player(id, r.text); U.closeSheet(); U.show(U.state.tab, true); G.save(); U.toast(r.text); },
    keephim(id, el) { if (!U.sure(el, 'Tap again to buy him')) return; const p = G.player(+id), r = P.keep(p); if (!r.ok) return actions.player(id, r.text); U.closeSheet(); U.show(U.state.tab, true); G.save(); U.toast(r.text); },
  });
  Object.assign(U, { options, personal, growth, borrowButton: borrow, lenders });
}
