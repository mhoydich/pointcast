import assert from 'node:assert/strict';
import test from 'node:test';

import { PresenceRoom } from '../src/index.ts';

class FakeStorage {
  values = new Map();
  async get(key) { return this.values.get(key); }
  async put(key, value) { this.values.set(key, structuredClone(value)); }
}

class FakeWebSocket {
  sent = [];
  send(value) { this.sent.push(JSON.parse(value)); }
  close() {}
}

function fakeState() {
  return { storage: new FakeStorage() };
}

function visitor(sessionId = 'session-one') {
  return {
    sessionId,
    nounId: 42,
    kind: 'human',
    tag: 'tester',
    joinedAt: new Date().toISOString(),
    lastSeen: Date.now(),
    edge: {},
    pathTrail: [],
    isReturning: false,
  };
}

test('chat entries receive unique server ids for echo dedupe', () => {
  const room = new PresenceRoom(fakeState());
  room.visitors.set('session-one', visitor());
  room.applyChat('session-one', { msg: 'hello' });
  room.applyChat('session-one', { msg: 'hello' });
  assert.equal(room.chatLog.length, 2);
  assert.ok(room.chatLog.every((entry) => typeof entry.id === 'string' && entry.id.length > 8));
  assert.notEqual(room.chatLog[0].id, room.chatLog[1].id);
});

test('burst bus broadcasts once, rate-limits a client, and coalesces a kind', () => {
  const room = new PresenceRoom(fakeState());
  const socket = new FakeWebSocket();
  room.connections.set('socket', { id: 'socket', sessionId: 'viewer', ws: socket, lastSeen: 1_000_000 });
  room.visitors.set('viewer', visitor('viewer'));

  const first = room.submitBurst({ kind: 'bell', clientId: 'a', by: { noun: 4 }, meta: { label: 'C4' } }, 'ip', 1_000_000);
  assert.equal(first.ok, true);
  assert.equal(first.coalesced, false);
  assert.equal(room.bursts.length, 1);
  assert.ok(socket.sent.at(-1).bursts?.some((burst) => burst.kind === 'bell'));

  const limited = room.submitBurst({ kind: 'cast', clientId: 'a', meta: { spell: 'rain' } }, 'ip', 1_000_100);
  assert.deepEqual(limited, { ok: false, reason: 'rate-limited' });

  const queued = room.submitBurst({ kind: 'bell', clientId: 'b', meta: { label: 'E4' } }, 'ip', 1_000_200);
  const coalesced = room.submitBurst({ kind: 'bell', clientId: 'c', meta: { label: 'G4' } }, 'ip', 1_000_300);
  assert.equal(queued.coalesced, true);
  assert.equal(coalesced.coalesced, true);
  assert.equal(room.pendingBursts.get('bell').meta.count, 2);

  clearTimeout(room.burstFlushTimer);
  room.burstFlushTimer = null;
  room.flushBurst(1_001_000);
  assert.equal(room.bursts.length, 2);
  assert.equal(room.bursts[1].meta.label, 'G4');
});

test('burst history is memory-only and capped to the last twenty', () => {
  const state = fakeState();
  const room = new PresenceRoom(state);
  for (let index = 0; index < 25; index += 1) {
    room.publishBurst({ kind: 'cast', at: 10_000 + index * 1_000, by: { noun: index }, meta: { spell: 'confetti' } });
  }
  assert.equal(room.bursts.length, 20);
  assert.equal(room.bursts[0].by.noun, 5);
  assert.equal(state.storage.values.size, 0, 'bursts never touch DO storage');
});

test('invalid burst kinds are rejected as bad requests', async () => {
  const room = new PresenceRoom(fakeState());
  const response = await room.fetch(new Request('https://presence.test/burst', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind: 'anything-goes' }),
  }));
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { ok: false, reason: 'invalid-kind' });
});

function connect(room, sessionId, kind = 'human', listen = 'full') {
  const socket = new FakeWebSocket();
  room.connections.set(sessionId, {
    id: sessionId,
    sessionId,
    ws: socket,
    lastSeen: Date.now(),
    listen,
    lastSentAt: 0,
    lastPublic: '',
    lastYouSig: '',
    lastYouAt: 0,
  });
  room.visitors.set(sessionId, { ...visitor(sessionId), kind, joinedAt: new Date(Date.now() + room.visitors.size).toISOString() });
  return socket;
}

