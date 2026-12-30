// Every page in a real browser, on two phones and on a computer, in English and Vietnamese. Run: cd tests && npm install && npx playwright install webkit && node pages.js
const fs = require('fs'), path = require('path'), { webkit } = require('playwright');
const ROOT = path.join(__dirname, '..'), URL = `file://${ROOT}/index.html`, SMALL = [320, 640], PHONE = [390, 844], SCREEN = [1280, 900], TABS = ['home', 'squad', 'market', 'calendar', 'comps', 'club'];
const VISITS = [...[SMALL, PHONE, SCREEN].flatMap(size => ['en', 'vi'].map(lang => ({ size, lang, league: 'ENG' }))), { size: PHONE, lang: 'vi', league: 'VIE' }, { size: SMALL, lang: 'en', league: 'ENG2' }];
/** The parts of the tabs: what to press, and what the page is called in the results. */
const PARTS = { squad: ['squadview:men', 'squadview:stats', 'squadview:sets'], market: ['view:all', 'view:star', 'view:mine'], comps: ['compview:rounds', 'compview:fixtures', 'compview:players', 'lead:all', 'lead:mine', 'compview:tables'], club: ['clubtab:money', 'clubtab:deals', 'clubtab:build', 'clubtab:staff', 'clubtab:career'] };
const NEAR = 60; // so many pixels a page may be off after a refresh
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
/** What is too small to press or to read: buttons and fields under 44 px, text under 13 px, text in fields under 16 px (a phone would zoom in). */
const tooSmall = () => {
  const out = new Set(), seen = el => el.checkVisibility({ visibilityProperty: true }) && el.getClientRects().length, name = el => `${el.tagName.toLowerCase()} ${el.dataset?.do || el.dataset?.in || el.className?.baseVal || el.className || ''} "${(el.textContent || '').trim().slice(0, 20)}"`;
  for (const el of document.querySelectorAll('.gf :is(button,input,select,textarea,summary,a[href])')) { const r = el.getBoundingClientRect(); if (seen(el) && el.type !== 'file' && (r.height < 43.5 || r.width < 43.5)) out.add(`${Math.round(r.width)}x${Math.round(r.height)} ${name(el)}`); if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && seen(el) && parseFloat(getComputedStyle(el).fontSize) < 16) out.add(`field ${name(el)}`); }
  const walk = document.createTreeWalker(document.querySelector('.gf'), NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.data.trim() && !n.parentElement.closest('svg,script,style,option') && seen(n.parentElement) && parseFloat(getComputedStyle(n.parentElement).fontSize) < 13) out.add(`text ${name(n.parentElement)}`);
  return [...out];
};
/** Where the manager is: the tab, how far down, and what stands there first. */
const place = () => ({ tab: document.querySelector('nav [aria-current]')?.dataset.do, y: document.querySelector('.gf').scrollTop, words: document.querySelector('main').innerText.slice(0, 200) });

async function visit(browser, { size: [width, height], lang, league }, words) {
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage(), errors = [], at = `${width} ${lang} ${league}`;
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(l => localStorage.setItem('arcade.lang', l), lang);
  await page.goto(URL);
  const look = async name => {
    check(await page.evaluate(() => { const r = document.querySelector('.gf'); return r.scrollWidth <= r.clientWidth; }), `${at}: ${name} fits`);
    const cut = await page.evaluate(() => [...document.querySelectorAll('.slide [aria-pressed=true]')].filter(b => { const r = b.getBoundingClientRect(), s = b.closest('.slide').getBoundingClientRect(); return r.left < s.left - 1 || r.right > s.right + 1; }).map(b => b.textContent)); check(!cut.length, `${at}: ${name} shows the chosen tab ${cut.join(' | ')}`);
    const small = await page.evaluate(tooSmall); check(!small.length, `${at}: ${name} can be pressed and read ${small.slice(0, 3).join(' | ')}`);
    if (lang === 'vi' && await page.evaluate(() => !!window.Gaffer.W)) { const left = await page.evaluate(leftovers, words); check(!left.length, `${at}: ${name} is translated ${left.slice(0, 3).join(' | ')}`); }
  };
  await page.waitForSelector('[data-do^="preview:"]');
  if (league !== 'ENG') { await page.click(`[data-do="choose:${league.slice(0, 3)}"]`); if (league.length > 3) await page.click(`[data-do="choose:${league}"]`); }
  await look('the choice of a club');
  await page.locator('[data-do^="preview:"]').nth(2).click();
  await look('a club to choose');
  await page.click('[data-do^="hire:"]');
  await page.waitForSelector('.top');
  check(await page.evaluate(() => { const G = window.Gaffer; return G.club(G.W.me).lg; }) === league, `${at}: the career is in the right league`);
  for (const tab of TABS) {
    await page.click(`nav [data-do="tab:${tab}"]`); await look(tab);
    for (const part of PARTS[tab] || []) { await page.click(`main [data-do="${part}"]`); await look(`${tab}, ${part}`); }
    await page.evaluate(() => { document.querySelector('.gf').scrollTop = 150; });
    const was = await page.evaluate(place); await page.reload(); await page.waitForSelector('.top'); const is = await page.evaluate(place);
    check(is.tab === was.tab && Math.abs(is.y - was.y) <= NEAR && is.words === was.words, `${at}: ${tab} comes back after a refresh ${was.tab} ${was.y}, ${is.tab} ${is.y}`);
  }
  await page.click('nav [data-do="tab:home"]'); await page.evaluate(() => window.Gaffer.UI.actions.papers()); await look('the news'); await page.evaluate(() => window.Gaffer.UI.closeSheet());
  await page.click('nav [data-do="tab:squad"]');
  await page.evaluate(() => window.Gaffer.UI.actions.player(window.Gaffer.squad(window.Gaffer.W.me)[3].i));
  await look('a player');
  await page.click('.sheet [data-do^="versus:"]'); await look('two players side by side');
  await page.evaluate(() => { window.Gaffer.UI.closeSheet(); window.Gaffer.UI.actions.menu(); }); await look('the menu');
  await page.click('.sheet [data-do="from:exit"]'); await page.waitForSelector('[data-do=resume]'); await page.reload();
  check(await page.locator('[data-do=resume]').isVisible(), `${at}: the career is there after a reload`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 3).join(' | ')}`);
}
/** Safari has the least room of all browsers: the largest career, every league and a whole season, has to fit. */
async function room(browser) {
  const page = await (await browser.newContext()).newPage(); await page.goto(URL); await page.waitForSelector('[data-do^="preview:"]');
  const kept = await page.evaluate(() => {
    const G = window.Gaffer, play = () => { while (G.W.cal[G.W.step].k !== 'end') { G.Market.playStep(null); G.W.inbox = []; } };
    G.newWorld(G.parse().clubs.find(c => c.n === 'Liverpool').id, '', false); G.Season.startSeason(); play(); const end = G.save(); G.Season.closeSeason(); G.Season.rollover(); G.W.inbox = [];
    return [end, G.save(), localStorage.getItem('arcade.gaffer.save').length];
  });
  check(kept[0] && kept[1], `a season with all leagues is stored in WebKit, ${(kept[2] / 1e6).toFixed(1)} million letters`);
}
(async () => {
  const browser = await webkit.launch(), words = english(), jobs = [...VISITS.map(v => () => visit(browser, v, words)), () => room(browser)];
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
