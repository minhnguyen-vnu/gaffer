// A new man from the talks into the team, in a browser: node tests/signings.js
const path = require('path'), { webkit } = require('playwright'), URL = `file://${path.join(__dirname, '../index.html')}`, SIZES = [[1280, 800], [390, 664], [320, 568]];
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

async function visit(browser, [width, height]) {
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage(), at = `${width}x${height}`, errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.setDefaultTimeout(15000);
  await page.goto(URL); await page.waitForSelector('[data-do^="preview:"]');
  const man = await page.evaluate(() => {
    const G = window.Gaffer, U = G.UI, D = G.Deals;
    G.newWorld(G.parse().clubs.find(c => c.n === 'Brighton').id, '', true); G.Season.startSeason(); U.goOn(); U.prepare();
    const me = G.club(G.W.me); me.budget = 300000; me.wageCap *= 3; G.save();
    const p = G.W.players.find(q => q.pos === 'ST' && q.o > 82 && q.c >= 0 && q.lp < 0 && !G.Market.terms(q).no && !G.Stance.closed(q));
    U.show('market'); U.actions.talk(p.i); U.state.talk.cash = D.open(p).ask; U.actions.makeoffer(); const twice = document.createElement('button'); twice.dataset.sure = 1; U.actions.hisway(null, twice);
    return { i: p.i, n: p.n };
  });
  const box = await page.locator('.sheet .card').boundingBox();
  check(await page.locator('.sheet [data-do^="putin:"]').isVisible() && box.width <= width, `${at}: ${man.n} is signed, and there is a way into the team`);
  await page.click('.sheet [data-do=seesquad]');
  check(await page.locator(`main tr[data-do="player:${man.i}"]`).isVisible() && await page.locator('main .mans .tag', { hasText: 'New' }).count() > 0, `${at}: he is in the list of new players`);
  await page.click('[data-do="squadview:team"]'); await page.click(`main [data-do="putin:${man.i}"]`);
  check(await page.locator(`.pitch [data-do="slot:${man.i}"]`).count() === 1, `${at}: one tap on the squad page puts him on the pitch`);
  check(!await page.locator(`main [data-do="putin:${man.i}"]`).count(), `${at}: then the reminder is gone`);
  await page.click('main [data-do=undo]');
  check(!await page.locator(`.pitch [data-do="slot:${man.i}"]`).count(), `${at}: and there is a way back`);
  // the front page: nothing is wider than the career itself
  await page.evaluate(() => { window.Gaffer.UI.actions.front(); document.querySelector('main').insertAdjacentHTML('beforeend', '<div data-acc="ranks"><section class="panel"><button class="row"><span>Ranking of managers</span></button></section></div>'); });
  const wide = await page.evaluate(() => [...document.querySelectorAll('main.front .panel')].map(e => Math.round(e.getBoundingClientRect().width)));
  check(wide.length > 1 && new Set(wide).size === 1, `${at}: all parts of the front page have the same width (${wide})`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 2)}`);
}
(async () => {
  const browser = await webkit.launch();
  try { await Promise.all(SIZES.map(s => visit(browser, s))); } finally { await browser.close(); }
  process.exitCode = failed ? 1 : 0;
})();
