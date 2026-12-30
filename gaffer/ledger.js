// Gaffer: the books of the club. Everything that comes into the transfer budget or leaves it goes through `pay`, and every man who comes or goes is noted once. Older careers have no books: theirs begin on the day they are opened.
{
  const G = Gaffer, SEASONS = 15, MOVES = 240;
  const IN = { tix: 'Tickets', win: 'Prize money', deal: 'Sponsors and the board', sold: 'Players sold' };
  const OUT = { buy: 'Players bought', sign: 'Signing fees', loan: 'Loan fees', off: 'Contracts paid off', build: 'Buildings', other: 'Other costs' };
  const KINDS = { ...IN, ...OUT }, WAYS = { i: 'bought', s: 'signed for nothing', b: 'borrowed', o: 'sold', x: 'given in exchange', l: 'lent', r: 'released', e: 'contract ran out', y: 'from the academy', h: 'back from loan', g: 'loan is over', t: 'retired' }, COMING = 'isbyh';

  /** The page for this season at this club. A new one begins with what is in the budget now. */
  function book() {
    const W = G.W, now = W.books?.[0];
    if (now && now.s === W.season && now.c === W.me) return now;
    const fresh = { s: W.season, c: W.me, b: G.club(W.me).budget, d: W.day ?? 0, k: {} };
    W.books = [fresh, ...(W.books || [])].slice(0, SEASONS);
    return fresh;
  }
  /** Money for the manager's club, or from it when `sum` is below zero. The budget never falls below zero. */
  function pay(kind, sum) {
    const c = G.club(G.W.me), b = book(), was = c.budget;
    c.budget = Math.max(0, was + sum);
    b.k = { ...b.k, [kind]: (b.k[kind] || 0) + c.budget - was };
  }
  /** Notes that a player came or went. Call it while the other club is still known. */
  function moved(way, p, club, fee = 0) {
    const W = G.W;
    W.moves = [[W.season, way, p.i, p.n, club ?? -1, Math.round(fee), W.me], ...(W.moves || [])].slice(0, MOVES);
  }
  const moves = (season, club) => (G.W.moves || []).filter(m => m[0] === season && m[6] === club).map(([, way, i, n, c, fee]) => ({ way, i, n, c, fee, came: COMING.includes(way) }));
  const total = (b, up) => G.sum(Object.values(b.k).filter(v => up ? v > 0 : v < 0), v => v);
  /** What a file brings along: only what this file could have written. */
  function clean(w) {
    const num = Number.isFinite, plain = o => o && typeof o === 'object' && !Array.isArray(o), club = i => Number.isInteger(i) && !!w.clubs[i];
    if (w.books !== undefined) w.books = Array.isArray(w.books) ? w.books.filter(b => plain(b) && num(b.s) && club(b.c) && num(b.b) && num(b.d) && plain(b.k)).slice(0, SEASONS).map(b => ({ ...b, k: Object.fromEntries(Object.entries(b.k).filter(([k, v]) => Object.hasOwn(KINDS, k) && num(v))) })) : [];
    if (w.moves !== undefined) w.moves = Array.isArray(w.moves) ? w.moves.filter(m => Array.isArray(m) && num(m[0]) && Object.hasOwn(WAYS, m[1]) && num(m[2]) && typeof m[3] === 'string' && (m[4] === -1 || club(m[4])) && num(m[5]) && club(m[6])).slice(0, MOVES) : [];
  }
  Object.assign(G, { Ledger: { IN, OUT, KINDS, WAYS, book, pay, moved, moves, total, clean } });
}
