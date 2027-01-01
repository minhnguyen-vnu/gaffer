// The rules of what came with the phone version, without a browser: the books of the club, a match that is cut short and goes on, and older careers that know nothing of either. Run: node tests/club.js [seed]
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js', DEALS = 12;
let seed = Number(process.argv[2]) || 5, failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const kept = {};
Object.assign(global, { window: global, addEventListener() {}, localStorage: { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } } });
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });

const G = global.Gaffer, { Season: S, Market: M, Ledger: L, Deals: D } = G, me = () => G.club(G.W.me);
const begin = name => { G.newWorld(G.parse().clubs.find(c => c.n.startsWith(name)).id, '', true); S.startSeason(); };
/** What the books say must be in the budget now. */
const due = () => { const b = L.book(); return b.b + G.sum(Object.values(b.k), v => v); }, adds = text => check(due() === me().budget, `${text}: the books say ${due()}, the budget is ${me().budget}`);

// ---------- the books ----------
begin('Brighton');
adds('a new career');
check(L.book().d === 0, 'the books of a new career begin with the season');
let bought = 0, sold = 0, lent = 0;
for (let i = 0; i < DEALS; i++) {
  const mine = G.squad(G.W.me).filter(p => p.pos !== 'GK' && p.lp < 0).sort((a, b) => a.o - b.o)[0], to = G.W.clubs.find(c => c.id !== G.W.me && c.budget > 5000);
  if (i % 3 === 0 && M.sell(mine, to, 1200)) sold++;
  if (i % 3 === 1) { const p = G.W.players.find(q => q.c >= 0 && q.c !== G.W.me && q.lp < 0 && !q.paid && q.v < 9000 && q.o > 66 && !M.terms(q).no && !G.Stance.closed(q)), t = p && D.open(p); if (p && G.squad(G.W.me).length < M.MAX_SQUAD) { t.stage = 'player'; t.deal = { cash: 2500, swap: [] }; if (D.finish(p, { wage: 20, years: 3, role: 2, bonus: 100 }).ok) bought++; } }
  if (i % 3 === 2) { const p = G.squad(G.W.me).find(q => G.Club.canLoan(q)); if (p && G.Club.loanOut(p).ok) lent++; }
}
adds(`${bought} bought, ${sold} sold, ${lent} lent`);
const l = L.moves(G.W.season, G.W.me);
check(bought && sold && lent && l.filter(m => m.way === 'i').length === bought && l.filter(m => m.way === 'o').length === sold && l.filter(m => m.way === 'l').length === lent, 'everybody who came or went is noted once');
check(L.book().k.buy === -2500 * bought && L.book().k.sign === -100 * bought && L.book().k.sold === 1200 * sold, 'fees stand where they belong');
G.Club.build('s'); adds('a building');
while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); for (const m of [...G.W.inbox]) if (m.k === 'event') M.resolve(m, 0); G.W.inbox = []; }
adds('a whole season with every question answered');
check(L.book().k.tix > 0 && L.book().k.win > 0, 'tickets and prize money came in');
const was = L.book();
G.W.inbox = [{ k: 'event', id: 'fans', p: -1, t: 'x', till: 400 }, { k: 'youth', p: -1, t: 'Youth day' }];
const men = new Set(G.squad(G.W.me).map(p => p.i));
S.closeSeason(); S.rollover();
const now = new Set(G.squad(G.W.me).map(p => p.i)), summer = L.moves(G.W.season, G.W.me), came = [...now].filter(i => !men.has(i)), left = [...men].filter(i => !now.has(i));
const net = i => summer.reduce((n, m) => n + (m.i === i ? m.came ? 1 : -1 : 0), 0);
check(came.length && left.length && [...came, ...left, ...summer.map(m => m.i)].every(i => net(i) === now.has(i) - men.has(i)), `${came.length} came and ${left.length} left in summer, and the notes say the same`);
check(!G.W.inbox.length, 'questions of the old season are gone');
check(L.book() !== was && L.book().s === was.s + 1 && G.W.books[1] === was, 'a new season has a page of its own'); adds('a new season');

