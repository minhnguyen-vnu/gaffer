// The leagues without a browser: a season in every country, clubs that go up and down, and a career from before the second divisions. Run: node tests/leagues.js [new|old] [seed]
// tests/old-career.json.gz is a career as the version of before December 2026 stored it: Brighton, in the middle of the first season. Never make it again with a newer version.
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js', SEASONS = 2, OLD_CLUBS = 228, OLD_PLAYERS = 6027, FIELD = 36, FEWEST = 16, MOST = 45;
const SIZES = { ENG: 20, ESP: 20, ITA: 20, GER: 18, FRA: 18, POR: 18, NED: 18, BEL: 18, TUR: 18, VIE: 14, ENG2: 24, ESP2: 22, ITA2: 20, GER2: 18, FRA2: 18 };
const what = process.argv[2] || 'all';
let seed = Number(process.argv[3]) || 7, failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

// The same matches every time.
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const kept = {};
Object.assign(global, { window: global, addEventListener() {}, localStorage: { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } } });
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });

const G = global.Gaffer, { Season: S, Market: M } = G, all = Object.keys(G.LEAGUES);
const sizes = () => Object.fromEntries(G.leagues().map(k => [k, G.W.clubs.filter(c => c.lg === k).length]));
const wrong = list => `${list.length ? `: ${list.slice(0, 3).join(', ')}` : ''}`;
const begin = club => { G.newWorld(G.parse().clubs.find(c => c.n === club).id, '', true); S.startSeason(); };
const old = zlib.gunzipSync(fs.readFileSync(path.join(__dirname, 'old-career.json.gz'))).toString();
const BIG = { ENG: 4, ESP: 4, ITA: 4, GER: 4, FRA: 3 }; // so many go to the Champions League

/** One season of a career, from the first step to the next one, with everything that has to be true. */
function season() {
  const W = G.W, before = sizes(), name = `${G.club(W.me).n} ${S.seasonName()}`, leagues = G.leagues();
  while (W.cal[W.step].k !== 'end') { M.playStep(null); W.inbox = []; }
  const short = leagues.filter(k => { const L = W.lg[k], n = (L.teams.length - 1) * 2; return L.rounds.length !== n || L.teams.some(i => L.tab[i].p !== n); });
  check(!short.length, `${name}: everybody has played everybody twice, in ${leagues.length} leagues${wrong(short)}`);
  check(S.schedule().every(m => m.s), `${name}: all ${S.schedule().length} matches of the manager are played`);
  const open = Object.entries(W.cup).filter(([k, C]) => C.win == null || G.club(C.win).ctry !== k || C.rounds.at(-1).length !== 1);
  check(!open.length && Object.keys(W.cup).length === leagues.filter(k => G.LEAGUES[k].cup).length, `${name}: every cup has a winner from its own country${wrong(open.map(x => x[0]))}`);
  const { ucl, uel } = W.eu;
  check(ucl.teams.length === FIELD && uel.teams.length === FIELD && !uel.teams.some(i => ucl.teams.includes(i)) && [...ucl.teams, ...uel.teams].every(i => G.club(i).uefa !== 0), `${name}: ${FIELD} clubs in each European cup, none of them twice or from outside`);
  const table = Object.fromEntries(leagues.map(k => [k, S.sorted(W.lg[k].tab)])), r = S.closeSeason();
  const moved = leagues.filter(k => G.LEAGUES[k].below && leagues.includes(G.LEAGUES[k].below)).filter(k => {
    const L = G.LEAGUES[k], low = table[L.below].filter(i => G.club(i).own === undefined).slice(0, L.down);
    return !low.every(i => G.club(i).lg === k) || !table[k].slice(-L.down).every(i => G.club(i).lg === L.below);
  });
  check(!moved.length, `${name}: the first of the second divisions go up, the last of the first go down${wrong(moved)}`);
  const firsts = leagues.filter(k => G.LEAGUES[k].cup), stuck = firsts.filter(k => table[k].filter(i => G.club(i).lg !== k).join() !== table[k].slice(-G.LEAGUES[k].down).join() || W.clubs.filter(c => c.lg === k && !table[k].includes(c.id)).length !== G.LEAGUES[k].down);
  check(!stuck.length, `${name}: in every country the last ones of the first division leave it, and as many others come${wrong(stuck)}`);
  const missing = Object.entries(BIG).filter(([k, n]) => !table[k].slice(0, n).every(i => W.euNext.ucl.includes(i)));
  check(!missing.length && W.euNext.ucl.length === FIELD && W.euNext.uel.length === FIELD, `${name}: the best of the big leagues are in the next Champions League${wrong(missing.map(x => x[0]))}`);
  const c = G.club(W.me);
  if (G.divisionOf(c.ctry, c.tier)) S.rollover(); else { const id = M.vacancies()[0]; W.me = id; S.rollover(true); M.takeJob(id); }
  const after = sizes(), odd = Object.keys(before).filter(k => before[k] !== after[k]);
  check(!odd.length, `${name}: every league keeps its size in summer${wrong(odd)}`);
  const reserve = G.W.clubs.filter(q => q.own !== undefined && (q.tier === 1 || (q.lg && q.lg === G.club(q.own).lg)));
  check(!reserve.length, `${name}: reserve sides stay below their first team${wrong(reserve.map(q => q.n))}`);
  const men = G.W.clubs.filter(q => G.squad(q.id).length < FEWEST || G.squad(q.id).length > MOST);
  check(!men.length && new Set(G.W.players.map(p => p.i)).size === G.W.players.length, `${name}: every club has a squad, every player his own number${wrong(men.map(q => `${q.n} ${G.squad(q.id).length}`))}`);
  const text = G.Save.pack(G.W), again = G.Save.read(text), once = G.Save.pack(again), byId = new Map(again.players.map(p => [p.i, p]));
  const near = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < .006 : a && typeof a === 'object' ? !!b && Object.keys(a).every(k => a[k] === undefined || near(a[k], b[k])) : a === b;
  const lost = G.W.players.filter(p => !near(p, byId.get(p.i)));
  check(!lost.length && again.players.length === G.W.players.length && near(G.W.lg, again.lg), `${name}: every player and every table comes back as it was${wrong(lost.map(p => p.n))}`);
  check(G.Save.pack(G.Save.read(once)) === once && once.length >= text.length, `${name}: the career can be read back, ${(text.length / 1e6).toFixed(2)} MB`);
  return r;
}

