// Part 3: the career on the server, GET and PUT /api/save. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), http = require('http'), zlib = require('zlib');
const { openDatabase, closeDatabase, rows, serve, session } = require('./helper');
const REGISTER = '/api/register', LOGIN = '/api/login', LOGOUT = '/api/logout', ME = '/api/me', SAVE = '/api/save';
const MINH = { username: 'minh123', password: 'mat-khau-tot' }, LAN = { username: 'lan456', password: 'mat-khau-khac' };
const GZIP = 'application/gzip', PLAIN = 'application/json', MB = 2 ** 20, DAY = 86400;
/** A small career. Its spaces, the 1.50 and the two ways to write a letter are there on purpose: reading it and writing it again as JSON would change them. */
const career = (day = 1) => `{ "v": 1,  "day": ${day}, "clubs": [{"id":0,"n":"Nguy\\u1ec5n FC"}], "players": [{"i":0,"n":"Đặng Văn Lâm ⚽","r":1.50}] }\n`;
const zip = zlib.gzipSync, unzip = data => zlib.gunzipSync(data).toString('utf8');

/** Somebody who has just joined, or signed in on one more device, with the two requests this file is about. */
async function player(s, who = MINH, url = REGISTER) {
  const cookie = session(await s.post(url, who)), mine = `${SAVE}?user=${who.username}`;
  return {
    cookie,
    load: () => s.get(mine, cookie),
    /** Text goes gzipped unless `type` says otherwise, bytes go as they are. */
    write: (version, body, type = GZIP) => s.send('PUT', `${mine}&version=${version}`, { cookie, type, body: type === GZIP && typeof body === 'string' ? zip(body) : body }),
  };
}
const stored = () => rows('SELECT u.username, s.data, s.version, s.updated_at FROM saves s JOIN users u ON u.id = s.user_id ORDER BY u.id');
/** As if every career had been stored an hour earlier, so that a new time shows. */
const age = () => rows('UPDATE saves SET updated_at = updated_at - INTERVAL 1 HOUR');
const recent = at => Math.abs(Date.now() - at) < 1e4;
function written(r, version) {
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(r.data, { version });
}
function refused(r, status, code, why) {
  assert.equal(r.status, status, why);
  assert.equal(r.data?.error, code, why);
}
const uncached = r => assert.equal(r.headers.get('cache-control'), 'no-store');

before(openDatabase);
after(closeDatabase);

