// What the server remembers: shared answers, a limit on memory, and nothing that is out of date.
const { test } = require('node:test'), assert = require('node:assert/strict'), cache = require('../cache');
const later = (value, ms = 5) => new Promise(ok => setTimeout(ok, ms, value));

test('cache: requests at the same moment share one answer, and it is kept', async () => {
  let n = 0;
  const c = cache({ ttl: 1000 }), ask = () => c.get('a', () => later(++n));
  assert.deepEqual(await Promise.all([ask(), ask(), ask()]), [1, 1, 1]);
  assert.equal(await ask(), 1);
  assert.deepEqual([c.stats().misses, c.stats().shared, c.stats().hits], [1, 2, 1]);
});
test('cache: what is too old is fetched anew, and for a while the old answer is given meanwhile', async () => {
  let t = 0, n = 0;
  const c = cache({ ttl: 100, stale: 50, now: () => t }), ask = () => c.get('a', async () => ++n);
  assert.equal(await ask(), 1);
  t = 120; assert.equal(await ask(), 1); await later();
  assert.equal(await ask(), 2);
  t = 500; assert.equal(await ask(), 3);
});
test('cache: what was dropped while it was on its way is not kept', async () => {
  const c = cache({ ttl: 1000 });
  for (const drop of [() => c.drop('a'), () => c.forget('x'), () => c.clear()]) {
    c.clear();
    const old = c.get('a', () => later('old'), () => ({ tags: ['x'] }));
    drop();
    assert.equal(await old, 'old');
    assert.equal(await c.get('a', async () => 'new'), 'new');
  }
});
test('cache: a tag takes away all that belongs together, and nothing else', async () => {
  const c = cache({ ttl: 1000 });
  c.put('a', 1, { tags: ['minh'] }); c.put('b', 2, { tags: ['minh', 'lan'] }); c.put('d', 3, { tags: ['lan'] });
  c.forget('minh');
  assert.deepEqual(await Promise.all(['a', 'b', 'd'].map(k => c.get(k, async () => 0))), [0, 0, 3]);
});
test('cache: a mistake is not remembered', async () => {
  const c = cache({ ttl: 1000 });
  await assert.rejects(c.get('a', async () => { throw new Error('down'); }), /down/);
  assert.equal(await c.get('a', async () => 5), 5);
});
test('cache: it never holds more than it may, and lets go of what was not used for longest', async () => {
  const c = cache({ ttl: 1000, most: 3, bytes: 100, size: v => v.length });
  for (const k of ['a', 'b', 'd']) c.put(k, 'x'.repeat(10));
  await c.get('a', async () => '');
  c.put('e', 'x'.repeat(10));
  assert.equal(await c.get('b', async () => 'gone'), 'gone');
  c.put('f', 'x'.repeat(95)); assert.ok(c.stats().bytes <= 100);
  c.put('g', 'x'.repeat(101)); assert.equal(await c.get('g', async () => 'too big'), 'too big');
});
test('cache: `until` ends it sooner', async () => {
  let t = 0;
  const c = cache({ ttl: 1000, stale: 1000, now: () => t });
  c.put('a', 1, { until: 10 }); t = 11;
  assert.equal(await c.get('a', async () => 2), 2);
});
