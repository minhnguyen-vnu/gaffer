// Gaffer: the yearbook. What every player did in every season, and the manager's own team in detail, competition by competition.
{
  const G = Gaffer, S = G.Season, num = Number.isFinite, plain = o => !!o && typeof o === 'object' && !Array.isArray(o);
  /** The numbers of a player, by place in his list. BEST: highest mark of the team. CLEAN: matches without a goal against, goalkeepers only. */
  const PLAYED = 0, GOALS = 1, ASSISTS = 2, MARKS = 3, BEST = 4, CLEAN = 5, YELLOW = 6, RED = 7, SIZE = 8;
  const COMPS = ['L', 'C', 'E'], MATCHES = [...COMPS, 'K'], WHOLE = 'A'; // league, cup, Europe; and a season of which only the totals are known
  const FULL_MATCH = 60, MOST_ROWS = 15, FEWEST_MEN = 11, FIRST_YEAR = 2026;
  const zeros = n => Array(n).fill(0), compOf = k => k === 'K' ? 'E' : k, two = v => +v.toFixed(2);

  // ---------- the seasons of a player ----------
  const earlier = p => Array.isArray(p.leg) ? p.leg : [];
  /** What he did this season for the club he plays for now: matches, goals, assists, sum of marks. */
  const here = p => [0, 1, 2, 3].map(i => two(Math.max(0, p.st[i] - G.sum(earlier(p), l => l[i + 1]))));
  /** This season, club by club: [club, matches, goals, assists, sum of marks]. The club is -1 when it is not known. */
  function legs(p) {
    const all = [...earlier(p), [p.c, ...here(p)]].filter(l => l[1] > 0), clubs = [...new Set(all.map(l => l[0]))];
    return clubs.map(c => [c, ...[1, 2, 3, 4].map(i => G.sum(all.filter(l => l[0] === c), l => l[i]))]);
  }
  /** Called before a player changes clubs: what he did so far stays with the club he leaves. */
  function left(p) { const h = p.c >= 0 && p.st ? here(p) : [0]; if (h[0] > 0) p.leg = [...earlier(p), [p.c, ...h]]; }
  /** Finished seasons, newest first: { s, to, c, m, g, a, r }. `to` is the last season when several are known only together; `r` is null when no marks were kept. */
  const past = p => (Array.isArray(p.past) ? p.past : []).map(([s, c, m, g, a, r, to]) => ({ s, to: to || s, c, m, g, a, r })).reverse();
  const enter = (p, rows) => { if (rows.length) p.past = [...(Array.isArray(p.past) ? p.past : []), ...rows].slice(-MOST_ROWS); };
  /** The matches of this season that the manager led: [season, step, day, competition, club, opponent, at home, scored, conceded, penalties for, against]. The server writes them down (server/reader.js). */
  function played() {
    const W = G.W, turn = (s, home) => s ? (home ? [s[0], s[1]] : [s[1], s[0]]) : [null, null];
    return S.schedule().filter(g => g.s && W.log?.[g.step]).map(g => { const home = g.h === W.me; return [W.season, g.step, g.date.toLocaleDateString('sv'), g.comp, W.me, home ? g.a : g.h, home, ...turn(g.s, home), ...turn(g.pens, home)]; });
  }
  /** Before the reports are thrown away: the results stay for one more season, so that the account gets them even when the new one has begun. What has been kept of a day stays as it is: after a change of club the reports are still those of the old one. */
  function keep() { const W = G.W; const l = (W.done || []).filter(r => r[0] >= W.season - 1), had = new Set(l.filter(r => r[0] === W.season).map(r => r[1])); W.done = [...l, ...played().filter(r => !had.has(r[1]))]; }
  /** The season is over: write it into the book of every player. Must run before anybody moves or grows older. */
  function close() {
    const W = G.W, name = W.closed && W.history[0]?.club, led = name ? W.clubs.findIndex(c => c.n === name) : W.me, c = led < 0 ? W.me : led, y = year(c); // whoever goes to another club in summer has that one already
    keep();
    for (const p of W.players) enter(p, legs(p).map(([c, m, g, a, r]) => [W.season, c, m, g, a, two(r / m)]));
    for (const p of G.squad(c)) {
      if (!y.men[p.i]) y.men[p.i] = [p.n, p.pos, {}];
      if (!legs(p).some(l => l[0] === c)) enter(p, [[W.season, c, 0, 0, 0, null]]);
    }
  }
  const CAME = 'isbyh'; // the ways to come: see ledger.js
  /** Everybody who belonged to the team in this year, whether he played or not: [{ id, n, pos }]. Years from before those who never played were written down know at least who was signed: the ledger does. */
  function men(y) {
    const out = new Map(Object.entries(y.men).map(([id, [n, pos]]) => [+id, { id: +id, n, pos }])), wrote = id => !!y.men[id];
    if (y.s === G.W.season && y.c === G.W.me) for (const p of G.squad(y.c)) out.set(p.i, { id: p.i, n: p.n, pos: p.pos });
    else for (const [s, way, id, n, , , club] of [...(G.W.moves || [])].reverse()) {
      if (s !== y.s || club !== y.c || wrote(id)) continue;
      if (CAME.includes(way)) out.set(id, { id, n, pos: G.player(id)?.pos || '' }); else out.delete(id);
    }
    return [...out.values()];
  }

  // ---------- the manager's own team ----------
  /** The yearbook of the manager: { from, years: [{ s, c, n, men: { id: [name, position, { L, C, E }] }, t: { L, C, E } }] }, newest first. */
  function book() {
    const W = G.W;
    if (plain(W.annals) && Array.isArray(W.annals.years)) return W.annals;
    W.annals = { from: W.season, years: [] };
    rebuild(); recover(); settle(W);
    return W.annals;
  }
  function year(c = G.W.me) {
    const W = G.W, b = book();
    let y = b.years.find(q => q.s === W.season && q.c === c);
    if (!y) { y = { s: W.season, c, n: G.club(c).n, men: {}, t: {} }; b.years = [y, ...b.years]; }
    return y;
  }
  const add = (list, more) => list.map((v, i) => two(v + more[i]));
  const count = (y, p, k, more) => { const m = y.men[p.i] || [p.n, p.pos, {}]; y.men[p.i] = [p.n, p.pos, { ...m[2], [k]: add(m[2][k] || zeros(SIZE), more) }]; };
  const result = (y, k, f, a) => { y.t = { ...y.t, [k]: add(y.t[k] || zeros(6), [1, +(f > a), +(f === a), +(f < a), f, a]) }; };
  /** Called after every match of the manager, when the marks are final. */
  function own(X, comp) {
    const home = X.h.c.id === G.W.me, us = home ? X.h : X.a, them = home ? X.a : X.h, y = year(), k = compOf(comp), men = [...us.on, ...us.off], top = Math.max(...men.map(x => x.r));
    result(y, k, us.goals, them.goals);
    for (const x of men) count(y, x.p, k, [1, x.g, x.as, x.r, +(x.r === top), +(x.pos === 'GK' && !them.goals && x.mins >= FULL_MATCH), +!!x.y1, +!!x.red]);
  }

  // ---------- careers from before the yearbook ----------
  /** The matches of this season that he led. After a change of club the reports start again, so the first one shows when he came. */
  function ledBy() {
    const W = G.W, all = G.club(W.me).lg ? S.schedule().filter(g => g.s) : [], came = W.history.length > 0 && W.history[0]?.club !== G.club(W.me).n;
    const first = Math.min(...Object.keys(W.log || {}).map(Number));
    return { all, led: came ? all.filter(g => g.step >= first) : all.slice(Math.max(0, all.length - W.career.p)) };
  }
  /** This season again: results from the fixture list, players from the match reports. What the reports do not cover is added as totals. */
  function rebuild() {
    const W = G.W, { all, led } = ledBy();
    if (!led.length) return;
    const y = year();
    for (const g of led) {
      const k = compOf(W.cal[g.step].k), home = g.h === W.me, us = home ? g.s[0] : g.s[1], them = home ? g.s[1] : g.s[0];
      result(y, k, us, them);
      report(y, k, W.log?.[g.step], them);
    }
    if (Object.keys(y.t).some(k => k !== 'L')) y.cards = 1; // bookings in cups were not written down
    for (const p of G.squad(W.me)) {
      const by = y.men[p.i]?.[2] || {}, rest = [PLAYED, GOALS, ASSISTS, MARKS].map(i => two(Math.max(0, p.st[i] - G.sum(Object.values(by), v => v[i]))));
      if (by.L && num(p.y)) by.L[YELLOW] = Math.min(p.y, by.L[PLAYED]);
      if (!rest[PLAYED]) continue;
      if (p.paid || p.bor === W.season) p.leg = [[-1, ...rest]]; // he came during the season
      else if (led.length === all.length) y.men[p.i] = [p.n, p.pos, { ...by, [WHOLE]: [...rest, null, null, null, null] }];
    }
  }
  /** Men who left during this season before the game kept such things: what they did for the manager's team belongs to his club, not to the new one. */
  function settle(W) {
    const men = new Map(W.players.map(p => [p.i, p]));
    for (const y of W.annals.years) if (y.s === W.season && !y.old) for (const [id, m] of Object.entries(y.men)) {
      const p = men.get(+id);
      if (!p || p.c === y.c || !Array.isArray(p.st) || earlier(p).some(l => l[0] === y.c)) continue;
      const free = here(p), did = [PLAYED, GOALS, ASSISTS, MARKS].map(i => two(Math.min(free[i], G.sum(Object.values(m[2]), v => v[i] || 0))));
      if (did[PLAYED]) p.leg = [[y.c, ...did], ...earlier(p)];
    }
  }
  /** The players of one match, from its report. */
  function report(y, k, l, them) {
    if (!Array.isArray(l?.r) || !Array.isArray(l.ev)) return;
    const rows = l.r.filter(x => Array.isArray(x) && G.player(x[0]) && [x[2], x[3], x[4]].every(num)), top = Math.max(...rows.map(x => x[2])), off = l.ev.filter(e => Array.isArray(e) && e[1] === 0).map(e => e[3]), keepers = rows.filter(x => x[1] === 'GK').length;
    for (const [id, pos, r, goals, as] of rows) count(y, G.player(id), k, [1, goals, as, r, +(r === top), +(pos === 'GK' && !them && keepers === 1), 0, +off.includes(id)]);
  }
  /** The seasons before: the records of the manager, less what was done this season. Only when he has led one club all the time and the records are whole. */
  function recover() {
    const W = G.W, name = G.club(W.me).n, h = W.history, men = plain(W.book?.men) ? Object.entries(W.book.men).filter(([, m]) => Array.isArray(m) && typeof m[0] === 'string' && m.slice(1, 4).every(num)) : [];
    if (!h.length || h.some(r => r?.club !== name || typeof r.season !== 'string') || G.sum(men, ([, m]) => m[1]) < FEWEST_MEN * W.career.p) return;
    const now = book().years[0], to = W.season - 1, s = Math.max(FIRST_YEAR, W.season - h.length), y = { s, c: W.me, n: name, old: 1, men: {}, t: {} };
    if (to > s) y.to = to;
    const known = new Map(to > s ? [] : [...(Array.isArray(h[0].team) ? h[0].team : []).filter(x => x?.c === W.me && num(x.r)).map(x => [x.n, x.r]), ...(Array.isArray(h[0].star) && num(+h[0].star[1]) ? [[h[0].star[0], +h[0].star[1]]] : [])]);
    for (const [id, [n, ...sum]] of men) {
      const done = now?.men[id] ? [PLAYED, GOALS, ASSISTS].map(i => G.sum(Object.values(now.men[id][2]), v => v[i])) : zeros(3), v = sum.slice(0, 3).map((x, i) => Math.max(0, x - done[i])), p = G.player(+id), mark = known.get(n) ?? null;
      if (!v[PLAYED]) continue;
      y.men[id] = [n, p?.pos || '', { [WHOLE]: [...v, mark === null ? null : two(mark * v[PLAYED])] }];
      if (p) enter(p, [[s, W.me, ...v, mark, ...(to > s ? [to] : [])]]);
    }
    const t = now ? Object.values(now.t) : [], c = W.career;
    y.t[WHOLE] = [c.p, c.w, c.d, c.l].map((v, i) => Math.max(0, v - G.sum(t, x => x[i])));
    if (Object.keys(y.men).length) book().years = [...book().years, y];
  }

  // ---------- reading ----------
  /** The years at the club he leads now, newest first; this season is always there. */
  const years = () => { const now = year(); return [now, ...book().years.filter(y => y !== now && y.c === G.W.me)]; };
  const merge = lists => Array.from({ length: SIZE }, (_, i) => { const l = lists.map(v => v[i]).filter(num); return l.length ? two(G.sum(l, x => x)) : null; });
  /** One line for every player of these years. `comp` is L, C, E or A for everything. `rated` counts the matches with a known mark; a number that was never kept is null. */
  function lines(list, comp = WHOLE) {
    const men = new Map();
    for (const y of list) for (const [id, [n, pos, by]] of Object.entries(y.men)) {
      const got = comp === WHOLE ? Object.values(by) : by[comp] ? [by[comp]] : [];
      if (!got.length) continue;
      const m = men.get(id) || { id: +id, n, pos, got: [] };
      men.set(id, { ...m, got: [...m.got, ...got] });
    }
    return [...men.values()].map(({ got, ...m }) => ({ ...m, v: merge(got), rated: G.sum(got.filter(v => num(v[MARKS])), v => v[PLAYED]) }));
  }
  /** Matches, wins, draws, defeats, goals for and against of these years. The goals are null when they were not kept. */
  const record = (list, comp = WHOLE) => { const got = list.flatMap(y => comp === WHOLE ? Object.values(y.t) : y.t[comp] ? [y.t[comp]] : []); return Array.from({ length: 6 }, (_, i) => got.some(t => !num(t[i])) ? null : G.sum(got, t => t[i])); };

  // ---------- files ----------
  /** A career from a file: what does not look like a yearbook is left out, and so is a player whose numbers are damaged. */
  function clean(w) {
    const row = (l, min) => Array.isArray(l) && l.length >= min && l.length <= SIZE && l.every(v => v === null || num(v)), club = c => c === -1 || !!w.clubs[c];
    const lists = (o, min) => plain(o) && Object.entries(o).every(([k, v]) => (k === WHOLE || COMPS.includes(k)) && row(v, min));
    const man = m => Array.isArray(m) && typeof m[0] === 'string' && (m[1] === '' || G.POS.includes(m[1])) && lists(m[2], 4);
    const whole = y => plain(y) && num(y.s) && (y.to === undefined || num(y.to)) && !!w.clubs[y.c] && plain(y.men) && lists(y.t, 4);
    if (w.annals !== undefined && !(plain(w.annals) && num(w.annals.from) && Array.isArray(w.annals.years) && w.annals.years.every(whole))) delete w.annals;
    if (w.annals) w.annals.years = w.annals.years.map(y => ({ ...y, men: Object.fromEntries(Object.entries(y.men).filter(([id, m]) => num(+id) && man(m))) }));
    for (const p of w.players) {
      if (p.past !== undefined && !(Array.isArray(p.past) && p.past.every(l => row(l, 6) && num(l[0]) && num(l[2]) && num(l[3]) && num(l[4]) && club(l[1])))) delete p.past;
      if (p.leg !== undefined && !(Array.isArray(p.leg) && p.leg.every(l => row(l, 5) && l.every(num) && club(l[0])))) delete p.leg;
    }
    const match = r => Array.isArray(r) && r.length === 11 && [r[0], r[1], r[4], r[5], r[7], r[8]].every(Number.isInteger) && !!w.clubs[r[4]] && !!w.clubs[r[5]] && /^\d{4}-\d\d-\d\d$/.test(r[2]) && MATCHES.includes(r[3]) && typeof r[6] === 'boolean' && [r[9], r[10]].every(v => v === null || Number.isInteger(v));
    if (w.done !== undefined) w.done = Array.isArray(w.done) ? w.done.filter(match) : [];
    if (w.annals) settle(w);
  }

  Object.assign(G, { Annals: { PLAYED, GOALS, ASSISTS, MARKS, BEST, CLEAN, YELLOW, RED, COMPS, WHOLE, FIRST_YEAR, book, own, close, played, keep, men, left, legs, past, years, lines, record, clean } });
}
