// Gaffer: the friendly matches before a season. Who comes, what it brings and what it costs. The manager may choose; if not, the assistant has already asked somebody.
{
  const G = Gaffer, D = G.Days, M = G.Market, { clamp, plain } = G;
  const FEW = 16, NEAR = 9, MOST = 4, FOUND = 8, PROUD = 15; // PROUD: a club so much bigger has better things to do
  /** Each kind: how much stronger than us they are at least and at most, how tired it makes, what it earns (as a part of a usual match day), and what a win, a draw and a defeat do to the form. */
  const KINDS = { easy: [-16, -4, 4, .3, .08, -.05, -.2], even: [-4, 4, 6, .8, .15, .05, -.1], hard: [4, PROUD, 8, 2.5, .25, .1, -.03] };
  const me = () => G.club(G.W.me), gap = c => c.rep - me().rep, whole = c => c.id !== G.W.me && G.squad(c.id).length > FEW;
  const kind = c => gap(c) < KINDS.even[0] ? 'easy' : gap(c) <= KINDS.even[1] ? 'even' : 'hard';
  const own = d => { const m = G.W.mates; return m && m[0] === G.W.season ? G.club(m[1][d]) : null; };
  function usual(d) { const l = G.W.clubs.filter(c => c.ctry !== me().ctry && Math.abs(gap(c)) < NEAR && G.squad(c.id).length > FEW); return l.length ? l[(G.W.season * 7 + d * 13) % l.length] : null; }
  const opponent = d => { const c = own(d); return c && may(c) ? c : usual(d); };
  /** Clubs of the own league are met often enough. */
  const may = c => whole(c) && (c.lg === null || c.lg !== me().lg) && gap(c) <= PROUD;
  /** A few clubs of every kind for the day `d`, always the same ones: { easy: [club], even, hard }. */
  function guests(d) {
    const mix = c => (c.id * 7919 + G.W.season * 131 + d * 977) % 1009, taken = D.FRIENDLIES.filter(x => x !== d).map(opponent);
    const l = G.W.clubs.filter(c => may(c) && !taken.includes(c)).sort((a, b) => mix(a) - mix(b));
    return Object.fromEntries(Object.entries(KINDS).map(([k, [from, to]]) => [k, l.filter(c => gap(c) >= from && gap(c) <= to && kind(c) === k).slice(0, MOST).sort((a, b) => b.rep - a.rep)]));
  }
  const find = q => { const s = plain(q.trim()); return s ? G.W.clubs.filter(c => plain(c.n).includes(s) && whole(c) && c.lg !== me().lg).slice(0, FOUND) : []; };
  /** Can the opponent of this day still be changed? */
  const open = d => D.FRIENDLIES.includes(d) && d > D.now() && G.W.cal[0].k === 'pre' && G.W.cal[G.W.step].k === 'pre';
  /** Invites a club. False when it is too late, or when they would not come. */
  function ask(d, id) {
    const c = G.club(id), W = G.W;
    if (!open(d) || !c || !may(c)) return false;
    W.mates = [W.season, { ...(W.mates?.[0] === W.season ? W.mates[1] : {}), [d]: c.id }];
    return true;
  }
  /** What the tickets bring. */
  const gate = c => Math.round(G.Club.tickets(me()) * KINDS[kind(c)][3]);
  /** The match itself, on its day. */
  function play(d) {
    const o = opponent(d), c = me();
    if (!o) return;
    const X = G.Match.create(c, o, { auto: true, neutral: true }).run(), a = X.h.goals, b = X.a.goals, men = [...X.h.on, ...X.h.off], [, , tired, , win, draw, loss] = KINDS[kind(o)], lift = a > b ? win : a < b ? loss : draw;
    men.forEach(({ p }) => { p.form = clamp(p.form + lift, 4, 9.5); p.fit = clamp(p.fit - tired, 20, 100); });
    G.Ledger.pay('tix', gate(o));
    const by = men.filter(x => x.g).sort((x, y) => y.g - x.g).map(x => `${G.Tactics.last(x.p)}${x.g > 1 ? ` ${x.g}` : ''}`).join(', ');
    D.note('friendly', `Friendly: ${c.n} ${a}-${b} ${o.n}`); M.news(`Friendly: ${c.n} ${a}-${b} ${o.n}.${by ? ` Goals: ${by}.` : ''}`, 1);
  }
  /** What a file brings along. */
  function clean(w) {
    if (w.mates === undefined) return;
    const m = w.mates, ok = Array.isArray(m) && Number.isInteger(m[0]) && m[1] && typeof m[1] === 'object' && !Array.isArray(m[1]);
    if (ok) w.mates = [m[0], Object.fromEntries(Object.entries(m[1]).filter(([d, id]) => D.FRIENDLIES.includes(+d) && Number.isInteger(id) && w.clubs[id]))]; else delete w.mates;
  }
  Object.assign(G, { Friendly: { opponent, guests, find, kind, gate, may, open, ask, play, clean } });
}
