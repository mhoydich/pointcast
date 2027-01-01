/** /api/views: what /api/analytics counted, by site, page and day, with nothing in it about who. */
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { onRequestPost, resetAnalyticsBatchForTest } from '../functions/api/analytics.ts';
import { cleanPath, onRequestGet } from '../functions/api/views.ts';
import { ROWS_A_DAY, SCHEMA, countView, flushViews, resetViewsForTest } from '../src/lib/page-views.mjs';

const NOW = Date.parse('2026-12-27T20:00:00.000Z');
const DAY = 86400000;

class D1 {
  sqlite = new DatabaseSync(':memory:'); writes = 0; scans = 0;
  prepare(sql) {
    const db = this;
    return {
      args: [], bind(...args) { this.args = args; return this; },
      now() { return db.sqlite.prepare(sql).all(...this.args).map((r) => ({ ...r })); }, async all() { return { results: this.now() }; },
      async run() { if (/^INSERT/.test(sql)) db.writes += 1; db.sqlite.prepare(sql).run(...this.args); }, async first() { return this.now()[0] ?? null; },
    };
  }
  async batch(list) { this.scans += 1; return list.map((s) => ({ results: s.now() })); }
  rows() { return this.sqlite.prepare('SELECT site, day, path, views FROM page_views ORDER BY 1, 2, 3').all().map((r) => Object.values(r).join(' ')); }
}
const fakeKv = () => { const map = new Map(); return { map, async get(k) { return map.has(k) ? JSON.parse(map.get(k)) : null; }, async put(k, v) { map.set(k, v); } }; };
async function at(ms, fn) { const real = Date.now; Date.now = () => ms; try { return await fn(); } finally { Date.now = real; } }
const ask = async (env, q = '') => (await onRequestGet({ request: new Request(`https://pointcast.xyz/api/views${q}`), env })).json();
async function count(db, views) { for (const [site, path, ms = NOW] of views) void countView(db, site, path, ms); await flushViews(); }
test.beforeEach(() => { resetViewsForTest(); resetAnalyticsBatchForTest(); });

test('the first view makes the table, and views that arrive together are one write', async () => {
  const db = new D1();
  await count(db, [['pointcast.xyz', '/drum'], ['pointcast.xyz', '/drum'], ['pointcast.xyz', '/'], ['officenoun.xyz', '/drum']]);
  assert.deepEqual(db.rows(), ['officenoun.xyz 2026-12-27 /drum 1', 'pointcast.xyz 2026-12-27 / 1', 'pointcast.xyz 2026-12-27 /drum 2']);
  const { writes } = db;
  await count(db, [['pointcast.xyz', '/drum']]);
  assert.equal(db.writes, writes + 1); assert.ok(db.rows().includes('pointcast.xyz 2026-12-27 /drum 3'));
});

test('the table is the one the migration describes', async () => {
  const sql = await readFile(new URL('../migrations/auth/0038_page_views.sql', import.meta.url), 'utf8');
  assert.equal(sql.replace(/^--.*\n/gm, '').trim(), `${SCHEMA};`);
});

test('open JSON counts every view, and nothing about the visitor is kept anywhere', async () => {
  const db = new D1(); const work = [];
  await at(NOW, async () => {
    for (let i = 0; i < 60; i += 1) await onRequestPost({ env: { AUTH_DB: db }, waitUntil: (p) => work.push(p), request: new Request('https://pointcast.xyz/api/analytics', { method: 'POST', headers: { 'CF-Connecting-IP': '203.0.113.9', 'User-Agent': 'Safari' }, body: JSON.stringify({ event: 'pageview', meta: { path: '/drum/', email: 'a@b.c' } }) }) });
    await flushViews();
    const page = await ask({ AUTH_DB: db }, '?path=/drum/');
    assert.equal(page.views, 60, 'no sampling'); assert.equal(page.estimated, true);
    const all = await ask({ AUTH_DB: db });
    assert.equal(all.total, 60); assert.deepEqual(all.pages, { '/drum': 60 }); assert.deepEqual(all.days, { '2026-12-27': 60 });
    assert.doesNotMatch(JSON.stringify([all, db.rows()]), /203|a@b\.c|Safari/);
  });
});

