// The board in real browsers: dragging with a mouse and with a finger, tapping, the keyboard, taking changes back, and the board during a match.
// Run: cd tests && npm install && npx playwright install webkit chromium && node drag.js
const path = require('path'), { webkit, chromium } = require('playwright');
const URL = `file://${path.join(__dirname, '..')}/index.html`, RANDOM = 60;
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

/** Runs in the page. The team as text, who stands where, and whether it is a team at all. */
const look = () => {
  const G = window.Gaffer, c = G.club(G.W.me), p = G.Squads.active(), xi = G.repairXI(c), men = xi.map(G.player);
  return { state: JSON.stringify([p.tac, p.xi, p.shape ?? null]), xi: [...xi], ps: G.slotsOf(c.tac).map(q => q[0]), win: Math.round(G.UI.preview().odds[0] * 100), ghosts: document.querySelectorAll('.ghost,.gain,.land,.heat,.lifted').length, toast: document.querySelector('.toast')?.textContent || '',
    fair: new Set(xi).size === 11 && men.every(m => m && m.c === c.id && G.ready(m)) && men.every((m, s) => (m.pos === 'GK') === (s === 0)), wide: document.querySelector('.gf').scrollWidth > document.querySelector('.gf').clientWidth };
};
async function open(browser, { width, height, lang = 'en', touch = false }) {
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch })).newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(l => localStorage.setItem('arcade.lang', l), lang);
  await page.goto(URL); await page.waitForSelector('[data-do^="preview:"]');
  await page.evaluate(() => { const G = window.Gaffer; G.newWorld(G.parse().clubs.find(c => c.n === 'Brighton').id, '', false); G.Season.startSeason(); G.UI.goOn(); G.UI.show('squad'); });
  await page.evaluate(() => { document.querySelector('.gf').scrollTop = document.querySelector('.seg.tabs').offsetHeight; });
  return { page, errors, see: () => page.evaluate(look) };
}
const slot = s => `.pitch .slot[data-s="${s}"]`, chip = id => `.strip .chip[data-p="${id}"]`;
/** Where he is. The squad page always lies the same way first, so that two places asked for one after the other belong together. */
const middle = async (page, q) => {
  const e = page.locator(q);
  if (await page.locator('.seg.tabs').count()) await e.evaluate(el => { document.querySelector('.gf').scrollTop = document.querySelector('.seg.tabs').offsetHeight; const row = el.closest('.strip'); if (row) row.scrollLeft = el.offsetLeft - 60; }); else await e.scrollIntoViewIfNeeded();
  const b = await e.boundingBox();
  return [b.x + b.width / 2, b.y + b.height * .4];
};
const grass = async (page, x, y) => { const b = await page.locator('.pitch').boundingBox(); return [b.x + b.width * x / 100, b.y + b.height * (97 - y * .97) / 100]; };
/** Until everybody has walked to his place. */
const calm = page => page.waitForFunction(() => !document.querySelector('.ghost') && !document.querySelector('.gf').getAnimations({ subtree: true }).some(a => a.playState === 'running'));
/** Holds a man and moves him, without letting go. The board answers with the next picture, and on a computer without a graphics card that takes a while: so it waits until he is drawn there. */
async function hold(page, from, to) {
  const [x, y] = await middle(page, from);
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 12, y - 8, { steps: 2 }); await page.mouse.move(...to, { steps: 6 });
  await page.waitForFunction(([u, v]) => { const [a, b] = document.querySelector('.ghost')?.style.transform.match(/-?[\d.]+/g) || []; return Math.abs(a - u) < 2 && Math.abs(b - v) < 2; }, to);
}
const drop = async page => { await page.mouse.up(); await calm(page); };
/** What the bar promises: the last percentage in it. */
const promise = page => page.evaluate(() => { const t = document.querySelector('#gf-duel .win b')?.textContent || '', n = t.match(/\d+(?=%)/g); return n ? +n.at(-1) : null; });

