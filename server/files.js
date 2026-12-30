// Hands out the game: the page, its scripts, styles and icons, and nothing else that lies beside them.
const fs = require('fs/promises'), path = require('path'), crypto = require('crypto'), zlib = require('zlib'), { promisify } = require('util'), Refusal = require('./refusal');
const gzip = promisify(zlib.gzip), GAME = path.join(__dirname, '..');
const NAMES = /^\/(index\.html|manifest\.webmanifest|sw\.js|gaffer\/[a-z0-9-]+\.(js|css)|js\/[a-z0-9-]+\.js|icons\/[a-z0-9-]+\.png)?$/; // what may be seen, not what may not: .env, .git and this server are in the same folder
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const MISSING = ['ENOENT', 'EISDIR', 'ENOTDIR'], SETTLED = 2000; // milliseconds after which a file is no longer being written

/** Whether the browser takes gzip: it says so, and not with a weight of 0. */
const zips = (accept = '') => accept.split(',').some(x => /^ *gzip *(;(?! *q=0(\.0*)? *$).*)?$/i.test(x));
/** Whether the browser already has the file with this tag. */
const has = (known = '', tag) => known.split(',').some(x => [tag, '*'].includes(x.trim().replace(/^W\//, '')));

module.exports = (root = GAME) => {
  const kept = new Map(); // by name: { mark, plain, tag, zipped }, the last version of each file. `mark` tells whether it is still that version
  async function read(name) {
    const file = path.join(root, name);
    try {
      const s = await fs.stat(file, { bigint: true }), mark = [s.mtimeNs, s.ctimeNs, s.size, s.ino].join(); // before reading: a change in between shows next time
      if (!s.isFile()) throw new Refusal(404, 'nothing-here');
      const known = kept.get(name);
      if (known?.mark === mark) return known;
      const plain = await fs.readFile(file), now = { mark, plain, tag: `"${crypto.createHash('sha256').update(plain).digest('base64url')}"`, zipped: null }; // the tag is of what is in the file: whoever puts back the same text sends nothing again
      // Two changes in one moment can leave the same times, so a file that was only just written is read again.
      if (Date.now() - Number(s.ctimeMs > s.mtimeMs ? s.ctimeMs : s.mtimeMs) > SETTLED) kept.set(name, now); else kept.delete(name);
      return now;
    } catch (e) {
      if (!MISSING.includes(e.code)) throw e;
      kept.delete(name);
      throw new Refusal(404, 'nothing-here');
    }
  }
  /** Answers with the file at this address. */
  return async (req, res, url) => {
    if (!NAMES.test(url)) throw new Refusal(404, 'nothing-here');
    const name = url.slice(1) || 'index.html', now = await read(name), { plain, tag } = now;
    if (!['GET', 'HEAD'].includes(req.method)) { res.setHeader('Allow', 'GET, HEAD'); throw new Refusal(405, 'read-only'); }
    res.setHeader('ETag', `W/${tag}`); // weak: the same tag with and without gzip
    res.setHeader('Cache-Control', 'no-cache'); // ask every time, or a browser mixes scripts of two versions of the game
    res.setHeader('Vary', 'Accept-Encoding');
    if (has(req.headers['if-none-match'], tag)) return res.writeHead(304).end();
    let body = plain;
    if (!name.endsWith('.png') && zips(req.headers['accept-encoding'])) { // a picture is packed already
      body = now.zipped ??= await gzip(plain);
      res.setHeader('Content-Encoding', 'gzip');
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(name)], 'Content-Length': body.length }).end(body); // Node leaves the body out for HEAD
  };
};
