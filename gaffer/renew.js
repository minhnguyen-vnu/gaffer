// Gaffer: the page with the contracts that run out. One tap signs everybody the assistant would keep; before the summer he asks once more.
{
  const G = Gaffer, U = G.UI, { esc, actions, pos, rt } = U, { money } = G;
  const row = a => `<button class="row" data-do="player:${a.p.i}"><span><b>${esc(a.p.n)}</b> ${pos(a.p.pos)} ${rt(a.p.o)}<small>${a.p.age} years old. ${a.why}</small><small>${a.can ? `${money(a.ask.wage)} a week until June ${G.W.season + 1 + a.ask.years}, now ${money(a.p.w)}` : `${money(a.p.w)} a week now`}</small></span></button>`;
  function lists(l) {
    const yes = l.filter(a => a.can), no = l.filter(a => !a.can);
    return `${yes.length ? `<h3 class="sub">Keep</h3>${yes.map(row).join('')}` : ''}${no.length ? `<h3 class="sub">No new contract</h3>${no.map(row).join('')}` : ''}`;
  }
  const cost = l => G.sum(l.filter(a => a.can), a => a.ask.wage - a.p.w), fees = l => G.sum(l.filter(a => a.can), a => a.ask.bonus);
  const price = l => `<p>Together ${money(Math.max(0, cost(l)))} a week more, and ${money(fees(l))} in signing fees.</p>`;
  /** Own men whom somebody could take away for less than they are worth. */
  function clauses() {
    const l = G.Clause.cheap();
    return l.length ? `<section class="panel"><h3>Cheap release clauses</h3><p>Whoever pays the clause can have them, and you cannot refuse. A new contract changes it.</p>${l.map(p => `<button class="row" data-do="talk:${p.i}"><span><b>${esc(p.n)}</b> ${pos(p.pos)} ${rt(p.o)}<small>Clause ${money(G.Clause.of(p))}, worth ${money(p.v)}</small></span></button>`).join('')}</section>` : '';
  }
  const panel = () => ending() + clauses();
  function ending() {
    const l = G.Signed.advice(), n = l.filter(a => a.can).length;
    if (!l.length) return '<section class="panel"><h3>Contracts running out</h3><p>Everyone is signed beyond next summer.</p></section>';
    return `<section class="panel"><h3>Contracts running out</h3><p>These players leave for nothing in June. Your assistant would do this. Tap a player to talk to him yourself.</p>${lists(l)}${n ? `${price(l)}<div class="btns"><button class="btn" data-do="signall">${n > 1 ? `Sign these ${n}` : 'Sign him'}</button></div>` : ''}</section>`;
  }
  /** Before the summer: true when there is something to decide first. */
  function ask() {
    const l = G.Signed.advice(), n = l.filter(a => a.can).length;
    if (!n) return false;
    U.sheet(`<h2>${n > 1 ? `${n} good men leave for nothing` : 'A good man leaves for nothing'}</h2><p>Their contracts end now. Your assistant would keep them.</p>${lists(l)}${price(l)}<div class="foot"><button class="go" data-do="signall:next">${n > 1 ? `Sign these ${n}` : 'Sign him'}</button><button class="btn alt" data-do="nextseason:go">Let them all go</button></div>`);
    return true;
  }
  actions.signall = next => {
    const l = G.Signed.renew(), said = l.length > 1 ? `${l.length} players have signed.` : l.length ? `${l[0].n} has signed.` : 'Nobody has signed.';
    G.save(); U.toast(said);
    if (next) { U.closeSheet(); return actions.nextseason('go'); }
    U.show(U.state.tab, true);
  };
  Object.assign(U, { contracts: panel, lastCall: ask });
}
