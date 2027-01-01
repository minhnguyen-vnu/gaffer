// Gaffer: the player page and the negotiating table (club first, then player; also renewals and bids for your own players).
{
  const G = Gaffer, U = G.UI, M = G.Market, D = G.Deals, { money, clamp } = G, { esc, pos, rt, actions } = U;
  const st = () => U.state, $ = id => document.getElementById(id);
  const FREE = { id: 0, n: 'Free agent', c1: '#66707c', c2: '#ffffff' };
  /** The man the talks are about: his face, his name, how good he is. */
  const plain = p => { const c = p.c >= 0 ? G.club(p.c) : FREE; return `<div class="man"><span class="pic">${U.portrait(p, c)}</span><div><b>${esc(p.n)}</b><p>${G.POS_NAME[p.pos]}, ${p.age}, ${esc(U.shortName(c))}</p></div>${rt(p.o)}</div>`; };

  // ---------- the player page ----------
  function facts(p, own) {
    const born = p.dob ? G.Season.when(new Date(p.dob + 'T12:00'), { day: 'numeric', month: 'long', year: 'numeric' }) : '', closed = p.c >= 0 && !own && G.Stance.closed(p);
    const list = [p.c >= 0 && !own && p.lp < 0 && ['Price tag', U.priceTag(p)], ['Market value', `${money(p.v)}${p.est === 1 ? ', estimated' : ''}`], p.c >= 0 && ['Wage', `${money(p.w)}/week`], p.c >= 0 && ['Contract', `June ${p.ct + 1}`], G.Clause.of(p) && ['Release clause', money(G.Clause.of(p))], ['Potential', Math.max(p.pot, p.o)], G.Caps.caps(p)[0] > 0 && [`Matches for ${G.Nations.name(p.nat)}`, `${G.Caps.caps(p)[0]}, ${U.many(G.Caps.caps(p)[1], 'goal')}`], own && ['Fitness', G.Days.target() > G.Days.now() && Math.round(G.fit(p)) !== Math.round(p.fit) ? `${Math.round(p.fit)}%, ${Math.round(G.fit(p))}% on match day` : `${Math.round(p.fit)}%`], own && p.role != null && ['Promised role', D.ROLES[p.role]], born && ['Born', born], p.h && ['Height', `${p.h} cm`], p.foot && ['Foot', esc(p.foot)]];
    return `<dl>${list.filter(Boolean).map(([t, d]) => `<div class="${closed && t === 'Price tag' ? 'shut' : ''}"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
  }
  /** Is it worth showing that the clause can be paid? Not when his club would take less anyway. */
  const freed = (p, live) => { const v = G.Clause.of(p); return v && v <= G.club(G.W.me).budget && G.Season.inWindow() && live?.stage !== 'player' && !G.Clause.loyal(p) && (G.Stance.closed(p) || live?.shut || M.price(p) >= v); };
  /** What can be done with him: { say, more, foot }. The buttons of `foot` stay at the bottom of the screen. */
  function choices(p, own) {
    if (G.People.optional(p)) return { say: `<p class="cmp">On loan from ${esc(G.club(p.lp).n)} until the summer. Until then you can buy him for ${money(p.opt)}.</p>`, more: '', foot: `<button class="go" data-do="keephim:${p.i}">Buy him for ${money(p.opt)}</button>` };
    if (p.lp >= 0) return { say: `<p class="cmp">On loan from ${esc(G.club(p.lp).n)} until the summer. Not for sale.</p>`, more: '', foot: '' };
    if (own) return { say: '', foot: `<button class="go" data-do="talk:${p.i}">New contract</button><button class="btn alt" data-do="list:${p.i}">${p.listed ? 'Take off the list' : 'Put up for sale'}</button>`,
      more: `<details ${st().sure === String(p.i) ? 'open' : ''}><summary>Loan out or release</summary><div class="btns">${G.Club.canLoan(p) ? `<button class="btn alt" data-do="loanout:${p.i}">Loan out until the summer</button>` : ''}<button class="btn bad" data-do="release:${p.i}">Release</button></div></details>` };
    const t = M.terms(p), star = G.W.shortlist.includes(p.i), live = G.W.talks[p.i] && D.current(p), shut = p.c >= 0 && G.Stance.closed(p) && live?.stage !== 'player', able = !shut && !t.no && !live?.shut;
    const word = live?.stage === 'player' && p.c >= 0 ? 'Go on with the contract' : p.c < 0 ? 'Talk to him' : `Make an offer`;
    return { say: `<p class="cmp">${t.no ? `<b>Will not join.</b> ${esc(t.no)}` : `<b>${t.keen > 60 ? 'Keen to join you.' : t.keen > 35 ? 'Open to a move.' : 'Would need convincing.'}</b> Expects about ${money(t.wage)} a week.`}${live?.said && !shut ? ` ${esc(live.said)}` : ''}</p>${shut || t.no ? '' : `<p class="fine">${esc(G.Settle.outlook(p))}</p>`}`, more: U.borrowButton(p),
      foot: `${freed(p, live) && !t.no ? `<button class="${able ? 'btn alt' : 'go'}" data-do="payclause:${p.i}">Pay the release clause, ${money(G.Clause.of(p))}</button>` : ''}${able ? `<button class="go" data-do="talk:${p.i}">${word}</button>` : ''}<button class="btn alt" data-do="star:${p.i}">${star ? 'Remove from shortlist' : 'Add to shortlist'}</button>` };
  }
  /** Eight strengths as numbers. Green ones stand out, red ones are weak spots. */
  const powers = p => `<div class="at">${p.a.map((v, i) => `<div><b class="${v >= 78 ? 'hi' : v >= 60 ? '' : 'lo'}">${Math.round(v)}</b><span>${(p.pos === 'GK' ? G.GK_ATTR : G.ATTR)[i]}</span></div>`).join('')}</div>`;
  /** A new man: how long he still needs, and a teacher for the language. */
  const settling = p => { const l = G.Settle.word(p); return l ? `<p>${l.map(t => `<span>${esc(t)}</span>`).join(' ')}${G.Settle.learns(p) ? ` <button class="link" data-do="teach:${p.i}">${`Pay a teacher, ${money(G.Settle.price(p))}`}</button>` : ''}</p>` : ''; };
  function playerSheet(id, note = '') {
    const p = G.player(+id);
    if (!p) return;
    if (!note) st().sure = null; // a question asked earlier is no longer open
    const old = U.root.querySelector('.sheet'), y = note && old ? old.scrollTop : 0; // an answer appears where the manager is looking
    const own = p.c === G.W.me, c = p.c >= 0 ? G.club(p.c) : FREE, act = choices(p, own), good = U.strengths(p);
    U.sheet(`<div class="pl"><div class="man"><span class="pic">${U.portrait(p, c)}</span><div><h2>${esc(p.n)}</h2><p>${G.POS_NAME[p.pos]}, ${p.age}</p><p>${esc(c.n)}</p>${own ? `<p>Number ${G.Captain.of(p)}${G.Captain.chosen() === p ? ', captain' : ''}</p>` : ''}</div>${rt(p.o)}</div>
      ${p.inj || p.ban ? `<p><span class="tag bad">${p.inj ? `Injured, ${p.inj} ${p.inj > 1 ? 'weeks' : 'week'}` : 'Suspended'}</span>${G.Ailing.name(p) ? ` <span>${G.Ailing.name(p)}</span>` : ''}</p>` : ''}${settling(p)}${G.Nations.word(p) ? `<p>${G.Nations.word(p)}</p>` : ''}${note ? `<p class="answer" role="status">${esc(note)}</p>` : ''}
      <div class="two even"><div>${powers(p)}${good.length ? `<p class="good">${good.join(', ')}</p>` : ''}${U.compare(p)}${facts(p, own)}</div><div>${act.say}${U.chance(p)}${U.personal(p)}${U.armband(p)}${act.more}</div></div>
      ${U.canCompare(p) ? `<p><button class="btn alt" data-do="versus:${p.i}">Compare with another player</button></p>` : ''}<details class="years"><summary>Season by season</summary>${U.career(p)}</details>${act.foot ? `<div class="foot">${act.foot}</div>` : ''}</div>`);
    if (y) U.root.querySelector('.sheet').scrollTop = y;
    if (note) U.root.querySelector('.sheet .answer').scrollIntoView({ block: 'nearest' }); // and it must not land below the edge
  }

  // ---------- the negotiating table ----------
  const dots = n => `<span class="pat" role="img" aria-label="Patience: ${n} of 4">${[0, 1, 2, 3].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  /** A slider with minus and plus buttons. `d` is a field of the draft. */
  const dial = (d, label, v, lo, hi, step, show) => `<div class="dial"><label for="gf-${d}">${label}<output id="gf-${d}-v">${show}</output></label><div><button class="btn alt" data-do="nudge:${d}:-1" aria-label="${label}: less">−</button><input type="range" id="gf-${d}" data-in="dial" data-d="${d}" min="${lo}" max="${hi}" step="${step}" value="${clamp(v, lo, hi)}"><button class="btn alt" data-do="nudge:${d}:1" aria-label="${label}: more">+</button></div></div>`;
  const stepFor = v => v > 100000 ? 1000 : v > 20000 ? 500 : v > 4000 ? 100 : v > 400 ? 10 : 1;
  const seg = (act, opts, cur) => `<div class="seg small">${opts.map(([v, t]) => `<button data-do="${act}:${v}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;

  function start(id) {
    const p = G.player(+id), t = D.current(p);
    if (t.stage === 'club' && G.Stance.closed(p)) return playerSheet(id);
    st().talk = { i: p.i, cash: Math.min(t.ask || 0, Math.max(0, G.club(G.W.me).budget)), swap: [], wage: t.wage || 0, years: t.years || 4, role: t.role ?? 2, bonus: t.bonus || 0 };
    table();
    G.soon(); // he has named his price, and it stays the same after a refresh
  }
  function table() {
    const k = st().talk, p = G.player(k.i), t = D.open(p), club = t.stage === 'club';
    const old = U.root.querySelector('.sheet'), y = old ? old.scrollTop : 0;
    U.sheet(`<div class="tbl"><h2>${club ? `Talks with ${esc(G.club(p.c).n)}` : `Talks with ${esc(p.n)}`}</h2>${plain(p)}
      <div class="speech" role="status">${esc(t.said)}</div><p class="mood">${t.shut ? 'Talks are over for now.' : `${club ? 'Their' : 'His'} patience ${dots(t.pat)}`}</p>${t.shut ? `<div class="foot"><button class="btn alt" data-do="player:${p.i}">Back to his page</button></div>` : `${/^Your squad is full/.test(t.said) && G.squad(G.W.me).length >= M.MAX_SQUAD ? '<p><button class="btn alt" data-do="makeroom">Choose who leaves</button></p>' : ''}${club ? clubPart(p, t, k) : playerPart(p, t, k)}`}</div>`);
    U.root.querySelector('.sheet').scrollTop = y;
  }
  /** What the chief scout thinks, if there is one. */
  const advice = (p, t) => { const v = G.Staff.guess(p, t.low); return v ? `<p class="hintline">Your chief scout thinks they would let him go for about ${money(Math.min(v, t.ask))}.</p>` : ''; };
  function clubPart(p, t, k) {
    const seller = G.club(p.c), me = G.club(G.W.me), step = stepFor(t.ask), top = Math.max(step, Math.min(me.budget, Math.round(t.ask * 1.25)));
    const mine = G.squad(me.id).filter(q => !k.swap.includes(q.i) && !D.refuses(q, seller)).sort((a, b) => b.o - a.o);
    return `${dial('cash', 'Money', k.cash, 0, top, step, money(k.cash))}
      <div class="swap"><b>Players in exchange</b>${k.swap.map(i => { const q = G.player(i); return `<div class="give">${pos(q.pos)} <span>${esc(q.n)} ${rt(q.o)}</span><span>worth ${money(D.swapValue(q, seller))} to them</span><button class="btn alt" data-do="unswap:${i}" aria-label="Take ${esc(q.n)} out">✕</button></div>`; }).join('')}
      ${k.swap.length < 2 ? `<label for="gf-swap" class="sr">Add one of your players</label><select id="gf-swap" data-in="addswap"><option value="">Add one of your players</option>${mine.map(q => `<option value="${q.i}">${esc(q.n)}, ${q.pos} ${q.o}, worth ${money(D.swapValue(q, seller))} to them</option>`).join('')}</select>` : ''}</div>
      ${!k.swap.length && G.squad(me.id).length >= M.MAX_SQUAD ? `<p class="hintline">Your squad is full: ${G.squad(me.id).length} players, and ${M.MAX_SQUAD} is the most. Add one of your players above, or make room first.</p>` : ''}${advice(p, t)}${scale(p, t, k)}
      <p class="fine">You have ${money(me.budget)} to spend.</p><button class="link" data-do="wishlist">Who would they like?</button><div id="gf-wish"></div><div class="foot"><button class="go" data-do="makeoffer">Make the offer</button><button class="btn alt" data-do="halfway">Meet halfway</button><button class="btn alt" data-do="player:${p.i}">Walk away</button></div>`;
  }
  const scale = (p, t, k) => { const v = D.offerValue(p, k); return `<div class="total" id="gf-total"><span>Your offer is worth <b>${money(v)}</b></span><span>They want ${money(t.ask)}</span><span class="meter"><i class="${v >= t.ask ? '' : v >= t.ask * .85 ? 'md' : 'lo'}" style="width:${clamp(v / t.ask * 100, 0, 100)}%"></i></span></div>`; };
  function playerPart(p, t, k) {
    const own = p.c === G.W.me, step = stepFor(t.wage), from = own ? 1 : 0, all = [1, 2, 3, 4, 5].filter(n => p.age + n < 42 || n === 1), longer = own ? all.filter(n => G.W.season + n > p.ct) : all, years = longer.length ? longer : all; // his new contract begins when the old one ends
    const deal = own ? '' : `<p>${p.c < 0 ? 'No transfer fee.' : `Agreed with ${esc(G.club(p.c).n)}: ${[t.deal.cash ? money(t.deal.cash) : '', ...t.deal.swap.map(i => esc(G.player(i).n))].filter(Boolean).join(' and ')}.`}</p>`;
    const full = !own && !t.deal.swap.length && !/^Your squad is full/.test(t.said) && G.squad(G.W.me).length >= M.MAX_SQUAD;
    return `${deal}${full ? `<p class="hintline">Your squad is full: ${G.squad(G.W.me).length} players, and ${M.MAX_SQUAD} is the most. Somebody must leave before he can sign.</p><p><button class="btn alt" data-do="makeroom">Choose who leaves</button></p>` : ''}${dial('wage', 'Wage a week', k.wage, Math.round(t.wage * .5), Math.round(t.wage * 1.4), step, money(k.wage))}
      <b class="lab">Contract until</b>${seg('years', years.map(n => [n, `June ${G.W.season + n + from}`]), k.years)}<b class="lab">His role</b>${seg('role', D.ROLES.map((r, i) => [i, r]), k.role)}
      <b class="lab">Release clause</b>${seg('clause', G.Clause.kinds().map(i => [i, G.Clause.KINDS[i]]), G.Clause.kindOf(k))}${G.Clause.sum(p, k) ? `<p class="fine">Whoever pays ${money(G.Clause.sum(p, k))} can have him, and you cannot refuse. He likes that.</p>` : ''}
      ${dial('bonus', 'Signing fee, paid once', k.bonus, 0, Math.max(10, t.bonus * 4), Math.max(1, stepFor(t.bonus)), money(k.bonus))}<div id="gf-like">${likes(t, k)}</div>
      <p class="fine">Wage room: ${money(Math.max(0, M.room() + (own ? p.w : 0)))} a week. Budget: ${money(G.club(G.W.me).budget - (own ? 0 : t.deal.cash))}. A role is a promise: leave him out and he will sulk.</p><div class="foot"><button class="go" data-do="makecontract">Offer the contract</button><button class="btn alt" data-do="hisway">Give him what he asks</button><button class="btn alt" data-do="player:${p.i}">Walk away</button></div>`;
  }
  const likes = (t, k) => { const a = D.appeal(t, k); return `<div class="total"><span>${a >= .995 ? 'He would sign this.' : a > .93 ? 'He is tempted.' : a > .82 ? 'He is not convinced.' : 'He would be offended.'}</span><span class="meter"><i class="${a >= .995 ? '' : a > .88 ? 'md' : 'lo'}" style="width:${clamp((a - .5) * 200, 4, 100)}%"></i></span></div>`; };

  /** Update numbers while a slider moves, without redrawing the slider itself. */
  function live(d) {
    const k = st().talk, p = G.player(k.i), t = D.open(p);
    $(`gf-${d}-v`).textContent = money(k[d]);
    if (t.stage === 'club') $('gf-total').outerHTML = scale(p, t, k); else $('gf-like').innerHTML = likes(t, k);
  }
  function signed(p, d) {
    const own = p.c === G.W.me, r = D.finish(p, d);
    if (!r.ok) return table();
    st().talk = null;
    [0, 4, 7, 12].forEach((n, i) => G.Sound.note(67 + n, { at: i * .08, t: .3, v: .13, type: 'triangle', wet: true }));
    U.refresh(); G.save();
    if (own) return playerSheet(p.i, r.text);
    const at = G.Squads.fits(p);
    U.sheet(`<h2>${esc(p.n)} is yours</h2>${plain(p)}<p>${esc(r.text)}</p>${settling(p)}${at ? `<p>He is on the bench. ${at.gain > 0 ? `As ${G.POS_NAME[at.pos].toLowerCase()} he is better than ${esc(at.out.n)} by ${at.gain}.` : `As ${G.POS_NAME[at.pos].toLowerCase()} he would play instead of ${esc(at.out.n)}.`}</p>` : ''}<div class="foot">${at ? `<button class="go" data-do="putin:${p.i}">Put him in the team</button>` : ''}<button class="${at ? 'btn alt' : 'go'}" data-do="seesquad">See the squad</button><button class="btn alt" data-do="close">Back to the market</button></div>`, true);
  }

  // ---------- bids for your players ----------
  function bidSheet(i, note = '') {
    const m = G.W.inbox[+i], p = m && G.player(m.p);
    if (!p) return U.closeSheet();
    st().bid = { i: +i, price: st().bid?.i === +i ? st().bid.price : Math.round(m.fee * 1.15) };
    U.sheet(`<div class="tbl"><h2>Talks with ${esc(G.club(m.c).n)}</h2>${plain(p)}<div class="speech" role="status">${esc(note || m.t + '.')}</div><p class="mood">Their patience ${dots(m.pat ?? 3)}</p>
      ${dial('price', 'Your price', st().bid.price, m.fee, Math.round(Math.max(m.fee, p.v) * 1.8), stepFor(m.fee), money(st().bid.price))}
      <div class="foot"><button class="go" data-do="askprice">Name this price</button><button class="btn alt" data-do="answer:${i}:yes">Accept ${money(m.fee)}</button><button class="btn alt" data-do="answer:${i}:no">Reject</button></div></div>`);
  }

  Object.assign(actions, {
    teach(id) { const p = G.player(+id), t = p && G.Settle.teach(p); if (!t) return; G.save(); playerSheet(id, t); },
    player: (id, note) => playerSheet(id, typeof note === 'string' ? note : ''),
    star(id) { const W = G.W, i = +id; W.shortlist = W.shortlist.includes(i) ? W.shortlist.filter(x => x !== i) : [...W.shortlist, i]; U.refresh(); playerSheet(i); G.save(); },
    list(id) { const p = G.player(+id); p.listed = p.listed ? 0 : 1; U.refresh(); playerSheet(id, p.listed ? 'On the transfer list. Bids arrive while a window is open.' : 'No longer for sale.'); G.save(); },
    release(id) { if (st().sure !== id) { st().sure = id; return playerSheet(id, 'Press Release again to confirm. You pay off part of his contract.'); } st().sure = null; const r = M.release(G.player(+id)); U.refresh(); if (r.ok) { U.closeSheet(); U.toast(r.text); G.save(); } else playerSheet(id, r.text); },
    talk: start,
    /** From full-squad talks straight to the list of all players. The talks stay open. */
    makeroom() { U.closeSheet(); st().sel = null; st().sq = 'men'; U.show('squad'); U.toast('Tap a player to sell, loan out or release him. Your talks stay open.'); },
    dial(v, el) { const d = el.dataset.d; if (d === 'price') { st().bid.price = +v; $('gf-price-v').textContent = money(+v); return; } st().talk[d] = +v; live(d); },
    nudge(a) { const [d, s] = a.split(':'), el = $('gf-' + d); el.value = +el.value + s * el.step; actions.dial(el.value, el); },
    addswap(v) { if (v) { st().talk.swap.push(+v); table(); } },
    unswap(i) { const k = st().talk; k.swap = k.swap.filter(x => x !== +i); table(); },
    halfway() { const k = st().talk, p = G.player(k.i), t = D.open(p), gap = t.ask - D.offerValue(p, k); k.cash = clamp(D.round(k.cash + (gap > 0 ? gap / 2 : gap)), 0, G.club(G.W.me).budget); table(); },
    wishlist() {
      const k = st().talk, p = G.player(k.i), list = D.wishes(p);
      $('gf-wish').innerHTML = list.length ? `<p class="lab">They would listen to:</p>${list.map(w => `<button class="btn alt" data-do="wish:${w.i}:${w.cash}">${esc(G.player(w.i).n)}${w.cash ? ` and ${money(w.cash)}` : ''}</button>`).join('')}` : `<p>${esc(G.club(p.c).n)} do not want any of your players. They want money.</p>`;
    },
    wish(v) { const [i, cash] = v.split(':').map(Number), k = st().talk; k.swap = [i]; k.cash = Math.min(cash, G.club(G.W.me).budget); table(); },
    makeoffer() {
      const k = st().talk, p = G.player(k.i), r = D.offer(p, k), t = D.open(p);
      if (r.ok) { G.Sound.note(76, { t: .25, v: .12, type: 'triangle' }); Object.assign(k, { wage: t.wage, years: t.years, role: t.role, bonus: t.bonus }); t.said = `${r.text} He asks for ${money(t.wage)} a week.`; }
      G.save(); table();
    },
    years(v) { st().talk.years = +v; table(); },
    role(v) { st().talk.role = +v; table(); },
    clause(v) { st().talk.cl = +v; table(); },
    payclause(id) { const p = G.player(+id), r = p && D.release(p); if (!r) return; G.save(); if (r.ok) start(id); else playerSheet(id, r.text); },
    hisway(v, el) { if (!U.sure(el, 'Tap again to sign')) return; const k = st().talk, t = D.open(G.player(k.i)); Object.assign(k, { wage: t.wage, years: t.years, role: t.role, bonus: t.bonus }); actions.makecontract(); },
    makecontract() { const k = st().talk, p = G.player(k.i), r = D.contract(p, k); if (r.ok) return signed(p, k); G.save(); table(); },
    bargain: i => { st().bid = null; bidSheet(i); },
    askprice() {
      const b = st().bid, m = G.W.inbox[b.i], r = M.haggle(m, b.price);
      G.save(); U.refresh();
      if (r.gone) { U.closeSheet(); U.toast(r.text); } else { b.price = Math.max(b.price, m.fee); bidSheet(b.i, r.ok ? `${r.text} Accept, or walk away.` : r.text); }
    },
  });
}
