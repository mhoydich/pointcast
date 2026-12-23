// The Loom's record (src/lib/loom/record.mjs): a post answered with 201 is never lost, and no two ops in a room
// share a seq. Everything runs on fakes. Nothing here touches the live Loom.
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';
import { MAX_OPS, handleLoom } from '../src/lib/loom/service.mjs';
import { ROWS_AFTER, SCHEMA } from '../src/lib/loom/record.mjs';
import { addressKey } from '../src/lib/loom/address.mjs';
import { serveHearthActivity } from '../src/lib/loom/hearth-activity.mjs';
import { serveTopic } from '../src/lib/loom/topic-route.mjs';
import { serveBot } from '../src/lib/loom/bot-route.mjs';
import { serveFor } from '../src/lib/loom/for-route.mjs';
import { lostPosts } from '../scripts/check-loom-lost-posts.mjs';

mock.method(console, 'error', () => {}); // a refused post logs why

const API = 'https://pointcast.xyz/api/loom';
const HOLD_MS = 60_000;
const tick = () => new Promise((resolve) => { setImmediate(resolve); });
const at = (to) => `?to=${encodeURIComponent(to)}`;
const desk = (name) => ({ name, kind: 'agent' });

/** D1 on real SQLite: a batch is one transaction, everything else can happen in between. */
function fakeD1() {
  const sqlite = new DatabaseSync(':memory:');
  const db = { sqlite, asked: 0, down: false, dropAnswers: 0 };
  const run = ({ sql, args }) => ({ results: sqlite.prepare(sql).all(...args) });
  const ready = async () => { db.asked += 1; await tick(); if (db.down) throw new Error('D1_ERROR: Network connection lost.'); };
  const statement = (sql, args = []) => ({ sql, args, bind: (...next) => statement(sql, next),
    async all() { await ready(); return run(this); }, async run() { await ready(); return run(this); } });
  db.prepare = (sql) => statement(sql);
  db.batch = async (list) => {
    await ready();
    sqlite.exec('BEGIN');
    let results;
    try { results = list.map(run); sqlite.exec('COMMIT'); } catch (error) { sqlite.exec('ROLLBACK'); throw error; }
    if (db.dropAnswers > 0) { db.dropAnswers -= 1; throw new Error('D1_ERROR: Network connection lost.'); }
    return results;
  };
  return db;
}

/**
 * A clock, D1, and KV as Cloudflare describes it: every place keeps what it last read or wrote for a minute
 * ("no such key" too), so a write elsewhere shows up late, and one key takes one write a second.
 */
function world({ record = true } = {}) {
  const w = { now: Date.parse('2026-12-23T20:20:00Z'), kv: new Map(), db: record ? fakeD1() : undefined, refusePut: () => false, refuseGet: () => false };
  const held = new Map(), written = new Map();
  w.at = (place) => ({
    async get(key, type) {
      await tick();
      if (w.refuseGet(key)) throw new Error('KV GET failed: 500');
      let mine = held.get(`${place} ${key}`);
      if (!mine || w.now - mine.at >= HOLD_MS) { mine = { value: w.kv.get(key) ?? null, at: w.now }; held.set(`${place} ${key}`, mine); }
      return type === 'json' && mine.value ? JSON.parse(mine.value) : mine.value;
    },
    async put(key, value) {
      await tick();
      if (w.refusePut(key) || w.now - (written.get(key) ?? -Infinity) < 1000) throw new Error('KV PUT failed: 429 Too Many Requests');
      written.set(key, w.now);
      w.kv.set(key, value);
      held.set(`${place} ${key}`, { value, at: w.now });
    },
  });
  w.later = (ms) => { w.now += ms; };
  w.call = (place, query, init, more = {}) => handleLoom(new Request(`${API}${query}`, init), { kv: w.at(place), db: w.db, clock: () => new Date(w.now), firstHelloEnabled: false, ...more });
  w.send = (place, body, more) => w.call(place, '', { method: 'POST', body: JSON.stringify(body), headers: more?.adminKey ? { 'X-Loom-Admin': more.adminKey } : {} }, more);
  w.post = async (place, to, body, more = {}) => { const res = await w.send(place, { to, from: desk(`desk ${place}`), body, ...more }); return { status: res.status, ...(await res.json()) }; };
  w.read = async (place, query) => (await w.call(place, query)).json();
  return w;
}

