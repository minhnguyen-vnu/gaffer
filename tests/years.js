// Several seasons in a row, without a browser: do men get older, do new ones come, does the world keep its size, and is nobody left behind at the foot of the table? Run: node tests/years.js [seed]
const fs = require('fs'), path = require('path'), vm = require('vm');
let seed = +process.argv[2] || 5, failed = 0;
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
Object.assign(global, { window: global, addEventListener() {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } });
const ROOT = path.join(__dirname, '..'), scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf('gaffer/ui.js'))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
const G = global.Gaffer, S = G.Season, M = G.Market, YEARS = 4, FIVE = ['ENG', 'ESP', 'ITA', 'GER', 'FRA'];
const near = (v, low, high, text) => { const ok = v >= low && v <= high; if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}: ${v.toFixed(2)} (${low} to ${high})\n`); }, mean = (l, f) => G.sum(l, f) / Math.max(1, l.length);
G.newWorld(G.parse().clubs.find(c => c.n === 'Real Madrid').id, '', true); S.startSeason();
const born = Math.max(...G.W.players.map(p => p.i)), first = G.W.players.length, age = mean(G.W.players, p => p.age), steps = [], last = [], best = [], makers = [], scorers = [], size = [G.Save.pack(G.W).length];
for (let y = 0; y < YEARS; y++) {
  const was = new Map(G.W.players.map(p => [p.i, p.o]));
  while (G.W.step < G.W.cal.length - 1) { M.playStep(null); G.W.inbox = []; }
  for (const p of G.W.players) if (p.o > 70) steps.push([p.age, p.pos === 'GK', p.o - was.get(p.i)]);
  for (const k of FIVE) { const L = G.W.lg[k].tab, t = S.sorted(L); last.push(L[t.at(-1)].pts); best.push(L[t[0]].pts); }
  const big = G.W.players.filter(p => p.c >= 0 && FIVE.includes(G.club(p.c).lg)); scorers.push(Math.max(...big.map(p => p.st[1]))); makers.push(Math.max(...big.map(p => p.st[2])));
  S.closeSeason(); if (y < YEARS - 1) { G.Signed.renew(); S.rollover(); } size.push(G.Save.pack(G.W).length);
}
const year = (a, b, gk = false) => mean(steps.filter(s => s[1] === gk && s[0] >= a && s[0] <= b), s => s[2]), top = [...G.W.players].sort((a, b) => b.o - a.o).slice(0, 100);
near(year(19, 22), .8, 2.6, 'a year makes a good man of 19 to 22 better by'); near(year(26, 28), -.2, .8, 'at 26 to 28 hardly any more'); near(year(31, 32), -1.5, -.6, 'at 31 and 32 he loses'); near(year(34, 39), -3, -1.5, 'from 34 on he loses'); near(year(30, 33, true), -.4, .2, 'a goalkeeper of that age hardly anything');
near(G.W.players.length / first, .93, 1.1, 'as many players as at the start'); near(mean(G.W.players, p => p.age) - age, -1.2, .8, 'and they are not older, in years'); near(size.at(-1) / size[0], 1, 1.6, 'the career grows, but not too much');
near(mean(top, p => p.o), 85, 88, 'the hundred best are as good as ever'); near(mean(top, p => p.age), 25, 28.5, 'and not older'); near(G.W.players.filter(p => p.i > born && p.pot > 87).length, 6, 60, 'new boys with a great future');
near(mean(best, v => v), 75, 96, 'points of a champion'); near(mean(last, v => v), 15, 32, 'points of the last'); near(mean(scorers, v => v), 38, 62, 'goals of the best scorer, all competitions'); near(mean(makers, v => v), 20, 34, 'the most assists');
near(G.squad(G.W.me).length, 21, 40, 'the squad of a manager who follows his assistant'); 
// the summers of the national teams: in these years one with a European Championship and a Copa América
const O = G.Origins, men = k => G.W.players.filter(p => p.nat === k).length, boys = G.W.players.filter(p => p.i > born);
near(mean(['BRA', 'ARG', 'SEN', 'JPN', 'MAR', 'DEN'], k => men(k) / O.USUAL[k]), .8, 1.15, 'after these years as many Brazilians, Argentinians, Senegalese, Japanese, Moroccans and Danes as at the start');
near(G.sum(boys.filter(p => p.nat === G.club(G.W.me).ctry && p.c === G.W.me), () => 1) / Math.max(1, boys.filter(p => p.c === G.W.me).length), .4, 1, 'most boys of the own academy are from here');
near(new Set(boys.map(p => p.n)).size / boys.length, .8, 1, 'new boys have names of their own');
const N = G.Nations, all = N.teams(), check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };
check([2026, 2027, 2028, 2030].map(y => N.cups(y).join('')).join() === 'W,,EA,W', 'a World Cup every four years, and the others between two of them');
check(N.past().map(r => `${r[0]}${r[1]}`).sort().join() === '2028A,2028E' && N.past().every(r => r[2] !== r[3] && (r[5] ? r[4][0] === r[4][1] : r[4][0] > r[4][1])), `two tournaments were played: ${N.past().map(r => `${r[2]} beat ${r[3]} ${r[4].join('-')}`).join(', ')}`);
check(!G.W.players.some(p => p.tour && p.tour[0] !== G.W.season), 'the tired legs of a summer are forgotten a year later');
const wins = new Map(), tops = [], sizes = { W: 32, E: 24, A: 8 }; let sound = true;
for (let i = 0; i < 300; i++) for (const cup of ['W', 'E', 'A']) { const t = N.tournament(cup, all); sound = sound && t.list.length === sizes[cup] && new Set(t.list.map(x => x.k)).size === sizes[cup] && [...t.reach.values()].filter(r => r === 6).length === 1 && [...t.reach.values()].filter(r => r === 5).length === 1; if (cup === 'W') { wins.set(t.win, (wins.get(t.win) || 0) + 1); tops.push(t.best[1]); } }
check(sound, 'nine hundred tournaments: as many teams as there should be, one winner and one beaten finalist'); near(Math.max(...wins.values()) / 3, 9, 32, 'the best country wins the World Cup, in percent'); near(wins.size, 7, 30, 'as many countries win it at least once in 300'); near(mean(tops, v => v), 5, 8, 'goals of its best scorer');
const p = G.squad(G.W.me)[0], usual = (G.W.step = 0, G.W.day = 0, delete p.tour, G.Days.gain(p, 30)); p.tour = [G.W.season, 'W', 6]; near(G.Days.gain(p, 30) / usual, .69, .71, 'a world champion recovers more slowly'); check(/30%/.test(N.word(p)), 'and his page says so');
const back = { players: [{ tour: [G.W.season, 'W', 6] }, { tour: [G.W.season - 1, 'W', 6] }, { tour: 'x' }, { tour: [G.W.season, 'Z', 2] }], season: G.W.season, nats: [...N.past(), 1, null, [2030, 'W', '<b>', 'BRA', [1, 0], 0, ['a', 'BRA', 1]]] }; N.clean(back);
check(back.nats.length === 2 && back.players.filter(x => x.tour).length === 1, 'a file brings nothing along that is not a tournament'); process.exit(failed ? 1 : 0);
