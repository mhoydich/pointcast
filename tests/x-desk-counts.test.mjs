import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import * as desk from '../functions/_lib/x-desk.mjs';
import * as store from '../functions/_lib/x-desk-store.mjs';
import * as box from '../functions/_lib/x-desk-inbox.mjs';
import * as tally from '../functions/_lib/x-desk-counts.mjs';
import { onRequestGet as route } from '../functions/api/x-desk/counts.js';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      async first() { return db.sqlite.prepare(sql).get(...this.args) ?? null; },
      async all() { return { results: db.sqlite.prepare(sql).all(...this.args) }; },
      async run() { db.sqlite.prepare(sql).run(...this.args); return { success: true }; },
    };
  }
}

const reply = (body, status = 200) => new Response(JSON.stringify(body), { status });
const OURS = '2135970731548618974';
const post = (id, views = 100) => ({ id, author_id: box.ACCOUNT_ID, text: 'SECRETTEXT', created_at: '2026-12-24T01:00:00.000Z',
  public_metrics: { impression_count: views, like_count: 4, reply_count: 2, retweet_count: 1, quote_count: 0, bookmark_count: 3 },
  non_public_metrics: { user_profile_clicks: 9 }, organic_metrics: { impression_count: 40 }, promoted_metrics: { impression_count: views - 40 } });

/** A fake X and a fake repo. No test reaches either. */
async function world(t, listed = [{ id: OURS, what: 'japanese ticket, boosted $50' }]) {
  const w = { clock: Date.parse('2026-12-24T01:45:00Z'), calls: [], listed, views: 100,
    env: { AUTH_DB: new D1(), SPOTIFY_TOKEN_ENCRYPTION_KEY: 'SECRET-lock-0123456789abcdef0123456789' } };
  t.mock.method(desk.io, 'now', () => w.clock);
  t.mock.method(desk.io, 'fetch', async (url, init = {}) => {
    url = new URL(String(url));
    if (String(url) === tally.LIST_URL) return reply({ posts: w.listed });
    w.calls.push(url);
    assert.equal(url.pathname, '/2/tweets');
    assert.equal(init.headers.Authorization, 'Bearer ACCESS-1');
    return await w.on?.(url) ?? reply({ data: url.searchParams.get('ids').split(',').map((id) => post(id, w.views)) });
  });
  const logged = [];
  for (const name of ['log', 'warn', 'error', 'info', 'debug']) t.mock.method(console, name, (...a) => { if (!String(a[0]).includes('ExperimentalWarning')) logged.push(a); });
  t.after(() => assert.deepEqual(logged, [], 'nothing is ever logged'));
  await store.ensureSchema(w.env.AUTH_DB);
  await store.write(w.env.AUTH_DB, 'tokens', await desk.seal(w.env, { access: 'ACCESS-1', refresh: 'REFRESH-1', expiresAt: w.clock + 30 * 86_400_000 }));
  w.ask = async (query = '') => {
    const response = await route({ request: new Request(`https://pointcast.xyz/api/x-desk/counts${query}`), env: w.env });
    const text = await response.text();
    for (const word of ['SECRET', 'ACCESS', 'REFRESH', box.ACCOUNT_ID, 'profile_clicks', 'X-SAYS']) assert.ok(!text.includes(word), `the answer shows ${word}`);
    return { status: response.status, ...JSON.parse(text) };
  };
  w.later = (ms = tally.GAP_MS + 1) => { w.clock += ms; };
  return w;
}

test('reads the listed posts and keeps the first and the latest', async (t) => {
  const w = await world(t);
  const a = await w.ask();
  assert.equal(a.reason, 'read');
  assert.equal(a.costTodayUsd, 0.005);
  assert.equal(a.posts[0].url, `https://x.com/officenoun/status/${OURS}`);
  assert.deepEqual(a.posts[0].now, { views: 100, likes: 4, replies: 2, reposts: 1, quotes: 0, bookmarks: 3, paidViews: 60, organicViews: 40 });
  w.views = 900; w.later();
  const b = await w.ask();
  assert.equal(b.posts[0].first.views, 100);
  assert.equal(b.posts[0].now.views, 900);
  assert.deepEqual(b.posts[0].history.map((r) => r.views), [100, 900]);
});

test("a stranger's id is ignored", async (t) => {
  const w = await world(t, [{ id: OURS, what: 'ours' }, { id: 'not-an-id' }]);
  const a = await w.ask('?ids=1111111111111111111&id=2222');
  assert.equal(w.calls[0].searchParams.get('ids'), OURS);
  assert.deepEqual(a.posts.map((p) => p.id), [OURS]);
});

