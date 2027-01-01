// The careers beside the one that is played, earlier states, settings, and what the server reads out of a career by itself.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), zlib = require('zlib'), fs = require('fs'), path = require('path');
const { openDatabase, closeDatabase, serve, rows, session } = require('./helper'), { COPIES, SHELF, STAY } = require('../saves');
const PASSWORD = 'mat-khau-tot';
/** A small career with a name. */
const small = (id, { season = 2026, p = 3, me = 0, more = '' } = {}) => `{"v":1,"id":"${id}","season":${season},"me":${me},"clubs":[{"id":0}],"players":[{"i":0}],"career":{"p":${p},"w":1,"d":1,"l":1}${more}}`;
before(openDatabase);
after(closeDatabase);
async function join(s, username) {
  const cookie = session(await s.post('/api/register', { username, password: PASSWORD })), q = `?user=${username}`, zipped = (url, text) => s.send('PUT', url, { cookie, type: 'application/gzip', body: zlib.gzipSync(text) });
  return { username, cookie, q, put: (version, text, more = '') => zipped(`/api/save${q}&version=${version}${more}`, text), lay: text => zipped(`/api/career${q}`, text), list: async () => (await s.get(`/api/careers${q}`, cookie)).data, get: (what, id) => s.get(`/api/career${q}&${what}=${encodeURIComponent(id)}`, cookie), post: (url, body) => s.post(`${url}${q}`, body, cookie), read: url => s.get(`${url}${q}`, cookie) };
}

