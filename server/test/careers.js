// For the sync tests: careers to play with, two people, and ways to look at what a browser and the database hold.
const assert = require('node:assert/strict'), zlib = require('zlib');
const { openDatabase, rows, session } = require('./helper'), { Browser, quiet, time } = require('./browser');
const MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' };
const GATHER = 5000, SPACE = 45000, LONG = 36e5, COPY = 'other', TITLE = 'The career you did not choose';
/** Careers as the game stores them: `ours[i]` is the same career after so many steps of the calendar, `theirs[i]` one at another club. */
const ours = [], theirs = [];
/** An empty database, and the careers. Every file of tests does this first. */
async function prepare() {
  await openDatabase();
  const { G } = await new Browser('').tab({ start: false });
  const career = (name, steps) => {
    const list = [];
    G.newWorld(G.parse().clubs.find(c => c.n.startsWith(name)).id, '', true);
    G.Season.startSeason(); G.Honours.book(); G.Annals.book();
    for (let i = 0; i <= steps; i++) { if (i) { G.Market.playStep(null); G.W.inbox = []; } G.W = G.Save.read(G.Save.pack(G.W)); list.push(G.Save.pack(G.W)); }
    return list;
  };
  ours.push(...career('Brighton', 5)); theirs.push(...career('Arsenal', 5));
}

// ---------- what is where ----------
const unzip = data => zlib.gunzipSync(data).toString('utf8');
/** What the database holds for this account: { text, version }, or null. */
async function cloud({ username }) {
  const [s] = await rows('SELECT s.data, s.version FROM saves s JOIN users u ON u.id = s.user_id WHERE u.username = ?', [username]);
  return s ? { text: unzip(s.data), version: s.version } : null;
}
const which = text => { try { const w = JSON.parse(text); return `${w.clubs[w.me].n}, ${w.career.p} played, ${text.length} letters`; } catch { return `${String(text).slice(0, 40)}, ${text?.length} letters`; } };
const same = (got, want, why = '') => { if (got !== want) assert.fail(`${why}: ${which(got)}, and not ${which(want)}`); }; // not assert.equal: it would print megabytes
async function holds(who, text, version, why = 'the account') {
  const c = await cloud(who);
  same(c?.text ?? null, text, why);
  assert.equal(c?.version ?? 0, version, `version of ${why}`);
}
const plain = o => JSON.parse(JSON.stringify(o)), state = (tab, want, why) => assert.equal(tab.A.state, want, why);
/** What a card says about the career in this text. */
const card = (text, at) => { const w = JSON.parse(text), { id, n } = w.clubs[w.me]; return { id, n, season: w.season, played: w.career.p, at }; };
const shown = c => c && { id: c.club.id, n: c.club.n, season: c.season, played: c.played, at: c.at };
const copyOf = (b, name = COPY) => b.copies.get(name)?.raw ?? null;

/** An account made without the page. `put` saves as another device of the same player would. */
async function person(s, who = MINH, text) {
  const cookie = session(await s.post('/api/register', who)), p = {
    ...who, cookie,
    async put(career, version) { const r = await s.send('PUT', `/api/save?user=${who.username}&version=${version}`, { cookie, type: 'application/gzip', body: zlib.gzipSync(career) }); assert.equal(r.status, 200); return p; },
    login: async () => session(await s.post('/api/login', who)),
  };
  return text ? p.put(text, 0) : p;
}
/** A browser that has played for this account before: the career in it is version 1 of the account. Then the account moves on, or the career here, or both. */
async function played(s, who, { text = ours[1], here, there, ...options } = {}) {
  const b = new Browser(s.base, options).carry(await who.login()).put(text);
  await who.put(text, 0);
  (await b.tab()).close();
  await quiet();
  if (here) b.put(here, time());
  if (there) await who.put(there, 1);
  b.log.length = 0;
  return b;
}
module.exports = { MINH, LAN, GATHER, SPACE, LONG, COPY, TITLE, ours, theirs, prepare, cloud, same, holds, plain, state, card, shown, copyOf, person, played };
