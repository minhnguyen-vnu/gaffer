// Gaffer: the trophy cabinet on the club page, requests to the board, and the team of the season.
{
  const G = Gaffer, U = G.UI, H = G.Honours, C = G.Club, { money } = G, { esc, actions, crest } = U;

  // ---------- the club page ----------
  function awards() {
    const l = H.awards();
    return l.length ? `<h4 class="sub">Awards</h4><ul class="aims">${l.slice(0, H.BEST).map(([t, d]) => `<li class="ok"><b>${esc(t)}</b>, ${esc(d)}</li>`).join('')}</ul>${l.length > H.BEST ? `<p><small>And ${l.length - H.BEST} more.</small></p>` : ''}` : '';
  }
  function records() {
    const b = H.book(), list = (k, one) => H.leaders(k).map(m => `<li><span>${esc(m[0])}</span><b>${U.many(m[k], one, one === 'match' ? 'matches' : undefined)}</b></li>`).join('');
    if (!Object.keys(b.men).length) return '';
    return `<section class="panel"><h3>Your records</h3><dl><div><dt>Longest run without defeat</dt><dd>${U.many(b.best, 'match', 'matches')}</dd></div>${Array.isArray(b.win) ? `<div><dt>Biggest win</dt><dd>${esc(`${b.win[0]}-${b.win[1]}`)} against ${esc(b.win[2])}</dd></div>` : ''}${Array.isArray(b.buy) && b.buy[1] > 1 ? `<div><dt>Dearest signing</dt><dd>${esc(b.buy[0])}, ${money(+b.buy[1] || 0)}</dd></div>` : ''}</dl>
      <div class="bests"><div><h4 class="sub">Most goals for you</h4><ul class="best">${list(2, 'goal') || '<li>Nobody yet</li>'}</ul></div><div><h4 class="sub">Most matches for you</h4><ul class="best">${list(1, 'match')}</ul></div></div></section>`;
  }
  /** The countries he has led in the summers. */
  function coached() {
    const l = G.Selector.led(), N = G.Nations;
    return l.length ? `<section class="panel"><h3>National teams you led</h3><ul class="best">${l.map(([y, cup, k, far]) => `<li><span><span>${N.name(k)}</span>, <span>${N.CUPS[cup].n} ${y}</span></span><b>${far === 6 ? 'Champions!' : N.REACH[far]}</b></li>`).join('')}</ul></section>` : '';
  }
  /** What can be asked of the board, with the chance in words. */
  function requests() {
    const left = C.waits(), W = G.W, l = C.wishes(), cash = l.some(k => k !== 'time');
    const chance = W.conf >= 65 ? 'They are pleased with you, so they will probably say yes.' : W.conf >= 40 ? 'They might say yes.' : 'They are not pleased with you, so they will probably say no.';
    const body = left ? `<p>You asked them not long ago. They will listen again in ${U.many(left, 'round')}.</p>` : !l.length ? '<p>They have given you all they can this season.</p>'
      : `${cash ? `<p>Money and wages: ${chance.charAt(0).toLowerCase()}${chance.slice(1)} Asking costs a little of their trust.</p>` : ''}${l.includes('time') ? '<p>Your job is in danger. Once a season they will give you more time.</p>' : ''}<div class="btns">${l.map(k => `<button class="btn alt" data-do="askboard:${k}">${C.ASKS[k]}</button>`).join('')}</div>`;
    return `<section class="panel"><h3>Ask the board</h3>${body}</section>`;
  }

  // ---------- milestones ----------
  const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.500l4 4L16 6"/></svg>';
  const stone = m => { const S = G.Season, when = m.at && m.at[0] ? `<small>${m.at[0]}/${String((m.at[0] + 1) % 100).padStart(2, '0')}, ${esc(U.shortName(G.club(m.at[1])))}</small>` : '', bar = !m.at && m.goal > 1 ? `<span class="far"><i style="width:${Math.round(m.now / m.goal * 100)}%"></i></span><small>${m.now}/${m.goal}</small>` : '';
    return `<li class="${m.at ? 'got' : ''}"><i class="dot">${TICK}</i><div><b>${m.name}</b><span>${m.what}</span></div><div class="when">${when}${bar}</div></li>`; };
  /** On the career page: how many, the newest ones, and those that are nearest. */
  function milestones() {
    const all = G.Medals.all(), got = all.filter(m => m.at), next = all.filter(m => !m.at).sort((a, b) => b.now / b.goal - a.now / a.goal), last = [...got].sort((a, b) => b.at[0] - a.at[0]).slice(0, 2);
    return `<section class="panel"><div class="sh"><h3>Milestones</h3><b class="fine">${got.length} of ${all.length}</b></div><ul class="stones">${[...last, ...next.slice(0, 3)].map(stone).join('')}</ul><button class="btn alt wide" data-do="stones">See all milestones</button></section>`;
  }
  actions.stones = () => { const all = G.Medals.all(); U.sheet(`<h2>Milestones</h2><p>${all.filter(m => m.at).length} of ${all.length} reached.</p>${Object.entries(G.Medals.GROUPS).map(([k, t]) => `<h3>${t}</h3><ul class="stones">${all.filter(m => m.group === k).map(stone).join('')}</ul>`).join('')}`); };

  // ---------- the end of a season ----------
  function best(team, title = 'Team of the season') {
    const l = Array.isArray(team) ? team.filter(x => x && typeof x.n === 'string' && G.club(x.c) && [x.r, x.x, x.y].every(Number.isFinite)) : [];
    if (l.length < 11) return '';
    const last = n => { const w = n.split(' '); return w.length > 1 ? w.slice(1).join(' ') : n; }, mine = l.filter(x => x.c === G.W.me).length;
    return `<section class="panel"><h3>${title}</h3><p>The best marks in your league${mine ? `, with ${U.many(mine, 'player')} of yours` : ''}.</p><div class="minip tots">${l.map(x => `<span class="${x.c === G.W.me ? 'me' : ''}" style="left:${x.x}%;top:${95 - x.y * .97}%"><i>${x.r.toFixed(1)}</i>${esc(last(x.n))}<small>${esc(U.shortName(G.club(x.c)))}</small></span>`).join('')}</div></section>`;
  }
  Object.assign(actions, { askboard(k) { const t = C.ask(k); U.show('club', true); U.toast(t); G.save(); } });
  Object.assign(U, { awards, records, coached, milestones, requests, seasonTeam: best });
}
