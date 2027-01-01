// Gaffer: new men need time. Whoever changes clubs plays a little below his best until he has settled in: another country and another language make it longer, somebody who speaks his language makes it shorter. It holds for every club.
{
  const G = Gaffer, { clamp } = G;
  const NEW = .6, ABROAD = .7, TONGUE = .9, HELP = .5, YOUNG = [20, .3], OLD = [32, .2], MOST = 3; // points of his rating: the club, the country, the language (times HELP when somebody speaks it too), his age
  const DAY = .03, MATCH = .06, LESSONS = 1.7, WEEK = 7, SHOWN = .3, STAY = 2, LOYAL = 5; // points that come back in a day and with a match; how much faster with a teacher; from how much on it is worth a word; seasons for which a man stays where he has gone; and how many of ten for one more
  /** What is spoken where, and what people from there speak besides. */
  const TALK = { ENG: ['en'], ESP: ['es'], ITA: ['it'], GER: ['de'], FRA: ['fr'], POR: ['pt'], NED: ['nl', 'en'], BEL: ['nl', 'fr'], TUR: ['tr'], VIE: ['vi'] };
  const FROM = Object.fromEntries(Object.entries({
    en: 'ENG SCO WAL NIR IRL USA CAN AUS NZL JAM NGA GHA RSA ZIM ZAM KEN UGA GAM SLE TRI GRN LBR SUR', es: 'ESP ARG URU COL MEX ECU CHI VEN PAR PRY PER PAN CRC HON BOL DOM EQG CUB SLV', pt: 'POR BRA ANG CPV GNB MOZ', fr: 'FRA BEL SEN CIV MLI CMR COD DRC GUI BFA ALG MAR TUN GAB TOG TGO COM GLP MTQ HAI CGO CTA CAF BEN NIG NGR MAD BDI CHA GUF LUX SUI',
    de: 'GER AUT SUI CHE SWI LUX', it: 'ITA SUI SLO', nl: 'NED BEL SUR CUW', tr: 'TUR AZE', vi: 'VIE', 'en+': 'NED DEN NOR SWE FIN ISL GER AUT',
  }).flatMap(([l, list]) => list.split(' ').map(n => [n, l.slice(0, 2)])).reduce((m, [n, l]) => m.set(n, [...(m.get(n) || []), l]), new Map()));
  const speaks = (p, ctry) => p.nat === ctry || (TALK[ctry] || ['en']).some(l => (FROM[p.nat] || []).includes(l));
  const home = p => p.c >= 0 ? G.club(p.c).ctry : null;
  /** Somebody of the same country who is at home in this team already. */
  const friend = (p, c = p.c) => G.squad(c).filter(q => q !== p && q.nat === p.nat && !(q.set > SHOWN)).sort((a, b) => b.o - a.o)[0] || null;
  /** He has just come from the club `from`, or from nowhere (-1). */
  function arrive(p, from) {
    back(p);
    if (p.c < 0) return;
    p.came = G.W.season;
    p.set = need(p, from, p.c);
    if (!abroad(p, from, p.c) || speaks(p, home(p))) delete p.far; else p.far = 1;
  }
  const abroad = (p, from, to) => { const { ctry } = G.club(to); return p.nat !== ctry && (from < 0 || G.club(from).ctry !== ctry); };
  /** How much a man who comes from the club `from` misses at first at the club `to`. */
  function need(p, from, to) {
    const { ctry } = G.club(to), far = abroad(p, from, to), tongue = far && !speaks(p, ctry);
    return +clamp(NEW + (far ? ABROAD : 0) + (tongue ? TONGUE * (friend(p, to) ? HELP : 1) : 0) + (p.age <= YOUNG[0] ? YOUNG[1] : p.age >= OLD[0] ? OLD[1] : 0), 0, MOST).toFixed(2);
  }
  function less(p, v) { const left = +(p.set - v * (p.les ? LESSONS : 1)).toFixed(2); if (left > 0) p.set = left; else { delete p.set; delete p.les; delete p.far; } }
  const day = p => less(p, DAY), match = p => less(p, MATCH);
  /** He is back where he comes from, as after a loan. */
  const back = p => { delete p.came; delete p.set; delete p.les; delete p.far; };
  const weeks = p => Math.max(1, Math.round(p.set / (DAY * (p.les ? LESSONS : 1)) / WEEK));
  /** Did he come so lately that no club would sell him again? After two seasons some go on, before that hardly anybody does. */
  const lately = p => p.came !== undefined && (G.W.season - p.came < STAY || (G.W.season - p.came === STAY && (p.i * 7919 + G.W.season * 31) % 10 < LOYAL)); // the same answer all season long, however often somebody asks
  /** What a teacher costs, and whether one would help. */
  const price = p => Math.max(10, Math.round(p.w * 2 / 10) * 10), learns = p => p.c === G.W.me && p.set > SHOWN && !p.les && !!p.far;
  /** What there is to say about it, as sentences, or null. */
  function word(p) {
    if (!(p.set > SHOWN) || p.c < 0) return null;
    const q = friend(p), strange = !!p.far, n = weeks(p);
    return [`He is still settling in, about ${n} more ${n > 1 ? 'weeks' : 'week'}. Until then he plays below his best.`, strange ? p.les ? 'He has a teacher for the language.' : q ? `${q.n} speaks his language and helps him.` : 'Nobody in the team speaks his language.' : ''].filter(Boolean);
  }
  /** What the manager should know before he buys him. */
  function outlook(p) {
    const me = G.W.me, n = Math.round(need(p, p.c, me) / DAY / WEEK), q = friend(p, me), strange = home(p) !== G.club(me).ctry && !speaks(p, G.club(me).ctry);
    return `Would need about ${n} weeks to settle in${!strange ? '' : q ? `, with ${q.n} to help him` : ': nobody in your team speaks his language'}.`;
  }
  /** Pays a teacher. Returns what came of it, in words. */
  function teach(p) {
    const me = G.club(G.W.me);
    if (!learns(p)) return null;
    if (price(p) > me.budget) return `A teacher costs ${G.money(price(p))}.`;
    G.Ledger.pay('sign', -price(p)); p.les = 1;
    return `${p.n} has lessons every day now and settles in faster.`;
  }
  function clean(w) { for (const p of w.players) { if (p.came !== undefined && !(Number.isInteger(p.came) && p.came <= w.season && p.c >= 0)) delete p.came; if (p.set !== undefined && !(Number.isFinite(p.set) && p.set > 0 && p.set <= MOST)) delete p.set; if (p.les !== undefined && (p.les !== 1 || !p.set)) delete p.les; if (p.far !== undefined && (p.far !== 1 || !p.set)) delete p.far; } }
  Object.assign(G, { Settle: { arrive, lately, day, match, back, weeks, price, learns, word, outlook, teach, speaks, clean } });
}
