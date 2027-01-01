// The match a manager is in the middle of: it waits in the account until it is over.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict');
const { openDatabase, closeDatabase, serve, rows, session } = require('./helper');
before(openDatabase);
after(closeDatabase);
async function join(s, username) {
  const cookie = session(await s.post('/api/register', { username, password: 'mat-khau-tot' })), url = `/api/live?user=${username}`;
  return { cookie, url, put: live => s.post(url, { live }, cookie), get: async () => (await s.get(url, cookie)).data.live };
}
const match = (min, mark = 'abc|2026|4', more = {}) => ({ at: 5, mark, half: null, X: { ticks: min, h: { name: 'Hà Nội' }, ...more } });

test('live: a match is kept as it was sent, for its owner only, until it is over', async t => {
  const s = await serve(t), minh = await join(s, 'minh123'), lan = await join(s, 'lan4567');
  assert.equal(await minh.get(), null);
  assert.equal((await minh.put(match(30))).status, 200);
  assert.deepEqual(await minh.get(), match(30));
  assert.equal(await lan.get(), null);
  assert.equal((await s.get(minh.url, lan.cookie)).status, 401);
  assert.equal((await s.post(minh.url, { live: match(1) })).status, 401);
  assert.equal((await minh.put(null)).status, 200);
  assert.equal(await minh.get(), null);
});
test('live: the further state of a match stays, another match takes its place', async t => {
  const minh = await join(await serve(t), 'minh123');
  await minh.put(match(60)); await minh.put(match(20));
  assert.equal((await minh.get()).X.ticks, 60);
  await minh.put(match(60, 'abc|2026|4', { later: 1 }));
  assert.equal((await minh.get()).X.later, 1, 'the same minute again, such as in a break');
  await minh.put(match(5, 'abc|2026|5'));
  assert.deepEqual(await minh.get(), match(5, 'abc|2026|5'));
});
test('live: what is no match is refused, and so is one that is far too big', async t => {
  const minh = await join(await serve(t), 'minh123');
  for (const live of [undefined, 5, 'x', [], {}, { mark: 'a' }, { mark: 1, X: { ticks: 3 } }, match(-1), match(401), match(1.5), match(3, 'x'.repeat(101))]) assert.equal((await minh.put(live)).status, 400, JSON.stringify(live));
  assert.equal((await minh.put(match(3, 'a', { x: 'x'.repeat(2e5) }))).status, 413);
  assert.equal(await minh.get(), null);
});
test('live: there is an end to how often it can be sent, and it goes with the account', async t => {
  const s = await serve(t), minh = await join(s, 'minh123');
  for (let n = 0; n < 60; n++) assert.equal((await minh.put(match(n))).status, 200);
  assert.equal((await minh.put(match(61))).status, 429);
  await s.post('/api/remove?user=minh123', { password: 'mat-khau-tot' }, minh.cookie);
  assert.equal((await rows('SELECT COUNT(*) AS n FROM live_matches'))[0].n, 0);
});
