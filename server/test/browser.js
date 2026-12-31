// For the sync tests: a browser in Node. Its tabs run the real scripts of the game, share localStorage, IndexedDB and cookies, and talk to the real server. Time stands still until `pass` lets it go on.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '../..'), FIRST_PAGE = 'gaffer/ui.js', ACCOUNT = 'gaffer/account.js', SAVE = 'arcade.gaffer.save', AT = 'arcade.gaffer.at', CLOUD = 'arcade.gaffer.cloud';
/** Every script before the first page of the interface, as in tests/logic.js. */
const names = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]), logic = names.slice(0, names.indexOf(FIRST_PAGE));
if (!logic.includes(ACCOUNT)) logic.splice(logic.indexOf('gaffer/save.js') + 1, 0, ACCOUNT);
const scripts = ['gaffer/data.js', ...logic].map(f => new vm.Script(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f }));

// ---------- time and quiet, for all browsers together ----------
let now = Date.now(), timers = [], count = 0, running = 0;
/** Work that goes on outside of the scripts: `quiet` waits for it. */
function track(work) { running++; const done = () => { running--; }; work.then(done, done); return work; }
const soon = f => track(new Promise(ok => setImmediate(() => { f(); ok(); })));
/** Waits until no request, no copy and no event is on its way any more. */
async function quiet() { for (let calm = 0; calm < 4; calm++) { await new Promise(ok => setImmediate(ok)); if (running) calm = -1; } }
/** Lets so many milliseconds go by, one timer after the other. */
async function pass(ms) {
  const end = now + ms;
  await quiet();
  for (;;) {
    const next = timers.filter(t => t.at <= end).sort((a, b) => a.at - b.at || a.id - b.id)[0];
    if (!next) break;
    timers = timers.filter(t => t !== next);
    now = Math.max(now, next.at);
    next.run();
    await quiet();
  }
  now = end;
}

class Browser {
  /** `base` is the address of the server. `locks: false` is a page that did not come over https. */
  constructor(base, { locks = true, gzip = true, protocol = 'http:' } = {}) {
    Object.assign(this, { base, locks, gzip, protocol, tabs: [], storage: new Map(), quota: Infinity, copies: new Map(), copyRoom: true /* or false, 'silent', 'reading', or a function that tells by name */, jar: new Map(), log: [], open: 0, most: 0 });
    this.offline = false;        // no way to the server
    this.lose = () => false;     // requests whose answer gets lost on the way back
    this.refuse = () => false;   // what localStorage has no room for, by key and text
    this.host = null;            // another host than our server: a function that gives a Response
    this.onRequest = () => {};   // looks at a request just before it goes out; it goes when the promise it may give is kept
    this.turn = Promise.resolve();
  }
  size() { let n = 0; for (const [k, v] of this.storage) n += k.length + v.length; return n; }
  get text() { return this.storage.get(SAVE) ?? null; }
  get stamp() { return Number(this.storage.get(AT) || 0); }
  get link() { return JSON.parse(this.storage.get(CLOUD) || 'null'); }
  /** Signs in without the page: the session of an answer of the server. */
  carry(cookie) { this.jar.set('iam_token', cookie.slice('iam_token='.length)); return this; }
  /** Puts a career into the browser as the game stores it. */
  put(text, at = now - 6e5) { this.storage.set(SAVE, text); if (at) this.storage.set(AT, String(at)); return this; }
  sent(method, url) { return this.log.filter(r => r.method === method && r.url.startsWith(url)); }
  get puts() { return this.sent('PUT', '/api/save'); }

