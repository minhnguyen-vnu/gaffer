// Gaffer: the home page. The next match in the colours of both clubs, what needs an answer, the week, the table and the news.
{
  const G = Gaffer, U = G.UI, S = G.Season, M = G.Market, { money, LEAGUES } = G, { esc, crest, rt, meter, actions, screens } = U, st = () => U.state;
  const NEWS = 3, NAMES = 3, ROWS = 5, LATE = 28; // LATE: the week from which the end of the loans is near

  // ---------- what needs an answer ----------
  function inboxCard(m, i) {
    if (m.k === 'offer') {
      const p = G.player(m.p);
      if (m.cl && p) return `<div class="msg"><b>${esc(m.t)}</b><p>${rt(p.o)} ${p.age} years old, worth ${money(p.v)}. You cannot refuse, but he may listen to you.</p><div class="btns"><button class="btn" data-do="answer:${i}:no">Ask him to stay</button><button class="btn alt" data-do="answer:${i}:yes">Let him go</button></div></div>`;
      return `<div class="msg"><b>${esc(m.t)}</b>${p ? `<p>${rt(p.o)} ${p.age} years old, worth ${money(p.v)}. You do not have to sell.</p>` : ''}<div class="btns"><button class="btn" data-do="answer:${i}:yes">Accept</button><button class="btn alt" data-do="bargain:${i}">Negotiate</button><button class="btn alt" data-do="answer:${i}:no">Reject</button></div></div>`;
    }
    if (m.k === 'youth') return `<div class="msg"><b>Youth day</b><p>${U.many(G.Youth.boys().length, 'boy')} from your academy would like to sign for you. Have a look at them.</p><div class="btns"><button class="btn" data-do="youth">Meet the boys</button></div></div>`;
    const e = M.eventOf(m), offer = m.id === 'call' && G.club(m.o)?.lg ? `<button class="btn" data-do="offer:${i}">Look at the offer</button>` : '';
    return `<div class="msg"><b>${e.t}</b><p>${esc(e.body)}</p><div class="btns">${offer}${e.opts.map((o, k) => `<button class="btn alt" data-do="decide:${i}:${k}">${esc(o)}</button>`).join('')}</div></div>`;
  }
  const inboxCards = () => G.W.inbox.map(inboxCard).join('');
  /** Contracts that run out, from the middle of the season on. */
  function leaving() {
    const W = G.W, s = W.cal[W.step];
    return s.w >= 19 && s.k !== 'end' ? G.squad(W.me).filter(p => p.ct <= W.season && p.lp < 0 && !p.bye).sort((a, b) => b.o - a.o) : [];
  }
  function needs() {
    const W = G.W, me = G.club(W.me), out = leaving(), shop = W.cal[W.step].k === 'pre' && !G.Guide.fresh(), test = shop ? G.Days.FRIENDLIES.find(d => G.Friendly.open(d) && G.Friendly.opponent(d)) : null;
    const vows = G.Speech.waiting(), rows = `${G.Nation.row()}${vows.map(p => `<button class="row" data-do="player:${p.i}"><span>You promised ${esc(p.n)} a start<small>${p.vow > 1 ? `He waits for one of the next ${p.vow} matches.` : 'The next match is the last chance to keep your word.'}</small></span></button>`).join('')}${shop ? `<button class="row" data-do="tab:market"><span>The transfer window is open<small>${money(me.budget)} to spend, ${money(Math.max(0, M.room()))} a week for wages</small></span></button>` : ''}${out.length ? `<button class="row" data-do="clubtab:deals"><span>${U.many(out.length, 'contract')} running out in June<small>${out.slice(0, NAMES).map(p => esc(G.Tactics.last(p))).join(', ')}${out.length > NAMES ? ` and ${out.length - NAMES} more` : ''}</small></span></button>` : ''}${G.People.options().length && W.cal[W.step].w >= LATE ? `<button class="row" data-do="clubtab:deals"><span>${G.People.options().slice(0, NAMES).map(p => esc(G.Tactics.last(p))).join(', ')}<small>On loan until the summer. You can still buy.</small></span></button>` : ''}${test ? `<button class="row" data-do="guests:${test}"><span>Friendly against ${esc(G.Friendly.opponent(test).n)}<small>In ${U.many(test - G.Days.now(), 'day')}. You can still choose somebody else.</small></span></button>` : ''}`;
    const lost = G.Save.failed ? '<div class="msg"><b>This browser no longer stores your career</b><p>Save it to a file now, or what you play from here on is lost when this page closes.</p><div class="btns"><button class="btn" data-do="savefile">Save to a file</button></div></div>' : ''; // a short message at the edge of the screen is too little for that
    return lost || W.inbox.length || rows ? `<section class="panel needs"><h3>Needs you</h3>${lost}${inboxCards()}${rows}</section>` : '';
  }

  // ---------- the next match ----------
  /** Where a club stands and how good it is, in few words. Before the first match a place in the table means nothing. */
  function facts(c) {
    const played = c.lg && G.W.lg[c.lg]?.tab[c.id]?.p, own = c.lg === G.club(G.W.me).lg;
    return `${played ? `${S.ordinal(S.position(c.id))}${own ? '' : ` in ${LEAGUES[c.lg].name}`} · ` : c.lg && !own ? `${LEAGUES[c.lg].name} · ` : ''}Rating ${Math.round(c.rep)}`;
  }
  /** Both clubs in their colours. Small words stand on ink, never on a colour. */
  function duel(h, a) {
    const kits = U.kits(h, a), half = (c, i) => `<button class="half" data-do="clubsheet:${c.id}" style="background:${kits[i]};color:${U.on(kits[i])}">${crest(c, 60)}<b>${esc(U.shortName(c))}</b></button>`;
    return `<div class="duo">${half(h, 0)}${half(a, 1)}</div><div class="strip2"><span>${facts(h)}</span><span>${facts(a)}</span></div>`;
  }
  function match(fx) {
    if (!fx) return '<section class="panel"><h3>No more matches this season</h3><p>The yellow button shows how it all ends.</p></section>';
    const left = G.Days.index(fx.date) - G.Days.now(), agg = fx.opts?.agg, [us, them] = agg ? (fx.h === G.W.me ? agg : [agg[1], agg[0]]) : [];
    const first = agg ? `<p class="agg">${us > them ? `You lead ${us}-${them}` : us < them ? `You are ${us}-${them} behind` : `It is ${us}-${them}`} after the first match.</p>` : '';
    return `<section class="panel next"><div class="strip2"><span>${esc(fx.label)}</span><span>${S.when(fx.date, { weekday: 'short', day: 'numeric', month: 'short' })}, ${left > 1 ? `in ${left} days` : left ? 'tomorrow' : 'today'}</span></div>${duel(G.club(fx.h), G.club(fx.a))}
      <div class="under">${first}${U.ready()}<button class="row" data-do="briefing"><span>The opponent, and more for this match</span></button></div></section>`;
  }

  // ---------- the board, the cups, the news ----------
  const TRUST = [[15, 'Your job is on the line'], [35, 'The board is getting nervous'], [65, 'The board is happy to wait and see'], [Infinity, 'The board is delighted with you']];
  /** What the board has asked for, when it has. */
  const order = () => { const w = G.Ultimatum.now(); return w ? `${U.many(w.need, 'point')} from the next ${w.left > 1 ? `${w.left} league matches` : 'league match'}, or you are out${w.got ? `. You have ${w.got} so far` : ''}` : ''; };
  const trust = () => TRUST.find(([most]) => Math.round(G.W.conf) < most)[1];
  const gauge = () => { const v = Math.round(G.W.conf); return meter(v, v < 25 ? 'lo' : v < 50 ? 'md' : ''); };
  const cheer = () => { const v = Math.round(G.Fans.mood()); return meter(v, v < 30 ? 'lo' : v < 45 ? 'md' : ''); }, last = () => G.Fans.now().why[0]?.[1];
  /** The supporters on the club page: what they think, why, and what it is worth. */
  function supporters() {
    const { v, why } = G.Fans.now(), f = Math.round((G.Fans.push(G.club(G.W.me)) - 1) * 100);
    return `<section class="panel"><h3>${G.Fans.word(v)}</h3>${cheer()}<p class="fine">They like wins, above all in a derby, and big names. ${Math.abs(f) < 1 ? 'The better their mood, the fuller the ground.' : f > 0 ? `A full ground helps: your team scores ${f}% more at home.` : `An unhappy ground does not help: your team scores ${-f}% less at home.`}</p>${why.length ? `<ul class="news moods">${why.slice(0, 4).map(([d, t]) => `<li><b class="${d > 0 ? 'good' : 'bad'}">${d > 0 ? '+' : '−'}${Math.max(1, Math.round(Math.abs(d)))}</b><span>${esc(t)}</span></li>`).join('')}</ul>` : ''}</section>`;
  }
  const standing = () => `<section class="panel"><button class="row" data-do="tab:club"><span>${trust()}<small${order() ? ' class="due"' : ''}>${order() || `They want: ${G.W.target.text.toLowerCase()}`}</small></span>${gauge()}</button><button class="row" data-do="tab:club"><span>${G.Fans.word(G.Fans.mood())}${last() ? `<small>${esc(last())}</small>` : ''}</span>${cheer()}</button>${U.cupRows()}</section>`;
  function news() {
    const l = G.W.news, line = n => `<li class="${n.me ? 'me' : ''}">${esc(n.t)}</li>`;
    return `<section class="panel late"><div class="sh"><h3>News</h3>${l.length > NEWS ? '<button class="link" data-do="papers">All news</button>' : ''}</div><ul class="news">${l.slice(0, NEWS).map(line).join('') || '<li>Quiet so far.</li>'}</ul></section>`;
  }
  // On a phone both columns become one: the match, what needs an answer, the week, the table, the board, the news.
  screens.home = () => {
    const { lg } = G.club(G.W.me);
    return `<div class="two homeg"><div>${match(S.nextFixture())}${G.Duels?.evening() || ''}${G.Feed?.newest() || ''}${G.Guide.top()}${U.weekStrip()}${news()}</div>
      <div>${needs()}<section class="panel tab5"><div class="sh"><h3>${LEAGUES[lg].name}</h3><button class="link" data-do="tab:comps">Full table</button></div>${G.Pages.leagueTable(lg, ROWS)}</section>${standing()}</div></div>`;
  };

  Object.assign(actions, {
    /** A man who has been sold does not come back: that takes two taps. */
    answer(v, el) { const [i, how] = v.split(':'), m = G.W.inbox[+i]; if (!m || (how === 'yes' && !U.sure(el, 'Tap again to sell him'))) return; const t = M.answer(m, how); U.closeSheet(); U.show(st().tab, true); U.toast(t); G.save(); },
    decide(v) { const [i, k] = v.split(':'), m = G.W.inbox[+i]; if (!m) return; const t = M.resolve(m, +k); U.show(st().tab, true); U.toast(t); G.save(); },
  });
  Object.assign(U, { inboxCards, trust, gauge, supporters });
}
