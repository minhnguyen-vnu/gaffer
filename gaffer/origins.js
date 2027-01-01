// Gaffer: where new boys come from, and what they are called. The world keeps its mixture: a country whose men stop gets new ones, so there are still Brazilians and Senegalese after ten seasons, and national teams to play for.
{
  const G = Gaffer, { weighted, pick } = G;
  /** How many men of each country there were in the real squads of 2026/27. Countries with fewer are left out. */
  const USUAL = Object.fromEntries('ESP922 FRA705 ITA635 GER599 ENG533 BRA449 NED410 BEL309 TUR299 POR277 ARG186 DEN146 MAR132 JPN123 USA120 SUI117 SEN113 NOR110 CIV105 AUT101 CRO97 SWE96 KSA96 SCO92 SRB87 NGA86 POL82 IRL77 GRE67 GHA67 UKR66 URU63 MLI62 CZE59 ALG53 CMR53 COL51 HUN49 WAL45 COD44 BIH44 EGY39 AUS37 CAN35 SVK33 MEX31 ROU31 KOR30 ISR30 GEO30 FIN30 ECU29 ISL29 ALB29 GUI28 BFA26 GAM26 JAM25 SVN25 NIR24 SUR24 KOS24 CPV22 BUL21 VEN20 TUN20 ANG20 CUW19 CHI17 GNB17 MNE17'.split(' ').map(t => [t.slice(0, 3), +t.slice(3)]));
  /** How many of the men of a country's clubs are its own, in the same squads; in Vietnam all boys are. */
  const HOME = { ENG: .35, ESP: .65, POR: .27, ITA: .51, GER: .5, TUR: .47, FRA: .48, NED: .49, BEL: .37, VIE: 1 }, OWN = .75, DONORS = 6, TRIES = 8; // OWN: in the academy of the manager; DONORS: men whose names are mixed, at least
  let count = { W: null };
  /** How many men of each country there are now. Counted once for a season, and every new boy is added. */
  function now() {
    const W = G.W;
    if (count.W !== W || count.s !== W.season) { const by = new Map(); for (const p of W.players) if (!p.gone) { if (!by.has(p.nat)) by.set(p.nat, []); by.get(p.nat).push(p.n); } count = { W, s: W.season, by }; }
    return count.by;
  }
  /** The country of a new boy of this club. */
  function land(c) {
    const own = HOME[c.ctry] || 0, chance = c.id === G.W.me && own ? Math.max(OWN, own) : own;
    if (Math.random() < chance) return c.ctry;
    const by = now(), short = Object.entries(USUAL).map(([k, n]) => [k, n - (by.get(k)?.length || 0)]).filter(([, n]) => n > 0);
    return short.length ? weighted(short, x => x[1])[0] : pick(Object.keys(USUAL));
  }
  /** A name that could be one of that country: the first name of one man and the last name of another. */
  function name(nat, ctry) {
    if (nat === ctry) return G.Season.boyName(ctry);
    const all = now().get(nat) || [], l = all.filter(n => n.includes(' ')), at = n => n.indexOf(' ');
    if (l.length >= DONORS) for (let i = 0; i < TRIES; i++) { const a = pick(l), b = pick(l), n = a.slice(0, at(a)) + b.slice(at(b)); if (!all.includes(n) && n.length < 30) return n; }
    return G.Season.boyName(HOME[nat] ? nat : 'OTH');
  }
  /** Country and name of a new boy. */
  function born(c) { const nat = land(c), n = name(nat, c.ctry), by = now(); if (!by.has(nat)) by.set(nat, []); by.get(nat).push(n); return { n, nat }; }
  Object.assign(G, { Origins: { USUAL, HOME, born } });
}
