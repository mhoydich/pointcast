import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/desks.ts';
import * as store from '../functions/_lib/desks-store.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      now() { return db.sqlite.prepare(sql).all(...this.args); },
      async first() { return this.now()[0] ?? null; },
      async all() { return { results: this.now() }; },
      async run() { this.now(); return { success: true }; },
    };
  }
  // D1 runs a batch as one transaction.
  async batch(list) {
    this.sqlite.exec('BEGIN');
    try {
      const out = list.map((s) => ({ results: s.now() }));
      this.sqlite.exec('COMMIT');
      return out;
    } catch (error) {
      this.sqlite.exec('ROLLBACK');
      throw error;
    }
  }
  rows(sql) { return this.sqlite.prepare(sql).all().map((r) => ({ ...r })); }
}

function world(t) {
  const w = { db: new D1(), clock: Date.parse('2026-12-24T12:00:00Z'), hidden: [], fail: false };
  t.mock.method(store.io, 'now', () => w.clock);
  t.mock.method(store.io, 'fetch', async (url) => {
    if (w.fail) throw new Error('down');
    if (String(url) === 'https://officenoun.xyz/desks/kept.json') { w.asked = (w.asked ?? 0) + 1; return new Response(JSON.stringify({ kept: w.kept ?? {}, ...(w.held ? { held: w.held } : {}) })); }
    assert.equal(String(url), 'https://officenoun.xyz/desks/hidden.json');
    return new Response(JSON.stringify({ hidden: w.hidden }));
  });
  store.forgetHidden();
  store.forgetKept();
  const logged = [];
  for (const name of ['log', 'warn', 'error', 'info']) t.mock.method(console, name, (...a) => { if (!String(a[0]).includes('Warning')) logged.push(a); });
  t.after(() => assert.deepEqual(logged, [], 'nothing is logged'));
  w.call = async (query = '', init, env = { AUTH_DB: w.db }) => {
    const res = await onRequest({ request: new Request(`https://pointcast.xyz/api/desks${query}`, init), env });
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    return { status: res.status, headers: res.headers, ...(res.status === 204 ? {} : await res.json()) };
  };
  w.post = (body, ip = '203.0.113.77', env) => w.call('', { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip }, body: JSON.stringify(body) }, env);
  w.sit = (n, name = 'Sam', ip, more = {}) => w.post({ do: 'sit', n, name, line: '', thing: 0, ...more }, ip);
  return w;
}

/** The kept counts against the desks themselves. */
function countsRight(w) {
  const want = w.db.rows('SELECT n / 1000000 AS floor, COUNT(*) AS n FROM desks GROUP BY 1 ORDER BY 1');
  assert.deepEqual(w.db.rows('SELECT floor, n FROM desk_floors WHERE n <> 0 ORDER BY floor'), want);
}

test('sit, then read it three ways', async (t) => {
  const w = world(t);
  const a = await w.sit(8675309, 'Sam', undefined, { line: 'hello' });
  assert.equal(a.status, 201);
  assert.match(a.key, /^[A-Za-z0-9_-]{22,}$/);
  const at = w.clock / 1000;
  const one = await w.call('?n=8675309');
  assert.deepEqual(one.desk, { n: 8675309, name: 'Sam', line: 'hello', thing: 0, kind: 'person', at, in: 1 });
  assert.deepEqual([one.left, one.right], [null, null]);
  assert.equal(one.headers.get('cache-control'), 'no-store');
  assert.deepEqual((await w.call('?n=8675310')).left, { n: 8675309, name: 'Sam' });
  const level = await w.call('?floor=8');
  assert.deepEqual(level.desks, [[8675309, 'Sam', 'hello', 0, 'person', at, 1]]);
  assert.equal(level.more, false);
  assert.match(level.headers.get('cache-control'), /max-age=12/);
  const all = await w.call();
  assert.deepEqual([all.total, all.in, all.floors, all.latest], [1, 1, { 8: 1 }, [[8675309, 'Sam', at]]]);
  w.clock += 7 * 60_000;
  assert.equal((await w.call()).in, 0);
  assert.equal((await w.call('?n=8675309')).desk.in, 0);
});

