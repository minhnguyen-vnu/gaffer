// Gaffer: two players side by side. It starts with the manager's best man for the same position.
{
  const G = Gaffer, U = G.UI, { money } = G, { esc, rt, actions } = U;
  const club = p => p.c >= 0 ? U.shortName(G.club(p.c)) : 'Free agent', avg = p => p.st[0] ? p.st[3] / p.st[0] : 0;
  /** Whom he can be held against: the own men for his position first, then the shortlist, then the others. */
  function rivals(p) {
    const W = G.W, by = (a, b) => b.o - a.o, own = G.squad(W.me).filter(q => q !== p).sort(by), same = own.filter(q => q.pos === p.pos), star = W.shortlist.map(G.player).filter(q => q && q !== p && q.c !== W.me).sort(by);
    return [[G.POS_NAME[p.pos], same], ['Shortlist', star], ['Your squad', own.filter(q => q.pos !== p.pos)]].filter(([, l]) => l.length);
  }
  function sheet(v) {
    const [i, j] = String(v).split(':').map(Number), p = G.player(i), groups = p && rivals(p), all = groups?.flatMap(([, l]) => l), q = all?.find(x => x.i === j) || all?.[0];
    if (!q) return;
    const names = (x => x.pos === 'GK' ? G.GK_ATTR : G.ATTR)(p), alike = (p.pos === 'GK') === (q.pos === 'GK');
    /** One line: his number, what it is, the other one's number. `low`: less is better. */
    const line = (t, a, b, show = Math.round, low = false) => { const d = (show(a) === show(b) ? 0 : a - b) * (low ? -1 : 1); return `<li><b class="${d > 0 ? 'hi' : ''}">${show(a)}</b><span>${t}</span><b class="${d < 0 ? 'hi' : ''}">${show(b)}</b></li>`; };
    const face = x => `<button data-do="player:${x.i}"><span class="pic">${U.portrait(x, x.c >= 0 ? G.club(x.c) : { id: 0, n: 'Free agent', c1: '#66707c', c2: '#ffffff' })}</span><b>${esc(G.Tactics.last(x))}</b><small>${x.pos}, ${esc(club(x))}</small>${rt(x.o)}</button>`;
    const pick = `<label for="gf-versus">Compare with<select id="gf-versus" data-in="versus">${groups.map(([t, l]) => `<optgroup label="${esc(t)}">${l.map(x => `<option value="${p.i}:${x.i}" ${x === q ? 'selected' : ''}>${esc(x.n)}, ${Math.round(x.o)}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
    U.sheet(`<div class="vs"><h2>Side by side</h2>${pick}<div class="faces">${face(p)}${face(q)}</div>
      <ul>${alike ? names.map((t, k) => line(t, p.a[k], q.a[k])).join('') : '<li class="wide">A goalkeeper needs other strengths than the rest.</li>'}
      ${line('Potential', Math.max(p.pot, p.o), Math.max(q.pot, q.o))}${line('Age', p.age, q.age, x => x, true)}${line('Market value', p.v, q.v, money)}${line('Wage', p.w || 0, q.w || 0, money, true)}
      ${line('Matches', p.st[0], q.st[0])}${line('Goals', p.st[1], q.st[1])}${line('Assists', p.st[2], q.st[2])}${line('Average mark', avg(p), avg(q), x => x ? x.toFixed(2) : '–')}</ul></div>`, true);
  }
  const can = p => rivals(p).length > 0;
  Object.assign(actions, { versus: sheet });
  Object.assign(U, { canCompare: can });
}
