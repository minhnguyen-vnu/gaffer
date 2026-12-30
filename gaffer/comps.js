// Gaffer: the competitions. One list to choose from, and for each one its table or its map, the manager's matches and the best players.
{
  const G = Gaffer, U = G.UI, S = G.Season, { LEAGUES } = G, { esc, screens, actions } = U, st = () => U.state;
  const EIGHT = 8, PLAYOFF = 24, SHORT = 5;
  const nameOf = k => S.EU[k] || LEAGUES[k]?.name || LEAGUES[k.slice(1)]?.cup;
  const all = () => [...G.leagues(), ...G.leagues().filter(k => LEAGUES[k].cup).map(k => `c${k}`), 'ucl', 'uel'];

  /** What a manager looks at first: his league, his cup, and Europe when he plays there. */
  function own() {
    const W = G.W, me = G.club(W.me);
    return [me.lg, ...['ucl', 'uel'].filter(k => W.eu[k].teams.includes(W.me)), G.Cups.road(`c${me.ctry}`) && `c${me.ctry}`].filter(k => all().includes(k)); // a reserve side plays in no cup
  }
  const current = () => all().includes(st().comp) ? st().comp : own()[0];
  /** All competitions in one list: the manager's own first, then Europe, then country by country. */
  function chooser(cur) {
    const mine = own(), rest = all().filter(k => !mine.includes(k)), option = k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(nameOf(k))}</option>`, group = (label, keys) => keys.length ? `<optgroup label="${label}">${keys.map(option).join('')}</optgroup>` : '';
    return `<label for="gf-comp"><span class="sr">Competition</span><select id="gf-comp" class="big" data-in="comp">${group('Yours', mine)}${group('Europe', rest.filter(k => S.EU[k]))}${G.Pages.lands(G.leagues()).map(([c, land, keys]) => group(land, [...keys, `c${c}`].filter(k => rest.includes(k)))).join('')}</select></label>`;
  }

  // ---------- one competition ----------
  function league(cur) {
    const done = G.W.lg[cur].rounds.filter(r => r[0]?.length > 2).at(-1);
    return `<div class="two"><section class="panel">${G.Pages.leagueTable(cur)}</section><div>${done ? `<section class="panel"><h3>Latest results</h3><ul class="res">${done.map(f => `<li><span>${esc(U.shortName(G.club(f[0])))}</span><b>${f[2]}-${f[3]}</b><span>${esc(U.shortName(G.club(f[1])))}</span></li>`).join('')}</ul></section>` : ''}<div class="onlypc">${U.leaders('Top scorers', cur, 'g', SHORT)}</div></div></div>`;
  }
  function europe(cur) {
    const { tab } = G.W.eu[cur], P = G.Pages;
    return `<div class="two"><section class="panel"><div class="scroll"><table class="league">${P.headline('')}${S.sorted(tab).map((id, i) => P.place(id, i, i < EIGHT ? 'zu' : i < PLAYOFF ? 'ze' : '', tab[id])).join('')}</table></div>${P.legend([['zu', 'Straight to the round of 16'], ['ze', 'Play-off']])}</section><div class="onlypc">${U.leaders('Top scorers', cur, 'g', SHORT)}${U.leaders('Most assists', cur, 'a', SHORT)}</div></div>`;
  }
  /** Where the manager's club stands in a cup, in one line. */
  function road(cur) {
    const r = G.W.lg[cur] ? null : G.Cups.road(cur);
    return r ? `<p class="hintline"><b>${r.state === 'won' ? 'Champions!' : r.state === 'out' ? 'You are out.' : 'You:'}</b> ${esc(r.text)}</p>` : '';
  }
  screens.comps = () => {
    const cur = current(), E = G.W.eu[cur], view = ['fixtures', 'players'].includes(st().compview) || (st().compview === 'rounds' && (E || G.W.lg[cur])) ? st().compview : E ? st().euview || (E.ko.length ? 'map' : 'table') : 'tables';
    const tabs = [...(E ? [['euview:table', 'table', 'League table'], ['euview:map', 'map', 'Knockout map']] : [['compview:tables', 'tables', G.W.lg[cur] ? 'Table' : 'Knockout map']]), ...(E || G.W.lg[cur] ? [['compview:rounds', 'rounds', 'Matchdays']] : []), ['compview:fixtures', 'fixtures', 'My matches'], ['compview:players', 'players', 'Best players']];
    const body = { fixtures: U.fixtures, rounds: () => U.rounds(cur), players: () => U.scorers(cur), table: () => road(cur) + europe(cur), map: () => road(cur) + U.cupMap(cur), tables: () => G.W.lg[cur] ? league(cur) : road(cur) + U.cupMap(cur) }[view];
    return `<div class="panel choose">${chooser(cur)}<div class="seg slide" role="group" aria-label="What to show">${tabs.map(([act, k, t]) => `<button data-do="${act}" aria-pressed="${k === view}">${t}</button>`).join('')}</div></div>${body()}`;
  };
  Object.assign(actions, {
    comp(v) { Object.assign(st(), { comp: v, euview: null, mapFrom: null, matchday: null }); U.show('comps', true); },
    compview(k) { st().compview = k; U.show('comps', true); },
    euview(k) { Object.assign(st(), { compview: 'tables', euview: k }); U.show('comps', true); },
    /** From the home page straight to the map of one cup. */
    cup(k) { Object.assign(st(), { comp: k, compview: 'tables', euview: G.W.eu[k]?.ko.length ? 'map' : null, mapFrom: null }); U.show('comps'); },
  });
  Object.assign(U, { compName: nameOf });
}
