// Gaffer, part 5: interface shell, shared drawing pieces, club picker and player sheet.
Gaffer.UI = (() => {
  const G = Gaffer, { money, clamp } = G, S = G.Season, M = G.Market;
  let root = null, state = {};
  const screens = {}, actions = {};

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11); };
  const on = h => lum(h) > 150 ? '#14213d' : '#ffffff';
  const safeColor = h => /^#[0-9a-f]{6}$/i.test(h) ? h : '#1746d1';

  // ---------- little pictures ----------
  /** An invented crest: club colours and an initial. Not the real badge. */
  let crests = 0;
  function crest(c, size = 40) {
    const own = `cr${++crests}`, a = safeColor(c.c1), b = safeColor(c.c2), k = c.id % 4, letter = esc([...c.n.replace(/^(AC|RB|FC|Al-|Real) ?/, '')][0]);
    const art = [`<path d="M20 2v42" stroke="${b}" stroke-width="11"/>`, `<path d="M2 14h36" stroke="${b}" stroke-width="9"/>`, `<path d="M0 40L40 4" stroke="${b}" stroke-width="10"/>`, `<path d="M20 0h20v46H20z" fill="${b}"/>`][k];
    return `<svg class="crest" width="${size}" height="${Math.round(size * 1.12)}" viewBox="0 0 40 45" aria-hidden="true"><clipPath id="${own}"><path d="M3 3h34v21q0 13-17 19Q3 37 3 24z"/></clipPath><g clip-path="url(#${own})"><path fill="${a}" d="M0 0h40v46H0z"/>${art}</g><path d="M3 3h34v21q0 13-17 19Q3 37 3 24z" fill="none" stroke="#14213d" stroke-width="2.4"/><circle cx="20" cy="21" r="10.5" fill="#fff" stroke="#14213d" stroke-width="1.6"/><text x="20" y="26" text-anchor="middle" font-family="'Be Vietnam Pro',sans-serif" font-weight="800" font-size="14" fill="#14213d">${letter}</text></svg>`;
  }
  /** A cartoon head in the club's shirt. `bare` leaves out the coloured card behind it. */
  function portrait(p, c, bare = false) {
    const a = p.pos === 'GK' ? '#f4b400' : safeColor(c.c1), b = safeColor(c.c2), bg = lum(a) > 150 ? '#1746d1' : '#ffd75e';
    return `<svg viewBox="0 0 120 112" aria-hidden="true">${bare ? '' : `<path fill="${bg}" d="M0 0h120v112H0z"/><circle cx="60" cy="62" r="54" fill="#ffffff2e"/>`}<path d="M14 112q2-26 30-31h32q28 5 30 31z" fill="${a}" ${bare ? 'stroke="#14213d" stroke-width="2.5"' : ''}/><path d="M14 112q2-24 22-29.5l2 29.5zM106 112q-2-24-22-29.5l-2 29.5z" fill="${b}"/>${G.Faces.head(p)}</svg>`;
  }
  const group = pos => pos === 'GK' ? 'GK' : /B$/.test(pos) ? 'D' : /M$/.test(pos) ? 'M' : 'F';
  const pos = p => `<span class="pos ${group(p)}" title="${G.POS_NAME[p] || ''}">${p}</span>`;
  /** 1 goal, 2 goals. */
  const many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;
  const rt = o => `<span class="rt ${o >= 84 ? 'a' : o >= 77 ? 'b' : o >= 71 ? 'c' : ''}">${o}</span>`;
  const meter = (v, cls = v < 45 ? 'lo' : v < 68 ? 'md' : '') => `<span class="meter"><i class="${cls}" style="width:${clamp(v, 0, 100)}%"></i></span>`;
  /** Strength of a player: solid is today, light is what he will have on the day of the next round. */
  const legs = p => { const then = Math.round(p.then ?? (p.a ? G.fit(p) : p.fit)), cls = then < 60 ? 'lo' : then < 78 ? 'md' : ''; return `<span class="meter twin"><i class="then ${cls}" style="width:${clamp(then, 0, 100)}%"></i><i class="${cls}" style="width:${clamp(Math.min(p.fit, then), 0, 100)}%"></i></span>`; };
  const formDots = f => `<span class="form">${f.slice(-5).map(r => `<i class="${r}">${r}</i>`).join('') || 'No matches yet'}</span>`;
  const sticker = (p, c = G.club(p.c), ink = p.pos === 'GK' || lum(safeColor(c.c1)) > 150 ? '#fff' : '#14213d') => `<button class="stk" data-do="player:${p.i}"><span class="im">${portrait(p, c)}<span class="ov" style="color:${ink}">${p.o}<small>${p.pos}</small></span><span class="nt" style="color:${ink}">${esc(p.nat)}</span></span><span class="nm">${esc(p.n)}</span><span class="pr">${p.age} · ${money(p.v)}</span></button>`;

  // ---------- strengths in words ----------
  const WORDS = ['Lightning quick', 'Lethal finisher', 'Picks any pass', 'Beats his man', 'Reads the game', 'Wins headers', 'Strong as an ox', 'Never stops running'];
  const GK_WORDS = ['Cat-like reflexes', 'Safe hands', 'Always well placed', 'Starts attacks', 'Commands the box', 'Sweeps behind', '', ''];
  const strengths = p => p.a.map((v, i) => [v, (p.pos === 'GK' ? GK_WORDS : WORDS)[i]]).filter(x => x[1] && x[0] >= Math.max(78, p.o - 1)).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);

  // ---------- shell ----------
  const SMALL = { comps: 'Tables', market: 'Transfers' }; // shorter words where the pages are at the bottom of a phone
  const TABS = [['home', 'Home', 'M3 9.5L10 3l7 6.5M5 8.5V17h10V8.5'], ['squad', 'Squad', 'M7 3L2.5 5.5 4 9l2-.8V17h8V8.2l2 .8 1.5-3.5L13 3q-3 2.4-6 0z'], ['market', 'Transfers', 'M3 7h13M12.5 3.5L16 7l-3.5 3.5M17 13H4M7.5 9.5L4 13l3.5 3.5'], ['calendar', 'Calendar', 'M3 5h14v12H3zM3 9h14M7 3v4M13 3v4'], ['comps', 'Competitions', 'M6 3h8v5q0 4-4 4t-4-4zM6 5H3q0 4 3.3 4M14 5h3q0 4-3.3 4M10 12v5M6.5 17h7'], ['club', 'Club', 'M3 17V8l7-5 7 5v9zM8 17v-5h4v5']];
  const icon = d => `<svg viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
  const EXIT = icon('<path d="M8 4H4v12h4M9 10h8M14 6.5l3.5 3.5-3.5 3.5"/>');
  const DISK = icon('<path d="M3.5 3.5h10l3 3v10h-13zM6.5 3.5V8h6V3.5M6.5 16.5v-5h7v5"/>');
  const SOUND = () => icon(`<path d="M3 7.5h3l4-3.5v12l-4-3.5H3z"/>${G.Sound.on ? '<path d="M13 7q2.4 3 0 6"/>' : '<path d="M13 8l4 4M17 8l-4 4"/>'}`);
  const MORE = icon('<path d="M3 5h14M3 10h14M3 15h14"/>');
  const roundBtn = (act, label, art) => `<button class="round" data-do="${act}" aria-label="${label}">${art}</button>`;

  function shell(body) {
    state.playing = true;
    const W = G.W, c = G.club(W.me), step = W.cal[W.step], fx = S.nextFixture(), n = W.inbox.length, day = G.Days.date(G.Days.now());
    root.style.setProperty('--c1', safeColor(c.c1)); root.style.setProperty('--c2', safeColor(c.c2)); root.style.setProperty('--on', on(c.c1));
    const label = U.passing ? 'Stop' : G.Days.left() ? 'Continue' : step.k === 'pre' ? 'Start the season' : step.k === 'end' ? 'See how it ended' : fx?.now ? 'Play match' : 'Continue';
    root.innerHTML = `<header class="top"><div class="bar"><div class="who">${crest(c, 44)}<div><b class="long">${esc(c.n)}</b><b class="brief">${esc(U.shortName(c))}</b><span class="today">${dayText()}</span><span class="purse">${money(c.budget)}</span></div></div>
      <div class="cash"><b>${money(c.budget)}</b>transfer budget</div><button class="savebtn" data-do="savefile">${DISK}<span>Save</span></button>${roundBtn('help', 'Help for this page', '<b>?</b>')}${roundBtn('sound', 'Sound on or off', SOUND())}${Lang.picker('wide')}${roundBtn('exit', 'Main menu', EXIT)}${roundBtn('menu', 'More: save, sound, main menu', MORE)}
      <button class="go" data-do="go">${label}</button></div>
      <nav aria-label="Pages">${TABS.map(([k, t, d]) => `<button data-do="tab:${k}" ${state.tab === k ? 'aria-current="page"' : ''}>${icon(`<path d="${d}"/>`)}<span>${SMALL[k] ? `<span class="lg">${t}</span><span class="sm">${SMALL[k]}</span>` : t}</span>${k === 'home' && n ? `<i>${n}</i>` : ''}</button>`).join('')}</nav></header><main>${body}</main>`;
  }
  const dayText = () => { const day = G.Days.date(G.Days.now()); return `${S.when(day, { weekday: 'short', day: 'numeric', month: 'short' })}<span class="yr">${Lang.code === 'vi' ? '/' : ' '}${day.getFullYear()}</span>`; };
  /** Only the date in the header, while days pass. */
  const today = () => { const el = root.querySelector('.today'); if (el) el.innerHTML = dayText(); };
  function show(tab = state.tab, keep = false) {
    const y = keep ? root.scrollTop : 0, at = document.activeElement?.closest?.('.gf .top [data-do]')?.dataset.do;
    state.tab = tab;
    shell(screens[tab]());
    if (at) [...root.querySelectorAll('.top [data-do]')].find(el => el.dataset.do === at)?.focus({ preventScroll: true }); // the keyboard stays on the button
    if (G.Save.blocked) G.Save.ask(); // the question about the other tab is still open
    G.Login.offer(); // and so may be the one about the account
    root.scrollTop = y;
    for (const el of root.querySelectorAll('.slide')) { const on = el.querySelector('[aria-pressed=true]'); if (on) el.scrollLeft = on.offsetLeft - el.offsetLeft - 60; } // rows that slide sideways start at the chosen button
  }
  let toastTimer = 0;
  function toast(t) {
    root.querySelector('.toast')?.remove();
    clearTimeout(toastTimer);
    const el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    root.append(el);
    toastTimer = setTimeout(() => el.remove(), 4200);
  }
  function sheet(html, slim) {
    closeSheet();
    const el = document.createElement('div');
    el.className = 'sheet';
    el.innerHTML = `<div class="card ${slim ? 'slim' : ''}" role="dialog" aria-modal="true"><button class="x" data-do="close" aria-label="Close">✕</button>${html}</div>`;
    root.append(el);
    el.querySelector('.x').focus({ preventScroll: true });
  }
  const closers = [];
  /** `f` is called whenever a sheet has been closed. */
  const onClose = f => closers.push(f);
  function closeSheet() {
    const el = root.querySelector('.sheet');
    if (el) { el.remove(); closers.forEach(f => f()); }
  }

  // ---------- events ----------
  Object.assign(actions, {
    sound() { G.Sound.set(!G.Sound.on); if (G.W && root.querySelector('.top')) show(state.tab, true); else root.querySelectorAll('.herobar [data-do=sound]').forEach(b => { b.innerHTML = SOUND(); }); },
    /** To the front page. The career stays open here when it could not be stored, or when another tab has moved it on. */
    exit() { if (!G.save()) return toast('Your career could not be stored in this browser. Press Save to keep it in a file.'); if (G.Save.blocked) return; closeSheet(); U.title(); },
    tab(k) { state.sel = null; state.sq = 'team'; state.day = null; state.month = null; show(k); },
    close: closeSheet,
    /** On a phone the small buttons of the header live here, with words. */
    menu() { sheet(`<h2 style="padding-inline-end:46px">More</h2><div class="kinds">${[['savefile', 'Save to a file', 'The game also saves by itself after every match.'], ['account'], ['sound', G.Sound.on ? 'Turn the sound off' : 'Turn the sound on', ''], ['help', 'Help for this page', ''], ['exit', 'Main menu', 'Your career is saved.']].map(([k, t, d]) => k === 'account' ? G.Login.place('menu') : `<button data-do="from:${k}"><b>${t}</b>${d}</button>`).join('')}</div><h3 class="sub">Language</h3>${Lang.picker('dark')}`, true); },
    from(k) { closeSheet(); actions[k](); },
  });
  const refresh = () => { if (root.querySelector('.top')) show(state.tab, true); };

  function click(e) {
    const el = e.target.closest('[data-do]');
    if (!el || !root.contains(el)) { if (e.target.classList.contains('sheet')) closeSheet(); return; }
    if (el.disabled || (el.dataset.do === 'go' && U.tooSoon())) return;
    if (U.passing && el.dataset.do !== 'go') U.stopDays(); // any other button stops the days first
    const [name, ...rest] = el.dataset.do.split(':');
    actions[name]?.(rest.join(':') || undefined, el);
  }
  function mount(box) {
    state = { tab: 'home', playing: false };
    G.Save.prepare();
    root = document.createElement('div');
    root.className = 'gf';
    box.append(root);
    root.addEventListener('click', click);
    root.addEventListener('input', e => {
      if (e.target.dataset.in) actions[e.target.dataset.in]?.(e.target.value, e.target);
    });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSheet();
      else if (e.target.matches('tr[data-do]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.target.click(); } // a row is no button by itself
    });
    if (!G.Place.back()) U.title();
    return root;
  }
  const U = { mount, show, shell, sheet, closeSheet, onClose, icon, toast, refresh, screens, actions, portrait, strengths, legs, today, roundBtn, SOUND, crest, sticker, pos, rt, many, meter, formDots, esc, on, lum, safeColor, group, get root() { return root; }, get state() { return state; } };
  return U;
})();
