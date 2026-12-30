// Part 2: signing in, the session cookie and signing out. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), crypto = require('crypto');
const { openDatabase, closeDatabase, rows, serve, setCookie, session } = require('./helper');
const REGISTER = '/api/register', LOGIN = '/api/login', LOGOUT = '/api/logout', ME = '/api/me';
const MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' }, WRONG = { ...MINH, password: 'mat-khau-sai' };
const DAY = 86400, LIFE = 90 * DAY, QUARTER = 9e5, TRIES = 10; // seconds, seconds, milliseconds, tries
const sessions = () => rows('SELECT * FROM sessions ORDER BY created_at, token_hash');
/** As if every session had been opened so many days earlier. */
const age = (days, seconds = 0) => rows('UPDATE sessions SET created_at = created_at - INTERVAL ? SECOND, expires_at = expires_at - INTERVAL ? SECOND', Array(2).fill(days * DAY + seconds));

before(openDatabase);
after(closeDatabase);

test('21. the right name and password open the account', async t => {
  const { post } = await serve(t);
  await post(REGISTER, { ...MINH, gmail: 'minh@gmail.com' });
  const r = await post(LOGIN, MINH);
  assert.equal(r.status, 200);
  assert.deepEqual(r.data.user, { id: r.data.user.id, username: 'minh123', gmail: 'minh@gmail.com' });
  assert.ok(r.data.user.id > 0);
  assert.ok(!/password|hash|argon2/i.test(r.text) && !r.text.includes(MINH.password));
});
test('22. a wrong password is refused and sets no cookie', async t => {
  const { post } = await serve(t);
  await post(REGISTER, MINH);
  const before = (await sessions()).length, r = await post(LOGIN, WRONG);
  assert.equal(r.status, 401);
  assert.equal(r.data.error, 'wrong');
  assert.equal(setCookie(r), undefined);
  assert.equal((await sessions()).length, before);
});
test('23. a name nobody has gets the same answer as a wrong password', async t => {
  const { post } = await serve(t);
  await post(REGISTER, MINH);
  const wrong = await post(LOGIN, WRONG), nobody = await post(LOGIN, { ...WRONG, username: 'khongco1' });
  assert.equal(nobody.status, 401);
  assert.equal(nobody.text, wrong.text);
  assert.equal(setCookie(nobody), undefined);
});
test('24. capitals in the name do not matter when signing in', async t => {
  const { post } = await serve(t);
  await post(REGISTER, MINH);
  const r = await post(LOGIN, { ...MINH, username: 'Minh123' });
  assert.equal(r.status, 200);
  assert.equal(r.data.user.username, 'minh123');
});
test('25. a Vietnamese password works however the keyboard builds its accents', async t => {
  const { post } = await serve(t), password = 'mật khẩu đẹp', forms = ['NFC', 'NFD'];
  assert.notEqual(password.normalize('NFC'), password.normalize('NFD'));
  for (const [n, made] of forms.entries()) {
    const username = `minh${100 + n}`;
    assert.equal((await post(REGISTER, { username, password: password.normalize(made) })).status, 201);
    for (const typed of forms) assert.equal((await post(LOGIN, { username, password: password.normalize(typed) })).status, 200, `made with ${made}, typed with ${typed}`);
  }
});
test('26. missing fields and wrong types are refused', async t => {
  const { post } = await serve(t);
  await post(REGISTER, MINH);
  for (const body of ['', '{"username":', 'null', '[]', {}, { username: MINH.username }, { password: MINH.password }, { ...MINH, username: 123 }, { ...MINH, username: ['minh123'] }, { ...MINH, password: 12345678 }, { ...MINH, password: { length: 12 } }]) {
    const r = await post(LOGIN, body);
    assert.equal(r.status, 400, JSON.stringify(body));
    assert.equal(setCookie(r), undefined);
  }
});
test('27. after ten wrong passwords in a quarter of an hour that name has to wait', async t => {
  let clock = Date.now();
  const { post, postFrom } = await serve(t, { now: () => clock });
  await post(REGISTER, MINH); await post(REGISTER, LAN);
  for (let n = 0; n < TRIES; n++) assert.equal((await post(LOGIN, WRONG)).status, 401);
  for (const username of ['minh123', 'MINH123']) {
    const r = await post(LOGIN, { ...MINH, username });
    assert.equal(r.status, 429, `${username}, even with the right password`);
    assert.equal(r.data.error, 'too-many');
    assert.ok(Number(r.headers.get('retry-after')) > 0);
  }
  assert.equal((await post(LOGIN, LAN)).status, 200, 'another name is not held up');
  assert.equal(await postFrom('127.0.0.2', LOGIN, MINH), 200, 'nobody can lock somebody else out from another address');
  clock += QUARTER + 1;
  assert.equal((await post(LOGIN, MINH)).status, 200, 'after a quarter of an hour it goes on');
});
test('28. signing in forgets the wrong tries before it', async t => {
  const { post } = await serve(t);
  await post(REGISTER, MINH);
  for (let round = 0; round < 2; round++) {
    for (let n = 0; n < TRIES - 1; n++) assert.equal((await post(LOGIN, WRONG)).status, 401);
    assert.equal((await post(LOGIN, MINH)).status, 200);
  }
});
test('29. a new account is signed in at once', async t => {
  const { post, get } = await serve(t), r = await post(REGISTER, MINH);
  assert.equal(r.status, 201);
  assert.equal((await get(ME, session(r))).data.user.username, 'minh123');
});
test('30. the cookie iam_token: HttpOnly, SameSite=Strict, only for /api, 90 days', async t => {
  const { post } = await serve(t);
  for (const r of [await post(REGISTER, MINH), await post(LOGIN, MINH)]) {
    const c = setCookie(r);
    assert.ok(c, `a cookie with ${r.status}`);
    assert.equal(c.attributes.httponly, true);
    assert.equal(c.attributes.samesite, 'Strict');
    assert.equal(c.attributes.path, '/api');
    assert.equal(c.attributes['max-age'], String(LIFE));
    assert.equal(c.attributes.domain, undefined);
  }
});
test('31. the cookie is Secure when the server is told so', async t => {
  for (const secure of [true, false]) {
    const { post } = await serve(t, { secure }), c = setCookie(await post(REGISTER, MINH));
    assert.ok(c);
    assert.equal(c.attributes.secure, secure || undefined);
  }
});
test('32. the database has the SHA-256 of the token, not the token, for 90 days', async t => {
  const { post } = await serve(t), { value: token } = setCookie(await post(REGISTER, MINH)) || {};
  assert.match(token || '', /^[\w-]{43,}$/); // 32 random bytes or more
  const [s, ...more] = await sessions();
  assert.equal(more.length, 0);
  assert.deepEqual(s.token_hash, crypto.createHash('sha256').update(token).digest());
  const [{ left }] = await rows('SELECT TIMESTAMPDIFF(SECOND, UTC_TIMESTAMP(), expires_at) AS `left` FROM sessions');
  assert.ok(Math.abs(left - LIFE) <= 5, `${left} seconds`);
});
test('33. two devices have a token each and both work', async t => {
  const { post, get } = await serve(t);
  await post(REGISTER, MINH);
  const [phone, computer] = [session(await post(LOGIN, MINH)), session(await post(LOGIN, MINH))];
  assert.notEqual(phone, computer);
  for (const c of [phone, computer]) assert.equal((await get(ME, c)).data.user.username, 'minh123');
});
test('34. /api/me says who is signed in', async t => {
  const { post, get } = await serve(t), minh = session(await post(REGISTER, { ...MINH, gmail: 'minh@gmail.com' })), lan = session(await post(REGISTER, LAN));
  const r = await get(ME, minh);
  assert.equal(r.status, 200);
  assert.deepEqual(r.data.user, { id: r.data.user.id, username: 'minh123', gmail: 'minh@gmail.com' });
  assert.ok(r.data.user.id > 0);
  const other = (await get(ME, lan)).data.user;
  assert.deepEqual(other, { id: other.id, username: 'lan456', gmail: null });
  assert.notEqual(other.id, r.data.user.id);
});
test('35. without a cookie, or with an invented one, /api/me says nobody', async t => {
  const { post, get } = await serve(t);
  await post(REGISTER, MINH);
  for (const cookie of [undefined, 'iam_token=', 'iam_token=khong-phai-token', `iam_token=${'a'.repeat(43)}`, 'other=1', 'xiam_token=1; ;=']) {
    const r = await get(ME, cookie);
    assert.equal(r.status, 200, String(cookie));
    assert.equal(r.data.user, null);
  }
});
test('36. a session works on day 89 and is over after day 90', async t => {
  const { post, get } = await serve(t), mine = session(await post(REGISTER, MINH));
  await age(89);
  assert.equal((await get(ME, mine)).data.user?.username, 'minh123');
  await age(1, 1);
  assert.equal((await get(ME, mine)).data.user, null);
});
test('37. a visit does not make the session longer', async t => {
  const { post, get } = await serve(t), mine = session(await post(REGISTER, MINH));
  await age(10);
  const [was] = await sessions(), r = await get(ME, mine), [now] = await sessions();
  assert.equal(r.data.user?.username, 'minh123');
  assert.deepEqual(now.expires_at, was.expires_at);
  assert.equal(setCookie(r), undefined);
});
test('38. signing out ends the session and clears the cookie', async t => {
  const { post, get } = await serve(t), mine = session(await post(REGISTER, MINH)), r = await post(LOGOUT, undefined, mine);
  assert.equal(r.status, 200);
  const c = setCookie(r);
  assert.equal(c?.value, '');
  assert.equal(c.attributes['max-age'], '0');
  assert.equal(c.attributes.path, '/api'); // a browser only clears the cookie of the same path
  assert.equal((await sessions()).length, 0);
  assert.equal((await get(ME, mine)).data.user, null);
});
test('39. signing out on one device leaves the other one signed in', async t => {
  const { post, get } = await serve(t), phone = session(await post(REGISTER, MINH)), computer = session(await post(LOGIN, MINH));
  assert.equal((await post(LOGOUT, undefined, phone)).status, 200);
  assert.equal((await get(ME, phone)).data.user, null);
  assert.equal((await get(ME, computer)).data.user?.username, 'minh123');
});
test('40. signing out without being signed in is no error', async t => {
  const { post } = await serve(t);
  for (const cookie of [undefined, 'iam_token=khong-phai-token']) assert.equal((await post(LOGOUT, undefined, cookie)).status, 200);
});
test('41. clearing old sessions leaves the others alone', async t => {
  const { server, post, get } = await serve(t), old = session(await post(REGISTER, MINH));
  await age(90, 1);
  const fresh = session(await post(LOGIN, MINH));
  await server.sweep();
  assert.equal((await sessions()).length, 1);
  assert.equal((await get(ME, old)).data.user, null);
  assert.equal((await get(ME, fresh)).data.user?.username, 'minh123');
});
test('42. signing in and joining only take application/json', async t => {
  const { send } = await serve(t);
  for (const type of ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data; boundary=x']) {
    const r = await send('POST', REGISTER, { type, body: MINH });
    assert.equal(r.status, 415, type);
    assert.equal(setCookie(r), undefined);
  }
  assert.equal((await rows('SELECT id FROM users')).length, 0);
  assert.equal((await send('POST', REGISTER, { type: 'application/json; charset=utf-8', body: MINH })).status, 201);
  const r = await send('POST', LOGIN, { type: 'text/plain', body: MINH });
  assert.equal(r.status, 415);
  assert.equal(setCookie(r), undefined);
});
test('129. an account keeps its newest twenty sessions, and always the one that was just opened', async t => {
  const MOST = 20, s = await serve(t), LAN = { username: 'lan456', password: 'mat-khau-khac' }, signedIn = async cookie => (await s.get(ME, cookie)).data.user?.username, open = async (who = MINH, url = LOGIN) => session(await s.post(url, who));
  const mine = [await open(MINH, REGISTER)], hers = [await open(LAN, REGISTER), await open(LAN)];
  while (mine.length < MOST) { await rows("UPDATE sessions SET created_at = created_at - INTERVAL 1 MINUTE"); mine.push(await open()); }
  for (const cookie of mine) assert.equal(await signedIn(cookie), 'minh123', 'twenty devices');
  for (let extra = 0; extra < 3; extra++) {
    await rows("UPDATE sessions SET created_at = created_at - INTERVAL 1 MINUTE");
    mine.push(await open());
    for (const [i, cookie] of mine.entries()) assert.equal(await signedIn(cookie), i > extra ? 'minh123' : undefined, `session ${i} after ${mine.length}`);
  }
  for (const cookie of hers) assert.equal(await signedIn(cookie), 'lan456', 'somebody else has nothing to do with it');
  assert.equal((await sessions()).length, MOST + hers.length);
  // Even when the others look newer: opened in the same second, or before the clock of the database was put back.
  for (const ahead of [0, 3600]) for (let n = 0; n < 5; n++) { await rows('UPDATE sessions SET created_at = UTC_TIMESTAMP() + INTERVAL ? SECOND', [ahead]); assert.equal(await signedIn(await open()), 'minh123'); }
  // Many at the same moment.
  for (let round = 0; round < 4; round++) for (const r of await Promise.all(Array.from({ length: TRIES - 1 }, () => s.post(LOGIN, MINH)))) assert.equal(r.status, 200, r.text);
  assert.equal(await signedIn(await open()), 'minh123');
  assert.equal((await sessions()).length, MOST + hers.length);
});