test('two sits at once on one desk: one gets it', async (t) => {
  const w = world(t);
  const both = await Promise.all([w.sit(5000, 'Ann', '198.51.100.1'), w.sit(5000, 'Bo', '198.51.100.2')]);
  assert.deepEqual(both.map((r) => r.status).sort(), [201, 409]);
  assert.equal(both.find((r) => r.status === 409).why, 'taken');
  assert.equal(w.db.rows('SELECT * FROM desks').length, 1);
  assert.deepEqual((await w.call()).floors, { 0: 1 });
  // The one who missed hasn't used up a sit.
  assert.deepEqual(w.db.rows("SELECT n FROM desk_counts WHERE who = '*'"), [{ n: 1 }]);
  countsRight(w);
});

test('the first 999 have the names they came with', async (t) => {
  const w = world(t);
  w.kept = { 5: 'VanExile', 6: 'Bo', 7: 42, 8: 'x'.repeat(90) };
  await w.sit(2000);
  assert.equal((await w.call('?n=2000')).desk.name, 'Sam');
  assert.equal(w.asked, 1);
  const five = await w.call('?n=5');
  assert.deepEqual([five.desk.name, five.desk.line, five.desk.thing, five.left, five.right.name], ['VanExile', '', 10, null, 'Bo']);
  assert.equal((await w.call('?n=7')).desk, null);
  assert.equal((await w.call('?n=8')).desk.name.length, 40);
  assert.equal((await w.call('?n=constructor')).status, 400);
  assert.equal(w.asked, 1, 'one read does for a while');
  assert.deepEqual([(await w.sit(5)).why, (await w.sit(9)).why], ['kept', 'kept'], 'and nobody else can take one');
  w.hidden = [5];
  w.clock += 301_000;
  assert.equal((await w.call('?n=5')).desk.name, 'somebody');
  w.fail = true;
  w.clock += 301_000;
  assert.equal((await w.call('?n=6')).desk.name, 'Bo', 'a list that is down keeps the last good copy');
});

test('kept desks, bad numbers, bad bodies', async (t) => {
  const w = world(t);
  for (const n of [0, 1, 999]) assert.deepEqual([(await w.sit(n)).why, (await w.sit(n)).status], ['kept', 409]);
  for (const n of [-1, 1.5, 1_000_000_001, 'x']) assert.equal((await w.sit(n)).why, 'number');
  assert.equal((await w.sit(1000, 'see x.com')).why, 'words');
  assert.equal((await w.post({ do: 'dance', n: 1000 })).why, 'do');
  assert.equal((await w.post({ do: 'sit', n: 1000, name: 'x'.repeat(3000) })).status, 413);
  assert.equal((await w.call('', { method: 'POST', body: '{}' })).status, 415);
  assert.equal((await w.call('?n=abc')).why, 'number');
  assert.equal((await w.call('?floor=1001')).why, 'number');
  assert.equal((await w.call('', { method: 'OPTIONS' })).status, 204);
  assert.equal((await w.post({ do: 'sit', n: 1000, name: 'Sam', thing: 0 }, undefined, {})).status, 503);
  assert.equal((await w.call('', undefined, {})).why, 'full');
});

test('a wrong key changes nothing', async (t) => {
  const w = world(t);
  await w.sit(5000);
  const before = w.db.rows('SELECT * FROM desks'), spent = w.db.rows('SELECT * FROM desk_counts');
  w.clock += 600_000;
  for (const key of ['nope', '', undefined, 7, 'x'.repeat(500)]) {
    for (const body of [{ do: 'change', name: 'Eve', line: '', thing: 1 }, { do: 'move', to: 6000 }, { do: 'leave' }, { do: 'in' }]) {
      const r = await w.post({ ...body, n: 5000, key });
      assert.deepEqual([r.status, r.why], [403, 'key']);
    }
  }
  assert.deepEqual(w.db.rows('SELECT * FROM desks'), before);
  assert.deepEqual(w.db.rows('SELECT * FROM desk_counts'), spent);
  countsRight(w);
});

