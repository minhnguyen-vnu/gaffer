// Gaffer: help with decisions. Where the team is weakest, and who would make it better.
{
  const G = Gaffer, U = G.UI, M = G.Market, { money } = G, { esc, pos, rt, crest } = U, { last } = G.Tactics;
  const PLACES = 4, PER_PLACE = 3, BETTER = 1.5, KEEN = 25;

  /** The places of the chosen eleven, weakest first: [position, player there now, his rating there]. */
  function places() {
    const plan = G.Squads.active(), slots = G.slotsOf(plan.tac), seen = new Set();
    return plan.xi.map((id, s) => { const p = G.player(id), at = slots[s][0]; return p && p.c === G.W.me ? [at, p, G.rate(p, at)] : null; }).filter(Boolean)
      .sort((a, b) => a[2] - b[2]).filter(([at]) => !seen.has(at) && seen.add(at));
  }
  /** Players you can afford, who want to come, and who are better than the man you have. */
  function tips() {
    const W = G.W, me = G.club(W.me), room = M.room(), out = [];
    for (const [at, now, level] of places()) {
      if (out.length >= PLACES) break;
      const men = W.players.filter(p => p.pos === at && p.c !== W.me && p.lp < 0 && p.o > level + BETTER).map(p => ({ p, fee: M.price(p) })).filter(({ p, fee }) => fee <= me.budget && !G.Stance.closed(p))
        .sort((a, b) => worth(b, level, me) - worth(a, level, me)).slice(0, 12)
        .filter(({ p }) => { const t = M.terms(p); return !t.no && t.keen >= KEEN && t.wage <= room; }).slice(0, PER_PLACE);
      if (men.length) out.push({ at, now, level, men });
    }
    return out;
  }
  const worth = ({ p, fee }, level, me) => (p.o - level) * 2 + Math.max(0, p.pot - p.o) * .4 - Math.max(0, p.age - 29) * 1.2 - fee / Math.max(1, me.budget) * 8;
  function tipsPage() {
    const list = tips();
    if (!list.length) return '<p>Your scouts found nobody who is better, affordable and willing to come. Sell a player, free some wages, or look again after a few rounds.</p>';
    return `<p>The places where your team can gain the most, with players you can pay who would like to come.</p>${list.map(({ at, now, level, men }) => `<h3 style="margin-top:20px">${G.POS_NAME[at]}</h3><p>You have ${esc(now.n)}, ${Math.round(level)} there.</p><div class="scroll"><table>${men.map(({ p, fee }) => `<tr data-do="player:${p.i}" tabindex="0"><td>${pos(p.pos)}</td><td><b>${esc(p.n)}</b><br><small>${p.c >= 0 ? `${crest(G.club(p.c), 16)}${esc(G.club(p.c).n)}, ` : 'Free agent, '}${p.age} years old</small></td><td class="n">${rt(p.o)}</td><td class="n">+${Math.max(1, Math.round(p.o - level))}</td><td class="n"><b>${fee ? money(fee) : 'Free'}</b></td></tr>`).join('')}</table></div>`).join('')}`;
  }
  /** One line on the page of somebody else's player: would he make the team better? */
  function compare(p) {
    if (p.c === G.W.me) return '';
    const mine = G.squad(G.W.me).filter(q => q.pos === p.pos).sort((a, b) => b.o - a.o);
    if (!mine.length) return `<p class="cmp">You have nobody who plays there.</p>`;
    const better = mine.filter(q => q.o >= p.o).length, d = Math.round(p.o - mine[0].o);
    return `<p class="cmp">${better === 0 ? `<b>Better than all your players there${d > 0 ? ` by ${d}` : ''}.</b> Your best is ${esc(last(mine[0]))}, ${Math.round(mine[0].o)}.` : `He would be number ${better + 1} of ${mine.length + 1} in this position. Your best is ${esc(last(mine[0]))}, ${Math.round(mine[0].o)}.`}</p>`;
  }
  // The result at once, for days when there is no time to watch.
  U.actions.quick = () => { U.actions.go(); if (G.Live.L) U.actions.lvskip(); };
  Object.assign(U, { tips: tipsPage, compare });
}
