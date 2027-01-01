// What friends hear of each other: only what is new, only once, and only of those who let others see their team.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), zlib = require('zlib'), { openDatabase, closeDatabase, serve, rows, session } = require('./helper'), G = require('../rules'), { newsIn } = require('../feed');
before(openDatabase);
after(closeDatabase);
/** What reader.js finds in a career, as far as it matters here. */
const found = ({ season = 2027, moves = [], seasons = [], results = [] }, lands = []) => ({ now: { season, club: 3 }, moves, seasons, results, lands });
const buy = (n, season, player, fee, way = 'i') => [n, season, way, player, `Player ${player}`, 9, fee, 3], year = (season, place, trophies) => [season, 3, 'ENG', place, 20, 38, 20, 9, 9, trophies], game = (season, step, scored, conceded) => [season, step, 'x', '2027-01-02', 'L', 3, 12, 1, scored, conceded, null, null];

test('feed: what is worth a word', () => {
  const l = newsIn(found({ moves: [buy(0, 2025, 1, 99000), buy(1, 2027, 2, 40000), buy(2, 2027, 3, 24999), buy(3, 2026, 4, 99000), buy(4, 2027, 5, 90000, 'o')], seasons: [year(2024, 1, '1.0.1.0.0'), year(2026, 2, '0.1.0.1.0'), year(2027, 7, '0.0.0.0.0')], results: [game(2027, 4, 5, 0), game(2027, 5, 4, 0), game(2027, 6, 0, 6), game(2024, 7, 9, 0)] }, [[2027, 'E', 'ESP', 4], [2027, 'A', 'BRA', 1], [2024, 'E', 'ESP', 6]]));
  assert.deepEqual(l.map(r => [r[0], r[1], r[2], r[6]]), [['buy', 2027, 2, 40000], ['top', 2026, 4, 99000], ['won', 2026, 1, 2], ['won', 2026, 3, 2], ['end', 2027, 0, 7], ['rout', 2027, 4, 500], ['land', 2027, 0, 4]]);
  assert.deepEqual(newsIn(found({})), []);
});
test('feed: friends hear what is new, once, and nothing of who hides his team', async t => {
  const s = await serve(t), people = [];
  for (const username of ['manager1', 'manager2', 'manager3']) { const cookie = session(await s.post('/api/register', { username, password: 'correct horse' })), q = `?user=${username}`; let version = 0; people.push({ username, cookie, get: async path => (await s.get(`/api/${path}${q}`, cookie)).data, post: (path, o) => s.post(`/api/${path}${q}`, o, cookie), save: async W => { const r = await s.send('PUT', `/api/save${q}&version=${version}`, { cookie, type: 'application/gzip', body: zlib.gzipSync(G.Save.pack(W)) }); assert.equal(r.status, 200); version = r.data.version; await s.server.idle(); } }); }
  const [a, b, c] = people, { code } = (await a.post('friends', { name: 'News' })).data.tables[0]; await b.post('friends/join', { code });
  G.newWorld(3, 'x', true); G.Season.startSeason(); const W = G.W, me = G.club(3), sign = (p, fee) => { me.budget = 9e5; G.Ledger.moved('i', p, p.c, fee); G.move(p, 3); W.career.p++; };
  const men = W.players.filter(p => p.c !== 3 && p.c >= 0 && p.lp < 0 && p.pos === 'CM').slice(0, 3); W.career.p = 9; sign(men[0], 30000); await a.save(W); await a.post('settings', { shows: true });
  const heard = async p => (await p.get('friends')).tables[0].news?.map(r => [r.who, r.kind, r.name, r.amount]) ?? [], front = async p => (await p.get('me')).friend;
  assert.deepEqual([await heard(b), await front(b)], [[], null], 'what was there before is no news');
  sign(men[1], 60000); await a.save(W); assert.deepEqual(await heard(b), [['manager1', 'top', men[1].n, 60000]]); assert.equal((await front(b)).who, 'manager1'); assert.equal(await front(a), null, 'nobody is told about himself'); assert.equal(await front(c), null, 'nor somebody who is in no table with him');
  sign(men[2], 90000); await a.save(W); W.career.p++; await a.save(W); assert.deepEqual((await heard(b)).map(r => [r[1], r[2]]), [['top', men[2].n], ['top', men[1].n]]); assert.equal((await rows('SELECT COUNT(*) AS n FROM feed'))[0].n, 4, 'nothing is written twice');
  assert.ok(!('user_id' in (await b.get('friends')).tables[0].news[0]));
  await a.post('settings', { shows: false }); assert.deepEqual([await heard(b), await front(b)], [[], null]); await a.post('settings', { shows: true }); assert.equal((await heard(b)).length, 2);
  W.id = 'another'; sign(W.players.find(p => p.c !== 3 && p.c >= 0 && p.pos === 'ST'), 80000); await a.save(W); assert.equal((await heard(b)).length, 2, 'another career has a past of its own');
  W.id = 'third'; W.career.p = 0; W.moves = W.moves.slice(0, 1); await a.save(W); assert.deepEqual((await heard(b)).map(r => r[3]), [80000, 90000, 60000], 'what somebody buys before his first match is news, once he has played it'); delete W.id; W.career.p = 20; await a.save(W); sign(W.players.find(p => p.c !== 3 && p.c >= 0 && p.pos === 'GK'), 70000); await a.save(W); assert.equal((await heard(b)).length, 3, 'careers without a name cannot be told apart, so nobody hears of them');
  await rows('UPDATE feed SET at = UTC_TIMESTAMP() - INTERVAL 3 DAY'); assert.equal(await front(b), null); assert.equal((await heard(b)).length, 3); await a.post('remove', { password: 'correct horse' }); assert.equal((await rows('SELECT COUNT(*) AS n FROM feed'))[0].n, 0);
});
