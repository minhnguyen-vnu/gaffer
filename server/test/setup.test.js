// Part 4: `npm run setup`, run as a real process in a copy of the game. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), argon2 = require('argon2'), crypto = require('crypto'), zlib = require('zlib');
const { NAME, SCHEMA, startOver, openDatabase, closeDatabase, rows, serve, session } = require('./helper'), { installed, good, freePort } = require('./installed');
const REGISTER = '/api/register', LOGIN = '/api/login', ME = '/api/me', SAVE = '/api/save', TABLES = ['arena', 'career_now', 'catalogue', 'circle_members', 'circles', 'clubs', 'duels', 'feed', 'live_matches', 'managers', 'moves', 'notes', 'players', 'results', 'save_history', 'saves', 'seasons', 'sessions', 'settings', 'shelf', 'squads', 'teams', 'users', 'yearbook'];
const MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' }, CAREER = '{"v":1,"clubs":[],"players":[]}';
/** The tables as the database describes them, without the next id. */
const outline = async () => Object.fromEntries(await Promise.all(TABLES.map(async name => [name, (await rows(`SHOW CREATE TABLE ${name}`))[0]['Create Table'].replace(/ AUTO_INCREMENT=\d+/, '')])));
const contents = async (users = '*') => [await rows(`SELECT ${users} FROM users ORDER BY id`), await rows('SELECT * FROM sessions ORDER BY token_hash'), await rows('SELECT * FROM saves ORDER BY user_id'), await rows('SELECT * FROM managers ORDER BY user_id').catch(() => [])]; // the first schema had no ranking

before(openDatabase);
after(closeDatabase);