// ---------- an older career, and a file somebody has edited ----------
const bare = JSON.parse(G.Save.pack(G.W)); delete bare.books; delete bare.moves;
G.W = G.Save.read(JSON.stringify(bare)); M.playStep(null); adds('a career without books');
const wild = JSON.parse(G.Save.pack(G.W));
Object.assign(wild, { books: [{ s: 1, c: 99999, b: 1, d: 0, k: {} }, { s: 2026, c: 0, b: 5, d: 0, k: { tix: 'x', evil: 3, win: 4 } }, 7, null], moves: [[2026, 'i', 1, '<b>x', -1, 5, 0], [2026, '?', 1, 'x', -1, 5, 0], 'no', [2026, 'i', 1, 'x', 4e5, 5, 0]] });
const w = G.Save.read(JSON.stringify(wild));
check(JSON.stringify(w.books) === '[{"s":2026,"c":0,"b":5,"d":0,"k":{"win":4}}]' && JSON.stringify(w.moves) === '[[2026,"i",1,"bx",-1,5,0]]', 'only what the game could have written stays in the books');
for (const no of [5, 'x', { a: 1 }, null]) { const q = G.Save.read(JSON.stringify({ ...wild, books: no, moves: no })); if (!Array.isArray(q.books) || q.books.length || q.moves.length) check(false, `books that are ${JSON.stringify(no)}`); }

// ---------- a match that is cut short ----------
begin('Liverpool');
const fx = () => { while (!S.matches().some(m => m.h === G.W.me || m.a === G.W.me)) M.playStep(null); return S.matches().find(m => m.h === G.W.me || m.a === G.W.me); };
for (const cut of [1, 30, 50, 80]) {
  const m = fx(), X = G.Match.create(G.club(m.h), G.club(m.a), { ...m.opts, auto: true });
  while (X.min < cut && !X.done) X.step();
  const text = JSON.stringify(X.freeze()), Y = G.Match.create(G.club(m.h), G.club(m.a), { ...m.opts, auto: true }, JSON.parse(text)), at = X.min, now = seed;
  check(JSON.stringify(Y.freeze()) === text && Y.h.on.every(x => x.p === G.player(x.p.i)), `a match that stops at ${at}' is the same when it goes on`);
  X.run(); const one = JSON.stringify([X.h.goals, X.a.goals, X.ev]);
  seed = now; Y.run();
  check(JSON.stringify([Y.h.goals, Y.a.goals, Y.ev]) === one, `and it ends as it would have: ${X.h.goals}-${X.a.goals}`);
}

