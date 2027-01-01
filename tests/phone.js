// The game on a phone: dialogs that are longer than the screen, the back button, a phone on its side, and a match that goes on after the page was closed. Run: node tests/phone.js
const path = require('path'), { webkit, chromium } = require('playwright'), URL = `file://${path.join(__dirname, '../index.html')}`;
const UPRIGHT = [[320, 568], [390, 664]], SIDEWAYS = [[667, 330], [844, 340]], COMPUTER = [[1280, 760]], WIDE = 1000, NEAR = 2, STEP = 300;
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

/** A page with a career in it, at the first match of the season. */
async function open(browser, [width, height]) {
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: width < WIDE, isMobile: width < WIDE })).newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(15000);
  await page.goto(URL); await page.waitForSelector('[data-do^="preview:"]');
  await page.evaluate(() => { const G = window.Gaffer, U = G.UI; G.newWorld(G.parse().clubs.find(c => c.n === 'Brighton').id, '', false); G.Season.startSeason(); for (let i = 0; i < 60; i++) G.Market.news(`Piece of news number ${i}.`, i % 2); U.goOn(); U.pace = 0; U.toMatch(); G.save(); U.show('home'); });
  return { page, errors, at: `${browser.browserType().name()} ${width}x${height}` };
}
const act = (page, name, arg) => page.evaluate(([n, a]) => { window.Gaffer.UI.actions[n](a); }, [name, arg]);

// ---------- dialogs ----------
/** What is wrong with the open dialog: the white card has to reach to its last line, and the bar at the top to both its edges. */
const wrong = () => {
  const sheet = document.querySelector('.sheet'), card = sheet.querySelector('.card'), out = [], c = card.getBoundingClientRect();
  if (sheet.scrollWidth > sheet.clientWidth) out.push(`${sheet.scrollWidth - sheet.clientWidth} pixels too wide`);
  if (card.scrollHeight > card.offsetHeight + 1) out.push(`its content ends ${card.scrollHeight - card.offsetHeight} pixels below the card`);
  const x = card.querySelector('.x'), r = x.getBoundingClientRect(), on = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  if (!x.contains(on)) out.push('the way out is covered');
  if (card.classList.contains('down')) {
    const bar = getComputedStyle(x, '::before'), right = r.right - parseFloat(bar.right), left = right - parseFloat(bar.width);
    if (Math.abs(left - c.left) > 1 || Math.abs(right - c.right) > 1) out.push(`the bar goes from ${left} to ${right}, the card from ${c.left} to ${c.right}`);
    if (r.top + parseFloat(bar.top) > Math.max(0, c.top) + 1) out.push('something can be seen above the bar');
    if (bar.color === bar.backgroundColor || !bar.content || bar.content === 'none') out.push('the bar has no title');
  }
  return out;
};
async function dialogs({ page, at }) {
  const ids = await page.evaluate(() => { const G = window.Gaffer, W = G.W; return { mine: G.squad(W.me)[3].i, other: W.players.find(p => p.c >= 0 && p.c !== W.me && p.o > 75 && p.o < 79).i, club: W.clubs.find(c => c.lg && c.id !== W.me).id }; });
  for (const [name, arg] of [['clubsheet', ids.club], ['player', ids.mine], ['player', ids.other], ['versus', String(ids.other)], ['help'], ['menu'], ['briefing'], ['aide'], ['shapes'], ['install'], ['papers']]) {
    await act(page, name, arg); await page.waitForSelector('.sheet');
    const found = [...await page.evaluate(wrong)];
    for (const share of [.5, 1]) { await page.evaluate(s => { const el = document.querySelector('.sheet'); el.scrollTop = el.scrollHeight * s; }, share); await page.waitForTimeout(60); found.push(...await page.evaluate(wrong)); }
    check(!found.length, `${at}: the dialog "${name}" ${found.slice(0, 2).join(', ')}`);
    if (name === 'briefing') { // one of ours follows one of theirs, for this match
      const star = await page.evaluate(() => document.getElementById('br-mark').options[1].value); await page.selectOption('#br-mark', star);
      check(await page.evaluate(id => window.Gaffer.W.mark?.[3] === +id && document.getElementById('br-mark').value === id && document.querySelector('.brmark .how').textContent.length > 20 && document.activeElement.id === 'br-mark', star) && !(await page.evaluate(wrong)).length, `${at}: one of ours marks a star`);
      await page.selectOption('#br-mark', ''); check(await page.evaluate(() => !('mark' in window.Gaffer.W)), `${at}: and nobody again`);
    }
    await act(page, 'close');
  }
}

