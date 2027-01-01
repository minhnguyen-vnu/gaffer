// The match engine beside real football, without a browser: goals and when they fall, tired legs, substitutes, the other manager, and what a change of plan does. Run: node tests/engine.js [seed]
// The real numbers: Premier League 2025/26 (2.75 goals, 43% home, 27% draws), five World Cups (24.7% of the goals in the last quarter of an hour, 13 to 19% by substitutes).
const fs = require('fs'), path = require('path'), vm = require('vm');
let seed = +process.argv[2] || 11, failed = 0;
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ROOT = path.join(__dirname, '..'), context = vm.createContext({ Math, Date, JSON, console, window: {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {}, key: () => null, length: 0 }, setTimeout, clearTimeout, queueMicrotask, structuredClone, addEventListener() {}, document: { addEventListener() {} } });
context.window = context; context.Gaffer = undefined;
const files = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[\w-]+\.js)"/g)].map(m => m[1]);
for (const f of [...files.slice(0, files.indexOf('gaffer/ui.js')), 'gaffer/data.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), context, { filename: f });
const G = context.Gaffer, T = G.Tactics, check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); }, near = (v, low, high, text) => check(v >= low && v <= high, `${text}: ${v.toFixed(1)} (${low} to ${high})`);
G.newWorld(G.parse().clubs.find(c => c.n === 'Everton').id, '', false); G.Season.startSeason();
const me = G.club(G.W.me), others = G.W.lg.ENG.teams.filter(i => i !== me.id), rest = (id, fit = 95) => { for (const p of G.squad(id)) Object.assign(p, { fit, inj: 0, ban: 0 }); };
const until = (X, m) => { while (!X.done && X.min < m) X.step(); return X; }, legs = s => G.Flow.legs({ on: s.on.filter(x => !x.sub) });