test('careers: a second career goes to the account and comes back as it was', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567'), text = small('abc', { p: 7, me: 14 });
  assert.deepEqual(await minh.list(), { careers: [], copies: [] });
  const r = await minh.lay(text);
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(r.data.careers.map(({ at, ...c }) => c), [{ id: 'abc', club: 14, season: 2026, played: 7 }]);
  assert.equal((await minh.get('career', 'abc')).text, text);
  assert.equal((await lan.get('career', 'abc')).status, 404, 'nobody else sees it');
  assert.equal((await s.get(`/api/careers${minh.q}`, lan.cookie)).status, 401);
  assert.equal((await minh.lay(small('abc', { p: 5 }))).data.error, 'older');
  assert.equal((await minh.lay(small('abc', { p: 9 }))).status, 200);
  assert.deepEqual((await minh.list()).careers.map(c => c.played), [9]);
  assert.equal((await minh.lay('{"v":1,"clubs":[],"players":[]}')).status, 400, 'a career without a name cannot be told from others');
  assert.deepEqual((await lan.post('/api/career/drop', { career: 'abc' })).data.careers, []);
  assert.equal((await minh.list()).careers.length, 1);
  assert.deepEqual((await minh.post('/api/career/drop', { career: 'abc' })).data.careers, []);
});
test('careers: the shelf has an end', async t => {
  const minh = await join(await serve(t), 'minh123');
  for (let n = 0; n < SHELF; n++) assert.equal((await minh.lay(small(`c${n}`))).status, 200);
  assert.equal((await minh.lay(small('more'))).data.error, 'shelf-full');
  assert.equal((await minh.lay(small('c0', { p: 8 }))).status, 200, 'one that is there may still go on');
});
test('copies: a new season and another career leave the old state behind, a change of the line-up does not', async t => {
  const minh = await join(await serve(t), 'minh123'), a = small('aaa'), b = small('aaa', { p: 4 }), c = small('aaa', { season: 2027 }), d = small('ddd');
  await minh.put(0, a); assert.equal((await minh.list()).copies.length, 0);
  await minh.put(1, b); assert.equal((await minh.list()).copies.length, 1, 'the first one is kept, so that there is one at all');
  await minh.put(2, small('aaa', { p: 5 })); assert.equal((await minh.list()).copies.length, 1);
  await minh.put(3, c); await minh.put(4, d);
  const { copies } = await minh.list();
  assert.deepEqual(copies.map(x => [x.season, x.played]), [[2027, 3], [2026, 5], [2026, 3]]);
  assert.equal((await minh.get('copy', copies[0].id)).text, c);
  assert.equal((await minh.get('copy', '1 OR 1=1')).status, 404);
  await rows('UPDATE saves SET updated_at = updated_at - INTERVAL 13 HOUR'); await rows('UPDATE save_history SET saved_at = saved_at - INTERVAL 13 HOUR');
  await minh.put(5, small('ddd', { p: 4 })); assert.equal((await minh.list()).copies.length, 4, 'after half a day');
  for (let n = 0; n < COPIES + 2; n++) await minh.put(6 + n, small(`x${n}`));
  assert.equal((await minh.list()).copies.length, COPIES, 'only the newest stay');
});
test('copies: going back to an earlier state keeps the further one', async t => {
  const minh = await join(await serve(t), 'minh123');
  await minh.put(0, small('aaa', { p: 1 })); await minh.put(1, small('aaa', { p: 9 })); await minh.put(2, small('aaa', { p: 1 }));
  assert.deepEqual((await minh.list()).copies.map(c => c.played), [9, 1]);
});
test('copies and shelf: accounts from before these tables lose nothing with the first save', async t => {
  const s = await serve(t);
  for (const [name, caught] of [['minh123', false], ['lan4567', true]]) {
    const who = await join(s, name);
    await rows('INSERT INTO saves (user_id, data) SELECT id, ? FROM users WHERE username = ?', [zlib.gzipSync(small('old', { p: 7, me: 4 })), name]);
    if (caught) { await s.server.sweep(); await s.server.idle(); }
    assert.equal((await who.put(1, small('new', { p: 1 }))).status, 200);
    const { careers, copies } = await who.list();
    assert.deepEqual([careers, copies].map(l => l.map(({ club, season, played }) => [club, season, played])), [[[4, 2026, 7]], [[4, 2026, 7]]], `${name}, read before: ${caught}`);
  }
});
test('careers: there is an end to how much one account can store', async t => {
  const minh = await join(await serve(t), 'minh123'), big = require('crypto').randomBytes(3.9e6).toString('base64'), sent = []; // nothing can make this smaller than 3.9 MB
  for (let n = 0; n < 4; n++) sent.push((await minh.lay(small(`big${n}`, { more: `,"x":"${big}"` }))).data);
  assert.deepEqual(sent.map(r => r.error || 'ok'), ['ok', 'ok', 'shelf-full', 'shelf-full']);
  for (let n = 0; n < 8; n++) assert.equal((await minh.put(n, small(`p${n}`, { p: 0, more: `,"x":"${big}"` }))).status, 200);
  assert.equal((await minh.list()).copies.length, 2);
});
test('copies: of two devices at the same moment only one gets through, and nothing is kept twice', async t => {
  const minh = await join(await serve(t), 'minh123');
  await minh.put(0, small('aaa'));
  const all = await Promise.all(Array.from({ length: 6 }, (_, n) => minh.put(1, small('bbb', { p: n }))));
  assert.deepEqual(all.map(r => r.status).sort(), [200, 409, 409, 409, 409, 409]);
  assert.equal((await minh.list()).copies.length, 1);
});
test('careers: the one that is replaced goes to the shelf by itself, and the one that is taken leaves it', async t => {
  const minh = await join(await serve(t), 'minh123'), ids = async () => (await minh.list()).careers.map(c => c.id);
  await minh.put(0, small('aaa', { p: 5 })); assert.deepEqual(await ids(), []);
  await minh.lay(small('aaa', { p: 5 })); assert.deepEqual(await ids(), ['aaa'], 'laid before the new one has arrived');
  await minh.put(1, small('aaa', { p: 5 })); assert.deepEqual(await ids(), [], 'an upload of the old one that comes late takes it off again');
  await minh.put(2, small('bbb', { p: 1 })); assert.deepEqual(await ids(), ['aaa'], 'but nothing is lost');
  assert.equal((await minh.lay(small('bbb', { p: 0 }))).data.error, 'older', 'an old state of the one that is played');
  await minh.put(3, small('aaa', { p: 6 })); assert.deepEqual(await ids(), ['bbb']);
  await minh.put(4, small('ccc', { p: 0 })); await minh.put(5, small('ddd', { p: 1 })); assert.deepEqual((await ids()).sort(), ['aaa', 'bbb'], 'nothing has been played in ccc');
});
test('settings: what was chosen goes with the account, and only that', async t => {
  const s = await serve(t), minh = await join(s, 'minh123');
  assert.deepEqual((await minh.read('/api/settings')).data, { lang: null, sound: null, relaxed: null, shows: null });
  await minh.post('/api/settings', { lang: 'vi' });
  assert.deepEqual((await minh.post('/api/settings', { sound: false })).data, { lang: 'vi', sound: false, relaxed: null, shows: null });
  for (const bad of [{ lang: 'xx' }, { sound: 1 }, { relaxed: 'yes' }]) assert.equal((await minh.post('/api/settings', bad)).status, 400);
  assert.deepEqual((await minh.read('/api/settings')).data, { lang: 'vi', sound: false, relaxed: null, shows: null });
});
test('sessions: one that is remembered ends at once with signing out, a new password, and the account', async t => {
  const s = await serve(t, { remember: 6e4 }), ME = '/api/me', who = async c => (await s.get(ME, c)).data.user?.username, again = async () => session(await s.post('/api/login', { username: 'minh123', password: PASSWORD }));
  const minh = await join(s, 'minh123'), b = await again(), c = await again();
  for (const x of [minh.cookie, b, c]) assert.equal(await who(x), 'minh123');
  await s.post('/api/logout', undefined, b); assert.equal(await who(b), undefined);
  await minh.post('/api/alone', { password: PASSWORD }); assert.equal(await who(c), undefined); assert.equal(await who(minh.cookie), 'minh123');
  const d = await again(); assert.equal(await who(d), 'minh123');
  await minh.post('/api/password', { password: PASSWORD, fresh: 'mot-mat-khau-moi' }); assert.equal(await who(d), undefined);
  await rows('UPDATE sessions SET expires_at = UTC_TIMESTAMP() + INTERVAL 1 SECOND'); // it is remembered with its end
  await minh.post('/api/remove', { password: 'mot-mat-khau-moi' }); assert.equal(await who(minh.cookie), undefined);
});
test('facts: the server reads seasons, signings and points out of a real career, whatever the player claims', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567'), old = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname, '../../tests/old-career.json.gz')))), w = old.world || old;
  w.id = 'abc'; w.moves = [[2026, 'i', 5, 'Đặng Văn Lâm', 1, 9000, w.me], [2026, 'i', 6, 'Second Man', 1, 12000, w.me], [2026, 'o', 7, 'Sold', 1, 50000, w.me]];
  w.history = [{ season: '2025/26', club: w.clubs[w.me].n, pos: 2, of: 20, league: 'Premier League', target: 'x', won: ['FA Cup'], champs: [], down: [], up: [], met: true, team: [], star: null, boot: ['x', 1, 'y'] }];
  w.trophies = [['FA Cup', '2025/26', w.clubs[w.me].n]];
  const CLAIM = '0.2026.80.80.0.0.1.0.0.0.0';
  assert.equal((await minh.post('/api/ranking', { tally: CLAIM })).status, 200);
  const r = await minh.put(0, JSON.stringify(w), `&tally=${CLAIM}`); assert.equal(r.status, 200, r.text);
  await s.server.idle();
  const page = (await s.get('/api/manager?name=minh123', minh.cookie)).data;
  assert.deepEqual([page.now.club, page.now.played, page.now.won, page.now.trophies], [w.me, w.career.p, w.career.w, [0, 0, 0, 1, 0]]);
  assert.deepEqual(page.seasons.map(x => [x.season, x.club, x.league, x.place, x.teams, x.trophies]), [[2025, w.me, 'ENG', 2, 20, [0, 0, 0, 1, 0]]]);
  assert.deepEqual(page.signings, [{ season: 2026, player: 6, name: 'Second Man', fee: 12000 }, { season: 2026, player: 5, name: 'Đặng Văn Lâm', fee: 9000 }]);
  assert.deepEqual(page.moves.map(m => [m.way, m.player, m.other]), [['i', 5, 1], ['i', 6, 1], ['o', 7, 1]], 'the newest first');
  assert.deepEqual(page.squad.map(p => p.player).sort((a, b) => a - b), w.players.filter(p => p.c === w.me).map(p => p.i).sort((a, b) => a - b));
  const guest = (await s.get('/api/manager?name=minh123')).data; assert.deepEqual([guest.squad, guest.moves, guest.results, guest.best], [[], [], [], []], 'he has only agreed to show what was there before'); assert.equal(guest.signings.length, 2);
  await minh.post('/api/settings', { shows: true }); assert.ok((await s.get('/api/manager?name=minh123')).data.squad.length > 10);
  await minh.post('/api/settings', { shows: false }); assert.equal((await s.get('/api/manager?name=minh123')).data.squad.length, 0);
  const log = Object.keys(w.log || {}).length; assert.equal((await rows('SELECT COUNT(*) AS n FROM results'))[0].n, log); assert.equal(page.results.length, Math.min(10, log));
  assert.ok(!('id' in page) && !('user_id' in page.now), 'no numbers of accounts');
  // who is not in the ranking is not shown, and neither is that he exists
  assert.equal((await s.get('/api/manager?name=lan4567', minh.cookie)).status, 404);
  assert.equal((await s.get('/api/manager?name=nobody99')).data.error, 'no-manager');
  await minh.post('/api/unrank', {}); assert.equal((await s.get('/api/manager?name=minh123')).status, 404);
  assert.equal((await s.get('/api/manager?name=minh123', minh.cookie)).status, 200, 'he sees himself');
  const { data } = await minh.post('/api/friends', { name: 'Us' }); await lan.post('/api/friends/join', { code: data.tables[0].code });
  assert.equal((await s.get('/api/manager?name=minh123', lan.cookie)).status, 200, 'and a friend sees him');
  // a career nobody can read harms nothing
  await minh.put(1, small('abc', { p: 9 })); await s.server.idle();
  assert.equal((await minh.read('/api/save')).text, small('abc', { p: 9 }));
});
test('facts: careers from before the tables are read afterwards', async t => {
  const s = await serve(t), minh = await join(s, 'minh123');
  await rows('INSERT INTO saves (user_id, data) SELECT id, ? FROM users', [fs.readFileSync(path.join(__dirname, '../../tests/old-career.json.gz'))]);
  await s.server.sweep(); await s.server.idle();
  const [now] = await rows('SELECT facts FROM career_now'); assert.equal(now.facts, 1);
  assert.equal((await minh.list()).copies.length, 0);
});
test('facts: a career is read again only when something has happened in it, and what waits is not lost with a restart', async t => {
  const s = await serve(t, { gather: 36e5 }), minh = await join(s, 'minh123'), facts = async () => (await rows('SELECT facts FROM career_now'))[0].facts;
  await minh.put(0, small('abc', { p: 3 })); assert.equal(await facts(), 0, 'it waits, and the answer did not');
  await s.server.idle(); assert.equal(await facts(), 1);
  await minh.put(1, small('abc', { p: 3, more: ',"x":1' })); await s.server.idle(); assert.equal(await facts(), 1, 'only the line-up has changed');
  await minh.put(2, small('abc', { p: 4 })); assert.equal(await facts(), 0); s.server.stop();
  const next = await serve(t, { keep: true }); await next.server.sweep(); await next.server.idle(); assert.equal(await facts(), 3);
});
test('copies: after a month only the newest few stay', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567');
  for (let n = 0; n < COPIES + 1; n++) for (const who of [minh, lan]) await who.put(n, small(`x${n}`));
  await rows("UPDATE save_history SET saved_at = UTC_TIMESTAMP() - INTERVAL 40 DAY WHERE user_id = (SELECT id FROM users WHERE username = 'minh123')");
  await rows("UPDATE save_history h JOIN (SELECT MIN(id) AS id FROM save_history WHERE user_id = (SELECT id FROM users WHERE username = 'lan4567')) o ON o.id = h.id SET h.saved_at = UTC_TIMESTAMP() - INTERVAL 60 DAY"); // written long ago, but replaced only now: she was away
  const before = (await minh.list()).copies.map(c => c.id); await s.server.sweep();
  assert.deepEqual((await minh.list()).copies.map(c => c.id), before.slice(0, STAY)); assert.equal((await lan.list()).copies.length, COPIES);
});
test('facts: what every man did in every season is in the database, and it is what the career says', async t => {
  const G = require('../rules'), states = []; G.newWorld(0, 'Minh', true); G.Season.startSeason(); const W = G.W; W.id = 'one';
  const play = n => { for (let i = 0; i < n; i++) { G.Market.playStep(null); W.inbox = []; } }, own = y => G.Annals.lines([y]).map(m => [m.v[1], m.v[0]]).reduce((a, [g, p]) => [a[0] + g, a[1] + p, a[2] + 1], [0, 0, 0]), keep = () => states.push([G.Save.pack(W), Object.fromEntries(W.annals.years.map(y => [y.s, own(y)]))]);
  play(24); keep(); play(6); keep(); while (W.cal[W.step].k !== 'end') play(1); G.Season.closeSeason(); G.Season.rollover(); W.inbox = []; play(10); keep(); const top = Math.max(...G.Annals.lines([W.annals.years.find(q => q.s === 2026)]).map(m => m.v[1]));
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567'); // only now: a season takes some seconds, and a connection does not wait that long
  for (const [v, [text, years]] of states.entries()) { assert.equal((await minh.put(v, text)).status, 200); await s.server.idle(); const there = await rows('SELECT season, SUM(goals) AS g, SUM(played) AS p, COUNT(*) AS n FROM yearbook GROUP BY season'); assert.deepEqual(Object.fromEntries(there.map(r => [r.season, [+r.g, +r.p, r.n]])), years); }
  assert.equal(Object.keys(states[2][1]).length, 2); const best = (await s.get('/api/manager?name=minh123', minh.cookie)).data.best; assert.equal(best[0].goals, top); assert.ok(best.length <= 5 && best.every((r, i) => !i || r.goals <= best[i - 1].goals));
  const { data } = await minh.post('/api/friends', { name: 'Us' }), code = data.tables[0].code; await lan.post('/api/friends/join', { code }); const records = async () => (await s.get('/api/friends?user=lan4567', lan.cookie)).data.tables[0].records;
  assert.equal((await records())?.goals, undefined, 'not of somebody who hides his team'); await minh.post('/api/settings', { shows: true }); assert.deepEqual([(await records()).goals.name, (await records()).goals.n], ['minh123', top]);
});
test('facts: matches of earlier seasons stay in the database, a step back takes the later ones away, another career takes all', async t => {
  const G = require('../rules'), s = await serve(t), minh = await join(s, 'minh123');
  G.newWorld(0, 'Minh'); G.Season.startSeason(); const W = G.W; W.id = 'one';
  /** The first `n` matches of this season are played, all of them 2-1 for him. */
  const world = (season, n, id = 'one') => {
    Object.assign(W, { season, id, log: {} }); let p = 0;
    for (const L of Object.values(W.lg)) for (const r of L.rounds) for (const f of r) f.length = 2;
    for (const g of G.Season.schedule().filter(x => x.comp === 'L').slice(0, n)) { const f = W.lg.ENG.rounds[G.Season.roundOf(W.lg.ENG.rounds.length, W.cal[g.step])].find(x => x[0] === g.h && x[1] === g.a); f.push(...(g.h === W.me ? [2, 1] : [1, 2])); W.log[g.step] = { ev: [], r: [], n: [] }; W.step = g.step; p++; }
    W.career = { p, w: p, d: 0, l: 0 }; return G.Save.pack(W);
  };
  const kept = async () => (await rows('SELECT season, COUNT(*) AS n, MIN(scored) AS a, MAX(conceded) AS b FROM results GROUP BY season ORDER BY season')).map(r => [r.season, r.n, r.a, r.b]);
  let v = 0; const put = async text => { const r = await minh.put(v++, text); assert.equal(r.status, 200, r.text); await s.server.idle(); return kept(); };
  assert.deepEqual(await put(world(2026, 5)), [[2026, 5, 2, 1]]);
  assert.deepEqual(await put(world(2027, 3)), [[2026, 5, 2, 1], [2027, 3, 2, 1]]);
  assert.deepEqual(await put(world(2027, 1)), [[2026, 5, 2, 1], [2027, 1, 2, 1]]);
  const foe = (await rows('SELECT opponent FROM results WHERE season = 2026 AND step = (SELECT MIN(step) FROM results WHERE season = 2026)'))[0].opponent, met = (await s.get(`/api/against?user=minh123&club=${foe}`, minh.cookie)).data, there = (await rows('SELECT season FROM results WHERE opponent = ? ORDER BY season DESC, step DESC', [foe])).map(r => r.season);
  assert.deepEqual([met.played, met.won, met.drawn, met.scored, met.conceded, met.career, met.since], [there.length, there.length, 0, there.length * 2, there.length, 'one', 2026]); assert.deepEqual(met.last.map(r => r.season), there.slice(0, 5));
  const lan = await join(s, 'lan4567'); assert.equal((await s.get(`/api/against?user=lan4567&club=${foe}`, lan.cookie)).data.played, 0, 'his own matches only'); assert.equal((await s.get(`/api/against?club=${foe}`)).status, 401);
  for (const bad of ['', '-1', '99999', '1 OR 1', 'x']) assert.equal((await s.get(`/api/against?user=minh123&club=${encodeURIComponent(bad)}`, minh.cookie)).status, 400, bad);
  assert.deepEqual(await put(world(2026, 4)), [[2026, 4, 2, 1]]);
  assert.deepEqual(await put(world(2026, 2, 'two')), [[2026, 2, 2, 1]]);
});
test('facts: the last matches of a season reach the database although the next one has begun, and careers without a name keep their seasons', async t => {
  const G = require('../rules'), s = await serve(t), minh = await join(s, 'minh123'); G.newWorld(0, 'Minh'); G.Season.startSeason(); const W = G.W; delete W.id;
  const first = G.Season.schedule().filter(x => x.comp === 'L').slice(0, 2), score = () => { for (const g of first) { W.lg.ENG.rounds[G.Season.roundOf(W.lg.ENG.rounds.length, W.cal[g.step])].find(x => x[0] === g.h && x[1] === g.a).push(1, 0); W.log[g.step] = { ev: [], r: [], n: [] }; } };
  score(); G.Annals.keep(); W.season = 2027; W.log = {}; W.career.p = 2;
  const years = async () => (await rows('SELECT season, COUNT(*) AS n FROM results GROUP BY season ORDER BY season')).map(r => [r.season, r.n]), w = G.Save.read(G.Save.pack(W)); assert.equal(w.done.length, 2);
  await minh.put(0, G.Save.pack(W)); await s.server.idle(); assert.deepEqual(await years(), [[2026, 2]]);
  W.season = 2028; W.done = []; W.career.p = 3; await minh.put(1, G.Save.pack(W)); await s.server.idle(); assert.deepEqual(await years(), [[2026, 2]], 'the career has forgotten them, the database has not');
});
test('sync: only the rows that differ are written', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567'), sync = require('../sync'), mysql = require('mysql2/promise'), { NAME, place } = require('./helper'), db = await mysql.createConnection({ ...place, database: NAME, timezone: 'Z' });
  t.after(() => db.end());
  const ids = (await rows('SELECT id FROM users ORDER BY id')).map(u => u.id), C = ['player', 'name', 'position', 'age', 'shirt', 'captain', 'overall', 'value', 'played', 'goals', 'assists', 'rating'], a = [1, 'A', 'GK', 20, null, true, 80.5, 1000, 1, 0, 0, 7.1], b = [2, 'B', 'ST', 21, 9, false, 70, 1000, 0, 0, 0, null];
  const put = (id, l) => sync(db, 'squads', { user_id: id }, C, l);
  assert.deepEqual(await put(ids[0], [a, b]), { gone: 0, fresh: 2 }); await put(ids[1], [a]);
  assert.deepEqual(await put(ids[0], [a, b]), { gone: 0, fresh: 0 });
  assert.deepEqual(await put(ids[0], [[...a.slice(0, 11), 7.2]]), { gone: 1, fresh: 1 });
  assert.deepEqual((await rows('SELECT user_id, player, rating FROM squads ORDER BY user_id')).map(r => [r.user_id, r.player, +r.rating]), [[ids[0], 1, 7.2], [ids[1], 1, 7.1]]);
  assert.ok(minh && lan);
});
test('stars: only managers in the ranking count, and whoever leaves is gone at once', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567'), hoa = await join(s, 'hoa4567'), ids = Object.fromEntries((await rows('SELECT id, username FROM users')).map(u => [u.username, u.id]));
  await rows("INSERT IGNORE INTO clubs VALUES (1, 'One', 'ENG', 1, '#000000', '#ffffff', 'x', 1, 0, NULL, NULL, 0)"); await rows("INSERT IGNORE INTO players VALUES (5, 'Star', NULL, 20, 'ENG', 'ST', 1, 1, 2027, 'left', 180, NULL, NULL, NULL, NULL, 80, 90, '1', 0, 0, 0, 0)");
  for (const [who, goals, fee] of [['minh123', 9, 100], ['lan4567', 12, 300], ['hoa4567', 40, 900]]) { await rows("INSERT INTO squads VALUES (?, 5, 'Star', 'ST', 20, NULL, 0, 80, 1, 20, ?, 0, 7)", [ids[who], goals]); await rows("INSERT INTO moves VALUES (?, 0, 2026, 'i', 5, 'Star', 1, ?, 1), (?, 1, 2026, 'i', 99999, 'Boy', 1, 1, 1)", [ids[who], fee, ids[who]]); }
  const show = async () => (await s.get('/api/stars')).data;
  for (const who of [minh, lan]) assert.equal((await who.post('/api/ranking', { tally: '1.2026.3.1.1.1.0.0.0.0.0' })).status, 200);
  assert.deepEqual((await show()).scorers, [], 'nobody has agreed yet'); for (const who of [minh, lan, hoa]) await who.post('/api/settings', { shows: true });
  const r = await show();
  assert.deepEqual(r.scorers.map(x => [x.manager, x.goals]), [['lan4567', 12], ['minh123', 9]]); assert.deepEqual(r.dearest.slice(0, 2).map(x => x.fee), [300, 100]); assert.deepEqual(r.wanted, [{ name: 'Star', managers: 2, fee: 300 }]);
  await lan.post('/api/unrank', {}); assert.deepEqual((await show()).scorers.map(x => x.manager), ['minh123']);
  assert.ok(hoa);
});