// ---------- a national team in the summer ----------
async function nation({ page, at }) {
  const safe = await page.evaluate(() => window.Gaffer.Save.pack(window.Gaffer.W)), look = async what => { const found = [...await page.evaluate(wrong), ...await page.evaluate(() => [...document.querySelectorAll('.sheet button, .sheet select, .sheet summary')].map(el => [el, el.getBoundingClientRect()]).filter(([, r]) => r.width && r.height < 43.9).map(([el, r]) => `${el.textContent.trim().slice(0, 12)} ${Math.round(r.height)} high`).slice(0, 2))]; check(!found.length, `${at}: ${what} ${found.slice(0, 2).join(', ')}`); };
  await page.evaluate(() => { const G = window.Gaffer, W = G.W; W.season = 2030; W.step = 0; delete W.day; W.inbox = []; G.Nations.summer(); G.UI.show('home'); }); await page.locator('[data-do=go]:visible').first().click();
  await page.waitForSelector('.nat [data-do^=natake]'); const took = await page.evaluate(() => { const N = window.Gaffer.Nations, one = performance.now(); N.teams(); const base = performance.now() - one, from = performance.now(); window.Gaffer.UI.actions.nation(); return [performance.now() - from, base]; }); check(took[0] < took[1] * 12 + 60, `${at}: the countries that ask are there at once (${Math.round(took[0])} ms, one look at all countries takes ${Math.round(took[1])})`); await look('a country asks'); await page.locator('[data-do^=natake]').first().click(); await page.waitForSelector('.nat details'); await page.click('.nat summary'); await look('the eleven of a country');
  const other = await page.evaluate(() => { const s = document.querySelector('#gf-nat-p10'); return [...s.options].find(o => !window.Gaffer.Selector.job().xi.includes(+o.value)).value; }); await page.selectOption('#gf-nat-p10', other); check(await page.evaluate(id => window.Gaffer.Selector.job().xi[10] === +id && document.querySelector('.nat details').open, other), `${at}: another forward plays`);
  await page.selectOption('#gf-nat-f', '4-4-2'); await page.click('[data-do=natkick]'); await page.waitForSelector('[data-do=naton]'); await look('half-time'); await page.selectOption('#gf-nat-m', '2');
  for (let i = 0; i < 2 && await page.locator('[data-do=naton]').count(); i++) await page.click('[data-do=naton]'); await look('the match is over'); await page.click('[data-do=natseen]'); await page.click('[data-do=close]'); check(await page.locator('.needs [data-do=nation]').count() === 1, `${at}: the front page leads back to it`);
  await page.evaluate(() => { const X = window.Gaffer.Selector; while (X.next()) { X.kick(); X.on(); X.on(); X.seen(); } }); await page.click('.needs [data-do=nation]'); await look('the end of it'); await page.click('[data-do=natend]'); check(await page.evaluate(() => !window.Gaffer.Selector.job() && !document.querySelector('.sheet')), `${at}: and back to the club`);
  await page.evaluate(text => { const G = window.Gaffer; G.W = G.Save.read(text); G.save(); G.UI.show('home'); }, safe);
}

