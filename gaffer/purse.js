// Gaffer: the tab "Money" of the club page. Where the transfer budget came from and went to, who came and who left, and the seasons before.
{
  const G = Gaffer, U = G.UI, S = G.Season, L = G.Ledger, { money } = G, { esc, pos } = U;
  const name = s => `${s}/${String((s + 1) % 100).padStart(2, '0')}`;

  function flows(b) {
    const rows = Object.entries(b.k).filter(([, v]) => v).sort((x, y) => y[1] - x[1]), most = Math.max(1, ...rows.map(([, v]) => Math.abs(v)));
    if (!rows.length) return '<p>No money has moved yet.</p>';
    return `<ul class="flows">${rows.map(([k, v]) => `<li class="${v < 0 ? 'out' : ''}"><span>${L.KINDS[k]}</span><b>${v < 0 ? '−' : '+'}${money(Math.abs(v))}</b><i style="width:${Math.max(1, Math.round(Math.abs(v) / most * 100))}%"></i></li>`).join('')}</ul>`;
  }
  function list(title, l, sum) {
    const row = m => { const p = G.player(m.i), at = p && p.n === m.n, inner = `<td>${at ? pos(p.pos) : ''}</td><td class="nmc">${esc(m.n)}<small>${m.c >= 0 ? esc(G.club(m.c).n) : m.came ? 'without a club' : m.way === 't' ? '' : 'no new club yet'}</small></td><td class="n">${m.fee ? money(m.fee) : L.WAYS[m.way]}</td>`; return at ? `<tr data-do="player:${m.i}" tabindex="0">${inner}</tr>` : `<tr>${inner}</tr>`; };
    return `<section class="panel"><div class="sh"><h3>${title}</h3><b class="fine">${sum ? money(sum) : ''}</b></div>${l.length ? `<div class="scroll"><table>${l.map(row).join('')}</table></div>` : '<p>Nobody.</p>'}</section>`;
  }
  function page() {
    const W = G.W, b = L.book(), c = G.club(W.me), l = L.moves(W.season, W.me), came = l.filter(m => m.came), went = l.filter(m => !m.came), older = W.books.slice(1);
    const up = L.total(b, true), down = L.total(b, false), fees = x => G.sum(x, m => m.fee);
    const since = b.d > 0 ? `<p class="fine">Counted since ${S.when(G.Days.date(b.d), { day: 'numeric', month: 'long' })}.</p>` : '';
    const before = older.length ? `<section class="panel"><h3>Seasons before</h3><div class="scroll"><table><tr><th>Season</th><th>Club</th><th class="n">In</th><th class="n">Out</th></tr>${older.map(o => `<tr><td>${name(o.s)}</td><td class="nmc">${esc(U.shortName(G.club(o.c)))}</td><td class="n">${money(L.total(o, true))}</td><td class="n">${money(-L.total(o, false))}</td></tr>`).join('')}</table></div></section>` : '';
    return `<div class="two even"><div><section class="panel"><h3>The budget this season</h3><dl class="nums four"><div><dt>At the start</dt><dd>${money(b.b)}</dd></div><div><dt>Came in</dt><dd>${money(up)}</dd></div><div><dt>Went out</dt><dd>${money(-down)}</dd></div><div><dt>Left now</dt><dd>${money(c.budget)}</dd></div></dl>${flows(b)}${since}</section>${before}</div>
      <div>${list('Arrivals', came, fees(came))}${list('Departures', went, fees(went))}</div></div>`;
  }
  Object.assign(U, { purse: page });
}
