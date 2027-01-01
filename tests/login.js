// Accounts in real browsers: tests 90 to 103 of the agreed list, on two phone sizes and on a computer, in English and Vietnamese. It starts the real server itself.
// It needs a MySQL to play with: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD. Run: cd tests && node login.js [number of one test]
const fs = require('fs'), http = require('http'), path = require('path'), { pathToFileURL } = require('url'), { webkit, chromium } = require('playwright'), db = require('../server/test/helper');
const ROOT = path.join(__dirname, '..'), FILE = pathToFileURL(path.join(ROOT, 'index.html')).href, SIZES = [[320, 640], [390, 844], [1280, 900]], LANES = 8, PATIENCE = 9000, LOADING = 30000, SAVE = 'arcade.gaffer.save', AT = 'arcade.gaffer.at';
const PASSWORD = 'open sesame 26', LONG = 'mwmwmwmwmwmwmwmwmwmwmwmwmwmwm1', ACCOUNT = '.herobar [data-do=account]', only = Number(process.argv[2]) || 0, began = Date.now();
let failed = 0, people = 0;
const count = {}, say = text => process.stdout.write(`${text}\n`);
/** The state of a career in words, in both languages. */
const STATE = { idle: /only in this browser|chỉ nằm trong trình duyệt này/, ok: /is in your account|đã nằm trong tài khoản/, wait: /on their way|Đang gửi/, offline: /No connection|Chưa kết nối/, ask: /until you choose|cho đến khi bạn chọn/, full: /no room|hết chỗ/ };

