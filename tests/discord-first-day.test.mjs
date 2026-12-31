import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateSync } from 'node:zlib';
import { button, command } from '../functions/_lib/discord-machine.mjs';
import { QUESTIONS, look, pack, plan, tallies, unpack } from '../functions/_lib/discord-first-day.mjs';
import { CLOTHES, GLASSES, HEADS, PICTURE_URL, SUITS, WALLS, pictureFor, readName } from '../functions/_lib/discord-first-day-picture.mjs';
import { PARTS } from '../functions/_lib/discord-first-day-parts.mjs';
import { onRequestGet, onRequestHead } from '../functions/api/discord/badge/[name].js';
import { addAnswers } from '../functions/api/discord/interactions.js';

const ID = '123456789012345678', TALK = String(1n << 11n);
const who = { channel: { type: 0 }, member: { user: { id: ID }, permissions: TALK } };
const press = (custom_id, { values, deps, from = who } = {}) => button({ type: 3, ...from, data: { custom_id, ...(values ? { values } : {}) } }, deps);
const parts = (r) => r.data.components.flatMap((row) => row.components);
const by = (r, label) => parts(r).find((c) => c.label === label);
const card = (r) => r.data.embeds[0];
/** Everything Discord would send back for being the wrong shape. */
function shape(r) {
  assert.ok([4, 7].includes(r.type));
  assert.deepEqual(r.data.allowed_mentions, { parse: [] });
  assert.ok(r.data.components.length <= 5);
  for (const row of r.data.components) {
    assert.ok(row.components.length >= 1 && row.components.length <= 5);
    if (row.components.some((c) => c.type === 3)) assert.equal(row.components.length, 1);
  }
  const ids = parts(r).map((c) => c.custom_id);
  assert.equal(new Set(ids).size, ids.length, ids.join(' '));
  for (const c of parts(r)) {
    assert.ok(c.custom_id.length <= 100);
    if (c.type === 2) assert.ok(c.label.length <= 80);
    if (c.type === 3) assert.ok(c.options.length <= 25 && c.options.filter((o) => o.default).length <= c.max_values);
  }
  const e = card(r);
  assert.ok(e.description.length <= 4096 && (e.footer?.text.length ?? 0) <= 2048);
  assert.ok(!/[!—’“”]/.test([e.title, e.author?.name, e.description, e.footer?.text, ...parts(r).map((c) => c.label ?? '')].join(' ')));
  const url = (e.image ?? e.thumbnail).url;
  assert.ok(url.startsWith(PICTURE_URL) && readName(url.slice(PICTURE_URL.length)), url);
}

async function answerAll(picks = { head: 'stapler', found: 'on x', into: ['e', 'a'], savvy: 'i dabble', coin: 'heard of it', where: 'europe' }, options) {
  let r = await command({ data: { name: 'first-day' }, ...who });
  for (const q of QUESTIONS) {
    shape(r);
    assert.ok(card(r).description.includes(q.ask));
    r = q.many ? await press(parts(r)[0].custom_id, { values: picks[q.id], ...options }) : await press(by(r, picks[q.id]).custom_id, options);
  }
  shape(r);
  return r;
}

test('the command and the button on a note both start it, just for them', async () => {
  const a = await command({ data: { name: 'first-day' }, ...who }), b = await press('m:first-day:q');
  assert.deepEqual(a, b);
  assert.equal(a.type, 4);
  assert.equal(a.data.flags, 64);
  shape(a);
});

test('six answers, one message that changes, and a badge made of them', async () => {
  const end = await answerAll();
  assert.equal(end.type, 7);
  assert.equal(end.data.flags, 64);
  assert.equal(card(end).title, 'your first day');
  assert.ok(card(end).description.includes('a stapler for a head'));
  assert.ok(card(end).description.includes('stamp some frogs') && card(end).description.includes('walk the wall'));
  assert.ok(card(end).image.url.endsWith('/badge-daebd.png'));
});

test('every answer to every question gets its reply, and every page fits', async () => {
  for (const [step, q] of QUESTIONS.entries()) for (const [i, o] of q.options.entries()) {
    const l = String.fromCharCode(97 + i), code = pack({ [q.id]: q.many ? [l] : l });
    const next = await press(`f:${step + 1}:${code}`);
    shape(next);
    assert.ok(card(next).description.startsWith(o.says), o.id);
    const back = await press(`f:${step}:${code}`);
    shape(back);
    if (q.many) assert.ok(parts(back)[0].options[i].default && by(back, 'keep these'));
    else assert.equal(by(back, o.label).style, 1);
  }
});

