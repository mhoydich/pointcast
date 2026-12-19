/*!
 * PointCast press toys: one small engine, one config per toy.
 *
 *   import { createToy } from '/toys/toy.js';
 *   const toy = createToy({ id: 'starter', title: 'Starter', hint: 'Press them all' });
 *   toy.add({ x: 0, z: 0, r: 1, color: '#f2b63c', note: 0 });
 *   toy.on('press', (item) => { ... });
 *   toy.ready();
 *
 * What the engine does so a toy does not have to:
 *   soft shapes that squash on a spring, shadows, a camera that fits any
 *   layout to any screen, pointer and multi-touch, sound voices, haptics,
 *   real buttons for keyboards and screen readers, a plain-button fallback
 *   when WebGL is missing, reduced motion, pause when hidden, and drawing
 *   only while something is moving.
 *
 * Start from /toys/template/. Notes: /toys/#make. CC0.
 */
import * as THREE from './vendor/three.module.min.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

/* A soft shape: the top half of a superellipsoid. e = 1 is a dome, e near .3 is a keycap. */
function softGeometry(a, b, c, e, rows = 18, cols = 44) {
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= rows; i++) {
    const u = (i / rows) * Math.PI / 2;
    const cu = Math.pow(Math.cos(u), e), su = Math.pow(Math.sin(u), e);
    const ncu = Math.pow(Math.cos(u), 2 - e), nsu = Math.pow(Math.sin(u), 2 - e);
    for (let j = 0; j <= cols; j++) {
      const v = (j / cols) * TAU - Math.PI;
      const x = a * cu * spow(Math.cos(v), e), z = c * cu * spow(Math.sin(v), e), y = b * su;
      pos.push(x, y, z);
      const n = new THREE.Vector3(ncu * spow(Math.cos(v), 2 - e) / a, nsu / b, ncu * spow(Math.sin(v), 2 - e) / c).normalize();
      nor.push(n.x, n.y, n.z);
      uv.push(0.5 + x / (2 * a), 0.5 - z / (2 * c));
    }
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const p = i * (cols + 1) + j, q = p + cols + 1;
    idx.push(p, q, p + 1, p + 1, q, q + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/* ---------- sound: a few small synthesized voices, no samples ---------- */
function makeSound() {
  let ac = null, out = null, dest = null, wet = null, noiseBuf = null, on = true, room = 0;
  const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
  const hz = (step, base = 262) => base * Math.pow(2, SCALE[((step % 13) + 13) % 13] / 12);
  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      const comp = ac.createDynamicsCompressor();
      out = ac.createGain(); out.gain.value = 0.8;
      out.connect(comp).connect(ac.destination);
      /* a small room: a generated impulse, so there is still nothing to download */
      const len = Math.floor(ac.sampleRate * 1.1), ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      const conv = ac.createConvolver(); conv.buffer = ir; wet = ac.createGain(); wet.gain.value = room; out.connect(conv).connect(wet).connect(comp);
      dest = out;
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(type, f0, f1, dur, vol, when = 0) {
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    const j = 1 + (Math.random() - 0.5) * 0.012; f0 *= j; f1 *= j;   // never exactly the same twice
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur * 0.8);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.03);
  }
  function noise(dur, vol, type, freq, when = 0) {
    const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(dest); s.start(t); s.stop(t + dur + 0.02);
  }
  const voices = {
    pop(n) { const f = hz(n); tone('sine', f * 1.9, f, 0.17, 0.5); noise(0.03, 0.18, 'highpass', 2500); },
    key() { tone('square', 1500, 900, 0.025, 0.07); tone('sine', 190, 120, 0.07, 0.35); },
    kick() { tone('sine', 150, 46, 0.34, 0.95); noise(0.02, 0.25, 'lowpass', 900); },
    tom(n) { const f = 92 * Math.pow(2, SCALE[n % 8] / 12); tone('sine', f * 1.5, f, 0.28, 0.7); noise(0.03, 0.12, 'bandpass', 700); },
    snare() { tone('triangle', 210, 150, 0.12, 0.4); noise(0.17, 0.45, 'highpass', 1400); },
    hat() { noise(0.05, 0.3, 'highpass', 7000); },
    ribbit(n) { const f = 180 + (n % 9) * 22; tone('sawtooth', f, f * 1.5, 0.07, 0.16); tone('sawtooth', f * 1.1, f * 1.7, 0.09, 0.16, 0.09); tone('sine', 520, 190, 0.14, 0.3, 0.02); },
    bell(n) { const f = hz(n, 196); [[1, 0.42, 2.6], [2.76, 0.16, 1.6], [5.4, 0.07, 0.9], [0.5, 0.2, 3]].forEach(([m, v, d]) => tone('sine', f * m, f * m, d, v)); },
    pluck(n) { const f = 82.41 * Math.pow(2, n / 12); tone('triangle', f, f, 1.1, 0.34); tone('sawtooth', f, f, 0.09, 0.1); tone('sine', f * 2, f * 2, 0.5, 0.08); },
    chime() { [0, 2, 4, 7].forEach((s, i) => tone('sine', hz(s + 5), hz(s + 5), 0.5, 0.22, i * 0.09)); }
  };
  return {
    play(voice, note = 0, pan = 0) {
      if (!on) return;
      try {
        if (!ctx() || !voices[voice]) return;
        dest = out;
        if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(out); dest = p; }
        voices[voice](note); dest = out;
      } catch (e) { /* sound is a nicety */ }
    },
    set room(v) { room = v; if (wet) wet.gain.value = v; },
    unlock() { try { ctx(); } catch (e) { /* */ } },
    set on(v) { on = !!v; }, get on() { return on; }
  };
}

