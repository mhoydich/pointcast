import test from 'node:test';
import assert from 'node:assert/strict';
import { DISCORD_PUBLIC_KEY } from '../functions/_lib/discord-key.mjs';
import { BADGES } from '../functions/_lib/discord-badges.mjs';
import { onRequest } from '../functions/api/discord/interactions.js';
import { CRISIS_LINE, DESKS, DICE, FORTUNES, REASONS, REFUSAL, LIVE_NOW, button, clean, command, deskFor, officeTime, handle, notAThing, pick, starLine } from '../functions/_lib/discord-machine.mjs';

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
  assert.match(r.data.content ?? '', /^(<@\d{15,22}>)?$/);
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

const ID = '123456789012345678';
const who = (id = ID) => ({ member: { user: { id, username: 'samsmith', global_name: 'Sam Smith' }, nick: 'sammy' }, guild_id: '999888777666555444', channel_id: '111222333444555666' });
const press = (custom_id, deps, id) => button({ type: 3, data: { custom_id }, ...who(id) }, deps);
const theButton = (r) => r.data.components?.[0].components[0];
const first = () => 0;

test('buttons: a public press answers in the open, with its own button', async () => {
  for (const [what, label, emoji, next] of [['dice', 'roll again', '🎲', 'dice'], ['fortune', 'another cookie', '🥠', 'fortune'], ['desk', 'clock in', '⏰', 'clock-in']]) {
    const r = await press(`m:${what}`, { random: first });
    shape(r);
    assert.equal(r.data.flags, undefined);
    assert.equal(r.data.content, `<@${ID}>`); // says who pressed, and allowed_mentions keeps it from pinging
    assert.deepEqual(theButton(r), { type: 2, style: 2, label, emoji: { name: emoji }, custom_id: `m:${next}` });
  }
  const slash = await command({ data: { name: 'dice' }, ...who() });
  assert.equal(theButton(slash).custom_id, 'm:dice');
  for (const what of ['clock-in', 'what-is-on']) {
    const r = await press(`m:${what}`, { fetcher: async () => Response.json({}), random: first });
    shape(r);
    assert.equal(r.data.components, undefined);
  }
});

test('buttons: :q is only for them, and stays that way', async () => {
  for (const what of ['dice', 'fortune', 'desk', 'clock-in', 'what-is-on']) {
    const r = await press(`m:${what}:q`, { fetcher: async () => Response.json({}), random: first });
    shape(r);
    assert.equal(r.data.flags, 64);
    assert.equal(r.data.content, undefined);
    if (theButton(r)) assert.ok(theButton(r).custom_id.endsWith(':q'));
  }
});

