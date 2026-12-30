// Gaffer: looking after the account. A new password, signing out everywhere else, and deleting it. All of it stands in the account sheet, behind lines that open.
{
  const G = Gaffer, U = G.UI, A = G.Account, { min, max } = A.PASSWORD, { actions } = U;
  const long = s => [...s.normalize('NFC')].length;
  const secret = (id, name, label, fill) => `<div class="field"><label for="acc-${id}">${label}</label><input id="acc-${id}" name="${name}" type="password" autocomplete="${fill}" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="acc-${id}-no"><p class="oops" id="acc-${id}-no" role="alert"></p></div>`;
  const form = (job, inner, button, cls = 'btn') => `<form method="post" data-keep="${job}" novalidate><input type="text" name="username" autocomplete="username" value="${U.esc(A.user.username)}" hidden>${inner}<p class="oops" role="alert"></p><button class="${cls}" type="submit">${button}</button></form>`;
  const part = () => `<div class="keep"><details><summary>Change the password</summary>${form('renew', `${secret('old', 'password', 'Password now', 'current-password')}${secret('fresh', 'fresh', 'New password', 'new-password')}<p class="hint">At least ${min} characters. All other devices are signed out.</p>`, 'Change the password')}</details>
    <details><summary>Other devices</summary><p>Lost a phone, or signed in on a computer that is not yours? Sign out everywhere but here.</p><button class="btn alt" data-do="alone">Sign out all other devices</button></details>
    <details><summary>Delete the account</summary><p>The copy of your career in the account and your place in the ranking are deleted for good. The career in this browser stays.</p>${form('remove', secret('gone', 'password', 'Password', 'current-password'), 'Delete my account', 'btn bad')}</details></div>`;

  const DONE = { renew: 'Your password is changed.', remove: 'Your account is deleted. Your career stays in this browser.' };
  /** Says what is wrong under the field it belongs to. */
  function complain(el, field, text) {
    const at = field && el.elements[field], note = at ? document.getElementById(`${at.id}-no`) : el.querySelector(':scope > .oops');
    at?.setAttribute('aria-invalid', 'true');
    note.textContent = text;
    (at || el.querySelector('[type=submit]')).focus();
  }
  async function send(e) {
    const el = e.target, job = el.dataset.keep;
    if (!job) return;
    e.preventDefault();
    const go = el.querySelector('[type=submit]'), word = go.textContent, password = el.elements.password.value, fresh = el.elements.fresh?.value;
    if (go.disabled) return;
    el.querySelectorAll('.oops').forEach(x => { x.textContent = ''; }); el.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
    if (!password) return complain(el, 'password', 'Type your password.');
    if (job === 'renew' && (long(fresh) < min || long(fresh) > max)) return complain(el, 'fresh', long(fresh) < min ? `Use at least ${min} characters.` : `Use ${max} characters at most.`);
    go.disabled = true; go.textContent = 'One moment';
    const r = await (job === 'renew' ? A.renew(password, fresh) : A.remove(password));
    if (!r.error) { if (el.isConnected) U.closeSheet(); return U.toast(DONE[job]); }
    const text = r.error === 'wrong' ? 'That is not your password.' : G.Login.trouble(r)[1];
    if (!el.isConnected) return U.toast(text);
    go.disabled = false; go.textContent = word;
    complain(el, r.error === 'wrong' ? 'password' : null, text);
  }
  actions.alone = async (_, el) => {
    el.disabled = true;
    const r = await A.alone();
    el.disabled = false;
    U.toast(r.error ? G.Login.trouble(r)[1] : r.others ? `Signed out on ${U.many(r.others, 'other device')}.` : 'You are signed in nowhere else.');
  };
  Object.assign(G, { Keeper: { part, send } });
}
