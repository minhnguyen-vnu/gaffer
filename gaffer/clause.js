// Gaffer: release clauses. A sum is written into the contract; whoever pays it may talk to the player, and his club cannot say no. In Spain and Portugal nearly everybody has one, elsewhere some men of smaller clubs. It stays what it was on the day he signed, so a boy who gets better fast becomes a bargain, in the manager's own team too.
{
  const G = Gaffer, { clamp } = G;
  const LEAST = 2000, PART = { ESP: 1, POR: .85 }, ELSEWHERE = .16, SMALL = 2, BOY = 1.25, GIANT = 300000, STAR = 80, BIG = 3, DEAR = 100000; // below this value nobody writes one; how many have one, by country; the size up to which a club elsewhere agrees to it; what it is more for the young; the least for a good man of a giant; from which rating on, and at clubs of which size, it is never below DEAR, however old he is
  const TIMES = [[1.7, 2.6], [1.7, 2.6], [2.2, 3.2], [3.5, 5], [6, 9]]; // how many times his value, by the size of the club
  const KINDS = ['None', 'A high one', 'A low one'], OWN = [0, 2.2, 1.3], LIKES = [0, .02, .05]; // what the manager can offer: how many times the value, and what it is worth to the player
  const DUE = [[.8, .16], [1, .09], [1.25, .03]]; // the clause as a part of his value, and how often on a full day of the market somebody pays it
  const dice = (p, n) => ((p.i * 7919 + p.c * 104729 + p.ct * 1299709) * n % 9973) / 9973; // the same for one contract, whenever it is asked
  const round = v => G.Deals.round(v);
  /** What stands in his contract now, or 0. A clause is part of one contract: a new club or a new contract ends it. While he is on loan it rests. */
  const of = p => Array.isArray(p.cl) && p.c >= 0 && p.lp < 0 && p.cl[1] === p.c && p.cl[2] === p.ct ? p.cl[0] : 0;
  /** What a club of the computer writes into this contract, or 0. */
  function usual(p) {
    const c = G.club(p.c), size = G.Stature.of(c), part = PART[c.ctry] ?? (size <= SMALL ? ELSEWHERE : 0);
    if (p.v < LEAST || dice(p, 1) >= part) return 0;
    const [lo, hi] = TIMES[size], v = p.v * (lo + (hi - lo) * dice(p, 7)) * (p.age < 22 ? BOY : 1);
    return round(Math.max(v, size === TIMES.length - 1 && p.v > LEAST * 5 ? GIANT : size >= BIG && p.o >= STAR ? DEAR : 0));
  }
  /** His club has to let him talk. But he does not go to a rival, and that is his own word. */
  const loyal = p => p.c >= 0 && p.c !== G.W.me && !p.listed && (G.Stance.of(p).never || G.Stance.derby(G.club(p.c), G.club(G.W.me))) ? `${p.n} says no. You are rivals of ${G.club(p.c).n}, and he will not go behind their back. They would have to agree.` : null;
  /** Every contract that is new since the last time. The manager's own men only when a career begins: later he writes them himself. */
  function write(all = false) {
    const W = G.W; W.clauses = 1;
    for (const p of W.players) {
      if (of(p) || p.lp >= 0 || (p.c === W.me && !all)) continue;
      const v = p.c >= 0 ? usual(p) : 0;
      if (v) p.cl = [v, p.c, p.ct]; else delete p.cl;
    }
  }
  /** In Spain a contract without one is not allowed. */
  const must = c => c.ctry === 'ESP', kinds = () => must(G.club(G.W.me)) ? [1, 2] : [0, 1, 2], kindOf = d => kinds().includes(d.cl) ? d.cl : kinds()[0];
  /** What would stand in the new contract of this man. */
  const sum = (p, d) => round(p.v * OWN[kindOf(d)]), likes = d => LIKES[kindOf(d)];
  /** The manager's own man has signed. */
  function sign(p, d) { const v = sum(p, d); if (v) p.cl = [v, p.c, p.ct]; else delete p.cl; }
  /** Own men who could go for less than they are worth, the best first. */
  const cheap = () => G.squad(G.W.me).filter(p => of(p) && of(p) < p.v).sort((a, b) => b.v - a.v);
  /** How often somebody pays for this man of the manager on a full day of the market. */
  const wanted = p => { const v = of(p); return v && !G.W.relaxed ? DUE.find(([part]) => v <= p.v * part)?.[1] || 0 : 0; };
  /** The manager asks him to stay: does he? Who is happy here and would not climb much does. */
  const stays = (p, to) => Math.random() < clamp(.4 + (p.mor - 60) * .012 - (G.Stature.pull(to) - G.Stature.pull(G.club(p.c))) * .06 + (G.Captain.chosen() === p ? .15 : 0), .05, .9);
  function clean(w) {
    const num = v => Number.isInteger(v) && v >= 0;
    for (const p of w.players) if (p.cl !== undefined && !(Array.isArray(p.cl) && p.cl.length === 3 && p.cl.every(num) && p.cl[0] > 0 && p.cl[0] < 1e7 && p.cl[1] < w.clubs.length)) delete p.cl;
    if (w.clauses !== undefined) w.clauses = 1;
  }
  Object.assign(G, { Clause: { KINDS, of, loyal, write, kinds, kindOf, sum, likes, sign, cheap, wanted, stays, clean } });
}