// ---------- milestones ----------
{
  G.newWorld(G.parse().clubs.find(c => c.n === 'Brighton').id, '', true); S.startSeason();
  const all = () => Object.fromEntries(G.Medals.all().map(m => [m.id, m])), has = id => !!all()[id].at, id = G.W.me, man = G.squad(id)[4], big = G.W.clubs.find(c => c.rep > me().rep + 5), small = G.W.clubs.find(c => c.rep < me().rep - 3);
  const goal = (i, m) => ({ t: 'goal', i, m }), side = (c, goals, on = []) => ({ c, goals, on, off: [] }), game = (us, them, opp, ev, on, pens) => ({ h: side(opp, them), a: side(me(), us, on), ev, pens });
  check(Object.values(all()).length > 25 && !Object.values(all()).some(m => m.at), 'a new career has no milestones yet');
  G.Medals.match(game(0, 2, small, [goal(0, 3), goal(0, 5)]));
  check(!Object.values(all()).some(m => m.at), 'a defeat is none');
  G.Medals.match(game(3, 2, big, [goal(0, 3), goal(0, 5), goal(1, 50), goal(1, 70), goal(1, 89)], [{ p: { ...man, age: 18 }, g: 3 }]));
  check(['back', 'late', 'giant', 'hat', 'boy'].every(has) && !has('pens'), 'two goals down, won in the last minute at a much stronger club, three goals of a boy of 18');
  check(G.Medals.news().length === 5 && !G.Medals.news().length && G.W.news.filter(n => /^Milestone: /.test(n.t)).length === 5, 'each is told once');
  G.Medals.match(game(1, 1, small, [goal(1, 3), goal(0, 5)], [], [3, 4])); check(has('pens'), 'penalties won');
  const n = Object.keys(G.W.medals).length;
  G.Medals.match(game(1, 1, small, [goal(1, 3), goal(0, 5)], [], [3, 4])); check(Object.keys(G.W.medals).length === n, 'nothing is reached twice');
  const back = G.Save.read(G.Save.pack(Object.assign(G.W, { cal: G.W.cal, medals: { ...G.W.medals, wrong: [1, 1], w50: ['x', 1], w200: [2026, 9999] } })));
  check(Object.keys(back.medals).sort().join() === ['back', 'boy', 'giant', 'hat', 'late', 'pens'].join(), 'a file brings only what this game knows');
  G.Medals.news(); delete G.W.medals; Object.assign(G.W.career, { w: 60, p: 90 }); G.W.trophies = [[G.LEAGUES.ENG.name, '2026/27', me().n]]; G.W.news = [];
  G.Medals.check();
  check(has('win') && has('w50') && has('league') && !has('w200') && G.W.news.length === 1 && !G.Medals.news().length, 'an older career gets those of its past, with one piece of news');
}
// ---------- borrowing with the right to buy ----------
{
  const P = G.People, find = () => G.W.players.find(p => p.c >= 0 && p.c !== G.W.me && !P.refuses(p) && p.v > 800 && P.fixed(p) < me().budget - P.dearer(p));
  begin('Brighton'); const p = find(), from = G.club(p.c), sum = P.fixed(p), had = me().budget, cost = P.dearer(p), r = P.borrow(p, true);
  check(r.ok && p.c === G.W.me && p.lp === from.id && p.opt === sum && me().budget === had - cost && cost > P.fee(p) && P.options().includes(p), `${p.n} is borrowed from ${from.n} for ${cost}, to be bought for ${sum}`); adds('a loan with the right to buy');
  p.v *= 3; const w = G.Save.read(G.Save.pack(G.W)); check(w.players.find(x => x.i === p.i).opt === sum, 'the price is saved, and does not change with his value');
  const budget = me().budget; me().budget = sum - 1; check(!P.keep(p).ok && p.lp === from.id, 'not without the money'); me().budget = budget; p.mor = 10; check(!P.keep(p).ok, 'not when he is unhappy'); p.mor = 70;
  const k = P.keep(p); check(k.ok && p.c === G.W.me && p.lp === -1 && p.opt === undefined && p.ct > G.W.season && me().budget === budget - sum && !P.keep(p).ok, `${k.text}`); adds('and he is bought');
  const q = find(), home = q.c; P.borrow(q, true); const s = find(); if (s) { P.borrow(s); check(!P.optional(s) && !P.keep(s).ok, 'an ordinary loan gives no right'); }
  while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; } S.closeSeason(); S.rollover();
  check(p.c === G.W.me && (q.gone || q.c !== G.W.me) && q.lp === -1 && home !== G.W.me && q.opt === undefined, 'in summer the one who was bought stays, and the other one goes back');
}

// ---------- new men ----------
// A striker who is bought and never plays must not vanish: he is offered a place, and he is in the numbers of that season for good.
{
  const Q = G.Squads, A = G.Annals;
  begin('Brighton'); me().budget = 200000; me().wageCap *= 3;
  const buy = pos => { const p = G.W.players.find(q => q.pos === pos && q.c >= 0 && q.c !== G.W.me && q.lp < 0 && q.o > 82 && !M.terms(q).no), t = D.open(p); t.stage = 'player'; t.deal = { cash: 9000, swap: [] }; return D.finish(p, { wage: p.w, years: 4, role: 2, bonus: 0 }).ok ? p : null; };
  const p = buy('ST'), keeper = buy('GK'), at = Q.fits(p), in11 = () => Q.lineup().xi.includes(p.i);
  check(p && Q.fresh(p) && Q.waiting().includes(p) && !in11(), `${p.n} is bought and has no place yet: he is waiting`);
  check(at.gain > 0 && at.s > 0 && at.out.c === G.W.me && Q.fits(keeper)?.s === 0, `the place where he brings the most: ${at.pos}, ${at.gain} better than ${at.out.n}; a goalkeeper only goes in goal`);
  while (G.W.cal[G.W.step].k !== 'end') { p.inj = 0; if (in11()) Q.edit(Q.lineup().xi.map(i => i === p.i ? at.out.i : i)); p.st = [0, 0, 0, 0]; p.leg = undefined; if (G.W.annals) delete G.W.annals.years[0]?.men[p.i]; M.playStep(null); G.W.inbox = []; }
  delete p.leg; p.st = [0, 0, 0, 0]; delete A.years()[0].men[p.i];
  check(A.men(A.years()[0]).some(m => m.id === p.i), 'he is among the men of the season while it lasts');
  S.closeSeason(); S.rollover();
  const y = A.years().find(q => q.s === G.W.season - 1), has = q => A.men(q).some(m => m.id === p.i && m.pos === 'ST');
  check(has(y) && !A.lines([y]).some(m => m.id === p.i) && A.past(p)[0].c === G.W.me && A.past(p)[0].m === 0, 'and afterwards, with no match, in the season and in his career');
  const w = G.Save.read(G.Save.pack(G.W)); check(w.annals.years.find(q => q.s === y.s).men[p.i] && w.players.find(q => q.i === p.i).past.length === p.past.length, 'a career that is read back still knows it');
  delete y.men[p.i]; check(has(y), 'a season from before this was written down finds him in the ledger');
  check(!Q.fresh(p) && !Q.waiting().includes(p), 'a year later he is not new any more');
  // a new man who stands in for somebody is on the pitch, and nothing is offered
  begin('Brighton'); me().budget = 200000; me().wageCap *= 3;
  const q = buy('ST'), hole = Q.fits(q); hole.out.inj = 3; const inn = Q.lineup().xi.includes(q.i);
  check(inn && Q.fits(q) === null && !Q.waiting().includes(q), `${q.n} stands in for ${hole.out.n}: he is not waiting`);
  // another club in summer: the season belongs to the club he has led
  hole.out.inj = 0; while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; }
  const old = G.W.me, idle = G.squad(old).filter(x => !x.st[0]).map(x => x.i), to = G.W.clubs.find(c => c.lg === 'ESP').id; S.closeSeason(); G.W.me = to; S.rollover(true); M.takeJob(to);
  const { years } = G.W.annals; check(idle.length && idle.every(i => years.find(x => x.s === G.W.season - 1 && x.c === old).men[i]) && !years.some(x => x.s === G.W.season - 1 && x.c === to), `the ${idle.length} who never played are in the season of the old club, and the new club has none`);
}

