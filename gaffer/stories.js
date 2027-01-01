// Gaffer: stories that grow out of the manager's own team. A forward who does not score, a new man who misses home, an old one who wants to stop: they only come up when they are true.
{
  const G = Gaffer, M = G.Market, S = G.Season, { clamp, rnd, pick, money } = G;
  const DRY = 6, MOST_DRY = 60;                    // matches without a goal until people talk about it
  const OLD = 34, LATE = 20, YOUNG = 21, GOING = 7.2; // an age to think of stopping; from which step on; a boy; a form that newspapers write about
  const BIGGER = 2.5, RAISE = 1.12, SHAKY = 38;     // how much more a club must attract than ours; what a better contract costs; the trust at which newspapers begin to write
  const mine = () => G.squad(G.W.me), club = () => G.club(G.W.me), own = p => p.lp < 0;
  const mood = d => mine().forEach(p => { p.mor = clamp(p.mor + d, 10, 100); }), board = d => { G.W.conf = clamp(G.W.conf + d, 0, 100); };
  const feel = (p, d) => { p.form = clamp(p.form + d, 4, 9.5); }, chance = q => Math.random() < q;
  const dry = () => { const d = G.W.dry; return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; };
  const flat = () => Math.round(Math.max(50, (club().rep - 60) * 12) * G.coin(club()));

  /** He stops in the summer, wherever he is then. Nobody pays for him any more. */
  function stop(p) { p.bye = 1; p.listed = 0; G.W.inbox = G.W.inbox.filter(m => m.k !== 'offer' || m.p !== p.i); }
  /** After a match of the manager's team: which forward still waits for a goal? */
  function after(X) {
    const us = X.h.c.id === G.W.me ? X.h : X.a, now = { ...dry() };
    for (const x of [...us.on, ...us.off]) if (x.g) delete now[x.p.i]; else if (x.pos === 'ST' && x.mins > 45) now[x.p.i] = Math.min(MOST_DRY, (now[x.p.i] || 0) + 1);
    G.W.dry = Object.fromEntries(Object.entries(now).filter(([i]) => G.player(+i)?.c === G.W.me));
  }
  /** A much bigger club that could want him. */
  const suitor = p => pick(G.W.clubs.filter(c => c.id !== G.W.me && G.Stature.big(c) && G.Stature.pull(c) > G.Stature.pull(club()) + BIGGER && G.Stature.suits(p, c)));
  const countryman = p => mine().find(q => q !== p && q.nat === p.nat);
  function rival() { const f = S.nextFixture(), o = f && G.club(f.h === G.W.me ? f.a : f.h); return o && G.Stance.derby(o, club()) ? o : null; }

  // `near`: a story of this kind comes before the everyday ones. `so`: only while this is true. `with`: what else the story has to remember. `gap`: steps until it may come again.
  const STORIES = {
    drought: { near: 1, gap: 14, who: () => mine().filter(p => dry()[p.i] >= DRY && !p.inj).sort((a, b) => dry()[b.i] - dry()[a.i])[0], t: 'He does not score', b: p => `${p.n} has not scored in ${dry()[p.i] || DRY} matches. The reporters ask if he keeps his place.`,
      o: [['"He plays, and he will score"', p => { p.mor += 10; feel(p, .3); G.Speech.promise(p); return 'He has read it. He wants to pay you back in one of the next three matches.'; }], ['Take him out of the line of fire', p => { p.mor -= 5; p.fit = clamp(p.fit + 10, 20, 100); G.W.dry = { ...dry(), [p.i]: 0 }; return 'A week of quiet, and nobody asks him about goals.'; }], ['Extra shooting every day', p => { p.a[1] = Math.min(99, +(p.a[1] + .6).toFixed(1)); G.refresh(p); p.fit = clamp(p.fit - 8, 20, 100); feel(p, chance(.5) ? .3 : -.1); return 'A hundred shots a day. The legs are heavy, the head is free.'; }]] },
    home: { near: 1, gap: 20, who: () => pick(mine().filter(p => own(p) && p.paid && p.nat !== club().ctry && p.mor < 78)), t: 'Far from home', b: p => `${p.n} is new here and finds it hard: the language, the flat, the food. He sits alone at lunch.`,
      o: [['Find him a teacher and a house', p => { if (club().budget < flat()) return 'The money is not there right now.'; G.Ledger.pay('other', -flat()); if (p.set && p.far) p.les = 1; p.mor += 14; feel(p, .15); return `It costs ${money(flat())}. After two weeks he orders his coffee by himself.`; }], ['Ask somebody to look after him', p => { const q = countryman(p); p.mor += q ? 11 : 4; if (q) q.mor = clamp(q.mor + 2, 10, 100); return q ? `${q.n} comes from the same country and takes him along.` : 'They try, but nobody speaks his language.'; }], ['He has to get through it', p => { const ok = chance(.4); p.mor += ok ? 4 : -9; return ok ? 'He bites his teeth together. It gets better.' : 'He counts the days until the summer.'; }]] },
    last: { near: 1, gap: 99, who: () => pick(mine().filter(p => own(p) && p.age >= OLD && p.ct <= G.W.season && !p.bye && G.W.step > LATE)), t: 'He thinks about stopping', b: p => `${p.n} (${p.age}) comes into your office. His contract ends in June, and he wonders if it is time to stop.`,
      o: [['Give him a great farewell', p => { stop(p); p.mor += 12; mood(4); board(2); return 'He stops in the summer. Until then every ground stands up for him.'; }], ['Ask him for one more year', p => { if (chance(.5)) { p.ct = G.W.season + 1; if (p.cl) p.cl = [p.cl[0], p.c, p.ct]; p.mor += 8; return 'He smiles. One more year, on the same wage.'; } stop(p); return 'He thanks you, but his knees have decided. He stops in the summer.'; }], ['Leave it to him', () => 'He nods and closes the door quietly.']] },
    courted: { near: 1, gap: 99, who: () => [...mine()].sort((a, b) => b.o - a.o).slice(0, 4).filter(p => own(p) && !p.paid && p.age > 18 && p.age < 30 && suitor(p))[0], with: p => ({ o: suitor(p)?.id }), t: 'A big club is watching', b: (p, m) => `${p.n} has heard that ${(G.club(m?.o) || club()).n} are watching him. He asks what you plan with him.`,
      o: [['"We build the team around you"', p => { const ok = p.mor > 45; p.mor += ok ? 10 : -4; return ok ? 'That is what he wanted to hear.' : 'He has heard that before.'; }], ['A better contract', p => { const more = Math.max(1, Math.round(p.w * (RAISE - 1))); if (more > M.room()) return 'There is no room for it in the wage budget. He is polite about it.'; p.w += more; p.mor += 14; return `${money(more)} more a week. He is proud to be here.`; }], ['"Then show them how good you are"', p => { const ok = chance(.6); feel(p, ok ? .4 : -.2); p.mor -= ok ? 0 : 6; return ok ? 'He takes it as a challenge and trains like never before.' : 'His head is somewhere else now.'; }]] },
    hero: { near: 1, gap: 20, who: () => mine().filter(p => p.age < YOUNG && p.form > GOING && p.st[0] > 3 && !p.inj).sort((a, b) => b.form - a.form)[0], t: 'Everybody wants to talk to him', b: p => `${p.n} is only ${p.age} and playing very well. Three newspapers and a shoe company have called.`,
      o: [['Keep them all away from him', p => { p.fit = clamp(p.fit + 5, 20, 100); p.mor -= 2; return 'He would have liked the shoes. But he sleeps well.'; }], ['One interview, then back to work', p => { p.mor += 6; return 'He thanks his mother, his coach and you.'; }], ['Let him enjoy it', p => { const ok = chance(.55); p.mor += 10; feel(p, ok ? .25 : -.6); return ok ? 'He grows with every camera.' : 'New car, new hair, and three passes that arrive nowhere.'; }]] },
    gloves: { near: 1, gap: 30, who: () => mine().filter(p => p.pos === 'GK' && own(p) && !p.inj && !p.vow && p.age > 20 && p.mor < 62 && !club().xi.includes(p.i)).sort((a, b) => b.o - a.o)[0], t: 'The second goalkeeper', b: p => `${p.n} trains hard every day and never plays. He asks for one match.`,
      o: [['Promise him one', p => { p.mor += 14; G.Speech.promise(p); return 'He is the first one on the training ground the next morning. He wants to start in one of the next three matches.'; }], ['"You are my number two"', p => { p.mor -= 5; return 'He knew it. At least you said it to his face.'; }], ['He may look for another club', p => { p.listed = 1; p.mor += 3; return 'He is on the transfer list, and thankful for the clear word.'; }]] },
    derby: { near: 1, gap: 6, so: () => !!rival(), with: () => ({ o: rival()?.id }), t: 'The city talks of nothing else', b: (p, m) => `The next match is the one against ${(G.club(m?.o) || club()).n}. The fans ask for an open training session.`,
      o: [['Open the gates', () => { mood(5); mine().forEach(p => { p.fit = clamp(p.fit - 2, 20, 100); }); return 'Thousands come and sing for an hour. Nobody has to explain this match to your players now.'; }], ['Train in secret', () => { mine().forEach(p => feel(p, .1)); board(-1); return 'Closed gates and three new free kicks.'; }], ['"A match like any other"', () => { mood(-1); mine().forEach(p => { p.fit = clamp(p.fit + 2, 0, 100); }); return 'Nobody believes you, but the legs are fresh.'; }]] },
    doubt: { near: 1, gap: 20, so: () => !G.W.relaxed && !G.Ultimatum.now() && G.W.conf < SHAKY && G.W.step > 8, t: 'Your name is in the papers', b: () => 'They write that you will not be here in the spring. Your players have read it too.',
      o: [['Tell the players it does not matter', () => { mood(4); return 'You tell it with a joke. They laugh, and that helps.'; }], ['Ask the board for a clear word', () => { const ok = chance(.5); board(ok ? 5 : -4); return ok ? 'The board stands behind you, in public.' : 'The answer is short: results count.'; }], ['Say nothing and work', () => { mine().forEach(p => feel(p, .06)); return 'The light in your office is on until midnight.'; }]] },
  };
  Object.assign(M.EVENTS, STORIES);
  /** What a file brings along. */
  function clean(w) {
    if (w.dry !== undefined) w.dry = w.dry && typeof w.dry === 'object' && !Array.isArray(w.dry) ? Object.fromEntries(Object.entries(w.dry).filter(([i, n]) => /^\d+$/.test(i) && Number.isInteger(n) && n >= 0 && n <= MOST_DRY)) : {};
    for (const p of w.players) if (p.bye !== undefined && p.bye !== 1) delete p.bye;
  }
  Object.assign(G, { Stories: { after, clean, IDS: Object.keys(STORIES) } });
}
