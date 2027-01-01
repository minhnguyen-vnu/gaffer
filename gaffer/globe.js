// Gaffer: what the world of football talks about beyond the manager's own club. The dearest transfers of this season and the last one, and the best player in the world.
{
  const G = Gaffer, num = Number.isInteger;
  const MOST = 12, SEASONS = 2, LEAST = 1000;          // deals that are kept for a season; seasons; the smallest fee worth a word, in thousands
  const ENOUGH = 25, GOOD = 82, GOAL = .8, HELP = .4;    // matches in a season; the rating from which somebody is looked at; what a goal and an assist in every match add to the mark
  const TITLE = .12, CROWN = .18, STAGE = .25;           // what a league title, the Champions League and playing in one of the five big leagues add
  const deals = () => (Array.isArray(G.W?.fees) ? G.W.fees : []).filter(whole);
  /** [season, id of the player, his name, id of the old club, id of the new one, fee] */
  const whole = d => Array.isArray(d) && d.length === 6 && num(d[0]) && num(d[1]) && typeof d[2] === 'string' && num(d[3]) && num(d[4]) && Number.isFinite(d[5]);
  /** Somebody has changed clubs for money. */
  function deal(p, from, to, fee) {
    if (!(fee >= LEAST) || !from || !to) return;
    const now = G.W.season, all = [...deals(), [now, p.i, p.n, from.id, to.id, Math.round(fee)]].filter(d => d[0] > now - SEASONS);
    G.W.fees = [...new Set(all.map(d => d[0]))].sort((a, b) => b - a).flatMap(s => all.filter(d => d[0] === s).sort((a, b) => b[5] - a[5]).slice(0, MOST));
  }
  /** Matches, goals, assists and marks of this season, those for an earlier club too. */
  const season = p => (Array.isArray(p.leg) ? p.leg : []).reduce((sum, [, ...l]) => sum.map((v, i) => v + (l[i] || 0)), p.st);
  /** The three best men of the season that ends, the best first: [[name, club, goals, assists, id of the club]]. `champs`: the champions, as [competition, club]. */
  function best(champs) {
    const crown = G.Season.EU.ucl, won = new Set(champs.filter(([t]) => t !== crown && t !== G.Season.EU.uel).map(c => c[1])), king = champs.find(([t]) => t === crown)?.[1];
    const score = (p, [n, goals, assists, marks]) => { const c = G.club(p.c); return marks / n + goals / n * GOAL + assists / n * HELP + (won.has(c.n) ? TITLE : 0) + (king === c.n ? CROWN : 0) + (G.FIRST_LEAGUES.includes(c.lg) ? STAGE : 0) + (p.o - 85) * .03; };
    return G.W.players.filter(p => p.c >= 0 && p.o >= GOOD).map(p => [p, season(p)]).filter(([, s]) => s[0] >= ENOUGH).map(([p, s]) => [score(p, s), p, s]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, p, s]) => [p.n, G.club(p.c).n, s[1], s[2], p.c]);
  }
  /** What a file brings along. */
  function clean(w) { if (w.fees !== undefined) w.fees = Array.isArray(w.fees) ? w.fees.filter(d => whole(d) && w.clubs[d[3]] && w.clubs[d[4]]).slice(0, MOST * SEASONS) : []; }
  Object.assign(G, { Globe: { deal, deals, best, clean } });
}