test('change, move and leave keep the counts right', async (t) => {
  const w = world(t);
  const { key } = await w.sit(8675309);
  await w.sit(8675400, 'Bo');
  assert.equal((await w.post({ do: 'change', n: 8675309, key, name: 'Sam S', line: 'hi', thing: 3 })).status, 200);
  const at = w.clock / 1000;
  w.clock += 1000_000;
  const moved = await w.post({ do: 'move', n: 8675309, key, to: 12_000_005 });
  assert.deepEqual([moved.status, moved.n], [200, 12_000_005]);
  assert.deepEqual(w.db.rows('SELECT name, line, thing, at FROM desks WHERE n = 12000005'), [{ name: 'Sam S', line: 'hi', thing: 3, at }]);
  assert.equal((await w.call('?n=8675309')).desk, null);
  assert.deepEqual((await w.call()).floors, { 8: 1, 12: 1 });
  countsRight(w);
  assert.equal((await w.post({ do: 'move', n: 12_000_005, key, to: 12_000_005 })).status, 200);
  assert.equal((await w.post({ do: 'move', n: 12_000_005, key, to: 5 })).why, 'kept');
  assert.equal((await w.post({ do: 'leave', n: 12_000_005, key })).status, 200);
  assert.equal((await w.post({ do: 'leave', n: 12_000_005, key })).status, 403);
  const all = await w.call();
  assert.deepEqual([all.total, all.floors], [1, { 8: 1 }]);
  countsRight(w);
});

test('a move to a taken desk does nothing at all', async (t) => {
  const w = world(t);
  const { key } = await w.sit(1_000_000);
  await w.sit(2_000_000, 'Bo');
  await w.post({ do: 'report', n: 1_000_000 });
  const all = () => ['desks', 'desk_floors', 'desk_reports', 'desk_counts'].map((x) => w.db.rows(`SELECT * FROM ${x}${x === 'desk_counts' ? ' WHERE n > 0' : ''} ORDER BY 1, 2`));
  const before = all();
  const r = await w.post({ do: 'move', n: 1_000_000, key, to: 2_000_000 });
  assert.deepEqual([r.status, r.why], [409, 'taken']);
  assert.deepEqual(all(), before);
  countsRight(w);
});

test('move and leave at once leave the counts right', async (t) => {
  const w = world(t);
  const { key } = await w.sit(5000);
  await Promise.all([w.post({ do: 'move', n: 5000, key, to: 3_000_000 }), w.post({ do: 'leave', n: 5000, key }), w.post({ do: 'move', n: 5000, key, to: 4_000_000 })]);
  countsRight(w);
});

test('"in" only writes after three minutes', async (t) => {
  const w = world(t);
  const { key } = await w.sit(5000);
  const seen = () => w.db.rows('SELECT seen FROM desks')[0].seen;
  const first = seen();
  w.clock += 179_000;
  assert.equal((await w.post({ do: 'in', n: 5000, key })).status, 200);
  assert.equal(seen(), first);
  w.clock += 1000;
  await w.post({ do: 'in', n: 5000, key });
  assert.equal(seen(), first + 180);
});

test('ten sits and twelve changes a day, then tomorrow', async (t) => {
  const w = world(t);
  const keys = [];
  for (let i = 0; i < 10; i++) keys.push((await w.sit(5000 + i)).key);
  const next = await w.sit(5010);
  assert.deepEqual([next.status, next.why], [429, 'slow']);
  assert.equal((await w.sit(5010, 'Bo', '198.51.100.9')).status, 201);
  const change = () => w.post({ do: 'change', n: 5000, key: keys[0], name: 'Sam', line: '', thing: 1 });
  for (let i = 0; i < 11; i++) assert.equal((await change()).status, 200);
  assert.equal((await w.post({ do: 'move', n: 5001, key: keys[1], to: 7000 })).status, 200);
  assert.equal((await change()).why, 'slow');
  assert.equal((await w.post({ do: 'move', n: 5002, key: keys[2], to: 7001 })).why, 'slow');
  w.clock += 86_400_000;
  assert.equal((await change()).status, 200);
  assert.equal((await w.sit(5011)).status, 201);
});

test('the whole building in one go: every light, newest first, and hidden names stay hidden', async (t) => {
  const w = world(t);
  await w.sit(5000, 'Sam'); w.clock += 1000; await w.sit(900_000_001, 'Ana'); w.clock += 1000;
  assert.equal((await w.post({ do: 'lamp', n: 777_000_001, name: 'maria', by: 'jo', because: 5, thing: 1 })).status, 201);
  const got = await w.call('?sky');
  assert.deepEqual(got.lights.map((x) => [x[0], x[1], x[2], ...x.slice(5)]), [[777_000_001, 'maria', 'lamp', 'jo', 5], [900_000_001, 'Ana', 'person'], [5000, 'Sam', 'person']]);
  assert.match(got.headers.get('cache-control'), /max-age=60/);
  w.hidden = [777_000_001]; store.forgetHidden(); w.clock += 200_000;
  assert.deepEqual((await w.call('?sky=2')).lights[0].slice(0, 2), [777_000_001, 'somebody']);
});