// ---------- six hundred matches of the others ----------
{
  const N = 600; let goals = 0, last = 0, first = 0, subs = 0, home = 0, draws = 0, end = 0, shots = 0, bold = 0, back = 0, trail = 0;
  for (let k = 0; k < N; k++) {
    const a = G.pick(others), b = G.pick(others.filter(i => i !== a)); rest(a); rest(b);
    const X = until(G.Match.create(G.club(a), G.club(b), { auto: true }), 88), d = X.h.goals - X.a.goals; if (d === -1 || d === 1) { trail++; const [s, o] = d < 0 ? [X.h, X.a] : [X.a, X.h]; bold += s.tac.m === 3; back += T.bold(o.tac.m) < 0; } X.run();
    end += (legs(X.h) + legs(X.a)) / 2; shots += X.h.shots + X.a.shots; if (X.h.goals > X.a.goals) home++; if (X.h.goals === X.a.goals) draws++;
    const fresh = new Set([X.h, X.a].flatMap(s => [...s.on, ...s.off]).filter(x => x.sub).map(x => x.p.i)); for (const e of X.ev) if (e.t === 'goal') { goals++; if (e.m > 75) last++; if (e.m <= 15) first++; if (fresh.has(e.p)) subs++; }
  }
  near(goals / N * 10, 24.5, 31, 'goals in ten matches'); near(home / N * 100, 37, 49, 'home wins in a hundred'); near(draws / N * 100, 20, 31, 'draws in a hundred'); near(shots / N, 20, 28, 'shots in a match');
  near(last / goals * 100, 20, 30, 'goals after the 75th minute in a hundred'); near(first / goals * 100, 8, 15.5, 'and in the first quarter of an hour'); near(subs / goals * 100, 11, 22, 'goals by substitutes in a hundred');
  near(end / N, 60, 76, 'energy of those who play to the end'); check(bold / trail > .8 && back / trail > .55, `a goal behind near the end nearly all risk everything (${Math.round(bold / trail * 100)}%), and those in front go back (${Math.round(back / trail * 100)}%)`);
}
// ---------- the score changes both sides ----------
{
  let first = 0, won = 0, two = 0, slipped = 0; const N = 1500; for (let k = 0; k < N; k++) { const a = G.pick(others), b = G.pick(others.filter(i => i !== a)); if (k % 20 === 0) for (const i of others) rest(i); const X = G.Match.create(G.club(a), G.club(b), { auto: true }).run(), goals = X.ev.filter(e => e.t === 'goal'), end = Math.sign(X.h.goals - X.a.goals); let d = 0, led = 0; if (goals.length) { first++; won += end === (goals[0].i ? -1 : 1); } for (const e of goals) { d += e.i ? -1 : 1; if (Math.abs(d) === 2) led ||= Math.sign(d); } if (led) { two++; slipped += end !== led; } }
  near(won / first * 100, 60, 75, 'whoever scores first wins, in a hundred (69 in the Premier League)'); near(slipped / two * 100, 5, 13, 'a lead of two goals is not enough, in a hundred (10)');
  { const o = me, them = G.club(others[3]); let w = 0, n = 0, shown = null; for (let k = 0; k < 900; k++) { if (k % 20 === 0) { rest(o.id); rest(them.id); } const X = G.Match.create(o, them, { agg: [3, 0], knockout: false }); shown ??= X.outlook().odds[0]; X.assist(); X.run(); n++; w += X.h.goals > X.a.goals; } const plain = G.Match.create(o, them).outlook().odds[0]; check(shown < plain - .02 && Math.abs(w / n - shown) < .11, `three goals up from the first leg they take it easy, and the odds of this match say so: ${(plain * 100).toFixed(0)}% becomes ${(shown * 100).toFixed(0)}%, really ${(w / n * 100).toFixed(0)}%`); }
  { const N = 1200, P = [0, 0, 0], R = [0, 0, 0]; for (let k = 0; k < N; k++) { const them = G.club(others[k % others.length]), home = k % 2; if (k % 20 === 0) for (const i of [me.id, ...others]) rest(i); const X = G.Match.create(home ? me : them, home ? them : me), score = () => home ? [X.h.goals, X.a.goals] : [X.a.goals, X.h.goals]; X.outlook().odds.forEach((v, i) => { P[i] += v / N * 100; }); X.assist();
    while (!X.done) { X.step(); const hint = X.min % 10 === 0 && X.min < 88 && G.Assistant.plan(X, home ? 0 : 1, score()); if (hint) X.retune({ [hint.k]: hint.v }); } const [u, t] = score(); R[u > t ? 0 : u === t ? 1 : 2] += 100 / N; } const f = l => l.map(v => v.toFixed(0)).join('/');
    check(Math.max(...P.map((v, i) => Math.abs(v - R[i]))) < 6.5, `the odds before a match are honest for a manager who listens to his assistant: shown ${f(P)}, really ${f(R)}`); }
  const o = T.odds(1.7, 1.2), up = T.odds(.5, .5, 1), sum = l => l.reduce((x, y) => x + y, 0); check(Math.abs(sum(o) - 1) < 1e-9 && Math.abs(sum(up) - 1) < 1e-9 && o[0] > o[2] && T.odds(0, 0, 1)[0] === 1 && T.odds(1, 0, -9)[2] > .99, `the odds add up: ${o.map(v => (v * 100).toFixed(0)).join('/')}, a goal ahead ${up.map(v => (v * 100).toFixed(0)).join('/')}`);
}
// ---------- a change of plan ----------
{
  const o = G.club(others[5]), play = (tac, m = 75) => { rest(me.id); rest(o.id); const X = G.Match.create(me, o); X.retune({ m: 1, s: 'balanced', l: 1, p: 2, ...tac }); return until(X, m); }, mean = (tac, f) => { let s = 0; for (let k = 0; k < 25; k++) s += f(play(tac)); return s / 25; };
  const calm = mean({}, X => legs(X.h)), press = mean({ s: 'press' }, X => legs(X.h)); check(press < calm - 5, `a high press costs strength: ${press.toFixed(0)}% instead of ${calm.toFixed(0)}% after 75 minutes`);
  const X = play({}, 20), bare = X.outlook(), all = m => { X.retune({ m }); const q = X.outlook(); return [q.us / bare.us, q.them / bare.them]; }, steps = T.MOODS.map(all); check(steps.every((s, i) => !i || (s[0] > steps[i - 1][0] && s[1] > steps[i - 1][1])), `five steps from the most careful to the boldest, each with more at both ends (${steps.map(s => s.map(v => v.toFixed(2)).join('/')).join(' ')})`);
  rest(me.id, 60); const Y = G.Match.create(me, o), tired = T.effects({ ...Y.h, tac: { ...Y.h.tac, s: 'press' } }, Y.a).some(e => /too heavy/.test(e[2]?.(false) || '')); rest(me.id); const Z = G.Match.create(me, o), fit = T.effects({ ...Z.h, tac: { ...Z.h.tac, s: 'press' } }, Z.a).some(e => /too heavy/.test(e[2]?.(false) || '')); check(tired && !fit, 'tired men press badly, and the manager is told');
  let same = 0, gain = 0, asked = 0; for (let n = 0; n < 40; n++) { const V = play({}, 50 + n % 30), q = V.suppose({ m: 3, s: 'direct' }), was = JSON.stringify([V.lam, V.h.tac]); V.suppose({ l: 0 }); const kept = JSON.stringify([V.lam, V.h.tac]) === was, p = G.Assistant.plan(V, 0, [V.h.goals, V.a.goals]); if (p) { asked++; const old = V.suppose({}).odds, neu = V.suppose({ [p.k]: p.v }).odds; gain += neu[0] + neu[1] / 3 > old[0] + old[1] / 3 ? 1 : 0; } V.retune({ m: 3, s: 'direct' }); same += kept && JSON.stringify(V.outlook()) === JSON.stringify(q) && !G.Assistant.plan(V, 0, [V.h.goals, V.a.goals]); }
  check(same === 40, `what a change is said to do is what it does, and asking changes nothing (${same} of 40)`); check(asked > 5 && gain === asked, `the assistant only proposes what helps (${gain} of ${asked})`);
  let told = 0, once = 0, quiet = 0; for (let k = 0; k < 15; k++) { const W = play({}, 30), n = W.ev.length; W.retune({ m: 2 }); W.retune({ s: 'press' }); until(W, 44); const l = W.ev.slice(n).filter(e => /^Your change/.test(e.text)); told += l.length === 1 && /^Your change .*\. Since minute 30: \d+% of the ball \(before \d+%\), shots \d+-\d+\.$/.test(l[0].text); W.run(); const looks = W.ev.filter(e => e.t === 'look' && !/^Your change/.test(e.text)).map(e => e.text); once += new Set(looks).size === looks.length; quiet += looks.length <= 10; }
  check(told === 15, `ten minutes later the bench says what a change has done (${told} of 15)`); check(once === 15 && quiet === 15, 'nothing is said twice, and not too much');
  const A = play({}, 40), kept = JSON.parse(JSON.stringify(A.freeze())); check(G.Match.create(me, o, A.opts, kept).run().done, 'a match goes on from before'); for (const s of [kept.h, kept.a]) delete s.usual; delete kept.watch; delete kept.told; delete kept.spoke; check(G.Match.create(me, o, A.opts, kept).run().done, 'and one that was left before all this existed');
  check(T.clean({ m: 4 }).m === 4 && T.clean({ m: 3 }).m === 3 && T.clean({ m: 9 }).m === 1, 'a plan with the new steps is kept, nonsense is not');
}
// ---------- the weather ----------
{
  const V = G.Weather, W = G.W, was = W.step, name = i => V.KINDS[i].n, count = (k, f) => { const n = V.KINDS.map(() => 0); W.cal.forEach((s, i) => { W.step = i; if (s.k === 'L') for (const id of W.lg[k].teams) if (!f || f(S.date(s.w, s.mid).getMonth())) n[V.at(G.club(id))]++; }); const all = n.reduce((x, y) => x + y, 0); return n.map(v => v / all * 100); }, S = G.Season;
  const eng = count('ENG'), esp = count('ESP'), vie = count('VIE'), summer = count('ENG', m => m > 3 && m < 10); W.step = was;
  check(eng[0] > 50 && eng[1] + eng[2] > 15 && esp[5] > eng[5] && vie[5] > 8 && vie[4] === 0 && summer[4] === 0, `the weather fits the country: England dry ${eng[0].toFixed(0)}%, Spain hot ${esp[5].toFixed(0)}%, Vietnam hot ${vie[5].toFixed(0)}%, no snow in summer`);
  check(V.at(me) === 0, 'before the season it is dry'); W.step = W.cal.findIndex(s => s.k === 'L'); const sky = V.at(me); rest(me.id); const o = G.club(others[2]); rest(o.id); const X = G.Match.create(me, o); check(X.h.sky === sky && X.a.sky === sky && V.at(me) === sky && G.Match.create(me, o, X.opts, JSON.parse(JSON.stringify(X.freeze()))).h.sky === sky, 'the forecast is right, for both teams, and after a break too');
  const gain = (s, kind, more = {}) => { const Y = G.Match.create(me, o, { sky: kind }), Z = G.Match.create(me, o, { sky: 0 }); Y.retune({ s, p: 2, ...more }); Z.retune({ s, p: 2, ...more }); return Y.lam[0] / Z.lam[0]; };
  check([2, 4].every(i => gain('direct', i) > 1 && gain('possession', i) < .95) && gain('direct', 3) < .95 && gain('press', 5) < gain('possession', 5), 'long balls in heavy rain and snow, short ones in the wind, no high press in the heat');
  const words = i => { const Y = G.Match.create(me, o, { sky: i }); Y.retune({ s: 'possession' }); return T.reasons(Y.h, Y.a); }; check(words(2).some(r => r.bad && /^Heavy rain/.test(r.t)) && !words(0).some(r => /rain|heat/.test(r.t)), 'the manager is told');
  const tired = i => { let s = 0; for (let k = 0; k < 12; k++) { rest(me.id); rest(o.id); s += legs(until(G.Match.create(me, o, { sky: i }), 75).h); } return s / 12; }; check(tired(5) < tired(0) - 2, 'heat costs strength');
  for (const i of [2, 4, 5]) { const N = 500, R = [0, 0, 0], P = [0, 0, 0]; for (let k = 0; k < N; k++) { const them = G.club(others[k % others.length]); if (k % 20 === 0) for (const q of [me.id, ...others]) rest(q); const Y = G.Match.create(me, them, { sky: i }); Y.outlook().odds.forEach((v, j) => { P[j] += v * 100 / N; }); Y.assist(); Y.run(); R[Y.h.goals > Y.a.goals ? 0 : Y.h.goals === Y.a.goals ? 1 : 2] += 100 / N; } check(Math.max(...P.map((v, j) => Math.abs(v - R[j]))) < 8.5, `${name(i)}: the odds stay honest, shown ${P.map(v => v.toFixed(0)).join('/')}, really ${R.map(v => v.toFixed(0)).join('/')}`); }
  W.step = was;
}

// ---------- the forecast, on the way through a season ----------
for (const club of ['Liverpool', 'Hà Nội']) {
  const c = G.parse().clubs.find(x => x.n === club) || G.parse().clubs.find(x => x.ctry === 'VIE'); G.newWorld(c.id, '', true); G.Season.startSeason(); const W = G.W, told = new Map(), V = G.Weather; let n = 0, early = 0, wrong = 0;
  while (W.cal[W.step].k !== 'end') {
    const fx = G.Season.nextFixture(), at = fx && W.cal.indexOf(fx.step); if (fx) { const h = { c: G.club(fx.h) }; V.forecast(h, { c: G.club(fx.a) }, fx); if (at > W.step) early++; told.set(at, [...(told.get(at) || []), h.sky]); if (at === W.step) { n++; const X = G.Match.create(G.club(fx.h), G.club(fx.a), fx.opts); if (told.get(at).some(v => v !== X.h.sky)) wrong++; } }
    G.Market.playStep(null); W.inbox = [];
  }
  check(n > 20 && early > 3 && !wrong, `${G.club(c.id).n}: in ${n} matches the weather was as it had been forecast, ${early} times some rounds before`);
}
process.exit(failed ? 1 : 0);
