// Gaffer: the scout report on the next opponent. Who plays, who is dangerous, where they can be hurt, and how they have done lately.
{
  const G = Gaffer, U = G.UI, S = G.Season, T = G.Tactics, { esc, crest, rt, actions, formDots } = U, { last } = T;
  const LAST = 5, DANGER = 3;

  /** Their probable eleven on a small pitch, attacking upwards. */
  const pitch = on => `<div class="minip" role="img" aria-label="${esc(on.map(x => `${last(x.p)}, ${G.POS_NAME[x.pos].toLowerCase()}`).join(', '))}">${on.map(x => `<span style="left:${x.x}%;top:${95 - x.y * .97}%"><i>${Math.round(G.today(x.p, x.pos))}</i>${esc(last(x.p))}</span>`).join('')}</div>`;
  /** One result seen from club `id`. */
  function result(m, id, year) {
    const home = m.h === id, o = G.club(home ? m.a : m.h), [f, a] = home ? m.s : [m.s[1], m.s[0]], r = f > a ? 'W' : f < a ? 'L' : 'D';
    return `<li><span class="form"><i class="${r}">${r}</i></span><span>${year ? '<span>' : ''}${m.neutral ? 'against' : home ? 'at home to' : 'away at'} ${esc(o.n)}${year ? `</span> <small>${year}</small>` : ''}</span><b>${f}-${a}</b></li>`;
  }
  const results = (l, id) => `<ul class="lately">${l.map(m => result(m, id)).join('')}</ul>`;

  /** One of ours follows one of their stars from the first minute. */
  function marking(p) {
    const i = p.fx.h === G.W.me ? 0 : 1, M = i ? { h: p.them, a: p.mine } : { h: p.mine, a: p.them }, at = G.W.cal.indexOf(p.fx.step), now = G.Shadow.due(p.o.id, at), win = o => `${Math.round(o[0] * 100)}%`;
    const worth = id => { G.Shadow.plan(p.o.id, at, id); const o = U.preview().odds; G.Shadow.plan(p.o.id, at, now); return win(o); }; // what each of them would be worth
    return `<div class="tact"><label for="br-mark">Mark tightly<select id="br-mark" data-in="briefmark"><option value="">Nobody (${win(U.preview(true).odds)})</option>${G.Shadow.stars(M, i).map(x => `<option value="${x.p.i}"${x.p.i === now ? ' selected' : ''}>${esc(last(x.p))}, ${x.pos} (${worth(x.p.i)})</option>`).join('')}</select></label></div>
      <p class="how" aria-live="polite">${p.by ? `<span>${esc(last(p.by.p))} follows ${esc(last(G.player(now)))} wherever he goes, and stays away from your attacks.</span>` : 'One of yours can follow a star wherever he goes. The star does less, and so does your man when you attack. In brackets: your chance of winning.'}</p>`;
  }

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
      <div class="brmark">${marking(p)}</div>
      ${back ? `<h3>Where they can be hurt</h3><p>${esc(back.p.n)} is their weakest defender (${Math.round(G.today(back.p, back.pos))}).${out.length ? ` They miss ${out.map(q => `${esc(last(q))} (${q.inj ? 'injured' : 'banned'})`).join(', ')}.` : ''}</p>` : ''}
      ${good.length ? `<h3>Your plan against them</h3><ul class="why">${good.map(U.reason).join('')}</ul>` : ''}</div></div>
      <div id="br-past" data-club="${o.id}"></div>${met.length ? `<h3>Against you this season</h3>${results(met, me)}` : ''}${rest.length ? `<h3>Their last matches</h3>${results(rest, o.id)}` : ''}
      <div class="foot"><button class="btn alt" data-do="tab:squad">Change my team</button><button class="btn alt" data-do="aide">Ask my assistant</button>${p.fx.now ? '<button class="btn alt" data-do="quick">Instant result</button>' : ''}</div></div>`);
    past(o);
  }
  /** The matches of earlier seasons. Only the account has them, and only a manager who is signed in sees them. */
  async function past(o) {
    const A = G.Account, W = G.W;
    if (!A?.user) return;
    const r = await A.against(o.id), el = document.getElementById('br-past');
    if (!el || el.dataset.club !== String(o.id) || G.W !== W || r.error || !r.played || r.since >= W.season || !W.id || r.career !== W.id) return;
    el.innerHTML = `<h3>You against them, all seasons</h3><p>${`${r.won} won, ${r.drawn} drawn, ${r.played - r.won - r.drawn} lost, goals ${r.scored}–${r.conceded}`}</p><ul class="lately">${r.last.filter(m => m.season < W.season).map(m => result({ h: m.home ? W.me : o.id, a: m.home ? o.id : W.me, s: m.home ? [m.scored, m.conceded] : [m.conceded, m.scored] }, W.me, S.seasonName(m.season))).join('')}</ul>`;
  }
  actions.briefing = open;
  actions.briefmark = v => { const p = U.preview(); if (!p) return; G.Shadow.plan(p.o.id, G.W.cal.indexOf(p.fx.step), v === '' ? null : +v); G.save(); const at = document.getElementById('br-mark').closest('.brmark'); at.innerHTML = marking(U.preview()); document.getElementById('br-mark').focus(); };
}