/* ---------- the toy ---------- */
export function createToy(cfg) {
  const id = cfg.id || 'toy';
  const mount = cfg.mount || document.getElementById('toy') || document.body;
  const q = new URLSearchParams(location.search);
  const card = q.has('card');
  const still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const handlers = {};
  const emit = (name, ...a) => (handlers[name] || []).forEach((fn) => { try { fn(...a); } catch (e) { console.error(e); } });

  const store = {
    get(k, d) { try { const v = localStorage.getItem('pc-toy:' + id + ':' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pc-toy:' + id + ':' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  const sound = makeSound();
  sound.on = store.get('sound', true);
  if (cfg.room) sound.room = typeof cfg.room === 'number' ? cfg.room : 0.22;

  /* ----- chrome ----- */
  mount.classList.add('toy'); if (card) mount.classList.add('toy--card');
  mount.textContent = '';
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const canvas = el('canvas', 'toy-canvas'); canvas.setAttribute('aria-hidden', 'true');
  const top = el('header', 'toy-top');
  const back = el('a', 'toy-back', (cfg.back && cfg.back.label) || 'Toys'); back.href = (cfg.back && cfg.back.href) || '/toys/';
  const tools = el('div', 'toy-tools');
  const mkBtn = (label, glyph, fn) => { const b = el('button', 'toy-tool', glyph); b.type = 'button'; b.setAttribute('aria-label', label); b.title = label; b.addEventListener('click', fn); tools.appendChild(b); return b; };
  const bSound = mkBtn('Sound', '', () => { sound.on = !sound.on; store.set('sound', sound.on); paintTools(); if (sound.on) sound.play('pop', 4); });
  const bNight = mkBtn('Day or night', '', () => setNight(!night, true));
  const bShare = mkBtn('Share', '↗', share);
  const tool = (label, glyph, fn) => { const b = mkBtn(label, glyph, fn); tools.insertBefore(b, tools.firstChild); return b; };
  top.append(back, tools);
  const foot = el('footer', 'toy-foot');
  const h1 = el('h1', 'toy-title', cfg.title || 'Toy');
  const hint = el('p', 'toy-hint', cfg.hint || '');
  const status = el('p', 'toy-status'); status.setAttribute('aria-live', 'polite');
  const pips = el('div', 'toy-pips'); pips.setAttribute('aria-hidden', 'true');
  const nav = el('nav', 'toy-nav'); nav.setAttribute('aria-label', 'More toys');
  (cfg.links || DEFAULT_LINKS).forEach((l) => { const a = el('a', l.id === id ? 'is-here' : '', l.label); a.href = l.href; if (l.id === id) a.setAttribute('aria-current', 'page'); nav.appendChild(a); });
  foot.append(h1, hint, status, pips, nav);
  const keys = el('div', 'toy-keys'); keys.setAttribute('role', 'group'); keys.setAttribute('aria-label', (cfg.title || 'Toy') + ' buttons');
  const toast = el('div', 'toy-toast'); toast.setAttribute('role', 'status');
  mount.append(canvas, top, keys, foot, toast);

  let toastTimer = 0;
  function say(text, ms = 2200) { toast.textContent = text; toast.classList.add('is-on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-on'), ms); }
  /* Send a link: the phone's share sheet when there is one, otherwise Text it and Copy. */
  let sheet = null;
  function sheetOpen(d) {
    if (sheet) sheet.remove();
    sheet = el('div', 'toy-sheet'); sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Send this link');
    const line = el('p', 'toy-sheet-line', d.text || d.title);
    const sms = el('a', 'toy-sheet-go', 'Text it'); sms.href = 'sms:?&body=' + encodeURIComponent((d.text ? d.text + ' ' : '') + d.url);
    const copy = el('button', 'toy-sheet-go', 'Copy link'); copy.type = 'button';
    const field = el('input', 'toy-sheet-url'); field.readOnly = true; field.value = d.url; field.setAttribute('aria-label', 'Link');
    copy.addEventListener('click', () => {
      const ok = () => { copy.textContent = 'Copied'; }, no = () => { field.hidden = false; field.focus(); field.select(); };
      if (navigator.clipboard) navigator.clipboard.writeText(d.url).then(ok, no); else no();
    });
    field.hidden = true;
    const close = el('button', 'toy-sheet-x', 'Close'); close.type = 'button'; close.addEventListener('click', () => { sheet.remove(); sheet = null; });
    sheet.append(line, sms, copy, field, close); mount.appendChild(sheet); copy.focus();
  }
  function send(data = {}) {
    const d = { title: data.title || document.title, text: data.text || '', url: data.url || location.origin + location.pathname };
    if (navigator.share) return navigator.share(d).then(() => true, (e) => { if (!e || e.name !== 'AbortError') sheetOpen(d); return false; });
    sheetOpen(d); return Promise.resolve(false);
  }
  function share() { send({}); }
  function setPips(done, total) {
    while (pips.children.length < total) pips.appendChild(el('i'));
    while (pips.children.length > total) pips.lastChild.remove();
    [...pips.children].forEach((p, i) => p.classList.toggle('is-on', i < done));
  }

  /* ----- theme ----- */
  let pal = Object.assign({ day: {}, night: {} }, cfg.palette || {});
  function setPalette(p) { pal = Object.assign({ day: {}, night: {} }, p); setNight(night, false); }
  let night = cfg.night != null ? !!cfg.night : store.get('night', !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches));
  function paintTools() { bSound.textContent = sound.on ? '♪' : '×'; bSound.setAttribute('aria-pressed', String(sound.on)); bNight.textContent = night ? '☼' : '☾'; }
  function setNight(v, save) {
    night = v; if (save) store.set('night', v);
    const p = Object.assign({ bg: '#f6f0e4', bg2: '#eadfcb', ink: '#3a2a1c', accent: '#e8902c' }, night ? Object.assign({ bg: '#1b1a2b', bg2: '#0f0e1a', ink: '#f3ecdf' }, pal.night) : pal.day);
    mount.style.setProperty('--toy-bg', p.bg); mount.style.setProperty('--toy-bg2', p.bg2);
    mount.style.setProperty('--toy-ink', p.ink); mount.style.setProperty('--toy-accent', p.accent);
    mount.classList.toggle('is-night', night);
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = p.bg;
    if (three) { three.hemi.intensity = night ? 0.75 : 1.35; three.sun.intensity = night ? 1.5 : 2.3; three.shadow.opacity = night ? 0.45 : 0.26; tint(p); wake(); }
    paintTools(); emit('theme', night);
  }

  /* ----- three ----- */
  let three = null;
  const items = [];
  const root = new THREE.Group();
  const wob = { x: 0, z: 0, vx: 0, vz: 0 };
  let held = null;       // the thing being dragged, if any
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 200);
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd9c8a8, 1.35);
    const sun = new THREE.DirectionalLight(0xfff4e2, 2.3);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0004; sun.shadow.radius = 5;
    const shadow = new THREE.ShadowMaterial({ opacity: 0.26 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), shadow);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    scene.add(hemi, sun, sun.target, ground, root);
    three = { renderer, scene, cam, hemi, sun, shadow, ray: new THREE.Raycaster() };
    if (cfg.gloss) {   /* a tiny studio to reflect: pale walls and two soft lights, baked once into an environment map */
      const studio = new THREE.Scene(), wall = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.MeshBasicMaterial({ color: 0x8c8c8c, side: THREE.BackSide }));
      const box = (w, h, x, y, z, v) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
      studio.add(wall); box(14, 10, -9, 12, 6, 6); box(8, 8, 11, 9, -4, 3); box(20, 4, 0, 14, -12, 2);
      const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(studio, 0.04).texture; pm.dispose();
      three.gloss = typeof cfg.gloss === 'number' ? cfg.gloss : 0.55;
    }
  } catch (e) {
    mount.classList.add('toy--flat'); /* no WebGL: the real buttons become the toy */
  }

  /* mist and mesh: an optional look. Mist is a slow drifting field behind everything; the mesh is a fine
     wire sheet under the pieces that ripples when something is pressed or set down. */
  const rgb = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim()); const n = m ? parseInt(m[1], 16) : 0xf6f0e4; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const ripples = [];
  let mist = null, wire = null;
  if (three && cfg.mist) {
    const bgScene = new THREE.Scene(), bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { t: { value: 0 }, asp: { value: 1 }, a: { value: new THREE.Vector3(1, 1, 1) }, b: { value: new THREE.Vector3(1, 1, 1) }, c: { value: new THREE.Vector3(1, 1, 1) }, amt: { value: typeof cfg.mist === 'number' ? cfg.mist : 0.3 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `precision mediump float; varying vec2 vUv; uniform float t, asp, amt; uniform vec3 a, b, c;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
        float fbm(vec2 p){ float v = 0.0, s = 0.5; for (int i = 0; i < 4; i++) { v += s * n(p); p = p * 2.03 + 7.1; s *= 0.5; } return v; }
        void main(){
          vec2 p = vec2(vUv.x * asp, vUv.y) * 1.5;
          float w = fbm(p + vec2(t * 0.030, -t * 0.020));
          float m = fbm(p * 1.3 + w * 1.7 + vec2(-t * 0.015, t * 0.025));
          vec3 col = mix(a, b, smoothstep(0.22, 0.82, m));
          col = mix(col, c, smoothstep(0.5, 0.95, fbm(p * 0.7 + m + 5.0)) * amt);
          col += (h(gl_FragCoord.xy + t) - 0.5) * 0.022;
          gl_FragColor = vec4(col, 1.0);
        }`
    });
    bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
    mist = { scene: bgScene, cam: bgCam, u: mat.uniforms };
    three.renderer.autoClear = false;
  }
  if (three && cfg.mesh) {
    const N = 30, geo = new THREE.BufferGeometry(), pts = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j < N; j++) { pts.push(i, j, i, j + 1); pts.push(j, i, j + 1, i); }   // grid coords, filled in fit()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(pts.length / 2 * 3), 3));
    const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false }));
    lines.frustumCulled = false; three.scene.add(lines);
    wire = { N, grid: pts, lines, cx: 0, cz: 0, size: 10 };
  }
  function tint(p) {
    if (mist) { mist.u.a.value.set(...rgb(p.bg)); mist.u.b.value.set(...rgb(p.bg2)); mist.u.c.value.set(...rgb(p.accent)); }
    if (wire) wire.lines.material.color.setRGB(...rgb(night ? p.accent : p.ink), THREE.SRGBColorSpace);
  }
  function ripple(x, z, amp = 0.16) { if (!wire || still) return; ripples.push({ x, z, amp, t: 0 }); if (ripples.length > 6) ripples.shift(); wake(); }
  function drawWire(dt) {
    const { N, grid, lines, cx, cz, size } = wire, pos = lines.geometry.attributes.position.array, cell = size / N;
    for (const r of ripples) r.t += dt;
    for (let i = ripples.length - 1; i >= 0; i--) if (ripples[i].t > 2.6) ripples.splice(i, 1);
    for (let k = 0, o = 0; k < grid.length; k += 2, o += 3) {
      const x = cx + (grid[k] - N / 2) * cell, z = cz + (grid[k + 1] - N / 2) * cell; let y = 0.012;
      for (const r of ripples) { const d = Math.hypot(x - r.x, z - r.z), ph = d - r.t * 4.2; if (ph < 0 && ph > -3.2) y += r.amp * Math.sin(ph * 3.4) * Math.exp(ph * 0.9) * Math.exp(-r.t * 1.3) / (1 + d * 0.25); }
      pos[o] = x; pos[o + 1] = y; pos[o + 2] = z;
    }
    lines.geometry.attributes.position.needsUpdate = true;
  }

  /* particles */
  const bits = [];
  if (three) {
    const g = new THREE.SphereGeometry(0.09, 8, 6);
    for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff })); m.visible = false; three.scene.add(m); bits.push({ m, life: 0, v: new THREE.Vector3() }); }
  }
  function burst(it, n = 6) {
    if (!three || still) return;
    let k = 0;
    for (const b of bits) {
      if (b.life > 0 || k >= n) continue;
      const a = Math.random() * TAU, s = 0.04 + Math.random() * 0.05;
      b.m.position.set(it.x, it.h * 0.7, it.z); b.m.material.color.set(it.color);
      b.v.set(Math.cos(a) * s, 0.09 + Math.random() * 0.07, Math.sin(a) * s); b.life = 1; b.m.visible = true; k++;
    }
  }

  /* faces: a URL or a draw(ctx, size) function, painted onto the top of a shape */
  function faceTexture(it, face) {
    const size = it.faceSize || 512, c = document.createElement('canvas'); c.width = size; c.height = Math.max(8, Math.round(size * it.d / it.w));
    const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    if (it.pixel) { tex.magFilter = THREE.NearestFilter; x.imageSmoothingEnabled = false; }
    const done = () => { tex.needsUpdate = true; it.mat.map = tex; if (!it.latch) it.mat.color.set('#ffffff'); it.mat.needsUpdate = true; wake(); };
    if (typeof face === 'function') { face(x, c.width, c.height); done(); }
    else {
      x.fillStyle = it.color; x.fillRect(0, 0, size, size);
      const img = new Image(); img.crossOrigin = 'anonymous'; img.decoding = 'async';
      img.onload = () => {
        const m = (it.faceInset || 0) * size; x.imageSmoothingEnabled = !it.pixel;
        x.drawImage(img, 0, 0, c.width, c.height);
        if (m) { /* keep the whole picture on the flat top: border it with its own corner colour */
          try { const d = x.getImageData(2, 2, 1, 1).data; x.fillStyle = 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; } catch (e) { x.fillStyle = it.color; }
          x.fillRect(0, 0, c.width, c.height); x.drawImage(img, m, m, c.width - 2 * m, c.height - 2 * m);
        }
        done();
      };
      img.src = face;
    }
    it.tex = tex; it.faceCanvas = c;
    return tex;
  }

  function add(o) {
    const it = Object.assign({ shape: 'dome', x: 0, z: 0, r: 0.6, h: null, color: '#f2b63c', latch: true, voice: 'pop', note: items.length, label: null, p: 0, v: 0, target: 0, down: false, enabled: true, drag: false, lift: 0 }, o);
    it.tx = it.hx = it.x; it.tz = it.hz = it.z;
    it.w = it.w || it.r * 2; it.d = it.d || it.r * 2;
    it.h = it.h || (it.shape === 'dome' ? Math.min(it.w, it.d) * 0.42 : it.shape === 'slab' ? 0.22 : 0.42);
    it.label = it.label || 'Button ' + (items.length + 1);
    if (it.enter && !still) it.p = 0.9; /* pop in */
    if (three) {
      const e = it.shape === 'dome' ? 1 : it.shape === 'slab' ? 0.22 : 0.34;
      it.mat = new THREE.MeshPhysicalMaterial({ color: it.color, roughness: it.rough != null ? it.rough : 0.42, clearcoat: 0.55, clearcoatRoughness: 0.4, envMapIntensity: three.gloss || 0 });
      it.mesh = new THREE.Mesh(softGeometry(it.w / 2, it.h, it.d / 2, e), it.mat);
      it.mesh.castShadow = true; it.mesh.receiveShadow = true; it.mesh.userData.it = it;
      it.mesh.position.set(it.x, 0, it.z);
      if (it.face) faceTexture(it, it.face);
      root.add(it.mesh);
    }
    const b = el('button', 'toy-key', it.label); b.type = 'button';
    if (it.latch) b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { if (it.drag) { picked = it; say('Holding ' + it.label + '. Now choose where it goes.', 2600); emit('grab', it); } else press(it, true); });
    b.addEventListener('focus', () => { if (it.mat) { it.mat.emissive.set('#ffffff'); it.mat.emissiveIntensity = 0.16; wake(); } });
    b.addEventListener('blur', () => { if (it.mat) { it.mat.emissiveIntensity = it.glow || 0; if (!it.glow) it.mat.emissive.set('#000000'); wake(); } });
    b.disabled = !it.enabled;
    it.button = b; keys.appendChild(b);
    items.push(it); wake();
    return it;
  }
  /* slots: flat marks on the table that dragged things can be set down on */
  const slots = [];
  let picked = null;     // keyboard and screen-reader carrying: choose a thing, then choose a slot
  function addSlot(o) {
    const sl = Object.assign({ x: 0, z: 0, r: 1, color: '#ffffff', label: 'Place ' + (slots.length + 1), data: null }, o);
    if (three) {
      const g = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CircleGeometry(sl.r, 48), new THREE.MeshBasicMaterial({ color: sl.color, transparent: true, opacity: sl.fill != null ? sl.fill : 0.16, depthWrite: false }));
      const rim = new THREE.Mesh(new THREE.RingGeometry(sl.r * 0.955, sl.r, 64), new THREE.MeshBasicMaterial({ color: sl.color, transparent: true, opacity: 0.7, depthWrite: false }));
      disc.rotation.x = rim.rotation.x = -Math.PI / 2; g.add(disc, rim); g.position.set(sl.x, 0.02, sl.z); root.add(g);
      if (sl.face) { const c = document.createElement('canvas'); c.width = c.height = 256; sl.face(c.getContext('2d'), 256); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; disc.material.map = tx; disc.material.opacity = 1; disc.material.color.set('#ffffff'); sl.tex = tx; sl.faceCanvas = c; }
      sl.group = g; sl.disc = disc; sl.rim = rim;
    }
    const b = el('button', 'toy-key toy-slot', sl.label); b.type = 'button';
    b.addEventListener('click', () => { if (picked) { const it = picked; picked = null; emit('drop', it, sl, true); } else say('Choose something to carry first.'); });
    sl.button = b; keys.appendChild(b); slots.push(sl); wake();
    return sl;
  }
  function redrawSlot(sl, draw) { if (!sl.faceCanvas) return; draw(sl.faceCanvas.getContext('2d'), 256); sl.tex.needsUpdate = true; wake(); }
  function moveTo(it, x, z) { it.tx = x; it.tz = z; wake(); }
  function home(it) { moveTo(it, it.hx, it.hz); }
  function cancelDrag() { held = null; wake(); }
  function remove(it) { const i = items.indexOf(it); if (i < 0) return; items.splice(i, 1); if (it.mesh) { root.remove(it.mesh); it.mesh.geometry.dispose(); it.mat.dispose(); if (it.tex) it.tex.dispose(); } it.button.remove(); wake(); }
  function clear() {
    picked = null; held = null;
    slots.splice(0).forEach((sl) => { if (sl.group) { root.remove(sl.group); sl.disc.geometry.dispose(); sl.rim.geometry.dispose(); sl.disc.material.dispose(); sl.rim.material.dispose(); if (sl.tex) sl.tex.dispose(); } sl.button.remove(); });
    items.splice(0).forEach((it) => { if (it.mesh) { root.remove(it.mesh); it.mesh.geometry.dispose(); it.mat.dispose(); if (it.tex) it.tex.dispose(); } it.button.remove(); });
  }
  function setFace(it, face) { if (!three) return; if (it.tex) it.tex.dispose(); faceTexture(it, face); }
  function redraw(it, draw) { if (!three || !it.faceCanvas) return; draw(it.faceCanvas.getContext('2d'), it.faceCanvas.width, it.faceCanvas.height); it.tex.needsUpdate = true; wake(); }
  function glow(it, color, amount) { it.glow = amount; if (it.mat) { it.mat.emissive.set(amount ? color : '#000000'); it.mat.emissiveIntensity = amount; wake(); } }

  function press(it, fromKey) {
    if (!it.enabled) return;
    if (it.latch && it.down) { if (!fromKey) pulse(it, 0.12); return; }
    sound.unlock();
    if (it.latch) { it.down = true; it.target = 0.78; it.button.setAttribute('aria-pressed', 'true'); }
    it.v += still ? 0 : 0.34; if (still && !it.latch) { it.p = 0.6; }
    if (it.voice) sound.play(it.voice, it.note, it.x * 0.16);   // left things sound left
    if (navigator.vibrate) { try { navigator.vibrate(it.buzz || 8); } catch (e) { /* */ } }
    wob.vx += it.z * 0.0035; wob.vz -= it.x * 0.0035; ripple(it.x, it.z);
    if (it.burst !== false) burst(it, it.latch ? 7 : 3);
    wake();
    emit('press', it);
    if (it.latch && items.every((i) => !i.latch || i.down || !i.enabled)) emit('alldown');
  }
  function enable(it, v) { it.enabled = !!v; it.button.disabled = !v; }
  function pulse(it, amt = 0.2) { it.v += still ? 0 : amt; wake(); }
  function release(it) { it.down = false; it.target = 0; it.v -= 0.12; if (it.latch) it.button.setAttribute('aria-pressed', 'false'); wake(); }
  function releaseAll() { items.forEach((it, i) => { if (it.down) setTimeout(() => release(it), still ? 0 : i * 28); }); }

  /* ----- fit any layout to any screen ----- */
  const box = new THREE.Box3(), corners = [];
  for (let i = 0; i < 8; i++) corners.push(new THREE.Vector3());
  function fit() {
    if (!three || !(items.length + slots.length)) return;
    const W = mount.clientWidth, H = mount.clientHeight; if (!W || !H) return;
    const { renderer, cam, sun } = three;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(W, H, false); cam.aspect = W / H; cam.clearViewOffset(); cam.updateProjectionMatrix();
    box.makeEmpty();
    items.forEach((it) => { box.expandByPoint(new THREE.Vector3(it.hx - it.w / 2, 0, it.hz - it.d / 2)); box.expandByPoint(new THREE.Vector3(it.hx + it.w / 2, it.h, it.hz + it.d / 2)); });
    slots.forEach((sl) => { box.expandByPoint(new THREE.Vector3(sl.x - sl.r, 0, sl.z - sl.r)); box.expandByPoint(new THREE.Vector3(sl.x + sl.r, 0.1, sl.z + sl.r)); });
    if (cfg.pad) box.expandByScalar(cfg.pad);
    const c = box.getCenter(new THREE.Vector3()); c.y = 0;
    /* a phone on its side: the title and links move to a left column, and the toy takes the rest */
    const side = !card && W > H && H <= 520, leftPx = side ? foot.offsetWidth : 0;
    const topPx = card ? 40 : side ? 12 : top.offsetHeight + 10, botPx = card ? 40 : side ? 12 : foot.offsetHeight + 10;
    const yHi = 1 - 2 * topPx / H, yLo = -1 + 2 * botPx / H, xMax = 1 - (2 * (card ? 60 : 14) + leftPx) / W;
    const tilt = (cfg.tilt != null ? cfg.tilt : 34) * Math.PI / 180;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    let lo = 3, hi = 160, mid = 0, y0 = 0, y1 = 0;
    const probe = (dist) => {
      cam.position.copy(c).addScaledVector(dir, dist); cam.lookAt(c); cam.updateMatrixWorld();
      let xm = 0; y0 = 1e9; y1 = -1e9; let k = 0;
      for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
        const p = corners[k++].set(x, y, z).project(cam); xm = Math.max(xm, Math.abs(p.x)); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
      }
      return xm <= xMax && (y1 - y0) <= (yHi - yLo);
    };
    for (let i = 0; i < 22; i++) { mid = (lo + hi) / 2; if (probe(mid)) hi = mid; else lo = mid; }
    probe(hi);
    const shift = ((yHi + yLo) / 2 - (y0 + y1) / 2) * H / 2;
    cam.setViewOffset(W, H, -leftPx / 2, shift, W, H); cam.updateProjectionMatrix();
    const span = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * 0.75 + 2;
    sun.position.set(c.x - span * 0.7, span * 1.5, c.z + span * 0.55); sun.target.position.copy(c);
    if (mist) mist.u.asp.value = W / H;
    if (wire) { wire.cx = c.x; wire.cz = c.z; wire.size = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * 1.9 + 6; drawWire(0); }
    const sc = sun.shadow.camera; sc.left = sc.bottom = -span; sc.right = sc.top = span; sc.near = 0.5; sc.far = span * 5; sc.updateProjectionMatrix();
    wake();
  }

  /* ----- draw only while something moves ----- */
  let raf = 0, last = 0, drawn = 0;
  function wake() { if (!three || raf || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    const k = clamp((now - last) / 16.7, 0.5, 2.2); last = now;
    let busy = false;
    for (const it of items) {
      it.v += (it.target - it.p) * 0.2 * k; it.v *= Math.pow(0.72, k); it.p = clamp(it.p + it.v * k, -0.3, 1.05);
      if (Math.abs(it.v) > 0.0008 || Math.abs(it.target - it.p) > 0.0008) busy = true; else { it.p = it.target; it.v = 0; }
      const s = 1 - 0.55 * it.p, f = (1 + 0.07 * it.p) * (it.grow || 1) * (1 + it.lift * 0.18);
      it.mesh.scale.set(f, Math.max(0.12, s * (it.grow || 1)), f);
      const dx = it.tx - it.x, dz = it.tz - it.z, want = it === held ? 1 : 0;
      if (Math.abs(dx) + Math.abs(dz) > 0.002) { const e = 1 - Math.pow(it === held ? 0.45 : 0.76, k); it.x += dx * e; it.z += dz * e; busy = true; } else { it.x = it.tx; it.z = it.tz; }
      if (Math.abs(want - it.lift) > 0.004) { it.lift += (want - it.lift) * (1 - Math.pow(0.7, k)); busy = true; } else it.lift = want;
      it.mesh.position.set(it.x, it.lift * 0.42, it.z);
      if (it.latch) { /* a pressed thing also dims, so it reads as down from straight above */
        const dim = 1 - 0.36 * clamp(it.p / 0.78, 0, 1);
        if (it.mat.map) it.mat.color.setScalar(dim); else it.mat.color.set(it.color).multiplyScalar(dim);
      }
    }
    wob.vx += -wob.x * 0.16 * k; wob.vz += -wob.z * 0.16 * k; wob.vx *= Math.pow(0.8, k); wob.vz *= Math.pow(0.8, k);
    wob.x += wob.vx * k; wob.z += wob.vz * k;
    if (Math.abs(wob.vx) + Math.abs(wob.vz) + Math.abs(wob.x) + Math.abs(wob.z) > 0.0004) busy = true; else wob.x = wob.z = 0;
    root.rotation.set(wob.x, 0, wob.z);
    for (const b of bits) {
      if (b.life <= 0) continue;
      b.v.y -= 0.011 * k; b.m.position.addScaledVector(b.v, k); b.life -= 0.035 * k; b.m.scale.setScalar(Math.max(0.01, b.life));
      if (b.life <= 0 || b.m.position.y < 0) { b.life = 0; b.m.visible = false; } else busy = true;
    }
    if (wire && ripples.length) { drawWire(k / 60); busy = true; }
    /* mist drifts on its own, but slowly: when nothing else is moving, draw about twelve frames a second */
    const drift = mist && !still;
    if (busy || !drift || now - drawn > 80) {
      drawn = now;
      if (mist) { mist.u.t.value = still ? 3 : now / 1000; three.renderer.clear(); three.renderer.render(mist.scene, mist.cam); three.renderer.clearDepth(); }
      three.renderer.render(three.scene, three.cam);
    }
    if (busy || drift) raf = requestAnimationFrame(frame);
  }

  /* ----- touch ----- */
  if (three) {
    const ndc = new THREE.Vector2();
    canvas.addEventListener('pointerdown', (ev) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      three.ray.setFromCamera(ndc, three.cam);
      const hit = three.ray.intersectObjects(items.map((i) => i.mesh), false)[0];
      if (!hit) { sound.unlock(); return; }
      ev.preventDefault();
      const it = hit.object.userData.it;
      if (!it.drag || !it.enabled) { press(it); return; }
      sound.unlock(); held = it; heldId = ev.pointerId; heldAt = ev.timeStamp;   // input time, not the time we got round to it
      const g = groundPoint(ev); grabDx = it.x - g.x; grabDz = it.z - g.z; lastG.copy(g);
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
      sound.play('key'); if (navigator.vibrate) { try { navigator.vibrate(6); } catch (e) { /* */ } }
      wake(); emit('grab', it, ev.timeStamp);
    }, { passive: false });
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), gp = new THREE.Vector3(), lastG = new THREE.Vector3();
    let heldId = -1, heldAt = 0, grabDx = 0, grabDz = 0;
    function groundPoint(ev) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      three.ray.setFromCamera(ndc, three.cam);
      return three.ray.ray.intersectPlane(plane, gp) || gp.set(0, 0, 0);
    }
    canvas.addEventListener('pointermove', (ev) => {
      if (!held || ev.pointerId !== heldId) return;
      const g = groundPoint(ev), now = ev.timeStamp, dt = Math.max(8, now - heldAt) / 1000;
      const speed = Math.hypot(g.x - lastG.x, g.z - lastG.z) / dt; lastG.copy(g); heldAt = now;
      held.tx = g.x + grabDx; held.tz = g.z + grabDz; wake();
      emit('move', held, speed);
    });
    const letGo = (ev) => {
      if (!held || ev.pointerId !== heldId) return;
      const it = held; held = null; heldId = -1;
      let best = null, bd = 1e9;
      for (const sl of slots) { const d = Math.hypot(it.tx - sl.x, it.tz - sl.z); if (d < sl.r + it.w * 0.2 && d < bd) { bd = d; best = sl; } }
      ripple(it.tx, it.tz, 0.1); wake(); emit('drop', it, best, false, ev.timeStamp);
    };
    canvas.addEventListener('pointerup', letGo); canvas.addEventListener('pointercancel', letGo);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => { items.forEach((i) => { if (i.tex) i.tex.needsUpdate = true; }); fit(); });
    if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(mount); else window.addEventListener('resize', fit);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  }

  setNight(night, false);
  { const here = nav.querySelector('.is-here'); if (here && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = here.offsetLeft - (nav.clientWidth - here.offsetWidth) / 2; }
  const api = {
    id, three: THREE, items, store, sound, still, card,
    add, addSlot, redrawSlot, slots, remove, moveTo, home, cancelDrag, ripple, clear, fit, press, pulse, enable, tool, send, setPalette, release, releaseAll, burst, glow, setFace, redraw, say, setPips,
    setHint: (t) => { hint.textContent = t; }, setStatus: (t) => { status.textContent = t; },
    setTitle: (t) => { h1.textContent = t; },
    on: (name, fn) => { (handlers[name] = handlers[name] || []).push(fn); return api; },
    get night() { return night; }, setNight,
    cam: () => three && three.cam,
    ready() { fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); mount.classList.add('is-ready'); return api; }
  };
  if (q.has('test')) window.__toy = api;   // for scripted play-throughs
  return api;
}

export const DEFAULT_LINKS = [
  { id: 'drum', label: 'Drum', href: '/toys/drum/' },
  { id: 'office-noun', label: 'Office Noun', href: '/toys/office-noun/' },
  { id: 'froggos', label: 'Froggos', href: '/toys/froggos/' },
  { id: 'beads', label: 'Beads', href: '/pray/beads/' },
  { id: 'press', label: 'Press', href: '/toys/press/' },
  { id: 'pop-note', label: 'Pop Note', href: '/toys/pop-note/' },
  { id: 'pass-the-froggo', label: 'Pass the Froggo', href: '/toys/pass-the-froggo/' },
  { id: 'town-pop', label: 'Town Pop', href: '/toys/town-pop/' },
  { id: 'el-segundo', label: 'El Segundo', href: '/toys/el-segundo/' },
  { id: 'dink', label: 'Dink', href: '/toys/dink/' },
  { id: 'blocks', label: 'Blocks', href: '/toys/blocks/' },
  { id: 'noun-mixer', label: 'Noun Mixer', href: '/toys/noun-mixer/' },
  { id: 'loop', label: 'Loop', href: '/toys/loop/' },
  { id: 'front-desk', label: 'Front Desk', href: '/toys/front-desk/' }
];
