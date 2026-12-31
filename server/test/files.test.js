// Part 4: the server hands out the game and nothing else. The numbers are those of the agreed list.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path'), zlib = require('zlib');
const { openDatabase, closeDatabase, serve } = require('./helper');
const ROOT = path.join(__dirname, '../..'), read = name => fs.readFileSync(path.join(ROOT, name)), PAGE = read('index.html');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const unpack = r => r.headers['content-encoding'] === 'br' ? zlib.brotliDecompressSync(r.body) : zlib.gunzipSync(r.body);
const BROWSER = { 'Accept-Encoding': 'gzip, deflate, br, zstd' };
const same = (r, bytes, why) => assert.ok(r.body.equals(bytes), `${why}: ${r.body.length} bytes, not the ${bytes.length} of the file`); // not assert.deepEqual: it would print them all

/** A small game in a folder of its own, with everything beside it that is nobody's business. Those files all hold the word `secret`. */
function smallGame(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gaffer-test-')), write = (name, text) => { const file = path.join(root, name); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [name, text] of [['index.html', '<h1>Gaffer</h1>'], ['gaffer/ui.js', 'let ui = 1;'], ['gaffer/style.css', 'body{}'], ['js/lang.js', 'let lang = 1;']]) write(name, text);
  for (const name of ['.env', '.git/config', '.gitignore', 'CLAUDE.md', 'package.json', 'other.js', 'server/.env', 'server/app.js', 'server/schema.sql', 'server/index.html', 'server/node_modules/x/x.js', 'tests/logic.js', 'gaffer/.env', 'gaffer/.js', 'gaffer/notes.md', 'gaffer/ui.js.bak', 'gaffer/ui.js~', 'gaffer/data.json', 'gaffer/old/ui.js', 'js/words.css', 'js/.lang.js.swp']) write(name, 'secret');
  fs.mkdirSync(path.join(root, 'gaffer/folder.js'));
  return { root, write, file: name => path.join(root, name) };
}
/** The files a small game does hand out: without this, a server that hands out nothing would pass for a safe one. */
async function handsOutTheGame({ raw }) {
  for (const [url, text] of [['/', '<h1>Gaffer</h1>'], ['/gaffer/ui.js', 'let ui = 1;'], ['/gaffer/style.css', 'body{}'], ['/js/lang.js', 'let lang = 1;']]) {
    const r = await raw(url);
    assert.equal(r.status, 200, url);
    assert.equal(r.body.toString(), text);
  }
}
async function nothingThere({ raw }, urls, methods = ['GET', 'HEAD', 'POST']) {
  for (const url of urls) for (const method of methods) {
    const r = await raw(url, { method });
    assert.equal(r.status, 404, `${method} ${url}`);
    assert.ok(!r.body.includes('secret') && !/[a-z]:\\|gaffer-test/i.test(r.body), `${url} tells: ${r.body}`);
  }
}

