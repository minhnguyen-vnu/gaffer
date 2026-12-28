// Gaffer: the front door. Continue, load a file, start a career; and the save panel used inside the game.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { money } = G, { esc, crest, sticker, actions, roundBtn, SOUND } = U;
  const st = () => U.state;
  const clock = t => S.when(new Date(t), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const where = w => `${S.seasonName(w.season)}, ${S.when(G.Days.date(G.Days.now()))}`;
  const LOAD = '<button class="btn alt" data-do="loadfile">Load a save file</button>';

  const RELAX = 'arcade.relaxed';
  /** In a relaxed career the board is patient: only relegation costs the job. The choice is remembered for the next career. */
  const relaxed = () => { try { return localStorage.getItem(RELAX) === 'true'; } catch { return !!st().relaxed; } };
  const relaxSwitch = () => `<button class="switch" type="button" role="switch" data-do="relax" aria-checked="${relaxed()}"><i></i><span><b>Relaxed career</b><small>Only relegation can cost you the job.</small></span></button>`;
  /** The blue top of the front pages: sound, language, account, words, and the picture beside them. */
  const front = words => `<div class="hero front"><div><div><div class="herobar">${roundBtn('sound', 'Sound on or off', SOUND())}${Lang.picker()}${G.Login.place('pill')}</div>${words}</div>${G.Poster.canvas}</div></div>`;

  /** `kept`: the career in memory is newer than the stored one, so it must not be read again. */
  let unsaved = false;
  function title(kept = false) {
    unsaved = kept;
    const w = kept ? G.W : G.load();
    st().playing = false;
    if (!w) { choose(); if (G.Save.stored()) lost(); return; }
    const c = G.club(w.me), at = G.Save.when(), pos = c.lg && w.lg[c.lg].tab[c.id].p ? `${S.ordinal(S.position(c.id))} in the league. ` : '';
    U.root.style.setProperty('--c1', '#1746d1');
    U.root.innerHTML = `${front('<h1>Gaffer</h1><p>Welcome back, boss.</p>')}
      <main>${G.Login.place('note')}<div class="panel saved">${crest(c, 84)}<div><h2>${esc(c.n)}</h2><p>${where(w)}. ${pos}${w.trophies.length ? `${w.trophies.length} ${w.trophies.length > 1 ? 'trophies' : 'trophy'} so far.` : ''}</p>${kept && !w.closed ? '<small>Not stored in this browser. Save it to a file before you close this page.</small>' : at ? `<small>Saved in this browser on ${clock(at)}</small>` : '<small>Saved in this browser</small>'}</div>
      <button class="go" data-do="resume">Continue with ${esc(c.n)}</button></div>
      <div class="btns">${kept && !w.closed ? '<button class="btn alt" data-do="savefile">Save to a file</button>' : ''}${LOAD}<button class="btn alt" data-do="choose">New career</button></div><h3 style="margin-top:30px">Your best players</h3><div class="six">${[...G.squad(c.id)].sort((a, b) => b.o - a.o).slice(0, 6).map(p => sticker(p, c).replace('data-do="player:' + p.i + '"', 'tabindex="-1"')).join('')}</div><div id="gf-copies"></div></main>`;
    listCopies();
    G.Login.offer();
  }
  /** The stored career cannot be read: say so, and offer the copies the game has made. */
  function lost() {
    U.root.querySelector('main').insertAdjacentHTML('afterbegin', '<div class="msg"><b>Your saved career could not be opened</b><p>The text stored in this browser is damaged. Load your file, or go back to a safety copy if there is one below. It stays untouched until you start something new.</p><div id="gf-copies"></div></div>');
    listCopies();
  }
  /** Safety copies made by the game itself, newest first. */
  async function listCopies() {
    const all = await G.Save.copies(), box = document.getElementById('gf-copies');
    if (!box || !all.length) return;
    box.innerHTML = `<h3 style="margin-top:30px">Safety copies</h3>${all.sort((a, b) => b.at - a.at).map(c => `<div class="copy"><div><b>${esc(c.club)}</b>, ${S.seasonName(c.season)}<br><small>${c.title}, ${clock(c.at)}</small></div><button class="btn alt" data-do="restore:${c.k}">Go back to this</button></div>`).join('')}`;
  }

  // ---------- picking a club ----------
  const LEVEL = ['Easy start', 'Fair challenge', 'Hard'], EASY = 5, level = (i, n) => i < EASY ? 0 : i < n - 6 ? 1 : 2;
  /** Clubs of a league with the strength of their best fifteen, strongest first. */
  function ranked(lg) {
    const { pool } = st(), str = c => { const l = pool.by.get(c.id).slice(0, 15); return Math.round(l.reduce((t, p) => t + p.o, 0) / l.length); };
    return pool.clubs.filter(c => c.lg === lg).map(c => [c, str(c)]).sort((a, b) => b[1] - a[1]);
  }
  function choose(lg = 'ENG') {
    const s = st();
    if (!s.pool) { s.pool = G.parse(); s.pool.by = new Map(s.pool.clubs.map(c => [c.id, []])); s.pool.players.forEach(p => s.pool.by.get(p.c).push(p)); s.pool.by.forEach(l => l.sort((a, b) => b.o - a.o)); }
    s.playing = false;
    const list = ranked(lg);
    U.root.innerHTML = `${front(`<h1>Pick your club</h1><p>The 2026/27 season in Europe's top five leagues, with the real squads and ages of today and market values from this summer. A big club gives you money and pressure. A small one gives you time.</p><p><b>New to this?</b> Take a club marked "Easy start". You can learn everything while you play.</p>
      <div class="btns" style="margin-top:16px"><button class="go" data-do="lucky">Pick one for me</button>${LOAD}${G.W ? '<button class="btn alt" data-do="front">Back to my career</button>' : ''}</div>`)}
      <main>${G.Login.place('note')}<div class="seg">${Object.entries(G.LEAGUES).map(([k, L]) => `<button data-do="choose:${k}" aria-pressed="${k === lg}">${L.name}</button>`).join('')}</div>
      <div class="clubs">${list.map(([c, n], i) => `<button data-do="preview:${c.id}">${crest(c, 42)}<span><b>${esc(c.n)}</b><em class="lvl l${level(i, list.length)}">${LEVEL[level(i, list.length)]}</em><br>Team rating ${n}${c.eu > 0 ? `<br>${S.EU[c.eu === 1 ? 'ucl' : 'uel']}` : ''}</span></button>`).join('')}</div></main>`;
    U.root.scrollTop = 0;
    G.Login.offer();
  }
  function preview(id) {
    const c = st().pool.clubs[id], l = st().pool.by.get(+id);
    U.sheet(`<div style="display:flex;gap:16px;align-items:center;padding-inline-end:46px;margin-bottom:14px">${crest(c, 64)}<div><h2 style="margin:0">${esc(c.n)}</h2>${esc(c.ground)}, ${c.cap.toLocaleString('en')} seats</div></div>
      <div class="six">${l.slice(0, 6).map(p => sticker(p, c).replace('data-do="player:' + p.i + '"', 'tabindex="-1"')).join('')}</div>
      <dl><div><dt>Players</dt><dd>${l.length}</dd></div><div><dt>Squad value</dt><dd>${money(l.reduce((t, p) => t + p.v, 0))}</dd></div><div><dt>Average age</dt><dd>${(l.reduce((t, p) => t + p.age, 0) / l.length).toFixed(1)}</dd></div></dl>
      ${G.W ? `<p>Your career at ${esc(G.club(G.W.me).n)} will be kept as a safety copy.</p>` : ''}${relaxSwitch()}<div class="btns"><button class="btn" data-do="hire:${id}">Take the job</button><button class="btn alt" data-do="close">Keep looking</button></div>`);
  }
  const enter = () => { Object.assign(st(), { sel: null, comp: null, compview: null, euview: null, day: null, month: null, mapFrom: null, talk: null, fx: null, summer: false }); goOn(); };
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
        U.sheet(`<h2>Load this career?</h2><div class="saved">${crest(c, 64)}<div><b>${esc(c.n)}</b><br>${S.seasonName(w.season)}, ${w.career.p} ${w.career.p === 1 ? 'match' : 'matches'} played<br><small>${esc(file.name)}</small></div></div>${G.W ? `<p>Your present career at ${esc(G.club(G.W.me).n)} will be kept as a safety copy.</p>` : ''}<div class="btns"><button class="btn" data-do="useload">Load it</button><button class="btn alt" data-do="close">Cancel</button></div>`, true);
      } catch (e) { U.toast(e.message || 'That file could not be read.'); }
    });
    U.root.append(f);
    f.click();
  }
  Object.assign(actions, {
    preview, choose,
    /** One of the clubs marked "Easy start", for people who just want to play. */
    lucky() { const good = Object.keys(G.LEAGUES).flatMap(lg => ranked(lg).slice(0, EASY)); preview(good[Math.floor(Math.random() * good.length)][0].id); },
    front() { title(!!G.W && (!!G.W.closed || !G.save())); },
    relax(_, el) { const on = !relaxed(); st().relaxed = on; try { localStorage.setItem(RELAX, String(on)); } catch { /* the choice lasts until the page closes */ } el.setAttribute('aria-checked', on); },
    resume: enter,
    hire(id) {
      G.wipe();
      G.newWorld(+id, '', relaxed());
      S.startSeason();
      G.Guide.begin();
      M.news(`Welcome to ${G.club(+id).n}. The board wants: ${G.W.target.text.toLowerCase()}.`, 1);
      st().pool = null;
      if (!G.save()) U.toast('This browser will not store your career. Use Save to keep it in a file.');
      enter();
    },
    loadfile: pickFile,
    async useload() { const w = st().incoming; st().incoming = null; U.closeSheet(); await G.Save.adopt(w); st().pool = null; enter(); U.toast(`Loaded. Welcome back to ${G.club(G.W.me).n}.`); },
    async restore(k) { try { await G.Save.restore(k); st().pool = null; enter(); U.toast('Safety copy restored.'); } catch { U.toast('That copy could not be opened.'); } },
    async savefile() {
      const kept = G.save();
      try {
        const name = await G.Save.toFile();
        U.toast(name ? `Saved. Your career is also in ${name}, in your downloads.` : kept ? 'Saved in this browser. This view cannot hand you a file.' : 'This browser would not store the career.');
      } catch (e) { U.toast(e?.code === 'declined' ? 'Saved in this browser. No file was written.' : kept ? 'Saved in this browser, but the file could not be written.' : 'The career could not be saved.'); }
    },
    latest() { U.closeSheet(); G.load(); enter(); },
    keepmine() { G.Save.claim(); U.closeSheet(); U.toast('Saved. This tab is now your career.'); },
    restart: () => { st().playing = false; choose(); },
  });
  G.Save.onFull = () => setTimeout(() => U.toast('Your career could not be stored in this browser. Press Save to keep it in a file.'), 300);
  G.Save.onClash = () => {
    if (!st().playing) return title();
    if (U.root.querySelector('.clash')) return;
    U.sheet('<div class="clash"><h2>You played on in another tab</h2><p>That tab saved your career after this one opened. Which one do you want to keep?</p><div class="btns"><button class="btn" data-do="latest">The newest one</button><button class="btn alt" data-do="keepmine">The one in this tab</button></div></div>', true);
  };
  const panel = () => `<div class="panel"><h3>Save and load</h3><p>The game saves by itself after every decision and match, in this browser. A file is safer, and lets you carry on in another browser.</p>${G.Login.place('club')}<div class="btns"><button class="btn" data-do="savefile">Save to a file</button>${LOAD}<button class="btn alt" data-do="restart">New career</button></div></div>`;
  /** Another language: dates are written anew, and the page stays where it is. */
  Lang.onChange(() => {
    if (!U.root?.isConnected) return;
    if (st().playing && U.root.querySelector('.top')) U.show(st().tab, true);
    else if (U.root.querySelector('.saved')) title(unsaved);
  });
  Object.assign(U, { title, goOn, choose, clock, savePanel: panel });
}
