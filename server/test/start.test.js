// Part 4: `npm start` and its settings, run as a real process in a copy of the game. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), net = require('net'), path = require('path');
const { NAME, SCHEMA, place, startOver, openDatabase, closeDatabase, rows, setCookie, session } = require('./helper'), { installed, good, freePort } = require('./installed');
const REGISTER = '/api/register', LOGIN = '/api/login', LOGOUT = '/api/logout', ME = '/api/me', SAVE = '/api/save';
const MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' }, CAREER = '{"v":1,"clubs":[],"players":[]}';
const PAGE = fs.readFileSync(path.join(__dirname, '../../index.html'), 'utf8'), wait = ms => new Promise(ok => setTimeout(ok, ms));

before(openDatabase);
after(closeDatabase);

/** Every request that needs the database, as somebody who is signed in would send it. */
async function everythingDown(s, cookie, why) {
  const save = { cookie, body: CAREER };
  for (const [method, url, o] of [['GET', ME, {}], ['GET', ME, { cookie }], ['POST', REGISTER, { body: LAN }], ['POST', LOGIN, { body: MINH }], ['POST', LOGOUT, { cookie }], ['GET', `${SAVE}?user=minh123`, { cookie }], ['PUT', `${SAVE}?user=minh123&version=0`, save], ['PUT', `${SAVE}?user=minh123&version=1`, save]]) {
    const r = await s.send(method, url, o);
    assert.equal(r.status, 503, `${method} ${url}, ${why}: ${r.text}`);
    assert.deepEqual(r.data, { error: 'down' }, 'nothing about the database');
    assert.equal(r.headers.get('cache-control'), 'no-store');
    assert.equal(setCookie(r), undefined, 'a session outlives a pause of the database');
  }
}
async function gameOpens(s) {
  for (const url of ['/', '/index.html']) { const r = await s.get(url); assert.equal(r.status, 200); assert.ok(r.text.replace(/\?v=[\w-]{12}(?=")/g, '') === PAGE); }
  for (const url of ['/gaffer/ui.js', '/gaffer/style.css', '/gaffer/data.js', '/js/lang.js']) assert.equal((await s.get(url)).status, 200, url);
}
test('65. without the database the game still opens and the API says 503', async t => {
  const cookie = `iam_token=${'a'.repeat(43)}`, here = installed(t);
  // It is off from the beginning.
  const off = await here.start({ ...good(NAME), DB_PORT: String(await freePort()) });
  await gameOpens(off);
  await everythingDown(off, cookie, 'off from the start');
  assert.match(off.said(), /ECONNREFUSED/, 'the log tells why, and that old sessions were not cleared');
  assert.ok(off.running());
  // It is there but not for us: a wrong name of the database.
  const other = await here.start(good(`${NAME}_none`));
  await gameOpens(other);
  await everythingDown(other, cookie, 'no such database');
  // It goes off while people play, and comes back.
  const link = await cable(t), s = await here.start({ ...good(NAME), DB_HOST: '127.0.0.1', DB_PORT: String(link.port), TZ: 'Asia/Ho_Chi_Minh' }), joined = await s.post(REGISTER, MINH), mine = session(joined);
  assert.equal(joined.status, 201);
  link.cut();
  await everythingDown(s, mine, 'cut off');
  await gameOpens(s);
  // Nobody has to wait afterwards for what was not their fault: more tries than any limit allows.
  for (let n = 0; n < 12; n++) for (const [url, who] of [[LOGIN, MINH], [REGISTER, { ...LAN, username: `khach${100 + n}` }]]) assert.equal((await s.post(url, who)).status, 503, `${url}, time ${n + 1}`);
  for (let n = 0; n < 50; n++) assert.equal((await s.post(LOGIN, { ...MINH, username: `khach${100 + n}` })).status, 503, `name ${n + 1}`);
  assert.ok(s.running());
  link.mend();
  assert.equal((await s.get(ME, mine)).data.user?.username, 'minh123', 'still signed in');
  assert.equal((await s.post(LOGIN, MINH)).status, 200);
  assert.equal((await s.post(REGISTER, LAN)).status, 201);
  assert.equal((await s.send('PUT', `${SAVE}?user=minh123&version=0`, { cookie: mine, body: CAREER })).status, 200);
  const { at } = (await s.get(ME, mine)).data.save;
  assert.ok(Math.abs(Date.now() - at) < 1e4, `the time of a save does not depend on the time zone of the server: ${new Date(at).toISOString()}`);
});
/** A way to the MySQL of the tests that can be cut. */
async function cable(t) {
  const ends = new Set();
  let whole = true;
  const server = net.createServer(a => {
    if (!whole) return a.on('error', () => {}).destroy();
    const b = net.connect(place.port, place.host);
    a.pipe(b).pipe(a);
    for (const s of [a, b]) { ends.add(s); s.on('error', () => {}).on('close', () => { a.destroy(); b.destroy(); ends.delete(s); }); }
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const cut = () => { whole = false; for (const s of ends) s.destroy(); };
  t.after(() => { cut(); server.close(); });
  return { port: server.address().port, cut, mend: () => { whole = true; } };
}
test('69. a setting in the environment wins over the one in .env', async t => {
  const other = `${NAME}_other`, exists = async name => (await rows('SELECT schema_name FROM information_schema.schemata WHERE schema_name = ?', [name])).length > 0;
  const wrong = { HOST: '127.0.0.9', DB_HOST: '127.0.0.1', DB_PORT: String(await freePort()), DB_USER: 'nobody', DB_PASSWORD: 'wrong', DB_NAME: other };
  const [first, second] = [await freePort(), await freePort()];
  /** Whether the server believes X-Forwarded-For: then ten wrong tries from one address do not hold up another. */
  const believes = async s => {
    const ask = address => s.send('POST', LOGIN, { body: { ...MINH, password: 'mat-khau-sai' }, headers: { 'X-Forwarded-For': address } });
    for (let n = 0; n < 10; n++) assert.equal((await ask('20.0.0.1')).status, 401);
    return (await ask('20.0.0.2')).status === 401;
  };
  for (const [why, dotenv, env, port, yes] of [
    ['only .env', { ...good(NAME), PORT: first, COOKIE_SECURE: 'true', TRUST_PROXY: 'true' }, {}, first, true],
    ['only the environment', undefined, { ...good(NAME), PORT: String(first), COOKIE_SECURE: 'true', TRUST_PROXY: 'true' }, first, true],
    ['both, switched on by the environment', { ...wrong, PORT: first, COOKIE_SECURE: 'false', TRUST_PROXY: 'false' }, { ...good(NAME), PORT: String(second), COOKIE_SECURE: 'true', TRUST_PROXY: 'true' }, second, true],
    ['both, switched off by the environment', { ...wrong, PORT: first, COOKIE_SECURE: 'true', TRUST_PROXY: 'true' }, { ...good(NAME), PORT: String(second), COOKIE_SECURE: 'false', TRUST_PROXY: 'false' }, second, false],
  ]) {
    await startOver(null);
    const here = installed(t, dotenv), made = await here.setup(env);
    assert.equal(made.code, 0, `${why}: ${made.out}`);
    assert.ok(await exists(NAME), why);
    assert.ok(!await exists(other), `${why}: not the database of .env`);
    await rows("INSERT INTO users (id, username, password_hash) VALUES (1, 'khach1', '')");
    await rows('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, 1, UTC_TIMESTAMP() - INTERVAL 1 SECOND), (?, 1, UTC_TIMESTAMP() + INTERVAL 1 DAY)', [Buffer.alloc(32, 1), Buffer.alloc(32, 2)]);
    const s = await here.start(env);
    assert.equal(s.port, port, why);
    const joined = await s.post(REGISTER, MINH);
    assert.equal(joined.status, 201, why);
    assert.equal(setCookie(joined).attributes.secure, yes || undefined, `${why}: COOKIE_SECURE`);
    assert.equal(await believes(s), yes, `${why}: TRUST_PROXY`);
    assert.equal((await rows("SELECT id FROM users WHERE username = 'minh123'")).length, 1);
    for (let n = 0; n < 40 && (await rows('SELECT user_id FROM sessions')).length > 2; n++) await wait(50);
    assert.equal((await rows('SELECT user_id FROM sessions')).length, 2, `${why}: starting clears away the sessions that are over`);
    await s.stop();
  }
});
test('120. a player who closes the tab during an upload is no error of the server; real errors are still logged', async t => {
  await openDatabase();
  const s = await installed(t, good(NAME)).start(), mine = session(await s.post(REGISTER, MINH)), before = s.said(), logged = () => s.said().slice(before.length).trim().split('\n').filter(Boolean);
  const save = `PUT ${SAVE}?user=minh123&version=0`;
  /** Sends the beginning of an upload and is gone after so many milliseconds. */
  const breakOff = async (line, after, cookie = mine) => {
    const c = net.connect(s.port, '127.0.0.1').on('error', () => {});
    await new Promise(ok => c.write(`${line} HTTP/1.1\r\nHost: gaffer\r\nCookie: ${cookie}\r\nContent-Type: application/json\r\nContent-Length: 1000\r\n\r\n{"v":1,`, ok));
    await wait(after);
    c.destroy();
  };
  for (const after of [150, 0]) for (const line of [save, `POST ${LOGIN}`, `POST ${REGISTER}`]) await breakOff(line, after); // while the server reads, and before it has begun to
  await wait(300);
  assert.deepEqual(logged(), []);
  assert.equal((await s.get(`${SAVE}?user=minh123`, mine)).status, 404, 'nothing was saved, and the server goes on');
  await rows('DROP TABLE saves');
  assert.equal((await s.get(`${SAVE}?user=minh123`, mine)).status, 500);
  assert.match(logged().join('\n'), /^\S+ GET \/api\/save: ER_NO_SUCH_TABLE .*$/, 'a real error');
  await rows('DROP TABLE sessions');
  await breakOff(save, 0, `iam_token=${'x'.repeat(43)}`); // a session the server does not remember, so it has to ask
  for (let n = 0; n < 40 && logged().length < 2; n++) await wait(50);
  assert.match(logged()[1] || '', / PUT \/api\/save: ER_NO_SUCH_TABLE /, 'a real error counts too when the player is gone by then');
});
