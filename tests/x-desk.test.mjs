import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import * as desk from '../functions/_lib/x-desk.mjs';
import * as store from '../functions/_lib/x-desk-store.mjs';
import { fingerprint, nearlySame, weightedLength } from '../functions/_lib/x-desk-text.mjs';
import { onRequestGet as connect } from '../functions/api/x-desk/connect.js';
import { onRequestGet as callback } from '../functions/api/x-desk/callback.js';
import { onRequestGet as runRoute } from '../functions/api/x-desk/run.js';
import { onRequestGet as statusRoute } from '../functions/api/x-desk/status.js';

/** Stands in for the key the site already keeps for locking tokens. */
const LOCK = 'SECRET-lock-0123456789abcdef0123456789';

const SECRETS = ['SECRET-lock', 'ACCESS-1', 'ACCESS-2', 'REFRESH-1', 'REFRESH-2', 'CODE-abc'];

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const sqlite = this.sqlite;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      async first() { return sqlite.prepare(sql).get(...this.args) ?? null; },
      async all() { return { results: sqlite.prepare(sql).all(...this.args) }; },
      async run() { sqlite.prepare(sql).run(...this.args); return { success: true }; },
    };
  }
  dump() {
    return JSON.stringify(['x_desk_state', 'x_desk_items'].map((t) => this.sqlite.prepare(`SELECT * FROM ${t}`).all()));
  }
}

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]);
const reply = (body, status = 200, headers = {}) =>
  new Response(typeof body === 'string' || body instanceof Uint8Array ? body : JSON.stringify(body), { status, headers });

/** A fake internet and clock. No test reaches X or GitHub. */
function world(t, items = [item()], extra = {}) {
  const w = {
    clock: Date.parse('2026-12-23T12:00:00Z'), calls: [], queue: { items }, stop: null, username: 'OfficeNoun', posted: 0,
    env: { AUTH_DB: new D1(), SPOTIFY_TOKEN_ENCRYPTION_KEY: LOCK }, ...extra,
  };
  const fake = async (url, init = {}) => {
    url = String(url);
    w.calls.push({ url, init });
    assert.equal(init.redirect, 'manual');
    const handled = await w.on?.(url, init);
    if (handled) return handled;
    if (url === desk.QUEUE_URL) return reply(w.queue);
    if (url === desk.STOP_URL) return w.stop ? reply(w.stop) : reply('', 404);
    if (url === 'https://api.x.com/2/oauth2/token') {
      const again = new URLSearchParams(init.body).get('grant_type') === 'refresh_token';
      return reply({ access_token: again ? 'ACCESS-2' : 'ACCESS-1', refresh_token: again ? 'REFRESH-2' : 'REFRESH-1', expires_in: 7200 });
    }
    if (url.startsWith('https://api.x.com/2/users/') && url.includes('/mentions?')) return reply({ meta: { result_count: 0 } });
    if (url === 'https://api.x.com/2/users/me') return reply({ data: { id: '1', username: w.username } });
    if (url === 'https://api.x.com/2/tweets') { w.posted += 1; return reply({ data: { id: String(9000 + w.posted) } }, 201); }
    if (url === 'https://api.x.com/2/media/upload') return reply({ data: { id: '555' } });
    if (url === 'https://api.x.com/2/media/metadata') return reply({ data: {} });
    if (url.startsWith('https://officenoun.xyz/')) return reply(PNG, 200, { 'content-type': 'image/png' });
    throw new Error(`unexpected ${url}`);
  };
  const logged = [];
  for (const name of ['log', 'warn', 'error', 'info', 'debug']) t.mock.method(console, name, (...a) => { if (!String(a[0]).includes('ExperimentalWarning')) logged.push(a); });
  t.mock.method(desk.io, 'fetch', fake);
  t.mock.method(desk.io, 'now', () => w.clock);
  t.after(() => assert.deepEqual(logged, [], 'nothing is ever logged'));
  w.tweets = () => w.calls.filter((c) => c.url === 'https://api.x.com/2/tweets');
  w.later = (ms = desk.MIN_GAP_MS + 1000) => { w.clock += ms; };
  return w;
}

