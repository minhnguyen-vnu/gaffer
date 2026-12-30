// Part 10: the ranking of managers. Only who asks for it is in it, and only numbers that could be true.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm'), { openDatabase, closeDatabase, serve, rows, session } = require('./helper'), { tallyOf, WORTH } = require('../ranking');
const PASSWORD = 'correct horse', GOOD = '4.2027.90.50.20.20.1.0.1.2.0', CAREER = '{"v":1,"clubs":[{"id":0}],"players":[{"i":0}]}'; // Brighton in the second season
before(openDatabase);
after(closeDatabase);
const join = async (s, username) => ({ username, q: `?user=${username}`, cookie: session(await s.post('/api/register', { username, password: PASSWORD })) });

test('160. a line of numbers is only taken when it could be true', () => {
  assert.deepEqual(tallyOf(GOOD), { club: 4, season: 2027, p: 90, w: 50, d: 20, l: 20, t: [1, 0, 1, 2, 0], points: 150 + 20 + 200 + 150 + 120 });
  assert.equal(tallyOf('0.2026.0.0.0.0.0.0.0.0.0').points, 0);
  for (const bad of [undefined, null, '', 7, 'x', GOOD + '.1', GOOD.slice(2), '4.2027.90.50.20.19.1.0.1.2.0', '4.2025.90.50.20.20.0.0.0.0.0', '4.2026.90.50.20.20.0.0.0.0.0', '4.2027.90.50.20.20.3.0.0.0.0', '4.2027.90.50.20.20.0.0.2.0.1', '9999.2026.1.1.0.0.0.0.0.0.0', '-4.2027.90.50.20.20.1.0.1.2.0', '4.2027.90.50.20.20.1.0.1.2.0 ', '4.3000.90.50.20.20.1.0.1.2.0']) assert.equal(tallyOf(bad), null, String(bad));
});
test('161. the game and the server count the same points', () => {
  const box = { window: {}, addEventListener() {} }, root = path.join(__dirname, '../..');
  box.Gaffer = box.window.Gaffer = { Season: { EU: {} }, LEAGUES: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'gaffer/fame.js'), 'utf8'), box);
  const F = box.Gaffer.Fame, x = tallyOf(GOOD);
  assert.deepEqual([...F.KINDS].map(k => F.WORTH[k]), WORTH);
  assert.equal(F.points(x), x.points);
  assert.equal(F.line(x), GOOD);
});
test('162. nobody is in it who has not asked for it, and everybody can look', async t => {
  const s = await serve(t), a = await join(s, 'manager1'), b = await join(s, 'manager2');
  assert.deepEqual((await s.get('/api/ranking')).data, { top: [], all: 0, me: null });
  assert.equal((await s.send('PUT', `/api/save${a.q}&version=0&tally=${GOOD}`, { body: CAREER, cookie: a.cookie })).status, 200);
  assert.equal((await rows('SELECT * FROM managers')).length, 0);
  const r = await s.post(`/api/ranking${b.q}`, { tally: GOOD }, b.cookie), mine = { name: 'manager2', club: 4, season: 2027, played: 90, won: 50, trophies: [1, 0, 1, 2, 0], points: 640 };
  assert.deepEqual(r.data, { top: [mine], all: 1, me: { ...mine, place: 1 } });
  assert.deepEqual((await s.get('/api/ranking')).data, { top: [mine], all: 1, me: null });
  assert.deepEqual((await s.get('/api/ranking', a.cookie)).data.me, null);
});
test('163. every saved career brings it up to date, and a bad line does not harm the career', async t => {
  const s = await serve(t, { now: () => 0 }), a = await join(s, 'manager1');
  await s.post(`/api/ranking${a.q}`, { tally: GOOD }, a.cookie);
  const put = async (version, tally) => (await s.send('PUT', `/api/save${a.q}&version=${version}&tally=${tally}`, { body: CAREER, cookie: a.cookie })).status, points = async () => (await s.get('/api/ranking', a.cookie)).data.me.points;
  assert.equal(await put(0, '4.2027.91.51.20.20.1.0.1.2.0'), 200);
  assert.equal(await points(), 643);
  assert.equal(await put(1, 'nonsense'), 200);
  assert.equal(await points(), 643);
  assert.equal(await put(1, '4.2027.92.52.20.20.1.0.1.2.0'), 409); // another version: the career is not stored, so the numbers do not count either
  assert.equal(await points(), 643);
  assert.equal((await s.post(`/api/ranking${a.q}`, { tally: 'nonsense' }, a.cookie)).status, 400);
  assert.equal(await points(), 643);
});
test('164. the order: points, then who needed fewer matches, then who came first', async t => {
  let clock = 0;
  const s = await serve(t, { now: () => clock }), of = { manager1: '4.2026.10.5.0.5.0.0.0.0.0', manager2: '4.2026.9.5.0.4.0.0.0.0.0', manager3: '4.2026.9.6.0.3.0.0.0.0.0', manager4: '4.2026.9.5.0.4.0.0.0.0.0' }, all = [];
  for (const [name, tally] of Object.entries(of)) { const x = await join(s, name); await s.post(`/api/ranking${x.q}`, { tally }, x.cookie); all.push(x); }
  const list = (await s.get('/api/ranking')).data.top.map(x => x.name);
  assert.deepEqual(list, ['manager3', 'manager2', 'manager4', 'manager1']);
  for (const x of all) assert.equal((await s.get('/api/ranking', x.cookie)).data.me.place, list.indexOf(x.username) + 1, x.username);
  const r = await s.post(`/api/unrank${all[2].q}`, {}, all[2].cookie);
  assert.deepEqual([r.data.top[0].name, r.data.all, r.data.me], ['manager2', 3, null]);
  clock += 3e4;
  await rows('UPDATE managers SET points = 999 WHERE user_id = (SELECT id FROM users WHERE username = ?)', ['manager1']);
  clock += 3e4;
  assert.equal((await s.get('/api/ranking')).data.top[0].name, 'manager1');
});
test('165. only so many looks from one address', async t => {
  const s = await serve(t, { now: () => 0 }), codes = [];
  for (let i = 0; i < 62; i++) codes.push((await s.get('/api/ranking')).status);
  assert.deepEqual([codes.filter(c => c === 200).length, codes.filter(c => c === 429).length], [60, 2]);
});
