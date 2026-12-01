import test from 'node:test';
import assert from 'node:assert/strict';
import { createDeskTestDb } from './support/front-desk-db.mjs';
import { checkIn, checkInBatch, frontDeskStore, publicBoard } from '../functions/_lib/front-desk.mjs';

const now = Date.parse('2026-12-02T18:00:00Z');
const agent = name => ({ name, operator: 'test bench', purpose: 'Testing the roster' });
test('concurrent 100-agent batches share exact receipts and page past the old 200 cap', async () => {
  const db = createDeskTestDb();
  const store = frontDeskStore({ AUTH_DB: db, FRONT_DESK_D1_FROM: '2026-12-02' });
  const jobs = Array.from({ length: 12 }, (_, i) =>
    Array.from({ length: 100 }, (_, j) => agent('player-' + ((i % 3) * 100 + j))));
  const batches = await Promise.all(jobs.map(b => checkInBatch(store, b, { now })));
  const receipts = new Map();
  let created = 0;
  for (const result of batches) {
    assert.equal(result.ok, true);
    for (const { visit, repeat } of result.visits) {
      if (!repeat) created++;
      if (receipts.has(visit.name)) assert.deepEqual(visit, receipts.get(visit.name));
      receipts.set(visit.name, visit);
    }
  }
  assert.equal(created, 300);
  assert.equal(receipts.size, 300);
  const first = await publicBoard(store, null, now);
  assert.equal(first.storage, 'd1');
  assert.equal(first.counts.all, 300);
  assert.equal(first.counts.levels['self-declared'], 300);
  assert.equal(first.visitors.length, 200);
  const second = await publicBoard(store, null, now, { before: first.nextBefore });
  assert.equal(second.visitors.length, 100);
  assert.equal(second.nextBefore, null);
  assert.equal(new Set([...first.visitors, ...second.visitors].map(v => v.id)).size, 300);
  const repeat = await checkIn(store, agent('PLAYER-0'), { now });
  assert.equal(repeat.status, 200);
  assert.deepEqual(repeat.visit, receipts.get('player-0'));
  const later = now + 8 * 86400000;
  assert.equal((await publicBoard(store, first.date, later)).counts.all, 0);
  await checkInBatch(store, jobs[0], { now: later });
  assert.equal(db.sql.prepare('SELECT count(*) AS n FROM front_desk_visits WHERE day=?').get(first.date).n, 100);
  db.sql.close();
});

test('bad batch or late SQLite failure leaves all inserts rolled back', async () => {
  const db = createDeskTestDb();
  const store = frontDeskStore({ AUTH_DB: db, FRONT_DESK_D1_FROM: '2026-12-02' });
  for (const group of [[agent('foo'), agent('FOO')], [agent('foo'), { passport: {} }], []]) {
    assert.equal((await checkInBatch(store, group, { now })).status, 400);
  }
  db.sql.exec("CREATE TRIGGER reject_bad BEFORE INSERT ON front_desk_visits WHEN NEW.name_key = 'break' BEGIN SELECT RAISE(ABORT,'forced error'); END;");
  await assert.rejects(checkInBatch(store, [agent('first'), agent('break')], { now }), /forced error/);
  assert.equal((await publicBoard(store, null, now)).counts.all, 0);
  db.sql.close();
});

test('cutover retains old receipts and fails closed for a missing SQL binding', async () => {
  const mem = new Map();
  const kv = { get: k => mem.get(k), put: (k,v) => mem.set(k,v) };
  const store = frontDeskStore({ VISITS: kv, FRONT_DESK_D1_FROM: '2026-12-03' });
  const original = await checkIn(kv, agent('old-visitor'), { now });
  const repeat = await checkIn(store, agent('Old-Visitor'), { now });
  assert.equal(repeat.visit.id, original.visit.id);
  assert.equal((await publicBoard(store, null, now)).counts.all, 1);
  assert.equal((await checkInBatch(store, [agent('bulk')], { now })).status, 503);
  const nextDay = now + 86400000;
  assert.equal((await checkIn(store, agent('new-visitor'), { now: nextDay })).status, 503);
  assert.equal((await publicBoard(store, null, nextDay)).status, 503);
});
