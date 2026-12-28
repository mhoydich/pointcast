// node scripts/pray-seven-rehearse.mjs wait [seconds]  runs one of the seven shrines (public/pray/seven/) with a pretend screen: catches JavaScript errors, prints what it says and when.
// It cannot tell you how the scene looks, and it does not compile shaders.
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const [id = 'wait', secs = '240'] = process.argv.slice(2), root = resolve(import.meta.dirname, '../public/pray/seven');
const C = new Proxy({}, { get: (o, k) => (o[k] ??= 0x1000 + Object.keys(o).length) }); let calls = 0; const objs = {};
const gl = new Proxy({}, { get(o, k) { if (typeof k !== 'string') return undefined; if (k in o) return o[k]; if (/^[A-Z0-9_]+$/.test(k)) return C[k];
  return (...a) => { calls++; for (const v of a) if (typeof v === 'number' && Number.isNaN(v)) throw new Error('NaN sent to gl.' + k); if (/^create/.test(k)) return (objs[k] = (objs[k] || 0) + 1, { k }); if (k === 'getShaderParameter' || k === 'getProgramParameter') return a[1] === C.ACTIVE_UNIFORMS || a[1] === C.ACTIVE_ATTRIBUTES ? 0 : true; if (k === 'getUniformLocation') return { u: a[1] }; if (k === 'getAttribLocation') return 0; if (k === 'checkFramebufferStatus') return C.FRAMEBUFFER_COMPLETE; if (k === 'getExtension') return {}; if (k === 'getParameter') return 16384; if (k === 'getShaderInfoLog' || k === 'getProgramInfoLog') return ''; if (k === 'getError') return 0; return undefined; }; } });