function item(n = 1, more = {}) {
  return { id: `r${n}`, to: `100${n}`, who: `friend${n}`, text: WORDS[n % WORDS.length], ...more };
}
const WORDS = ['The coffee is on.', 'Your noun is filed under Tuesday.', 'Stapler located, thank you.',
  'We moved the meeting to the fern.', 'Noted by the front desk.', 'The printer says hello back.'];

async function noSecrets(response) {
  const all = `${await response.clone().text()} ${JSON.stringify([...response.headers])}`;
  for (const secret of SECRETS) assert.ok(!all.includes(secret), `response leaked ${secret}`);
  return response;
}

async function start(w) {
  const response = await noSecrets(await connect({ request: new Request(`${desk.ORIGIN}/api/x-desk/connect`), env: w.env }));
  const target = new URL(response.headers.get('location'));
  return { target, state: target.searchParams.get('state'), cookie: response.headers.get('set-cookie').split(';')[0] };
}
const finish = async (w, state, cookie) => noSecrets(await callback({
  request: new Request(`${desk.REDIRECT_URI}?state=${state}&code=CODE-abc`, { headers: { cookie } }), env: w.env,
}));
async function connected(w) {
  const flow = await start(w);
  assert.equal((await finish(w, flow.state, flow.cookie)).status, 200);
  return flow;
}
const run = async (w) => (await noSecrets(await runRoute({ env: w.env }))).json();
const status = async (w) => (await noSecrets(await statusRoute({ env: w.env }))).json();

test('connect uses PKCE and the five scopes; the callback stores tokens encrypted', async (t) => {
  const w = world(t);
  const { target } = await connected(w);
  assert.equal(target.origin + target.pathname, 'https://x.com/i/oauth2/authorize');
  assert.equal(target.searchParams.get('scope'), desk.SCOPES);
  assert.equal(target.searchParams.get('code_challenge_method'), 'S256');
  const token = w.calls.find((c) => c.url.endsWith('/oauth2/token'));
  const verifier = new URLSearchParams(token.init.body).get('code_verifier');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  assert.equal(target.searchParams.get('code_challenge'), desk.base64url(digest));
  for (const secret of SECRETS) assert.ok(!w.env.AUTH_DB.dump().includes(secret));
  assert.equal((await status(w)).connected, true);
});

test('with nothing to lock the sign-in with, connect gives a plain page', async (t) => {
  const w = world(t);
  delete w.env.SPOTIFY_TOKEN_ENCRYPTION_KEY;
  const response = await connect({ request: new Request(`${desk.ORIGIN}/api/x-desk/connect`), env: w.env });
  assert.equal(response.status, 503);
  assert.match(await response.text(), /not set up/u);
});

test('state is checked: wrong browser, unknown, reused and expired all fail', async (t) => {
  const w = world(t);
  const flow = await start(w);
  assert.equal((await finish(w, flow.state, `${desk.COOKIE}=${'a'.repeat(43)}`)).status, 400);
  assert.equal((await finish(w, 'b'.repeat(43), flow.cookie)).status, 400);
  assert.equal((await finish(w, flow.state, flow.cookie)).status, 200);
  assert.equal((await finish(w, flow.state, flow.cookie)).status, 400);
  const late = await start(w);
  w.later(desk.STATE_TTL_MS + 1);
  assert.equal((await finish(w, late.state, late.cookie)).status, 400);
});

test('any other account is refused and nothing is stored', async (t) => {
  for (const username of ['officenoun_', 'someoneelse']) {
    await t.test(username, async (t2) => {
      const w = world(t2, [], { username });
      const flow = await start(w);
      assert.equal((await finish(w, flow.state, flow.cookie)).status, 403);
      assert.equal(w.env.AUTH_DB.sqlite.prepare("SELECT COUNT(*) n FROM x_desk_state WHERE k='tokens'").get().n, 0);
    });
  }
});