test("a second call inside five minutes doesn't pay, and two at once pay once", async (t) => {
  const w = await world(t);
  await Promise.all([w.ask(), w.ask(), w.ask()]);
  w.later(tally.GAP_MS - 10);
  const again = await w.ask();
  assert.equal(w.calls.length, 1);
  assert.equal(again.reason, 'too_soon');
  assert.equal(again.posts[0].now.views, 100);
  assert.equal(again.costTodayUsd, 0.005);
});

test('the daily limit stops it, and the inbox keeps its share', async (t) => {
  const w = await world(t, Array.from({ length: 45 }, (_, i) => ({ id: String(2135970731548600000n + BigInt(i)) })));
  let last;
  for (let i = 0; i < 6; i += 1) { last = await w.ask(); w.later(); }
  assert.equal(w.calls[0].searchParams.get('ids').split(',').length, 40);
  assert.equal(last.reason, 'read_limit');
  assert.equal(last.costTodayUsd, tally.MAX_COUNTS_USD_PER_DAY);
  assert.equal(await box.spent(w.env.AUTH_DB, desk.io), 0.5, 'into the same ledger');
  assert.ok(await box.room(w.env.AUTH_DB, desk.io, box.PRICE_USD.post) >= 100);
  await box.spend(w.env.AUTH_DB, desk.io, box.MAX_READ_USD_PER_DAY);
  w.later(86_400_000); await box.spend(w.env.AUTH_DB, desk.io, box.MAX_READ_USD_PER_DAY);
  const calls = w.calls.length;
  assert.equal((await w.ask()).reason, 'read_limit', 'and the shared limit stops it too');
  assert.equal(w.calls.length, calls);
});

for (const [name, refusal] of [['a 403', () => reply({ title: 'X-SAYS no' }, 403)], ['a field refusal inside a 200', () => reply({ errors: [{ title: 'Field Authorization Error', detail: 'X-SAYS no' }] })]]) {
  test(`falls back to the public numbers after ${name}, and remembers`, async (t) => {
    const w = await world(t);
    w.on = (url) => (url.searchParams.get('tweet.fields').includes('promoted') ? refusal() : reply({ data: [{ id: OURS, public_metrics: post(OURS).public_metrics }] }));
    const a = await w.ask();
    assert.deepEqual(w.calls.map((u) => u.searchParams.get('tweet.fields').includes('promoted')), [true, false]);
    assert.equal(a.posts[0].now.views, 100);
    assert.ok(!('paidViews' in a.posts[0].now));
    assert.equal(a.costTodayUsd, 0.005);
    w.later(); await w.ask();
    assert.equal(w.calls.length, 3);
  });
}

test('a deleted post does not switch the private numbers off', async (t) => {
  const w = await world(t, [{ id: OURS }, { id: '2135970731548618975' }]);
  w.on = () => reply({ data: [post(OURS)], errors: [{ title: 'Not Found Error', detail: 'X-SAYS gone' }] });
  await w.ask(); w.later(); await w.ask();
  assert.equal(w.calls.length, 2);
  assert.ok(w.calls[1].searchParams.get('tweet.fields').includes('promoted'));
});

test('when X says no to everything it rests, and says so in one word', async (t) => {
  const w = await world(t);
  w.on = () => reply({ detail: 'X-SAYS nothing left' }, 402);
  assert.equal((await w.ask()).reason, 'no_credit');
  w.later();
  assert.equal((await w.ask()).reason, 'cooling_off');
  assert.equal(w.calls.length, 1);
});

test('history thins to one an hour after a day, and stops at 300', () => {
  const now = Date.parse('2026-12-26T12:00:00Z'), rows = [];
  for (let at = now - 2 * 86_400_000; at <= now; at += 300_000) rows.push({ at: new Date(at).toISOString() });
  const kept = tally.thin(rows, now), old = kept.filter((r) => now - Date.parse(r.at) > 86_400_000);
  assert.equal(new Set(old.map((r) => r.at.slice(0, 13))).size, old.length);
  assert.equal(kept.length, tally.MAX_ROWS);
  assert.equal(kept.at(-1).at, new Date(now).toISOString());
});

test('switched off, it answers from the store and does not call', async (t) => {
  const w = await world(t);
  await w.ask(); w.later();
  w.env.X_DESK_OFF = '1';
  const a = await w.ask();
  assert.equal(a.reason, 'paused');
  assert.equal(a.posts[0].now.views, 100);
  assert.equal(w.calls.length, 1);
});
