// Gaffer: what somebody has who is injured, and how he comes back. A long time out costs the feeling for the match, and only matches bring it back.
{
  const G = Gaffer, { clamp, pick, rnd } = G;
  /** [most weeks, what it can be]. The place in this list is what is saved. */
  const KINDS = [[2, ['a knock', 'a tight muscle', 'a bruised foot', 'a stiff back']], [4, ['a pulled hamstring', 'a twisted ankle', 'a groin strain', 'a calf strain']], [10, ['a torn muscle', 'a broken toe', 'a stretched knee ligament', 'a damaged ankle ligament']], [99, ['a torn cruciate ligament', 'a broken leg', 'a torn Achilles tendon']]];
  const ALL = KINDS.flatMap(([, l]) => l), LONG = 4, RUST = .12, WORST = 1.4, LOW = 4.5, MANY = 60; // weeks from which on he misses the rhythm; form it costs for every week, and at most
  /** Most injuries are small, a few cost half a season. */
  function weeks() { const r = Math.random(); return Math.round(r < .5 ? rnd(1, 2.4) : r < .82 ? rnd(2.6, 4.4) : r < .96 ? rnd(5, 9) : rnd(12, 28)); }
  const DAILY = .00045, AGED = 30; // how often somebody is hurt on an ordinary day of training; from this age on more often
  /** Some break more easily than others, all their life: .6 to 1.5, and more when they get old. */
  const frail = p => (.6 + (p.i * 7919 % 100) / 110) * (p.age > AGED ? 1 + (p.age - AGED) * .05 : 1);
  /** Is he hurt in training today? It happens in every club. */
  const unlucky = p => Math.random() < DAILY * frail(p);
  const begin = (p, weeks) => { p.ail = [ALL.indexOf(pick(KINDS.find(([most]) => weeks <= most)[1])), weeks]; };
  /** What he has, in words, or null: older careers do not know. */
  const name = p => p.inj && p.ail ? ALL[p.ail[0]] : null;
  /** He is fit again. Returns what there is to say. */
  function end(p) {
    const n = p.ail?.[1] || 0; delete p.ail;
    if (n < LONG) return `${p.n} is fit again.`;
    p.form = clamp(p.form - Math.min(WORST, n * RUST), LOW, 9.5);
    return `${p.n} is fit again after ${n} weeks. He needs a few matches to find his rhythm.`;
  }
  function clean(w) { for (const p of w.players) if (p.ail !== undefined && !(Array.isArray(p.ail) && p.ail.length === 2 && p.inj && ALL[p.ail[0]] && Number.isInteger(p.ail[1]) && p.ail[1] > 0 && p.ail[1] < MANY)) delete p.ail; }
  Object.assign(G, { Ailing: { weeks, frail, unlucky, begin, name, end, clean } });
}
