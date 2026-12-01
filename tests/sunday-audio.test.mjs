import test from 'node:test';
import assert from 'node:assert/strict';
import { SundayAudio, synthesize } from '../public/sunday/engine.mjs';
import { windowNote, seamCrossings, clockCrossings, createScore, validateScore, demoScore, serializeScore, CUP_STAGES, SLUGS, LIMITS } from '../public/sunday/protocol.mjs';

class Param {
  constructor(value = 0) { this.value = value; this.events = []; }
  setValueAtTime(value, at) { this.events.push(['set', value, at]); this.value = value; }
  linearRampToValueAtTime(value, at) { this.events.push(['ramp', value, at]); }
  cancelScheduledValues(at) { this.events.push(['cancel', at]); }
  cancelAndHoldAtTime(at) { this.events.push(['hold', at]); }
}
class Node {
  constructor(kind) { this.kind = kind; this.gain = new Param(); this.frequency = new Param(); this.stops = []; this.connections = []; }
  connect(node) { this.connections.push(node); }
  disconnect() { this.disconnected = true; }
  start(at) { this.started = at; }
  stop(at) { this.stops.push(at); }
  finish() { this.onended?.(); }
}
class FakeContext {
  constructor() { this.state = 'suspended'; this.currentTime = 0; this.sampleRate = 8000; this.destination = {}; this.nodes = []; this.resumes = 0; }
  makeNode(kind) { const node = new Node(kind); this.nodes.push(node); return node; }
  createGain() { return this.makeNode('gain'); }
  createOscillator() { return this.makeNode('oscillator'); }
  createBufferSource() { return this.makeNode('buffer'); }
  createBuffer(channels, length, sampleRate) { const data = new Float32Array(length); return { numberOfChannels: channels, length, sampleRate, getChannelData: () => data }; }
  async resume() { this.resumes++; this.state = 'running'; }
  async close() { this.state = 'closed'; }
}
const fakeTimers = () => ({ jobs: new Map(), id: 0, setTimeout(fn, ms) { const id = ++this.id; this.jobs.set(id, { fn, ms }); return id; }, clearTimeout(id) { this.jobs.delete(id); } });
function setup() { const context = new FakeContext(), timers = fakeTimers(); return { context, timers, audio: new SundayAudio({ contextFactory: () => context, timers }) }; }


test('window mapping uses five pitches and three distinct octaves; clamps invalid coordinates', () => {
  assert.equal(windowNote(0, 1).midi, 60);
  assert.equal(windowNote(1, 0).midi, 93);
  assert.equal(windowNote(0.21, 0.5).midi, 74);
  assert.deepEqual(windowNote(-10, 10), windowNote(0, 1));
  assert.ok(Number.isFinite(windowNote(NaN, Infinity).midi));
});

test('seam crosses all nine threads in order, reverses voicing and spaces fast plucks', () => {
  const forward = seamCrossings(0, 1, 1), backward = seamCrossings(1, 0, 1);
  assert.equal(forward.length, 9); assert.equal(backward.length, 9);
  assert.equal(forward[0].thread, 0); assert.equal(backward[0].thread, 8);
  assert.equal(forward[8].midi - backward[0].midi, 12);
  assert.equal(forward[8].offsetMs, 360);
  assert.ok(forward.every(note => note.velocity <= 0.85));
  assert.equal(seamCrossings(0.1, 0.1).length, 0);
  assert.deepEqual(seamCrossings(0, 0.1).map(n => n.thread), [0]);
  assert.equal(seamCrossings(0.1, 0.19).length, 0);
});

test('clock crossings wrap both ways and never duplicate departure boundaries', () => {
  assert.deepEqual(clockCrossings(350, 10).map(n => n.step), [0]);
  assert.deepEqual(clockCrossings(10, 350).map(n => n.step), [0]);
  assert.deepEqual(clockCrossings(0, 30).map(n => n.step), [1]);
  assert.deepEqual(clockCrossings(0, 330).map(n => n.step), [11]);
  assert.equal(clockCrossings(0, 180).length, 6);
  assert.equal(clockCrossings(30, 30).length, 0);
  assert.equal(clockCrossings(NaN, 10).length, 0);
});

