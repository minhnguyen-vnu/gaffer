// Gaffer: finding a player or a club by name, from the menu and so from every page.
{
  const G = Gaffer, U = G.UI, { plain } = G, { esc, crest, pos, rt } = U, CLUBS = 4, MEN = 12, LEAST = 2; // LEAST: letters before the search begins
  let names = null, world = null;
  /** The names as they are searched, worked out once for each career and size of it. */
  function index() {
    const W = G.W, key = `${W.players.length}`;
    if (world !== W || names?.key !== key) { world = W; names = { key, men: W.players.map(p => plain(p.n)), clubs: W.clubs.map(c => plain(c.n)) }; }
    return names;
  }
  /** How well a name fits: 2 when it begins like that, 1 when one of its words does, 0 when the letters are somewhere in it, -1 when they are not. */
  const fits = (name, q) => { const at = name.indexOf(q); return at < 0 ? -1 : !at ? 2 : name.includes(` ${q}`) ? 1 : 0; };
  /** The best clubs and players for these letters: { clubs, men }. */
  function find(text) {
    const q = plain(text.trim()), W = G.W, { men, clubs } = index();
    if (q.length < LEAST) return null;
    const best = (list, known, rate, most) => list.map((x, i) => [x, fits(known[i], q)]).filter(x => x[1] >= 0).sort((a, b) => b[1] - a[1] || rate(b[0]) - rate(a[0])).slice(0, most).map(x => x[0]);
    return { clubs: best(W.clubs, clubs, c => c.rep, CLUBS), men: best(W.players, men, p => p.gone ? -1 : p.o, MEN).filter(p => !p.gone) };
  }
  function show(text) {
    const box = document.getElementById('gf-found'), rest = document.getElementById('gf-menu'), l = find(text);
    if (!box || !rest) return;
    rest.hidden = !!l;
    box.innerHTML = !l ? '' : !l.clubs.length && !l.men.length ? '<p>Nobody has that name.</p>' : `${l.clubs.map(c => `<button class="row" data-do="clubsheet:${c.id}">${crest(c, 28)}<span><b>${esc(c.n)}</b><small>${c.lg ? G.LEAGUES[c.lg].name : 'Club'}</small></span></button>`).join('')}${l.men.map(p => `<button class="row" data-do="player:${p.i}">${pos(p.pos)}<span><b>${esc(p.n)}</b><small>${p.c >= 0 ? esc(U.shortName(G.club(p.c))) : 'Free agent'}, ${p.age}</small></span>${rt(p.o)}</button>`).join('')}`;
  }
  U.actions.find = show;
  U.findField = () => '<input type="search" data-in="find" placeholder="Find a player or a club" aria-label="Find a player or a club" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="gf-found" aria-live="polite"></div>';
  U.lookup = find;
}
