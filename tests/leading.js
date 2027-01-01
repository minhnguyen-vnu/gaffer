// Leading a team, without a browser: contracts, talks and promises, the board, other clubs and their managers, captain, substitutions. Run: node tests/leading.js [seed]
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
  const Y = G.Match.create(me(), X.a.c); while (Y.min < 30) Y.step(); Y.retune({ m: 2 }); Y.step(); Y.assist(); while (!Y.done) Y.step(); check(Y.diary?.length === 1 && Y.diary[0].list.join() === 'Attacking', 'a change just before the match is taken to its end is in it, and what the assistant does is not');
  const Z = G.Match.create(me(), X.a.c); while (Z.min < 30) Z.step(); Z.retune({ m: 2 }); Z.retune({ m: 1 }); Z.h.subs--; for (let k = 0; k < 12; k++) Z.step(); check(!Z.diary, 'nor is a man who had to come on for an injured one'); while (Z.min < 88) Z.step(); Z.retune({ m: 3 }); while (!Z.done) Z.step(); check(Z.diary?.at(-1).list.join() === 'All-out attack', 'a change in the last minutes is in it');
}

// ---------- a question that has answered itself ----------
begin('Everton');
{
  const W = G.W, c = me(), ask = () => { W.inbox = [{ k: 'event', id: 'slump', p: -1, t: 'x' }]; }; while (W.cal[W.step].k !== 'L') M.playStep(null); let kept = 0, gone = 0;
  for (let k = 0; k < 30; k++) { ask(); M.playStep(null); const still = c.form.slice(-3).join('') === 'LLL', there = W.inbox.some(m => m.id === 'slump'); if (still !== there) break; if (there) kept++; else gone++; }
  check(gone > 5 && gone + kept === 30, `three defeats in a row are asked about only while they are true (${gone} times gone, ${kept} kept)`);
}

// ---------- what the board remembers ----------
{
  const W = G.W, c = me(), ask = pos => { W.history = pos ? [{ club: c.n, league: G.LEAGUES[c.lg].name, season: S.seasonName(W.season - 1), pos, won: [], champs: [] }] : []; return S.target(c.id).pos; }, usual = ask(0);
  check(ask(5) < usual - 2 && ask(20) <= Math.min(17, usual + 2), `Everton should come ${usual}.; after a fifth place ${ask(5)}., after the last one ${ask(20)}.`); for (const h of [[{ club: c.n, league: G.LEAGUES[c.lg].name, season: S.seasonName(W.season - 1) }], [{}]]) { W.history = h; check(S.target(c.id).pos === usual, `a last season without a place changes nothing: ${S.target(c.id).pos}`); }
  W.history = [];
}