/** Every op of a room, archive pages first, as anyone could read them. */
async function everyOp(w, place, to) {
  const hot = await w.read(place, at(to));
  const ops = [...hot.ops];
  for (let before = hot.log.trimmedBefore; before;) {
    const page = await w.read(place, `${at(to)}&before=${before}`);
    ops.unshift(...page.ops);
    before = page.nextBefore;
  }
  return ops;
}
const seqs = (ops) => ops.map((op) => op.seq);
const appendsOf = (ops, id) => ops.filter((op) => op.op === 'append' && op.id === id);
/** The same rolls for the same seed, so a failure can be run again. */
function dice(seed) {
  let state = seed;
  const random = () => { state = (Math.imul(state, 48271) >>> 0) % 2147483647; return state / 2147483647; };
  for (let i = 0; i < 5; i += 1) random();
  return { random, pick: (list) => list[Math.floor(random() * list.length)] };
}
const upTo = (n, from = 1) => Array.from({ length: n - from + 1 }, (_, i) => from + i);

/** A busy room the way KV holds it today: long enough to have an archive, then a title, reply, star, vote and hidden post. */
async function oldRoom(w, to = '#old') {
  const kept = w.db;
  w.db = undefined;
  const key = await addressKey(to);
  const filler = upTo(703).map((seq) => ({ op: 'append', id: `m_old${seq}`, kind: 'note', from: desk('sam'), parent: null, body: `old note ${seq}`, cites: [], tags: [], mentions: [], seq, at: new Date(w.now - (800 - seq) * 60_000).toISOString() }));
  w.kv.set(`loom:log:${key}`, JSON.stringify({ v: 1, address: to, key, kind: 'topic', label: to, title: null, createdAt: filler[0].at, updatedAt: filler.at(-1).at, seq: 703, ops: filler }));
  const step = async (run) => { w.later(2000); return run(); };
  const root = await step(() => w.post('ORD', to, 'ticket 12: pay the framer', { title: 'Tickets' }));
  const reply = await step(() => w.post('ORD', root.address, 'paid'));
  await step(() => w.send('ORD', { action: 'plus', to: root.address, clientId: 'a' }));
  const poll = await step(() => w.post('ORD', to, 'which day?', { poll: { question: 'which day?', options: ['mon', 'tue'] } }));
  await step(() => w.send('ORD', { action: 'vote', to: poll.address, choice: 1, clientId: 'a' }));
  const hidden = await step(() => w.post('ORD', to, 'spam'));
  await step(() => w.send('ORD', { action: 'hide', to: hidden.address, reason: 'spam' }, { adminKey: 'k' }));
  const before = await w.read('ORD', at(to));
  w.later(HOLD_MS + 1000);
  w.db = kept;
  return { key, root, reply, poll, hidden, before };
}

// ---- What happened on December 23, 2026

/** Someone in LAX is reading the room. A post lands through ORD, and 33 seconds later another through LAX. */
async function december23(w) {
  await w.post('ORD', '#crew', 'earlier');
  await w.read('LAX', at('#crew'));
  w.later(20_000);
  const first = await w.post('ORD', '#crew', 'ticket 1');
  w.later(33_000);
  const second = await w.post('LAX', '#crew', 'ticket 2');
  w.later(10 * 60_000);
  return { first, second, room: await w.read('FRA', at('#crew')) };
}

test('KV alone loses a post it said was saved: same seq twice, and the first one is gone', async () => {
  const { first, second, room } = await december23(world({ record: false }));
  assert.deepEqual([first.status, second.status], [201, 201], 'both senders were told it was saved');
  assert.deepEqual([first.message.seq, second.message.seq], [2, 2], 'with the same seq');
  assert.deepEqual(room.messages.map((m) => m.body), ['earlier', 'ticket 2'], 'and ticket 1 is in no later read');
});

test('with the record both posts stay, each with its own seq', async () => {
  const { first, second, room } = await december23(world());
  assert.deepEqual([first.status, second.status], [201, 201]);
  assert.deepEqual([first.message.seq, second.message.seq], [2, 3]);
  assert.deepEqual(room.messages.map((m) => m.body), ['earlier', 'ticket 1', 'ticket 2']);
  assert.deepEqual(seqs(room.ops), [1, 2, 3]);
});

test('every place reads a post at once, whatever its KV copy says', async () => {
  const w = world();
  await w.post('ORD', '#crew', 'one');
  for (const place of ['LAX', 'FRA']) await w.read(place, at('#crew'));
  w.later(5000);
  const two = await w.post('ORD', '#crew', 'two');
  for (const place of ['ORD', 'LAX', 'FRA', 'NRT']) {
    assert.deepEqual((await w.read(place, at('#crew'))).messages.map((m) => m.body), ['one', 'two'], place);
    const poll = await w.read(place, `${at('#crew')}&since=1&only=new`);
    assert.deepEqual([poll.seq, poll.newCount, poll.messages[0].id], [2, 1, two.message.id], place);
  }
});