// ---------- the staff ----------
{
  const T = G.Staff, D = G.Days;
  begin('Brighton'); me().wageCap = Math.round(G.wages(G.W.me) * 1.5);
  check(!T.wages() && T.legs() === 1 && T.healing() === 1 && T.growth({ age: 18 }) === 1 && T.guess(G.W.players[0], 5000) === null, 'without a staff nothing changes');
  const l = Object.keys(T.JOBS).map(k => T.choice(k)), same = Object.keys(T.JOBS).map(k => T.choice(k));
  check(JSON.stringify(l) === JSON.stringify(same) && l.every(q => q.length === 3 && new Set(q.map(x => x.n)).size === 3 && q.every(x => x.s >= 1 && x.s <= T.TOP && x.w > 0)), `whoever looks twice sees the same people: ${l[0].map(x => `${x.n} ${x.s}, ${x.w}`).join('; ')}`);
  const room = M.room(), p = G.squad(G.W.me).find(q => !q.inj), before = D.gain(p, D.now() + 1), x = l[0][0];
  check(T.hire('f', x.n).ok && M.room() === room - x.w && D.gain(p, D.now() + 1) > before && T.stars('f') === x.s, `${x.n} is paid out of the room for wages, and the legs recover faster`);
  check(!T.hire('f', 'Nobody').ok && !T.hire('zz', x.n).ok && !T.hire('constructor', x.n).ok, 'only for a job that there is, and only who is there');
  const y = T.choice('f')[0], money = me().budget, pay = T.farewell('f');
  check(!T.choice('f').some(q => q.n === x.n) && T.hire('f', y.n).ok && me().budget === money - pay && T.wages() === y.w, 'whoever is replaced gets the rest of the pay'); adds('another fitness coach');
  T.hire('s', T.choice('s')[0].n); const near = G.W.players.filter(q => q.c >= 0 && q.v > 5000).slice(0, 300).map(q => T.guess(q, 10000) / 10000 - 1), off = Math.max(...near.map(Math.abs));
  check(off > .01 && off <= .2 - .03 * T.stars('s') + .01, `a scout with ${T.stars('s')} stars is wrong by ${Math.round(off * 100)}% at most`);
  const w = G.Save.read(G.Save.pack(G.W)); check(JSON.stringify(w.staff) === JSON.stringify(G.W.staff), 'the staff is saved');
  for (const bad of [5, null, { c: 1e9, l: {} }, { c: 1, l: { f: { n: 'x', s: 9, w: 1 }, zz: { n: 'x', s: 1, w: 1 }, y: { n: 'x', s: 2, w: -5 }, d: { n: 5, s: 1, w: 1 } } }]) { const v = { staff: bad, clubs: G.W.clubs }; T.clean(v); check(!v.staff || !Object.keys(v.staff.l).length, `nonsense is thrown away: ${JSON.stringify(bad)}`); }
  me().wageCap = G.wages(G.W.me) + T.wages(); check(!T.hire('d', T.choice('d')[0].n).ok, 'nobody comes without room for the wage');
  const old = G.W.me; G.W.me = G.W.clubs.find(c => c.lg === me().lg && c.id !== old).id; check(!T.wages() && !T.stars('f'), 'at another club there is nobody yet'); G.W.me = old;
  check(T.go('f').ok && !T.go('f').ok && !T.stars('f'), 'and somebody can go'); adds('somebody left');
  G.W.staff = { c: G.W.me, l: { d: { n: 'A Doctor', s: 5, w: Math.round(G.wages(G.W.me) * .12) } } }; me().wageCap = 1; G.W.euNext = { ucl: [], uel: [] }; G.setupClubSeason(me(), 0);
  check(M.room() > 0, `after the summer the room for wages counts the staff: ${M.room()}`);
  me().wageCap = 1; me().budget = 1e9; check(M.room() < 0 && T.hire('d', T.choice('d').at(-1).n).ok, 'somebody cheaper may come although there is no room');
  check(!T.hire('y', T.choice('y')[0].n).ok, 'but nobody new');
  const left = G.W.me; M.takeJob(G.W.clubs.find(c => c.lg === me().lg && c.id !== left).id, true); G.W.me = left; check(!T.wages(), 'whoever comes back to an old club does not find the old staff');
}

