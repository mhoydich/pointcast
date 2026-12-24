import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { createDecipheriv, createHash, createPrivateKey, createPublicKey, diffieHellman, generateKeyPairSync, hkdfSync } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { CRISIS_LINE, REFUSAL, deskFor } from '../functions/_lib/discord-machine.mjs';
import { HOOKS, READER_KEY } from '../functions/_lib/telegram-key.mjs';
import { BUTTON_ANSWER, CAPTION, COMMANDS, FIXED, HELLO, LABEL, MAX_BODY, card, handle, parseCommand, seal } from '../functions/_lib/telegram-machine.mjs';

const SECRET = 'a-test-secret';
const hooks = [createHash('sha256').update(SECRET).digest('hex')];
const pair = generateKeyPairSync('x25519');
const readerKey = pair.publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
const pem = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });

// the same steps as officenoun's scripts/discord-open.mjs
function open(sealed) {
  const bytes = Buffer.from(sealed, 'base64');
  const [sender, iv, tag, body] = [bytes.subarray(0, 44), bytes.subarray(44, 56), bytes.subarray(56, 72), bytes.subarray(72)];
  const privateKey = createPrivateKey(pem);
  const reader = createPublicKey(privateKey).export({ type: 'spki', format: 'der' });
  const shared = diffieHellman({ privateKey, publicKey: createPublicKey({ key: sender, type: 'spki', format: 'der' }) });
  const key = Buffer.from(hkdfSync('sha256', shared, Buffer.concat([sender, reader]), LABEL, 32));
  const d = createDecipheriv('aes-256-gcm', key, iv, { authTagLength: 16 });
  d.setAuthTag(tag);
  return JSON.parse(gunzipSync(Buffer.concat([d.update(body), d.final()])).toString('utf8'));
}

// D1, stood in for by node's sqlite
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
  rows(sql) { return this.sqlite.prepare(sql).all().map((r) => ({ ...r })); }
}

function fakeKv() {
  const store = new Map(), writes = [];
  return {
    store, writes,
    get: async (key, type) => (store.has(key) ? (type === 'json' ? JSON.parse(store.get(key)) : store.get(key)) : null),
    put: async (key, value, options) => { writes.push({ key, value, options }); store.set(key, value); },
  };
}
const world = () => ({ AUTH_DB: new D1(), VISITS: fakeKv() });
const rowsOf = (env) => env.AUTH_DB.rows('SELECT * FROM telegram_box ORDER BY update_id');
const sealedFor = (env, update) => rowsOf(env).find((r) => r.update_id === update.update_id).sealed;
const deps = { hooks, bot: 'officenounxyz_bot', readerKey, now: Date.parse('2026-12-24T17:04:00Z'), random: () => 0, fetcher: async () => Response.json({ title: 'the last train home: seoul' }) };

