import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const page = readFileSync(new URL('../public/sunday/workbench/index.html', import.meta.url), 'utf8');
const script = page.match(/<script id="workbench-audio">([\s\S]+?)<\/script>/)[1];
const RATE = 24000;

class Param {
  constructor() { this.events = []; }
  setValueAtTime(value, time) { this.events.push(['set', value, time]); }
  linearRampToValueAtTime(value, time) { this.events.push(['ramp', value, time]); }
  cancelScheduledValues(time) { this.events.push(['cancel', time]); }
}

class AudioNode {
  constructor() {
    this.frequency = new Param();
    this.gain = new Param();
    this.starts = [];
    this.stops = [];
  }
  connect(target) { this.target = target; }
  disconnect() { this.disconnected = true; }
  start(...args) { this.starts.push(args); }
  stop(...args) { this.stops.push(args); }
}

class AudioGraph extends EventTarget {
  state = 'running';
  currentTime = 0;
  sources = [];
  destination = new AudioNode();
  createGain() { return new AudioNode(); }
  createOscillator() { return this.createBufferSource(); }
  createBufferSource() {
    const source = new AudioNode();
    this.sources.push(source);
    return source;
  }
  createBuffer(channels, length, sampleRate) {
    const pcm = new Float32Array(length);
    return { sampleRate, getChannelData: () => pcm };
  }
}

function fixture() {
  const graph = new AudioGraph();
  const window = new EventTarget();
  const document = new EventTarget();
  document.hidden = false;
  window.AudioContext = function () { return graph; };
  vm.runInNewContext(script, { window, document, setTimeout, clearTimeout });
  return { graph, window, document, engine: window.WorkbenchAudio };
}

// The onset threshold uses 20 consecutive silent frames, long enough to ignore
// the waveform's zero crossings and short enough to retain the first frame.
function attackFrames(pcm) {
  const attacks = [];
  let zeros = 20;
  pcm.forEach((value, frame) => {
    if (value === 0) zeros++;
    else {
      if (zeros >= 20) attacks.push(frame - 1);
      zeros = 0;
    }
  });
  return attacks;
}

test('circuit renders four nested bars, with the motif restored in exactly forty attacks', async () => {
  const { engine, graph } = fixture();
  assert.equal(await engine.start('circuit'), true);
  const source = graph.sources[0];
  const pcm = source.buffer.getChannelData(0);
  assert.equal(source.buffer.sampleRate, RATE);
  assert.equal(pcm.length, 8 * RATE);
  const masks = ['1000100010001000', '1010101010101010', '1110111011101110', '1111111111111111'];
  const expected = masks.join('').split('').flatMap((v, i) => v === '1' ? [i * 3000] : []);
  assert.deepEqual(attackFrames(pcm), expected);
  // Every pitch in the complete final motif must have the prescribed signal.
  const midi = [60,67,64,69,72,67,62,65,69,72,74,69,67,64,62,60];
  for (let slot = 0; slot < 16; slot++) {
    const hz = 440 * 2 ** ((midi[slot] - 69) / 12);
    const i = 500;
    const theta = 2 * Math.PI * hz * i / RATE;
    const amplitude = 0.24 * Math.sin(Math.PI * i / 1919) ** 2 * Math.exp(-3 * i / 1920);
    const sample = amplitude * (Math.sin(theta) + 0.25 * Math.sin(2 * theta));
    assert.ok(Math.abs(pcm[144000 + slot * 3000 + i] - sample) < 1e-7);
  }
  graph.currentTime = 2.3;
  assert.equal(engine.elapsed(), 2.3);
  graph.currentTime = 8;
  assert.equal(engine.active(), false);
  assert.equal(engine.elapsed(), 8);
  assert.ok(source.disconnected);
});

test('espresso keeps a fixed pair period and timbre as its offbeat advances', async () => {
  const { engine, graph } = fixture();
  await engine.start('espresso');
  const pcm = graph.sources[0].buffer.getChannelData(0);
  const attacks = attackFrames(pcm);
  assert.equal(pcm.length, 230400);
  assert.equal(attacks.length, 32);
  const firstPulse = pcm.slice(0, 1920);
  for (let pair = 0; pair < 16; pair++) {
    const a = attacks[2 * pair], b = attacks[2 * pair + 1];
    const ratio = (30 - pair) / 15;
    assert.equal(a, pair * 14400);
    assert.equal(b - a, Math.round(14400 * ratio / (1 + ratio)));
    assert.deepEqual(pcm.slice(b, b + 1920), firstPulse);
  }
});

