// Gaffer: the front door. Continue, load a file, start a career; and the save panel used inside the game.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { money, plain } = G, { esc, crest, actions, roundBtn, SOUND } = U;
  const st = () => U.state;
  const FACES = 5, DAY = 864e5;
  const clock = t => S.when(new Date(t), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const where = w => `${S.seasonName(w.season)}, ${S.when(G.Days.date(G.Days.now()))}`;
  const LOAD = '<button class="btn alt" data-do="loadfile">Load a save file</button>';

  const RELAX = 'arcade.relaxed';
  /** In a relaxed career the board is patient: only relegation costs the job. The choice is remembered for the next career. */
  const relaxed = () => { try { return localStorage.getItem(RELAX) === 'true'; } catch { return !!st().relaxed; } };
  const relaxSwitch = () => `<button class="switch" type="button" role="switch" data-do="relax" aria-checked="${relaxed()}"><i></i><span><b>Relaxed career</b><small>Only dropping out of the leagues of this game costs you the job.</small></span></button>`;
  /** The top of the front pages: the name of the game, sound, language and account, and some faces. */
  const front = (words, men, cls = '') => `<div class="hero front ${cls}"><div class="herobar"><b>Gaffer</b>${roundBtn('sound', 'Sound on or off', SOUND())}${Lang.picker()}${G.Login.place('pill')}</div><div class="lead1"><div>${words}</div><div class="faces" aria-hidden="true">${men.map(([p, c]) => U.portrait(p, c, true)).join('')}</div></div></div>`;
  const best = l => [...l].sort((a, b) => b.o - a.o).slice(0, FACES);

  /** `kept`: the career in memory is newer than the stored one, so it must not be read again. */
  let unsaved = false;
  function title(kept = false) {
    unsaved = kept;
    G.Back.changed();
    const w = kept ? G.W : G.load();
    st().playing = false;
    if (!w) { choose(); if (G.Save.stored()) lost(); return; }
    const c = G.club(w.me), at = G.Save.when(), pos = c.lg && w.lg[c.lg]?.tab[c.id]?.p ? `${S.ordinal(S.position(c.id))} in the league. ` : '', loose = kept && !w.closed;
    U.root.style.setProperty('--c1', U.safeColor(c.c1)); U.root.style.setProperty('--on', U.on(U.safeColor(c.c1)));
    U.root.innerHTML = `${front(`${crest(c, 72)}<h1>${esc(c.n)}</h1>`, best(G.squad(c.id)).map(p => [p, c]), 'mine')}
      <main class="front own">${G.Login.place('note')}<section class="panel saved"><p>${where(w)}. ${pos}${w.trophies.length ? `${w.trophies.length} ${w.trophies.length > 1 ? 'trophies' : 'trophy'} so far.` : ''}</p><button class="go wide" data-do="resume">Go on with your career</button><p class="fine">${loose ? 'Not stored in this browser. Save it to a file before you close this page.' : at ? `Saved in this browser on ${clock(at)}` : 'Saved in this browser'}</p>
      <div class="btns">${loose ? '<button class="btn alt" data-do="savefile">Save to a file</button>' : ''}<button class="btn alt" data-do="choose">New career</button>${LOAD}</div></section><div id="gf-shelf"></div>${G.Login.place('ranks')}<div id="gf-copies"></div></main>`;
    listShelf(); listCopies();
    G.Login.offer();
  }
  /** The stored career cannot be read: say so, and offer the copies the game has made. */
  function lost() {
    U.root.querySelector('main').insertAdjacentHTML('afterbegin', '<div class="msg"><b>Your saved career could not be opened</b><p>The text stored in this browser is damaged. Load your file, or go back to a safety copy if there is one below. It stays untouched until you start something new.</p><div id="gf-copies"></div></div>');
    listCopies();
  }
  /** The other careers, of this browser and of the account. What the account says comes a little later. */
  async function listShelf(fresh = true) {
    const all = await G.Locker.list(), box = document.getElementById('gf-shelf'), { clubs } = G.W || pool(), user = G.Account.user, safe = m => m.far || m.up === user?.id;
    if (!box || !box.isConnected) return;
    const html = all.length ? `<section class="panel shelf"><h3>Your other careers</h3>${all.map(m => `<div class="row">${clubs[m.c] ? crest(clubs[m.c], 36) : ''}<span><b>${esc(m.n || clubs[m.c]?.n || '')}</b><small>${S.seasonName(m.s)}, ${U.many(m.p, 'match', 'matches')}${m.t ? `, ${U.many(m.t, 'trophy', 'trophies')}` : ''}</small></span><button class="btn alt" data-do="takeup:${m.k}">Play</button><button class="btn alt bin" data-do="throwaway:${m.k}" aria-label="Delete ${esc(m.n || clubs[m.c]?.n || '')}">${BIN}</button></div>`).join('')}<p class="fine">${!user ? 'They are only in this browser.' : all.every(safe) ? 'Your account keeps them too, for any phone or computer.' : 'Some of them are only in this browser so far.'}</p></section>` : '';
    if (box.drawn !== html) box.innerHTML = box.drawn = html;
    if (fresh) G.Locker.sync();
  }
  const BIN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5.500h14M8 5V3h4v2M5 5.500l.8 11.500h8.400L15 5.500M8.500 8.500v5.500M11.500 8.500v5.500"/></svg>';
  /** Puts the present career on the shelf before another one begins. False when the player has to do something first. */
  async function shelved() {
    if (await G.Shelf.lay() !== 'full') return true; // without room for it there is still the safety copy
    U.toast(FULL);
    return false;
  }
  /** One change of careers at a time: a second tap, also on another button, waits for nothing and does nothing. */
  let changing = false;
  const alone = work => async (...a) => { if (changing) return; changing = true; try { return await work(...a); } finally { changing = false; } };
  const AWAY = 'The server does not answer. Check your connection and try again.';
  const FULL = `You keep ${G.Shelf.MOST} other careers already. Delete one on the front page first.`;
  /** Safety copies made by the game itself, newest first. They wait behind a line, because hardly anybody ever needs them; but not when the choice between two careers has just put one aside. */
  async function listCopies() {
    const { clubs } = G.W || pool(), far = G.Locker.copies().map(c => ({ ...c, club: clubs[c.club]?.n || '', title: 'From your account' })), all = [...await G.Save.copies(), ...far], box = document.getElementById('gf-copies');
    if (!box) return;
    const open = box.querySelector('details')?.open; // it may be open already when the account answers
    if (!all.length) { box.innerHTML = ''; return; }
    box.innerHTML = `<section class="panel"><details ${open || box.closest('.msg') || all.some(c => /^other/.test(c.k) && Date.now() - c.at < DAY) ? 'open' : ''}><summary>Safety copies</summary>${all.sort((a, b) => b.at - a.at).map(c => `<div class="row"><span>${esc(c.club)}, ${S.seasonName(c.season)}<small>${c.title}, ${clock(c.at)}</small></span><button class="btn alt" data-do="restore:${c.k}">Go back to this</button></div>`).join('')}</details></section>`;
  }

  // ---------- picking a club ----------
  const LEVEL = ['Easy start', 'Fair challenge', 'Hard'], EASY = 5, level = (i, n) => i < EASY ? 0 : i < n - 6 ? 1 : 2;
  /** Clubs of a league with the strength of their best fifteen, strongest first. */
  function ranked(lg) {
    const { pool } = st(), str = c => { const l = pool.by.get(c.id).slice(0, 15); return Math.round(l.reduce((t, p) => t + p.o, 0) / l.length); };
    return pool.clubs.filter(c => c.lg === lg).map(c => [c, str(c)]).sort((a, b) => b[1] - a[1]);
  }
  /** The clubs and players of the start, read once for the picker. */
  function pool() {
    const s = st();
    if (!s.pool) { s.pool = G.parse(); s.pool.by = new Map(s.pool.clubs.map(c => [c.id, []])); s.pool.players.forEach(p => s.pool.by.get(p.c).push(p)); s.pool.by.forEach(l => l.sort((a, b) => b.o - a.o)); }
    return s.pool;
  }
  const europe = c => c.eu > 0 ? S.EU[c.eu === 1 ? 'ucl' : 'uel'] : '';
  const line = ([c, n], more) => `<button data-do="preview:${c.id}">${crest(c, 36)}<span><b>${esc(c.n)}</b><small>${more}</small></span><i>${n}</i></button>`;
  /** The clubs of a league, the strongest first, and how hard it is with them. */
  function clubs(lg) {
    const l = ranked(lg);
    return l.map(([c, n], i) => line([c, n], c.own !== undefined ? 'Second team, cannot be promoted' : `<em class="l${level(i, l.length)}">${LEVEL[level(i, l.length)]}</em>${europe(c) ? `, ${europe(c)}` : ''}`)).join('');
  }
  /** Clubs with these letters in their name, from all leagues. */
  function found(q) {
    const l = pool().clubs.filter(c => c.lg && plain(c.n).includes(q)).slice(0, MOST);
    return l.length ? l.map(c => line(ranked(c.lg).find(x => x[0] === c), G.LEAGUES[c.lg].name)).join('') : '<p>No club has that name.</p>';
  }
  const MOST = 12, KEYS = Object.keys(G.LEAGUES);
  function choose(lg = st().pick) {
    const s = st(), men = pool().players, cur = Object.hasOwn(G.LEAGUES, lg || '') ? lg : KEYS[0], lands = G.Pages.lands(KEYS), [ctry, , mine] = lands.find(x => x[2].includes(cur));
    s.playing = false; s.pick = cur;
    U.root.innerHTML = `${front('<h1>Pick your club</h1><p>Real clubs and players of the 2026/27 season.</p>', best(men).map(p => [p, s.pool.clubs[p.c]]))}
      <main class="front">${G.Login.place('note')}<section class="panel start"><button class="go" data-do="lucky">Pick one for me</button>${G.W ? '<button class="btn alt" data-do="front">Back to my career</button>' : LOAD}<input type="search" data-in="findclub" placeholder="Find a club" aria-label="Find a club"></section>${G.W ? '' : '<div id="gf-shelf"></div>'}
      <div class="picker"><div class="lands" role="group" aria-label="Country">${lands.map(([k, land]) => `<button data-do="choose:${k}" aria-pressed="${k === ctry}">${flag(k)}<span>${land}</span></button>`).join('')}</div>
      <section class="panel"><div class="seg" role="group" aria-label="League">${mine.map(k => `<button data-do="choose:${k}" aria-pressed="${k === cur}">${G.LEAGUES[k].name}</button>`).join('')}</div><div class="clubs" id="gf-clubs">${clubs(cur)}</div></section></div>${G.Login.place('ranks')}</main>`;
    U.root.scrollTop = 0;
    if (!G.W) listShelf();
    G.Login.offer();
  }
  const bars = (list, down) => list.map((c, i) => down ? `<path fill="${c}" d="M0 ${i * 14 / list.length}h20v${14 / list.length}H0z"/>` : `<path fill="${c}" d="M${i * 20 / list.length} 0h${20 / list.length}v14H${i * 20 / list.length}z"/>`).join('');
  const FLAGS = {
    ENG: '<path fill="#fff" d="M0 0h20v14H0z"/><path fill="#c8102e" d="M8.500 0h3v14h-3zM0 5.500h20v3H0z"/>', ESP: `${bars(['#aa151b', '#f1bf00', '#f1bf00', '#aa151b'], true)}`, ITA: bars(['#008c45', '#fff', '#cd212a']), GER: bars(['#111', '#d00', '#ffce00'], true), FRA: bars(['#0055a4', '#fff', '#ef4135']),
    POR: '<path fill="#da291c" d="M0 0h20v14H0z"/><path fill="#046a38" d="M0 0h8v14H0z"/><circle cx="8" cy="7" r="2.600" fill="#ffe900"/>', NED: bars(['#ae1c28', '#fff', '#21468b'], true), BEL: bars(['#111', '#fdda24', '#ef3340']),
    TUR: '<path fill="#e30a17" d="M0 0h20v14H0z"/><circle cx="8" cy="7" r="3.600" fill="#fff"/><circle cx="9" cy="7" r="2.900" fill="#e30a17"/><circle cx="12.500" cy="7" r="1.200" fill="#fff"/>', VIE: '<path fill="#da251d" d="M0 0h20v14H0z"/><path fill="#ff0" d="M10 2.500l1.100 3.300h3.500l-2.800 2 1.100 3.400L10 9.100l-2.900 2.100 1.100-3.400-2.800-2h3.500z"/>',
  };
  const flag = k => `<svg viewBox="0 0 20 14" aria-hidden="true">${FLAGS[k] || ''}</svg>`;
  function preview(id) {
    const c = pool().clubs[id], l = pool().by.get(+id), rank = ranked(c.lg), i = rank.findIndex(x => x[0] === c);
    const fact = (t, d) => `<div><dt>${t}</dt><dd>${d}</dd></div>`;
    U.sheet(`<div class="bh">${crest(c, 56)}<div><h2>${esc(c.n)}</h2><p>${esc(c.ground)}, ${Lang.num(c.cap)} seats</p></div></div>
      <dl>${fact('League', G.LEAGUES[c.lg].name)}${fact('Difficulty', LEVEL[level(i, rank.length)])}${europe(c) ? fact('Europe', europe(c)) : ''}${fact('Squad value', money(l.reduce((t, p) => t + p.v, 0)))}</dl>
      <ul class="stars">${l.slice(0, 3).map(p => `<li><span class="pic">${U.portrait(p, c)}</span><span class="nm"><b>${esc(p.n)}</b><small>${G.POS_NAME[p.pos]}, ${p.age}</small></span>${U.rt(p.o)}</li>`).join('')}</ul>
      ${G.W?.career.p ? `<p>Your career at ${esc(G.club(G.W.me).n)} is kept. You can go back to it on the front page.</p>` : ''}${relaxSwitch()}<div class="foot"><button class="go" data-do="hire:${id}">Take the job</button></div>`);
  }
  // what the pages remember about what was looked at: another career starts without it
  const LOOKED = ['sel', 'sq', 'club', 'comp', 'compview', 'euview', 'matchday', 'lead', 'day', 'month', 'mapFrom', 'talk', 'fx', 'mk', 'rsort', 'rline', 'fq', 'fpos', 'flg', 'fwho', 'fmax', 'fage', 'fsort', 'fn', 'fopen'];
  const enter = () => { G.Live.reset(); Object.assign(st(), Object.fromEntries(LOOKED.map(k => [k, null])), { summer: false }); goOn(); };
  /** Opens the career in memory on a page. When the season is over, or the job is lost, that comes first. */
  const goOn = (tab = 'home') => { const old = !G.W.book || !G.W.annals; G.Honours.book(); G.Annals.book(); if (!G.W.closed && ((G.W.day === undefined && G.Cups.draws()) || old)) G.save(); if (G.W.closed) G.Pages.seasonEnd(); else if (M.sacked()) G.Pages.jobs(); else U.show(tab); };

  // ---------- save files ----------
  /** Ask for a file on this computer, check it, and show what is in it before anything changes. */
  function pickFile() {
    const f = document.createElement('input');
    f.type = 'file'; f.accept = '.json,application/json'; f.style.display = 'none';
    f.addEventListener('change', async () => {
      const file = f.files[0];
      f.remove();
      if (!file) return;
      try {
        const w = G.Save.read(await file.text()), c = w.clubs[w.me];
        st().incoming = w;
        U.sheet(`<h2>Load this career?</h2><div class="saved">${crest(c, 64)}<div><b>${esc(c.n)}</b><br>${S.seasonName(w.season)}, ${w.career.p} ${w.career.p === 1 ? 'match' : 'matches'} played<br><small>${esc(file.name)}</small></div></div>${G.W?.career.p ? `<p>Your career at ${esc(G.club(G.W.me).n)} is kept. You can go back to it on the front page.</p>` : ''}<div class="btns"><button class="btn" data-do="useload">Load it</button><button class="btn alt" data-do="close">Cancel</button></div>`, true);
      } catch (e) { U.toast(e.message || 'That file could not be read.'); }
    });
    U.root.append(f);
    f.click();
  }
  Object.assign(actions, {
    preview, choose,
    findclub(v) { const q = plain(v.trim()); document.getElementById('gf-clubs').innerHTML = q ? found(q) : clubs(st().pick); },
    /** One of the clubs marked "Easy start", for people who just want to play. */
    lucky() { const good = G.FIRST_LEAGUES.flatMap(lg => ranked(lg).slice(0, EASY)); preview(good[Math.floor(Math.random() * good.length)][0].id); },
    front() { title(!!G.W && (!!G.W.closed || !G.save())); },
    relax(_, el) { const on = !relaxed(); st().relaxed = on; G.Prefs.chosen('relaxed', on); try { localStorage.setItem(RELAX, String(on)); } catch { /* the choice lasts until the page closes */ } el.setAttribute('aria-checked', on); },
    resume: enter,
    hire: alone(async (id, el) => {
      if (el) el.disabled = true; // a second tap must not begin a second career
      if (!await shelved()) { if (el) el.disabled = false; return; }
      G.wipe();
      G.newWorld(+id, '', relaxed());
      S.startSeason();
      G.Guide.begin();
      U.prepare(); // the assistant gets the first team ready
      M.news(`Welcome to ${G.club(+id).n}. The board wants: ${G.W.target.text.toLowerCase()}.`, 1);
      st().pool = null;
      if (!G.save()) U.toast('This browser will not store your career. Use Save to keep it in a file.');
      enter();
    }),
    loadfile: pickFile,
    useload: alone(async () => { const w = st().incoming; if (!w || !await shelved()) return; st().incoming = null; U.closeSheet(); await G.Save.adopt(w); st().pool = null; enter(); U.toast(`Loaded. Welcome back to ${G.club(G.W.me).n}.`); }),
    /** Another career of this browser goes on, and the present one takes its place on the shelf. */
    takeup: alone(async (k, el) => {
      el.disabled = true;
      const r = await G.Locker.open(k);
      if (r !== 'ok') { el.disabled = false; return U.toast({ full: FULL, bad: 'This career could not be opened.', away: AWAY }[r] || 'There is no room for both careers in this browser. Save one to a file first.'); }
      st().pool = null; enter(); U.toast(`Welcome back to ${G.club(G.W.me).n}.`);
    }),
    throwaway: alone(async (k, el) => {
      if (!U.sure(el, 'Delete?')) return;
      const r = await G.Locker.drop(k); if (r !== 'ok') U.toast(r === 'away' ? AWAY : 'This browser does not answer. Try again in a moment.'); listShelf(false);
    }),
    restore: alone(async k => { try { if (!await G.Locker.restore(k, shelved)) return; st().pool = null; enter(); U.toast('Safety copy restored.'); } catch { U.toast('That copy could not be opened.'); } }),
    async savefile() {
      const kept = G.save();
      try {
        const name = await G.Save.toFile();
        U.toast(name ? `Saved. Your career is also in ${name}, in your downloads.` : kept ? 'Saved in this browser. This view cannot hand you a file.' : 'This browser would not store the career.');
      } catch (e) { U.toast(e?.code === 'declined' ? 'Saved in this browser. No file was written.' : kept ? 'Saved in this browser, but the file could not be written.' : 'The career could not be saved.'); }
    },
    latest() { U.closeSheet(); G.load(); enter(); },
    async keepmine() { await G.Shelf.spare(() => G.Save.claim()); U.closeSheet(); U.toast('Saved. This tab is now your career.'); },
    restart: () => { st().playing = false; choose(); },
  });
  G.Save.onFull = () => setTimeout(() => U.toast('This browser will not store your career. Open the menu and save it to a file.'), 300);
  G.Save.onClash = () => {
    if (!st().playing) return title();
    if (U.root.querySelector('.clash')) return;
    U.sheet('<div class="clash"><h2>You played on in another tab</h2><p>That tab saved your career after this one opened. Which one do you want to keep?</p><div class="btns"><button class="btn" data-do="latest">The newest one</button><button class="btn alt" data-do="keepmine">The one in this tab</button></div></div>', true);
  };
  const panel = () => `<section class="panel"><h3>Save and load</h3><p>The game saves by itself after every decision and match, in this browser. A file is safer, and lets you carry on in another browser.</p>${G.Login.place('club')}<div class="btns"><button class="btn" data-do="savefile">Save to a file</button>${LOAD}<button class="btn alt" data-do="restart">New career</button></div></section>`;
  /** Another language: dates are written anew, and the page stays where it is. */
  Lang.onChange(() => {
    if (!U.root?.isConnected) return;
    if (st().playing && U.root.querySelector('.top')) U.show(st().tab, true);
    else if (U.root.querySelector('.picker')) choose(); // the countries stand in another order
    else if (U.root.querySelector('.saved')) title(unsaved);
  });
  G.Locker.onChange(() => { if (U.root?.isConnected && document.getElementById('gf-shelf')) { listShelf(false); listCopies(); } });
  Object.assign(U, { title, goOn, choose, clock, savePanel: panel });
}
