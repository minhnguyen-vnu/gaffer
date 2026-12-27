// Gaffer: the competitions. League tables, the European tables with their map, and the domestic cups. The manager's own competitions come first.
{
  const G = Gaffer, U = G.UI, S = G.Season, { LEAGUES } = G, { esc, crest, screens, actions } = U, st = () => U.state;
  const NAMES = Object.fromEntries([...Object.entries(LEAGUES).map(([k, L]) => [k, L.name]), ['ucl', S.EU.ucl], ['uel', S.EU.uel], ...Object.entries(LEAGUES).map(([k, L]) => [`c${k}`, L.cup])]);

  /** What a manager looks at first: his league, the Champions League, his other cups. */
  function own() {
    const W = G.W, lg = G.club(W.me).lg;
    return [lg, 'ucl', W.eu.uel.teams.includes(W.me) && 'uel', `c${lg}`].filter(k => NAMES[k]);
  }
  function league(cur) {
    const done = G.W.lg[cur].rounds.filter(r => r[0].length > 2).at(-1);
    return `<div class="two"><div>${G.Pages.leagueTable(cur)}</div><div>${U.leaders('Top scorers', cur, 'g', 6)}${U.leaders('Most assists', cur, 'a', 6)}${done ? `<div class="panel"><h3>Latest results</h3><ul class="res" style="columns:1">${done.map(f => `<li><span>${esc(G.club(f[0]).n)}</span><b>${f[2]}-${f[3]}</b><span>${esc(G.club(f[1]).n)}</span></li>`).join('')}</ul></div>` : ''}</div></div>`;
  }
  const phase = E => S.sorted(E.tab).map((id, i) => { const t = E.tab[id], d = t.f - t.a; return `<tr class="${id === G.W.me ? 'me' : ''}" data-do="clubsheet:${id}"><td class="n ${i < 8 ? 'z1' : i < 24 ? 'z2' : ''}">${i + 1}</td><td>${crest(G.club(id), 18)}${esc(G.club(id).n)}</td><td class="n">${t.p}</td><td class="n">${d > 0 ? '+' : ''}${d}</td><td class="n"><b>${t.pts}</b></td></tr>`; }).join('');
  function europe(cur) {
    const E = G.W.eu[cur], view = st().euview || (E.ko.length ? 'map' : 'table'), seg = `<div class="seg" role="group" aria-label="What to show">${[['map', 'Knockout map'], ['table', 'League table']].map(([k, t]) => `<button data-do="euview:${k}" aria-pressed="${k === view}">${t}</button>`).join('')}</div>`;
    if (view === 'map') return `${seg}${U.cupMap(cur)}<div class="boards" style="margin-top:22px">${U.leaders('Top scorers', cur, 'g', 5)}${U.leaders('Most assists', cur, 'a', 5)}</div>`;
    return `${seg}<div class="two"><div class="scroll"><table><tr><th class="n">#</th><th>Club</th><th class="n">P</th><th class="n">GD</th><th class="n">Pts</th></tr>${phase(E)}</table><p class="key"><span><i style="background:#1746d1"></i>Straight to the round of 16</span><span><i style="background:#e89b00"></i>Play-off</span></p></div><div>${U.leaders('Top scorers', cur, 'g', 5)}${U.leaders('Most assists', cur, 'a', 5)}</div></div>`;
  }
  function page() {
    const mine = own(), cur = st().comp || mine[0], road = G.W.lg[cur] ? null : G.Cups.road(cur), other = Object.keys(NAMES).filter(k => !mine.includes(k));
    return `<div class="viewrow slide"><div class="seg" role="group" aria-label="Competition">${mine.map(k => `<button data-do="comp:${k}" aria-pressed="${k === cur}">${NAMES[k]}</button>`).join('')}</div><label for="gf-comp" class="pick"><span class="sr">Other competitions</span><select id="gf-comp" data-in="comp"><option value="">Other competitions</option>${other.map(k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${NAMES[k]}</option>`).join('')}</select></label></div>
      ${mine.includes(cur) ? '' : `<h2 class="comph">${esc(NAMES[cur])}</h2>`}${road ? `<p class="hintline"><b>${road.state === 'won' ? 'Champions!' : road.state === 'out' ? 'You are out.' : 'You:'}</b> ${esc(road.text)}</p>` : ''}${G.W.lg[cur] ? league(cur) : G.W.eu[cur] ? europe(cur) : U.cupMap(cur)}`;
  }
  screens.comps = page;
  Object.assign(actions, {
    comp(v) { if (!v) return; st().comp = v; st().euview = null; st().mapFrom = null; U.show('comps', true); },
    euview(k) { st().euview = k; U.show('comps', true); },
    /** From the home page straight to the map of one cup. */
    cup(k) { Object.assign(st(), { comp: k, compview: 'tables', euview: G.W.eu[k]?.ko.length ? 'map' : null, mapFrom: null }); U.show('comps'); },
  });
}