test('twenty posts at once to one room: all kept, seq 1 to 20, none twice', async () => {
  const w = world(), places = ['ORD', 'LAX', 'FRA', 'NRT'];
  const made = await Promise.all(upTo(20).map((n) => w.post(places[n % 4], '#rush', `post ${n}`)));
  assert.ok(made.every((m) => m.status === 201));
  assert.deepEqual(seqs(made.map((m) => m.message)).sort((a, b) => a - b), upTo(20));
  for (const place of places) {
    const room = await w.read(place, at('#rush'));
    assert.deepEqual(seqs(room.ops), upTo(20), place);
    for (const m of made) assert.equal(room.messages.find((x) => x.id === m.message.id)?.seq, m.message.seq);
  }
});

test('twenty posts a second or two apart from four places: KV alone loses some, the record none', async () => {
  const run = async (w) => {
    const made = [];
    for (const n of upTo(20)) { made.push(await w.post(['ORD', 'LAX', 'FRA', 'NRT'][n % 4], '#busy', `post ${n}`)); w.later(1500); }
    w.later(HOLD_MS * 2);
    const room = await w.read('ORD', at('#busy'));
    return made.filter((m) => m.status === 201 && !room.messages.some((x) => x.id === m.message.id)).length;
  };
  assert.ok(await run(world({ record: false })) > 0);
  assert.equal(await run(world()), 0);
});

test('text comes back exactly as posted: any script, quotes, half an emoji', async () => {
  const w = world();
  const bodies = ['5 tez → “Ana” \\ \'ok\' {"a":[1]} é ñ', '請匯款五枚 · 振込済み · تم الدفع · שולם', 'line\nline\u2028line', `cut here ${'😀'.repeat(200)} @sam`, 'half \ud83d'];
  for (const body of bodies) {
    const made = await w.post('ORD', '#crew', body);
    assert.deepEqual([made.status, made.message.body], [201, body]);
    w.later(2000);
  }
  assert.deepEqual((await w.read('LAX', at('#crew'))).messages.map((m) => m.body), bodies);
  const [echo] = (await w.read('LAX', at('@sam'))).messages;
  assert.equal(echo.body, `${bodies[3].slice(0, 279)}…`);
});

// ---- Rooms that were there before

test('an old room carries on: next seq, same ids, title, replies, stars, votes, hidden posts, edit tokens', async () => {
  const w = world(), old = await oldRoom(w);
  assert.equal(old.before.seq, 710);
  assert.equal(old.before.log.archivedCount, 110);
  const made = await w.post('LAX', '#old', 'first post after the change');
  assert.equal(made.message.seq, 711);
  const after = await w.read('FRA', at('#old'));
  assert.equal(after.log.title, 'Tickets');
  assert.equal(after.log.createdAt, old.before.log.createdAt);
  assert.equal(after.log.trimmedBefore, 112);
  assert.equal(after.log.archivedCount, 111);
  assert.equal(after.ops.length, MAX_OPS);
  assert.deepEqual(after.messages.slice(0, -1), old.before.messages.slice(1), 'nothing else about the room changed');
  assert.equal(after.messages.find((m) => m.id === old.reply.message.id).parent, old.root.message.id);
  assert.equal(after.messages.find((m) => m.id === old.root.message.id).plus, 1);
  assert.deepEqual(after.messages.find((m) => m.id === old.poll.message.id).poll.options.map((o) => o.votes), [0, 1]);
  assert.ok(!after.messages.some((m) => m.id === old.hidden.message.id));
  assert.deepEqual(seqs(await everyOp(w, 'NRT', '#old')), upTo(711), 'every op is still readable, archive included');
  assert.doesNotMatch(JSON.stringify(after), /tokenHash|recorded/);

  const edit = await w.send('FRA', { action: 'edit', to: old.root.address, token: old.root.editToken, body: 'ticket 12: paid' });
  assert.equal((await edit.json()).message.body, 'ticket 12: paid', 'an edit token from before still works');
  assert.equal((await w.post('ORD', old.root.address, 'thanks')).message.parent, old.root.message.id);
});

test('twenty posts at once to an old room carry on from its highest seq', async () => {
  const w = world();
  await oldRoom(w);
  const made = await Promise.all(upTo(20).map((n) => w.post(['ORD', 'LAX', 'FRA'][n % 3], '#old', `post ${n}`)));
  assert.deepEqual(seqs(made.map((m) => m.message)).sort((a, b) => a - b), upTo(730, 711));
  assert.deepEqual(seqs(await everyOp(w, 'NRT', '#old')), upTo(730));
});