test('the building takes 20,000 sits a day', async (t) => {
  const w = world(t);
  await w.sit(5000);
  w.db.sqlite.exec("UPDATE desk_counts SET n = 20000 WHERE who = '*'");
  const r = await w.sit(5001, 'Bo', '198.51.100.9');
  assert.deepEqual([r.status, r.why], [503, 'full']);
  assert.deepEqual(w.db.rows("SELECT n FROM desk_counts WHERE who <> '*' ORDER BY n"), [{ n: 0 }, { n: 1 }]);
  countsRight(w);
});

test('the ip is never stored, and old salts and counts are deleted', async (t) => {
  const w = world(t);
  const ip = '203.0.113.77';
  const { key } = await w.sit(5000, 'Sam', ip);
  await w.post({ do: 'report', n: 5000 }, ip);
  const tables = w.db.rows("SELECT name FROM sqlite_master WHERE type = 'table'").map((r) => r.name);
  const dump = () => JSON.stringify(tables.map((x) => w.db.rows(`SELECT * FROM ${x}`)));
  assert.ok(!dump().includes(ip));
  assert.ok(!dump().includes(await store.sha256(ip)), 'not even hashed without the salt');
  assert.ok(!dump().includes(key), 'only the hash of the key is kept');
  assert.deepEqual(Object.keys(w.db.rows('SELECT * FROM desks')[0]), ['n', 'name', 'line', 'thing', 'kind', 'at', 'seen', 'key_hash', 'reports']);
  const salt = w.db.rows('SELECT salt FROM desk_salts')[0].salt;
  w.clock += 2 * 86_400_000;
  await w.sit(5001, 'Bo', ip);
  for (const x of ['desk_salts', 'desk_counts', 'desk_reports']) assert.deepEqual([...new Set(w.db.rows(`SELECT day FROM ${x}`).map((r) => r.day))], x === 'desk_reports' ? [] : ['2026-12-26'], x);
  assert.notEqual(w.db.rows('SELECT salt FROM desk_salts')[0].salt, salt);
});

test('a report counts once per person and hides nothing', async (t) => {
  const w = world(t);
  await w.sit(5000);
  for (const ip of ['198.51.100.1', '198.51.100.1', '198.51.100.2']) assert.equal((await w.post({ do: 'report', n: 5000 }, ip)).status, 200);
  for (const n of [6000, 'x', 0]) assert.equal((await w.post({ do: 'report', n })).status, 200);
  assert.equal((await w.post({ do: 'report', n: 5000 }, undefined, {})).status, 200);
  assert.deepEqual(w.db.rows('SELECT reports FROM desks'), [{ reports: 2 }]);
  assert.equal((await w.call('?n=5000')).desk.name, 'Sam');
});

test('hidden words are hidden everywhere, and a bad read keeps the last good list', async (t) => {
  const w = world(t);
  await w.sit(5000, 'Rude', undefined, { line: 'rude line' });
  w.hidden = [5000];
  const check = async () => {
    const one = await w.call('?n=5000');
    assert.deepEqual([one.desk.name, one.desk.line], ['somebody', '']);
    assert.equal((await w.call('?n=5001')).left.name, 'somebody');
    assert.deepEqual((await w.call('?floor=0')).desks[0].slice(1, 3), ['somebody', '']);
    assert.equal((await w.call()).latest[0][1], 'somebody');
  };
  await check();
  w.fail = true;
  w.clock += 301_000;
  await check();
  store.forgetHidden();
  assert.equal((await w.call('?n=5000')).desk.name, 'Rude', 'never read: an empty list');
});

test('a floor gives 4000 desks, lowest first', async (t) => {
  const w = world(t);
  await w.sit(5000);
  const add = w.db.sqlite.prepare("INSERT INTO desks (n, name, line, thing, kind, at, seen, key_hash) VALUES (?, 'x', '', 0, 'bot', 1, 1, 'h')");
  for (let n = 10_000; n < 14_000; n++) add.run(n);
  const r = await w.call('?floor=0');
  assert.deepEqual([r.desks.length, r.more, r.desks[0][0], r.desks[1][0]], [4000, true, 5000, 10_000]);
});