test('old index files and new directory visits share one count without rewriting the originals', async () => {
  const db = new D1();
  const site = 'officenoun.xyz';
  const env = { AUTH_DB: db, PC_ANALYTICS_KV: fakeKv() };
  await count(db, [
    [site, '/loom/index.html', NOW - DAY], [site, '/loom', NOW - DAY],
    [site, '/index.html'], [site, '/'], [site, '/loom/index.html.bak'],
    ['pointcast.xyz', '/loom/index.html'],
  ]);
  env.PC_ANALYTICS_KV.map.set('views-day:v1:2026-12-26', JSON.stringify({
    over: true, sites: { [site]: { views: 2, pages: { '/loom/index.html': 1, '/loom': 1 } } },
  }));
  await at(NOW, async () => {
    for (const path of ['/loom', '/loom/', '/loom/index.html']) {
      const request = new Request('https://pointcast.xyz/api/analytics', {
        method: 'POST', headers: { Origin: 'https://officenoun.xyz' },
        body: JSON.stringify({ event: 'pageview', meta: { path } }),
      });
      assert.equal((await onRequestPost({ request, env, waitUntil() {} })).status, 204);
    }
    await flushViews();
    const saved = db.rows();
    assert.ok(saved.includes('officenoun.xyz 2026-12-27 /loom 3'));
    assert.ok(saved.includes('officenoun.xyz 2026-12-26 /loom/index.html 1'));
    const week = await ask(env, '?site=officenoun.xyz');
    assert.equal(week.total, 8);
    assert.deepEqual(week.pages, { '/loom': 5, '/': 2, '/loom/index.html.bak': 1 });
    assert.deepEqual(week.sites['pointcast.xyz'].pages, { '/loom': 1 });
    assert.equal((await ask(env, '?site=officenoun.xyz&days=1')).total, 6);
    for (const [path, expected] of [['/index.html', '/'], ['/loom/', '/loom'], ['/loom/index.html', '/loom']]) {
      const one = await ask(env, '?site=officenoun.xyz&path=' + path);
      assert.deepEqual([one.path, one.views], [expected, week.pages[expected]]);
    }
    assert.deepEqual(db.rows(), saved);
  });
});

test('two aliases combine before the busiest 200 pages are selected', async () => {
  const db = new D1();
  const row = (path, n) => Array.from({ length: n }, () => ['pointcast.xyz', path]);
  await count(db, [
    ...Array.from({ length: 201 }, (_, i) => row('/other-' + i, 3)).flat(),
    ...row('/loom', 2), ...row('/loom/index.html', 2),
  ]);
  const day = await at(NOW, () => ask({ AUTH_DB: db }, '?days=1'));
  assert.equal(day.total, 607);
  assert.equal(day.pages['/loom'], 4);
  assert.equal(day.sites['pointcast.xyz'].pages['/loom'], 4);
});

test('a week is seven UTC days, and says when counting began inside it', async () => {
  const db = new D1();
  await count(db, [['pointcast.xyz', '/', NOW], ['pointcast.xyz', '/', NOW - 6 * DAY], ['officenoun.xyz', '/', NOW - DAY]]);
  await at(NOW, async () => { const week = await ask({ AUTH_DB: db }); assert.equal(week.total, 2); assert.equal(week.partial, false); assert.equal(week.sites['officenoun.xyz'].since, '2026-12-26'); assert.equal((await ask({ AUTH_DB: db }, '?site=officenoun.xyz')).partial, true); });
  await at(NOW + DAY, async () => { const week = await ask({ AUTH_DB: db }); assert.equal(week.total, 1); assert.equal(week.since, '2026-12-21'); assert.equal((await ask({ AUTH_DB: db }, '?path=/')).views, 1); assert.equal((await ask({ AUTH_DB: db }, '?days=1')).total, 0); });
});

test('a day that is over is added up once, and today at most every ten minutes', async () => {
  const env = { AUTH_DB: new D1(), PC_ANALYTICS_KV: fakeKv() }; const db = env.AUTH_DB;
  const read = async (ms) => { db.scans = 0; const { total } = await at(ms, () => ask(env)); return { total, days: db.scans }; };
  await read(NOW); assert.equal(env.PC_ANALYTICS_KV.map.size, 0, 'an empty answer is not kept');
  await count(db, [['pointcast.xyz', '/'], ['pointcast.xyz', '/', NOW - DAY]]);
  assert.deepEqual(await read(NOW), { total: 2, days: 7 });
  await count(db, [['pointcast.xyz', '/']]);
  assert.deepEqual(await read(NOW + 60_000), { total: 2, days: 0 });
  assert.deepEqual(await read(NOW + 11 * 60_000), { total: 3, days: 1 });
  const midnight = Date.parse('2026-12-28T00:00:00Z');
  await count(db, [['pointcast.xyz', '/late', midnight - 5000]]);
  await read(midnight + 60_000);
  assert.deepEqual(await read(midnight + 20 * 60_000), { total: 4, days: 2 }, 'the day that just ended is read once more, then closed');
  assert.deepEqual(await read(midnight + 40 * 60_000), { total: 4, days: 1 });
});

