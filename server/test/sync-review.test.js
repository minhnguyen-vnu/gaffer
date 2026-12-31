// Part 5, the ways to lose a career that a review found: one test for each. The numbers go on from the others.
// account.js and save.js run as they are, in browsers made for Node, against the real server.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { closeDatabase, rows, serve } = require('./helper'), { Browser, pass, quiet, time, SAVE, CLOUD } = require('./browser');
const { prepare, MINH, LAN, GATHER, SPACE, LONG, ours, theirs, cloud, same, holds, plain, state, card, shown, copyOf, person, played } = require('./careers');
const REPLACED = 'replaced', AUTO = 'auto', AUTO2 = 'auto2', OTHER = 'other', OTHER2 = 'other2', NO = { ok: false, error: 'error' };
/** A new career at another club than those of `ours` and `theirs`, begun as the front page does it. */
async function begin(tab, name = 'Everton') {
  const { G } = tab;
  G.wipe(); G.newWorld(G.parse().clubs.find(c => c.n.startsWith(name)).id, '', true); G.Season.startSeason();
  G.save();
  await quiet();
  return tab.memory;
}
const names = b => [...b.copies.keys()].filter(k => k !== 'squads' && k !== 'trial').sort();

before(prepare);
after(closeDatabase);

test('121. a copy the game makes on its own never pushes out the career that the player replaced', async t => {
  const s = await serve(t), b = new Browser(s.base).put(ours[5]), one = await b.tab();
  const first = await begin(one);
  same(copyOf(b, REPLACED), ours[5]);
  const two = await b.tab();
  two.play(2); await quiet();
  const second = b.text;
  one.G.Save.claim(); await quiet(); // "The one in this tab"
  same(b.text, first);
  same(copyOf(b, REPLACED), ours[5], 'the career that is only here');
  same(copyOf(b, AUTO), second, 'what the other tab had stored');
  two.G.Save.claim(); await quiet(); // and back again
  same(copyOf(b, REPLACED), ours[5]);
  same(copyOf(b, AUTO), first);
  same(copyOf(b, AUTO2), second, 'a later state is not pushed out by an earlier one');
  // The same without anybody doing anything here: on another device a new career was begun.
  const minh = await person(s), new1 = one.G.Save.pack(one.G.Save.read(first)), c = await played(s, minh, { text: theirs[1], there: new1 });
  c.copies.set(REPLACED, { raw: ours[5], at: 1, club: 'x', season: 2026 });
  const tab = await c.tab();
  assert.equal(tab.A.choice, null);
  same(c.text, new1);
  same(copyOf(c, REPLACED), ours[5], 'the career that is only here');
  same(copyOf(c, AUTO), theirs[1]);
  tab.close();
  await minh.put(ours[2], 2);
  const next = await c.tab();
  same(c.text, ours[2]);
  assert.deepEqual([copyOf(c, REPLACED), copyOf(c, AUTO), copyOf(c, AUTO2)].map(x => [ours[5], new1, theirs[1]].indexOf(x)), [0, 1, 2]);
  // The player finds each of them on the front page, in both languages.
  const list = (await next.G.Save.copies()).filter(x => x.k !== 'squads'), dir = path.join(__dirname, '../../js'), vi = fs.readdirSync(dir).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  assert.deepEqual(plain(list.map(x => x.k)).sort(), [AUTO, AUTO2, REPLACED]);
  assert.equal(new Set(list.map(x => x.title)).size, 3);
  for (const { title } of list) assert.ok(vi.includes(`"${title}": "`), title);
  await next.G.Save.restore(AUTO2);
  same(next.memory, theirs[1]);
});

