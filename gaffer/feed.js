// Gaffer: what friends have done, as the server has read it in their careers (server/feed.js): a dear signing, a trophy, the end of a season, a win by five goals. On the page of the table, and the newest one on the front page.
{
  const G = Gaffer, U = G.UI, A = G.Account, { esc, crest, actions } = U, KEY = 'arcade.gaffer.friendnews';
  const club = i => i === null ? null : G.Ranks.clubOf(i), own = t => `<b translate="no">${esc(t)}</b>`, EU = ['ucl', 'uel'];
  /** The trophy of this kind (see WORTH in fame.js) for a club of this league. */
  const cup = (i, league) => { const L = G.LEAGUES[league]; return EU[i] ? G.Season.EU[EU[i]] : i === 3 ? G.LEAGUES[L?.ctry]?.cup || 'National cup' : L?.name || ''; };
  const WORDS = {
    buy: r => [`<span>signed</span> ${own(r.name)}`, `${r.other === null ? '' : `<span translate="no">${esc(club(r.other)?.n || '')}</span> · `}${G.money(r.amount)}`],
    won: r => [`<span>won</span> <b>${esc(cup(r.ref, r.name))}</b>`, G.Season.seasonName(r.season)],
    end: r => [`<span>finished</span> <b>${G.Season.ordinal(r.amount)}</b>`, `<span>${esc(G.LEAGUES[r.name]?.name || '')}</span> · ${G.Season.seasonName(r.season)}`],
    rout: r => [`<span>beat</span> ${own(club(r.other)?.n || '')} <b>${Math.floor(r.amount / 100)}–${r.amount % 100}</b>`, G.Season.seasonName(r.season)],
  };
  const N = G.Nations;
  WORDS.land = r => { const [land, cup] = r.name.split(' '), n = N.CUPS[cup]?.n || ''; return r.amount === 6 ? [`<span>won</span> <b>${n}</b>`, `<span>${esc(N.name(land))}</span> · ${r.season}`] : [`<span>reached</span> <b>${N.REACH[r.amount] || ''}</b>`, `<span>${n}</span> ${r.season} · <span>${esc(N.name(land))}</span>`]; };
  WORDS.top = r => { const [a, b] = WORDS.buy(r); return [a, `${b} · <span>Dearest signing so far</span>`]; };
  const sentence = r => { const w = WORDS[r.kind]?.(r); return w && [`${own(r.who)} ${w[0]}`, w[1]]; };
  const day = at => Lang.date(new Date(at), { day: 'numeric', month: 'short' });
  function line(r) {
    const s = sentence(r), c = club(r.club);
    return s ? `<button class="row tiding" data-do="manager:${esc(r.who)}">${c ? crest(c, 32) : ''}<span><span>${s[0]}</span><small>${s[1]} · ${day(r.at)}</small></span></button>` : '';
  }
  /** For the page of a table. */
  const panel = (l = []) => { const rows = l.map(line).join(''); return rows ? `<details class="tidings" open><summary>What has happened</summary>${rows}</details>` : ''; };
  // ---------- on the front page ----------
  const key = r => `${A.user.username} ${r.who} ${r.at} ${r.kind} ${r.ref}`, heard = r => { try { return localStorage.getItem(KEY) === key(r); } catch { return false; } };
  /** The newest thing a friend has done, until he has looked at it. */
  function newest() {
    const r = A.friend, s = r && !heard(r) && sentence(r);
    return s ? `<section class="panel tip"><button class="row" data-do="friendnews"><span><span>${s[0]}</span><small>${s[1]}</small></span></button></section>` : '';
  }
  actions.friendnews = () => { try { localStorage.setItem(KEY, key(A.friend)); } catch { /* then it is shown once more */ } if (U.state.playing) U.show(U.state.tab, true); G.Ranks.open('friends'); G.Friends.load(); };
  Object.assign(G, { Feed: { panel, newest } });
}
