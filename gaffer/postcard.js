// Gaffer: a result or a whole season as a picture, to send to friends.
{
  const G = Gaffer, U = G.UI, S = G.Season, { crest, portrait, safeColor, on, onInk, actions, esc } = U;
  const W0 = 1080, H0 = 1350, PAD = 72, INK = '#11161d', SOFT = '#aeb8c2', YELLOW = '#ffc800', SITE = 'gaffer.io.vn', PATIENCE = 2500, LINES = 6, TROPHIES = 3;
  const DISPLAY = '"Barlow Condensed","Arial Narrow",sans-serif', BODY = 'Barlow,system-ui,sans-serif', say = s => Lang.t(s);

  // ---------- drawing ----------
  /** One of the game's little pictures, ready to be drawn, or null when the browser cannot. */
  const image = (svg, w, h) => new Promise(done => {
    const i = new Image();
    i.onload = () => done(i); i.onerror = () => done(null);
    i.src = `data:image/svg+xml,${encodeURIComponent(svg.replace(/^<svg /, `<svg xmlns="http://www.w3.org/2000/svg" ${/^<svg[^>]* width=/.test(svg) ? '' : `width="${w}" height="${h}" `}`))}`;
  });
  /** The letters of the game, including the Vietnamese ones. Without a network the picture is drawn with others. */
  const letters = words => Promise.race([Promise.all([`700 90px "Barlow Condensed"`, `600 40px Barlow`].map(f => document.fonts.load(f, words))).catch(() => null), new Promise(ok => setTimeout(ok, PATIENCE))]);
  /** Words on the picture. They become smaller until they fit into `room`. */
  function put(c, words, x, y, { size, room = W0 - 2 * PAD, font = BODY, weight = font === DISPLAY ? 700 : 600, color = '#fff', align = 'center' }) {
    let s = size;
    do { c.font = `${weight} ${s}px ${font}`; s -= 2; } while (s > 20 && c.measureText(words).width > room);
    Object.assign(c, { textAlign: align, textBaseline: 'alphabetic', fillStyle: color });
    c.fillText(words, x, y, room);
  }
  function sheet() {
    const cv = Object.assign(document.createElement('canvas'), { width: W0, height: H0 }), c = cv.getContext('2d');
    c.fillStyle = INK; c.fillRect(0, 0, W0, H0);
    return [cv, c];
  }
  function foot(c) {
    c.fillStyle = '#ffffff24'; c.fillRect(PAD, H0 - 142, W0 - 2 * PAD, 2);
    put(c, 'Gaffer', PAD, H0 - 66, { size: 62, font: DISPLAY, align: 'left' });
    put(c, SITE, W0 - PAD, H0 - 68, { size: 38, color: YELLOW, align: 'right' });
  }
  const shape = (c, color, points) => { c.fillStyle = color; c.beginPath(); points.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); };

  // ---------- a match ----------
  const name = id => { const p = G.player(id); return p ? G.Tactics.last(p) : say('a former player'); };
  /** Who scored for a side: one line for every man, with all his minutes. */
  function scorers(ev, side) {
    const men = new Map();
    for (const [m, goal, i, p, , x] of ev) if (goal && i === side) men.set(p, [...men.get(p) || [], G.Referee.when({ m, x: Number.isInteger(x) ? x : 0 })]);
    const all = [...men].map(([p, at]) => `${name(p)} ${at.join(', ')}`);
    return all.length > LINES ? [...all.slice(0, LINES - 1), `+${all.length - LINES + 1}`] : all;
  }
  async function match(step) {
    const m = S.schedule().find(x => x.step === +step), l = U.story(step);
    if (!m?.s || !l) return null;
    const h = G.club(m.h), a = G.club(m.a), [one, two] = U.kits(h, a), best = [...l.r].sort((x, y) => y[2] - x[2])[0], star = best && G.player(best[0]), me = G.club(G.W.me);
    const label = say(m.label), day = S.when(m.date, { day: 'numeric', month: 'long', year: 'numeric' }), goals = [scorers(l.ev, 0), scorers(l.ev, 1)], most = say('Best in the team');
    const [ch, ca, face] = await Promise.all([image(crest(h, 260)), image(crest(a, 260)), star && image(portrait(star, me, true), 480, 448), letters(`${label}${day}${h.n}${a.n}${goals.flat().join('')}${star?.n}${most}`)]);
    const [cv, c] = sheet(), TOP = 640, SLANT = 70, mid = W0 / 2;
    shape(c, one, [[0, 0], [mid + SLANT, 0], [mid - SLANT, TOP], [0, TOP]]);
    shape(c, two, [[mid + SLANT, 0], [W0, 0], [W0, TOP], [mid - SLANT, TOP]]);
    shape(c, INK, [[0, 0], [W0, 0], [W0, 120], [0, 120]]);
    put(c, label, PAD, 78, { size: 40, align: 'left', room: 560 });
    put(c, day, W0 - PAD, 76, { size: 34, align: 'right', color: SOFT, room: 340 });
    const quarter = mid / 2 - 8, spots = [quarter, W0 - quarter];
    [ch, ca].forEach((i, k) => { if (i) c.drawImage(i, spots[k] - 120, 180, 240, 269); });
    put(c, U.shortName(h), spots[0], 548, { size: 64, font: DISPLAY, color: on(one), room: 430 });
    put(c, U.shortName(a), spots[1], 548, { size: 64, font: DISPLAY, color: on(two), room: 430 });
    c.fillStyle = '#fff'; c.fillRect(mid - 190, TOP - 60, 380, 210);
    put(c, `${m.s[0]}-${m.s[1]}`, mid, TOP + 108, { size: 200, font: DISPLAY, color: INK, room: 350 });
    if (m.pens) put(c, `${m.pens[0]}-${m.pens[1]} ${say('pens')}`, mid, TOP + 204, { size: 36, color: YELLOW });
    goals.forEach((list, k) => list.forEach((t, i) => put(c, t, k ? W0 - PAD : PAD, TOP + 74 + i * 46 + (list.length > 3 ? -10 : 0), { size: 34, align: k ? 'right' : 'left', room: 270 })));
    if (star) {
      const y = H0 - 142;
      c.fillStyle = safeColor(me.c1); c.fillRect(PAD, y - 250, W0 - 2 * PAD, 250);
      if (face) c.drawImage(face, PAD + 24, y - 246, 264, 246);
      const ink = on(safeColor(me.c1)), x = PAD + 320;
      put(c, most, x, y - 160, { size: 34, align: 'left', color: ink, room: 420 });
      put(c, star.n, x, y - 88, { size: 72, font: DISPLAY, align: 'left', color: ink, room: 420 });
      put(c, best[2].toFixed(1), W0 - PAD - 32, y - 88, { size: 110, font: DISPLAY, align: 'right', color: ink, room: 160 });
    }
    foot(c);
    return { cv, title: `${h.n} ${m.s[0]}-${m.s[1]} ${a.n}`, file: 'match' };
  }

  // ---------- a season ----------
  async function season(i) {
    const h = G.W.history[+i], club = h && G.W.clubs.find(c => c.n === h.club);
    if (!club) return null;
    const head = say(h.won[0] ? `${h.won[0]} winners` : h.promoted ? 'Promoted!' : `${S.ordinal(h.pos)} place`), league = `${say(h.league)} ${h.season}`, more = h.won.slice(1, 1 + TROPHIES).map(say);
    const facts = [h.won.length && [say('In the league'), `${h.pos}/${h.of}`], h.star && [say('Player of the season'), h.star[0]], h.best && [say('Most goals'), `${h.best[0][0]}, ${h.best[0][1]}`], h.best && [say('Most assists'), `${h.best[1][0]}, ${h.best[1][1]}`]].filter(Boolean);
    const [badge] = await Promise.all([image(crest(club, 420)), letters(`${head}${league}${more}${facts.flat().join('')}${club.n}`)]);
    const [cv, c] = sheet(), color = safeColor(club.c1), ink = on(color), TOP = 760;
    shape(c, color, [[0, 0], [W0, 0], [W0, TOP - 90], [0, TOP]]);
    shape(c, onInk(club.c2), [[0, TOP], [W0, TOP - 90], [W0, TOP - 70], [0, TOP + 20]]);
    if (badge) c.drawImage(badge, W0 / 2 - 150, 70, 300, 336);
    put(c, club.n, W0 / 2, 480, { size: 52, color: ink });
    put(c, head, W0 / 2, 596, { size: 122, font: DISPLAY, color: ink });
    if (more.length) put(c, more.join(' · '), W0 / 2, 650, { size: 38, color: ink, room: 800 });
    put(c, league, PAD, TOP + 104, { size: 60, font: DISPLAY, align: 'left' });
    facts.forEach(([t, v], k) => { const y = TOP + 184 + k * 66; put(c, t, PAD, y, { size: 36, align: 'left', color: SOFT, room: 380 }); put(c, v, W0 - PAD, y, { size: 40, align: 'right', room: 520 }); });
    foot(c);
    return { cv, title: `${club.n}, ${league}: ${head}`, file: 'season' };
  }

  // ---------- on the way to others ----------
  const DRAWN = { match, season };
  let now = null; // the picture on screen: { file, title }
  const framed = () => window.top !== window;
  /** `share:match:STEP` or `share:season:PLACE`. The picture is ready before the button is pressed: phones only share right after a tap. */
  async function share(v) {
    const [kind, which] = v.split(':'), p = Object.hasOwn(DRAWN, kind) && await DRAWN[kind](which);
    if (!p) return U.toast('There is no picture of that.');
    const blob = await new Promise(ok => p.cv.toBlob(ok, 'image/png'));
    if (!blob) return U.toast('This browser cannot make the picture.');
    now = { title: p.title, file: new File([blob], `gaffer-${p.file}.png`, { type: 'image/png' }) };
    const can = !!navigator.canShare?.({ files: [now.file] }), save = !framed();
    U.sheet(`<h2>Share</h2><img class="postcard" width="${W0}" height="${H0}" src="${p.cv.toDataURL('image/jpeg', .9)}" alt="${esc(p.title)}"><p class="dim">${can || save ? 'Or press and hold the picture.' : 'Press and hold the picture to save it.'}</p>${can || save ? `<div class="foot">${can ? '<button class="go" data-do="sendcard">Send the picture</button>' : ''}${save ? `<button class="${can ? 'btn alt' : 'go'}" data-do="savecard">Save the picture</button>` : ''}</div>` : ''}`);
  }
  Object.assign(actions, {
    share,
    async sendcard() {
      if (!now) return;
      try { await navigator.share({ files: [now.file], title: 'Gaffer', text: `${now.title}. https://${SITE}` }); } catch (e) { if (e.name !== 'AbortError') U.toast('That did not work. Press and hold the picture to save it.'); }
    },
    savecard() {
      if (!now) return;
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(now.file), download: now.file.name });
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      U.toast('Look for the picture among your downloads.');
    },
  });
}
