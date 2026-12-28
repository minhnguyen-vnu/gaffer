// Gaffer: the scoreboard of players. Goals, assists and ratings, for one league, one cup or everybody.
{
  const G = Gaffer, U = G.UI, { esc, actions, crest } = U;
  const BEST = 12, WHERE = [['all', 'All leagues'], ['mine', 'My club']];
  /** Goals counted per competition exist from the first season that began with this version. */
  const split = () => G.W.split === G.W.season;
  /** Goals and assists of a player: in one competition when `key` is given and known, otherwise all together. */
  const tally = (p, key) => key && split() ? p.by?.[key] || [0, 0] : [p.st[1], p.st[2]];

  function field(where) {
    const W = G.W, E = W.eu[where];
    if (where === 'mine') return { list: G.squad(W.me), key: null };
    if (E) return { list: W.players.filter(p => E.teams.includes(p.c)), key: 'E' };
    if (W.lg[where]) return { list: W.players.filter(p => W.lg[where].teams.includes(p.c)), key: 'L' };
    if (W.cup[where.slice(1)]) return { list: W.players.filter(p => G.club(p.c)?.ctry === where.slice(1)), key: 'C' };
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
    if (!first) return `<section class="panel lead"><h3>${title}</h3><p>Nobody yet. Play a few matches first.</p></section>`;
    const c = G.club(first[0].c);
    return `<section class="panel lead"><h3>${title}</h3>${big ? `<button class="top1" data-do="player:${first[0].i}"><span class="pic">${U.portrait(first[0], c)}</span><span class="nm"><b>${esc(first[0].n)}</b><small>${crest(c, 16)}${esc(c.n)}</small></span><strong>${show(by, first[1])}</strong></button>` : ''}<ol>${(big ? l.slice(1) : l).map((x, i) => row(x, i + (big ? 1 : 0))).join('')}</ol></section>`;
  }
  /** The page of the best players: of one competition, of all leagues or of the manager's own club. */
  function page(comp) {
    const lead = WHERE.some(([k]) => k === U.state.lead) ? U.state.lead : 'comp', where = lead === 'comp' ? comp : lead, { key } = field(where);
    return `<div class="panel choose"><div class="seg slide" role="group" aria-label="Players from">${[['comp', U.compName(comp)], ...WHERE].map(([k, t]) => `<button data-do="lead:${k}" aria-pressed="${k === lead}">${esc(t)}</button>`).join('')}</div>
      <p class="fine">${key && split() ? 'Goals and assists in this competition only. Ratings and matches count everything.' : key ? 'This season counts all competitions together. From next season each competition has its own list.' : 'Goals and assists in all competitions.'}</p>${where === 'mine' ? '<button class="link" data-do="statsof">All numbers of your team, season by season</button>' : ''}</div>
      <div class="boards">${board('Top scorers', where, 'g', BEST, true)}${board('Most assists', where, 'a', BEST, true)}${board('Best average rating', where, 'r', BEST, true)}</div>`;
  }
  actions.lead = k => { U.state.lead = k; U.show('comps', true); };
  Object.assign(U, { leaders: board, scorers: page });
}
