// Gaffer: the ranking of all managers who want to be in it. It needs the server, so without accounts nothing of it shows.
{
  const G = Gaffer, U = G.UI, A = G.Account, F = G.Fame, { esc, crest, actions } = U;
  let list = null, busy = false; // what the server said last: { top, all, me }
  const clubOf = i => G.W ? G.club(i) : (U.state.pool || G.parse()).clubs[i];
  const cups = t => { const n = t.reduce((a, b) => a + b, 0); return n ? ` · <span>${U.many(n, 'trophy', 'trophies')}</span>` : ''; };
  function row(x, place) {
    const c = x.club === null ? null : clubOf(x.club), mine = x.name === A.user?.username;
    return `<tr class="${mine ? 'me' : ''}"><td class="n">${place}</td><td class="nmc"><button class="mgr" data-do="manager:${esc(x.name)}">${c ? crest(c, 24) : ''}<span><b translate="no">${esc(x.name)}</b><small>${x.club === null ? '<span>No career yet</span>' : `${c ? `<span>${esc(U.shortName(c))}</span>` : ''}${cups(x.trophies)}`}</small></span></button></td><td class="n hide">${x.played ?? ''}</td><td class="n hide">${x.won ?? ''}</td><td class="n pts">${Lang.num(x.points ?? 0)}</td></tr>`;
  }
  const head = '<tr><th></th><th>Manager</th><th class="n hide">P</th><th class="n hide">W</th><th class="n">Points</th></tr>';
  /** What the manager can do: sign in, join, or leave. */
  function foot() {
    if (!A.user) return '<div class="foot"><button class="go" data-do="account">Sign in to take part</button></div>';
    if (list.me) return '<p class="fine">Your results are brought up to date with every match you save. <button class="link" data-do="unrank">Leave the ranking</button></p>';
    return `<p class="fine">Everybody can see your username, your club, your results and your dearest signings.</p><div class="foot"><button class="go" data-do="rank" ${G.W?.cal ? '' : 'disabled'}>Join the ranking</button></div>`;
  }
  function everybody() {
    if (!list) return '<p>One moment</p>';
    const own = list.me && list.me.place > list.top.length ? row(list.me, list.me.place) : '';
    return `${list.top.length ? `<div class="scroll"><table class="league">${head}${list.top.map((x, i) => row(x, i + 1)).join('')}${own}</table></div>` : '<p><b>Nobody is in it yet.</b> Be the first one.</p>'}${foot()}`;
  }

  // ---------- the sheet with its two halves ----------
  const HALVES = [['all', 'Everybody'], ['friends', 'Friends']];
  let half = 'all';
  const shown = () => U.root.querySelector('.ranks.both'), shows = k => half === k && !!shown();
  /** Draws the sheet, or only what is in it when it is open: then nothing jumps. */
  function draw() {
    const W = F.WORTH, body = half === 'all' ? everybody() : G.Friends.view(), open = shown();
    if (open) { open.querySelector('.rankbody').innerHTML = body; open.querySelectorAll('.seg button').forEach((b, i) => b.setAttribute('aria-pressed', HALVES[i][0] === half)); return; }
    U.sheet(`<div class="ranks both"><h2>Ranking of managers</h2><div class="seg" role="group" aria-label="Who is in it">${HALVES.map(([k, t]) => `<button data-do="half:${k}" aria-pressed="${k === half}">${t}</button>`).join('')}</div><div class="rankbody">${body}</div>
      <details class="how"><summary>How points are counted</summary><p>Three points for a win, one for a draw. A league title brings ${W.first}, the Champions League ${W.ucl}, the Europa League ${W.uel}, a cup ${W.cup}, a second division ${W.second}.</p></details></div>`, true);
    shown().addEventListener('submit', G.Friends.send);
  }
  /** Asks the server, and shows the answer or why there is none. */
  async function ask(work, el) {
    if (busy) return;
    busy = true; if (el) el.disabled = true;
    const r = await work();
    busy = false; if (el) el.disabled = false;
    if (r.error) return U.toast(G.Login.trouble(r, 'often')[1]);
    list = r; half = 'all'; draw();
  }
  function open(k) { half = k; U.closeSheet(); draw(); }
  Object.assign(actions, {
    ranks: (_, el) => ask(A.ranking, el), rank: (_, el) => ask(A.rank, el), unrank: (_, el) => ask(A.unrank, el),
    half(k) { half = k; draw(); if (k === 'all') { if (!list) ask(A.ranking); } else if (A.user) G.Friends.load(); },
  });
  Object.assign(G, { Ranks: { clubOf, row, head, draw, shows, open } });
}