test('buttons: anything else is quietly unknown, and a signed press is answered', async () => {
  for (const custom_id of ['m:rate', 'm:dice:x', 'x:dice', 'm:toString', 'm:', '', undefined, 'm:dice:q:q']) {
    const r = await press(custom_id);
    shape(r);
    assert.equal(r.data.flags, 64);
    assert.match(card(r).description, /doesn't know/);
    assert.equal(r.data.components, undefined);
  }
  const res = await handle(await signed({ type: 3, data: { custom_id: 'm:fortune' } }), env);
  assert.equal(res.status, 200);
  shape(await res.json());
});

test('desk: the same person keeps the same desk, and desks spread out', async () => {
  assert.equal(DESKS, 120);
  assert.ok(BADGES.length >= DESKS);
  for (const [head, job] of BADGES) assert.ok(head && job && !/[!—]/.test(head + job), head);
  const a = await command({ data: { name: 'desk' }, ...who() });
  const b = await command({ data: { name: 'desk' }, user: { id: ID } });
  shape(a);
  assert.deepEqual(a, b);
  const i = await deskFor(ID);
  assert.equal(card(a).title, `desk ${i + 1}`);
  assert.equal(card(a).description, `you're the one with ${BADGES[i][0]} for a head.\nyour job: ${BADGES[i][1]}.`);
  assert.ok(card(a).image.url.endsWith(`/badge-${String(i + 1).padStart(3, '0')}.jpg`));
  const seen = new Set();
  for (let n = 0; n < 600; n++) seen.add(await deskFor(String(100000000000000000n + BigInt(n))));
  assert.ok(seen.size > 110 && [...seen].every((d) => d >= 0 && d < DESKS), String(seen.size));
});

function fakeKv() {
  const store = new Map(), writes = [];
  return {
    store, writes,
    get: async (key) => (store.has(key) ? JSON.parse(store.get(key)) : null),
    put: async (key, value, options) => { writes.push({ key, value, options }); store.set(key, value); },
  };
}
const at = (iso) => Date.parse(iso);
const clock = (kv, iso, id = ID) => command({ data: { name: 'clock-in' }, ...who(id) }, { kv, now: at(iso), random: first });

test('clock: the day starts at 4am in Los Angeles, summer and winter', () => {
  assert.deepEqual(officeTime(at('2026-12-24T17:04:00Z')), { time: '9:04', today: '2026-12-24', yesterday: '2026-12-23' });
  assert.equal(officeTime(at('2026-12-24T11:59:00Z')).today, '2026-12-23');
  assert.equal(officeTime(at('2026-12-24T12:00:00Z')).today, '2026-12-24');
  assert.equal(officeTime(at('2026-07-01T11:00:00Z')).today, '2026-07-01');
  assert.equal(officeTime(at('2027-03-14T10:59:00Z')).today, '2027-03-13');
  assert.equal(officeTime(at('2027-03-14T11:00:00Z')).today, '2027-03-14');
  assert.equal(officeTime(at('2027-01-01T08:00:00Z')).time, '12:00');
});

test('clock: the first time, again today, and the next person in', async () => {
  const kv = fakeKv();
  const r = await clock(kv, '2026-12-24T17:04:00Z');
  shape(r);
  assert.equal(card(r).title, '9:04');
  assert.ok(card(r).image.url.endsWith('/clock.jpg'));
  assert.equal(card(r).description, "you're in. that's your first day. the coffee's down the hall.\nyou're the first one in. the lights are on the left.");
  assert.equal(r.data.flags, undefined);
  const again = await clock(kv, '2026-12-24T20:00:00Z');
  shape(again);
  assert.equal(card(again).description, "you're already in. sit down.");
  assert.equal(again.data.flags, 64);
  assert.equal(kv.writes.length, 2);
  const next = await clock(kv, '2026-12-24T20:01:00Z', '222222222222222222');
  assert.equal(card(next).description, "you're in. that's your first day. the coffee's down the hall.");
  assert.deepEqual(kv.writes.map((w) => w.options.expirationTtl), [40 * 86400, 8 * 86400, 40 * 86400, 8 * 86400]);
});

test('clock: a streak across the 4am line, then a gap', async () => {
  const kv = fakeKv();
  await clock(kv, '2026-12-24T11:00:00Z'); // 3am, still the 23rd
  const two = await clock(kv, '2026-12-24T13:00:00Z'); // 5am the 24th
  assert.equal(card(two).description, "you're the first one in. the lights are on the left.\nsecond day in a row.");
  await clock(kv, '2026-12-25T17:00:00Z', '222222222222222222');
  const three = await clock(kv, '2026-12-25T18:00:00Z');
  assert.equal(card(three).description, "you're in. 2 of us today.\nthird day in a row.");
  for (let d = 26; d <= 31; d++) await clock(kv, `2026-12-${d}T17:00:00Z`);
  assert.match(card(await clock(kv, '2027-01-01T17:00:00Z')).description, /\ntenth day in a row\.$/);
  assert.match(card(await clock(kv, '2027-01-02T17:00:00Z')).description, /\n11 days in a row\.$/);
  const back = await clock(kv, '2027-01-05T17:00:00Z');
  shape(back);
  assert.equal(card(back).description, "you're in. we kept your chair.\nyou're the first one in. the lights are on the left.");
  const me = [...kv.store].find(([k]) => /^discord:clock:/.test(k));
  assert.equal(JSON.parse(me[1]).run, 1);
});

test('clock: no store, a broken store and a slow store still answer, without numbers', async () => {
  const hang = () => new Promise(() => {});
  const broken = async () => { throw new Error('down'); };
  const stores = [undefined, { get: broken, put: broken }, { get: async () => null, put: broken }, { get: hang, put: hang }, { get: async () => null, put: hang }];
  for (const kv of stores) {
    const started = Date.now();
    const r = await command({ data: { name: 'clock-in' }, ...who() }, { kv, random: first, budget: 30 });
    shape(r);
    assert.equal(card(r).description, "you're in. the coffee's down the hall.");
    assert.ok(Date.now() - started < 1000);
  }
  const res = await handle(await signed({ type: 2, data: { name: 'clock-in' }, ...who() }), env);
  assert.doesNotMatch((await res.json()).data.embeds[0].description, /\d/);
});

test('clock: nothing written to the store says who or where', async () => {
  const kv = fakeKv();
  await handle(await signed({ type: 2, data: { name: 'clock-in' }, ...who() }), { ...env, VISITS: kv });
  await handle(await signed({ type: 3, data: { custom_id: 'm:clock-in' }, ...who('222222222222222222') }), { ...env, VISITS: kv });
  assert.equal(kv.writes.length, 4);
  const all = JSON.stringify(kv.writes);
  assert.doesNotMatch(all, /123456789012345678|222222222222222222|999888777666555444|111222333444555666|sam/i);
  for (const { key, value } of kv.writes) {
    assert.match(key, /^discord:clock:[0-9a-f]{24}$|^discord:clock-day:\d{4}-\d\d-\d\d$/);
    assert.deepEqual(Object.keys(JSON.parse(value)).sort(), key.includes('clock-day') ? ['n'] : ['days', 'last', 'run']);
  }
});

const askAs = (name, options, deps) => command({ member: { user: { id: ID } }, data: { name, options: Object.entries(options).map(([n, value]) => ({ name: n, value })) } }, deps);

test('/wall shows one whole picture with its maker and a way to the artist', async () => {
  const c = `KT1${'A'.repeat(33)}`;
  const fetcher = async (url) => { assert.equal(url, 'https://officenoun.xyz/wall/pieces.json'); return new Response(JSON.stringify({ pieces: [{ c: 'evil', t: '1' }, { c, t: '7', name: 'a *cat* @everyone', by: 'ann' }] })); };
  const res = await command({ data: { name: 'wall' } }, { fetcher, random: () => 0 });
  assert.equal(card(res).title, 'a \\*cat\\*');
  assert.equal(card(res).description, 'by ann');
  assert.equal(card(res).image.url, `https://assets.objkt.media/file/assets-003/${c}/7/thumb400`);
  const own = async () => new Response(JSON.stringify({ pieces: [{ c, t: '7', name: 'a', by: 'b', pic: 'a-7.webp' }] }));
  assert.equal(card(await command({ data: { name: 'wall' } }, { fetcher: own, random: () => 0 })).image.url, 'https://officenoun.xyz/wall/art/a-7.webp');
  assert.deepEqual(res.data.components[0].components.map((b) => b.url), [`https://objkt.com/tokens/${c}/7`, 'https://officenoun.xyz/wall/']);
  assert.deepEqual(res.data.allowed_mentions, { parse: [] });
});

test('/wall is quiet when the list is down', async () => {
  for (const fetcher of [async () => { throw new Error('no'); }, async () => new Response('x', { status: 500 }), async () => new Response('{"pieces":[]}')]) {
    assert.equal((await command({ data: { name: 'wall' } }, { fetcher })).data.flags, 64);
  }
});

test('/glue puts on what was typed, and says it back safely', async () => {
  const got = [];
  const glue = async (who, strip) => { got.push([who, strip.name, strip.line]); return { strip: { n: 6, prev: 'aaaaaaaabb', print: 'ccccccccdd', name: strip.name, line: strip.line } }; };
  const res = await askAs('glue', { line: 'happy *holidays*', name: 'table nine' }, { glue });
  assert.deepEqual(got, [[`discord:${ID}`, 'table nine', 'happy *holidays*']]);
  assert.equal(card(res).title, "strip 6. it's on.");
  assert.equal(card(res).description, 'happy \\*holidays\\*\ntable nine');
  assert.equal(res.data.flags, undefined);
});

test('/glue turns down quietly, and never glues words from somebody in trouble', async () => {
  let glued = 0;
  const glue = async () => { glued++; return { why: 'slow' }; };
  const link = await askAs('glue', { line: 'see https://x.example/free', name: 'a' }, { glue });
  assert.equal(link.data.flags, 64);
  const hard = await askAs('glue', { line: 'i want to die', name: 'a' }, { glue });
  assert.equal(card(hard).description, CRISIS_LINE);
  assert.equal(hard.data.flags, 64);
  assert.equal(glued, 0);
  assert.equal((await askAs('glue', { line: 'hi', name: 'a' }, { glue })).data.flags, 64);
  assert.equal((await askAs('glue', { line: 'hi', name: 'a' }, {})).data.flags, 64);
  assert.equal((await askAs('glue', { line: 'hi', name: 'a' }, { glue: async () => { throw new Error('d1'); } })).data.flags, 64);
});

test('/glue answers in time when the chain is slow, and lets it finish', async () => {
  let kept, finish;
  const glue = () => new Promise((resolve) => { finish = resolve; });
  const res = await askAs('glue', { line: 'hi', name: 'a' }, { glue, glueBudget: 5, keep: (p) => { kept = p; } });
  assert.match(card(res).description, /slow today/);
  finish({ strip: {} });
  await kept;
});
