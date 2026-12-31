// Gaffer: what the player has chosen, taken along in the account: language, sound, relaxed careers. A choice made in this browser always counts here; the account only fills in what was never chosen.
{
  const G = Gaffer, { Account: A } = G, KEYS = { lang: 'arcade.lang', sound: 'arcade.sound', relaxed: 'arcade.relaxed' }, KNOWN = 'arcade.gaffer.prefs'; // KNOWN: the account that has the choices of this browser
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* it lasts until the page closes */ } };
  let filling = false, done = null;
  const here = () => { const [l, s, r] = Object.values(KEYS).map(get), yes = v => v === null ? null : v === 'true'; return { lang: l, sound: yes(s), relaxed: yes(r) }; };
  const FILL = { lang: v => Lang.set(v), sound: v => G.Sound.set(v), relaxed: v => put(KEYS.relaxed, String(v)) };
  /** Somebody has signed in: what this browser and the account do not know of each other is exchanged. */
  async function meet() {
    const id = A.user?.id;
    if (!id || done === id) return;
    done = id;
    const own = here(), known = get(KNOWN) === String(id);
    if (known && !Object.values(own).includes(null)) return;
    const there = await A.settings();
    if (there.error) { done = null; return; }
    const send = {};
    filling = true;
    try { for (const k of Object.keys(KEYS)) if (own[k] === null) { if (there[k] !== null && there[k] !== undefined) FILL[k](there[k]); } else if (there[k] === null) send[k] = own[k]; } finally { filling = false; }
    if (Object.keys(send).length && (await A.settings(send)).error) return;
    put(KNOWN, String(id));
  }
  /** The player has chosen something himself. */
  function chosen(k, v) { if (!filling && A.user) A.settings({ [k]: v }); }
  Object.assign(G, { Prefs: { chosen, start() { A.onChange(meet); Lang.onChange(code => chosen('lang', code)); } } });
}
