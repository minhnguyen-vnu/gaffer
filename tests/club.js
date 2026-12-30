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
S.closeSeason(); S.rollover();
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
// `lam`, what each side may expect, is worked out again from the tired legs of now: it moves by less than a thousandth.
begin('Liverpool');
const fx = () => { while (!S.matches().some(m => m.h === G.W.me || m.a === G.W.me)) M.playStep(null); return S.matches().find(m => m.h === G.W.me || m.a === G.W.me); };
for (const cut of [1, 30, 50, 80]) {
  const m = fx(), X = G.Match.create(G.club(m.h), G.club(m.a), { ...m.opts, auto: true });
  while (X.min < cut && !X.done) X.step();
  const text = JSON.stringify(X.freeze()), Y = G.Match.create(G.club(m.h), G.club(m.a), { ...m.opts, auto: true }, JSON.parse(text)), at = X.min, now = seed;
  check(JSON.stringify({ ...Y.freeze(), lam: X.lam }) === text && Y.h.on.every(x => x.p === G.player(x.p.i)), `a match that stops at ${at}' is the same when it goes on`);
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
  check(c.id !== old && c.rep > me().rep && c.rep <= G.Fame.level() && at > 4, `${c.n} (${Math.round(c.rep)}), who stand ${at}., call the manager of ${me().n} (${Math.round(me().rep)})`);
  check(G.Fame.suitor() === null, 'for some months nobody else does');
  check(/let their manager go/.test(M.eventOf(call).body) && G.Save.read(G.Save.pack(G.W)).inbox.some(m => m.id === 'call' && m.o === c.id), 'the call is kept with the career');
  M.takeJob(c.id);
  check(G.W.me === c.id && !G.W.inbox.length && L.book().c === c.id && c.xi.length === 11, 'he starts there with a team and with books of his own'); adds('the new club');
  while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; }
  const r = S.closeSeason(); S.rollover();
  check(r.club === c.n && G.W.me === c.id, 'and finishes the season with them'); adds('the summer after');
}
process.exit(failed ? 1 : 0);
