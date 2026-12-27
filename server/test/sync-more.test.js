// Part 5, more ways to lose a career, looked for after the agreed list. The numbers go on from there.
// account.js and save.js run as they are, in browsers made for Node, against the real server.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), zlib = require('zlib');
const { closeDatabase, rows, serve } = require('./helper'), { Browser, pass, quiet, time, SAVE, CLOUD } = require('./browser');
const { prepare, MINH, LAN, LONG, ours, theirs, cloud, same, holds, plain, state, card, shown, copyOf, person, played } = require('./careers');
/** Another host than ours answers, as in a hotel that wants to see a room number first. */
const hotel = () => new Response('<!DOCTYPE html><title>Welcome</title>', { status: 200, headers: { 'Content-Type': 'text/html' } });
const start = (tab, id) => { tab.G.wipe(); tab.G.newWorld(id, '', true); tab.G.Season.startSeason(); return tab.G.save(); };

before(prepare);
after(closeDatabase);

test('107. a page that somebody puts in between is neither a receipt nor a damaged career', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), tab = await b.tab();
  b.host = hotel;
  tab.play();
  await pass(LONG);
  assert.deepEqual([tab.A.on, tab.A.user.username, tab.A.state, tab.overs], [true, 'minh123', 'offline', 0]);
  assert.equal((await tab.A.leave()).ok, false);
  assert.equal((await tab.A.enter(MINH)).ok, false);
  tab.close();
  const next = await b.tab();
  assert.deepEqual([next.A.on, next.A.state, next.A.choice], [true, 'offline', null]);
  b.host = null;
  await pass(LONG);
  await holds(minh, b.text, 2);
  state(next, 'ok');
  next.close();
  await minh.put(ours[5], 2);
  b.host = r => r.url === '/api/me' ? Response.json({ user: { username: 'minh123', gmail: null }, save: { version: 3, at: 1767000000000 } }) : hotel(); // only the career itself is caught
  const text = b.text, late = await b.tab();
  await pass(LONG);
  assert.deepEqual([late.A.choice, late.A.state, late.takes], [null, 'offline', 0]);
  same(b.text, text);
  b.host = null;
  await pass(LONG);
  same(b.text, ours[5]);
});
test('108. what is taken without a question is a later state of the same career, or there is a copy', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { there: theirs[2] }), tab = await b.tab(); // on the other device a new career was begun
  same(b.text, theirs[2]);
  same(copyOf(b, 'auto'), ours[1], 'the career that is nowhere else any more');
  assert.equal(tab.A.choice, null);
  tab.close();
  await rows('UPDATE saves SET data = ?, version = version + 1', [zlib.gzipSync(theirs[1])]); // there an old copy was loaded
  await (await b.tab()).close();
  same(b.text, theirs[1]);
  same(copyOf(b, 'auto'), theirs[2]);
  b.copyRoom = 'reading'; // without room for a copy it is a question
  await minh.put(ours[3], 3);
  const full = await b.tab();
  assert.deepEqual([full.A.choice?.kind, full.A.choice?.copy], ['two', false]);
  same(b.text, theirs[1]);
  full.close();
  b.copyRoom = true;
  b.storage.set(CLOUD, JSON.stringify({ ...b.link, version: 9 })); // the account has gone back to an older version, as after a repair of the database
  const back = await b.tab();
  assert.equal(back.A.choice?.kind, 'two');
  same(b.text, theirs[1]);
  await holds(minh, ours[3], 4);
});
test('109. nothing is taken when this browser moves on in the meantime, or has something that is not stored', async t => {
  const s = await serve(t), minh = await person(s);
  /** The account is newer and nothing stored here has changed, but `meanwhile` something happens. */
  async function moving(meanwhile, { early } = {}) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh, { there: ours[4] });
    let release;
    b.onRequest = r => r.method === 'GET' && r.url.startsWith('/api/save') ? new Promise(ok => { release = ok; }) : undefined;
    const tab = await b.tab({ settle: false });
    if (early) await meanwhile(tab, b);
    await quiet();
    if (!early) await meanwhile(tab, b);
    const mine = tab.memory;
    release(); await quiet(); await pass(LONG);
    assert.equal(tab.A.choice?.kind, 'two');
    same(tab.memory, mine);
    assert.deepEqual([tab.takes, b.puts.length], [0, 0]);
    await holds(minh, ours[4], 2);
    return [b, tab, mine];
  }
  await moving(tab => tab.play());
  await moving(tab => { tab.G.W.train = 'attack'; tab.G.soon(); }); // not even written yet
  await moving(tab => { tab.G.W.closed = 1; }); // between two seasons nothing is stored
  const [b, tab, mine] = await moving((x, browser) => { browser.quota = browser.size(); assert.equal(x.play(), false); });
  assert.deepEqual(shown(tab.A.choice.here), card(mine, b.stamp));
  b.quota = Infinity;
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: true });
  same(copyOf(b), mine, 'the copy is of what was in memory');
});
test('110. a career that is damaged here is not sent, and comes back from the account', async t => {
  const s = await serve(t), minh = await person(s), hurt = JSON.stringify({ ...JSON.parse(ours[1]), cup: {} }), b = await played(s, minh);
  b.storage.set(SAVE, hurt); // the same stamp: damaged since
  const tab = await b.tab();
  same(tab.memory, ours[1]);
  same(b.text, ours[1]);
  assert.deepEqual([tab.A.state, tab.A.choice, b.puts.length], ['ok', null, 0]);
  tab.close();
  b.put(hurt, time() + 1); // another stamp: who knows what it was
  const next = await b.tab();
  assert.deepEqual([next.A.choice?.kind, next.A.choice?.here, next.A.choice?.there.club.n], ['two', null, 'Brighton']);
  assert.equal((await next.A.decide('here')).ok, false);
  await pass(LONG);
  same(b.text, hurt);
  assert.equal(b.puts.length, 0);
  assert.deepEqual(plain(await next.A.decide('there')), { ok: true });
  same(next.memory, ours[1]);
  await rows('DELETE FROM saves');
  const c = new Browser(s.base).carry(await minh.login()).put(hurt);
  await c.tab(); await pass(LONG);
  assert.equal(await cloud(minh), null);
  same(c.text, hurt);
});
test('111. a question that is out of date is asked again', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { here: ours[2], there: theirs[1] }), tab = await b.tab();
  let version = 2;
  for (const [which, text] of [['here', theirs[2]], ['there', theirs[3]]]) {
    await minh.put(text, version++);
    assert.deepEqual(plain(await tab.A.decide(which)), { ok: false, error: 'error' }, which);
    same(b.text, ours[2]);
    await holds(minh, text, version, which);
    assert.equal(shown(tab.A.choice.there).played, card(text).played);
  }
  await minh.put(theirs[4], version++);
  await pass(LONG); await tab.hide(); await tab.show(); // or before the player has answered
  assert.equal(shown(tab.A.choice.there).played, card(theirs[4]).played);
  b.offline = true;
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: false, error: 'offline' });
  state(tab, 'ask');
  b.offline = false;
  b.lose = r => r.method === 'PUT'; // it arrives, but nobody hears of it
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: false, error: 'offline' });
  b.lose = () => false;
  await pass(LONG);
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: true });
  await holds(minh, ours[2], version + 1);
  same(copyOf(b), theirs[4]);
  const twice = await played(s, await person(s, LAN), { here: ours[2], there: theirs[1] }), both = await twice.tab();
  const beside = await twice.tab();
  beside.play(); // the other tab goes on, and the card has to show it
  assert.equal((await both.A.decide('here')).ok, false, 'the player has not seen that one');
  await quiet();
  assert.deepEqual(shown(both.A.choice.here), card(twice.text, twice.stamp));
  assert.deepEqual((await Promise.all([both.A.decide('there'), both.A.decide('here')])).map(r => r.ok), [true, false]); // two buttons, two fingers
  same(twice.text, theirs[1]);
  same(copyOf(twice), beside.memory);
});
test('112. what somebody else began here is not sent to the account that was here before', async t => {
  const s = await serve(t), minh = await person(s), lan = await person(s, LAN), b = await played(s, minh), tab = await b.tab();
  await rows('UPDATE sessions SET expires_at = UTC_TIMESTAMP() - INTERVAL 1 SECOND'); // Minh never signed out
  tab.close();
  const next = await b.tab();
  assert.deepEqual(plain(await next.A.enter(LAN)), { ok: true });
  assert.equal(next.A.choice.kind, 'other');
  start(next, 5); // Lan does not answer and begins a career
  await pass(LONG);
  assert.equal((await next.A.leave()).ok, true);
  assert.deepEqual(plain(await next.A.enter(MINH)), { ok: true });
  await pass(LONG);
  assert.equal(next.A.choice?.kind, 'two');
  await holds(minh, ours[1], 1);
  assert.equal(await cloud(lan), null);
  // A guest whose career never reached the account he made: it is still his, and not the next one's.
  await rows('DELETE FROM saves');
  const c = new Browser(s.base).put(ours[1]), first = await c.tab();
  c.lose = r => r.method === 'PUT'; c.onRequest = r => { if (r.method === 'PUT') r.lost = c.offline = true; else c.offline = false; };
  await first.A.enter(MINH); await first.A.leave();
  c.onRequest = () => {}; c.offline = false; c.lose = () => false;
  assert.equal(await cloud(minh), null);
  assert.equal(first.A.user, null);
  await first.A.enter(LAN);
  await pass(LONG);
  assert.equal(first.A.choice?.kind, 'other');
  assert.equal(await cloud(lan), null);
});
test('113. signing out in one tab ends it in the other, and the tab that gives way leaves a copy', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), one = await b.tab(), two = await b.tab();
  assert.equal((await two.A.leave()).ok, true);
  await quiet();
  assert.deepEqual([one.A.user, one.A.state, one.overs], [null, 'idle', 0]);
  one.play();
  await pass(LONG);
  await holds(minh, ours[1], 1);
  assert.equal(b.puts.length, 0);
  one.close(); two.close();
  await rows('DELETE FROM saves');
  const c = await played(s, minh), x = await c.tab(), y = await c.tab(); // the career from another device comes in through one tab, while the player goes on in the other
  await minh.put(ours[5], 1);
  y.busy = true;
  await pass(LONG); await x.hide(); await x.show();
  same(c.text, ours[5]);
  assert.equal(y.G.Save.blocked, true);
  y.G.Save.claim();
  await pass(LONG);
  same(copyOf(c, 'auto'), ours[5]);
  await holds(minh, y.memory, 3);
});
test('114. storage that never answers and a tab that sleeps hold nothing up', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { here: ours[2], there: theirs[1] });
  b.copyRoom = 'silent';
  const tab = await b.tab();
  await pass(LONG);
  assert.deepEqual([tab.A.state, tab.A.choice?.kind, tab.A.choice?.copy], ['ask', 'two', false]);
  tab.close();
  await rows('DELETE FROM saves');
  const c = await played(s, minh), asleep = await c.tab();
  c.onRequest = r => r.tab === asleep ? new Promise(() => {}) : undefined;
  asleep.play();
  await asleep.hide();
  const awake = await c.tab();
  awake.play();
  await pass(LONG);
  assert.deepEqual([awake.A.state, awake.A.choice], ['ok', null]);
  await holds(minh, awake.memory, 2);
});
test('115. a browser that has room for the career but not for the link neither asks nor sends without end', async t => {
  const s = await serve(t), minh = await person(s, MINH, ours[2]), b = new Browser(s.base).carry(minh.cookie);
  b.refuse = k => k === CLOUD;
  const tab = await b.tab();
  same(b.text, ours[2]);
  state(tab, 'ok');
  assert.ok(b.log.length <= 3, `${b.log.length} requests`);
  tab.play();
  await pass(LONG);
  await holds(minh, tab.memory, 2);
  assert.deepEqual([tab.A.state, tab.A.choice, b.puts.length], ['ok', null, 1]);
  tab.close();
  const next = await b.tab();
  assert.deepEqual([next.A.state, next.A.choice, next.takes], ['ok', null, 0]);
  next.close();
  // The career of the account had no room, the page went back to the old one, and that one can be stored.
  await rows('DELETE FROM saves');
  const c = await played(s, minh, { there: ours[4] });
  c.refuse = (k, text) => k === SAVE && text === ours[4];
  const old = await c.tab();
  state(old, 'full');
  same(old.memory, ours[1]);
  old.play();
  await pass(LONG);
  assert.equal(old.A.choice?.kind, 'two');
  await holds(minh, ours[4], 2);
});
test('116. the rules for a name are those of the server', async t => {
  const { A } = await new Browser((await serve(t)).base).tab(), { newcomer } = require('../accounts');
  for (const [name, size, signs, letter] of [['minh123', 1, 1, 1], ['minh1', 0, 1, 1], ['a'.repeat(30), 1, 1, 1], ['a'.repeat(31), 0, 1, 1], ['123456', 1, 1, 0], ['Minh123', 1, 0, 1], ['minh 123', 1, 0, 1], ['Đặngvănlâm', 1, 0, 1], ['minh_123', 1, 0, 1], ['', 0, 0, 0]]) {
    assert.deepEqual(plain(A.nameRules(name)), { size: !!size, signs: !!signs, letter: !!letter }, name);
    let ok = true;
    try { newcomer({ username: name, password: 'mat-khau-tot' }); } catch { ok = false; }
    assert.equal(ok, !!(size && signs && letter), name);
  }
  assert.deepEqual(plain(A.PASSWORD), { min: 8, max: 128 });
});
