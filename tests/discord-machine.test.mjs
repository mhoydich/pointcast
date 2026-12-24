import test from 'node:test';
import assert from 'node:assert/strict';
import { DISCORD_PUBLIC_KEY } from '../functions/_lib/discord-key.mjs';
import { onRequest } from '../functions/api/discord/interactions.js';
import { CRISIS_LINE, DICE, FORTUNES, REASONS, REFUSAL, LIVE_NOW, clean, command, handle, notAThing, pick, starLine } from '../functions/_lib/discord-machine.mjs';

const hex = (buf) => Buffer.from(buf).toString('hex');
const keys = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
const env = { DISCORD_PUBLIC_KEY: hex(await crypto.subtle.exportKey('raw', keys.publicKey)) };

async function signed(body, { tamper, timestamp = '1800000000' } = {}) {
  const raw = typeof body === 'string' ? body : JSON.stringify(body);
  const sig = await crypto.subtle.sign({ name: 'Ed25519' }, keys.privateKey, new TextEncoder().encode(timestamp + raw));
  return new Request('https://pointcast.xyz/api/discord/interactions', {
    method: 'POST', body: tamper ?? raw,
    headers: { 'x-signature-ed25519': hex(sig), 'x-signature-timestamp': timestamp },
  });
}
const ask = (name, options = {}, deps) => command({ type: 2, data: { name, options: Object.entries(options).map(([n, value]) => ({ name: n, value })) } }, deps);
const card = (r) => r.data.embeds[0];
const shape = (r) => {
  assert.equal(r.type, 4);
  assert.deepEqual(r.data.allowed_mentions, { parse: [] });
  assert.equal(r.data.content, undefined);
  assert.equal(r.data.embeds.length, 1);
  assert.match(card(r).image.url, /^https:\/\/officenoun\.xyz\/machine\/[\w-]+\.jpg$/);
  assert.ok(card(r).title.length <= 256 && card(r).description.length <= 4096);
  assert.ok(!/[!—]/.test(card(r).title + card(r).description.replace(/…/g, '')));
};

test('a good signature gets a pong', async () => {
  const res = await onRequest({ request: await signed({ type: 1 }), env });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { type: 1 });
});

test('anything else is refused with 401', async () => {
  const bad = [
    await signed({ type: 1 }, { tamper: '{"type":2}' }),
    new Request('https://x.test/', { method: 'POST', body: '{"type":1}' }),
    new Request('https://x.test/', { method: 'POST', body: '{"type":1}', headers: { 'x-signature-ed25519': 'zz', 'x-signature-timestamp': '1' } }),
    new Request('https://x.test/', { method: 'POST', body: '{"type":1}', headers: { 'x-signature-ed25519': 'ab'.repeat(64), 'x-signature-timestamp': '1' } }),
  ];
  for (const request of bad) assert.equal((await handle(request, env)).status, 401);
  assert.equal((await handle(await signed({ type: 1 }), {}, { publicKey: '' })).status, 401);
  assert.equal((await handle(new Request('https://x.test/'), env)).status, 405);
});

test('the key comes from the environment, or else from the file', async () => {
  assert.match(DISCORD_PUBLIC_KEY, /^([0-9a-f]{64})?$/);
  const status = async (e, publicKey) => (await handle(await signed({ type: 1 }), e, { publicKey })).status;
  assert.equal(await status(env, ''), 200);
  assert.equal(await status({}, env.DISCORD_PUBLIC_KEY), 200);
  assert.equal(await status({ DISCORD_PUBLIC_KEY: '' }, env.DISCORD_PUBLIC_KEY), 200);
  assert.equal(await status({}, ''), 401);
  assert.equal(await status({ DISCORD_PUBLIC_KEY: 'ab'.repeat(32) }, env.DISCORD_PUBLIC_KEY), 401);
});

test('a signed command is answered', async () => {
  const res = await handle(await signed({ type: 2, data: { name: 'fortune' } }), env);
  shape(await res.json());
});

test('dice: every pair has words and a matching picture', async () => {
  assert.equal(Object.keys(DICE).length, 21);
  for (const [a, b] of [[0, 0], [5, 2], [5, 5]]) {
    const rolls = [a, b];
    const r = await ask('dice', {}, { random: () => rolls.shift() });
    shape(r);
    const [x, y] = [a + 1, b + 1].sort();
    assert.ok(card(r).image.url.endsWith(`/dice-${x}-${y}.jpg`));
    assert.equal(card(r).description, DICE[`${x}-${y}`]);
  }
});

test('pick stays in range and throws away the lean', () => {
  const draws = [0xffffffff, 7];
  assert.equal(pick(6, (a) => { a[0] = draws.shift(); }), 1);
  for (let i = 0; i < 500; i++) assert.ok(pick(6) >= 0 && pick(6) < 6);
});

