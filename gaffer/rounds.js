// Gaffer: matchday by matchday. The results and the coming matches of every league, and of the league phase in Europe.
{
  const G = Gaffer, U = G.UI, S = G.Season, { esc, crest, actions } = U, st = () => U.state;
  /** The matchdays of a competition: its fixtures, and the day in the calendar of each. */
  function days(k) {
    const W = G.W, L = W.lg[k], E = W.eu[k], rounds = (L || E).rounds;
    return rounds.map((list, r) => ({ list, step: W.cal.findIndex(s => L ? s.k === 'L' && S.roundOf(rounds.length, s) === r : s.k === 'E' && s.r === r) }));
  }
  const played = f => f.length > 2;
  /** What to open first: the last matchday that has been played, or the first one. */
  const latest = all => Math.max(0, all.findLastIndex(d => d.list.some(played)));
  const chosen = all => { const r = st().matchday; return Number.isInteger(r) && r >= 0 && r < all.length ? r : latest(all); };
  function line(f, step) {
    const [h, a] = f.map(G.club), own = f[0] === G.W.me || f[1] === G.W.me, story = own && played(f) && U.story(step);
    const side = (c, i) => `<button class="sd" data-do="clubsheet:${c.id}">${i ? '' : `<span>${esc(U.shortName(c))}</span>`}${crest(c, 24)}${i ? `<span>${esc(U.shortName(c))}</span>` : ''}</button>`, score = played(f) ? `${f[2]}-${f[3]}` : 'v';
    return `<li class="${own ? 'me' : ''}">${side(h, 0)}${story ? `<button class="sc" data-do="report:${step}" aria-label="Report of the match">${score}</button>` : `<b class="sc">${score}</b>`}${side(a, 1)}</li>`;
  }
  function page(k) {
    const all = days(k), r = chosen(all), { list, step } = all[r], date = step >= 0 ? S.when(S.date(G.W.cal[step].w, G.W.cal[step].mid), { weekday: 'long', day: 'numeric', month: 'long' }) : '';
    const go = (to, sign, label) => `<button class="btn alt" data-do="matchday:${to}" aria-label="${label}" ${to < 0 || to >= all.length ? 'disabled' : ''}>${sign}</button>`;
    return `<section class="panel mdays"><div class="turn">${go(r - 1, '‹', 'Matchday before')}<label for="gf-md"><span class="sr">Matchday</span><select id="gf-md" data-in="matchday">${all.map((_, i) => `<option value="${i}" ${i === r ? 'selected' : ''}>Matchday ${i + 1}</option>`).join('')}</select></label>${go(r + 1, '›', 'Next matchday')}</div>
      <p class="when">${date}</p><ul class="fx">${list.map(f => line(f, step)).join('')}</ul></section>${U.seasonTeam(G.Weekly.of(k, r), 'Team of the matchday')}`;
  }
  Object.assign(actions, { matchday(r) { st().matchday = +r; U.show('comps', true); } });
  Object.assign(U, { rounds: page });
}
