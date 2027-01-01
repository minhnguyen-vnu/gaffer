// The league of a table of friends: who meets whom, the evening, friendly matches, and that nobody plays who hides his team.
const { test, before, after } = require('node:test'), assert = require('node:assert/strict'), { openDatabase, closeDatabase, serve, rows, session } = require('./helper'), { pairsOf, standing, nightOf, nextAt } = require('../league');
const G = require('../rules'), { duel, teamOf } = require('../duel'), { after: levels, neighbours } = require('../arena');
before(openDatabase);
after(closeDatabase);
const day = n => new Date(Date.UTC(2027, 0, n)).toISOString().slice(0, 10);
async function person(s, username, club, shows = true) {
  const cookie = session(await s.post('/api/register', { username, password: 'correct horse' })), q = `?user=${username}`;
  const p = { username, cookie, post: (path, o) => s.post(`/api/${path}${q}`, o, cookie), table: async () => (await s.get(`/api/friends${q}`, cookie)).data.tables[0] };
  if (club !== undefined) { G.newWorld(club, username); G.Season.startSeason(); const sent = await s.send('PUT', `/api/save${q}&version=0`, { cookie, type: 'application/gzip', body: require('zlib').gzipSync(G.Save.pack(G.W)) }); assert.equal(sent.status, 200); }
  if (shows) await p.post('settings', { shows: true });
  return p;
}