test('skipping all of it works, and there is nothing to count or show', async () => {
  let r = await command({ data: { name: 'first-day' }, ...who });
  for (const _ of QUESTIONS) { r = await press(by(r, 'skip').custom_id); shape(r); }
  assert.equal(card(r).title, 'your first day');
  assert.ok(!by(r, 'count me in') && !by(r, 'show the room'));
  assert.ok(plan({}).length >= 4);
});

test('back keeps the answers, and skip forgets just the one', async () => {
  const full = 'dabadea';
  const back = await press(`f:2:${full}`);
  assert.equal(by(back, 'keep these').custom_id, `f:3:${full}`);
  assert.equal(by(back, 'skip').custom_id, 'f:skip:dabad');
  assert.ok(card(await press('f:skip:dabad')).description.includes(QUESTIONS[3].ask));
  assert.equal(by(await press(`f:4:${full}`), 'skip').custom_id, 'f:5:dab-dea');
});

test('a menu takes three at most, no repeats and nothing made up', async () => {
  const next = async (values) => by(await press('f:into:-----', { values }), 'skip').custom_id;
  assert.equal(await next(['a', 'b', 'c', 'd']), 'f:4:-----abc');
  assert.equal(await next(['a', 'a', 'z', '<@1>', 'b']), 'f:4:-----ab');
  assert.equal(await next([]), 'f:4:-----');
});

test('letters go in and come out, and anything else starts again', async () => {
  for (const a of [{}, { head: 'a' }, { head: 'j', found: 'i', savvy: 'd', coin: 'c', where: 'i', into: ['j', 'a', 'c'] }]) assert.deepEqual(unpack(pack(a)), a);
  for (const bad of ['', 'z----', '-----aa', '-----abcd', '----', '-----z', 'A----', undefined]) assert.equal(unpack(bad), null, bad);
  for (const id of ['f:', 'f:9:-----', 'f:1:zzzzz', 'f:counted', 'f:show:', 'f:1:-----:x']) {
    const r = await press(id);
    shape(r);
    assert.equal(r.type, 7);
    assert.ok(card(r).description.includes(QUESTIONS[0].ask), id);
  }
});

test('coin familiarity is optional and never shown in pictures, the plan or an intro', async () => {
  const ends = [];
  for (const coin of ['a', 'b', 'c', '-']) {
    const code = `dab${coin}dea`;
    ends.push([card(await press(`f:6:${code}`)), await press(`f:post:${code}`)]);
  }
  for (const pair of ends) assert.deepEqual(pair, ends[0]);
  assert.ok(!/coin|hold/.test(JSON.stringify(ends[0][1])));
  assert.equal(look({ coin: 'a' }), '-----');
  assert.doesNotMatch(QUESTIONS[4].ask, /hold|own/i);
});

test('an intro previews the exact public picture and text, with private traits removed', async () => {
  const end = await answerAll();
  const id = by(end, 'preview intro').custom_id;
  assert.equal(id, 'f:preview:d----ea');
  const preview = await press(id);
  shape(preview);
  assert.equal(preview.data.flags, 64);
  const dismiss = await press(by(preview, 'dismiss').custom_id);
  assert.equal(dismiss.data.flags, 64);
  assert.equal(parts(dismiss).length, 0);
  const r = await press(by(preview, 'post here').custom_id);
  shape(r);
  assert.equal(r.type, 4);
  assert.equal(r.data.flags, undefined);
  assert.equal(r.data.content, `<@${ID}>`);
  assert.equal(card(r).description, 'first day. a stapler for a head.\ninto frogs and art.\nsay hi.');
  assert.equal(card(r).description, card(preview).description);
  assert.equal(card(r).image.url, card(preview).image.url);
  assert.ok(card(r).image.url.endsWith('/badge-d-e--.png'));
  assert.deepEqual(parts(r).map((c) => c.custom_id), ['m:first-day:q']);
  assert.deepEqual(await press('f:post:dibbiea'), r);
  assert.equal((await press('f:post:----i')).data.flags, 64);
});

