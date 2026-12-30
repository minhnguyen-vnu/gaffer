// Gaffer: the men and women behind the team. Four jobs, each filled by somebody with one to five stars, paid out of the room for wages. Without anybody everything is as it was before there was a staff.
{
  const G = Gaffer, S = G.Season, { clamp, money } = G, TOP = 5, CHOICE = 3, LEAVING = 12; // LEAVING: weeks of wages that somebody gets who has to go
  const JOBS = {
    f: ['Fitness coach', 'The legs recover faster every day.', n => `+${n * 3}% recovery`],
    y: ['Youth coach', 'Players up to 21 improve faster.', n => `+${n * 6}% growth for young players`],
    d: ['Doctor', 'Injuries in matches are less bad.', n => `${n * 6}% shorter injuries`],
    s: ['Chief scout', 'Tells you in the talks how low a club would go.', n => `accurate to about ${20 - n * 3}%`],
  };
  const PAY = [0, .12, .22, .36, .55, .85], COUNTRIES = ['ENG', 'ESP', 'ITA', 'GER', 'FRA', 'POR', 'NED', 'BEL', 'TUR', 'OTH']; // PAY: a part of what a usual player of the club earns
  const me = () => G.club(G.W.me), whole = x => x && typeof x === 'object' && typeof x.n === 'string' && Number.isInteger(x.s) && x.s >= 1 && x.s <= TOP && Number.isFinite(x.w) && x.w >= 0;
  /** Those who work for the manager's present club: { f, y, d, s }, each one { n: name, s: stars, w: wage a week } or missing. When he goes to another club they stay behind. */
  const men = () => { const t = G.W.staff; return t && t.c === G.W.me && t.l ? t.l : {}; };
  const stars = k => men()[k]?.s || 0;
  const wages = () => G.sum(Object.values(men()), x => x.w);
  /** What each star is worth: recovery of the legs, growth of the young, length of injuries. */
  const legs = () => 1 + .03 * stars('f'), growth = p => p.age < 22 ? 1 + .06 * stars('y') : 1, healing = () => 1 - .06 * stars('d');
  /** What the chief scout thinks a club would take for a player: near the truth, but seldom exact, and the same whenever he is asked. Null without a scout. */
  function guess(p, low) {
    const n = stars('s');
    return n && low > 0 ? G.Deals.round(low * (1 + ((p.i * 37 % 21) - 10) / 10 * (.2 - .03 * n))) : null;
  }

  /** The same luck for the same question, so that looking twice does not bring other people. */
  const luck = seed => { let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const usual = () => { const l = G.squad(G.W.me); return G.wages(G.W.me) / Math.max(1, l.length); };
  const most = () => { const r = me().rep; return r > 81 ? 5 : r > 71 ? 4 : 3; }; // the best go to the best
  /** Who would come for a job now. New people every half year. */
  function choice(k) {
    const W = G.W, half = W.cal[W.step]?.w >= 19 ? 1 : 0, own = men()[k];
    return Array.from({ length: CHOICE }, (_, i) => {
      const seed = W.season * 7919 + half * 104729 + 'fyds'.indexOf(k) * 1299709 + i * 15485863 + G.W.me * 31, r = n => luck(seed + n * 6700417);
      const s = clamp(Math.round(most() - i - r(1) * 1.4), 1, TOP), ctry = r(2) < .45 ? me().ctry : COUNTRIES[Math.floor(r(3) * COUNTRIES.length)];
      return { n: S.boyName(ctry, r(4), r(5), r(6)), s, w: Math.max(1, Math.round(usual() * PAY[s] * (.85 + r(7) * .3))) };
    }).filter(x => x.n !== own?.n);
  }
  /** Hires the person with this name. Whoever had the job goes, and gets the rest of the pay. */
  function hire(k, name) {
    const x = Object.hasOwn(JOBS, k) && choice(k).find(q => q.n === name), was = men()[k];
    if (!x) return { text: 'Nobody like that is free any more.' };
    if (x.w > (was?.w || 0) && x.w - (was?.w || 0) > G.Market.room()) return { text: `You have no room for a wage of ${money(x.w)} a week.` };
    if (was) { const r = go(k); if (!r.ok) return r; }
    G.W.staff = { c: G.W.me, l: { ...men(), [k]: x } };
    return { ok: true, text: `${x.n} works for you now.` };
  }
  const farewell = k => men()[k] ? men()[k].w * LEAVING : 0;
  function go(k) {
    const was = men()[k], sum = farewell(k);
    if (!was) return { text: 'Nobody has this job.' };
    if (sum > me().budget) return { text: `That costs ${money(sum)}. You have ${money(me().budget)}.` };
    G.Ledger.pay('off', -sum);
    G.W.staff = { c: G.W.me, l: Object.fromEntries(Object.entries(men()).filter(([q]) => q !== k)) };
    return { ok: true, text: `${was.n} has left.` };
  }
  /** What a file brings along. */
  function clean(w) {
    if (w.staff === undefined) return;
    const t = w.staff;
    if (!t || typeof t !== 'object' || !w.clubs[t.c] || !t.l || typeof t.l !== 'object') { delete w.staff; return; }
    w.staff = { c: t.c, l: Object.fromEntries(Object.entries(t.l).filter(([k, x]) => Object.hasOwn(JOBS, k) && whole(x)).map(([k, x]) => [k, { n: x.n.slice(0, 60), s: x.s, w: x.w }])) };
  }
  Object.assign(G, { Staff: { JOBS, TOP, men, stars, wages, legs, growth, healing, guess, choice, hire, farewell, go, clean } });
}
