// The leagues without a browser: a season in every country, clubs that go up and down, and a career from before the second divisions. Run: node tests/leagues.js [new|old] [seed]
const fs = require('fs'), path = require('path'), vm = require('vm');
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
/** The career as the game made it before December 2026: five leagues, and nothing else is known. */
function age() {
  const w = JSON.parse(G.Save.pack(G.W)), old = ['ENG', 'ESP', 'ITA', 'GER', 'FRA'];
  w.clubs = w.clubs.slice(0, OLD_CLUBS).map(c => old.includes(c.ctry) ? { ...c, lg: c.tier === 1 ? c.ctry : null } : { ...c, ctry: 'OTH', tier: 3, lg: null });
  w.players = w.players.filter(p => p.i < OLD_PLAYERS && p.c < OLD_CLUBS).map(p => p.lp >= OLD_CLUBS ? { ...p, lp: -1 } : p);
  delete w.leagues;
  G.W = w; S.startSeason();
  G.W = G.Save.read(G.Save.pack(G.W));
}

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
  const c = G.club(W.me);
  if (G.divisionOf(c.ctry, c.tier)) S.rollover(); else { const id = M.vacancies()[0]; W.me = id; S.rollover(true); M.takeJob(id); }
  const after = sizes(), odd = Object.keys(before).filter(k => before[k] !== after[k]);
  check(!odd.length, `${name}: every league keeps its size in summer${wrong(odd)}`);
  const reserve = G.W.clubs.filter(q => q.own !== undefined && (q.tier === 1 || (q.lg && q.lg === G.club(q.own).lg)));
  check(!reserve.length, `${name}: reserve sides stay below their first team${wrong(reserve.map(q => q.n))}`);
  const men = G.W.clubs.filter(q => G.squad(q.id).length < FEWEST || G.squad(q.id).length > MOST);
  check(!men.length && new Set(G.W.players.map(p => p.i)).size === G.W.players.length, `${name}: every club has a squad, every player his own number${wrong(men.map(q => `${q.n} ${G.squad(q.id).length}`))}`);
  const text = G.Save.pack(G.W), once = G.Save.pack(G.Save.read(text));
  check(G.Save.pack(G.Save.read(once)) === once && once.length >= text.length, `${name}: the career can be read back, ${(text.length / 1e6).toFixed(2)} MB`);
  return r;
}

if (what !== 'old') {
  const D = G.parse(), names = D.players.map(p => `${p.n}|${p.dob}`);
  check(new Set(D.clubs.map(c => c.n)).size === D.clubs.length && new Set(names).size === names.length, `${D.clubs.length} clubs and ${names.length} players, nobody twice`);
  check(D.players.every(p => D.clubs[p.c] && (p.lp < 0 || D.clubs[p.lp]) && G.POS.includes(p.pos) && p.a.length === 8 && p.a.every(Number.isFinite) && p.age > 14 && p.pot >= p.o), 'every player is whole');
  begin('Hà Nội');
  check(JSON.stringify(Object.entries(sizes()).sort()) === JSON.stringify(Object.entries(SIZES).sort()), 'every league has its real number of clubs');
  check(G.W.cup.VIE.alive.length === 16 && G.Cups.tree('cVIE').first === 1 && G.W.cup.ENG.alive.length === 32, 'a small country has a cup of 16');
  for (let n = 0; n < SEASONS; n++) season();
}
if (what !== 'new') {
  begin('Brighton'); age();
  check(G.leagues().length === 5 && Object.keys(G.W.lg).length === 5 && G.W.clubs.length === OLD_CLUBS, 'an older career opens with its five leagues');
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