test('release one frame before a new attack produces silence with no release source', async () => {
  const { engine, graph } = fixture();
  await engine.start('circuit');
  graph.currentTime = 59999 / RATE;
  engine.stop();
  assert.equal(graph.sources.length, 1);
  assert.equal(graph.sources[0].disconnected, true);
  assert.equal(engine.active(), false);
  assert.equal(engine.elapsed(), 0);
});

test('releasing inside a note reads at most 20 ms and ends at its final sample', async () => {
  const { engine, graph } = fixture();
  await engine.start('circuit');
  graph.currentTime = (12000 + 1800) / RATE;
  engine.stop();
  assert.equal(graph.sources.length, 2);
  const tail = graph.sources[1];
  assert.equal(tail.buffer, graph.sources[0].buffer);
  const [at, offset, duration] = tail.starts[0];
  assert.equal(at, graph.currentTime);
  assert.equal(offset, graph.currentTime);
  assert.ok(Math.abs(duration * RATE - 120) < 1e-9);
  assert.deepEqual(tail.target.gain.events.at(-1), ['ramp', 0, at + duration]);
  tail.onended();
  assert.equal(tail.disconnected, true);
});

test('Meridian uses 220 Hz centered carriers, bounded stops and a continuous pair', async () => {
  const { engine, graph } = fixture();
  assert.equal(await engine.start('meridian', {gap: 0.25}), true);
  assert.deepEqual(graph.sources.map(s => s.frequency.events[0][1]), [219.5, 220.5]);
  assert.deepEqual(graph.sources.map(s => s.stops.at(-1)), [[16], [16]]);
  graph.currentTime = 1;
  engine.setGap(2);
  assert.deepEqual(graph.sources.map(s => s.frequency.events.at(-1)), [['set', 218, 1], ['set', 222, 1]]);
  engine.setGap(-2);
  assert.deepEqual(graph.sources.map(s => s.frequency.events.at(-1)[1]), [220, 220]);
  engine.setGap(NaN);
  assert.equal(graph.sources.length, 2);
  engine.stop();
  assert.deepEqual(graph.sources.map(s => s.stops.at(-1)), [[1.02], [1.02]]);
  graph.sources[0].onended();
  assert.ok(graph.sources.every(s => s.disconnected));
});

test('only the latest start awaiting audio can sound; a gap edit during startup is retained', async () => {
  const { engine, graph } = fixture();
  graph.state = 'suspended';
  const unlocks = [];
  graph.resume = () => new Promise(resolve => { unlocks.push(resolve); });
  const first = engine.start('espresso');
  const latest = engine.start('meridian', {gap: 0});
  engine.setGap(0.75);
  graph.state = 'running';
  unlocks.forEach(resolve => resolve());
  assert.equal(await first, false);
  assert.equal(await latest, true);
  assert.deepEqual(graph.sources.map(s => s.frequency.events[0][1]), [218.5, 221.5]);
});

test('hidden while resume is pending invalidates the gesture permanently', async () => {
  const { engine, graph, document } = fixture();
  graph.state = 'suspended';
  let unlock;
  graph.resume = () => new Promise(resolve => { unlock = resolve; });
  const pending = engine.start('circuit');
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(await pending, false);
  document.hidden = false;
  graph.state = 'running';
  unlock();
  await Promise.resolve();
  assert.equal(engine.active(), false);
  assert.equal(graph.sources.length, 0);
});

test('blur and hardware interruption disconnect both oscillators without a delayed tail', async () => {
  const { engine, graph, window } = fixture();
  await engine.start('meridian');
  graph.currentTime = 2;
  window.dispatchEvent(new Event('blur'));
  assert.equal(engine.active(), false);
  await engine.start('meridian');
  graph.state = 'suspended';
  graph.dispatchEvent(new Event('statechange'));
  assert.equal(engine.active(), false);
  assert.ok(graph.sources.every(s => s.disconnected));
});

test('missing or rejected audio reports failure; natural endings never stop a newer performance', async () => {
  const { window, engine, graph } = fixture();
  const ctor = window.AudioContext;
  delete window.AudioContext;
  assert.equal(await engine.start('circuit'), false);
  window.AudioContext = ctor;
  graph.state = 'suspended';
  graph.resume = () => Promise.reject(new Error('blocked'));
  assert.equal(await engine.start('espresso'), false);
  graph.state = 'running';
  assert.equal(await engine.start('circuit'), true);
  const staleEnded = graph.sources[0].onended;
  assert.equal(await engine.start('espresso'), true);
  staleEnded();
  assert.equal(engine.active(), true);
  assert.equal(graph.sources.at(-1).disconnected, undefined);
  assert.equal(await engine.start('__proto__'), false);
});

