// The board without a browser: what a change is worth, where a man may stand, and names of shapes. Run: node tests/lineup.js [seed]
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js', DROPS = 4000, SHAPES = 300, TIGHT = .7, ROUNDS = 400, CHANGES = 12; // in a crowded shape two men may stand a little closer
let seed = Number(process.argv[2]) || 7, failed = 0;
const check = (ok, text) => { if (!ok) failed++; process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`); };

// The same players every time.
Math.random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
Object.assign(global, { window: global, addEventListener() {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } });
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[^"]+)"/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });

const G = global.Gaffer, N = G.Lineup, pick = l => l[Math.floor(Math.random() * l.length)], wrong = l => l.length ? `: ${JSON.stringify(l.slice(0, 3))}` : '';
G.newWorld(G.parse().clubs.find(c => c.n.startsWith('Brighton')).id, '', true);
G.Season.startSeason();
const c = G.club(G.W.me), xi = G.repairXI(c), men = G.slotsOf(c.tac).map(([ps, x, y], s) => ({ s, id: xi[s], ps, x, y, tired: 0 })), bench = G.squad(c.id).filter(p => !xi.includes(p.i));

// ---------- names ----------
const misread = Object.entries(G.FORMATIONS).filter(([f, slots]) => G.shapeName(slots) !== f.split(' ')[0] || G.shapeName([...slots].reverse()) !== f.split(' ')[0]).map(([f, s]) => [f, G.shapeName(s)]);
check(!misread.length, `every formation is called by its name${wrong(misread)}`);
const moved = G.FORMATIONS['4-2-3-1'].map(q => q[0] === 'DM' ? ['DM', 38, 39] : q);
check(G.shapeName(moved) === '4-2-3-1', `a 4-2-3-1 with one man moved a step is still one: ${G.shapeName(moved)}`);
const ten = G.FORMATIONS['4-4-2'].slice(0, 10);
check(G.shapeName(ten) === '4-4-1', `ten men have a shape of ten: ${G.shapeName(ten)}`);

// ---------- positions ----------
const zones = N.zones(), at = (x, y) => zones.filter(z => x >= z.x0 && x < z.x1 && y >= z.y0 && y < z.y1);
const holes = []; for (let x = 0; x < 100; x++) for (let y = 0; y < 100; y++) { const z = at(x + .5, y + .5); if (z.length !== 1 || z[0].ps !== G.detect(x + .5, y + .5)) holes.push([x, y, z.length]); }
check(!holes.length, `the ${zones.length} zones cover the pitch once, each with its position${wrong(holes)}`);

// ---------- letting go ----------
const outside = [], covered = [], renamed = [], restless = [];
for (let n = 0; n < DROPS; n++) {
  const slots = G.FORMATIONS[pick(Object.keys(G.FORMATIONS))], s = 1 + Math.floor(Math.random() * 10), others = slots.slice(1).filter((_, i) => i !== s - 1).map(([, x, y]) => ({ x, y })), x = Math.random() * 110 - 5, y = Math.random() * 110 - 5, r = N.settle(x, y, others);
  if (!(r.x >= 7 && r.x <= 93 && r.y >= 13 && r.y <= 90 && Number.isInteger(r.x) && Number.isInteger(r.y))) outside.push([x, y, r]);
  if (r.ps === 'GK' || r.ps !== G.detect(r.x, r.y)) renamed.push(r);
  if (others.some(o => N.gap(r.x, r.y, o) < 1)) covered.push([slots[s], Math.round(x), Math.round(y), r.x, r.y]);
  const again = N.settle(r.x, r.y, others); if (Math.hypot(again.x - r.x, again.y - r.y) > 6) restless.push([r, again]);
}
check(!outside.length, `${DROPS} drops end inside the pitch${wrong(outside)}`);
check(!renamed.length, `and have the position of their spot${wrong(renamed)}`);
check(!covered.length, `nobody lands on top of a team-mate${wrong(covered)}`);
check(!restless.length, `a man who is put back where he stands stays there${wrong(restless)}`);
const mirror = N.settle(71.5, 51, [{ x: 30, y: 52 }]);
check(mirror.x === 70 && mirror.y === 52 && mirror.lines.x === 70 && mirror.lines.y === 52, `close to the mirror of a team-mate he stands level with him: ${mirror.x}, ${mirror.y}`);
check(N.settle(48.6, 70, []).x === 50 && N.settle(44, 70, []).x === 44, 'the middle pulls, but only from close by');
const crowded = [];
for (const [f, slots] of Object.entries(G.FORMATIONS)) for (const ps of G.POS.slice(1)) for (let s = 1; s < 11; s++) { const others = slots.slice(1).filter((_, i) => i !== s - 1).map(([, x, y]) => ({ x, y })), [x, y] = N.room(ps, others); if (G.detect(x, y) !== ps) crowded.push([f, ps, x, y]); else if (others.some(o => N.gap(x, y, o) < TIGHT)) crowded.push([f, ps, s, 'on somebody']); }
check(!crowded.filter(q => q[3] !== 'on somebody').length, `a chosen role always leads to a place of that role${wrong(crowded.filter(q => q[3] !== 'on somebody'))}`);
check(!crowded.length, `and to a free one${wrong(crowded)}`);

// ---------- worth ----------
const sum = l => l.reduce((t, m) => t + N.worth(G.player(m.id), m.ps), 0), off = [];
for (const a of [...men.slice(1).map(m => m.id), ...bench.filter(p => p.pos !== 'GK').map(p => p.i)]) for (const m of men.slice(1)) {
  if (a === m.id) continue;
  const own = men.find(q => q.id === a), after = men.map(q => q.id === a ? { ...q, id: m.id } : q === m ? { ...q, id: a } : q), { gain, list } = N.trade(men, a, m.id);
  if (gain !== sum(after) - sum(men) || list.length !== 2 || list[0].ps !== m.ps || list[1].ps !== (own?.ps ?? null)) off.push([a, m.id, gain, sum(after) - sum(men)]);
}
check(!off.length, `what a swap brings is the difference of the two elevens${wrong(off)}`);
const st = men.find(m => m.ps === 'ST'), back = N.shift(men, st.id, 'CB'), good = G.POS.filter(ps => N.ease(G.player(st.id), ps) === 'good');
check(back.gain < 0 && good.includes(G.player(st.id).pos) && N.ease(G.player(st.id), 'CB') === 'bad' && N.ease(G.player(st.id), 'GK') === 'bad', `a striker in defence costs ${-back.gain}, and he feels at home as ${good}`);
check(N.shift(men.map(m => ({ ...m, tired: 5 })), st.id, 'ST').gain === 0, 'tired legs count before and after a move');

// ---------- what is seen is what plays ----------
// With hurt, banned and tired men there are stand-ins. A change must move the men it names and nobody else.
const Q = G.Squads, plan = Q.active(), all = G.squad(c.id), healthy = all.map(p => ({ p, fit: p.fit, inj: p.inj, ban: p.ban })), shuffled = [], undone = [];
for (let n = 0; n < ROUNDS; n++) {
  for (const h of healthy) Object.assign(h.p, { fit: 40 + Math.random() * 60, inj: h.p.pos !== 'GK' && Math.random() < .12 ? 2 : 0, ban: h.p.pos !== 'GK' && Math.random() < .06 ? 1 : 0 });
  plan.rest = pick([0, 60, 70, 80]); G.W.force = null; plan.tac = { ...plan.tac, f: pick(Object.keys(G.FORMATIONS)) }; delete plan.tac.slots; Q.active(); Q.reshape();
  for (let k = 0; k < CHANGES; k++) {
    const now = [...Q.lineup().xi], s = 1 + Math.floor(Math.random() * 10), was = G.Assistant.keep(), text = JSON.stringify([plan.tac, plan.xi]);
    let want = now, how; const dice = Math.random();
    if (dice < .2) { // the assistant lets somebody rest for this match
      const p = pick(all.filter(q => q.pos !== 'GK' && G.ready(q) && !now.includes(q.i) && plan.xi[s] !== q.i));
      want = now.map((id, r) => r === s ? p.i : id); how = `rest: ${p.n} for ${G.player(now[s]).n}`; Q.sit(s, p.i);
    } else if (dice < .75) {
      const p = pick(all.filter(q => q.pos !== 'GK' && G.ready(q) && q.i !== now[s])), at = now.indexOf(p.i);
      want = now.map((id, r) => r === s ? p.i : r === at ? now[s] : id); how = `${p.n} for ${G.player(now[s]).n}`; Q.edit([...want]);
    } else {
      const slots = G.slotsOf(plan.tac).map(q => [...q]), r = N.settle(Math.random() * 100, Math.random() * 100, slots.slice(1).filter((_, i) => i !== s - 1).map(([, x, y]) => ({ x, y })));
      how = `${G.player(now[s]).n} to ${r.ps}`; Q.hold(); slots[s] = [r.ps, r.x, r.y]; plan.tac.slots = slots;
    }
    const got = Q.lineup().xi;
    if (got.join() !== want.join()) shuffled.push(`${how}: also ${want.map((id, r) => id !== got[r] ? `${G.player(got[r]).n} for ${G.player(id).n}` : '').filter(Boolean).join(', ')}`);
    if (Math.random() < .3) { G.Assistant.back(was); if (JSON.stringify([plan.tac, plan.xi]) !== text || Q.lineup().xi.join() !== now.join()) undone.push(how); }
  }
}
check(!shuffled.length, `${ROUNDS * CHANGES} changes among stand-ins and tired men move nobody else, ${shuffled.length} did${wrong(shuffled)}`);
check(!undone.length, `and going back brings the same eleven${wrong(undone)}`);
for (const { p, ...h } of healthy) Object.assign(p, h);
plan.rest = 0; G.W.force = null;

// ---------- any shape can be saved ----------
const lost = [];
for (let n = 0; n < SHAPES; n++) { const slots = G.FORMATIONS['4-3-3'].map(q => [...q]); for (let k = 0; k < 4; k++) { const s = 1 + Math.floor(Math.random() * 10), r = N.settle(Math.random() * 100, Math.random() * 100, slots.slice(1).filter((_, i) => i !== s - 1).map(([, x, y]) => ({ x, y }))); slots[s] = [r.ps, r.x, r.y]; } if (JSON.stringify(G.Tactics.clean({ f: '4-3-3', slots }).slots) !== JSON.stringify(slots)) lost.push(slots); }
check(!lost.length, `${SHAPES} shapes made by hand survive saving${wrong(lost)}`);
process.exit(failed ? 1 : 0);
