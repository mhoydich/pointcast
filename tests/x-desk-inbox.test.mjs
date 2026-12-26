import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import * as desk from '../functions/_lib/x-desk.mjs';
import * as store from '../functions/_lib/x-desk-store.mjs';
import * as box from '../functions/_lib/x-desk-inbox.mjs';
import { onRequestGet as route } from '../functions/api/x-desk/inbox.js';
import { onRequestGet as runRoute } from '../functions/api/x-desk/run.js';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  steps = 0;
  prepare(sql) {
    const db = this;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      async first() { db.steps += 1; return db.sqlite.prepare(sql).get(...this.args) ?? null; },
      async all() { db.steps += 1; return { results: db.sqlite.prepare(sql).all(...this.args) }; },
      async run() { db.steps += 1; db.sqlite.prepare(sql).run(...this.args); return { success: true }; },
    };
  }
}

const reply = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers });
const SOL = '7xKp4Qm2vR9sTnWbYcZdEfGhJkLmNpQrStUvWxYz1Wq9';
const BASE = 2135910000000000000n;
const id = (n) => String(BASE + BigInt(n));
const post = (n, text, by = `50${n}`, more = {}) => ({ id: id(n), author_id: by, text: `@officenoun ${text}`, created_at: '2026-12-24T01:40:00.000Z',
  conversation_id: '2135911134934847601', lang: 'en', referenced_tweets: [{ type: 'replied_to', id: '2135911134934847601' }], ...more });

const pair = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
const spki = Buffer.from(await crypto.subtle.exportKey('spki', pair.publicKey)).toString('base64');

/** A fake X with a list of mentions, and a clock. No test reaches X. */
async function world(t, posts = [], { expiresIn = 7_200_000 } = {}) {
  const w = { clock: Date.parse('2026-12-24T01:45:00Z'), calls: [], posts, refreshes: 0,
    env: { AUTH_DB: new D1(), SPOTIFY_TOKEN_ENCRYPTION_KEY: 'SECRET-lock-0123456789abcdef0123456789', X_DESK_INBOX_KEY: spki } };
  t.mock.method(desk.io, 'now', () => w.clock);
  t.mock.method(desk.io, 'fetch', async (url, init = {}) => {
    url = new URL(String(url));
    w.calls.push({ url, init });
    assert.equal(init.redirect, 'manual');
    const handled = await w.on?.(url, init);
    if (handled) return handled;
    if (String(url) === box.WANTED_URL) return w.wanted ? reply({ handles: w.wanted }) : new Response('', { status: 404 });
    if (String(url) === box.LOOKS_URL) return w.looks ? reply({ asks: w.looks }) : new Response('', { status: 404 });
    if (url.pathname === '/2/tweets') return reply({ data: url.searchParams.get('ids').split(',').map((n) => ({ ...post(1, 'a door opens', '77'), id: n })) });
    if (url.pathname === '/2/tweets/search/recent') { assert.ok(Number(url.searchParams.get('max_results')) >= 10 && url.searchParams.get('query')); assert.match(url.searchParams.get('tweet.fields'), /public_metrics/); return reply({ data: [post(7, 'day 24: light', '77', { public_metrics: { impression_count: 90, like_count: 3, reply_count: 1, retweet_count: 0, quote_count: 0, bookmark_count: 'x' } })], meta: { result_count: 1 } }); }
    if (url.pathname === '/2/users/by') { const all = url.searchParams.get('usernames').split(','); assert.ok(all.length <= 100); return reply({ data: all.filter((h) => !h.startsWith('gone')).map((h, i) => ({ id: String(900 + i), username: h, name: `${h[0].toUpperCase()}${h.slice(1)} Lamp` })) }); }
    if (url.pathname === '/2/oauth2/token') {
      w.refreshes += 1;
      return reply({ access_token: 'ACCESS-2', refresh_token: 'REFRESH-2', expires_in: 7200 });
    }
    assert.match(init.headers.Authorization, /^Bearer ACCESS-/u);
    if (url.pathname === `/2/users/${box.ACCOUNT_ID}/mentions`) {
      const since = BigInt(url.searchParams.get('since_id')), size = Number(url.searchParams.get('max_results')), from = Number(url.searchParams.get('pagination_token') ?? 0);
      assert.ok(size >= 5 && size <= 100);
      const all = w.posts.filter((p) => BigInt(p.id) > since).sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? 1 : -1));
      const data = all.slice(from, from + size);
      assert.equal(url.searchParams.get('expansions'), 'attachments.media_keys');
      return reply({ ...(data.length ? { data } : {}), ...(w.media ? { includes: { media: w.media } } : {}), meta: { result_count: data.length, ...(from + size < all.length ? { next_token: String(from + size) } : {}) } });
    }
    if (url.pathname === '/2/users') return reply({ data: url.searchParams.get('ids').split(',').map((n) => ({ id: n, username: `friend${n}`, name: `Friend ${n}`,
      description: 'likes trains', created_at: '2019-01-01T00:00:00.000Z', public_metrics: { tweet_count: 10, followers_count: 3 } })) });
    throw new Error(`unexpected ${url}`);
  });
  const logged = [];
  for (const name of ['log', 'warn', 'error', 'info', 'debug']) t.mock.method(console, name, (...a) => { if (!String(a[0]).includes('ExperimentalWarning')) logged.push(a); });
  t.after(() => assert.deepEqual(logged, [], 'nothing is ever logged'));
  await store.ensureSchema(w.env.AUTH_DB);
  await store.write(w.env.AUTH_DB, 'tokens', await desk.seal(w.env, { access: 'ACCESS-1', refresh: 'REFRESH-1', expiresAt: w.clock + expiresIn }));
  w.ask = async (after, names, looks) => {
    const response = await route({ request: new Request(`https://pointcast.xyz/api/x-desk/inbox?${new URLSearchParams({ ...(after ? { after } : {}), ...(names ? { names: '1' } : {}), ...(looks ? { looks: '1' } : {}) })}`), env: w.env });
    const text = await response.text();
    for (const word of ['SECRET', 'ACCESS', 'REFRESH', '@officenoun', 'friend', 'trains', SOL]) assert.ok(!text.includes(word), `the answer shows ${word}`);
    const body = JSON.parse(text);
    return { ...body, status: response.status, items: body.locked ? await box.unlock(pair.privateKey, body.locked) : [], ...(body.names ? { names: Object.fromEntries(await box.unlock(pair.privateKey, body.names)) } : {}), ...(body.looks ? { looks: Object.fromEntries(await box.unlock(pair.privateKey, body.looks)) } : {}) };
  };
  w.to = (path) => w.calls.filter((c) => c.url.pathname === path);
  w.later = (ms = box.READ_GAP_MS + 1) => { w.clock += ms; };
  return w;
}
const MENTIONS = `/2/users/${box.ACCOUNT_ID}/mentions`;