test('a touch-release unlock supersedes a pending press and remains silent', async () => {
  const { engine, graph } = fixture();
  graph.state = 'suspended';
  const resumes = [];
  graph.resume = () => new Promise(resolve => resumes.push(resolve));
  const abandoned = engine.start('espresso');
  const primed = engine.unlock();
  graph.state = 'running';
  resumes.forEach(resolve => resolve());
  assert.equal(await abandoned, false);
  assert.equal(await primed, true);
  assert.equal(engine.active(), false);
  assert.deepEqual(graph.sources, []);
  assert.equal(await engine.start('espresso'), true);
  assert.equal(await engine.unlock(), true);
  assert.equal(graph.sources.length, 1);
  assert.equal(engine.active(), true);
});

test('a refused unlock returns false and creates no sources', async () => {
  const { engine, graph } = fixture();
  graph.state = 'suspended';
  graph.resume = () => Promise.reject(new Error('blocked'));
  assert.equal(await engine.unlock(), false);
  assert.equal(engine.active(), false);
  assert.deepEqual(graph.sources, []);
});

test('stop, tab hiding and hardware interruption each invalidate pending unlock', async () => {
  for (const event of ['stop', 'hidden', 'interrupted']) {
    const { engine, graph, document } = fixture();
    graph.state = 'suspended';
    let resolve;
    graph.resume = () => new Promise(done => { resolve = done; });
    const primed = engine.unlock();
    if (event === 'stop') engine.stop();
    if (event === 'hidden') {
      document.hidden = true;
      document.dispatchEvent(new Event('visibilitychange'));
      assert.equal(await engine.unlock(), false);
    }
    if (event === 'interrupted') {
      graph.state = 'interrupted';
      graph.dispatchEvent(new Event('statechange'));
    }
    assert.equal(await primed, false);
    graph.state = 'running';
    document.hidden = false;
    resolve();
    await Promise.resolve();
    assert.equal(engine.active(), false);
    assert.deepEqual(graph.sources, []);
  }
});

test('a newer play supersedes a pending unlock', async () => {
  const { engine, graph } = fixture();
  graph.state = 'suspended';
  const resumes = [];
  graph.resume = () => new Promise(resolve => resumes.push(resolve));
  const primed = engine.unlock();
  const playing = engine.start('meridian');
  graph.state = 'running';
  resumes.forEach(resolve => resolve());
  assert.equal(await primed, false);
  assert.equal(await playing, true);
  assert.equal(graph.sources.length, 2);
});

test('Meridian integrates successive beat rates and can freeze at cancellation', async () => {
  const { engine, graph } = fixture();
  graph.currentTime = 8;
  await engine.start('meridian', {gap: 0.25});
  assert.equal(engine.beatPhase(), 0);
  graph.currentTime += 1.25; // 1 Hz, one full cycle plus a quarter
  assert.equal(engine.beatPhase(), 0.25);
  engine.setGap(1);
  assert.equal(engine.beatPhase(), 0.25);
  graph.currentTime += 0.0625; // 4 Hz, one further quarter cycle
  assert.equal(engine.beatPhase(), 0.5);
  engine.setGap(0);
  graph.currentTime += 3;
  assert.equal(engine.beatPhase(), 0.5);
  assert.ok(Math.abs(Math.cos(Math.PI * engine.beatPhase())) < 1e-12);
  engine.setGap(0.25);
  graph.currentTime += 0.5;
  assert.equal(engine.beatPhase(), 0);
  assert.equal(graph.sources.length, 2);
});

test('beat phase resets between performances and expires at the finite deadline', async () => {
  const { engine, graph } = fixture();
  assert.equal(engine.beatPhase(), 0);
  await engine.start('meridian', {gap: 0.5});
  graph.currentTime = 1.375;
  assert.equal(engine.beatPhase(), 0.75);
  engine.stop();
  assert.equal(engine.beatPhase(), 0);
  await engine.start('espresso');
  assert.equal(engine.beatPhase(), 0);
  await engine.start('meridian', {gap: 0.2});
  assert.equal(engine.beatPhase(), 0);
  graph.currentTime += 16;
  assert.equal(engine.beatPhase(), 0);
});