// ---------- the back button ----------
async function back({ page, at }) {
  const where = () => page.evaluate(() => [!!document.querySelector('.sheet'), document.querySelector('nav [aria-current]')?.dataset.do || (document.querySelector('.live') ? 'live' : 'front')].join(' ')), go = async () => { await page.goBack().catch(() => {}); await page.waitForTimeout(STEP); return where(); };
  await page.click('nav [data-do="tab:market"]'); await page.locator('main tr[data-do]').first().click(); await page.waitForSelector('.sheet'); await page.waitForTimeout(STEP);
  let now = await go(); check(now === 'false tab:market', `${at}: back closes the dialog and stays on the page (${now})`);
  now = await go(); check(now === 'false tab:home', `${at}: back again leads home (${now})`);
  await page.click('.top [data-do=go]'); await page.waitForSelector('.live'); await page.waitForTimeout(STEP);
  now = await go(); check(now === 'false live', `${at}: back does not throw the manager out of a match (${now})`);
}

// ---------- a match that is cut short ----------
async function cut({ page, at }) {
  const score = () => page.evaluate(() => { const { X } = window.Gaffer.Live.L; return `${X.min}' ${X.h.goals}-${X.a.goals}, ${X.ev.length} events`; });
  if (!await page.locator('.live').count()) { await page.click('.top [data-do=go]'); await page.waitForSelector('.live'); }
  await page.evaluate(() => { const G = window.Gaffer; G.UI.actions.lvplay(); const { L } = G.Live; if (L.run) G.UI.actions.lvpause(); L.P.cut(); while (L.X.min < 27) L.X.step().forEach(e => { e.shown = true; }); L.score = [L.X.h.goals, L.X.a.goals]; G.Halted.note(); });
  const was = await score();
  await page.reload(); await page.waitForSelector('.live');
  check(await score() === was, `${at}: the match goes on where it was: ${was}, ${await score()}`);
  check(await page.evaluate(() => { const G = window.Gaffer, W = G.W, { L } = G.Live, p = L.X.h.bench[0], was = p.c; p.c = W.clubs.find(c => c.id !== was).id; const still = !!G.Halted.find(L.m); p.c = was; return still; }), `${at}: a man who is sold meanwhile does not start the match again`);
  const other = await page.context().newPage(); await other.goto(URL); await other.click('[data-do=resume]'); await other.waitForSelector('.top');
  const word = (await other.innerText('.top .go')).replace(/\s+/g, ' '); check(/2[78]'/.test(word), `${at}: another tab offers to go on with it: ${word}`);
  await other.close();
  await page.click('[data-do=lvplay]'); await page.click('[data-do=lvend]'); await page.waitForTimeout(100);
  check(await page.evaluate(() => !window.Gaffer.Live.L.done), `${at}: one tap does not end the match`);
  await page.click('[data-do=lvend]'); await page.waitForFunction(() => window.Gaffer.Live.L.done);
  await act(page, 'lvdone'); await page.waitForSelector('.top');
  check(await page.evaluate(() => !Object.keys(localStorage).some(k => k.startsWith('arcade.gaffer.live')) && window.Gaffer.W.career.p === 1), `${at}: a finished match is not kept, and counts once`);
}

// ---------- a phone on its side ----------
async function sideways({ page, at }) {
  for (const tab of ['home', 'squad', 'market', 'calendar', 'comps', 'club']) {
    await page.click(`nav [data-do="tab:${tab}"]`);
    const found = await page.evaluate(() => {
      const box = q => document.querySelector(q).getBoundingClientRect(), nav = box('nav'), main = box('main'), go = box('.top .go'), root = document.querySelector('.gf'), out = [];
      if (root.scrollWidth > root.clientWidth) out.push('too wide');
      if (nav.right > main.left + parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft) + 1) out.push('the pages lie on top of the page');
      if (go.bottom > 60 || go.width < 100) out.push('the next step is not in the header');
      if (innerHeight - box('.top').height < innerHeight * .75) out.push('little room is left');
      return out;
    });
    check(!found.length, `${at}: ${tab} ${found.join(', ')}`);
  }
  await page.click('nav [data-do="tab:squad"]'); await act(page, 'squadview', 'men'); await page.waitForSelector('.nmc');
  const broken = await page.evaluate(() => [...document.querySelectorAll('.nmc')].flatMap(cell => [...cell.querySelectorAll('*'), cell].flatMap(el => [...el.childNodes]).filter(n => n.nodeType === 3 && n.data.trim())).filter(text => {
    for (const { index, 0: word } of text.data.matchAll(/[^\s-]+/g)) { const r = document.createRange(); r.setStart(text, index); r.setEnd(text, index + word.length); if (new Set([...r.getClientRects()].map(q => Math.round(q.top))).size > 1) return true; }
    return false;
  }).map(t => t.data));
  check(!broken.length, `${at}: no name breaks in the middle of a word ${broken.slice(0, 3).join(', ')}`);
  await page.click('.top [data-do=go]'); await page.waitForSelector('.live');
  await page.evaluate(() => { const { L } = window.Gaffer.Live; window.Gaffer.UI.actions.lvplay(); if (L.run) window.Gaffer.UI.actions.lvpause(); L.P.cut(); while (L.X.min < 12) L.X.step().forEach(e => { e.shown = true; }); window.Gaffer.Halted.note(); });
  await page.reload(); await page.waitForSelector('[data-do=lvplay]');
  const cutOff = await page.evaluate(() => { const r = document.querySelector('[data-do=lvplay]').getBoundingClientRect(); return Math.round(r.bottom - innerHeight); });
  check(cutOff <= 0, `${at}: "Play on" can be seen as a whole (${cutOff})`);
}
// ---------- careers side by side ----------
async function careers({ page, at }) {
  const toFront = () => page.evaluate(() => { const G = window.Gaffer; G.save(); G.UI.actions.exit(); }), shelf = () => page.locator('.shelf .row').allInnerTexts(), play = n => page.evaluate(n => { const G = window.Gaffer; for (let i = 0; i < n; i++) { G.Market.playStep(null); G.W.inbox = []; } G.save(); }, n);
  const begin = async club => { await page.evaluate(() => window.Gaffer.UI.actions.choose('VIE')); await page.locator('.clubs button', { hasText: club }).click(); await page.click('.sheet .go'); await page.waitForSelector('.top'); if (await page.locator('.sheet').count()) await act(page, 'close'); };
  const now = () => page.evaluate(() => { const { W, club } = window.Gaffer; return `${club(W.me).n} ${W.career.p}`; });
  await play(8); const first = await now();
  await toFront(); check(!(await shelf()).length, `${at}: one career, nothing on the shelf`);
  await begin('Hải Phòng'); await toFront(); await page.waitForSelector('.shelf .row');
  let l = await shelf(); check(l.length === 1 && /Brighton/.test(l[0]), `${at}: the first career waits on the shelf (${l.join(' | ').replace(/\s+/g, ' ')})`);
  await act(page, 'resume'); await page.waitForSelector('.top'); await play(9); const second = await now(); await toFront();
  await page.waitForSelector('.shelf .row'); check(await page.evaluate(() => { const r = document.querySelector('.gf'); return r.scrollWidth <= r.clientWidth; }), `${at}: the front page with the shelf fits`);
  await page.click('.shelf [data-do^=takeup]'); await page.waitForSelector('.top'); check(await now() === first, `${at}: the first one goes on where it was (${first}, ${await now()})`);
  await play(2); await toFront(); await page.waitForSelector('.shelf .row'); l = await shelf(); check(l.length === 1 && /Hải Phòng/.test(l[0]), `${at}: and now the second one waits`);
  await page.reload(); await page.waitForSelector('.shelf .row'); await page.click('.shelf [data-do^=takeup]'); await page.waitForSelector('.top'); check(await now() === second, `${at}: also after a refresh`);
  await toFront(); await page.waitForSelector('.shelf .row'); l = await shelf(); check(l.length === 1, `${at}: a career that has gone on takes the place of its earlier self (${l.length})`);
  await page.evaluate(() => { const b = document.querySelector('.shelf [data-do^=throwaway]'); b.click(); b.click(); }); await page.waitForTimeout(100); // both in the page: a slow computer would make two taps of them
  check((await shelf()).length === 1, `${at}: a double tap deletes nothing`);
  await page.waitForTimeout(500); await page.click('.shelf [data-do^=throwaway]'); await page.waitForFunction(() => !document.querySelector('.shelf')); check(true, `${at}: the second one does`);
}
// ---------- what must never cost a career ----------
async function harm({ page, at }) {
  // a new career waits for the safety copy of the old one: until then it is only in memory, and the front page must not bring the old one back
  const quick = await page.evaluate(async () => {
    const G = window.Gaffer, U = G.UI, hire = n => U.actions.hire(G.parse().clubs.find(c => c.n === n).id), out = [], play = () => { while (!G.W.career.p) G.Market.playStep(null); G.W.inbox = []; G.save(); };
    await hire('Everton'); play(); const first = G.W.id; await new Promise(ok => setTimeout(ok, 300)); await hire('Chelsea'); const second = G.W.id; play(); U.actions.exit(); out.push(G.W.id === second);
    await hire('Arsenal'); const laid = async () => (await G.Shelf.list()).some(m => m.id === second); for (let i = 0; i < 40 && !await laid(); i++) await new Promise(ok => setTimeout(ok, 250)); /* the game waits 2.5 seconds at most, a busy computer needs longer */ out.push(await laid()); await new Promise(ok => setTimeout(ok, 1500)); out.push(JSON.parse(G.Save.text()).id === G.W.id && G.W.id !== first);
    for (const m of await G.Shelf.list()) if (m.id === first || m.id === second) await G.Shelf.drop(m.k); return out;
  });
  check(quick.every(Boolean), `${at}: back to the front page before a new career is stored: it is still the one, it goes to the shelf, and it is stored (${quick})`);
  const ids = () => page.evaluate(async () => { const G = window.Gaffer; return { now: G.W && G.W.id, shelf: (await G.Shelf.list()).map(m => m.id) }; });
  const all = await page.evaluate(async () => {
    const G = window.Gaffer, out = [];
    for (const n of ['Brighton', 'Hải Phòng', 'Celta', 'Lorient']) {
      if (out.length) await G.Shelf.lay();
      G.newWorld(G.parse().clubs.find(c => c.n.includes(n)).id, '', false); G.Season.startSeason();
      while (!G.W.career.p) { G.Market.playStep(null); G.W.inbox = []; }
      G.save(); out.push(G.W.id);
    }
    return out;
  });
  const same = l => JSON.stringify([...l].sort()) === JSON.stringify([...all].sort()), full = s => same([s.now, ...s.shelf]);
  check(new Set(all).size === 4 && full(await ids()), `${at}: four careers, three of them on the shelf`);
  const said = await page.evaluate(async () => { const { Save, Shelf } = window.Gaffer, real = Save.ask1, out = []; for (const f of [() => Shelf.lay(), async () => Shelf.open((await Shelf.list())[0].k)]) { let n = 0; const bad = f !== null; Save.ask1 = (...a) => { n++; return (out.length ? n === 3 : n === 1) && bad ? Promise.reject(new Error('no answer')) : real(...a); }; out.push(await f()); Save.ask1 = real; } return out; });
  check(said.every(r => r === 'no') && full(await ids()), `${at}: storage that does not answer once costs no career (${said.join(', ')})`);
  for (const wait of [0, 5, 25, 60, 120]) {
    await page.evaluate(() => window.Gaffer.UI.title(true)); await page.waitForFunction(() => document.querySelectorAll('.shelf .row').length === 3);
    await page.evaluate(ms => new Promise(ok => { const [a, b] = document.querySelectorAll('.shelf [data-do^=takeup]'); a.click(); setTimeout(() => { b.click(); ok(); }, ms); }), wait);
    await page.waitForSelector('.top'); await page.waitForTimeout(400); const s = await ids(); check(full(s), `${at}: a tap on another career after ${wait} ms: all four are there (${s.shelf.length + 1})`);
  }
  // a match of one career, then one of another, and back
  const live = () => page.evaluate(() => { const G = window.Gaffer; G.UI.pace = 0; G.UI.toMatch(); for (let i = 0; i < 400 && !G.Live.L; i++) { G.UI.closeSheet(); G.W.inbox = []; G.UI.actions.go(); } const { L } = G.Live; if (!L) return null; if (L.run) G.UI.actions.lvpause(); L.P.cut(); while (L.X.min < 20) L.X.step(); G.Halted.note(); return `${G.W.id} ${L.X.min}`; });
  const change = async id => { await page.evaluate(() => { window.Gaffer.save(); window.Gaffer.UI.title(true); }); await page.waitForSelector('.shelf .row'); const k = await page.evaluate(async i => (await window.Gaffer.Shelf.list()).find(m => m.id === i).k, id); await page.click(`.shelf [data-do="takeup:${k}"]`); await page.waitForSelector('.top'); };
  const one = (await ids()).now, first = await live(), two = (await ids()).shelf[0]; await change(two); const second = await live(); await change(one);
  check(first && second && await page.evaluate(() => window.Gaffer.Halted.waiting()?.X.min) >= 20, `${at}: a match that was left goes on, also after one of another career (${first}, ${second})`);
  await page.evaluate(async () => { const { Save, UI } = window.Gaffer, real = Save.ask1; Save.ask1 = () => Promise.reject(new Error('no answer')); UI.title(true); await new Promise(ok => setTimeout(ok, 100)); Save.ask1 = real; UI.actions.resume(); });
  await change(two); check(await page.evaluate(() => window.Gaffer.Halted.waiting()?.X.min) >= 20, `${at}: and also after storage did not answer`);
  // another tab opens another career, and this one keeps its own
  const tab = await page.context().newPage(); await tab.goto(URL); await tab.waitForSelector('.shelf .row'); await tab.click('.shelf [data-do^=takeup]'); await tab.waitForSelector('.top');
  await page.bringToFront(); await page.evaluate(() => { window.Gaffer.save(); window.Gaffer.Save.ask(); }); await page.click('.clash [data-do=keepmine]'); await page.waitForFunction(() => !document.querySelector('.clash')); await page.waitForTimeout(300);
  const kept = await ids(); check(kept.now === two && full(kept), `${at}: two tabs with two careers: all four are there (${kept.shelf.length + 1})`); await tab.close();
  // the text of the present career is damaged
  const before = await ids(); await page.evaluate(() => { window.Gaffer.save = () => true; }); await page.evaluate(() => { localStorage.setItem('arcade.gaffer.save', '{"v":1,"season":'); }); await page.reload();
  await page.waitForSelector('.shelf .row, [data-do^="preview:"]'); if (!await page.locator('.shelf .row').count()) await page.evaluate(() => window.Gaffer.UI.title()); await page.waitForSelector('.shelf .row');
  await page.click('.shelf [data-do^=takeup]'); await page.waitForSelector('.top'); const after = await ids(); check(before.shelf.includes(after.now) && after.shelf.length === 2, `${at}: a damaged career does not lock the others up (${after.shelf.length} on the shelf)`);
}
// ---------- finding somebody, a friendly, a loan with the right to buy ----------
async function wishes({ page, at }) {
  const type = async q => { await page.fill('[data-in=find]', q); return page.locator('#gf-found .row').allInnerTexts(); }, fits = () => page.evaluate(() => { const r = document.querySelector('.sheet'); return r.scrollWidth <= r.clientWidth && [...document.querySelectorAll('.sheet button, .sheet input')].every(b => !b.offsetParent || b.getBoundingClientRect().height >= 43.5); });
  await act(page, 'menu'); let l = await type('dang van');
  check(l.length > 1 && l.every(t => /Đặng Văn/.test(t)) && await fits() && !await page.isVisible('#gf-menu'), `${at}: names are found without their accents (${l.length})`);
  check((await type('MANCHESTER')).length >= 2 && !(await type('xqzw')).length && await page.isVisible('#gf-found p'), `${at}: clubs too, and whoever is not there is not`);
  check(!(await type('')).length && await page.isVisible('#gf-menu'), `${at}: without letters the menu is back`);
  await type('dang van'); await page.locator('#gf-found .row').first().click(); check(/Đặng Văn/.test(await page.innerText('.sheet .man')), `${at}: a tap opens the player`); await act(page, 'close');
  await page.evaluate(() => { const G = window.Gaffer; const p = G.W.players.find(p => p.c >= 0 && p.c !== G.W.me && !G.People.refuses(p) && p.v > 800 && G.People.fixed(p) < G.club(G.W.me).budget / 2); window.him = p.i; G.UI.actions.player(p.i); });
  await page.click('.sheet [data-do$=":right"]'); await page.waitForTimeout(600); await page.click('.sheet [data-do$=":right"]'); check(await page.evaluate(() => window.Gaffer.People.options().some(p => p.i === window.him)), `${at}: borrowed with the right to buy`);
  await page.evaluate(() => window.Gaffer.UI.actions.player(window.him)); await page.click('.sheet [data-do^=keephim]'); check(await page.evaluate(() => window.Gaffer.player(window.him).lp >= 0) && /Tap again|Chạm lần nữa/.test(await page.innerText('.sheet [data-do^=keephim]')), `${at}: one tap does not buy him yet`); await page.waitForTimeout(600); await page.click('.sheet [data-do^=keephim]'); check(await page.evaluate(() => { const p = window.Gaffer.player(window.him); return p.lp === -1 && p.c === window.Gaffer.W.me; }), `${at}: and bought`);
  await page.evaluate(() => { const G = window.Gaffer; while (G.W.cal[G.W.step].k !== 'end') G.Market.playStep(null); G.Season.closeSeason(); G.Season.rollover(); G.W.inbox = []; G.save(); G.UI.show('calendar'); G.UI.actions.openday(G.Days.FRIENDLIES[1]); });
  await page.click('[data-do^="guests:"]'); await page.waitForSelector('.guests .row'); const name = await page.locator('.guests .row:not([aria-pressed=true]) b').first().innerText(); check(await fits(), `${at}: the clubs that would come`);
  await page.locator('.guests .row:not([aria-pressed=true])').first().click(); check((await page.innerText('#cal-d')).includes(name), `${at}: ${name} come for a friendly`);
}
/** `only`: a word after the name of this file runs only the parts with that name. */
const only = process.argv[2];
async function run(type, sizes, all) {
  const parts = all.filter(f => !only || f.name === only);
  if (!parts.length) return;
  const browser = await type.launch();
  try { await Promise.all(sizes.map(async size => { const p = await open(browser, size); for (const part of parts) await part(p); check(!p.errors.length, `${p.at}: no errors ${p.errors.slice(0, 3).join(' | ')}`); })); }
  catch (e) { check(false, `${type.name()} ${e.message.slice(0, 1200)}`); }
  await browser.close();
}
(async () => {
  await Promise.all([run(webkit, UPRIGHT, [dialogs, back, cut]), run(chromium, UPRIGHT, [dialogs, back, cut]), run(webkit, SIDEWAYS, [dialogs, sideways]), run(chromium, SIDEWAYS, [sideways]), run(webkit, COMPUTER, [dialogs]), run(webkit, UPRIGHT, [careers]), run(chromium, UPRIGHT, [careers]), run(webkit, [UPRIGHT[1]], [harm]), run(chromium, [UPRIGHT[1]], [harm]), run(webkit, UPRIGHT, [wishes]), run(chromium, SIDEWAYS, [wishes]), run(webkit, [...UPRIGHT, ...COMPUTER], [nation]), run(chromium, [UPRIGHT[1], SIDEWAYS[0]], [nation])]);
  process.exit(failed ? 1 : 0);
})();
