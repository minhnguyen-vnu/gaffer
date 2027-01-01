// One account on two devices, in real browsers: the careers of the shelf, earlier states, the choices of the player, and the page of a manager. It starts the real server itself.
// It needs a MySQL to play with: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD. Run: cd tests && node careers.js
const { webkit, chromium } = require('playwright'), db = require('../server/test/helper');
const PASSWORD = 'open sesame 26', PATIENCE = 20000, WIDE = 1000, PICTURES = process.env.PICTURES;
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };
/** What sticks out of the page or the open dialog, or is too small for a finger. */
const wrong = () => {
  const gf = document.querySelector('.gf'), box = document.querySelector('.sheet .card') || gf.querySelector('main'), out = gf.scrollWidth > gf.clientWidth ? ['too wide'] : [];
  for (const el of box.querySelectorAll('button, summary, td, .row > *')) {
    const r = el.getBoundingClientRect(), name = (el.textContent || el.ariaLabel || '').trim().slice(0, 24);
    if (!r.width) continue;
    if (r.right > innerWidth + .6 || r.left < -.6) out.push(`"${name}" sticks out`);
    if (el.matches('button:not(.link), summary') && r.height < 43.9) out.push(`"${name}" is ${Math.round(r.height)} high`);
  }
  return out;
};
async function walk(browser, [width, height], lang) {
  const closers = [], { base, server } = await db.serve({ after: f => closers.unshift(f) }, { keep: true, remember: 3e4 }), at = `${browser.browserType().name()} ${width} ${lang}`, name = `boss${browser.browserType().name()}${width}`, errors = [];
  const device = async own => {
    const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: width < WIDE, isMobile: width < WIDE, serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage();
    page.setDefaultTimeout(PATIENCE); page.on('pageerror', e => errors.push(e.message));
    if (own) await page.addInitScript(l => { if (!localStorage.getItem('arcade.lang')) localStorage.setItem('arcade.lang', l); }, lang);
    await page.goto(base); await page.waitForSelector('.herobar [data-do=account]');
    return page;
  };
  const sign = async (page, mode) => {
    await page.click('.herobar [data-do=account]'); if (mode === 'new') await page.click('.sheet [data-do="signmode:new"]');
    await page.fill('.sheet [name=username]', name); await page.fill('.sheet [name=password]', PASSWORD); await page.click('.sheet form .go'); await page.waitForSelector('.sheet', { state: 'detached' });
  };
  const look = async (page, what) => { await page.waitForTimeout(100); const l = await page.evaluate(wrong); check(!l.length, `${at}: ${what} ${l.slice(0, 3).join(', ')}`); if (PICTURES) await page.screenshot({ path: `${PICTURES}/${name}-${what.replace(/\W+/g, '-')}.png` }); };
  /** Takes a job by the buttons of the game, so that the present career goes to the shelf. */
  const begin = async (page, club, steps) => {
    await page.evaluate(c => { const G = window.Gaffer; return G.UI.actions.hire(G.parse().clubs.find(x => x.n === c).id); }, club);
    await page.evaluate(n => { const G = window.Gaffer; for (let i = 0; i < n || !G.W.career.p; i++) G.Market.playStep(null); G.W.inbox = []; G.save(); }, steps);
  };
  const calm = page => page.waitForFunction(() => window.Gaffer.Account.state === 'ok'), front = page => page.evaluate(() => { const G = window.Gaffer; G.save(); G.UI.title(); });
  const rows = page => page.locator('.shelf .row').allInnerTexts(), sent = async (page, n) => { // not waitForFunction: it takes the promise itself for a yes
    for (const end = Date.now() + PATIENCE; ; await page.waitForTimeout(100)) { if (await page.evaluate(async n => { const l = await window.Gaffer.Locker.list(); return l.length === n && l.every(m => m.far || m.up); }, n)) return; if (Date.now() > end) throw new Error('the shelf did not reach the account'); }
  };
  const now = page => page.evaluate(() => { const { W } = window.Gaffer; return `${W.clubs[W.me].n} ${W.career.p}`; });
  try {
    const one = await device(true);
    await begin(one, 'Brighton', 6); const first = await now(one); await begin(one, 'Arsenal', 3); const second = await now(one);
    await front(one); await one.waitForSelector('.shelf .row'); check((await rows(one)).length === 1, `${at}: a guest has the other career in his browser`);
    await sign(one, 'new'); await calm(one); await sent(one, 1); await look(one, 'the shelf is in the account');
    await one.evaluate(() => window.Gaffer.Sound.set(false));

    // the second device knows nothing: everything comes from the account
    const two = await device(false);
    await sign(two, 'in'); await calm(two); await two.waitForSelector('.shelf .row');
    check(await now(two) === second && /Brighton/.test((await rows(two))[0]), `${at}: both careers are on the second device`);
    await two.waitForFunction(l => window.Lang?.code === l || document.documentElement.lang === l, lang); await two.waitForFunction(() => !window.Gaffer.Sound.on); check(true, `${at}: language and sound have come along`);
    await two.waitForSelector('.shelf .row'); await two.click('.shelf [data-do^="takeup:far"]'); await two.waitForSelector('.top');
    check(await now(two) === first, `${at}: the one from the account goes on where it was (${await now(two)})`);
    await two.evaluate(() => { const G = window.Gaffer; for (let i = 0; i < 6; i++) G.Market.playStep(null); G.W.inbox = []; G.save(); }); const further = await now(two);
    await two.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await calm(two); await front(two); await sent(two, 1);
    check(/Arsenal/.test((await rows(two)).join()), `${at}: the other one waits now`);

    // back on the first device: the account has gone on, and nothing is lost here
    await one.reload(); await one.waitForFunction(w => { const { W } = window.Gaffer; return W?.cal && `${W.clubs[W.me].n} ${W.career.p}` === w; }, further);
    check(true, `${at}: the first device goes on with ${further}`);
    await front(one); await one.waitForFunction(() => document.querySelectorAll('.shelf .row').length === 1 && document.querySelector('.shelf').textContent.includes('Arsenal'));
    const all = await one.evaluate(async () => (await window.Gaffer.Locker.list()).map(m => m.c)); check(all.length === 1 && all[0] === 0, `${at}: every other career stands there once`);
    await one.waitForSelector('#gf-copies [data-do^="restore:far"]', { state: 'attached' }); if (!await one.locator('#gf-copies details').evaluate(d => d.open)) await one.click('#gf-copies summary'); await look(one, 'earlier states from the account');

    // deleting it on one device deletes it in the account, and it does not come back from the other one
    const bin = one.locator('.shelf .row', { hasText: 'Arsenal' }).locator('[data-do^=throwaway]'); await bin.click(); await one.waitForTimeout(600); await bin.click();
    await one.waitForFunction(() => !document.querySelector('.shelf')?.textContent.includes('Arsenal'));
    await two.evaluate(() => window.Gaffer.Locker.sync(true)); check(!(await db.rows('SELECT 1 FROM shelf s JOIN users u ON u.id = s.user_id WHERE u.username = ? AND s.club = 0', [name])).length, `${at}: a deleted career stays deleted`);
    await one.click('#gf-copies [data-do^="restore:far"]'); await one.waitForSelector('.top'); check(true, `${at}: an earlier state goes on (${await now(one)})`); await calm(one).catch(() => {});

    // the same career in an earlier state: the further one goes to the shelf and stays there
    const further2 = await one.evaluate(async () => { const G = window.Gaffer; for (let i = 0; i < 8; i++) G.Market.playStep(null); G.W.inbox = []; G.save(); window.dispatchEvent(new Event('pagehide')); return [G.W.id, G.W.career.p]; }); await calm(one); await one.waitForTimeout(300);
    await db.rows("UPDATE save_history h JOIN users u ON u.id = h.user_id SET h.data = (SELECT data FROM saves WHERE user_id = u.id), h.season = 2026 WHERE u.username = ?", [name]);
    await one.evaluate(() => { const G = window.Gaffer; for (let i = 0; i < 4 || G.W.career.p < 4; i++) G.Market.playStep(null); G.W.inbox = []; G.save(); }); const [id, p] = await one.evaluate(() => [window.Gaffer.W.id, window.Gaffer.W.career.p]);
    await front(one); await one.evaluate(() => window.Gaffer.Locker.sync(true)); const key = await one.evaluate(() => window.Gaffer.Locker.copies()[0].k);
    await one.evaluate(k => window.Gaffer.UI.actions.restore(k), key); await one.waitForTimeout(1500);
    const kept = await one.evaluate(async () => ({ now: [window.Gaffer.W.id, window.Gaffer.W.career.p], all: (await window.Gaffer.Locker.list()).map(m => `${m.id} ${m.p}`) }));
    check(kept.now[0] === id && kept.now[1] === further2[1] && p > further2[1] && kept.all.includes(`${id} ${p}`), `${at}: back from ${p} matches to ${kept.now[1]}, and the further one waits (${kept.all})`);

    // the page of a manager
    await server.idle(); await one.evaluate(() => { const G = window.Gaffer; if (G.UI.root.querySelector('.sheet')) G.UI.closeSheet(); G.UI.actions.ranks(); }); await one.click('.ranks [data-do=rank]'); await one.click('.ranks tr.me .mgr'); await one.waitForSelector('.manager');
    await look(one, 'the page of a manager'); await one.click('[data-do=rankback]'); await one.waitForSelector('.ranks.both'); check(true, `${at}: and back to the ranking`);

    // a match that is left in the middle goes on, on the other device
    await one.evaluate(() => { const G = window.Gaffer, U = G.UI; U.closeSheet(); G.W.guide = { seen: [], off: true }; G.UI.pace = 0; U.goOn(); U.toMatch(); G.W.inbox = []; U.show('home'); G.save(); window.dispatchEvent(new Event('pagehide')); }); await calm(one);
    await two.reload(); await two.waitForFunction(w => window.Gaffer.W?.cal && window.Gaffer.Account.state === 'ok' && `${window.Gaffer.W.clubs[window.Gaffer.W.me].n} ${window.Gaffer.W.career.p}` === w, await now(one));
    const score = page => page.evaluate(() => { const X = window.Gaffer.Live.L?.X || window.Gaffer.Halted.waiting()?.X; return X ? `${X.min}' ${X.h.goals}-${X.a.goals}` : null; }); check(await score(two) === null, `${at}: no match has begun yet`);
    await one.evaluate(() => { const G = window.Gaffer; for (let i = 0; i < 400 && !G.Live.L; i++) { G.UI.closeSheet(); G.W.inbox = []; G.UI.actions.go(); } const { L } = G.Live; L.run = false; L.P.cut(); while (L.X.min < 34) L.X.step().forEach(e => { e.shown = true; }); L.score = [L.X.h.goals, L.X.a.goals]; window.dispatchEvent(new Event('pagehide')); });
    const was = await score(one); for (let i = 0; i < 50 && !(await db.rows('SELECT 1 FROM live_matches WHERE minute >= 34')).length; i++) await one.waitForTimeout(100);
    await two.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await two.waitForFunction(() => window.Gaffer.Halted.waiting()).catch(() => {});
    check(was && await score(two) === was, `${at}: the match waits on the other device: ${was}, ${await score(two)}`);
    if (await two.locator('.top').count() === 0) await two.evaluate(() => window.Gaffer.UI.goOn()); await two.waitForSelector('.top .go'); const word = (await two.innerText('.top .go')).replace(/\s+/g, ' '); check(/3[4-6]'/.test(word), `${at}: the yellow button leads to it: ${word}`);
    await two.click('.top .go'); await two.waitForSelector('.live'); await two.evaluate(() => { const G = window.Gaffer, { L } = G.Live; L.P.cut(); while (!L.X.done) L.X.step().forEach(e => { e.shown = true; }); G.Halted.note(); G.Halted.clear(); });
    for (let i = 0; i < 50 && (await db.rows('SELECT 1 FROM live_matches')).length; i++) await two.waitForTimeout(100); check(!(await db.rows('SELECT 1 FROM live_matches l JOIN users u ON u.id = l.user_id WHERE u.username = ?', [name])).length, `${at}: a finished match does not wait anywhere`);
    check(!errors.length, `${at}: no errors ${errors.slice(0, 3).join(' | ')}`);
  } catch (e) { check(false, `${at}: ${e.message.slice(0, 500)}`); }
  for (const f of closers) await f();
}
async function run() {
  await db.openDatabase();
  const lanes = [[webkit, [390, 664], 'vi'], [webkit, [320, 568], 'en'], [chromium, [1280, 800], 'vi']];
  await Promise.all(lanes.map(async ([kind, size, lang]) => { const browser = await kind.launch(); try { await walk(browser, size, lang); } finally { await browser.close(); } }));
  await db.closeDatabase();
  process.stdout.write(failed ? `${failed} failed\n` : 'all good\n');
  process.exit(failed ? 1 : 0);
}
run().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