test('humans are listed before a crowd of older agents', () => {
  const room = new PresenceRoom(fakeState());
  for (let i = 0; i < 60; i += 1) {
    const id = `agent-${i}`;
    room.visitors.set(id, { ...visitor(id), kind: 'agent', joinedAt: new Date(1_000 + i).toISOString(), agentRoom: i < 3 ? '/play' : undefined });
  }
  room.visitors.set('human-new', { ...visitor('human-new'), kind: 'human', joinedAt: new Date(9_000).toISOString(), currentPath: '/catan/daily' });
  const snapshot = room.snapshotFor();
  assert.equal(snapshot.sessions.length, 50);
  assert.equal(snapshot.sessions[0].kind, 'human');
  assert.equal(snapshot.sessions.filter((row) => row.kind === 'human').length, 1);
  assert.equal(snapshot.agentsSummary.total, 60);
  assert.equal(snapshot.agentsSummary.byRoom['/play'], 3);
  assert.equal(snapshot.agentsSummary.byRoom.reading, 57);
});

test('agents may name an allowlisted room and nothing else', () => {
  const room = new PresenceRoom(fakeState());
  room.visitors.set('agent-1', { ...visitor('agent-1'), kind: 'agent' });
  room.applyVisitorPatch('agent-1', { currentPath: '/catan/daily/', mood: 'curious', where: 'desk', walletAddress: 'tz1secret' });
  const view = room.toPublicView(room.visitors.get('agent-1'));
  assert.equal(view.currentPath, '/catan/daily');
  assert.equal(view.mood, undefined);
  assert.equal(view.where, undefined);
  assert.equal(view.walletAddress, undefined);
  room.applyVisitorPatch('agent-1', { currentPath: '/secret/notes' });
  assert.equal(room.visitors.get('agent-1').agentRoom, undefined);
  room.applyVisitorPatch('agent-1', { currentPath: '/wellspring/' });
  assert.equal(room.toPublicView(room.visitors.get('agent-1')).currentPath, '/wellspring');
});

test('public fan-out is serialized once and agents do not get the fast stream', () => {
  const room = new PresenceRoom(fakeState());
  const human = connect(room, 'human-1', 'human');
  const agent = connect(room, 'agent-1', 'agent');
  const counts = connect(room, 'agent-2', 'agent', 'counts');
  room.broadcast();
  assert.equal(human.sent.length, 1);
  assert.equal(agent.sent.length, 1);
  assert.equal(counts.sent.length, 1);
  assert.deepEqual(Object.keys(counts.sent[0]).sort(), ['agents', 'humans', 'tug']);
  assert.equal(agent.sent[0].you, undefined);
  assert.ok(human.sent[0].you);
  const before = agent.sent.length;
  room.broadcast();
  assert.equal(agent.sent.length, before);
  assert.equal(counts.sent.length, 1);
});

test('one IP cannot pin the rope by renaming machine pullers', async () => {
  const room = new PresenceRoom(fakeState());
  const origin = { ip: '203.0.113.8' };
  let accepted = 0;
  for (let i = 0; i < 10; i += 1) {
    const result = await room.applyTugPull('machine', `Play ${i}`, origin);
    if (result.ok) accepted += 1;
  }
  assert.equal(accepted, 2);
  assert.equal(room.tug.machinePulls, 2);
  assert.ok(room.tug.knot < 0.3);
});

test('seen keys expire out of a bounded index', async () => {
  const state = fakeState();
  state.storage.delete = async (key) => { state.storage.values.delete(key); };
  const room = new PresenceRoom(state);
  const old = await room.checkAndMarkSeen('old-sid');
  assert.equal(old, false);
  state.storage.values.set('seen:old-sid', Date.now() - (15 * 24 * 60 * 60 * 1000));
  const index = state.storage.values.get('seen:index');
  index[0].at = Date.now() - (15 * 24 * 60 * 60 * 1000);
  const again = await room.checkAndMarkSeen('new-sid');
  assert.equal(again, false);
  assert.equal(state.storage.values.has('seen:old-sid'), false);
  assert.equal(state.storage.values.get('seen:index').some((row) => row.sid === 'new-sid'), true);
});

test('tug emits a burst only when the live knot crosses the threshold', async () => {
  const room = new PresenceRoom(fakeState());
  const now = Date.now();
  room.tug = { humanPulls: 0, machinePulls: 0, knot: 0.59, updatedAt: now };
  await room.applyTugPull('machine', 'agent-sol');
  assert.equal(room.bursts.at(-1)?.kind, 'tug');
  assert.equal(room.bursts.at(-1)?.meta.side, 'machine');
});
