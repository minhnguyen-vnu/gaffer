// Hands out the game: the page, its scripts, styles and icons, and nothing else that lies beside them.
const fs = require('fs/promises'), path = require('path'), crypto = require('crypto'), zlib = require('zlib'), { promisify } = require('util'), Refusal = require('./refusal');
const gzip = promisify(zlib.gzip), brotli = promisify(zlib.brotliCompress), GAME = path.join(__dirname, '..');
const NAMES = /^\/(index\.html|manifest\.webmanifest|sw\.js|gaffer\/[a-z0-9-]+\.(js|css)|js\/[a-z0-9-]+\.js|icons\/[a-z0-9-]+\.png)?$/; // what may be seen, not what may not: .env, .git and this server are in the same folder
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const MISSING = ['ENOENT', 'EISDIR', 'ENOTDIR'], SETTLED = 2000; // milliseconds after which a file is no longer being written
const PAGE = 'index.html', NAMED = /((?:src|href)=")((?:gaffer|js|icons)\/[a-z0-9-]+\.(?:js|css|png))(?=")/g, SIGN = 12, YEAR = 31536000; // what the page names; letters of a version; seconds
/** The version of a file: the beginning of its tag. It changes with what is in the file. */
const versionOf = tag => tag.slice(1, SIGN + 1);

/** Whether the browser takes this way of packing: it says so, and not with a weight of 0. */
const takes = (accept = '', way) => accept.split(',').some(x => { const [name, ...more] = x.split(';'); return name.trim().toLowerCase() === way && !more.some(m => /^ *q=0(\.0*)? *$/i.test(m)); });
/** Whether the browser already has the file with this tag. */
const has = (known = '', tag) => known.split(',').some(x => [tag, '*'].includes(x.trim().replace(/^W\//, '')));

/** `made`: files that do not come from the disk, by name. Each is a function that gives { key, plain }, or null: then the file itself is handed out. */
module.exports = (root = GAME, made = {}) => {
  const kept = new Map(); // by name: { mark, plain, tag, zipped, small }, the last version of each file. `mark` tells whether it is still that version
  let line = Promise.resolve();
  /** Packs a file as small as it gets, for whoever comes later: Brotli saves a sixth of what gzip needs, but the players take seconds. One file after the other, so that the server stays free. */
  function shrink(now) {
    now.small = null;
    line = line.then(() => brotli(now.plain)).then(small => { now.small = small; }, () => { /* gzip will do */ });
  }
  const tagOf = plain => `"${crypto.createHash('sha256').update(plain).digest('base64url')}"`;
  async function read(name) {
    const other = await made[name]?.();
    if (other) {
      if (kept.get(name)?.mark !== other.key) kept.set(name, { mark: other.key, plain: other.plain, small: undefined, tag: tagOf(other.plain), zipped: null });
      return kept.get(name);
    }
    const file = path.join(root, name);
    try {
      const s = await fs.stat(file, { bigint: true }), mark = [s.mtimeNs, s.ctimeNs, s.size, s.ino].join(); // before reading: a change in between shows next time
      if (!s.isFile()) throw new Refusal(404, 'nothing-here');
      const known = kept.get(name);
      if (known?.mark === mark) return known;
      const plain = await fs.readFile(file), now = { mark, plain, small: undefined, tag: tagOf(plain), zipped: null }; // the tag is of what is in the file: whoever puts back the same text sends nothing again
      // Two changes in one moment can leave the same times, so a file that was only just written is read again.
      if (Date.now() - Number(s.ctimeMs > s.mtimeMs ? s.ctimeMs : s.mtimeMs) > SETTLED) kept.set(name, now); else kept.delete(name);
      return now;
    } catch (e) {
      if (!MISSING.includes(e.code)) throw e;
      kept.delete(name);
      throw new Refusal(404, 'nothing-here');
    }
  }
  let page = null; // the page as it is sent: every file it names carries its version, `ui.js?v=...`. So a browser keeps those for a year and asks for nothing but the page
  async function readPage() {
    const bare = await read(PAGE), text = bare.plain.toString(), names = [...new Set([...text.matchAll(NAMED)].map(m => m[2]))];
    const tags = new Map(await Promise.all(names.map(async n => [n, await read(n).then(f => f.tag, e => { if (e instanceof Refusal) return null; throw e; })]))), key = [bare.tag, ...tags.values()].join();
    if (page?.key === key) return page;
    const plain = Buffer.from(text.replace(NAMED, (all, before, n) => tags.get(n) ? `${before}${n}?v=${versionOf(tags.get(n))}` : all));
    return page = { key, plain, small: undefined, tag: tagOf(plain), zipped: null };
  }
  /** Answers with the file at this address. */
  return async (req, res, url) => {
    if (!NAMES.test(url)) throw new Refusal(404, 'nothing-here');
    const name = url.slice(1) || PAGE, now = await (name === PAGE ? readPage() : read(name)), { plain, tag } = now, version = /[?&]v=([\w-]+)/.exec(req.url)?.[1];
    if (!['GET', 'HEAD'].includes(req.method)) { res.setHeader('Allow', 'GET, HEAD'); throw new Refusal(405, 'read-only'); }
    res.setHeader('ETag', `W/${tag}`); // weak: the same tag with and without gzip
    res.setHeader('Cache-Control', name !== PAGE && version === versionOf(tag) ? `public, max-age=${YEAR}, immutable` : 'no-cache'); // without the version that is here now: ask every time, or a browser mixes scripts of two versions of the game
    res.setHeader('Vary', 'Accept-Encoding');
    if (has(req.headers['if-none-match'], tag)) return res.writeHead(304).end();
    let body = plain;
    const accept = name.endsWith('.png') ? '' : req.headers['accept-encoding']; // a picture is packed already
    if (now.small && takes(accept, 'br')) { body = now.small; res.setHeader('Content-Encoding', 'br'); }
    else if (takes(accept, 'gzip')) {
      body = now.zipped ??= await gzip(plain);
      res.setHeader('Content-Encoding', 'gzip');
      if (now.small === undefined && kept.has(name) && takes(accept, 'br')) shrink(now);
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(name)], 'Content-Length': body.length }).end(body); // Node leaves the body out for HEAD
  };
};
