// Gaffer: will a club let a player go? Money alone does not buy the best men of a big club or of a rival.
// The answer depends on the situation today: how important he is, his contract, the table, the time of the year, and how he feels.
{
  const G = Gaffer, { clamp } = G, S = G.Season, num = Number.isFinite;
  const LEVELS = ['They would let him go', 'Possible', 'Hard', 'Not for sale now', 'Not for sale'], FROM = [14, 36, 54, 72], CLOSED = 3;
  /** What the grip of a club does to the price: [grip, factor], with straight lines between, so that a small change of the situation is a small change of the price. */
  const PRICE = [[0, .92], [14, 1], [36, 1.18], [54, 1.5], [72, 2.05], [90, 2.4]], STAR = 80, NEAR = 5, UNHAPPY = 40, GOOD = 79.5, POOR = 8000;
  function factor(s) {
    const g = clamp(Math.max(s.grip, s.level ? FROM[s.level - 1] : 0), 0, 90), i = Math.max(1, PRICE.findIndex(([v]) => v >= g)), [a, x] = PRICE[i - 1], [b, y] = PRICE[i];
    return x + (y - x) * (g - a) / (b - a);
  }
  const DERBIES = [['Manchester City', 'Manchester United'], ['Liverpool', 'Manchester United'], ['Liverpool', 'Everton'], ['Arsenal', 'Tottenham'], ['Arsenal', 'Chelsea'], ['Chelsea', 'Tottenham'], ['Newcastle United', 'Sunderland'], ['Crystal Palace', 'Brighton'], ['Leeds United', 'Manchester United'], ['Aston Villa', 'Birmingham City'], ['Wolves', 'West Brom'], ['West Ham United', 'Millwall'], ['Chelsea', 'Fulham'], ['Nottingham Forest', 'Derby County'], ['Ipswich Town', 'Norwich City'], ['Burnley', 'Blackburn Rovers'], ['Southampton', 'Portsmouth'], ['Middlesbrough', 'Sunderland'],
    ['Barcelona', 'Real Madrid'], ['Real Madrid', 'Atlético Madrid'], ['Barcelona', 'Espanyol'], ['Sevilla', 'Real Betis'], ['Athletic Bilbao', 'Real Sociedad'], ['Valencia', 'Levante'], ['Valencia', 'Villarreal'], ['Celta Vigo', 'Deportivo La Coruña'], ['Sporting Gijón', 'Real Oviedo'], ['Genoa', 'Sampdoria'], ['Inter', 'AC Milan'], ['Inter', 'Juventus'], ['Juventus', 'Torino'], ['Juventus', 'Napoli'], ['Roma', 'Lazio'],
    ['Bayern Munich', 'Borussia Dortmund'], ['Borussia Dortmund', 'Schalke 04'], ['Hamburg', 'Werder Bremen'], ['Köln', 'Gladbach'], ['Hamburg', 'St. Pauli'], ['Hertha Berlin', 'Union Berlin'], ['Hannover', 'Eintracht Braunschweig'], ['Nürnberg', 'Greuther Fürth'], ['Stuttgart', 'Karlsruhe'], ['Paris Saint-Germain', 'Marseille'], ['Lyon', 'Saint-Étienne'], ['Lille', 'Lens'], ['Nice', 'Monaco'],
    ['Benfica', 'Porto'], ['Benfica', 'Sporting CP'], ['Porto', 'Sporting CP'], ['Braga', 'Vitória de Guimarães'], ['Ajax', 'Feyenoord'], ['Ajax', 'PSV'], ['Feyenoord', 'PSV'], ['Feyenoord', 'Sparta Rotterdam'], ['Anderlecht', 'Club Brugge'], ['Anderlecht', 'Standard Liège'], ['Club Brugge', 'Cercle Brugge'], ['Galatasaray', 'Fenerbahçe'], ['Galatasaray', 'Beşiktaş'], ['Fenerbahçe', 'Beşiktaş'],
    ['Hà Nội', 'Công An Hà Nội'], ['Hà Nội', 'Thể Công Viettel'], ['Công An Hà Nội', 'Thể Công Viettel'], ['Hà Nội', 'Hải Phòng'], ['Sông Lam Nghệ An', 'Hồng Lĩnh Hà Tĩnh'], ['Sheffield United', 'Sheffield Wednesday'], ['Bristol City', 'Cardiff City'], ['Cardiff City', 'Swansea City']];
  const derby = (a, b) => DERBIES.some(([x, y]) => (x === a.n && y === b.n) || (x === b.n && y === a.n));

  // What is the same for every player of a club in one round is worked out once.
  let memo = { key: '', clubs: new Map() };
  function state(c) {
    const W = G.W, key = `${W.season}|${W.step}|${W.me}`;
    if (memo.key !== key || memo.W !== W) memo = { key, W, clubs: new Map() };
    let s = memo.clubs.get(c.id);
    if (!s) {
      const teams = c.lg ? W.lg[c.lg].teams : [], played = c.lg ? W.lg[c.lg].tab[c.id]?.p || 0 : 0;
      s = { played, due: teams.filter(i => G.Stature.pull(G.club(i)) > G.Stature.pull(c)).length + 1, pos: played ? S.position(c.id) : 0, most: Math.max(1, ...G.squad(c.id).map(p => p.st[0])) };
      memo.clubs.set(c.id, s);
    }
    return s;
  }
  /** Clubs that fight for the same things: a derby, two of the strongest six of a league that are not far apart, or two of the first four after ten matches. */
  function rivals(a, b) {
    if (a.id === b.id) return false;
    if (derby(a, b)) return true;
    if (!a.lg || a.lg !== b.lg) return false;
    const x = state(a), y = state(b);
    return (x.due <= 6 && y.due <= 6 && Math.abs(G.Stature.pull(a) - G.Stature.pull(b)) <= NEAR) || (x.played >= 10 && x.pos <= 4 && y.pos <= 4);
  }
  /** What the manager's word has done to a player this year: 1 he wants to come, -1 his club is angry, 0 nothing. */
  const now = () => G.W.season * 100 + G.W.step, YEAR = 100, RECENT = 25, CALLS = 2;
  const wooed = () => { const w = G.W.woo; return w && typeof w === 'object' && !Array.isArray(w) ? Object.fromEntries(Object.entries(w).filter(([, v]) => Array.isArray(v) && Math.abs(v[0]) === 1 && num(v[1]) && now() - v[1] < YEAR && now() >= v[1])) : {}; };
  const heart = p => wooed()[p.i]?.[0] || 0;

  /**
   * How strongly his club holds on to a player when `buyer` calls.
   * Returns { level 0-4, name, why: [[helps the buyer, words]] }, the strongest reason first.
   */
  function of(p, buyer = G.club(G.W.me)) {
    if (p.c < 0 || p.c === buyer.id) return { level: 0, grip: 0, name: LEVELS[0], why: [] };
    const W = G.W, c = G.club(p.c), s = state(c), mine = buyer.id === W.me, size = G.Stature.of(c), big = G.Stature.big(c), worth = q => q.age < 22 ? Math.max(q.o, q.pot - 5) : q.o, rank = G.squad(c.id).filter(q => worth(q) > worth(p)).length, better = G.squad(c.id).filter(q => q.o > p.o).length, talent = better > rank + 2; // a boy with a great future counts for more than he can do now
    const why = [], add = (v, t) => { why.push([v, t]); }, key = rank < 11, left = p.ct - W.season, w = W.cal[W.step]?.w ?? 0, rival = rivals(c, buyer);
    const step = clamp((G.Stature.pull(buyer) - G.Stature.pull(c)) * 2.6, -18, 22);
    add(rank < 3 ? 40 : rank < 7 ? 30 : rank < 11 ? 20 : rank < 16 ? 8 : -6, talent && rank < 11 ? 'He is one of their great talents.' : rank < 1 ? 'He is their best player.' : rank < 3 ? 'He is one of their three best players.' : rank < 7 ? 'He is a key man for them.' : rank < 11 ? 'He is in their first team.' : rank < 16 ? '' : 'They have better players than him.');
    if (rival) add(key ? 22 : 8, `${c.n} are your rivals and will not make you stronger.`);
    if (key && big) add(size > 3 ? 16 : 11, `${c.n} are a big club. They do not need the money.`);
    else if (key && c.rep >= GOOD) add(5, `${c.n} have a good team and want to keep it together.`);
    if (key || step > 0) add(-step, step > 6 ? 'You are the bigger club.' : step < -6 ? 'They are a bigger club than yours.' : '');
    const winter = w >= 12;
    add(left < 1 ? (winter ? -24 : -16) : left < 2 ? (winter ? -8 : 0) : left < 3 ? 4 : 10, left < 1 ? `His contract ends in June ${p.ct + 1}. If they do not sell him, he leaves for nothing.` : left < 2 ? `His contract runs until June ${p.ct + 1}, not much longer.` : left < 3 ? '' : `His contract runs until June ${p.ct + 1}.`);
    if (key && winter) add(8, 'They do not want to lose him in the middle of the season.');
    if (p.age < 22 && p.pot >= 88) add(12, 'They want to build their team around him.');
    if (p.age > 30) add(p.age > 32 ? -14 : -8, `At ${p.age} they can let him go.`);
    if (p.listed) add(-45, 'They have put him up for sale.');
    if (p.mor < UNHAPPY) add(-14, 'He is unhappy there.');
    if (s.played > 11 && p.st[0] < s.most * .4 && !p.inj && !talent) add(-10, 'He hardly plays there.');
    if (s.played > 11 && s.pos - s.due >= 5) add(-9, 'Their season is going badly.');
    if (key && s.played > 11 && s.pos <= 2) add(3.5, 'They are fighting for the title.');
    if (c.budget < POOR * G.coin(c) && !big) add(-8, 'They need money.');
    const love = mine ? heart(p) : 0;
    if (love) add(love > 0 ? -16 : 8, love > 0 ? 'He has told them he would like to play for you.' : 'They are angry that you spoke to him.');
    const grip = why.reduce((t, [v]) => t + v, 0);
    let level = FROM.filter(v => grip >= v).length;
    const never = rival && !p.listed && rank < 7, open = left < 1 || p.listed || p.mor < UNHAPPY || love > 0;
    if (never) level = Math.max(level, CLOSED); // no money makes a rival give away his best men
    else if (rival && !p.listed && rank < 11) level = Math.max(level, 2);
    if (!open && big && Math.max(p.o, worth(p)) >= STAR && rank < 7) level = Math.max(level, rank < 3 ? CLOSED : 2); // a big club keeps its three best unless something is wrong between them
    return { level, grip, rival, never, rank, name: LEVELS[level], why: why.filter(x => x[1] && Math.abs(x[0]) > 3).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])).map(([v, t]) => [v < 0, t]) };
  }
  const closed = p => of(p).level >= CLOSED;

  // ---------- a word with the player ----------
  /** Can the manager let him know that he wants him? Returns the reason why not, or null. */
  function silent(p) {
    if (p.c < 0 || p.c === G.W.me || p.lp >= 0) return 'There is nothing to talk about.';
    const t = G.W.talks[p.i];
    if (of(p).never) return `${G.club(p.c).n} are your rivals. They will not let him go to you.`;
    if (t?.stage === 'player') return 'You have agreed a price with his club already.';
    if (t?.shut) return 'His club has ended the talks. Wait for the next window.';
    if (wooed()[p.i]) return heart(p) > 0 ? 'He knows that you want him.' : 'You have asked him this year. He wants to stay.';
    if (Object.values(wooed()).filter(v => now() - v[1] < RECENT).length >= CALLS) return `You have done this with ${CALLS} players lately. More would hurt your good name.`;
    return G.Market.terms(p).no;
  }
  /** He may push for a move, or his club may get angry. One try a year. */
  function approach(p) {
    const no = silent(p), c = G.club(p.c);
    if (no) return { text: no };
    const yes = Math.random() < clamp((G.Market.terms(p).keen - 40) / 100, .06, .55);
    G.W.woo = { ...wooed(), [p.i]: [yes ? 1 : -1, now()] };
    delete G.W.talks[p.i]; // the price is made anew
    if (yes) { p.mor = clamp(p.mor - 12, 10, 100); return { ok: true, text: `${p.n} is flattered. He tells ${c.n} that he would like to play for you.` }; }
    return { text: `He wants to stay, and ${c.n} are angry that you spoke to him.` };
  }
  Object.assign(G, { Stance: { state, LEVELS, CLOSED, DERBIES, factor, of, closed, rivals, derby, silent, approach, heart } });
}
