// Gaffer: accounts on the page. Signing in, a new account, the account itself, and the choice between two careers. What is asked of the server is in account.js.
{
  const G = Gaffer, U = G.UI, S = G.Season, A = G.Account, { esc, crest, icon, actions } = U;
  const PERSON = icon('<circle cx="10" cy="6.8" r="3.6"/><path d="M3.2 17q.6-5 6.8-5t6.8 5"/>'), PLAIN = '#ffffff', INK = [17, 22, 29];
  const TITLE = 'acc-title', MINUTE = 60, LONG = 14; // letters in a name that still fit in one line

  // ---------- words ----------
  /** The state of a career: in a few words, more about it, and the colour of the mark beside it. */
  const STATE = {
    idle: ['Your career is only in this browser.', '', ''],
    ok: ['Your career is in your account.', '', 'good'],
    wait: ['Your latest changes are on their way.', '', ''],
    offline: ['No connection to your account.', 'Your changes are safe in this browser and go out later by themselves.', 'warn'],
    ask: ['Nothing goes to your account until you choose a career.', '', 'warn'],
    full: ['This browser has no room for your career.', 'Save it to a file before you close this page.', 'bad'],
  };
  const EMPTY = ['There is no career in your account yet.', 'Start one and it is saved there by itself.', ''];
  const state = () => !A.user ? STATE.idle : A.state === 'ok' && !A.savedAt ? EMPTY : STATE[A.state];
  const RULES = [['size', '6 to 30 characters', 'Use 6 to 30 characters.'], ['signs', 'Only small letters a to z and numbers', 'Use only small letters a to z and numbers.'], ['letter', 'At least one letter', 'Add at least one letter.']];
  const { min, max } = A.PASSWORD, long = text => [...text.normalize('NFC')].length;
  const minutes = s => { const n = Math.max(1, Math.ceil((s || 0) / MINUTE)); return n === 1 ? 'one minute' : `${n} minutes`; };
  /** What went wrong: the field it belongs to, if there is one, and what to do. */
  const TROUBLE = {
    username: ['username', 'This username does not follow the rules. Choose another one.'],
    password: ['password', `Use ${min} to ${max} characters.`],
    gmail: ['gmail', 'Write it like name@gmail.com, or leave it empty.'],
    'username-taken': ['username', 'Somebody else has this username. Choose another one.'],
    'gmail-taken': ['gmail', 'This Gmail belongs to another account. Use another one, or leave it empty.'],
    wrong: ['password', 'The username or the password is wrong. Check both and try again.'],
    offline: [null, 'The server does not answer. Check your connection and try again.'],
    down: [null, 'Accounts do not work at the moment. Try again in a few minutes.'],
    error: [null, 'Something went wrong on our side. Try again in a few minutes.'],
  };
  const trouble = (r, mode) => r.error === 'too-many' ? [null, `${mode === 'new' ? 'Too many new accounts from here.' : mode === 'often' ? 'That was too often.' : 'Too many wrong tries.'} Wait ${minutes(r.wait)}, then try again.`] : TROUBLE[r.error] || TROUBLE.error;

  // ---------- places on other pages ----------
  /** A line about the career, with a mark in front of it. */
  const line = () => { const [text, more, mark] = state(); return `<p class="sync ${mark}"><span>${text}</span> ${more}</p>`; };
  const PLACES = {
    /** The button on the front page. */
    pill: () => `<button class="pill" data-do="account">${PERSON}${A.user ? `<span class="sr">Your account</span><span translate="no">${esc(A.user.username)}</span>` : '<span>Sign in</span>'}</button>`,
    /** On the front page, as long as there is a choice to make. */
    note: () => A.choice ? `<div class="msg"><b>${asking().title}</b><p>${STATE.ask[0]}</p><button class="btn" data-do="which">${asking().open}</button></div>` : '',
    /** In "Save and load" on the Club page. */
    club: () => `<div class="acc">${A.user ? `<b translate="no">${esc(A.user.username)}</b>` : ''}${line()}<div class="btns">${A.choice ? `<button class="btn" data-do="which">${asking().open}</button>` : ''}<button class="btn ${A.user ? 'alt' : ''}" data-do="account">${A.user ? 'Your account' : 'Sign in'}</button></div></div>`,
    /** In the menu of a phone. */
    menu: () => `<button data-do="from:account"><b>${A.user ? 'Your account' : 'Sign in'}</b>${state()[0]} ${state()[1]}</button>`,
    /** A note to us, from the menu. */
    letter: () => '<button data-do="from:letter"><b>Tell us</b>What is broken, or what do you miss?</button>',
    /** The way to the ranking of managers. */
    ranks: () => '<section class="panel"><button class="row" data-do="ranks"><span>Ranking of managers<small>Your results beside those of your friends and everybody else</small></span></button></section>',
    /** The changing part of the account sheet. */
    account: () => `${line()}${A.savedAt ? `<p class="when">Last saved there on ${U.clock(A.savedAt)}</p>` : ''}${A.choice ? `<button class="go" data-do="which">${asking().open}</button>` : ''}`,
  };
  const draw = name => A.on ? PLACES[name]() : '';
  /** Room for something about the account. It is drawn again when that changes, and the rest of the page is left alone. */
  const place = name => `<div data-acc="${name}">${draw(name)}</div>`;
  function redraw() {
    for (const el of U.root.querySelectorAll('[data-acc]')) {
      const html = draw(el.dataset.acc), at = el.contains(document.activeElement) && document.activeElement.dataset.do;
      if (el.drawn === html) continue;
      el.innerHTML = el.drawn = html;
      if (at) el.querySelector(`[data-do="${at}"]`)?.focus({ preventScroll: true }); // the keyboard stays where it was
    }
  }

  // ---------- the sheets ----------
  let back = null; // the button that opened the sheet: the keyboard returns to it
  const own = () => U.root.querySelector('.sheet .acct');
  /** The colour of the stripe at the foot of the band: one of the club that shows on ink and on white. */
  function stripe(c) {
    const shows = h => { const x = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return U.lum(h) < 215 && Math.hypot(...x.map((v, i) => v - INK[i])) > 110; };
    return (c ? [c.c2, c.c1].map(U.safeColor) : []).find(shows) || PLAIN;
  }
  /** Opens a sheet with the blue band of the front page. */
  function open(kind, title, text, body) {
    const c = G.W && G.club(G.W.me), from = document.activeElement?.closest('[data-do]');
    if (from && !from.closest('.sheet')) back = from.dataset.do;
    U.sheet(`<div class="band" style="--c2:${stripe(c)}">${c ? crest(c, 52) : `<span class="who0">${PERSON}</span>`}<div><h2 id="${TITLE}" ${kind === 'account' ? `translate="no" class="${A.user.username.length > LONG ? 'long' : ''}"` : ''}>${title}</h2>${text}</div></div>${body}`, true);
    const sheet = U.root.querySelector('.sheet'), card = sheet.firstElementChild;
    card.classList.add('acct', kind);
    card.setAttribute('aria-labelledby', TITLE);
    card.tabIndex = -1; // Safari gives a pressed button no focus: then the sheet has it, and Escape still closes
    for (const el of U.root.children) if (el !== sheet) el.inert = true; // the keyboard cannot leave the sheet
    return card;
  }
  U.onClose(() => {
    for (const el of U.root.children) el.inert = false;
    if (back && document.activeElement === document.body) U.root.querySelector(`[data-do="${back}"]`)?.focus({ preventScroll: true });
    setTimeout(offer); // now there may be room for a question that has been waiting
  });

  // ---------- signing in, and a new account ----------
  const field = (name, label, input, after = '') => `<div class="field"><label for="acc-${name}">${label}</label>${input}<p class="oops" id="acc-${name}-no" role="alert"></p>${after}</div>`;
  const box = (name, type, fill, more = '') => `<input id="acc-${name}" name="${name}" type="${type}" autocomplete="${fill}" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="acc-${name}-no ${more}">`;
  const rules = (id, list) => `<ul class="why rules" id="${id}">${list.map(([k, text]) => `<li data-rule="${k}">${text}<span class="sr"></span></li>`).join('')}</ul>`;
  function formOf(mode) {
    const fresh = mode === 'new';
    return `<form method="post" data-mode="${mode}" novalidate>
      ${field('username', 'Username', box('username', 'text', 'username', fresh ? 'acc-rules' : ''), fresh ? rules('acc-rules', RULES) : '')}
      ${field('password', 'Password', `<div class="pw">${box('password', 'password', fresh ? 'new-password' : 'current-password', fresh ? 'acc-length' : '')}<button type="button" data-do="peek" aria-label="Show the password">Show</button></div>`, fresh ? rules('acc-length', [['length', `At least ${min} characters`]]) : '')}
      ${fresh ? field('gmail', 'Gmail <span>(optional)</span>', box('gmail', 'email', 'email')) : ''}
      <p class="oops" role="alert"></p><button class="go" type="submit">${fresh ? 'Create account' : 'Sign in'}</button></form>`;
  }
  const TABS = [['in', 'Sign in'], ['new', 'New account']];
  function signIn() {
    const card = open('sign', 'Play on anywhere', '<p>An account keeps your career safe, on any phone or computer.</p>', `<div class="seg">${TABS.map(([k, t]) => `<button data-do="signmode:${k}" aria-pressed="${k === 'in'}">${t}</button>`).join('')}</div><div class="fields">${formOf('in')}</div>`);
    card.addEventListener('submit', send);
    card.addEventListener('input', typed);
    if (matchMedia('(pointer:fine)').matches) card.querySelector('[name=username]').focus(); // on a phone the keyboard would jump up over the sheet
  }
  /** Lets go of the mistake under a field, and shows which rules are met. */
  function typed({ target: el }) {
    if (!el.name) return;
    el.removeAttribute('aria-invalid');
    document.getElementById(`${el.id}-no`).textContent = '';
    el.form.querySelector(':scope > .oops').textContent = '';
    const n = long(el.value), met = el.name === 'username' ? A.nameRules(el.value.trim()) : { length: n >= min && n <= max };
    for (const li of el.closest('.field').querySelectorAll('[data-rule]')) { const good = el.value !== '' && met[li.dataset.rule]; li.classList.toggle('good', good); li.classList.remove('bad'); li.lastChild.textContent = good ? 'Done' : ''; }
  }
  /** What can be seen without asking the server: a list of fields, what to do, and the rules in the list that are not met. */
  function slips(mode, { username, password }) {
    const met = A.nameRules(username), rule = RULES.find(([k]) => !met[k]), n = long(password);
    if (mode === 'in') return [!username && ['username', 'Type your username.'], !password && ['password', 'Type your password.']].filter(Boolean);
    return [rule && ['username', rule[2], RULES.map(([k]) => k).filter(k => !met[k])], n < min ? ['password', `Use at least ${min} characters.`, ['length']] : n > max && ['password', `Use ${max} characters at most.`]].filter(Boolean);
  }
  /** Puts every mistake under its field, and the keyboard on the first one. */
  function complain(form, list) {
    for (const [name, text, broken = []] of list) {
      const el = name && form.elements[name], note = el ? document.getElementById(`${el.id}-no`) : form.querySelector(':scope > .oops');
      if (el) el.setAttribute('aria-invalid', 'true');
      for (const k of broken) form.querySelector(`[data-rule=${k}]`).classList.add('bad');
      note.classList.toggle('sr', broken.length > 0); // the rule itself turns red: once is enough for the eye
      note.textContent = text;
    }
    (form.elements[list[0][0]] || form.querySelector('.go')).focus();
  }
  function hide(form, hidden) {
    const el = form.elements.password, b = form.querySelector('[data-do=peek]');
    el.type = hidden ? 'password' : 'text';
    b.textContent = hidden ? 'Show' : 'Hide';
    b.setAttribute('aria-label', hidden ? 'Show the password' : 'Hide the password');
  }
  async function send(e) {
    e.preventDefault();
    const form = e.target, go = form.querySelector('.go'), { mode } = form.dataset, { username, password, gmail } = form.elements;
    if (go.disabled) return; // it is already on its way
    const who = { username: username.value.trim(), password: password.value, ...(gmail && { gmail: gmail.value.trim() }) }, wrong = slips(mode, who), word = go.textContent;
    if (wrong.length) return complain(form, wrong);
    hide(form, true); // a browser only offers to remember a password that is hidden
    go.disabled = true; go.textContent = 'One moment';
    const r = await (mode === 'new' ? A.join(who) : A.enter(who));
    if (form.isConnected) {
      if (r.ok) U.closeSheet();
      else { go.disabled = false; go.textContent = word; return complain(form, [trouble(r, mode)]); }
    }
    U.toast(!r.ok ? trouble(r, mode)[1] : mode === 'new' ? 'Account created. You are signed in.' : 'Signed in.');
  }

  // ---------- the account ----------
  const account = () => open('account', esc(A.user.username), A.user.gmail ? `<p translate="no">${esc(A.user.gmail)}</p>` : '', `${place('account')}<p class="hint">When you sign out, your career stays in this browser.</p><p class="oops" role="alert"></p><button class="btn alt" data-do="signout">Sign out</button>${G.Keeper.part()}`).addEventListener('submit', G.Keeper.send);

  // ---------- which career? ----------
  const ASK = {
    two: { title: 'Which career goes on?', text: 'There is one in this browser and another one in your account.', open: 'Choose a career', kept: 'The other one stays in this browser as a safety copy. You find it on the front page.', lost: 'This browser cannot keep a copy. The career you do not choose will be gone for good.', does: { here: ['Go on with this one', 'You go on with the career from this browser.'], there: ['Go on with this one', 'You go on with the career from your account.'] } },
    other: { title: 'This career belongs to another account', text: 'In yours there is no career yet.', open: 'Choose a career', kept: 'If you start a new career, this one stays in this browser as a safety copy. You find it on the front page.', lost: 'This browser cannot keep a copy, so no new career can start here. Save this one to your account, or sign out.', does: { here: ['Save to my account', 'Saved to your account.'], fresh: ['Start a new career', 'A new career starts. Pick your club.'] } },
    alone: { title: 'The career in this browser is damaged', text: 'It cannot be opened. You can go on with the one from your account.', open: 'See what to do', kept: 'The damaged one stays in this browser as a safety copy.', lost: 'The damaged one will then be gone for good.', does: { there: ['Go on with this one', 'You go on with the career from your account.'] } },
    broken: { title: 'The career in your account is damaged', text: 'It cannot be opened. You can save the career from this browser in its place.', none: 'It cannot be opened. Start a new career or load a save file. Then you can save that one in its place.', open: 'See what to do', kept: 'The damaged one stays in this browser as a safety copy.', lost: 'The damaged one will then be gone for good.', does: { here: ['Save to my account', 'Saved to your account.'] } },
  };
  const alone = () => A.choice.kind === 'two' && !A.choice.here; // the one in this browser cannot be opened
  const asking = () => ASK[alone() ? 'alone' : A.choice.kind];
  /** One career: where it is, whose it is, and how far it got. */
  function side(key, c, act, last) {
    const { does } = asking(), from = key === 'here' ? 'In this browser' : 'In your account';
    const what = c ? `${crest(c.club, 52)}<div><b>${esc(c.club.n)}</b><span>${S.seasonName(c.season)}</span><span>${c.played} ${c.played === 1 ? 'match' : 'matches'} played</span>${c.at ? `<small>Saved on ${U.clock(c.at)}</small>` : ''}${last ? '<i class="tag">Newer</i>' : ''}</div>` : `<div class="none"><b>${(key === 'here' ? alone() : A.choice.kind === 'broken') ? 'Cannot be opened' : 'No career yet'}</b></div>`;
    return `<section class="side" data-side="${key}"><h3 id="acc-${key}">${from}</h3><div class="what">${what}</div>${act ? `<button class="btn" data-do="gowith:${act}" aria-describedby="acc-${key}">${does[act][0]}</button>` : ''}</section>`;
  }
  /** The question which career goes on. Closing it decides nothing: nothing is sent, and it can be opened again. */
  function which() {
    if (!A.choice) return;
    const { kind, here, there, copy } = A.choice, ask = asking(), able = here || alone(), newer = here && there && here.at !== there.at && (here.at > there.at ? 'here' : 'there');
    asked = matter();
    open('choice', ask.title, `<p>${able ? ask.text : ask.none}</p>`, `<div class="sides">${able ? side('here', here, here && 'here', newer === 'here') : ''}${side('there', there, { two: 'there', other: copy && 'fresh' }[kind], newer === 'there')}</div>
      ${able ? `<p class="fate ${copy ? 'safe' : 'lost'}">${copy ? ask.kept : ask.lost}</p>` : ''}<p class="oops" role="alert"></p><button class="btn alt later" data-do="close">${able ? 'Decide later' : 'Close'}</button>`);
  }
  let asked = null; // the question that has been put: it does not come again by itself
  /** What the question is about. It is another one when there was no career here and now there is. */
  const matter = () => A.choice && `${A.choice.kind} ${!!A.choice.here}`;
  /** Puts the question by itself, once, when nothing else is going on: no match, no days passing by, nothing open. */
  function offer() {
    if (A.choice && asked !== matter() && !U.state.live && !U.passing && !U.root.querySelector('.sheet')) which();
  }

  // ---------- when the account changes ----------
  Object.assign(actions, {
    account: () => A.user ? account() : signIn(),
    which,
    signmode(mode, el) {
      const card = el.closest('.card'), name = card.querySelector('[name=username]').value;
      card.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', b === el));
      card.querySelector('.fields').innerHTML = formOf(mode);
      const input = card.querySelector('[name=username]');
      input.value = name; typed({ target: input });
    },
    peek(_, el) { hide(el.form, el.form.elements.password.type === 'text'); },
    async signout(_, el) {
      el.disabled = true;
      const r = await A.leave();
      if (r.ok) { if (own()) U.closeSheet(); return U.toast('Signed out. Your career stays in this browser.'); }
      el.disabled = false;
      if (el.isConnected) el.closest('.card').querySelector('.oops').textContent = trouble(r)[1]; else U.toast(trouble(r)[1]);
    },
    async gowith(what, el) {
      const card = el.closest('.card'), done = asking().does[what][1], before = A.choice;
      card.querySelectorAll('.btn').forEach(b => { b.disabled = true; });
      const r = await A.decide(what);
      if (r.ok) { if (card.isConnected) U.closeSheet(); return U.toast(done); }
      const why = before.copy && A.choice?.copy === false ? 'No copy could be kept, so nothing has changed yet.' : A.choice && A.choice !== before ? 'The careers have changed in the meantime. Look at them again and choose.' : trouble(r)[1];
      if (!card.isConnected || !A.choice) return U.toast(why);
      which(); // what happens to the other career may have changed
      own().querySelector('.oops').textContent = why;
    },
  });
  A.busy = () => !!((U.state.playing && !G.Place.fresh) || U.state.live); // a page that has just been refreshed may still take the newer career from the account
  A.onChange(() => {
    if (!A.choice) asked = null;
    if (!U.root?.isConnected) return;
    const card = own();
    if (card && ((card.matches('.choice') && !A.choice) || (card.matches('.account') && !A.user))) U.closeSheet();
    redraw(); offer();
  });
  A.onTake(() => { U.state.pool = null; if (G.W && U.state.playing) actions.resume(); else U.title(!!G.W && A.state === 'full'); }); // without room in this browser the career is only here, and what is stored is an old one
  A.onOver(() => U.toast('You have been signed out. Sign in again to save to your account.'));
  Lang.onChange(() => { if (U.root?.isConnected) redraw(); }); // the dates
  G.Login = { place, offer, trouble };
}
