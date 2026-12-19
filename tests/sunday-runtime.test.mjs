import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';
import * as protocol from '../public/sunday/protocol.mjs';

const source = readFileSync(new URL('../public/sunday/runtime.mjs', import.meta.url), 'utf8')
  .replace(/^import .*;\n/gm, '');

// Real runtime listeners and mappings, with controllable audio permission/timers.
function mount(t, kind, { delayed = false } = {}) {
  const dom = new JSDOM(`<main><button data-enable>Enable sound</button><div class="instrument-surface" tabindex="0" data-kind="${kind}"><svg><circle data-play-mark/><g data-hand/></svg></div><p data-status role="status"></p><button data-mute>Mute sound</button><button data-stop>Stop</button><button data-demo>Play score</button><button data-hold-toggle aria-pressed="false">Start warmth</button><button data-note="60">C</button><button data-step="1">Next</button><button data-step="-1">Previous</button></main>`, { url: 'https://pointcast.xyz/sunday/' + kind + '/', pretendToBeVisual: true });
  const { window } = dom, document = window.document;
  let now = 0, counter = 0, resolveResume;
  const pendingResume = new Promise(resolve => { resolveResume = resolve; });
  const timers = new Map(), instances = [];
  class Audio {
    constructor() { this.context = null; this.muted = false; this.armed = false; this.hold = null; this.lastError = ''; this.generation = 0; this.notes = []; this.holdStarts = 0; this.holdEnds = 0; this.stops = 0; instances.push(this); }
    async unlock() {
      const token = this.generation;
      if (this.muted) return false;
      this.context ||= { state: delayed ? 'suspended' : 'running', currentTime: now / 1000 };
      if (delayed) await pendingResume;
      this.context.state = 'running';
      if (token !== this.generation || this.muted) return false;
      this.armed = true; return true;
    }
    trigger(note) { if (!this.armed || this.muted) return false; this.notes.push(note); return true; }
    beginHold() { if (!this.armed || this.hold) return false; this.hold = {}; this.holdStarts++; return true; }
    endHold() { if (!this.hold) return false; this.hold = null; this.holdEnds++; return true; }
    stop() { this.generation++; this.armed = false; this.hold = null; this.stops++; }
    setMuted(value) { this.muted = value; if (value) this.stop(); }
  }
  const setTimer = (fn, ms, repeat) => { const id = ++counter; timers.set(id, { fn, ms, repeat }); return id; };
  vm.runInNewContext(source, {
    ...protocol, SundayAudio: Audio, document, window, navigator: window.navigator,
    performance: { now: () => now }, matchMedia: () => ({ matches: false }),
    setTimeout: (fn, ms) => setTimer(fn, ms, false), clearTimeout: id => timers.delete(id),
    setInterval: (fn, ms) => setTimer(fn, ms, true), clearInterval: id => timers.delete(id),
    console,
  }, { filename: 'runtime.mjs' });
  const stage = document.querySelector('.instrument-surface'), capture = new Set();
  stage.getBoundingClientRect = () => ({ left: 0, top: 0, width: 700, height: 560 });
  stage.setPointerCapture = id => capture.add(id);
  stage.hasPointerCapture = id => capture.has(id);
  stage.releasePointerCapture = id => capture.delete(id);
  const pointer = (type, properties = {}) => {
    const event = new window.Event(type, { bubbles: true, cancelable: true });
    Object.assign(event, { isPrimary: true, pointerId: 1, pointerType: 'mouse', clientX: 350, clientY: 270, button: 0 }, properties);
    stage.dispatchEvent(event);
  };
  const key = (type, value, target = stage) => target.dispatchEvent(new window.KeyboardEvent(type, { key: value, bubbles: true, cancelable: true }));
  const click = name => document.querySelector(`[data-${name}]`).click();
  const flush = async () => { await new Promise(resolve => setImmediate(resolve)); };
  const advance = ms => {
    now += ms;
    if (instances[0].context) instances[0].context.currentTime = now / 1000;
    for (const [id, timer] of [...timers]) if (timer.ms <= ms && timers.has(id)) { if (!timer.repeat) timers.delete(id); timer.fn(); }
  };
  t.after(() => { window.dispatchEvent(new window.Event('pagehide')); dom.window.close(); });
  return { document, window, stage, engine: instances[0], timers, pointer, key, click, flush, advance, resume: resolveResume };
}

