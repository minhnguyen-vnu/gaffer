// Reads careers with the rules of the game itself: this runs in a thread of its own (see facts.js), so that a big career holds up nobody. A career comes from a player, so it is checked as the game checks a file.
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), { parentPort } = require('worker_threads');
const ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js', MOST_UNPACKED = 12 * 2 ** 20, SEASONS = 30, SIGNINGS = 12, LONGEST = 80;
const kept = new Map();
Object.assign(globalThis, { window: globalThis, addEventListener() {}, document: { addEventListener() {} }, localStorage: { getItem: k => kept.get(k) ?? null, setItem() {}, removeItem() {} } });
// Everything that index.html loads before the first page is plain logic.
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[a-z0-9-]+\.js)/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
const G = globalThis.Gaffer, whole = (v, most) => Number.isInteger(v) && v >= 0 && v <= most, count = v => whole(v, 65535) ? v : 0;

/** One finished season out of the report the game keeps of it: [year, club, league, place, teams, played, won, drawn, lost, trophies], or null. */
function season(w, r) {
  const year = Number(String(r?.season).slice(0, 4)), club = w.clubs.findIndex(c => c.n === r?.club), league = Object.keys(G.LEAGUES).find(k => G.LEAGUES[k].name === r?.league);
  if (!whole(year, 65535) || club < 0 || !league || !whole(r.pos, 255) || !whole(r.of, 255)) return null;
  const y = w.annals?.years.find(q => q.s === year && q.c === club && !q.old), [p, won, d, l] = y ? G.Annals.record([y]) : [], t = G.Fame.KINDS.map(() => 0);
  for (const name of Array.isArray(r.won) ? r.won : []) t[G.Fame.KINDS.indexOf(G.Fame.kindOf(name))]++;
  return [year, club, league, r.pos, r.of, count(p), count(won), count(d), count(l), t.join('.')];
}
/** What the database keeps of a career: { line, seasons, signings }. `line` are the numbers for the ranking. */
function facts(zipped) {
  const w = G.Save.read(zlib.gunzipSync(zipped, { maxOutputLength: MOST_UNPACKED }).toString('utf8'));
  G.W = w;
  try {
    const seasons = new Map(w.history.slice(0, SEASONS).map(r => season(w, r)).filter(Boolean).map(s => [s[0], s])), bought = new Map();
    for (const [year, way, id, name, , fee] of w.moves || []) if (way === 'i' && whole(year, 65535) && whole(id, 4e9) && whole(fee, 4e9)) bought.set(`${year} ${id}`, [year, id, [...name].slice(0, LONGEST).join(''), fee]);
    return { line: G.Fame.line(G.Fame.tally(w)), seasons: [...seasons.values()], signings: [...bought.values()].sort((a, b) => b[3] - a[3]).slice(0, SIGNINGS) };
  } finally { G.W = null; }
}
parentPort.on('message', ({ n, data }) => {
  try { parentPort.postMessage({ n, facts: facts(data) }); } catch (e) { parentPort.postMessage({ n, error: String(e?.message).slice(0, 200) }); }
});
