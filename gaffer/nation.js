// Gaffer: the pages of a national team in the summer. Who asks, the eleven and how they play, the match with two stops to change something, and how it went (the rules are in selector.js).
{
  const G = Gaffer, U = G.UI, X = G.Selector, N = G.Nations, T = G.Tactics, { esc, actions } = U, STYLES = T.STYLES.map(([k, n]) => [k, n]);
  let all = new Map(); // every country as it is now: to work it out takes a phone a moment, so it is done once for a page
  const title = n => `${N.CUPS[n.t.cup].n} ${n.s}`, country = k => `<span>${N.name(k)}</span>`, rated = k => Math.round(all.get(k)?.v || 0);
  const select = (id, label, list, now, more = '') => `<label for="gf-nat-${id}">${label}<select id="gf-nat-${id}" data-in="nat${id}" ${more}>${list.map(([v, t]) => `<option value="${v}" ${String(v) === String(now) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const how = tac => select('m', 'Mentality', T.MOODS.map(m => [m, T.MENTALITY[m].n]), tac.m) + select('s', 'Style of play', STYLES, tac.s);
  const head = (a, b) => `<h2>${a}</h2><p>${b}</p>`;
  /** Somebody asks him. */
  const asked = n => `${head(title(n), 'While your club is on holiday you could lead a national team. You choose the eleven and how they play, match by match.')}
    <div class="natasks">${n.of.map(k => `<button class="row" data-do="natake:${k}"><span>${country(k)}<small>${`Rating ${rated(k)}, number ${n.t.teams.map(rated).filter(v => v > rated(k)).length + 1} of ${n.t.teams.length}`}</small></span></button>`).join('')}</div>
    <div class="foot"><button class="btn alt" data-do="natno">No, I need a holiday</button></div>`;
  /** The group he is in, until the knockout begins. */
  function group(n) {
    const g = n.t.groups.find(l => l.includes(n.k)), l = [...g].sort(N.order(n.t, all));
    return n.t.left || n.t.end ? '' : `<table class="league natgroup"><tr><th></th><th class="l">Country</th><th>Pts</th><th>GD</th></tr>${l.map((k, i) => `<tr class="${k === n.k ? 'me' : ''}"><td>${i + 1}</td><td class="l">${country(k)}</td><td><b>${n.t.tab[k][0]}</b></td><td>${n.t.tab[k][1] > 0 ? '+' : ''}${n.t.tab[k][1]}</td></tr>`).join('')}</table>`;
  }
  const log = n => n.log.length ? `<ul class="natlog">${n.log.map(([stage, k, a, b, pens]) => `<li><small>${stage}</small>${country(k)}<b>${a}–${b}</b>${pens ? `<small>${pens === 1 ? 'won on penalties' : 'lost on penalties'}</small>` : ''}</li>`).join('')}</ul>` : '';
  function ready(n, x) {
    const men = all.get(n.k).men, by = new Map(men.map(p => [p.i, p])), places = X.slots(n.tac), word = (p, at) => `${esc(p.n)}, ${Math.round(G.rate(p, at))}`;
    return `${head(country(n.k), `<span>${title(n)}</span> · <span>${x.stage}</span>`)}${group(n)}${log(n)}
      <p class="natnext"><span>Next:</span> <b>${country(x.opp)}</b> <span>${`Rating ${rated(x.opp)}, you have ${rated(n.k)}`}</span></p>
      <div class="opts">${select('f', 'Formation', Object.keys(G.FORMATIONS).map(f => [f, f]), n.tac.f)}${how(n.tac)}</div>
      <details><summary>Your eleven</summary><div class="nateleven">${n.xi.map((id, i) => { const at = places[i][0], list = men.filter(p => (p.pos === 'GK') === (at === 'GK')).sort((a, b) => G.rate(b, at) - G.rate(a, at)); return `<label for="gf-nat-p${i}">${U.pos(at)}<select id="gf-nat-p${i}" data-in="natput" data-slot="${i}" aria-label="${G.POS_NAME[at]}">${(by.has(id) && !list.includes(by.get(id)) ? [by.get(id), ...list] : list).map(p => `<option value="${p.i}" ${p.i === id ? 'selected' : ''}>${word(p, at)}</option>`).join('')}</select></label>`; }).join('')}</div></details>
      <div class="foot"><button class="go" data-do="natkick">Kick off</button><button class="btn alt" data-do="close">Later</button></div>`;
  }
  const score = (n, m) => `<div class="natscore"><b>${country(n.k)}</b><strong>${m.us}–${m.them}</strong><b>${country(m.opp)}</b></div><p class="fine">${m.done ? (m.pens ? `${m.pens[0]}-${m.pens[1]} on penalties` : 'Full-time') : m.half ? 'Half-time' : `Minute ${m.min}`} · ${`Shots ${m.shots[0]}-${m.shots[1]}, ${m.ball}% of the ball`}</p>
    ${m.goals.length || m.reds.length ? `<ul class="natgoals">${[...m.goals.map(e => [...e, '']), ...m.reds.map(e => [...e, 'Red card'])].sort((a, b) => a[0] - b[0]).map(([at, i, who, red]) => `<li class="${i ? 'them' : ''}"><span>${at}'</span> <b translate="no">${esc(who)}</b>${red ? ` <small>${red}</small>` : ''}</li>`).join('')}</ul>` : ''}`;
  const during = (n, m) => `${head(`<span>${m.stage}</span>`, title(n))}${score(n, m)}<p>${m.us < m.them ? 'You are behind. What do you change?' : m.us > m.them ? 'You are ahead. What do you change?' : 'It is level. What do you change?'} The assistant brings on fresh men.</p><div class="opts">${how(n.tac)}</div><div class="foot"><button class="go" data-do="naton">Play on</button></div>`;
  const after = (n, m) => `${head(`<span>${m.stage}</span>`, title(n))}${score(n, m)}<div class="foot"><button class="go" data-do="natseen">Continue</button></div>`;
  function end(n) {
    const far = n.t.reach[n.k], won = far === 6;
    return `${head(won ? 'Champions!' : 'Your summer is over', `<span>${title(n)}</span> · ${country(n.k)}`)}<p>${won ? 'The whole country is on the streets, and your name is everywhere.' : `You reached the ${N.REACH[far]}. They thank you for these weeks.`}</p>${log(n)}<div class="foot"><button class="go" data-do="natend">Back to the club</button></div>`;
  }
  function open() {
    all = N.byName(N.teams());
    const n = X.sound(all) && X.job();
    if (!n) return U.closeSheet();
    const m = X.look(), x = X.next();
    U.sheet(`<div class="nat">${!n.k ? asked(n) : m ? m.done ? after(n, m) : during(n, m) : x ? ready(n, x) : end(n)}</div>`);
  }
  /** The line on the front page. */
  function row() {
    const n = X.job(), x = n?.k && X.next();
    return n ? `<button class="row" data-do="nation">${n.k ? `<span>${country(n.k)}<small>${x ? `<span>Next match:</span> ${country(x.opp)}` : 'Your summer is over'}</small></span>` : `<span>${title(n)}<small>A national team asks for you</small></span>`}</button>` : '';
  }
  const then = f => (v, el) => { f(v, el); G.save(); open(); };
  Object.assign(actions, {
    nation: open, natake: then(k => X.take(k)), natkick() { X.kick(); G.save(); open(); }, naton() { X.on(); G.save(); open(); }, natseen() { X.seen(); open(); },
    natno() { X.finish(); G.save(); U.closeSheet(); U.show('home', true); }, natend() { X.finish(); G.save(); U.closeSheet(); U.show('home', true); },
    natf: then(v => X.set('f', v)), natm(v) { X.set('m', v); G.save(); }, nats(v) { X.set('s', v); G.save(); },
    natput(v, el) { X.put(+el.dataset.slot, +v); G.save(); open(); const d = U.root.querySelector('.nat details'); if (d) d.open = true; U.root.querySelector(`#gf-nat-p${el.dataset.slot}`)?.focus(); },
  });
  Object.assign(G, { Nation: { open, row } });
}
