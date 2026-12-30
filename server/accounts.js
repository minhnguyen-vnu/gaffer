// Accounts: the rules for names and passwords, hashing, and sessions.
const argon2 = require('argon2'), crypto = require('crypto'), Refusal = require('./refusal');

const USERNAME = /^(?=.*[a-z])[a-z0-9]{6,30}$/;  // lower case and digits, not only digits
const GMAIL = /^[a-z0-9][a-z0-9.+_-]*@gmail\.com$/, GMAIL_MOST = 254;
const SHORTEST = 8, LONGEST = 128;               // characters in a password
const HASH = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 }; // OWASP's advice for Argon2id
const NOBODY = argon2.hash(crypto.randomBytes(32), HASH); // checked when nobody has the name, so that takes as long as a wrong password
const LIFE = 90 * 86400;                         // seconds a session lasts, counted from signing in
const DEVICES = 20;                              // sessions of one account at the same time

const composed = password => password.normalize('NFC'); // keyboards build accents in different ways
const sha256 = token => crypto.createHash('sha256').update(token).digest();

/** A new password as it is hashed. */
function secretOf(password) {
  const secret = typeof password === 'string' ? composed(password) : '', size = [...secret].length;
  if (size < SHORTEST || size > LONGEST) throw new Refusal(400, 'password');
  return secret;
}
/** What somebody filled in for a new account, checked. */
function newcomer({ username, password, gmail }) {
  if (typeof username !== 'string' || !USERNAME.test(username)) throw new Refusal(400, 'username');
  const secret = secretOf(password);
  if (gmail != null && typeof gmail !== 'string') throw new Refusal(400, 'gmail');
  const address = gmail?.trim().toLowerCase() || null;
  if (address && (address.length > GMAIL_MOST || !GMAIL.test(address))) throw new Refusal(400, 'gmail');
  return { username, password: secret, gmail: address };
}
/** What somebody typed to sign in. A name or password that cannot exist is no bad form, only a wrong one. */
function visitor({ username, password }) {
  if (typeof username !== 'string' || typeof password !== 'string') throw new Refusal(400, 'form');
  return { username: username.toLowerCase(), password: composed(password) };
}

function accounts(pool) {
  async function register({ username, password, gmail }) {
    const hash = await argon2.hash(password, HASH);
    try {
      const [{ insertId: id }] = await pool.execute('INSERT INTO users (username, password_hash, gmail) VALUES (?, ?, ?)', [username, hash, gmail]);
      return { id, username, gmail, hash };
    } catch (e) {
      if (e.code !== 'ER_DUP_ENTRY') throw e;
      throw new Refusal(409, e.sqlMessage.includes('users_gmail_key') ? 'gmail-taken' : 'username-taken');
    }
  }
  async function login({ username, password }) {
    // MySQL also finds minh123 under look-alikes such as a full-width m. They would each get tries of their own, so only a proper name is looked up.
    const [[user]] = USERNAME.test(username) ? await pool.execute('SELECT id, username, gmail, password_hash FROM users WHERE username = ?', [username]) : [[]];
    const right = await argon2.verify(user ? user.password_hash : await NOBODY, password);
    if (!user || !right) throw new Refusal(401, 'wrong');
    return { id: user.id, username: user.username, gmail: user.gmail, hash: user.password_hash };
  }

  /** Opens a session for somebody whose password has just been found right, and gives its token. `hash` is the one it was held against: when the password was changed in the meantime, it is not right any more. Only the hash of it is kept, so a stolen database signs nobody in. When there are too many the oldest go, never this one. */
  async function open({ id, hash }) {
    const token = crypto.randomBytes(32).toString('base64url'), mine = sha256(token);
    const [made] = await pool.execute(`INSERT INTO sessions (token_hash, user_id, expires_at) SELECT ?, id, UTC_TIMESTAMP() + INTERVAL ${LIFE} SECOND FROM users WHERE id = ? AND password_hash = ?`, [mine, id, hash]);
    if (!made.affectedRows) throw new Refusal(401, 'wrong');
    // Two steps: a single one would lock what it reads, and two sign-ins at the same moment would wait for each other.
    const [old] = await pool.query('SELECT token_hash FROM sessions WHERE user_id = ? ORDER BY token_hash = ? DESC, created_at DESC, token_hash LIMIT 1000 OFFSET ?', [id, mine, DEVICES]);
    if (old.length) await pool.query('DELETE FROM sessions WHERE token_hash IN (?)', [old.map(s => s.token_hash)]).catch(e => { if (e.code !== 'ER_LOCK_DEADLOCK') throw e; }); // the next sign-in clears them
    return token;
  }
  /** Whose session it is, or null. */
  async function whose(token) {
    const [[user]] = await pool.execute('SELECT u.id, u.username, u.gmail FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()', [sha256(token)]);
    return user || null;
  }
  const close = token => pool.execute('DELETE FROM sessions WHERE token_hash = ?', [sha256(token)]);
  /** Is this the password of the account? Asked again before anything that cannot be undone. */
  async function prove(id, password) {
    const [[user]] = await pool.execute('SELECT password_hash FROM users WHERE id = ?', [id]);
    if (typeof password !== 'string' || !user || !await argon2.verify(user.password_hash, composed(password))) throw new Refusal(403, 'wrong');
  }
  /** Signs out every device but the one with this token. Gives how many there were. */
  async function alone(id, token) { const [r] = await pool.execute('DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?', [id, sha256(token)]); return r.affectedRows; }
  /** A new password. Whoever knew the old one is signed out everywhere else. */
  async function renew(id, password, token) {
    await pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [await argon2.hash(password, HASH), id]);
    return alone(id, token);
  }
  /** Takes the account away, and with it its sessions, its career and its place in the ranking. */
  const remove = id => pool.execute('DELETE FROM users WHERE id = ?', [id]);
  /** Clears away the sessions that are over. */
  const sweep = () => pool.execute('DELETE FROM sessions WHERE expires_at <= UTC_TIMESTAMP()');
  return { register, login, open, whose, close, prove, alone, renew, remove, sweep };
}
module.exports = { accounts, newcomer, visitor, secretOf, LIFE };
