// Gaffer: the map of a cup. Every round is a column, every tie leads to the next one, and the manager's own road is marked.
{
  const G = Gaffer, U = G.UI, S = G.Season, C = G.Cups, { esc, crest, actions } = U;
  const day = d => S.when(d, { day: 'numeric', month: 'short' }), PHONE = '(max-width:700px)';
  const SHORT = { 'Manchester City': 'Man City', 'Manchester United': 'Man United', 'New York City': 'New York', 'Nottingham Forest': "Nott'm Forest", 'Crystal Palace': 'Palace', 'West Ham United': 'West Ham', 'Paris Saint-Germain': 'Paris SG', 'Atlético Madrid': 'Atlético', 'Athletic Bilbao': 'Athletic', 'Bayern Munich': 'Bayern', 'Borussia Dortmund': 'Dortmund', 'Bayer Leverkusen': 'Leverkusen', 'Werder Bremen': 'Bremen', 'Holstein Kiel': 'Kiel', 'Greuther Fürth': 'Fürth', 'Dynamo Dresden': 'Dresden', 'Hertha Berlin': 'Hertha', 'Deportivo La Coruña': 'Deportivo', 'Racing Santander': 'Racing', 'Rayo Vallecano': 'Rayo', 'Sporting Gijón': 'Gijón', 'Hellas Verona': 'Verona', "Hapoel Be'er Sheva": "Be'er Sheva", 'NEC Nijmegen': 'NEC', 'Red Star Belgrade': 'Red Star', 'Shakhtar Donetsk': 'Shakhtar', 'Slovan Bratislava': 'Slovan', Middlesbrough: 'Boro', Kaiserslautern: "K'lautern" };
  /** A club name that fits into a small box. */
  const short = c => SHORT[c.n] || c.n.replace(/^Eintracht /, '').replace(/ (United|City|Town|County)$/, '');
  const mine = t => t.a === G.W.me || t.b === G.W.me;

  // ---------- one tie ----------
  /** One line of a tie: the club with its goals, or where it will come from. */
  function side(t, k, r) {
    const id = t[k], i = k === 'a' ? 0 : 1, s = C.score(t);
    if (id == null) {
      const from = t.from && (t.from.length > 1 ? t.from[i] : t.from[0]), both = from && from.a != null && from.b != null;
      return both ? `<span class="tm no">${esc(short(G.club(from.a)))} or ${esc(short(G.club(from.b)))}</span>` : k === 'a' ? `<span class="tm no">${t.from ? 'Not known yet' : 'Not drawn yet'}</span>` : '';
    }
    const c = G.club(id), cls = t.w == null ? '' : t.w === id ? 'won' : 'lost';
    return `<span class="tm ${cls}">${crest(c, 18)}<b>${esc(short(c))}</b>${s ? `<i>${s[i]}${t.pens ? `<small>(${t.pens[i]})</small>` : ''}</i>` : ''}</span>`;
  }
  const spoken = t => { const s = C.score(t), n = id => id == null ? 'not known yet' : G.club(id).n; return esc(`${n(t.a)}${s ? ` ${s[0]}` : ''}, ${n(t.b)}${s ? ` ${s[1]}` : ''}`); };
  const box = (t, m, r, i) => { const inner = side(t, 'a', r) + side(t, 'b', r), known = t.a != null && t.b != null; return `<div class="bx ${mine(t) ? 'mine' : ''}">${known ? `<button class="tie" data-do="tie:${m.key}:${r}:${i}" aria-label="${spoken(t)}">${inner}</button>` : `<div class="tie">${inner}</div>`}</div>`; };

  // ---------- the map ----------
  /** The round the map starts with on a small screen: the one that is being played, or the last before the final. */
  const present = m => Math.min(3, Math.max(m.first, m.win != null ? 0 : m.drawn - 1));
  function map(key) {
    const m = C.tree(key), st = U.state, small = matchMedia(PHONE).matches;
    if (!m) return `<div class="panel"><h3>The map to the final</h3><p>It appears after the first matchday. Eight matches each: the top eight go straight to the round of 16, places 9 to 24 meet in a play-off, and the rest are out.</p></div>`;
    const from = !small ? m.first : st.mapFrom?.key === key ? st.mapFrom.r : present(m);
    const head = `<div class="seg small rounds slide" role="group" aria-label="First round to show">${m.names.slice(0, 4).map((n, r) => r < m.first ? '' : `<button data-do="mapfrom:${key}:${r}" aria-pressed="${r === from}">${n}</button>`).join('')}</div>`;
    const cols = m.cols.map((c, r) => r < from ? '' : `<section class="col ${m.cols[r + 1]?.length === c.length ? 'straight' : ''}"><h4>${m.names[r]}<small>${m.dates[r].map(day).join(' and ')}</small></h4><div class="ties">${c.map((t, i) => box(t, m, r, i)).join('')}</div></section>`).join('');
    const cup = m.win == null ? '' : `<div class="msg champ">${crest(G.club(m.win), 40)}<b>${esc(G.club(m.win).n)} won the ${m.name}</b></div>`;
    return `${cup}${m.guess ? '<p class="hintline"><b>If the league phase ended today,</b> this would be the road to the final. The table still changes it.</p>' : ''}${head}<div class="map ${m.guess ? 'guess' : ''}" tabindex="0" role="group" aria-label="${m.name}, knockout map">${cols}</div>
      <p class="key">${m.cols.some(c => c.some(mine)) ? '<span><i style="background:#ffe08a;box-shadow:inset 0 0 0 2px #14213d"></i>Your club</span>' : ''}<span>${m.guess ? 'Nothing is drawn yet.' : m.europe ? 'Two matches per tie, goals added up. The final is one match.' : 'One match per tie. Every round is drawn after the one before.'} Tap a tie to see its matches.</span></p>`;
  }
  /** The matches of one tie, with dates. */
  function open(v) {
    const [key, r, i] = v.split(':'), m = C.tree(key), t = m?.cols[+r]?.[+i];
    if (!t || t.a == null || t.b == null) return;
    const A = G.club(t.a), B = G.club(t.b), d = m.dates[+r], two = m.europe && +r < 4, line = (h, a, s, when) => `<li><span>${esc(h.n)}</span><b>${s ? `${s[0]}-${s[1]}` : 'v'}</b><span>${esc(a.n)}</span><small>${two ? (h === A ? 'First match, ' : 'Second match, ') : ''}${S.when(when, { weekday: 'long', day: 'numeric', month: 'long' })}</small></li>`;
    const s = C.score(t), w = t.w != null && G.club(t.w), done = w && `${w.n} ${+r === 4 ? 'win the final' : 'go through'}${t.pens ? `, ${Math.max(...t.pens)}-${Math.min(...t.pens)} on penalties` : two ? `, ${Math.max(...s)}-${Math.min(...s)} in total` : ''}.`;
    U.sheet(`<h2 style="padding-inline-end:46px">${m.names[+r]}</h2><p>${m.name}</p><div class="duel">${[A, B].map(c => `<button data-do="clubsheet:${c.id}">${crest(c, 56)}<b>${esc(c.n)}</b><small>Team rating ${Math.round(c.rep)}</small></button>`).join('')}</div>
      ${m.guess ? '<p>This tie is only a guess from the present table.</p>' : `<ul class="legsl">${two ? line(A, B, t.l1, d[0]) + line(B, A, t.l2 && [t.l2[1], t.l2[0]], d[1]) : line(A, B, t.s || t.l1, d[0])}</ul>`}${done ? `<p><b>${esc(done)}</b></p>` : ''}`, true);
  }

  // ---------- the manager's cups, for the home page ----------
  const cups = () => ['ucl', 'uel', `c${G.club(G.W.me).ctry}`].filter(k => G.W.eu[k] || G.W.cup[k.slice(1)]).map(k => [k, C.road(k)]).filter(x => x[1]);
  function panel() {
    const l = cups();
    return l.length ? `<div class="panel"><h3>Your cups</h3><div class="cups">${l.map(([k, r]) => `<button data-do="cup:${k}" class="${r.state}"><b>${r.name}</b><span>${esc(r.text)}</span></button>`).join('')}</div></div>` : '';
  }
  Object.assign(actions, {
    tie: open,
    mapfrom(v) { const [key, r] = v.split(':'); U.state.mapFrom = { key, r: +r }; U.show('comps', true); },
  });
  // A phone that is turned gets the map that fits.
  matchMedia(PHONE).addEventListener('change', () => { if (U.root?.querySelector('.map') && !U.root.querySelector('.sheet')) U.show('comps', true); });
  Object.assign(U, { cupMap: map, cupsPanel: panel, shortName: short });
}
