// Gaffer, part 4: transfers, contracts, the board, dressing-room decisions, and moving time forward.
{
  const G = Gaffer, { clamp, rnd, pick, sum, money } = G, S = G.Season;
  const MIN_SQUAD = 17, MAX_SQUAD = 40, REPLACE = 250, NEWS = 160; // pieces of news that are kept

  // ---------- price tags ----------
  /** What a club asks for a player, in thousands of euros. Stable: the same player shows the same tag until something changes. */
  const DEAR = 90000, STEEP = .6; // above this fee every million is harder to get: only once has more than 200 been paid
  function price(p, buyer) {
    if (p.c < 0) return 0;
    const W = G.W, rank = G.squad(p.c).filter(q => q.o > p.o).length, years = p.ct - W.season;
    let k = 1.08 + ((p.i * 37) % 17) / 100;
    if (rank < 3) k += .3; else if (rank < 7) k += .15; else if (rank > 15) k -= .1;
    if (years < 1) k *= .72; else if (years < 2) k *= .88;
    if (p.listed) k *= .82;
    if (p.age < 22 && p.pot > 85) k *= 1.2;
    let least = 0;
    if (p.c !== W.me || buyer) {
      const s = G.Stance.of(p, buyer);
      k *= G.Stance.factor(s); // the harder a club holds on, the dearer he is
      if (rank < 7 && p.o > 79 && !p.listed) least = (p.o - 74) ** 2 * REPLACE * (years < 1 ? .6 : 1) * (p.age > 34 ? .6 : 1); // an old star is worth little on paper, but he has to be replaced
    }
    const full = Math.max(least, p.v * k), v = full > DEAR ? DEAR + (full - DEAR) * STEEP : full, unit = v > 20000 ? 1000 : v > 2000 ? 250 : 50;
    return Math.min(G.Clause.of(p) || Infinity, Math.max(100, Math.round(v / unit) * unit));
  }
  const forSale = p => p.lp < 0 && p.c !== G.W.me;

  /** Would he come, and for how much a week? A reluctant player costs more; only a hopeless case says no outright. */
  function terms(p) {
    const me = G.club(G.W.me), from = p.c >= 0 ? G.club(p.c) : null, gap = from ? G.Stature.pull(from) - G.Stature.pull(me) : p.o - me.rep;
    const starter = G.squad(me.id).filter(q => q.o >= p.o).length < 11, eu = G.W.eu.ucl.teams.includes(me.id);
    const main = from && from.id !== me.id && G.Stature.big(from) && G.squad(from.id).filter(q => q.o > p.o).length < 5, foe = main && G.Stance.derby(from, me), cl = from && !eu && p.o > 79 && G.W.eu.ucl.teams.includes(from.id);
    const keen = clamp(72 - gap * 7 + (starter ? 12 : -14) + (eu ? 10 : 0) - (p.o - me.rep > 5 ? 14 : 0) + (p.listed ? 12 : 0) - (main && p.mor >= 45 ? 24 : 0) - (foe ? 20 : 0) - (cl ? 15 : 0) + (from ? G.Stance.heart(p) * 20 : 0), 0, 100);
    const fresh = from && p.paid > 1; // he changed clubs this very season
    const wage = Math.round(Math.max(G.wageFor(p, me), p.w * 1.08) * (gap > 0 ? 1 + gap * .03 : 1) * (1 + Math.max(0, 40 - keen) * .008));
    return { wage, keen, no: fresh ? `He has only just joined ${from.n}.` : keen < 8 ? foe ? `He would never leave ${from.n} for you.` : cl ? 'He wants to play in the Champions League.' : (gap > 4 ? 'He only wants to join a bigger club.' : 'He does not think he would play enough.') : null };
  }
  const room = () => G.club(G.W.me).wageCap - G.wages(G.W.me) - G.Staff.wages();

  function sell(p, to, fee) {
    const W = G.W, me = G.club(W.me);
    if (G.squad(me.id).length <= MIN_SQUAD || !G.Club.spare(p)) return false;
    G.Ledger.pay('sold', fee); G.Ledger.moved('o', p, to.id, fee); to.budget = Math.max(0, to.budget - fee);
    const star = G.squad(me.id).filter(q => q.o > p.o).length < 3;
    p.listed = 0; delete p.role; p.ct = W.season + 3 + Math.floor(rnd(2)); p.w = G.wageFor(p, to); p.mor = 72;
    G.Globe.deal(p, me, to, fee); G.Fans.sold(p, to); G.move(p, to.id);
    news(`${p.n} joins ${to.n} for ${money(fee)}.`, 1);
    if (star) { W.conf = clamp(W.conf - 4, 0, 100); G.squad(me.id).forEach(q => { q.mor = clamp(q.mor - 3, 10, 100); }); }
    return true;
  }
  function release(p) {
    const me = G.club(G.W.me), cost = Math.round(p.w * 52 * Math.max(.3, p.ct - G.W.season) * .35);
    if (p.lp >= 0) return { text: 'He is only on loan with you.' };
    if (G.squad(me.id).length <= MIN_SQUAD) return { text: 'You need at least 17 players.' };
    if (!G.Club.spare(p)) return { text: 'He is your last goalkeeper. Find another one first.' };
    if (cost > me.budget) return { text: `Paying off his contract costs ${money(cost)}.` };
    G.Ledger.pay('off', -cost); G.Ledger.moved('r', p, -1); G.Fans.sold(p, null); p.free = 1; G.move(p, -1);
    return { ok: true, text: `Released. The pay-off cost ${money(cost)}.` };
  }

  // ---------- the rest of the market ----------
  const YARD = 60, WEAK = 5, KEEPER = .4; // the man at this place among all of his position is the yardstick; so many of the weakest places come into question; how often a goalkeeper is one of them
  const GOALS = { ST: 3, LW: 2, RW: 2, AM: 1.5 }; // everybody looks for goals: so much better have the men in front to be before a club is content
  /** How good a good man is in every position: there are fewer great full-backs than great strikers, and no club is weak because of that. */
  const usual = () => Object.fromEntries(G.POS.map(pos => { const l = G.W.players.filter(p => p.pos === pos && p.c >= 0).map(p => p.o).sort((a, b) => b - a); return [pos, l[Math.min(YARD, l.length - 1)] || 0]; }));
  /** One of the places where a club is weak: [position, rating of the man who plays there now]. With two centre-backs the second one counts. A new goalkeeper is seldom what they look for. */
  function need(c, yard) {
    const list = G.squad(c.id), seen = {}, places = G.slotsOf(c.tac).filter(([pos]) => pos !== 'GK' || Math.random() < KEEPER).map(([pos]) => {
      const nth = seen[pos] = (seen[pos] ?? -1) + 1, men = list.filter(p => p.pos === pos || G.familiar(p.pos, pos) > .95).map(p => G.rate(p, pos)).sort((a, b) => b - a);
      return [pos, men[nth] || 0];
    });
    const enough = ([pos, level]) => level - yard[pos] - (GOALS[pos] || 0);
    return places.sort((a, b) => enough(a) - enough(b))[Math.floor(rnd(WEAK))];
  }
  const BUSY = 5, TALK = 40000, LOCAL = 5000; // tries for every deal of a day, about half of them succeed; from which fee the news tells of a transfer, anywhere and in the manager's league
  function trade(deals) {
    const W = G.W, buyers = W.clubs.filter(c => c.id !== W.me && c.budget > 2500 && G.squad(c.id).length < 30), yard = deals && usual();
    for (let i = 0; i < deals * BUSY; i++) {
      const c = G.weighted(buyers, b => b.budget ** .7), [pos, level] = need(c, yard);
      const list = W.players.filter(p => p.pos === pos && p.c >= 0 && p.c !== W.me && p.c !== c.id && p.lp < 0 && !p.paid && p.o > level && p.o < c.rep + 6 && !G.Settle.lately(p) && p.age < 33 && G.Stature.comes(p, c) && G.squad(p.c).length > 20);
      const open = list.sort((a, b) => b.o - a.o).slice(0, 14).filter(q => G.Stance.of(q, c).level < G.Stance.CLOSED || (G.Clause.of(q) && G.Clause.of(q) <= G.Stature.most(c))), p = open.length && pick(open), fee = p && price(p, c);
      if (!p || fee > G.Stature.most(c)) continue;
      const from = G.club(p.c), lg = G.club(W.me).lg, bid = W.talks[p.i], eyed = W.shortlist.includes(p.i) || bid?.deal || bid?.pat < 4; // on his list, or he has made an offer
      c.budget -= fee; from.budget += Math.round(fee * .8);
      delete W.talks[p.i]; // a price agreed with his old club no longer counts
      p.paid = fee; p.ct = W.season + 4; p.w = G.wageFor(p, c); p.listed = 0;
      G.Globe.deal(p, from, c, fee); G.move(p, c.id);
      if (eyed) news(`${p.n} was on your list, but ${c.n} were faster: ${money(fee)}.`, 1);
      else if (fee > TALK || (fee > LOCAL && [c.lg, from.lg].includes(lg))) news(`${p.n}: ${from.n} to ${c.n}, ${money(fee)}.`);
    }
  }
  /** Nobody pays much more for a man than you paid for him this very season. Signing free players to sell them on is no gold mine. */
  const fair = (p, fee) => p.paid ? Math.min(fee, Math.max(p.paid * 1.1, p.v * .2)) : fee;
  /** Other clubs bid for the manager's men. `share` is how much of a full round this day counts for. */
  function suitors(share = 1) {
    const W = G.W;
    if (W.inbox.filter(m => m.k === 'offer').length > 3) return;
    for (const p of G.squad(W.me)) {
      if (p.lp >= 0 || p.bye || W.inbox.some(m => m.p === p.i) || (p.paid && !p.listed)) continue;
      const freed = G.Clause.wanted(p), due = Math.random() < freed * share, chance = p.listed ? .42 : p.o > 72 ? .035 : .014;
      if (!due && Math.random() > chance * share) continue;
      const fee = due ? G.Clause.of(p) : Math.round(fair(p, p.v * (p.listed ? rnd(.72, 1.08) : rnd(.95, 1.4))) / 100) * 100;
      const to = W.clubs.filter(c => c.id !== W.me && G.Stature.most(c) >= fee && G.Stature.suits(p, c) && G.Stature.comes(p, c));
      if (!to.length || fee < 100) continue;
      const c = pick(to);
      W.inbox.push({ k: 'offer', p: p.i, c: c.id, fee, ...(due ? { cl: 1 } : {}), t: due ? `${c.n} pay the release clause of ${p.n}: ${money(fee)}` : `${c.n} bid ${money(fee)} for ${p.n}` });
    }
  }
  function answer(m, how) {
    const W = G.W, p = G.player(m.p), c = G.club(m.c);
    const drop = () => { W.inbox = W.inbox.filter(x => x !== m); };
    if (!p || p.c !== W.me) { drop(); return 'That offer is no longer on the table.'; }
    if (how === 'yes') { if (!sell(p, c, m.fee)) return G.Club.spare(p) ? 'You need to keep at least 17 players.' : 'He is your last goalkeeper. Find another one first.'; drop(); return `${p.n} has gone to ${c.n} for ${money(m.fee)}.`; }
    drop();
    if (m.cl) { // his club cannot say no, only he can
      if (G.Clause.stays(p, c)) { p.mor = clamp(p.mor + 4, 10, 100); return `${p.n} listens to you and stays.`; }
      return sell(p, c, m.fee) ? `${p.n} thanks you for everything and goes to ${c.n} for ${money(m.fee)}.` : `${p.n} stays: without him you would not have a team.`;
    }
    if (!p.listed && G.Stature.pull(c) > G.Stature.pull(G.club(W.me)) + 2) { p.mor = clamp(p.mor - 9, 10, 100); return `Rejected. ${p.n} is a little disappointed.`; }
    return 'Rejected.';
  }

  /** Name your price for a bid. The buyer has a hidden limit and little patience. */
  function haggle(m, price) {
    const W = G.W, p = G.player(m.p), c = G.club(m.c);
    if (!p || p.c !== W.me) { W.inbox = W.inbox.filter(x => x !== m); return { gone: 1, text: 'That offer is no longer on the table.' }; }
    m.max ||= Math.min(Math.max(m.fee, G.Stature.most(c)), Math.round(Math.max(m.fee, fair(p, p.v * .9)) * (p.paid ? rnd(1.02, 1.1) : rnd(1.04, 1.32)) / 100) * 100);
    m.pat ??= 3;
    if (price <= m.fee) return { text: `${c.n} are already offering that.` };
    if (price <= m.max) { m.fee = price; m.t = `${c.n} agree to pay ${money(price)} for ${p.n}`; return { ok: true, text: `${c.n} agree to ${money(price)}.` }; }
    if (--m.pat <= 0 || price > m.max * 1.8) { W.inbox = W.inbox.filter(x => x !== m); return { gone: 1, text: `${c.n} have pulled out of the deal for ${p.n}.` }; }
    m.fee = Math.max(m.fee, Math.round((m.fee + (m.max - m.fee) * rnd(.35, .7)) / 100) * 100);
    m.t = `${c.n} raise it to ${money(m.fee)} for ${p.n}`;
    return { text: `Too much for them. They come back with ${money(m.fee)}.` };
  }

  // ---------- decisions ----------
  const mine = () => G.squad(G.W.me);
  const mood = (d, who = () => true) => mine().filter(who).forEach(p => { p.mor = clamp(p.mor + d, 10, 100); });
  /** Words help those who are down, and only up to a point: a losing team is not talked into joy. */
  const comfort = (to, part) => mine().forEach(p => { if (p.mor < to) p.mor += (to - p.mor) * part; });
  const board = d => { G.W.conf = clamp(G.W.conf + d, 0, 100); };
  const cash = (k, kind = k < 0 ? 'other' : 'deal') => G.Ledger.pay(kind, k);
  const scale = () => Math.round(Math.max(500, Math.round(G.club(G.W.me).rep - 63) * 260) * G.coin(G.club(G.W.me)));
  // `who` picks a player for the event; without a match the event is skipped.
  const EVENTS = {
    minutes: { who: () => mine().filter(p => p.lp < 0 && p.o > G.club(G.W.me).rep - 2 && p.mor < 52 && !p.inj).sort((a, b) => a.mor - b.mor)[0], t: 'Knock on the door', b: p => `${p.n} wants to know why he is not playing more.`,
      o: [['Promise him a start soon', p => { p.mor += 20; G.Speech.promise(p); return 'He leaves smiling. He wants to start in one of the next three matches.'; }], ['Tell him to earn it', p => { const hit = Math.random() < .5; p.mor += hit ? 8 : -10; return hit ? 'He takes it well and trains hard.' : 'He is not impressed.'; }], ['Put him up for sale', p => { p.listed = 1; p.mor -= 6; return 'He is on the transfer list.'; }]] },
    kid: { who: () => mine().filter(p => p.age < 21 && p.pot > p.o + 6).sort((a, b) => b.pot - a.pot)[0], t: 'The young one', b: p => `Your coaches say ${p.n} (${p.age}) is ready for extra sessions with the first team.`,
      o: [['Give him the sessions', p => { for (let i = 0; i < 8; i++) p.a[i] = Math.min(99, p.a[i] + .8); G.refresh(p); p.fit -= 10; return 'A few steps forward, and heavy legs this week.'; }], ['Protect him, no rush', p => { p.mor += 6; p.pot = Math.min(96, p.pot + 1); return 'Patience. His ceiling just went up.'; }]] },
    tired: { who: () => mine().filter(p => G.fit(p) < 72 && p.o > G.club(G.W.me).rep - 1 && !p.inj)[0], t: 'From the medical room', b: p => `${p.n} is running on empty. The physio wants him rested.`,
      o: [['Send him home for the week', p => { p.fit = Math.min(100, p.fit + 24); return 'He comes back fresh.'; }], ['He plays through it', p => { if (Math.random() < .3) { G.Days.hurt(p, 3); return 'He pulls up in training. Out for three weeks.'; } p.mor += 5; return 'He says he feels fine.'; }]] },
    tour: { t: 'The commercial team calls', b: () => `A sponsor will pay ${money(scale())} for a two-day trip abroad this week.`,
      o: [['Take the money', () => { cash(scale()); mine().forEach(p => { p.fit = Math.max(40, p.fit - 9); }); return 'The budget grows. The legs are heavier.'; }], ['Training comes first', () => { mood(4); return 'The players appreciate it.'; }]] },
    press: { t: 'Press conference', b: () => 'A reporter asks if your side can really reach the target the board has set.',
      o: [['"We will do better than that"', () => { board(4); mood(3); G.W.brag = 1; return 'The board loves the ambition. Now win the next match.'; }], ['"One match at a time"', () => { mood(2); return 'Calm. The dressing room likes calm.'; }], ['"We need reinforcements"', () => { if (Math.random() < .5) { cash(scale() * 2); return `The board hears you and adds ${money(scale() * 2)}.`; } board(-6); return 'The board would rather have heard that in private.'; }]] },
    dinner: { t: 'Team spirit', b: () => 'The captain suggests a team dinner instead of the evening video session.',
      o: [['Dinner it is, on the club', () => { mood(7); return 'A long table and a lot of laughing. Morale is up.'; }], ['Video session stays', () => { mine().forEach(p => { p.form = clamp(p.form + .15, 4, 9.5); }); mood(-3); return 'Grumbling, but they learn something.'; }]] },
    slump: { when: () => G.club(G.W.me).form.slice(-3).join('') === 'LLL', t: 'Three defeats in a row', b: () => 'The dressing room is quiet. What do they need from you?',
      o: [['An arm round the shoulder', () => { comfort(60, .4); return 'Heads come up again.'; }], ['The truth, loudly', () => { const ok = Math.random() < .55; ok ? comfort(66, .6) : mood(-7); return ok ? 'That woke them up.' : 'Some of them took it badly.'; }], ['A day off', () => { comfort(60, .2); mine().forEach(p => { p.fit = Math.min(100, p.fit + 8); }); return 'Fresh air. It helps.'; }]] },
    hot: { when: () => G.club(G.W.me).form.slice(-4).join('') === 'WWWW', t: 'Four wins on the trot', b: () => 'The board is delighted and offers you something extra.',
      o: [['More transfer money', () => { cash(scale() * 2); return `${money(scale() * 2)} added to the budget.`; }], ['A bonus for the players', () => { mood(8); return 'The squad would run through walls for you.'; }], ['Room for wages', () => { const c = G.club(G.W.me); c.wageCap = Math.round(c.wageCap * 1.04); return 'The wage budget goes up by 4%.'; }]] },
    academy: { t: 'Academy proposal', b: () => `The academy director asks for ${money(scale())} to scout one special teenager.`,
      o: [['Back the academy', () => { if (G.club(G.W.me).budget < scale()) return 'The money is not there right now.'; cash(-scale()); const p = S.academy(G.club(G.W.me)); p.pot = Math.min(94, Math.max(p.pot, 82) + Math.floor(rnd(6))); return `${p.n} (17, ${p.pos}) joins. The coaches think he could become very good.`; }], ['Not this year', () => 'He understands. Maybe next season.']] },
    grass: { t: 'The groundsman', b: () => 'The pitch is wearing out. He can cut it long and heavy, or short and fast for the next weeks.',
      o: [['Short and fast', () => { mood(6, p => p.a[2] > 78); return 'Your passers love it.'; }], ['Long and heavy', () => { mood(6, p => p.a[6] > 78); return 'Your strong players love it.'; }]] },
    summon: { fixed: 1, t: 'The board has called you in', b: () => { const w = G.Ultimatum.now(); return w ? `They want ${w.need} points from the next ${w.left > 1 ? `${w.left} league matches` : 'league match'}. What do you tell them?` : 'They have calmed down again. What do you tell them?'; },
      o: [['"You will get your points"', () => { mood(2); return 'Short and clear. Now the team has to show it.'; }], ['"The players have to do more"', () => { const ok = Math.random() < .4; mood(ok ? 4 : -5); return ok ? 'It is in the papers the next day, and the players take it as a challenge.' : 'It is in the papers the next day. The players do not like it.'; }], ['"It is my fault, not theirs"', () => { mood(5); board(-2); return 'The players will not forget that. The board has heard it, too.'; }]] },
  };
  const GAP = { slump: 8, hot: 24, academy: 36 }, USUAL = 12; // steps of the calendar until the same thing may happen again
  const again = k => (G.W.seen[k] ?? -99) < G.W.step - (GAP[k] || EVENTS[k].gap || USUAL);
  /** Is there somebody it is about, and is it true today? */
  const live = E => (!E.so || E.so()) && (!E.who || !!E.who()), NEAR = .6; // how often a story of the team itself comes before an everyday one
  /** Something unexpected, with the given chance. */
  function decide(chance = .34) {
    const W = G.W;
    if (W.inbox.some(m => m.k === 'event')) return;
    const urgent = ['slump', 'hot'].filter(k => EVENTS[k].when() && again(k));
    if (!urgent.length && Math.random() > chance) return;
    const open = Object.keys(EVENTS).filter(k => !EVENTS[k].when && !EVENTS[k].fixed && again(k)), near = open.filter(k => EVENTS[k].near && live(EVENTS[k]));
    const id = urgent[0] || (near.length && Math.random() < NEAR ? pick(near) : pick(open.filter(k => !EVENTS[k].near)));
    if (!id) return;
    const E = EVENTS[id], p = E.who ? E.who() : null;
    if (E.who && !p) return;
    W.seen[id] = W.step;
    W.inbox.unshift({ k: 'event', id, p: p ? p.i : -1, t: E.t, ...E.with?.(p) });
  }
  const eventOf = m => { const E = EVENTS[m.id], p = m.p >= 0 ? G.player(m.p) : null; return { t: E.t, p, body: E.b(p || {}, m), opts: E.o.map(o => o[0]) }; };
  function resolve(m, i) {
    const p = m.p >= 0 ? G.player(m.p) : null, away = m.p >= 0 && p?.c !== G.W.me; // he may have been sold in the meantime
    const out = away ? 'He is no longer with you.' : EVENTS[m.id].o[i][1](p, m);
    if (p && !away) p.mor = clamp(p.mor, 10, 100);
    G.W.inbox = G.W.inbox.filter(x => x !== m);
    return out;
  }
  function news(t, me = 0) { const W = G.W; W.news.unshift({ t, me, w: W.step, s: W.season, d: W.day }); if (W.news.length > NEWS) W.news.length = NEWS; }

  // ---------- the board ----------
  const PRIZE = { L: 1, E: 1.6, K: 3, C: .8 };
  const EARLY = 5, SOON = .06; // league matches before the table means something; how fast the board comes round to what the table says
  /** What the board thinks of this place in the table: 55 where the target is just reached, 90 for the top. */
  const standing = () => { const W = G.W, d = W.target.slack - S.position(); return d < 0 ? Math.max(5, 50 + d * 6) : 55 + 35 * d / Math.max(1, W.target.slack - 1); };
  function verdict(M, comp) {
    const W = G.W, home = M.h.c.id === W.me, us = home ? M.h : M.a, them = home ? M.a : M.h, d = us.goals - them.goals;
    const res = d > 0 ? 'W' : d < 0 ? 'L' : 'D', gap = us.c.rep - them.c.rep + (home ? 1.5 : -1.5);
    board({ W: 2.6 - gap * .13, D: -.4 - gap * .16, L: -2.8 - gap * .2 }[res]);
    if (comp === 'L' && W.lg[us.c.lg]?.tab[us.c.id].p > EARLY) board((standing() - W.conf) * SOON);
    if (res === 'W') cash(Math.round(scale() * .16 * PRIZE[comp]), 'win');
    if (home) cash(Math.round(G.Club.tickets(us.c) * (M.opts.neutral ? 1 : G.Fans.takings(us.c, them.c, comp))), 'tix');
    G.Fans.after(M, comp);
    if (W.brag && res !== 'D') { W.brag = 0; board(res === 'W' ? 3 : -5); news(res === 'W' ? 'You promised more than the target, and you won. The board likes that.' : 'You promised more than the target, and then you lost. The board has not forgotten.', 1); }
    W.career.p++; W.career[res.toLowerCase()]++;
    if (comp === 'L') G.Ultimatum.after({ W: 3, D: 1, L: 0 }[res]);
    return res;
  }
  const mark = M => { const d = M.h.goals - M.a.goals; M.h.c.form.push(d > 0 ? 'W' : d < 0 ? 'L' : 'D'); M.a.c.form.push(d < 0 ? 'W' : d > 0 ? 'L' : 'D'); [M.h, M.a].forEach(s => { if (s.c.form.length > 6) s.c.form.shift(); }); };
  const sacked = () => G.Ultimatum.over();
  /** Clubs that would hire you after leaving a job. */
  function vacancies() {
    const W = G.W, now = G.club(W.me).rep, wins = W.career.w / Math.max(1, W.career.p);
    const open = W.clubs.filter(c => c.lg && c.id !== W.me).sort((a, b) => b.rep - a.rep), fit = open.filter(c => c.rep < now + (wins - .4) * 8 + 1);
    return (fit.length > 4 ? fit : open.slice(-8)).slice(0, 14).sort(() => Math.random() - .5).slice(0, 3).map(c => c.id);
  }
  /** The manager goes to another club. `late`: in the middle of a season. */
  function takeJob(id, late) {
    const W = G.W;
    for (const p of G.squad(W.me)) p.listed = 0; // the men he leaves behind are not his to sell any more
    W.woo = null;
    G.Annals.keep();
    delete W.staff; delete W.warn; W.me = id; W.brag = 0; W.build = null; W.log = {}; W.conf = 60; W.inbox = []; W.shortlist = W.shortlist.filter(i => G.player(i) && G.player(i).c !== id); W.talks = {}; W.ask = null; W.asked = null; W.youth = null;
    G.Days.moved();
    if (W.mon) W.mon = { ...W.mon, own: 0 };
    const c = G.club(id);
    delete c.boss;
    G.squad(id).forEach(p => { if (!p.w) p.w = G.wageFor(p, c); });
    G.People.mark(true);
    c.xi = G.autoXI(G.squad(id), c.tac);
    c.wageCap = G.wageRoom(id);
    W.target = S.target(id, late);
  }

  // ---------- time ----------
  /**
   * Play every match of the current step. `live` is the manager's finished match (or null when not involved).
   * Returns the other results so the screen can show them.
   */
  function playStep(live) {
    const W = G.W, step = W.cal[W.step], out = [], fresh = step.k === 'pre' && W.day === undefined; // a new career starts just before the season
    G.Selector.finish(); // the calendar goes on: what is left of the summer tournament is played without him
    G.Days.reach();
    G.Club.keepers();
    G.Annals.book(); // before the round: a new yearbook must not count these matches twice
    if (step.k !== 'pre' && step.k !== 'end') for (const m of S.matches(step)) {
      const own = m.h === W.me || m.a === W.me;
      const M = own && live ? live : G.Match.create(G.club(m.h), G.club(m.a), { ...m.opts, auto: true }).run();
      m.done(M); if (own) { G.Speech.keep(M); G.Stories.after(M); } G.Match.settle(M, m.comp); // promises first: afterwards a ban for this match is already served
      mark(M);
      if (m.comp === 'L' && m.key === G.club(W.me).lg) { G.Honours.note(M); G.Weekly.note(M); }
      if (own) { verdict(M, m.comp); G.Honours.own(M); G.Annals.own(M, m.comp); G.Medals.match(M); }
      out.push({ h: m.h, a: m.a, s: [M.h.goals, M.a.goals], pens: M.pens, comp: m.comp, key: m.key, own, win: M.winner() });
    }
    if (step.k === 'L' && G.club(W.me).lg) { const L = W.lg[G.club(W.me).lg]; G.Weekly.close(S.roundOf(L.rounds.length, step)); }
    const next = W.cal[W.step + 1];
    if (!next || next.k === 'end') G.Honours.close(step, next);
    G.Days.played(step, out.some(r => r.own));
    G.Diary.expire(G.Days.now() + 1); // the press conference before a match is over when it is played
    W.step++;
    W.inbox = W.inbox.filter(m => { const E = m.k === 'event' && EVENTS[m.id]; return !E || !((E.when && !E.when()) || (E.so && !E.so()) || (m.p >= 0 && G.player(m.p)?.c !== W.me)); }); // three defeats in a row are no question any more after a win
    if (step.k === 'L' && !step.mid) S.develop(G.Days.effort()); // once a week: on the Wednesdays only the long leagues play
    if (fresh) { trade(26); suitors(); }
    if (!S.inWindow() && W.step % 9 === 0) W.talks = {};
    if (step.k !== 'pre') G.Club.works();
    if (step.k === 'L' && !step.mid) G.Dugout.week();
    G.Club.keepers();
    G.Squads.next();
    G.Medals.check(); // signings and awards are reached without a match
    return out;
  }

  Object.assign(G, { Market: { price, terms, room, sell, release, answer, haggle, eventOf, resolve, news, forSale, sacked, vacancies, takeJob, playStep, trade, suitors, decide, EVENTS, MIN_SQUAD, MAX_SQUAD } });
}