  async request(tab, url, { method = 'GET', headers = {}, body, signal } = {}) {
    const r = { tab, method, url, body, type: headers['Content-Type'], at: now, status: 0 };
    const beside = /^\/api\/careers?\b/.test(url); // the shelf goes to the account on its own way (locker.js): careers.js in tests/ looks at that
    if (!beside) this.log.push(r);
    await this.onRequest(r);
    if (tab.closed) return new Promise(() => {});
    if (this.offline) return track(Promise.reject(new TypeError('Failed to fetch')));
    if (!beside) this.most = Math.max(this.most, ++this.open);
    try {
      const answer = await track((async () => {
        if (this.host) return this.host(r);
        const a = await fetch(this.base + url, { method, body, signal, headers: { ...headers, ...(this.jar.size && { Cookie: [...this.jar].map(c => c.join('=')).join('; ') }) } }), bytes = await a.arrayBuffer();
        if (!tab.closed && !this.lose(r)) for (const c of a.headers.getSetCookie()) { const [, k, v] = /^([^=]+)=([^;]*)/.exec(c); if (v) this.jar.set(k, v); else this.jar.delete(k); }
        return new Response(bytes, { status: a.status, headers: a.headers });
      })());
      if (tab.closed) return new Promise(() => {});
      if (this.lose(r)) throw new TypeError('Failed to fetch');
      r.status = answer.status;
      const { status, ok, headers: h } = answer;
      return { status, ok, headers: h, text: () => track(answer.text()), json: () => track(answer.json()) };
    } finally { if (!beside) this.open--; }
  }

