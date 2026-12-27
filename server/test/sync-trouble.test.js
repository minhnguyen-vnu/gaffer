// Part 5, what goes wrong on the way: no connection, lost answers, other tabs, no room.
// account.js and save.js run as they are, in browsers made for Node, against the real server. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict');
const { closeDatabase, rows, serve } = require('./helper'), { Browser, pass, quiet, time, CLOUD } = require('./browser');
const { prepare, MINH, LAN, GATHER, LONG, ours, theirs, same, holds, plain, state, copyOf, person, played } = require('./careers');

before(prepare);
after(closeDatabase);

test('81. without a connection the game goes on here, and sends when it is back', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), tab = await b.tab();
  b.offline = true;
  for (let i = 0; i < 2; i++) { tab.play(); same(b.text, tab.memory); await pass(GATHER); state(tab, 'offline'); }
  await pass(LONG);
  assert.ok(b.puts.length + b.sent('GET', '/api/me').length > 5, 'it tries again');
  state(tab, 'offline');
  assert.deepEqual([tab.A.user.username, tab.overs, tab.A.choice], ['minh123', 0, null]);
  assert.deepEqual(plain(await tab.A.leave()), { ok: false, error: 'offline' });
  assert.equal(tab.A.user.username, 'minh123');
  await holds(minh, ours[1], 1);
  b.offline = false;
  tab.fire('online');
  await quiet();
  await holds(minh, tab.memory, 2);
  state(tab, 'ok');
  b.offline = true; tab.play(); await pass(GATHER); b.offline = false; // nobody announces that it is back
  await pass(LONG);
  await holds(minh, tab.memory, 3);
  state(tab, 'ok');
  b.host = () => Response.json({ error: 'down' }, { status: 503 }); // the server is there, but not its database
  tab.play(); await pass(GATHER);
  state(tab, 'offline');
  assert.equal(tab.A.on, true);
  b.host = null;
  await pass(LONG);
  await holds(minh, tab.memory, 4);
  tab.close();
  b.offline = true; // the page opens without a connection
  const next = await b.tab();
  assert.deepEqual([next.A.on, next.A.user?.username, next.A.state], [true, 'minh123', 'offline']);
  next.play();
  same(b.text, next.memory);
  b.offline = false;
  next.fire('online');
  await quiet();
  await holds(minh, next.memory, 5);
  assert.deepEqual([next.A.state, next.A.choice, next.overs], ['ok', null, 0]);
});
test('82. a save that arrived and whose answer got lost leads to no question', async t => {
  const s = await serve(t), minh = await person(s);
  for (const how of ['the page stays open', 'it closes', 'it closes, and the player is quick', 'it closes at once']) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh), tab = await b.tab();
    tab.play();
    const sent = tab.memory;
    b.lose = r => r.method === 'PUT';
    if (how === 'it closes at once') { await tab.hide(); tab.close(); } else await pass(GATHER);
    await holds(minh, sent, 2, how);
    let last = tab;
    if (how === 'the page stays open') { state(tab, 'offline'); tab.play(); } else { tab.close(); await quiet(); b.lose = () => false; last = await b.tab({ settle: !how.includes('quick') }); if (how.includes('quick')) last.play(); }
    b.lose = () => false;
    await pass(LONG);
    assert.deepEqual([last.A.choice, last.A.state, last.takes], [null, 'ok', 0], how);
    await holds(minh, last.memory, last.memory === sent ? 2 : 3, how);
    last.play(); await pass(GATHER);
    await holds(minh, last.memory, last.A.savedAt && b.link.version, how);
    last.close();
  }
  await rows('DELETE FROM saves');
  const b = new Browser(s.base).put(ours[1]).carry(await minh.login()); // the very first one
  b.lose = r => r.method === 'PUT';
  const tab = await b.tab();
  b.lose = () => false;
  tab.play();
  await pass(LONG);
  assert.deepEqual([tab.A.choice, tab.A.state], [null, 'ok']);
  await holds(minh, tab.memory, 2);
});
test('83. two tabs that send at the same time lead to no question', async t => {
  const s = await serve(t), minh = await person(s);
  for (const locks of [true, false]) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh, { locks }), one = await b.tab(), two = await b.tab();
    for (let round = 0; round < 3; round++) {
      one.play();
      await quiet();
      assert.equal(two.G.Save.blocked, true, 'the game asks about the tabs, as it always did');
      two.play();
      await Promise.all([one, two].map(async x => { await x.hide(); await x.show(); }));
      await pass(GATHER);
      two.G.Save.claim(); // the player goes on in the second one
      one.G.Save.claim();
      await pass(3 * GATHER);
      for (const x of [one, two]) assert.deepEqual([x.A.choice, x.A.state, x.takes], [null, 'ok', 0], `locks: ${locks}`);
      await holds(minh, b.text, b.link.version);
    }
    if (locks) assert.equal(b.most, 1, 'one after the other');
    await rows('DELETE FROM saves');
    const c = new Browser(s.base, { locks }).put(ours[1]).carry(await minh.login()), both = [await c.tab({ settle: false }), await c.tab({ settle: false })]; // the first save from both
    await pass(LONG);
    for (const x of both) assert.deepEqual([x.A.choice, x.A.state], [null, 'ok']);
    await holds(minh, ours[1], 1);
  }
});
test('84. the session ends in the middle of the game: the career stays here, and the player is told', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), tab = await b.tab();
  await rows('UPDATE sessions SET expires_at = UTC_TIMESTAMP() - INTERVAL 1 SECOND');
  tab.play();
  await pass(GATHER);
  assert.deepEqual([tab.overs, tab.A.user, tab.A.state, tab.A.on, tab.A.choice], [1, null, 'idle', true, null]);
  same(b.text, tab.memory);
  tab.play();
  same(b.text, tab.memory);
  const sent = b.puts.length;
  await pass(LONG);
  assert.equal(b.puts.length, sent);
  assert.equal(tab.overs, 1);
  await holds(minh, ours[1], 1);
  assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true });
  await quiet();
  assert.equal(tab.A.choice, null, 'it is his own career, only further on');
  await pass(GATHER);
  await holds(minh, tab.memory, 2);
  tab.close();
  await rows('UPDATE sessions SET expires_at = UTC_TIMESTAMP() - INTERVAL 1 SECOND');
  const next = await b.tab(); // between two visits
  assert.deepEqual([next.A.user, next.A.state, next.overs], [null, 'idle', 0]);
  same(next.memory, b.text);
});
test('85. somebody else signs in in another tab: nothing goes to the wrong account', async t => {
  const s = await serve(t), minh = await person(s), lan = await person(s, LAN);
  for (const how of ['with a career', 'without one', 'and the first tab has the last word']) {
    await rows('DELETE FROM saves');
    if (how !== 'without one') await lan.put(theirs[1], 0);
    const text = how === 'without one' ? null : theirs[1], b = await played(s, minh), one = await b.tab(), two = await b.tab();
    b.carry(await lan.login()); // the cookie belongs to the whole browser
    one.play();
    await pass(LONG);
    assert.equal(one.A.user?.username, 'lan456', how);
    state(one, 'ask', how);
    assert.equal(one.A.choice.kind, text ? 'two' : 'other', how);
    same(b.text, one.memory, how);
    await holds(minh, ours[1], 1, how);
    await holds(lan, text, text ? 1 : 0, how);
    if (how !== 'and the first tab has the last word') continue;
    await two.hide(); await two.show(); await quiet();
    const mine = one.memory;
    assert.deepEqual(plain(await two.A.decide('there')), { ok: true }); // the second tab goes on with the career of Lan
    await quiet();
    same(b.text, theirs[1]);
    assert.equal(b.link.user, 'lan456');
    assert.equal(one.G.Save.blocked, true);
    one.G.Save.claim(); // and the player says: the one in this tab, which is the career of Minh
    await pass(LONG); await one.hide(); await one.show(); await pass(LONG);
    same(b.text, mine);
    assert.notEqual(b.link?.user, 'lan456', 'it is not hers');
    await holds(lan, theirs[1], 1, how);
    await holds(minh, ours[1], 1, how);
    state(one, 'ask', how);
  }
});
test('86. no room to store the career of the account: the old one here is never sent over it', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { there: ours[4] });
  assert.ok(ours[4].length > ours[1].length + 200);
  b.quota = b.size() + 150;
  const link = b.storage.get(CLOUD), tab = await b.tab();
  state(tab, 'full');
  assert.equal(tab.takes, 1);
  same(tab.G.Save.pack(tab.taken), ours[4], 'what the player goes on with');
  same(b.text, ours[1], 'what is stored');
  assert.equal(b.storage.get(CLOUD), link);
  await pass(LONG); tab.fire('online'); await tab.hide(); await tab.show(); await pass(LONG);
  assert.equal(b.puts.length, 0);
  await holds(minh, ours[4], 2);
  tab.close();
  const last = await b.tab({ settle: false }); // the same at the next visit, and this time the page shows what was taken
  last.keeps = true;
  await quiet();
  assert.equal(last.play(), false);
  await pass(LONG);
  assert.equal(b.puts.length, 0);
  await holds(minh, ours[4], 2);
  b.quota = Infinity; // there is room again
  assert.equal(last.play(), true);
  same(b.text, last.memory);
  await pass(GATHER);
  assert.deepEqual([last.A.choice, last.A.state], [null, 'ok']);
  await holds(minh, last.memory, 3);
  last.close();
  await rows('DELETE FROM saves');
  const c = await played(s, minh, { here: ours[2], there: theirs[4] }); // the player chooses the one of the account
  c.quota = c.size() + 100;
  assert.ok(theirs[4].length > ours[2].length + 200);
  const chosen = await c.tab();
  assert.deepEqual(plain(await chosen.A.decide('there')), { ok: true });
  await pass(LONG); await chosen.hide(); await chosen.show(); await pass(LONG);
  state(chosen, 'full');
  same(chosen.G.Save.pack(chosen.taken), theirs[4]);
  same(copyOf(c), ours[2]);
  assert.equal(c.puts.length, 0);
  await holds(minh, theirs[4], 2);
});
