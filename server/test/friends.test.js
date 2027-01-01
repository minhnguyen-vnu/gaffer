// Part 12: tables of friends. Whoever has the code can join, nobody else sees them, and nobody gets into the open ranking by them.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), { openDatabase, closeDatabase, serve, rows, session } = require('./helper'), { circles, newCircle, codeOf, LETTERS, MINE, MEMBERS } = require('../circles');
const PASSWORD = 'correct horse', URL = '/api/friends', CAREER = '{"v":1,"clubs":[{"id":0}],"players":[{"i":0}]}', line = (won, club = 4) => `${club}.2026.20.${won}.0.${20 - won}.0.0.0.0.0`;
before(openDatabase);
after(closeDatabase);
/** Somebody with an account: `do` sends for him. */
async function person(s, username) {
  const cookie = session(await s.post('/api/register', { username, password: PASSWORD }));
  return { username, cookie, q: `?user=${username}`, do: (what, o) => s.post(`${URL}${what}?user=${username}`, o, cookie), list: async () => (await s.get(`${URL}?user=${username}`, cookie)).data.tables };
}
const names = table => table.members.map(m => m.name);
/** People made in the database: only ten can register in an hour. */
const crowd = async (n, word) => { await rows('INSERT INTO users (username, password_hash) VALUES ?', [Array.from({ length: n }, (_, i) => [`${word}${i}`, 'x'])]); return (await rows('SELECT id FROM users WHERE username LIKE ?', [`${word}%`])).map(r => r.id); };

