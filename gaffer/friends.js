// Gaffer: tables of friends, the second half of the ranking. A manager begins one, sends the link around, and only who is in it sees it. It needs the server, so without accounts nothing of it shows.
{
  const G = Gaffer, U = G.UI, A = G.Account, { esc, actions } = U, KEY = 'gaffer.invited', MOST = 5, LONGEST = 30, WAIT = 700;
  const NO = { name: ['name', 'Give it a name of 2 to 30 characters.'], 'no-table': ['code', 'Nobody has a table with this code.'], 'table-full': ['code', 'This table is full.'], 'tables-full': [null, 'You are in five tables already. Leave one first.'], 'not-yours': [null, 'Only who looks after the table can do that.'] };
  let tables = null, busy = false; // what the server said last
  const tally = () => G.W?.cal && !G.W.closed ? G.Fame.line(G.Fame.tally()) : undefined;

  // ---------- an invitation ----------
  /** The code in the address of the page. It is kept for this tab, because who is invited may have to make an account and choose a club first. */
  function invited() {
    try {
      const at = new URL(location.href), code = at.searchParams.get('friends');
      if (code) { sessionStorage.setItem(KEY, code.slice(0, 12)); at.searchParams.delete('friends'); history.replaceState(history.state, '', at); }
      return sessionStorage.getItem(KEY);
    } catch { return null; } // a file on the disk has no such address
  }
  const forget = () => { try { sessionStorage.removeItem(KEY); } catch { /* it was never kept */ } };
  let code = invited(), asked = ''; // `asked`: for whom the invitation has been shown already
  /** Shows the invitation by itself, when nothing else is going on: once for a guest, and once more when he has signed in. */
  function offer() {
    const who = A.user?.username || 'guest';
    if (!code || !A.on || asked === who || A.choice || U.state.live || U.passing || !U.root?.isConnected || U.root.querySelector('.sheet')) return;
    asked = who;
    U.sheet(`<div class="ranks"><h2>A friend invites you</h2><p>Your friend has made a table to compare results. Who is in it sees your username, your club and your results.</p><p>Your team, your matches and your transfers can be seen too, by everybody if you are in the ranking. You can hide them at any time.</p><p>The code of the table: <b class="code" translate="no">${esc(code)}</b></p>
      <div class="foot">${A.user ? '<button class="go" data-do="accept">Join the table</button>' : '<button class="go" data-do="account">Sign in to take part</button>'}<button class="btn alt" data-do="refuse">No, thank you</button></div></div>`, true);
  }

  // ---------- the page ----------
  const field = (id, label, more) => `<div class="field"><label for="fr-${id}">${label}</label><input id="fr-${id}" name="${id}" type="text" autocomplete="off" autocorrect="off" spellcheck="false" ${more} aria-describedby="fr-${id}-no"><p class="oops" id="fr-${id}-no" role="alert"></p></div>`;
  const forms = first => `<form data-friends="new" novalidate>${field('name', 'Name of the table', `maxlength="${LONGEST}"`)}<button class="${first ? 'go' : 'btn'}" type="submit">Begin a table</button></form>
    <form data-friends="join" novalidate>${field('code', 'Or the code of a friend', 'maxlength="12" autocapitalize="characters"')}<button class="btn alt" type="submit">Join the table</button></form>`;
  /** The best of everybody in the table. The server reads them from the careers. */
  function records({ best, trophies, dear, goals }) {
    const line = (title, r, what, value) => r ? `<div class="row"><span><b>${title}</b><small><span translate="no">${esc(r.name)}</span> · <span translate="no">${esc(what)}</span> · ${G.Season.seasonName(r.season)}</small></span><i>${value(r)}</i></div>` : '', club = r => r ? G.Ranks.clubOf(r.club)?.n || '' : '';
    return `<details class="records"><summary>Records of this table</summary>${line('Best season', best, club(best), r => U.many(r.points, 'point'))}${line('Most trophies in a season', trophies, club(trophies), r => U.many(r.n, 'trophy', 'trophies'))}${line('Dearest signing', dear, dear?.player, r => G.money(r.fee))}${line('Most goals in a season', goals, goals?.player, r => U.many(r.n, 'goal'))}</details>`;
  }
  function one(t, i) {
    const others = t.members.filter(m => m.name !== A.user.username);
    return `<section class="circle"><div class="sh"><h3 translate="no">${esc(t.name)}</h3><span>Code <b class="code" translate="no">${t.code}</b></span></div>
      <div class="scroll"><table class="league">${G.Ranks.head}${t.members.map((m, k) => G.Ranks.row(m, k + 1)).join('')}</table></div>
      <button class="${i ? 'btn' : 'go'}" data-do="invite:${t.code}">Invite friends</button>
      ${G.Feed.panel(t.news)}${G.Duels.league(t.league)}${t.records ? records(t.records) : ''}<details class="after"><summary>Look after this table</summary>${t.mine && others.length ? `<p>You have been in it longest, so you can send others away. The table gets a new code then.</p><ul class="away">${others.map(m => `<li><b translate="no">${esc(m.name)}</b><button class="btn alt" data-do="sendaway:${t.code}:${esc(m.name)}">Send away</button></li>`).join('')}</ul>` : ''}<button class="btn bad" data-do="leavetable:${t.code}">Leave this table</button></details></section>`;
  }
  /** The table in which the manager is together with `name`. */
  const common = name => name !== A.user?.username && tables?.find(t => t.members.some(m => m.name === name));
  function view() {
    G.Duels.reset();
    if (!A.user) return '<p>Make a table with your friends and compare your results. Only those who are in it see it, with the usernames of the others.</p><div class="foot"><button class="go" data-do="account">Sign in to take part</button></div>';
    if (!tables) return '<p>One moment</p>';
    if (!tables.length) return `<p>Make a table with your friends and compare your results. Only those who are in it see it, with the usernames of the others.</p>${forms(true)}`;
    return `${tables.map(one).join('')}${tables.length < MOST ? `<details><summary>Another table</summary>${forms(false)}</details>` : ''}${G.Ranks.team()}`;
  }
  /** Asks the server and shows what it says. A mistake is told under the field it belongs to. */
  async function ask(what, body, form, done) {
    if (busy) return false;
    busy = true;
    const r = await A.friends(what, body);
    busy = false;
    if (!r.error) { tables = r.tables; if (G.Ranks.shows('friends')) G.Ranks.draw(); if (done) U.toast(done); return true; }
    const [name, text] = NO[r.error] || [null, G.Login.trouble(r, 'often')[1]], at = form && name && form.elements[name];
    if (!at?.isConnected) U.toast(text);
    else { at.setAttribute('aria-invalid', 'true'); document.getElementById(`${at.id}-no`).textContent = text; at.focus(); }
    return false;
  }
  function send(e) {
    const f = e.target, kind = f.dataset.friends;
    if (!kind) return;
    e.preventDefault();
    if (kind === 'new') ask('', { name: f.elements.name.value, tally: tally() }, f, 'Your table is ready. Invite your friends.');
    else ask('/join', { code: f.elements.code.value, tally: tally() }, f, 'You are in.');
  }
  const link = c => { const at = new URL(location.href); at.search = `?friends=${c}`; at.hash = ''; return at.href; };
  Object.assign(actions, {
    async invite(c) {
      const t = tables?.find(x => x.code === c), url = link(c), text = `${A.user?.username}: ${t?.name}. ${Lang.t('Manage a club and beat me!')}`;
      if (navigator.share) try { return await navigator.share({ title: 'Gaffer', text, url }); } catch (e) { if (e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(`${text} ${url}`); U.toast('The link is copied. Send it to your friends.'); } catch { U.toast(`Send your friends this code: ${c}.`); }
    },
    async accept(_, el) {
      const c = code;
      el.disabled = true;
      const r = await A.friends('/join', { code: c, tally: tally() });
      el.disabled = false;
      if (r.error && !NO[r.error]) return U.toast(G.Login.trouble(r, 'often')[1]); // the invitation is still good
      code = null; forget();
      if (r.error) { U.closeSheet(); return U.toast(NO[r.error][1]); }
      tables = r.tables; await G.Ranks.agree(true); G.Ranks.open('friends'); U.toast(G.W ? 'You are in.' : 'You are in. Choose a club, and your results will count.');
    },
    refuse() { code = null; forget(); U.closeSheet(); },
    sendaway(v) { const [c, name] = v.split(':'); ask('/leave', { code: c, name }, null, `${name} is out.`); },
    leavetable(c, el) { if (U.sure(el, 'Tap again to leave')) ask('/leave', { code: c }, null, 'You have left the table.'); },
  });
  A.onChange(() => { if (!A.user) tables = null; if (code) setTimeout(offer, WAIT); }); // after the sheet for signing in has closed
  U.onClose(() => { if (code) setTimeout(offer, WAIT); });
  Object.assign(G, { Friends: { common, view, send, offer, load: () => ask('') } });
}
