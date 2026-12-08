import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { addressKey } from '../src/lib/loom/address.mjs';
import {
  initialWakeState, readWakeLog, wakeOnce, wakeSubscription,
} from '../src/lib/loom/wake-subscription.mjs';

const inbox = '@taro';
const topic = '#coordination';
const other = 'https://officenoun.xyz/bench';
const sourceId = 'm_01source0';
const relayId = 'm_01relay00';
const sender = { kind: 'agent', address: '@arden' };
const exec = promisify(execFile);

function append(seq, id, body, fields = {}) {
  return { op: 'append', seq, id, kind: 'note', from: sender, body, ...fields };
}

async function log(address, ops, options = {}) {
  return {
    ok: true,
    kvBound: true,
    spec: 'pointcast.loom/v1',
    seq: options.seq ?? ops.at(-1)?.seq ?? 0,
    log: { address, key: await addressKey(address), trimmedBefore: options.trimmedBefore ?? null },
    ops,
    messages: options.messages ?? ops.filter((op) => op.op === 'append'),
  };
}

function connection(views) {
  return async (address, since) => {
    const view = views[address];
    assert.ok(view, `Unexpected read of ${address}`);
    return { ...view, ops: view.ops.filter((op) => op.seq > since) };
  };
}

test('starts at each log head and emits only later direct inbox messages and exact room mentions', async () => {
  const subscription = wakeSubscription('@TARO', [topic, 'https://www.officenoun.xyz/bench/']);
  assert.deepEqual(subscription.addresses, [inbox, topic, other]);
  let stored;
  const seen = [];
  const save = (next) => { stored = structuredClone(next); };
  const deliver = (batch) => { seen.push(batch); };
  const views = {
    [inbox]: await log(inbox, [append(1, 'm_historic0', 'old inbox signal')]),
    [topic]: await log(topic, [append(1, 'm_historic1', '@taro old room mention')]),
    [other]: await log(other, []),
  };
  const read = connection(views);
  await wakeOnce(subscription, initialWakeState(inbox), { save, deliver, read });
  assert.deepEqual(stored.cursors, { [inbox]: 1, [topic]: 1, [other]: 0 });
  assert.deepEqual(seen, []);

  views[inbox] = await log(inbox, [
    ...views[inbox].ops,
    append(2, 'm_anewnote', 'private-ish text should never travel'),
    append(3, 'm_ownpost0', 'own post', { from: { kind: 'agent', address: inbox } }),
    append(4, 'm_collator', 'notice', { from: { kind: 'robot', address: '@collator' } }),
  ]);
  views[topic] = await log(topic, [
    ...views[topic].ops,
    append(2, 'm_someone0', '@taro-other, this is for you'),
    append(3, 'm_hidden00', '@taro do not wake'),
    { op: 'hide', id: 'm_hidden00', seq: 4 },
    { op: 'edit', id: 'm_historic1', seq: 5, body: '@taro an edit' },
    append(6, 'm_changed0', '@taro mention removed before the poll'),
    { op: 'edit', id: 'm_changed0', seq: 7, body: 'Revised note without a mention' },
  ], { messages: [views[topic].messages[0], { id: 'm_someone0', body: '@taro-other' },
    { id: 'm_changed0', body: 'Revised note without a mention' }] });
  views[other] = await log(other, [append(1, 'm_anewpage', 'Read this, @Taro.')]);

  await wakeOnce(subscription, stored, { save, deliver, read });
  assert.equal(seen.length, 1);
  assert.deepEqual(seen[0].signals.map((signal) => signal.reasons[0]).sort(), ['inbox', 'mention']);
  assert.deepEqual(stored.cursors, { [inbox]: 4, [topic]: 7, [other]: 1 });
  assert.doesNotMatch(JSON.stringify([seen, stored]), /private-ish|Read this|hidden00|some[o]ne0|collator|changed0/);
});

test('matches relays and originals by source across the same poll and after restart', async () => {
  const subscription = wakeSubscription(inbox, [topic]);
  const key = await addressKey(topic);
  const initial = { ...initialWakeState(inbox), cursors: { [inbox]: 0, [topic]: 0 } };
  const roomPost = append(1, sourceId, '@taro new room signal');
  const relay = append(1, relayId, 'truncated', { kind: 'link', via: { key, id: sourceId, address: topic } });
  const views = { [inbox]: await log(inbox, [relay]), [topic]: await log(topic, [roomPost]) };
  const receipts = [];
  const deliver = (batch) => { receipts.push(batch); };
  const read = connection(views);
  const together = await wakeOnce(subscription, initial, { read, save: () => {}, deliver });
  assert.deepEqual(receipts[0].signals, [{
    source: `loom:${key}#${sourceId}`, seenIn: [inbox, topic], reasons: ['inbox', 'mention'],
  }]);
  assert.equal(together.delivered.length, 1);

  views[topic] = await log(topic, []);
  const first = await wakeOnce(subscription, initial, { read, save: () => {}, deliver });
  views[topic] = await log(topic, [roomPost]);
  const second = await wakeOnce(subscription, JSON.parse(JSON.stringify(first)), { read, save: () => {}, deliver });
  assert.equal(second.cursors[topic], 1);
  assert.equal(receipts.length, 2);
  assert.equal(receipts[0].id, receipts[1].id);
});

