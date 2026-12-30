// Gaffer, part 6: the league table, the page of another club, transfers and the club page.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { money, LEAGUES, POS } = G;
  const { esc, crest, pos, rt, meter, screens, actions } = U;
  const st = () => U.state;

  // ---------- tables ----------
  /** Where a place in the table leads. */
  const ZONES = { zu: 'Champions League', ze: 'Europa League', zp: 'Promotion', zd: 'Relegation' };
  const zone = (L, i, n) => i < L.ucl ? 'zu' : i < L.ucl + L.uel ? 'ze' : i < (L.up || 0) ? 'zp' : i >= n - L.down ? 'zd' : '';
  const legend = list => list.length ? `<p class="key">${list.map(([z, t]) => `<span><i class="${z}"></i>${t}</span>`).join('')}</p>` : '';
  /** One line of a table: the place, the club, and the numbers. */
  const place = (id, i, z, t, more = '') => { const c = G.club(id), d = t.f - t.a; return `<tr class="${id === G.W.me ? 'me' : ''}" data-do="clubsheet:${id}" tabindex="0"><td><span class="zn ${z}">${i + 1}</span></td><td class="nmc">${crest(c, 20)}${esc(U.shortName(c))}</td><td class="n">${t.p}</td>${more}<td class="n">${d > 0 ? '+' : ''}${d}</td><td class="n pts">${t.pts}</td></tr>`; };
  const headline = more => `<tr><th></th><th>Club</th><th class="n">P</th>${more}<th class="n">GD</th><th class="n">Pts</th></tr>`;
  /** The table of a league. `only`: that many places around the manager's club. */
  function leagueTable(lg, only) {
    const tab = G.W.lg[lg].tab, L = LEAGUES[lg], ids = S.sorted(tab), n = ids.length, at = Math.max(0, ids.indexOf(G.W.me)), from = only ? Math.max(0, Math.min(at - Math.floor(only / 2), n - only)) : 0;
    const rows = ids.slice(from, only ? from + only : n).map((id, i) => { const t = tab[id]; return place(id, from + i, zone(L, from + i, n), t, only ? '' : `<td class="n hide">${t.w}</td><td class="n hide">${t.d}</td><td class="n hide">${t.l}</td>`); });
    return `<div class="scroll"><table class="league">${headline(only ? '' : '<th class="n hide">W</th><th class="n hide">D</th><th class="n hide">L</th>')}${rows.join('')}</table></div>${only ? '' : legend(Object.entries(ZONES).filter(([z]) => ids.some((_, i) => zone(L, i, n) === z)))}`;
  }
  /** Leagues by country: [key of the country, its name, its leagues]. In Vietnamese, Vietnam is the second one. */
  function lands(keys) {
    const by = [...new Set(keys.map(k => LEAGUES[k].ctry))], order = Lang.code === 'vi' && by.includes('VIE') ? [by[0], 'VIE', ...by.slice(1).filter(c => c !== 'VIE')] : by;
    return order.map(c => [c, LEAGUES[c].land, keys.filter(k => LEAGUES[k].ctry === c)]);
  }

  Object.assign(actions, {
    clubsheet(id) {
      const c = G.club(+id), l = [...G.squad(c.id)].sort((a, b) => b.o - a.o);
      U.sheet(`<div class="bh">${crest(c, 56)}<div><h2>${esc(c.n)}</h2><p>${esc(c.ground)} · squad value ${money(G.sum(l, p => p.v))}</p></div></div><div class="scroll"><table>${squadHead(false)}${l.map(p => row(p, false)).join('')}</table></div>`);
    },
  });

  // ---------- rows of players (squad, clubs) ----------
  const squadHead = own => `<tr><th></th><th>Player</th><th class="n hide">Age</th><th class="n">Rating</th>${own ? '<th>Fitness</th><th class="n hide">Form</th><th class="n hide">Apps</th><th class="n hide">Goals</th>' : ''}<th class="n ${own ? 'hide' : ''}">${own ? 'Value' : 'Price tag'}</th></tr>`;
  const state = (p, own) => p.inj ? ' <span class="tag bad">Injured</span>' : p.ban ? ' <span class="tag bad">Banned</span>' : p.listed && own ? ' <span class="tag">For sale</span>' : p.lp >= 0 ? ' <span class="tag">Loan</span>' : '';
  const row = (p, own, act = 'player') => `<tr data-do="${act}:${p.i}" class="${st().sel === p.i ? 'on' : ''}" tabindex="0"><td>${pos(p.pos)}</td><td class="nmc">${esc(p.n)}${state(p, own)}</td><td class="n hide">${p.age}</td><td class="n">${rt(p.o)}${own ? U.growth(p) : ''}</td>${own ? `<td class="fitm">${U.legs(p)}</td><td class="n hide">${p.form.toFixed(1)}</td><td class="n hide">${p.st[0]}</td><td class="n hide">${p.st[1]}</td>` : ''}<td class="n ${own ? 'hide' : ''}">${own ? money(p.v) : p.lp >= 0 ? 'On loan' : U.priceTag(p)}</td></tr>`;

  // ---------- transfers ----------
  // What is searched for stands in the state of the page as plain values: f and the name of the filter.
  const FILTERS = { q: '', pos: '', lg: '', who: 'get', max: '', age: '', sort: 'o' }, PAGE = 40, MORE = 60;
  /** A filter as it is set. A league that this career does not have counts as none. */
  const f = k => { const v = st()[`f${k}`] ?? FILTERS[k]; return k === 'lg' && v !== 'OTH' && !G.leagues().includes(v) ? '' : v; };
  const PRICES = [['', 'Any price'], [2000, 'Up to €2m'], [10000, 'Up to €10m'], [25000, 'Up to €25m'], [50000, 'Up to €50m'], [100000, 'Up to €100m']];
  const WHO = [['get', 'Players I could get'], ['', 'Everybody'], ['free', 'Free agents'], ['loan', 'To borrow']];
  const AGES = [['', 'Any age'], [19, '19 or younger'], [21, '21 or younger'], [23, '23 or younger'], [26, '26 or younger'], [29, '29 or younger']];
  const SORTS = [['o', 'Best rating'], ['pot', 'Highest potential'], ['value', 'Best value for money'], ['dear', 'Most expensive'], ['cheap', 'Cheapest'], ['young', 'Youngest']];
  const VIEWS = [['tips', 'Suggested'], ['all', 'Search'], ['star', 'Shortlist'], ['mine', 'For sale']];
  const view = () => VIEWS.some(([k]) => k === st().mk) ? st().mk : 'tips';
  const SORT = { o: p => p.o * 1000 + p.v / 1e4, pot: p => Math.max(p.pot, p.o) * 1000 + p.o, cheap: p => -M.price(p), dear: p => M.price(p), young: p => -p.age * 1000 + p.o, value: p => p.o * 3 - Math.log10(M.price(p) + 100) * 24 };
  const sorted = l => l.map(p => [SORT[f('sort')](p), p]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  /** The players of a search. A text when nobody can be borrowed at all. */
  function results() {
    const W = G.W, { plain } = G, q = plain(f('q').trim()), purse = G.club(W.me).budget, who = q && f('who') === 'get' ? '' : f('who'), most = Math.min(+f('max') || Infinity, who === 'get' ? purse : Infinity);
    const lent = who === 'loan' && U.lenders();
    if (typeof lent === 'string') return lent;
    return sorted((lent || W.players).filter(p => {
      if (p.c === W.me && !q) return false;
      if (who === 'free' && p.c >= 0) return false;
      if (f('pos') && p.pos !== f('pos')) return false;
      if (f('age') && p.age > +f('age')) return false;
      const c = G.club(p.c), lg = c && G.leagues().includes(c.lg) ? c.lg : null;
      if (f('lg') === 'OTH' ? lg : f('lg') && lg !== f('lg')) return false;
      if (q && !plain(p.n).includes(q) && !(c && plain(c.n).includes(q))) return false;
      if (most < Infinity && (p.c >= 0 && p.c !== W.me && G.Stance.closed(p) || M.price(p) > most)) return false;
      return who !== 'get' || p.lp < 0 && !G.Stance.closed(p) && !M.terms(p).no; // whoever is called by his name is found, whether he can be had or not
    }));
  }
  function table(l, lent) {
    const purse = G.club(G.W.me).budget, n = st().fn || PAGE;
    const price = p => lent ? money(G.People.fee(p)) : p.c < 0 ? 'Free' : p.lp >= 0 ? 'On loan' : p.c === G.W.me ? 'Yours' : U.priceTag(p), dear = p => !lent && p.c >= 0 && p.c !== G.W.me && p.lp < 0 && !G.Stance.closed(p) && M.price(p) > purse;
    return `<div class="scroll"><table class="market"><tr><th></th><th>Player</th><th class="n hide">Potential</th><th class="n">Rating</th><th class="n">${lent ? 'Loan fee' : 'Price tag'}</th></tr>${l.slice(0, n).map(p => { const c = G.club(p.c); return `<tr data-do="player:${p.i}" tabindex="0"><td>${pos(p.pos)}</td><td class="nmc">${esc(p.n)}${G.W.shortlist.includes(p.i) && view() !== 'star' ? ' <span class="tag">Shortlist</span>' : ''}<small>${c ? esc(U.shortName(c)) : 'Free agent'}, ${p.age}</small></td><td class="n hide">${Math.max(p.pot, p.o)}</td><td class="n">${rt(p.o)}</td><td class="n price1">${price(p)}${dear(p) ? '<small>over budget</small>' : ''}</td></tr>`; }).join('')}</table></div>${l.length > n ? '<button class="btn alt wide" data-do="more">Show more</button>' : ''}`;
  }
  const EMPTY = { star: 'Your shortlist is empty. Open a player and add him.', mine: 'None of your players is up for sale. Open one from the squad page to list him.', all: 'Nobody matches. Try a wider search.' };
  function marketRows() {
    const v = view();
    if (v === 'tips') return U.tips();
    const lent = v === 'all' && f('who') === 'loan', l = v === 'star' ? sorted(G.W.players.filter(p => G.W.shortlist.includes(p.i))) : v === 'mine' ? sorted(G.squad(G.W.me).filter(p => p.listed)) : results();
    if (!l.length || typeof l === 'string') return `<p>${l.length ? l : EMPTY[v]}</p>`;
    return `<p class="fine">${lent ? 'These clubs would lend you a player until the summer. You pay a small fee and his wage. ' : ''}${Lang.num(l.length)} ${l.length === 1 ? 'player' : 'players'}</p>${table(l, lent)}`;
  }
  const chosen = () => ['pos', 'lg', 'who', 'max', 'age'].filter(k => String(f(k)) !== FILTERS[k]).length;
  const count = () => chosen() ? `Filters (${chosen()})` : 'Filters';
  function search() {
    const option = k => ([v, t]) => `<option value="${v}" ${String(f(k)) === String(v) ? 'selected' : ''}>${t}</option>`, sel = (k, label, opts) => `<label for="gf-${k}">${label}<select id="gf-${k}" data-in="f_${k}">${opts}</select></label>`;
    const leagues = `${option('lg')(['', 'Everywhere'])}${lands(G.leagues()).map(([, land, keys]) => `<optgroup label="${land}">${keys.map(k => option('lg')([k, LEAGUES[k].name])).join('')}</optgroup>`).join('')}${option('lg')(['OTH', 'Other clubs'])}`;
    return `<div class="find"><input type="search" id="gf-q" data-in="f_q" value="${esc(f('q'))}" placeholder="Player or club" aria-label="Player or club"><button class="btn alt" data-do="filters" aria-expanded="${!!st().fopen}" id="gf-fb">${count()}</button></div>
      <div class="opts filters ${st().fopen ? 'open' : ''}" id="gf-filters">${sel('who', 'Who', WHO.map(option('who')).join(''))}${sel('pos', 'Position', [['', 'Any position'], ...POS.map(p => [p, G.POS_NAME[p]])].map(option('pos')).join(''))}${sel('lg', 'League', leagues)}${sel('max', 'Price', PRICES.map(option('max')).join(''))}${sel('age', 'Age', AGES.map(option('age')).join(''))}${sel('sort', 'Sort by', SORTS.map(option('sort')).join(''))}</div>`;
  }
  screens.market = () => {
    const c = G.club(G.W.me), v = view(), purse = `Budget ${money(c.budget)}, ${money(Math.max(0, M.room()))} a week for wages.`;
    return `<div class="seg tabs slide" role="group" aria-label="Parts of this page">${VIEWS.map(([k, t]) => `<button data-do="view:${k}" aria-pressed="${v === k}">${t}</button>`).join('')}</div>
      <p class="hintline"><b>${S.inWindow() ? 'The window is open.' : 'The window is closed.'}</b> ${S.inWindow() ? purse : 'You can look around and fill your shortlist. It opens in January and in the summer.'}</p>
      ${v === 'tips' ? `<div id="gf-rows">${marketRows()}</div>` : `<section class="panel shop ${v}">${v === 'all' ? search() : ''}<div id="gf-rows">${marketRows()}</div></section>`}`;
  };
  const rows = () => { document.getElementById('gf-rows').innerHTML = marketRows(); };
  for (const k in FILTERS) actions[`f_${k}`] = v => { Object.assign(st(), { [`f${k}`]: v, fn: PAGE }); rows(); document.getElementById('gf-fb').textContent = count(); };
  Object.assign(actions, {
    view(v) { Object.assign(st(), { mk: v, fn: PAGE }); U.show('market', true); },
    more() { st().fn = (st().fn || PAGE) + MORE; rows(); },
    filters(_, el) { st().fopen = st().fopen ? 0 : 1; document.getElementById('gf-filters').classList.toggle('open', !!st().fopen); el.setAttribute('aria-expanded', !!st().fopen); },
  });

  // ---------- club ----------
  const CREDITS = () => `<p class="credits">Unofficial fan-made game. Squads as of ${S.when(new Date(window.GafferData.asOf + 'T12:00'), { day: 'numeric', month: 'long', year: 'numeric' })} from Wikipedia (CC BY-SA 4.0). Birth dates and market values, to June 2026, from the transfermarkt-datasets project (CC0). Ratings, strengths, wages and price tags are estimates made for this game. Crests are invented. Faces are cartoons: a drawn likeness for well-known players, an invented face for the rest.</p>`;
  const PARTS = {
    sum: ['Overview', () => {
      const W = G.W, c = G.club(W.me), l = G.squad(W.me), w = G.wages(W.me) + G.Staff.wages(), at = W.lg[c.lg].tab[c.id].p;
      return `<div class="two even"><div><section class="panel"><h3>Money</h3><dl><div><dt>Transfer budget</dt><dd>${money(c.budget)}</dd></div><div><dt>Squad value</dt><dd>${money(G.sum(l, p => p.v))}</dd></div><div><dt>Players</dt><dd>${l.length} of ${M.MAX_SQUAD} at most</dd></div></dl><p>Wages: <b>${money(w)}</b> of ${money(c.wageCap)} a week</p>${meter(w / c.wageCap * 100, w > c.wageCap ? 'lo' : w > c.wageCap * .94 ? 'md' : '')}</section>
        <section class="panel"><h3>${U.trust()}</h3>${U.gauge()}<p class="fine">They want: <b>${W.target.text.toLowerCase()}</b>.${at ? ` You are ${S.ordinal(S.position(c.id))} now.` : ''} ${W.relaxed ? 'Relaxed career: only dropping out of the leagues of this game costs you the job.' : 'Wins fill this bar, defeats empty it.'}</p></section>${U.requests()}</div>
        <div>${U.aims()}${U.savePanel()}</div></div>${CREDITS()}`;
    }],
    money: ['Money', () => U.purse()],
    deals: ['Contracts', () => {
      const W = G.W, l = G.squad(W.me).filter(p => p.ct <= W.season && p.lp < 0).sort((a, b) => b.o - a.o);
      return `<section class="panel"><h3>Contracts running out</h3><p>${l.length ? 'These players leave for nothing in June. Tap one to offer him a new contract.' : 'Everyone is signed beyond next summer.'}</p>${l.length ? `<div class="scroll"><table>${l.map(p => `<tr data-do="player:${p.i}" tabindex="0"><td>${pos(p.pos)}</td><td class="nmc">${esc(p.n)}<small>${p.age} years old</small></td><td class="n">${money(p.w)}/week</td><td class="n">${rt(p.o)}</td></tr>`).join('')}</table></div>` : ''}</section>${U.options()}${U.loans()}`;
    }],
    build: ['Buildings', () => U.facilities()],
    staff: ['Staff', () => U.staffPage()],
    career: ['Career', () => {
      const W = G.W, k = W.career;
      return `<div class="two even"><div><section class="panel"><h3>Your career</h3><dl class="nums tight"><div><dt>Matches</dt><dd>${k.p}</dd></div><div><dt>Won</dt><dd>${k.w}</dd></div><div><dt>Drawn</dt><dd>${k.d}</dd></div><div><dt>Lost</dt><dd>${k.l}</dd></div></dl>${W.trophies.length ? `<ul class="aims">${W.trophies.map(t => `<li class="ok"><b>${esc(t[0])}</b> ${t[1]}</li>`).join('')}</ul>` : '<p>The trophy cabinet is empty. For now.</p>'}${U.awards()}</section>${U.milestones()}</div>
        <div>${G.Login.place('ranks')}${U.records()}${W.history.length ? `<section class="panel"><h3>Past seasons</h3><div class="scroll"><table>${W.history.map(h => `<tr ${U.statsKnown(h.season, h.club) ? `data-do="statsof:${h.season.slice(0, 4)}" tabindex="0"` : ''}><td>${h.season}</td><td class="nmc">${esc(h.club)}${h.won.length ? `<small>${h.won.join(', ')}</small>` : ''}</td><td class="n">${S.ordinal(h.pos)}</td></tr>`).join('')}</table></div></section>` : ''}</div></div>`;
    }],
  };
  screens.club = () => {
    const cur = Object.hasOwn(PARTS, st().club) ? st().club : 'sum';
    return `<div class="seg tabs slide" role="group" aria-label="Parts of this page">${Object.entries(PARTS).map(([k, [t]]) => `<button data-do="clubtab:${k}" aria-pressed="${k === cur}">${t}</button>`).join('')}</div>${PARTS[cur][1]()}`;
  };
  actions.clubtab = k => { st().club = k; U.show('club'); };
  G.Pages = { leagueTable, place, headline, legend, lands, squadHead, row };
}
