// Gaffer: the managers of the other clubs. A club that does much worse than expected gets a new one, who plays another way. In the five big leagues that happens about ten times in a season.
{
  const G = Gaffer, S = G.Season, { clamp, pick } = G;
  const EARLY = 7, LATE = 3, BEHIND = 3;            // matches before anybody goes; so near the end they wait; so many places below what was expected
  const RISK = .036, SLIDE = .18, SUMMER = .18;      // a week: for every place too low, after four defeats in a row; and how many change in summer
  const CALM = 66;                                  // the mood of a team that begins again
  const rivals = () => { const W = G.W; return W.clubs.filter(c => c.lg && c.id !== W.me && W.lg[c.lg]?.teams.includes(c.id)); };
  /** His idea of football, with the men who are there. */
  function shape(c, other) {
    c.tac = { ...c.tac, f: G.bestShape(c), s: other ? pick(G.Tactics.STYLES.map(q => q[0]).filter(s => s !== c.tac.s)) : c.tac.s };
    delete c.tac.slots;
  }
  function change(c) {
    const W = G.W;
    c.boss = { n: S.boyName(c.ctry), s: W.season, d: G.Days.now() };
    shape(c, true);
    for (const p of G.squad(c.id)) if (p.mor < CALM) p.mor += (CALM - p.mor) / 2; // everybody begins again
  }
  /** After a round of the leagues. */
  function week() {
    const W = G.W, home = G.club(W.me).lg;
    for (const c of rivals()) {
      const L = W.lg[c.lg], p = L.tab[c.id].p, rounds = (L.teams.length - 1) * 2;
      if (p < EARLY || p > rounds - LATE || c.boss?.s === W.season) continue;
      const low = G.Stance.state(c), gap = low.pos - low.due, lost = c.form.slice(-4).join('') === 'LLLL';
      if (gap < BEHIND && !lost) continue;
      if (Math.random() > (clamp(gap - BEHIND + 1, 0, 8) * RISK + (lost && gap > 0 ? SLIDE : 0))) continue;
      change(c);
      if (c.lg === home) G.Market.news(`${c.n} part with their manager. ${c.boss.n} takes over.`);
    }
  }
  /** Before a new season: some clubs begin again, and every manager looks at the men he has now. */
  function summer() {
    for (const c of rivals()) if (Math.random() < SUMMER) change(c); else shape(c);
  }
  /** Who came this season: { n, d }, or null. */
  const fresh = c => (c.boss && c.boss.s === G.W.season ? c.boss : null);
  /** What a file brings along. */
  function clean(w) {
    for (const c of w.clubs) if (c.boss !== undefined) {
      const b = c.boss;
      if (b && typeof b === 'object' && typeof b.n === 'string' && Number.isInteger(b.s) && Number.isInteger(b.d)) c.boss = { n: b.n.slice(0, 40), s: b.s, d: b.d }; else delete c.boss;
    }
  }
  Object.assign(G, { Dugout: { week, summer, change, fresh, clean } });
}
