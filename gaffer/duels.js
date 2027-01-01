// Gaffer: matches between friends. The server plays them with the team of each as it stands in the account (server/league.js): one round every evening for the league of the month, and friendly matches whenever somebody asks.
{
  const G = Gaffer, U = G.UI, A = G.Account, { esc, crest, actions } = U;
  const NO = { 'no-team': 'Show your team first, and save your career once.', 'no-rival': 'Your friend does not show a team yet.', enough: 'Ten friendly matches a day are enough. Come back tomorrow.', 'no-table': 'This manager is not in your table any more.' };
  const club = i => i === null ? null : G.Ranks.clubOf(i), time = s => Lang.date(new Date(s), { weekday: 'long', hour: '2-digit', minute: '2-digit' });
  let seen = [], back = null; // the matches that can be opened from the page; the page a friendly match was asked from

  // ---------- the league of the month, on the page of a table of friends ----------
  const row = (r, i) => { const c = club(r.club), d = r.scored - r.conceded; return `<tr class="${r.name === A.user?.username ? 'me' : ''}"><td class="n">${i + 1}</td><td class="nmc">${c ? crest(c, 24) : ''}<span><b translate="no">${esc(r.name)}</b><small>${r.strength === null ? '<span>Hides the team</span>' : `<span>Rating</span> ${Math.round(r.strength)}`}</small></span></td><td class="n">${r.played}</td><td class="n hide">${r.won}-${r.drawn}-${r.lost}</td><td class="n">${d > 0 ? '+' : ''}${d}</td><td class="n"><b>${r.points}</b></td></tr>`; };
  const title = m => `<span translate="no">${esc(m.home)}</span> <b class="sc">${m.score[0]}–${m.score[1]}</b> <span translate="no">${esc(m.away)}</span>`;
  const line = m => `<button class="row duel" data-do="duel:${seen.push(m) - 1}"><span><span>${title(m)}</span><small><span>${m.night ? 'Evening match' : 'Friendly'}</span> · <span>${Lang.date(new Date(m.at), { day: 'numeric', month: 'short' })}</span></small></span><i aria-hidden="true">›</i></button>`;
  /** What the manager should know first: whom he meets next, or what is missing until he can take part. */
  function next(l) {
    if (!l.ready) return `<p class="fine">Every evening the server plays a round with the teams of everybody who shows his own. ${G.Ranks.showing() ? 'Yours is ready as soon as your career has been saved.' : 'Yours is hidden.'}</p>${G.Ranks.showing() ? '' : '<button class="btn" data-do="showteam:1">Show my team and take part</button>'}`;
    if (!l.rival) return l.rows.length < 2 ? '<p class="fine">It begins when a second manager shows a team.</p>' : `<p class="fine"><span>You rest this time. The next round:</span> <span>${time(l.next)}</span></p>`;
    return `<p class="meet"><span>Your next opponent:</span> <b translate="no">${esc(l.rival)}</b><small>${time(l.next)}</small></p>`;
  }
  function league(l) {
    if (!l) return '';
    const on = l.rows.some(r => r.played);
    return `<div class="month"><h3>League of the month</h3>${next(l)}${l.champion ? `<p class="fine"><span>Champion of last month:</span> <b translate="no">${esc(l.champion)}</b></p>` : ''}
      ${on ? `<details><summary>Table of the league</summary><div class="scroll"><table class="league"><tr><th></th><th>Manager</th><th class="n">P</th><th class="n hide">W-D-L</th><th class="n">+/-</th><th class="n">Points</th></tr>${l.rows.map(row).join('')}</table></div></details>` : ''}${l.last.length ? `<details><summary>Last matches</summary>${l.last.map(line).join('')}</details>` : ''}</div>`;
  }

  /** The open matches, under the ranking of everybody: `here` says whether he is in it. */
  function arena(a, here) {
    if (!a) return '';
    seen = [];
    const level = (r, i) => { const c = club(r.club); return `<tr class="${r.name === A.user?.username ? 'me' : ''}"><td class="n">${i + 1}</td><td class="nmc">${c ? crest(c, 24) : ''}<span><b translate="no">${esc(r.name)}</b><small><span>Rating</span> ${Math.round(r.strength)}</small></span></td><td class="n">${r.played}</td><td class="n"><b>${r.level}</b></td></tr>`; };
    const own = a.me ? `<p class="meet"><span>Your level:</span> <b>${a.me.level}</b><small><span>${G.Season.ordinal(a.me.place)}</span> · <span>Next match:</span> ${time(a.next)}</small></p>` : here ? `<p class="fine">${G.Ranks.showing() ? 'Your team is ready as soon as your career has been saved.' : 'Show your team to take part.'}</p>` : '<p class="fine">Whoever is in the ranking and shows the team plays against somebody of the same level.</p>';
    return `<div class="month"><h3>A match every evening</h3>${own}${a.rows.some(r => r.played) ? `<details><summary>The best by level</summary><div class="scroll"><table class="league"><tr><th></th><th>Manager</th><th class="n">P</th><th class="n">Level</th></tr>${a.rows.map(level).join('')}</table></div></details>` : ''}${a.last.length ? `<details><summary>Last matches</summary>${a.last.map(line).join('')}</details>` : ''}</div>`;
  }

  // ---------- one match ----------
  const min = m => `<td class="n">${m}'</td>`;
  function report(m) {
    const clubs = [club(m.homeClub), club(m.awayClub)], names = [m.home, m.away], of = (t, a, b) => `<tr><td class="n"><b>${a}</b></td><td class="mid">${t}</td><td class="n"><b>${b}</b></td></tr>`;
    const events = [...m.goals.map(([at, i, who, by]) => [at, i, `<b translate="no">${esc(who)}</b>${by ? `<small translate="no">${esc(by)}</small>` : ''}`]), ...m.reds.map(([at, i, who]) => [at, i, `<b translate="no">${esc(who)}</b><small>Red card</small>`])].sort((a, b) => a[0] - b[0]);
    U.sheet(`<div class="ranks report"><div class="versus">${clubs.map((c, i) => `<div>${c ? crest(c, 44) : ''}<b translate="no">${esc(names[i])}</b><small>${c ? esc(U.shortName(c)) : ''}</small></div>`).join(`<strong>${m.score[0]}–${m.score[1]}</strong>`)}</div>
      ${events.length ? `<table class="league goals">${events.map(([at, i, text]) => `<tr>${min(at)}<td class="${i ? 'away' : 'home'}">${text}</td></tr>`).join('')}</table>` : ''}
      <table class="league nums">${of('Shots', m.shots[0], m.shots[1])}${of('Expected goals', m.xg[0].toFixed(1), m.xg[1].toFixed(1))}${of('Possession', `${m.ball}%`, `${100 - m.ball}%`)}</table>
      <p class="fine"><span>Best on the pitch:</span> <b translate="no">${esc(m.best[1])}</b> (${m.best[2].toFixed(1)})</p>
      <div class="foot">${back && names.includes(A.user?.username) ? `<button class="go" data-do="duelnow:${esc(back)}">Play again</button>` : ''}<button class="btn alt" data-do="rankback">Back to the tables</button></div></div>`, true);
  }
  /** The button on the page of a friend. */
  const ask = name => G.Friends.common(name) ? `<button class="go" data-do="duelnow:${esc(name)}">Play a friendly match</button>` : '';
  // ---------- the last evening, on the front page ----------
  const KEY = 'arcade.gaffer.evening', key = e => `${A.user.username} ${e.night}`, heard = e => { try { return localStorage.getItem(KEY) === key(e); } catch { return false; } };
  /** What happened in the league while he was away, until he has looked at it. */
  function evening() {
    const e = A.evening;
    if (!e || heard(e)) return '';
    const mine = e.home === A.user.username ? 0 : 1, [us, them] = [e.score[mine], e.score[1 - mine]], word = us > them ? 'You won against' : us < them ? 'You lost to' : 'You drew with';
    return `<section class="panel tip"><button class="row" data-do="evening"><span><span>${word}</span> <b translate="no">${esc(mine ? e.home : e.away)}</b> ${us}–${them}<small>${e.open ? 'The match of the evening' : 'The league with your friends'}</small></span></button></section>`;
  }
  let busy = false;
  Object.assign(actions, {
    evening(_, el) { try { localStorage.setItem(KEY, key(A.evening)); } catch { /* then it is shown once more */ } if (U.state.playing) U.show(U.state.tab, true); if (A.evening.open) return actions.ranks('', el); G.Ranks.open('friends'); G.Friends.load(); },
    duel(i) { back = null; if (seen[i]) report(seen[i]); },
    async duelnow(name, el) {
      const t = G.Friends.common(name);
      if (busy || !t) return;
      busy = true; el.disabled = true;
      await A.now(); // with the team as it is now
      const r = await A.duel(t.code, name);
      busy = false; el.disabled = false;
      if (!el.isConnected) return;
      if (r.error) return U.toast(NO[r.error] || G.Login.trouble(r, 'often')[1]);
      back = name; report(r.match);
      G.Friends.load();
    },
  });
  Object.assign(G, { Duels: { league, arena, ask, evening, reset: () => { seen = []; } } });
}