test('sends one reply with picture and alt text, once', async (t) => {
  const w = world(t, [item(1, { picture: 'https://officenoun.xyz/a.png', alt: 'A noun at a desk' })]);
  await connected(w);
  const first = await run(w);
  assert.deepEqual(first.result, { id: 'r1', state: 'sent', url: 'https://x.com/officenoun/status/9001' });
  const sent = JSON.parse(w.tweets()[0].init.body);
  assert.deepEqual(sent.reply, { in_reply_to_tweet_id: '1001' });
  assert.deepEqual(sent.media, { media_ids: ['555'] });
  const alt = w.calls.find((c) => c.url.endsWith('/media/metadata'));
  assert.equal(JSON.parse(alt.init.body).metadata.alt_text.text, 'A noun at a desk');
  w.later();
  assert.equal((await run(w)).reason, 'nothing_waiting');
  assert.equal(w.tweets().length, 1);
});

test('one answer can run to a few posts, each under the one before, in order and at the usual pace', async (t) => {
  const part = (n, after) => { const { to, ...rest } = item(n, { who: 'friend1' }); return { ...rest, after }; };
  // written down out of order, on purpose
  const w = world(t, [part(3, 'r2'), part(2, 'r1'), item(1)]);
  await connected(w);
  assert.equal((await run(w)).result.id, 'r1');
  assert.equal((await run(w)).reason, 'too_soon');
  w.later(); assert.equal((await run(w)).result.id, 'r2');
  w.later(); assert.equal((await run(w)).result.id, 'r3');
  assert.deepEqual(w.tweets().map((c) => JSON.parse(c.init.body).reply.in_reply_to_tweet_id), ['1001', '9001', '9002']);
  w.later(); assert.equal((await run(w)).reason, 'nothing_waiting');
});

test('a second part never goes if the first one never did', async (t) => {
  const { to, ...second } = item(2, { after: 'r1' });
  const w = world(t, [second, { ...item(1), text: '' }]);
  await connected(w);
  assert.equal((await run(w)).reason, 'nothing_waiting');
  assert.equal(w.tweets().length, 0);
  assert.equal(desk.parseItem({ ...second, to: '1' }).why, 'bad_after');
  assert.equal(desk.parseItem({ ...second, after: 'r2' }).why, 'bad_after');
});

test('a rotated refresh token is saved before the new access token is used', async (t) => {
  const w = world(t);
  await connected(w);
  w.later(7200_000);
  let savedAtPost;
  w.on = async (url) => {
    if (url === 'https://api.x.com/2/tweets') {
      const sealed = w.env.AUTH_DB.sqlite.prepare("SELECT v FROM x_desk_state WHERE k='tokens'").get().v;
      savedAtPost = await desk.unseal(w.env, sealed);
    }
    return null;
  };
  assert.equal((await run(w)).sent, true);
  assert.equal(savedAtPost.refresh, 'REFRESH-2');
  assert.equal(w.tweets()[0].init.headers.Authorization, 'Bearer ACCESS-2');
});

test('a dead refresh token disconnects and sends nothing', async (t) => {
  const w = world(t);
  await connected(w);
  w.later(7200_000);
  w.on = (url) => url.endsWith('/oauth2/token') ? reply({ error: 'invalid_grant' }, 400) : null;
  assert.equal((await run(w)).reason, 'not_connected');
  assert.equal((await status(w)).connected, false);
  assert.equal(w.tweets().length, 0);
});

test('two runs at once send once; the claim holds item and tweet', async (t) => {
  const w = world(t, [item(1), item(2)]);
  await connected(w);
  await Promise.all([run(w), run(w), run(w)]);
  assert.equal(w.tweets().length, 1);
  const db = w.env.AUTH_DB;
  assert.equal(await store.claim(db, { id: 'r1', to: '1001' }, 'x', w.clock), false);
  assert.equal(await store.claim(db, { id: 'other', to: '1001' }, 'x', w.clock), false);
});

test('one per run, 45 seconds apart, 400 a day', async (t) => {
  const items = Array.from({ length: 410 }, (_, n) => item(n + 1, { text: `${crypto.randomUUID()} ${crypto.randomUUID()}` }));
  const w = world(t, items);
  await connected(w);
  assert.equal((await run(w)).sent, true);
  w.later(30_000);
  assert.equal((await run(w)).reason, 'too_soon');
  for (let n = 1; n < desk.MAX_PER_DAY; n += 1) { w.later(); assert.equal((await run(w)).sent, true); }
  w.later();
  assert.equal((await run(w)).reason, 'daily_limit');
  assert.equal(w.tweets().length, desk.MAX_PER_DAY);
});