// ---------- looking at a page (these run in the browser) ----------
/** What is wrong with the look of a part of the page: too wide, too small, or cut off. */
const layout = where => {
  const root = document.querySelector('.gf'), out = [], short = el => (el.textContent.trim() || el.name || el.dataset.do || el.className).slice(0, 30), wide = innerWidth;
  if (root.scrollWidth > root.clientWidth) out.push(`the page is ${root.scrollWidth} wide`);
  for (const box of root.querySelectorAll('.sheet, .sheet .card')) if (box.scrollWidth > box.clientWidth) out.push(`${box.className} slides sideways`);
  // the blue band of our sheets covers the top of the card from edge to edge, with the close button on it
  for (const card of root.querySelectorAll('.sheet .acct')) {
    const boxes = [card, card.closest('.sheet')], tops = boxes.map(box => box.scrollTop);
    boxes.forEach(box => { box.scrollTop = 0; });
    const [c, b, x] = [card, card.querySelector('.band'), card.querySelector('.x')].map(el => el.getBoundingClientRect());
    boxes.forEach((box, i) => { box.scrollTop = tops[i]; });
    for (const edge of ['left', 'right', 'top']) if (Math.abs(b[edge] - c[edge]) > .6) out.push(`the band is ${Math.round(b[edge] - c[edge])} off at the ${edge} of its card`);
    if (x.left < b.left || x.right > b.right || x.top < b.top || x.bottom > b.bottom) out.push('the close button is not on the band');
  }
  const parts = [...root.querySelectorAll(where)];
  if (!parts.length) out.push(`no ${where}`);
  for (const part of parts) {
    const edge = part.getBoundingClientRect();
    if (edge.left < 0 || edge.right > wide) out.push(`${short(part)} stands outside the screen`);
    for (const el of [part, ...part.querySelectorAll('button, input')].filter(el => el.matches('button, input') && el.getClientRects().length)) {
      const r = el.getBoundingClientRect(), font = parseFloat(getComputedStyle(el).fontSize);
      if (r.height < 43.9 || r.width < 43.9) out.push(`${short(el)} is ${Math.round(r.width)} by ${Math.round(r.height)}`);
      if (r.left < 0 || r.right > wide) out.push(`${short(el)} stands outside the screen`);
      if (el.matches('input') && font < 16) out.push(`${el.name} has letters of ${font}`);
      if (el.matches('button:not(.down .x)') && !el.querySelector('[translate=no]') && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) out.push(`${short(el)} is cut off`);
    }
    const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const el = n.parentElement, range = document.createRange();
      if (!n.data.trim() || el.closest('svg, .sr, [hidden]')) continue;
      range.selectNodeContents(n);
      const r = range.getBoundingClientRect();
      if (parseFloat(getComputedStyle(el).fontSize) < 13) out.push(`${short(el)} has small letters`);
      if (!el.closest('[translate=no]') && r.right > Math.min(edge.right, wide) + 1) out.push(`${short(el)} sticks out`);
    }
  }
  return [...new Set(out)];
};
/** Texts that are not Vietnamese: with an English word of the book, or without a single Vietnamese letter. */
const foreign = ([where, list, names]) => {
  const known = new Set(list), own = new Set(['gmail', 'gaffer', 'gmail.com', 'name@gmail.com', ...names.flatMap(n => n.toLowerCase().split(/[ '’.-]/))]), out = new Set();
  const test = text => { const words = (text.match(/[\p{L}'@.]+/gu) || []).map(w => w.toLowerCase().replace(/\.$/, '')).filter(w => w.length > 2 && !own.has(w)); if (words.some(w => known.has(w)) || (words.length && !/[à-ỹđ]/i.test(text))) out.add(text.trim().slice(0, 60)); };
  for (const part of document.querySelectorAll(where)) {
    const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) if (!n.parentElement.closest('svg, [translate=no]')) test(n.data);
    for (const el of [part, ...part.querySelectorAll('*')]) for (const a of ['aria-label', 'placeholder', 'title']) if (el.hasAttribute(a) && !el.closest('[translate=no]')) test(el.getAttribute(a));
  }
  return [...out];
};
/** English words of the book that are no Vietnamese words, as in pages.js. */
function english() {
  const book = {}, words = s => s.toLowerCase().match(/[\p{L}']+/gu) || [];
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.startsWith('vi-'))) new Function('Lang', fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'))({ add: (code, pairs) => Object.assign(book, pairs) });
  const other = new Set(Object.values(book).flatMap(words));
  return [...new Set(Object.keys(book).flatMap(k => words(k.replace(/^[a-z.#][\w.#-]*@/, ''))).filter(w => w.length > 2 && !other.has(w)))];
}
/** Two careers at different clubs, as the game stores them. */
async function twoCareers(browser) {
  const page = await browser.newPage();
  await page.goto(FILE);
  await page.waitForSelector('.gf');
  const all = await page.evaluate(() => ['Brighton', 'Arsenal'].map((name, i) => {
    const G = window.Gaffer, { id, n } = G.parse().clubs.find(c => c.n.startsWith(name));
    G.newWorld(id, '', true); G.Season.startSeason(); G.Honours.book(); G.Annals.book();
    Object.assign(G.W.career, i ? { p: 23, w: 14, d: 5, l: 4 } : { p: 7, w: 3, d: 2, l: 2 });
    return { club: n, played: G.W.career.p, text: G.Save.pack(G.W) };
  }));
  await page.close();
  return all;
}

// ---------- one test ----------
const until = async (work, why) => { const end = Date.now() + PATIENCE * 1.6; for (;;) { const hit = await work(); if (hit) return hit; if (Date.now() > end) throw new Error(`waited in vain: ${why}`); await new Promise(ok => setTimeout(ok, 150)); } };
/** Runs one test with a server of its own, so that the limits of one never meet another. */
/** The letters come from Google once for each kind of browser. Hundreds of pages asking there again would make the tests wait for the network. */
const letters = new Map();
const borrow = (context, engine) => context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, async r => {
  const key = `${engine} ${r.request().url()}`;
  if (!letters.has(key)) letters.set(key, r.fetch().then(async a => ({ status: a.status(), headers: a.headers(), body: await a.body() })).catch(() => null));
  const known = await letters.get(key);
  await (known ? r.fulfill(known) : r.abort()).catch(() => {}); // the page may be gone
});
async function run([n, engine, work], size, lang, shared) {
  const begun = Date.now(), closers = [], at = `${size[0]} ${lang} ${engine}`, browser = shared[engine];
  const check = (ok, text, number = n) => { if (!ok) failed++; (count[number] ??= [0, 0])[ok ? 0 : 1]++; say(`${number} ${ok ? 'ok  ' : 'FAIL'} ${at}: ${text}`); };
  try {
    const { server, base, post, get, send } = await db.serve({ after: f => closers.unshift(f) }, { keep: true }), errors = [];
    /** An account made without the page: { username, cookie }. */
    const person = async (more = {}) => { const username = `player${lang}${size[0]}${++people}`, r = await post('/api/register', { username, password: PASSWORD, ...more }); if (r.status !== 201) throw new Error(`no account: ${r.status}`); return { username, ...more, cookie: db.session(r) }; };
    const put = async (who, career, version = 0) => { const r = await send('PUT', `/api/save?user=${who.username}&version=${version}`, { body: career.text, cookie: who.cookie }); if (r.status !== 200) throw new Error(`no career for ${who.username}: ${r.status} ${r.text}`); };
    /** A page of its own with nothing in it, or with a career and somebody who is signed in. */
    const open = async ({ who, career, before, url = `${base}/`, on = browser, go = true } = {}) => {
      const cookies = who ? [{ name: 'iam_token', value: who.cookie.slice('iam_token='.length), domain: '127.0.0.1', path: '/api', httpOnly: true, sameSite: 'Strict', secure: false, expires: -1 }] : [];
      const store = [{ name: 'arcade.lang', value: lang }, ...(career ? [{ name: SAVE, value: career.text }, { name: AT, value: String(Date.now() - 6e5) }] : [])];
      const context = await on.newContext({ viewport: { width: size[0], height: size[1] }, reducedMotion: 'reduce', serviceWorkers: 'block', storageState: { cookies, origins: [{ origin: base, localStorage: store }] } }), page = await context.newPage();
      closers.unshift(() => context.close());
      await borrow(context, on.browserType().name());
      page.setDefaultTimeout(PATIENCE); page.setDefaultNavigationTimeout(LOADING);
      page.on('pageerror', e => errors.push(e.message));
      await before?.(page);
      if (go) { await page.goto(url); await page.waitForSelector('.gf main'); }
      return page;
    };
    const t = { ...shared, check, server, base, post, get, send, person, put, open, size, lang, phone: size[0] < 701, look: async (page, name, where) => {
      const wrong = await page.evaluate(layout, where);
      check(!wrong.length, `${name} fits ${wrong.slice(0, 4).join(' | ')}`);
    }, read: async (page, name, where, names = []) => {
      const left = lang === 'vi' ? await page.evaluate(foreign, [where, shared.words, names]) : (await page.locator(where).first().innerText()).split('\n').filter(s => /[à-ỹđ]/i.test(s));
      check(!left.length, `${name} is ${lang === 'vi' ? 'translated' : 'English'} ${left.slice(0, 4).join(' | ')}`, 92);
    } };
    await work(t);
    check(!errors.length, `no errors in the page ${errors.slice(0, 3).join(' | ')}`);
    say(`   ${n} ${at} took ${((Date.now() - begun) / 1000).toFixed(1)} at ${((Date.now() - began) / 1000).toFixed(1)}`);
  } catch (e) { check(false, e.message.split('\n').slice(0, 1).concat(/waiting for (.*)/.exec(e.message)?.[1] || []).join(' ').replace(/\x1b\[\d+m/g, '')); }
  for (const f of closers) await f();
}

// ---------- hands on the page ----------
const signIn = async (page, { username, password = PASSWORD }) => { await page.click(ACCOUNT); await page.fill('.sheet [name=username]', username); await page.fill('.sheet [name=password]', password); await page.click('.sheet form .go'); };
const newAccount = async (page, { username, password = PASSWORD, gmail = '' }) => { await page.click(ACCOUNT); await page.click('.sheet [data-do="signmode:new"]'); await page.fill('.sheet [name=username]', username); await page.fill('.sheet [name=password]', password); await page.fill('.sheet [name=gmail]', gmail); await page.click('.sheet form .go'); };
const shownName = page => page.locator(`${ACCOUNT} [translate=no]`).textContent();
const gone = page => page.waitForSelector('.sheet', { state: 'detached' });
/** The text of the mistake that stands under a field, once there is one. */
const mistake = async (page, name) => (await page.waitForFunction(n => { const el = document.querySelector(`.sheet [name=${n}]`), list = (el?.getAttribute('aria-describedby') || '').split(' ').map(id => document.getElementById(id)).filter(x => x?.matches('.oops')); return el?.getAttribute('aria-invalid') === 'true' && list.map(x => x.textContent.trim()).join(' '); }, name)).jsonValue();
const play = async page => { await page.click('[data-do=resume]'); await page.waitForSelector('.top'); };
/** Something to wait for, and the way to end the waiting. */
const gate = () => { let open; return [new Promise(ok => { open = ok; }), open]; };
/** Keeps the requests to an address waiting. */
const hold = (url, held) => page => page.route(url, async r => { await held; await r.continue().catch(() => {}); });

// ---------- the agreed list ----------
const TESTS = [
  [90, 'webkit', async t => {
    const career = t.careers[0];
    const [held, answer] = gate();
    let page = await t.open({ before: hold('**/api/me', held) });
    t.check(!await page.locator(ACCOUNT).count() && await page.evaluate(() => { document.querySelector('.gf h1').mine = true; return true; }), 'no button before the server has answered');
    answer(); await page.waitForSelector(ACCOUNT);
    t.check(await page.evaluate(() => document.querySelector('.gf h1').mine === true), 'the button comes without drawing the page anew');
    await t.look(page, 'the front page without a career', '.herobar');
    page = await t.open({ career });
    await page.waitForSelector(ACCOUNT);
    await t.look(page, 'the front page with a career', '.herobar');
    page = await t.open({ career, who: await t.person({ username: `${LONG.slice(0, 23)}${t.lang}${String(t.size[0]).padStart(5, '0')}` }) });
    await page.waitForSelector(`${ACCOUNT} [translate=no]`);
    await t.look(page, 'the front page with a name of 30 letters', '.herobar');
    const name = await page.locator(`${ACCOUNT} [translate=no]`).evaluate(el => ({ cut: el.scrollWidth > el.clientWidth, dots: getComputedStyle(el).textOverflow, size: el.textContent.length }));
    t.check(name.size === 30 && (!name.cut || name.dots === 'ellipsis'), `a name of 30 letters ends in dots when there is no room ${JSON.stringify(name)}`);
  }],
  [91, 'webkit', t => states(t)], // and 92, in the same walk
  [91, 'chromium', t => states(t)],
  [93, 'webkit', async t => {
    const page = await t.open({ career: t.careers[0] }), username = `fresh${t.lang}${t.size[0]}`;
    await newAccount(page, { username });
    await gone(page);
    t.check(await shownName(page) === username, 'the front page shows the name');
    await until(() => page.evaluate(() => window.Gaffer.Account.state === 'ok'), 'saved'); // WebKit on Linux calls a request that a reload cuts off an error
    await page.reload();
    t.check(await shownName(page) === username, 'after a reload too');
    const me = await page.evaluate(() => fetch('/api/me').then(r => r.json()));
    t.check(me.user?.username === username && me.user.gmail === null, 'the server knows who it is, and that there is no gmail');
  }],
  [94, 'webkit', async t => {
    const page = await t.open();
    await page.click(ACCOUNT); await page.click('.sheet [data-do="signmode:new"]');
    for (const [typed, want] of [['', '---'], ['ab', '-ab'], ['abc!def', 's-b'], ['1234567', 'sa-'], ['Minh123', 's-b'], ['minh123', 'sab'], [LONG, 'sab'], [`${LONG}x`, '-ab'], ['minh 12', 's-b']]) {
      await page.fill('.sheet [name=username]', typed);
      const [got, told] = await page.evaluate(() => { const l = ['size', 'signs', 'letter'].map(k => document.querySelector(`.sheet [data-rule=${k}]`)); return [l.map((el, i) => el.classList.contains('good') ? 'sab'[i] : '-').join(''), l.map(el => el.querySelector('.sr')?.textContent.trim() ? 1 : 0).join('')]; });
      t.check(got === want, `the rules for "${typed}" are ${want}, seen ${got}`);
      t.check(told === got.replace(/\w/g, 1).replace(/-/g, 0), `and not by colour alone for "${typed}"`);
    }
    await page.fill('.sheet [name=username]', 'ab');
    const shape = await page.evaluate(() => ['size', 'signs'].map(k => { const c = getComputedStyle(document.querySelector(`.sheet [data-rule=${k}]`), '::before'); return `${c.content}`; }));
    t.check(shape[0] !== shape[1], `a rule that is met has another sign ${shape}`);
    await page.fill('.sheet [name=password]', 'seven77');
    t.check(!await page.locator('.sheet [data-rule=length].good').count(), 'seven letters are not enough for a password');
    await page.fill('.sheet [name=password]', 'eight888');
    t.check(await page.locator('.sheet [data-rule=length].good').count() === 1, 'eight are');
  }],
  [95, 'webkit', async t => {
    const who = await t.person(), page = await t.open();
    await signIn(page, { ...who, password: 'not this one' });
    t.check((await mistake(page, 'password')).length > 10, 'the mistake stands under the password');
    t.check(await page.inputValue('.sheet [name=username]') === who.username, 'the name is still there');
    t.check(!(await t.get('/api/me')).data.user && await page.locator('.sheet form').count() === 1, 'nobody is signed in and the sheet is open');
    await page.fill('.sheet [name=password]', PASSWORD);
    t.check(await page.getAttribute('.sheet [name=password]', 'aria-invalid') !== 'true', 'typing takes the mistake away');
    await page.click('.sheet form .go'); await gone(page);
    t.check(await shownName(page) === who.username, 'the right password works');
    // other mistakes, each under its own field
    const other = await t.open();
    await newAccount(other, { username: who.username });
    t.check((await mistake(other, 'username')).length > 10, 'a name that is taken: under the name');
    await other.fill('.sheet [name=username]', `${who.username}x`); await other.fill('.sheet [name=password]', 'short'); await other.click('.sheet form .go');
    t.check(/8/.test(await mistake(other, 'password')), 'a short password: under the password, with the number of letters');
    await other.fill('.sheet [name=password]', PASSWORD); await other.fill('.sheet [name=gmail]', 'someone@example.com'); await other.click('.sheet form .go');
    t.check(/gmail\.com/.test(await mistake(other, 'gmail')), 'another mail address: under gmail, with an example');
    for (let i = 0; i < 10; i++) await t.post('/api/login', { username: who.username, password: 'wrong again' });
    const third = await t.open();
    await signIn(third, who);
    const wait = await (await third.waitForFunction(() => [...document.querySelectorAll('.sheet form [role=alert]')].map(x => x.textContent.trim()).filter(Boolean).join(' '))).jsonValue();
    t.check(/\b1[45]\b/.test(wait), `too many tries: it says how long to wait: ${wait}`);
  }],
  [96, 'webkit', async t => {
    const who = await t.person(), sent = [], [held, answer] = gate(), page = await t.open({ before: hold('**/api/login', held) });
    page.on('request', r => { if (r.url().endsWith('/api/login')) sent.push(r.method()); });
    await page.click(ACCOUNT); await page.fill('.sheet [name=username]', who.username); await page.fill('.sheet [name=password]', PASSWORD);
    await page.press('.sheet [name=password]', 'Enter');
    await page.waitForFunction(() => document.querySelector('.sheet form .go')?.disabled);
    t.check(true, 'Enter sends, and the button is off while it does');
    await page.press('.sheet [name=password]', 'Enter');
    await page.evaluate(() => { const b = document.querySelector('.sheet form .go'); b.click(); b.form.requestSubmit(); });
    answer(); await gone(page);
    t.check(sent.length === 1, `sent once: ${sent.length}`);
    const [kept, on] = gate(), again = await t.open({ before: hold('**/api/register', kept) }), made = [];
    again.on('request', r => { if (r.url().endsWith('/api/register')) made.push(r.method()); });
    await again.click(ACCOUNT); await again.click('.sheet [data-do="signmode:new"]');
    await again.fill('.sheet [name=username]', `${who.username}b`); await again.fill('.sheet [name=password]', PASSWORD);
    await again.locator('.sheet form .go').dblclick(); on();
    await gone(again);
    t.check(made.length === 1 && await shownName(again) === `${who.username}b`, `a double press makes one account: ${made.length}`);
  }],
  [97, 'webkit', async t => {
    const page = await t.open(), form = () => page.evaluate(() => [...document.querySelectorAll('.sheet form input')].map(i => [i.name, i.type, i.autocomplete, i.getAttribute('autocapitalize'), i.labels.length, !!i.labels[0]?.offsetHeight].join()));
    await page.click(ACCOUNT);
    t.check(String(await form()) === 'username,text,username,none,1,true,password,password,current-password,none,1,true', `the fields to sign in: ${await form()}`);
    t.check(await page.evaluate(() => { const f = document.querySelector('.sheet form'); return f.method === 'post' && f.querySelector('.go').type === 'submit'; }), 'a real form that never puts a password in an address');
    await page.fill('.sheet [name=username]', 'keepsme'); await page.fill('.sheet [name=password]', PASSWORD);
    const words = () => page.locator('.sheet [data-do=peek]').evaluate(b => `${b.textContent}|${b.getAttribute('aria-pressed')}`), hidden = await words();
    await page.click('.sheet [data-do=peek]');
    t.check(await page.getAttribute('.sheet [name=password]', 'type') === 'text' && await page.inputValue('.sheet [name=password]') === PASSWORD && await words() !== hidden, 'the password can be shown');
    await page.click('.sheet [data-do=peek]');
    t.check(await page.getAttribute('.sheet [name=password]', 'type') === 'password' && await words() === hidden, 'and hidden again');
    await page.click('.sheet [data-do="signmode:new"]');
    t.check(await page.inputValue('.sheet [name=username]') === 'keepsme', 'the name stays when changing to a new account');
    t.check(String(await form()) === 'username,text,username,none,1,true,password,password,new-password,none,1,true,gmail,email,email,none,1,true', `the fields of a new account: ${await form()}`);
    t.check(!await page.locator('.sheet form .hint').count(), 'no notes under the fields of a new account');
    await page.click('.sheet [data-do="signmode:in"]');
    t.check(await page.inputValue('.sheet [name=username]') === 'keepsme', 'and back');
    await page.keyboard.press('Escape'); await gone(page);
    t.check(true, 'Escape closes it');
  }],
  [98, 'chromium', async t => {
    const page = await t.open(), key = k => page.keyboard.press(k), at = () => page.evaluate(() => { const el = document.activeElement; return el.dataset?.do || el.name || (el.matches?.('.go') ? 'go' : el.tagName); });
    const reach = async (want, most = 14) => { const seen = []; for (let i = 0; i < most; i++) { await key('Tab'); const now = await at(); seen.push(now); if (now === want) return true; } t.check(false, `Tab reaches ${want}, seen ${seen}`); return false; };
    await page.waitForSelector(ACCOUNT);
    await reach('account'); await key('Enter');
    await page.waitForSelector('.sheet form');
    const box = await page.evaluate(() => { const d = document.querySelector('.sheet [role=dialog]'), h = document.getElementById(d.getAttribute('aria-labelledby')); return [d.getAttribute('aria-modal'), h?.textContent.trim().length > 3, d.contains(document.activeElement)].join(); });
    t.check(box === 'true,true,true', `a dialog with a name, and the keyboard is in it: ${box}`);
    await reach('signmode:new'); await key('Enter');
    await reach('username'); await page.keyboard.type('Me');
    await reach('password'); await page.keyboard.type('short');
    await key('Enter');
    const first = await mistake(page, 'username');
    t.check(first.length > 5 && await at() === 'username', `the first mistake has the keyboard: ${first}`);
    t.check(await page.evaluate(() => [...document.querySelectorAll('.sheet .oops')].filter(x => x.textContent.trim()).every(x => x.getAttribute('role') === 'alert')), 'mistakes are read out');
    t.check(await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; }), 'one can see where the keyboard is');
    const outside = [];
    for (let i = 0; i < 16; i++) { await key('Tab'); const there = await page.evaluate(() => { const el = document.activeElement; return el === document.body || !!el.closest('.sheet') ? '' : el.outerHTML.slice(0, 60); }); if (there) outside.push(there); }
    t.check(!outside.length, `Tab stays in the dialog ${outside[0] || ''}`);
    await page.focus('.sheet [name=username]'); await key('ControlOrMeta+a'); await page.keyboard.type(`keys${t.lang}${t.size[0]}`);
    await reach('password'); await key('ControlOrMeta+a'); await page.keyboard.type(PASSWORD);
    await reach('go'); await key('Enter'); await gone(page);
    await until(async () => await at() === 'account', 'the keyboard goes back to the button');
    t.check(await page.locator('.toast[role=status]').count() === 1, 'the news is read out');
    await key('Enter'); await page.waitForSelector('.sheet [data-do=signout]');
    await key('Escape'); await gone(page);
    t.check(await at() === 'account', 'Escape goes back to the button');
    await key('Enter'); await reach('signout'); await key('Enter');
    await until(async () => !await page.locator(`${ACCOUNT} [translate=no]`).count(), 'signed out by keyboard');
    t.check(true, 'signed out by keyboard');
  }],
  [99, 'webkit', async t => {
    const [a, b] = t.careers, card = (page, side) => page.locator(`.sheet .side[data-side=${side}]`), titles = page => page.locator('.sheet .side h3').allTextContents(), sheet = page => page.waitForSelector('.sheet .sides');
    const stored = async who => JSON.parse((await t.get(`/api/save?user=${who.username}`, who.cookie)).text || '{}');
    const two = async (more = {}) => { const who = await t.person(); await t.put(who, b); return { who, page: await t.open({ who, career: a, ...more }) }; };
    // two careers: what the cards say, later, and both choices
    const { who, page } = await two();
    await sheet(page);
    for (const [side, c] of [['here', a], ['there', b]]) {
      const text = await card(page, side).innerText();
      t.check(text.includes(c.club) && text.includes('2026/27') && new RegExp(`\\b${c.played}\\b`).test(text) && /\d\d:\d\d/.test(text) && await card(page, side).locator('.crest').count() === 1, `${side}: crest, club, season, matches and time: ${text.replace(/\s+/g, ' ')}`);
    }
    t.check(new Set(await titles(page)).size === 2, `each says where it is from: ${await titles(page)}`);
    const [x, y] = await Promise.all(['here', 'there'].map(s => card(page, s).boundingBox()));
    t.check(t.phone ? y.y >= x.y + x.height : Math.abs(x.y - y.y) < 2 && y.x >= x.x + x.width, t.phone ? 'one above the other' : 'side by side');
    t.check(await page.locator('.sheet .fate.safe').count() === 1, 'it says that the other one is kept as a safety copy');
    await page.click('.sheet .later'); await gone(page);
    t.check((await stored(who)).me === JSON.parse(b.text).me, 'later: the account still has its own career');
    await page.waitForSelector('main [data-do=which]'); await page.click('main [data-do=which]'); await sheet(page);
    t.check(true, 'it opens again from the front page');
    await page.click('.sheet .later'); await gone(page);
    await page.click(ACCOUNT); await page.click('.sheet [data-do=which]'); await sheet(page);
    t.check(true, 'and from the account');
    await page.click('.sheet [data-do="gowith:there"]'); await gone(page);
    await page.waitForFunction(name => document.querySelector('[data-do=resume]') && document.querySelector('.hero.mine h1')?.textContent.includes(name), b.club);
    await page.locator('#gf-copies .row span', { hasText: a.club }).waitFor();
    t.check(true, 'the career of the account goes on, the other one is a safety copy');
    const mine = await two();
    await sheet(mine.page); await mine.page.click('.sheet [data-do="gowith:here"]'); await gone(mine.page);
    await until(async () => (await stored(mine.who)).me === JSON.parse(a.text).me, 'the account gets the career of this browser');
    t.check(await mine.page.locator('[data-do=resume]').count() === 1 && await mine.page.locator('.hero.mine h1', { hasText: a.club }).count() === 1, 'the career of this browser goes on');
    // no room for copies
    const bare = await two({ before: p => p.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('no storage'); }; }) });
    await sheet(bare.page);
    t.check(await bare.page.locator('.sheet .fate.lost').count() === 1 && !await bare.page.locator('.sheet .fate.safe').count(), 'without room for a copy it says that the other one will be gone');
    // a career of somebody else
    const first = await t.person(), second = await t.person(), shared = await t.open({ who: first, career: a });
    await until(async () => (await stored(first)).me !== undefined, 'the first account gets the career');
    await shared.click(ACCOUNT); await shared.click('.sheet [data-do=signout]'); await until(async () => !await shared.locator(`${ACCOUNT} [translate=no]`).count(), 'signed out');
    await signIn(shared, second); await sheet(shared);
    t.check(await shared.locator('.sheet [data-do^="gowith:"]').evaluateAll(l => l.map(x => x.dataset.do).join()) === 'gowith:here,gowith:fresh', 'a career of another account: bring it along, or start afresh');
    await shared.click('.sheet [data-do="gowith:fresh"]'); await gone(shared);
    await shared.waitForSelector('.clubs [data-do^="preview:"]');
    t.check(!(await stored(second)).clubs, 'afresh: pick a club, and nothing of the other one is in this account');
    // a career that cannot be read
    const broken = async career => { const p = await t.person(); await t.put(p, { text: '{"v":1,"clubs":[],"players":[]}' }); return t.open({ who: p, career }); };
    const spoiled = await broken(a); await sheet(spoiled);
    t.check(await spoiled.locator('.sheet [data-do^="gowith:"]').evaluateAll(l => l.map(x => x.dataset.do).join()) === 'gowith:here', 'a damaged career in the account: only the one from here can be chosen');
    const empty = await broken(null); await sheet(empty);
    t.check(!await empty.locator('.sheet [data-do^="gowith:"]').count() && await empty.locator('.sheet .side').count() === 1, 'and with nothing here there is nothing to choose, only to read');
    const damaged = await two({ career: { text: '{"v":1,"clubs":[],"players":[]}' } }); await sheet(damaged.page);
    t.check(await damaged.page.locator('.sheet [data-do^="gowith:"]').evaluateAll(l => l.map(x => x.dataset.do).join()) === 'gowith:there', 'a damaged career in this browser: only the one of the account can be chosen');
    await t.look(damaged.page, 'a damaged career in this browser', '.sheet .card'); await t.read(damaged.page, 'a damaged career in this browser', '.sheet .card', [b.club]);
    // never over a live match
    const [held, release] = gate(), late = await two({ before: hold('**/api/me', held) });
    await play(late.page); await late.page.evaluate(() => { const U = window.Gaffer.UI; U.pace = 0; U.toMatch(); U.show('home'); }); await late.page.click('.top [data-do=go]'); await late.page.waitForSelector('.live');
    release(); await late.page.waitForFunction(() => window.Gaffer.Account.choice); await late.page.waitForTimeout(600);
    t.check(!await late.page.locator('.sheet').count() && await late.page.locator('.live').count() === 1, 'during a match nobody asks');
    await late.page.evaluate(() => { const { actions } = window.Gaffer.UI; actions.lvskip(); actions.lvdone(); });
    await sheet(late.page);
    t.check(await late.page.locator('.top').count() === 1, 'after the match it does');
  }],
  [100, 'webkit', async t => {
    const [a, b] = t.careers, place = async (page, state, text) => {
      if (await page.locator('.sheet').count()) { await page.keyboard.press('Escape'); await gone(page); }
      if (!await page.locator('.top').count()) await play(page);
      await page.click('nav [data-do="tab:club"]');
      const panel = page.locator('main .panel [data-acc]');
      await until(async () => STATE[state].test(await panel.innerText()), `the Club page in the state ${state}: ${await panel.innerText().catch(() => 'nothing there')}`);
      t.check(true, `the Club page says it: ${state}`);
      if (t.phone) { await page.click('.top [data-do=menu]'); const row = await page.locator('.sheet [data-do="from:account"]').innerText(); t.check(STATE[state].test(row), `the menu too: ${row.replace(/\s+/g, ' ')}`); }
      await page.click(t.phone ? '.sheet [data-do="from:account"]' : 'main .panel [data-do=account]');
      await page.waitForSelector(state === 'idle' ? '.sheet form' : '.sheet [data-do=signout]');
      if (state !== 'idle') t.check(STATE[state].test(await page.locator('.sheet').innerText()), `and the account: ${state} ${text || ''}`);
    };
    const page = await t.open({ career: a }), who = await t.person();
    await place(page, 'idle');
    await page.fill('.sheet [name=username]', who.username); await page.fill('.sheet [name=password]', PASSWORD); await page.click('.sheet form .go'); await gone(page);
    await place(page, 'ok'); t.check(/\d\d:\d\d/.test(await page.locator('.sheet').innerText()), 'with the time it was saved');
    const [held, cut] = gate(); await page.route('**/api/save?*', async r => { await held; await r.abort().catch(() => {}); }); // on its way until the line is cut
    await page.evaluate(() => { window.Gaffer.W.career.d++; window.Gaffer.save(); }); await place(page, 'wait'); // only a career that has changed is sent
    await page.evaluate(() => { window.dispatchEvent(new Event('pagehide')); }); // it does not wait for its turn: up to 45 seconds after the last one
    cut(); await place(page, 'offline');
    await page.click('.sheet [data-do=signout]'); await gone(page); await place(page, 'idle');
    const other = await t.person(); await t.put(other, b);
    const asking = await t.open({ who: other, career: a }); await asking.waitForSelector('.sheet .sides'); await place(asking, 'ask');
    const full = await t.person(); await t.put(full, b);
    await place(await t.open({ who: full, before: p => p.addInitScript(key => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === key) throw new DOMException('full', 'QuotaExceededError'); return set.call(this, k, v); }; }, SAVE) }), 'full');
  }],
  [101, 'chromium', async t => {
    const who = await t.person(), page = await t.open({ career: t.careers[0] }), seen = [];
    await signIn(page, who); await gone(page); await until(async () => await page.evaluate(() => window.Gaffer.Account.state === 'ok'), 'saved');
    await page.waitForLoadState('networkidle'); // what the game itself still asks comes with the cookie, and the browser says that it is from here
    t.server.prependListener('request', req => req.headers['sec-fetch-site'] !== 'same-origin' && seen.push([req.method, req.url.split('?')[0], /iam_token/.test(req.headers.cookie || ''), req.headers.origin || '']));
    const evil = http.createServer((req, res) => res.writeHead(200, { 'Content-Type': 'text/html' }).end(`<form method="post" action="${t.base}/api/logout"><input name="a" value="b"></form><img src="${t.base}/api/me">`));
    await new Promise(ok => evil.listen(0, 'localhost', ok));
    try {
      const other = await page.context().newPage(), home = `http://localhost:${evil.address().port}/`;
      await other.goto(home);
      await other.evaluate(async base => { for (const [url, o] of [['/api/me', {}], ['/api/logout', { method: 'POST' }], [`/api/save?user=x&version=1`, { method: 'POST', body: 'x' }]]) await fetch(base + url, { mode: 'no-cors', credentials: 'include', ...o }).catch(() => {}); }, t.base);
      await Promise.all([other.waitForURL(`${t.base}/**`), other.evaluate(() => document.forms[0].submit())]);
      const calls = seen.filter(([, url]) => url.startsWith('/api/'));
      t.check(calls.length >= 5 && calls.every(c => !c[2]), `${calls.length} calls from another site, none with the cookie: ${calls.filter(c => c[2]).join(' | ')}`);
    } finally { evil.closeAllConnections(); evil.close(); }
    await page.reload();
    t.check(await shownName(page) === who.username, 'and still signed in');
  }],
  [102, 'webkit', async t => {
    const page = await t.open({ url: FILE }), asked = [];
    page.on('request', r => { if (/\/api\//.test(r.url())) asked.push(r.url()); });
    if (await page.evaluate(l => { window.Lang.set(l); return true; }, t.lang)) await page.waitForTimeout(500);
    t.check(await page.evaluate(() => window.Gaffer.Account?.on === false), 'the game knows that there are no accounts here');
    t.check(!await page.locator(ACCOUNT).count() && !asked.length, 'no button to sign in');
    await page.locator('[data-do^="preview:"]').nth(2).click(); await page.click('[data-do^="hire:"]'); await page.waitForSelector('.top');
    await page.click('nav [data-do="tab:club"]');
    t.check(!await page.locator('main [data-do=account]').count(), 'nor on the Club page');
    if (t.phone) { await page.click('.top [data-do=menu]'); t.check(await page.locator('.sheet .kinds button').count() > 2 && !await page.locator('.sheet [data-do="from:account"]').count(), 'nor in the menu'); }
    await page.reload(); await page.waitForSelector('.top');
    t.check(await page.locator('nav [data-do="tab:club"][aria-current]').count() === 1, 'the career goes on after a reload, on the same page');
  }],
  [103, 'webkit', async t => {
    const page = await t.open(), username = `travel${t.lang}${t.size[0]}`, me = p => p.evaluate(() => { const { W, club } = window.Gaffer; return JSON.stringify([club(W.me).n, W.season, W.step, W.day, W.career, W.log?.length]); });
    await newAccount(page, { username }); await gone(page);
    await page.locator('[data-do^="preview:"]').nth(2).click(); await page.click('[data-do^="hire:"]'); await page.waitForSelector('.top');
    await page.evaluate(() => { const U = window.Gaffer.UI; U.pace = 0; U.toMatch(); U.show('home'); }); await page.click('.top [data-do=go]'); await page.waitForSelector('.live');
    await page.evaluate(() => { const { actions } = window.Gaffer.UI; actions.lvskip(); actions.lvdone(); });
    const was = await me(page);
    await page.waitForFunction(() => window.Gaffer.Account.state === 'ok', null, { timeout: 15000 });
    const b = await t.open({ on: t.chromium });
    await signIn(b, { username }); await b.waitForSelector('[data-do=resume]'); await play(b);
    t.check(await me(b) === was, `the other browser goes on where this one stopped: ${was} ${await me(b)}`);
    t.check(JSON.parse(was)[4].p === 1, 'with the match that was played');
    // the other one plays on: a page that is only refreshed takes the newer career without a question
    await b.evaluate(() => { const G = window.Gaffer; G.Market.playStep(null); G.save(); }); const on = await me(b);
    await b.waitForFunction(() => window.Gaffer.Account.state === 'ok', null, { timeout: 15000 });
    await page.reload(); await page.waitForSelector('.top');
    await until(async () => await me(page) === on, 'the newer career after a refresh');
    t.check(!await page.locator('.sheet').count() && await page.locator('.top').count() === 1, 'and a refresh here takes the newer career, without a question');
  }],
];
/** Walks through everything that is new on the screen: how it looks (91), and whether it is in the right language (92). */
async function states(t) {
  const [a, b] = t.careers, names = [a.club, b.club], sheet = '.sheet .card', look = async (page, name, where = sheet) => { await t.look(page, name, where); await t.read(page, name, where, names); };
  const page = await t.open({ career: a });
  await page.waitForSelector(ACCOUNT); await look(page, 'the button', '.herobar');
  await page.click(ACCOUNT); await look(page, 'the sheet to sign in');
  await page.click('.sheet form .go'); await mistake(page, 'username'); await look(page, 'the sheet with nothing filled in');
  await page.click('.sheet [data-do="signmode:new"]'); await look(page, 'the sheet for a new account');
  await page.fill('.sheet [name=username]', 'Me!'); await page.fill('.sheet [name=password]', 'short'); await page.fill('.sheet [name=gmail]', 'me@example.com'); await page.click('.sheet form .go');
  await mistake(page, 'username'); await look(page, 'the sheet with mistakes');
  await page.fill('.sheet [name=username]', `states${t.lang}${t.size[0]}`); await page.fill('.sheet [name=password]', PASSWORD); await page.click('.sheet form .go');
  await mistake(page, 'gmail'); await look(page, 'a mistake in the gmail');
  const who = await t.person({ gmail: `a.long.address.of.a.manager.${t.lang}${t.size[0]}${++people}@gmail.com` });
  await page.fill('.sheet [name=gmail]', who.gmail); await page.click('.sheet form .go'); await mistake(page, 'gmail'); await look(page, 'a gmail that is taken');
  await page.fill('.sheet [name=username]', who.username); await page.click('.sheet form .go'); await mistake(page, 'username'); await look(page, 'a name that is taken');
  await page.click('.sheet [data-do="signmode:in"]'); await page.fill('.sheet [name=password]', 'not this one'); await page.click('.sheet form .go'); await mistake(page, 'password'); await look(page, 'a wrong password');
  await page.route('**/api/login', r => r.abort()); await page.fill('.sheet [name=password]', PASSWORD); await page.click('.sheet form .go');
  await page.waitForFunction(() => document.querySelector('.sheet form > .oops')?.textContent.trim()); await look(page, 'no answer from the server');
  await page.unroute('**/api/login'); await page.click('.sheet form .go'); await gone(page); await look(page, 'the news after signing in', '.toast');
  await until(() => page.evaluate(() => window.Gaffer.Account.state === 'ok'), 'saved');
  await page.click(ACCOUNT); await look(page, 'the account');
  await page.click('.sheet [data-do=signout]'); await gone(page); await look(page, 'the news after signing out', '.toast');
  await play(page); await page.click('nav [data-do="tab:club"]'); await look(page, 'the Club page', 'main .panel:has([data-acc])');
  if (t.phone) { await page.click('.top [data-do=menu]'); await look(page, 'the menu'); }
  // the choices
  const asks = async (name, p, career, more) => { const q = await t.open({ who: p, career, ...more }); await q.waitForSelector('.sheet .sides'); await look(q, name); return q; };
  const fresh = async text => { const p = await t.person(); await t.put(p, { text }); return p; }, bad = '{"v":1,"clubs":[],"players":[]}';
  const two = await asks('two careers', await fresh(b.text), a);
  await two.click('.sheet .later'); await gone(two); await look(two, 'the reminder on the front page', 'main .msg'); await two.click(ACCOUNT); await look(two, 'the account with a choice to make');
  await asks('two careers and no room for a copy', await fresh(b.text), a, { before: p => p.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('no storage'); }; }) });
  await asks('a damaged career in the account', await fresh(bad), a);
  await asks('a damaged career and none here', await fresh(bad), null);
  const c = await t.open({ who: await t.person(), career: a }); await until(() => c.evaluate(() => window.Gaffer.Account.state === 'ok'), 'saved');
  await c.click(ACCOUNT); await c.click('.sheet [data-do=signout]'); await gone(c); await signIn(c, await t.person()); await c.waitForSelector('.sheet .sides'); await look(c, 'a career of another account');
}

(async () => {
  await db.openDatabase();
  const other = await chromium.launch(), lanes = await Promise.all(Array.from({ length: LANES }, () => webkit.launch())); // a WebKit for every lane: one for all of them is slow
  const shared = { chromium: other, words: english(), careers: await twoCareers(other) };
  const jobs = TESTS.filter(([n]) => !only || n === only).flatMap(test => SIZES.flatMap(size => ['en', 'vi'].map(lang => lane => run(test, size, lang, { webkit: lane, ...shared }))));
  await Promise.all(lanes.map(async lane => { while (jobs.length) await jobs.shift()(lane); }));
  await Promise.all([other, ...lanes].map(b => b.close()));
  await db.closeDatabase();
  for (const [n, [good, bad]] of Object.entries(count)) say(`${n}: ${good} ok, ${bad} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
