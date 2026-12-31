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

// ---------- contracts that run out ----------
begin('Everton');
{
  const men = G.squad(G.W.me).sort((a, b) => b.o - a.o), D = G.Signed, c = G.club(G.W.me); men.forEach((p, i) => { p.ct = G.W.season + (i % 3 === 0 && p.lp < 0 ? 0 : 2); p.mor = 70; }); men[3].mor = 10;
  const l = D.advice(), yes = l.filter(a => a.can), room = M.room(), purse = c.budget; check(l.length === D.ending().length && yes.length > 1 && yes.length < l.length && l.every(a => a.why), `the assistant would keep ${yes.length} of ${l.length} whose contracts end`);
  check(!l.find(a => a.p === men[3])?.can, 'nobody signs who is very unhappy'); check(!Object.keys(G.W.talks).length, 'to look at it changes nothing');
  const more = G.sum(yes, a => a.ask.wage - a.p.w), signed = D.renew(); check(signed.length === yes.length && signed.every(p => p.ct > G.W.season && p.role === yes.find(a => a.p === p).ask.role && p.listed === 0) && M.room() === room - more && M.room() >= 0 && c.budget === purse - G.sum(yes, a => a.ask.bonus), 'they sign for what they ask, and there is money for all of it');
  const old = men.find(p => p.lp < 0 && !signed.includes(p) && p.ct > G.W.season); old.age = 36; old.ct = G.W.season; const ask = G.Deals.asks(old); G.Deals.finish(old, ask); check(ask.years === 1 && old.ct === G.W.season + 1, 'one more year means one more year, not until this June');
  G.W.season++; check(![...Array(200)].some(() => G.Renewal.stops(old)), 'and he plays until it ends'); old.ct = G.W.season - 1; check([...Array(200)].some(() => G.Renewal.stops(old)), 'then he may stop'); G.W.season--;
  { const q = G.squad(G.W.me).find(x => x.age < 28 && x.pos !== 'GK'), had = q.ct; q.ct = G.W.season; const t = G.Deals.open(q); t.shut = 1; check(!G.Signed.advice().find(a => a.p === q).can, 'whoever broke off the talks is not signed by one tap'); q.ct = had; delete G.W.talks['r' + q.i]; }
  c.wageCap = 0; for (const p of signed) p.ct = G.W.season; check(!D.advice().some(a => a.can && a.ask.wage > a.p.w), 'without room for wages he signs nobody');
}

// ---------- talks and promises ----------
begin('Brighton');
{
  const T = G.Speech, big = G.W.clubs.find(c => c.n === 'Manchester City'), small = G.W.clubs.find(c => c.n === 'Hull City'), us = G.club(G.W.me), feel = (o, n, min = 0, goals = null) => { let s = 0; for (let k = 0; k < 60; k++) { G.squad(us.id).forEach(p => { p.mor = 65; }); G.W.spoke = []; const X = G.Match.create(us, o); X.min = min; if (goals) [X.h.goals, X.a.goals] = goals; T.say(X, n); s += X.h.talk; } return s / 60; };
  const under = [0, 1, 2].map(n => feel(big, n)), over = [0, 1, 2].map(n => feel(small, n)); check(under[2] > under[0] && over[0] > over[2] && [...under, ...over].every(v => v > .92 && v < 1.1), `the right words depend on the opponent: ${under.map(v => v.toFixed(3))} against Manchester City, ${over.map(v => v.toFixed(3))} against Hull City`);
  check(feel(small, 1, 45, [0, 1]) > feel(big, 1, 45, [0, 1]) + .03, 'shouting helps a favourite that is behind, and hurts a team that does its best');
  G.W.spoke = []; const worn = [0, 0, 0, 0].map(() => { const X = G.Match.create(us, small); const r = T.say(X, 0); return [X.h.talk, T.say(X, 0), r.text]; }); check(worn.every(w => w[1] === null) && /too often/.test(worn[3][2]) && G.W.spoke.length === 4, 'the same words wear out, and nobody hears them twice in one moment');
  const p = G.squad(us.id).find(q => q.pos !== 'GK' && !G.repairXI(us).includes(q.i)), play = started => { const X = G.Match.create(us, small); if (started) X.h.on[5].p = p; T.keep(X); }; p.mor = 60; T.promise(p); play(false); check(p.vow === 2 && T.waiting()[0] === p && G.Save.read(G.Save.pack(G.W)).players.find(q => q.i === p.i).vow === 2, 'a promise waits, and is saved'); p.inj = 2; play(false); check(p.vow === 2, 'nobody blames you when he is injured'); p.inj = 0;
  play(true); check(p.vow === undefined && p.mor > 60, 'he starts: a promise kept'); T.promise(p); const had = p.mor; play(false); play(false); play(false); check(p.vow === undefined && p.mor < had - 15, 'three matches without him: a promise broken'); T.promise(p); p.ban = 1; play(false); check(p.vow === 3, 'nor when he is suspended'); p.ban = 0; G.squad(us.id).forEach(q => { q.mor = 88; }); for (let k = 0; k < 30; k++) { G.W.spoke = []; const X = G.Match.create(us, small); X.done = true; X.h.goals = 1; T.say(X, 0); } check(G.squad(us.id).every(q => q.mor <= 88), 'words alone make nobody happier than happy'); G.move(p, small.id); check(p.vow === undefined, 'whoever leaves takes no promise along');
  const w = JSON.parse(G.Save.pack(G.W)); w.spoke = { a: 1 }; w.players[3].vow = 'x'; w.players[4].vow = 99; const r = G.Save.read(JSON.stringify(w)); check(r.spoke === undefined && r.players[3].vow === undefined && r.players[4].vow === undefined, 'nonsense from a file is thrown away');
}

