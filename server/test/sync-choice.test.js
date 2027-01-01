// Part 5, two careers that differ: what is taken without a question, and what the player decides.
// account.js and save.js run as they are, in browsers made for Node, against the real server. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), zlib = require('zlib');
const { closeDatabase, rows, serve } = require('./helper'), { Browser, pass, quiet, CLOUD } = require('./browser');
const { prepare, MINH, LAN, GATHER, SPACE, LONG, COPY, TITLE, ours, theirs, cloud, same, holds, plain, state, card, shown, copyOf, person, played } = require('./careers');

before(prepare);
after(closeDatabase);

test('75. the account is newer and nothing changed here: its career is taken without a question', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { there: ours[3] });
  b.copies.set('replaced', { raw: theirs[1], at: 1, club: 'x', season: 2026 });
  const tab = await b.tab();
  same(b.text, ours[3]);
  same(tab.memory, ours[3]);
  assert.deepEqual([tab.A.choice, tab.takes, b.puts.length], [null, 1, 0]);
  state(tab, 'ok');
  assert.deepEqual([b.link.user, b.link.version, b.link.at], ['minh123', 2, b.stamp]);
  assert.deepEqual([...b.copies.keys()], ['replaced'], 'an older version of the same career needs no copy');
  same(copyOf(b, 'replaced'), theirs[1], 'and must not push out one that is needed');
  await holds(minh, ours[3], 2);
  tab.play();
  await pass(GATHER);
  await holds(minh, tab.memory, 3);
  // In the middle of a match nothing is taken away from under the player.
  await minh.put(ours[5], 3);
  tab.busy = true;
  const mine = tab.memory, text = b.text;
  await tab.hide(); await pass(LONG); await tab.show();
  assert.equal(tab.A.choice?.kind, 'two');
  state(tab, 'ask');
  same(tab.memory, mine);
  same(b.text, text);
  assert.equal(tab.takes, 1);
  await holds(minh, ours[5], 4);
});
test('76. both have changed: the player is asked, and nothing is written before the answer', async t => {
  const s = await serve(t), minh = await person(s);
  /** The question is there, with both careers, and nothing has moved. */
  async function asked(b, tab, here, there, version) {
    const at = b.stamp, link = b.storage.get(CLOUD), { A } = tab;
    state(tab, 'ask');
    assert.deepEqual([A.choice.kind, A.choice.copy], ['two', true]);
    assert.deepEqual(shown(A.choice.here), card(here, at));
    const [{ t: when }] = await rows('SELECT s.updated_at t FROM saves s JOIN users u ON u.id = s.user_id WHERE u.username = ?', [MINH.username]);
    assert.deepEqual(shown(A.choice.there), card(there, when.getTime()));
    assert.match(A.choice.here.club.c1, /^#[0-9a-f]{6}$/i, 'what the crest is drawn from');
    await pass(LONG); await tab.hide(); await tab.show(); tab.fire('online'); await pass(LONG);
    state(tab, 'ask');
    same(b.text, here);
    same(tab.memory, here);
    assert.equal(b.stamp, at);
    assert.equal(b.storage.get(CLOUD), link);
    assert.deepEqual([b.puts.filter(r => r.status === 200).length, b.copies.size, tab.takes], [0, 0, 0]);
    await holds(minh, there, version);
  }
  const b = await played(s, minh, { here: ours[2], there: ours[3] });
  await asked(b, await b.tab(), ours[2], ours[3], 2); // seen when the page opens
  const guest = new Browser(s.base).put(theirs[1]), tab = await guest.tab(); // seen when somebody who played as a guest signs in
  assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true });
  await quiet();
  await asked(guest, tab, theirs[1], ours[3], 2);
  await rows('DELETE FROM saves');
  const c = await played(s, minh), late = await c.tab(); // seen while playing, when the server refuses the save
  await minh.put(ours[4], 1);
  late.play();
  await pass(GATHER);
  assert.equal(c.puts[0].status, 409);
  await asked(c, late, late.memory, ours[4], 2);
});
test('77. the career of the account is chosen: the one here becomes a safety copy', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { here: ours[2], there: theirs[1] }), tab = await b.tab();
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: true });
  await quiet();
  same(b.text, theirs[1]);
  same(tab.memory, theirs[1]);
  same(copyOf(b), ours[2], 'the safety copy');
  assert.deepEqual([tab.takes, tab.A.choice, b.puts.length], [1, null, 0]);
  state(tab, 'ok');
  await holds(minh, theirs[1], 2);
  const w = JSON.parse(ours[2]), list = plain(await tab.G.Save.copies());
  assert.deepEqual(list.map(c => [c.k, c.title, c.club, c.season]), [[COPY, TITLE, w.clubs[w.me].n, 2026]]);
  tab.play();
  await pass(GATHER);
  await holds(minh, tab.memory, 3);
  await tab.G.Save.restore(COPY); // and there is a way back
  await quiet();
  same(b.text, ours[2]);
  await pass(SPACE);
  await holds(minh, ours[2], 4);
  assert.equal(tab.A.choice, null);
});
test('78. the career here is chosen: the one of the account becomes a safety copy before it is replaced', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { here: ours[2], there: theirs[1] }), tab = await b.tab();
  const seen = [];
  b.onRequest = r => { if (r.method === 'PUT') seen.push(copyOf(b)); };
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: true });
  await quiet();
  same(seen[0], theirs[1], 'the copy when the save was sent');
  assert.equal(seen.length, 1);
  same(copyOf(b), theirs[1], 'the safety copy');
  await holds(minh, ours[2], 3);
  same(b.text, ours[2]);
  same(tab.memory, ours[2]);
  assert.deepEqual([tab.takes, tab.A.choice], [0, null]);
  state(tab, 'ok');
  assert.deepEqual([b.link.user, b.link.version, b.link.at], ['minh123', 3, b.stamp]);
  // Where no copy can be kept, the player is told first. One that fails at the last moment stops everything.
  await rows('DELETE FROM saves');
  const c = await played(s, minh, { here: ours[2], there: theirs[1] });
  for (const side of ['here', 'there']) {
    c.copyRoom = true;
    const other = await c.tab();
    assert.equal(other.A.choice.copy, true);
    c.copyRoom = 'reading';
    assert.deepEqual(plain(await other.A.decide(side)), { ok: false, error: 'error' });
    await quiet();
    assert.equal(other.A.choice.copy, false, side);
    same(c.text, ours[2]);
    await holds(minh, theirs[1], 2);
    other.close();
  }
  const told = await c.tab();
  assert.deepEqual([told.A.choice.kind, told.A.choice.copy], ['two', false]);
  assert.deepEqual(plain(await told.A.decide('here')), { ok: true }); // who knows that it will be gone may still do it
  await holds(minh, ours[2], 3);
});
test('79. later: nothing is sent, and the choice stays open', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { here: ours[2], there: theirs[1] }), tab = await b.tab(); // to close the box is all that "later" does
  for (let i = 0; i < 3; i++) { tab.play(); await pass(LONG); }
  state(tab, 'ask');
  same(b.text, tab.memory, 'what was played since');
  assert.deepEqual(shown(tab.A.choice.here), card(b.text, b.stamp));
  await tab.hide(); await tab.show();
  assert.deepEqual([b.puts.length, tab.takes, b.copies.size], [0, 0, 0]);
  await holds(minh, theirs[1], 2);
  const text = b.text;
  tab.close();
  const next = await b.tab(); // another day it is asked again
  assert.equal(next.A.choice.kind, 'two');
  assert.deepEqual(shown(next.A.choice.here), card(text, b.stamp));
  next.play();
  assert.deepEqual(plain(await next.A.decide('here')), { ok: true });
  await quiet();
  await holds(minh, next.memory, 3);
  same(b.text, next.memory);
  same(copyOf(b), theirs[1]);
  state(next, 'ok');
});
test('80. a career that belongs to another account is not sent without a question', async t => {
  const s = await serve(t), minh = await person(s), lan = await person(s, LAN);
  /** Minh has played here and signed out, and now Lan signs in. */
  async function handedOver() {
    await rows('DELETE FROM saves');
    const b = await played(s, minh), first = await b.tab();
    assert.deepEqual(plain(await first.A.leave()), { ok: true });
    assert.deepEqual(plain(await first.A.enter(LAN)), { ok: true });
    await quiet();
    state(first, 'ask');
    assert.deepEqual([first.A.choice.kind, first.A.choice.there, first.A.choice.copy], ['other', null, true]);
    assert.deepEqual(shown(first.A.choice.here), card(ours[1], b.stamp));
    first.play();
    await pass(LONG);
    assert.equal(b.puts.length, 0);
    assert.equal(await cloud(lan), null);
    await holds(minh, ours[1], 1);
    return [b, first];
  }
  const [b, tab] = await handedOver();
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: false, error: 'error' }, 'there is none');
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: true });
  await quiet();
  await holds(lan, tab.memory, 1);
  await holds(minh, ours[1], 1);
  assert.deepEqual([b.link.user, tab.A.choice, tab.A.state], ['lan456', null, 'ok']);
  const [c, fresh] = await handedOver(), text = c.text;
  assert.deepEqual(plain(await fresh.A.decide('fresh')), { ok: true });
  await quiet();
  same(copyOf(c), text, 'put aside');
  assert.deepEqual([c.text, fresh.G.W, fresh.takes, fresh.A.choice, fresh.A.state], [null, null, 1, null, 'ok']);
  assert.equal((await fresh.G.Save.copies()).length, 1);
  await pass(LONG);
  assert.equal(await cloud(lan), null);
  fresh.G.newWorld(5, '', true); fresh.G.Season.startSeason(); fresh.G.save();
  await pass(GATHER);
  await holds(lan, c.text, 1);
  await holds(minh, ours[1], 1);
  const [d, full] = await handedOver();
  d.copyRoom = 'reading'; // no copy, so nothing is put aside
  assert.deepEqual(plain(await full.A.decide('fresh')), { ok: false, error: 'error' });
  same(d.text, full.memory);
  assert.equal(full.A.choice.copy, false);
  await rows('DELETE FROM saves');
  const e = await played(s, minh); // both have a career
  await lan.put(theirs[1], 0);
  e.carry(await lan.login());
  const two = await e.tab();
  assert.equal(two.A.choice.kind, 'two');
  await pass(LONG);
  assert.equal(e.puts.length, 0);
  await holds(lan, theirs[1], 1);
});
test('87. a damaged career in the account is reported and not written over', async t => {
  const s = await serve(t), minh = await person(s), w = JSON.parse(ours[3]);
  for (const [name, text] of [['no clubs', '{"v":1,"clubs":[],"players":[]}'], ['no cups', JSON.stringify({ ...w, cup: {} })], ['not JSON', ours[3].slice(0, 5000)]]) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh);
    await rows('UPDATE saves SET data = ?, version = 2', [zlib.gzipSync(text)]); // past the server, which would refuse some of these
    const tab = await b.tab(), { A } = tab;
    state(tab, 'ask', name);
    assert.deepEqual([A.choice.kind, A.choice.there], ['broken', null], name);
    assert.deepEqual(shown(A.choice.here), card(ours[1], b.stamp), name);
    same(b.text, ours[1], name);
    tab.play();
    await pass(LONG); await tab.hide(); await tab.show(); await pass(LONG);
    assert.equal(b.puts.length, 0, name);
    await holds(minh, text, 2, name);
    assert.deepEqual(plain(await A.decide('there')), { ok: false, error: 'error' }, name);
    same(b.text, tab.memory, name);
    if (A.choice.copy) same(copyOf(b, 'trial'), null);
    assert.deepEqual(plain(await A.decide('here')), { ok: true }, name); // only because the player says so
    await quiet();
    await holds(minh, tab.memory, 3, name);
    state(tab, 'ok', name);
  }
  await rows('UPDATE saves SET data = ?', [zlib.gzipSync('{"v":1,"clubs":[],"players":[]}')]);
  const b = new Browser(s.base).carry(await minh.login()), empty = await b.tab(); // and nothing here
  assert.deepEqual([empty.A.choice?.kind, empty.A.choice?.here, empty.A.choice?.there], ['broken', null, null]);
  assert.deepEqual(plain(await empty.A.decide('here')), { ok: false, error: 'error' });
  assert.deepEqual([b.text, empty.G.W, empty.takes], [null, null, 0]);
  empty.G.newWorld(5, '', true); empty.G.Season.startSeason(); empty.G.save();
  await pass(LONG);
  assert.equal(b.puts.length, 0);
  assert.equal(empty.A.choice.here.club.id, 5);
});