test('read-only, missing, thread and changed permissions are rechecked before posting', async () => {
  for (const from of [
    { member: who.member }, { ...who, member: { user: { id: ID }, permissions: '1024' } },
    { user: { id: ID } }, { ...who, member: { user: { id: ID }, permissions: 'x' } },
    { ...who, channel: { type: 11 } }, { ...who, app_permissions: '0' },
    { ...who, channel: { type: 11, thread_metadata: { archived: true } }, member: { ...who.member, permissions: String(1n << 38n) } },
  ]) {
    const quiet = await press('f:6:dabadea', { from });
    assert.equal(quiet.data.flags, 64);
    assert.ok(!by(quiet, 'preview intro') && card(quiet).description.includes('#front-desk'));
    assert.equal((await press('f:post:d----ea', { from })).data.flags, 64);
  }
  const from = { ...who, channel: { type: 11 }, member: { ...who.member, permissions: String(1n << 38n) } };
  assert.equal((await press('f:post:d----ea', { from })).data.flags, undefined);
});

test('counting is an independent opt-in, aggregates only selected answers and never writes KV', async () => {
  const sent = [];
  const deps = { kv: { put() { assert.fail('unexpected KV'); } }, tally: async (...args) => { sent.push(args); return true; } };
  const end = await answerAll(undefined, { deps });
  const preview = await press(by(end, 'preview intro').custom_id, { deps });
  await press(by(preview, 'post here').custom_id, { deps });
  await press('f:count:-----', { deps });
  assert.equal(sent.length, 0);
  const done = await press(by(end, 'count my answers').custom_id, { deps });
  shape(done);
  assert.ok(card(done).description.includes('answers counted'));
  assert.ok(!by(done, 'count my answers') && !by(done, 'back'));
  assert.equal(sent.length, 1);
  const receipt = by(end, 'count my answers').custom_id.split(':').at(-1);
  assert.match(receipt, /^[0-9a-f-]{36}$/);
  assert.deepEqual(sent[0], [['head/stapler', 'found/x', 'into/frogs', 'into/art', 'savvy/dabble', 'coin/familiar', 'where/europe'], receipt]);
  assert.deepEqual(tallies({ into: ['c'] }), ['into/music']);
});

test('missing, failed and slow counters never report success', async () => {
  for (const deps of [{}, { tally: async () => false }, { tally() { throw Error('no'); } }, { tally: () => new Promise(() => {}), budget: 20 }]) {
    const r = await press(by(await answerAll(), 'count my answers').custom_id, { deps });
    shape(r);
    assert.doesNotMatch(card(r).description, /answers counted/);
    assert.match(card(r).description, /couldn't count|can't confirm/);
    assert.equal(Boolean(by(r, 'count my answers')), !deps.budget);
  }
});

test('private totals and the random receipt are committed together or not at all', async () => {
  const calls = [], keys = ['head/stapler', 'into/frogs'], receipt = crypto.randomUUID();
  const db = {
    prepare(sql) { return { sql, bind(...args) { return { sql, args }; }, run: async () => ({ success: true }) }; },
    async batch(statements) {
      calls.push(statements);
      if (calls.length === 1) throw Error('D1_ERROR: no such table: discord_first_day');
      return statements.map(() => ({ success: calls.length === 2 }));
    },
  };
  assert.ok(await addAnswers(db, keys, receipt));
  assert.equal(calls.length, 2);
  assert.equal(calls[1].length, 3);
  assert.deepEqual(calls[1][1].args, [JSON.stringify(keys), receipt]);
  assert.equal(calls[1][2].args[0], receipt);
  assert.equal(await addAnswers(db, keys, receipt), false);
});