const post = (body, secret = SECRET) => new Request('https://pointcast.xyz/api/telegram', {
  method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body),
  headers: secret === null ? {} : { 'x-telegram-bot-api-secret-token': secret },
});
let n = 1000;
const person = (id = 42) => ({ id, is_bot: false, first_name: 'Pat', username: 'patsmith' });
const PRIVATE = { id: 42, type: 'private' };
const GROUP = { id: -100777, type: 'supergroup', title: 'the lunch room' };
const said = (text, { chat = PRIVATE, from = person(), ...extra } = {}) => ({ update_id: ++n, message: { message_id: n + 5, date: 1800000000, chat, from, text, ...extra } });
async function send(update, env = world(), more = {}) {
  const res = await handle(post(update), env, { ...deps, ...more });
  assert.equal(res.status, 200);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
const wordsOf = (r) => r.text ?? r.caption;

test('only POST, only with the secret, and nothing at all with no hooks', async () => {
  assert.deepEqual(HOOKS, []);
  assert.equal((await handle(post(said('/dice')), world())).status, 503);
  assert.equal((await handle(new Request('https://x.test/api/telegram'), world())).status, 503);
  for (const secret of [null, '', 'wrong', `${SECRET}x`]) {
    const res = await handle(post(said('/dice'), secret), world(), deps);
    assert.equal(res.status, 401);
    assert.equal(await res.text(), '');
  }
  assert.equal((await handle(new Request('https://x.test/', { method: 'PUT' }), world(), deps)).status, 405);
});

test('too big, and things we do not understand', async () => {
  assert.equal((await handle(post('x'.repeat(MAX_BODY + 1)), world(), deps)).status, 413);
  for (const body of ['not json', '{}', '[]', 'null', '{"update_id":1,"poll":{}}', '{"update_id":2,"message":{"chat":{"type":"channel"}}}', '{"update_id":3,"message":null}', '{"update_id":4,"message":{}}', '{"update_id":5,"callback_query":{}}']) {
    const res = await handle(post(body), world(), deps);
    assert.equal(res.status, 200, body);
    assert.equal(await res.text(), '', body);
  }
  const broken = { get: async () => { throw new Error('down'); }, put: async () => { throw new Error('down'); } };
  assert.ok(await send(said('/dice'), { AUTH_DB: new D1(), VISITS: broken }));
  // no database, or a broken one: telegram gets a quiet 200, the reader a 503
  const dead = { prepare: () => { throw new Error('down'); } };
  for (const env of [{}, { VISITS: fakeKv() }, { AUTH_DB: dead }]) {
    assert.equal(await send(said('/dice'), env), null);
    assert.equal((await handle(new Request('https://x.test/api/telegram'), env, deps)).status, 503);
  }
});

test('the same update twice does nothing the second time', async () => {
  const env = world(), update = said('/dice');
  assert.ok(await send(update, env));
  assert.equal(await send(update, env), null);
  assert.equal(rowsOf(env).length, 1);
  const press = { update_id: ++n, callback_query: { id: 'q', data: 'm:dice', from: person() } };
  assert.ok(await send(press, env));
  assert.equal(await send(press, env), null);
  assert.equal(sealedFor(env, press), null);
});

test('a command for another bot is ignored, ours with a name is not', async () => {
  assert.equal(await send(said('/dice@SomeOtherBot', { chat: GROUP })), null);
  assert.equal(await send(said('/dice@SomeOtherBot')), null);
  assert.ok(await send(said('/dice@OfficeNounXYZ_bot', { chat: GROUP })));
  assert.equal(await send(said('/dice@officenounxyz_bot', { chat: GROUP }), world(), { bot: '' }), null);
  assert.deepEqual(parseCommand('/Rate@A_bot  a chair\nplease'), { name: 'rate', to: 'A_bot', rest: 'a chair\nplease' });
  assert.equal(parseCommand('hello /dice'), null);
});

test('every command answers, and fits', async () => {
  const env = world();
  const long = 'x'.repeat(3000);
  for (const name of COMMANDS) {
    for (const rest of ['', 'a chair', long, `${long} for ${long}`]) {
      const update = said(`/${name} ${rest}`);
      const r = await send(update, env);
      assert.ok(['sendMessage', 'sendPhoto'].includes(r.method), name);
      assert.equal(r.chat_id, 42);
      assert.deepEqual(r.reply_parameters, { message_id: update.message.message_id, allow_sending_without_reply: true });
      assert.equal(r.parse_mode, undefined);
      if (r.method === 'sendPhoto') {
        assert.match(r.photo, /^https:\/\/officenoun\.xyz\/machine\/[\w-]+\.jpg$/);
        assert.ok(r.caption.length <= CAPTION, name);
      } else {
        assert.ok(r.text.length <= 4096, name);
        assert.equal(r.link_preview_options.is_disabled, name !== 'live', name);
      }
      assert.ok(!/[!—\\]/.test(wordsOf(r)), wordsOf(r));
    }
  }
  const long2 = card(1, { title: 't', words: 'y'.repeat(CAPTION), picture: 'p' });
  assert.equal(long2.method, 'sendMessage');
});

test('fixed words, the machine words, and no links through us', async () => {
  for (const name of ['start', 'special', 'links', 'coin', 'discord']) assert.equal((await send(said(`/${name}`))).text, FIXED[name]);
  assert.match(FIXED.coin, /8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu/);
  assert.equal((await send(said('/rate bitcoin'))).caption, `no rating\n${REFUSAL}`);
  assert.match((await send(said('/kudos Sam for fixing the door'))).caption, /to Sam, for fixing the door/);
  const sly = wordsOf(await send(said('/kudos @everyone for evil.ai/x and https://bad.example and t.me/abc **now**')));
  assert.ok(!/@|evil|bad\.example|t\.me|\\/.test(sly), sly);
  const live = await send(said('/live'));
  assert.match(live.text, /on now: the last train home: seoul\.\nhttps:\/\/officenoun\.xyz\/live$/);
  assert.match((await send(said('/whatison'))).caption, /^the channel\non now:/);
});

test('desk and clock go by a tg: id', async () => {
  const env = world();
  assert.ok((await send(said('/desk'), env)).caption.startsWith(`desk ${(await deskFor('tg:42')) + 1}\n`));
  assert.match((await send(said('/clockin'), env)).caption, /first day/);
  assert.match((await send(said('/clockin'), env)).caption, /already in/);
  assert.equal(env.VISITS.writes.length, 2);
  assert.ok(!JSON.stringify(env.VISITS.writes).includes('patsmith'));
});

test('keyboards: replies in private, three buttons in a group', async () => {
  for (const name of ['start', 'help']) {
    const mine = (await send(said(`/${name}`))).reply_markup;
    assert.deepEqual(mine.keyboard.map((row) => row.map((b) => b.text)), [['/dice', '/fortune'], ['/desk', '/clockin'], ['/whatison', '/special']]);
    assert.ok(mine.resize_keyboard && mine.is_persistent);
    const theirs = (await send(said(`/${name}`, { chat: GROUP }))).reply_markup;
    assert.deepEqual(theirs.inline_keyboard[0].map((b) => b.callback_data), ['m:dice', 'm:fortune', 'm:mood']);
    assert.equal(theirs.keyboard, undefined);
  }
});

test('buttons answer privately, 200 characters at most', async () => {
  const env = world();
  const press = (data, random) => send({ update_id: ++n, callback_query: { id: 'q', data, from: person(), message: { chat: GROUP } } }, env, random ? { random } : {});
  for (const data of ['m:dice', 'm:fortune', 'm:mood']) {
    const r = await press(data);
    assert.equal(r.method, 'answerCallbackQuery');
    assert.equal(r.callback_query_id, 'q');
    assert.equal(r.show_alert, true);
    assert.ok(r.text.length > 0 && r.text.length <= BUTTON_ANSWER);
  }
  for (let i = 0; i < 3; i++) assert.ok((await press('m:fortune', (max) => max - 1)).text.length <= BUTTON_ANSWER);
  assert.equal(await press('m:desk'), null);
});

test('a group gets 6 a minute from one person and 15 in all', async () => {
  const env = world();
  const dice = (id, more) => send(said('/dice', { chat: GROUP, from: person(id) }), env, more);
  for (let i = 0; i < 6; i++) assert.ok(await dice(1));
  assert.equal(await dice(1), null);
  for (let id = 2; id <= 10; id++) assert.ok(await dice(id));
  assert.equal(await dice(11), null);
  assert.ok(await dice(1, { now: deps.now + 60000 }));
  for (let i = 0; i < 20; i++) assert.ok(await send(said('/dice'), env));
});

test('a group is left alone unless it speaks to the bot, but all of it is boxed', async () => {
  const env = world();
  const cases = [
    [said('just talking', { chat: GROUP }), false],
    [said('hi @officenounxyz_bot', { chat: GROUP }), true],
    [said('mail me@OfficeNounXYZ_bot.com', { chat: GROUP }), false],
    [said('thanks', { chat: GROUP, reply_to_message: { message_id: 9, from: { is_bot: true, username: 'officenounxyz_bot' } } }), true],
    [said(undefined, { chat: GROUP, photo: [{}], caption: 'my lunch' }), false],
  ];
  for (const [update, forUs] of cases) {
    assert.equal(await send(update, env), null);
    const sealed = sealedFor(env, update);
    assert.equal(open(sealed).for_us, forUs, update.message.text);
  }
});

test('the box holds nothing readable and reads back oldest first', async () => {
  const env = world();
  const first = said('a secret about soup', { chat: GROUP, reply_to_message: { message_id: 3 } });
  const later = [said('two'), said('three'), said('four')];
  for (const update of [first, ...later]) await send(update, env);
  await send(said(undefined, { chat: GROUP, new_chat_members: [person(7)] }), env);
  const all = JSON.stringify([rowsOf(env), env.AUTH_DB.rows('SELECT * FROM telegram_counts')]);
  assert.doesNotMatch(all, /soup|patsmith|Pat|lunch room|100777/);
  const get = async (q) => (await handle(new Request(`https://pointcast.xyz/api/telegram${q}`), env, deps)).json();
  const { ok, items } = await get('');
  assert.ok(ok);
  assert.deepEqual(items.map((i) => i.id), [first, ...later].map((u) => u.update_id));
  assert.deepEqual(open(items[0].sealed), {
    update_id: first.update_id, message_id: first.message.message_id, chat: { id: -100777, type: 'supergroup', title: 'the lunch room' },
    at: '2027-01-15T08:00:00.000Z', from: { id: 42, first_name: 'Pat', username: 'patsmith' }, text: 'a secret about soup', reply_to: 3, for_us: false,
  });
  assert.deepEqual((await get(`?after=${later[0].update_id}`)).items.map((i) => i.id), later.slice(1).map((u) => u.update_id));
});

test('a page of the box stops at 200, and skips rows with nothing in them', async () => {
  const env = world();
  await handle(new Request('https://x.test/api/telegram'), env, deps);
  const add = env.AUTH_DB.sqlite.prepare('INSERT INTO telegram_box VALUES (?, ?, ?)');
  for (let i = 1; i <= 230; i++) add.run(i, deps.now / 1000, i === 12 ? null : 's');
  const { items } = await (await handle(new Request('https://x.test/api/telegram?after=10'), env, deps)).json();
  assert.equal(items.length, 200);
  assert.deepEqual([items[0].id, items[1].id, items.at(-1).id], [11, 13, 211]);
});

test('after 48 hours a message is not served, and one update in fifty clears up', async () => {
  const env = world();
  const get = async (now) => (await (await handle(new Request('https://x.test/api/telegram'), env, { ...deps, now })).json()).items.length;
  await send({ ...said('old', { chat: GROUP }), update_id: 7 }, env);
  await send(said(undefined, { chat: GROUP, new_chat_members: [person(7)] }), env);
  const later = deps.now + 48 * 3600 * 1000 + 1000;
  assert.equal(await get(deps.now), 1);
  assert.equal(await get(later), 0);
  await send({ ...said('new'), update_id: 101 }, env, { now: later });
  assert.equal(rowsOf(env).length, 3);
  await send({ ...said('new'), update_id: 150 }, env, { now: later });
  assert.deepEqual(rowsOf(env).map((r) => r.update_id), [101, 150]);
  assert.deepEqual(env.AUTH_DB.rows('SELECT * FROM telegram_counts'), []);
});

test('new people get one line, once in ten minutes, with no name', async () => {
  const env = world();
  const joined = () => send(said(undefined, { chat: GROUP, new_chat_members: [person(7)] }), env);
  assert.deepEqual(await joined(), { method: 'sendMessage', chat_id: GROUP.id, text: HELLO, link_preview_options: { is_disabled: true } });
  assert.equal(await joined(), null);
  const member = (chat) => send({ update_id: ++n, chat_member: { chat, old_chat_member: { status: 'left' }, new_chat_member: { status: 'member', user: person(8) } } }, env);
  assert.equal(await member(GROUP), null);
  assert.equal((await member({ id: -5, type: 'group' })).text, HELLO);
  const hello = (ms) => send(said(undefined, { chat: GROUP, new_chat_members: [person(7)] }), env, { now: deps.now + ms });
  assert.equal(await hello(599000), null);
  assert.equal((await hello(600000)).text, HELLO);
  assert.equal(await send(said(undefined, { chat: { id: -6, type: 'group' }, new_chat_members: [{ id: 1, is_bot: true }] }), env), null);
});

test('somebody in trouble gets the line, in a group too', async () => {
  const env = world();
  for (const update of [said('some days i want to die', { chat: GROUP }), said('/mood i want to die'), said('/kudos me for wanting to die', { from: person(9) })]) {
    const r = await send(update, env);
    assert.equal(r.text, CRISIS_LINE);
    assert.equal(r.reply_parameters.message_id, update.message.message_id);
  }
});

test('sealing with the real desk key works in webcrypto', async () => {
  const out = await seal({ a: 1 }, READER_KEY);
  assert.ok(Buffer.from(out, 'base64').length > 72);
  assert.deepEqual(open(await seal({ a: 'b' }, readerKey)), { a: 'b' });
});