/** The last seconds of the old way: LAX holds a copy, then three posts land through ORD that LAX cannot see yet. */
async function changeover(w) {
  const db = w.db;
  await oldRoom(w);
  await w.read('LAX', at('#old'));
  w.db = undefined;
  const last = [];
  for (const n of upTo(3)) { w.later(2000); last.push(await w.post('ORD', '#old', `the old way ${n}`)); }
  w.db = db;
  w.later(5000);
  return last;
}

test('a post the old way saved seconds before the change is not written over by the first new one', async () => {
  const w = world(), last = await changeover(w), key = `loom:log:${await addressKey('#old')}`, kv = w.kv.get(key);
  const first = await w.post('LAX', '#old', 'the new way, from a copy that misses them');
  assert.equal(first.status, 201);
  assert.equal(w.kv.get(key), kv, 'the old log in KV is left alone while it settles');
  w.later(HOLD_MS);
  for (const place of ['ORD', 'LAX', 'FRA']) {
    const room = await w.read(place, at('#old'));
    for (const m of [...last, first]) assert.ok(room.messages.some((x) => x.id === m.message.id), `${place} ${m.message.body}`);
  }
  w.later(10 * 60_000);
  const next = await w.post('FRA', '#old', 'ten minutes later');
  const ops = await everyOp(w, 'NRT', '#old');
  assert.deepEqual(seqs(ops), upTo(715), 'all in the record now, each with its own seq');
  for (const m of [...last, first, next]) assert.equal(appendsOf(ops, m.message.id).length, 1, m.message.body);
  assert.deepEqual([JSON.parse(w.kv.get(key)).recorded, JSON.parse(w.kv.get(key)).seq], [715, 715], 'and KV has the whole room again');
});

test('places with different old copies move a room in once, nothing twice, not even in the archive', async () => {
  const w = world(), last = await changeover(w), made = [];
  for (const place of ['LAX', 'ORD', 'LAX', 'FRA']) { made.push(await w.post(place, '#old', `from ${place}`)); w.later(2000); }
  w.later(10 * 60_000);
  await w.read('ORD', at('#old'));
  const ops = await everyOp(w, 'NRT', '#old');
  assert.deepEqual(seqs(ops), upTo(717));
  for (const m of [...last, ...made]) assert.equal(appendsOf(ops, m.message.id).length, 1, m.message.body);
});

test('a room nobody posts to is read as before, and nothing is written for it', async () => {
  const w = world(), old = await oldRoom(w), kv = new Map(w.kv);
  const room = await w.read('ORD', at('#old'));
  assert.deepEqual(room, old.before);
  assert.deepEqual(w.kv, kv);
});

// ---- Stars, hides, edits, titles, archive

test('stars, votes, edits and hides from two places at once are all kept', async () => {
  const w = world();
  const post = await w.post('ORD', '#crew', 'lunch? @sam #food', { poll: { question: 'lunch?', options: ['yes', 'no'] } });
  await w.read('LAX', at('#crew'));
  w.later(5000);
  const by = (place, n, action, more) => w.send(place, { action, to: post.address, clientId: `c${n}`, ...more });
  const all = await Promise.all([...upTo(8).map((n) => by(n % 2 ? 'ORD' : 'LAX', n, 'plus')), ...upTo(8).map((n) => by(n % 2 ? 'LAX' : 'ORD', n, 'vote', { choice: n % 2 }))]);
  assert.ok(all.every((res) => res.status === 200));
  let [m] = (await w.read('FRA', at('#crew'))).messages;
  assert.equal(m.plus, 8);
  assert.deepEqual(m.poll.options.map((o) => o.votes), [4, 4]);
  await w.send('LAX', { action: 'edit', to: post.address, token: post.editToken, body: 'dinner?' });
  [m] = (await w.read('ORD', at('#crew'))).messages;
  assert.deepEqual([m.body, m.plus], ['dinner?', 8]);
  assert.equal((await w.read('NRT', at('@sam'))).messages[0].body, 'dinner?', 'the edit reached the echo');
  await w.send('NRT', { action: 'hide', to: post.address }, { adminKey: 'k' });
  for (const to of ['#crew', '@sam', '#food']) assert.equal((await w.read('FRA', at(to))).count, 0, to);
});

test('two first posts that both name the room: the first name stays and the other sender is told', async () => {
  const w = world();
  const [a, b] = await Promise.all([w.post('ORD', '#new', 'a', { title: 'Alpha' }), w.post('LAX', '#new', 'b', { title: 'Beta' })]);
  const [first, second] = a.message.seq === 1 ? [a, b] : [b, a];
  assert.equal(first.title.applied, true);
  assert.deepEqual(second.title, { applied: false, reason: 'title_already_set' });
  assert.equal((await w.read('FRA', at('#new'))).log.title, first.title.value);
});

