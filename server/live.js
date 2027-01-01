// The match a manager is in the middle of, so that he can finish it on another device. One for each account, a few kilobytes. What is in it only the game understands (gaffer/halted.js); here it has to be an object of a sensible size.
const zlib = require('zlib'), { promisify } = require('util'), Refusal = require('./refusal'), gzip = promisify(zlib.gzip), gunzip = promisify(zlib.gunzip);
const MOST = 2e5, LONGEST = 100; // bytes of a match as it is sent; letters of its mark
/** What somebody sent, checked: { mark, minute, text }, or null when the match is over. `mark` says which match of which career it is. */
function newLive({ live }) {
  if (live === null) return null;
  const minute = live?.X?.min;
  if (typeof live !== 'object' || Array.isArray(live) || typeof live.mark !== 'string' || live.mark.length > LONGEST || !Number.isInteger(minute) || minute < 0 || minute > 200) throw new Refusal(400, 'form');
  return { mark: live.mark, minute, text: JSON.stringify(live) };
}
const lives = pool => ({
  /** Of the same match only the further one is kept: a phone that was left open must not take back what was played elsewhere. */
  async keep(id, x) {
    if (!x) { await pool.execute('DELETE FROM live_matches WHERE user_id = ?', [id]); return; }
    const data = await gzip(x.text);
    await pool.execute(`INSERT INTO live_matches (user_id, mark, minute, data) VALUES (?, ?, ?, ?) AS n
      ON DUPLICATE KEY UPDATE data = IF(live_matches.mark = n.mark AND live_matches.minute > n.minute, live_matches.data, n.data), minute = IF(live_matches.mark = n.mark, GREATEST(live_matches.minute, n.minute), n.minute), mark = n.mark, updated_at = UTC_TIMESTAMP()`, [id, x.mark, x.minute, data]);
  },
  /** The match as it was sent, as text, or 'null'. */
  async show(id) {
    const [[r]] = await pool.execute('SELECT data FROM live_matches WHERE user_id = ?', [id]);
    return r ? (await gunzip(r.data)).toString('utf8') : 'null';
  },
});
module.exports = { lives, newLive, MOST_LIVE: MOST };
