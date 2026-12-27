// The rules of the game without a browser: two seasons are played and the numbers have to add up. Run: node tests/logic.js [seed]
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js', MOST_BYTES = 3.4e6, SEASONS = 2, ELEVEN = 11, SALE_AFTER = 18;
let seed = Number(process.argv[2]) || 7, failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

// The same matches every time.
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const kept = {};
Object.assign(global, { window: global, addEventListener() {}, localStorage: { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } } });
/** Every script that index.html loads before the first page of the interface is plain logic. */
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });

const G = global.Gaffer, { Season: S, Market: M, Annals: A } = G, sum = G.sum, KINDS = [A.PLAYED, A.GOALS, A.ASSISTS];
const spoiled = (o, at = 'W') => { for (const [k, v] of Object.entries(o)) { if (typeof v === 'number' && !Number.isFinite(v)) return `${at}.${k}`; if (v && typeof v === 'object' && !(v instanceof Map)) { const deep = spoiled(v, `${at}.${k}`); if (deep) return deep; } } return ''; };
/** What the yearbook says about a player this season, and what his own numbers say about his time at this club. */
const inBook = (year, p) => KINDS.map(i => sum(Object.values(year.men[p.i]?.[2] || {}), v => v[i]));
const atClub = (p, club) => KINDS.map(i => sum(A.legs(p).filter(l => l[0] === club), l => l[i + 1]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** In the middle of the season the best scorer is sold, and a man from another club comes. */
function trade() {
  const W = G.W, mine = G.squad(W.me).filter(p => p.pos !== 'GK' && p.st[0]).sort((a, b) => b.st[1] - a.st[1])[0], other = W.players.find(p => p.c >= 0 && p.c !== W.me && G.club(p.c).lg && p.st[0] > SALE_AFTER / 2 && p.pos === mine.pos), was = [...mine.st];
  G.move(mine, other.c); G.move(other, W.me);
  check(same(atClub(mine, W.me), was.slice(0, 3)) && same(inBook(A.years()[0], mine), was.slice(0, 3)), `${mine.n} was sold: his ${was[0]} matches stay with the club he left`);
  check(!atClub(other, W.me)[0], `${other.n} was bought: his matches elsewhere are not counted here`);
  return [mine, other];
}
/** A career in which nobody noted the sale: opening it has to put the numbers right. */
function forgotten([sold]) {
  const w = JSON.parse(G.Save.pack(G.W)), p = w.players.find(q => q.i === sold.i), right = p.leg;
  delete p.leg;
  check(same(G.Save.read(JSON.stringify(w)).players.find(q => q.i === sold.i).leg?.[0]?.slice(0, 4), right[0].slice(0, 4)), 'a sale from before the yearbook is put right');
}

G.newWorld(G.parse().clubs.find(c => c.n.startsWith('Brighton')).id, '', true);
S.startSeason();
for (let n = 0; n < SEASONS; n++) {
  let traded = null;
  for (let i = 0; G.W.cal[G.W.step].k !== 'end'; i++) { if (i === SALE_AFTER) { traded = trade(); forgotten(traded); } M.playStep(null); G.W.inbox = []; }
  const W = G.W, name = S.seasonName(), did = new Map(W.players.map(p => [p.i, [...p.st]])), year = A.years()[0], games = S.schedule().length, lines = A.lines([year]);
  check(S.schedule().every(m => m.s), `${name}: every match of the manager was played`);
  check(sum(Object.values(year.t), t => t[0]) === games, `${name}: the yearbook has all ${games} matches`);
  check(lines.length >= ELEVEN && sum(lines, x => x.v[A.PLAYED]) >= ELEVEN * games && lines.every(x => x.v[A.PLAYED] > 0 && x.v.every(Number.isFinite)), `${name}: ${lines.length} players in the yearbook, eleven or more in every match`);
  const off = W.players.filter(p => !same(inBook(year, p), atClub(p, W.me)));
  check(!off.length, `${name}: the yearbook agrees with the numbers of every player ${off.slice(0, 3).map(p => p.n)}`);
  S.closeSeason();
  if (G.club(W.me).lg) S.rollover(); else { const id = M.vacancies()[0]; W.me = id; S.rollover(true); M.takeJob(id); }
  const wrong = G.W.players.filter(p => did.has(p.i) && KINDS.some(i => sum(A.past(p).filter(x => x.s === W.season - 1), x => [x.m, x.g, x.a][i]) !== did.get(p.i)[i]));
  check(!wrong.length, `${name}: the season stands in the career of every player ${wrong.slice(0, 3).map(p => p.n)}`);
}
check(!spoiled({ ...G.W, byId: null }), `no broken number in the career ${spoiled({ ...G.W, byId: null })}`);
const text = G.Save.pack(G.W);
check(text.length < MOST_BYTES, `the save is ${(text.length / 1e6).toFixed(2)} MB`);
const once = G.Save.pack(G.Save.read(text)), men = t => JSON.stringify(JSON.parse(t).players);
check(G.Save.pack(G.Save.read(once)) === once && men(once) === men(text), 'a career read back is the same career'); // reading fills in tactics that are not set
let refused = 0;
for (const bad of ['', '{}', '[]', '{"v":1}', text.slice(0, 5000)]) try { G.Save.read(bad); } catch { refused++; }
check(refused === 5, 'files that are not a career are refused');
process.exit(failed ? 1 : 0);