test('league: everybody meets everybody once before anybody meets again, and with an odd number one rests', () => {
  for (const n of [2, 3, 4, 5, 8, 11]) {
    const ids = Array.from({ length: n }, (_, i) => i + 1), rounds = n % 2 ? n : n - 1, met = new Map();
    for (let d = 1; d <= rounds; d++) { const l = pairsOf(ids, day(d)); assert.equal(l.length, Math.floor(n / 2)); assert.equal(new Set(l.flat()).size, l.length * 2); for (const p of l) { const k = [...p].sort((a, b) => a - b).join(); met.set(k, (met.get(k) || 0) + 1); } }
    assert.equal(met.size, n * (n - 1) / 2); assert.ok([...met.values()].every(x => x === 1));
  }
  assert.deepEqual([pairsOf([], day(1)), pairsOf([1], day(1))], [[], []]);
});
test('league: points, goal difference and the evening', () => {
  const t = standing([1, 2, 3], [{ home: 1, away: 2, score: [2, 0] }, { home: 3, away: 1, score: [1, 1] }, { home: 2, away: 9, score: [0, 3] }]);
  assert.deepEqual(t.map(r => [r.id, r.played, r.won, r.drawn, r.lost, r.scored, r.conceded, r.points]), [[1, 2, 1, 1, 0, 3, 1, 4], [3, 1, 0, 1, 0, 1, 1, 1], [2, 2, 0, 0, 2, 0, 5, 0]]);
  const at = s => Date.parse(`2027-01-05T${s}Z`); assert.deepEqual([nightOf(at('12:59:59')), nightOf(at('13:00:00')), nextAt(at('12:00:00')), nextAt(at('13:00:00'))], ['2027-01-04', '2027-01-05', '2027-01-05T13:00:00.000Z', '2027-01-06T13:00:00.000Z']);
});
test('league: a match between two teams, also when both have the same club, and the stronger one wins more often', () => {
  const team = club => { G.newWorld(club, 'x'); G.Season.startSeason(); return { club, team: JSON.parse(JSON.stringify(teamOf(G.W))) }; }, find = n => G.parse().clubs.findIndex(c => c.n === n), big = team(find('Arsenal')), small = team(find('Getafe'));
  let won = 0, lost = 0;
  for (let i = 0; i < 300; i++) { const r = duel(big, i % 3 ? small : big), [a, b] = r.score; assert.equal(r.goals.length, a + b); assert.ok(r.ball > 0 && r.ball < 100); if (i % 3) { won += a > b; lost += a < b; } }
  assert.ok(won > lost * 4, `${won} won, ${lost} lost`);
});
test('league: the server plays the evening once, friends meet whenever they like, and who hides his team stays out', async t => {
  let now = Date.UTC(2027, 0, 5, 12), s = await serve(t, { now: () => now }); const a = await person(s, 'manager1', 0), b = await person(s, 'manager2', 3), c = await person(s, 'manager3', 7, false), d = await person(s, 'manager4');
  await s.server.idle();
  const { code } = (await a.post('friends', { name: 'Evening' })).data.tables[0]; for (const p of [b, c, d]) assert.equal((await p.post('friends/join', { code })).status, 200);
  const first = (await a.table()).league; assert.deepEqual([first.ready, first.rival, first.next, first.rows.length], [true, 'manager2', '2027-01-05T13:00:00.000Z', 2]); assert.equal((await c.table()).league.ready, false);
  assert.equal(await s.server.tonight(), 0, 'the evening before the table was there is over');
  now = Date.UTC(2027, 0, 5, 13); assert.equal(await s.server.tonight(), 1); assert.equal(await s.server.tonight(), 0, 'only once'); assert.equal((await rows('SELECT COUNT(*) AS n FROM duels'))[0].n, 1);
  now = Date.UTC(2027, 0, 6, 13, 1); await Promise.all([s.server.tonight(), s.server.tonight()]); assert.equal((await rows('SELECT COUNT(*) AS n FROM duels'))[0].n, 2);
  const l = (await b.table()).league; assert.deepEqual(l.rows.map(r => r.played), [2, 2]); assert.equal(l.last.length, 2); assert.equal(l.last[0].night, '2027-01-06'); assert.equal(l.last[0].goals.length, l.last[0].score[0] + l.last[0].score[1]);
  const e = (await s.get('/api/me', a.cookie)).data.evening; assert.deepEqual([e.home, e.away, e.night, e.score.length].map(String).sort(), ['2', '2027-01-06', 'manager1', 'manager2']); assert.equal((await s.get('/api/me', d.cookie)).data.evening, null); assert.ok(!('evening' in (await s.get('/api/me')).data));
  const m = await a.post('duel', { code, name: 'manager2' }); assert.equal(m.status, 200); assert.deepEqual([m.data.match.home, m.data.match.away, m.data.match.night], ['manager1', 'manager2', null]);
  assert.deepEqual((await b.table()).league.rows.map(r => r.played), [2, 2], 'a friendly match does not count');
  for (const [who, name, status, why] of [[a, 'manager3', 409, 'no-rival'], [a, 'manager4', 409, 'no-rival'], [c, 'manager1', 409, 'no-team'], [a, 'manager1', 404, 'no-table'], [a, 'nobody', 404, 'no-table'], [a, undefined, 404, 'no-table']]) { const r = await who.post('duel', { code, name }); assert.deepEqual([r.status, r.data.error], [status, why]); }
  const both = await Promise.all([1, 2].map(() => a.post('duel', { code, name: 'manager2' }))); assert.deepEqual(both.map(r => r.status).sort(), [200, 429], 'one at a time');
  for (let i = 2; i < 10; i++) assert.equal((await a.post('duel', { code, name: 'manager2' })).status, 200); assert.equal((await a.post('duel', { code, name: 'manager2' })).data.error, 'enough');
  await b.post('settings', { shows: false }); assert.equal((await a.table()).league.last.length, 0, 'nor what his men have done');
  await b.post('settings', { shows: true }); now = Date.UTC(2027, 1, 1, 14); await s.server.tonight(); const next = (await a.table()).league; assert.equal(next.month, '2027-02'); assert.deepEqual(next.rows.map(r => r.played), [1, 1]); assert.ok(['manager1', 'manager2'].includes(next.champion));
  now = Date.UTC(2027, 5, 1); await s.server.sweep(); assert.equal((await rows('SELECT COUNT(*) AS n FROM duels'))[0].n, 0);
  await rows("DELETE FROM users WHERE username = 'manager1'"); assert.equal((await rows('SELECT COUNT(*) AS n FROM teams'))[0].n, 2);
});
test('league: a career that is broken stops nobody else', async t => {
  let now = Date.UTC(2027, 0, 5, 12); const s = await serve(t, { now: () => now }), l = []; for (const [i, club] of [0, 3, 7, 9].entries()) l.push(await person(s, `player${i}`, club));
  await s.server.idle(); const { code } = (await l[0].post('friends', { name: 'Evening' })).data.tables[0]; for (const p of l.slice(1)) await p.post('friends/join', { code });
  const w = (() => { G.newWorld(7, 'x'); G.Season.startSeason(); return G.W; })(); for (const p of w.players) if (p.c === 7) p.c = -1; else p.nat = 'x'.repeat(50);
  assert.equal((await s.send('PUT', '/api/save?user=player2&version=1', { cookie: l[2].cookie, type: 'application/gzip', body: require('zlib').gzipSync(G.Save.pack(w)) })).status, 200);
  const id = (await rows("SELECT id FROM users WHERE username = 'player3'"))[0].id; await rows("UPDATE teams SET side = '{\"strength\":80,\"tac\":{},\"men\":[]}' WHERE user_id = ?", [id]); // a team that nobody can play against
  let played = 0; for (let d = 5; d < 8; d++) { now = Date.UTC(2027, 0, d, 13, 5); await s.server.tonight(); } played = (await rows('SELECT COUNT(*) AS n FROM duels'))[0].n; assert.equal(played, 1, 'the two others meet once in three evenings');
  assert.equal((await rows('SELECT COUNT(*) AS n FROM circles WHERE night = "2027-01-07"'))[0].n, 1, 'and no evening is tried again and again');
  assert.equal((await l[0].post('duel', { code, name: 'player2' })).data.error, 'no-rival'); assert.equal((await l[0].post('duel', { code, name: 'player3' })).data.error, 'no-rival');
});
test('open matches: levels move by what was expected, and neighbours meet who have not met lately', () => {
  assert.deepEqual([levels(1000, 1000, [1, 0]), levels(1000, 1000, [2, 2]), levels(1400, 1000, [0, 1]), levels(1400, 1000, [3, 0])], [[1012, 988], [1000, 1000], [1378, 1022], [1402, 998]]);
  const l = [1000, 1100, 1200, 1300, 1400].map((level, i) => ({ id: i + 1, level, played: i === 2 ? 9 : 1 })), ids = p => p.map(([a, b]) => `${a.id}-${b.id}`);
  assert.deepEqual(ids(neighbours(l, new Set())), ['5-4', '2-1'], 'who has played most rests'); assert.deepEqual(ids(neighbours(l, new Set(['5 4', '4 5']))), ['5-2', '4-1']); assert.deepEqual(neighbours([], new Set()), []);
});
test('open matches: everybody in the ranking who shows his team plays once an evening', async t => {
  let now = Date.UTC(2027, 0, 5, 12); await rows('DELETE FROM arena'); const s = await serve(t, { now: () => now }), a = await person(s, 'manager1', 0), b = await person(s, 'manager2', 3), c = await person(s, 'manager3', 7, false), d = await person(s, 'manager4', 9);
  await s.server.idle(); for (const p of [a, b, c]) assert.equal((await p.post('ranking', { tally: '0.2026.0.0.0.0.0.0.0.0.0' })).status, 200);
  const see = async who => (await s.get('/api/arena', who?.cookie)).data, count = async () => (await rows('SELECT COUNT(*) AS n FROM duels WHERE circle_id IS NULL'))[0].n;
  assert.equal(await s.server.tonight(), 0); assert.equal(await count(), 0); assert.deepEqual([(await see(a)).ready, (await see(c)).ready, (await see(d)).ready, (await see()).ready], [true, false, false, false]);
  now = Date.UTC(2027, 0, 5, 13, 1); await Promise.all([s.server.tonight(), s.server.tonight()]); await s.server.tonight(); assert.equal(await count(), 1);
  const x = await see(a), y = await see(b); assert.equal(x.me.level + y.me.level, 2000); assert.deepEqual([x.me.played, x.last.length, x.rows.length, x.last[0].night, 'id' in x.rows[0]], [1, 1, 2, '2027-01-05', false]); assert.equal((await see()).last.length, 0);
  const e = (await s.get('/api/me', a.cookie)).data.evening; assert.equal(e.open, true); await a.post('settings', { shows: false }); assert.equal((await s.get('/api/me', a.cookie)).data.evening, null, 'who hides his team is not named on a front page either'); await a.post('settings', { shows: true });
  await b.post('unrank', {}); assert.equal((await see(a)).last.length, 0, 'whoever has left is not shown any more'); now += 864e5; await s.server.tonight(); assert.equal(await count(), 1, 'one alone has nobody to play'); assert.equal((await rows('SELECT m.duels FROM managers m JOIN users u ON u.id = m.user_id WHERE u.username = "manager2"'))[0].duels, 1, 'leaving does not wash the level clean'); now += 864e5; await c.post('settings', { shows: true }); await s.server.tonight(); assert.equal(await count(), 2);
});