async function mouse(browser, size) {
  const { page, errors, see } = await open(browser, size), at = `${size.width} ${size.lang}`, start = await see();
  // onto a team-mate
  await hold(page, slot(9), await middle(page, slot(10)));
  let said = await promise(page), held = await see(); await drop(page); let now = await see();
  check(now.xi[9] === start.xi[10] && now.xi[10] === start.xi[9] && now.fair, `${at}: two men change places`);
  check(said === now.win, `${at}: the bar promised ${said}% and it is ${now.win}%`);
  check(held.ghosts > 10 && !held.wide && !now.ghosts && !now.wide, `${at}: while he is held every place has its number, afterwards nothing is left over`);
  await page.click('[data-do=undo]'); await calm(page); now = await see();
  check(now.state === start.state && await page.locator('[data-do=undo]').isDisabled(), `${at}: undo brings the first team back`);
  // to a free spot
  await hold(page, slot(6), await grass(page, 50, 66)); said = await promise(page); await drop(page); now = await see();
  check(now.ps[6] === 'AM' && now.xi.join() === start.xi.join() && said === now.win, `${at}: a man on a free spot is an ${now.ps[6]} now, ${said}% promised, ${now.win}% true`);
  await page.keyboard.press('Control+z'); await calm(page);
  check((await see()).state === start.state, `${at}: Ctrl+Z takes it back`);
  // from the bench
  const men = await page.evaluate(() => { const G = window.Gaffer, c = G.club(G.W.me), rest = G.squad(c.id).filter(p => !c.xi.includes(p.i)), hurt = rest.filter(p => p.pos === 'CM')[1]; hurt.inj = 4; G.UI.show('squad', true); return { keeper: rest.find(p => p.pos === 'GK').i, back: rest.find(p => p.pos === 'CB').i, hurt: hurt.i }; });
  await hold(page, chip(men.back), await middle(page, slot(2))); said = await promise(page); await drop(page); now = await see();
  check(now.xi[2] === men.back && !now.xi.includes(start.xi[2]) && said === now.win, `${at}: a man from the bench comes in, ${said}% promised, ${now.win}% true`);
  await page.click('[data-do=undo]'); await calm(page);
  for (const [who, id, to] of [['the reserve keeper', men.keeper, 3], ['an injured man', men.hurt, 7]]) {
    await hold(page, chip(id), await middle(page, slot(to)));
    if (who === 'the reserve keeper') { const word = await page.evaluate(() => document.querySelector('.target')?.dataset.s); check(word === '0', `${at}: the reserve keeper can only go in goal`); await page.keyboard.press('Escape'); await drop(page); await page.click(chip(id)); await page.click(slot(to)); await page.waitForTimeout(60); } else await drop(page);
    now = await see(); check(now.state === start.state && now.fair && now.toast, `${at}: ${who} is refused, and it says why: ${now.toast}`);
    await page.keyboard.press('Escape');
  }
  // changing his mind
  await hold(page, slot(4), await middle(page, slot(8))); await page.keyboard.press('Escape'); await drop(page); now = await see();
  check(now.state === start.state && !now.ghosts, `${at}: Escape puts him back`);
  await hold(page, slot(4), [size.width / 2, 20]); await drop(page); now = await see();
  check(now.state === start.state && !now.ghosts, `${at}: let go outside the pitch, he goes home`);
  // tapping
  await page.click(slot(9)); await page.waitForTimeout(60);
  check((await see()).ghosts > 10 && await page.locator('#gf-duel [data-do=unpick]').isVisible() && await page.locator('#gf-role2').count() === 1, `${at}: a tap chooses a man`);
  const first = await page.evaluate(() => { const G = window.Gaffer, c = G.club(G.W.me), all = [...document.querySelectorAll('.strip .chip')].map(e => G.player(+e.dataset.p)).filter(p => p.pos !== 'GK' && G.ready(p)).map(p => G.today(p, G.slotsOf(c.tac)[9][0])); return all[0] === Math.max(...all); });
  check(first, `${at}: the bench begins with the best man for his place`);
  await page.click(slot(10)); await calm(page); now = await see();
  check(now.xi[9] === start.xi[10] && !now.ghosts, `${at}: the second tap changes them`);
  await page.click('[data-do=undo]'); await calm(page);
  await page.click(slot(6)); const [gx, gy] = await grass(page, 50, 66); await page.mouse.click(gx, gy); await calm(page); now = await see();
  check(now.ps[6] === 'AM', `${at}: a tap on the grass sends him there`);
  await page.click('[data-do=undo]'); await calm(page);
  await page.click(slot(5)); await page.click(slot(5)); check(await page.locator('.sheet').isVisible(), `${at}: a second tap on the same man opens his page`); await page.keyboard.press('Escape');
  // Escape closes what is on top, and only that
  await page.click(slot(5)); await page.click('#gf-duel [data-do^=player]'); await page.locator('.sheet').waitFor(); await page.keyboard.press('Escape');
  const kept = await page.evaluate(() => [!!document.querySelector('.sheet'), window.Gaffer.UI.state.sel]); check(!kept[0] && kept[1] === start.xi[5], `${at}: Escape closes his page and he is still chosen`);
  await page.keyboard.press('Escape'); check(await page.evaluate(() => window.Gaffer.UI.state.sel === null), `${at}: the next Escape puts him back`);
  // the keyboard
  await page.focus(slot(9)); await page.keyboard.press('Enter'); await page.focus(slot(10)); await page.keyboard.press('Enter'); await calm(page); now = await see();
  check(now.xi[9] === start.xi[10] && await page.evaluate(() => document.activeElement.matches('.slot')), `${at}: the keyboard does the same and stays on the board`);
  await page.click('[data-do=undo]'); await calm(page);
  // roles and shapes
  await page.click(slot(6)); await page.selectOption('#gf-role2', 'CB'); await calm(page); now = await see();
  check(now.ps[6] === 'CB' && await page.evaluate(() => { const G = window.Gaffer, [, ...q] = G.slotsOf(G.club(G.W.me).tac); return q.every(([, x, y], i) => q.every(([, a, b], k) => i === k || G.Lineup.gap(x, y, { x: a, y: b }) > .7)); }), `${at}: a role from the list, and nobody stands on somebody else`);
  await page.click('[data-do=undo]'); await calm(page);
  await page.click('[data-do=shapes]'); const told = await page.evaluate(() => { const b = document.querySelector('[data-do="shape:3-5-2"]'); return +b.querySelector('span').textContent.match(/\d+/)[0]; });
  check((await see()).state === start.state && !(await see()).wide, `${at}: looking at the formations changes nothing`);
  const [used, here] = await page.evaluate(() => { const G = window.Gaffer; return [+document.querySelector('.shapes [aria-pressed="true"] span').textContent.match(/\d+/)[0], Math.round(G.UI.preview().odds[0] * 100)]; });
  await page.click('.shapes [aria-pressed="true"]'); check(used === here && (await see()).state === start.state && !await page.locator('.sheet').count(), `${at}: the formation in use says ${used}%, as the page does with ${here}%, and choosing it again changes nothing`);
  await page.click('[data-do=shapes]'); await page.click('[data-do="shape:3-5-2"]'); await calm(page); now = await see();
  check(now.ps.filter(p => p === 'CB').length === 3 && now.win === told, `${at}: 3-5-2 promised ${told}% and has ${now.win}%`);
  await page.click('[data-do=undo]'); await calm(page); check((await see()).state === start.state, `${at}: and back again`);
  // a man who leaves the club
  await hold(page, chip(men.back), await middle(page, slot(2))); await drop(page); await hold(page, chip(start.xi[2]), await middle(page, slot(3))); await drop(page); await page.click(chip(start.xi[3]));
  const left = await page.evaluate(id => { const G = window.Gaffer, U = G.UI; G.club(G.W.me).budget = 1e9; const r = G.Market.release(G.player(id)); U.show('squad', true); return r.ok; }, start.xi[3]); await page.waitForTimeout(60);
  now = await see(); check(left && !now.ghosts && await page.evaluate(() => window.Gaffer.UI.state.sel === null) && await page.locator('[data-do=undo]').isDisabled(), `${at}: a man who has left is not chosen any more, and undo does not bring him back`);
  // the numbers of the bench are the ones of today
  const odd = await page.evaluate(() => { const G = window.Gaffer; G.squad(G.W.me).forEach((p, i) => { p.fit = 40 + i * 2; }); G.UI.show('squad', true); return [...document.querySelectorAll('.strip .chip')].filter(e => { const p = G.player(+e.dataset.p); return +e.querySelector('.num').textContent !== Math.round(G.today(p)); }).length; });
  check(!odd, `${at}: the bench shows what every man is worth today`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 3)}`);
  await page.context().close();
}
/** Many changes in a row, all at random: every promise is kept, it stays a team, and undo leads all the way back. */
async function random(browser) {
  const { page, errors } = await open(browser, { width: 1280, height: 900 });
  const r = await page.evaluate(async n => {
    let seed = 11; const rnd = m => (seed = seed * 48271 % 2147483647) % m, G = window.Gaffer, D = G.Team.desk, c = () => G.club(G.W.me), broken = [], text = () => { const p = G.Squads.active(); return JSON.stringify([p.tac, p.xi, p.shape ?? null, G.W.force ?? null]); };
    const men = G.squad(G.W.me); men.slice(0, 4).forEach(p => { p.fit = 45; }); men[7].inj = 3; men[11].ban = 1; G.UI.show('squad'); G.Squads.active().rest = 70; G.UI.show('squad');
    const were = [text()]; let done = 0;
    for (let i = 0; i < n; i++) {
      const xi = [...c().xi], any = () => men[rnd(men.length)].i; let said, did;
      if (rnd(3)) { const a = rnd(2) ? xi[rnd(11)] : any(), b = xi[rnd(11)]; if (a === b || D.may(a, b)) continue; said = D.chance({ swap: [a, b] }); did = D.swap(a, b); if (c().xi[xi.indexOf(b)] !== a) broken.push([i, 'he is not there', G.player(a).n]); }
      else { const s = 1 + rnd(10), all = D.men(), spot = G.Lineup.settle(rnd(100), rnd(100), all.filter(m => m.s !== s && m.s)); said = D.chance({ place: [s, spot] }); did = D.place(s, spot); if (c().xi.join() !== xi.join()) broken.push([i, 'somebody else plays after a move']); }
      if (!did) broken.push([i, 'refused']);
      done++; G.UI.show('squad', true); were.push(text());
      const now = c().xi, real = Math.round(G.UI.preview().odds[0] * 100);
      if (real !== said) broken.push([i, `${said}% promised, ${real}% true`]);
      if (new Set(now).size !== 11 || now.some((id, s) => (G.player(id)?.pos === 'GK') !== (s === 0))) broken.push([i, 'no team']);
    }
    let back = 0; while (!document.querySelector('[data-do=undo]').disabled && back < 100) { G.UI.actions.undo(); back++; }
    return { done, back, home: text() === were[done - back], broken: broken.slice(0, 4) };
  }, RANDOM);
  check(!r.broken.length && r.done > RANDOM / 2, `${r.done} changes at random, every promise kept ${JSON.stringify(r.broken)}`);
  check(r.back === 20 && r.home, `the last ${r.back} can be taken back`);
  check(!errors.length, `at random: no errors ${errors.slice(0, 3)}`);
  await page.context().close();
}
/** A finger, sent the way a phone does it. */
async function finger(browser) {
  const { page, errors, see } = await open(browser, { width: 390, height: 664, lang: 'vi', touch: true }), cdp = await page.context().newCDPSession(page), start = await see(), top = () => page.evaluate(() => document.querySelector('.gf').scrollTop);
  let clock = Date.now() / 1000; // the times of the finger are ours, however slow this computer is
  const touch = (type, x, y, ms = 0) => cdp.send('Input.dispatchTouchEvent', { type, timestamp: clock += ms / 1000, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  /** `wait`: how long the finger rests before it moves. */
  const stroke = async ([x, y], [u, v], { wait = 150, steps = 8, pause = 16, rest = 80 } = {}) => { clock = Math.max(clock + 1, Date.now() / 1000); await touch('touchStart', x, y); if (wait) await page.waitForTimeout(wait); for (let i = 1; i <= steps; i++) { await touch('touchMove', x + (u - x) * i / steps, y + (v - y) * i / steps, i > 1 ? pause : wait || pause); await page.waitForTimeout(pause); } if (rest) await page.waitForTimeout(rest); await touch('touchEnd', 0, 0, rest || 1); await calm(page); };
  const ABOVE = 36, on = async q => { const [x, y] = await middle(page, q); return [x, y + ABOVE]; }; // the held man stands above the finger
  await stroke(await middle(page, slot(9)), await on(slot(10))); let now = await see();
  check(now.xi[9] === start.xi[10] && now.fair && !now.ghosts, 'finger: two men change places');
  await page.tap('[data-do=undo]'); await calm(page);
  const y0 = await top(), [x, y] = await middle(page, slot(6)); await stroke([x, y], [x + 4, y - 190], { wait: 0, steps: 6, pause: 8, rest: 0 }); await page.waitForFunction(y => document.querySelector('.gf').scrollTop > y + 100, y0, { timeout: 3000 }).catch(() => {}); await page.waitForTimeout(200); now = await see();
  check(now.state === start.state && await top() > y0 + 100 && !now.ghosts, `finger: a quick stroke over a man scrolls the page (${y0} to ${await top()}) and moves nobody`);
  const [cx, cy] = await middle(page, '.strip .chip >> nth=1'); await stroke([cx, cy], [cx - 200, cy], { wait: 0, rest: 0 }); await page.waitForFunction(() => document.querySelector('.strip').scrollLeft > 90, null, { timeout: 3000 }).catch(() => {}); now = await see();
  const slid = await page.evaluate(() => document.querySelector('.strip').scrollLeft); check(now.state === start.state && slid > 90 && !now.ghosts, `finger: the bench slides sideways, ${slid} pixels, and nobody moves ${now.ghosts || ''}`);
  await page.evaluate(() => { document.querySelector('.strip').scrollLeft = 0; document.querySelector('.gf').scrollTop = 60; });
  const [bx, by] = await middle(page, '.strip .chip >> nth=1'); await stroke([bx, by], [bx + 5, by - 190], { wait: 0, steps: 6, pause: 8, rest: 0 }); await page.waitForFunction(() => document.querySelector('.gf').scrollTop > 160, null, { timeout: 3000 }).catch(() => {}); await page.waitForTimeout(200); now = await see();
  check(now.state === start.state && await top() > 160 && !now.ghosts, `finger: a quick stroke up from the bench scrolls the page (60 to ${await top()}) and brings nobody on`);
  await page.evaluate(() => { document.querySelector('.gf').scrollTop = 60; });
  const id = await page.evaluate(() => +document.querySelectorAll('.strip .chip')[1].dataset.p), to = await page.evaluate(i => { const G = window.Gaffer, c = G.club(G.W.me), p = G.player(i); return G.slotsOf(c.tac).findIndex(q => q[0] === p.pos); }, id);
  await stroke(await middle(page, chip(id)), await on(slot(to < 1 ? 6 : to)), { wait: 0, steps: 16 }); now = await see();
  check(now.xi.includes(id) && now.fair, 'finger: a man from the bench is dragged onto the pitch');
  await page.tap('[data-do=undo]'); await calm(page);
  await page.tap(slot(9)); await page.tap(slot(10)); await calm(page); now = await see();
  check(now.xi[9] === start.xi[10], 'finger: two taps do the same');
  check(!errors.length, `finger: no errors ${errors.slice(0, 3)}`);
  await page.context().close();
}
/** The same board during a match. */
async function match(browser, size) {
  const { page, errors } = await open(browser, size), at = `${size.width} match`, see = () => page.evaluate(() => { const X = window.Gaffer.Live.L.X, s = window.Gaffer.Live.L.mine ? X.a : X.h; return { on: s.on.map(x => x.p.i), pos: s.on.map(x => x.pos), subs: s.subs, bench: s.bench.map(p => [p.i, p.pos]), ghosts: document.querySelectorAll('.ghost,.gain,.land').length, name: document.querySelector('.idle .shape').textContent }; });
  await page.evaluate(() => { const U = window.Gaffer.UI; U.actions.shape('4-2-3-1'); U.pace = 0; U.toMatch(); U.show('home'); });
  await page.click('[data-do=go]'); await page.waitForSelector('.live'); await page.evaluate(() => { const a = window.Gaffer.UI.actions; a.lvplay(); a.lvchange(); }); await page.waitForSelector('#gf-pitch');
  const start = await see(), id = start.bench.find(q => q[1] !== 'GK')[0];
  check(start.name === '4-2-3-1', `${at}: the shape has its name, ${start.name}`);
  await hold(page, chip(id), await middle(page, slot(6))); await drop(page); let now = await see();
  check(now.on.includes(id) && now.subs === start.subs - 1 && !now.ghosts, `${at}: a substitute is dragged onto the pitch`);
  await hold(page, slot(7), await middle(page, slot(8))); await drop(page); now = await see();
  check(now.subs === start.subs - 1 && !now.ghosts && new Set(now.on).size === 11, `${at}: two men change places, that is no substitution`);
  const keeper = start.bench.find(q => q[1] === 'GK')?.[0];
  if (keeper) { await page.click(chip(keeper)); await page.click(slot(3)); await page.waitForTimeout(60); now = await see(); check(!now.on.includes(keeper), `${at}: the reserve keeper does not play in the field`); await page.keyboard.press('Escape'); }
  const was = (await see()).pos; await hold(page, slot(5), await grass(page, 50, 52)); await drop(page); now = await see();
  check(now.pos.filter(p => p === 'GK').length === 1 && now.pos.join() !== was.join(), `${at}: a man goes to a free spot`);
  await page.click('[data-do="lvtab:stats"]');
  const box = await page.evaluate(() => [...document.querySelectorAll('#lv-d, #lv-d .duel')].map(el => { const r = el.getBoundingClientRect(); return [r.top, r.bottom, r.height].map(Math.round); }));
  check(box.length === 2 && box[1][2] > 200 && box[1][0] >= box[0][0] && box[1][1] <= box[0][1], `${at}: the statistics stand in their own place, not on top of the match ${JSON.stringify(box)}`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 3)}`);
  await page.context().close();
}
(async () => {
  const [w, c] = await Promise.all([webkit.launch(), chromium.launch()]);
  const jobs = [() => mouse(w, { width: 1280, height: 1200, lang: 'en' }), () => mouse(w, { width: 390, height: 844, lang: 'vi' }), () => mouse(c, { width: 320, height: 640, lang: 'en' }), () => random(w), () => finger(c), () => match(w, { width: 390, height: 844 }), () => match(c, { width: 1280, height: 900 })];
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
  await Promise.all([w.close(), c.close()]);
  process.exit(failed ? 1 : 0);
})().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
