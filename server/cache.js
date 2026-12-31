// What the server remembers so that the database is not asked the same thing again and again. In memory, for this one process: whoever writes to the database says so with `drop` or `forget`.
// Requests that ask for the same thing at the same moment share one answer, and what was dropped while it was being fetched is not kept.
/** `ttl`: milliseconds something is fresh. `stale`: how much longer the old answer is given at once while a new one is fetched. `most`: entries. `bytes`: all sizes together, when `size` tells how big a value is. */
module.exports = ({ ttl, stale = 0, most = 5000, bytes = Infinity, size = () => 0, now = Date.now }) => {
  const kept = new Map(), coming = new Map(), stats = { hits: 0, stale: 0, misses: 0, shared: 0, dropped: 0 }; // `kept` is in the order of use, the oldest first
  let weight = 0, age = 0; // `age` goes up with every drop
  function drop(key) {
    const e = kept.get(key);
    if (e) { kept.delete(key); weight -= e.size; stats.dropped++; }
    coming.delete(key);
  }
  /** Everything that carries this tag, such as all that belongs to one manager. What is on its way is not kept either. */
  function forget(tag) { age++; for (const [k, e] of [...kept]) if (e.tags.includes(tag)) drop(k); }
  function clear() { age++; kept.clear(); coming.clear(); weight = 0; }
  function put(key, value, { tags = [], until = Infinity } = {}) {
    drop(key);
    const s = size(value), at = now();
    if (s > bytes) return;
    kept.set(key, { value, tags, size: s, until: Math.min(at + ttl, until), end: Math.min(at + ttl + stale, until) });
    weight += s;
    for (const k of kept.keys()) { if (kept.size <= most && weight <= bytes) break; drop(k); }
  }
  function fetch(key, load, about) {
    const same = coming.get(key);
    if (same) { stats.shared++; return same; }
    stats.misses++;
    const from = age, work = (async () => load())().then(value => {
      if (coming.get(key) === work) { coming.delete(key); if (age === from) put(key, value, about?.(value)); }
      return value;
    }, e => { if (coming.get(key) === work) coming.delete(key); throw e; }); // a failure is never remembered
    coming.set(key, work);
    return work;
  }
  /** The value under this key, or what `load` gives. `about(value)` may say { tags, until }. */
  function get(key, load, about) {
    const e = kept.get(key), at = now();
    if (!e || e.end <= at) return fetch(key, load, about);
    kept.delete(key); kept.set(key, e); // used just now
    if (e.until > at) stats.hits++;
    else { stats.stale++; fetch(key, load, about).catch(() => { /* the old answer has to do, and the next one asks again */ }); }
    return Promise.resolve(e.value);
  }
  return { get, put, drop, forget, clear, stats: () => ({ ...stats, entries: kept.size, bytes: weight }) };
};
