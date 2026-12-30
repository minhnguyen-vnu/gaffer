// Gaffer: all the news, day by day. The home page only has the latest.
{
  const G = Gaffer, U = G.UI, S = G.Season, D = G.Days, { esc, actions } = U;
  let own = false; // only the news of the manager's own club
  const sound = n => n && typeof n.t === 'string';
  /** The day of a piece of news. Those from before December 2026 only know their round. */
  function day(n) {
    const W = G.W, step = W.cal[n.w];
    if (n.s !== W.season) return Number.isInteger(n.s) ? `Season ${n.s}/${String(n.s + 1).slice(2)}` : '';
    const d = Number.isFinite(n.d) ? D.date(n.d) : step && Number.isFinite(step.w) ? S.date(step.w, step.mid) : null;
    return d ? S.when(d, { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  }
  function list() {
    const l = G.W.news.filter(n => sound(n) && (!own || n.me));
    let head = '', html = '';
    for (const n of l) {
      const t = day(n);
      if (t !== head) { html += `${head || html ? '</ul>' : ''}<h3 class="sub">${head = t}</h3><ul class="news">`; } else if (!html) html = '<ul class="news">';
      html += `<li class="${n.me && !own ? 'me' : ''}">${esc(n.t)}</li>`;
    }
    return html ? `${html}</ul>` : '<p>Quiet so far.</p>';
  }
  const papers = () => U.sheet(`<h2>News</h2><div class="seg" role="group" aria-label="News">${[['all', 'Everything'], ['own', 'Your club']].map(([k, t]) => `<button data-do="papersof:${k}" aria-pressed="${own === (k === 'own')}">${t}</button>`).join('')}</div>${list()}`);
  Object.assign(actions, { papers, papersof(k) { own = k === 'own'; papers(); U.root.querySelector(`.sheet [data-do="papersof:${k}"]`)?.focus(); } });
}