test('122. a second question does not delete the career that was not chosen the first time', async t => {
  const s = await serve(t), minh = await person(s, MINH, theirs[1]), b = new Browser(s.base).put(ours[5]), tab = await b.tab();
  await tab.A.enter(MINH);
  assert.equal(tab.A.choice.kind, 'two');
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: true });
  same(copyOf(b), ours[5]);
  /** Here the career goes on, there it does as well. */
  async function part(text, version) { tab.play(); await minh.put(text, version); await pass(SPACE); assert.equal(tab.A.choice?.kind, 'two'); return tab.memory; }
  const mine = await part(theirs[4], 1);
  b.copyRoom = k => k !== OTHER2; // no room to move the first one
  assert.deepEqual(plain(await tab.A.decide('there')), NO);
  assert.deepEqual([tab.A.choice.kind, tab.A.choice.copy, tab.takes], ['two', false, 1]);
  same(copyOf(b), ours[5]); same(b.text, mine);
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: true }); // the player knows now that there will be no copy
  same(copyOf(b), ours[5], 'this one is still here');
  await holds(minh, mine, 3);
  b.copyRoom = true;
  const later = await part(theirs[5], 3);
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: true });
  same(copyOf(b), later); same(copyOf(b, OTHER2), ours[5]);
  same(b.text, theirs[5]);
  // Of the same career one state is enough, and the first career stays where it is.
  await minh.put(later, 4); await pass(LONG); await tab.hide(); await tab.show();
  if (tab.A.choice) await tab.A.decide('there');
  const more = await part(theirs[2], 5);
  assert.deepEqual(plain(await tab.A.decide('there')), { ok: true });
  same(copyOf(b), more); same(copyOf(b, OTHER2), ours[5]);
  tab.close();
  // The other two answers: the career of the account gives way, and the career of somebody else makes room for a new one.
  const lan = await person(s, LAN, theirs[3]), c = new Browser(s.base).put(ours[2]), x = await c.tab();
  c.copies.set(OTHER, { raw: ours[5], at: 1, club: 'x', season: 2026 });
  await x.A.enter(LAN);
  c.copyRoom = k => k !== OTHER2;
  assert.deepEqual(plain(await x.A.decide('here')), NO);
  await holds(lan, theirs[3], 1);
  c.copyRoom = true;
  x.close();
  const y = await c.tab();
  assert.deepEqual([y.A.choice.kind, y.A.choice.copy], ['two', true]);
  assert.deepEqual(plain(await y.A.decide('here')), { ok: true });
  await holds(lan, ours[2], 2);
  same(copyOf(c), theirs[3]); same(copyOf(c, OTHER2), ours[5]);
  await y.A.leave();
  await rows('DELETE FROM saves');
  c.copies.delete(OTHER2);
  await y.A.enter(MINH);
  assert.equal(y.A.choice.kind, 'other');
  c.copyRoom = k => k !== OTHER2;
  assert.deepEqual(plain(await y.A.decide('fresh')), NO);
  same(c.text, ours[2]); same(copyOf(c), theirs[3]);
  c.copyRoom = true;
  assert.deepEqual(plain(await y.A.decide('fresh')), { ok: true });
  assert.equal(c.text, null);
  same(copyOf(c), ours[2]); same(copyOf(c, OTHER2), theirs[3]);
});

test('123. a career whose arrival nobody confirmed is not taken for another one', async t => {
  const s = await serve(t), minh = await person(s);
  for (const how of ['hide', 'leave']) for (const arrives of [true, false]) {
    const why = `${how}, ${arrives ? 'the answer' : 'the request'} was lost`;
    await rows('DELETE FROM saves');
    const b = await played(s, minh), tab = await b.tab();
    tab.play();
    const first = b.text;
    if (arrives) b.lose = r => r.method === 'PUT'; else b.offline = true;
    await pass(GATHER);
    state(tab, 'offline', why);
    await holds(minh, arrives ? first : ours[1], arrives ? 2 : 1, why);
    b.lose = () => false; b.offline = false;
    tab.play(2); // before the next attempt
    if (how === 'hide') await tab.hide(); else assert.deepEqual(plain(await tab.A.leave()), { ok: true }, why);
    assert.equal(tab.A.choice, null, why);
    await holds(minh, b.text, arrives ? 3 : 2, why);
    if (how === 'hide') await tab.show(); else await tab.A.enter(MINH);
    await pass(LONG);
    assert.deepEqual([tab.A.state, tab.A.choice, tab.takes], ['ok', null, 0], why);
    await holds(minh, tab.memory, arrives ? 3 : 2, why);
    tab.close();
  }
});