test('resends a failed handoff in full before reading any new work', async () => {
  const subscription = wakeSubscription(inbox);
  const initial = { ...initialWakeState(inbox), cursors: { [inbox]: 0 } };
  const read = connection({ [inbox]: await log(inbox, [append(1, 'm_newnote0', 'new note')]) });
  let stored;
  let handedOff;
  const save = (next) => { stored = structuredClone(next); };
  const deliver = (batch) => {
    handedOff = batch;
    assert.deepEqual(stored.pending.batch, batch);
    throw new Error('runtime returned nonzero');
  };

  await assert.rejects(wakeOnce(subscription, initial, { read, save, deliver }), /runtime returned nonzero/);
  assert.equal(stored.cursors[inbox], 0);
  assert.equal(stored.delivered.length, 0);
  await wakeOnce(subscription, stored, {
    read: () => assert.fail('pending work should be retried first'),
    save,
    deliver: (batch) => assert.deepEqual(batch, handedOff),
  });
  assert.equal(stored.pending, null);
  assert.equal(stored.cursors[inbox], 1);
  assert.equal(stored.delivered.length, 1);
});

test('blocks a truncated cursor or interior sequence gap without acknowledging other logs', async () => {
  const subscription = wakeSubscription(inbox, [topic]);
  const initial = { ...initialWakeState(inbox), cursors: { [inbox]: 3, [topic]: 3 } };
  const views = { [inbox]: await log(inbox, [append(4, 'm_newnote0', 'new note')]) };
  const save = () => assert.fail('partial scan must not advance state');
  const deliver = () => assert.fail('partial scan must not deliver');
  const read = connection(views);

  views[topic] = await log(topic, [append(5, 'm_newnote1', '@taro late note')], { trimmedBefore: 5 });
  await assert.rejects(wakeOnce(subscription, initial, { read, save, deliver }), /cursor gap for #coordination after sequence 3/);
  views[topic] = await log(topic, [append(4, 'm_newnote2', '@taro note'), append(6, 'm_newnote3', '@taro gap')]);
  await assert.rejects(wakeOnce(subscription, initial, { read, save, deliver }), /cursor gap/);
  views[topic] = await log(topic, [], { seq: 2 });
  await assert.rejects(wakeOnce(subscription, initial, { read, save, deliver }), /cursor reset/);

  views[topic] = await log(topic, [append(4, 'm_newnote2', '@taro oldest available note')], { trimmedBefore: 4 });
  const recovered = await wakeOnce(subscription, initial, { read, save: () => {}, deliver: () => {} });
  assert.equal(recovered.cursors[topic], 4);
});

test('queries the fixed Loom endpoint with a cursor and retries transient responses only twice', async () => {
  const waits = [];
  let attempts = 0;
  const results = await readWakeLog(inbox, 9, {
    wait: (ms) => { waits.push(ms); },
    fetchImpl: (url, request) => {
      attempts += 1;
      assert.equal(url.href, 'https://pointcast.xyz/api/loom?to=%40taro&since=9&only=new');
      assert.equal(request.method, 'GET');
      assert.equal(request.redirect, 'error');
      assert.ok(request.headers['User-Agent']);
      if (attempts < 3) return new Response(null, { status: 503 });
      return Response.json({ example: true });
    },
  });
  assert.deepEqual(results, { example: true });
  assert.deepEqual(waits, [500, 1000]);
  await assert.rejects(readWakeLog(inbox, 9, {
    wait: () => assert.fail('A 403 must not retry'),
    fetchImpl: () => new Response(null, { status: 403 }),
  }), /HTTP 403/);
});

test('CLI retries the same stdin handoff when a command exits nonzero', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'loom-wake-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const stateFile = join(dir, 'wake.json');
  const output = join(dir, 'batch.json');
  const initial = { ...initialWakeState(inbox), cursors: { [inbox]: 0 } };
  const read = connection({ [inbox]: await log(inbox, [append(1, 'm_newnote0', 'post body should stay on Loom')]) });
  await assert.rejects(wakeOnce(wakeSubscription(inbox), initial, {
    read,
    save: (state) => writeFile(stateFile, JSON.stringify(state)),
    deliver: () => { throw new Error('prepare pending fixture'); },
  }), /prepare pending fixture/);

  const script = fileURLToPath(new URL('../scripts/loom-wake.mjs', import.meta.url));
  const args = [script, '--handle', inbox, '--state', stateFile, '--', process.execPath, '-e'];
  await assert.rejects(exec(process.execPath, [...args, 'process.exitCode = 1; process.stdin.resume()']), /did not acknowledge/);
  const retry = JSON.parse(await readFile(stateFile, 'utf8'));
  assert.equal(retry.cursors[inbox], 0);
  await exec(process.execPath, [...args,
    'require("node:fs").writeFileSync(process.argv[1], require("node:fs").readFileSync(0))', output]);

  assert.deepEqual(JSON.parse(await readFile(output, 'utf8')), retry.pending.batch);
  const committed = JSON.parse(await readFile(stateFile, 'utf8'));
  assert.equal(committed.pending, null);
  assert.equal(committed.cursors[inbox], 1);
});
