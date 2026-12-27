// So many tries in a span of time. Kept in memory: a restart forgets them.
const Refusal = require('./refusal'), CROWD = 5000; // from this many keys on, old ones are cleared away
module.exports = (most, span, now = Date.now) => {
  const seen = new Map();
  /** Refuses when there were too many, and counts nothing. */
  function check(key) {
    const e = seen.get(key), at = now();
    if (e && e.until > at && e.n >= most) throw new Refusal(429, 'too-many', { wait: Math.ceil((e.until - at) / 1000) });
  }
  /** Counts one try, and refuses when there were too many. Gives a function that takes off this one try again and no other. */
  function take(key) {
    check(key);
    const at = now();
    if (seen.size > CROWD) for (const [k, e] of seen) if (e.until <= at) seen.delete(k);
    let e = seen.get(key);
    if (!e || e.until <= at) seen.set(key, e = { n: 0, until: at + span });
    e.n++;
    return () => { e.n--; };
  }
  return { check, take, forget(key) { seen.delete(key); } };
};