/** Real Sociedad go down while their second team waits below: it has to go on waiting, and an own cup or Europe is not for it either. */
function reserves() {
  const W = G.W, sides = W.clubs.filter(c => c.own !== undefined), text = G.Save.pack(W);
  check(sides.length > 0 && sides.every(c => c.lg && G.club(c.own).tier === 1 && !W.cup[c.ctry].alive.includes(c.id)), `${sides.map(c => c.n).join(', ')}: in the second division, below the first team, and not in the cup`);
  for (const waits of [true, false]) for (const falls of [true, false]) {
    G.W = G.Save.read(text);
    const side = G.club(sides[0].id), first = G.club(side.own), k = first.ctry, b = G.LEAGUES[k].below, { lg } = G.W;
    if (waits) { // it changes places with a club that waits
      const other = G.W.clubs.find(c => c.ctry === k && c.tier === 3);
      lg[b].teams = lg[b].teams.map(i => i === side.id ? other.id : i); lg[b].tab[other.id] = lg[b].tab[side.id]; delete lg[b].tab[side.id];
      Object.assign(other, { tier: 2, lg: b }); Object.assign(side, { tier: 3, lg: null, rep: 99 });
    } else lg[b].tab[side.id].pts = 999;
    lg[k].tab[first.id].pts = falls ? -1 : 999;
    S.closeSeason();
    check(side.lg === (falls ? null : b) && first.lg === (falls ? b : k) && JSON.stringify(sizes()) === JSON.stringify(Object.fromEntries(G.leagues().map(q => [q, SIZES[q]]))), `the first team ${falls ? 'goes down' : 'stays up'}, the second ${waits ? 'waits below' : 'has won its division'}: ${falls ? 'it is not in the same division' : 'it plays in the second'}`);
  }
  G.W = G.Save.read(text);
}

/** The end of a season for managers whose club changes its division, out of the last league too: it closes once, and everything in the report is of the league they have just played in. */
function movers() {
  const text = G.Save.pack(G.W);
  for (const [k, pts, to] of [['ENG2', 999, 'ENG'], ['ENG', -99, 'ENG2'], ['ENG2', -99, null], ['VIE', -99, null], ['VIE', 999, 'VIE']]) {
    const W = G.W = G.Save.read(text), before = W.lg[k].teams, c = G.club(before.find(i => G.club(i).own === undefined && i !== W.me)), games = W.history.length, had = W.trophies.length, t = W.lg[k].tab[c.id];
    W.me = c.id; t.pts = pts; if (pts > 0) t.l = 0;
    let r = {}, wrong = ''; try { r = S.closeSeason(); } catch (e) { wrong = e.message; }
    const men = new Set(before.map(i => G.club(i).n));
    check(!wrong && c.lg === to && W.closed === 1 && W.history.length === games + 1 && r.pos === (pts > 0 ? 1 : before.length) && W.trophies.length === had + r.won.length && r.won.includes(G.LEAGUES[k].name) === pts > 0 && men.has(r.boot[2]) && men.has(r.maker[2]) && !!W.medals.clean === pts > 0, `${c.n}, ${pts > 0 ? 'first' : 'last'} of ${G.LEAGUES[k].name}: the season closes, best scorer ${r.boot} ${wrong}`);
    if (c.lg && !wrong) { S.rollover(); check(G.W.closed !== 1 && G.W.lg[to].teams.includes(c.id) && G.W.target, `${c.n} begin the next one in ${G.LEAGUES[to].name}`); }
  }
  G.W = G.Save.read(text);
}