test('reads what is new, oldest first, and only the desk can open it', async (t) => {
  const w = await world(t, [post(2, 'do you do birthdays?'), post(1, 'gm')]);
  const got = await w.ask();
  assert.equal(got.reason, 'read');
  assert.equal(got.count, 2);
  assert.equal(got.newest, id(2));
  assert.deepEqual(got.items.map((p) => p.text), ['@officenoun gm', '@officenoun do you do birthdays?']);
  assert.equal(got.items[1].who.handle, 'friend502');
  assert.equal(got.items[1].to, '2135911134934847601');
  const stranger = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
  await assert.rejects(box.unlock(stranger.privateKey, got.locked));
});

test('X is read once a minute at most, and a post is fetched and paid for once', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  assert.equal((await w.ask()).reason, 'read');
  assert.equal((await w.ask()).reason, 'too_soon');
  assert.equal(w.to(MENTIONS).length, 1);
  assert.equal(w.to(MENTIONS)[0].url.searchParams.get('since_id'), box.START_ID);
  w.later();
  w.posts.push(post(2, 'gn'));
  const got = await w.ask();
  assert.equal(got.count, 2, 'what was read before is still there');
  assert.equal(w.to(MENTIONS)[1].url.searchParams.get('since_id'), id(1));
  assert.ok(Math.abs(got.estimatedReadUsd24h - (2 * box.PRICE_USD.post + 2 * box.PRICE_USD.person)) < 1e-9);
  assert.deepEqual((await w.ask(id(1))).items.map((p) => p.id), [id(2)]);
  assert.equal((await w.ask('nonsense')).count, 2);
});