test('four authored scores are deterministic, canonical and musically distinct', () => {
  const scores = SLUGS.map(slug => demoScore(slug));
  assert.equal(new Set(scores.map(score => JSON.stringify(score.events))).size, 4);
  for (const slug of SLUGS) {
    const a = serializeScore(demoScore(slug));
    assert.equal(a, serializeScore(demoScore(slug)));
    assert.equal(a, serializeScore(JSON.parse(a)));
  }
  assert.equal(demoScore('cup').events.length, 5);
  assert.equal(demoScore('cup').durationMs, 14000);
});

test('score parser rejects foreign versions, excessive duration, malformed notes and >12 overlapping voices', () => {
  const score = demoScore('window');
  for (const edit of [{ version: 2 }, { engine: 'foreign' }, { durationMs: 1 }, { unexpected: true }]) assert.throws(() => validateScore({ ...score, ...edit }));
  assert.throws(() => createScore('unknown', score.events));
  assert.throws(() => createScore('window', [{ ...score.events[0], durationMs: 12000 }]));
  assert.equal(createScore('cup', [{ ...score.events[0], durationMs: 12000 }]).durationMs, 12000);
  assert.throws(() => createScore('window', []));
  assert.throws(() => createScore('window', Array(257).fill(score.events[0])));
  assert.throws(() => createScore('window', Array(13).fill(score.events[0])));
  assert.throws(() => createScore('window', [{ ...score.events[0], midi: NaN }]));
  assert.throws(() => createScore('window', [{ ...score.events[0], atMs: 119999 }]));
  assert.throws(() => validateScore({ ...score, events: [{ ...score.events[0], url: 'https://example.invalid' }] }));
});

test('score normalizes event order and permits twelve notes ending at a new onset', () => {
  const first = Array.from({ length: 12 }, (_, i) => ({ atMs: 0, midi: 60 + i, velocity: 0.5, durationMs: 100 }));
  const second = { atMs: 100, midi: 60, velocity: 0.5, durationMs: 100 };
  const score = createScore('window', [second, ...first.reverse()]);
  assert.equal(score.events[0].midi, 60); assert.equal(score.durationMs, 200);
});

test('audio is uninitialized and silent until an explicit successful unlock', async () => {
  const { audio, context } = setup();
  assert.equal(audio.diagnostics().state, 'uninitialized');
  assert.equal(audio.trigger({ instrument: 'window', midi: 72 }), false);
  assert.equal(context.nodes.length, 0);
  assert.equal(await audio.unlock(), true);
  assert.equal(context.resumes, 1);
  assert.equal(audio.trigger({ instrument: 'window', midi: 72 }), true);
  assert.equal(audio.diagnostics().activeVoices, 1);
});

test('cancellation invalidates an in-flight resume, preventing delayed sound', async () => {
  const { audio, context } = setup();
  let resolve;
  context.resume = () => new Promise(r => { resolve = () => { context.state = 'running'; r(); }; });
  const pending = audio.unlock(); audio.stop(); resolve();
  assert.equal(await pending, false);
  assert.equal(audio.trigger({ instrument: 'window', midi: 60 }), false);
});

test('resume failure is recoverable and never schedules a note', async () => {
  const { audio, context } = setup();
  context.resume = async () => { throw new Error('NotAllowedError'); };
  assert.equal(await audio.unlock(), false);
  assert.match(audio.diagnostics().lastError, /Sound could not start/);
  assert.equal(audio.trigger({ instrument: 'window' }), false);
  context.resume = async () => { context.state = 'running'; };
  assert.equal(await audio.unlock(), true);
});

