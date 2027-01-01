// Gaffer: the end of a season, going up or down with the club, and looking for a new one.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { LEAGUES } = G, { esc, crest, actions } = U, st = () => U.state;
  const WANTED = 14; // below this the board lets a manager go who missed the target

  /** The big words and what they mean: { head, text, buttons }. The first button is the usual way on. */
  function verdict(r) {
    const W = G.W, me = G.club(W.me), next = LEAGUES[G.divisionOf(me.ctry, me.tier)]?.name, sacked = !r.met && !W.relaxed && W.conf < WANTED;
    const cups = r.won.length > 1 ? `You also won the ${r.won.slice(1).map(esc).join(' and the ')}. ` : '', asked = `The board asked for "${r.target.toLowerCase()}". `;
    const on = ['nextseason', 'On to next season'], away = ['jobless', 'Look for a new club'];
    if (r.relegated && next) return { head: 'Relegated', text: `${esc(me.n)} play in the ${next} next season. You can stay and lead them back up.`, buttons: [['nextseason', `Go down with ${esc(U.shortName(me))}`], away] };
    if (r.relegated) return { head: 'Relegated', text: 'Nobody plays that far down in this game, so relegation costs you the job.', buttons: [away] };
    const head = r.won.length ? `${esc(r.won[0])} winners` : r.promoted ? 'Promoted!' : `${S.ordinal(r.pos)} place`;
    const up = r.promoted ? `${esc(me.n)} go up to the ${next}. ` : '';
    return { head, text: `${up}${cups}${asked}${r.met ? 'Job done.' : 'You fell short.'}${sacked ? ' They have lost their patience.' : ''}`, buttons: [sacked ? away : on] };
  }
  function seasonEnd() {
    const W = G.W, r = W.closed && W.history[0] ? W.history[0] : S.closeSeason(), v = verdict(r), me = G.club(W.me); // a season is closed only once
    st().report = r;
    U.root.style.setProperty('--c1', U.safeColor(me.c1)); U.root.style.setProperty('--c2', U.safeColor(me.c2)); U.root.style.setProperty('--on', U.on(U.safeColor(me.c1)));
    U.root.innerHTML = `<div class="hero end"><div>${crest(me, 84)}<div><h1>${v.head}</h1><p>${esc(r.club)}, <span>${r.league}</span> ${r.season}</p></div></div></div>
      <main class="ended"><section class="panel"><p>${v.text}</p><div class="btns">${v.buttons.map(([act, t], i) => `<button class="${i ? 'btn alt' : 'go'}" data-do="${act}">${t}</button>`).join('')}<button class="btn alt" data-do="share:season:0">Share as a picture</button></div></section>
      <div class="two"><div><section class="panel">${table()}</section>${U.seasonTeam(r.team)}</div><div><section class="panel"><h3>Awards</h3>${Array.isArray(r.world) && r.world[0] ? `<p>Best player in the world: <b>${esc(r.world[0][0])}</b> (${esc(r.world[0][1])})<small class="next3">${r.world.slice(1).map(([n, c], i) => `<span>${i + 2}. ${esc(n)} (${esc(c)})</span>`).join('')}</small></p>` : ''}<p>Top scorer: <b>${esc(r.boot[0])}</b> (${esc(r.boot[2])}), ${r.boot[1]} goals</p>${r.maker ? `<p>Most assists: <b>${esc(r.maker[0])}</b> (${esc(r.maker[2])}), ${r.maker[1]} assists</p>` : ''}${[['Player of the season', r.mvp], ['Young player of the season', r.young]].map(([t, x]) => x ? `<p>${t}: <b>${esc(x[0])}</b> (${esc(x[2])}), average rating ${x[1]}</p>` : '').join('')}${r.star ? `<p>Your player of the season: <b>${esc(r.star[0])}</b>, average rating ${r.star[1]}</p>` : ''}${r.best ? `<p>Most goals in your team: <b>${esc(r.best[0][0])}</b>, ${r.best[0][1]}</p><p>Most assists in your team: <b>${esc(r.best[1][0])}</b>, ${r.best[1][1]}</p>` : ''}</section>
      <section class="panel"><h3>Up and down</h3><p><b>Promoted:</b> ${r.up.map(esc).join(', ')}</p><p><b>Relegated:</b> ${r.down.map(esc).join(', ')}</p></section>
      <section class="panel"><h3>Champions</h3><table>${r.champs.map(([a, b]) => `<tr><td>${a}</td><td><b>${esc(b)}</b></td></tr>`).join('')}</table></section></div></div></main>`;
    U.root.scrollTop = 0;
  }
  /** The final table. Nothing to open here: the season is over and not yet saved. */
  const table = () => { const lg = Object.keys(G.W.lg).find(k => G.W.lg[k].teams.includes(G.W.me)); return G.Pages.leagueTable(lg).replace(/ (data-do|tabindex)="[^"]*"/g, ''); };
  let offers = {}; // looking away and back does not bring other clubs
  function jobs() {
    const key = [G.W.me, G.W.season, G.W.step].join(); if (offers.key !== key || offers.w !== G.W) offers = { key, w: G.W, list: M.vacancies() };
    const c = G.club(G.W.me), { list } = offers, choice = G.W.closed && G.W.history[0] && verdict(G.W.history[0]).buttons[0][0] !== 'jobless'; // he may still think again
    U.root.innerHTML = `<div class="hero"><div><h1>${choice ? 'Look for a new club' : 'You are out of a job'}</h1><p>${choice ? 'These clubs want to talk to you.' : `${esc(c.n)} have thanked you for your work. These clubs want to talk to you.`}</p></div></div><main class="front"><section class="panel"><div class="clubs">${list.map(id => { const q = G.club(id); return `<button data-do="job:${id}">${crest(q, 36)}<span><b>${esc(q.n)}</b><small>${LEAGUES[q.lg].name}</small></span><i>${Math.round(q.rep)}</i></button>`; }).join('')}</div></section><div class="panel btns">${choice ? `<button class="btn alt" data-do="ended">Stay with ${esc(U.shortName(c))}</button>` : ''}<button class="btn alt" data-do="choose">Start a new career instead</button></div></main>`;
    U.root.scrollTop = 0;
  }
  Object.assign(actions, {
    nextseason(go) { if (!go && U.lastCall()) return; const news = S.rollover(); G.W.conf = Math.max(45, Math.min(75, G.W.conf)); G.W.inbox = []; news.reverse().forEach(t => M.news(t, 1)); M.news(`A new season. The board wants: ${G.W.target.text.toLowerCase()}.`, 1); G.save(); U.show('home'); },
    jobless() { st().summer = true; jobs(); },
    /** Back from the other clubs to the end of the season. */
    ended() { st().summer = false; seasonEnd(); },
    /** A club that wants the manager in the middle of a season. Taking the job is final, so he first sees what he gets. */
    offer(i) {
      const W = G.W, m = W.inbox[+i], c = m?.id === 'call' && G.club(m.o), now = G.club(W.me);
      if (!c?.lg) return;
      const fact = (t, d) => `<div><dt>${t}</dt><dd>${d}</dd></div>`, best = [...G.squad(c.id)].sort((a, b) => b.o - a.o).slice(0, 3);
      U.sheet(`<div class="bh">${crest(c, 56)}<div><h2>${esc(c.n)}</h2><p>${esc(c.ground)}, ${Lang.num(c.cap)} seats</p></div></div>
        <dl>${fact('League', LEAGUES[c.lg].name)}${fact('In the table', `${S.position(c.id)}/${W.lg[c.lg].teams.length}`)}${fact('The board wants', S.target(c.id, true).text)}${fact('For transfers', G.money(c.budget))}</dl>
        <ul class="stars">${best.map(p => `<li><span class="pic">${U.portrait(p, c)}</span><span class="nm"><b>${esc(p.n)}</b><small>${G.POS_NAME[p.pos]}, ${p.age}</small></span>${U.rt(p.o)}</li>`).join('')}</ul>
        <p>You leave ${esc(now.n)} today and do not come back this season. Your saved squads and match reports stay there.</p>
        <div class="foot"><button class="go" data-do="moveto:${c.id}">Go to ${esc(U.shortName(c))}</button><button class="btn alt" data-do="close">Think about it</button></div>`);
    },
    moveto(id) {
      const W = G.W, c = G.club(+id);
      if (!c?.lg || !W.inbox.some(m => m.id === 'call' && m.o === c.id)) return;
      if (G.Halted.waiting()) return U.toast('Finish the match you are in first.'); // or he would get out of a lost one
      const was = G.club(W.me);
      M.takeJob(c.id, true); U.closeSheet();
      M.news(`You leave ${was.n} for ${c.n}. The board wants: ${W.target.text.toLowerCase()}.`, 1);
      G.save(); U.show('home'); U.toast(`Welcome to ${c.n}.`);
    },
    job(id) {
      let left = [];
      if (st().summer) {
        // The new club has already renewed the contracts it wanted to keep, as every club does.
        for (const p of G.squad(+id)) if (p.lp < 0 && p.ct <= G.W.season && Math.random() < .86) p.ct = G.W.season + 2 + Math.floor(Math.random() * 3);
        G.Annals.keep(); G.W.me = +id; left = S.rollover(true); st().summer = false;
      }
      M.takeJob(+id); left.reverse().forEach(t => M.news(t, 1)); M.news(`Welcome to ${G.club(+id).n}. The board wants: ${G.W.target.text.toLowerCase()}.`, 1); G.save(); U.show('home'); },
  });
  Object.assign(G.Pages, { seasonEnd, jobs });
}
