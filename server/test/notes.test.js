// Part 11: notes from players. Guests may write, not too often, and nothing in a note can do harm where it is read.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), { execFile } = require('child_process'), path = require('path'), { openDatabase, closeDatabase, serve, rows, session, NAME } = require('./helper'), { newNote } = require('../notes');
const PASSWORD = 'correct horse';
before(openDatabase);
after(closeDatabase);

test('170. what a note may be', () => {
  assert.deepEqual(newNote({ text: '  Nút bị che\r\n\r\n\r\n\r\nở trang Đội hình  ', about: 'squad 390x664 vi' }), { text: 'Nút bị che\n\nở trang Đội hình', about: 'squad 390x664 vi' });
  assert.equal(newNote({ text: 'red \u001b[31mletters\u0007 \u202Eback' }).text, 'red [31mletters back');
  assert.equal(newNote({ text: 'five!', about: 'x'.repeat(500) }).about.length, 120);
  assert.equal([...newNote({ text: '⚽'.repeat(1000) }).text].length, 1000);
  for (const bad of [{}, { text: 5 }, { text: 'four' }, { text: ' \n\n x \n ' }, { text: 'x'.repeat(1001) }, { text: 'long enough', about: 7 }, { text: ['long enough'] }]) assert.throws(() => newNote(bad), JSON.stringify(bad).slice(0, 60));
});
test('171. a guest and a player write, and the notes can be read on the server', async t => {
  const s = await serve(t), cookie = session(await s.post('/api/register', { username: 'manager1', password: PASSWORD }));
  assert.equal((await s.post('/api/note', { text: 'Một góp ý của khách', about: 'home 320x568 vi' })).status, 201);
  assert.equal((await s.post('/api/note', { text: "'); DROP TABLE notes; --" }, cookie)).status, 201);
  assert.equal((await s.post('/api/note', { text: 'no' })).status, 400);
  assert.deepEqual((await rows('SELECT n.text, n.about, u.username FROM notes n LEFT JOIN users u ON u.id = n.user_id ORDER BY n.id')).map(r => ({ ...r })), [{ text: 'Một góp ý của khách', about: 'home 320x568 vi', username: null }, { text: "'); DROP TABLE notes; --", about: '', username: 'manager1' }]);
  const out = await new Promise(ok => execFile(process.execPath, [path.join(__dirname, '../notes.js')], { env: { ...process.env, DB_NAME: NAME } }, (e, text) => ok(text)));
  assert.match(out, /a guest {2}home 320x568 vi\nMột góp ý của khách\n[^]*manager1 {2}\n'\); DROP TABLE notes; --/);
  assert.equal((await s.post('/api/remove?user=manager1', { password: PASSWORD }, cookie)).status, 200);
  assert.equal((await rows('SELECT * FROM notes')).length, 1);
});
test('172. five an hour from one address, and what was refused does not count', async t => {
  let clock = 0;
  const s = await serve(t, { now: () => clock }), send = async text => (await s.post('/api/note', { text })).status;
  for (let i = 0; i < 9; i++) assert.equal(await send('no'), 400);
  for (let i = 0; i < 5; i++) assert.equal(await send(`note ${i}`), 201);
  assert.equal(await send('one more'), 429);
  clock += 36e5;
  assert.equal(await send('one more'), 201);
});
