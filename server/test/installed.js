// For the tests of setup.js and index.js: a copy of the game and its server in a folder of its own, where the scripts of package.json run as real processes. So a .env can be written, and the one of this computer is neither read nor touched.
const fs = require('fs'), net = require('net'), os = require('os'), path = require('path'), { spawn } = require('child_process'), { place, client } = require('./helper');
const { scripts } = require('../package.json'), GAME = path.join(__dirname, '../..'), MODULES = path.join(require.resolve('mysql2/package.json'), '../..');
/** The settings that lead to the database `name` on the MySQL of the tests, and to a free port. */
const good = name => ({ HOST: '127.0.0.1', PORT: '0', DB_HOST: place.host, DB_PORT: String(place.port), DB_USER: place.user, DB_PASSWORD: place.password, DB_NAME: name });
const OURS = [...Object.keys(good()), 'COOKIE_SECURE', 'TRUST_PROXY'];

/** The copy goes away when the test `t` ends. `dotenv` is what stands in its .env; without it there is no such file. */
function installed(t, dotenv) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gaffer-test-')), cwd = path.join(root, 'server'), running = [];
  t.after(async () => {
    for (const stop of running) await stop(); // first, or Windows does not let go of the folder
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 20, retryDelay: 50 });
  });
  for (const part of ['index.html', 'manifest.webmanifest', 'sw.js', 'gaffer', 'js', 'icons']) fs.cpSync(path.join(GAME, part), path.join(root, part), { recursive: true });
  fs.mkdirSync(cwd);
  for (const f of fs.readdirSync(path.join(GAME, 'server'))) if (/\.(js|json|sql)$/.test(f)) fs.copyFileSync(path.join(GAME, 'server', f), path.join(cwd, f));
  if (dotenv) fs.writeFileSync(path.join(cwd, '.env'), Object.entries(dotenv).map(([k, v]) => `${k}='${v}'\n`).join(''));
  // NODE_PATH finds the packages. A link to node_modules in the copy could end with the real ones being removed.
  const environment = more => ({ ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !OURS.includes(k.toUpperCase()))), NODE_PATH: MODULES, ...more });
  /** What `npm run` does for this script, only quicker. `over` gives the exit code. */
  function run(script, env) {
    const [, file] = /^node (\S+)$/.exec(scripts[script]), child = spawn(process.execPath, [file], { cwd, env: environment(env) }), p = { child, out: '', over: new Promise(ok => child.on('close', ok)), stop() { child.kill(); return p.over; } };
    for (const s of [child.stdout, child.stderr]) s.on('data', text => { p.out += text; });
    running.push(p.stop);
    return p;
  }
  return {
    /** `npm run setup` from beginning to end: { code, out }. */
    async setup(env) {
      const p = run('setup', env);
      return { code: await p.over, out: p.out };
    },
    /** `npm start`, until it says where it is. It stops when the test ends, if not before. */
    async start(env) {
      const p = run('start', env), port = await new Promise((ok, no) => {
        p.child.stdout.on('data', () => { const at = /http:\/\/localhost:(\d+)/.exec(p.out); if (at) ok(Number(at[1])); });
        p.over.then(code => no(new Error(`the server ended with ${code}: ${p.out}`)));
        setTimeout(() => no(new Error(`the server does not say where it is: ${p.out}`)), 1e4).unref();
      });
      return { ...client(`http://127.0.0.1:${port}`), port, stop: p.stop, said: () => p.out, running: () => p.child.exitCode === null && p.child.signalCode === null };
    },
  };
}
/** A port of this computer where nobody answers. */
const freePort = () => new Promise(ok => { const s = net.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); }); });
module.exports = { installed, good, freePort };