test('somebody said a number: the lamp is on, the name is on it, and nobody else can sit there', async (t) => {
  const w = world(t);
  w.held = { 4204269: ['mo', 1798121000], 4204271: ['Ana 🌙', 1798121060], 12: ['no', 1], 1000000001: ['no', 1], x: ['no', 1], 1000000000: ['bo', 1798121070], 5000: 'no', 5001: ['  '], 5002: [7] };
  const one = await w.call('?n=4204269');
  assert.deepEqual(one.desk, { n: 4204269, name: 'mo', line: store.HELD_LINE, thing: 4204269 % 24, kind: 'person', at: 1798121000, in: 0 });
  assert.equal(one.left, null);
  assert.deepEqual((await w.call('?n=4204270')).left, { n: 4204269, name: 'mo' });
  assert.deepEqual((await w.call('?n=4204270')).right, { n: 4204271, name: 'Ana 🌙' });
  assert.deepEqual(await w.sit(4204269).then((r) => [r.status, r.why]), [409, 'taken']);
  const mine = await w.sit(4204270, 'Sam');
  assert.equal(mine.status, 201);
  assert.deepEqual(await w.post({ do: 'move', n: 4204270, key: mine.key, to: 4204271 }).then((r) => [r.status, r.why]), [409, 'taken']);
  const floor = await w.call('?floor=4');
  assert.deepEqual(floor.desks.map((d) => [d[0], d[1]]), [[4204270, 'Sam'], [4204269, 'mo'], [4204271, 'Ana 🌙']]);
  const all = await w.call('');
  assert.equal(all.total, 4);
  assert.deepEqual(all.floors, { 4: 3, 1000: 1 });
  assert.deepEqual((await w.call('?floor=1000')).desks.map((d) => [d[0], d[1]]), [[1000000000, 'bo']], 'somebody always says a billion');
  for (const n of [12, 5000, 5001, 5002]) assert.equal((await w.call(`?n=${n}`)).desk, null, String(n));
  w.hidden = [4204269];
  store.forgetHidden();
  assert.equal((await w.call('?n=4204269')).desk.name, 'somebody');
  assert.equal((await w.call('?n=4204269')).desk.line, '');
});

test('one desk waves at another, and it is there when they come back', async (t) => {
  const w = world(t);
  const [mo, ana, sam] = [(await w.sit(5000, 'mo', '1.1.1.1')).key, (await w.sit(5001, 'Ana', '2.2.2.2')).key, (await w.sit(6000000, 'Sam', '3.3.3.3')).key];
  const wave = (n, key, to, ip = '1.1.1.1') => w.post({ do: 'wave', n, key, to }, ip);
  assert.deepEqual((await w.call('?n=5001')).waves, { n: 0, latest: [] });
  assert.deepEqual(await wave(5000, mo, 5001).then((r) => [r.status, r.n, r.to]), [200, 5000, 5001]);
  const first = Math.floor(w.clock / 1000);
  w.clock += 60_000;
  await wave(6000000, sam, 5001, '3.3.3.3');
  assert.deepEqual((await w.call('?n=5001')).waves, { n: 2, latest: [[6000000, 'Sam', first + 60], [5000, 'mo', first]] });
  assert.equal((await wave(5000, mo, 5001)).status, 200);
  assert.equal((await w.call('?n=5001')).waves.latest[1][2], first, 'waving twice in a minute is one wave');
  w.clock += 3_600_000;
  await wave(5000, mo, 5001);
  assert.deepEqual((await w.call('?n=5001')).waves.latest.map((x) => x[1]), ['mo', 'Sam'], 'an hour later it counts as saying hello again');
  assert.equal((await w.call('?n=5001')).waves.n, 2);
  const here = await w.post({ do: 'in', n: 5001, key: ana }, '2.2.2.2');
  assert.deepEqual([here.ok, here.n, here.waves.n, here.waves.latest[0][1]], [true, 5001, 2, 'mo'], 'saying you are in tells you who waved');

  assert.deepEqual([(await wave(5000, 'nope', 5001)).status, (await wave(5000, mo, 5000)).why, (await wave(5000, mo, 7777)).why, (await wave(5000, mo, 'x')).why], [403, 'number', 'number', 'number']);
  w.hidden = [5000];
  store.forgetHidden();
  assert.equal((await w.call('?n=5001')).waves.latest[0][1], 'somebody', 'a name we took down is down here too');
  w.hidden = [];
  store.forgetHidden();

  await w.post({ do: 'move', n: 5001, key: ana, to: 5002 }, '2.2.2.2');
  await w.post({ do: 'move', n: 5000, key: mo, to: 5003 });
  assert.deepEqual((await w.call('?n=5002')).waves.latest.map((x) => [x[0], x[1]]), [[5003, 'mo'], [6000000, 'Sam']], 'waves come along when somebody moves');
  await w.post({ do: 'leave', n: 6000000, key: sam });
  assert.deepEqual((await w.call('?n=5002')).waves.latest.map((x) => x[1]), ['mo']);
  await w.post({ do: 'leave', n: 5002, key: ana });
  assert.equal(w.db.rows('SELECT * FROM desk_waves').length, 0, 'and nothing is left behind');
  countsRight(w);
});

