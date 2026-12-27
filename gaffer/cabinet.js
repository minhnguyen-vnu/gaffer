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
    return `<div class="panel"><h3>Your records</h3><dl><div><dt>Longest run without defeat</dt><dd>${U.many(b.best, 'match', 'matches')}</dd></div>${Array.isArray(b.win) ? `<div><dt>Biggest win</dt><dd>${esc(`${b.win[0]}-${b.win[1]}`)} against ${esc(b.win[2])}</dd></div>` : ''}${Array.isArray(b.buy) && b.buy[1] > 1 ? `<div><dt>Dearest signing</dt><dd>${esc(b.buy[0])}, ${money(+b.buy[1] || 0)}</dd></div>` : ''}</dl>
      <div class="bests"><div><h4 class="sub">Most goals for you</h4><ul class="best">${list(2, 'goal') || '<li>Nobody yet</li>'}</ul></div><div><h4 class="sub">Most matches for you</h4><ul class="best">${list(1, 'match')}</ul></div></div></div>`;
  }
  /** What can be asked of the board, with the chance in words. */
  function requests() {
    const left = C.waits(), W = G.W, l = C.wishes(), cash = l.some(k => k !== 'time');
    const chance = W.conf >= 65 ? 'They are pleased with you, so they will probably say yes.' : W.conf >= 40 ? 'They might say yes.' : 'They are not pleased with you, so they will probably say no.';
    const body = left ? `<p style="margin:0">You asked them not long ago. They will listen again in ${U.many(left, 'round')}.</p>` : !l.length ? '<p style="margin:0">They have given you all they can this season.</p>'
      : `${cash ? `<p>Money and wages: ${chance.charAt(0).toLowerCase()}${chance.slice(1)} Asking costs a little of their trust.</p>` : ''}${l.includes('time') ? '<p>Your job is in danger. Once a season they will give you more time.</p>' : ''}<div class="btns">${l.map(k => `<button class="btn alt" data-do="askboard:${k}">${C.ASKS[k]}</button>`).join('')}</div>`;
    return `<div class="panel"><h3>Ask the board</h3>${body}</div>`;
  }

  // ---------- the end of a season ----------
  function best(team) {
    const l = Array.isArray(team) ? team.filter(x => x && typeof x.n === 'string' && G.club(x.c) && [x.r, x.x, x.y].every(Number.isFinite)) : [];
    if (l.length < 11) return '';
    const last = n => { const w = n.split(' '); return w.length > 1 ? w.slice(1).join(' ') : n; }, mine = l.filter(x => x.c === G.W.me).length;
    return `<h3 style="margin-top:24px">Team of the season</h3><p>The best marks in your league${mine ? `, with ${U.many(mine, 'player')} of yours` : ''}.</p><div class="minip tots">${l.map(x => `<span class="${x.c === G.W.me ? 'me' : ''}" style="left:${x.x}%;top:${95 - x.y * .97}%"><i>${x.r.toFixed(1)}</i>${esc(last(x.n))}<small>${esc(U.shortName(G.club(x.c)))}</small></span>`).join('')}</div>`;
  }
  Object.assign(actions, { askboard(k) { const t = C.ask(k); U.show('club', true); U.toast(t); G.save(); } });
  Object.assign(U, { awards, records, requests, seasonTeam: best });
}