// ---------- the board gives notice ----------
begin('Everton');
{
  const U = G.Ultimatum, W = G.W, calm = () => { W.relaxed = false; delete W.warn; W.conf = 60; W.inbox = []; W.step = 20; }, gone = () => G.Market.sacked();
  calm(); W.conf = 10; W.step = 10; U.after(0); check(!U.now() && !gone(), 'nobody is called in after a few weeks');
  calm(); W.conf = 10; U.after(0); const w = U.now(); check(w && w.left === 4 && w.need >= 3 && w.need <= 8 && !gone() && W.inbox[0].id === 'summon' && /points from the next 4/.test(G.Market.eventOf(W.inbox[0]).body), `with little trust left they ask for ${w?.need} points from 4 matches`);
  check(JSON.stringify(G.Save.read(G.Save.pack(W)).warn) === JSON.stringify(w), 'that is saved'); const need = w.need; w.left = 2; w.got = need - 3; U.after(3); check(!U.now() && !gone() && W.conf >= 40, 'enough points: he stays');
  calm(); W.conf = 3; U.after(0); check(!gone(), 'even without any trust nobody goes without notice'); for (let k = 0; k < 4 && U.now(); k++) U.after(0); check(gone(), 'not enough points: he has to go');
  calm(); W.conf = 10; U.after(0); W.asked = null; W.ask = null; G.Club.ask('time'); check(U.now().left === 5, 'asking for time gives one more match'); W.relaxed = true; U.after(0); check(!U.now() && !gone(), 'a relaxed career knows no notice'); W.relaxed = false;
  calm(); W.warn = { out: 1 }; G.Market.takeJob(G.W.clubs.find(c => c.n === 'Hull City').id, true); check(!gone() && !U.now(), 'a new club begins without it');
  const r = q => { const j = JSON.parse(G.Save.pack(G.W)); j.warn = q; return G.Save.read(JSON.stringify(j)).warn; }; check([{ left: -1, got: 0, need: 3 }, 'x', 5, null, { left: 2, need: 1e9, got: 0 }].every(q => r(q) === undefined), 'nonsense from a file is thrown away, too');
}

// ---------- what the changes of a match have done ----------
{
  const X = G.Match.create(G.club(G.W.me), G.W.clubs.find(c => c.n === 'Arsenal')), go = m => { while (X.min < m) X.step(); }, bench = () => X.h.bench.find(x => x.pos !== 'GK').i; go(50);
  X.sub(X.h.on[9].p.i, bench()); go(52); X.retune({ m: 3 }); go(64); check(X.diary?.length === 1 && X.diary[0].min === 50 && /^All-out attack,\d substitution/.test(X.diary[0].list.join()), `two changes close together are one line: ${X.diary?.[0]?.list}`);
  const inn = bench(); X.sub(X.h.on[8].p.i, inn); X.back(inn); go(78); check(X.diary.length === 1, 'what was taken back is not in it');
}

