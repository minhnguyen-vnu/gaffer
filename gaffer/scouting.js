// Gaffer: help with decisions. Where the team is weakest, and who would make it better.
{
  const G = Gaffer, U = G.UI, M = G.Market, { money } = G, { esc, rt } = U, { last } = G.Tactics;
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
    if (!list.length) return '<section class="panel"><p>Your scouts found nobody who is better, affordable and willing to come. Sell a player, free some wages, or look again after a few rounds.</p></section>';
    return list.map(({ at, now, level, men }) => `<section class="panel"><h3>${G.POS_NAME[at]}</h3><p>You have ${esc(now.n)}, ${Math.round(level)} there.</p><div class="scroll"><table class="market">${men.map(({ p, fee }) => `<tr data-do="player:${p.i}" tabindex="0"><td class="nmc">${esc(p.n)}<small>${p.c >= 0 ? esc(U.shortName(G.club(p.c))) : 'Free agent'}, ${p.age}</small></td><td class="n"><small class="grow">+${Math.max(1, Math.round(p.o - level))}</small> ${rt(p.o)}</td><td class="n price1">${fee ? money(fee) : 'Free'}</td></tr>`).join('')}</table></div></section>`).join('');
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
  /** The dearest transfers in the world, this season and the last one. */
  function dearest() {
    const W = G.W, l = G.Globe.deals(), part = (s, title) => { const now = l.filter(d => d[0] === s); return now.length ? `<h3>${title}</h3><ol class="fees">${now.map(([, i, n, a, b, fee]) => { const known = G.player(i), mine = a === W.me || b === W.me; return `<li class="${mine ? 'me' : ''}"><${known ? `button data-do="player:${i}"` : 'div'}><span class="nm"><b>${esc(n)}</b><small>${esc(U.shortName(G.club(a)))} → ${esc(U.shortName(G.club(b)))}</small></span><strong>${money(fee)}</strong></${known ? 'button' : 'div'}></li>`; }).join('')}</ol>` : ''; };
    return part(W.season, 'This season') + part(W.season - 1, 'Last season') || '<p>No big transfer yet. Come back when the window is open.</p>';
  }
  Object.assign(U, { tips: tipsPage, compare, dearest });
}