test('a released pointer hold cannot restart after delayed audio permission', async t => {
  const h = mount(t, 'cup', { delayed: true });
  h.pointer('pointerdown', { pointerType: 'mouse' }); h.pointer('pointerup', { pointerType: 'mouse' }); h.resume(); await h.flush();
  assert.equal(h.engine.holdStarts, 0);
  assert.equal(h.stage.dataset.active, 'false');
  assert.equal(h.document.querySelector('[data-hold-toggle]').getAttribute('aria-pressed'), 'false');
});

test('pointer cancellation prevents delayed taps and ignores a second pointer', async t => {
  const h = mount(t, 'window', { delayed: true });
  h.pointer('pointerdown', { pointerType: 'mouse' }); h.pointer('pointerdown', { pointerId: 2, pointerType: 'touch', isPrimary: false });
  h.pointer('pointercancel'); h.resume(); await h.flush();
  assert.equal(h.engine.notes.length, 0);
  assert.ok(h.engine.stops > 0);
});

test('a manual gesture takes over even while the written score is waiting for audio permission', async t => {
  const h = mount(t, 'window', { delayed: true });
  h.click('demo'); h.pointer('pointerdown', { pointerType: 'mouse' }); h.pointer('pointerup', { pointerType: 'mouse' }); h.resume(); await h.flush();
  assert.equal(h.engine.notes.length, 1, 'only the requested window tap should play');
  assert.equal(h.document.querySelector('[data-demo]').disabled, false);
});

test('keyboard cup hold releases on keyup and focus loss', async t => {
  const h = mount(t, 'cup');
  h.stage.focus(); h.key('keydown', ' '); await h.flush();
  assert.equal(h.engine.holdStarts, 1);
  h.key('keyup', ' ');
  assert.equal(h.engine.holdEnds, 1);
  h.key('keydown', 'Enter'); await h.flush();
  h.stage.dispatchEvent(new h.window.Event('blur'));
  assert.equal(h.engine.hold, null);
  assert.equal(h.stage.dataset.active, 'false');
});

test('cup toggle has a single-click release and reports seconds rather than milliseconds', async t => {
  const h = mount(t, 'cup');
  h.click('hold-toggle'); await h.flush(); h.advance(1500);
  assert.match(h.document.querySelector('[data-status]').textContent, /1 seconds/);
  assert.equal(h.document.querySelector('[data-hold-toggle]').getAttribute('aria-pressed'), 'true');
  h.click('hold-toggle');
  assert.equal(h.engine.hold, null);
  assert.equal(h.document.querySelector('[data-hold-toggle]').getAttribute('aria-pressed'), 'false');
});

test('Escape, visibility loss, window blur and mute each cancel an active score', async t => {
  for (const reason of ['escape', 'hidden', 'blur', 'mute']) {
    const h = mount(t, 'clock');
    h.click('demo'); await h.flush();
    assert.equal(h.document.querySelector('[data-demo]').disabled, true);
    if (reason === 'escape') h.key('keydown', 'Escape', h.document);
    if (reason === 'hidden') { Object.defineProperty(h.document, 'hidden', { configurable: true, value: true }); h.document.dispatchEvent(new h.window.Event('visibilitychange')); }
    if (reason === 'blur') h.window.dispatchEvent(new h.window.Event('blur'));
    if (reason === 'mute') h.click('mute');
    const count = h.engine.notes.length;
    h.advance(2000);
    assert.equal(h.engine.notes.length, count, reason);
    assert.equal(h.document.querySelector('[data-demo]').disabled, false, reason);
    assert.equal(h.engine.armed, false, reason);
  }
});

test('native equivalent controls play seam and clock without a drag gesture', async t => {
  for (const kind of ['seam', 'clock']) {
    const h = mount(t, kind);
    h.click('step'); await h.flush();
    assert.equal(h.engine.notes.length, 1, kind);
    h.key('keydown', 'ArrowLeft'); await h.flush();
    assert.equal(h.engine.notes.length, 2, kind);
    assert.ok(h.engine.notes.every(note => Number.isFinite(note.midi)));
  }
});

