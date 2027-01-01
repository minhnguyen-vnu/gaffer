// The clubs and players in the database: filled from gaffer/data.js, handed out as the game needs them, changed by hand.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), vm = require('vm'), fs = require('fs'), path = require('path'), mysql = require('mysql2/promise');
const { NAME, place, openDatabase, closeDatabase, serve, rows } = require('./helper'), { fill } = require('../catalogue'), { change, find } = require('../players'), G = require('../rules');
const FILE = path.join(__dirname, '../../gaffer/data.js'), original = globalThis.GafferData;
let db, pool;
before(async () => { await openDatabase(); db = await mysql.createConnection({ ...place, database: NAME }); pool = mysql.createPool({ ...place, database: NAME }); });
after(async () => { await db.end(); await pool.end(); await closeDatabase(); });
/** What a browser makes of the list. */
const listIn = text => { const w = { window: {} }; vm.runInNewContext(text, w); return JSON.parse(JSON.stringify(w.window.GafferData)); };
const worldOf = data => { globalThis.GafferData = data; try { return JSON.parse(JSON.stringify(G.parse())); } finally { globalThis.GafferData = original; } };

test('players: without the tables filled, the file is handed out as it is', async t => {
  const s = await serve(t), r = await s.get('/gaffer/data.js');
  assert.ok(r.text === fs.readFileSync(FILE, 'utf8'));
});
test('players: a career begins with the same clubs and players out of the database as out of the file', async t => {
  const n = await fill(db, () => G);
  assert.deepEqual(n, { clubs: original.clubs.length, players: original.players.trim().split('\n').length });
  assert.equal(await fill(db, () => assert.fail('the file is the same: nothing to do')), null);
  const s = await serve(t), r = await s.get('/gaffer/data.js'), got = listIn(r.text);
  assert.equal(r.status, 200);
  assert.equal(got.asOf, original.asOf);
  const a = worldOf(got), b = worldOf(original);
  assert.equal(a.players.length, b.players.length);
  a.clubs.forEach((c, i) => assert.deepEqual(c, b.clubs[i]));
  a.players.forEach((p, i) => assert.deepEqual(p, b.players[i]));
  const page = (await s.get('/')).text, at = /gaffer\/data\.js\?v=[\w-]+/.exec(page)[0];
  assert.match((await s.get(`/${at}`)).headers.get('cache-control'), /immutable/, 'the page names the version out of the database');
  const [best] = await rows('SELECT name, overall FROM players ORDER BY overall DESC LIMIT 1');
  assert.equal(+best.overall, Math.max(...b.players.map(p => p.o)));
});
test('players: one is changed by hand, browsers get it within a minute, and a new file leaves it alone', async t => {
  let now = Date.now();
  const s = await serve(t, { now: () => now }), version = async () => /gaffer\/data\.js\?v=([\w-]+)/.exec((await s.get('/')).text)[1], was = await version(), [saka] = await find(pool, 'bukayo saka');
  await change(pool, saka.id, { value: '90000', pace: '93', club: 'Arsenal', potential: '94' }, G);
  assert.equal(await version(), was, 'the list is not made again for every visit');
  now += 61e3;
  for (let i = 0; i < 50 && await version() === was; i++) await new Promise(ok => setTimeout(ok, 20)); // nobody waits for it: the next visitor has it
  assert.notEqual(await version(), was);
  const p = worldOf(listIn((await s.get('/gaffer/data.js')).text)).players[saka.id];
  assert.deepEqual([p.v, p.a[0], p.pot], [90000, 93, 94]);
  assert.equal(+(await rows('SELECT overall FROM players WHERE id = ?', [saka.id]))[0].overall, p.o);
  await rows("UPDATE catalogue SET source = 'another'");
  await rows('UPDATE players SET value = 1 WHERE id = 5');
  assert.ok(await fill(db, () => G));
  const [[a], [b]] = [await rows('SELECT value FROM players WHERE id = ?', [saka.id]), await rows('SELECT value FROM players WHERE id = 5')];
  assert.equal(a.value, 90000);
  assert.equal(b.value, +original.players.trim().split('\n')[5].split('|')[6]);
});
test('players: what cannot be is refused, and nothing is half changed', async () => {
  const before = await rows('SELECT * FROM players WHERE id = 0'), [{ revision }] = await rows('SELECT revision FROM catalogue');
  for (const x of [{ value: '-1' }, { value: '1e3' }, { shoe: '4' }, { pace: '80' }, { position: 'ST' }, { club: 'Nowhere' }, { name: 'a|b' }, { name: '<b>' }, { contract: '1999' }, { age: '30', height: '20' }]) await assert.rejects(change(pool, 0, x, G), Error, JSON.stringify(x));
  await assert.rejects(change(pool, 999999, { value: '1' }, G), /no player/);
  assert.deepEqual(await rows('SELECT * FROM players WHERE id = 0'), before);
  assert.equal((await rows('SELECT revision FROM catalogue'))[0].revision, revision);
});
test('players: a database that does not answer does not keep the game from opening', async t => {
  const { createApp } = require('../app'), silent = { query: () => new Promise(() => {}), execute: () => new Promise(() => {}) }, server = createApp(silent); await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  t.after(() => { server.stop(); server.closeAllConnections(); return new Promise(ok => server.close(ok)); });
  const from = Date.now(), at = `http://127.0.0.1:${server.address().port}`, r = await fetch(at); assert.equal(r.status, 200); assert.ok(Date.now() - from < 3000);
  const next = Date.now(); assert.ok((await (await fetch(`${at}/gaffer/data.js`)).text()) === fs.readFileSync(FILE, 'utf8')); assert.ok(Date.now() - next < 800, 'only the first one waits');
});
test('players: setup brings back somebody who is missing', async () => {
  await rows('DELETE FROM players WHERE id = 7'); assert.ok(await fill(db, () => G)); assert.equal(await fill(db, () => G), null); assert.equal((await rows('SELECT COUNT(*) AS n FROM players WHERE id = 7'))[0].n, 1);
});
test('players: with a gap in the tables the file is handed out', async t => {
  await rows('DELETE FROM players WHERE id = 7');
  const s = await serve(t);
  assert.ok((await s.get('/gaffer/data.js')).text === fs.readFileSync(FILE, 'utf8'));
});
