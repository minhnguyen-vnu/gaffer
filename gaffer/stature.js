// Gaffer: how big a club is. That is not the same as how good its team is today: Crystal Palace may field a fine eleven and are still no Juventus. Who wants to go where, who can say no to money and who can pay what goes by this.
{
  const G = Gaffer, GIANT = 4, BIG = 3, KNOWN = 2;
  const NAMES = {
    [GIANT]: ['Real Madrid', 'Barcelona', 'Bayern Munich', 'Manchester City', 'Manchester United', 'Liverpool', 'Arsenal', 'Chelsea', 'Paris Saint-Germain'],
    [BIG]: ['Tottenham', 'Atlético Madrid', 'Inter', 'AC Milan', 'Juventus', 'Napoli', 'Borussia Dortmund'],
    [KNOWN]: ['Newcastle United', 'Aston Villa', 'Everton', 'West Ham United', 'Roma', 'Lazio', 'Atalanta', 'Fiorentina', 'Bayer Leverkusen', 'RB Leipzig', 'Eintracht Frankfurt', 'Stuttgart', 'Gladbach', 'Schalke 04', 'Monaco', 'Marseille', 'Lyon', 'Lille', 'Athletic Bilbao', 'Sevilla', 'Real Betis', 'Real Sociedad', 'Valencia', 'Villarreal',
      'Benfica', 'Porto', 'Sporting CP', 'Ajax', 'PSV', 'Feyenoord', 'Galatasaray', 'Fenerbahçe', 'Beşiktaş'],
    1: ['Braga', 'Club Brugge', 'Anderlecht', 'Trabzonspor'],
  };
  const born = new Map(Object.entries(NAMES).flatMap(([v, l]) => l.map(n => [n, +v])));
  const YEARS = 6, TITLES = 2, ABROAD = .5, STRONG = 84; // seasons that count; titles that make a club one step bigger, and what one outside the first five leagues is worth; a team this good is a big club whatever it was
  const PULL = [-1.5, 0, 1, 2.5, 3.5]; // what the name is worth beside the strength of the team
  const PART = [.35, .4, .45, .6, .75]; // how much of its transfer money a club puts into one man
  // who has won what is the same for every question of one season
  let memo = { W: null, n: -1, won: new Map() };
  function titles(c) {
    const W = G.W, h = W?.history || [];
    if (memo.W !== W || memo.n !== h.length) {
      const won = new Map(), top = G.FIRST_LEAGUES.map(k => G.LEAGUES[k].name);
      for (const r of h.slice(0, YEARS)) for (const [league, n] of Array.isArray(r.champs) ? r.champs : []) won.set(n, (won.get(n) || 0) + (top.includes(league) || league === G.Season.EU.ucl ? 1 : ABROAD));
      memo = { W, n: h.length, won };
    }
    return memo.won.get(c.n) || 0;
  }
  /** 4 one of the giants of the world, 3 a big club, 2 a well-known one, 1 an ordinary club of a big league, 0 a small one. */
  function of(c) {
    const first = c.tier === 1, base = born.get(c.n) ?? (first && G.FIRST_LEAGUES.includes(c.ctry) ? 1 : 0);
    const now = Math.min(GIANT, base + Math.floor(titles(c) / TITLES)) - (first || !base ? 0 : 1);
    return c.rep >= STRONG ? Math.max(BIG, now) : now;
  }
  const big = c => of(c) >= BIG;
  /** How much a club attracts a player or a manager: its team and its name. */
  const pull = c => c.rep + PULL[of(c)];
  /** The most it pays for one man today. */
  const most = c => Math.round(c.budget * PART[of(c)]);
  /** Would this player leave his club for that one? The better his place where he is, the less he steps down. */
  function comes(p, c) {
    if (p.c < 0) return true;
    const rank = G.squad(p.c).filter(q => q.o > p.o).length;
    return pull(c) >= pull(G.club(p.c)) - (rank < 7 ? 1.5 : rank < 15 ? 4 : 8) - (p.listed ? 4 : 0) - (p.mor < 40 ? 3 : 0) - (p.age > 30 ? 3 : 0);
  }
  const FAR = c => c.uefa === 0 || c.ctry === 'VIE';
  /** Is he good enough for that club, and not far too good? From Asia to Europe and back only those go who play for the first team there at once and have years before them. */
  function suits(p, c) {
    const soon = p.age < 23 ? Math.max(p.o, p.pot - 5) : p.o, home = p.c >= 0 && FAR(G.club(p.c)) !== FAR(c);
    return c.rep > p.o - 7 && c.rep < soon + (home ? -1 : 5) && (!home || p.age < 29);
  }
  Object.assign(G, { Stature: { of, big, pull, most, comes, suits, NAMES } });
}