test('124. a career begun or loaded while nobody is signed in does not go over the one in the account', async t => {
  const s = await serve(t), minh = await person(s);
  /** Minh has played here, the session is over, and somebody opens the page. */
  async function guest(text = ours[5]) {
    await rows('DELETE FROM saves');
    const b = await played(s, minh, { text });
    b.jar.clear(); // the cookie lives as long as the session
    const tab = await b.tab();
    assert.equal(tab.A.user, null);
    return [b, tab];
  }
  const ways = {
    'a new career': tab => begin(tab),
    'a file': async tab => { await tab.G.Save.adopt(tab.G.Save.read(theirs[2])); },
    'a safety copy': async (tab, b) => { b.copies.set(OTHER, { raw: theirs[3], at: 1, club: 'x', season: 2026 }); await tab.G.Save.restore(OTHER); },
  };
  for (const [why, way] of Object.entries(ways)) for (const reopen of [false, true]) {
    let [b, tab] = await guest();
    await way(tab, b);
    tab.play(); await quiet();
    if (reopen) { tab.close(); tab = await b.tab(); tab.play(); }
    const mine = b.text;
    assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true }, why);
    await pass(LONG);
    assert.equal(tab.A.choice?.kind, 'two', why);
    await holds(minh, ours[5], 1, why);
    assert.equal((await tab.A.leave()).ok, true); // no answer is an answer too
    assert.deepEqual(plain(await tab.A.enter(MINH)), { ok: true }, why);
    await pass(LONG);
    assert.equal(tab.A.choice?.kind, 'two', `${why}, signed in again`);
    await holds(minh, ours[5], 1, why);
    assert.deepEqual(plain(await tab.A.decide('here')), { ok: true }, why);
    await holds(minh, mine, 2, why);
    tab.play(); await pass(SPACE); // from here on it is his
    assert.equal(tab.A.choice, null, why);
    await holds(minh, b.text, 3, why);
    tab.close();
  }
  // There was no room for it at first, so for a while only the tab has it.
  const [b, tab] = await guest();
  b.refuse = k => k === SAVE;
  await begin(tab);
  await tab.A.enter(MINH);
  await pass(LONG);
  b.refuse = () => false;
  tab.play(); await pass(LONG);
  assert.equal(tab.A.choice?.kind, 'two');
  await holds(minh, ours[5], 1);
  tab.close();
  // The account is brought up to date in the moment between choosing a file and its being stored, by a guest and by the player himself.
  for (const who of ['guest', 'player']) {
    const [g, z] = await guest(ours[1]);
    if (who === 'player') await z.A.enter(MINH);
    await minh.put(ours[3], 1);
    g.copyRoom = 'silent'; // it takes ten seconds
    const loading = z.G.Save.adopt(z.G.Save.read(theirs[2]));
    if (who === 'player') z.fire('online'); else z.A.enter(MINH); // not waited for: time stands still
    await quiet();
    assert.equal(z.takes, 0, who);
    await pass(LONG); await loading;
    assert.equal(z.A.choice?.kind, 'two', who);
    same(z.memory, theirs[2], who); same(g.text, theirs[2], who);
    await holds(minh, ours[3], 2, who);
    z.close();
  }
  // The player signs in in one tab, and in the other one nobody has noticed yet.
  const [c, one] = await guest(), two = await c.tab();
  await one.A.enter(MINH);
  assert.equal(two.A.user, null);
  const mine = await begin(two);
  await pass(LONG);
  await holds(minh, ours[5], 1);
  assert.deepEqual([one.A.user?.username, one.A.choice?.kind], ['minh123', 'two']);
  same(c.text, mine);
  one.close(); two.close();
  // After signing out it is no different: the question stays open until somebody answers it.
  const lan = await person(s, LAN), d = await played(s, lan), x = await d.tab(); // Minh has used up his twenty sessions
  await x.A.leave();
  x.play();
  for (let i = 0; i < 2; i++) { await x.A.enter(LAN); await pass(LONG); assert.equal(x.A.choice?.kind, 'two'); await holds(lan, ours[1], 1); await x.A.leave(); }
});

