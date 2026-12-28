// Gaffer: the sheet of the youth day.
{
  const G = Gaffer, U = G.UI, Y = G.Youth, { money } = G, { esc, rt, pos, actions } = U;
  const hope = p => p.pot >= 86 ? 'Could become a star' : p.pot >= 79 ? 'Could play for a very good club' : p.pot >= 72 ? 'Could become a solid player' : 'Will probably stay a squad player';
  const best = p => { const names = p.pos === 'GK' ? G.GK_ATTR : G.ATTR; return p.a.map((v, i) => [v, names[i]]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1].toLowerCase()).join(' and '); };
  let shown = []; // everybody who came today; those who signed keep their row, so nothing moves under the finger
  function draw(note, y) {
    const left = Y.boys();
    U.sheet(`<div class="youth"><h2>Youth day</h2><p>${left.length ? 'These are the best boys of your academy this year. Give a contract to as many as you like. They are not ready for the first team yet, but they grow when they train and play.' : 'You have signed them all. They are in your squad now, under "All players".'}</p>
      ${note ? `<p class="answer" role="status">${esc(note)}</p>` : ''}
      <ul class="boys">${shown.map((p, i) => `<li><span class="pic">${U.portrait(p, G.club(G.W.me))}</span><div><b>${esc(p.n)}</b><small>${pos(p.pos)} aged ${p.age}, ${money(p.w)} a week</small><small>Best at ${best(p)}</small><small><b>${hope(p)}</b> (up to ${p.pot})</small></div>${rt(p.o)}${left.includes(p) ? `<button class="btn" data-do="signboy:${i}" aria-label="Sign ${esc(p.n)}">Sign</button>` : '<b class="signed">Signed</b>'}</li>`).join('')}</ul>
      <div class="foot"><button class="btn alt" data-do="youthend">${!left.length ? 'Done' : left.length < shown.length ? 'Let the others go' : 'Let them all go'}</button></div></div>`);
    if (y) U.root.querySelector('.sheet').scrollTop = y;
  }
  Object.assign(actions, {
    youth() { shown = Y.boys(); draw('', 0); },
    signboy(i) { const p = shown[+i], t = Y.sign(p), ok = p && !Y.boys().includes(p); y = U.root.querySelector('.sheet')?.scrollTop || 0; U.show(U.state.tab, true); G.save(); draw(ok ? '' : t, ok ? y : 0); },
    youthend() { Y.finish(); shown = []; U.closeSheet(); U.show(U.state.tab, true); G.save(); },
  });
}
