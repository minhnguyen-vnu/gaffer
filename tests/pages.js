// Every page in a real browser, on two phones and on a computer, in English and Vietnamese. Run: cd tests && npm install && npx playwright install webkit && node pages.js
const fs = require('fs'), path = require('path'), { webkit } = require('playwright');
const ROOT = path.join(__dirname, '..'), URL = `file://${ROOT}/index.html`, SIZES = [[320, 640], [390, 844], [1280, 900]], TABS = ['home', 'squad', 'market', 'calendar', 'comps', 'club'];
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

/** English words of the book that are no Vietnamese words: one of them on a Vietnamese page means a missing translation. */
function english() {
  const book = {}, words = s => s.toLowerCase().match(/[\p{L}']+/gu) || [];
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.startsWith('vi-'))) new Function('Lang', fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'))({ add: (code, pairs) => Object.assign(book, pairs) });
  const other = new Set(Object.values(book).flatMap(words));
  return [...new Set(Object.keys(book).flatMap(k => words(k.replace(/^[a-z.#][\w.#-]*@/, ''))).filter(w => w.length > 2 && !other.has(w)))];
}
/** Texts on the page with an English word that is not part of a name. */
const leftovers = list => {
  const known = new Set(list), names = new Set(), { W, UI, club } = window.Gaffer, out = new Set();
  for (const n of [...W.players.map(p => p.n), ...W.clubs.map(c => `${c.n} ${UI.shortName(club(c.id))} ${c.ground || ''}`)]) n.split(/[ '’-]/).forEach(w => names.add(w.toLowerCase()));
  const walk = document.createTreeWalker(document.querySelector('.gf'), NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) if (!n.parentElement.closest('svg,script,style,[translate=no]') && (n.data.match(/[\p{L}']+/gu) || []).some(w => w !== w.toUpperCase() && known.has(w.toLowerCase()) && !names.has(w.toLowerCase()))) out.add(n.data.trim());
  return [...out];
};
async function visit(browser, [width, height], lang, words) {
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage(), errors = [], at = `${width} ${lang}`;
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(l => localStorage.setItem('arcade.lang', l), lang);
  await page.goto(URL);
  const look = async name => {
    check(await page.evaluate(() => { const r = document.querySelector('.gf'); return r.scrollWidth <= r.clientWidth; }), `${at}: ${name} fits`);
    if (lang === 'vi' && await page.evaluate(() => !!window.Gaffer.W)) { const left = await page.evaluate(leftovers, words); check(!left.length, `${at}: ${name} is translated ${left.slice(0, 3).join(' | ')}`); }
  };
  await page.locator('[data-do^="preview:"]').nth(2).click();
  await page.click('[data-do^="hire:"]');
  await page.waitForSelector('.top');
  for (const tab of TABS) { await page.click(`nav [data-do="tab:${tab}"]`); await look(tab); }
  await page.click('nav [data-do="tab:squad"]');
  for (const view of ['men', 'stats', 'sets']) { await page.click(`[data-do="squadview:${view}"]`); await look(`squad, ${view}`); }
  await page.evaluate(() => window.Gaffer.UI.actions.player(window.Gaffer.squad(window.Gaffer.W.me)[3].i));
  await look('a player');
  await page.reload();
  check(await page.locator('[data-do=resume]').isVisible(), `${at}: the career is there after a reload`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 3).join(' | ')}`);
}
(async () => {
  const browser = await webkit.launch(), words = english();
  await Promise.all(SIZES.flatMap(size => ['en', 'vi'].map(lang => visit(browser, size, lang, words))));
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
