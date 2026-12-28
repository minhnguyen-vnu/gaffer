// Gaffer: how the world of an older career grows. Leagues that came later join it in the summer, never in the middle of a season.
{
  const G = Gaffer, FIRST_YEAR = 2026;
  const all = () => Object.keys(G.LEAGUES);
  /** Are there leagues that this career does not play yet? */
  const due = (w = G.W) => G.leagues(w).length < all().length;
  /** A date of birth so many years later, so that a man is as old in this career as he is today. */
  const later = (dob, years) => /^\d{4}-/.test(dob || '') ? `${+dob.slice(0, 4) + years}${dob.slice(4)}` : dob;

  /**
   * The clubs that are missing come in, with their players as they are in the data today. The clubs that are here already keep their men, their money and their place.
   * Runs while the season turns, after the year went up and before anybody grows older. Returns what the manager reads about it.
   */
  function join() {
    const W = G.W, D = G.parse(), old = W.clubs.length, years = W.season - FIRST_YEAR;
    // The first clubs stand in the same order in the data and in every career.
    W.clubs = [...W.clubs.map((c, i) => { const d = D.clubs[i]; return d && c.ctry !== d.ctry ? { ...c, ctry: d.ctry, tier: d.tier, lg: d.lg, c1: d.c1, c2: d.c2, ground: d.ground, cap: d.cap } : { ...c, lg: G.divisionOf(c.ctry, c.tier) }; }), ...D.clubs.slice(old)];
    const next = Math.max(...W.players.map(p => p.i)) + 1, men = D.players.filter(p => p.c >= old);
    // They are a year younger here, because everybody has his birthday in a moment. Men on loan stay for good: their season is over.
    W.players = [...W.players, ...men.map((p, k) => ({ ...p, i: next + k, dob: later(p.dob, years), age: p.age - 1, ct: Math.max(p.ct + years, W.season), lp: -1, ls: null }))];
    W.leagues = all();
    // A reserve side only plays in the second division while its first team is in the first. If not, a club that waits plays in its place.
    for (const c of W.clubs) if (c.own !== undefined && c.tier === 2 && W.clubs[c.own].tier !== 1) {
      const other = W.clubs.find(q => q.ctry === c.ctry && q.tier === 3 && q.own === undefined);
      if (other) { Object.assign(other, { tier: 2, lg: c.lg }); Object.assign(c, { tier: 3, lg: null }); }
    }
    G.link();
    for (const c of W.clubs.slice(old)) { G.setupClub(c); for (const p of G.squad(c.id)) p.w = G.wageFor(p, c); }
    return 'The football world has grown: second divisions, Portugal, the Netherlands, Belgium, Turkey and the V.League are played now.';
  }
  Object.assign(G, { Growth: { due, join } });
}