test('polyphony counts actual and future sources, caps at 12 and frees ended nodes', async () => {
  const { audio, context } = setup(); await audio.unlock();
  for (let i = 0; i < 12; i++) assert.equal(audio.trigger({ instrument: 'clock', midi: 60 + i, delayMs: 500 }), true);
  assert.equal(audio.trigger({ instrument: 'window', midi: 60 }), false);
  assert.equal(audio.diagnostics().peakVoices, 12);
  const sources = context.nodes.filter(node => node.kind === 'buffer');
  sources[0].finish();
  assert.equal(audio.trigger({ instrument: 'seam', midi: 60 }), true);
  assert.equal(audio.diagnostics().activeVoices, 12);
});

test('hold schedules distinct harmonic stages and always has an audio-clock deadline', async () => {
  const { audio, context, timers } = setup(); await audio.unlock();
  assert.equal(audio.beginHold(), true); assert.equal(audio.beginHold(), false);
  const sources = context.nodes.filter(node => node.kind === 'oscillator');
  assert.equal(sources.length, 5);
  assert.deepEqual(sources.map(node => node.started), CUP_STAGES.map(stage => stage.atMs / 1000));
  assert.ok(sources.every(node => node.stops[0] === 31.5));
  assert.equal([...timers.jobs.values()][0].ms, LIMITS.maxHoldMs);
  context.currentTime = 2; audio.endHold();
  assert.equal(timers.jobs.size, 0); assert.equal(audio.diagnostics().holding, false);
  assert.equal(sources[0].stops.at(-1), 3.5);
  assert.equal(sources[2].stops.at(-1), 2);
});

test('mute cancels pending voices and unmuting alone never resumes playback', async () => {
  const { audio, context } = setup(); await audio.unlock(); audio.beginHold();
  audio.trigger({ instrument: 'clock', delayMs: 500 });
  context.currentTime = 0.2; audio.setMuted(true);
  assert.equal(audio.diagnostics().masterGain, 0);
  assert.equal(audio.diagnostics().holding, false);
  assert.equal(audio.trigger({ instrument: 'window' }), false);
  for (const source of context.nodes.filter(n => ['buffer', 'oscillator'].includes(n.kind))) assert.ok(source.stops.at(-1) <= 0.24 + 1e-7);
  audio.setMuted(false);
  assert.equal(audio.trigger({ instrument: 'window' }), false);
  assert.equal(await audio.unlock(), true);
});

test('master and voice gain automation cannot exceed documented limits', async () => {
  const { audio, context } = setup(); await audio.unlock();
  audio.trigger({ instrument: 'window', midi: 100000, velocity: 100000 });
  audio.trigger({ instrument: 'cup', midi: 60, velocity: 100000 });
  assert.equal(audio.master.gain.value, 0.2);
  for (const node of context.nodes.filter(n => n.kind === 'gain' && n !== audio.master)) {
    for (const [type, value] of node.gain.events) if (type === 'set' || type === 'ramp') assert.ok(value >= 0 && value <= 0.075);
  }
});

test('buffer synthesis is deterministic, distinct, bounded and fades both ends', () => {
  const context = new FakeContext();
  for (const kind of ['window', 'seam', 'clock']) {
    const a = synthesize(context, kind, 60, 0.7, 0.2).getChannelData(0);
    const b = synthesize(context, kind, 60, 0.7, 0.2).getChannelData(0);
    assert.deepEqual(a, b);
    assert.equal(Math.abs(a[0]), 0); assert.equal(Math.abs(a.at(-1)), 0);
    assert.ok(a.every(value => Number.isFinite(value) && Math.abs(value) <= 1));
    assert.ok(a.some(value => Math.abs(value) > 0.01));
  }
  assert.notDeepEqual(synthesize(context, 'window', 60, 0.7, 0.2).getChannelData(0), synthesize(context, 'clock', 60, 0.7, 0.2).getChannelData(0));
});

test('disposal clears voices, closes context and is final', async () => {
  const { audio, context } = setup(); await audio.unlock(); audio.beginHold(); await audio.dispose();
  assert.equal(context.state, 'closed'); assert.equal(audio.diagnostics().activeVoices, 0);
  assert.equal(await audio.unlock(), false);
});
