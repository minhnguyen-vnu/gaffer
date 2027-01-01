// The thread that reads careers: it may be stopped at any moment without taking the server along.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), { thread } = require('../thread');
const data = fs.readFileSync(path.join(__dirname, '../../tests/old-career.json.gz')), pause = ms => new Promise(ok => setTimeout(ok, ms));
test('thread: it reads, says what it cannot read, and goes on after that', async t => {
  const T = thread(); t.after(() => T.end());
  assert.ok((await T.ask({ data })).seasons); await assert.rejects(T.ask({ data: Buffer.from('not packed') })); assert.ok((await T.ask({ data, team: true })).team);
});
test('thread: stopped at any moment of its work, the question is refused and the server lives', async () => {
  const from = Date.now(), T = thread(); await T.ask({ data }); T.end(); const long = Date.now() - from; await assert.rejects(T.ask({ data }), /stopped/);
  for (let i = 0; i < 24; i++) { const S = thread(), answer = S.ask({ data }).then(() => 'read', e => e.message); await pause(long * i / 20); S.end(); assert.match(await answer, /^(read|stopped)$/); }
});