// ---------- managers of the other clubs ----------
{
  const D = G.Dugout, c = G.W.clubs.find(x => x.n === 'Fulham'), was = c.tac.s; G.squad(c.id).forEach(p => { p.mor = 30; }); D.change(c); const men = G.squad(c.id);
  check(D.fresh(c).n === c.boss.n && c.tac.s !== was && G.FORMATIONS[c.tac.f] && men.every(p => p.mor > 40), `${c.n}: ${c.boss.n} plays ${c.tac.f}, ${c.tac.s} instead of ${was}`);
  const w = JSON.parse(G.Save.pack(G.W)); w.clubs[1].boss = 7; w.clubs[2].boss = { n: 5, s: 1, d: 1 }; const r = G.Save.read(JSON.stringify(w)); check(r.clubs[c.id].boss.n === c.boss.n && !r.clubs[1].boss && !r.clubs[2].boss, 'he is saved, nonsense is not');
  G.Market.takeJob(c.id, true); check(!G.club(c.id).boss, 'the manager himself has no manager');
}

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

// ---------- another club calls ----------
begin('Brighton');
check(G.Fame.suitor() === null, 'nobody calls a manager who has only just begun');
let call = null;
while (!call && G.W.cal[G.W.step].k !== 'end') { M.playStep(null); Object.assign(G.W, { conf: 90, career: { p: 40, w: 30, d: 6, l: 4 } }); G.Days.reach(); call = G.W.inbox.find(m => m.id === 'call') || null; if (!call) G.W.inbox = []; }
check(!!call, 'a manager who wins gets a call');
if (call) {
  const c = G.club(call.o), old = G.W.me, at = S.position(c.id);
  check(c.id !== old && G.Stature.pull(c) > G.Stature.pull(me()) && G.Stature.pull(c) <= G.Fame.level() && at > 4, `${c.n} (${G.Stature.pull(c).toFixed(1)}), who stand ${at}., call the manager of ${me().n} (${G.Stature.pull(me()).toFixed(1)})`);
  check(G.Fame.suitor() === null, 'for some months nobody else does');
  check(/let their manager go/.test(M.eventOf(call).body) && G.Save.read(G.Save.pack(G.W)).inbox.some(m => m.id === 'call' && m.o === c.id), 'the call is kept with the career');
  const usual = S.target(c.id), eased = S.target(c.id, true);
  check(eased.slack >= usual.slack && eased.pos >= usual.pos, `the board of a club that stands ${at}. asks a new man for "${eased.text}", and not for "${usual.text}"`);
  const wanted = G.W.players.find(p => p.c !== c.id && p.c !== old && p.c >= 0).i, his = G.squad(c.id)[0].i;
  G.W.shortlist = [wanted, his];
  M.takeJob(c.id, true);
  check(G.W.shortlist.join() === String(wanted) && G.W.target.text === eased.text, 'the shortlist goes with him, without the men he now has');
  check(G.W.me === c.id && !G.W.inbox.length && L.book().c === c.id && c.xi.length === 11, 'he starts there with a team and with books of his own'); adds('the new club');
  while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; }
  const r = S.closeSeason(); S.rollover();
  check(r.club === c.n && G.W.me === c.id, 'and finishes the season with them'); adds('the summer after');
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
// ---------- captain, shirts and prizes ----------
{
  begin('Brighton'); const C = G.Captain, l = G.squad(G.W.me), nos = () => l.map(C.of);
  check(new Set(nos()).size === l.length && nos().every(n => n >= 1 && n <= 99), `${l.length} men, ${new Set(nos()).size} numbers`);
  check(l.some(p => p.pos === 'GK' && p.no === 1) && l.some(p => p.pos === 'ST' && p.no === 9), 'the first goalkeeper has 1 and the first striker 9');
  const [a, b] = l, was = [a.no, b.no]; C.give(a, b.no); check(a.no === was[1] && b.no === was[0], 'two men change their numbers');
  check(C.give(a, 0) === null && C.give(a, 100) === null && C.give(G.squad(G.W.me === 0 ? 1 : 0)[0], 7) === null, 'no number that does not exist, and none for the men of others');
  const xi = G.Squads.lineup().xi, first = C.wearer(xi); check(first && xi.every(i => C.voice(G.player(i)) <= C.voice(first)), `nobody chosen: ${first.n} has the strongest voice`);
  const one = G.player(xi.find(i => i !== first.i)), two = G.player(xi.find(i => i !== first.i && i !== one.i)); one.mor = two.mor = 60;
  check(C.name(one) && one.mor === 63 && C.wearer(xi) === one && !C.name(one), 'the chosen one wears it, and is pleased once');
  check(C.name(two) && one.mor === 58 && C.wearer(xi) === two && C.wearer(xi.filter(i => i !== two.i)) !== two, 'who loses it is hurt, and without the captain somebody else wears it');
  const side = ids => ({ c: G.club(G.W.me), on: ids.map(i => ({ p: G.player(i), mins: 90 })), off: [] }), w = C.weight(side(xi)); check(w >= .4 && w < 1, `a defeat weighs ${w.toFixed(2)} with him`);
  check(C.weight({ ...side(xi), c: G.club(G.W.me + 1) }) === 1, 'and as much as ever for the others');
  const lost = strong => { for (const p of l) { p.age = strong ? 36 : 19; p.mor = 60; } const X = G.Match.create(G.club(G.W.me), G.club(G.W.me + 1), { auto: true }); while (!X.done) X.step(); X.h.goals = 0; X.a.goals = 2; const men = [...X.h.on, ...X.h.off].map(x => x.p); G.Match.settle(X, 'F'); return G.sum(men, p => p.mor - 60) / men.length; };
  const ages = l.map(p => p.age), [weak, strong] = [lost(false), lost(true)]; l.forEach((p, i) => { p.age = ages[i]; }); check(weak < strong && strong < 0, `a defeat costs ${weak.toFixed(2)} with a weak voice, ${strong.toFixed(2)} with a strong one, and never lifts anybody`);
  const back = G.Save.read(G.Save.pack(G.W)); check(back.capt === two.i && back.players.find(p => p.i === a.i).no === a.no, 'both are in the saved career');
  const bad = JSON.parse(G.Save.pack(G.W)); bad.capt = '<b>'; bad.players[0].no = 'x'; bad.players[1].no = 500; const r = G.Save.read(JSON.stringify(bad)); check(r.capt === undefined && r.players[0].no === undefined && r.players[1].no === undefined, 'a damaged file brings neither');
  G.move(a, G.W.me + 1); check(a.no === undefined, 'who leaves gives the shirt back'); C.number(); G.W.capt = a.i; check(C.chosen() === null, 'and is not the captain any more');
  while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; }
  const rep = S.closeSeason(), best = G.W.players.find(p => p.n === rep.mvp?.[0]); check(best && rep.mvp[3] >= 0 && rep.young, `player of the season: ${rep.mvp}, young player: ${rep.young}`);
}
// ---------- how big a club is ----------
{
  const T = G.Stature, by = n => G.W.clubs.find(c => c.n === n), best = c => G.squad(c.id).sort((a, b) => b.o - a.o);
  begin('Brighton'); const all = new Set(G.W.clubs.map(c => c.n)), missing = Object.values(T.NAMES).flat().filter(n => !all.has(n)); check(!missing.length, `every club with a name exists ${missing}`);
  const lost = G.Stance.DERBIES.flat().filter(n => !all.has(n)); check(!lost.length, `and so does every rival ${lost}`);
  const says = c => best(c).slice(0, 3).flatMap(p => G.Stance.of(p).why.map(x => x[1])).join(' ');
  check(['Crystal Palace', 'Nottingham Forest', 'Aston Villa', 'Brentford', 'Fenerbahçe'].every(n => !/big club\./.test(says(by(n)))), 'a good team alone does not make a big club');
  check(['Chelsea', 'Juventus', 'AC Milan', 'Borussia Dortmund', 'Liverpool'].every(n => /big club\./.test(says(by(n)))), 'and the big ones are called so');
  check(!/need money/.test(says(by('Hà Nội'))), 'a club in Vietnam is not poor because it is in Vietnam');
  check(!G.Stance.rivals(by('Paris Saint-Germain'), by('Lyon')) && G.Stance.rivals(by('Hamburg'), by('Werder Bremen')) && G.Stance.rivals(by('Arsenal'), by('Liverpool')), 'rivals are near each other, or have always been');
  const bids = (name, rounds) => { begin(name); const l = []; for (let i = 0; i < rounds; i++) { G.W.inbox = []; M.suitors(1); l.push(...G.W.inbox.map(m => [G.player(m.p), G.club(m.c), m.fee])); } return l; };
  const c = bids('Chelsea', 600), stars = c.filter(([p]) => p.o >= 84 && p.age < 30); check(stars.length > 20 && stars.every(([, b]) => T.big(b)), `only big clubs want the stars of Chelsea (${stars.length} bids)`);
  check(c.every(([, b, fee]) => fee <= T.most(b)) && c.every(([, b, fee]) => fee <= b.budget * .75), 'and nobody spends all he has on one man');
  const v = bids('Hải Phòng', 900); check(v.length > 20 && v.every(([p, b]) => b.ctry === 'VIE' || b.uefa === 0 || p.age < 29), `who is old does not go from Vietnam to Europe (${v.length} bids)`);
  begin('Brighton'); const small = by('Brentford'), was = T.of(small); G.W.history = Array.from({ length: 4 }, () => ({ champs: [['Premier League', 'Brentford']] })); check(T.of(small) === was + 2, 'four titles make a club bigger'); G.W.history = [];
  const p = best(by('Crystal Palace'))[0]; G.W.inbox = [{ k: 'offer', p: best(by('Brighton'))[0].i, c: by('Fulham').id, fee: 90000, t: '' }]; check(!M.haggle(G.W.inbox[0], 200000).ok && p, 'an old bid can still be answered');
}
// ---------- the bench when nobody is looking ----------
{
  begin('Brighton'); const me = G.club(G.W.me), rival = G.club(G.W.lg.ENG.teams.find(i => i !== G.W.me)), mine = X => X.h.c === me ? X.h : X.a;
  const until = (X, m) => { while (!X.done && X.min < m) X.step(); return X; }, subs = (X, from = 0) => X.ev.slice(from).filter(e => e.t === 'sub' && e.i === 0 && !/injury/.test(e.text));
  const fresh = (fit, tired = []) => { for (const p of G.squad(me.id)) { p.fit = tired.includes(p.i) ? 48 : fit; p.inj = 0; p.ban = 0; } };
  fresh(100); let calm = 0, all = 0, most = 0, keepers = 0; for (let k = 0; k < 40; k++) { const X = until(G.Match.create(me, rival), 60); calm += subs(X).length; X.assist(); while (!X.done) X.step(); all += subs(X).length; most = Math.max(most, X.ev.filter(e => e.t === 'sub' && e.i === 0).length); keepers += mine(X).off.filter(x => x.pos === 'GK' && !x.hurt).length; }
  check(calm === 0 && all > 60, `while the manager looks nobody is changed, afterwards the assistant does it (${all / 40} a match)`); check(most <= 5 && !keepers, `never more than five (${most}), and the goalkeeper stays`);
  const legs = me.xi.filter(i => G.player(i).pos !== 'GK').slice(2, 4); let off = 0, at85 = 0; for (let k = 0; k < 20; k++) { fresh(95, legs); const X = until(G.Match.create(me, rival), 85), n = X.ev.length; X.assist(); while (!X.done) X.step(); const gone = new Set(mine(X).off.map(x => x.p.i)); off += legs.every(i => gone.has(i)); at85 += subs(X, n).some(e => /exhausted/.test(e.text)); }
  check(off >= 17 && at85 >= 17, `whoever has nothing left comes off, also when the manager skips the last five minutes (${off} and ${at85} of 20)`);
}
// ---------- a change can be taken back until the match goes on ----------
{
  begin('Brighton'); const me = G.club(G.W.me), X = G.Match.create(me, G.club(G.W.lg.ENG.teams.find(i => i !== G.W.me))), look = () => JSON.stringify([X.h.on.map(x => [x.p.i, x.pos, x.mins, x.r]), X.h.bench.map(p => p.i).sort(), X.h.off.length, X.h.subs, X.ev.length]);
  while (X.min < 60) X.step();
  const [one, two] = X.h.on.filter(x => x.pos !== 'GK').map(x => x.p.i), [a, b, c] = X.h.bench.filter(p => p.pos !== 'GK').map(p => p.i), left = X.h.subs, before = look();
  check(X.sub(one, a) && X.sub(two, b) && X.h.subs === left - 2 && X.open().length >= 2, 'two changes, none of them final yet');
  check(X.sub(a, c) && X.h.subs === left - 2 && X.h.on.some(x => x.p.i === c && x.from === one) && X.h.bench.some(p => p.i === a), 'somebody else instead of a man who has just come on costs nothing');
  check(X.back(c) && X.back(b) && look() === before, 'taken back, everything is as it was');
  X.sub(one, a); const again = G.Match.create(me, X.a.c, X.opts, JSON.parse(JSON.stringify(X.freeze()))); check(again.open().length === X.open().length && again.back(a), 'also after the page was closed in between');
  X.h.on.find(x => x.p.i === a).must = 1; check(!X.back(a) && X.sub(a, c) && !X.back(c) && X.sub(c, a), 'who had to come on, as the reserve keeper after a red card, stays or makes room for another man'); // as guard() marks him
  const rest = X.h.subs; X.step(); check(!X.back(a) && !X.open().some(q => q.inn.i === a) && X.h.subs <= rest, 'when the match has gone on it is final');
}
process.exit(failed ? 1 : 0);