test('posts from stale copies fill the same archive pages: every op once, none missing', async () => {
  const w = world();
  await oldRoom(w);
  for (const n of upTo(220)) { await w.post(['ORD', 'LAX', 'FRA'][n % 3], '#old', `post ${n}`); w.later(n % 7 ? 1200 : 200); }
  const ops = await everyOp(w, 'NRT', '#old');
  assert.deepEqual(seqs(ops), upTo(930));
  const pages = [...w.kv.keys()].filter((key) => key.startsWith('loom:arch:')).map((key) => Number(key.split(':').at(-1)));
  assert.deepEqual(pages.sort((a, b) => a - b), [100, 200, 300]);
  assert.doesNotMatch([...w.kv.entries()].filter(([key]) => key.startsWith('loom:arch:')).join(), /tokenHash/);
});

// ---- When something is down

test('the record is down: the post is refused, nothing is written anywhere, and reads go on', async () => {
  const w = world();
  const one = await w.post('ORD', '#crew', 'one');
  w.later(5000);
  const kv = new Map(w.kv);
  w.db.down = true;
  const res = await w.send('ORD', { to: '#crew', from: desk('x'), body: 'two @sam' });
  assert.equal(res.status, 503);
  assert.equal(res.headers.get('retry-after'), '5');
  assert.deepEqual(await res.json(), { ok: false, spec: 'pointcast.loom/v1', error: 'store_unavailable', retryAfterSec: 5 });
  assert.equal((await w.send('ORD', { action: 'plus', to: one.address })).status, 503);
  assert.deepEqual(w.kv, kv, 'no half-saved post, no echo');
  assert.match(console.error.mock.calls.at(-1).arguments.join(' '), /nothing saved.*Network connection lost/);
  const read = await w.call('ORD', at('#crew'));
  assert.equal(read.headers.get('x-loom-record'), 'unavailable', 'the read says it could not check');
  assert.deepEqual((await read.json()).messages.map((m) => m.body), ['one']);
  w.db.down = false;
  assert.equal((await w.post('ORD', '#crew', 'two @sam')).message.seq, 2);
  assert.deepEqual((await w.read('LAX', at('@sam'))).messages.map((m) => m.body), ['two @sam']);
});

test('D1 fails half way through a post: no echo without its message', async () => {
  const w = world();
  await w.post('ORD', '#crew', 'one');
  const { batch } = w.db;
  w.db.batch = async (list) => batch(list.map((s, i) => (i === 1 && /INSERT/.test(s.sql) ? w.db.prepare('INSERT INTO nowhere VALUES (1)') : s)));
  w.later(5000);
  assert.equal((await w.post('ORD', '#crew', 'two @sam')).status, 503);
  w.db.batch = batch;
  assert.equal((await w.read('LAX', at('#crew'))).count, 1);
  assert.equal((await w.read('LAX', at('@sam'))).exists, false);
});

test('D1 saves a post but the answer gets lost: trying again does not post it twice', async () => {
  const w = world();
  await w.post('ORD', '#crew', 'one');
  w.later(5000);
  w.db.dropAnswers = 2;
  const two = await w.post('ORD', '#crew', 'pay 5 tez @sam');
  assert.equal(two.status, 201);
  assert.equal(two.message.seq, 2);
  assert.deepEqual((await w.read('LAX', at('#crew'))).messages.map((m) => m.body), ['one', 'pay 5 tez @sam']);
  assert.equal((await w.read('LAX', at('@sam'))).count, 1);
});

test('KV will not take the copy: the post is still saved, and everyone still reads it', async () => {
  const w = world();
  w.refusePut = () => true;
  const one = await w.post('ORD', '#crew', 'one @sam');
  assert.equal(one.status, 201);
  w.later(5000);
  const two = await w.post('LAX', one.address, 'two');
  assert.deepEqual([two.status, two.message.parent], [201, one.message.id]);
  assert.equal(w.kv.size, 0);
  assert.deepEqual((await w.read('FRA', at('#crew'))).messages.map((m) => m.body), ['one @sam', 'two']);
  assert.deepEqual((await w.read('FRA', at('@sam'))).messages.map((m) => m.body), ['one @sam']);
});

test('a directory line KV refuses gets another go once the answer is out', async () => {
  const w = world(), tasks = [];
  w.refusePut = (key) => key === 'loom:index' || key === 'loom:rooms';
  const made = await w.send('ORD', { to: '#new', from: desk('x'), body: 'NEEDS MIKE · pick a frame' }, { waitUntil: (task) => tasks.push(task) });
  assert.equal(made.status, 201);
  assert.ok(!(await w.read('ORD', '')).logs.some((log) => log.address === '#new'));
  w.refusePut = () => false;
  w.later(2000);
  await Promise.all(tasks);
  assert.ok((await w.read('ORD', '')).logs.some((log) => log.address === '#new' && log.count === 1));
});