  /** Opens the page: the scripts run, and the front page reads the career as title.js does. `start: false` leaves the account out. */
  async tab({ start = true, busy = false, settle = true } = {}) {
    const B = this, listeners = [], tab = { closed: false, takes: 0, overs: 0, changes: 0, wrong: [] };
    const gone = new Promise(ok => { tab.gone = ok; }), alive = f => (...a) => { if (!tab.closed) return f(...a); };
    const page = { visibilityState: 'visible' }, ctx = Object.assign(vm.createContext(vm.constants.DONT_CONTEXTIFY), { // with an object of our own instead, every global of the game would be many times slower
      console, structuredClone, Blob, TextEncoder, TextDecoder, AbortController, AbortSignal, URL, URLSearchParams, Headers,
      Response: class { constructor(b) { this.r = new Response(b); } arrayBuffer() { return track(this.r.arrayBuffer()); } blob() { return track(this.r.blob()); } },
      ...(B.gzip && { CompressionStream }),
      location: { protocol: B.protocol, href: `${B.protocol}//here/`, origin: `${B.protocol}//here` },
      document: new Proxy(page, { get(o, k) { if (k in o) return o[k]; tab.wrong.push(`document.${String(k)}`); throw new Error(`the page was touched: document.${String(k)}`); } }),
      navigator: { onLine: true, ...(B.locks && { locks: { request: (name, { signal }, work) => B.lock(tab, gone, signal, work) } }) },
      addEventListener: (type, f) => listeners.push([type, f]),
      setTimeout: (f, ms = 0, ...a) => { const id = ++count; timers.push({ id, tab, at: now + ms, run: alive(() => f(...a)) }); return id; },
      clearTimeout: id => { timers = timers.filter(t => t.id !== id); },
      fetch: (url, init) => B.request(tab, url, init),
      localStorage: {
        getItem: k => B.storage.get(k) ?? null,
        setItem(k, v) {
          const old = B.storage.get(k) ?? null, text = String(v);
          if (B.size() - (old === null ? 0 : k.length + old.length) + k.length + text.length > B.quota || B.refuse(k, text)) throw Object.assign(new Error('full'), { name: 'QuotaExceededError' });
          B.storage.set(k, text);
          B.tell(tab, k, old, text);
        },
        removeItem(k) { const old = B.storage.get(k) ?? null; B.storage.delete(k); B.tell(tab, k, old, null); },
      },
      indexedDB: { open() { if (!B.copyRoom) throw new Error('no storage'); const r = { result: B.database(alive) }; if (B.copyRoom !== 'silent') soon(alive(() => { r.onupgradeneeded?.(); r.onsuccess?.(); })); return r; } },
      now: () => now,
    });
    ctx.window = ctx.top = ctx;
    vm.runInContext('Date.now = now;', ctx);
    const { parse } = ctx.JSON;
    ctx.JSON.parse = (text, f) => parse(text, f && /[<>]|\\"|\\u00(22|3c|3e)/i.test(text) ? f : undefined); // `read` strips these three signs from every text, which takes long. Without them there is nothing to strip
    for (const s of scripts) s.runInContext(ctx);
    const G = ctx.Gaffer, A = G.Account;
    Object.assign(tab, {
      G, A, page,
      fire(type, e = {}) { for (const [t, f] of listeners) if (t === type) f({ type, ...e }); },
      /** The next days of the season, and the save after them. */
      play(steps = 1) { for (let i = 0; i < steps; i++) { G.Market.playStep(null); G.W.inbox = []; } return G.save(); },
      async hide() { page.visibilityState = 'hidden'; tab.fire('visibilitychange'); await quiet(); },
      async show() { page.visibilityState = 'visible'; tab.fire('visibilitychange'); tab.fire('focus'); await quiet(); },
      /** Closes the tab. Nothing it began goes on, and no answer reaches it. */
      close() { page.visibilityState = 'hidden'; tab.fire('visibilitychange'); tab.fire('pagehide'); tab.closed = true; timers = timers.filter(t => t.tab !== tab); B.tabs = B.tabs.filter(t => t !== tab); tab.gone(); },
    });
    /** What the player would lose if this tab closed now. */
    Object.defineProperty(tab, 'memory', { get: () => G.W && G.Save.pack(G.W) });
    B.tabs.push(tab);
    G.UI = { state: { playing: false } };
    G.load();
    if (!start) return tab;
    A.busy = () => busy === true || tab.busy === true;
    A.onChange(() => { tab.changes++; });
    A.onTake(() => { tab.takes++; tab.taken = G.W; if (B.text && !tab.keeps) G.load(); }); // the front page is drawn anew, and reads the career again
    A.onOver(() => { tab.overs++; });
    A.start();
    if (settle) await quiet();
    return tab;
  }
  /** One after the other, as navigator.locks does. Whoever gives up while waiting leaves the line. */
  lock(tab, gone, signal, work) {
    return new Promise((ok, no) => {
      let left = false;
      signal?.addEventListener('abort', () => { left = true; no(Object.assign(new Error('gave up'), { name: 'AbortError' })); }, { once: true });
      this.turn = this.turn.then(() => { if (left || tab.closed) return; const run = Promise.race([work(), gone]); run.then(ok, no); return run.catch(() => {}); });
    });
  }
  /** Tells the other tabs that something was stored, a moment later as browsers do. */
  tell(from, key, oldValue, newValue) { if (oldValue !== newValue) for (const t of this.tabs) if (t !== from) soon(() => { if (!t.closed) t.fire('storage', { key, oldValue, newValue }); }); }
  database(alive) {
    const B = this;
    return {
      createObjectStore() {}, close() {},
      transaction() {
        const t = { error: null }, work = [], after = new Map(B.copies), ask = f => { const q = {}; work.push(() => { q.result = f(); q.onsuccess?.(); }); return q; };
        // All of it is stored, or nothing. An answer may ask for more, which still belongs to it.
        soon(alive(() => { try { for (const w of work) w(); } catch (e) { t.error = e; return t.onabort?.(); } B.copies.clear(); for (const [k, c] of after) B.copies.set(k, c); t.oncomplete?.(); }));
        const room = k => { if (B.copyRoom === 'reading' || (typeof B.copyRoom === 'function' && !B.copyRoom(k))) throw new Error('full'); };
        t.objectStore = () => ({ get: k => ask(() => after.has(k) ? { ...after.get(k) } : undefined), put: (v, k) => ask(() => { room(k); after.set(k, { ...v }); }), delete: k => ask(() => { after.delete(k); }) });
        return t;
      },
    };
  }
}
module.exports = { Browser, pass, quiet, time: () => now, SAVE, AT, CLOUD };