test('people who only got mentioned are left out of the answer, and out of the parts after it', async (t) => {
  const { to, ...second } = item(2, { after: 'r1' });
  const w = world(t, [item(1, { leave_out: ['31233119', '42'] }), second]);
  await connected(w);
  assert.equal((await run(w)).sent, true);
  w.later();
  assert.equal((await run(w)).sent, true);
  const [first, next] = w.tweets().map((c) => JSON.parse(c.init.body).reply);
  assert.deepEqual(first, { in_reply_to_tweet_id: '1001', exclude_reply_user_ids: ['31233119', '42'] });
  assert.deepEqual(Object.keys(next), ['in_reply_to_tweet_id']);
  for (const leave_out of ['42', [42], ['@peets'], [''], Array(11).fill('1')]) assert.equal(desk.parseItem(item(3, { leave_out })).why, 'bad_leave_out');
  assert.deepEqual(desk.parseItem(item(3)).leaveOut, []);
});

test('refuses repeats, extra mentions, long text, a second answer and stopped handles', async (t) => {
  const w = world(t, [
    item(1, { text: 'Thanks @friend1, the coffee is on!' }),
    item(2, { text: 'Thanks @friend2 the coffee is on' }),
    item(3, { text: 'hi @a and @b' }),
    item(4, { text: 'x'.repeat(281) }),
    item(5, { to: '1001', text: 'Something else entirely about ferns.' }),
    item(6, { who: '@Quiet' }),
  ]);
  w.stop = { handles: ['quiet'] };
  await connected(w);
  assert.equal((await run(w)).sent, true);
  w.later();
  assert.equal((await run(w)).reason, 'nothing_waiting');
  assert.equal(w.tweets().length, 1);
  assert.equal((await status(w)).last24h.refused, 5);
});

test('unknown outcome is unsure and never retried', async (t) => {
  for (const [name, answer] of [['timeout', () => { throw new DOMException('t', 'TimeoutError'); }], ['500', () => reply('', 500)],
    ['201 without id', () => reply('', 201)]]) {
    await t.test(name, async (t2) => {
      const w = world(t2);
      await connected(w);
      w.on = (url) => url === 'https://api.x.com/2/tweets' ? answer() : null;
      assert.equal((await run(w)).result.state, 'unsure');
      w.later(86_400_000);
      w.on = null;
      await run(w);
      assert.equal(w.tweets().length, 1);
    });
  }
});

test('a link needs allow_link: true', async (t) => {
  for (const text of ['see officenoun.xyz', 'HTTPS://x.y/z', 'go to www.thing', 'at example\u3002museum now']) {
    assert.equal(desk.parseItem(item(1, { text })).why, 'link', text);
    assert.equal(desk.parseItem(item(1, { text, allow_link: 'true' })).why, 'link');
    assert.equal(desk.parseItem(item(1, { text, allow_link: true })).why, undefined);
  }
  assert.equal(desk.parseItem(item(1, { text: 'Version 2.5, e.g. the U.S. one.' })).why, undefined);
});

test('estimated spend stops at the daily limit and ages out', async (t) => {
  const items = Array.from({ length: 39 }, (_, n) => item(n + 1, {
    text: `${crypto.randomUUID()} officenoun.xyz/${crypto.randomUUID()}`, allow_link: true,
  }));
  const w = world(t, items);
  await connected(w);
  // users/me at connect (0.01), then 0.20 a link reply: thirty-seven fit under 7.50, a thirty-eighth would not.
  for (let n = 0; n < 37; n += 1) { assert.equal((await run(w)).sent, true); w.later(); }
  assert.equal((await run(w)).reason, 'spend_limit');
  assert.equal((await status(w)).estimatedSpendUsd24h, 7.41);
  assert.equal(w.tweets().length, 37);
  w.later(86_400_000);
  assert.equal((await run(w)).sent, true);
});

test('a run that died mid-send becomes unsure and is not sent again', async (t) => {
  const w = world(t);
  await connected(w);
  await store.claim(w.env.AUTH_DB, { id: 'r1', to: '1001' }, 'x', w.clock);
  w.later();
  await run(w);
  assert.equal((await status(w)).results[0].state, 'unsure');
  assert.equal(w.tweets().length, 0);
});

