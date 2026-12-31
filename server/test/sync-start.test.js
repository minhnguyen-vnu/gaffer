// Part 5, coming and going: signing in, sending, signing out.
// account.js and save.js run as they are, in browsers made for Node, against the real server. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict');
const { closeDatabase, rows, serve } = require('./helper'), { Browser, pass, quiet, time, SAVE, AT, CLOUD } = require('./browser');
const { prepare, MINH, LAN, GATHER, SPACE, LONG, ours, cloud, same, holds, plain, state, person, played } = require('./careers');

before(prepare);
after(closeDatabase);

test('70. without a server that has accounts nothing of them is there, and the game is what it was', async t => {
  const html = status => () => new Response('<!DOCTYPE html><title>Not here</title>', { status, headers: { 'Content-Type': 'text/html' } }), s = await serve(t);
  const places = { file: [{ protocol: 'file:' }], 'no such page': [{}, html(404)], 'the same page for every address': [{}, html(200)], 'JSON, but of something else': [{}, () => Response.json({ hello: 1 })], 'requests forbidden': [{}, () => { throw new TypeError('Failed to fetch'); }] };
  for (const [name, [options, host]] of Object.entries(places)) {
    const b = new Browser(s.base, options).put(ours[1]);
    b.host = host;
    const tab = await b.tab(), { A } = tab;
    assert.equal(A.on, false, name);
    assert.deepEqual([A.user, A.state, A.savedAt, A.choice], [null, 'idle', null, null], name);
    same(tab.memory, ours[1], name);
    assert.ok(tab.play(), name);
    same(b.text, tab.memory, name);
    await pass(LONG);
    assert.equal(b.log.length, options.protocol ? 0 : 1, `${name}: nobody keeps asking`);
    assert.deepEqual([...b.storage.keys()], [SAVE, AT], name);
    assert.deepEqual([tab.wrong, tab.takes, tab.overs], [[], 0, 0], name);
  }
  const { A } = await new Browser(s.base).tab(); // so that a feature that is never there does not pass
  assert.equal(A.on, true);
  assert.deepEqual([A.user, A.state, A.choice], [null, 'idle', null]);
});
test('71. somebody plays as a guest and joins: the career goes to the account', async t => {
  const s = await serve(t);
  for (const [who, how] of [[MINH, 'join'], [LAN, 'enter']]) { // an account without a career is the same thing, new or not
    if (how === 'enter') await person(s, who);
    const b = new Browser(s.base).put(ours[1]), tab = await b.tab();
    state(tab, 'idle');
    assert.deepEqual(await cloud(who), null);
    assert.deepEqual(plain(await tab.A[how]({ ...who, gmail: how === 'join' ? 'minh@gmail.com' : undefined })), { ok: true });
    await quiet();
    await holds(who, ours[1], 1);
    assert.deepEqual(plain(tab.A.user), { id: tab.A.user.id, username: who.username, gmail: how === 'join' ? 'minh@gmail.com' : null });
    state(tab, 'ok');
    assert.ok(Math.abs(tab.A.savedAt - Date.now()) < 1e4, `saved at ${tab.A.savedAt}`);
    assert.equal(tab.A.choice, null);
    same(b.text, ours[1], 'the career here');
    assert.deepEqual([tab.takes, b.copies.size, b.puts.length], [0, 0, 1]);
    tab.play();
    await pass(SPACE);
    await holds(who, tab.memory, 2);
    assert.deepEqual([b.link.user, b.link.version, b.link.at], [who.username, 2, b.stamp]);
  }
  const taken = await new Browser(s.base).tab(), again = await taken.A.join(MINH);
  assert.deepEqual(plain(again), { ok: false, error: 'username-taken' });
  assert.deepEqual(plain(await taken.A.enter({ ...MINH, password: 'khong-phai-no' })), { ok: false, error: 'wrong' });
  assert.equal(taken.A.user, null);
});
test('72. signing in where there is no career brings the one of the account', async t => {
  const s = await serve(t), minh = await person(s, MINH, ours[2]);
  for (const how of ['enter', 'start']) { // now, or at the last visit
    const b = new Browser(s.base);
    if (how === 'start') b.carry(await minh.login());
    const tab = await b.tab();
    if (how === 'enter') { assert.equal(tab.G.W, null); assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true }); await quiet(); }
    same(b.text, ours[2], how);
    same(tab.memory, ours[2], how);
    assert.equal(tab.takes, 1);
    state(tab, 'ok');
    assert.equal(tab.A.choice, null);
    assert.deepEqual([b.link.user, b.link.version, b.link.at], ['minh123', 1, b.stamp]);
    await pass(LONG);
    assert.deepEqual([b.puts.length, b.copies.size], [0, 0]);
    await holds(minh, ours[2], 1);
  }
  const lan = await person(s, LAN), b = new Browser(s.base).carry(lan.cookie), tab = await b.tab(); // nothing here and nothing there
  state(tab, 'ok');
  assert.equal(tab.takes, 0);
  tab.G.wipe(); tab.G.newWorld(3, '', true); tab.G.Season.startSeason(); tab.G.save();
  await pass(GATHER);
  await holds(lan, b.text, 1);
  same(b.text, tab.memory);
});
test('73. nothing is sent when the account has the same career', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh);
  async function visit(why) {
    b.log.length = 0;
    const tab = await b.tab();
    await pass(LONG);
    state(tab, 'ok', why);
    assert.equal(b.puts.length, 0, why);
    assert.deepEqual([tab.A.choice, tab.takes, b.copies.size], [null, 0, 0], why);
    await holds(minh, ours[1], 1, why);
    same(b.text, ours[1], why);
    tab.close();
    return b.log.map(r => r.url);
  }
  assert.deepEqual(await visit('as it was left'), ['/api/me']);
  b.put(ours[1], time()); // every page that closes stores the career once more
  assert.deepEqual(await visit('stored again without a change'), ['/api/me']);
  b.storage.delete(CLOUD);
  await visit('nobody remembers that it was sent');
  assert.deepEqual([b.link.user, b.link.version], ['minh123', 1]);
  assert.deepEqual(await visit('and now it is remembered'), ['/api/me']);
  const tab = await b.tab();
  tab.G.save();
  await pass(LONG);
  assert.equal(b.puts.length, 0, 'a save that changes nothing');
  state(tab, 'ok');
});
test('74. many saves in a row are sent once, after five seconds', async t => {
  const s = await serve(t), minh = await person(s);
  for (const options of [{}, { gzip: false }, { locks: false }]) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh, options), tab = await b.tab(), start = time();
    for (let i = 0; i < 4; i++) { tab.play(); state(tab, 'wait'); await pass(1000); }
    assert.equal(b.puts.length, 0);
    await holds(minh, ours[1], 1);
    await pass(999);
    assert.equal(b.puts.length, 0);
    await pass(1);
    assert.equal(b.puts.length, 1);
    assert.equal(b.puts[0].at, start + GATHER);
    assert.equal(b.puts[0].type, options.gzip === false ? 'application/json' : 'application/gzip');
    same(b.text, tab.memory);
    await holds(minh, tab.memory, 2);
    state(tab, 'ok');
    // A save while one is on its way waits for its own turn.
    let release;
    b.onRequest = r => r.method === 'PUT' && !release ? new Promise(ok => { release = ok; }) : undefined;
    tab.play();
    await pass(SPACE);
    tab.play();
    await pass(4 * GATHER);
    assert.equal(b.puts.length, 2, 'the one that is still on its way');
    release();
    await quiet(); await pass(SPACE);
    assert.equal(b.puts.length, 3);
    assert.equal(b.most, 1, 'never two at once');
    await holds(minh, tab.memory, 4);
    // A page that is put away may never come back, so it does not wait.
    tab.play();
    await tab.hide();
    assert.equal(b.puts.length, 4);
    await holds(minh, tab.memory, 5);
    await pass(LONG);
    assert.equal(b.puts.length, 4);
    // So does a small change that the game itself still held back.
    await tab.show();
    tab.G.W.train = 'attack'; tab.G.soon();
    await tab.hide();
    await holds(minh, tab.memory, 6);
    assert.equal(tab.A.choice, null);
    tab.close();
  }
});
test('88. signing out leaves the career here', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), tab = await b.tab();
  tab.play(); // not sent yet
  const text = tab.memory;
  assert.deepEqual(plain(await tab.A.leave()), { ok: true });
  await quiet();
  assert.deepEqual([tab.A.user, tab.A.state, tab.A.savedAt, tab.A.choice, tab.A.on], [null, 'idle', null, null, true]);
  same(b.text, text);
  same(tab.memory, text);
  await holds(minh, text, 2, 'the last changes went along');
  assert.equal(b.jar.size, 0);
  assert.deepEqual([tab.takes, tab.overs], [0, 0]);
  const sent = b.log.length;
  await pass(LONG);
  assert.equal(b.log.length, sent);
  assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true }); // the same player, the same career
  await quiet();
  assert.deepEqual([tab.A.choice, tab.A.state], [null, 'ok']);
  await tab.A.leave();
  tab.play(); // who played on after signing out? Nobody knows, so it is asked
  await pass(LONG);
  await holds(minh, text, 2);
  await tab.A.enter(MINH);
  await quiet();
  assert.equal(tab.A.choice.kind, 'two');
  await holds(minh, text, 2);
  assert.equal((await tab.A.leave()).ok, true);
  same(b.text, tab.memory);
  tab.close();
  same((await b.tab()).memory, b.text, 'at the next visit');
});
test('89. the career of somebody who plays already is found where it was, and read', async t => {
  const s = await serve(t), minh = await person(s), old = JSON.parse(ours[2]);
  for (const k of ['rev', 'plans', 'plan', 'planOf', 'annals', 'book', 'day']) delete old[k]; // a career from before all that
  const text = JSON.stringify(old); // its letters are not escaped either
  assert.ok(/[\u0080-\uffff]/.test(text));
  for (const [name, career, at] of [['of today', ours[2], 1767000000000], ['an old one', text, 0]]) {
    const b = new Browser(s.base);
    b.storage.set('arcade.gaffer.save', career);
    if (at) b.storage.set('arcade.gaffer.at', String(at));
    const was = [...b.storage], tab = await b.tab();
    await pass(LONG);
    assert.deepEqual([tab.A.on, tab.G.W.career.p, tab.G.W.clubs[tab.G.W.me].n], [true, old.career.p, old.clubs[old.me].n], name);
    assert.ok(was.every(([k, v]) => b.storage.get(k) === v) && b.storage.size === was.length, `${name}: a guest finds everything as it was`);
    assert.equal(tab.G.save(), true);
    await quiet();
    assert.deepEqual([...b.storage.keys()].sort(), ['arcade.gaffer.at', 'arcade.gaffer.save']);
    assert.equal(b.stamp, time());
    same(b.text, tab.memory);
    tab.close();
    await rows('DELETE FROM saves');
    const c = new Browser(s.base).carry(await minh.login());
    c.storage.set('arcade.gaffer.save', career);
    if (at) c.storage.set('arcade.gaffer.at', String(at));
    const mine = await c.tab();
    await holds(minh, career, 1, name); // as it is: whoever loads it brings it up to date
    assert.deepEqual([mine.A.state, mine.A.choice], ['ok', null], name);
    mine.play();
    await pass(SPACE);
    await holds(minh, mine.memory, 2, name);
    const other = await new Browser(s.base).carry(await minh.login()).tab();
    same(other.memory, mine.memory, `${name}, on another device`);
  }
});
