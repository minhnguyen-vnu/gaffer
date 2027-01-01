// What a manager has chosen in the game: language, sound, and whether his next career is a relaxed one. What he has not chosen is null.
const Refusal = require('./refusal'), LANGS = ['en', 'vi'], SWITCHES = ['sound', 'relaxed', 'shows'];
/** What somebody sent, checked. Only what is there is changed. */
function chosen(o) {
  const out = {};
  if (o.lang !== undefined) { if (!LANGS.includes(o.lang)) throw new Refusal(400, 'form'); out.lang = o.lang; }
  for (const k of SWITCHES) if (o[k] !== undefined) { if (typeof o[k] !== 'boolean') throw new Refusal(400, 'form'); out[k] = o[k]; }
  return out;
}
function settings(pool) {
  async function show(id) {
    const [[s]] = await pool.execute('SELECT lang, sound, relaxed, shows FROM settings WHERE user_id = ?', [id]), yes = v => v === null || v === undefined ? null : !!v;
    return { lang: s?.lang ?? null, sound: yes(s?.sound), relaxed: yes(s?.relaxed), shows: yes(s?.shows) };
  }
  const change = (id, { lang = null, sound = null, relaxed = null, shows = null }) => pool.execute('INSERT INTO settings (user_id, lang, sound, relaxed, shows) VALUES (?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE lang = COALESCE(n.lang, settings.lang), sound = COALESCE(n.sound, settings.sound), relaxed = COALESCE(n.relaxed, settings.relaxed), shows = COALESCE(n.shows, settings.shows)', [id, lang, sound, relaxed, shows]);
  return { show, change };
}
module.exports = { settings, chosen };
