// Pure zero-dependency Web Audio spatial foley engine for "The long way to midnight".
// Synthesizes nocturnal stop-motion office foley in 3D via HRTF PannerNodes.

import { RUN_DATA } from './run-data.js';

const CONTINUOUS = new Set([
  'fan_whir', 'water_pour', 'chime_roll', 'lamp_creak',
  'mug_slide_start', 'mug_break_free', 'gong_strike',
]);

// 9 inharmonic hammered-brass gong partials: [ratio, amp, decaySec, bloomSec, beatHz]
const GONG_MODES = [
  [1, .42, 9.5, .04, .45], [1.41, .25, 8.6, .14, .85], [1.73, .20, 7.8, .24, 1.15],
  [2.18, .17, 7.0, .38, 1.45], [2.67, .14, 6.1, .50, 1.85], [3.24, .11, 5.2, .58, 2.20],
  [3.89, .085, 4.3, .62, 2.65], [4.62, .062, 3.5, .55, 3.10], [5.45, .045, 2.8, .48, 3.60],
];

// Percussive & mechanical foley recipes: [bursts, modes]
// burst: [dt, amp, freq, q, dur, pink(0/1), ftype?]  mode: [dt, freq, amp, dec, f0?, bend?, type?]
const RECIPES = {
  ledger_lip: [[[0, .42, 2100, 1.4, .008, 0], [0, .24, 950, 2.2, .055, 1]], [[0, 285, .36, .085, 350, .016], [0, 670, .20, .055]]],
  ruler_clack: [[[0, .55, 2100, 1.4, .008, 0]], [[0, 360, .42, .09, 470, .015], [0, 880, .28, .07], [0, 2240, .16, .04]]],
  marble_bounce: [[[0, .42, 3100, 1.4, .006, 0]], [[0, 1820, .24, .042, 2050, .008], [0, 3360, .14, .028], [0, 540, .16, .055]]],
  seesaw_thwack: [[[0, .62, 1550, 1.5, .018, 0]], [[0, 175, .52, .11, 280, .022], [0, 480, .28, .09], [.002, 960, .14, .24], [.002, 2210, .09, .17]]],
  brass_launch: [[[0, .46, 1550, 1.5, .016, 0]], [[0, 220, .50, .11, 280, .022], [0, 480, .26, .09], [.002, 960, .22, .24], [.002, 2210, .14, .17], [.003, 3480, .06, .10]]],
  brass_thud: [[[0, .46, 950, 1.5, .018, 0]], [[0, 138, .54, .11, 210, .022], [.002, 810, .22, .24], [.002, 1790, .14, .17], [.003, 3480, .06, .10]]],
  binder_nudge: [[[0, .46, 1450, 1.5, .018, 0]], [[0, 220, .50, .11, 280, .022], [0, 310, .28, .09], [.002, 960, .11, .22], [.002, 2210, .07, .15]]],
  binder_clack: [[[0, .48, 620, 1.3, .10, 1, 'l'], [.006, .22, 1850, 2, .045, 1]], [[0, 128, .58, .16, 178, .026], [0, 276, .34, .12, 340, .02, 'triangle'], [.014, 2940, .045, .055]]],
  punch_kachunk: [[[0, .55, 1950, 1.3, .022, 0], [.044, .65, 1100, 1.1, .036, 1, 'l'], [.052, .36, 3200, 1.8, .045, 1]], [[0, 215, .48, .12, 310, .02], [0, 640, .24, .09], [.044, 118, .62, .16, 185, .028], [.062, 1960, .18, .22], [.066, 3180, .12, .16]]],
  fan_click: [[[0, .45, 2900, 2.6, .009, 0], [.015, .65, 2200, 2.2, .013, 0]], [[0, 1380, .26, .028], [.015, 920, .34, .045, 1240, .01], [.015, 2760, .16, .03]]],
  latch_ping: [[[0, .38, 3400, 2.2, .008, 0]], [[0, 1180, .34, .24, 1290, .018], [0, 2670, .18, .16], [.002, 4120, .08, .10]]],
  cooler_paddle: [[[0, .56, 1750, 1.8, .016, 0]], [[0, 470, .44, .09, 590, .015], [0, 980, .26, .065], [.045, 1340, .12, .04]]],
  pin_pop: [[[0, .42, 3600, 2.4, .009, 0]], [[0, 1680, .30, .11, 2100, .012], [0, 3450, .16, .08]]],
  shade_tap: [[[0, .42, 2600, 2.4, .009, 0]], [[0, 1120, .34, .20, 1180, .01], [0, 2380, .20, .14], [0, 3920, .09, .09]]],
  mallet_release: [[[0, .42, 3600, 2.4, .009, 0]], [[0, 1480, .28, .09], [.005, 2920, .18, .075], [0, 420, .16, .05]]],
  lamp_knock: [[[0, .56, 1650, 1.5, .015, 0]], [[0, 295, .48, .24, 355, .018], [0, 785, .30, .20], [0, 1620, .18, .14], [0, 2890, .08, .09]]],
  calendar_latch: [[[0, .45, 3100, 2, .012, 0]], [[0, 1520, .28, .14], [.016, 2340, .20, .11], [.018, 3860, .10, .08]]],
  calendar_slap: [[[0, .65, 1180, .9, .045, 1, 'l'], [.004, .44, 2400, 1.4, .022, 0]], [[0, 146, .58, .14, 225, .024], [0, 335, .28, .09, 0, .02, 'triangle']]],
};

