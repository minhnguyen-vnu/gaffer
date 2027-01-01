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
    if (list.me) return '<p class="fine">Your results are brought up to date with every match you save. <button class="link" data-do="unrank">Leave the ranking</button></p>' + team();
    return `<p class="fine">Everybody can see your username, your club, your team, your results and your transfers.</p><div class="foot"><button class="go" data-do="rank" ${G.W?.cal ? '' : 'disabled'}>Join the ranking</button></div>`;
  }
  let shows = null; // whether others see his team: true, false, or null while nobody has asked the account
  /** Whoever joined when less was shown decides for himself, and can take it back at any time. */
  const team = () => !A.user || shows === null ? '' : `<p class="fine">${shows ? 'Others see your team, your matches and your transfers too.' : 'Others do not see your team, your matches and your transfers.'} <button class="link" data-do="showteam:${shows ? '' : 1}">${shows ? 'Hide them' : 'Show them'}</button></p>`;
  async function askShows() { const id = A.user?.id, r = id ? await A.settings() : null; if (!r || r.error || A.user?.id !== id || shows === !!r.shows) return; shows = !!r.shows; if (shown()) draw(); }
  /** He has read what others see and agrees. `first`: only if he has never said anything about it, for what he has hidden stays hidden. */
  const agree = async first => { if (first) { const now = await A.settings(); if (now.error || now.shows !== null) return now; } const r = await A.settings({ shows: true }); if (!r.error) shows = true; return r; };
  let nights = null; // the open matches of every evening, as /api/arena tells them
  async function askNights() { const r = await A.arena(); if (r.error || !shown()) return; nights = r; if (half === 'all') draw(); }
  function everybody() {
    if (!list) return '<p>One moment</p>';
    const own = list.me && list.me.place > list.top.length ? row(list.me, list.me.place) : '';
    return `${list.top.length ? `<div class="scroll"><table class="league">${head}${list.top.map((x, i) => row(x, i + 1)).join('')}${own}</table></div>` : '<p><b>Nobody is in it yet.</b> Be the first one.</p>'}${G.Duels.arena(nights, !!list.me)}${foot()}`;
  }

  // ---------- the best players of all managers ----------
  let best = null; // { scorers, dearest, wanted }, from the server
  const whose = r => { const c = clubOf(r.club); return `<span translate="no">${esc(r.manager)}</span>${c ? ` · <span>${esc(U.shortName(c))}</span>` : ''}`; };
  const person = (name, small, value) => `<div class="row"><span><b translate="no">${esc(name)}</b><small>${small}</small></span><i>${value}</i></div>`;
  function players() {
    if (!best) return '<p>One moment</p>';
    const part = (title, l, f) => l.length ? `<h3>${title}</h3>${l.map(f).join('')}` : '';
    const text = part('Goals this season', best.scorers, r => person(r.name, whose(r), r.goals)) + part('Dearest signings', best.dearest, r => person(r.name, whose(r), G.money(r.fee))) + part('Bought again and again', best.wanted, r => person(r.name, `<span>${r.managers} managers</span>`, r.fee ? G.money(r.fee) : ''));
    return text ? `<p class="fine">From the careers of everybody in the ranking.</p>${text}` : '<p>Nobody in the ranking has played yet.</p>';
  }

  // ---------- the sheet with its parts ----------
  const HALVES = [['all', 'Everybody'], ['friends', 'Friends'], ['stars', 'Players']];
  let half = 'all';
  const shown = () => U.root.querySelector('.ranks.both');
  /** Draws the sheet, or only what is in it when it is open: then nothing jumps. */
  function draw() {
    const W = F.WORTH, body = half === 'all' ? everybody() : half === 'stars' ? players() : G.Friends.view(), open = shown();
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
    askShows(); askNights();
  }
  async function askStars() {
    const r = await A.stars();
    if (r.error) { if (half === 'stars' && shown()) U.toast(G.Login.trouble(r, 'often')[1]); return; }
    best = r; if (half === 'stars' && shown()) draw();
  }
  function open(k) { half = k; U.closeSheet(); draw(); }
  Object.assign(actions, {
    ranks: (_, el) => ask(A.ranking, el), rank: (_, el) => ask(async () => { const r = await A.rank(); if (!r.error) await agree(); return r; }, el), unrank: (_, el) => ask(A.unrank, el),
    async showteam(v, el) { el.disabled = true; const r = await A.settings({ shows: !!v }); if (r.error) { el.disabled = false; return U.toast(G.Login.trouble(r, 'often')[1]); } shows = !!v; best = null; if (shown()) { draw(); askNights(); } },
    half(k) { half = k; draw(); if (k === 'all') { if (!list) ask(A.ranking); } else if (k === 'stars') askStars(); else if (A.user) { G.Friends.load(); askShows(); } },
  });
  Object.assign(G, { Ranks: { clubOf, row, head, draw, shows: k => half === k && !!shown(), open, agree, team, showing: () => shows !== false } });
}
