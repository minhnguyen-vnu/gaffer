// Part 9: looking after an account. A new password, signing out everywhere, and taking the account away.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), { openDatabase, closeDatabase, serve, rows, setCookie, session } = require('./helper');
const OLD = 'correct horse', NEW = 'battery staple', NAME = 'manager1', Q = `?user=${NAME}`;
before(openDatabase);
after(closeDatabase);
/** An account with a career, signed in here and on another device. */
async function begin(t, options) {
  const s = await serve(t, options), here = session(await s.post('/api/register', { username: NAME, password: OLD })), there = session(await s.post('/api/login', { username: NAME, password: OLD }));
  return { s, here, there, me: async cookie => (await s.get('/api/me', cookie)).data.user?.username ?? null };
}

test('150. a new password: the old one is over, and so is every other device', async t => {
  const { s, here, there, me } = await begin(t), r = await s.post(`/api/password${Q}`, { password: OLD, fresh: NEW }, here);
  assert.equal(r.status, 200);
  assert.deepEqual(r.data, { others: 1 });
  assert.equal(await me(here), NAME);
  assert.equal(await me(there), null);
  assert.equal((await s.post('/api/login', { username: NAME, password: OLD })).status, 401);
  assert.equal((await s.post('/api/login', { username: NAME, password: NEW })).status, 200);
  const [{ password_hash: hash }] = await rows('SELECT password_hash FROM users');
  assert.match(hash, /^\$argon2id\$/);
});
test('151. without the right password nothing changes', async t => {
  const { s, here, there, me } = await begin(t);
  for (const url of ['/api/password', '/api/remove']) for (const [password, status] of [['wrong', 403], ['', 403], [undefined, 403], [{ a: 1 }, 403]]) {
    const r = await s.post(`${url}${Q}`, { password, fresh: NEW }, here);
    assert.equal(r.status, status, `${url} ${password}`);
    assert.equal(r.data.error, 'wrong');
  }
  for (const fresh of ['short', '', undefined, 7, 'x'.repeat(129)]) assert.equal((await s.post(`/api/password${Q}`, { password: OLD, fresh }, here)).data.error, 'password');
  assert.equal(await me(there), NAME);
  assert.equal((await s.post('/api/login', { username: NAME, password: OLD })).status, 200);
});
test('152. a stolen session does not help to guess the password', async t => {
  let clock = Date.now();
  const { s, here } = await begin(t, { now: () => clock }), codes = [];
  for (let i = 0; i < 12; i++) codes.push((await s.post(`/api/${i % 2 ? 'remove' : 'password'}${Q}`, { password: `guess ${i}`, fresh: NEW }, here)).status);
  assert.deepEqual(codes, [...Array(10).fill(403), 429, 429]);
  assert.equal((await s.post(`/api/password${Q}`, { password: OLD, fresh: NEW }, here)).status, 429);
  clock += 9e5 + 1;
  assert.equal((await s.post(`/api/password${Q}`, { password: OLD, fresh: NEW }, here)).status, 200);
});
test('153. signing out all other devices', async t => {
  const { s, here, there, me } = await begin(t), third = session(await s.post('/api/login', { username: NAME, password: OLD }));
  assert.equal((await s.post(`/api/alone${Q}`, {}, here)).data.error, 'wrong');
  assert.equal(await me(there), NAME);
  assert.deepEqual((await s.post(`/api/alone${Q}`, { password: OLD }, here)).data, { others: 2 });
  assert.deepEqual([await me(here), await me(there), await me(third)], [NAME, null, null]);
  assert.deepEqual((await s.post(`/api/alone${Q}`, { password: OLD }, here)).data, { others: 0 });
});
test('154. an account that is taken away leaves nothing behind, and its name is free again', async t => {
  const { s, here, there, me } = await begin(t);
  assert.equal((await s.send('PUT', `/api/save${Q}&version=0`, { body: '{"v":1,"clubs":[{"id":0}],"players":[{"i":0}]}', cookie: here })).status, 200);
  assert.equal((await s.post(`/api/ranking${Q}`, { tally: '4.2026.10.5.3.2.0.0.0.0.0' }, here)).status, 200);
  const other = session(await s.post('/api/register', { username: 'another1', password: OLD }));
  const r = await s.post(`/api/remove${Q}`, { password: OLD }, here);
  assert.equal(r.status, 200);
  assert.equal(setCookie(r).attributes['max-age'], '0');
  assert.deepEqual([await me(here), await me(there), await me(other)], [null, null, 'another1']);
  for (const table of ['saves', 'managers']) assert.equal((await rows(`SELECT * FROM ${table}`)).length, 0, table);
  assert.equal((await rows('SELECT * FROM sessions')).length, 1);
  assert.equal((await s.post('/api/login', { username: NAME, password: OLD })).status, 401);
  assert.equal((await s.post('/api/register', { username: NAME, password: NEW })).status, 201);
});
test('155. all of this is only for who is signed in, and only as JSON', async t => {
  const { s, here } = await begin(t);
  for (const url of ['/api/password', '/api/alone', '/api/remove', '/api/ranking', '/api/unrank']) {
    assert.equal((await s.post(`${url}${Q}`, { password: OLD, fresh: NEW })).status, 401, `${url} without a session`);
    assert.equal((await s.post(`${url}?user=another1`, { password: OLD, fresh: NEW }, here)).status, 401, `${url} for somebody else`);
    assert.equal((await s.send('POST', `${url}${Q}`, { body: 'password=x', type: 'application/x-www-form-urlencoded', cookie: here })).status, 415, `${url} from a form`);
    assert.equal((await s.get(`${url}${Q}`, here)).status, url === '/api/ranking' ? 200 : 404);
  }
  assert.equal((await rows('SELECT * FROM users')).length, 1);
});
test('156. a sign-in with the old password that crosses a new password opens nothing', async t => {
  const { s, here, me } = await begin(t);
  let was = OLD, left = 0;
  for (let i = 0; i < 8; i++) {
    const next = `${NEW} ${i}`, [, ...logins] = await Promise.all([s.post(`/api/password${Q}`, { password: was, fresh: next }, here), ...[0, 1, 2].map(async k => { await new Promise(ok => setTimeout(ok, k * 12)); return s.post('/api/login', { username: NAME, password: was }); })]);
    for (const r of logins) if (r.status === 200 && await me(session(r))) left++;
    was = next;
  }
  assert.equal(left, 0);
  assert.equal(await me(here), NAME);
});