test('66. npm run setup makes the tables, and running it again loses nothing', async t => {
  await startOver(SCHEMA);
  const wanted = await outline();
  await startOver(null);
  assert.equal((await rows('SHOW DATABASES LIKE ?', [NAME]).catch(e => e.code)), 'ER_BAD_DB_ERROR');
  const here = installed(t, good(NAME)), first = await here.setup();
  assert.equal(first.code, 0, first.out);
  assert.deepEqual((await rows('SHOW TABLES')).map(r => Object.values(r)[0]).sort(), TABLES);
  assert.deepEqual(await outline(), wanted);
  const s = await serve(t), mine = session(await s.post(REGISTER, { ...MINH, gmail: 'minh@gmail.com' })), save = `${SAVE}?user=minh123`;
  assert.equal((await s.send('PUT', `${save}&version=0`, { cookie: mine, body: CAREER })).status, 200);
  await s.post(REGISTER, LAN);
  assert.equal((await s.post('/api/ranking?user=minh123', { tally: '4.2026.10.5.3.2.0.0.0.0.0' }, mine)).status, 200);
  const was = await contents();
  assert.deepEqual(was.map(l => l.length), [2, 2, 1, 1]);
  const second = await here.setup();
  assert.equal(second.code, 0, second.out);
  assert.deepEqual(await contents(), was);
  assert.deepEqual(await outline(), wanted);
  assert.equal((await s.get(ME, mine)).data.user?.username, 'minh123');
  assert.equal((await s.get(save, mine)).text, CAREER);
  const failed = await here.setup({ DB_PORT: String(await freePort()) }); // and it says so when it could not
  assert.notEqual(failed.code, 0);
  assert.match(failed.out, /ECONNREFUSED/);
});
/** database_schema.md as the owner wrote it: `users` has no gmail yet. */
const ORIGINAL = `
CREATE TABLE users (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL,
  password_hash VARCHAR(255) NOT NULL,          -- Argon2id
  created_at    DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  UNIQUE KEY users_username_key (username),     -- Minh = minh
  CHECK (CHAR_LENGTH(username) >= 3)
) ENGINE=InnoDB;

CREATE TABLE sessions (
  token_hash  BINARY(32) PRIMARY KEY,           -- SHA-256 of the token
  user_id     BIGINT UNSIGNED NOT NULL,
  created_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  expires_at  DATETIME NOT NULL,
  KEY sessions_user_id_idx (user_id),
  KEY sessions_expires_at_idx (expires_at),     -- for clearing old sessions
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE saves (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  data        MEDIUMBLOB NOT NULL,              -- gzipped career JSON
  version     INT UNSIGNED NOT NULL DEFAULT 1,
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;`;
test('67. setup adds gmail to the tables of the original schema and keeps every account', async t => {
  await startOver(SCHEMA);
  const wanted = await outline();
  await startOver(ORIGINAL);
  const token = 'b'.repeat(43), OLD = 'id, username, password_hash, created_at';
  for (const [id, who] of [[3, MINH], [8, { ...LAN, username: 'Lan456' }], [9, { ...LAN, username: 'abc' }]]) await rows("INSERT INTO users VALUES (?, ?, ?, '2026-11-05 10:20:30')", [id, who.username, await argon2.hash(who.password, { type: argon2.argon2id })]);
  await rows("INSERT INTO sessions VALUES (?, 3, '2026-12-01 08:00:00', UTC_TIMESTAMP() + INTERVAL 30 DAY)", [crypto.createHash('sha256').update(token).digest()]);
  await rows("INSERT INTO saves VALUES (3, ?, 41, '2026-12-02 09:00:00')", [zlib.gzipSync(CAREER)]);
  const was = await contents(OLD), here = installed(t, good(NAME));
  assert.deepEqual(was.map(l => l.length), [3, 1, 1, 0]);
  for (const time of ['first', 'second']) {
    const r = await here.setup();
    assert.equal(r.code, 0, r.out);
    assert.deepEqual(await contents(OLD), was, `the ${time} time`);
    assert.deepEqual((await rows('SELECT gmail FROM users')).map(u => u.gmail), [null, null, null]);
    assert.deepEqual(await outline(), wanted, 'the tables are as they would be new, the unique key included');
  }
  const s = await serve(t, { keep: true }), mine = `iam_token=${token}`;
  assert.deepEqual((await s.get(ME, mine)).data, { user: { id: 3, username: 'minh123', gmail: null }, save: { version: 41, at: Date.UTC(2026, 11, 2, 9) }, evening: null, friend: null });
  assert.equal((await s.get(`${SAVE}?user=minh123`, mine)).text, CAREER);
  assert.equal((await s.post(LOGIN, MINH)).status, 200);
  assert.equal((await s.post(LOGIN, LAN)).data.user?.username, 'Lan456');
  assert.equal((await s.post(REGISTER, { username: 'nguoimoi', password: 'mat-khau-moi', gmail: 'moi@gmail.com' })).status, 201);
  const taken = await s.post(REGISTER, { username: 'nguoimoi2', password: 'mat-khau-moi', gmail: 'moi@gmail.com' });
  assert.equal(taken.status, 409);
  assert.equal(taken.data.error, 'gmail-taken');
});
test('setup brings the tables of 31 December 2026 up to date: careers are read again, and nothing of them is lost', async t => {
  await startOver(SCHEMA);
  const wanted = await outline();
  await startOver(SCHEMA.replace(/ {2}edition .*\n/, '').replace(/ {2}shows .*\n/, '').replace(/ {2}night {7}DATE.*evening of its.*\n/, '') + 'ALTER TABLE managers DROP COLUMN level, DROP COLUMN duels; CREATE TABLE signings (user_id BIGINT UNSIGNED PRIMARY KEY) ENGINE=InnoDB; DROP TABLE players, clubs, catalogue, moves, squads, results, live_matches, duels, teams, arena, feed, yearbook;');
  await rows("INSERT INTO users (id, username, password_hash) VALUES (3, 'minh123', 'x')");
  await rows('INSERT INTO saves (user_id, data, version) VALUES (3, ?, 7)', [zlib.gzipSync(CAREER)]);
  await rows('INSERT INTO career_now (user_id, facts) VALUES (3, 7)');
  const here = installed(t, good(NAME)), r = await here.setup();
  assert.equal(r.code, 0, r.out);
  assert.deepEqual(await outline(), wanted);
  assert.deepEqual((await rows('SHOW TABLES')).map(x => Object.values(x)[0]).sort(), TABLES);
  assert.deepEqual((await rows('SELECT version, facts, edition FROM saves JOIN career_now USING (user_id)')).map(x => ({ ...x })), [{ version: 7, facts: 7, edition: 0 }]);
  assert.ok((await rows('SELECT COUNT(*) AS n FROM players'))[0].n > 9000);
  await rows('UPDATE career_now SET edition = 9'); await rows('CREATE TABLE signings (user_id BIGINT UNSIGNED PRIMARY KEY) ENGINE=InnoDB'); // the old version has run once more in between
  assert.equal((await here.setup()).code, 0); assert.equal((await rows('SELECT edition FROM career_now'))[0].edition, 0);
});
