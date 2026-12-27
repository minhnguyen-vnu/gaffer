// Gaffer: the scoreboard of players. Goals, assists and ratings, for one league, one cup or everybody.
{
  const G = Gaffer, U = G.UI, { LEAGUES } = G, { esc, actions, crest, screens } = U;
  const view = { where: 'all' };
  const PLACES = [['all', 'All five leagues'], ['mine', 'My club'], ...Object.entries(LEAGUES).map(([k, L]) => [k, L.name]), ['ucl', 'Champions League'], ['uel', 'Europa League']];
  /** Goals counted per competition exist from the first season that began with this version. */
  const split = () => G.W.split === G.W.season;
  /** Goals and assists of a player: in one competition when `key` is given and known, otherwise all together. */
  const tally = (p, key) => key && split() ? p.by?.[key] || [0, 0] : [p.st[1], p.st[2]];

  function field(where) {
    const W = G.W, E = W.eu[where];
    if (where === 'mine') return { list: G.squad(W.me), key: null };
    if (E) return { list: W.players.filter(p => E.teams.includes(p.c)), key: 'E' };
    if (LEAGUES[where]) return { list: W.players.filter(p => W.lg[where].teams.includes(p.c)), key: 'L' };
    return { list: W.players.filter(p => G.club(p.c)?.lg), key: null };
  }
  /** The first `n` players by a score; ties go to the second score, then to fewer matches. */
  function rank(where, by, n) {
    const { list, key } = field(where), val = { g: p => tally(p, key), a: p => { const [g, a] = tally(p, key); return [a, g]; }, r: p => [p.st[0] ? p.st[3] / p.st[0] : 0, p.st[0]] }[by];
    const need = by === 'r' ? Math.max(3, Math.max(0, ...list.map(p => p.st[0])) * .4) : 0;
    return list.map(p => [p, ...val(p)]).filter(x => x[1] > 0 && x[0].st[0] >= need).sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0].st[0] - b[0].st[0]).slice(0, n);
  }
  const show = (by, v) => by === 'r' ? v.toFixed(2) : v;
  /** One board: the leader with his face, then the rest in order. */
  function board(title, where, by, n, big) {
    const l = rank(where, by, n), first = l[0], row = ([p, v], i) => { const c = G.club(p.c); return `<li><button data-do="player:${p.i}" class="${p.c === G.W.me ? 'me' : ''}"><i>${i + 1}</i><span class="pic">${U.portrait(p, c)}</span><span class="nm"><b>${esc(p.n)}</b><small>${esc(c.n)}, ${p.st[0]} ${p.st[0] === 1 ? 'match' : 'matches'}</small></span><strong>${show(by, v)}</strong></button></li>`; };
    if (!first) return `<div class="panel lead"><h3>${title}</h3><p>Nobody yet. Play a few matches first.</p></div>`;
    const c = G.club(first[0].c);
    return `<div class="panel lead"><h3>${title}</h3>${big ? `<button class="top1" data-do="player:${first[0].i}"><span class="pic">${U.portrait(first[0], c)}</span><span class="nm"><b>${esc(first[0].n)}</b><small>${crest(c, 16)}${esc(c.n)}</small></span><strong>${show(by, first[1])}</strong></button>` : ''}<ol>${(big ? l.slice(1) : l).map((x, i) => row(x, i + (big ? 1 : 0))).join('')}</ol></div>`;
  }
  function page() {
    const { key } = field(view.where), opt = PLACES.map(([k, t]) => `<option value="${k}" ${k === view.where ? 'selected' : ''}>${t}</option>`).join('');
    return `<label for="gf-where" style="max-width:340px;margin-bottom:18px">Players from<select id="gf-where" data-in="where">${opt}</select></label>
      ${view.where === 'mine' ? '<p><button class="btn alt" data-do="statsof">All numbers of your team, season by season</button></p>' : ''}<div class="boards">${board('Top scorers', view.where, 'g', 12, true)}${board('Most assists', view.where, 'a', 12, true)}${board('Best average rating', view.where, 'r', 12, true)}</div>
      <p><small>${key && split() ? 'Goals and assists in this competition only. Ratings and matches count everything.' : key ? 'This season counts all competitions together. From next season each competition has its own list.' : 'Goals and assists in all competitions.'}</small></p>`;
  }
  const tables = screens.comps, now = () => ['players', 'fixtures'].includes(U.state.compview) ? U.state.compview : 'tables';
  screens.comps = () => `<div class="seg slide">${[['tables', 'Tables and cups'], ['fixtures', 'My matches'], ['players', 'Players']].map(([k, t]) => `<button data-do="compview:${k}" aria-pressed="${now() === k}">${t}</button>`).join('')}</div>${now() === 'players' ? page() : now() === 'fixtures' ? U.fixtures() : tables()}`;
  Object.assign(actions, {
    compview(k) { U.state.compview = k; if (k === 'players' && view.where === 'all' && !U.state.wentTo) { view.where = G.club(G.W.me).lg || 'all'; U.state.wentTo = 1; } U.show('comps', true); },
    where(v) { view.where = v; U.show('comps', true); },
  });
  Object.assign(U, { leaders: board });
}