// ---------- a plan for the score ----------
{
  const c = me(), o = G.club(G.W.lg[c.lg].teams.find(i => i !== c.id)), F = G.Foresight, usual = c.tac.m; c.tac.m = 1;
  const at = (min, h, a, more) => { const X = G.Match.create(c, o); X.min = min; X.h.goals = h; X.a.goals = a; more?.(X); return X; }, go = X => { const t = F.minute(X, 0); return [X.h.tac.m, !!t]; };
  check(go(at(80, 0, 1))[0] === 1, 'without a plan nothing happens');
  F.set('lose', 2); F.set('win', 0);
  check(go(at(59, 0, 1))[0] === 1 && go(at(60, 0, 1))[0] === 2 && go(at(80, 1, 1))[0] === 1 && go(at(75, 1, 0))[0] === 0, 'behind they attack from the hour on, ahead they defend from minute 75 on');
  const X = at(62, 0, 1); go(X); X.h.goals = 1; const level = go(X); check(level[0] === 1 && level[1], 'level again, and nothing planned for it: back to the usual game');
  const Y = at(62, 0, 1, x => x.retune({ m: 4 })); check(go(Y)[0] === 4, 'what the manager has chosen himself at this score stays'); Y.h.goals = 2; Y.min = 80; check(go(Y)[0] === 0, 'at another score the plan counts again');
  F.set('lose', 3); const V = at(10, 0, 0, x => x.retune({ m: 2 })); V.min = 62; V.a.goals = 1; const risk = go(V)[0]; V.h.goals = 1; check(risk === 3 && go(V)[0] === 2, 'all out when behind, and after the equaliser back to what he had chosen early on');
  F.set('draw', 2); const U = at(5, 0, 0, x => x.retune({ m: 0 })); U.min = 75; check(go(U)[0] === 2, 'a choice in minute 5 does not silence a plan for minute 75'); const S2 = at(76, 0, 0, x => x.retune({ m: 0 })); const quiet = go(S2)[0]; S2.h.goals = 1; go(S2); S2.a.goals = 1; check(quiet === 0 && go(S2)[0] === 2, 'one after it does, until the score changes'); F.set('draw', null); F.set('lose', 2);
  check(go(at(62, 0, 1, x => x.retune({ s: 'direct' })))[0] === 2, 'another instruction does not stop the plan');
  const Z = G.Match.create(c, o, { auto: true }); let seen = 0; for (let k = 0; k < 40 && !seen; k++) { const m = G.Match.create(c, o, { auto: true }).run(); seen = m.ev.some(e => e.t === 'tac' && /as you planned/.test(e.text)); } check(!!Z && seen, 'it also counts when the match is played without him');
  const kept = JSON.parse(JSON.stringify(X.freeze())); check(kept.planned === null && G.Match.create(c, o, {}, kept).h.tac.m === 1, 'a match cut short keeps it');
  for (const [bad, good] of [[{ lose: 9, win: 0, x: 1 }, '{"win":0}'], [[1], undefined], ['x', undefined], [null, undefined], [{ draw: '2' }, undefined]]) { const w = { script: bad }; F.clean(w); check(JSON.stringify(w.script) === good, `a damaged plan ${JSON.stringify(bad)} becomes ${good}`); }
  delete G.W.script; c.tac.m = usual;
}

// ---------- stories of the team itself ----------
begin('Everton');
{
  const W = G.W, E = M.EVENTS, c = me(), men = G.squad(c.id), about = (id, p, more) => { const m = { k: 'event', id, p: p ? p.i : -1, t: E[id].t, ...E[id].with?.(p), ...more }; W.inbox = [m]; return m; };
  const st = men.find(p => p.pos === 'ST'), o = G.club(W.lg[c.lg].teams.find(i => i !== c.id)), X = G.Match.create(c, o), at = X.h.on.find(x => x.pos === 'ST'); at.mins = 90; for (let k = 0; k < 6; k++) G.Stories.after(X);
  check(E.drought.who()?.i === at.p.i && /6 matches/.test(M.eventOf(about('drought', at.p)).body), `six matches without a goal: ${M.eventOf(about('drought', at.p)).body}`); at.g = 1; G.Stories.after(X); check(!E.drought.who() && !W.dry[at.p.i], 'one goal, and nobody asks any more'); at.g = 0;
  for (const id of G.Stories.IDS) for (let k = 0; k < 3; k++) { const p = E[id].who ? st : null, m = about(id, p), said = M.eventOf(m); check(said.opts.length === 3 && !/undefined|NaN|null/.test(said.body), `${id}, answer ${k + 1}: ${said.body.slice(0, 60)}`); const out = M.resolve(m, k); if (/undefined|NaN|null/.test(out) || !out || W.inbox.length) check(false, `${id} ${k}: ${out}`); delete st.vow; delete st.bye; st.listed = 0; st.mor = 70; }
  const old = men.find(p => p.o > 70 && p.pos !== 'GK'); Object.assign(old, { age: 35, ct: W.season }); const step = W.step; W.step = 30; check(E.last.who() === old, 'an old man whose contract ends thinks about stopping'); W.step = step;
  M.resolve(about('last', old), 0); check(old.bye === 1 && !G.Signed.ending().includes(old) && !G.Deals.contract(old, { wage: 999, years: 1, bonus: 0, role: 2 }).ok && G.Renewal.stops(old), 'he has said that he stops: nobody offers him a contract, and he does');
  W.inbox = []; for (let k = 0; k < 3000; k++) { M.suitors(1); W.inbox = W.inbox.filter(q => q.p === old.i); } const gone = G.squad(o.id)[0].c; G.move(old, gone); check(!W.inbox.length && old.bye === 1 && G.Deals.refuses(old, o) === 'stops in the summer', 'nobody bids for him or takes him in exchange, and he stops wherever he is'); G.move(old, c.id);
  { const p = men.find(q => q !== old), was = c.budget; c.budget = 1; p.mor = 50; check(/not there/.test(M.resolve(about('home', p), 0)) && p.mor === 50, 'without money there is no house'); c.budget = was; }
  const other = men.find(p => p !== old && p.o > 70), m = about('courted', other), was = other.mor; G.move(other, o.id); check(M.resolve(m, 0) === 'He is no longer with you.' && other.mor === was, 'a man who has been sold gets no answer');
  for (const [bad, good] of [[{ 5: 3, x: 1, 7: -1, 8: 'a' }, '{"5":3}'], [[1], '{}'], [null, '{}'], [undefined, undefined]]) { const w = { dry: bad, players: [{ bye: 5 }] }; G.Stories.clean(w); check(JSON.stringify(w.dry) === good && w.players[0].bye === undefined, `damaged: ${JSON.stringify(bad)} becomes ${good}`); }
}

