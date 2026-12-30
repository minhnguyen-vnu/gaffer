// Gaffer: the dialog in which the manager chooses whom his team meets in a friendly match.
{
  const G = Gaffer, U = G.UI, F = G.Friendly, S = G.Season, { money } = G, { esc, crest, actions } = U, $ = id => document.getElementById(id);
  const WORDS = { easy: ['Easier', 'A win is good for the mood, a defeat would hurt. Hardly any tired legs.'], even: ['As good as you', 'The best test for your team.'], hard: ['Stronger', 'The stadium is full. A win lifts everybody, a defeat hurts nobody, and the legs are tired.'] };
  const line = (d, c, cur) => `<button class="row" data-do="guest:${d}:${c.id}" ${F.may(c) ? '' : 'disabled'} aria-pressed="${c === cur}">${crest(c, 32)}<span><b>${esc(c.n)}</b><small>${F.may(c) ? `Team rating ${Math.round(c.rep)}, tickets ${money(F.gate(c))}` : 'They have no time for a club of your size.'}</small></span>${c === cur ? '<b class="signed">Agreed</b>' : ''}</button>`;
  const all = d => { const cur = F.opponent(d), g = F.guests(d), known = Object.values(g).some(l => l.includes(cur)); return `${known || !cur ? '' : line(d, cur, cur)}${Object.entries(WORDS).map(([k, [t, why]]) => g[k].length ? `<h3>${t}</h3><p>${why}</p>${g[k].map(c => line(d, c, cur)).join('')}` : '').join('')}`; };
  let day = 0;
  function open(d) {
    if (!F.open(+d)) return U.toast('It is too late to change this match.');
    day = +d;
    U.sheet(`<div class="guests"><h2>Friendly on ${S.when(G.Days.date(day), { weekday: 'long', day: 'numeric', month: 'long' })}</h2><input type="search" data-in="findguest" placeholder="Find a club" aria-label="Find a club"><div id="gf-guests">${all(day)}</div></div>`);
  }
  /** The part of a day in the calendar with a friendly that can still be changed. */
  U.friendlyPart = d => F.open(d) && F.opponent(d) ? `<p><button class="btn alt" data-do="guests:${d}">Choose another opponent</button></p>` : '';
  Object.assign(actions, {
    guests: open,
    findguest(q) { const l = F.find(q), cur = F.opponent(day); $('gf-guests').innerHTML = !q.trim() ? all(day) : l.length ? l.map(c => line(day, c, cur)).join('') : '<p>No club has that name.</p>'; },
    guest(v) {
      const [d, id] = v.split(':').map(Number);
      if (!F.ask(d, id)) return U.toast('They cannot come.');
      G.save(); U.closeSheet(); U.show(U.state.tab, true); U.toast(`${G.club(id).n} will come.`);
    },
  });
}