test('people are looked up once, and not when the wallet will name them', async (t) => {
  const w = await world(t, [post(1, `here ${SOL}`, '71'), post(2, 'stop', '72'), post(3, 'tz1Yx6cVjG8KF3Q1a96GDx9QeSdKJ18C88HN', '73'), post(4, 'ours', box.ACCOUNT_ID)]);
  const got = await w.ask();
  assert.equal(w.to('/2/users')[0].url.searchParams.get('ids'), '72,73');
  assert.deepEqual(got.items.map((p) => p.who?.handle ?? null), [null, 'friend72', 'friend73', null]);
  w.later();
  w.posts.push(post(5, 'stop it', '72'));
  assert.equal((await w.ask()).items.at(-1).who.handle, 'friend72');
  assert.equal(w.to('/2/users').length, 1);
});

test('somebody writing about our coin is looked up, unless their own address is in there too', async (t) => {
  const coin = '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu';
  const w = await world(t, [post(1, `meet solana:${coin}, an office that never closes. CA: ${coin}`, '81'), post(2, `${coin} and mine is ${SOL}`, '82')]);
  assert.deepEqual((await w.ask()).items.map((p) => p.who?.handle ?? null), ['friend81', null]);
  assert.equal(w.to('/2/users')[0].url.searchParams.get('ids'), '81');
});

test('more than a page is read in pages, in few database steps', async (t) => {
  const w = await world(t, Array.from({ length: 130 }, (_, n) => post(n + 1, `hello ${SOL}`, '71')));
  w.env.AUTH_DB.steps = 0;
  const got = await w.ask();
  assert.equal(got.count, 130);
  assert.equal(w.to(MENTIONS).length, 2);
  assert.ok(w.env.AUTH_DB.steps < 40, `${w.env.AUTH_DB.steps} steps`);
});

test('the daily limit stops the reading, not the handing over, and ages out', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  await w.ask();
  await store.write(w.env.AUTH_DB, 'read-spend:x', String((box.MAX_READ_USD_PER_DAY - 0.03) * 1e6), w.clock + 86_400_000);
  w.later();
  w.posts.push(post(2, 'gn'));
  const got = await w.ask();
  assert.equal(got.reason, 'read_limit');
  assert.equal(got.count, 1);
  assert.equal(w.to(MENTIONS).length, 1);
  w.later(86_400_001);
  assert.equal((await w.ask()).reason, 'read');
});

test('a page is never asked for that the limit cannot pay for', async (t) => {
  const w = await world(t, Array.from({ length: 60 }, (_, n) => post(n + 1, SOL, '71')));
  await store.write(w.env.AUTH_DB, 'read-spend:x', String((box.MAX_READ_USD_PER_DAY - 0.05) * 1e6), w.clock + 86_400_000);
  const got = await w.ask();
  assert.equal(w.to(MENTIONS)[0].url.searchParams.get('max_results'), '10');
  assert.equal(got.count, 10);
  assert.equal(got.reason, 'read_some');
  assert.ok(got.estimatedReadUsd24h <= box.MAX_READ_USD_PER_DAY + 1e-9);
});

test('the desk can ask what people are called, once each, and it comes back locked', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  w.wanted = ['Mo', 'mo', 'gone_1', '__proto__', 'not a handle', 7, 'friend501'];
  const got = await w.ask('', true);
  assert.deepEqual(got.names, { mo: { id: '900', name: 'Mo Lamp' }, gone_1: null, ['__proto__']: { id: '901', name: '__proto__ Lamp' }, friend501: { id: '501', name: 'Friend 501' } });
  assert.equal((await w.ask()).names, undefined, 'only when asked');
  assert.equal(w.to('/2/users/by').length, 1);
  assert.equal(w.to('/2/users/by')[0].url.searchParams.get('usernames'), 'mo,gone_1,__proto__');
  assert.ok(Math.abs(got.estimatedReadUsd24h - (box.PRICE_USD.post + 3 * box.PRICE_USD.person)) < 1e-9);
  w.later(6 * 60_000);
  w.wanted = ['mo', 'ana'];
  assert.deepEqual((await w.ask('', true)).names, { mo: { id: '900', name: 'Mo Lamp' }, ana: { id: '900', name: 'Ana Lamp' } }, 'whoever is off the list is forgotten');
  assert.equal(w.to('/2/users/by')[1].url.searchParams.get('usernames'), 'ana');
});

