// The server of Gaffer: accounts and careers under /api, and the files of the game. No framework.
const http = require('http'), net = require('net'), { against, clubOf } = require('./against'), { accounts, newcomer, visitor, secretOf, LIFE } = require('./accounts'), { ranking, tallyOf, newEntry } = require('./ranking'), { circles, newCircle, codeOf } = require('./circles'), { notes, newNote } = require('./notes'), { saves, career, versionOf, MOST_SENT } = require('./saves'), { settings, chosen } = require('./settings'), { facts } = require('./facts'), { profile } = require('./profile'), { stars } = require('./stars'), { lives, newLive, MOST_LIVE } = require('./live'), { thread } = require('./thread'), { league } = require('./league'), { arena } = require('./arena'), { latest } = require('./feed'), cache = require('./cache'), limiter = require('./limiter'), files = require('./files'), { catalogue } = require('./catalogue'), { down } = require('./db'), Refusal = require('./refusal');
const NOTES = 5, MOST_NOTE = 8192; // notes an hour from one address; bytes of one
const MOST_FORM = 4096, HOUR = 36e5, JOINS = 10; // bytes in a form; new accounts an hour from one address
const QUARTER = 9e5, TRIES = 10, GUESSES = 50; // wrong passwords in a quarter of an hour from one address: for one name, and for all names together
const LOOKS = 60; // times in five minutes that one address may ask for the ranking
const TABLES = 20; // tables of friends that one address may begin or try to join in a quarter of an hour, or codes could be guessed
const PAGE = 6e4, PAGES = 8 * 2 ** 20; // milliseconds the page of a manager is kept; bytes all of them may take
const MINUTES = 60; // times in five minutes that one account may send the match it is in
const SPAN = 3e5, STORES = 90; // saves in five minutes for one account. The game sends one in 45 seconds, and one more whenever it is left
// Scripts only from here, and no other site may show the game inside its own page. The game has styles in the page, Google Fonts, and drawings in its style sheet.
const HEADERS = new Map([
  ['Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"],
  ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'],
]);

async function bodyOf(req, most) {
  const parts = [];
  let size = 0;
  for await (const p of req.iterator({ destroyOnReturn: false })) { if ((size += p.length) > most) throw new Refusal(413, 'too-big'); parts.push(p); }
  return Buffer.concat(parts);
}
/** Lets the rest of a refused upload come in, unread and up to a limit. Hanging up at once would break the connection before the browser has seen the answer. */
function drain(req) {
  let left = MOST_SENT + 2 ** 20;
  req.on('data', p => { if ((left -= p.length) < 0) req.destroy(); }).on('error', () => {}).resume();
}
async function form(req, most = MOST_FORM) {
  // A form on another site can only send other types. With SameSite=Strict this is all there is against forged requests.
  if (!/^application\/json *(;|$)/i.test(req.headers['content-type'] || '')) throw new Refusal(415, 'json-only');
  const text = (await bodyOf(req, most)).toString('utf8');
  try { const o = JSON.parse(text); if (o && typeof o === 'object') return o; } catch { /* refused below */ }
  throw new Refusal(400, 'form');
}
function json(res, status, o) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.writeHead(status).end(JSON.stringify(o));
}
/** The token in the cookie iam_token, if there is one. */
const tokenOf = req => /(?:^|; *)iam_token=([\w-]+)/.exec(req.headers.cookie || '')?.[1];
const asked = req => new URLSearchParams(req.url.split('?')[1]);
const shown = user => user && { id: user.id, username: user.username, gmail: user.gmail };

/** The address that counts. Whoever has an IPv6 address has all that begin with the same 64 bits, so those are one. ::ffff:10.1.2.3 is how an IPv4 address looks from there. */
function network(address) {
  if (!net.isIPv6(address)) return address;
  const parts = address.replace(/%.*/, '').replace(/(\d+)\.(\d+)\.(\d+)\.(\d+)$/, (_, a, b, c, d) => `${(a * 256 + +b).toString(16)}:${(c * 256 + +d).toString(16)}`).split('::').map(half => half.split(':').filter(Boolean).map(x => parseInt(x, 16)));
  const [head, tail = []] = parts, all = [...head, ...Array(8 - head.length - tail.length).fill(0), ...tail]; // :: stands for as many zeros as are missing
  if (all.slice(0, 5).every(x => !x) && all[5] === 0xffff) return [all[6] >> 8, all[6] & 255, all[7] >> 8, all[7] & 255].join('.');
  return `${all.slice(0, 4).map(x => x.toString(16)).join(':')}::/64`;
}

