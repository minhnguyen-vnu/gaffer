// Gaffer, part 1: the football world. Players, clubs, ratings, line-ups. Pure logic, no DOM.
window.Gaffer = (() => {
  const ATTR = ['Pace', 'Shooting', 'Passing', 'Dribbling', 'Defending', 'Heading', 'Strength', 'Stamina'];
  const GK_ATTR = ['Reflexes', 'Handling', 'Positioning', 'Distribution', 'Aerial reach', 'Rushing out', 'Strength', 'Stamina'];
  // How much each attribute counts in each position. The player data was built with the same table.
  const WEIGHTS = {
    GK: [.28, .2, .25, .08, .12, .07, 0, 0],
    CB: [.08, 0, .1, .04, .45, .17, .14, .02],
    LB: [.2, .02, .15, .13, .3, .03, .05, .12],
    DM: [.05, .03, .24, .08, .33, .05, .1, .12],
    CM: [.07, .1, .32, .17, .14, .02, .05, .13],
    AM: [.1, .2, .3, .28, 0, .02, .03, .07],
    LW: [.24, .2, .16, .32, 0, .02, .02, .04],
    ST: [.17, .4, .07, .15, 0, .11, .08, .02],
  };
  WEIGHTS.RB = WEIGHTS.LB; WEIGHTS.RW = WEIGHTS.LW;
  const POS = ['GK', 'RB', 'CB', 'LB', 'DM', 'CM', 'AM', 'RW', 'LW', 'ST'];
  const POS_NAME = { GK: 'Goalkeeper', RB: 'Right-back', CB: 'Centre-back', LB: 'Left-back', DM: 'Defensive midfielder', CM: 'Central midfielder', AM: 'Attacking midfielder', RW: 'Right winger', LW: 'Left winger', ST: 'Striker' };
  // How well a player adapts away from home position.
  const FAMILIAR = { 'LB-RB': .95, 'CB-LB': .92, 'CB-RB': .92, 'CB-DM': .94, 'CM-DM': .98, 'AM-CM': .97, 'AM-LW': .96, 'AM-RW': .96, 'LW-RW': .985, 'LW-ST': .95, 'RW-ST': .95, 'AM-ST': .95, 'LB-LW': .92, 'RB-RW': .92, 'DM-LB': .88, 'DM-RB': .88, 'CM-LW': .9, 'CM-RW': .9, 'AM-DM': .92 };
  // `ctry` is the key of the country's first division and of its cup. `below`: the division its last clubs go down to, `up`: how many come up from here.
  // `rich` is transfer money, `coin` prizes and gates, `pay` wages, all against the first five leagues.
  const LEAGUES = {
    ENG: { name: 'Premier League', cup: 'FA Cup', land: 'England', ctry: 'ENG', below: 'ENG2', ucl: 4, uel: 2, down: 3, rich: 1.45 },
    ESP: { name: 'La Liga', cup: 'Copa del Rey', land: 'Spain', ctry: 'ESP', below: 'ESP2', ucl: 4, uel: 2, down: 3, rich: 1 },
    ITA: { name: 'Serie A', cup: 'Coppa Italia', land: 'Italy', ctry: 'ITA', below: 'ITA2', ucl: 4, uel: 2, down: 3, rich: 1 },
    GER: { name: 'Bundesliga', cup: 'DFB-Pokal', land: 'Germany', ctry: 'GER', below: 'GER2', ucl: 4, uel: 2, down: 2, rich: 1 },
    FRA: { name: 'Ligue 1', cup: 'Coupe de France', land: 'France', ctry: 'FRA', below: 'FRA2', ucl: 3, uel: 2, down: 2, rich: .85 },
    POR: { name: 'Liga Portugal', cup: 'Taça de Portugal', land: 'Portugal', ctry: 'POR', ucl: 2, uel: 3, down: 2, rich: .7, coin: .7 },
    NED: { name: 'Eredivisie', cup: 'KNVB Cup', land: 'Netherlands', ctry: 'NED', ucl: 2, uel: 3, down: 3, rich: .7, coin: .7 },
    BEL: { name: 'Belgian Pro League', cup: 'Belgian Cup', land: 'Belgium', ctry: 'BEL', ucl: 1, uel: 2, down: 2, rich: .65, coin: .6 },
    TUR: { name: 'Süper Lig', cup: 'Turkish Cup', land: 'Turkey', ctry: 'TUR', ucl: 1, uel: 2, down: 3, rich: .75, coin: .7 },
    VIE: { name: 'V.League 1', cup: 'Vietnamese Cup', land: 'Vietnam', ctry: 'VIE', ucl: 0, uel: 0, down: 2, rich: .15, coin: .1, pay: .12 },
    ENG2: { name: 'Championship', land: 'England', ctry: 'ENG', up: 3, ucl: 0, uel: 0, down: 3, rich: .6, coin: .6 },
    ESP2: { name: 'Segunda División', land: 'Spain', ctry: 'ESP', up: 3, ucl: 0, uel: 0, down: 4, rich: .45, coin: .4 },
    ITA2: { name: 'Serie B', land: 'Italy', ctry: 'ITA', up: 3, ucl: 0, uel: 0, down: 3, rich: .45, coin: .4 },
    GER2: { name: '2. Bundesliga', land: 'Germany', ctry: 'GER', up: 2, ucl: 0, uel: 0, down: 2, rich: .5, coin: .5 },
    FRA2: { name: 'Ligue 2', land: 'France', ctry: 'FRA', up: 2, ucl: 0, uel: 0, down: 2, rich: .4, coin: .4 },
  };
  /** Careers from before December 2026 know only these five, until their next summer. */
  const FIRST_LEAGUES = ['ENG', 'ESP', 'ITA', 'GER', 'FRA'];
  /** The leagues that are played in this career. */
  const leagues = (w = W) => w?.leagues || FIRST_LEAGUES;
  /** What prizes and gates are worth at this club, 1 in the first five leagues. */
  const coin = c => LEAGUES[c.lg]?.coin ?? 1;
  // [position, x 0..100, y 0 own goal .. 100 their goal]. The goalkeeper is always first.
  const GK = ['GK', 50, 5], FOUR = [['LB', 14, 25], ['CB', 37, 20], ['CB', 63, 20], ['RB', 86, 25]], THREE = [['CB', 26, 20], ['CB', 50, 18], ['CB', 74, 20]], FIVE = [['LB', 10, 30], ['CB', 29, 19], ['CB', 50, 17], ['CB', 71, 19], ['RB', 90, 30]];
  const FRONT = [['LW', 17, 76], ['RW', 83, 76], ['ST', 50, 85]], PAIR = [['ST', 37, 82], ['ST', 63, 82]];
  const FORMATIONS = {
    '4-3-3': [GK, ...FOUR, ['DM', 50, 38], ['CM', 30, 52], ['CM', 70, 52], ...FRONT],
    '4-3-3 attack': [GK, ...FOUR, ['CM', 32, 48], ['CM', 68, 48], ['AM', 50, 64], ...FRONT],
    '4-3-3 flat': [GK, ...FOUR, ['CM', 26, 51], ['CM', 50, 47], ['CM', 74, 51], ...FRONT],
    '4-3-3 defend': [GK, ...FOUR, ['DM', 35, 40], ['DM', 65, 40], ['CM', 50, 54], ...FRONT],
    '4-2-1-3': [GK, ...FOUR, ['DM', 35, 41], ['DM', 65, 41], ['AM', 50, 62], ...FRONT],
    '4-2-3-1': [GK, ...FOUR, ['DM', 36, 41], ['CM', 64, 46], ['LW', 17, 67], ['AM', 50, 64], ['RW', 83, 67], ['ST', 50, 86]],
    '4-4-2': [GK, ...FOUR, ['LW', 14, 58], ['CM', 38, 48], ['CM', 62, 48], ['RW', 86, 58], ...PAIR],
    '4-1-2-1-2': [GK, ...FOUR, ['DM', 50, 37], ['CM', 27, 50], ['CM', 73, 50], ['AM', 50, 64], ...PAIR],
    '4-2-2-2': [GK, ...FOUR, ['DM', 36, 41], ['DM', 64, 41], ['AM', 32, 64], ['AM', 68, 64], ...PAIR],
    '4-2-4': [GK, ...FOUR, ['CM', 36, 48], ['CM', 64, 48], ['LW', 13, 76], ...PAIR, ['RW', 87, 76]],
    '4-1-4-1': [GK, ...FOUR, ['DM', 50, 37], ['LW', 14, 62], ['CM', 37, 56], ['CM', 63, 56], ['RW', 86, 62], ['ST', 50, 84]],
    '4-4-1-1': [GK, ...FOUR, ['LW', 14, 57], ['CM', 38, 48], ['CM', 62, 48], ['RW', 86, 57], ['AM', 50, 67], ['ST', 50, 86]],
    '4-5-1': [GK, ...FOUR, ['LW', 13, 58], ['CM', 31, 51], ['DM', 50, 40], ['CM', 69, 51], ['RW', 87, 58], ['ST', 50, 82]],
    '3-5-2': [GK, ...THREE, ['LB', 10, 48], ['DM', 50, 38], ['CM', 31, 54], ['CM', 69, 54], ['RB', 90, 48], ...PAIR],
    '3-4-3': [GK, ...THREE, ['LB', 11, 46], ['CM', 38, 46], ['CM', 62, 46], ['RB', 89, 46], ['LW', 20, 76], ['RW', 80, 76], ['ST', 50, 85]],
    '3-4-2-1': [GK, ...THREE, ['LB', 11, 46], ['CM', 38, 46], ['CM', 62, 46], ['RB', 89, 46], ['AM', 33, 67], ['AM', 67, 67], ['ST', 50, 85]],
    '3-4-1-2': [GK, ...THREE, ['LB', 11, 46], ['CM', 38, 46], ['CM', 62, 46], ['RB', 89, 46], ['AM', 50, 64], ...PAIR],
    '5-3-2': [GK, ...FIVE, ['DM', 50, 41], ['CM', 29, 54], ['CM', 71, 54], ...PAIR],
    '5-4-1': [GK, ...FIVE, ['LW', 17, 58], ['CM', 38, 48], ['CM', 62, 48], ['RW', 83, 58], ['ST', 50, 82]],
  };
  const FORMATION_NOTE = { '4-3-3': 'one DM', '4-3-3 attack': 'with an AM', '4-3-3 flat': 'three CMs', '4-3-3 defend': 'two DMs', '4-1-2-1-2': 'diamond' };
  const AI_SHAPES = ['4-3-3', '4-2-3-1', '4-4-2', '4-1-4-1', '3-5-2', '3-4-3', '5-3-2'];
  /** The slots of a tactic: the manager's own shape when there is one, otherwise the named formation. Also takes a name or a list. */
  const slotsOf = t => Array.isArray(t) ? t : typeof t === 'string' ? FORMATIONS[t] : t.slots || FORMATIONS[t.f];
  /** Which position is this spot on the pitch? */
  function detect(x, y) {
    const wide = x < 24 ? 'L' : x > 76 ? 'R' : '';
    if (y < 34) return wide ? wide + 'B' : 'CB';
    if (y < 52 && (x < 22 || x > 78)) return wide + 'B';
    if (y < 44) return 'DM';
    if (y < 60) return x < 22 || x > 78 ? wide + 'W' : 'CM';
    if (y < 74) return x < 28 ? 'LW' : x > 72 ? 'RW' : 'AM';
    return x < 30 ? 'LW' : x > 70 ? 'RW' : 'ST';
  }
  /** "4-3-3" and so on. One of the formations has its own name, in whatever order its men are listed; any other shape is read off the pitch. */
  function shapeName(slots) {
    const here = new Set(slots.map(q => q.join())), known = Object.keys(FORMATIONS).find(f => here.size === FORMATIONS[f].length && FORMATIONS[f].every(q => here.has(q.join())));
    if (known) return known.split(' ')[0];
    const lines = [0, 0, 0, 0];
    for (const [pos, , y] of slots.slice(1)) lines[/B$/.test(pos) && y < 40 ? 0 : pos === 'DM' || pos === 'CM' || /B$/.test(pos) || (/W$/.test(pos) && y < 63) ? 1 : pos === 'AM' || (/W$/.test(pos) && y < 72) ? 2 : 3]++; // wide men level with an AM belong to his line
    return lines.filter(Boolean).join('-');
  }

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.0;
  const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function weighted(list, w) {
    const ws = list.map(w), total = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < list.length; i++) if ((r -= ws[i]) <= 0) return list[i];
    return list[list.length - 1];
  }

  // ---------- the live world ----------
  let W = null;              // everything saved
  let squads = new Map();    // club id -> players (derived)

  const NEAR = Object.fromEntries(Object.keys(WEIGHTS).map(a => [a, Object.fromEntries(Object.keys(WEIGHTS).map(b => [b, a === b ? 1 : FAMILIAR[[a, b].sort().join('-')] ?? .82]))])); // looked up a hundred thousand times a matchday
  const familiar = (a, b) => NEAR[a]?.[b] ?? (a === b ? 1 : .82);
  /** Rating of a player in a given position, before condition and form. */
  function rate(p, pos = p.pos) {
    if ((p.pos === 'GK') !== (pos === 'GK')) return 28;
    const w = WEIGHTS[pos];
    let s = 0;
    for (let i = 0; i < 8; i++) s += w[i] * p.a[i];
    return s * familiar(p.pos, pos);
  }
  const refresh = p => { p.o = Math.round(rate(p)); return p; };
  /** Rating on the day: fitness, form and morale included. */
  // Names as they are typed on a keyboard that lacks the letters of other languages.
  const LETTERS = { đ: 'd', ð: 'd', ø: 'o', ł: 'l', ı: 'i', ß: 'ss', æ: 'ae', þ: 'th' };
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[đðøłıßæþ]/g, x => LETTERS[x]);
  const today = (p, pos, fit = window.Gaffer.fit(p)) => rate(p, pos) * (.87 + .13 * fit / 100) + (p.form - 6.7) * 1.3 + (p.mor - 60) * .025 - (p.set || 0);
  const ready = p => !p.inj && !p.ban;

  const club = id => W.clubs[id];
  const squad = id => squads.get(id) || [];
  function index() {
    squads = new Map(W.clubs.map(c => [c.id, []]));
    for (const p of W.players) if (p.c >= 0) squads.get(p.c).push(p);
  }
  function move(p, to) {
    window.Gaffer.Annals.left(p);
    const from = squads.get(p.c), old = p.c;
    if (from) from.splice(from.indexOf(p), 1);
    p.c = to;
    delete p.no; delete p.vow; // the shirt stays, and so do promises
    if (to >= 0) squads.get(to).push(p);
    window.Gaffer.Settle.arrive(p, old);
    for (const c of W.clubs) if (c.xi) c.xi = c.xi.map(i => i === p.i ? -1 : i);
  }
  const player = i => W.byId.get(i);

  /** Best available eleven for a shape (name, tactic or list of slots): returns player ids slot by slot. */
  function autoXI(list, shape) {
    const slots = slotsOf(shape), xi = Array(11).fill(-1), used = new Set(), pairs = [];
    let pool = list.filter(ready);
    if (pool.length < 11) pool = list;
    for (const p of pool) {
      const fit = window.Gaffer.fit(p), worth = {}; // two centre-backs, one sum
      for (let s = 0; s < 11; s++) if ((p.pos === 'GK') === (s === 0)) pairs.push([worth[slots[s][0]] ??= today(p, slots[s][0], fit) - (fit < 62 ? 6 : 0), p.i, s]);
    }
    pairs.sort((a, b) => b[0] - a[0]);
    for (const [, id, s] of pairs) if (xi[s] < 0 && !used.has(id)) { xi[s] = id; used.add(id); }
    for (let s = 0; s < 11; s++) if (xi[s] < 0) { const p = pool.find(q => !used.has(q.i)); if (p) { xi[s] = p.i; used.add(p.i); } }
    return xi;
  }
  /** Fill holes left by sales, injuries and bans without disturbing the rest of the manager's choice. */
  function repairXI(c) {
    if (c.id === W.me && W.cal && window.Gaffer.Squads) return window.Gaffer.Squads.lineup().xi; // the manager's own club follows the squad profile
    const list = squad(c.id), slots = slotsOf(c.tac);
    if (!c.xi) c.xi = autoXI(list, c.tac);
    const ok = c.xi.map(i => { const p = i >= 0 && player(i); return p && p.c === c.id && ready(p) ? i : -1; });
    ok.forEach((id, s) => {
      if (id >= 0) return;
      const free = list.filter(p => ready(p) && !ok.includes(p.i) && (p.pos === 'GK') === (s === 0));
      const best = free.sort((a, b) => today(b, slots[s][0]) - today(a, slots[s][0]))[0] || list.find(p => !ok.includes(p.i));
      if (best) ok[s] = best.i;
    });
    c.xi = ok;
    return ok;
  }
  const bench = (c, xi, n = 9) => {
    const rest = squad(c.id).filter(p => ready(p) && !xi.includes(p.i)).sort((a, b) => today(b) - today(a));
    const gk = rest.find(p => p.pos === 'GK');
    return [...(gk ? [gk] : []), ...rest.filter(p => p !== gk)].slice(0, n).map(p => p.i);
  };

  // ---------- money ----------
  const LEAGUE_RICH = c => c.lg ? LEAGUES[c.lg].rich : c.ctry === 'OTH' ? .8 : Math.min(.6, LEAGUES[c.ctry].rich);
  const PAY = c => LEAGUES[c.lg || c.ctry]?.pay ?? 1;
  const wageFor = (p, c) => Math.max(2, Math.round(100 * Math.exp(.13 * (p.o - 77.5)) * (p.age < 21 ? .6 : 1) * (.7 + .3 * LEAGUE_RICH(c)) * PAY(c)));
  /** Market value in thousands of euros from ability, age and potential; used once careers move past the real data. */
  // What is left of the price of a good man from 28 on, measured against real market values: nobody pays a fortune for three more good years. Weaker men lose less, they never cost much.
  const FADE = [.9, .7, .6, .53, .47, .4, .38, .36, .34], HIGH = 100000, SLOWER = .75, TOP = 200000; // above HIGH every million is harder to reach
  function worth(p) {
    const old = [0, 1.5, 2.5, 3.5, 5, 6, 7, 7.6, 9, 10.5, 12, 13][clamp(p.age - 29, 0, 11)];
    const young = p.age < 24 ? Math.max(0, p.pot - p.o) * .5 : 0;
    const o = p.o + young - old * .75 - (p.pos === 'GK' ? 1.8 : 0), base = 10 ** (o < 78 ? (o - 68) / 7.7 : 1.3 + (o - 78) / 12.1) * 1000;
    const faded = base * (p.age < 28 ? 1 : FADE[Math.min(p.age - 28, FADE.length - 1)] ** clamp((p.o - 70) / 10, .3, 1)), v = faded > HIGH ? HIGH + (faded - HIGH) * SLOWER : faded;
    return Math.max(50, Math.round(Math.min(v, TOP) / 50) * 50);
  }
  const money = k => { if (!k) return '€0'; const a = Math.abs(k), s = k < 0 ? '-' : ''; return a >= 1e6 ? `${s}€${(a / 1e6).toFixed(2)}bn` : a >= 1000 ? `${s}€${(a / 1000).toFixed(a >= 1e5 || a % 1000 < 50 ? 0 : 1)}m` : `${s}€${Math.round(a)}k`; };

  const reputation = id => { const top = squad(id).map(p => p.o).sort((a, b) => b - a).slice(0, 15); return top.length ? sum(top, o => o) / top.length : 55; };

  // ---------- building a new career ----------
  /** Apply the ability review to a player: every strength moves by `d`, the potential by `dp`. */
  function correct(p, d, dp) {
    p.a = p.a.map(v => clamp(+(v + d).toFixed(1), 12, 99));
    refresh(p);
    p.pot = clamp(p.pot + dp, p.o, 96);
    return p;
  }
  const divisionOf = (ctry, tier) => tier === 1 ? ctry : tier === 2 && LEAGUES[`${ctry}2`] ? `${ctry}2` : null;
  function parse() {
    const D = window.GafferData;
    const clubs = D.clubs.map((r, id) => ({ id, n: r[0], ctry: r[1], tier: r[2], lg: divisionOf(r[1], r[2]), c1: r[3], c2: r[4], ground: r[5], cap: r[6], eu: r[7], uefa: r[7] < 0 ? 0 : 1, land: r[8] || undefined, form: [], tac: { f: '4-3-3', m: 1, s: 'balanced' }, ...(r[9] ? { own: D.clubs.findIndex(q => q[0] === r[9]) } : {}) })); // `own`: the first team of a reserve side
    const players = D.players.trim().split('\n').map((line, i) => {
      const f = line.split('|');
      const p = { i, n: f[0], dob: f[1], age: +f[2], nat: f[3], pos: f[4], c: +f[5], v: +f[6], ct: +f[7], foot: f[8], h: +f[9], lp: f[10] === '' ? -1 : +f[10], ls: f[11] ? f[11].split(',').map(Number) : null, a: f[12].split(',').map(Number), pot: +f[13], est: f[14] === '1' ? 1 : 0, fit: 96, form: 6.7, mor: 65, inj: 0, ban: 0, y: 0, st: [0, 0, 0, 0] };
      return correct(p, +f[15] || 0, +f[16] || 0);
    });
    return { clubs, players };
  }
  const STYLES = ['balanced', 'possession', 'press', 'counter', 'direct'];
  function newWorld(me, name, relaxed) {
    const { clubs, players } = parse();
    W = { v: 1, rev: 2, id: Date.now().toString(36), medals: {}, leagues: Object.keys(LEAGUES), season: 2026, step: 0, me, boss: name || 'The Gaffer', relaxed: !!relaxed, clubs, players, news: [], inbox: [], history: [], shortlist: [], talks: {}, conf: 60, seen: {}, trophies: [], career: { p: 0, w: 0, d: 0, l: 0 }, train: 'balanced' };
    link();
    for (const c of W.clubs) setupClub(c);
    for (const p of W.players) p.w = wageFor(p, club(p.c));
    club(me).xi = autoXI(squad(me), club(me).tac);
    club(me).wageCap = wageRoom(me);
    return W;
  }
  /** The formation that suits the men of a club best. */
  function bestShape(c) {
    const list = squad(c.id);
    return AI_SHAPES.map(f => { const xi = autoXI(list, f); return [f, sum(xi, id => id < 0 ? 40 : rate(player(id), FORMATIONS[f][xi.indexOf(id)][0])) + (f === '4-2-3-1' || f === '4-3-3' ? 6 : 0)]; }).sort((a, b) => b[1] - a[1])[0][0];
  }
  function setupClub(c) {
    c.rep = +reputation(c.id).toFixed(1);
    const base = Math.max(0, c.rep - 66);
    c.budget = Math.round((base * base * .42 + 4) * LEAGUE_RICH(c)) * 1000;
    delete c.tac.slots;
    c.tac.f = bestShape(c);
    c.tac.s = STYLES[(c.id * 7 + 3) % 5];
  }
  const wages = id => sum(squad(id), p => p.w || 0);
  /** What a new manager may pay in wages. */
  const wageRoom = id => Math.round(wages(id) * 1.12 + 150 * PAY(club(id)));
  function link() { W.byId = new Map(W.players.map(p => [p.i, p])); index(); }

  return {
    ATTR, GK_ATTR, WEIGHTS, POS, POS_NAME, LEAGUES, FIRST_LEAGUES, leagues, divisionOf, coin, wageRoom, FORMATIONS, FORMATION_NOTE, STYLES, slotsOf, detect, shapeName, correct,
    clamp, rnd, pick, gauss, sum, shuffle, weighted,
    get W() { return W; }, set W(w) { W = w; if (w) link(); },
    plain, rate, today, ready, refresh, club, squad, move, player, autoXI, repairXI, bench, familiar,
    wageFor, worth, money, wages, reputation, setupClub, bestShape, parse, newWorld, link, index,
  };
})();