test('fortune: at least 30, short, and each matches its picture', async () => {
  assert.ok(FORTUNES.length >= 30);
  assert.equal(new Set(FORTUNES).size, FORTUNES.length);
  for (const f of FORTUNES) assert.ok(f.length <= 60 && f === f.toLowerCase() && !/money|rich|love|health|die|death|luck/.test(f), f);
  const r = await ask('fortune', {}, { random: () => 4 });
  shape(r);
  assert.equal(card(r).description, FORTUNES[4]);
  assert.ok(card(r).image.url.endsWith('/fortune-05.jpg'));
});

test('rate: one to five stars in halves, with a reason', async () => {
  assert.ok(REASONS.length >= 24);
  assert.equal(starLine(7), '★★★½☆');
  for (const roll of [0, 8]) {
    const r = await ask('rate', { thing: 'the office chair' }, { random: (n) => (n === 9 ? roll : 0) });
    shape(r);
    assert.ok(card(r).title.endsWith(`${(roll + 2) / 2} of 5`));
    assert.equal(card(r).description, `the office chair\n${REASONS[0]}`);
  }
});

test('rate: people and coins are politely refused', async () => {
  for (const thing of ['me', 'my boss', 'John Smith', 'mike', 'elon musk', '<@123456789012345678>', '@sam', 'dr. jones', 'the new intern', 'bitcoin', 'a memecoin', '$OFFICENOUN', 'office noun', 'the sol token', '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu']) {
    assert.ok(notAThing(thing), thing);
    const r = await ask('rate', { thing });
    shape(r);
    assert.equal(card(r).description, REFUSAL);
  }
  for (const thing of ['a chair', "my boss's chair", "sam's mug", 'man cave', 'the stapler', 'soup', 'a grilled cheese']) assert.ok(!notAThing(thing), thing);
});

test('nothing anybody types can ping, link or format', async () => {
  const nasty = '@everyone @here <@123456789012345678> <@!1234567890> <@&99999> <#5555> @\u200beveryone ＠here [free](https://bad.example/x) discord.gg/abc evil.com/login **bold** \u202e';
  for (const [name, options] of [['kudos', { who: nasty, what: nasty }], ['mood', { how: nasty }], ['rate', { thing: 'lamp ' + nasty.replace(/<@[^>]*>|@/g, '') }]]) {
    const r = await ask(name, options);
    shape(r);
    const said = card(r).title + card(r).description;
    assert.ok(!/@|<@|<#|https?:|discord\.gg|evil\.com|\u202e|\u200b/.test(said), said);
    assert.ok(!/(^|[^\\])(\*\*|\[|\]\()/.test(said), said);
  }
});

test('lengths are capped', async () => {
  assert.equal([...clean('a'.repeat(5000), 80)].length, 80);
  assert.ok(card(await ask('kudos', { who: 'x'.repeat(5000), what: 'y'.repeat(5000) })).description.length < 320);
  assert.ok(card(await ask('mood', { how: 'z'.repeat(5000) })).description.length < 200);
  assert.ok(card(await ask('rate', { thing: 'q'.repeat(5000) })).description.length < 180);
});

test('kudos and mood', async () => {
  const k = await ask('kudos', { who: 'Sam', what: 'fixing the door' });
  shape(k);
  assert.match(card(k).description, /to Sam, for fixing the door/);
  const m = await ask('mood', { how: 'Tired' });
  shape(m);
  assert.match(card(m).description, /couch/);
  assert.doesNotMatch(card(await ask('mood', { how: 'not great' }, { random: () => 0 })).description, /disturb/);
  const hard = await ask('mood', { how: 'i want to die' });
  shape(hard);
  assert.equal(card(hard).description, CRISIS_LINE);
  assert.equal(hard.data.flags, 64);
});

test('what-is-on reads the channel', async () => {
  const r = await ask('what-is-on', {}, {
    fetcher: async (url, init) => {
      assert.equal(url, LIVE_NOW);
      assert.ok(init.signal);
      return Response.json({ title: 'the last train home: Seoul', now: { line: "that's me." }, guide: [{ at: '2020-01-01T00:00:00Z', title: 'old' }, { at: '2999-01-01T00:00:00Z', local: '12:12 am', title: '@everyone <@1234567>' }] });
    },
  });
  shape(r);
  assert.match(card(r).description, /on now: the last train home\\: seoul/);
  assert.doesNotMatch(card(r).description, /@|old/);
});

test('what-is-on fails softly', async () => {
  for (const fetcher of [async () => { throw new Error('down'); }, async () => new Response('no', { status: 503 }), async () => new Response('<html>'), async () => Response.json({})]) {
    const r = await ask('what-is-on', {}, { fetcher });
    shape(r);
    assert.match(card(r).description, /isn't answering.*officenoun\.xyz\/live/);
  }
});