const ctx2d = (c) => new Proxy({ canvas: c }, { get(o, k) { if (k in o) return o[k]; if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }); if (k === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }); if (k === 'measureText') return (s) => ({ width: String(s).length * 10 }); if (/^create.*Gradient$/.test(String(k))) return () => ({ addColorStop() {} }); if (k === 'createPattern') return () => ({}); return () => {}; }, set(o, k, v) { o[k] = v; return true; } });
const makeCanvas = (w = 300, h = 150) => { const c = { width: w, height: h, style: {}, dataset: {}, addEventListener() {}, removeEventListener() {}, getContext: (t) => (t === '2d' ? ctx2d(c) : gl), toBlob: (f) => f(null) }; return c; };
const node = () => ({ style: { setProperty() {} }, dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, addEventListener() {}, removeEventListener() {}, append() {}, replaceChildren() {}, setAttribute() {}, focus() {}, value: '', textContent: '' });
Object.assign(globalThis, { window: globalThis, document: { createElement: (t) => (t === 'canvas' ? makeCanvas() : node()), getElementById: () => node(), documentElement: node(), body: node(), addEventListener() {}, visibilityState: 'visible', hidden: false }, OffscreenCanvas: class { constructor(w, h) { return makeCanvas(w, h); } }, location: { search: '', hash: process.env.HASH || '', href: 'https://pointcast.xyz/pray/seven/' + id + '/', origin: 'https://pointcast.xyz' }, addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), innerWidth: 390, innerHeight: 844, devicePixelRatio: 2, requestAnimationFrame: () => 0, createImageBitmap: async () => ({ width: 1, height: 1, close() {} }) });
// pretend sound: every node is a node, every parameter takes orders, NaN is an error
const param = () => { const f = (n) => (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) throw new Error('bad number sent to AudioParam.' + n); return p; }; const p = { value: 0, setValueAtTime: f('setValueAtTime'), linearRampToValueAtTime: f('linearRampToValueAtTime'), exponentialRampToValueAtTime: (v, t) => { if (!(v > 0)) throw new Error('exponentialRamp to ' + v); return f('exponentialRampToValueAtTime')(v, t); }, setTargetAtTime: f('setTargetAtTime'), cancelScheduledValues: f('cancelScheduledValues'), cancelAndHoldAtTime: f('cancelAndHoldAtTime'), setValueCurveAtTime: () => p }; return p; };
let now = 0, nodes = 0; const buf = (c, n, r) => ({ numberOfChannels: c, length: n, sampleRate: r, duration: n / r, getChannelData: () => new Float32Array(n), copyToChannel() {} });
const sane = (l, what) => { for (const v of l) if (typeof v === 'number' && !Number.isFinite(v)) throw new Error('bad number sent to ' + what); };
const an = () => { nodes++; const P = {}; return new Proxy({}, { get(o, k) { if (k in o) return o[k]; if (['gain', 'frequency', 'Q', 'detune', 'pan', 'delayTime', 'playbackRate', 'offset', 'threshold', 'knee', 'ratio', 'attack', 'release', 'positionX', 'positionY', 'positionZ'].includes(k)) return (P[k] ??= param()); if (k === 'connect') return (n) => n; return (...a) => sane(a, 'a sound node’s ' + String(k)); }, set(o, k, v) { o[k] = v; return true; } }); };
for (const k of ['Gain', 'StereoPanner', 'BiquadFilter', 'Delay', 'Oscillator', 'AudioBufferSource', 'Convolver', 'WaveShaper', 'DynamicsCompressor', 'ConstantSource']) globalThis[k + 'Node'] = class { constructor(c, o = {}) { sane(Object.values(o), 'new ' + k + 'Node'); return an(); } }; // new GainNode(ctx, { gain }) is as good as ctx.createGain()
globalThis.PeriodicWave = class { constructor(c, { real = [], imag = [] }) { sane([...real, ...imag], 'new PeriodicWave'); } };
const ac = new Proxy({ sampleRate: 48000, state: 'running', destination: {}, get currentTime() { return now; }, createBuffer: buf }, { get(o, k) { if (k in o) return o[k]; if (/^create/.test(String(k))) return an; return () => Promise.resolve(); } });
const words = (await import(pathToFileURL(root + '/' + id + '/words.js'))).default, make = (await import(pathToFileURL(root + '/' + id + '/scene.js'))).default;
let actions = [];
location.pathname = new URL(location.href).pathname;
let t = 0; const say = (x) => { x = typeof x === 'function' ? x() : x; if (x !== S.said) console.log(t.toFixed(1).padStart(7) + 's  ' + (x ? '"' + x + '"' : '(silence)')); S.said = x; };
const S = {
  id, canvas: makeCanvas(780, 1688), gl, words, sound: null, still: false, calm: process.argv.includes('--calm'),
  view: { w: 390, h: 844, pw: 780, ph: 1688, dpr: 2, tall: true, line: { x: 22, y: 690, w: 346, h: 120 } },
  clamp: (v, a, b) => Math.min(b, Math.max(a, v)), say, said: '',
  acts(list) {
    actions = (list || []).filter(Boolean);
    if (actions.length) console.log(t.toFixed(1).padStart(7) + 's  [' + actions.map((a) => a.label || 'field').join('] [') + ']');
  },
  done(extra = []) {
    S.finished = true;
    console.log(t.toFixed(1).padStart(7) + 's  DONE [' + [...extra.filter(Boolean).map((a) => a.label), 'Again', 'Next'].join('] [') + ']');
  },
  again() { S.finished = false; S.acts([]); S.say(words.start); scene.again?.(); },
  ink() {}, buzz() {}, awake() {}, track(k, v) { S.canvas.dataset[k] = v; },
  keep: async () => 'saved',
  async send({ url }) {
    console.log('link ' + url);
    return 'copied';
  },
};
const scene = await make(S); for (const k of ['update', 'draw']) if (typeof scene[k] !== 'function') throw new Error('scene needs ' + k + '()');
scene.resize?.(S.view); scene.update(0, 0); scene.draw();
const sound = { ctx: ac, out: an(), air: an(), noise: buf(1, 192000, 48000), meter: an(), master: an(), get t() { return now; }, room() {}, strike: () => an(), level: () => ({ peak: 0, rms: 0 }) };
const at = (x, y) => ({ x: x * S.view.w, y: y * S.view.h, nx: x, ny: y, type: 'touch', down: true, time: t });
const run = (s) => { for (let i = 0; i < s * 30; i++) { t += 1 / 30; now = t; scene.update(1 / 30, t); if (i % 6 === 0) scene.draw(); } };
// A scene may ship its own rehearsal: export const rehearse = [[seconds, 'press', x, y], [seconds, 'key', 'hand', true], ...]
// In the environment, PLAN='[[1,"key","hand",true]]' tries other hands ([1,"tap",true] is a screen reader's) and HASH='#for=Ana' is what the link carried
const mod = await import(pathToFileURL(root + '/' + id + '/scene.js')); const plan = process.env.PLAN ? JSON.parse(process.env.PLAN) : mod.rehearse || [[2, 'press', .5, .5], [2.2, 'move', .5, .6], [2.4, 'release', .5, .6]];
let first = true;
for (const [when, what, ...a] of plan) {
  if (when > t) run(when - t);
  if (first) { S.sound = sound; scene.hear?.(sound); first = false; }
  if (what === 'key') scene.key?.(a[0], a[1] ?? true, false);
  else if (what === 'tap') scene.tap ? scene.tap(a[0] ?? true) : scene.key?.('hand', a[0] ?? true, false);
  else if (what === 'again') S.again();
  else if (what === 'act') { // Press an end button by its visible label. The share sheet is simulated.
    const button = actions.find((button) => button.label === a[0]);
    if (!button?.run) throw new Error('Missing action: ' + a[0]);
    await button.run();
  } else scene[what]?.(at(...a), false);
}
run(Number(secs) - t); const made = { ...objs }; Object.assign(S.view, { w: 1440, h: 900, pw: 1440, ph: 900, dpr: 1, tall: false }); scene.resize?.(S.view); run(1); S.again(); run(5); S.again(); run(5);
console.log('ok  ' + calls + ' gl calls, ' + nodes + ' sound nodes, gl objects ' + JSON.stringify(made) + ' then ' + JSON.stringify(objs) + ' after a resize and two goes at Again'); process.exit(0);