test('names never use up the day, and never get in the way of the posts', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  w.wanted = Array.from({ length: 400 }, (_, i) => `p${i}`);
  for (let i = 0; i < 4; i += 1) { await w.ask(); w.later(6 * 60_000); }
  const asked = w.to('/2/users/by').map((c) => c.url.searchParams.get('usernames').split(',').length);
  assert.ok(asked.every((n) => n <= 100));
  const paid = asked.reduce((a, n) => a + n, 0) * box.PRICE_USD.person, room = box.MAX_READ_USD_PER_DAY - box.KEEP_FOR_READING_USD;
  assert.ok(paid <= room && paid > room - 0.03, `names cost ${paid} of ${room}, and the rest is kept for listening`);
  w.on = (url) => { if (String(url) === box.WANTED_URL) throw new Error('down'); };
  w.posts.push(post(2, 'still there?'));
  w.later(6 * 60_000);
  assert.deepEqual((await w.ask(id(1))).items.map((p) => p.text), ['@officenoun still there?']);
});

test('the desk can ask to see a post, or search, once each, and it comes back locked', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  w.looks = [{ key: 'one', ids: [id(40), id(40), 'nope'] }, { key: 'word', query: 'from:calendar "day 24"' }, { key: 'not a key', query: 'x' }, { key: 'empty' }, { key: 'later', query: 'more' }];
  const got = await w.ask('', false, true);
  assert.deepEqual(Object.keys(got.looks), ['one', 'word', 'empty'], 'three at a time');
  assert.deepEqual(got.looks.one.posts.map((p) => [p.id, p.text]), [[id(40), '@officenoun a door opens']]);
  assert.deepEqual([got.looks.word.posts[0].text, got.looks.word.posts[0].by], ['@officenoun day 24: light', '77']);
  assert.equal(got.looks.empty.why, 'nothing_asked');
  assert.deepEqual(got.looks.word.posts[0].counts, { views: 90, likes: 3, replies: 1, reposts: 0, quotes: 0, bookmarks: null });
  assert.equal(got.looks.one.posts[0].counts, undefined);
  assert.ok(Math.abs(got.estimatedReadUsd24h - (3 * box.PRICE_USD.post + box.PRICE_USD.person)) < 1e-9);
  assert.equal((await w.ask()).looks, undefined, 'only when asked');
  w.later(3 * 60_000);
  assert.deepEqual(Object.keys((await w.ask('', false, true)).looks), ['one', 'word', 'empty', 'later']);
  w.later(3 * 60_000); await w.ask();
  assert.equal(w.to('/2/tweets').length, 1, 'once each');
  assert.equal(w.to('/2/tweets/search/recent').length, 2);
  w.looks = [w.looks[1]];
  w.later(box.KEEP_MS);
  assert.deepEqual((await w.ask('', false, true)).looks.word.posts, [], 'dropped after two days');
  assert.equal(w.to('/2/tweets/search/recent').length, 2, 'and not asked for again');
});

test('a look that goes wrong stops nothing, and there is always enough left to listen', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  w.looks = [{ key: 'word', query: 'x' }];
  w.on = (url) => (url.pathname === '/2/tweets/search/recent' ? reply({ detail: 'SECRET detail' }, 403) : null);
  assert.deepEqual((await w.ask('', false, true)).looks.word, { at: w.clock, why: 'x_said_403', posts: [] });
  w.on = null; w.posts.push(post(2, 'still there?')); w.later(3 * 60_000);
  assert.equal((await w.ask(id(1))).count, 1);
  await store.write(w.env.AUTH_DB, 'read-spend:x', String((box.MAX_READ_USD_PER_DAY - box.KEEP_FOR_READING_USD - 0.03) * 1e6), w.clock + 86_400_000);
  w.looks = [{ key: 'big', query: 'x' }, { key: 'many', ids: Array.from({ length: 25 }, (_, i) => id(50 + i)) }];
  w.later(3 * 60_000);
  assert.deepEqual((await w.ask('', false, true)).looks, {}, 'no room today, so it waits');
});

test('when X says no it rests, and says why in a word', async (t) => {
  for (const [code, why, wait] of [[429, 'rate_limited', 5 * 60_000], [402, 'no_credit', desk.RETRY_AFTER_MS], [403, 'refused_by_x', desk.RETRY_AFTER_MS], [503, 'x_trouble', desk.RETRY_AFTER_MS]]) {
    const w = await world(t, [post(1, 'gm')]);
    w.on = (url) => (url.pathname === MENTIONS ? reply({ detail: 'SECRET detail' }, code, { 'x-rate-limit-reset': String((w.clock + 5 * 60_000) / 1000) }) : null);
    assert.equal((await w.ask()).reason, why);
    w.later();
    assert.equal((await w.ask()).reason, 'cooling_off');
    w.on = null;
    w.later(wait);
    assert.equal((await w.ask()).reason, 'read');
    t.mock.restoreAll();
  }
});