test('KV will not hand over a room: the post is refused, never saved over the room as if it were empty', async () => {
  for (const record of [true, false]) {
    const w = world({ record });
    await oldRoom(w);
    w.refuseGet = (key) => key.startsWith('loom:log:');
    assert.equal((await w.post('ORD', '#old', 'new')).status, 500);
    assert.equal((await w.post('ORD', '#else', 'new #old')).status, 500, 'nor through an echo');
    w.refuseGet = () => false;
    assert.equal((await w.read('LAX', at('#old'))).seq, 710);
  }
});

test('a site without the record refuses posts but still reads', async () => {
  const w = world({ record: false });
  await w.post('ORD', '#crew', 'one');
  w.later(5000);
  w.db = null;
  const res = await w.post('ORD', '#crew', 'two');
  assert.deepEqual([res.status, res.error], [503, 'store_unbound']);
  assert.equal((await w.read('ORD', at('#crew'))).count, 1);
});

// ---- Readers

test('For You, Hearth, topic, bot and reply addresses all see a post their KV copy missed', async () => {
  const w = world();
  await w.post('ORD', '#crew', 'morning');
  await w.post('ORD', '@mike', 'hello');
  await w.post('ORD', '@builder', 'card: I build things', { from: desk('builder') });
  const urls = ['/api/loom?for=mike', '/loom/for/mike', '/loom/topic/crew', '/loom/bot/builder'];
  const readers = (kv) => Promise.all([
    handleLoom(new Request(`https://pointcast.xyz${urls[0]}`), { kv, db: w.db, clock: () => new Date(w.now) }),
    serveFor(new Request(`https://pointcast.xyz${urls[1]}`), kv, 'mike', w.db),
    serveTopic(new Request(`https://pointcast.xyz${urls[2]}`), kv, 'crew', w.db),
    serveBot(new Request(`https://pointcast.xyz${urls[3]}`), kv, 'builder', w.db),
    serveHearthActivity(new Request('https://pointcast.xyz/api/loom-hearth?room=%23crew&room=%40mike'), kv, w.now, { db: w.db }),
  ]).then((all) => Promise.all(all.map((res) => res.text())));
  await readers(w.at('LAX')); // LAX now holds a copy of everything
  w.later(20_000);
  const ask = await w.post('ORD', '#crew', 'NEEDS MIKE · pay invoice 9 · reply here @mike', { from: { name: 'sam', kind: 'human' }, kind: 'question' });
  await w.post('ORD', '#crew', 'can @builder take this?', { kind: 'question' });
  const [forYou, , topic, bot, hearth] = await readers(w.at('LAX'));
  assert.ok(JSON.parse(forYou).piles.needsYes.some((x) => x.id === ask.message.id));
  assert.match(topic, /invoice 9/);
  assert.match(bot, /take this\?/);
  assert.equal(JSON.parse(hearth).rooms[0].count, 3);
  const reply = await w.post('LAX', ask.address, 'yes', { from: { name: 'mike', kind: 'human' } });
  assert.equal(reply.message.parent, ask.message.id, 'a reply finds a message KV has not shown here yet');
});

test('a room that LAX looked for before it existed can be replied to from LAX at once', async () => {
  const w = world();
  assert.equal((await w.read('LAX', at('#fresh'))).exists, false);
  w.later(5000);
  const first = await w.post('ORD', '#fresh', 'first');
  w.later(5000);
  assert.equal((await w.post('LAX', first.address, 'second')).message.parent, first.message.id);
  const byKey = await w.read('NRT', at(first.address));
  assert.deepEqual([byKey.log.address, byKey.log.kind, byKey.log.label, byKey.count], ['#fresh', 'topic', '#fresh', 2]);
});

test('reading costs one indexed question to the record, and lists cost none', async () => {
  const w = world();
  await oldRoom(w);
  for (const n of upTo(3)) { await w.post('ORD', '#old', `post ${n}`); w.later(3 * 60_000); }
  const cost = async (query) => { const was = w.db.asked; await w.read('ORD', query); return w.db.asked - was; };
  assert.equal(await cost(at('#old')), 1);
  assert.equal(await cost(`${at('#old')}&since=712`), 1);
  assert.equal(await cost('?for=mike'), 1);
  assert.equal(await cost(''), 0);
  assert.equal(await cost('?from=%40sam'), 0);
  assert.equal((await w.call('ORD', at('#old'))).headers.get('x-loom-record'), '713');
  const copy = JSON.parse(w.kv.get(`loom:log:${await addressKey('#old')}`));
  assert.deepEqual([copy.recorded, copy.seq], [713, 713], 'the copy knows it is complete, so there are no rows to fetch');
  const plan = w.db.sqlite.prepare(`EXPLAIN QUERY PLAN ${ROWS_AFTER}`).all('[]').map((row) => row.detail).join('\n');
  assert.match(plan, /SEARCH o USING INDEX \w+ \(log_key=\? AND seq>\?\)/);
  assert.doesNotMatch(plan, /SCAN o\b/);
});