test('403 not mentioned is not_allowed and the next one goes', async (t) => {
  const w = world(t, [item(1), item(2)]);
  await connected(w);
  w.on = (url, init) => url === 'https://api.x.com/2/tweets' && init.body.includes('1001')
    ? reply({ detail: 'You can only reply if the author mentioned you.' }, 403) : null;
  assert.equal((await run(w)).result.state, 'not_allowed');
  w.later();
  assert.equal((await run(w)).result.state, 'sent');
});

test('a deleted post is not_allowed too, so one dead post does not hold everybody up', async (t) => {
  const w = world(t, [item(1), item(2)]);
  await connected(w);
  w.on = (url, init) => url === 'https://api.x.com/2/tweets' && init.body.includes('1001')
    ? reply({ title: 'Forbidden', detail: 'You attempted to reply to a Tweet that is deleted or not visible to you.' }, 403) : null;
  assert.equal((await run(w)).result.state, 'not_allowed');
  w.later();
  assert.equal((await run(w)).result.state, 'sent');
});

test('other 403 and 429 cool off; 429 is retried later', async (t) => {
  const w = world(t, [item(1), item(2)]);
  await connected(w);
  w.on = (url) => url === 'https://api.x.com/2/tweets' ? reply({}, 429) : null;
  assert.equal((await run(w)).reason, 'waiting');
  w.later();
  assert.equal((await run(w)).reason, 'cooling_off');
  w.later(20 * 60_000);
  w.on = (url) => url === 'https://api.x.com/2/tweets' ? reply({ detail: 'Account limited' }, 403) : null;
  assert.equal((await run(w)).result.state, 'rejected');
  w.later();
  assert.equal((await run(w)).reason, 'cooling_off');
});

test('a refusal says why in one word, and never repeats what X wrote', async (t) => {
  const said = {
    account_locked: { detail: 'To protect our users, this account is temporarily locked. Please log in to unlock @somebody.' },
    looks_automated: { errors: [{ message: 'This request looks like it might be automated.' }] },
    duplicate: { detail: 'You are not allowed to create a Tweet with duplicate content.' },
    limit: { detail: 'User is over daily status update limit.' },
    not_permitted: { title: 'Forbidden', detail: 'You are not permitted to perform this action.' },
    http_403: { hello: '@somebody' },
  };
  for (const [why, body] of Object.entries(said)) {
    const w = world(t, [item(1), item(2)]);
    await connected(w);
    w.on = (url) => url === 'https://api.x.com/2/tweets' ? reply(body, 403) : null;
    const answer = await run(w);
    assert.deepEqual([answer.result.state, answer.result.why], ['rejected', why]);
    const seen = await status(w);
    assert.equal(seen.results.find((r) => r.id === answer.result.id).why, why);
    assert.ok(!JSON.stringify([answer, seen]).includes('somebody'));
  }
  assert.equal(desk.reason(400, null), 'http_400');
});

test('picture host list, redirects, type and size', async (t) => {
  for (const bad of ['http://officenoun.xyz/a.png', 'https://evil.example/a.png', 'https://officenoun.xyz.evil.example/a.png',
    'https://a@officenoun.xyz/a.png', 'https://officenoun.xyz:444/a.png', 'https://officenoun.xyz/a.svg', 'https://127.0.0.1/a.png']) {
    assert.equal(desk.pictureUrl(bad), null, bad);
  }
  assert.ok(desk.pictureUrl('https://live.officenoun.pages.dev/x/a.jpg'));
  const answers = {
    redirect: () => reply('', 302, { location: 'https://evil.example/a.png' }),
    html: () => reply('<html>', 200, { 'content-type': 'text/html' }),
    lies: () => reply('<html>', 200, { 'content-type': 'image/png' }),
    huge: () => reply(new Uint8Array(desk.MAX_PICTURE_BYTES), 200, { 'content-type': 'image/png' }),
  };
  for (const [name, answer] of Object.entries(answers)) {
    await t.test(name, async (t2) => {
      const w = world(t2, [item(1, { picture: 'https://officenoun.xyz/a.png', alt: 'alt' })]);
      await connected(w);
      w.on = (url) => url.startsWith('https://officenoun.xyz/') ? answer() : null;
      for (const state of ['waiting', 'waiting', 'failed']) {
        assert.equal((await run(w)).result.state, state);
        w.later(16 * 60_000);
      }
      assert.equal(w.tweets().length, 0);
      assert.ok(!w.calls.some((c) => c.url.includes('media/upload') || c.url.includes('evil')));
    });
  }
});