// ---------- one man follows a star ----------
begin('Everton');
{
  const T = G.Shadow, o = G.W.clubs.find(c => c.n === 'Manchester City'), play = mark => { let goals = 0; for (let k = 0; k < 500; k++) { const X = G.Match.create(me(), o), s = T.stars(X, 0)[0]; if (mark) X.shadow(s.p.i); while (!X.done) X.step(); goals += s.g; } return goals / 500; }, free = play(false), held = play(true);
  check(held < free * .85, `their best forward scores ${free.toFixed(2)} a match, ${held.toFixed(2)} when somebody follows him`);
  const X = G.Match.create(me(), o), star = T.stars(X, 0)[0], was = X.outlook(); X.shadow(star.p.i); const by = X.h.on.find(x => x.busy); check(by && by.pos !== 'GK' && star.held > 0 && X.h.guard === star.p.i && X.outlook().them < was.them, `${by?.p.n} follows ${star.p.n}`);
  {
    const W = G.W, was = W.step, fx = G.Season.nextFixture(), at = W.cal.indexOf(fx.step), home = fx.h === W.me, foe = G.club(home ? fx.a : fx.h), make = () => G.Match.create(G.club(fx.h), G.club(fx.a), fx.opts), side = Z => home ? Z.h : Z.a; W.step = at;
    const quiet = make(), his = T.stars(quiet, home ? 0 : 1)[0].p.i; T.plan(foe.id, at, his); const Z = make(), by = side(Z).on.find(x => x.busy);
    check(side(quiet).guard == null && side(Z).guard === his && by && (home ? Z.a : Z.h).on.find(x => x.p.i === his).held > 0 && Z.ev.some(e => e.m === 0 && /follows/.test(e.text)), 'told before the match: he follows him from the first minute');
    const A = G.Assistant, m = A.match(), q = A.odds(m, G.repairXI(me()), me().tac), z = Z.outlook().odds; check(q.every((v, i) => Math.abs(v - z[i]) < .02), `and the odds before the match know it: ${(q[0] * 100).toFixed(1)}% and ${(z[0] * 100).toFixed(1)}%`);
    W.step = at + 1; check(side(make()).guard == null, 'only for this one match'); W.step = at; { const late = { ...G.player(his), i: 99999 }; W.players = [...W.players, late]; W.mark = [W.season, at, foe.id, 99999]; T.clean(W); check(W.mark?.[3] === 99999, 'a man whose number is higher than there are men is found'); W.players = W.players.filter(p => p !== late); } W.mark = [W.season, at, foe.id, 1e9]; T.clean(W); check(W.mark === undefined, 'a plan that cannot be right is dropped'); T.plan(foe.id, at, null); check(!('mark' in W), 'and it can be taken back'); W.step = was;
  }
  const Y = G.Match.create(me(), o, {}, JSON.parse(JSON.stringify(X.freeze()))); check(Y.h.guard === star.p.i && Math.abs(Y.outlook().them - X.outlook().them) < 1e-9, 'he still does after a refresh');
  X.a.on = X.a.on.filter(x => x !== star); X.retune({}); check(X.h.guard === null && !X.h.on.some(x => x.busy) && /is off/.test(X.ev.at(-1).text), 'when the star has gone he plays his own game again');
  X.shadow(T.stars(X, 0)[0].p.i); X.shadow(null); check(![...X.h.on, ...X.a.on].some(x => x.busy || x.held), 'and so he does when he is told to');
  {
    const X = G.Match.create(me(), o); for (let k = 0; k < 20; k++) X.step(); const mine = T.stars(X, 1)[0].p.i, his = T.stars(X, 0)[0].p.i, flags = () => [...X.h.on, ...X.a.on].filter(x => x.busy || x.held).length, back = id => X.back(X.open().find(q => q.out.i === id)?.inn.i), spare = () => X.h.bench.find(p => p.pos !== 'GK').i;
    T.set(X, 1, mine); X.retune({}); const lam = [...X.lam]; X.sub(mine, spare()); const off = flags(); back(mine); check(off === 0 && X.a.guard === mine && flags() === 2 && X.lam.every((v, i) => Math.abs(v - lam[i]) < 1e-9), 'our star off and on again before the match goes on: he is still followed, and nothing else has changed');
    T.set(X, 1, null); X.shadow(his); const by = X.h.guardBy; X.sub(by, spare()); X.shadow(null); back(by); check(X.h.guard === null && flags() === 0, 'nobody follows any more, and the one who comes back does not either');
    for (const turn of [0, 1]) { X.shadow(his); const a = X.h.guardBy; X.sub(a, spare()); const b = X.h.guardBy; X.sub(b, spare()); for (const id of turn ? [b, a] : [a, b]) back(id); check(a !== b && X.h.guardBy === a && flags() === 2, `two followers off and on again, ${turn ? 'the last' : 'the first'} one first: the same man follows`); X.shadow(null); }
    X.shadow(his); const first = X.h.guardBy; X.sub(first, spare()); back(first); check(X.h.guardBy === first, 'the follower off and on again: it is still him');
    for (let k = 0; k < 6; k++) X.step(); X.shadow(null); for (let k = 0; k < 14; k++) X.step(); if (X.a.on.some(x => x.p.i === his)) check((X.diary || []).some(d => d.list.includes('Nobody marked tightly any more')), 'to stop it is a change like any other');
  }
  let said = 0; for (let k = 0; k < 40; k++) { const Z = G.Match.create(me(), G.W.clubs.find(c => c.n === 'Hull City')); while (!Z.done) Z.step(); if (Z.ev.some(e => /wherever he goes now/.test(e.text))) said++; } check(said > 2 && said < 30, `other managers do it, too: in ${said} of 40 matches`);
}