const VERSIONS = /\?v=[\w-]{12}(?=")/g;
before(openDatabase);
after(closeDatabase);

test('57. / and /index.html are the page of the game', async t => {
  const { raw } = await serve(t);
  for (const url of ['/', '/index.html', '/?from=mail', '/index.html?v=2']) {
    const r = await raw(url);
    assert.equal(r.status, 200, url);
    assert.equal(r.headers['content-type'], TYPES['.html']);
    assert.equal(r.body.toString().replace(VERSIONS, ''), PAGE.toString(), url);
  }
});
test('57b. the page names every file with its version; that address is good for a year, and a new version has a new one', async t => {
  const game = smallGame(t); game.write('index.html', '<link rel="stylesheet" href="gaffer/style.css"><script src="gaffer/ui.js"></script><script src="gaffer/gone.js"></script>');
  const { raw } = await serve(t, { root: game.root }), named = async () => { const p = (await raw('/')).body.toString(); return Object.fromEntries([...p.matchAll(/(?:src|href)="((?:gaffer|js|icons)\/[a-z0-9-]+\.[a-z]+)\?v=([\w-]+)"/g)].map(m => [m[1], m[2]])); };
  const was = await named(), name = 'gaffer/ui.js', tag = (await raw('/')).headers.etag;
  assert.ok(was[name] && was['gaffer/style.css'], JSON.stringify(was));
  const r = await raw(`/${name}?v=${was[name]}`);
  assert.equal(r.status, 200); assert.equal(r.headers['cache-control'], 'public, max-age=31536000, immutable');
  assert.equal((await raw(`/${name}?v=older`)).headers['cache-control'], 'no-cache');
  assert.equal((await raw('/')).headers['cache-control'], 'no-cache');
  game.write(name, 'window.changed = 1;');
  const now = await named();
  assert.notEqual(now[name], was[name]); assert.equal(now['gaffer/style.css'], was['gaffer/style.css']);
  assert.equal((await raw(`/${name}?v=${was[name]}`)).headers['cache-control'], 'no-cache', 'the new file must not be kept under the old version');
  assert.equal((await raw('/', { headers: { 'If-None-Match': tag } })).status, 200, 'the page is another one now');
});
test('58. every script and style the page asks for is there, and gaffer/data.js', async t => {
  const { raw } = await serve(t), asked = [...PAGE.toString().matchAll(/<(?:script src|link rel="stylesheet" href)="([^":]+)"/g)].map(m => m[1]);
  assert.ok(asked.length > 50 && asked.includes('gaffer/style.css') && asked.includes('js/lang.js') && asked.includes('gaffer/main.js'));
  for (const name of [...asked, 'gaffer/data.js']) {
    const r = await raw(`/${name}`);
    assert.equal(r.status, 200, name);
    assert.equal(r.headers['content-type'], TYPES[path.extname(name)], name);
    assert.equal(r.headers['content-length'], String(r.body.length));
    same(r, read(name), name);
  }
});
test('58b. what a phone needs to put the game on its home screen is there', async t => {
  const { raw } = await serve(t), manifest = JSON.parse(read('manifest.webmanifest')), pictures = [...PAGE.toString().matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^":]+)"/g)].map(m => m[1]), shared = /property="og:image" content="https:\/\/[^/]+\/([^"]+)"/.exec(PAGE)[1];
  assert.equal(pictures.length, 2);
  for (const name of ['manifest.webmanifest', 'sw.js', shared, ...pictures, ...manifest.icons.map(i => i.src)]) {
    const r = await raw(`/${name}`, { headers: BROWSER });
    assert.equal(r.status, 200, name);
    assert.equal(r.headers['content-type'], TYPES[path.extname(name)], name);
    same({ body: r.headers['content-encoding'] ? unpack(r) : r.body }, read(name), name);
    if (name.endsWith('.png')) assert.equal(r.headers['content-encoding'], undefined, 'a picture does not get smaller');
  }
  await nothingThere(await serve(t), ['/icons', '/icons/', '/icons/none.png', '/icons/../server/.env', '/icons/icon-192.svg', '/other.webmanifest', '/server/sw.js', '/icons/.png']);
});
test('59. what is not part of the game is not there', async t => {
  await nothingThere(await serve(t), ['/server/.env', '/.env', '/.git/config', '/CLAUDE.md', '/server/app.js', '/server/package.json', '/tests/logic.js', '/.gitignore', '/gaffer/nothing.js']);
  const game = smallGame(t), s = await serve(t, { root: game.root });
  await handsOutTheGame(s);
  const names = fs.readdirSync(game.root, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => path.relative(game.root, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).filter(f => fs.readFileSync(game.file(f), 'utf8') === 'secret');
  assert.ok(names.length > 20 && ['server/.env', '.env', '.git/config', 'CLAUDE.md', 'server/app.js'].every(f => names.includes(f)));
  await nothingThere(s, names.map(f => `/${f}`));
  await nothingThere(s, ['/server', '/server/', '/gaffer', '/gaffer/', '/js/', '/gaffer/folder.js', '/gaffer/nothing.js', '/.git/', '/Server/.env', '/SERVER/APP.JS', '/server/.env?x=/gaffer/ui.js', '/server/.env%3f.js']);
});
test('60. no way of writing .. leads out of the game', async t => {
  const s = await serve(t, { root: smallGame(t).root }), ups = ['..', '%2e%2e', '%2E%2E', '.%2e', '%2e.', '%252e%252e', '%c0%ae%c0%ae', '%u002e%u002e', '..;', '....', '..%00', '...'], slashes = ['/', '%2f', '%2F', '\\', '%5c', '%5C', '%252f', '%c0%af', '//'];
  await handsOutTheGame(s);
  for (const target of ['server/.env', 'server/app.js', '.env', 'other.js']) await nothingThere(s, ups.flatMap(up => slashes.flatMap(slash => [`/gaffer/${up}${slash}${target}`, `/js${slash}${up}${slash}${target.replace('/', slash)}`])), ['GET']);
  await nothingThere(s, ['/gaffer/../server/.env', '/gaffer/../../server/.env', '/../server/.env', '/./server/.env', '//server/.env', '/gaffer/./../server/app.js', '/gaffer/old/../../server/app.js', '/gaffer/../index.html', '/gaffer/ui.js/../../server/app.js', '/gaffer/ui.js%00/../../.env', '/gaffer/ui.js::$DATA', '/gaffer/ui.js.', '/gaffer/ui.js%20', '/server/.env%00.js', '/gaffer/%zz.js', '/%', 'http://127.0.0.1/server/.env']);
  await handsOutTheGame(s); // and the server goes on
});
test('61. a file is the same with and without gzip', async t => {
  const { raw } = await serve(t);
  for (const [url, name] of [['/', 'index.html'], ['/gaffer/style.css', 'gaffer/style.css'], ['/gaffer/data.js', 'gaffer/data.js'], ['/js/vi-gaffer-1.js', 'js/vi-gaffer-1.js']]) {
    const file = read(name);
    for (const accept of ['gzip', 'gzip, deflate, br, zstd', 'br;q=1.0, gzip;q=0.8', 'GZIP', 'deflate,gzip']) for (let visit = 0; visit < 2; visit++) {
      const r = await raw(url, { headers: { 'Accept-Encoding': accept } });
      assert.equal(r.status, 200);
      if (/br/.test(accept)) assert.match(r.headers['content-encoding'], /^(gzip|br)$/, accept); else assert.equal(r.headers['content-encoding'], 'gzip', accept);
      assert.equal(r.headers['content-length'], String(r.body.length));
      assert.ok(r.body.length < file.length / 2);
      assert.equal(unpack(r).toString().replace(VERSIONS, ''), file.toString(), `${url} with ${accept}`);
      assert.match(r.headers.vary, /^accept-encoding$/i);
    }
    for (const accept of [undefined, '', 'identity', 'br', 'gzip;q=0', 'br, gzip; q=0.0', 'notgzip']) {
      const r = await raw(url, { headers: accept === undefined ? {} : { 'Accept-Encoding': accept } });
      assert.equal(r.status, 200);
      const packed = /br/.test(accept) && r.headers['content-encoding'] === 'br'; // it is, once an earlier visitor has made the server pack it
      if (!packed) assert.equal(r.headers['content-encoding'], undefined, accept);
      assert.equal((packed ? unpack(r) : r.body).toString().replace(VERSIONS, ''), file.toString(), `${url} with ${accept}`);
      assert.match(r.headers.vary, /^accept-encoding$/i); // or a cache on the way gives gzip to whoever cannot read it
    }
  }
});
test('61b. the second visitor gets less to load, and whoever cannot read it does not get it', async t => {
  const { raw } = await serve(t), url = '/gaffer/world.js', file = read('gaffer/world.js'), first = await raw(url, { headers: BROWSER });
  let next = first;
  for (let i = 0; i < 100 && next.headers['content-encoding'] !== 'br'; i++) { await new Promise(ok => setTimeout(ok, 20)); next = await raw(url, { headers: BROWSER }); }
  assert.deepEqual([first.headers['content-encoding'], next.headers['content-encoding'], first.headers.etag], ['gzip', 'br', next.headers.etag]);
  assert.ok(next.body.length < first.body.length);
  same({ body: unpack(next) }, file, url);
  assert.equal((await raw(url, { headers: { 'Accept-Encoding': 'gzip, br;q=0' } })).headers['content-encoding'], 'gzip');
  assert.equal((await raw(url, { headers: { ...BROWSER, 'If-None-Match': next.headers.etag } })).status, 304);
});
test('62. a file that has not changed is not sent again, and one that has is', async t => {
  const game = smallGame(t), { raw } = await serve(t, { root: game.root });
  for (const [url, name, was, now] of [['/', 'index.html', '<h1>Gaffer</h1>', '<h1>Goffer</h1>'], ['/gaffer/ui.js', 'gaffer/ui.js', 'let ui = 1;', 'let ui = 2;'], ['/gaffer/style.css', 'gaffer/style.css', 'body{}', 'main{}']]) {
    for (const headers of [BROWSER, {}]) {
      game.write(name, was);
      const { mtime } = fs.statSync(game.file(name)), visit = tag => raw(url, { headers: { ...headers, ...(tag && { 'If-None-Match': tag }) } }), text = r => (r.headers['content-encoding'] ? unpack(r) : r.body).toString();
      const first = await visit(), tag = first.headers.etag;
      assert.equal(first.status, 200);
      assert.equal(text(first), was);
      assert.match(tag || '', /^(W\/)?"[^"]+"$/);
      for (const known of [tag, `"other", ${tag}`, tag.replace(/^W\//, ''), `W/${tag.replace(/^W\//, '')}`, '*']) {
        const r = await visit(known);
        assert.equal(r.status, 304, known);
        assert.equal(r.body.length, 0);
        assert.equal(r.headers.etag, tag);
        assert.equal(r.headers['cache-control'], 'no-cache');
      }
      assert.equal((await visit('"other"')).status, 200);
      game.write(name, now); // as long as it was, and with the same time: only what is in it tells
      fs.utimesSync(game.file(name), mtime, mtime);
      const next = await visit(tag);
      assert.equal(next.status, 200);
      assert.equal(text(next), now);
      assert.notEqual(next.headers.etag, tag);
      assert.equal((await visit(next.headers.etag)).status, 304);
      for (const r of [first, next]) assert.equal(r.headers['cache-control'], 'no-cache', 'the browser has to ask every time, or it mixes two versions of the game');
    }
  }
});
test('63. the headers that keep other sites and foreign scripts out', async t => {
  const { raw } = await serve(t), { etag } = (await raw('/')).headers;
  const answers = { page: await raw('/'), script: await raw('/gaffer/ui.js'), style: await raw('/gaffer/style.css'), unchanged: await raw('/', { headers: { 'If-None-Match': etag || '' } }), missing: await raw('/nothing'), refused: await raw('/', { method: 'POST' }), api: await raw('/api/me') };
  assert.deepEqual(Object.values(answers).map(r => r.status), [200, 200, 200, 304, 404, 405, 200]);
  for (const [name, { headers }] of Object.entries(answers)) {
    assert.equal(headers['x-content-type-options'], 'nosniff', name);
    assert.equal(headers['x-frame-options'], 'DENY', name);
    const policy = Object.fromEntries((headers['content-security-policy'] || '').split(';').map(d => { const [k, ...v] = d.trim().split(/\s+/); return [k, v]; }));
    assert.deepEqual(policy['default-src'], ["'none'"], name); // whatever has no line of its own
    assert.deepEqual(policy['script-src'], ["'self'"], name);
    assert.deepEqual(policy['connect-src'], ["'self'"], name);
    for (const none of ['frame-ancestors', 'base-uri']) assert.deepEqual(policy[none], ["'none'"], `${none}, ${name}`); // default-src does not cover these
    for (const other of ['script-src-elem', 'script-src-attr', 'object-src', 'frame-src', 'worker-src']) assert.equal(policy[other], undefined, `${other}, ${name}`);
    // What index.html needs: styles in the page, Google Fonts, and drawings inside the style sheet.
    assert.deepEqual(policy['style-src'], ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], name);
    assert.deepEqual(policy['font-src'], ['https://fonts.gstatic.com'], name);
    assert.deepEqual(policy['img-src'], ["'self'", 'data:'], name);
  }
});
test('64. files can only be read', async t => {
  const game = smallGame(t), { raw } = await serve(t, { root: game.root });
  for (const [url, name] of [['/', 'index.html'], ['/index.html', 'index.html'], ['/gaffer/ui.js', 'gaffer/ui.js'], ['/gaffer/style.css', 'gaffer/style.css'], ['/js/lang.js', 'js/lang.js']]) {
    const was = fs.readFileSync(game.file(name));
    for (const [method, body] of [['POST'], ['POST', 'x'.repeat(1e6)], ['PUT', 'new text'], ['PATCH', 'new text'], ['DELETE'], ['OPTIONS']]) {
      const r = await raw(url, { method, body });
      assert.equal(r.status, 405, `${method} ${url}`);
      assert.equal(r.headers.allow, 'GET, HEAD');
      assert.ok(!r.body.includes(was));
    }
    assert.deepEqual(fs.readFileSync(game.file(name)), was);
    for (const headers of [{}, BROWSER]) {
      const get = await raw(url, { headers }), head = await raw(url, { method: 'HEAD', headers });
      assert.equal(get.status, 200);
      assert.equal(head.status, 200);
      assert.equal(head.body.length, 0);
      for (const h of ['content-type', 'content-length', 'content-encoding', 'etag', 'cache-control', 'vary']) assert.equal(head.headers[h], get.headers[h], h);
      assert.equal(get.headers['content-length'], String(get.body.length));
    }
  }
});
test('130. a file is read once and not for every visit, but a change shows at once', async t => {
  const promises = require('fs/promises'), game = smallGame(t), { raw } = await serve(t, { root: game.root }), url = '/gaffer/ui.js', file = game.file('gaffer/ui.js'), { readFile } = promises, wait = ms => new Promise(ok => setTimeout(ok, ms));
  let reads = 0;
  t.mock.method(promises, 'readFile', (...a) => { reads++; return readFile(...a); });
  const visit = async (headers = {}, method) => { const r = await raw(url, { method, headers }); return { ...r, text: (r.body.length && r.headers['content-encoding'] ? unpack(r) : r.body).toString() }; };
  const shows = async (text, why) => { for (const headers of [{}, BROWSER, {}]) { const r = await visit(headers); assert.equal(r.status, 200, why); assert.equal(r.text, text, why); } };
  await wait(2500); // a file that was only just written is read again, in case it is being written still
  await shows('let ui = 1;');
  const { etag } = (await visit()).headers;
  reads = 0;
  for (let n = 0; n < 10; n++) { await shows('let ui = 1;'); assert.equal((await visit({ 'If-None-Match': etag })).status, 304); assert.equal((await visit(BROWSER, 'HEAD')).status, 200); }
  assert.equal(reads, 0, 'fifty visits to a file that has not changed');
  // What tells of a change: the size, the time, or only the time at which the file itself was last touched.
  const { mtime } = fs.statSync(file);
  fs.writeFileSync(file, 'let ui = 22;'); fs.utimesSync(file, mtime, mtime); await shows('let ui = 22;', 'longer, with the old time');
  await wait(2500); await shows('let ui = 22;');
  fs.writeFileSync(file, 'let ui = 33;'); fs.utimesSync(file, mtime, mtime); await shows('let ui = 33;', 'as long as before, with the old time');
  await wait(2500); await shows('let ui = 33;');
  game.write('js/new.js', 'let ui = 44;'); fs.utimesSync(game.file('js/new.js'), mtime, mtime); fs.renameSync(game.file('js/new.js'), file); await shows('let ui = 44;', 'another file in its place');
  for (let n = 100; n < 200; n++) { fs.writeFileSync(file, `let ui=${n};`); assert.equal((await visit()).text, `let ui=${n};`, 'changed again and again within a moment'); }
  fs.rmSync(file); assert.equal((await visit()).status, 404); assert.equal((await visit({ 'If-None-Match': '*' })).status, 404);
  game.write('gaffer/ui.js', 'let ui = 5;'); await shows('let ui = 5;', 'and back');
});
