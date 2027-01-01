// The thread that knows the rules of the game (reader.js): it reads careers and plays the matches between managers, one thing after the other. It begins with the first question, and ends when there is nothing to do or when something takes too long.
const path = require('path'), { Worker } = require('worker_threads');
const PATIENCE = 2e4, REST = 1e4, MEMORY = 160; // milliseconds for one question; milliseconds without work until the thread ends; megabytes it may use
function thread() {
  let worker = null, wait = null, rest = 0, n = 0, line = Promise.resolve(), over = false;
  function end(why) { clearTimeout(rest); const t = worker, w = wait; worker = wait = null; t?.terminate(); w?.no(why); }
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
      clock = setTimeout(() => end(new Error('It took too long.')), PATIENCE);
      worker.postMessage({ n, ...question });
    }).finally(() => { clearTimeout(clock); rest = setTimeout(() => end(), REST); rest.unref(); });
  }
  /** `question`: { data } for a career, { data, team: true } for its team alone, { pairs } for matches: see reader.js. */
  function ask(question) { const mine = line.then(() => now(question)); line = mine.catch(() => {}); return mine; }
  return { ask, end: () => { over = true; end(new Error('stopped')); } };
}
module.exports = { thread };
