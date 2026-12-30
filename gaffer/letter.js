// Gaffer: a note to the people who make the game. It needs the server, so without accounts nothing of it shows.
{
  const G = Gaffer, U = G.UI, A = G.Account, { actions } = U, LEAST = 5, MOST = 1000;
  let draft = ''; // what was typed stays when the sheet is closed by accident
  /** Where the player is and how big the screen is: faults of the layout cannot be found without it. */
  const about = () => { const s = U.state, W = G.W; return [s.live ? 'match' : s.playing ? s.tab : 'front', { squad: s.sq, club: s.club, comps: s.compview }[s.tab] || '', `${innerWidth}x${innerHeight}`, Lang.code, W?.season || ''].filter(Boolean).join(' '); };
  function letter() {
    const where = about();
    U.sheet(`<div class="keep letter"><h2>Tell us</h2><form method="post" novalidate><div class="field"><label for="gf-letter">What is broken, or what do you miss?</label><textarea id="gf-letter" name="text" rows="6" maxlength="${MOST}" aria-describedby="gf-letter-no"></textarea><p class="oops" id="gf-letter-no" role="alert"></p></div>
      <p class="hint">${A.user ? 'We also see your username, the page you are on and the size of your screen.' : 'We also see the page you are on and the size of your screen.'}</p><div class="foot"><button class="go" type="submit">Send</button></div></form></div>`);
    const form = U.root.querySelector('.letter form'), box = form.elements.text, no = form.querySelector('.oops'), go = form.querySelector('.go');
    box.value = draft;
    box.addEventListener('input', () => { draft = box.value; no.textContent = ''; });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (go.disabled) return;
      if (box.value.trim().length < LEAST) { no.textContent = 'Write a few words first.'; return box.focus(); }
      go.disabled = true;
      const r = await A.write(box.value, where);
      go.disabled = false;
      if (!r.error) { draft = ''; if (form.isConnected) U.closeSheet(); return U.toast('Thank you. We read every note.'); }
      const text = G.Login.trouble(r, 'often')[1];
      if (form.isConnected) no.textContent = text; else U.toast(text);
    });
  }
  actions.letter = letter;
}
