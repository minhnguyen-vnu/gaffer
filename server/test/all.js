// npm run test:all: every test there is, with one MySQL. They run in groups, one after the other, because test 127 measures how long the server is held up: with other parts beside it, it was the computer that held it up. So the server is alone, and at most four heavy parts share the four processors of GitHub. What each says comes in one piece when it is over, and a table at the end.
const path = require('path'), { SERVER, run, start, kill, isStopped } = require('./run');
const TESTS = path.join(SERVER, '../tests'), MINUTES = 10; // the longest one part may take
const REST = process.argv.includes('rest'); // GitHub runs those with `other` in jobs of their own: npm run test:all -- rest
const PARTS = [ // in the order of their groups
  { group: 0, name: 'server, database and sync', cwd: SERVER, args: ['--test', '--test-reporter=spec', 'test/*.test.js'], needs: ['database'] },
  { group: 1, name: 'rules of the game', cwd: TESTS, args: ['logic.js'], needs: [], other: true },
  { group: 1, name: 'rules of the board', cwd: TESTS, args: ['lineup.js'], needs: [], other: true },
  { group: 1, name: 'rules of the club', cwd: TESTS, args: ['club.js'], needs: [], other: true },
  { group: 1, name: 'leading a team', cwd: TESTS, args: ['leading.js'], needs: [], other: true },
  { group: 1, name: 'sentences in Vietnamese', cwd: TESTS, args: ['words.js'], needs: [], other: true },
  { group: 2, name: 'the match beside real football', cwd: TESTS, args: ['engine.js'], needs: [], other: true },
  { group: 2, name: 'several seasons in a row', cwd: TESTS, args: ['years.js'], needs: [], other: true },
  { group: 2, name: 'leagues, a new career', cwd: TESTS, args: ['leagues.js', 'new'], needs: [], other: true },
  { group: 2, name: 'leagues, an older career', cwd: TESTS, args: ['leagues.js', 'old'], needs: [], other: true },
  { group: 3, name: 'pages in a browser', cwd: TESTS, args: ['pages.js'], needs: ['webkit'], other: true },
  { group: 3, name: 'the game on a phone', cwd: TESTS, args: ['phone.js'], needs: ['webkit', 'chromium'] },
  { group: 4, name: 'new men, from the talks into the team', cwd: TESTS, args: ['signings.js'], needs: ['webkit'] },
  { group: 4, name: 'substitutions during a match', cwd: TESTS, args: ['swaps.js'], needs: ['webkit'] },
  { group: 4, name: 'the game without a network', cwd: TESTS, args: ['offline.js'], needs: ['chromium'] },
  { group: 5, name: 'accounts in browsers', cwd: TESTS, args: ['login.js'], needs: ['database', 'webkit', 'chromium'] },
  { group: 6, name: 'one account on two devices', cwd: TESTS, args: ['careers.js'], needs: ['database', 'webkit', 'chromium'] },
  { group: 6, name: 'players with each other', cwd: TESTS, args: ['together.js'], needs: ['database', 'webkit', 'chromium'] },
  { group: 6, name: 'the board in browsers', cwd: TESTS, args: ['drag.js'], needs: ['webkit', 'chromium'], other: true },
].filter(p => !REST || !p.other);
const say = text => process.stdout.write(`${text}\n`), line = (word, seconds, name) => `${word.padEnd(8)}${seconds.padStart(6)}  ${name}`;

/** Opens this browser once. When it is missing that is known in a second, and every test would only say so in its own way. */
async function browser(name, env) {
  const p = start(process.execPath, ['-e', `Promise.resolve().then(() => require('playwright').${name}.launch()).then(b => b.close()).catch(e => { console.error(e.message); process.exit(1); })`], { cwd: TESTS, env });
  if (await p.over) throw new Error(`Playwright cannot open ${name}. In the folder tests, this installs what is needed:\n  npm install\n  npx playwright install webkit chromium\nPlaywright itself said:\n${p.said.trim()}`);
  return {};
}
run(async ({ env, database }) => {
  const ready = { database: database(), webkit: browser('webkit', env), chromium: browser('chromium', env) };
  for (const r of Object.values(ready)) r.catch(() => {}); // the parts that need it hear of it
  say(`${PARTS.length} parts. Each shows what it said when it is over.`);
  const begun = [], one = async ({ group, name, cwd, args, needs }) => {
    await Promise.all(begun.filter(x => x.group < group).map(x => x.over));
    let word = 'not run', said, from = Date.now();
    try {
      const more = await Promise.all(needs.map(n => ready[n]));
      from = Date.now();
      const p = start(process.execPath, args, { cwd, env: Object.assign({}, env, ...more) });
      let late = '';
      const limit = setTimeout(() => { late = `\nStopped: it was not over after ${MINUTES} minutes.`; kill(p); }, MINUTES * 6e4);
      word = await p.over.finally(() => clearTimeout(limit)) ? 'FAILED' : 'passed';
      said = p.said.trimEnd() + late;
    } catch (e) { said = e.message; }
    const seconds = `${((Date.now() - from) / 1000).toFixed(0)} s`;
    if (!isStopped()) say(`\n========== ${name}: ${word} ==========\n${said}`);
    return { name, word, seconds: word === 'not run' ? '' : seconds };
  };
  const table = await Promise.all(PARTS.map(part => { const over = one(part); begun.push({ group: part.group, over }); return over; }));
  if (isStopped()) { say('\nStopped before the end.'); return 1; }
  say(`\n${table.map(t => line(t.word, t.seconds, t.name)).join('\n')}`);
  return table.every(t => t.word === 'passed') ? 0 : 1;
});