/** Gives tries back when something broke on our side: that was nobody's mistake. */
const orGiveBack = (work, ...tries) => work.catch(e => { if (!(e instanceof Refusal)) for (const undo of tries) undo(); throw e; });

/** `secure`: players come over https, so the cookie may only travel that way. `proxy`: they come through a proxy that sets X-Forwarded-For. `root`: where the game is. `remember`: see accounts.js. `gather`: see facts.js. */
function createApp(pool, { now = Date.now, secure = false, proxy = false, root, remember = 0, gather = 0 } = {}) {
  const A = accounts(pool, { remember, now }), S = saves(pool), T = settings(pool), P = profile(pool), B = stars(pool, now), V = lives(pool), minutes = limiter(MINUTES, SPAN, now), R = ranking(pool, now), N = notes(pool), tables = limiter(TABLES, QUARTER, now), letters = limiter(NOTES, HOUR, now), looks = limiter(LOOKS, SPAN, now), joins = limiter(JOINS, HOUR, now), tries = limiter(TRIES, QUARTER, now), guesses = limiter(GUESSES, QUARTER, now), stores = limiter(STORES, SPAN, now), file = files(root, { 'gaffer/data.js': catalogue(pool, { now, complain: (...x) => complain(...x) }).text });
  const complain = (what, e) => process.stderr.write(`${new Date().toISOString()} ${what}: ${e.code || ''} ${e.message}\n`);
  const pages = cache({ ttl: PAGE, bytes: PAGES, size: text => text.length * 2, now }), X = thread(), F = facts(pool, R, id => pages.drop(id), complain, gather, X), E = league(pool, X.ask, now, complain), Z = arena(pool, E, now, complain), C = circles(pool, R, E);
  const packed = (res, data, more = {}) => res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Encoding': 'gzip', 'Content-Length': data.length, 'Cache-Control': 'no-store', ...more }).end(data);
  /** Where a request comes from. A proxy adds the address it sees at the end of X-Forwarded-For; what stands before that can be made up. */
  const addressOf = req => network((proxy && (req.headers['x-forwarded-for'] || '').split(',').at(-1).trim()) || req.socket.remoteAddress || '');
  const setCookie = (res, token, age) => res.setHeader('Set-Cookie', `iam_token=${token}; Path=/api; Max-Age=${age}; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`);
  async function welcome(res, status, user) {
    setCookie(res, await A.open(user), LIFE);
    json(res, status, { user: shown(user), save: await S.about(user.id) });
  }
  /** Who is signed in, as long as that is who the page shows: in another tab somebody else may have signed in since. */
  async function owner(req) {
    const token = tokenOf(req), user = token && await A.whose(token);
    if (!user || user.username !== asked(req).get('user')) throw new Refusal(401, 'session');
    return user;
  }
  /** The same, and he has just typed his password: for what cannot be undone. A stolen session must not be enough to guess it, so tries count here too. */
  async function sure(req) {
    const user = await owner(req), o = await form(req), key = `${user.id} proves`, mine = tries.take(key);
    await orGiveBack(A.prove(user.id, o.password), mine);
    tries.forget(key);
    return { user, o };
  }
  const routes = {
    async 'POST /api/password'(req, res) {
      const { user, o } = await sure(req);
      json(res, 200, { others: await A.renew(user.id, secretOf(o.fresh), tokenOf(req)) });
    },
    async 'POST /api/alone'(req, res) {
      const { user } = await sure(req); // or a stolen session could sign out its owner
      json(res, 200, { others: await A.alone(user.id, tokenOf(req)) });
    },
    async 'POST /api/remove'(req, res) {
      const { user } = await sure(req);
      await A.remove(user.id);
      R.gone(); B.gone(); Z.gone(); pages.drop(user.id);
      setCookie(res, '', 0);
      json(res, 200, {});
    },
    async 'GET /api/ranking'(req, res) {
      looks.take(addressOf(req));
      const user = await A.whose(tokenOf(req) || '');
      json(res, 200, await R.show(user?.id));
    },
    /** The best players in the teams of everybody who is in the ranking. */
    async 'GET /api/stars'(req, res) { looks.take(addressOf(req)); json(res, 200, await B.show()); },
    /** The open matches of every evening. */
    async 'GET /api/arena'(req, res) { looks.take(addressOf(req)); json(res, 200, await Z.show((await A.whose(tokenOf(req) || ''))?.id)); },
    async 'POST /api/ranking'(req, res) {
      const { id } = await owner(req), x = newEntry(await form(req));
      stores.take(id);
      await R.enter(id, x);
      json(res, 200, await R.show(id));
    },
    async 'POST /api/unrank'(req, res) {
      const { id } = await owner(req);
      await form(req);
      await R.leave(id);
      B.gone(); Z.gone();
      json(res, 200, await R.show(id));
    },
    async 'GET /api/friends'(req, res) {
      looks.take(addressOf(req));
      const { id } = await owner(req);
      json(res, 200, { tables: await C.list(id) });
    },
    async 'POST /api/friends'(req, res) {
      const { id } = await owner(req), circle = newCircle(await form(req)), begun = tables.take(addressOf(req));
      await orGiveBack(C.create(id, circle), begun);
      json(res, 201, { tables: await C.list(id) });
    },
    async 'POST /api/friends/join'(req, res) {
      const { id } = await owner(req), o = await form(req), tried = tables.take(addressOf(req));
      await orGiveBack((async () => C.join(id, codeOf(o.code), tallyOf(o.tally)))(), tried);
      json(res, 200, { tables: await C.list(id) });
    },
    async 'POST /api/friends/leave'(req, res) {
      const { id } = await owner(req), { code, name } = await form(req);
      if (name !== undefined && typeof name !== 'string') throw new Refusal(400, 'form');
      await C.part(id, codeOf(code), name);
      json(res, 200, { tables: await C.list(id) });
    },
    /** A friendly match against a friend, played at once. */
    async 'POST /api/duel'(req, res) {
      const { id } = await owner(req), { code, name } = await form(req);
      minutes.take(id);
      json(res, 200, { match: await E.friendly(id, codeOf(code), name) });
    },
    /** A note to us, from a guest too. */
    async 'POST /api/note'(req, res) {
      const note = newNote(await form(req, MOST_NOTE)), sent = letters.take(addressOf(req));
      await orGiveBack((async () => N.add((await A.whose(tokenOf(req) || ''))?.id, note))(), sent);
      json(res, 201, {});
    },
    async 'POST /api/register'(req, res) {
      const who = newcomer(await form(req)), joined = joins.take(addressOf(req)); // only what gets as far as the database counts, not a slip of the keyboard
      await welcome(res, 201, await orGiveBack(A.register(who), joined));
    },
    async 'POST /api/login'(req, res) {
      const who = visitor(await form(req)), from = addressOf(req), key = `${from} ${who.username}`; // with the address, or anybody could lock out anybody
      guesses.check(from); // before `tries` counts, so that a sign-in refused by one limit does not count for the other
      const mine = tries.take(key), ours = guesses.take(from); // before the password is checked, so that many at the same moment count too
      const user = await orGiveBack(A.login(who), mine, ours);
      tries.forget(key);
      ours(); // only this one: whoever guesses could clear the rest with an account of their own
      await welcome(res, 200, user);
    },
    async 'POST /api/logout'(req, res) {
      const token = tokenOf(req);
      if (token) { await A.close(token); setCookie(res, '', 0); } // a request from another site brings no cookie and must not clear it
      json(res, 200, {});
    },
    async 'GET /api/me'(req, res) {
      const user = await A.whose(tokenOf(req) || ''); // asks the database without a cookie too: this is how the game learns whether accounts work at all
      json(res, 200, { user: shown(user), save: user && await S.about(user.id), ...(user && { evening: await E.latest(user.id), friend: await latest(pool, user.id) }) });
    },
    async 'GET /api/save'(req, res) {
      const { id } = await owner(req), save = await S.load(id);
      if (!save) throw new Refusal(404, 'no-save');
      packed(res, save.data, { 'X-Save-Version': save.version, 'X-Save-At': save.at });
    },
    /** The other careers of the account, and earlier states of the one that is played. */
    async 'GET /api/careers'(req, res) { json(res, 200, await S.others((await owner(req)).id)); },
    async 'GET /api/career'(req, res) {
      const { id } = await owner(req), q = asked(req);
      packed(res, await S.other(id, { career: q.get('career'), copy: q.get('copy') }));
    },
    async 'PUT /api/career'(req, res) {
      const { id } = await owner(req);
      stores.take(id);
      await S.lay(id, await career(await bodyOf(req, MOST_SENT), req.headers['content-type']));
      json(res, 200, await S.others(id));
    },
    async 'POST /api/career/drop'(req, res) {
      const { id } = await owner(req), { career: name } = await form(req);
      if (typeof name !== 'string') throw new Refusal(400, 'form');
      await S.drop(id, name);
      json(res, 200, await S.others(id));
    },
    /** The match he is in the middle of. */
    async 'GET /api/live'(req, res) { const text = await V.show((await owner(req)).id); res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(`{"live":${text}}`); },
    async 'POST /api/live'(req, res) {
      const { id } = await owner(req);
      minutes.take(id);
      await V.keep(id, newLive(await form(req, MOST_LIVE)));
      json(res, 200, {});
    },
    async 'GET /api/settings'(req, res) { json(res, 200, await T.show((await owner(req)).id)); },
    async 'POST /api/settings'(req, res) {
      const { id } = await owner(req), x = chosen(await form(req));
      stores.take(id);
      await T.change(id, x);
      if (x.shows !== undefined) { B.gone(); Z.gone(); }
      json(res, 200, await T.show(id));
    },
    /** His own matches against one club, in all seasons. */
    async 'GET /api/against'(req, res) { const { id } = await owner(req), club = clubOf(asked(req).get('club')); looks.take(addressOf(req)); json(res, 200, await against(pool).show(id, club)); },
    /** The page of a manager. */
    async 'GET /api/manager'(req, res) {
      looks.take(addressOf(req));
      const viewer = (await A.whose(tokenOf(req) || ''))?.id, who = await P.find(asked(req).get('name'), viewer);
      if (!who) throw P.hidden();
      const text = await pages.get(who.id, async () => JSON.stringify(await P.page(who.id)));
      json(res, 200, { name: who.username, ...P.seen(who, viewer, JSON.parse(text)) });
    },
    async 'PUT /api/save'(req, res) {
      const { id } = await owner(req), version = versionOf(asked(req).get('version'));
      stores.take(id); // all of this before the body is read. What is refused later was work too
      const c = await career(await bodyOf(req, MOST_SENT), req.headers['content-type']), stored = await S.store(id, version, c), x = tallyOf(asked(req).get('tally'));
      if (x) await R.update(id, x).catch(e => complain('The ranking was not brought up to date', e)); // the career is safe: that is what counts
      F.note(id); // the numbers that the player sent are only for the first moment: these are read from his career
      json(res, 200, { version: stored });
    },
  };
  async function answer(req, res) {
    const url = req.url.split('?')[0], route = routes[`${req.method} ${url}`];
    res.setHeaders(HEADERS);
    await (route ? route(req, res) : file(req, res, url));
  }
  const server = http.createServer((req, res) => answer(req, res).catch(e => {
    if (e === req.errored) return; // the player is gone, as when a tab is closed during an upload: nobody is left to answer, and nothing broke here
    const no = e instanceof Refusal ? e : down(e) ? new Refusal(503, 'down') : new Refusal(500, 'error');
    if (no !== e) process.stderr.write(`${new Date().toISOString()} ${req.method} ${req.url.split('?')[0]}: ${e.code || ''} ${e.message}\n`);
    if (res.headersSent) return res.destroy();
    if (!req.complete) drain(req);
    if (no.more.wait) res.setHeader('Retry-After', no.more.wait);
    json(res, no.status, { error: no.code, ...no.more });
  }));
  if (proxy) server.keepAliveTimeout = 125e3; // longer than Caddy keeps a line that is not used: whoever hangs up first must not be this side, or an upload may be lost on its way
  return Object.assign(server, { sweep: async () => { await A.sweep(); await C.sweep(); await S.sweep(); await E.sweep(); await F.catchUp(); }, tonight: async () => await E.tonight() + await Z.tonight(), idle: async () => { await F.idle(); await E.idle(); await Z.idle(); }, stop: F.stop, stats: () => ({ sessions: A.stats(), ranking: R.stats(), pages: pages.stats() }) });
}
module.exports = { createApp };
