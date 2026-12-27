// Gaffer: the breaks of a match. Half-time talk, extra time, and choosing who takes the penalties.
{
  const G = Gaffer, U = G.UI, { esc, actions } = U, { last } = G.Tactics, FIRST = 5;
  const $ = id => document.getElementById(id), live = () => G.Live.L, mine = L => L.mine ? L.X.a : L.X.h;
  /** What can be said, with what it does, by the state of the score. */
  const TALK = {
    up: [['Keep doing this', 1.03], ['Go and kill the game', 1.07], ['Stay calm, stay solid', 1]],
    down: [['I believe in you', 1.06], ['That was not good enough', 1.1], ['Stick to the plan', 1.02]],
    level: [['One goal wins this', 1.06], ['Be patient', 1.02], ['I expect more', 1.08]],
    extra: [['You have more left than they do', 1.06], ['Stay calm, no mistakes', 1.02], ['Win it before penalties', 1.08]],
  };
  /** The panel for the break the match is in: ht, et or pk. */
  function show() {
    const L = live(), d = (L.score[0] - L.score[1]) * (L.mine ? -1 : 1);
    if (L.half === 'pk') return penalties(L);
    const extra = L.half === 'et', lines = TALK[extra ? 'extra' : d > 0 ? 'up' : d < 0 ? 'down' : 'level'];
    L.lines = lines;
    $('lv-p').innerHTML = `<div class="panel"><h3>${extra ? 'Extra time' : 'Half-time talk'}</h3><p>${extra ? 'Nobody has won, so you play 30 more minutes in two halves. You get one more substitution. ' : ''}What do you tell them?</p><div class="btns">${lines.map(([t], i) => `<button class="btn" data-do="lvtalk:${i}">${t}</button>`).join('')}</div>${U.liveTips(2)}<p style="margin:14px 0 0"><button class="link" data-do="lvchange">Change tactics or players first</button></p></div>`;
  }

  // ---------- who takes the penalties ----------
  const skill = G.Referee.spotKick;
  /** The best takers first, the goalkeeper last. */
  const ranked = s => [...s.on].sort((a, b) => (b.p.i === s.take?.p) - (a.p.i === s.take?.p) || skill(b) - skill(a));
  function penalties(L) {
    const list = ranked(mine(L)), order = L.kickers = (L.kickers || list.slice(0, FIRST).map(x => x.p.i)).filter(id => list.some(x => x.p.i === id)), full = order.length >= Math.min(FIRST, list.length);
    $('lv-p').innerHTML = `<div class="panel"><h3>Penalties</h3><p>Still level. ${full ? 'These five shoot first. Tap a number to take a player off the list.' : 'Tap the players in the order they should shoot.'}</p><ul class="kickers">${list.map(x => { const n = order.indexOf(x.p.i); return `<li><button data-do="lvkicker:${x.p.i}" aria-pressed="${n >= 0}" ${full && n < 0 ? 'disabled' : ''}><i>${n >= 0 ? n + 1 : ''}</i><b>${esc(last(x.p))}</b><small>${x.p.pos === 'GK' ? 'goalkeeper' : `shooting ${Math.round(skill(x))}`}</small></button></li>`; }).join('')}</ul><p style="margin:14px 0 0"><button class="btn" data-do="lvpens" ${full ? '' : 'disabled'}>Start the penalties</button></p></div>`;
  }
  /** Which way the manager's team plays now, in words. */
  const way = L => L.P.way(L.mine) > 0 ? 'You attack to the right →' : '← You attack to the left';
  /** On with the match after a break. */
  function resume(L) {
    const kind = L.half;
    L.half = false; L.film = null; L.rec = null; L.run = true;
    if (kind !== 'eh') L.cv.scrollIntoView({ block: 'nearest' }); // on a phone the panel is below the pitch
    if (kind === 'pk') { L.shoot = true; return; }
    const extra = kind !== 'ht';
    L.P.half(kind === 'et' ? 0 : 1, true);
    L.P.due.title = { ht: 'SECOND HALF', et: 'EXTRA TIME', eh: 'EXTRA TIME, SECOND HALF' }[kind];
    L.P.due.sub = way(L);
    if (extra) L.P.sync();
  }
  Object.assign(actions, {
    lvkicker(id) { const L = live(); if (L?.half !== 'pk') return; const k = +id; L.kickers = L.kickers.includes(k) ? L.kickers.filter(q => q !== k) : [...L.kickers, k]; penalties(L); },
    lvpens() { const L = live(); if (L?.half !== 'pk') return; L.X.order(L.kickers); $('lv-p').innerHTML = ''; resume(L); G.Live.buttons(); },
  });
  Object.assign(G, { Breaks: { show, resume, way } });
}
