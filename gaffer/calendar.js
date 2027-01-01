// Gaffer: the manager's own season. Every match with its result, a report of each, and the club page's facilities and loans.
{
  const G = Gaffer, U = G.UI, S = G.Season, C = G.Club, { money } = G, { esc, actions, crest, screens, rt, pos } = U;
  const badge = m => { if (!m.s) return ''; const home = m.h === G.W.me, d = (home ? 1 : -1) * (m.s[0] - m.s[1]), r = d > 0 ? 'W' : d < 0 ? 'L' : 'D'; return `<span class="form"><i class="${r}">${r}</i></span>`; };

  /** The kept story of a match, or null when there is none or a file brought a broken one. */
  const story = step => { const l = G.W.log?.[step]; return l && [l.ev, l.r, l.n].every(Array.isArray) && l.ev.every(Array.isArray) && l.r.every(x => Array.isArray(x) && G.POS.includes(x[1]) && Number.isFinite(x[2])) ? l : null; };

  // ---------- fixtures ----------
  function page() {
    const W = G.W, list = S.schedule(), next = list.find(m => !m.s), month = d => S.when(d, { month: 'long', year: 'numeric' });
    let head = '';
    const rows = list.map(m => {
      const o = G.club(m.h === W.me ? m.a : m.h), t = month(m.date), first = t !== head ? `<h3>${t}</h3>` : '', log = story(m.step);
      head = t;
      const inner = `<span class="dt">${S.when(m.date, { weekday: 'short', day: 'numeric' })}</span>${crest(o, 26)}<span class="nm"><b>${esc(o.n)}</b><small>${m.neutral ? 'Neutral' : m.h === W.me ? 'Home' : 'Away'} · ${esc(m.label)}</small></span><strong>${m.s ? `${m.s[0]}-${m.s[1]}${m.pens ? `<small>${m.pens[0]}-${m.pens[1]} pens</small>` : ''}` : m === next ? 'Next' : ''}</strong>${badge(m)}`;
      return `${first}${m.s && log ? `<button class="mt" data-do="report:${m.step}">${inner}</button>` : `<div class="mt ${m === next ? 'me' : ''}">${inner}</div>`}`;
    }).join('');
    return `<section class="panel season"><p>${list.filter(m => m.s).length} played, ${list.filter(m => !m.s).length} to come. Cup matches appear once they are drawn.</p>${rows}</section>`;
  }
  /** Keep the story of a match: scorers, cards, marks and numbers. */
  function note(X, m, step) {
    const W = G.W, side = X.h.c.id === W.me ? X.h : X.a;
    (W.log ||= {})[step] = {
      ev: X.ev.filter(e => ['goal', 'red'].includes(e.t)).map(e => [e.m, e.t === 'goal' ? 1 : 0, e.i, e.p, e.s ?? -1, e.x || 0]),
      r: [...side.on, ...side.off].map(x => [x.p.i, x.pos, +x.r.toFixed(1), x.g, x.as]),
      n: [Math.round(X.poss / Math.max(1, X.ticks) * 100), X.h.shots, X.a.shots, +X.h.xg.toFixed(1), +X.a.xg.toFixed(1)],
    };
  }
  const who = id => { const p = G.player(id); return p ? esc(G.Tactics.last(p)) : 'a former player'; };
  function report(step) {
    const m = S.schedule().find(x => x.step === +step), l = story(step);
    if (!m || !l || !m.s) return;
    const h = G.club(m.h), a = G.club(m.a);
    U.sheet(`<h2>${esc(h.n)} ${m.s[0]}-${m.s[1]} ${esc(a.n)}</h2><p>${esc(m.label)}, ${S.when(m.date, { weekday: 'long', day: 'numeric', month: 'long' })}${m.pens ? `. ${m.pens[0]}-${m.pens[1]} on penalties` : ''}</p>
      <ul class="news">${l.ev.map(([m, goal, i, p, s, x]) => `<li>${G.Referee.when({ m, x: Number.isInteger(x) ? x : 0 })} ${goal ? `<b>${who(p)}</b>${s >= 0 ? ` (assist ${who(s)})` : ''}` : `${who(p)} sent off`}, ${esc(i ? a.n : h.n)}</li>`).join('') || '<li>No goals.</li>'}</ul>
      <p>Possession ${l.n[0]}-${100 - l.n[0]}%, shots ${l.n[1]}-${l.n[2]}, expected goals ${l.n[3]}-${l.n[4]}.</p>
      <ul class="rates">${[...l.r].sort((x, y) => y[2] - x[2]).map(([p, ps, r, g, as]) => `<li>${pos(ps)}<span>${who(p)}${g || as ? `<small>${[g && `${g} ${g > 1 ? 'goals' : 'goal'}`, as && `${as} ${as > 1 ? 'assists' : 'assist'}`].filter(Boolean).join(', ')}</small>` : ''}</span><b>${r.toFixed(1)}</b></li>`).join('')}</ul><div class="btns"><button class="btn alt" data-do="share:match:${step}">Share as a picture</button></div>`, true);
  }

  // ---------- facilities and loans on the club page ----------
  function facilities() {
    const W = G.W, l = C.levels(), b = W.build;
    return `<section class="panel"><p>Better buildings cost money once and help for ever. One at a time.</p>${Object.entries(C.FACILITIES).map(([k, [n, t, fx]]) => {
      const v = l[k], full = v >= C.TOP, busy = b?.k === k, price = C.cost(k);
      return `<div class="row build"><span><b>${n}</b><span class="dots" role="img" aria-label="Level ${v} of ${C.TOP}">${Array.from({ length: C.TOP }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</span><small>${t} Now ${fx(v)}.</small></span>${busy ? `<small>Being built, ${b.left} ${b.left === 1 ? 'round' : 'rounds'} to go.</small>` : full ? '<small>The best there is.</small>' : `<button class="btn alt" data-do="build:${k}" ${b || price > G.club(W.me).budget ? 'disabled' : ''}>Improve for ${money(price)}</button>`}</div>`;
    }).join('')}</section>`;
  }
  function loans() {
    const l = C.away();
    return l.length ? `<section class="panel"><h3>Out on loan</h3><div class="scroll"><table>${l.map(p => `<tr data-do="player:${p.i}"><td>${pos(p.pos)}</td><td>${esc(p.n)}<small>${esc(G.club(p.c).n)}</small></td><td class="n">${U.many(p.st[0], 'match', 'matches')}, ${U.many(p.st[1], 'goal')}</td><td class="n">${rt(p.o)}</td></tr>`).join('')}</table></div></section>` : '';
  }
  Object.assign(actions, {
    report,
    build(k, el) { if (!U.sure(el, 'Tap again to build')) return; const t = C.build(k); U.show('club', true); U.toast(t); G.save(); },
    loanout(id, el) { if (!U.sure(el, 'Tap again to loan him out')) return; const r = C.loanOut(G.player(+id)); if (r.ok) { U.closeSheet(); U.show(U.state.tab, true); G.save(); } U.toast(r.text); },
  });
  Object.assign(U, { fixtures: page, facilities, loans, noteMatch: note, story });
}
