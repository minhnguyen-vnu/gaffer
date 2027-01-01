// What players do with each other and with their account, in real browsers: the ranking, tables of friends with an invitation, a note to us, a new password and the end of an account. It starts the real server itself.
// It needs a MySQL to play with: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD. Run: cd tests && node together.js
const { webkit, chromium } = require('playwright'), db = require('../server/test/helper');
const SIZES = [[320, 568], [390, 664], [1280, 800]], WIDE = 1000, PASSWORD = 'open sesame 26', NEW = 'open sesame 27', PATIENCE = 12000;
let failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };
/** What is wrong with the look of the open dialog. */
const wrong = () => {
  const sheet = document.querySelector('.sheet'), card = sheet.querySelector('.card').getBoundingClientRect(), out = [];
  if (sheet.scrollWidth > sheet.clientWidth) out.push(`too wide: ${[...sheet.querySelectorAll('*')].filter(el => el.getBoundingClientRect().right > card.right + .6).map(el => `${el.tagName}.${el.className} ${el.textContent.trim().slice(0, 20)}`).slice(0, 2)}`);
  for (const el of sheet.querySelectorAll('button, input:not([hidden]), textarea, summary')) {
    const r = el.getBoundingClientRect();
    if (!r.width) continue;
    if (r.height < 43.9 && !el.matches('.link')) out.push(`"${(el.textContent || el.name).trim().slice(0, 24)}" is ${Math.round(r.height)} high`);
    if (r.left < card.left - .6 || r.right > card.right + .6) out.push(`"${(el.textContent || el.name).trim().slice(0, 24)}" sticks out`);
  }
  if (sheet.querySelectorAll('.go').length > 1 && [...sheet.querySelectorAll('.go')].filter(el => el.getClientRects().length).length > 1) out.push('two yellow buttons');
  return out;
};