test('not connected, switched off and not set up read nothing', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  await store.remove(w.env.AUTH_DB, 'tokens');
  assert.equal((await w.ask()).reason, 'not_connected');
  w.env.X_DESK_OFF = '1';
  assert.equal((await w.ask()).reason, 'paused');
  delete w.env.X_DESK_OFF;
  delete w.env.SPOTIFY_TOKEN_ENCRYPTION_KEY;
  assert.equal((await w.ask()).reason, 'not_configured');
  assert.equal(w.calls.length, 0);
});

test('the sender and the inbox do not both use the refresh token', async (t) => {
  const w = await world(t, [post(1, 'gm')], { expiresIn: 60_000 });
  const [a, b] = await Promise.all([desk.accessToken(w.env, desk.io), desk.accessToken(w.env, desk.io)]);
  assert.deepEqual([a, b].filter(Boolean), ['ACCESS-2']);
  assert.equal(w.refreshes, 1);
  assert.equal(await desk.accessToken(w.env, desk.io), 'ACCESS-2');
  assert.equal(w.refreshes, 1);
  assert.equal(await desk.isConnected(w.env, desk.io), true);
});

test('posts are dropped after two days', async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  assert.equal((await w.ask()).count, 1);
  w.later(box.KEEP_MS + 1);
  await store.write(w.env.AUTH_DB, 'tokens', await desk.seal(w.env, { access: 'ACCESS-1', refresh: 'REFRESH-1', expiresAt: w.clock + 7_200_000 }));
  assert.equal((await w.ask()).count, 0);
});

test('the key in the code is a real public key', async () => {
  const locked = await box.lock(box.PUBLIC_KEY, ['hello']);
  assert.deepEqual(Object.keys(locked), ['key', 'iv', 'data']);
  assert.ok(!JSON.stringify(locked).includes('hello'));
});

test('"stop" is heard in the ways people say it, and only then', () => {
  for (const said of ['stop', 'STOP!!', 'please stop', 'ok stop it please', 'stop replying to me', "don't tag me", 'Don’t reply', 'unsubscribe', 'opt out', 'leave me alone', 'stop bot',
    'para', 'basta', 'berhenti', 'dừng lại', 'стоп', '停', '停止', '请停止', '不要再回复我了', '别艾特我', 'やめて', '그만'])
    assert.equal(box.askedToStop(`@officenoun ${said} https://t.co/abc`), true, said);
  for (const said of ['', 'gm', "don't stop", 'never stop', "can't stop laughing", 'stop by the office', 'the bus stop', 'one stop shop', 'para mim', 'non-stop', '停车场在哪', `${SOL}`])
    assert.equal(box.askedToStop(`@officenoun ${said}`), false, said);
});

/** A queue with one reply waiting for friend72, and a place for it to go. */
function withQueue(w) {
  w.sent = [];
  w.queue = [{ id: 'r1', to: '2135900000000000001', who: 'friend72', text: 'The coffee is on.' }];
  w.on = (url, init) => {
    if (String(url) === desk.QUEUE_URL) return reply({ items: w.queue });
    if (String(url) === desk.STOP_URL) return reply('', 404);
    if (url.pathname === '/2/tweets') { w.sent.push(JSON.parse(init.body)); return reply({ data: { id: String(9000 + w.sent.length) } }, 201); }
    return w.also?.(url, init);
  };
  w.run = async () => (await runRoute({ env: w.env })).json();
}

test('somebody who has just said stop is not answered, with nobody at the desk, and never again', async (t) => {
  const w = await world(t, [post(1, 'Stop.', '72')]);
  withQueue(w);
  const first = await w.run();
  assert.deepEqual([first.reason, first.result.why], ['nothing_waiting', 'asked_to_stop']);
  w.later(box.KEEP_MS);
  await store.write(w.env.AUTH_DB, 'tokens', await desk.seal(w.env, { access: 'ACCESS-1', refresh: 'REFRESH-1', expiresAt: w.clock + 7_200_000 }));
  w.queue = [{ id: 'r2', to: '2135900000000000002', who: '@Friend72', text: 'Your noun is filed under Tuesday.' }, { id: 'r3', to: '2135900000000000003', who: 'friend73', text: 'Stapler located, thank you.' }];
  assert.equal((await w.run()).sent, true);
  assert.deepEqual(w.sent.map((s) => s.reply.in_reply_to_tweet_id), ['2135900000000000003']);
});

