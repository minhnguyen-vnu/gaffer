// The game without a network: one visit is enough, and from then on it opens, begins a career and plays without a server. Run: node tests/offline.js
const http = require('http'), { chromium } = require('playwright'), files = require('../server/files')();
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

/** The game as our server hands it out, but without accounts. */
const server = http.createServer((req, res) => { files(req, res, new URL(req.url, 'http://x').pathname).catch(e => res.writeHead(e.status || 500).end()); });
/** How many files of the game this browser has put aside. */
const kept = page => page.evaluate(async () => (await (await caches.open('gaffer-files')).keys()).length);

async function run() {
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch(), context = await browser.newContext({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true }), url = `http://127.0.0.1:${server.address().port}/`;
  try {
    const first = await context.newPage();
    await first.goto(url);
    await first.evaluate(() => navigator.serviceWorker.ready);
    const names = await first.evaluate(() => document.querySelectorAll('script[src^="gaffer/"], script[src^="js/"], link[href^="gaffer/"]').length);
    const all = await kept(first);
    check(all >= names, `after one visit ${all} files are kept, and the page names ${names}`);
    await first.close();
    server.closeAllConnections(); await new Promise(ok => server.close(ok)); // from here on nobody answers
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(15000);
    await page.goto(url);
    await page.waitForSelector('[data-do^="preview:"]');
    check(true, 'the front page opens without a network, with every club');
    await page.click('[data-do^="preview:"]');
    await page.click('.sheet .go'); await page.waitForSelector('nav');
    check(await page.evaluate(() => window.Gaffer.W.players.length > 5000), 'a career begins');
    await page.reload(); await page.waitForSelector('nav');
    check(true, 'and is still there after a refresh');
    check(!errors.length, `no errors ${errors.slice(0, 3).join(' | ')}`);
  } catch (e) { check(false, e.message.slice(0, 1200)); }
  await browser.close();
  if (server.listening) server.close();
  process.exit(failed ? 1 : 0);
}
run();