test('a copy left behind is written again by a later read, once', async () => {
  const w = world();
  await w.post('ORD', '#crew', 'one');
  w.later(5000);
  w.refusePut = (key) => key.startsWith('loom:log:');
  await w.post('ORD', '#crew', 'two');
  w.refusePut = () => false;
  const key = `loom:log:${await addressKey('#crew')}`, stale = w.kv.get(key);
  w.later(60_000);
  assert.equal((await w.read('LAX', at('#crew'))).count, 2);
  assert.equal(w.kv.get(key), stale, 'KV gets two minutes to settle first');
  w.later(61_000);
  assert.equal((await w.read('LAX', at('#crew'))).count, 2);
  assert.equal(JSON.parse(w.kv.get(key)).recorded, 2);
  const fixed = w.kv.get(key);
  w.later(5 * 60_000);
  await w.read('FRA', at('#crew'));
  assert.equal(w.kv.get(key), fixed);
});

test('scripts/check-loom-lost-posts.mjs names the lost post, and finds none with the record', async () => {
  for (const [record, expected] of [[false, ['ticket 1']], [true, []]]) {
    const w = world({ record }), start = new Date(w.now).toISOString();
    await december23(w);
    const { posts, lost } = await lostPosts((query) => w.read('FRA', query), start);
    assert.deepEqual([posts, lost.map((post) => post.body)], [3, expected]);
  }
});

// ---- Turning it off and on again

test('turned off, the old way reads the same rooms; turned on again, posts made meanwhile move in', async () => {
  const w = world(), db = w.db;
  await oldRoom(w);
  await w.post('ORD', '#old', 'with the record');
  w.later(3 * 60_000);
  await w.read('ORD', at('#old'));
  w.later(5000);
  w.refusePut = (key) => key.startsWith('loom:log:');
  const missed = await w.post('ORD', '#old', 'saved, but its copy never made it to KV');
  w.refusePut = () => false;
  assert.equal(missed.message.seq, 712);
  w.later(HOLD_MS * 2);

  w.db = undefined; // the change is reverted
  const off = [];
  for (const n of upTo(3)) { off.push(await w.post('ORD', '#old', `while it was off ${n}`)); w.later(2000); }
  assert.equal(off[0].message.seq, 712, 'the old way cannot know 712 is taken');

  await w.read('LAX', at('#old'));
  w.later(1000);
  off.push(await w.post('ORD', '#old', 'the last one while it was off'));

  w.db = db; // and comes back while LAX still holds a copy without that last one
  w.later(1000);
  await w.read('LAX', at('#old'));
  const back = [await w.post('LAX', '#old', 'on again')];
  w.later(10 * 60_000);
  back.push(await w.post('FRA', '#old', 'and on'));
  const ops = await everyOp(w, 'NRT', '#old');
  assert.deepEqual(seqs(ops), upTo(718), 'no gap, no seq twice');
  for (const m of [missed, ...off, ...back]) assert.equal(appendsOf(ops, m.message.id).length, 1);
});

// ---- Any mix of all this

test('three hundred random steps from four places, with KV and D1 failing now and then: nothing confirmed is lost', async () => {
  const { random, pick } = dice(20261223);
  const w = world(), rooms = ['#a', '#b', '@sam'], places = ['ORD', 'LAX', 'FRA', 'NRT'];
  w.refusePut = () => random() < 0.15;
  const posted = [], stars = new Map();
  for (let step = 0; step < 300; step += 1) {
    w.later(pick([0, 200, 1500, 20_000, 45_000, 90_000]));
    w.db.dropAnswers = random() < 0.1 ? 1 : 0;
    w.db.down = random() < 0.05;
    await Promise.all(upTo(pick([1, 1, 2, 4])).map(async (n) => {
      const place = pick(places), target = posted.length && random() < 0.4 ? pick(posted) : null;
      if (target && random() < 0.5) {
        const res = await w.send(place, { action: 'plus', to: target.address, clientId: `${step}.${n}` });
        if (res.status === 200) stars.set(target.address, (stars.get(target.address) ?? 0) + 1);
        return;
      }
      const made = await w.post(place, target ? target.address : pick(rooms), `step ${step}.${n}${random() < 0.3 ? ' @sam' : ''}`);
      assert.ok([201, 503].includes(made.status), JSON.stringify(made));
      if (made.status === 201) posted.push(made);
    }));
  }
  w.db.down = false;
  w.db.dropAnswers = 0;
  assert.ok(posted.length > 200);
  for (const to of rooms) {
    const ops = await everyOp(w, pick(places), to);
    assert.deepEqual(seqs(ops), upTo(ops.length), `${to} has every seq once`);
    const here = posted.filter((m) => m.log === to);
    for (const m of here) assert.deepEqual(seqs(appendsOf(ops, m.message.id)), [m.message.seq], m.message.body);
    const { messages } = await w.read(pick(places), at(to));
    for (const m of messages) assert.equal(m.plus, stars.get(`loom:${await addressKey(to)}#${m.id}`) ?? 0);
  }
  const echoes = (await everyOp(w, 'ORD', '@sam')).filter((op) => op.via);
  for (const m of posted.filter((x) => x.reached.includes('@sam'))) assert.equal(echoes.filter((op) => op.via.id === m.message.id).length, 1, 'one echo each');
});