const FTYPE = { b: 'bandpass', l: 'lowpass', h: 'highpass', p: 'peaking' };
const EVENT_TYPES = [
  ...Object.keys(RECIPES),
  'marble_start', 'wood_roll', 'ruler_roll', 'chime_roll', 'confetti_puff',
  'fan_whir', 'memo_flip', 'mug_slide_start', 'mug_scrape', 'mug_creak_stop',
  'coffee_slosh', 'mug_break_free', 'water_pour', 'cooler_glug', 'pulley_creak',
  'lamp_creak', 'pendulum_whoosh', 'mallet_whoosh', 'gong_strike',
];

export const getEventTypes = () => EVENT_TYPES.slice();

const { min, max, exp, tanh, random, hypot, floor, ceil } = Math;
const vec3 = (v, fb) => !v ? fb : (Array.isArray(v) || ArrayBuffer.isView(v))
  ? [+v[0] || 0, +v[1] || 0, +v[2] || 0] : [+v.x || 0, +v.y || 0, +v.z || 0];
const norm3 = (v, fb) => { const m = hypot(v[0], v[1], v[2]); return m > 1e-6 ? [v[0] / m, v[1] / m, v[2] / m] : fb; };
const clampF = (c, f) => max(20, min((c?.sampleRate || 48000) * 0.46, f));

function makeClipCurve(n = 1024) {
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) c[i] = tanh(((i * 2) / (n - 1) - 1) * 1.15) * 0.88; // < -1 dBFS
  return c;
}

function makeNoise(ctx, sec, pink) {
  const sr = ctx.sampleRate, len = floor(sr * sec), buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
  if (!pink) { for (let i = 0; i < len; i++) d[i] = random() * 2 - 1; return buf; }
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const w = random() * 2 - 1;
    b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852;
    b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898;
    d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926;
  }
  return buf;
}

function makeOfficeIR(ctx, sec = 0.85) {
  const sr = ctx.sampleRate, len = floor(sr * sec), ir = ctx.createBuffer(2, len, sr);
  const taps = [[.0085, .42, .36], [.0142, .3, .35], [.0218, .28, .22], [.0315, .19, .25], [.043, .18, .14], [.0565, .12, .15]];
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let lp = 0, hp = 0, prev = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr, raw = (random() * 2 - 1) * exp(-t * 5.2) * (1 - exp(-t * 48));
      lp += max(.06, .34 * exp(-t * 2.4)) * (raw - lp);
      hp = .992 * (hp + lp - prev); prev = lp; d[i] = hp * .55;
    }
    for (const [del, gl, gr] of taps) {
      const i = floor((del + (ch ? .0011 : 0)) * sr), g = ch ? gr : gl;
      if (i + 2 < len) { d[i] += g * .45; d[i + 1] += g * .35; d[i + 2] += g * .18; }
    }
  }
  return ir;
}