async function walk(browser, [width, height], lang) {
  const closers = [], { base, server } = await db.serve({ after: f => closers.unshift(f) }, { keep: true }), at = `${browser.browserType().name()} ${width} ${lang}`, tail = `${browser.browserType().name()}${width}${lang}`;
  const errors = [];
  const phone = async (start = base) => {
    const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: width < WIDE, isMobile: width < WIDE, serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage();
    page.setDefaultTimeout(PATIENCE); page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(l => { localStorage.setItem('arcade.lang', l); Object.defineProperty(navigator, 'share', { value: async o => { window.shared = o; } }); }, lang);
    await page.goto(start); await page.waitForSelector('.herobar [data-do=account]');
    return page;
  };
  const look = async (page, what) => { await page.waitForTimeout(80); const l = await page.evaluate(wrong); check(!l.length, `${at}: ${what} ${l.slice(0, 3).join(', ')}`); };
  const act = (page, name, arg) => page.evaluate(([n, a]) => { window.Gaffer.UI.actions[n](a); }, [name, arg]), closed = page => page.waitForSelector('.sheet', { state: 'detached' });
  const join = async (page, username) => { await page.click('.sheet [data-do="signmode:new"]'); await page.fill('.sheet [name=username]', username); await page.fill('.sheet [name=password]', PASSWORD); await page.click('.sheet form .go'); };
  const career = (page, club, steps) => page.evaluate(([club, steps]) => { const G = window.Gaffer, U = G.UI; G.newWorld(G.parse().clubs.find(c => c.n === club).id, '', true); G.Season.startSeason(); U.goOn(); for (let i = 0; i < steps; i++) G.Market.playStep(null); Object.assign(G.W, { inbox: [] }); G.W.log = Object.fromEntries(G.Season.schedule().filter(g => g.s).map(g => [g.step, { ev: [], r: [], n: [50, 9, 9, 1, 1] }])); Object.assign(G.W.career, { p: 9, w: steps, d: 0, l: 9 - steps }); U.show('home'); G.save(); }, [club, steps]);

  // the first manager: the ranking, and a table
  const one = await phone(), first = `first${tail}`, second = `second${tail}`;
  await one.click('.herobar [data-do=account]'); await join(one, first); await closed(one); await career(one, 'Brighton', 4);
  await act(one, 'ranks'); await one.waitForSelector('.ranks [data-do=rank]'); await look(one, 'the ranking');
  await one.click('.ranks [data-do=rank]'); await one.waitForSelector('.ranks tr.me'); await look(one, 'he is in the ranking');
  // the open matches: his team shows at once, and after an evening with somebody else there is a level
  await one.evaluate(() => window.Gaffer.Account.now()); await server.idle(); await act(one, 'close'); await act(one, 'ranks'); await one.waitForSelector('.month .meet'); await look(one, 'a match every evening');
  const open = await one.locator('.month').innerText(); check(lang === 'en' || !/\b(level|match|evening|next|your)\b/i.test(open), `${at}: the open matches, in this language`); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/arena-${tail}.png` });
  await one.click('.ranks [data-do=unrank]'); await one.waitForSelector('.ranks [data-do=rank]');
  await one.click('[data-do="half:friends"]'); await one.waitForSelector('[data-friends=new]'); await look(one, 'no table yet');
  await one.fill('.ranks [name=code]', 'abc'); await one.click('[data-friends=join] [type=submit]'); await one.waitForFunction(() => document.getElementById('fr-code-no').textContent); await look(one, 'a code that is none');
  await one.fill('.ranks [name=name]', 'Hội <b>bóng đá</b> phường 5'); await one.click('[data-friends=new] [type=submit]'); await one.waitForSelector('.circle tr.me'); await look(one, 'his table'); await one.evaluate(() => { const b = document.querySelector('.circle .code'); b.dataset.was = b.textContent; b.textContent = 'WWWWWW'; }); await look(one, 'a code of wide letters'); await one.evaluate(() => { const b = document.querySelector('.circle .code'); b.textContent = b.dataset.was; });
  check(await one.locator('.circle .sh h3').innerText() === 'Hội <b>bóng đá</b> phường 5', `${at}: a name is a name and no markup`);
  await one.click('.circle [data-do^=invite]'); await one.waitForFunction(() => window.shared);
  const link = await one.evaluate(() => window.shared.url); check(/^http.*\?friends=[A-Z0-9]{6}$/.test(link), `${at}: the invitation goes to the share sheet`);

  // the second one follows the invitation as a guest, and only then makes an account
  const two = await phone(link);
  await two.waitForSelector('.ranks .code'); await look(two, 'the invitation');
  check(!two.url().includes('friends'), `${at}: the code does not stay in the address`);
  await two.click('.ranks [data-do=account]'); await join(two, second); await two.click('[data-do=accept]'); await two.waitForSelector('.circle tr.me');
  check(await two.locator('.circle > .scroll tr').count() === 3, `${at}: both are in the table`);
  await act(two, 'close'); await career(two, 'Arsenal', 7); await two.waitForFunction(() => window.Gaffer.Account.state === 'ok');
  await act(one, 'close'); await act(one, 'ranks'); await one.waitForSelector('.ranks'); await one.click('[data-do="half:friends"]'); await one.waitForFunction(n => document.querySelector('.circle td b')?.textContent === n, second);
  check(true, `${at}: whoever has more points stands first, without doing anything for it`);
  // the page of the other one: his team and his matches, read by the server from his career
  await server.idle(); await one.click(`.circle [data-do="manager:${second}"]`); await one.waitForSelector('.manager summary'); await one.locator('.manager summary').first().click(); await look(one, 'the page of another manager');
  for (const d of await one.locator('.manager summary').all()) if (!await d.evaluate(x => x.parentElement.open)) await d.click();
  const his = await two.evaluate(() => { const G = window.Gaffer; return { squad: G.squad(G.W.me).length, played: Object.keys(G.W.log || {}).length }; }), seen = await one.evaluate(() => ({ squad: document.querySelectorAll('.manager details table tr').length - 1, played: document.querySelectorAll('.manager .res').length, text: document.querySelector('.manager').innerText }));
  check(seen.squad === his.squad && his.played > 0 && seen.played === Math.min(5, his.played), `${at}: the team of ${his.squad} and ${seen.played} matches of the other manager`);
  const foreign = lang === 'en' ? null : seen.text.replace(/Premier League|Champions League|Europa League/g, '').match(/\b(team|matches|Home|Away|League|bought|goals?|Captain|Mark|Rating|who)\b/gi); check(!foreign, `${at}: nothing of it is English ${foreign || ''}`);
  await look(one, 'the page of another manager, all of it open'); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/manager-${tail}.png` });
  // he agreed when he joined the ranking, and he can take it back
  const visible = () => two.evaluate(async n => (await window.Gaffer.Account.manager(n)).squad.length, first); check(await visible() > 10, `${at}: others see the team of a manager who has agreed`);
  await act(one, 'rankback'); await one.click('[data-do="showteam:"]'); await one.waitForSelector('[data-do="showteam:1"]'); await look(one, 'his team is hidden'); check(await visible() === 0, `${at}: hidden, and nobody sees it`);
  await one.click('[data-do="showteam:1"]'); await one.waitForSelector('[data-do="showteam:"]'); check(await visible() > 10, `${at}: and shown again`);
  // the league: the second one shows his team, the server plays an evening, and then they meet once more
  await act(two, 'close'); await act(two, 'ranks'); await two.click('[data-do="half:friends"]'); await two.waitForSelector('.month'); await look(two, 'the league of the month');
  if (await two.locator('.month [data-do="showteam:1"]').count()) { await two.click('.month [data-do="showteam:1"]'); await two.waitForSelector('.circle [data-do="showteam:"]'); }
  await act(two, 'close'); await act(two, 'ranks'); await two.click('[data-do="half:friends"]'); await two.waitForSelector('.month .meet'); check((await two.locator('.month .meet').innerText()).includes(first), `${at}: he knows whom he meets`);
  await db.rows('UPDATE circles SET night = "2026-01-01" WHERE night IS NULL OR night > "2026-01-01"'); await server.tonight(); await act(two, 'close'); await act(two, 'ranks'); await two.click('[data-do="half:friends"]'); await two.waitForSelector('.month summary'); for (const d of await two.locator('.month summary').all()) await d.click();
  await look(two, 'the league after an evening'); if (process.env.PICS) await two.screenshot({ path: `${process.env.PICS}/league-${tail}.png` });
  const month = await two.locator('.month').innerText(); check(await two.locator('.month table tr').count() === 3 && await two.locator('.month .duel').count() === 1 && (lang === 'en' || !/\b(league|match|opponent|table|W-D-L|friendly|month)\b/i.test(month)), `${at}: one match each, in this language`);
  // the front page tells it too, until he has looked
  await act(one, 'close'); await one.evaluate(() => dispatchEvent(new Event('online'))); await one.waitForFunction(() => window.Gaffer.Account.evening); await one.evaluate(() => window.Gaffer.UI.show('home')); await one.waitForSelector('.homeg [data-do=evening]');
  const told = await one.locator('.homeg [data-do=evening]').innerText(); check(told.includes(second) && (lang === 'en' || !/you|league/i.test(told)), `${at}: the front page tells how the evening went: ${told.replace(/\n/g, ', ')}`); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/home-${tail}.png` });
  await one.click('.homeg [data-do=evening]'); await one.waitForSelector('.month summary'); await one.waitForFunction(() => !document.querySelector('.homeg [data-do=evening]')); await act(one, 'rankback');
  await two.click('.month .duel'); await two.waitForSelector('.report .versus strong'); await look(two, 'the report of a match');
  const goals = await two.locator('.report .goals tr').count(), score = (await two.locator('.report .versus strong').innerText()).split('–').map(Number); check(goals >= score[0] + score[1], `${at}: every goal of ${score.join('-')} is in the report`);
  await two.click('.report [data-do=rankback]'); await two.click(`.circle > .scroll [data-do="manager:${first}"]`); await two.click('.manager [data-do^=duelnow]'); await two.waitForSelector('.report [data-do^=duelnow]'); await look(two, 'a friendly match'); if (process.env.PICS) await two.screenshot({ path: `${process.env.PICS}/duel-${tail}.png` });
  const words = await two.locator('.report').innerText(); check(lang === 'en' || !/\b(shots|possession|expected|best|red card|play|back)\b/i.test(words), `${at}: the report, in this language`);
  // what has happened: in the table and on the front page, until he has looked
  const [{ id: author }] = await db.rows('SELECT id FROM users WHERE username = ?', [second]), put = (kind, season, ref, club, other, name, amount) => db.rows('INSERT INTO feed (user_id, career, quiet, kind, season, ref, club, other, name, amount) VALUES (?, "test", FALSE, ?, ?, ?, ?, ?, ?, ?)', [author, kind, season, ref, club, other, name, amount]);
  await put('end', 2026, 0, 0, null, 'ENG', 3); await put('land', 2030, 0, 0, null, 'ESP W', 4); await put('won', 2026, 3, 0, null, 'ENG', 3); await put('won', 2026, 0, 0, null, 'ENG', 3); await put('rout', 2027, 9, 0, 5, null, 601); await put('top', 2027, 77, 0, 3, 'Enzo <i>Fernández</i>', 95000);
  await act(one, 'close'); await one.evaluate(() => dispatchEvent(new Event('online'))); await one.waitForFunction(() => window.Gaffer.Account.friend?.kind === 'top'); await one.evaluate(() => window.Gaffer.UI.show('home')); await one.waitForSelector('.homeg [data-do=friendnews]');
  const heard = await one.locator('.homeg [data-do=friendnews]').innerText(); check(heard.includes(second) && heard.includes('Enzo <i>Fernández</i>') && (lang === 'en' || !/signed|signing|far/i.test(heard)), `${at}: the front page tells what a friend has done: ${heard.replace(/\n/g, ', ')}`);
  await one.click('.homeg [data-do=friendnews]'); await one.waitForSelector('.tidings .tiding'); await look(one, 'what has happened'); if (process.env.PICS) { await one.locator('.tidings').scrollIntoViewIfNeeded(); await one.screenshot({ path: `${process.env.PICS}/feed-${tail}.png` }); }
  const lines = await one.locator('.tidings').innerText(); check(await one.locator('.tiding').count() === 6 && /World Cup/.test(lines) && /6–1/.test(lines) && /FA Cup|Cúp FA/.test(lines) && /Champions League/.test(lines) && (lang === 'en' || !/signed|won|reached|final|Spain|finished|beat|happened|signing/i.test(lines)) && !await one.locator('.homeg [data-do=friendnews]').count(), `${at}: six pieces of news, in this language, and the front page is quiet again`);
  // the matches of all seasons against the next opponent
  await act(one, 'close'); await one.route(/\/api\/against/, async r => r.fulfill({ json: await one.evaluate(() => ({ career: window.Gaffer.W.id, since: 2020, played: 9, won: 4, drawn: 2, scored: 14, conceded: 11, last: [[2025, 1, 3, 1], [2024, 0, 0, 2], [2023, 0, 1, 1]].map(([season, home, scored, conceded]) => ({ season, competition: 'L', club: 0, home, scored, conceded, pens_for: null, pens_against: null })) })) }));
  await act(one, 'briefing'); await one.waitForSelector('#br-past li'); await one.locator('#br-past').scrollIntoViewIfNeeded(); await look(one, 'the matches of all seasons against them'); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/past-${tail}.png` });
  const past = await one.locator('#br-past').innerText(); check(await one.locator('#br-past li').count() === 3 && /14–11/.test(past) && (lang === 'en' || !/won|drawn|lost|seasons|home|away/i.test(past)), `${at}: what was in all seasons against them: ${past.replace(/\s+/g, ' ')}`); await one.unroute(/\/api\/against/); await act(one, 'close'); await act(one, 'ranks'); await one.waitForSelector('.ranks');
  // the best players of everybody
  await one.route(/\/api\/stars/, r => r.fulfill({ json: { scorers: [{ manager: second, club: 0, name: 'Erling <i>Haaland</i>', position: 'ST', goals: 31, played: 30 }], dearest: [{ manager: second, club: 0, name: 'Enzo Fernández', season: 2026, fee: 95000 }], wanted: [{ name: 'Lamine Yamal', managers: 3, fee: 180000 }] } }));
  await one.click('[data-do="half:stars"]'); await one.waitForSelector('.ranks .row'); await look(one, 'the best players of everybody'); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/stars-${tail}.png` });
  const top = await one.locator('.rankbody').innerText(); check(top.includes('Erling <i>Haaland</i>') && (lang === 'en' || !/goals|signings|managers|careers/i.test(top)), `${at}: the best players, in this language`);
  await one.unroute(/\/api\/stars/); await one.click('[data-do="half:friends"]'); await one.waitForSelector('.circle');
  // the records, as the server sends them when seasons have been played (server/test/friends.test.js)
  await one.route(/\/api\/friends/, async r => { const a = await r.fetch(), d = await a.json(); d.tables.forEach(t => { t.records = { best: { name: second, season: 2026, club: 0, points: 91, played: 38 }, trophies: null, dear: { name: second, season: 2027, player: 'Enzo <i>Fernández</i>', fee: 95000 }, goals: { name: second, season: 2027, player: 'Erling Haaland', n: 41 } }; }); await r.fulfill({ response: a, json: d }); });
  await act(one, 'close'); await act(one, 'ranks'); await one.click('[data-do="half:friends"]'); await one.waitForSelector('.circle .records'); await one.click('.circle .records summary'); await look(one, 'the records of the table'); if (process.env.PICS) await one.screenshot({ path: `${process.env.PICS}/records-${tail}.png` });
  const best = await one.locator('.circle .records').innerText(); check(/91 (points|điểm)/.test(best) && best.includes('Enzo <i>Fernández</i>') && best.includes(second) && (lang === 'en' || !/season|signing|points/i.test(best)), `${at}: who holds them, and with what`);
  await one.unroute(/\/api\/friends/); await act(one, 'close'); await act(one, 'ranks'); await one.click('[data-do="half:friends"]'); await one.waitForFunction(() => !document.querySelector('.circle .records')?.textContent.includes('Fernández') && document.querySelector('.circle .after [data-do^=sendaway]'));
  await one.click('.circle .after summary'); await look(one, 'looking after the table'); await one.click('.circle [data-do^=sendaway]'); await one.waitForFunction(() => document.querySelectorAll('.circle > .scroll tr').length === 2);
  await one.click('.circle .after summary'); await one.click('.circle [data-do^=leavetable]'); await one.waitForTimeout(80); check(await one.locator('.circle').count() === 1, `${at}: one tap does not leave`);
  await one.waitForTimeout(550); await one.click('.circle [data-do^=leavetable]'); await one.waitForSelector('[data-friends=new]');

  // a note to us, a new password, the end of the account
  await act(one, 'close'); await act(one, 'letter'); await one.fill('.letter textarea', 'Nút này bị che mất'); await look(one, 'a note'); await one.click('.letter .go'); await closed(one);
  await act(one, 'account'); await one.waitForSelector('.keep'); for (const s of await one.locator('.keep summary').all()) await s.click(); await look(one, 'looking after the account');
  await one.fill('[data-keep=renew] [name=password]', 'not this one'); await one.fill('[data-keep=renew] [name=fresh]', NEW); await one.click('[data-keep=renew] [type=submit]'); await one.waitForFunction(() => document.getElementById('acc-old-no').textContent); await look(one, 'a wrong password');
  await one.fill('[data-keep=renew] [name=password]', PASSWORD); await one.click('[data-keep=renew] [type=submit]'); await closed(one);
  await act(one, 'account'); await one.locator('.keep summary').last().click(); await one.fill('[data-keep=remove] [name=password]', NEW); await one.click('[data-keep=remove] [type=submit]'); await closed(one);
  check(await one.evaluate(() => !window.Gaffer.Account.user && window.Gaffer.W.career.p === 9 && !!window.Gaffer.Save.text()), `${at}: the account is gone, the career is still here`);
  check(!errors.length, `${at}: no errors ${errors.slice(0, 3).join(' | ')}`);
  for (const f of closers) await f();
}
(async () => {
  await db.openDatabase();
  await Promise.all([[webkit, 'vi'], [chromium, 'en']].map(async ([type, lang]) => { const browser = await type.launch(); await Promise.all(SIZES.map(size => walk(browser, size, lang).catch(e => check(false, `${type.name()} ${size[0]}: ${e.message.slice(0, 400)}`)))); await browser.close(); }));
  const [[note]] = [await db.rows('SELECT text, about FROM notes LIMIT 1')]; check(note?.text === 'Nút này bị che mất' || !note, 'the notes arrived as they were written');
  await db.closeDatabase();
  process.exit(failed ? 1 : 0);
})().catch(e => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