test('sixty waves a day, and kept desks have none', async (t) => {
  const w = world(t);
  const { key } = await w.sit(5000, 'mo', '1.1.1.1');
  for (let i = 0; i < 61; i += 1) await w.sit(8000 + i, `p${i}`, `9.9.${i}.1`);
  const out = [];
  for (let i = 0; i < 61; i += 1) out.push((await w.post({ do: 'wave', n: 5000, key, to: 8000 + i }, '1.1.1.1')).status);
  assert.deepEqual([out.filter((x) => x === 200).length, out.at(-1)], [60, 429]);
  w.kept = { 5: 'VanExile' };
  store.forgetKept();
  assert.deepEqual((await w.call('?n=5')).waves, { n: 0, latest: [] });
  assert.equal((await w.post({ do: 'wave', n: 5000, key, to: 5 }, '1.1.1.1')).why, 'number');
  w.held = { 4204269: ['Bo', 1798121000] };
  store.forgetKept();
  w.clock += 86_400_000;
  assert.equal((await w.post({ do: 'wave', n: 5000, key, to: 4204269 }, '1.1.1.1')).status, 200);
  assert.deepEqual((await w.call('?n=4204269')).waves.latest.map((x) => x[1]), ['mo'], 'somebody who said a number can be waved at too');
});

const lamp = (w, n, name = 'maria', more = {}, ip) => w.post({ do: 'lamp', n, name, by: 'jo', because: 0, thing: 3, ...more }, ip);

test('a lamp for somebody: it lights the desk, and nobody is sitting there', async (t) => {
  const w = world(t);
  const a = await lamp(w, 412009003);
  assert.equal(a.status, 201);
  assert.match(a.key, /^[\w-]{22,}$/);
  assert.match(a.pass, /^[\w-]{11}$/);
  const at = w.clock / 1000, one = await w.call('?n=412009003');
  assert.deepEqual(one.desk, { n: 412009003, name: 'maria', line: 'left on by jo. working tonight.', thing: 3, kind: 'lamp', at, in: 0 });
  assert.deepEqual(one.lamp, { by: 'jo', because: 0, got: 0 });
  assert.deepEqual((await w.call('?floor=412')).desks, [[412009003, 'maria', 'left on by jo. working tonight.', 3, 'lamp', at, 0, 'jo', 0]]);
  const all = await w.call();
  assert.deepEqual([all.total, all.in, all.lamps, all.floors], [1, 0, 1, { 412: 1 }]);
  assert.equal((await w.sit(412009003, 'Bo', '198.51.100.9')).why, 'taken');
  assert.equal((await lamp(w, 412009003, 'pat')).why, 'taken');
  assert.equal((await w.post({ do: 'in', n: 412009003, key: a.key })).ok, true);
  assert.equal((await w.call('?n=412009003')).desk.in, 0, 'whoever left it is not the one sitting there');
  countsRight(w);
  assert.ok(!JSON.stringify(w.db.rows('SELECT * FROM desk_lamps')).includes(a.pass), 'the pass is only kept as a hash');
});