// ---------- friendlies ----------
{
  const F = G.Friendly;
  begin('Hải Phòng'); G.W.players.forEach(p => { p.lp = -1; }); while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; } G.W.lg.VIE.tab[G.W.me].pts += 99; /* they stay in the league */ S.closeSeason(); S.rollover(); G.W.inbox = [];
  const [d, other] = G.Days.FRIENDLIES, usual = F.opponent(d), g = F.guests(d), all = Object.values(g).flat(), pick = g.hard[0], text = d => G.Diary.on(d).find(e => e[0] === 'friendly')?.[1] || '';
  check(all.length >= 6 && new Set(all).size === all.length && all.every(c => F.may(c) && c.lg !== me().lg) && all.every(c => Object.keys(g).find(k => g[k].includes(c)) === F.kind(c)), `clubs to invite: ${Object.entries(g).map(([k, l]) => `${k} ${l.map(c => c.n).join(', ')}`).join('; ')}`);
  check(text(d).includes(usual.n) && F.ask(d, pick.id) && F.opponent(d) === pick && text(d).includes(pick.n) && F.opponent(other) !== pick, `${pick.n} come instead of ${usual.n}, and the diary knows`);
  const top = [...G.W.clubs].sort((a, b) => b.rep - a.rep)[0], near = G.W.clubs.find(c => c.lg === me().lg && c.id !== me().id);
  check(!F.ask(d, top.id) && !F.ask(d, near.id) && !F.ask(d, me().id) && !F.ask(d + 1, pick.id) && !F.ask(d, 1e6), `${top.n}, a club of the own league and nonsense do not come`);
  check(F.find('ha noi').length === 0 && F.find(' ARSEN')[0]?.n === 'Arsenal' && !F.find('  ').length, 'clubs are found by a part of their name');
  const again = G.Save.read(G.Save.pack(G.W)); check(again.mates[1][d] === pick.id, 'the choice is saved');
  for (const bad of [5, [1], [1, []], ['a', {}], [1, { [d]: 1e9, 99: 3, x: 1 }], null]) { const w = { mates: bad, clubs: G.W.clubs }; F.clean(w); check(w.mates === undefined || !Object.keys(w.mates[1]).length, `nonsense is thrown away: ${JSON.stringify(bad)}`); }
  const before = G.club(G.W.me).budget; while (G.Days.now() < d) G.Days.live(); G.W.inbox = [];
  check(G.W.news.some(n => n.t.startsWith('Friendly:') && n.t.includes(pick.n)) && !F.ask(d, usual.id) && me().budget > before, `played: ${G.W.news.find(n => n.t.startsWith('Friendly:')).t}`); adds('a friendly');
}
// ---------- transfer money that is not spent ----------
{
  begin('Brighton'); G.W.euNext = { ucl: [], uel: [] }; const c = me(), grown = left => { const was = c.budget; G.W.history = []; G.setupClubSeason(c, left); const now = c.budget; c.budget = was; return now; }, usual = grown(0) / .75, two = grown(usual * 2) - grown(usual), one = grown(usual) - grown(0);
  check(Math.abs(one / usual - .7) < .02 && Math.abs(two / usual - .3) < .02, `of a usual budget 70% stays over the summer (${(one / usual * 100).toFixed(0)}%), of what lies above it 30% (${(two / usual * 100).toFixed(0)}%)`);
}

