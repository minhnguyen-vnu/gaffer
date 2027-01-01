// Gaffer: what a manager has achieved, in numbers. The ranking of managers and the clubs that would like to have him both go by it.
{
  const G = Gaffer, KINDS = ['ucl', 'uel', 'first', 'cup', 'second'];
  /** Points: a win three, a draw one, and trophies on top. server/ranking.js counts in the same way. */
  const WORTH = { ucl: 200, uel: 120, first: 150, cup: 60, second: 50 }, WIN = 3, DRAW = 1;
  function kindOf(name) {
    if (name === G.Season.EU.ucl) return 'ucl';
    if (name === G.Season.EU.uel) return 'uel';
    const L = Object.values(G.LEAGUES);
    if (L.some(l => l.cup === name)) return 'cup';
    return L.some(l => l.cup && l.name === name) ? 'first' : 'second'; // only a first division has a cup of its country
  }
  /** Everything the ranking knows about a career: { club, season, p, w, d, l, t: trophies by kind }. */
  function tally(W = G.W) {
    const t = Object.fromEntries(KINDS.map(k => [k, 0]));
    for (const [name] of W.trophies) t[kindOf(name)]++;
    const { p, w, d, l } = W.career;
    return { club: W.me, season: W.season, p, w, d, l, t: KINDS.map(k => t[k]) };
  }
  const points = ({ w, d, t }) => w * WIN + d * DRAW + KINDS.reduce((sum, k, i) => sum + t[i] * WORTH[k], 0);
  /** The same as text for an address: twelve numbers. */
  const line = ({ club, season, p, w, d, l, t }) => [club, season, p, w, d, l, ...t].join('.');

  // ---------- other clubs ----------
  const SETTLED = 12, HAPPY = 62, STEP = 1.2, REACH = 9, WAITS = 150;
  /** How big a club may be that wants him: the better his results and the more he has won, the bigger. */
  function level() {
    const W = G.W, c = G.club(W.me), k = W.career, share = (k.w + k.d / 3) / Math.max(1, k.p), won = W.trophies.slice(-6).reduce((s, [n]) => s + WORTH[kindOf(n)] / 100, 0);
    return G.Stature.pull(c) + Math.min(REACH, Math.max(-1, (share - .42) * 12) + won * STEP);
  }
  /** A club that has just let its manager go and wants this one, or null. Clubs do so when they stand far below what they expected. */
  function suitor() {
    const W = G.W, me = G.club(W.me), games = Object.values(W.lg[me.lg].tab[W.me] || {}).length && W.lg[me.lg].tab[W.me].p;
    if (games < SETTLED || W.conf < HAPPY || (W.wooed ?? -999) > G.W.season * 366 + G.Days.now() - WAITS) return null;
    const top = level(), sorry = W.clubs.filter(c => {
      if (!c.lg || !W.lg[c.lg] || c.id === W.me || G.Stature.pull(c) > top || G.Stature.pull(c) < G.Stature.pull(me) + .8 || c.own !== undefined) return false;
      const teams = W.lg[c.lg].teams, should = teams.filter(i => G.club(i).rep > c.rep).length + 1;
      return G.Season.position(c.id) >= should + 4;
    });
    return sorry.length ? G.pick(sorry) : null;
  }
  const wooed = () => { G.W.wooed = G.W.season * 366 + G.Days.now(); };
  Object.assign(G, { Fame: { KINDS, WORTH, kindOf, tally, points, line, level, suitor, wooed } });
}