test('nothing goes while we do not know who said stop, and finding out does not wait for the daily limit', async (t) => {
  const w = await world(t, [post(1, 'stop', '71')]);
  withQueue(w);
  await store.write(w.env.AUTH_DB, 'read-spend:x', String((box.MAX_READ_USD_PER_DAY - 0.025) * 1e6), w.clock + 86_400_000);
  w.also = (url) => (url.pathname === '/2/users' ? reply({}, 503) : null);
  assert.equal((await w.run()).reason, 'somebody_said_stop');
  assert.equal(w.sent.length, 0);
  w.also = null;
  w.later();
  assert.equal((await w.run()).sent, true);
  assert.equal(w.to(MENTIONS).length, 1, 'the limit stops the reading');
  assert.equal(await store.read(w.env.AUTH_DB, 'stop:friend71', w.clock), '71');
});

test('somebody who said stop and left X does not hold everybody up', async (t) => {
  const w = await world(t, [post(1, 'stop', '71')]);
  withQueue(w);
  w.also = (url) => (url.pathname === '/2/users' ? reply({ errors: [{ title: 'Not Found Error' }] }) : null);
  assert.equal((await w.run()).sent, true);
});

test('nothing goes when the inbox has not been read for six hours', async (t) => {
  const w = await world(t, []);
  withQueue(w);
  w.also = (url) => (url.pathname === MENTIONS ? reply({}, 503) : null);
  assert.equal((await w.run()).reason, 'not_listening');
  w.also = null;
  w.later(desk.RETRY_AFTER_MS + 1);
  assert.equal((await w.run()).sent, true);
  assert.equal((await desk.status(w.env, desk.io)).lookedAt, new Date(w.clock).toISOString());
});

test('a picture somebody sends comes along with their post, and only from X itself', async (t) => {
  const w = await world(t, [post(1, 'spotted', '501', { attachments: { media_keys: ['3_1', '7_2', '3_3', '3_404'] } }), post(2, 'no picture here')]);
  w.media = [
    { media_key: '3_1', type: 'photo', url: 'https://pbs.twimg.com/media/AbC-123_x.jpg', alt_text: 'an ad, in the wild' },
    { media_key: '7_2', type: 'video', preview_image_url: 'https://pbs.twimg.com/ext_tw_video_thumb/1/pu/img/still.jpg' },
    { media_key: '3_3', type: 'photo', url: 'https://pbs.twimg.com.example.org/media/no.jpg' },
  ];
  const got = await w.ask();
  assert.deepEqual(got.items[0].pictures, [
    { type: 'photo', url: 'https://pbs.twimg.com/media/AbC-123_x.jpg', alt: 'an ad, in the wild' },
    { type: 'video', url: 'https://pbs.twimg.com/ext_tw_video_thumb/1/pu/img/still.jpg', alt: null },
  ]);
  assert.ok(!('pictures' in got.items[1]));
  assert.equal(got.estimatedReadUsd24h, 2 * box.PRICE_USD.post + 2 * box.PRICE_USD.person);
});

test("a look at a poll brings the votes, in order, and a post without one doesn't", async (t) => {
  const w = await world(t, [post(1, 'gm')]);
  w.on = (url) => {
    if (url.pathname !== '/2/tweets') return null;
    assert.match(url.searchParams.get('expansions'), /attachments\.poll_ids/);
    return reply({ data: [{ ...post(1, 'pick one'), id: id(40), attachments: { poll_ids: ['9'] } }, { ...post(1, 'no poll'), id: id(41) }],
      includes: { polls: [{ id: '9', voting_status: 'closed', end_datetime: '2026-12-23T00:00:00.000Z', options: [{ position: 2, label: 'tea', votes: 0 }, { position: 1, label: 'coffee', votes: 4 }] }] } });
  };
  w.looks = [{ key: 'poll', ids: [id(40), id(41)] }];
  const [one, two] = (await w.ask('', false, true)).looks.poll.posts;
  assert.deepEqual(one.poll, { closed: true, ends: '2026-12-23T00:00:00.000Z', options: [['coffee', 4], ['tea', 0]] });
  assert.equal(two.poll, undefined);
});