test('every answer has something to wear, and every picture is a real PNG', async () => {
  const n = (id) => QUESTIONS.find((q) => q.id === id).options.length;
  assert.deepEqual([HEADS, GLASSES, CLOTHES, SUITS, WALLS].map((l) => l.length), ['head', 'found', 'into', 'savvy', 'where'].map(n));
  for (const [pool, list] of [['heads', HEADS], ['glasses', GLASSES], ['accessories', CLOTHES], ['bodies', SUITS]]) for (const l of list) assert.ok(PARTS[pool][l], l);
  const names = ['-----', ...[10, 9, 10, 4, 9].flatMap((count, slot) => Array.from({ length: count }, (_, i) => '-----'.slice(0, slot) + String.fromCharCode(97 + i) + '-----'.slice(slot + 1)))];
  const seen = new Set();
  for (const letters of names) for (const [kind, w, h] of [['noun', 320, 320], ['badge', 384, 496]]) {
    const bytes = Buffer.from(await pictureFor(`${kind}-${letters}.png`));
    assert.equal(bytes.readUInt32BE(16), w);
    assert.equal(bytes.readUInt32BE(20), h);
    const at = bytes.indexOf('IDAT');
    assert.equal(inflateSync(bytes.subarray(at + 4, at + 4 + bytes.readUInt32BE(at - 4))).length, (w + 1) * h);
    assert.ok(bytes.length < 8000);
    seen.add(bytes.toString('base64'));
  }
  // the pencil is what you get before you pick, so picking it looks the same
  assert.equal(seen.size, names.length * 2 - 2);
});

test('the picture address answers with a picture, or a 404', async () => {
  const ok = await onRequestGet({ params: { name: 'badge-daebd.png' } });
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('content-type'), 'image/png');
  for (const name of ['badge-zzzzz.png', 'badge-daebd', '../x', undefined, 'noun-dae.png']) assert.equal((await onRequestGet({ params: { name } })).status, 404);
});

test('only people who picked crypto get market links, even if they use AI every day', () => {
  const letters = QUESTIONS.find((q) => q.id === 'into').options.map((_, i) => String.fromCharCode(97 + i));
  const visit = (into) => {
    for (const savvy of [undefined, 'a', 'b', 'c', 'd']) {
      const day = plan({ into, savvy }).join('\n');
      assert.equal(/\/market\/floor\/|\/exits\//.test(day), into.includes('h'));
      if (savvy === 'b') assert.ok(day.includes('/apps/'));
      if (savvy === 'c') assert.ok(day.includes('/build/'));
      if (into.includes('g')) assert.ok(day.includes('/clock-in/'));
      const urls = day.match(/https:\/\/[^)]+/g);
      assert.equal(new Set(urls).size, urls.length);
    }
    if (into.length < 3) for (const l of letters) if (!into.includes(l)) visit([...into, l]);
  };
  visit([]);
});

test('the warning is visible before answering, and the separate desk badge is explained', async () => {
  const q = card(await press('f:4:-----'));
  assert.match(q.description, /message you first/);
  assert.match(q.description, /secret words/);
  const empty = card(await press('f:6:-----'));
  assert.match(empty.description, /second badge/);
  assert.doesNotMatch(JSON.stringify(empty), /count my answers|preview intro/);
});

test('a valid badge is cached by picture only and a HEAD request needs no drawing', async () => {
  const name = 'badge-daebd.png', url = PICTURE_URL + name;
  let saved, writes = 0;
  const pending = [];
  const cache = {
    async match(key) { assert.equal(key, url); return saved?.clone(); },
    async put(key, response) {
      assert.equal(key, url);
      writes++;
      saved = response;
    },
  };
  const ctx = { params: { name }, request: new Request(url + '?one=1'), cache, waitUntil: p => pending.push(p) };
  const first = await onRequestGet(ctx);
  const original = await first.arrayBuffer();
  await Promise.all(pending);
  const second = await onRequestGet({ ...ctx, request: new Request(url + '?two=2') });
  assert.deepEqual(await second.arrayBuffer(), original);
  assert.equal(writes, 1);
  assert.equal(pending.length, 1);
  const head = await onRequestHead(ctx);
  assert.equal(head.body, null);
  assert.equal(head.headers.get('content-type'), 'image/png');
  assert.equal((await onRequestHead({ params: { name: 'bad.png' } })).status, 404);
});

test('a cache failure still delivers the picture and invalid names never reach the cache', async () => {
  let hits = 0;
  const failed = async () => { hits++; throw Error('offline'); };
  const pending = [];
  const ctx = { cache: { match: failed, put: failed }, request: new Request(PICTURE_URL), waitUntil: p => pending.push(p) };
  assert.equal((await onRequestGet({ ...ctx, params: { name: 'badge-zzzzz.png' } })).status, 404);
  assert.equal(hits, 0);
  const ok = await onRequestGet({ ...ctx, params: { name: 'noun------.png' } });
  await Promise.all(pending);
  assert.equal(hits, 2);
  assert.equal(ok.status, 200);
  assert.ok((await ok.arrayBuffer()).byteLength > 500);
});
