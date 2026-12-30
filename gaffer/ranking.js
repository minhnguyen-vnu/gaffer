// Gaffer: the ranking of all managers who want to be in it. It needs the server, so without accounts nothing of it shows.
{
  const G = Gaffer, U = G.UI, A = G.Account, F = G.Fame, { esc, crest, actions } = U;
  let list = null, busy = false; // what the server said last: { top, all, me }
  const clubOf = i => G.W ? G.club(i) : (U.state.pool || G.parse()).clubs[i];
  const cups = t => { const n = t.reduce((a, b) => a + b, 0); return n ? ` · <span>${U.many(n, 'trophy', 'trophies')}</span>` : ''; };
  function row(x, place) {
    const c = clubOf(x.club), mine = x.name === A.user?.username;
    return `<tr class="${mine ? 'me' : ''}"><td class="n">${place}</td><td class="nmc">${c ? crest(c, 24) : ''}<span><b translate="no">${esc(x.name)}</b><small>${c ? `<span>${esc(U.shortName(c))}</span>` : ''}${cups(x.trophies)}</small></span></td><td class="n hide">${x.played}</td><td class="n hide">${x.won}</td><td class="n pts">${Lang.num(x.points)}</td></tr>`;
  }
  /** What the manager can do: sign in, join, or leave. */
  function foot() {
    if (!A.user) return '<div class="foot"><button class="go" data-do="account">Sign in to take part</button></div>';
    if (list.me) return '<p class="fine">Your results are brought up to date with every match you save. <button class="link" data-do="unrank">Leave the ranking</button></p>';
    return `<p class="fine">Everybody can see your username, your club and your results.</p><div class="foot"><button class="go" data-do="rank" ${G.W?.cal ? '' : 'disabled'}>Join the ranking</button></div>`;
  }
  function draw() {
    const W = F.WORTH, own = list.me && list.me.place > list.top.length ? row(list.me, list.me.place) : '';
    U.sheet(`<div class="ranks"><h2>Ranking of managers</h2><p>Three points for a win, one for a draw. A league title brings ${W.first}, the Champions League ${W.ucl}, the Europa League ${W.uel}, a cup ${W.cup}, a second division ${W.second}.</p>
      ${list.top.length ? `<div class="scroll"><table class="league"><tr><th></th><th>Manager</th><th class="n hide">P</th><th class="n hide">W</th><th class="n">Points</th></tr>${list.top.map((x, i) => row(x, i + 1)).join('')}${own}</table></div>` : '<p><b>Nobody is in it yet.</b> Be the first one.</p>'}${foot()}</div>`, true);
  }
  /** Asks the server, and shows the answer or why there is none. */
  async function ask(work, el) {
    if (busy) return;
    busy = true; if (el) el.disabled = true;
    const r = await work();
    busy = false; if (el) el.disabled = false;
    if (r.error) return U.toast(G.Login.trouble(r, 'often')[1]);
    list = r; draw();
  }
  Object.assign(actions, { ranks: (_, el) => ask(A.ranking, el), rank: (_, el) => ask(A.rank, el), unrank: (_, el) => ask(A.unrank, el) });
}
