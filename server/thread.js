// The thread that knows the rules of the game (reader.js): it reads careers and plays the matches between managers, one thing after the other. It begins with the first question, and ends when there is nothing to do or when something takes too long.
const path = require('path'), zlib = require('zlib'), { promisify } = require('util'), { Worker } = require('worker_threads'), gunzip = promisify(zlib.gunzip);
const MOST_UNPACKED = 12 * 2 ** 20; // bytes
const PATIENCE = 2e4, REST = 1e4, MEMORY = 160; // milliseconds for one question; milliseconds without work until the thread ends; megabytes it may use
function thread() {
  let worker = null, wait = null, rest = 0, n = 0, line = Promise.resolve(), over = false;
  /** The thread is asked to go and does so when it has finished what it is at; the process waits for it. To cut it off in the middle of its work can take the whole server down (Node 25), so that is only for one that `hangs` or does not go. */
  function leave(t, hangs) {
    if (hangs) return void t.terminate();
    const clock = setTimeout(() => t.terminate(), PATIENCE);
    clock.unref(); t.ref(); t.on('exit', () => clearTimeout(clock)); t.postMessage({ bye: true });
  }
  function end(why, hangs = false) { clearTimeout(rest); const t = worker, w = wait; worker = wait = null; if (t) leave(t, hangs); w?.no(why); }
  function begin() {
    const t = worker = new Worker(path.join(__dirname, 'reader.js'), { resourceLimits: { maxOldGenerationSizeMb: MEMORY }, stdout: true, stderr: true });
    t.unref();
    t.on('message', m => { if (t === worker && wait?.n === m.n) { const w = wait; wait = null; if (m.error) w.no(new Error(m.error)); else w.ok(m.answer); } });
    t.on('error', e => { if (t === worker) end(e); });
    t.on('exit', () => { if (t === worker) end(new Error('The thread with the rules has ended.')); });
  }
  function now(question) {
    if (over) return Promise.reject(new Error('stopped'));
    clearTimeout(rest);
    if (!worker) begin();
    let clock;
    return new Promise((ok, no) => {
      wait = { n: ++n, ok, no };
      clock = setTimeout(() => end(new Error('It took too long.'), true), PATIENCE);
      worker.postMessage({ n, ...question });
    }).finally(() => { clearTimeout(clock); rest = setTimeout(() => end(), REST); rest.unref(); });
  }
  /** A career is unpacked out here, where it holds up nobody: the thread has only to read it. */
  const unpacked = async q => q.data ? { ...q, data: await gunzip(q.data, { maxOutputLength: MOST_UNPACKED }) } : q;
  /** `question`: { data } for a career, { data, team: true } for its team alone, { pairs } for matches: see reader.js. */
  function ask(question) { const mine = line.then(async () => now(await unpacked(question))); line = mine.catch(() => {}); return mine; }
  return { ask, end: () => { over = true; end(new Error('stopped')); } };
}
module.exports = { thread };