test('43. there is nothing to load before the first save', async t => {
  const minh = await player(await serve(t)), r = await minh.load();
  refused(r, 404, 'no-save');
  uncached(r);
});
test('44. the first save, with version 0, becomes version 1 and is gzipped in the database', async t => {
  const s = await serve(t);
  for (const [who, type] of [[MINH, GZIP], [LAN, PLAIN]]) written(await (await player(s, who)).write(0, career(), type), 1);
  const all = await stored();
  assert.deepEqual(all.map(c => [c.username, c.version]), [['minh123', 1], ['lan456', 1]]);
  for (const { data } of all) {
    assert.deepEqual([...data.subarray(0, 2)], [0x1f, 0x8b]);
    assert.equal(unzip(data), career());
  }
});
test('45. what is loaded is what was saved, letter by letter, with its version and time', async t => {
  const s = await serve(t);
  for (const [who, type] of [[MINH, GZIP], [LAN, PLAIN]]) {
    const p = await player(s, who);
    written(await p.write(0, career(), type), 1);
    for (let visit = 0; visit < 2; visit++) {
      const r = await p.load();
      assert.equal(r.status, 200);
      assert.equal(r.text, career());
      assert.match(r.headers.get('content-type'), /^application\/json/);
      assert.equal(r.headers.get('content-encoding'), 'gzip');
      assert.equal(r.headers.get('x-save-version'), '1');
      assert.match(r.headers.get('x-save-at'), /^\d{13}$/);
      assert.ok(recent(Number(r.headers.get('x-save-at'))), `${r.headers.get('x-save-at')}, and it is ${Date.now()}`);
      uncached(r);
    }
  }
});
test('46. every next save adds one to the version and has a new time', async t => {
  const p = await player(await serve(t));
  written(await p.write(0, career()), 1);
  for (const version of [1, 2, 3]) {
    await age();
    const was = Number((await p.load()).headers.get('x-save-at'));
    assert.ok(!recent(was));
    const r = await p.write(version, career(version + 1), version % 2 ? GZIP : PLAIN);
    written(r, version + 1);
    uncached(r);
    const now = await p.load(), at = Number(now.headers.get('x-save-at'));
    assert.equal(now.text, career(version + 1));
    assert.equal(now.headers.get('x-save-version'), String(version + 1));
    assert.ok(at > was && recent(at));
  }
  assert.equal((await stored()).length, 1);
});
test('47. a save over a version that is not the present one is refused and changes nothing', async t => {
  const s = await serve(t), minh = await player(s), lan = await player(s, LAN);
  written(await minh.write(0, career(1)), 1);
  written(await minh.write(1, career(2)), 2);
  await age();
  const was = await stored(), at = Number((await minh.load()).headers.get('x-save-at'));
  for (const version of [1, 3, 99]) {
    const r = await minh.write(version, career(3));
    refused(r, 409, 'moved-on', `version ${version}`);
    assert.deepEqual(r.data.save, { version: 2, at });
    uncached(r);
  }
  const none = await lan.write(1, career(3)); // there is nothing to replace
  refused(none, 409, 'moved-on');
  assert.equal(none.data.save, null);
  assert.deepEqual(await stored(), was);
});
test('48. of two devices that save over the same version, one wins', async t => {
  const s = await serve(t), devices = [await player(s), await player(s, MINH, LOGIN)];
  for (let version = 0; version < 12; version++) { // again and again, the first save included: one lucky round proves nothing
    const texts = devices.map((d, n) => career(version * 2 + n)), both = await Promise.all(devices.map((d, n) => d.write(version, texts[n])));
    assert.deepEqual(both.map(r => r.status).sort(), [200, 409], `over version ${version}`);
    const won = both.findIndex(r => r.status === 200), lost = both[1 - won], now = await devices[1 - won].load();
    written(both[won], version + 1);
    assert.equal(now.text, texts[won]);
    assert.equal(now.headers.get('x-save-version'), String(version + 1));
    refused(lost, 409, 'moved-on');
    assert.deepEqual(lost.data.save, { version: version + 1, at: Number(now.headers.get('x-save-at')) });
  }
});
test('49. version 0 is refused when there is a career already', async t => {
  const p = await player(await serve(t));
  written(await p.write(0, career(1)), 1);
  await age();
  const was = await stored(), r = await p.write(0, career(2));
  refused(r, 409, 'moved-on');
  assert.deepEqual(r.data.save, { version: 1, at: Number((await p.load()).headers.get('x-save-at')) });
  assert.deepEqual(await stored(), was);
});
test('50. without a session, or after it is over, nothing is loaded or saved', async t => {
  const s = await serve(t), p = await player(s), gone = await player(s, MINH, LOGIN);
  written(await p.write(0, career()), 1);
  assert.equal((await s.post(LOGOUT, undefined, gone.cookie)).status, 200);
  const was = await stored(), url = `${SAVE}?user=minh123`;
  async function locked(cookie, why) {
    const r = await s.get(url, cookie);
    refused(r, 401, 'session', why);
    assert.ok(!r.text.includes('clubs') && !r.headers.has('x-save-version'), why);
    uncached(r);
    for (const version of [0, 1]) refused(await s.send('PUT', `${url}&version=${version}`, { cookie, type: GZIP, body: zip(career(2)) }), 401, 'session', why);
    // Who it is comes first, whatever else is wrong, and before the body is read.
    for (const [version, body] of [['x', career()], [1, 'broken'], [1, Buffer.alloc(6 * MB + 1, 32)], [1, Buffer.alloc(5 * MB, 32)]]) refused(await s.send('PUT', `${url}&version=${version}`, { cookie, body }), 401, 'session', why);
    assert.equal(await unfinished(s.base + url + '&version=1', cookie), 401, why);
  }
  await locked(undefined, 'no cookie');
  await locked('iam_token=khong-phai-token', 'an invented cookie');
  await locked(gone.cookie, 'signed out');
  assert.equal((await p.load()).status, 200);
  await rows('UPDATE sessions SET created_at = created_at - INTERVAL ? SECOND, expires_at = expires_at - INTERVAL ? SECOND', Array(2).fill(90 * DAY + 1));
  await locked(p.cookie, 'after 90 days');
  assert.deepEqual(await stored(), was);
});
/** The status of a save that announces more than it sends: whoever waits for the rest never answers. */
const unfinished = (url, cookie) => new Promise((ok, no) => {
  const q = http.request(url, { method: 'PUT', timeout: 3000, headers: { 'Content-Type': PLAIN, 'Content-Length': 1000, ...(cookie && { Cookie: cookie }) } }, r => { ok(r.statusCode); q.destroy(); });
  q.on('timeout', () => q.destroy(new Error('no answer before the whole body is there'))).on('error', no).write('{');
});
test('51. a page that shows another account than the cookie cannot load or save', async t => {
  const s = await serve(t), minh = await player(s), lan = await player(s, LAN);
  written(await minh.write(0, career(1)), 1);
  const compare = async () => {
    const was = await stored();
    for (const [query, { cookie }] of [['user=lan456', minh], ['user=minh123', lan], ['user=khongco1', minh], ['user=', minh], ['', minh]]) {
      const r = await s.get(`${SAVE}?${query}`, cookie);
      refused(r, 401, 'session', `load ${query}`);
      assert.ok(!r.text.includes('clubs'));
      for (const version of [0, 1]) refused(await s.send('PUT', `${SAVE}?${query}&version=${version}`, { cookie, type: GZIP, body: zip(career(9)) }), 401, 'session', `save ${query}`);
    }
    assert.deepEqual(await stored(), was);
  };
  await compare(); // Lan has no career yet
  written(await lan.write(0, career(2)), 1);
  await compare();
});
test('52. two accounts neither see nor change the career of each other', async t => {
  const s = await serve(t), minh = await player(s), lan = await player(s, LAN);
  written(await minh.write(0, career(1)), 1);
  refused(await lan.load(), 404, 'no-save');
  refused(await lan.write(1, career(2)), 409, 'moved-on', 'the version of somebody else is no version of hers');
  written(await lan.write(0, career(2)), 1);
  written(await lan.write(1, career(3)), 2);
  for (const [p, text, version] of [[minh, career(1), '1'], [lan, career(3), '2']]) {
    const r = await p.load();
    assert.equal(r.text, text);
    assert.equal(r.headers.get('x-save-version'), version);
  }
  written(await minh.write(1, career(4)), 2);
  assert.equal((await lan.load()).text, career(3));
});
test('53. what is no career, broken JSON, broken gzip and a bad version are refused', async t => {
  const s = await serve(t), minh = await player(s), lan = await player(s, LAN), good = { v: 1, clubs: [], players: [] }, zipped = zip(career(2));
  written(await minh.write(0, career(1)), 1);
  const was = await stored(), spoilt = Buffer.from(zipped);
  spoilt[spoilt.length - 6] ^= 1; // the checksum at the end no longer fits
  const garbled = Buffer.from(career());
  garbled[garbled.indexOf('⚽')] = 0xff; // JSON, but one letter in it is none: it could not come back as it was sent
  const texts = ['', '{', career().slice(0, -3), career() + '}', 'null', '1', '"career"', '[]', '{}', ...[{ v: 2 }, { v: '1' }, { v: undefined }, { clubs: undefined }, { clubs: {} }, { clubs: null }, { players: undefined }, { players: 'all' }].map(o => JSON.stringify({ ...good, ...o })), JSON.stringify([good]), JSON.stringify({ game: 'gaffer', world: good }), '\ufeff' + career()];
  const bodies = [...texts.flatMap(x => [[x, PLAIN], [x, GZIP]]), [Buffer.from(career()), GZIP], [Buffer.alloc(0), GZIP], [zipped.subarray(0, 20), GZIP], [zipped.subarray(0, -9), GZIP], [spoilt, GZIP], [zipped, PLAIN], [garbled, PLAIN], [zip(garbled), GZIP], [career(), 'text/plain']];
  for (const [p, version] of [[minh, 1], [lan, 0]]) for (const [body, type] of bodies) refused(await p.write(version, body, type), 400, 'save', `${type}: ${body}`);
  for (const version of ['', '-1', '1.0', '1.5', '1e0', '0x1', 'one', '%201', '1%20', '99999999999999999999', 'null']) refused(await minh.write(version, career(2)), 400, 'version', `version ${version}`);
  refused(await s.send('PUT', `${SAVE}?user=minh123`, { cookie: minh.cookie, body: career(2) }), 400, 'version', 'no version');
  assert.deepEqual(await stored(), was);
  written(await minh.write(1, career(2)), 2); // and the server goes on
});
test('54. more than 6 MB sent, or 12 MB once unpacked, is refused', async t => {
  const s = await serve(t), p = await player(s), sized = bytes => { const [a, b] = ['{"v":1,"clubs":[],"players":[],"more":"', '"}']; return a + 'x'.repeat(bytes - a.length - b.length) + b; };
  written(await p.write(0, career()), 1);
  const was = await stored();
  for (const type of [PLAIN, GZIP]) refused(await p.write(1, Buffer.from(sized(6 * MB + 1)), type), 413, 'too-big', type);
  const unannounced = await fetch(`${s.base}${SAVE}?user=minh123&version=1`, { method: 'PUT', headers: { 'Content-Type': PLAIN, Cookie: p.cookie }, body: new Blob([sized(6 * MB + 1)]).stream(), duplex: 'half' });
  assert.equal(unannounced.status, 413, 'without a Content-Length');
  const over = zip(sized(12 * MB + 1));
  assert.ok(over.length < MB);
  refused(await p.write(1, over), 400, 'save');
  // 600 MB in a small parcel. Whoever unpacks it all before measuring holds that much in memory.
  const bomb = Buffer.concat(Array(600).fill(zip(Buffer.alloc(MB)))), held = () => process.memoryUsage().arrayBuffers, start = held();
  assert.ok(bomb.length < MB);
  let most = 0;
  const watch = setInterval(() => { most = Math.max(most, held() - start); }, 1), r = await p.write(1, bomb).finally(() => clearInterval(watch));
  refused(r, 400, 'save');
  assert.ok(most < 200 * MB, `${Math.round(most / MB)} MB in memory`);
  assert.deepEqual(await stored(), was);
  written(await p.write(1, sized(6 * MB), PLAIN), 2); // exactly as much as is allowed
  written(await p.write(2, sized(12 * MB)), 3);
  assert.equal((await p.load()).text.length, 12 * MB);
});
test('55. a career of 3.4 MB, the most the game makes, comes back whole', async t => {
  const p = await player(await serve(t)), text = longCareer(3.4e6);
  assert.ok(text.length >= 3.4e6 && text.length < 3.41e6, `${text.length} bytes`);
  for (const [version, type] of [GZIP, PLAIN].entries()) {
    const sent = text.replace('"day":0', `"day":${version + 1}`);
    assert.ok(sent !== text);
    written(await p.write(version, sent, type), version + 1);
    const r = await p.load();
    assert.equal(r.status, 200);
    assert.ok(r.text === sent, `${type}: ${r.text.length} letters of ${sent.length}`); // not assert.equal: it would print all of it
    assert.ok(unzip((await stored())[0].data) === sent);
  }
});
/** A career of so many bytes in the shape of the game's own: hundreds of clubs, thousands of players with their seasons, letters escaped as `pack` in save.js does. */
function longCareer(bytes) {
  let seed = 7;
  const n = most => (seed = seed * 48271 % 2147483647) % most, list = (length, f) => Array.from({ length }, (_, i) => f(i));
  const name = () => ['Đặng', 'Müller', 'Nguyễn', 'García', 'Smith', 'Søren'][n(6)] + ' ' + list(4 + n(6), () => String.fromCharCode(97 + n(26))).join('');
  const club = id => ({ id, n: `${name()} FC`, budget: n(2e8), rep: n(1000) / 10, tac: { f: '4-3-3', xi: list(11, () => n(3000)) } });
  const person = i => ({ i, n: name(), age: 17 + n(20), pos: 'CM', c: n(98), v: n(9e7), a: list(8, () => 40 + n(55)), st: list(4, () => n(300)), past: list(n(12), y => ({ s: 2026 + y, c: n(98), st: list(4, () => n(400)) })) });
  const pack = o => JSON.stringify(o).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  const w = { v: 1, season: 2026, day: 0, me: 0, clubs: list(98, club), players: [] };
  for (let size = pack(w).length; size < bytes; size += pack(w.players.at(-1)).length + 1) w.players.push(person(w.players.length));
  return pack(w);
}
test('56. joining, signing in and /api/me tell which career there is', async t => {
  const s = await serve(t), joined = await s.post(REGISTER, MINH), minh = await player(s, MINH, LOGIN), lan = await player(s, LAN);
  const told = async save => {
    for (const r of [await s.post(LOGIN, MINH), await s.get(ME, minh.cookie)]) {
      assert.equal(r.status, 200);
      assert.equal(r.data.user.username, 'minh123');
      assert.deepEqual(r.data.save, save);
      uncached(r);
    }
  };
  assert.equal(joined.status, 201);
  assert.equal(joined.data.save, null);
  uncached(joined);
  await told(null);
  for (const version of [0, 1]) {
    written(await minh.write(version, career(version)), version + 1);
    const at = Number((await minh.load()).headers.get('x-save-at'));
    assert.ok(recent(at));
    await told({ version: version + 1, at });
    await age();
    await told({ version: version + 1, at: at - 36e5 });
  }
  assert.equal((await s.get(ME, lan.cookie)).data.save, null, 'only her own');
  assert.equal((await s.get(ME)).data.save, null, 'nobody is signed in');
});
/** How long everybody else had to wait at most while this went on, in milliseconds. The server runs in this process. */
async function heldUp(work) {
  let last = performance.now(), most = 0;
  const look = () => { const now = performance.now(); most = Math.max(most, now - last); last = now; }, watch = setInterval(look, 5), r = await work();
  look();
  clearInterval(watch);
  return [r, most];
}
test('127. a small parcel that unpacks to millions of brackets or names does not hold up the server', async t => {
  const PATIENCE = 500, DEEPEST = 100, MOST = 750000, s = await serve(t), p = await player(s), holds = inner => `{"v":1,"clubs":[],"players":[],"more":${inner}}`, fill = (unit, n) => Array(n).fill(unit).join(',');
  let version = 0;
  const names = Array.from({ length: 1.2e6 }, (_, i) => `"${i.toString(36)}":0`).join(',');
  for (const [what, inner, fine] of [
    ['arrays in arrays', '['.repeat(5e6) + ']'.repeat(5e6)], ['objects in objects', '{"a":'.repeat(2e6) + '0' + '}'.repeat(2e6)], ['only the beginning of it', '['.repeat(1.2e7)],
    ['empty arrays', `[${fill('[]', 4e6)}]`], ['empty objects', `[${fill('{}', 4e6)}]`], ['small objects', `[${fill('{"a":1}', 15e5)}]`],
    ['names that are all different', `{${names}}`, true], ['texts that are all different', `[${names.replaceAll(':0', '')}]`, true], ['numbers', `[${fill('1', 6e6)}]`, true], ['numbers with a space', `[${fill('1 ', 4e6)}]`, true],
  ]) {
    const body = zip(holds(inner));
    let ms = Infinity;
    for (let tries = 0; tries < 3 && ms >= PATIENCE; tries++) { // a busy computer is slow now and then, work that takes long is slow every time
      const [r, held] = await heldUp(() => p.write(version, body));
      if (fine) written(r, ++version); else refused(r, 400, 'save', what);
      ms = held;
    }
    assert.ok(ms < PATIENCE, `${what}: ${body.length} bytes held everybody up for ${Math.round(ms)} ms`);
  }
  // A real career after ten seasons is 8 deep and has 59,000 arrays and objects. The career around `more` is one deep and has three.
  const nested = n => '['.repeat(n) + ']'.repeat(n), many = n => `[${fill('{}', n - 1)}]`;
  for (const [good, bad] of [[nested(DEEPEST - 1), nested(DEEPEST)], [many(MOST - 3), many(MOST - 2)], [`[${fill(nested(DEEPEST - 2), 1000)}]`, `[${fill(nested(DEEPEST - 1), 1000)}]`]]) { written(await p.write(version, holds(good)), ++version); refused(await p.write(version, holds(bad)), 400, 'save'); }
  written(await p.write(version, holds(`"${'[{\\"\\\\'.repeat(1e6)}"`)), ++version); // brackets in a text are letters
});
test('127. what is JSON for the browser is JSON for the server, and nothing else', async () => {
  const { career: check } = require('../saves'), wrap = x => `{"v":1,"clubs":[],"players":[],"x":${x}}`, accepted = text => check(Buffer.from(text), PLAIN).then(() => true, e => { if (e.status !== 400) throw e; return false; });
  const isCareer = text => { try { const w = JSON.parse(text); return w.v === 1 && Array.isArray(w.clubs) && Array.isArray(w.players); } catch { return false; } };
  const right = ['0', '-0', '12.50', '-1.5e-10', '1E+5', '1e999', 'true', 'false', 'null', '""', '"\\u00e9\\n\\/\\"\\\\\\b\\f\\r\\t"', '"Đặng ⚽ \u007f\u2028"', '[]', '{}', '[ ]', '{ }', ' [ 1 , [ 2 ] , { "a" : { "b" : [ ] } } ]\t\r\n', '{"":{"":0},"a":1,"a":2}', '{"v":2,"clubs":3}', '[[],[[]],{}]'];
  const wrong = ['', '01', '-', '+1', '.5', '1.', '1.e5', '1e', '1e+', '0x1', '--1', 'NaN', 'Infinity', 'True', 'tru', 'truee', 'nul', '"', '"\\', '"\\x"', '"\\u12g4"', '"\\u123"', '"\n"', '"\t"', '"\u0000"', "'a'", '[', ']', '[1', '[1,]', '[,1]', '[1,,2]', '[1 2]', '[1}', '{', '{"a"}', '{"a":}', '{"a":1,}', '{,}', '{a:1}', '{1:1}', '{"a" 1}', '{"a":1 "b":2}', '{"a":1]', '1 2', '/**/1', '\u00a01', '\u000b1', '1}', '1},"y":{"z":1'];
  for (const [list, want] of [[right, true], [wrong, false]]) for (const x of list) { assert.equal(isCareer(wrap(x)), want, x); assert.equal(await accepted(wrap(x)), want, x); }
  for (const text of [' \n{"players":[1],"clubs" : [2], "v" : 1 } ', '{"v":1,"clubs":[],"players":[]}', '{"v":10,"clubs":[],"players":[]}', '{"v":1,"clubs":[],"players":[],"v":2}', '{"v":2,"clubs":[],"players":[],"v":1}', '{"a":{"v":1,"clubs":[],"players":[]}}', '[{"v":1,"clubs":[],"players":[]}]', '{"v":1,"clubs":[]}', '{"v":1,"clubs":"[]","players":[]}', '"v"', '{"v":1,"clubs":[],"players":[]}{}']) assert.equal(await accepted(text), isCareer(text), text);
  // And whatever comes out when letters of a good one are swapped, dropped or doubled. The same ones every time.
  let seed = 7, good = 0;
  const n = most => (seed = seed * 48271 % 2147483647) % most, letters = '{}[]",:\\ue1-.0 tn', base = wrap(' { "a" : [ 1 , -2.5e+3 , "\\u00e9\\"" , true , null ] , "b" : { } } ');
  for (let i = 0; i < 6000; i++) {
    let text = base;
    for (let k = 0; k <= n(3); k++) { const at = n(text.length); text = text.slice(0, at) + ['', letters[n(letters.length)], text[at] + text[at], letters[n(letters.length)] + text[at]][n(4)] + text.slice(at + 1); }
    const want = isCareer(text);
    if (want) good++;
    assert.equal(await accepted(text), want, text);
  }
  assert.ok(good > 300 && good < 5700, `${good} good ones`);
});
test('127. ninety saves in five minutes for one account, then it has to wait', async t => {
  const MOST = 90, SPAN = 3e5, start = Date.now();
  let clock = start;
  const s = await serve(t, { now: () => clock }), minh = await player(s), lan = await player(s, LAN), phone = await player(s, MINH, LOGIN);
  for (let version = 0; version < MOST - 10; version++) { written(await (version % 2 ? phone : minh).write(version, career(version)), version + 1); clock += 2000; }
  for (let i = 0; i < 5; i++) { refused(await minh.write(1, career()), 409, 'moved-on'); refused(await minh.write(MOST - 10, 'no career'), 400, 'save'); } // what is refused was work too
  const was = await stored();
  for (const p of [minh, phone]) for (const body of [career(), Buffer.alloc(5 * MB)]) {
    const r = await p.write(MOST - 10, body);
    refused(r, 429, 'too-many');
    assert.equal(Number(r.headers.get('retry-after')), (start + SPAN - clock) / 1000);
    uncached(r);
  }
  assert.deepEqual(await stored(), was);
  assert.equal((await minh.load()).status, 200, 'loading goes on');
  written(await lan.write(0, career()), 1); // and so does everybody else
  clock = start + SPAN + 1;
  written(await minh.write(MOST - 10, career()), MOST - 9);
});