export class SpatialFoleyEngine {
  constructor(events = RUN_DATA.events) {
    this.events = Array.isArray(events) ? events : RUN_DATA.events;
    this.ctx = null;
    this._unlocked = this._muted = this._paused = this._pausedByPlay = this._needsCatchup = false;
    this._lastTime = null;
    this._active = new Map();
    this._pose = { pos: [0, .3, .9], fwd: [0, -.2, -1], up: [0, 1, 0] };
  }

  async unlock() {
    if (!this.ctx) {
      const AC = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
      if (!AC) return false;
      this.ctx = new AC();
      this._buildGraph();
      this._applyPose(true);
    }
    this._unlocked = this._needsCatchup = true;
    if (!this._paused && this.ctx.state !== 'running') { try { await this.ctx.resume(); } catch {} } // an iPhone says 'interrupted' after a call
    this._ramp(this._master.gain, this._muted ? 0 : 1, .04);
    return this.ctx.state === 'running';
  }

  _buildGraph() {
    const c = this.ctx;
    this._white = makeNoise(c, 2.5, false); this._pink = makeNoise(c, 4.0, true);
    this._bus = this._g(1); this._master = this._g(0);
    const conv = c.createConvolver(); conv.buffer = makeOfficeIR(c, .85);
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -10; comp.knee.value = 14; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .16;
    const clip = c.createWaveShaper(); clip.curve = makeClipCurve(); clip.oversample = '2x';
    this._ch(this._bus, this._g(.78), comp, clip, this._master, c.destination);
    this._ch(this._bus, conv, this._g(.22), comp);
  }

  _ramp(p, val, sec = .04) { const t = this.ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(val, t + sec); }
  setMuted(m) { this._muted = Boolean(m); if (this.ctx && this._master) this._ramp(this._master.gain, this._muted ? 0 : 1, .04); }
  isMuted() { return this._muted; }
  isUnlocked() { return this._unlocked && Boolean(this.ctx); }