if (what !== 'old') {
  const D = G.parse(), names = D.players.map(p => `${p.n}|${p.dob}`);
  check(new Set(D.clubs.map(c => c.n)).size === D.clubs.length && new Set(names).size === names.length, `${D.clubs.length} clubs and ${names.length} players, nobody twice`);
  check(D.players.every(p => D.clubs[p.c] && (p.lp < 0 || D.clubs[p.lp]) && G.POS.includes(p.pos) && p.a.length === 8 && p.a.every(Number.isFinite) && p.age > 14 && p.pot >= p.o), 'every player is whole');
  begin('Hà Nội');
  check(JSON.stringify(Object.entries(sizes()).sort()) === JSON.stringify(Object.entries(SIZES).sort()), 'every league has its real number of clubs');
  check(G.W.cup.VIE.alive.length === 16 && G.Cups.tree('cVIE').first === 1 && G.W.cup.ENG.alive.length === 32, 'a small country has a cup of 16');
  for (let n = 0; n < SEASONS; n++) {
    if (!n) { while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; } reserves(); movers(); }
    season();
  }
}
if (what !== 'new') {
  const w = JSON.parse(old), text = G.Save.pack(G.W = G.Save.read(old));
  check(w.players.every(p => { const q = G.W.byId.get(p.i); return q.n === p.n && q.c === p.c && q.lp === p.lp && q.st.join() === p.st.join() && q.v === p.v; }) && G.W.step === w.step && G.W.day === w.day, 'a career from before December 2026 is read, with every player at his club');
  check(G.Save.follows(G.Save.read(text), old), 'what is stored now is known as the same career');
  const lacks = JSON.parse(text).players.filter(p => !Number.isInteger(p.lp) || !Number.isInteger(p.y));
  check(!lacks.length, 'the version of before could still open it: it counts yellow cards and loans in every player');
  for (const [name, harm] of [['a league without its table', q => { delete q.lg.ENG.tab; }], ['a league that nobody knows', q => { q.leagues = ['ENG', 'XXX']; }], ['a player in a club that is not there', q => { q.players[0].c = 9999; }], ['a fixture of an unknown club', q => { q.lg.ENG.rounds[0][0][0] = 9999; }]]) {
    const q = JSON.parse(text); harm(q);
    let refused = false; try { G.Save.read(JSON.stringify(q)); } catch { refused = true; }
    check(refused, `refused: ${name}`);
  }
  // the first team of a reserve side goes down in the summer that brings the second divisions
  for (const name of ['Real Sociedad', 'Celta Vigo']) {
    const c = G.W.clubs.find(q => q.n === name);
    while (G.W.cal[G.W.step].k !== 'end') { M.playStep(null); G.W.inbox = []; }
    G.W.lg.ESP.tab[c.id].pts = -99; S.closeSeason(); S.rollover();
    const side = G.W.clubs.find(q => q.own === c.id);
    check(G.club(c.id).lg === 'ESP2' && side.lg === null && sizes().ESP2 === SIZES.ESP2, `${name} go down when the world grows: ${side.n} are not in the same division`);
    G.W = G.Save.read(text);
  }
  check(G.leagues().length === 5 && Object.keys(G.W.lg).length === 5 && G.W.clubs.length === OLD_CLUBS, 'it goes on with its five leagues');
  const mine = G.squad(G.W.me).map(p => p.i), money = G.club(G.W.me).budget;
  check(mine.length > FEWEST && money > 0, 'with its squad and its money');
  season();
  check(G.leagues().length === all.length && JSON.stringify(Object.entries(sizes()).sort()) === JSON.stringify(Object.entries(SIZES).sort()), 'after the summer it has every league');
  check(G.club(G.W.me).n === 'Brighton' && G.squad(G.W.me).filter(p => mine.includes(p.i)).length > FEWEST / 2, 'the manager is still there, with his men');
  const next = G.W.players.filter(p => p.c >= OLD_CLUBS && p.dob);
  check(next.length > 2000 && next.every(p => p.age < 45 && p.ct >= G.W.season), 'the new clubs came with their players');
  season();
}
process.exit(failed ? 1 : 0);
