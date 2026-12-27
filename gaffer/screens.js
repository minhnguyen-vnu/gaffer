// Gaffer, part 6: the pages home, transfers and club and the end-of-season pages.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { money, LEAGUES, POS } = G;
  const { esc, crest, pos, rt, meter, formDots, screens, actions } = U;
  const st = () => U.state;

  // ---------- tables ----------
  function leagueTable(lg, only) {
    const W = G.W, tab = W.lg[lg].tab, L = LEAGUES[lg], ids = S.sorted(tab), n = ids.length, at = ids.indexOf(W.me);
    const from = only && at >= 0 ? Math.max(0, Math.min(at - 3, n - 7)) : 0, rows = ids.slice(from, only ? from + 7 : n);
    return `<div class="scroll"><table><tr><th class="n">#</th><th>Club</th><th class="n">P</th>${only ? '' : '<th class="n hide">W</th><th class="n hide">D</th><th class="n hide">L</th>'}<th class="n">GD</th><th class="n">Pts</th></tr>${rows.map((id, i) => {
      const k = from + i, t = tab[id], c = G.club(id), z = k < L.ucl ? 'z1' : k < L.ucl + L.uel ? 'z2' : k >= n - L.down ? 'z3' : '';
      return `<tr class="${id === W.me ? 'me' : ''}" data-do="clubsheet:${id}"><td class="n ${z}">${k + 1}</td><td>${crest(c, 18)}${esc(c.n)}</td><td class="n">${t.p}</td>${only ? '' : `<td class="n hide">${t.w}</td><td class="n hide">${t.d}</td><td class="n hide">${t.l}</td>`}<td class="n">${t.f - t.a > 0 ? '+' : ''}${t.f - t.a}</td><td class="n"><b>${t.pts}</b></td></tr>`;
    }).join('')}</table></div>${only ? '' : '<p class="key"><span><i style="background:#1746d1"></i>Champions League</span><span><i style="background:#e89b00"></i>Europa League</span><span><i style="background:#c9302a"></i>Relegation</span></p>'}`;
  }

  // ---------- home ----------
  const NEWS = 8, LEAVING = 4;
  function inboxCard(m, i) {
    if (m.k === 'offer') {
      const p = G.player(m.p);
      return `<div class="msg"><b>${esc(m.t)}</b>${p ? `${rt(p.o)} ${p.age} years old, worth ${money(p.v)}. You do not have to sell.` : ''}<div class="btns" style="margin-top:10px"><button class="btn" data-do="answer:${i}:yes">Accept</button><button class="btn alt" data-do="bargain:${i}">Negotiate</button><button class="btn alt" data-do="answer:${i}:no">Reject</button></div></div>`;
    }
    if (m.k === 'youth') return `<div class="msg"><b>Youth day</b><p>${U.many(G.Youth.boys().length, 'boy')} from your academy would like to sign for you. Have a look at them.</p><div class="btns"><button class="btn" data-do="youth">Meet the boys</button></div></div>`;
    const e = M.eventOf(m);
    return `<div class="msg"><b>${e.t}</b><p>${esc(e.body)}</p><div class="btns">${e.opts.map((o, k) => `<button class="btn ${k ? 'alt' : ''}" data-do="decide:${i}:${k}">${esc(o)}</button>`).join('')}</div></div>`;
  }
  const inboxCards = () => G.W.inbox.map(inboxCard).join('');
  screens.home = () => {
    const W = G.W, me = G.club(W.me), step = W.cal[W.step], fx = S.nextFixture(), pre = step.k === 'pre', left = fx ? G.Days.index(fx.date) - G.Days.now() : 0;
    let next = '<div class="next"><h2>No more matches this season</h2><p>Press the button above to see how it all ended.</p></div>';
    if (fx) {
      const h = G.club(fx.h), a = G.club(fx.a), side = c => `<div>${crest(c, 72)}<b>${esc(c.n)}</b>${c.lg ? `${S.ordinal(S.position(c.id))} in ${LEAGUES[c.lg].name}` : esc(c.land || 'Second division')}<br><small>Team rating ${Math.round(c.rep)}</small><br>${formDots(c.form)}</div>`;
      const agg = fx.opts?.agg, [us, them] = agg ? (fx.h === W.me ? agg : [agg[1], agg[0]]) : [];
      const first = agg ? `<p class="agg">${us > them ? `You lead ${us}-${them}` : us < them ? `You are ${us}-${them} behind` : `It is ${us}-${them}`} after the first match.</p>` : '';
      next = `<div class="next"><b>${esc(fx.label)}</b> · ${S.when(fx.date, { weekday: 'long', day: 'numeric', month: 'long' })}${left ? `, ${left === 1 ? 'tomorrow' : `in ${left} days`}` : ''}<div class="vs">${side(h)}<div class="mid">v</div>${side(a)}</div>${first}${U.planChooser()}<div class="btns"><button class="btn alt" data-do="briefing">Scout report</button><button class="btn alt" data-do="tab:squad">Change my team</button>${fx.now ? '<button class="btn alt" data-do="quick">Instant result</button><button class="go" data-do="go">Play match</button>' : left ? '<button class="btn alt" data-do="cgo:' + G.Days.index(fx.date) + '">Go to match day</button>' : ''}</div></div>`;
    }
    const conf = Math.round(W.conf), leaving = step.w >= 19 && step.k !== 'end' ? G.squad(W.me).filter(p => p.ct <= W.season && p.lp < 0).sort((a, b) => b.o - a.o) : [], fresh = G.Guide.fresh(), news = l => l.map(n => `<li class="${n.me ? 'me' : ''}">${esc(n.t)}</li>`).join('');
    const ending = leaving.length ? `<div class="msg"><b>${U.many(leaving.length, 'contract')} running out in June</b><p>These players leave for nothing unless you renew them:</p>${leaving.slice(0, LEAVING).map(p => `<button class="tag" style="min-height:44px;background:#fff" data-do="player:${p.i}">${esc(p.n)} ${rt(p.o)}</button>`).join('')}${leaving.length > LEAVING ? `<button class="link" style="min-height:44px" data-do="tab:club">See all ${leaving.length}</button>` : ''}</div>` : '';
    const window = pre && !fresh ? `<div class="msg"><b>The transfer window is open</b>You have ${money(me.budget)} and ${money(Math.max(0, M.room()))} a week of wage room. Shop now, or start the season and buy until 1 September.<div class="btns" style="margin-top:10px"><button class="btn" data-do="tab:market">Find players</button></div></div>` : '';
    // On a phone both columns become one: the match first, then what needs an answer, and the news at the end.
    return `<div class="two homeg"><div>${fresh ? G.Guide.top() : ''}${U.weekStrip()}${next}<section class="late"><h3>News</h3><ul class="news">${news(W.news.slice(0, NEWS)) || '<li>Quiet so far.</li>'}</ul>${W.news.length > NEWS ? `<details><summary>Older news</summary><ul class="news">${news(W.news.slice(NEWS, NEWS * 4))}</ul></details>` : ''}</section>${U.nextGoals()}</div>
      <div>${inboxCards()}${window}${fresh ? '' : G.Guide.top()}${ending}<div class="panel"><h3>The board</h3><p>They want: <b>${W.target.text.toLowerCase()}</b>.${W.lg[me.lg].tab[me.id].p ? ` You are ${S.ordinal(S.position(me.id))} now.` : ''}</p>${meter(conf, conf < 25 ? 'lo' : conf < 50 ? 'md' : '')}<p style="margin:8px 0 0">${conf < 15 ? 'Your job is on the line.' : conf < 35 ? 'They are getting nervous.' : conf < 65 ? 'They are happy to wait and see.' : 'They are delighted with you.'}${W.relaxed ? ' (Relaxed mode: only relegation can cost you the job.)' : ' Wins fill this bar, defeats empty it.'}</p></div>${U.cupsPanel()}
      <div class="panel"><h3>${LEAGUES[me.lg].name}</h3>${leagueTable(me.lg, true)}</div></div></div>`;
  };
  Object.assign(actions, {
    answer(v) { const [i, how] = v.split(':'), m = G.W.inbox[+i]; if (!m) return; const t = M.answer(m, how); U.closeSheet(); U.show(st().tab, true); U.toast(t); G.save(); },
    decide(v) { const [i, k] = v.split(':'), m = G.W.inbox[+i]; if (!m) return; const t = M.resolve(m, +k); U.show(st().tab, true); U.toast(t); G.save(); },
    clubsheet(id) {
      const c = G.club(+id), l = [...G.squad(c.id)].sort((a, b) => b.o - a.o);
      U.sheet(`<div style="display:flex;gap:16px;align-items:center;padding-inline-end:46px;margin-bottom:12px">${crest(c, 60)}<div><h2 style="margin:0">${esc(c.n)}</h2>${esc(c.ground)} · squad value ${money(G.sum(l, p => p.v))}</div></div><div class="scroll" style="max-height:60vh;overflow:auto"><table>${squadHead(false)}${l.map(p => row(p, false)).join('')}</table></div>`);
    },
  });

  // ---------- rows of players (squad, clubs) ----------
  const squadHead = own => `<tr><th></th><th>Player</th><th class="n">Age</th><th class="n">Rating</th>${own ? '<th>Fitness</th><th class="n hide">Form</th><th class="n hide">Apps</th><th class="n tiny">Goals</th>' : ''}<th class="n ${own ? 'hide' : ''}">${own ? 'Value' : 'Price tag'}</th></tr>`;
  const row = (p, own, act = 'player') => `<tr data-do="${act}:${p.i}" class="${st().sel === p.i ? 'on' : ''}" tabindex="0"><td>${pos(p.pos)}</td><td>${esc(p.n)}${p.inj ? ' <span class="tag" style="background:#ffc3b8">Injured</span>' : p.ban ? ' <span class="tag" style="background:#ffc3b8">Banned</span>' : ''}${p.listed && own ? ' <span class="tag">For sale</span>' : ''}${p.lp >= 0 ? ' <span class="tag">Loan</span>' : ''}</td><td class="n">${p.age}</td><td class="n">${rt(p.o)}${own ? U.growth(p) : ''}</td>${own ? `<td class="fitm">${U.legs(p)}</td><td class="n hide">${p.form.toFixed(1)}</td><td class="n hide">${p.st[0]}</td><td class="n tiny">${p.st[1]}</td>` : ''}<td class="n ${own ? 'hide' : ''}">${own ? money(p.v) : p.lp >= 0 ? 'On loan' : U.priceTag(p)}</td></tr>`;
  // ---------- transfers ----------
  const filters = { q: '', pos: '', lg: '', max: '', age: '', get: '', sort: 'o', n: 40, view: 'all' };
  const PRICES = [['', 'Any price'], [2000, 'Up to €2m'], [10000, 'Up to €10m'], [25000, 'Up to €25m'], [50000, 'Up to €50m'], [100000, 'Up to €100m'], ['mine', 'Within my budget']];
  function results() {
    const W = G.W, plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), q = plain(filters.q.trim()), cap = filters.max === 'mine' ? G.club(W.me).budget : +filters.max || Infinity;
    const list = filters.view === 'star' ? W.players.filter(p => W.shortlist.includes(p.i)) : filters.view === 'mine' ? G.squad(W.me).filter(p => p.listed) : W.players.filter(p => {
      if (p.c === W.me && !q) return false;
      if (filters.view === 'free' && p.c >= 0) return false;
      if (filters.pos && p.pos !== filters.pos) return false;
      if (filters.age && p.age > +filters.age) return false;
      const c = G.club(p.c);
      if (filters.lg === 'OTH' ? c?.lg : filters.lg && c?.lg !== filters.lg) return false;
      if (q && !plain(p.n).includes(q) && !(c && plain(c.n).includes(q))) return false;
      if (filters.get && (p.lp >= 0 || G.Stance.closed(p) || M.terms(p).no)) return false;
      return cap === Infinity || (M.price(p) <= cap && !(p.c >= 0 && p.c !== W.me && G.Stance.closed(p)));
    });
    const key = { o: p => p.o * 1000 + p.v / 1e4, pot: p => Math.max(p.pot, p.o) * 1000 + p.o, cheap: p => -M.price(p), dear: p => M.price(p), young: p => -p.age * 1000 + p.o, value: p => p.o * 3 - Math.log10(M.price(p) + 100) * 24 }[filters.sort];
    return list.map(p => [key(p), p]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  function marketRows() {
    if (filters.view === 'tips') return U.tips();
    const lent = filters.view === 'loan' && U.lenders();
    if (typeof lent === 'string') return `<p>${lent}</p>`;
    const l = lent ? lent.sort((a, b) => b.o - a.o) : results(), purse = G.club(G.W.me).budget;
    if (!l.length) return `<p>${filters.view === 'star' ? 'Your shortlist is empty. Open a player and add him.' : filters.view === 'mine' ? 'None of your players is up for sale. Open one from the squad page to list him.' : 'Nobody matches. Try a wider search.'}</p>`;
    return `<p>${lent ? 'These clubs would lend you a player until the summer. You pay a small fee and his wage. ' : ''}${Lang.num(l.length)} ${l.length === 1 ? 'player' : 'players'}</p><div class="scroll"><table><tr><th></th><th>Player</th><th class="hide">Club</th><th class="n">Age</th><th class="n">Rating</th><th class="n hide">Potential</th><th class="n">${lent ? 'Loan fee' : 'Price tag'}</th></tr>${l.slice(0, filters.n).map(p => {
      const c = G.club(p.c);
      return `<tr data-do="player:${p.i}" tabindex="0"><td>${pos(p.pos)}</td><td><b>${esc(p.n)}</b>${G.W.shortlist.includes(p.i) ? ' <span class="tag">Shortlist</span>' : ''}</td><td class="hide">${c ? crest(c, 18) + esc(c.n) : 'Free agent'}</td><td class="n">${p.age}</td><td class="n">${rt(p.o)}</td><td class="n hide">${Math.max(p.pot, p.o)}</td><td class="n"><b>${lent ? money(G.People.fee(p)) : p.c < 0 ? 'Free' : p.lp >= 0 ? 'On loan' : p.c === G.W.me ? 'Yours' : U.priceTag(p)}</b>${!lent && p.c >= 0 && !G.Stance.closed(p) && p.c !== G.W.me && p.lp < 0 && M.price(p) > purse ? '<br><small>over budget</small>' : ''}</td></tr>`;
    }).join('')}</table></div>${l.length > filters.n ? '<p style="margin-top:14px"><button class="btn alt" data-do="more">Show more</button></p>' : ''}`;
  }
  screens.market = () => {
    G.Guide.seen('scout');
    const c = G.club(G.W.me), sel = (id, label, opts) => `<label for="gf-${id}">${label}<select id="gf-${id}" data-in="f_${id}">${opts.map(([v, t]) => `<option value="${v}" ${String(filters[id]) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    return `<p class="hintline">Tap a player to see him and make an offer. ${S.inWindow() ? `<b>The window is open.</b> Budget ${money(c.budget)}, wage room ${money(Math.max(0, M.room()))} a week.` : '<b>The window is closed.</b> You can scout and shortlist now. It opens again in January and in the summer.'}</p>
      <div class="seg slide">${[['all', 'All players'], ['free', 'Free agents'], ['loan', 'To borrow'], ['tips', 'Scout tips'], ['star', 'Shortlist'], ['mine', 'My players for sale']].map(([k, t]) => `<button data-do="view:${k}" aria-pressed="${filters.view === k}">${t}</button>`).join('')}</div>
      ${filters.view === 'all' || filters.view === 'free' ? `<div class="opts"><label for="gf-q">Player or club<input type="search" id="gf-q" data-in="f_q" value="${esc(filters.q)}" placeholder="Kane, Napoli..."></label>
      ${sel('pos', 'Position', [['', 'Any position'], ...POS.map(p => [p, G.POS_NAME[p]])])}${sel('lg', 'League', [['', 'Everywhere'], ...Object.entries(LEAGUES).map(([k, L]) => [k, L.name]), ['OTH', 'Other clubs']])}${sel('get', 'Who', [['', 'Everybody'], ['1', 'Only players I could get']])}${sel('max', 'Price', PRICES)}${sel('age', 'Age', [['', 'Any age'], [19, '19 or younger'], [21, '21 or younger'], [23, '23 or younger'], [26, '26 or younger'], [29, '29 or younger']])}
      ${sel('sort', 'Sort by', [['o', 'Best rating'], ['pot', 'Highest potential'], ['value', 'Best value for money'], ['dear', 'Most expensive'], ['cheap', 'Cheapest'], ['young', 'Youngest']])}</div>` : ''}<div id="gf-rows">${marketRows()}</div>`;
  };
  const rows = () => { document.getElementById('gf-rows').innerHTML = marketRows(); };
  for (const k of ['q', 'pos', 'lg', 'get', 'max', 'age', 'sort']) actions['f_' + k] = v => { filters[k] = v; filters.n = 40; rows(); };
  actions.view = v => { filters.view = v; filters.n = 40; U.show('market', true); };
  actions.more = () => { filters.n += 60; rows(); };

  // ---------- club ----------
  screens.club = () => {
    const W = G.W, c = G.club(W.me), l = G.squad(W.me), w = G.wages(W.me), k = W.career;
    return `<div class="two"><div><div class="panel"><h3>Money</h3><dl><div><dt>Transfer budget</dt><dd>${money(c.budget)}</dd></div><div><dt>Squad value</dt><dd>${money(G.sum(l, p => p.v))}</dd></div><div><dt>Players</dt><dd>${l.length} of ${M.MAX_SQUAD} at most</dd></div></dl><p style="margin:0 0 6px">Wages: <b>${money(w)}</b> of ${money(c.wageCap)} a week</p>${meter(w / c.wageCap * 100, w > c.wageCap ? 'lo' : w > c.wageCap * .94 ? 'md' : '')}<p style="margin:10px 0 0">Home gates, wins and prize money are added to your budget through the season.</p></div>${U.requests()}
      <h3>Contracts running out</h3><div class="scroll"><table>${l.filter(p => p.ct <= W.season && p.lp < 0).sort((a, b) => b.o - a.o).map(p => `<tr data-do="player:${p.i}"><td>${pos(p.pos)}</td><td>${esc(p.n)}</td><td class="n">${rt(p.o)}</td><td>June ${p.ct + 1}</td></tr>`).join('') || '<tr><td>Everyone is signed beyond next summer.</td></tr>'}</table></div>${U.loans()}</div>
      <div><div class="panel"><h3>Your career</h3><dl><div><dt>Matches</dt><dd>${k.p}</dd></div><div><dt>Won</dt><dd>${k.w}</dd></div><div><dt>Drawn</dt><dd>${k.d}</dd></div><div><dt>Lost</dt><dd>${k.l}</dd></div></dl>${W.trophies.length ? W.trophies.map(t => `<span class="tag">${esc(t[0])} ${t[1]}</span>`).join('') : '<p>The trophy cabinet is empty. For now.</p>'}${U.awards()}</div>${U.records()}${U.allGoals()}
      ${W.history.length ? `<h3>Past seasons</h3><div class="scroll"><table>${W.history.map(h => `<tr ${U.statsKnown(h.season, h.club) ? `data-do="statsof:${h.season.slice(0, 4)}" tabindex="0"` : ''}><td>${h.season}</td><td>${esc(h.club)}</td><td>${S.ordinal(h.pos)}</td><td style="white-space:normal">${h.won.join(', ')}</td></tr>`).join('')}</table></div>` : ''}
      ${U.savePanel()}</div></div>${U.facilities()}
      <p style="margin-top:26px"><small>Unofficial fan-made game. Squads as of ${S.when(new Date(window.GafferData.asOf + 'T12:00'), { day: 'numeric', month: 'long', year: 'numeric' })} from Wikipedia (CC BY-SA 4.0). Birth dates and market values, to June 2026, from the transfermarkt-datasets project (CC0). Ratings, strengths, wages and price tags are estimates made for this game. Crests are invented. Faces are cartoons: a drawn likeness for well-known players, an invented face for the rest.</small></p>`;
  };
  // ---------- season end, sacking ----------
  function seasonEnd() {
    const W = G.W, r = W.closed && W.history[0] ? W.history[0] : S.closeSeason(), bad = r.relegated; // a season is closed only once
    st().report = r;
    const out = bad || (!r.met && !W.relaxed && W.conf < 14), on = `<button class="btn" data-do="${out ? 'jobless' : 'nextseason'}">${out ? 'Look for a new club' : 'On to next season'}</button>`;
    U.root.innerHTML = `<div class="hero"><div><h1>${r.won.length ? `${esc(r.won[0])} winners` : bad ? 'Relegated' : `${S.ordinal(r.pos)} place`}</h1><p>${esc(r.club)}, ${r.league} ${r.season}. ${r.won.length > 1 ? `You also won the ${r.won.slice(1).map(esc).join(' and the ')}. ` : ''}The board asked for "${r.target.toLowerCase()}". ${bad ? 'Relegation costs you the job.' : r.met ? 'Job done.' : 'You fell short.'}</p><p style="margin-top:16px">${on.replace('class="btn"', 'class="go"')}</p></div></div>
      <main><div class="two"><div>${leagueTableFinal(r)}${U.seasonTeam(r.team)}</div><div><div class="panel"><h3>Champions of Europe</h3><table>${r.champs.map(([a, b]) => `<tr><td>${a}</td><td><b>${esc(b)}</b></td></tr>`).join('')}</table></div>
      <div class="panel"><h3>Awards</h3><p>Top scorer: <b>${esc(r.boot[0])}</b> (${esc(r.boot[2])}), ${r.boot[1]} goals</p>${r.star ? `<p style="margin:0">Your player of the season: <b>${esc(r.star[0])}</b>, average rating ${r.star[1]}</p>` : ''}${r.best ? `<p style="margin:10px 0 0">Most goals in your team: <b>${esc(r.best[0][0])}</b>, ${r.best[0][1]}</p><p style="margin:0">Most assists in your team: <b>${esc(r.best[1][0])}</b>, ${r.best[1][1]}</p>` : ''}</div>
      <div class="panel"><h3>Up and down</h3><p><b>Promoted:</b> ${r.up.map(esc).join(', ')}</p><p style="margin:0"><b>Relegated:</b> ${r.down.map(esc).join(', ')}</p></div>
      ${on}</div></div></main>`;
    U.root.scrollTop = 0;
  }
  const leagueTableFinal = () => { const lg = Object.keys(G.W.lg).find(k => G.W.lg[k].teams.includes(G.W.me)); return leagueTable(lg).replace(/ data-do="[^"]*"/g, ''); }; // nothing to open here: the season is over and not yet saved
  function jobs() {
    const W = G.W, c = G.club(W.me), list = M.vacancies();
    U.root.innerHTML = `<div class="hero"><div><h1>You are out of a job</h1><p>${esc(c.n)} have thanked you for your work. The phone rings soon enough: these clubs want to talk.</p></div></div><main><div class="clubs">${list.map(id => { const q = G.club(id); return `<button data-do="job:${id}">${crest(q, 42)}<span><b>${esc(q.n)}</b>${LEAGUES[q.lg].name}, squad ${Math.round(q.rep)}</span></button>`; }).join('')}</div><p style="margin-top:20px"><button class="btn alt" data-do="choose">Start a new career instead</button></p></main>`;
    U.root.scrollTop = 0;
  }
  Object.assign(actions, {
    nextseason() { const news = S.rollover(); G.W.conf = Math.max(45, Math.min(75, G.W.conf)); G.W.inbox = []; news.reverse().forEach(t => M.news(t, 1)); M.news(`A new season. The board wants: ${G.W.target.text.toLowerCase()}.`, 1); G.save(); U.show('home'); },
    jobless() { st().summer = true; jobs(); },
    job(id) {
      let left = [];
      if (st().summer) {
        // The new club has already renewed the contracts it wanted to keep, as every club does.
        for (const p of G.squad(+id)) if (p.lp < 0 && p.ct <= G.W.season && Math.random() < .86) p.ct = G.W.season + 2 + Math.floor(Math.random() * 3);
        G.W.me = +id; left = S.rollover(true); st().summer = false;
      }
      M.takeJob(+id); left.reverse().forEach(t => M.news(t, 1)); M.news(`Welcome to ${G.club(+id).n}. The board wants: ${G.W.target.text.toLowerCase()}.`, 1); G.save(); U.show('home'); },
  });
  U.inboxCards = inboxCards;
  G.Pages = { seasonEnd, jobs, leagueTable, squadHead, row };
}
