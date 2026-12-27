// npm test. Without DB_HOST and DB_PORT it starts a MySQL of its own for the tests and takes it away afterwards, however they end. What stands behind `npm test --` goes to node --test. all.js uses the same ground for `npm run test:all`.
// A MySQL that already runs on this computer is left alone: this one reads none of its settings, and has another port and another folder.
const fs = require('fs'), net = require('net'), os = require('os'), path = require('path'), { spawn, spawnSync } = require('child_process');
const WINDOWS = process.platform === 'win32', SERVER = path.join(__dirname, '..'), PATIENCE = 6e4; // milliseconds for MySQL to start
const QUICK = ['--disable-log-bin', '--innodb-flush-log-at-trx-commit=0', '--innodb-doublewrite=0']; // nothing here has to survive a power cut
const running = new Set();
let stopped = null; // the signal that ends it all, such as Ctrl+C

/** The program mysqld: where MYSQLD says, or in PATH, or in the usual folders with the newest version first. */
function findMysqld() {
  const { MYSQLD, PATH = '', ProgramFiles = 'C:\\Program Files' } = process.env, isFile = f => fs.statSync(f, { throwIfNoEntry: false })?.isFile();
  if (MYSQLD) { if (isFile(MYSQLD)) return MYSQLD; throw new Error(`MYSQLD says ${MYSQLD}, and there is no such file.`); }
  const base = path.join(ProgramFiles, 'MySQL'), versions = WINDOWS && fs.existsSync(base) ? fs.readdirSync(base).filter(f => /^MySQL Server 8\./.test(f)).sort((a, b) => b.localeCompare(a, 'en', { numeric: true })) : [];
  const usual = WINDOWS ? versions.map(v => path.join(base, v, 'bin')) : ['/usr/sbin', '/usr/local/mysql/bin', '/opt/homebrew/opt/mysql/bin', '/opt/homebrew/opt/mysql@8.0/bin', '/usr/local/opt/mysql/bin', '/usr/local/opt/mysql@8.0/bin'];
  const found = [...PATH.split(path.delimiter), ...usual].filter(Boolean).map(folder => path.join(folder, WINDOWS ? 'mysqld.exe' : 'mysqld')).find(isFile);
  if (found) return found;
  throw new Error('No MySQL was found for the tests. Do one of these:\n- install MySQL Server 8.0; it does not have to run\n- set MYSQLD to the full path of the program mysqld\n- set DB_HOST, DB_PORT, DB_USER and DB_PASSWORD to a MySQL server the tests may use. They only write to databases that begin with gaffer_test.');
}
/** Starts a program that must not outlive this one. `over` gives its exit code, `said` what it wrote. */
function start(file, args, options) {
  if (stopped) throw new Error('Stopped.');
  const child = spawn(file, args, { ...options, detached: !WINDOWS }), p = { child, said: '', over: null };
  p.over = new Promise((ok, no) => child.on('error', no).on('close', code => ok(code ?? 1))).finally(() => running.delete(p));
  p.over.catch(() => {}); // whoever waits for it hears of it
  for (const s of [child.stdout, child.stderr]) s?.setEncoding('utf8').on('data', text => { p.said += text; });
  running.add(p);
  return p;
}
/** Ends a program at once, with everything it has started. */
function kill({ child }) {
  if (WINDOWS && child.pid) spawnSync('taskkill', ['/pid', child.pid, '/t', '/f'], { stdio: 'ignore' }); // while it lives, or what it has started cannot be found any more
  else if (child.pid) try { process.kill(-child.pid, 'SIGKILL'); } catch { /* over already */ } // `detached` has put it into a group with what it starts
  child.kill('SIGKILL');
}
const freePort = () => new Promise((ok, no) => { const s = net.createServer().on('error', no).listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); }); });

/** A MySQL with nothing in it, with its files in this folder. Gives its port once it answers. */
async function startMysql(folder) {
  const mysqld = findMysqld(), data = path.join(folder, 'data'), always = ['--no-defaults', `--datadir=${data}`, ...QUICK, ...(WINDOWS ? ['--console', '--no-monitor'] : [])];
  const trouble = (what, p) => new Error(`${mysqld} ${what}:\n${p.said.slice(-2000)}\nSet MYSQLD to the mysqld of a MySQL 8.0, or DB_HOST and DB_PORT to a server the tests may use.`);
  const made = start(mysqld, [...always, '--initialize-insecure']);
  if (await made.over) throw trouble('could not make a new database', made);
  const port = await freePort(), p = start(mysqld, [...always, `--port=${port}`, '--bind-address=127.0.0.1', '--mysqlx=0', ...(WINDOWS ? [] : [`--socket=${path.join(folder, 's')}`])]);
  await new Promise((ok, no) => {
    const late = setTimeout(() => no(trouble('did not get ready', p)), PATIENCE);
    // Its own words, and not whether the port answers: that could be somebody else.
    for (const s of [p.child.stdout, p.child.stderr]) s.on('data', () => { if (p.said.includes(`port: ${port} `)) { clearTimeout(late); ok(); } });
    p.over.then(() => no(trouble('ended at once', p)), no).finally(() => clearTimeout(late));
  });
  return port;
}
/** Does `work`, and whatever happens stops all it has started and removes its files. */
async function cleanly(work) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'gaffer-tests-')), temp = path.join(folder, 'temp');
  try {
    fs.mkdirSync(temp);
    const database = async () => process.env.DB_HOST || process.env.DB_PORT ? {} : { DB_HOST: '127.0.0.1', DB_PORT: String(await startMysql(folder)), DB_USER: 'root', DB_PASSWORD: '' };
    // The tests put their files in the same folder, so that nothing stays when they are cut short.
    return await work({ env: { ...process.env, TMPDIR: temp, TEMP: temp, TMP: temp }, database });
  } finally {
    for (const p of running) { kill(p); await p.over; }
    fs.rmSync(folder, { recursive: true, force: true, maxRetries: 50, retryDelay: 100 });
  }
}
/** Does `work` and ends with the exit code it gives. It gets `env`, the environment for all it starts, and `database()`, which finds or starts the MySQL and gives the settings that lead there. */
function run(work) {
  // The signal only stops what runs. `work` then comes to its end by itself, and `cleanly` cleans up.
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP', ...(WINDOWS ? ['SIGBREAK'] : [])]) process.on(signal, () => { stopped = signal; for (const p of running) kill(p); });
  cleanly(work).then(code => { process.exitCode = stopped ? 1 : code; }, e => { if (!stopped) process.stderr.write(`${e.message}\n`); process.exitCode = 1; });
}
module.exports = { SERVER, run, start, kill, isStopped: () => stopped !== null };

if (require.main === module) run(async ({ env, database }) => {
  const given = process.argv.slice(2), files = given.some(a => /\.js$/.test(a)) ? [] : ['test/*.test.js'];
  return start(process.execPath, ['--test', ...given, ...files], { cwd: SERVER, stdio: 'inherit', env: { ...env, ...await database() } }).over;
});