  setPaused(p) {
    this._paused = Boolean(p);
    if (!this.ctx || !this._unlocked) return;
    if (this._paused && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    else if (!this._paused && !this._pausedByPlay && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  updateListener(pos, fwd, up) {
    this._pose.pos = vec3(pos, this._pose.pos);
    this._pose.fwd = norm3(vec3(fwd, this._pose.fwd), [0, 0, -1]);
    this._pose.up = norm3(vec3(up, this._pose.up), [0, 1, 0]);
    if (this.ctx) this._applyPose(false);
  }

  _applyPose(imm) {
    const L = this.ctx?.listener; if (!L) return;
    const { pos: [px, py, pz], fwd: [fx, fy, fz], up: [ux, uy, uz] } = this._pose, t = this.ctx.currentTime;
    if (L.positionX?.setTargetAtTime) {
      const s = (p, v) => (imm || this.ctx.state !== 'running') ? p.setValueAtTime(v, t) : p.setTargetAtTime(v, t, .015);
      s(L.positionX, px); s(L.positionY, py); s(L.positionZ, pz);
      s(L.forwardX, fx); s(L.forwardY, fy); s(L.forwardZ, fz);
      s(L.upX, ux); s(L.upY, uy); s(L.upZ, uz);
    } else { L.setPosition?.(px, py, pz); L.setOrientation?.(fx, fy, fz, ux, uy, uz); }
  }

  syncToTime(t, prevT, isPlaying = true) {
    if (!isPlaying) {
      this._pausedByPlay = true;
      if (this.ctx && this._unlocked && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
      this._lastTime = t; return;
    }
    if (this._pausedByPlay) {
      this._pausedByPlay = false;
      if (this.ctx && this._unlocked && !this._paused && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }
    const p = (prevT !== undefined && prevT !== null) ? prevT : this._lastTime;
    this._lastTime = t;
    if (!this.ctx || !this._unlocked || this._paused) return;
    // Stopped by a phone call? Don't pile sounds up on a clock that isn't moving. Pick up from wherever the run is when it's back.
    this._stoppedFor = this.ctx.state === 'running' ? 0 : (this._stoppedFor || 0) + max(0, t - (p ?? t));
    if (this._stoppedFor > .4) { this._needsCatchup = true; return; }

    if (p === null || p === undefined || t < p || (t - p) > .75) {
      this._needsCatchup = false;
      for (const [i, v] of this._active) {
        const ev = this.events[i];
        if (!ev || t < ev.t || t >= ev.t + (ev.duration || 1)) { v.stop(); this._active.delete(i); }
      }
      return this._catchUp(t, null);
    }
    if (this._needsCatchup) { this._needsCatchup = false; this._catchUp(t, p); }
    if (t <= p) return;
    for (let i = 0; i < this.events.length; i++) {
      const ev = this.events[i];
      if (ev.t > p && ev.t <= t) this._dispatch(ev, i, 0);
    }
  }

  _catchUp(t, beforeT) {
    for (let i = 0; i < this.events.length; i++) {
      const ev = this.events[i];
      if (!CONTINUOUS.has(ev.type) || (beforeT !== null && ev.t > beforeT)) continue;
      if (ev.t <= t && t < ev.t + (ev.duration || 1) - .15 && !this._active.has(i)) this._dispatch(ev, i, t - ev.t);
    }
  }

  // Coming in part way through: whatever's still ringing should be heard ringing.
  joinIn() { this.reset(); this._needsCatchup = true; }

  reset() { for (const v of this._active.values()) v.stop(); this._active.clear(); this._lastTime = null; this._needsCatchup = false; }

  triggerGongNow(pos = RUN_DATA.layout?.gongPos || [2.62, .04, .14]) {
    if (!this.ctx) this.unlock();
    if (!this.ctx) return;
    if (this.ctx.state !== 'running' && !this._paused) this.ctx.resume().catch(() => {});
    this._dispatch({ type: 'gong_strike', pos, intensity: 1, pitch: 1, duration: 9.5 }, -1, 0);
  }

  // --- Spatial & DSP Primitives ---

  _ch(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[0]; }
  _g(v = 1) { const g = this.ctx.createGain(); g.gain.value = v; return g; }

  _panner(pos, ttl) {
    const p = this.ctx.createPanner(), [x, y, z] = vec3(pos, [0, 0, 0]), t = this.ctx.currentTime;
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = .65; p.maxDistance = 8; p.rolloffFactor = 1.25;
    p.coneInnerAngle = p.coneOuterAngle = 360;
    if (p.positionX?.setValueAtTime) { p.positionX.setValueAtTime(x, t); p.positionY.setValueAtTime(y, t); p.positionZ.setValueAtTime(z, t); }
    else p.setPosition?.(x, y, z);
    p.connect(this._bus);
    return { node: p, timer: setTimeout(() => { try { p.disconnect(); } catch {} }, max(250, ceil((ttl + .35) * 1000))) };
  }

  _f(t, f, q = 1, g = 0) {
    const fl = this.ctx.createBiquadFilter();
    fl.type = FTYPE[t] || t; fl.frequency.value = clampF(this.ctx, f); fl.Q.value = q;
    if (g) fl.gain.value = g;
    return fl;
  }

  _env(t0, pk, atk, dur, holdRel = 0, holdV = pk) {
    const g = this._g(1e-4);
    g.gain.setValueAtTime(1e-4, t0); g.gain.linearRampToValueAtTime(max(2e-4, pk), t0 + atk);
    if (holdRel > 0) g.gain.setValueAtTime(max(2e-4, holdV), t0 + max(atk + .02, dur - holdRel));
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + max(atk + .01, dur));
    return g;
  }

  _sw(p, t0, f0, f1, dt1, f2 = 0, dt2 = 0, lin = false) {
    const r = (f, t) => lin ? p.linearRampToValueAtTime(clampF(this.ctx, f), t) : p.exponentialRampToValueAtTime(clampF(this.ctx, f), t);
    p.setValueAtTime(clampF(this.ctx, f0), t0); r(f1, t0 + dt1); if (f2) r(f2, t0 + dt2);
  }

  _src(pink, t0, stopT) {
    const s = this.ctx.createBufferSource(); s.buffer = pink ? this._pink : this._white; s.loop = true;
    s.start(t0, random() * 1.8); s.stop(stopT); return s;
  }

  _osc(type, f, t0, stopT) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(clampF(this.ctx, f), t0);
    o.start(t0); o.stop(stopT); return o;
  }

  _mode(dest, t0, f, amp, dec, f0 = 0, bend = .02, type = 'sine', atk = .002) {
    const o = this._osc(type, f0 || f, t0, t0 + dec + .03);
    if (f0) this._sw(o.frequency, t0, f0, f, bend);
    this._ch(o, this._env(t0, amp, atk, dec), dest); return o;
  }

  _burst(dest, t0, amp, f, q, dur, pink = true, ft = 'b') {
    const s = this._src(pink, t0, t0 + dur + .02);
    this._ch(s, this._f(ft, f, q), this._env(t0, amp, min(.004, dur * .25), dur), dest); return s;
  }

  _swept(dest, t0, dur, amp, f0, f1, dt1, f2, q, atk, extra) {
    const bp = this._f('b', f0, q);
    this._sw(bp.frequency, t0, f0, f1, dt1, f2, dur);
    const nodes = [this._src(true, t0, t0 + dur + .03), bp];
    if (extra) nodes.push(extra);
    nodes.push(this._env(t0, amp, atk, dur), dest);
    this._ch(...nodes);
  }

  _lfo(rate, depth, param, t0, stopT, rateEnd = 0) {
    const o = this._osc('sine', rate, t0, stopT + .04);
    if (rateEnd) o.frequency.linearRampToValueAtTime(rateEnd, stopT);
    this._ch(o, this._g(depth), param); return o;
  }

  _track(idx, vg, stops, pan, rem) {
    if (idx < 0) return;
    if (this._active.has(idx)) { this._active.get(idx).stop(); this._active.delete(idx); }
    let dead = false;
    const endT = setTimeout(() => this._active.delete(idx), max(100, ceil((rem + .1) * 1000)));
    this._active.set(idx, {
      stop: () => {
        if (dead) return;
        dead = true; clearTimeout(endT); clearTimeout(pan.timer);
        if (this.ctx) {
          const t = this.ctx.currentTime;
          try { this._ramp(vg.gain, 1e-4, .035); } catch {}
          for (const n of stops) { try { n.stop(t + .045); } catch {} }
        }
        setTimeout(() => { try { pan.node.disconnect(); } catch {} }, 65);
      },
    });
  }

  // --- Event Dispatch & Organic Synthesizers ---

  _dispatch(ev, idx, offset) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + .004, p = ev.pitch || 1;
    const v = max(.05, min(1.2, ev.intensity ?? .7)), dur = max(.05, ev.duration || .3), rem = max(.06, dur - offset);
    const pan = this._panner(ev.pos, rem + (ev.type === 'gong_strike' ? 1 : .3)), out = pan.node;

    const rec = RECIPES[ev.type];
    if (rec) {
      for (const [dt, a, f, q, d, pink, ft] of rec[0]) this._burst(out, now + dt, v * a, f * p, q, d, !!pink, ft || 'b');
      for (const [dt, f, a, d, f0, bend, ty] of rec[1]) this._mode(out, now + dt, f * p, v * a, d, f0 ? f0 * p : 0, bend || .02, ty || 'sine');
      return;
    }

    switch (ev.type) {
      case 'marble_start': case 'wood_roll': case 'ruler_roll': case 'chime_roll':
        return this._roll(ev.type, out, pan, idx, now, v, p, dur, offset);
      case 'confetti_puff': {
        this._burst(out, now, v * .34, 2400 * p, .9, .24, true, 'h');
        const env = this._env(now, v * .22, .05, dur);
        this._lfo(24, v * .11, env.gain, now, now + dur, 8);
        this._ch(this._src(true, now, now + dur + .04), this._f('h', 2800 * p, .8), this._f('b', 4200 * p, 1.4), env, out);
        return;
      }
      case 'fan_whir': return this._fanWhir(out, pan, idx, now, v, p, dur, offset);
      case 'memo_flip':
        this._swept(out, now, dur, v * .40, 1500 * p, 3100 * p, .06, 1150 * p, 1.7, .032);
        this._burst(out, now + .042, v * .34, 2400 * p, 2.4, .026, false);
        return;
      case 'mug_slide_start': case 'mug_scrape': case 'mug_break_free':
        return this._mugSlide(ev.type, out, pan, idx, now, v, p, dur, offset);
      case 'mug_creak_stop': {
        const len = min(.36, dur * .72), o = this._osc('sawtooth', 290 * p, now, now + len + .02);
        this._sw(o.frequency, now, 290 * p, 215 * p, len);
        this._ch(o, this._f('b', 620 * p, 5.5), this._env(now, v * .24, .06, len), out);
        this._burst(out, now, v * .24, 520 * p, 2.8, len * .85, true);
        return;
      }
      case 'coffee_slosh':
        for (const [dt, f0, f1, f2, d, a] of [[0, 380, 790, 430, dur * .62, .36], [.24, 520, 1120, 560, dur * .65, .26]])
          this._swept(out, now + dt, d, v * a, f0 * p, f1 * p, d * .45, f2 * p, 4.2, .06, this._f('p', 640 * p, 4, 6));
        return;
      case 'water_pour': return this._waterPour(out, pan, idx, now, v, p, dur, offset);
      case 'cooler_glug': return this._coolerGlug(out, now, v, p, dur);
      case 'pulley_creak': case 'lamp_creak': return this._creak(ev.type, out, pan, idx, now, v, p, dur, offset);
      case 'pendulum_whoosh': case 'mallet_whoosh': {
        const mal = ev.type === 'mallet_whoosh', pk = dur * (mal ? .62 : .48);
        this._swept(out, now, dur, v * .42, (mal ? 190 : 155) * p, (mal ? 520 : 410) * p, pk, 145 * p, 1.3, pk);
        return;
      }
      case 'gong_strike': return this._gong(out, pan, idx, now, v, p, dur, offset);
      default: this._burst(out, now, v * .25, 900 * p, 2, min(.15, dur));
    }
  }

  _roll(type, out, pan, idx, now, v, p, dur, offset) {
    const rem = max(.08, dur - offset), chime = type === 'chime_roll', ruler = type === 'ruler_roll';
    if (type === 'marble_start' && offset < .05) {
      this._burst(out, now, v * .28, 2200 * p, 2.5, .012, false);
      this._mode(out, now, 420 * p, v * .14, .05, 510 * p, .015);
    }
    const vg = this._env(now, v * (chime ? .34 : .38), offset > 0 ? .08 : (chime ? .16 : .09), rem, chime ? .22 : min(.24, rem * .4), v * .36);
    vg.connect(out);
    const src = this._src(true, now, now + rem + .04), mod = this._g(.78);
    const bp = this._f('b', (chime ? 1280 : ruler ? 980 : 640) * p, chime ? 2.6 : 1.9);
    const body = this._f('p', (chime ? 520 : ruler ? 410 : 255) * p, chime ? 5.5 : 3.2, chime ? 9.5 : 6.5);
    if (chime) this._sw(bp.frequency, now, (1050 + min(1, offset / dur) * 550) * p, 1650 * p, rem, 0, 0, true);
    const lfo = this._lfo(ruler ? 19 * p : chime ? 9.5 * p : 13.5 * p, ruler ? .32 : .24, mod.gain, now, now + rem, chime ? 16.5 * p : 0);
    this._ch(src, bp, body, mod, vg);
    if (chime) {
      const rg = this._g(.32);
      this._ch(src, this._f('b', 1420 * p, 14), rg, vg);
      this._ch(src, this._f('b', 2560 * p, 16), rg);
      this._track(idx, vg, [src, lfo], pan, rem);
    }
  }

  _fanWhir(out, pan, idx, now, v, p, dur, offset) {
    const rem = max(.2, dur - offset), prog = min(1, offset / 3.5), spinRem = max(.05, 3.5 - offset);
    const vg = this._g(1e-4); vg.gain.setValueAtTime(1e-4, now);
    if (offset > 0) {
      vg.gain.linearRampToValueAtTime(v * (.28 + .72 * prog), now + .09);
      if (prog < 1) vg.gain.linearRampToValueAtTime(v, now + spinRem);
    } else { vg.gain.linearRampToValueAtTime(v * .22, now + .35); vg.gain.linearRampToValueAtTime(v, now + 3.5); }
    vg.gain.setValueAtTime(v, now + max(.12, rem - min(1.2, rem * .35)));
    vg.gain.exponentialRampToValueAtTime(1e-4, now + rem); vg.connect(out);

    const h1 = this._osc('sine', 60 * p, now, now + rem + .05), h2 = this._osc('triangle', 120 * p, now, now + rem + .05);
    const hLP = this._f('l', 260, .9);
    this._ch(h1, hLP, this._g(.09), vg); this._ch(h2, this._g(.38), hLP);

    const air = this._src(true, now, now + rem + .05), airBP = this._f('b', (220 + 390 * prog) * p, 1.35), airG = this._g(.24);
    if (prog < 1) this._sw(airBP.frequency, now, (220 + 390 * prog) * p, 610 * p, spinRem, 0, 0, true);
    const bLfo = this._lfo(11 + 17 * prog, .045, airG.gain, now, now + (prog < 1 ? spinRem : rem), prog < 1 ? 28 : 0);
    this._ch(air, airBP, airG, vg);
    this._track(idx, vg, [h1, h2, air, bLfo], pan, rem);
  }

  _mugSlide(type, out, pan, idx, now, v, p, dur, offset) {
    const rem = max(.1, dur - offset), brk = type === 'mug_break_free', start = type === 'mug_slide_start';
    if (brk && offset < .05) {
      this._burst(out, now, v * .42, 1450 * p, 2.4, .014, false);
      this._mode(out, now, 320 * p, v * .22, .055, 420 * p, .016);
    }
    const vg = this._env(now, v * .44, offset > 0 ? .08 : (brk ? .06 : .14), rem, min(.32, rem * .42), v * .38); vg.connect(out);
    const s = this._src(true, now, now + rem + .04), grit = this._f('b', (brk ? 1150 : 920) * p, 2.3);
    if (start) this._sw(grit.frequency, now, 920 * p, 1280 * p, rem * .35, 840 * p, rem, true);
    else this._sw(grit.frequency, now, (brk ? 1150 : 920) * p, (brk ? 1520 : 740) * p, rem * (brk ? .7 : 1), 0, 0, true);
    const lfo = this._lfo(brk ? 21 : 14, 140, grit.frequency, now, now + rem);
    this._ch(s, grit, this._f('p', 265 * p, 3.6, 8.5), this._f('p', 1780 * p, 4.5, 5), vg);
    if (start || brk) this._track(idx, vg, [s, lfo], pan, rem);
  }

  _waterPour(out, pan, idx, now, v, p, dur, offset) {
    const rem = max(.2, dur - offset), frac = min(1, offset / dur);
    const vg = this._env(now, v * .50, offset > 0 ? .09 : .22, rem, min(.45, rem * .3)); vg.connect(out);
    const stream = this._src(true, now, now + rem + .05), cupBP = this._f('b', (340 + frac * 540) * p, 4.8);
    this._sw(cupBP.frequency, now, (340 + frac * 540) * p, 880 * p, rem);
    const bLfo = this._lfo(15.5, 95, cupBP.frequency, now, now + rem);
    this._ch(stream, cupBP, this._g(.72), vg);

    const spark = this._src(false, now, now + rem + .05), spBP = this._f('b', (2800 + frac * 1100) * p, 1.8), spG = this._g(.20);
    this._sw(spBP.frequency, now, (2800 + frac * 1100) * p, 3900 * p, rem, 0, 0, true);
    const spLfo = this._lfo(23, .07, spG.gain, now, now + rem);
    this._ch(spark, spBP, spG, vg);
    this._track(idx, vg, [stream, spark, bLfo, spLfo], pan, rem);
  }

  _coolerGlug(out, now, v, p, dur) {
    const cav = this._f('p', 180 * p, 4.2, 9.5);
    this._ch(cav, this._f('l', 920 * p, 1.1), out);
    // Iconic hollow inverted 5-gallon jug glug: rapid 115Hz -> 290Hz bubble sweep + secondary bubble
    for (const [dt, f0, f1, f2, d, a] of [[0, 115, 290, 245, .22, .62], [.13, 152, 325, 0, min(.24, dur - .13), .34]]) {
      const t0 = now + dt, o = this._osc('sine', f0 * p, t0, t0 + d + .02);
      this._sw(o.frequency, t0, f0 * p, f1 * p, f2 ? .135 : .11, f2 ? f2 * p : 0, .21);
      this._ch(o, this._env(t0, v * a, .022, d), cav);
    }
    this._burst(cav, now + .015, v * .32, 340 * p, 2.2, .20, true);
  }

  _creak(type, out, pan, idx, now, v, p, dur, offset) {
    const lamp = type === 'lamp_creak', rem = max(.15, dur - offset), vg = this._g(1); vg.connect(out);
    const o = this._osc('sawtooth', (lamp ? 340 : 460) * p, now, now + rem + .05), env = this._g(1e-4);
    const lfo = this._lfo(lamp ? 1.15 : 4.2, lamp ? 48 : 65, o.frequency, now, now + rem);
    env.gain.setValueAtTime(1e-4, now);
    env.gain.linearRampToValueAtTime(v * (lamp ? .16 : .22), now + (offset > 0 ? .08 : lamp ? .25 : .08));
    if (lamp && rem > 1.2) { env.gain.linearRampToValueAtTime(v * .07, now + rem * .45); env.gain.linearRampToValueAtTime(v * .18, now + rem * .72); }
    env.gain.exponentialRampToValueAtTime(1e-4, now + rem);
    this._ch(o, this._f('b', (lamp ? 980 : 1280) * p, 6), env, vg);
    const grit = this._src(true, now, now + rem + .05);
    this._ch(grit, this._f('b', 1850 * p, 3.5), this._env(now, v * (lamp ? .08 : .16), .06, rem), vg);
    if (lamp) this._track(idx, vg, [o, lfo, grit], pan, rem);
  }

  _gong(out, pan, idx, now, v, p, dur, offset) {
    const rem = max(.4, dur - offset), f0 = 128 * p, vg = this._g(offset > 0 ? 1e-4 : 1), stops = [];
    if (offset > 0) { vg.gain.setValueAtTime(1e-4, now); vg.gain.linearRampToValueAtTime(1, now + .12); }
    vg.connect(out);
    if (offset < .2) {
      stops.push(
        this._burst(vg, now, v * .60, 260 * p, .85, .055, true, 'l'),
        this._mode(vg, now, 68 * p, v * .48, .24, 102 * p, .05, 'sine', .006),
      );
    }
    for (let i = 0; i < GONG_MODES.length; i++) {
      const [ratio, gain, dec, bloom, beat] = GONG_MODES[i], pRem = min(rem, dec - offset);
      if (pRem <= .08) continue;
      const amp = v * gain * (offset > 0 ? exp(-offset / (dec * .42)) : 1);
      if (amp < 5e-4) continue;
      const freq = clampF(this.ctx, f0 * ratio), fB = clampF(this.ctx, freq + beat), stopT = now + pRem + .06;
      const a = this._osc('sine', freq, now, stopT), b = this._osc('sine', fB, now, stopT), pg = this._g(1e-4);
      if (offset < .05 && i < 3) { this._sw(a.frequency, now, freq * 1.028, freq, .13); this._sw(b.frequency, now, fB * 1.026, fB, .14); }
      const bT = offset > 0 ? .09 : bloom;
      pg.gain.setValueAtTime(1e-4, now);
      pg.gain.linearRampToValueAtTime(amp * (i === 0 ? .82 : .55), now + min(.045, bT));
      if (bT > .05) pg.gain.linearRampToValueAtTime(amp, now + bT);
      pg.gain.exponentialRampToValueAtTime(1e-4, now + pRem);
      this._ch(a, pg, vg); this._ch(b, this._g(.58), pg);
      stops.push(a, b);
    }
    const wDur = min(rem, max(.2, 5.2 - offset));
    if (wDur > .25) {
      const lp = this._f('l', 3600 * p, .8), wAmp = v * .16 * exp(-offset * .45);
      this._sw(lp.frequency, now, 3600 * p, 820 * p, wDur);
      const wg = this._env(now, wAmp, min(offset > 0 ? .10 : .60, wDur * .35), wDur);
      const wash = this._src(true, now, now + wDur + .05);
      this._ch(wash, this._f('b', 1180 * p, 2.2), lp, wg, vg);
      stops.push(wash, this._lfo(1.65, wAmp * .28, wg.gain, now, now + wDur));
    }
    this._track(idx, vg, stops, pan, rem);
  }
}

export default SpatialFoleyEngine;