test('whoever has the link can sit down, once, and then it is theirs', async (t) => {
  const w = world(t);
  const a = await lamp(w, 5005005);
  for (const pass of ['nope', undefined, 'aaaaaaaaaaa', a.key]) assert.equal((await w.post({ do: 'got', n: 5005005, pass, sit: true })).why, 'key');
  assert.equal((await w.post({ do: 'got', n: 5005006, pass: a.pass, sit: true })).why, 'key');
  w.clock += 60_000;
  const b = await w.post({ do: 'got', n: 5005005, pass: a.pass, sit: true }, '198.51.100.3');
  assert.equal(b.status, 200);
  assert.notEqual(b.key, a.key);
  const one = await w.call('?n=5005005');
  assert.deepEqual([one.desk.kind, one.desk.name, one.desk.line, one.desk.in], ['person', 'maria', '', 1]);
  assert.deepEqual(one.lamp, { by: 'jo', because: 0, got: w.clock / 1000 }, 'the note stays');
  assert.equal((await w.post({ do: 'got', n: 5005005, pass: a.pass, sit: true })).why, 'taken');
  assert.equal((await w.post({ do: 'leave', n: 5005005, key: a.key })).why, 'key', "it isn't jo's to switch off now");
  assert.equal((await w.post({ do: 'change', n: 5005005, key: b.key, name: 'maria', line: 'got in at nine', thing: 1 })).ok, true);
  assert.deepEqual((await w.call('?lamps=5005005,77,x,,5005005')).lamps, [[5005005, 'maria', w.clock / 1000]]);
  assert.equal((await w.post({ do: 'move', n: 5005005, key: b.key, to: 6006006 })).ok, true);
  assert.equal((await w.call('?n=6006006')).lamp.by, 'jo');
  assert.equal((await w.call('?n=5005005')).lamp, undefined);
  countsRight(w);
  assert.equal((await w.post({ do: 'leave', n: 6006006, key: b.key })).ok, true);
  assert.equal((await w.call()).lamps, 0);
  countsRight(w);
});

test('somebody who has a desk already just says they got it', async (t) => {
  const w = world(t);
  const a = await lamp(w, 5005005, 'maria', { by: '' });
  assert.equal((await w.call('?n=5005005')).desk.line, 'left on by somebody. working tonight.');
  const b = await w.post({ do: 'got', n: 5005005, pass: a.pass });
  assert.deepEqual([b.ok, b.key], [true, undefined]);
  const first = w.clock / 1000;
  w.clock += 90_000;
  assert.equal((await w.post({ do: 'got', n: 5005005, pass: a.pass })).ok, true);
  const one = await w.call('?n=5005005');
  assert.deepEqual([one.desk.kind, one.lamp.got], ['lamp', first], 'the first time is the one that counts');
  assert.equal((await w.post({ do: 'got', n: 5005005, pass: a.pass, sit: true })).ok, true, 'and they can still sit down later');
  assert.equal((await w.call('?n=5005005')).lamp.got, first);
});

test('a lamp can be switched off, says no to the same words, and has a limit', async (t) => {
  const w = world(t);
  const a = await lamp(w, 5005005);
  assert.equal((await w.post({ do: 'leave', n: 5005005, key: a.key })).ok, true);
  assert.deepEqual([(await w.call()).total, (await w.call('?lamps=5005005')).lamps], [0, []]);
  for (const [more, why] of [[{ name: '' }, 'name'], [{ name: 'x'.repeat(25) }, 'name'], [{ by: 'x'.repeat(25) }, 'by'], [{ by: 7 }, 'by'], [{ by: '!!' }, 'by'], [{ because: 7 }, 'because'], [{ because: '0' }, 'because'], [{ because: undefined }, 'because'], [{ thing: 24 }, 'thing'], [{ name: 'see evil.com' }, 'words'], [{ by: 'the front desk' }, 'words'], [{ by: 'dm me' }, 'words']]) {
    const r = await lamp(w, 5005007, 'maria', more);
    assert.deepEqual([r.status, r.why], [400, why], JSON.stringify(more));
  }
  assert.equal((await lamp(w, 12)).why, 'kept');
  assert.equal((await lamp(w, 0)).why, 'number');
  for (let i = 0; i < 39; i++) assert.equal((await lamp(w, 9_000_000 + i)).status, 201);
  assert.equal((await lamp(w, 9_100_000)).why, 'slow');
  assert.equal((await w.sit(9_100_000)).status, 201, 'leaving lamps on does not use up your own chairs');
  countsRight(w);
  w.hidden = [9_000_000]; store.forgetHidden();
  const one = await w.call('?n=9000000');
  assert.deepEqual([one.desk.name, one.desk.line, one.lamp.by], ['somebody', '', '']);
  assert.deepEqual((await w.call('?floor=9')).desks[0].slice(1, 3).concat((await w.call('?floor=9')).desks[0].slice(7)), ['somebody', '', '', 0]);
});
