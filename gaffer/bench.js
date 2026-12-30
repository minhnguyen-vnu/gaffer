// Gaffer: the page of the staff, a part of the club page, and the dialog in which somebody is hired.
{
  const G = Gaffer, U = G.UI, T = G.Staff, { money } = G, { esc, actions } = U;
  const stars = n => `<span class="stars5" role="img" aria-label="${n} of ${T.TOP} stars">${Array.from({ length: T.TOP }, (_, i) => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;
  function page() {
    const men = T.men(), pay = T.wages();
    return `<section class="panel staff"><p>They are paid out of the room for wages, like your players. ${pay ? `Now ${money(pay)} a week.` : 'So far you have nobody.'}</p>${Object.entries(T.JOBS).map(([k, [job, what, fx]]) => {
      const x = men[k];
      return `<div class="row build"><span><b>${job}</b>${x ? `${stars(x.s)}<small>${esc(x.n)}, ${money(x.w)}/week</small><small>${what} Now ${fx(x.s)}.</small>` : `<small>${what}</small>`}</span><button class="btn alt" data-do="staffjob:${k}">${x ? 'Change' : 'Hire somebody'}</button></div>`;
    }).join('')}</section>`;
  }
  function job(k, note = '') {
    if (!Object.hasOwn(T.JOBS, k)) return;
    const [name, what, fx] = T.JOBS[k], x = T.men()[k];
    U.sheet(`<div class="staff"><h2>${name}</h2><p>${what} You have room for ${money(Math.max(0, G.Market.room()))} a week in wages.</p>${note ? `<p class="answer" role="status">${esc(note)}</p>` : ''}
      ${x ? `<h3>At work now</h3><div class="row"><span><b>${esc(x.n)}</b>${stars(x.s)}<small>${money(x.w)}/week</small><small>${fx(x.s)}</small></span><button class="btn bad" data-do="stafffree:${k}">Let go</button></div><p class="fine">Whoever has to go gets ${money(T.farewell(k))} from your budget.</p>` : ''}
      <h3>Who would come</h3>${T.choice(k).map(q => `<div class="row"><span><b>${esc(q.n)}</b>${stars(q.s)}<small>${money(q.w)}/week</small><small>${fx(q.s)}</small></span><button class="btn alt" data-do="staffhire:${k}:${esc(q.n)}">Hire</button></div>`).join('')}<p class="fine">In January and in summer there are other people.</p></div>`, true);
  }
  const done = (k, r) => { if (!r.ok) return job(k, r.text); G.save(); U.closeSheet(); U.show(U.state.tab, true); U.toast(r.text); };
  Object.assign(actions, {
    staffjob: k => job(k),
    staffhire(v) { const i = v.indexOf(':'), k = v.slice(0, i); done(k, T.hire(k, v.slice(i + 1))); },
    stafffree(k, el) { if (U.sure(el, 'Sure?')) done(k, T.go(k)); },
  });
  Object.assign(U, { staffPage: page });
}
