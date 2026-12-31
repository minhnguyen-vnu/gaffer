// Gaffer: all players of the manager in one list. It can be sorted by what matters now and cut down to one part of the team; a phone shows the column it is sorted by.
{
  const G = Gaffer, U = G.UI, { money } = G, { esc, pos, rt, actions } = U, st = () => U.state;
  const ORDER = Object.fromEntries(G.POS.map((p, i) => [p, i])), LINES = [['', 'All'], ['GK', 'Goalkeepers'], ['DEF', 'Defenders'], ['MID', 'Midfielders'], ['ATT', 'Attackers'], ['NEW', 'New this season']];
  const LINE = { GK: 'GK', RB: 'DEF', CB: 'DEF', LB: 'DEF', DM: 'MID', CM: 'MID', AM: 'MID', RW: 'ATT', LW: 'ATT', ST: 'ATT' };
  const mark = p => p.st[0] ? p.st[3] / p.st[0] : 0, soon = p => p.lp < 0 && p.ct <= G.W.season;
  // key: name in the list, name above the column, what to sort by (the greatest first), what stands in the cell
  const COLUMNS = {
    fit: ['Fitness', 'Fitness', p => p.fit, p => U.legs(p)],
    age: ['Age, youngest first', 'Age', p => -p.age, p => p.age],
    pot: ['Potential', 'Potential', p => Math.max(p.pot, p.o), p => Math.round(Math.max(p.pot, p.o))],
    form: ['Form', 'Form', p => p.form, p => p.form.toFixed(1)],
    mor: ['Mood, unhappiest first', 'Mood', p => -p.mor, p => `${Math.round(p.mor)}%`],
    apps: ['Matches', 'Apps', p => p.st[0], p => p.st[0]],
    goals: ['Goals', 'Goals', p => p.st[1], p => p.st[1]],
    mark: ['Average mark', 'Mark', mark, p => mark(p) ? mark(p).toFixed(2) : '–'],
    v: ['Value', 'Value', p => p.v, p => money(p.v)],
    w: ['Wage', 'Wage', p => p.w || 0, p => money(p.w || 0)],
    ct: ['Contract, first to end', 'Contract', p => -p.ct, p => `<span class="${soon(p) ? 'late' : ''}">${p.ct + 1}</span>`],
  };
  const SORTS = [['pos', 'Position'], ['o', 'Rating'], ...Object.entries(COLUMNS).map(([k, [t]]) => [k, t])];
  const sort = () => SORTS.some(([k]) => k === st().rsort) ? st().rsort : 'pos', line = () => LINES.some(([k]) => k === st().rline) ? st().rline : '';
  const tag = p => p.inj ? ` <span class="tag bad">${U.many(p.inj, 'week')}</span>` : p.ban ? ' <span class="tag bad">Banned</span>' : p.listed ? ' <span class="tag">For sale</span>' : p.lp >= 0 ? ' <span class="tag">Loan</span>' : G.Squads.fresh(p) ? ' <span class="tag">New</span>' : '';

  function table() {
    const capt = G.Captain.chosen(), by = sort(), only = line(), xi = new Set(G.club(G.W.me).xi || []), shown = COLUMNS[by] ? by : 'fit', keys = Object.keys(COLUMNS), value = COLUMNS[by]?.[2] || (p => p.o);
    const list = G.squad(G.W.me).filter(p => !only || (only === 'NEW' ? G.Squads.fresh(p) : LINE[p.pos] === only)).sort((a, b) => by === 'pos' ? ORDER[a.pos] - ORDER[b.pos] || b.o - a.o : value(b) - value(a) || b.o - a.o);
    const head = (k, t, cls = '') => `<th class="n ${cls} ${k === by ? 'by' : ''}"><button data-do="rsort:${k}">${t}</button></th>`;
    const row = p => `<tr data-do="player:${p.i}" tabindex="0"><td>${pos(p.pos)}<small class="no">${G.Captain.of(p)}</small></td><td class="nmc">${xi.has(p.i) ? '<i class="on11" role="img" aria-label="In the team"></i>' : ''}${esc(p.n)}${p === capt ? ' <span class="tag" role="img" aria-label="Captain">C</span>' : ''}${tag(p)}</td><td class="n">${rt(p.o)}${U.growth(p)}</td>${keys.map(k => `<td class="n ${k === 'fit' ? 'fitm' : ''} ${k === shown ? '' : 'hide'}">${COLUMNS[k][3](p)}</td>`).join('')}</tr>`;
    return `<div class="scroll"><table class="mans"><tr><th></th><th>Player</th>${head('o', 'Rating')}${keys.map(k => head(k, COLUMNS[k][1], k === shown ? '' : 'hide')).join('')}</tr>${list.map(row).join('')}</table></div>${list.length ? '' : `<p>${only === 'NEW' ? 'Nobody has come this season.' : 'Nobody plays there.'}</p>`}`;
  }
  /** `more` stands beside the two choices. */
  function page(more) {
    const l = G.squad(G.W.me), select = (k, label, opts, cur) => `<label for="gf-${k}">${label}<select id="gf-${k}" data-in="${k}">${opts.map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    return `<section class="panel"><div class="opts three">${select('rline', 'Show', LINES, line())}${select('rsort', 'Sort by', SORTS, sort())}${more}</div>${table()}
      <p class="fine">${U.many(l.length, 'player')}, ${G.sum(l, p => p.age / l.length).toFixed(1)} years old on average. <i class="on11"></i> in the team.</p></section>`;
  }
  const set = (k, v) => { st()[k] = v; U.show('squad', true); };
  Object.assign(actions, { rsort(v) { set('rsort', v); }, rline(v) { set('rline', v); } });
  Object.assign(U, { roster: page });
}
