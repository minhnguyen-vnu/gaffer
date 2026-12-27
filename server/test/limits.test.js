// Part 4: whose address counts, and the limit on wrong sign-ins from one address. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict');
const { openDatabase, closeDatabase, serve, setCookie } = require('./helper');
const REGISTER = '/api/register', LOGIN = '/api/login', MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' };
const QUARTER = 9e5, TRIES = 10, GUESSES = 50, JOINS = 10; // milliseconds; wrong tries for one name and for one address; new accounts an hour
const times = (n, f) => Promise.all(Array.from({ length: n }, (_, i) => f(i))), tally = list => list.reduce((t, r) => ({ ...t, [r.status]: (t[r.status] || 0) + 1 }), {});
/** A wrong sign-in under a name that was not tried before. */
let names = 0;
const stranger = () => ({ username: `khach${++names}`, password: 'mat-khau-sai' });
function held(r, why) {
  assert.equal(r.status, 429, why);
  assert.equal(r.data.error, 'too-many', why);
  assert.ok(Number(r.headers.get('retry-after')) > 0, why);
  assert.equal(setCookie(r), undefined, why);
}

before(openDatabase);
after(closeDatabase);

test('68. X-Forwarded-For is ignored, unless the server is told that a proxy sets it', async t => {
  let clock = Date.now();
  const now = () => clock, later = () => { clock += 4 * QUARTER + 1; }, via = (s, url, who, address) => s.send('POST', url, { body: who, headers: address && { 'X-Forwarded-For': address } });
  /** The three limits that go by address: how many get through, and a request that shows whether it is full. */
  const limits = [
    ['new accounts', JOINS, 201, (s, address) => via(s, REGISTER, { ...stranger(), password: 'mat-khau-tot' }, address)],
    ['wrong passwords for one name', TRIES, 401, (s, address) => via(s, LOGIN, { ...MINH, password: 'mat-khau-sai' }, address)],
    ['wrong passwords for all names', GUESSES, 401, (s, address) => via(s, LOGIN, stranger(), address)],
  ];
  for (const [what, most, fine, ask] of limits) {
    for (const s of [await serve(t, { now }), await serve(t, { now, proxy: false })]) {
      assert.deepEqual(tally(await times(most, n => ask(s, `10.0.0.${n}`))), { [fine]: most });
      held(await ask(s, '10.0.1.1'), `${what}: an invented address does not help`);
      held(await ask(s), what);
    }
    const s = await serve(t, { now, proxy: true });
    // The proxy adds the address it sees at the end. Everything before that is what the player sent along.
    assert.deepEqual(tally(await times(most, n => ask(s, [`10.0.0.${n}, 20.0.0.1`, `20.0.0.2,20.0.0.1`, `10.0.0.${n}, 10.0.1.${n} ,  20.0.0.1 `][n % 3]))), { [fine]: most });
    held(await ask(s, '20.0.0.1'), what);
    held(await ask(s, '20.0.0.2, 20.0.0.1'), `${what}: an invented address does not help`);
    assert.equal((await ask(s, '20.0.0.1, 20.0.0.2')).status, fine, `${what}: another address is not held up`);
    assert.equal((await ask(s)).status, fine, `${what}: without the header it is the address of the connection`);
    later();
    assert.equal((await ask(s, '20.0.0.1')).status, fine);
  }
  const s = await serve(t, { now, proxy: true }), local = who => s.postFrom('127.0.0.2', LOGIN, who);
  await s.post(REGISTER, MINH);
  assert.deepEqual(tally(await times(GUESSES, () => s.post(LOGIN, stranger()))), { 401: GUESSES });
  held(await s.post(LOGIN, MINH), 'no header: the connection counts');
  assert.equal(await local(MINH), 200, 'and another connection is another address');
});
test('104. fifty wrong sign-ins in a quarter of an hour from one address, each for another name, then it has to wait', async t => {
  const start = Date.now(), STEP = 5e4, AT_ONCE = 5; // five every fifty seconds
  let clock = start;
  const s = await serve(t, { now: () => clock });
  await s.post(REGISTER, MINH);
  for (let n = 0; n < GUESSES; n += AT_ONCE) {
    assert.deepEqual(tally(await times(AT_ONCE, () => s.post(LOGIN, stranger()))), { 401: AT_ONCE }, `after ${n}`);
    clock += STEP;
  }
  const right = await s.post(LOGIN, MINH);
  held(right, 'even with the right password');
  assert.equal(Number(right.headers.get('retry-after')), (QUARTER - GUESSES / AT_ONCE * STEP) / 1000);
  held(await s.post(LOGIN, stranger()), 'a name that was not tried yet');
  assert.equal(await s.postFrom('127.0.0.2', LOGIN, MINH), 200, 'another address is not held up');
  assert.deepEqual(tally(await times(TRIES + 5, () => s.post(LOGIN, MINH))), { 429: TRIES + 5 }, 'nor does it count for the name how often its owner tries in vain');
  clock = start + QUARTER - 1;
  held(await s.post(LOGIN, MINH), 'the quarter is not over yet');
  clock = start + QUARTER + 1;
  assert.equal((await s.post(LOGIN, MINH)).status, 200, 'after a quarter of an hour it goes on');
  assert.deepEqual(tally(await times(GUESSES + 30, () => s.post(LOGIN, stranger()))), { 401: GUESSES, 429: 30 }, 'and all at the same moment count too');
  held(await s.post(LOGIN, MINH));
});
test('105. right sign-ins of many people behind one address do not count', async t => {
  let clock = Date.now();
  const s = await serve(t, { now: () => clock }), people = Array.from({ length: 8 }, (_, n) => ({ username: `ban${n}cung`, password: `mat-khau-${n}` }));
  for (const who of people) assert.equal((await s.post(REGISTER, who)).status, 201);
  for (let round = 0; round < 2; round++) for (let n = 0; n < 4; n++) assert.deepEqual(tally(await Promise.all(people.map(who => s.post(LOGIN, who)))), { 200: people.length }); // 64, eight at the same moment
  assert.deepEqual(tally(await times(GUESSES - 1, () => s.post(LOGIN, stranger()))), { 401: GUESSES - 1 }, 'every wrong try is still left');
  for (let n = 0; n < 2; n++) for (const who of people) assert.equal((await s.post(LOGIN, who)).status, 200, 'with one try left as well');
  assert.equal((await s.post(LOGIN, stranger())).status, 401, 'the last one');
  held(await s.post(LOGIN, stranger()));
});
test('106. signing in to an account of their own gives somebody who guesses no new tries', async t => {
  const s = await serve(t), own = LAN, victim = { ...MINH, password: 'mat-khau-sai' };
  await s.post(REGISTER, MINH); await s.post(REGISTER, own);
  // Five wrong, one right, and so on.
  for (let wrong = 0; wrong < GUESSES; wrong += 5) {
    assert.deepEqual(tally(await times(5, n => s.post(LOGIN, n ? stranger() : victim))), { 401: 5 }, `after ${wrong}`);
    if (wrong + 5 < GUESSES) assert.equal((await s.post(LOGIN, own)).status, 200, `the own account after ${wrong + 5}`);
  }
  held(await s.post(LOGIN, stranger()), 'fifty wrong tries, whatever was in between');
  held(await s.post(LOGIN, own), 'their own account has to wait too');
  // All at the same moment, and as often as it takes.
  const again = await serve(t, { keep: true });
  let refused = 0, got = 0;
  for (let round = 0; round < 12; round++) {
    const mixed = await times(24, n => again.post(LOGIN, n % 2 ? own : stranger()));
    for (const [n, r] of mixed.entries()) if (n % 2) assert.ok([200, 429].includes(r.status)); else if (r.status === 401) got++; else refused++;
  }
  assert.ok(refused > 0);
  assert.ok(got <= GUESSES, `${got} guesses`);
  while (got < GUESSES) { assert.equal((await again.post(LOGIN, stranger())).status, 401, `only ${got} guesses, and a right one took more off than its own`); got++; }
  held(await again.post(LOGIN, stranger()));
});
test('128. an IPv6 address counts by its first 64 bits: the rest is free to choose for whoever has it', async t => {
  let clock = Date.now();
  const s = await serve(t, { proxy: true, now: () => clock }), from = (address, url, who) => s.send('POST', url, { body: who, headers: { 'X-Forwarded-For': address } }), wrong = { ...MINH, password: 'mat-khau-sai' };
  for (const [same, others] of [
    [['2001:db8:1:2::1', '2001:db8:1:2::ffff', '2001:0db8:0001:0002:0000:0000:0000:0003', '2001:DB8:1:2:3:4:5:6', '2001:db8:1:2:abcd::', '2001:db8:1:2:3::4', '2001:db8:1:2:3:4:10.0.0.1'], ['2001:db8:1:3::1', '2001:db8:1::2', '2001:db8::1:2:0:1', '2001:db8:1:20::1', '2001:db8:1:2']],
    [['2001:db8::1', '2001:db8:0:0:9::', '2001:db8:0:0:1:2:3:4', '2001:db8::1:2:3:4', '2001:db8:0::7'], ['2001:db8:0:1::1', '2001:db8:0:1:1:2:3:4', '2001:db8:1::', '::2001:db8:0:0:1']],
    [['::1', '::2', '0:0:0:0:1::', '::1:2:3:4', '::'], ['1::', '0:0:0:1::', '::1:0:0:0:0']],
    [['fe80::1%eth0', 'fe80::2%eth1', 'fe80::3'], ['fe81::1']],
    [['10.1.2.3', '::ffff:10.1.2.3', '::FFFF:10.1.2.3', '::ffff:a01:203', '0:0:0:0:0:ffff:10.1.2.3', '0000:0000:0000:0000:0000:ffff:0a01:0203'], ['10.1.2.4', '::ffff:10.1.2.4', '::ffff:10.1.3.3', '::ffff:0:10.1.2.3', '::10.1.2.3']],
  ]) {
    assert.deepEqual(tally(await times(TRIES, n => from(same[n % same.length], LOGIN, wrong))), { 401: TRIES }, same[0]);
    for (const address of same) held(await from(address, LOGIN, wrong), `${address} is ${same[0]}`);
    for (const address of others) assert.equal((await from(address, LOGIN, wrong)).status, 401, `${address} is not ${same[0]}`);
    clock += QUARTER + 1;
  }
  assert.deepEqual(tally(await times(JOINS, n => from(`2001:db8:5:6::${n + 1}`, REGISTER, { ...stranger(), password: 'mat-khau-tot' }))), { 201: JOINS });
  held(await from('2001:db8:5:6:7::', REGISTER, { ...stranger(), password: 'mat-khau-tot' }), 'new accounts');
  assert.deepEqual(tally(await times(GUESSES, n => from(`2001:db8:5:7::${n + 1}`, LOGIN, stranger()))), { 401: GUESSES });
  held(await from('2001:db8:5:7:8::', LOGIN, stranger()), 'wrong passwords for all names');
});
