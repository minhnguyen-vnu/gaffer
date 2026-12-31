// Gaffer: the scout report on the next opponent. Who plays, who is dangerous, where they can be hurt, and how they have done lately.
{
  const G = Gaffer, U = G.UI, S = G.Season, T = G.Tactics, { esc, crest, rt, actions, formDots } = U, { last } = T;
  const LAST = 5, DANGER = 3;

  /** Their probable eleven on a small pitch, attacking upwards. */
  const pitch = on => `<div class="minip" role="img" aria-label="${esc(on.map(x => `${last(x.p)}, ${G.POS_NAME[x.pos].toLowerCase()}`).join(', '))}">${on.map(x => `<span style="left:${x.x}%;top:${95 - x.y * .97}%"><i>${Math.round(G.today(x.p, x.pos))}</i>${esc(last(x.p))}</span>`).join('')}</div>`;
  /** One result seen from club `id`. */
  function result(m, id) {
    const home = m.h === id, o = G.club(home ? m.a : m.h), [f, a] = home ? m.s : [m.s[1], m.s[0]], r = f > a ? 'W' : f < a ? 'L' : 'D';
    return `<li><span class="form"><i class="${r}">${r}</i></span><span>${m.neutral ? 'against' : home ? 'at home to' : 'away at'} ${esc(o.n)}</span><b>${f}-${a}</b></li>`;
  }
  const results = (l, id) => `<ul class="lately">${l.map(m => result(m, id)).join('')}</ul>`;

  function open() {
    const p = U.preview();
    if (!p) return U.toast('There is no match to prepare.');
    const { o, them, mine } = p, me = G.W.me, played = S.schedule(o.id).filter(m => m.s), met = played.filter(m => m.h === me || m.a === me), rest = played.slice(-LAST).reverse();
    const stars = them.on.filter(x => x.pos !== 'GK').sort((a, b) => T.ATT[b.pos] * G.today(b.p, b.pos) - T.ATT[a.pos] * G.today(a.p, a.pos)).slice(0, DANGER);
    const back = them.on.filter(x => /B$/.test(x.pos)).sort((a, b) => G.today(a.p, a.pos) - G.today(b.p, b.pos))[0], out = G.squad(o.id).filter(q => !G.ready(q) && q.o > o.rep - 3).sort((a, b) => b.o - a.o).slice(0, 3), good = T.reasons(mine, them).slice(0, 3);
    U.sheet(`<div class="brief"><div class="bh">${crest(o, 56)}<div><h2>${esc(o.n)}</h2><p>${o.lg ? `${S.ordinal(S.position(o.id))} in the ${G.LEAGUES[o.lg].name}, team rating ${Math.round(o.rep)}` : `Team rating ${Math.round(o.rep)}`}</p>${G.Dugout.fresh(o) ? `<p>New manager: ${esc(o.boss.n)}</p>` : ''}${formDots(o.form)}</div></div>
      <p>${U.scoutWords(p)}</p>
      <div class="two even"><div><h3>Their probable team</h3>${pitch(them.on)}</div>
      <div><h3>Watch these three</h3><ul class="stars">${stars.map(x => `<li><button data-do="player:${x.p.i}"><span class="pic">${U.portrait(x.p, o)}</span><span class="nm"><b>${esc(x.p.n)}</b><small>${G.POS_NAME[x.pos]}${x.p.st[1] ? `, ${U.many(x.p.st[1], 'goal')} this season` : ''}</small></span>${rt(x.p.o)}</button></li>`).join('')}</ul>
      ${back ? `<h3>Where they can be hurt</h3><p>${esc(back.p.n)} is their weakest defender (${Math.round(G.today(back.p, back.pos))}).${out.length ? ` They miss ${out.map(q => `${esc(last(q))} (${q.inj ? 'injured' : 'banned'})`).join(', ')}.` : ''}</p>` : ''}
      ${good.length ? `<h3>Your plan against them</h3><ul class="why">${good.map(U.reason).join('')}</ul>` : ''}</div></div>
      ${met.length ? `<h3>Against you this season</h3>${results(met, me)}` : ''}${rest.length ? `<h3>Their last matches</h3>${results(rest, o.id)}` : ''}
      <div class="foot"><button class="btn alt" data-do="tab:squad">Change my team</button><button class="btn alt" data-do="aide">Ask my assistant</button>${p.fx.now ? '<button class="btn alt" data-do="quick">Instant result</button>' : ''}</div></div>`);
  }
  actions.briefing = open;
}