// ---------- new men settle in, injured ones come back ----------
begin('Arsenal');
{
  const W = G.W, T = G.Settle, by = n => W.players.find(p => p.n === n), to = n => W.clubs.find(c => c.n === n).id, go = (n, c) => { const p = by(n); G.move(p, to(c)); return p; };
  const own = go('Cole Palmer', 'Arsenal'), far = go('Kylian Mbappé', 'Arsenal');
  check(own.set < far.set && own.set > 0 && !W.players.some(p => p.set && p !== own && p !== far), `who comes from the same league needs less time: ${own.set} and ${far.set}`);
  const at = G.today(far, far.pos), need = far.set; delete far.set; check(Math.abs(G.today(far, far.pos) - at - need) < 1e-9, 'a new man plays so much below his best'); far.set = need;
  const say = T.outlook(by('Lamine Yamal')); check(/^Would need about \d+ weeks/.test(say), say);
  const p = go('Eldor Shomurodov', 'Arsenal') ?? far; if (T.learns(p)) { const was = me().budget, n = T.weeks(p); T.teach(p); check(me().budget === was - T.price(p) && T.weeks(p) < n && !T.learns(p), 'a teacher costs money and makes it faster'); adds('a teacher'); }
  const back = G.Save.read(G.Save.pack(W)); check(back.players.find(q => q.i === far.i).set === far.set, 'it goes along in the save');
  const bad = JSON.parse(G.Save.pack(W)); Object.assign(bad.players.find(q => q.i === far.i), { set: 'x', les: 7, ail: [99, 2] }); const mended = G.Save.read(JSON.stringify(bad)).players.find(q => q.i === far.i); check(mended.set === undefined && mended.les === undefined && mended.ail === undefined, 'nonsense in a file is thrown away');
  const ill = by('Bukayo Saka'); ill.form = 7.5; G.Days.hurt(ill, 9); check(!!G.Ailing.name(ill), `he has ${G.Ailing.name(ill)}`);
  const few = by('Declan Rice'); G.Days.hurt(few, 1); let days = 0;
  while (ill.inj || far.set || p.set) { if (++days > 200) break; if (W.cal[W.step].k === 'end') break; M.playStep(null); W.inbox = []; }
  check(T.lately(far) && T.lately(own), 'who has just come is not sold again'); { const was = far.came, old = W.players.filter(q => q.c >= 0).slice(0, 400).map(q => ({ ...q, came: W.season - 2 })), on = old.filter(T.lately).length; far.came = W.season - 3; check(!T.lately(far) && on > 120 && on < 280 && old.every(q => T.lately(q) === T.lately(q)), `after two seasons half of them may go (${400 - on} of 400), after three all`); far.came = was; }
  check(!ill.inj && !ill.ail && !few.ail && !far.set && !p.set, 'after a while all of them are at home, and fit again');
  check(W.news.concat(Object.values(W.diary || {}).flat()).length > 0 && W.players.filter(q => q.set).every(q => q.set <= 3), 'nobody misses more than three points');
}
// ---------- reserve sides, and who breaks easily ----------
begin('Arsenal');
{
  const W = G.W, r = W.clubs.find(c => c.own !== undefined), top = G.club(r.own), bar = () => [...G.squad(top.id)].sort((a, b) => b.o - a.o)[20]?.o ?? 0, star = G.squad(r.id).find(p => p.pos !== 'GK' && p.lp < 0), all = W.players.length;
  star.o = bar() + 4; G.Renewal.reserves();
  check(star.c === top.id && !star.set && G.squad(r.id).length > 17 && G.squad(top.id).length > 17 && W.players.length === all, `${star.n} is too good for ${r.n} and goes up to ${top.n}`);
  const f = W.players.map(p => G.Ailing.frail(p)); check(Math.min(...f) >= .6 && Math.max(...f) < 2.6 && G.Ailing.frail({ i: 5, age: 35 }) > G.Ailing.frail({ i: 5, age: 25 }), `some are hurt more easily than others: ${Math.min(...f).toFixed(1)} to ${Math.max(...f).toFixed(1)}`);
}
process.exit(failed ? 1 : 0);
