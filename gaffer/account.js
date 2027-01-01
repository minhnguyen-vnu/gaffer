// Gaffer: the account. Signs in, and keeps the career of this browser in step with the one in the account. It never touches the page, and does nothing before `start`.
// A career is written over only by a later state of the same one, or because the player said so. Whatever is in doubt becomes a question (`choice`).
{
  const G = Gaffer, { Save } = G, { imul } = Math, CLOUD = 'arcade.gaffer.cloud', SAVE = 'arcade.gaffer.save', OTHER = 'other', AUTO = 'auto', APART = -1;
  const GATHER = 5000, SPACE = 45000, SOONEST = 10000, LATEST = 60000, FRESH = 60000, PATIENCE = 20000, LONG = 90000, TURNS = 6; // milliseconds, and how often one attempt may begin again. SPACE: from one save to the next, because each is the whole career
  const CODES = ['username', 'password', 'gmail', 'username-taken', 'gmail-taken', 'wrong', 'too-many', 'name', 'no-table', 'table-full', 'older', 'shelf-full', 'no-save', 'no-manager', 'save', 'tables-full', 'not-yours', 'no-team', 'no-rival', 'enough', 'down', 'error'];
  let started = false, elsewhere = false; // elsewhere: this host has no accounts, so nobody asks again
  let friend = null; // the newest thing that one of his friends has done
  let evening = null; // the last match in the league of his friends, as /api/me tells it
  let on = false, user = null, savedAt = null, choice = null;
  let there = null;    // the career of the account behind a question: { user, version, at, text, w }
  let dirty = false;   // something here may not be in the account yet
  let trouble = false; // the server could not be reached; a timer runs
  let lately = 0; // when a career arrived there the last time
  let loose = null;    // a career of the account that this browser had no room for: { user, version, sum, w }. It is only in memory
  let own = null;      // whose career this tab has in memory: the link that was true for it
  let sound = -1;      // the stamp of a stored career that is known to be readable
  let begun = null;    // another career was begun or loaded in this tab and is not stored yet: { guest }, guest when nobody was signed in
  let muted = false, released = null, timer = 0, due = 0, wait = 0, asked = 0;
  const changed = [], taken = [], over = [];
  const each = list => { for (const f of list) try { f(); } catch (e) { console.error(e); } };

  // ---------- what the interface sees ----------
  const state = () => !user ? 'idle' : choice ? 'ask' : loose || Save.failed ? 'full' : trouble ? 'offline' : dirty ? 'wait' : 'ok';
  let told = [on, user, state(), savedAt, choice];
  /** Tells the interface, if there is anything new. */
  function tell() {
    const now = [on, user, state(), savedAt, choice];
    if (now.some((v, i) => v !== told[i])) { told = now; each(changed); }
  }
  const outline = (w, at) => ({ club: w.clubs[w.me], season: w.season, played: w.career?.p || 0, at });
  const view = (text, at) => { try { return outline(Save.read(text), at); } catch { return null; } };

  // ---------- the link: which version of whose career this browser has ----------
  // { user, version, at, sum, out, sent }: the career stored here is that version as long as its stamp is still `at`, or its text has the sign `sum`.
  // `out` is the stamp when the player signed out, or APART: somebody began or loaded another career while nobody was signed in. `sent` is { user, at, sum } of a career on its way: it tells whether it arrived when the answer did not.
  const NOBODY = { user: null, version: 0, at: 0, sum: '' };
  let kept = null;     // a link there was no room for: { L, over }. It counts as long as `over` is still what is stored
  const linkText = () => { try { return localStorage.getItem(CLOUD); } catch { return null; } };
  function link() {
    const text = linkText();
    if (kept && kept.over === text) return kept.L;
    try { const L = JSON.parse(text); if (L && (L.user === null || typeof L.user === 'string') && Number.isInteger(L.version)) return { ...NOBODY, ...L }; } catch { /* as if there were none */ }
    return NOBODY;
  }
  /** What is known about the stored career holds for the one in memory only while no other tab has stored something else. */
  const mark = L => { if (Save.current) own = L; };
  /** `id` is the number of the account: a name can be given up and taken by somebody else, the number cannot. */
  function setLink(L) { if (user?.id && L.user === user.username) L = { ...L, id: user.id }; kept = null; try { localStorage.setItem(CLOUD, JSON.stringify(L)); } catch { kept = { L, over: linkText() }; } }
  /** A short sign for a long text (cyrb53). Two different careers never share one in practice. */
  function sign(text) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); a = imul(a ^ c, 2654435761); b = imul(b ^ c, 1597334677); }
    a = imul(a ^ a >>> 16, 2246822507) ^ imul(b ^ b >>> 13, 3266489909); b = imul(b ^ b >>> 16, 2246822507) ^ imul(a ^ a >>> 13, 3266489909);
    return `${text.length}.${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`;
  }
  const same = (L, text, at) => L.version > 0 && !!text && ((at > 0 && L.at === at) || L.sum === sign(text));
  /** Can the stored career be read? Asked at most once for every stamp, because it takes a moment. */
  function readable(text, at) { if (at && at === sound) return true; if (!text || !view(text, at)) return false; sound = at; return true; }
  /** Is what this browser has the same as this version of the account ('same'), a later state of it ('later'), or is that not known (null)? */
  function standing(version) {
    const L = link(), text = Save.text(), at = Save.when();
    if (L.user !== user.username || L.version !== version || !version || !text || (!G.W && !readable(text, at))) return null;
    if (same(L, text, at)) return 'same';
    return L.out == null || L.out === at ? 'later' : null; // whoever played on after the player signed out may have been somebody else
  }

  // ---------- talking to the server ----------
  /** One request. It never throws: without an answer `error` is 'offline'. */
  async function call(method, url, body, type = 'application/json', most = PATIENCE, keepalive = false) {
    const stop = new AbortController(), clock = setTimeout(() => stop.abort(), most);
    try {
      const r = await fetch(url, { method, body, signal: stop.signal, cache: 'no-store', keepalive, headers: body === undefined ? {} : { 'Content-Type': type } }), text = await r.text();
      let data = null;
      if (text.length < 30000) try { data = JSON.parse(text); } catch { /* not from our server */ }
      return { ok: r.ok, status: r.status, headers: r.headers, text, data, wait: data?.wait, error: CODES.includes(data?.error) ? data.error : r.status >= 500 ? 'down' : 'error' };
    } catch { return { ok: false, status: 0, data: null, error: 'offline' }; } finally { clearTimeout(clock); }
  }
  /** The text gzipped, or null where the browser cannot do that. */
  async function zip(text) { try { return await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(); } catch { return null; } }
  /** The career of the account, or null when something else had to be done. */
  async function load(save, turns) {
    const me = user.username;
    if (there?.user === me && there.version === save.version) return there;
    const r = await call('GET', `/api/save?user=${me}`, undefined, undefined, LONG), version = Number(r.headers?.get('x-save-version'));
    if (r.ok && version > 0) {
      const T = { user: me, version, at: Number(r.headers.get('x-save-at')) || null, text: r.text, w: null };
      try { T.w = Save.read(T.text); } catch { /* damaged: w stays null */ }
      return T;
    }
    if (r.status === 404 && r.data?.error === 'no-save') await settle(null, turns + 1);
    else if (r.status === 401) await look(turns + 1);
    else later();
    return null;
  }

  // ---------- one thing at a time ----------
  let line = Promise.resolve();
  /** Work waits for the work before it, in the other tabs too where the browser can do that. It always comes to an end without an exception. */
  function alone(work) {
    async function run() {
      let begun = false;
      const stop = new AbortController(), clock = setTimeout(() => stop.abort(), PATIENCE), job = () => { begun = true; clearTimeout(clock); return work(); }; // a tab that sleeps must not hold up this one
      try { return navigator.locks ? await navigator.locks.request(CLOUD, { signal: stop.signal }, job) : await job(); }
      catch (e) {
        clearTimeout(clock);
        if (!begun) try { return await work(); } catch (e2) { e = e2; }
        console.error(e); later(); return no();
      }
    }
    const result = line.then(run).then(r => { tell(); return r; });
    line = result.catch(() => {});
    return result;
  }
  function cancel() { clearTimeout(timer); timer = 0; }
  /** Sends, or asks the server again, after so many milliseconds; sooner if that was planned already. */
  function plan(ms) {
    const at = Date.now() + ms;
    if (timer && due <= at) return;
    cancel();
    due = at;
    timer = setTimeout(() => { timer = 0; if (trouble) check(); else push(); }, ms);
  }
  /** The server could not be reached or did not take it: again a little later. */
  function later() { trouble = true; wait = Math.min(LATEST, wait * 2 || SOONEST); cancel(); if (!choice) plan(wait); }
  /** Here and there are the same, or there is nothing to compare. */
  function calm() { trouble = dirty = false; wait = 0; choice = there = null; cancel(); return { ok: true }; }

  // ---------- keeping step ----------
  const check = () => alone(() => look());
  /** Asks who is signed in and which career the account has, and goes on from there. */
  async function look(turns = 0) {
    const r = await call('GET', '/api/me'), ours = r.ok ? !!r.data && 'user' in r.data : r.status >= 500 && typeof r.data?.error === 'string', L = link(), before = !!L.user && L.out == null;
    asked = Date.now();
    if (r.ok && ours) { on = true; trouble = false; if (JSON.stringify([evening, friend]) !== JSON.stringify([r.data.evening ?? null, r.data.friend ?? null])) { evening = r.data.evening ?? null; friend = r.data.friend ?? null; if (user) tell(); } return arrive(r.data.user, r.data.save, turns); }
    if (!ours && !on && !before) { elsewhere = r.status > 0 && r.status < 500; return; }
    on = true; // there are accounts here, only not now
    user ??= before ? { username: L.user, gmail: null, id: L.id } : null; // as far as this browser knows
    later();
  }
  /** This is who is signed in, and this is the career of the account: { version, at } or null. */
  async function arrive(who, save, turns = 0) {
    if (!who) { if (user) { bye(); tell(); each(over); } return; }
    if (who.id && link().id && link().user === who.username && link().id !== who.id) { setLink({ ...link(), user: `${who.username} (${link().id})`, sent: undefined }); mark(link()); } // the account was deleted and somebody has taken its name: what is stored here is not his
    const L = link(), other = user?.username !== who.username || (!!user.id && !!who.id && user.id !== who.id);
    if (other) { choice = there = null; dirty = true; if (loose?.user !== who.username) loose = null; }
    if (other || user.gmail !== (who.gmail ?? null) || user.id !== who.id) { user = { username: who.username, gmail: who.gmail ?? null, id: who.id }; tell(); }
    if (L.user && L.user !== who.username && L.out == null) setLink({ ...L, out: Save.when() }); // whatever happens here from now on is not his any more
    await settle(save, turns);
  }
  function bye() { user = savedAt = null; calm(); }

  /** Compares the career here with the one the account has, and does what needs no question. */
  async function settle(save, turns = 0) {
    if (loose) return;
    if (turns > TURNS) return later();
    Save.flush();
    savedAt = save?.at ?? null;
    if (!save) {
      const L = link(), text = Save.text();
      if (!text || !readable(text, Save.when())) return calm();
      return L.user && L.user !== user.username ? ask(OTHER) : send(0, turns);
    }
    const done = known(save.version, turns), T = done || await load(save, turns);
    return done || (T && compare(T, turns));
  }
  /** When this browser knows that version, there is nothing to ask. Null when it does not. */
  function known(version, turns) {
    const s = standing(version), L = link();
    if (s === 'later') { if (L.out != null) setLink({ ...L, out: undefined }); return send(version, turns); } // signed in again: from here on it is his
    if (s !== 'same') return null;
    const now = { user: L.user, version, at: Save.when(), sum: L.sum };
    if (L.at !== now.at || L.out != null || L.sent || L.id !== user.id) setLink(now);
    mark(now);
    return calm();
  }
  /** The account has a career that this browser does not know. All of this is judged anew, because the player may have gone on while it was loading. */
  async function compare(T, turns) {
    Save.flush();
    const done = known(T.version, turns);
    if (done) return done;
    const L = link(), text = Save.text(), at = Save.when(), me = user.username, mine = L.user === me, hurt = !!text && !G.W && !readable(text, at);
    savedAt = T.at;
    if (!T.w) return ask('broken', T);
    if (text === T.text) { setLink({ user: me, version: T.version, at, sum: sign(text) }); return settle(T, turns + 1); }
    if (L.sent?.user === me && L.sent.sum === sign(T.text)) { setLink({ user: me, version: T.version, at: L.sent.at, sum: L.sent.sum, out: L.out }); return settle(T, turns + 1); } // it did arrive
    if ((!text && !G.W) || (hurt && mine && L.at === at)) return take(T);
    if (mine && T.version > L.version && same(L, text, at) && !Save.failed && !begun && !G.W?.closed && !busy()) {
      if (Save.follows(T.w, text)) return take(T);
      if (await Save.keep(AUTO, text) && (await G.Shelf?.lay(), true)) return at === Save.when() && !busy() ? take(T) : settle(T, turns + 1); // another career altogether: whoever began it has a copy of this one, but not here
    }
    return ask('two', T);
  }
  const busy = () => { try { return !!Account.busy?.(); } catch { return true; } };
  /** The career of the account becomes the one here. */
  function take(T) {
    muted = true; begun = null;
    try { Save.put(T.w); } finally { muted = false; }
    calm();
    const L = { user: user.username, version: T.version, at: Save.when(), sum: sign(Save.newest() || '') };
    savedAt = T.at;
    // Without room the old career is still the one that is stored. It must not get the link, or it would be sent over the newer one.
    if (Save.failed) loose = { ...L, w: G.W }; else { loose = null; sound = L.at; own = L; setLink(L); }
    each(taken);
    return { ok: true };
  }
  const no = (error = 'error') => ({ ok: false, error });
  /** Leaves it to the player. Until then nothing is written, here or there. */
  async function ask(kind, T = null) {
    const again = choice?.kind === kind && there === T, texts = [...(kind === 'broken' ? [] : [Save.newest()]), ...(T ? [T.text] : [])];
    let copy = again ? choice.copy : true;
    if (!again) for (const t of texts) copy = copy && !!t && await Save.room(t);
    cancel();
    trouble = false; there = T;
    const text = Save.newest(), at = Save.when();
    if (!again || Save.failed || choice.here?.at !== at) choice = { kind, here: text ? view(text, at) : null, there: T?.w ? outline(T.w, T.at) : null, copy };
    return no();
  }

  // ---------- sending ----------
  /** Sends the career that is stored here over this version of the account. */
  async function send(version, turns = 0) {
    const text = Save.text(), at = Save.when(), me = user.username, L = link();
    if (!text || !readable(text, at)) return no();
    const sent = { user: me, at, sum: sign(text) };
    released?.();
    setLink({ ...L, sent });
    const packed = await zip(text), r = await call('PUT', `/api/save?user=${me}&version=${version}${tally()}`, packed || text, packed ? 'application/gzip' : 'application/json', LONG);
    if (r.ok && Number.isInteger(r.data?.version)) { lately = Date.now(); arrived(r.data.version, sent, L); savedAt = Date.parse(r.headers.get('date')) || Date.now(); calm(); if (Save.when() !== at) moved(); return { ok: true }; }
    if (r.status === 409 && r.data) await settle(r.data.save, turns + 1);
    else if (r.status === 401) await look(turns + 1);
    else { later(); return no(r.error); }
    return no();
  }
  /** For the ranking of managers: the server only looks at it when he is in it. */
  function tally() { try { return G.W?.cal && !G.W.closed ? `&tally=${G.Fame.line(G.Fame.tally())}` : ''; } catch { return ''; } }
  /** The account has what was sent. Another tab may have changed the link since: what it says about somebody else stays, and so does a new `out`. */
  function arrived(version, sent, was) {
    const L = link(), ours = L.sent?.user === sent.user;
    if (L.user !== sent.user && !ours) return;
    if (L.user === sent.user && L.version !== was.version && L.version >= version) return;
    const now = { user: sent.user, version, at: sent.at, sum: sent.sum };
    mark(now);
    setLink({ ...now, out: L.out === was.out ? undefined : L.out, sent: ours && L.sent.sum === sent.sum ? undefined : L.sent });
  }
  /** Brings the account up to date. The server is asked first when this browser does not know the version, or whether the last career arrived. */
  const step = () => { const L = link(); return L.user === user.username && L.version && !L.sent ? settle({ version: L.version, at: savedAt }) : look(); };
  const push = () => alone(() => user && !choice && !loose && step());
  /** Something was stored here, by this tab or another one. */
  function moved() {
    if (!user) return;
    dirty = true;
    if (!choice && !loose && !trouble) plan(Math.max(GATHER, Math.min(SPACE, lately + SPACE - Date.now()))); // with trouble a timer runs already
  }
  /** Called by save.js after every write. `goesOn`: what it replaced was an earlier state of the career in this tab, and not one that another tab had put there. */
  function wrote(ok, goesOn) {
    if (muted) return;
    try {
      if (ok) {
        const L = link();
        sound = Save.when();
        if (loose && loose.w === G.W) { own = { user: loose.user, version: loose.version, at: 0, sum: loose.sum }; setLink(own); }
        else if (goesOn) own = L;
        else if (own && L.user !== own.user) { own = { ...NOBODY, ...own, at: 0, sent: undefined }; setLink(own); } // the career of this tab took the place of somebody else's
        loose = null;
        if (begun?.guest) { const N = link(); if (N.user || N.sent) { own = { ...N, out: APART }; setLink(own); } }
        begun = null;
        if (choice) choice = { ...choice, here: outline(G.W, sound) };
      }
      moved();
      tell();
    } catch (e) { console.error(e); }
  }

  // ---------- signing in and out ----------
  const enterBy = url => form => new Promise(ok => {
    alone(async () => {
      const r = await call('POST', url, JSON.stringify(form));
      if (!r.ok || !r.data?.user) return { ok: false, error: r.ok ? 'error' : r.error, ...(r.wait && { wait: r.wait }) };
      on = true;
      released = () => { tell(); ok({ ok: true }); }; // nobody has to watch the career being sent
      try { await arrive(r.data.user, r.data.save); } catch (e) { console.error(e); later(); } finally { released = null; }
      return { ok: true };
    }).then(ok);
  });
  /** Signs out. The last changes go along if they can; the career stays here. */
  const leave = () => alone(async () => {
    if (!user) return { ok: true };
    const name = user.username;
    Save.flush();
    if (dirty && !choice && !loose) await step();
    if (!user) return { ok: true };
    const r = await call('POST', '/api/logout');
    if (!r.ok || !r.data) return { ok: false, error: r.ok ? 'error' : r.error };
    const L = link();
    if (L.user === name || (!L.user && !choice && Save.text())) setLink({ ...L, user: name, out: choice && L.out != null ? L.out : Save.when() }); // his too if it was only on its way, but not while that is the question
    bye();
    return { ok: true };
  });

  // ---------- looking after the account ----------
  /** One request about the account of the player: what the server answers, or { error }. When it says that nobody is signed in, that is looked into. */
  async function about(url, body) {
    if (!user) return { error: 'error' };
    const r = await call(body ? 'POST' : 'GET', `${url}${url.includes('?') ? '&' : '?'}user=${user.username}`, body && JSON.stringify(body));
    if (r.status === 401) check();
    return r.ok && r.data ? r.data : { error: r.ok ? 'error' : r.error, wait: r.wait };
  }
  /** Takes the account away. The career stays in this browser and is nobody's. */
  const remove = password => alone(async () => {
    const r = await about('/api/remove', { password });
    if (r.error) return r;
    if (link().user === user?.username) { own = NOBODY; setLink(NOBODY); }
    loose = null; bye();
    return { ok: true };
  });
  const ranking = async () => { const r = await call('GET', '/api/ranking'); return r.ok && Array.isArray(r.data?.top) ? r.data : { error: r.error || 'error' }; };

  /** A whole career of the account, one of the shelf (`career=`) or an earlier state (`copy=`): { text } or { error }. */
  async function bring(what) {
    if (!user) return { error: 'error' };
    const r = await call('GET', `/api/career?user=${user.username}&${what}`, undefined, undefined, LONG);
    return r.ok ? { text: r.text } : { error: r.error };
  }
  /** Lays a copy of a career on the shelf of the account: { careers, copies } or { error }. */
  async function lay(text) {
    if (!user) return { error: 'error' };
    const me = user.username, packed = await zip(text), r = await call('PUT', `/api/career?user=${me}`, packed || text, packed ? 'application/gzip' : 'application/json', LONG);
    return r.ok && r.data ? r.data : { error: r.error || 'error' };
  }
  /** The match he is in the middle of, for his other devices: without `match` it asks for it, with null it is over. `leaving`: the page is about to close. */
  async function live(match, leaving = false) {
    if (!user) return { error: 'error' };
    const r = await call(match === undefined ? 'GET' : 'POST', `/api/live?user=${user.username}`, match === undefined ? undefined : JSON.stringify({ live: match }), undefined, undefined, leaving);
    if (!r.ok) return { error: r.error };
    try { return JSON.parse(r.text); } catch { return { error: 'error' }; }
  }
  /** The page of a manager, by his name. */
  const manager = async name => { const r = await call('GET', `/api/manager?name=${encodeURIComponent(name)}`); return r.ok && r.data?.name ? r.data : { error: r.ok ? 'error' : r.error, wait: r.wait }; };

  /** A note to the people who make the game. A guest may write too. */
  const write = async (text, about) => { const r = await call('POST', '/api/note', JSON.stringify({ text, about })); return r.ok && r.data ? {} : { error: r.error || 'error', wait: r.wait }; };

  // ---------- the answer of the player ----------
  /** The copy that was possible when the question came up is not any more: the player has to know before anything is lost. */
  function noCopy() { choice = { ...choice, copy: false }; return no(); }
  /** Another tab has stored a career while the question is open: the card has to show that one. */
  function anew() { choice = { ...choice, here: view(Save.text(), Save.when()) }; }
  const decide = which => alone(async () => {
    if (!user || !choice) return no();
    Save.flush();
    const { kind } = choice, T = there;
    if (which === 'here' && choice.here) {
      if (choice.here.at !== Save.when()) { anew(); return no(); } // not the career that the player has seen
      if (Save.failed) G.save();
      if (Save.failed || !Save.text()) return no(); // what is stored is older than what the player has seen
      if (T && choice.copy && !await Save.keep(OTHER, T.text)) return noCopy();
      const r = await send(T ? T.version : 0);
      return r.ok || !choice ? { ok: true } : no(r.error);
    }
    if (which === 'there' && kind === 'two') {
      const r = await call('GET', '/api/me'); // the account may have moved on since the question came up
      if (r.ok && r.data && (r.data.user?.username !== user.username || r.data.save?.version !== T.version)) { await arrive(r.data.user, r.data.save); return choice || !user ? no() : { ok: true }; }
      for (let at = NaN; at !== Save.when(); Save.flush()) { at = Save.when(); const text = Save.newest(), beside = Save.foreign(); if (beside) await Save.keep(AUTO, beside); if (text && !await Save.keep(OTHER, text) && choice.copy) return noCopy(); }
      return take(T);
    }
    if (which === 'fresh' && kind === OTHER) {
      if (!await Save.aside(OTHER)) return noCopy();
      own = NOBODY; loose = null; begun = null;
      setLink(NOBODY);
      calm();
      each(taken);
      return { ok: true };
    }
    return no();
  });

  // ---------- the start ----------
  /** The page goes away and may never come back: what waits is sent now. */
  function hurry() { if (user && dirty && !choice && !loose) { cancel(); push(); } }
  function heard({ key }) {
    if (key === CLOUD) mark(link());
    if (!user) return;
    if (key === SAVE) { if (choice) anew(); moved(); }
    if (key === CLOUD) {
      const L = link();
      if (L.user === user.username && L.out >= 0) bye(); // signed out in another tab
      else if (choice || L.out === APART || L.user !== user.username) check();
      else if (!L.sent && L.at === Save.when()) calm(); // the other tab has sent it
    }
    tell();
  }
  function start() {
    if (started) return line;
    started = true;
    if (!/^https?:$/.test(location.protocol)) return line;
    own = link();
    Save.onWrite = wrote;
    Save.onLoad = () => { own = link(); begun = null; };
    Save.onBegin = () => { begun = { guest: !user }; };
    addEventListener('storage', heard);
    addEventListener('online', () => { if (!elsewhere) check(); });
    addEventListener('pagehide', hurry);
    addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') hurry(); else if (!elsewhere && Date.now() - asked >= FRESH) check(); }); // the player may have gone on elsewhere
    return check();
  }

  const Account = {
    bring, lay, manager, live, stars: () => about('/api/stars'), others: () => about('/api/careers'), discard: career => about('/api/career/drop', { career }), settings: some => about('/api/settings', some),
    now: () => { Save.flush(); return dirty ? push() : Promise.resolve(); }, arena: () => about('/api/arena'), against: club => about(`/api/against?club=${club}`), duel: (code, name) => about('/api/duel', { code, name }),
    write, ranking, rank: () => about('/api/ranking', { tally: G.Fame.line(G.Fame.tally()) }), unrank: () => about('/api/unrank', {}), friends: (what, body) => about(`/api/friends${what}`, body),
    renew: (password, fresh) => about('/api/password', { password, fresh }), alone: password => about('/api/alone', { password }), remove,
    start, leave, decide, join: enterBy('/api/register'), enter: enterBy('/api/login'), busy: () => false,
    get on() { return on; }, get user() { return user; }, get state() { return state(); }, get evening() { return user && evening; }, get friend() { return user && friend; }, get savedAt() { return savedAt; }, get choice() { return choice; },
    onChange(f) { changed.push(f); }, onTake(f) { taken.push(f); }, onOver(f) { over.push(f); },
    PASSWORD: { min: 8, max: 128 },
    /** Which rules a name meets; the server has the same ones. */
    nameRules(name) { const s = String(name ?? ''), size = [...s].length; return { size: size >= 6 && size <= 30, signs: /^[a-z0-9]+$/.test(s), letter: /\p{L}/u.test(s) }; },
  };
  G.Account = Account;
}