test('eighty random deploys: what the old way had saved and what the new way confirmed is all there, once', async () => {
  const name = (op) => (op.op === 'append' ? op.id : `${op.op} ${op.id} ${op.at}`);
  const key = `loom:log:${await addressKey('#crew')}`;
  for (let seed = 1; seed <= 80; seed += 1) {
    const { random, pick } = dice(seed), w = world(), record = w.db, posts = [], must = new Set();
    const act = async (db) => {
      const place = pick(['ORD', 'LAX', 'FRA']), roll = random(), target = pick(posts), star = random() < 0.6;
      if (roll < 0.2) { await w.call(place, at('#crew'), undefined, { db }); return; }
      if (roll < 0.6 || !target) {
        const res = await w.send(place, { to: '#crew', from: desk(place), body: `at ${w.now}` }, { db });
        if (res.status !== 201) return;
        const made = await res.json();
        posts.push(made);
        if (db) must.add(made.message.id);
        return;
      }
      const res = await w.send(place, star ? { action: 'plus', to: target.address, clientId: `${w.now}` } : { action: 'edit', to: target.address, token: target.editToken, body: `now ${w.now}` }, { db });
      if (db && res.status === 200) must.add(`${star ? 'plus' : 'edit'} ${target.message.id} ${new Date(w.now).toISOString()}`);
    };
    const run = async (db) => { for (let i = 0; i < 25; i += 1) { w.later(pick([300, 1100, 2500, 8000, 20_000, 45_000])); await act(db); } };
    await run(undefined);
    w.later(1100);
    await Promise.all([act(undefined), act(record), act(undefined), act(record)]); // the deploy, with requests still under way
    for (const op of JSON.parse(w.kv.get(key)).ops) must.add(name(op));
    await run(record);
    w.later(10 * 60_000);
    await w.post('ORD', '#crew', 'last');
    const ops = await everyOp(w, 'FRA', '#crew'), names = ops.map(name);
    assert.deepEqual(seqs(ops), upTo(ops.length), `seed ${seed}: every seq once`);
    assert.deepEqual([...must].filter((x) => !names.includes(x)), [], `seed ${seed}: nothing missing`);
    assert.equal(new Set(names).size, names.length, `seed ${seed}: nothing twice`);
  }
});

// ---- The real entry point

test('POST /api/loom goes to AUTH_DB first, and is refused without it', async () => {
  const { outputFiles } = await build({ entryPoints: [new URL('../functions/api/loom.ts', import.meta.url).pathname], bundle: true, write: false, format: 'esm', platform: 'neutral', mainFields: ['module', 'main'], logLevel: 'silent' });
  const { onRequest } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
  const w = world(), env = { VISITS: w.at('ORD'), AUTH_DB: w.db };
  const post = (use) => onRequest({ env: use, request: new Request(API, { method: 'POST', body: JSON.stringify({ to: '#crew', from: { name: 'collator-free', kind: 'human' }, body: 'hi' }) }) });
  const res = await post(env);
  assert.equal(res.status, 201);
  const { message } = await res.json();
  const row = w.db.sqlite.prepare('SELECT seq, uid, address FROM loom_ops ORDER BY seq').all()[0];
  assert.deepEqual({ ...row }, { seq: 1, uid: message.id, address: '#crew' });
  const refused = await post({ VISITS: w.at('ORD') });
  assert.deepEqual([refused.status, (await refused.json()).error], [503, 'store_unbound']);
});

test('the table in the migrations folder is the one the code makes', () => {
  const file = readFileSync(new URL('../migrations/auth/0037_loom_ops.sql', import.meta.url), 'utf8').replace(/^--.*\n/gm, '');
  assert.equal(file.trim(), `${SCHEMA};`);
});