test('180. what a name and a code may be', () => {
  assert.deepEqual(newCircle({ name: '  Hội\n\u0007 bóng   đá ⚽ ', tally: line(3) }).name, 'Hội bóng đá ⚽');
  assert.equal(newCircle({ name: 'ab' }).x, null);
  for (const name of [undefined, 5, '', 'a', ' \n ', 'x'.repeat(31), ['ab']]) assert.throws(() => newCircle({ name }), e => e.status === 400);
  assert.equal(codeOf(' abc-d23 '), 'ABCD23');
  for (const code of [undefined, 7, '', 'ABC', 'ABCD234', 'ABCD10', 'ABCDÉ2']) assert.throws(() => codeOf(code), e => e.status === 404);
  assert.ok(!/[01ILOU]/.test(LETTERS));
});
test('181. a table of friends: begun, joined, brought up to date, left', async t => {
  const s = await serve(t), a = await person(s, 'manager1'), b = await person(s, 'manager2'), c = await person(s, 'manager3');
  assert.deepEqual(await a.list(), []);
  const r = await a.do('', { name: 'Hội bóng đá', tally: line(5) }), [table] = r.data.tables, mine = { name: 'manager1', club: 4, season: 2026, played: 20, won: 5, trophies: [0, 0, 0, 0, 0], points: 15 };
  assert.equal(r.status, 201);
  assert.match(table.code, new RegExp(`^[${LETTERS}]{6}$`));
  assert.equal(table.league.ready, false); delete table.league;
  assert.deepEqual(table, { code: table.code, name: 'Hội bóng đá', mine: true, members: [mine] });
  assert.equal((await b.do('/join', { code: table.code.toLowerCase(), tally: line(9, 7) })).status, 200);
  assert.equal((await b.do('/join', { code: table.code, tally: line(9, 7) })).data.tables.length, 1, 'twice is once');
  assert.equal((await c.do('/join', { code: table.code })).status, 200); // no career yet
  let [now] = await c.list();
  assert.deepEqual([names(now), now.mine, now.members[2]], [['manager2', 'manager1', 'manager3'], false, { name: 'manager3', club: null }]);
  assert.deepEqual((await s.get('/api/ranking')).data, { top: [], all: 0, me: null }, 'nobody gets into the open ranking by it');
  // Every save brings the numbers up to date, the first career of somebody without one too.
  assert.equal((await s.send('PUT', `/api/save${c.q}&version=0&tally=${line(20)}`, { body: CAREER, cookie: c.cookie })).status, 200);
  [now] = await a.list();
  assert.deepEqual(names(now), ['manager3', 'manager2', 'manager1']);
  // The open ranking and the table do not get in each other's way.
  assert.equal((await s.post(`/api/ranking${b.q}`, { tally: line(10, 7) }, b.cookie)).data.me.place, 1);
  assert.equal((await s.post(`/api/unrank${b.q}`, {}, b.cookie)).data.me, null);
  assert.deepEqual((await a.list())[0].members[1].points, 30);
  // The first one leaves: the next one looks after the table. The last one closes it.
  assert.equal((await a.do('/leave', { code: table.code })).data.tables.length, 0);
  assert.deepEqual([(await b.list())[0].mine, (await c.list())[0].mine], [true, false]);
  assert.equal((await rows('SELECT * FROM managers')).length, 2, 'who takes part in nothing is not kept');
  await b.do('/leave', { code: table.code }); await c.do('/leave', { code: table.code });
  for (const name of ['circles', 'circle_members', 'managers']) assert.equal((await rows(`SELECT * FROM ${name}`)).length, 0, name);
});
test('182. only the one who looks after it sends others away', async t => {
  const s = await serve(t), a = await person(s, 'manager1'), b = await person(s, 'manager2'), c = await person(s, 'manager3'), [{ code }] = (await a.do('', { name: 'Friends', tally: line(1) })).data.tables;
  await b.do('/join', { code, tally: line(2) });
  assert.equal((await b.do('/leave', { code, name: 'manager1' })).status, 403);
  assert.equal((await c.do('/leave', { code, name: 'manager2' })).status, 404, 'somebody from outside does not even learn that there is one');
  assert.equal((await a.do('/leave', { code, name: 7 })).status, 400);
  assert.deepEqual(names((await a.do('/leave', { code, name: 'manager2' })).data.tables[0]), ['manager1']);
  assert.equal((await b.do('/join', { code })).status, 404, 'the old code is over');
  const [{ code: next }] = await a.list();
  assert.equal((await a.do('/leave', { code: next, name: 'manager2' })).status, 200, 'gone already');
  assert.deepEqual(await b.list(), []);
});
test('183. how many there may be', async t => {
  const s = await serve(t), a = await person(s, 'manager1'), b = await person(s, 'manager2');
  for (let i = 0; i < MINE; i++) assert.equal((await a.do('', { name: `Table ${i}`, tally: line(1) })).status, 201);
  assert.deepEqual([(await a.do('', { name: 'One more' })).data.error, (await a.list()).length], ['tables-full', MINE]);
  const { code } = (await a.list())[0], [{ id }] = await rows('SELECT id FROM circles WHERE code = ?', [code]);
  await rows('INSERT INTO circle_members (circle_id, user_id) VALUES ?', [(await crowd(MEMBERS - 2, 'somebody')).map(u => [id, u])]);
  const c = await person(s, 'manager3'), both = await Promise.all([b, c].map(p => p.do('/join', { code, tally: line(1) }))); // one place, two at the same moment
  assert.deepEqual(both.map(r => r.status).sort(), [200, 409]);
  assert.equal(both.find(r => r.status === 409).data.error, 'table-full');
});
test('184. codes cannot be guessed, and nobody without a session gets in', async t => {
  let clock = Date.now();
  const s = await serve(t, { now: () => clock }), a = await person(s, 'manager1'), codes = [];
  for (let i = 0; i < 22; i++) codes.push((await a.do('/join', { code: `ABCD${LETTERS[i]}${LETTERS[i]}` })).status);
  assert.deepEqual(codes, [...Array(20).fill(404), 429, 429]);
  clock += 9e5 + 1;
  assert.equal((await a.do('/join', { code: 'nonsense!' })).status, 404);
  for (const what of ['', '/join', '/leave']) {
    assert.equal((await s.post(`${URL}${what}${a.q}`, { name: 'Friends', code: 'ABCDEF' })).status, 401);
    assert.equal((await s.send('POST', `${URL}${what}${a.q}`, { body: '{}', cookie: a.cookie, type: 'text/plain' })).status, 415);
  }
  assert.equal((await s.get(`${URL}${a.q}`)).status, 401);
});
test('185. somebody deletes the account: the table goes on, and an empty one is cleared away', async t => {
  const s = await serve(t), a = await person(s, 'manager1'), b = await person(s, 'manager2'), [{ code }] = (await a.do('', { name: 'Friends', tally: line(1) })).data.tables;
  await b.do('/join', { code });
  assert.equal((await s.post(`/api/remove${a.q}`, { password: PASSWORD }, a.cookie)).status, 200);
  assert.deepEqual([(await b.list())[0].mine, names((await b.list())[0])], [true, ['manager2']]);
  assert.equal((await s.post(`/api/remove${b.q}`, { password: PASSWORD }, b.cookie)).status, 200);
  await rows('UPDATE circles SET created_at = created_at - INTERVAL 2 HOUR');
  await circles({ query: async sql => [await rows(sql)] }).sweep();
  assert.equal((await rows('SELECT * FROM circles')).length, 0);
});
test('186. many at the same moment: nobody hears of an error, and no table gets too big', async t => {
  let clock = Date.now();
  const s = await serve(t, { now: () => (clock += 1e6) }), all = await Promise.all(Array.from({ length: 12 }, (_, i) => person(s, `manager${i}`))); // the clock runs so fast that no limit counts
  const begun = await Promise.all(all.map(p => p.do('', { name: `Table of ${p.username}`, tally: line(2) })));
  assert.deepEqual(begun.map(r => r.status), Array(12).fill(201));
  const { code } = begun[0].data.tables[0], [{ id }] = await rows('SELECT id FROM circles WHERE code = ?', [code]);
  await rows('INSERT INTO circle_members (circle_id, user_id) VALUES ?', [(await crowd(MEMBERS - 6, 'anybody')).map(u => [id, u])]);
  const joined = await Promise.all(all.slice(1).flatMap(p => [p.do('/join', { code, tally: line(3) }), s.post('/api/note', { text: 'a note at the same time' }, p.cookie), s.send('PUT', `/api/save${p.q}&version=0&tally=${line(4)}`, { body: CAREER, cookie: p.cookie })]));
  assert.deepEqual(joined.filter((_, i) => i % 3).map(r => r.status), Array(11).fill([201, 200]).flat());
  assert.deepEqual(joined.filter((_, i) => i % 3 === 0).map(r => r.status).sort(), [...Array(5).fill(200), ...Array(6).fill(409)]);
  assert.equal((await rows('SELECT COUNT(*) AS n FROM circle_members WHERE circle_id = ?', [id]))[0].n, MEMBERS);
  const left = await Promise.all(all.map(p => p.do('/leave', { code: begun[all.indexOf(p)].data.tables[0].code })));
  assert.deepEqual(left.map(r => r.status), Array(12).fill(200));
});
test('records: the best season, the most trophies and the dearest signing of a table, each only from its own members', async t => {
  const s = await serve(t), a = await person(s, 'manager1'), b = await person(s, 'manager2'), c = await person(s, 'manager3');
  const [one] = (await a.do('', { name: 'Hội bóng đá' })).data.tables; assert.equal(one.records, undefined);
  let nth = 0; const id = Object.fromEntries((await rows('SELECT id, username FROM users')).map(u => [u.username, u.id])), season = (who, year, won, drawn, trophies, played = 38) => rows('INSERT INTO seasons VALUES (?)', [[id[who], year, 4, 'ENG', 1, 20, played, won, drawn, played - won - drawn, trophies]]), buy = (who, year, player, name, fee) => rows("INSERT INTO moves VALUES (?, ?, ?, 'i', ?, ?, NULL, ?, 4)", [id[who], nth++, year, player, name, fee]);
  await season('manager1', 2026, 20, 10, '0.0.0.1.0'); await season('manager2', 2026, 25, 5, '0.0.0.0.0'); await season('manager2', 2027, 12, 2, '0.0.1.1.0', 40); await season('manager2', 2028, 9, 0, '0.0.0.0.0', 9); await season('manager3', 2026, 38, 0, '1.0.1.1.0');
  await buy('manager1', 2026, 7, 'Enzo Fernández', 95000); await buy('manager2', 2027, 8, 'Đặng Văn Lâm', 300); await buy('manager3', 2026, 9, 'Lamine Yamal', 200000);
  assert.equal((await a.list())[0].records, undefined); // alone there is nothing to compare
  await b.do('/join', { code: one.code });
  assert.deepEqual((await b.list())[0].records, { best: { name: 'manager2', season: 2026, club: 4, points: 80, played: 38 }, trophies: { name: 'manager2', season: 2027, club: 4, n: 2 }, dear: { name: 'manager1', season: 2026, player: 'Enzo Fernández', fee: 95000 } });
  const [other] = (await c.do('', { name: 'Khác' })).data.tables; await a.do('/join', { code: other.code });
  const mine = await a.list(); assert.equal(mine.find(x => x.code === other.code).records.dear.name, 'manager3'); assert.equal(mine.find(x => x.code === one.code).records.dear.name, 'manager1');
});
