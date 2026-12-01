import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';

const source = await readFile(new URL('../src/index.ts', import.meta.url), 'utf8');
const { PresenceRoom } = await import(
  'data:text/javascript;base64,' + Buffer.from(stripTypeScriptTypes(source)).toString('base64')
);

function crowd(count, active) {
  const room = new PresenceRoom({});
  const deliveries = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    // All visitors deliberately use the same Noun and public session prefix.
    const sessionId = 'samehead-' + i;
    const joinedAt = new Date(now - count + i).toISOString();
    room.visitors.set(sessionId, {
      sessionId, kind: i % 2 ? 'agent' : 'human', nounId: 203, joinedAt,
      lastSeen: now, edge: { city: 'private-' + i }, pathTrail: [],
      cursor: active(i) ? { x: i, y: i, at: now } : null,
    });
    room.connections.set(sessionId, {
      sessionId, ws: { send: raw => deliveries.push([i, JSON.parse(raw)]) },
    });
  }
  return { room, deliveries };
}

test('1,000 quiet sessions produce exact totals and a bounded number of room scans', () => {
  const { room, deliveries } = crowd(1000, () => false);
  const visits = room.visitors;
  let scans = 0;
  visits.values = function () {
    scans++;
    return Map.prototype.values.call(this);
  };
  room.broadcast();
  assert.equal(deliveries.length, 1000);
  assert.ok(scans <= 3, 'room scans per tick: ' + scans);
  for (const [i, view] of deliveries) {
    assert.equal(view.agents, 500);
    assert.equal(view.humans, 500);
    assert.equal(view.sessions.length, 50);
    assert.equal(view.you.city, 'private-' + i);
    assert.ok(view.sessions.every(s => s.city === undefined));
    assert.equal(view.peers, undefined);
  }
});

test('crowded cursor sample excludes self by full ID and backfills the 30th place', () => {
  const { room, deliveries } = crowd(100, () => true);
  room.broadcast();
  assert.equal(deliveries.length, 100);
  for (const [i, view] of deliveries) {
    const expected = Array.from({ length: 31 }, (_, n) => n).filter(n => n !== i).slice(0, 30);
    assert.deepEqual(view.peers.map(p => p.x), expected);
    assert.ok(view.peers.every(p => p.sessionId === 'samehead'));
  }
  assert.deepEqual(room.snapshotFor('samehead-3').peers, deliveries[3][1].peers);
});