test('a flood of made-up addresses stops well before it could use up the day', async () => {
  const db = new D1();
  await count(db, Array.from({ length: ROWS_A_DAY + 500 }, (_, i) => ['pointcast.xyz', `/x${i}`]));
  assert.equal(db.rows().length, ROWS_A_DAY);
  await count(db, [['pointcast.xyz', '/', NOW + DAY]]);
  assert.equal(db.rows().length, ROWS_A_DAY + 1, 'the next day counts again');
});

test('a database that is down never breaks the page that is being counted', async () => {
  const warn = console.warn; console.warn = () => {};
  try {
    const db = { prepare() { throw new Error('D1 is down'); }, batch() { throw new Error('D1 is down'); } };
    await count(db, [['pointcast.xyz', '/']]);
    assert.equal((await ask({ AUTH_DB: db })).status, 'unavailable'); assert.equal((await ask({ AUTH_DB: db }, '?path=/')).status, 'unavailable');
  } finally { console.warn = warn; }
});

test('bad paths are refused, a missing store reads unavailable, and an empty one reads zero', async () => {
  assert.equal(cleanPath('/../x'), undefined);
  assert.equal(cleanPath(''), undefined);
  assert.equal(cleanPath('/' + 'x'.repeat(120)), undefined);
  assert.equal(cleanPath('/drum/'), '/drum');
  assert.equal(cleanPath('/loom/index.html'), '/loom');
  assert.equal(cleanPath('/index.html'), '/');
  assert.equal(cleanPath('/loom/index.html/'), '/loom');
  assert.equal(cleanPath('/other/index.html/page'), '/other/index.html/page');
  assert.equal(cleanPath('/custom-index.html'), '/custom-index.html');
  assert.equal(cleanPath('/Index.html'), '/Index.html');
  assert.equal(cleanPath('/loom/index.html?secret=1'), undefined);
  assert.equal(cleanPath('/../index.html'), undefined);
  assert.equal((await onRequestGet({ request: new Request('https://pointcast.xyz/api/views?path=nope'), env: {} })).status, 400);
  assert.equal((await ask({})).status, 'unavailable');
  const empty = await ask({ AUTH_DB: new D1() });
  assert.deepEqual([empty.total, empty.since, empty.partial, empty.sites], [0, null, true, {}]);
});

test('which day somebody is on is counted apart, and never as a view', async () => {
  const db = new D1(); const ago = (n) => NOW - n * DAY;
  await count(db, [['officenoun.xyz', '/'], ['officenoun.xyz', '/thats-one'], ['officenoun.xyz', '/-/thats-one/1'], ['officenoun.xyz', '/-/thats-one/1'], ['officenoun.xyz', '/-/thats-one/2'], ['officenoun.xyz', '/-/whats-this-for/1', ago(3)], ['officenoun.xyz', '/-/whats-this-for/2', ago(30)], ['officenoun.xyz', '/-/whats-this-for/2', ago(31)], ['pointcast.xyz', '/-/other/5'],
    ['officenoun.xyz', '/-/thats-one/32'], ['officenoun.xyz', '/-/thats-one/0'], ['officenoun.xyz', '/-/a/b/1'], ['officenoun.xyz', '/-/thats-one/two']]);
  await at(NOW, async () => {
    const all = await ask({ AUTH_DB: db }, '?site=officenoun.xyz');
    assert.equal(all.total, 2, 'a day is not a view'); assert.deepEqual(all.pages, { '/': 1, '/thats-one': 1 });
    const month = await ask({ AUTH_DB: db }, '?returns=1&site=officenoun.xyz&days=31');
    assert.equal(month.windowDays, 31); assert.deepEqual(month.returns, { 'thats-one': { 1: 2, 2: 1 }, 'whats-this-for': { 1: 1, 2: 1 } });
    assert.deepEqual((await ask({ AUTH_DB: db }, '?returns=1&site=officenoun.xyz')).returns, { 'thats-one': { 1: 2, 2: 1 }, 'whats-this-for': { 1: 1 } });
    assert.deepEqual((await ask({ AUTH_DB: db }, '?returns=1&site=officenoun.xyz&days=1')).returns, { 'thats-one': { 1: 2, 2: 1 } });
    assert.equal((await ask({ AUTH_DB: db }, '?site=officenoun.xyz&days=31')).windowDays, 7, 'only the short question gets a month');
    assert.deepEqual((await ask({ AUTH_DB: new D1() }, '?returns=1')).returns, {}, 'before the table there is nothing to say');
  });
});
