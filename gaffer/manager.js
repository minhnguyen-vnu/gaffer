// Gaffer: the page of another manager, opened from the ranking or a table of friends. His numbers beside one's own, his seasons, his dearest signings. The server reads them from his career.
{
  const G = Gaffer, U = G.UI, A = G.Account, F = G.Fame, S = G.Season, { esc, crest, actions } = U;
  const KIND = { ucl: 'Champions League', uel: 'Europa League', first: 'League titles', cup: 'Cups', second: 'Second divisions' };
  const all = t => t.reduce((a, b) => a + b, 0), rate = x => x.p ? `${Math.round(x.w / x.p * 100)}%` : '0%';
  const club = i => i === null || i === undefined ? null : G.Ranks.clubOf(i);
  /** The numbers of a manager, in the form of Fame.tally(). */
  const tallyOf = m => ({ club: m.club, season: m.season, p: m.played, w: m.won, d: m.drawn, l: m.lost, t: m.trophies });
  function numbers(name, his, mine) {
    const line = (title, f) => `<tr><td>${title}</td><td class="n"><b>${f(his)}</b></td>${mine ? `<td class="n">${f(mine)}</td>` : ''}</tr>`, won = F.KINDS.filter((k, i) => his.t[i] || mine?.t[i]);
    return `<table class="league">${mine ? `<tr><th></th><th class="n" translate="no">${esc(name)}</th><th class="n">You</th></tr>` : ''}${line('Points', x => Lang.num(F.points(x)))}${line('Matches', x => x.p)}${line('Won, drawn, lost', x => `${x.w}–${x.d}–${x.l}`)}${line('Matches won', rate)}${won.map(k => line(KIND[k], x => x.t[F.KINDS.indexOf(k)])).join('')}</table>`;
  }
  const season = r => { const c = club(r.club), n = all(r.trophies); return `<div class="row">${c ? crest(c, 32) : ''}<span><b>${c ? esc(c.n) : ''}</b><small>${S.seasonName(r.season)} · <span>${G.LEAGUES[r.league]?.name || r.league}: ${S.ordinal(r.place)}</span>${n ? ` · <span>${U.many(n, 'trophy', 'trophies')}</span>` : ''}</small></span><i>${r.won}–${r.drawn}–${r.lost}</i></div>`; };
  const signing = r => `<div class="row"><span><b translate="no">${esc(r.name)}</b><small>${S.seasonName(r.season)}</small></span><i>${G.money(r.fee)}</i></div>`;
  function show(m) {
    const his = m.now?.club === null || !m.now ? null : tallyOf(m.now), self = m.name === A.user?.username, mine = !self && G.W?.cal && !G.W.closed ? F.tally() : null, c = club(his?.club);
    U.sheet(`<div class="ranks manager"><div class="bh">${c ? crest(c, 52) : ''}<div><h2 translate="no">${esc(m.name)}</h2><p>${c ? `${esc(c.n)}, ${S.seasonName(his.season)}` : 'No career yet'}</p></div></div>
      ${his ? numbers(m.name, his, mine) : ''}${m.seasons.length ? `<h3>Seasons</h3>${m.seasons.map(season).join('')}` : his ? '<p class="fine">The first season is still going on.</p>' : ''}${m.signings.length ? `<details><summary>Dearest signings</summary>${m.signings.map(signing).join('')}</details>` : ''}
      <div class="foot"><button class="btn alt" data-do="rankback">Back to the ranking</button></div></div>`, true);
  }
  let busy = false;
  Object.assign(actions, {
    async manager(name, el) {
      if (busy) return;
      busy = true; el.disabled = true;
      const r = await A.manager(name);
      busy = false; el.disabled = false;
      if (!el.isConnected) return; // the sheet has been closed in the meantime
      if (r.error) return U.toast(r.error === 'no-manager' ? 'This manager cannot be seen any more.' : G.Login.trouble(r, 'often')[1]);
      show(r);
    },
    rankback() { G.Ranks.draw(); },
  });
}