test('kill switches and unreadable files send nothing', async (t) => {
  const w = world(t);
  await connected(w);
  w.env.X_DESK_OFF = '1';
  assert.equal((await run(w)).reason, 'paused');
  assert.equal((await status(w)).paused, true);
  delete w.env.X_DESK_OFF;
  w.queue.paused = true;
  assert.equal((await run(w)).reason, 'paused');
  w.queue.paused = false;
  w.later();
  w.on = (url) => url === desk.STOP_URL ? reply('', 503) : null;
  assert.equal((await run(w)).reason, 'error');
  assert.equal(w.tweets().length, 0);
});

test('not_before waits, and status shows no unsent text', async (t) => {
  const w = world(t, [item(1, { not_before: '2026-12-24T00:00:00Z' }), item(2, { text: 'PRIVATE @a @b' })]);
  await connected(w);
  assert.equal((await run(w)).reason, 'nothing_waiting');
  const shown = await status(w);
  assert.deepEqual(Object.keys(shown.results[0]), ['id', 'state', 'at', 'url']);
  assert.ok(!JSON.stringify(shown).includes('PRIVATE'));
  w.later(86_400_000);
  assert.equal((await run(w)).sent, true);
});

test('weighted length, near-repeats, and the migration matches the code', () => {
  assert.equal(weightedLength('abc'), 3);
  assert.equal(weightedLength('漢字'), 4);
  assert.equal(weightedLength('👩‍👩‍👧 ok'), 5);
  assert.equal(weightedLength('see https://example.com/a/very/long/path/indeed'), 27);
  assert.ok(nearlySame(fingerprint('The coffee is on today.'), fingerprint('the coffee is on today!!')));
  assert.ok(!nearlySame(fingerprint(WORDS[0]), fingerprint(WORDS[1])));
  const migration = readFileSync(new URL('../migrations/auth/0036_x_desk.sql', import.meta.url), 'utf8');
  for (const sql of store.SCHEMA) assert.ok(migration.includes(sql));
});

test('the app needs no client secret: the public id goes in the link and in the body, and nothing else does', async (t) => {
  const w = world(t);
  // What was pasted into the site before is ignored, whichever way round it went in.
  Object.assign(w.env, { X_DESK_CLIENT_ID: 'SECRET-client', X_DESK_CLIENT_SECRET: 'SECRET-other' });
  const { target } = await connected(w);
  assert.equal(target.searchParams.get('client_id'), desk.CLIENT_ID);
  assert.ok(!target.toString().includes('SECRET'));
  w.later(2 * 3_600_000);
  assert.equal((await run(w)).sent, true);
  const asks = w.calls.filter((c) => c.url.endsWith('/oauth2/token'));
  assert.deepEqual(asks.map((c) => new URLSearchParams(c.init.body).get('grant_type')), ['authorization_code', 'refresh_token']);
  for (const ask of asks) {
    assert.equal(new URLSearchParams(ask.init.body).get('client_id'), desk.CLIENT_ID);
    assert.equal(new Headers(ask.init.headers).get('authorization'), null);
    assert.ok(!JSON.stringify(ask.init).includes('SECRET'));
  }
});

test('the lock: a key of its own wins, a short one does not count, a changed one means connect again', async (t) => {
  const w = world(t);
  await connected(w);
  assert.equal((await status(w)).connected, true);
  w.env.X_DESK_TOKEN_KEY = 'short';
  assert.equal((await status(w)).connected, true);
  w.env.X_DESK_TOKEN_KEY = `SECRET-lock-${'n'.repeat(40)}`;
  assert.equal((await status(w)).connected, false);
  assert.equal((await run(w)).reason, 'not_connected');
});