// ---------- managers of the other clubs ----------
{
  const D = G.Dugout, c = G.W.clubs.find(x => x.n === 'Fulham'), was = c.tac.s; G.squad(c.id).forEach(p => { p.mor = 30; }); D.change(c); const men = G.squad(c.id);
  check(D.fresh(c).n === c.boss.n && c.tac.s !== was && G.FORMATIONS[c.tac.f] && men.every(p => p.mor > 40), `${c.n}: ${c.boss.n} plays ${c.tac.f}, ${c.tac.s} instead of ${was}`);
  const w = JSON.parse(G.Save.pack(G.W)); w.clubs[1].boss = 7; w.clubs[2].boss = { n: 5, s: 1, d: 1 }; const r = G.Save.read(JSON.stringify(w)); check(r.clubs[c.id].boss.n === c.boss.n && !r.clubs[1].boss && !r.clubs[2].boss, 'he is saved, nonsense is not');
  G.Market.takeJob(c.id, true); check(!G.club(c.id).boss, 'the manager himself has no manager');
}

// ---------- another club calls ----------
begin('Brighton');
check(G.Fame.suitor() === null, 'nobody calls a manager who has only just begun');
let call = null;
for (let n = 0; !call && n < 3; n++) { if (n) begin('Brighton'); while (!call && G.W.cal[G.W.step].k !== 'end') { M.playStep(null); Object.assign(G.W, { conf: 90, career: { p: 40, w: 30, d: 6, l: 4 } }); G.Days.reach(); call = G.W.inbox.find(m => m.id === 'call') || null; if (!call) G.W.inbox = []; } } // it is a matter of luck in which week, and now and then a season passes without one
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
  const until = (X, m) => { while (!X.done && X.min < m) X.step(); return X; }, subs = (X, from = 0) => X.ev.slice(from).filter(e => e.t === 'sub' && e.i === 0 && !/injury/.test(e.text) && G.player(e.p).pos !== 'GK'); // a reserve goalkeeper comes on when the first one is hurt or sent off
  const fresh = (fit, tired = []) => { for (const p of G.squad(me.id)) { p.fit = tired.includes(p.i) ? 48 : fit; p.inj = 0; p.ban = 0; } };
  fresh(100); let calm = 0, all = 0, most = 0, keepers = 0; for (let k = 0; k < 40; k++) { const X = until(G.Match.create(me, rival), 60); calm += subs(X).length; X.assist(); while (!X.done) X.step(); all += subs(X).length; most = Math.max(most, X.ev.filter(e => e.t === 'sub' && e.i === 0).length); keepers += mine(X).off.filter(x => x.p.pos === 'GK' && !x.hurt && !x.red).length; }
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
// ---------- the team of the matchday ----------
begin('Liverpool');
{
  const W = G.W, lg = G.club(W.me).lg, rounds = []; for (let n = 0; n < 60 && rounds.length < 6; n++) { const s = W.cal[W.step]; M.playStep(null); W.inbox = []; if (s.k === 'L' && W.week?.r !== rounds.at(-1)) rounds.push(W.week.r); }
  const l = G.Weekly.of(lg, rounds.at(-1)), marks = W.news.filter(n => /^Team of the matchday/.test(n.t)); check(rounds.join() === '0,1,2,3,4,5' && l.length === 11 && new Set(l.map(x => x.i)).size === 11 && l.every(x => x.r >= 6.5 && W.lg[lg].teams.includes(x.c)), `eleven men after every matchday, marks ${Math.min(...l.map(x => x.r))} to ${Math.max(...l.map(x => x.r))}`);
  check(l.filter(x => G.player(x.i).pos === 'GK').length === 1 && !G.Weekly.of(lg, 1) && !G.Weekly.of('ESP', 5), 'one goalkeeper, and only the newest one is kept'); check(marks.length > 0, `own men are named: ${marks[0]?.t}`);
  const w = JSON.parse(G.Save.pack(W)); check(G.Save.read(JSON.stringify(w)).week.l.length === 11, 'it is saved'); w.week.l[3].n = 5; check(!G.Save.read(JSON.stringify(w)).week, 'and nonsense is thrown away');
}
// ---------- release clauses ----------
begin('Brighton');
{
  const W = G.W, C = G.Clause, D = G.Deals, me = () => G.club(W.me), in_ = k => W.players.filter(p => p.c >= 0 && p.lp < 0 && G.club(p.c).ctry === k && p.v >= 5000), part = l => l.filter(p => C.of(p)).length / l.length, rich = Math.max(...W.clubs.map(G.Stature.most));
  check(part(in_('ESP')) === 1 && part(in_('POR')) > .7 && part(in_('ENG')) > .03 && part(in_('ENG')) < .25, `who has one: Spain ${(part(in_('ESP')) * 100).toFixed(0)}%, Portugal ${(part(in_('POR')) * 100).toFixed(0)}%, England ${(part(in_('ENG')) * 100).toFixed(0)}%`);
  check(W.players.filter(p => C.of(p) && G.Stature.of(G.club(p.c)) === 4 && p.v > 1e4).every(p => C.of(p) > rich) && W.players.every(p => !C.of(p) || C.of(p) > p.v), 'nobody can pay the one of a star of Madrid or Barcelona');
  { const was = W.me; for (const n of ['Real Madrid', 'Barcelona', 'Sevilla', 'Manchester City', 'Benfica']) { const c = W.clubs.find(x => x.n === n); W.me = c.id; W.talks = {}; const l = W.players.filter(x => x.c >= 0 && x.c !== c.id && C.of(x) && C.of(x) <= c.budget && G.Stance.closed(x) && !M.terms(x).no).map(x => [x, D.release(x)]), rivals = l.filter(([x]) => C.loyal(x)), got = l.filter(([, r]) => r.ok); check(rivals.every(([, r]) => !r.ok && /rivals/.test(r.text)) && got.length < 4 && got.every(([x]) => C.of(x) > x.v * 1.6), `${n}: none of the ${rivals.length} best men of a rival comes for his clause, ${got.length} closed men elsewhere would: ${got.map(([x]) => `${x.n} ${G.money(C.of(x))}`).join(', ')}`); } W.me = was; W.talks = {}; }
  const p = W.players.find(q => C.of(q) && q.c !== W.me && q.v < 2e4 && !C.loyal(q) && G.Stature.comes(q, me()) && !M.terms(q).no), from = G.club(p.c), had = from.budget; p.cl = [Math.round(p.v * .6), p.c, p.ct]; me().budget = 4e5; me().wageCap = 1e5; G.squad(me().id).filter(q => q.pos !== 'GK').sort((a, b) => a.o - b.o).slice(0, 4).forEach(q => G.move(q, -1));
  check(M.price(p) === C.of(p), 'the price is never above it'); W.talks = {}; D.open(p).shut = 1; const r = D.release(p); check(r.ok && D.open(p).stage === 'player' && !D.open(p).shut && D.open(p).deal.cash === C.of(p), `${from.n} have ended the talks and cannot stop it`);
  const asked = D.open(p), plain = D.appeal(asked, asked), low = D.appeal(asked, { ...asked, cl: 2 }); check(low > plain + .04, 'a low clause is worth something to him'); D.finish(p, { ...asked, cl: 2 }); check(p.c === W.me && Math.abs(C.of(p) / p.v - 1.3) < .02 && from.budget > had, 'he comes, and the new one stands in his contract');
  W.relaxed = false; p.paid = 0; p.v = C.of(p) * 1.5; p.mor = 90; check(C.cheap().includes(p) && C.wanted(p) > .1, 'when he is worth more, others notice'); W.relaxed = true; check(!C.wanted(p), 'not in a relaxed career'); W.relaxed = false;
  let bid = null; for (let n = 0; n < 400 && !bid; n++) { W.inbox = []; M.suitors(1); bid = W.inbox.find(m => m.cl && m.p === p.i); } check(bid?.fee === C.of(p), `a bid that cannot be refused: ${bid?.t}`);
  if (bid) { let stay = 0, go = 0; for (let n = 0; n < 60; n++) { p.mor = n % 2 ? 95 : 15; const ok = C.stays(p, G.club(bid.c)); if (ok) n % 2 ? stay++ : go++; } check(stay > go + 8, `who is happy stays more often: ${stay} and ${go} of 30`); const save = Math.random; Math.random = () => .999; const text = M.answer(bid, 'no'); Math.random = save; check(p.c === bid.c && !W.inbox.includes(bid), text); }
  const q = G.squad(W.me).find(x => x.lp < 0 && x.v > 3000); D.finish(q, { ...D.asks(q), cl: 1 }); const v = C.of(q); check(v > q.v * 2, 'a high one for an own man'); q.ct++; check(!C.of(q), 'a new contract ends the old one'); D.finish(q, D.asks(q)); check(!C.of(q) && q.cl === undefined, 'and without a word there is none');
  const w = JSON.parse(G.Save.pack(W)), some = w.players.find(x => x.cl), back = G.Save.read(JSON.stringify(w)).players.find(x => x.i === some.i); check(String(back.cl) === String(some.cl), 'it is saved'); for (const bad of ['x', [1], [1, 2, 'a'], [-5, 1, 2028], [9e9, 1, 2028]]) { some.cl = bad; check(G.Save.read(JSON.stringify(w)).players.find(x => x.i === some.i).cl === undefined, `nonsense is thrown away: ${JSON.stringify(bad)}`); }
  delete w.clauses; w.players.forEach(x => { delete x.cl; }); const old = G.Save.read(JSON.stringify(w)); G.Save.put(old); check(old.clauses === 1 && old.players.some(C.of) && !G.squad(old.me).some(C.of), 'an older career: the others have them from now on, the own men not'); check(G.Save.pack(old).length < 3e6, `and it still fits: ${(G.Save.pack(old).length / 1e6).toFixed(2)} MB`);
}
// ---------- the transfer market of the others, and the best player in the world ----------
{
  begin('Everton'); const W = G.W, all = [], deal = G.Globe.deal; G.Globe.deal = (p, a, b, fee) => { all.push([p, a, b, fee]); deal(p, a, b, fee); };
  while (W.step < W.cal.length - 1) { M.playStep(null); W.inbox = []; } G.Globe.deal = deal; const sum = all.reduce((n, d) => n + d[3], 0) / 1e6, share = pos => all.filter(d => d[0].pos === pos).length / all.length;
  check(all.length > 100 && all.length < 400 && sum > 2 && sum < 8, `the clubs buy and sell as in real life: ${all.length} deals for ${sum.toFixed(1)} billion in a season`);
  check(share('GK') < .16, `and seldom a goalkeeper: ${(share('GK') * 100).toFixed(0)}%`);
  const kept = G.Globe.deals(), top = Math.max(...all.map(d => d[3])); check(kept.length === 12 && Math.abs(kept[0][5] - top) < 1 && kept.every((d, i) => !i || d[5] <= kept[i - 1][5]), 'the twelve dearest of them are kept, the dearest first');
  delete W.warn; const rep = S.closeSeason(); check(rep.world.length === 3 && rep.world.every(x => typeof x[0] === 'string' && G.club(x[4])), `the best player in the world: ${rep.world[0].slice(0, 3).join(', ')}`);
  { const p = W.players.find(q => q.n === rep.world[0][0] && q.c === rep.world[0][4]), was = [p.st, p.leg]; p.leg = [[0, p.st[0] - 3, p.st[1], p.st[2], p.st[3] - 21], ...(p.leg || [])]; p.st = [3, 0, 0, 21]; check(G.Globe.best(rep.champs)[0][0] === p.n, 'also when he changed clubs in January'); [p.st, p.leg] = was; if (!was[1]) delete p.leg; }
  for (const bad of [5, [1], [[1, 2]], [[2026, 1, 'X', 1e9, 0, 5]], null]) { const w = { fees: bad, clubs: W.clubs }; G.Globe.clean(w); check(!w.fees.length, `nonsense is thrown away: ${JSON.stringify(bad)}`); }
  begin('Everton'); const star = G.W.players.find(p => p.c >= 0 && p.c !== G.W.me && p.o > 78); G.W.shortlist = G.W.players.filter(p => p.c >= 0 && p.c !== G.W.me && p.o > 74).map(p => p.i); G.W.news = []; M.trade(30);
  check(star && G.W.news.some(n => n.me && n.t.includes('was on your list')), 'he is told when somebody from his list goes elsewhere');
}
// ---------- the supporters ----------
{
  begin('Everton'); const W = G.W, F = G.Fans, c = me(), by = n => W.clubs.find(q => q.n === n), foe = by('Liverpool'), small = by('Coventry City'), match = (h, a, x, y) => ({ h: { c: h, goals: x }, a: { c: a, goals: y } }), set = v => { W.fans = { c: W.me, v, why: [] }; };
  const after = (...m) => { set(55); F.after(match(...m), 'L'); return F.mood() - 55; }, [won, derby, lost, shame, drew] = [after(c, small, 1, 0), after(c, foe, 1, 0), after(c, small, 0, 1), after(foe, c, 4, 0), after(c, small, 1, 1)];
  check(won > 1 && derby > won * 1.8 && lost < -2 && shame < -3 && drew < 0, `a win ${won.toFixed(1)}, a derby won ${derby.toFixed(1)}, a defeat ${lost.toFixed(1)}, 0-4 in the derby ${shame.toFixed(1)}, a draw ${drew.toFixed(1)}`);
  set(95); const full = F.crowd(c, small), gate = F.takings(c, small); set(5); const empty = F.crowd(c, small); check(full <= c.cap && full > empty && gate > .9 && gate < 1.1 && F.crowd(c, small) === empty, `happy supporters fill the ground: ${full} against ${empty}, always the same number for the same match`);
  const X = v => { set(v); return G.Match.create(c, foe).outlook().us; }, [bad, usual, good] = [5, 55, 95].map(X); check(good > usual && usual > bad && good / bad < 1.12, `and help a little at home: ${bad.toFixed(2)}, ${usual.toFixed(2)}, ${good.toFixed(2)} goals expected`);
  set(55); const star = [...G.squad(c.id)].sort((a, b) => b.o - a.o)[0]; F.sold(star, foe); check(F.mood() < 45 && F.now().why[0][1].includes('of all clubs'), `who sells his best man to the rival hears of it: ${F.now().why[0][1]}`);
  { set(50); const deep = W.clubs.find(q => q.n === 'Lincoln City'); F.after(match(by('Liverpool') === c ? c : { ...c, rep: 95 }, deep, 1, 0), 'C'); check(F.mood() > 50, 'a win never makes them sad, however small the other club'); }
  set(50); M.EVENTS.protest.o[1][1](); const vowed = F.mood(); F.clean(W); check(F.now().vow === 1 && !W.brag, 'a win promised to them is remembered, and is no matter of the board'); F.after(match(c, small, 1, 1), 'L'); check(F.now().vow === 1, 'a draw decides nothing'); F.after(match(c, small, 0, 1), 'L'); check(!F.now().vow && F.mood() < vowed - 8 && F.now().why[0][1].includes('promised a win'), `then a defeat: ${F.now().why[0][1]}`);
  set(55); F.sold(star, null); check(F.now().why[0][1] === `You let ${star.n} go.`, 'also when he is let go for nothing');
  set(10); check(M.EVENTS.protest.so() === (W.step > 6), 'they come to the gate when it goes badly, not in the first weeks'); W.step = 9; check(M.EVENTS.protest.so() && !M.EVENTS.bus.so(), 'later in the season they do'); for (const id of ['protest', 'bus']) M.EVENTS[id].o.forEach((o, i) => { set(50); check(typeof o[1]() === 'string' && F.mood() >= 0, `"${o[0]}"`); });
  set(99); W.fans.c = foe.id; check(F.mood() === F.START, 'another club, other supporters'); check(F.cry(80, [0, 2]) && !F.cry(50, [0, 4]) && !F.cry(80, [1, 1]), 'late in a match they are heard');
  const old = { clubs: W.clubs }; F.clean(old); check(!('fans' in old), 'an older career has none and starts in the middle');
  for (const f of [5, null, [], { c: 'x', v: 5 }, { c: 1, v: NaN }, { c: 1, v: 1e9, why: [[1, '<b>'], ['a', 'b'], [2, 'fine']] }]) { const w = { fans: f }; F.clean(w); check(!w.fans || (w.fans.v === 100 && w.fans.why.length === 1), `nonsense is thrown away: ${JSON.stringify(f)}`); }
}
process.exit(failed ? 1 : 0);
