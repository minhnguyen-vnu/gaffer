// Gaffer: numbers on the page. The career of a player season by season, and the table of the whole team for every season.
{
  const G = Gaffer, U = G.UI, S = G.Season, A = G.Annals, { LEAGUES, POS } = G, { esc, pos, actions } = U;
  const NONE = '–', LAST = 6, GOOD = 7, POOR = 6.2, st = () => U.state;
  const show = v => v ?? NONE, mark = (sum, m) => m && sum !== null ? (sum / m).toFixed(2) : NONE;
  const label = (s, to = s) => to > s ? `${S.seasonName(s)} – ${S.seasonName(to)}` : S.seasonName(s);
  /** The name of a competition as the manager's club plays it this season. */
  const compName = k => { const W = G.W, lg = G.club(W.me).lg; return k === 'L' ? LEAGUES[lg]?.name || 'League' : k === 'C' ? LEAGUES[G.club(W.me).ctry]?.cup || 'Cup' : S.EU[W.eu.uel?.teams.includes(W.me) ? 'uel' : 'ucl']; };

  // ---------- one player ----------
  /** `season` may be empty: then the words take the place of both columns. */
  const line = (season, where, v, cls = '') => `<tr class="${cls}">${season ? `<td>${season}</td><td>${where}</td>` : `<td colspan="2">${where}</td>`}${v.map(x => `<td class="n">${x}</td>`).join('')}</tr>`;
  /** This season: one line for every club, and for the manager's own men one for every competition. */
  function present(p) {
    const legs = A.legs(p), list = legs.some(l => l[0] === p.c) ? legs : [...legs, [p.c, 0, 0, 0, 0]], own = p.c === G.W.me && A.years()[0].men[p.i]?.[2];
    return list.map(([c, m, g, a, r]) => {
      const kept = own && c === G.W.me ? A.COMPS.filter(k => own[k]) : [], parts = G.sum(kept, k => own[k][A.PLAYED]) === m ? kept : []; // only when the lines add up
      return line(label(G.W.season), c >= 0 ? esc(U.shortName(G.club(c))) : c === -1 && p.c >= 0 ? 'Another club' : 'No club', [m, g, a, mark(r, m)], 'now') + (parts.length > 1 ? parts.map(k => { const v = own[k]; return line('', compName(k), [v[A.PLAYED], v[A.GOALS], v[A.ASSISTS], mark(v[A.MARKS], v[A.PLAYED])], 'part'); }).join('') : '');
    }).join('');
  }
  /** Seasons that were played before the game kept them. Boys from the academy were not there yet. */
  function missing(p, done) {
    const out = [];
    if (p.dob) for (let s = A.book().from - 1; s >= A.FIRST_YEAR; s--) if (!done.some(x => s >= x.s && s <= x.to)) out.push(s);
    return out;
  }
  function career(p) {
    const done = A.past(p), gaps = missing(p, done), legs = A.legs(p);
    const older = [...done.map(x => [x.s, line(label(x.s, x.to), x.c >= 0 ? esc(U.shortName(G.club(x.c))) : 'Another club', [x.m, x.g, x.a, x.r === null ? NONE : x.r.toFixed(2)])]), ...gaps.map(s => [s, `<tr class="gap"><td>${label(s)}</td><td colspan="5">Not kept back then</td></tr>`])].sort((a, b) => b[0] - a[0]).map(x => x[1]).join('');
    const all = [...legs.map(([, m, g, a, r]) => ({ m, g, a, r: r / m })), ...done], marked = all.filter(x => x.r !== null), sum = (l, f) => G.sum(l, f);
    const total = all.length > 1 ? line('', 'Together in this game', [sum(all, x => x.m), sum(all, x => x.g), sum(all, x => x.a), mark(sum(marked, x => x.r * x.m), sum(marked, x => x.m))], 'sum') : '';
    const real = p.ls ? line(label(A.FIRST_YEAR - 1), 'In real life', [...p.ls.slice(0, 3), NONE], 'real') : '';
    return `<div class="scroll"><table class="career"><tr><th>Season</th><th>Club</th><th class="n">Apps</th><th class="n">Goals</th><th class="n">Assists</th><th class="n">Mark</th></tr>${present(p)}${older}${total}${real}</table></div>${p.c === G.W.me ? lately(p) : ''}`;
  }
  /** His last matches for the manager, newest first. */
  function lately(p) {
    const W = G.W, l = S.schedule().filter(m => m.s && U.story(m.step)?.r.some(x => x[0] === p.i)).slice(-LAST).reverse();
    if (!l.length) return '';
    return `<h4 class="sub">His last matches</h4><div class="lately">${l.map(m => {
      const [, , r, g, a] = U.story(m.step).r.find(x => x[0] === p.i), did = [g && U.many(g, 'goal'), a && U.many(a, 'assist')].filter(Boolean).join(', ');
      return `<button data-do="report:${m.step}"><b class="${r >= GOOD ? 'hi' : r < POOR ? 'lo' : ''}">${r.toFixed(1)}</b><span>${esc(U.shortName(G.club(m.h === W.me ? m.a : m.h)))}</span>${did ? `<small>${did}</small>` : ''}</button>`;
    }).join('')}</div>`;
  }

  // ---------- the whole team ----------
  const COLUMNS = [[A.PLAYED, 'Apps'], [A.GOALS, 'Goals'], [A.ASSISTS, 'Assists'], [A.MARKS, 'Mark'], [A.BEST, 'Best'], [A.CLEAN, 'Clean sheets'], [A.YELLOW, 'Yellow'], [A.RED, 'Red']], NAME = -1, PRAISED = [A.GOALS, A.ASSISTS, A.MARKS, A.BEST, A.CLEAN], REGULAR = .4;
  const ORDER = Object.fromEntries(POS.map((p, i) => [p, i]));
  /** What the page shows: the years, the competition and the column it is sorted by. */
  function choice() {
    const years = A.years(), s = st(), all = s.sy === 'all' && years.length > 1, at = years[+s.sy] ? +s.sy : 0, list = all ? years : [years[at]];
    return { years, list, all, at, now: !all && at === 0, comp: list.length === 1 && list[0].old ? A.WHOLE : s.sc || A.WHOLE, by: s.so ?? A.GOALS };
  }
  /** What a column shows for a player. Only goalkeepers have clean sheets. */
  const value = (x, c) => c === A.MARKS ? x.rated ? x.v[c] / x.rated : null : c === A.CLEAN && x.pos !== 'GK' ? null : x.v[c];
  function rows({ list, comp, by }) {
    const got = A.lines(list, comp), idle = [...new Map(list.flatMap(A.men).filter(m => !got.some(x => x.id === m.id)).map(m => [m.id, { ...m, v: Array(8).fill(0), rated: 0 }])).values()]; // nobody of the team is missing, played or not
    const place = x => ORDER[x.pos] ?? POS.length, size = x => value(x, by) ?? -1;
    return [...got, ...idle].sort((a, b) => (by === NAME ? place(a) - place(b) : size(b) - size(a)) || b.v[A.GOALS] - a.v[A.GOALS] || b.v[A.PLAYED] - a.v[A.PLAYED] || a.n.localeCompare(b.n));
  }
  function table(q) {
    const l = rows(q), often = Math.max(0, ...l.map(x => x.v[A.PLAYED])) * REGULAR, regular = l.filter(x => x.v[A.PLAYED] >= often);
    const best = COLUMNS.map(([c]) => PRAISED.includes(c) ? Math.max(0, ...regular.map(x => value(x, c) ?? 0)) : null); // a mark from one lucky match does not count
    const head = (c, t, cls) => `<th class="${cls}" aria-sort="${q.by === c ? c === NAME ? 'ascending' : 'descending' : 'none'}"><button data-do="statsort:${c}">${t}</button></th>`;
    const cell = (x, [c], i) => { const v = value(x, c), text = v === null || (c === A.MARKS && !v) ? NONE : c === A.MARKS ? v.toFixed(2) : v; return `<td class="n ${v && v === best[i] && x.v[A.PLAYED] >= often ? 'lead' : ''}">${text}</td>`; };
    return `<div class="scroll"><table class="stats"><tr>${head(NAME, 'Player', '')}${COLUMNS.map(([c, t]) => head(c, t, 'n')).join('')}</tr>${l.map(x => {
      const p = G.player(x.id), away = p && p.c !== G.W.me, where = !p ? 'Has stopped playing' : away ? p.c >= 0 ? `Now at ${esc(U.shortName(G.club(p.c)))}` : 'Has no club now' : '';
      return `<tr ${p ? `data-do="player:${x.id}" tabindex="0"` : ''}><td><span>${x.pos ? pos(x.pos) : ''}<span>${esc(x.n)}${where ? `<small>${where}</small>` : ''}</span></span></td>${COLUMNS.map((c, i) => cell(x, c, i)).join('')}</tr>`;
    }).join('')}</table></div>`;
  }
  /** How the team did in these years, in one row of numbers. */
  function summary({ list, comp }) {
    const [p, w, d, l, f, a] = A.record(list, comp), y = list[0], end = list.length === 1 && G.W.history.find(h => h.season === S.seasonName(y.s) && h.club === y.n && !y.to);
    return `<dl class="nums">${[['Matches', p], ['Won', w], ['Drawn', d], ['Lost', l], ['Goals scored', f], ['Goals conceded', a]].map(([t, v]) => `<div><dt>${t}</dt><dd>${show(v)}</dd></div>`).join('')}</dl>${end ? `<p>${esc(end.league)}: ${S.ordinal(end.pos)} place.${end.won.length ? ` Won: ${end.won.map(esc).join(', ')}.` : ''}</p>` : ''}`;
  }
  function notes({ list, comp }) {
    const out = ['Tap a column to sort by it. "Best" counts the matches in which he had the highest mark of your team.'];
    const old = list.find(y => y.old), totals = y => Object.values(y.men).map(m => m[2][A.WHOLE]).filter(Boolean);
    if (old) out.push(`For ${label(old.s, old.to)} only matches, goals and assists were kept${totals(old).some(v => v[A.MARKS] !== null) ? ', and the marks of a few players' : ''}.`);
    if (list.some(y => !y.old && totals(y).length)) out.push('What the players did before this update is only counted under "All matches".');
    if (list.some(y => y.cards) && comp !== 'L') out.push('Yellow cards in cup matches are counted from this update on.');
    return `<p class="fine">${out.join(' ')}</p>`;
  }
  function page() {
    const q = choice(), pick = (id, title, opts, cur, off) => `<label for="gf-${id}">${title}<select id="gf-${id}" data-in="${id}" ${off ? 'disabled' : ''}>${opts.map(([v, t]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    const seasons = [...q.years.map((y, i) => [i, `${label(y.s, y.to)}${i ? '' : ' (now)'}`]), ...(q.years.length > 1 ? [['all', 'All seasons together']] : [])];
    return `<div class="opts short">${pick('statyear', 'Season', seasons, q.all ? 'all' : q.at)}${pick('statcomp', 'Competition', [[A.WHOLE, 'All matches'], ['L', 'League'], ['C', 'National cup'], ['E', 'Europe']], q.comp, q.list.length === 1 && q.list[0].old)}</div>${summary(q)}${table(q)}${notes(q)}`;
  }
  const again = () => U.show('squad', true);
  /** The page of numbers for one season, from anywhere in the game. */
  function open(season) { U.closeSheet(); const i = season === undefined ? 0 : A.years().findIndex(y => +season >= y.s && +season <= (y.to || y.s)); Object.assign(st(), { sq: 'stats', sel: null, sy: Math.max(0, i), sc: null }); U.show('squad'); }
  /** Is there a page for the season with this name, "2026/27", at this club? */
  const known = (season, club) => A.years().some(y => y.n === club && +season.slice(0, 4) >= y.s && +season.slice(0, 4) <= (y.to || y.s));
  Object.assign(actions, {
    statsof: open,
    statyear(v) { st().sy = v; again(); },
    statcomp(v) { st().sc = v; again(); },
    statsort(c) { st().so = +c; again(); U.root.querySelector(`[data-do="statsort:${c}"]`)?.focus({ preventScroll: true }); },
  });
  Object.assign(U, { career, teamStats: page, statsKnown: known });
}