test('125. what cannot be stored here is not answered with an older career', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh), tab = await b.tab({ busy: true });
  b.refuse = k => k === SAVE;
  tab.play(4);
  const mine = tab.memory;
  await minh.put(theirs[2], 1);
  await pass(LONG); await tab.hide(); await tab.show();
  assert.deepEqual([tab.A.choice.kind, shown(tab.A.choice.here).played], ['two', card(mine).played]);
  const puts = b.puts.length;
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(plain(await tab.A.decide('here')), NO);
    await holds(minh, theirs[2], 2);
    state(tab, 'ask');
    same(tab.memory, mine); same(b.text, ours[1]);
  }
  assert.equal(b.puts.length, puts, 'nothing was sent');
  b.refuse = () => false;
  assert.deepEqual(plain(await tab.A.decide('here')), { ok: true });
  await holds(minh, mine, 3);
  same(b.text, mine); same(copyOf(b), theirs[2]);
  tab.close();
  // A browser that stores nothing at all.
  const errors = t.mock.method(console, 'error', () => {}), c = new Browser(s.base), x = await c.tab();
  c.refuse = () => true;
  await begin(x); x.play(2);
  const text = x.memory;
  await x.A.enter(MINH);
  assert.equal(x.A.choice.kind, 'two');
  assert.deepEqual(plain(await x.A.decide('here')), NO);
  assert.equal(errors.mock.callCount(), 0, 'this is no accident');
  state(x, 'ask');
  same(x.memory, text); await holds(minh, mine, 3);
  x.close();
  // The same when the career belongs to somebody else and the account is empty.
  await rows('DELETE FROM saves');
  const lan = await person(s, LAN), d = await played(s, minh), y = await d.tab();
  await y.A.leave(); await y.A.enter(LAN);
  d.refuse = k => k === SAVE;
  y.play();
  assert.equal(y.A.choice.kind, 'other');
  assert.deepEqual(plain(await y.A.decide('here')), NO);
  assert.equal(await cloud(lan), null);
});

test('126. with full storage a new career or a file leaves a copy of what was in memory', async t => {
  const s = await serve(t), ways = { 'a new career': tab => begin(tab), 'a file': tab => tab.G.Save.adopt(tab.G.Save.read(theirs[2])) };
  for (const [why, way] of Object.entries(ways)) {
    const b = new Browser(s.base).put(ours[1]), tab = await b.tab();
    b.refuse = k => k === SAVE;
    tab.play(4);
    const mine = tab.memory;
    same(b.text, ours[1]);
    await way(tab); await quiet();
    same(copyOf(b, REPLACED), mine, why);
    assert.deepEqual(names(b), [REPLACED], why);
    tab.close();
    // Another tab has stored something of its own meanwhile: that one gives way as well.
    const c = new Browser(s.base).put(ours[1]), one = await c.tab(), two = await c.tab();
    c.refuse = k => k === SAVE;
    one.play(2);
    c.refuse = () => false;
    two.play(3); await quiet();
    const memory = one.memory, stored = c.text;
    await way(one); await quiet();
    same(copyOf(c, REPLACED), memory, why); same(copyOf(c, AUTO), stored, why);
    same(c.text, one.memory, why);
    one.close(); two.close();
  }
});
test('127. an account is deleted and somebody else takes its name: the career that is still on another device does not go over theirs', async t => {
  const s = await serve(t), first = await person(s), b = await played(s, first, { text: ours[1] });
  const gone = await s.post(`/api/remove?user=${MINH.username}`, { password: MINH.password }, first.cookie);
  assert.equal(gone.status, 200);
  const SECOND = { ...MINH, password: 'mot-mat-khau-khac' }, second = await person(s, SECOND, theirs[2]); // version 1 again, like the old one
  b.put(ours[3], time());
  const tab = await b.tab();
  assert.equal(tab.A.user, null, 'the old session is over');
  await tab.A.enter(SECOND);
  await quiet(); await pass(GATHER);
  assert.equal(tab.A.choice?.kind, 'two', 'the player is asked');
  await holds(second, theirs[2], 1);
  same(b.text, ours[3], 'and the career here is still there');
});
test('128. a link from before accounts had numbers is still good', async t => {
  const s = await serve(t), minh = await person(s), b = await played(s, minh, { text: ours[1] });
  const { id, ...old } = JSON.parse(b.storage.get(CLOUD));
  assert.ok(id > 0);
  b.storage.set(CLOUD, JSON.stringify(old));
  b.put(ours[2], time());
  const tab = await b.tab();
  await quiet(); await pass(GATHER);
  assert.deepEqual([tab.A.choice, b.link.id], [null, id]);
  await holds(minh, ours[2], 2);
});
