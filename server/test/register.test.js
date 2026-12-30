// Part 1: a new account, POST /api/register. The numbers are those of the agreed list; 19 (CSRF) was dropped.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), http = require('http');
const { openDatabase, closeDatabase, rows, serve } = require('./helper');
const URL = '/api/register', PASSWORD = 'mat-khau-tot', HOUR = 36e5;
const users = () => rows('SELECT * FROM users ORDER BY id');

before(openDatabase);
after(closeDatabase);

test('1. a good name and password make an account, gmail is NULL', async t => {
  const { post } = await serve(t), r = await post(URL, { username: 'minh123', password: PASSWORD });
  assert.equal(r.status, 201);
  const all = await users();
  assert.equal(all.length, 1);
  assert.equal(all[0].username, 'minh123');
  assert.equal(all[0].gmail, null);
});
test('2. a name of 5 characters is refused, 6 is enough', async t => {
  const { post } = await serve(t), short = await post(URL, { username: 'minh1', password: PASSWORD });
  assert.equal(short.status, 400);
  assert.equal(short.data.error, 'username');
  assert.equal((await post(URL, { username: 'minh12', password: PASSWORD })).status, 201);
});
test('3. a name of 30 characters is fine, 31 is refused', async t => {
  const { post } = await serve(t);
  assert.equal((await post(URL, { username: 'a'.repeat(30), password: PASSWORD })).status, 201);
  const long = await post(URL, { username: 'b'.repeat(31), password: PASSWORD });
  assert.equal(long.status, 400);
  assert.equal(long.data.error, 'username');
});
test('4. a name of digits only is refused', async t => {
  const { post } = await serve(t), r = await post(URL, { username: '123456', password: PASSWORD });
  assert.equal(r.status, 400);
  assert.equal(r.data.error, 'username');
  assert.equal((await users()).length, 0);
});
test('5. a name of letters only is fine', async t => {
  const { post } = await serve(t);
  assert.equal((await post(URL, { username: 'minhnguyen', password: PASSWORD })).status, 201);
});
test('6. capitals, accents, spaces and signs are refused', async t => {
  const { post } = await serve(t);
  for (const username of ['Minh123', 'MINH123', 'nguyễn12', 'minh 123', 'minh_123', 'minh-123', 'minh.123', 'minh123\n', '<b>minh1']) {
    const r = await post(URL, { username, password: PASSWORD });
    assert.equal(r.status, 400, JSON.stringify(username));
    assert.equal(r.data.error, 'username');
  }
  assert.equal((await users()).length, 0);
});
test('7. a name that is taken is refused and the first account stays as it was', async t => {
  const { post } = await serve(t);
  await post(URL, { username: 'minh123', password: PASSWORD });
  const was = await users(), r = await post(URL, { username: 'minh123', password: 'another-password' });
  assert.equal(r.status, 409);
  assert.equal(r.data.error, 'username-taken');
  assert.deepEqual(await users(), was);
});
test('8. of two requests for one name at the same moment, one wins', async t => {
  const { post } = await serve(t), both = await Promise.all([1, 2].map(n => post(URL, { username: 'minh123', password: PASSWORD + n })));
  assert.deepEqual(both.map(r => r.status).sort(), [201, 409]);
  assert.equal((await users()).length, 1);
});
test('9. a password of 7 characters is refused, 8 is enough', async t => {
  const { post } = await serve(t), short = await post(URL, { username: 'minh123', password: 'a'.repeat(7) });
  assert.equal(short.status, 400);
  assert.equal(short.data.error, 'password');
  assert.equal((await post(URL, { username: 'minh123', password: 'a'.repeat(8) })).status, 201);
});
test('10. a password of 128 characters is fine, 129 is refused', async t => {
  const { post } = await serve(t);
  assert.equal((await post(URL, { username: 'minh123', password: 'a'.repeat(128) })).status, 201);
  const long = await post(URL, { username: 'minh124', password: 'a'.repeat(129) });
  assert.equal(long.status, 400);
  assert.equal(long.data.error, 'password');
});
test('11. the database holds an Argon2id hash and not the password', async t => {
  const { post } = await serve(t);
  await post(URL, { username: 'minh123', password: PASSWORD });
  const [u] = await users();
  assert.match(u.password_hash, /^\$argon2id\$/);
  assert.ok(!JSON.stringify(u).includes(PASSWORD));
});
test('12. the same password gives two different hashes', async t => {
  const { post } = await serve(t);
  for (const username of ['minh123', 'minh124']) await post(URL, { username, password: PASSWORD });
  const [a, b] = await users();
  assert.notEqual(a.password_hash, b.password_hash);
});
test('13. a gmail is stored in lower case', async t => {
  const { post } = await serve(t), r = await post(URL, { username: 'minh123', password: PASSWORD, gmail: 'Minh@Gmail.com' });
  assert.equal(r.status, 201);
  assert.equal((await users())[0].gmail, 'minh@gmail.com');
});
test('14. an empty gmail is stored as NULL, for any number of accounts', async t => {
  const { post } = await serve(t);
  for (const [username, gmail] of [['minh123', ''], ['minh124', '  '], ['minh125', null]]) assert.equal((await post(URL, { username, password: PASSWORD, gmail })).status, 201);
  assert.deepEqual((await users()).map(u => u.gmail), [null, null, null]);
});
test('15. an address that is not a gmail is refused', async t => {
  const { post } = await serve(t);
  for (const gmail of ['minh@yahoo.com', 'abc', '@gmail.com', 'minh@gmail.com.vn', 'mi nh@gmail.com', 'a@b@gmail.com', `${'a'.repeat(300)}@gmail.com`]) {
    const r = await post(URL, { username: 'minh123', password: PASSWORD, gmail });
    assert.equal(r.status, 400, gmail);
    assert.equal(r.data.error, 'gmail');
  }
  assert.equal((await users()).length, 0);
});
test('16. a gmail that belongs to another account is refused', async t => {
  const { post } = await serve(t);
  await post(URL, { username: 'minh123', password: PASSWORD, gmail: 'minh@gmail.com' });
  const r = await post(URL, { username: 'minh124', password: PASSWORD, gmail: 'MINH@gmail.com' });
  assert.equal(r.status, 409);
  assert.equal(r.data.error, 'gmail-taken');
  assert.equal((await users()).length, 1);
});
test('17. missing fields, wrong types and broken JSON are refused and the server goes on', async t => {
  const { post } = await serve(t), good = { username: 'minh123', password: PASSWORD };
  for (const body of ['', '{"username":', 'null', '"minh123"', '[]', {}, { username: 'minh123' }, { password: PASSWORD }, { ...good, username: 1234567 }, { ...good, username: ['minh123'] }, { ...good, password: 12345678 }, { ...good, password: { length: 10 } }, { ...good, gmail: 5 }]) {
    assert.equal((await post(URL, body)).status, 400, JSON.stringify(body));
  }
  assert.equal((await post(URL, { ...good, more: 'a'.repeat(1e5) })).status, 413);
  assert.equal((await users()).length, 0);
  assert.equal((await post(URL, good)).status, 201);
});
test('18. the answer has the name and the gmail, and nothing about the password', async t => {
  const { post } = await serve(t), r = await post(URL, { username: 'minh123', password: PASSWORD, gmail: 'minh@gmail.com' });
  assert.equal(r.status, 201);
  assert.deepEqual(r.data.user, { id: r.data.user.id, username: 'minh123', gmail: 'minh@gmail.com' });
  assert.ok(r.data.user.id > 0);
  assert.ok(!/password|hash|argon2/i.test(r.text) && !r.text.includes(PASSWORD));
});
test('20. ten new accounts an hour from one address, then it has to wait', async t => {
  let clock = Date.now();
  const { base, post } = await serve(t, { now: () => clock }), join = n => post(URL, { username: `minh${100 + n}`, password: PASSWORD });
  for (let n = 0; n < 10; n++) assert.equal((await join(n)).status, 201);
  const r = await join(10);
  assert.equal(r.status, 429);
  assert.equal(r.data.error, 'too-many');
  assert.ok(Number(r.headers.get('retry-after')) > 0);
  const elsewhere = await new Promise((ok, no) => http.request(base + URL, { method: 'POST', localAddress: '127.0.0.2', headers: { 'Content-Type': 'application/json' } }, a => { a.resume(); ok(a.statusCode); }).on('error', no).end(JSON.stringify({ username: 'nguoikhac', password: PASSWORD })));
  assert.equal(elsewhere, 201, 'another address is not held up');
  clock += HOUR + 1;
  assert.equal((await join(10)).status, 201, 'after an hour it goes on');
});