test('sound remains silent after mute until unmuted and deliberately played', async t => {
  const h = mount(t, 'window');
  h.click('note'); await h.flush();
  assert.equal(h.engine.notes.length, 1);
  h.click('mute'); h.click('note'); await h.flush();
  assert.equal(h.engine.notes.length, 1);
  h.click('mute'); await h.flush();
  assert.equal(h.engine.notes.length, 1);
  h.click('note'); await h.flush();
  assert.equal(h.engine.notes.length, 2);
});

test('muted sweeps do not announce notes that were never played', async t => {
  const h = mount(t, 'seam');
  h.click('mute');
  h.pointer('pointerdown', { clientX: 100 }); await h.flush();
  h.pointer('pointermove', { clientX: 590 });
  assert.equal(h.engine.notes.length, 0);
  assert.match(h.document.querySelector('[data-status]').textContent, /muted/i);
});

test('mobile interruption protection survives a back-forward cache restore', async t => {
  const h = mount(t, 'cup');
  h.window.dispatchEvent(new h.window.Event('pagehide'));
  h.window.dispatchEvent(new h.window.Event('pageshow'));
  h.click('hold-toggle'); await h.flush();
  assert.ok(h.engine.hold);
  h.engine.context.state = 'interrupted';
  h.advance(500);
  assert.equal(h.engine.hold, null);
  assert.equal(h.stage.dataset.active, 'false');
});

test('first touch explains native activation without opening audio; Enable then permits all four touch gestures', async t => {
  for (const kind of ['window', 'seam', 'cup', 'clock']) {
    const h = mount(t, kind), touch = { pointerType: 'touch' };
    h.pointer('pointerdown', touch); h.pointer('pointermove', { ...touch, clientX: 590 }); h.pointer('pointerup', touch);
    await h.flush();
    assert.equal(h.engine.context, null, kind + ': first touch must not enter a stalled resume');
    assert.equal(h.engine.notes.length, 0);
    assert.equal(h.engine.holdStarts, 0);
    assert.equal(h.stage.hasPointerCapture(1), false);
    assert.match(h.document.querySelector('[data-status]').textContent, /Tap Enable sound/);
    h.click('enable'); await h.flush();
    assert.equal(h.engine.context.state, 'running');
    assert.equal(h.engine.notes.length, 0, 'enabling is silent');
    assert.equal(h.document.querySelector('[data-enable]').disabled, true);
    assert.equal(h.document.querySelector('[data-enable]').textContent, 'Sound enabled');
    h.pointer('pointerdown', { ...touch, clientX: kind === 'seam' ? 100 : 350, clientY: kind === 'clock' ? 100 : 270 });
    await h.flush();
    if (kind === 'seam' || kind === 'clock') h.pointer('pointermove', { ...touch, clientX: 590, clientY: 270 });
    if (kind === 'cup') assert.equal(h.engine.holdStarts, 1); else assert.ok(h.engine.notes.length > 0, kind);
    h.pointer('pointerup', touch);
    if (kind === 'cup') assert.equal(h.engine.holdEnds, 1);
  }
});

test('interruption watcher does not cancel a pending first native activation', async t => {
  const h = mount(t, 'cup', { delayed: true });
  h.click('enable'); await h.flush();
  h.pointer('pointerdown', { pointerType: 'touch' }); h.pointer('pointerup', { pointerType: 'touch' });
  h.advance(1000);
  assert.equal(h.engine.stops, 0);
  assert.equal(h.engine.armed, false);
  assert.equal(h.document.querySelector('[data-enable]').disabled, false);
  h.resume(); await h.flush();
  assert.equal(h.document.querySelector('[data-enable]').disabled, true);
  h.pointer('pointerdown', { pointerType: 'touch' }); await h.flush();
  assert.equal(h.engine.holdStarts, 1);
});

test('cancellation during pending activation leaves the enable button retryable and touch gated', async t => {
  const h = mount(t, 'window', { delayed: true });
  h.click('enable'); h.click('stop'); h.resume(); await h.flush();
  assert.equal(h.engine.armed, false);
  assert.equal(h.document.querySelector('[data-enable]').disabled, false);
  h.pointer('pointerdown', { pointerType: 'touch' }); await h.flush();
  assert.equal(h.engine.notes.length, 0);
  assert.match(h.document.querySelector('[data-status]').textContent, /Tap Enable sound/);
  h.click('enable'); await h.flush();
  assert.equal(h.document.querySelector('[data-enable]').disabled, true);
});
