// Pickup: the place, the balls, and a Noun with a scooper. Feet. A level's x is across and y is away from you;
// on a wide screen the whole place lies on its side.

import * as THREE from '../third-shot/vendor/three.module.min.js';
import { nounGeometry } from '../third-shot/court.js';
import { TOOLS } from './places.js';
import { BALL, clamp, rng } from './world.js';

const lerp = (a, b, t) => a + (b - a) * t;
const lam = (color, o = {}) => new THREE.MeshLambertMaterial({ color, ...o });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const PICKLE = {
  a: '#068940', b: '#8dd122', c: '#0b5027', d: '#f3322c', e: '#ffffff', f: '#000000', g: '#c54e38', h: '#d7d3cd',
  rows: `...|.........aaaa|.......aaaaaaaa|......aaabaaaaaa|......aaacaaabaa|.....aabaaaaaacaa|.....aacaaabaaaaaaa|.....aaaaaacaaaabcaaaaa|.....abaaaaaaaaaaaaaaaaaa|.....acaaaddddddaddddddaaa|.....aaaaadeeffdadeeffdaaa|.....aaddddeeffdddeeffdaaaa|......adaadeeffdadeeffdaaaa|......adaadeeffdadeeffdaaba|......aabaddddddaddddddaaca|.......acaaaaaaaaaaaaaaaaaa|.......aaaaaaaaaaafbbcaaaa|........aaabcabaaaaccaaaaa|..........aaaaacaaaaaaaaa|.........gggaaaaaaaaaaa|.........ggggggegeggggg|.........ggggggegeggggg|.........ggggggegeggggg|.........gg.gggeghggggg|.........gg.gggeggggggg|.........gg.ggghggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg`,
};
const pickleGrid = () => {
  const rows = PICKLE.rows.split('|');
  return Array.from({ length: 32 }, (_, r) => Array.from({ length: 32 }, (_, k) => { const c = (rows[r - (32 - rows.length)] || '')[k]; return c && c !== '.' ? PICKLE[c] : null; }));
};

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  draw(c.getContext('2d'), c.width, c.height);
  return c;
}
function texture(c, repeat) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

/** A box, resting on the ground, with its middle at x, z. */
function block(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y + h / 2, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export class Scene {
  constructor(el, noun, { still = false } = {}) {
    this.el = el;
    this.still = still;
    this.renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(26, 1, 10, 600);
    this.noun = noun;
    this.ray = new THREE.Raycaster();
    this.ground = new THREE.Plane(V(0, 1, 0), 0);
    this.inset = { top: 90, bottom: 130, side: 10 };
    this.fly = [];
    this.t = 0;
  }

  /** From the level's feet to where that is in the scene. */
  at(x, y, h = 0, out = V(0, 0, 0)) {
    const m = y - this.place.l / 2;
    return this.wide ? out.set(m, h, x) : out.set(x, h, -m);
  }

  size(w, h, dpr = 1) {
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(Math.min(dpr, 2));
    this.renderer.setSize(w, h, false);
    const wide = w > h * 1.05;
    const flip = this.place && wide !== this.wide;
    this.wide = wide;
    if (flip) this.build(this.place, this.round);
    if (this.place) this._frame();
  }

  /** Stand back far enough to see all of it, between the words at the top and the scoopers at the bottom. */
  _frame() {
    const p = this.place;
    const pitch = ((this.wide ? 50 : 54) * Math.PI) / 180;
    const c = this.camera;
    c.clearViewOffset();
    c.aspect = this.w / this.h;
    c.updateProjectionMatrix();
    const far = p.look.edge === 'fence' ? 4.4 : p.look.edge === 'wall' ? 5 : 2;
    const pts = [];
    for (const sx of [p.w / -2, p.w / 2]) for (const y of [0, p.l]) { pts.push(this.at(sx, y, 0)); const v = this.at(sx, y, far); if (v.z < -1) pts.push(v); }
    const { top, bottom, side } = this.inset;
    const need = { x: 1 - (2 * side) / this.w, y0: -1 + (2 * bottom) / this.h, y1: 1 - (2 * top) / this.h };
    let D = 120;
    let tz = 0;
    for (let k = 0; k < 24; k += 1) {
      c.position.set(0, D * Math.sin(pitch), tz + D * Math.cos(pitch));
      c.lookAt(0, 0, tz);
      c.updateMatrixWorld();
      let mx = 0;
      let lo = 9;
      let hi = -9;
      for (const v of pts) { const q = v.clone().project(c); mx = Math.max(mx, Math.abs(q.x)); lo = Math.min(lo, q.y); hi = Math.max(hi, q.y); }
      const s = Math.max(mx / need.x, (hi - lo) / (need.y1 - need.y0));
      D *= lerp(1, s, 0.85);
      const mid = (hi + lo) / 2 - (need.y1 + need.y0) / 2;
      tz -= mid * D * Math.tan((c.fov * Math.PI) / 360) / Math.sin(pitch) * 0.9;
    }
    this.pitch = pitch;
    this.D = D;
  }

  /** Which bit of ground is under a finger. Level feet, or null for the sky. */
  under(px, py) {
    this.ray.setFromCamera({ x: (px / this.w) * 2 - 1, y: 1 - (py / this.h) * 2 }, this.camera);
    const hit = this.ray.ray.intersectPlane(this.ground, V(0, 0, 0));
    if (!hit) return null;
    return this.wide ? [hit.z, hit.x + this.place.l / 2] : [hit.x, this.place.l / 2 - hit.z];
  }

  /** Where something is on the screen, in CSS pixels. */
  where(x, y, h = 0) {
    const q = this.at(x, y, h).project(this.camera);
    return [((q.x + 1) / 2) * this.w, ((1 - q.y) / 2) * this.h];
  }

  build(place, round) {
    this.place = place;
    this.round = round;
    Object.assign(this, { fans: null, flag: null, lamp: null, see: null, dog: null, puffs: null, cage: null, discs: null });
    this.scene.traverse((o) => { if (o !== this.scene) o.dispose?.(); o.geometry?.dispose?.(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose?.(); x.dispose?.(); }); });
    this.scene.clear();
    this.fly = [];
    const k = place.look;
    this.scene.background = new THREE.Color(k.sky);
    const night = Boolean(k.dark);
    this.renderer.toneMappingExposure = 1.05;
    this.hemi = new THREE.HemisphereLight(night ? '#8fa9e0' : '#e6f1fb', night ? '#3a4870' : '#c9a98a', night ? 1.5 : 1.9);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(k.sun, night ? 0.6 : 2.5);
    const S = Math.max(place.w, place.l) * 0.62;
    sun.position.set(-S * 0.62, S * 1.05, S * 0.18);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: S * 4 });
    sun.shadow.bias = -0.0012;
    sun.shadow.normalBias = 0.06;
    this.scene.add(sun);
    this._ground();
    this._edge();
    place.things.forEach((t) => this._thing(t));
    this._basket();
    this._balls();
    this._line();
    this._him();
    if (place.dog) this._dog();
    if (place.drain) this._drain();
    if (place.wind) this._flag();
    if (night) this._lamps();
    this.setTool(round.tool);
    if (this.w) this._frame();
  }

  _group(x, y, h = 0) { const g = new THREE.Group(); this.at(x, y, h, g.position); this.scene.add(g); return g; }
  /** Across and away, as seen on this screen. */
  _dims(w, d) { return this.wide ? [d, w] : [w, d]; }

  /** Lay something drawn like a map (x to the right, away from you at the top) down on the ground. */
  _flat(m) { m.setRotationFromMatrix(new THREE.Matrix4().makeBasis(this.wide ? V(0, 0, 1) : V(1, 0, 0), this.wide ? V(1, 0, 0) : V(0, 0, -1), V(0, 1, 0))); }

  _ground() {
    const p = this.place;
    const k = p.look;
    const s = 22;
    const random = rng(5);
    const c = canvas(p.w * s, p.l * s, (g, W, H) => {
      const X = (x) => (x + p.w / 2) * s;
      const Y = (y) => H - y * s;
      g.fillStyle = k.ground;
      g.fillRect(0, 0, W, H);
      const net = p.things.find((t) => t.k === 'net');
      const half = p.big ? 16 : 10;
      const long = p.big ? 32 : 22;
      const paint = (x0, y0, x1, y1, fill) => { g.fillStyle = fill; g.fillRect(X(x0), Y(y1), (x1 - x0) * s, (y1 - y0) * s); };
      if (k.wood) for (let x = 0; x < W; x += s * 0.55) { g.fillStyle = `rgba(90,50,20,${0.03 + random() * 0.09})`; g.fillRect(x, 0, s * 0.55 - 1, H); }
      const courts = p.big ? [[-10.6, 38], [10.6, 38]] : [[0, net.y]];
      for (const [cx, cy] of courts) {
        const hw = p.big ? 8.6 : half;
        const hl = p.big ? 19 : long;
        const kit = p.big ? 6 : 7;
        if (!k.sand) { paint(cx - hw, cy - hl, cx + hw, cy + hl, k.court); paint(cx - hw, cy - kit, cx + hw, cy + kit, k.kitchen); }
        g.strokeStyle = k.lines;
        g.lineWidth = s * (k.sand ? 0.24 : 0.2);
        g.strokeRect(X(cx - hw), Y(cy + hl), hw * 2 * s, hl * 2 * s);
        for (const d of [-1, 1]) { g.beginPath(); g.moveTo(X(cx - hw), Y(cy + d * kit)); g.lineTo(X(cx + hw), Y(cy + d * kit)); g.moveTo(X(cx), Y(cy + d * kit)); g.lineTo(X(cx), Y(cy + d * hl)); g.stroke(); }
      }
      if (k.wood) { g.strokeStyle = 'rgba(178,52,40,.55)'; g.lineWidth = s * 0.16; g.beginPath(); g.arc(X(0), Y(p.l), 19 * s, 0, 7); g.stroke(); g.beginPath(); g.arc(X(0), Y(0), 19 * s, 0, 7); g.stroke(); }
      if (k === undefined) return;
      if (p.id === 'lot') { g.strokeStyle = 'rgba(245,245,240,.8)'; g.lineWidth = s * 0.3; for (const [x0, x1] of [[-p.w / 2, -9.4], [9.4, p.w / 2]]) for (let y = 2; y < p.l; y += 16.6) { g.beginPath(); g.moveTo(X(x0), Y(y)); g.lineTo(X(x1), Y(y)); g.stroke(); } }
      const dots = k.sand ? 9000 : 5200;
      for (let i = 0; i < dots; i += 1) { const v = random(); g.fillStyle = v < 0.5 ? `rgba(20,16,10,${k.sand ? 0.1 : 0.06})` : `rgba(255,250,235,${k.sand ? 0.2 : 0.07})`; const r = 0.6 + random() * (k.sand ? 2.2 : 1.6); g.fillRect(random() * W, random() * H, r, r); }
      if (k.sand) for (let i = 0; i < 90; i += 1) { g.strokeStyle = 'rgba(150,110,50,.12)'; g.lineWidth = 3; const x = random() * W; const y = random() * H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 12, x + 90, y + 4); g.stroke(); }
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.l), new THREE.MeshLambertMaterial({ map: texture(c) }));
    this._flat(plane);
    plane.receiveShadow = true;
    this.scene.add(plane);
    // What's outside.
    const out = { park: '#8fa860', gym: '#8a7f78', beach: '#e6cc96', roof: '#7d8a99', lot: '#7f9160', night: '#141f33' }[k.dark ? 'night' : k.wood ? 'gym' : k.sand ? 'beach' : k.edge === 'parapet' ? 'roof' : p.id === 'lot' ? 'lot' : 'park'];
    const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam(out));
    far.rotation.x = -Math.PI / 2;
    far.position.y = k.edge === 'parapet' ? -30 : -0.06;
    far.receiveShadow = true;
    this.scene.add(far);
    if (k.sand) { const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 60), lam('#4fa9c4')); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.03, -(this.wide ? p.w : p.l) / 2 - 34); this.scene.add(sea); const foam = new THREE.Mesh(new THREE.PlaneGeometry(400, 1.1), lam('#f8fbf6')); foam.rotation.x = -Math.PI / 2; foam.position.set(0, -0.02, -(this.wide ? p.w : p.l) / 2 - 4); this.scene.add(foam); }
    // Where a scooper won't work: hatched, along every wall.
    this.band = new THREE.Group();
    this.scene.add(this.band);
  }

  _hatch(gap) {
    this.band.clear();
    if (!gap) return;
    const p = this.place;
    const s = 16;
    const c = canvas(p.w * s, p.l * s, (g, W, H) => {
      const stripes = canvas(18, 18, (q) => { q.strokeStyle = 'rgba(255,95,63,.95)'; q.lineWidth = 4.4; q.beginPath(); for (const o of [-18, 0, 18]) { q.moveTo(o, 18); q.lineTo(o + 18, 0); } q.stroke(); });
      g.fillStyle = 'rgba(255,95,63,.3)';
      const zone = () => {
        g.beginPath();
        g.rect(0, 0, W, gap * s); g.rect(0, H - gap * s, W, gap * s); g.rect(0, gap * s, gap * s, H - 2 * gap * s); g.rect(W - gap * s, gap * s, gap * s, H - 2 * gap * s);
        for (const t of p.things) {
          if (t.thin) continue;
          const x = (t.x + p.w / 2) * s;
          const y = H - t.y * s;
          if (t.r) { g.moveTo(x + (t.r + gap) * s, y); g.arc(x, y, (t.r + gap) * s, 0, 7); } else g.rect(x - (t.w / 2 + gap) * s, y - (t.h / 2 + gap) * s, (t.w + 2 * gap) * s, (t.h + 2 * gap) * s);
        }
      };
      zone(); g.fill('nonzero');
      zone(); g.fillStyle = g.createPattern(stripes, 'repeat'); g.fill('nonzero');
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.l), new THREE.MeshBasicMaterial({ map: texture(c), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    this._flat(m);
    m.position.y = 0.035;
    m.renderOrder = 1;
    this.band.add(m);
    this.bandAt = this.t;
  }

  _edge() {
    const p = this.place;
    const kind = p.look.edge;
    const [W, L] = this._dims(p.w, p.l);
    const hx = W / 2;
    const hz = L / 2;
    const add = (o) => this.scene.add(o);
    if (kind === 'parapet') {
      const m = lam('#d9d6cc');
      add(block(W + 2.4, 2, 1.2, m, 0, 0, -hz - 0.6)); add(block(W + 2.4, 0.7, 1.2, m, 0, 0, hz + 0.6)); add(block(1.2, 1.5, L, m, -hx - 0.6, 0, 0)); add(block(1.2, 1.5, L, m, hx + 0.6, 0, 0));
      const under = lam('#aab0b6'); add(block(W + 2.4, 28, L + 2.4, under, 0, -28.2, 0));
      const city = rng(9); for (let i = 0; i < 26; i += 1) { const w = 7 + city() * 9; const h = 6 + city() * 20; add(block(w, h, 9, lam(['#b9c3cd', '#a5b2bf', '#c9c2b4', '#93a3b4'][i % 4]), -80 + i * 6.6, -30, -hz - 16 - city() * 34)); }
      return;
    }
    if (kind === 'wall') {
      const m = lam('#e7ddcb'); const pad = lam('#2c5b8f');
      add(block(W + 1, 9, 0.6, m, 0, 0, -hz - 0.3)); add(block(W, 4.6, 0.3, pad, 0, 0.4, -hz + 0.02));
      add(block(0.6, 1.4, L, m, -hx - 0.3, 0, 0)); add(block(0.6, 1.4, L, m, hx + 0.3, 0, 0)); add(block(W + 1, 0.5, 0.6, m, 0, 0, hz + 0.3));
      return;
    }
    if (kind === 'rope') {
      const post = lam('#f7f3e6'); const rope = lam('#2f6f8f');
      for (let i = 0; i <= 6; i += 1) for (const z of [-hz, hz]) add(block(0.3, z < 0 ? 2.6 : 1.4, 0.3, post, -hx + (W * i) / 6, 0, z));
      for (let i = 1; i < 6; i += 1) for (const x of [-hx, hx]) add(block(0.3, 1.8, 0.3, post, x, 0, -hz + (L * i) / 6));
      add(block(W, 0.14, 0.14, rope, 0, 2.2, -hz)); add(block(W, 0.14, 0.14, rope, 0, 1.0, hz)); add(block(0.14, 0.14, L, rope, -hx, 1.4, 0)); add(block(0.14, 0.14, L, rope, hx, 1.4, 0));
      return;
    }
    const dark = Boolean(p.look.dark);
    const post = lam(dark ? '#1b2536' : '#1f2b2a');
    const net = texture(canvas(64, 64, (g) => { g.strokeStyle = dark ? 'rgba(170,190,225,.45)' : 'rgba(240,245,240,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 64); g.moveTo(64, 0); g.lineTo(0, 64); g.stroke(); }), [1, 1]);
    const mesh = (w, h, x, y, z, ry) => { const t = net.clone(); t.repeat.set(w / 1.1, h / 1.1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; add(m); };
    const green = lam(dark ? '#13332c' : '#0f5a3e');
    add(block(W, 4.2, 0.16, green, 0, 0, -hz - 0.1));
    mesh(W, 5, 0, 4.2, -hz - 0.1, 0);
    mesh(L, 3.2, -hx - 0.1, 0, 0, Math.PI / 2);
    mesh(L, 3.2, hx + 0.1, 0, 0, Math.PI / 2);
    for (let i = 0; i <= 5; i += 1) add(block(0.26, 9.2, 0.26, post, -hx + (W * i) / 5, 0, -hz - 0.1));
    for (let i = 1; i <= 7; i += 1) for (const x of [-hx - 0.1, hx + 0.1]) add(block(0.2, 3.2, 0.2, post, x, 0, -hz + (L * i) / 7));
    add(block(W, 0.2, 0.2, post, 0, 9.1, -hz - 0.1)); add(block(0.16, 0.16, L, post, -hx - 0.1, 3.1, 0)); add(block(0.16, 0.16, L, post, hx + 0.1, 3.1, 0)); add(block(W, 0.34, 0.2, post, 0, 0, hz + 0.1));
  }

  _thing(t) {
    const g = this._group(t.x, t.y);
    const [w, d] = t.r ? [t.r * 2, t.r * 2] : this._dims(t.w, t.h);
    const put = (...a) => { const m = block(...a); g.add(m); return m; };
    const tube = (r, h, mat, x = 0, y = 0, z = 0, r2 = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, 18), mat); m.position.set(x, y + h / 2, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    switch (t.k) {
      case 'net': {
        const across = this.wide ? d : w;
        const post = lam('#20262b');
        const tape = lam('#f7f3e6');
        const mesh = texture(canvas(64, 64, (q) => { q.strokeStyle = 'rgba(18,26,34,.8)'; q.lineWidth = 5; q.strokeRect(0, 0, 64, 64); }), [across / 0.5, 6]);
        const n = new THREE.Mesh(new THREE.PlaneGeometry(across, 2.7), new THREE.MeshBasicMaterial({ map: mesh, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
        n.position.y = 1.4;
        const all = new THREE.Group();
        all.add(n, block(across, 0.24, 0.12, tape, 0, 2.72, 0), block(0.26, 3.05, 0.26, post, -across / 2, 0, 0), block(0.26, 3.05, 0.26, post, across / 2, 0, 0));
        if (this.wide) all.rotation.y = Math.PI / 2;
        g.add(all);
        break;
      }
      case 'pickle': this._pickle(g); break;
      case 'bench': {
        const wood = lam('#b98552'); const leg = lam('#33404a');
        const long = w > d;
        put(w, 0.22, d, wood, 0, 1.5, 0);
        for (const s of [-1, 1]) put(long ? 0.3 : d === 0 ? 0.3 : w * 0.8, 1.5, long ? d * 0.8 : 0.3, leg, long ? s * (w / 2 - 0.6) : 0, 0, long ? 0 : s * (d / 2 - 0.6));
        put(0.7, 0.5, 0.7, lam('#ff5f3f'), long ? w / 4 : 0, 1.72, long ? 0 : d / 4);
        break;
      }
      case 'bag': put(w, 1.1, d, lam('#24406b')); put(w * 0.55, 0.3, d * 0.9, lam('#ffb81f'), 0, 1.1, 0); break;
      case 'bin': tube(t.r * 0.82, 2.7, lam('#3f6e57'), 0, 0, 0, t.r); tube(t.r * 1.05, 0.25, lam('#2d4f3f'), 0, 2.7, 0); break;
      case 'pole': tube(t.r * 0.6, 12, lam('#c9ccd0')); tube(t.r * 1.2, 1.4, lam('#d8d3c6')); break;
      case 'cone': tube(0.9, 0.16, lam('#e2602c')); tube(0.55, 1.7, lam('#ff7a3a'), 0, 0.1, 0, 0.1); tube(0.42, 0.34, lam('#fff7ea'), 0, 0.75, 0, 0.32); break;
      case 'stack': for (let i = 0; i < 6; i += 1) put(w * 0.92, 0.16, d * 0.92, lam(i % 2 ? '#5f6b78' : '#74808d'), 0, 1.3 + i * 0.34, 0.03 * i); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(0.16, 1.4, 0.16, lam('#39424c'), a * w * 0.4, 0, b * d * 0.4); break;
      case 'piano': { const m = lam('#5b3521'); put(w, 3.4, d, m); const long = d > w; if (long) { put(0.9, 0.3, d * 0.86, lam('#fbf6ea'), w / 2 + 0.35, 2.0, 0); for (let i = 0; i < 7; i += 1) put(0.5, 0.12, 0.16, lam('#111'), w / 2 + 0.2, 2.3, -d * 0.36 + i * d * 0.12); } else { put(w * 0.86, 0.3, 0.9, lam('#fbf6ea'), 0, 2.0, d / 2 + 0.35); for (let i = 0; i < 7; i += 1) put(0.16, 0.12, 0.5, lam('#111'), -w * 0.36 + i * w * 0.12, 2.3, d / 2 + 0.2); } break; }
      case 'bleachers': {
        const seat = lam('#c58f55'); const leg = lam('#54606b');
        const rows = 3;
        for (let i = 0; i < rows; i += 1) {
          if (this.wide) put(w, 0.24, 1.1, seat, 0, 1.3 + i * 1.15, d / 2 - 0.6 - (rows - 1 - i) * 1.5 + 0); else put(1.1, 0.24, d, seat, -w / 2 + 0.6 + i * 1.5, 1.3 + i * 1.15, 0);
        }
        const n = 7;
        for (let i = 0; i < n; i += 1) for (let r = 0; r < rows; r += 1) { const u = -0.48 + (0.96 * i) / (n - 1); if (this.wide) put(0.18, 1.3 + r * 1.15, 0.18, leg, w * u, 0, d / 2 - 0.6 - (rows - 1 - r) * 1.5); else put(0.18, 1.3 + r * 1.15, 0.18, leg, -w / 2 + 0.6 + r * 1.5, 0, d * u); }
        break;
      }
      case 'towel': {
        put(w, 0.08, d, lam('#ff9fb0'));
        const long = d > w;
        for (let i = -1; i <= 1; i += 1) put(long ? w : 0.34, 0.1, long ? 0.34 : d, lam('#fff7ea'), long ? 0 : i * w * 0.3, 0, long ? i * d * 0.3 : 0);
        // Somebody's asleep on it, under a hat.
        const len = Math.max(w, d);
        const skin = lam('#33488f');
        const lie = new THREE.Group();
        lie.add(block(1.5, 0.8, len * 0.36, skin, 0, 0.08, -0.1), block(0.6, 0.5, len * 0.34, lam('#13204d'), -0.42, 0.08, len * 0.3), block(0.6, 0.5, len * 0.34, lam('#13204d'), 0.42, 0.08, len * 0.3));
        const hat = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.14, 22), lam('#e8cf9a')); hat.position.set(0, 0.95, -len * 0.34); hat.castShadow = true;
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.6, 18), lam('#e8cf9a')); crown.position.set(0, 1.25, -len * 0.34);
        lie.add(hat, crown);
        if (!long) lie.rotation.y = Math.PI / 2;
        g.add(lie);
        break;
      }
      case 'umbrella': {
        tube(0.12, 7.4, lam('#f7f3e6'));
        const top = new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.5, 8), [lam('#ff5f3f')]);
        const geo = new THREE.ConeGeometry(4.2, 1.5, 8);
        geo.clearGroups();
        for (let i = 0; i < 8; i += 1) geo.addGroup(i * 6, 6, i % 2);
        top.geometry = geo.index ? geo : geo;
        top.material = [lam('#ff5f3f', { transparent: true, opacity: 0.9 }), lam('#fff7ea', { transparent: true, opacity: 0.9 })];
        top.position.y = 7.4;
        top.castShadow = true;
        g.add(top);
        break;
      }
      case 'cooler': put(w, 1.3, d, lam('#2f6fae')); put(w * 1.04, 0.3, d * 1.04, lam('#f7f3e6'), 0, 1.3, 0); break;
      case 'ac': {
        put(w, 2.9, d, lam('#cfd3d4')); put(w * 0.96, 0.2, d * 0.96, lam('#aab0b3'), 0, 2.9, 0);
        const fan = new THREE.Group(); fan.position.set(0, 3.18, 0);
        const R = Math.min(w, d) * 0.38;
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.16, 26), lam('#454d54')); fan.add(ring);
        const blades = new THREE.Group(); for (let i = 0; i < 4; i += 1) { const b = new THREE.Mesh(new THREE.BoxGeometry(R * 1.7, 0.08, 0.42), lam('#8d969c')); b.rotation.y = (i * Math.PI) / 4; b.position.y = 0.12; blades.add(b); } fan.add(blades);
        (this.fans ||= []).push(blades);
        g.add(fan);
        break;
      }
      case 'vent': tube(t.r * 0.7, 1.7, lam('#c3c8ca')); tube(t.r, 0.5, lam('#aeb5b8'), 0, 1.7, 0); break;
      case 'car': {
        const c = lam(t.c || '#c9483a'); const glass = lam('#23323d'); const tire = lam('#16191c');
        const long = d > w;
        const B = (a, h, b, m, x, y, z) => (long ? put(a, h, b, m, x, y, z) : put(b, h, a, m, -z, y, x));
        const cw = Math.min(w, d);
        const cl = Math.max(w, d);
        B(cw, 1.7, cl, c, 0, 1.0, 0); B(cw * 0.9, 1.5, cl * 0.5, glass, 0, 2.7, cl * 0.05); B(cw * 0.86, 0.3, cl * 0.44, c, 0, 4.1, cl * 0.05);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(0.7, 1.9, 2.0, tire, sx * (cw / 2 - 0.3), 0, sz * cl * 0.31);
        for (const sx of [-1, 1]) { B(1.0, 0.5, 0.2, lam('#fff3c4'), sx * cw * 0.32, 1.7, cl / 2 + 0.02); B(1.0, 0.4, 0.2, lam('#ff5f3f'), sx * cw * 0.32, 1.8, -cl / 2 - 0.02); }
        break;
      }
      default: put(w, 2, d, lam('#999'));
    }
  }

  _pickle(g) {
    const alu = lam('#d5dbde');
    const web = [lam('#f2ede2'), lam('#3b7a75')];
    const k = 0.62;
    const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; return b; };
    const all = new THREE.Group();
    for (let i = 0; i < 6; i += 1) all.add(box(0.62, 0.12, 2.3, -1.55 + i * 0.62, 1.62, 0, web[i % 2]), box(0.62, 2.5, 0.12, -1.55 + i * 0.62, 3.0, -1.2, web[i % 2]));
    for (const s of [-1, 1]) all.add(box(0.16, 4.5, 0.16, s * 2.0, 2.25, -1.2, alu), box(0.16, 2.6, 0.16, s * 2.0, 1.3, 1.1, alu), box(0.24, 0.14, 2.5, s * 2.0, 2.65, -0.05, alu));
    const him = new THREE.Group();
    const body = new THREE.Mesh(nounGeometry(pickleGrid(), 0.142, 0.4), new THREE.MeshLambertMaterial({ vertexColors: true }));
    body.castShadow = true;
    body.position.set(0, 1.66, -0.55);
    body.rotation.x = -0.24;
    him.add(body);
    const green = lam('#068940');
    const white = lam('#fbfcf8');
    for (const s of [-0.55, 0.55]) him.add(box(0.44, 0.44, 1.5, s, 1.9, 0.45, green), box(0.42, 1.3, 0.42, s, 1.1, 1.15, green), box(0.46, 0.6, 0.46, s, 0.5, 1.15, white), box(0.5, 0.24, 0.92, s, 0.14, 1.35, white));
    all.add(him);
    all.scale.setScalar(k + 0.12);
    g.add(all);
    this.pickle = him;
    this.hop = 0;
  }

  _basket() {
    const [bx, by] = this.place.basket;
    const g = this._group(bx, by);
    const wire = lam('#39505e');
    const s = 1.25;
    const h = 2.1;
    for (const y of [0.55, 1.25, h]) { g.add(block(s * 2, 0.1, 0.1, wire, 0, y, -s), block(s * 2, 0.1, 0.1, wire, 0, y, s), block(0.1, 0.1, s * 2, wire, -s, y, 0), block(0.1, 0.1, s * 2, wire, s, y, 0)); }
    for (let i = 0; i <= 4; i += 1) { const u = -s + (s * 2 * i) / 4; g.add(block(0.07, h - 0.5, 0.07, wire, u, 0.55, -s), block(0.07, h - 0.5, 0.07, wire, u, 0.55, s), block(0.07, h - 0.5, 0.07, wire, -s, 0.55, u), block(0.07, h - 0.5, 0.07, wire, s, 0.55, u)); }
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(block(0.14, 0.6, 0.14, wire, a * s, 0, b * s));
    g.add(block(s * 2, 0.08, s * 2, lam('#27404d'), 0, 0.5, 0));
    // The circle you have to get to.
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.55, 2.75, 48), new THREE.MeshBasicMaterial({ color: '#dcef3c', transparent: true, opacity: 0.9, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    g.add(ring);
    this.ring = ring;
    this.home = g;
    const r = rng(3);
    this.pile = Array.from({ length: 60 }, (_, i) => { const layer = Math.floor(i / 9); return [(-1 + (i % 3)) * 0.78 + (r() - 0.5) * 0.24, 0.95 + layer * 0.34 + (r() - 0.5) * 0.1, (-1 + (Math.floor(i / 3) % 3)) * 0.78 + (r() - 0.5) * 0.24]; });
  }

  _balls() {
    const skin = texture(canvas(128, 64, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 64); g.fillStyle = 'rgba(40,50,10,.62)'; for (let j = 0; j < 4; j += 1) for (let i = 0; i < 8; i += 1) { g.beginPath(); g.ellipse(8 + i * 16 + (j % 2) * 8, 9 + j * 15.5, 2.9, 3.1, 0, 0, 7); g.fill(); } }));
    const N = this.round.balls.length;
    const dark = this.place.look.dark;
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(BALL, 20, 14), new THREE.MeshLambertMaterial({ map: skin, emissive: dark ? '#2a3008' : '#5a620c', emissiveIntensity: dark ? 0.2 : 0.55 }), N);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const yel = new THREE.Color('#dcef3c');
    const ora = new THREE.Color('#ff8230');
    this.round.balls.forEach((b, i) => this.mesh.setColorAt(i, b.mine ? yel : ora));
    this.scene.add(this.mesh);
    this.spots = new THREE.InstancedMesh(new THREE.CircleGeometry(BALL * 1.12, 18), new THREE.MeshBasicMaterial({ color: '#0a1420', transparent: true, opacity: 0.34, depthWrite: false }), N);
    this.spots.frustumCulled = false;
    this.spots.renderOrder = 2;
    this.scene.add(this.spots);
    this.rings = new THREE.InstancedMesh(new THREE.RingGeometry(BALL * 1.35, BALL * 1.9, 22), new THREE.MeshBasicMaterial({ color: '#ff5f3f', transparent: true, opacity: 0.95, depthWrite: false }), N);
    this.rings.frustumCulled = false;
    this.rings.renderOrder = 3;
    this.scene.add(this.rings);
    // The ones underneath something, so you know they're there.
    this.peek = new THREE.InstancedMesh(new THREE.RingGeometry(BALL * 0.72, BALL * 1.02, 22), new THREE.MeshBasicMaterial({ color: '#dcef3c', transparent: true, opacity: 0.95, depthTest: false, depthWrite: false }), N);
    this.peek.frustumCulled = false;
    this.peek.renderOrder = 9;
    this.scene.add(this.peek);
    this.spin = this.round.balls.map((_, i) => new THREE.Quaternion().setFromEuler(new THREE.Euler(i * 1.7, i * 2.3, i)));
    this.last = this.round.balls.map((b) => [b.x, b.y]);
  }

  _line() {
    this.dots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.2, 12), new THREE.MeshBasicMaterial({ color: '#fdf7e9', transparent: true, opacity: 0.95, depthWrite: false }), 260);
    this.dots.frustumCulled = false;
    this.dots.renderOrder = 4;
    this.dots.count = 0;
    this.scene.add(this.dots);
    this.tip = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.8, 26), new THREE.MeshBasicMaterial({ color: '#fdf7e9', transparent: true, depthWrite: false }));
    this.tip.rotation.x = -Math.PI / 2;
    this.tip.position.y = 0.07;
    this.tip.visible = false;
    this.scene.add(this.tip);
  }

  _him() {
    const g = new THREE.Group();
    const lean = new THREE.Group();
    const pants = lam(this._pants());
    this.legs = [-0.5, 0.5].map((x) => {
      const hip = new THREE.Group();
      hip.position.set(x, 1.15, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.1, 0.44), pants); leg.position.y = -0.5; leg.castShadow = true;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.26, 0.9), lam('#f3ede0')); shoe.position.set(0, -1.02, 0.16); shoe.castShadow = true;
      hip.add(leg, shoe);
      g.add(hip);
      return hip;
    });
    const body = new THREE.Mesh(nounGeometry(this.noun, 0.142, 0.4), new THREE.MeshLambertMaterial({ vertexColors: true }));
    body.castShadow = true;
    body.position.y = 1.08;
    lean.add(body);
    lean.rotation.x = -(Math.PI / 2 - (this.pitch || 0.9)) * 0.42;
    g.add(lean);
    this.him = g;
    this.lean = lean;
    this.scene.add(g);
    this.gear = new THREE.Group();
    this.scene.add(this.gear);
    this.yaw = 0;
    this.aim = 0;
    this.stride = 0;
  }

  _pants() { const row = this.noun[31] || []; const c = row.find(Boolean) || this.noun[28]?.find(Boolean) || '#33488f'; return c; }

  /** Put a scooper in his hands. */
  setTool(tool) {
    this.tool = tool;
    this._hatch(TOOLS[tool].wheels && !this.place.look.sand ? TOOLS[tool].gap : 0);
    const g = this.gear;
    g.clear();
    this.held = [];
    const steel = lam('#cfd6da');
    const dark = lam('#26323b');
    const grip = lam('#ff5f3f');
    const rod = (len, r, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m); c.position.set(x, y, z); c.rotation.set(rx, ry, rz); c.castShadow = true; g.add(c); return c; };
    if (tool === 'hands') {
      const m = lam(this._pants());
      for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 1.3), m); a.position.set(s * 1.1, 2.3, 0.8); a.rotation.y = -s * 0.35; a.castShadow = true; g.add(a); }
      this.held = [[-0.4, 2.55, 1.4], [0.4, 2.55, 1.4], [0, 2.6, 0.9], [0, 3.1, 1.2]];
    } else if (tool === 'tube') {
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 5.2, 16, 1, true), new THREE.MeshLambertMaterial({ color: '#dff1f8', transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }));
      glass.position.set(1.5, 2.85, 0.9);
      g.add(glass);
      for (const y of [0.25, 5.4]) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.09, 8, 20), grip); b.rotation.x = Math.PI / 2; b.position.set(1.5, y, 0.9); g.add(b); }
      this.held = Array.from({ length: 10 }, (_, i) => [1.5, 0.65 + i * 0.5, 0.9]);
      this.small = 0.92;
    } else if (tool === 'roller') {
      rod(3.4, 0.09, steel, 0, 1.9, 1.05, 0.95);
      rod(1.4, 0.13, grip, 0, 2.85, -0.25, 0, 0, Math.PI / 2);
      const cage = new THREE.Group();
      cage.position.set(0, 0.95, 2.2);
      for (let i = 0; i < 16; i += 1) { const a = (i / 16) * Math.PI * 2; const w = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.9, 5), steel); w.rotation.z = Math.PI / 2; w.position.set(0, Math.sin(a) * 0.92, Math.cos(a) * 0.92); cage.add(w); }
      for (const x of [-1.45, -0.5, 0.5, 1.45]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.06, 6, 26), Math.abs(x) > 1 ? grip : steel); r.rotation.y = Math.PI / 2; r.position.x = x; r.castShadow = true; cage.add(r); }
      g.add(cage);
      this.cage = cage;
      const r = rng(8);
      this.held = Array.from({ length: 45 }, () => { const a = r() * 6.28; const q = Math.sqrt(r()) * 0.5; return [(r() - 0.5) * 2.2, 0.72 + Math.sin(a) * q * 0.8, 2.2 + Math.cos(a) * q]; });
    } else if (tool === 'mower') {
      for (const s of [-1, 1]) rod(3.2, 0.09, steel, s * 0.8, 1.9, 0.9, 0.95);
      rod(2.2, 0.13, grip, 0, 2.8, -0.35, 0, 0, Math.PI / 2);
      const tray = new THREE.Group();
      tray.position.set(0, 0, 2.6);
      const side = lam('#2f7fae');
      tray.add(block(5.6, 0.12, 2, dark, 0, 0.7, 0), block(5.6, 1.1, 0.12, side, 0, 0.7, -1), block(5.6, 0.8, 0.12, side, 0, 0.7, 1), block(0.12, 1.1, 2, side, -2.8, 0.7, 0), block(0.12, 1.1, 2, side, 2.8, 0.7, 0));
      this.discs = [];
      for (let i = 0; i < 13; i += 1) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.09, 18), i % 2 ? dark : grip); w.rotation.z = Math.PI / 2; w.position.set(-2.7 + i * 0.45, 0.62, 1.45); w.castShadow = true; tray.add(w); this.discs.push(w); }
      g.add(tray);
      const r = rng(8);
      this.held = Array.from({ length: 150 }, (_, i) => [(r() - 0.5) * 5, 1.1 + Math.floor(i / 34) * 0.34, 2.6 + (r() - 0.5) * 1.4]);
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 1.3), lam('#ff7a2a')); body.position.set(1.35, 2.2, 0.5); body.castShadow = true; g.add(body);
      rod(3, 0.2, dark, 1.35, 1.6, 2.1, 1.25);
      this.puffs = Array.from({ length: 7 }, (_, i) => { const p = new THREE.Mesh(new THREE.CircleGeometry(0.42, 14), new THREE.MeshBasicMaterial({ color: '#fdf7e9', transparent: true, opacity: 0, depthWrite: false })); p.rotation.x = -Math.PI / 2; p.userData.i = i; g.add(p); return p; });
    }
    if (tool !== 'tube') this.small = tool === 'hands' ? 1 : 0.8;
    if (tool !== 'blower') this.puffs = null;
    if (tool !== 'roller') this.cage = null;
    if (tool !== 'mower') this.discs = null;
  }

  _dog() {
    const g = new THREE.Group();
    const brown = lam('#8a5a33');
    const white = lam('#f7efe0');
    const dark = lam('#2d1d12');
    const b = (w, h, d, m, x, y, z, to = g) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; to.add(q); return q; };
    b(2.3, 1.1, 1.1, brown, 0, 1.35, 0);
    b(0.9, 0.7, 1.14, white, 0.75, 1.25, 0);
    const head = new THREE.Group();
    head.position.set(1.45, 2.1, 0);
    b(1.1, 1.05, 1.05, brown, 0, 0, 0, head); b(0.6, 0.5, 0.7, white, 0.75, -0.2, 0, head); b(0.2, 0.2, 0.3, dark, 1.08, -0.05, 0, head);
    b(0.16, 0.18, 0.14, dark, 0.52, 0.2, 0.36, head); b(0.16, 0.18, 0.14, dark, 0.52, 0.2, -0.36, head); b(0.3, 0.75, 0.22, dark, -0.12, 0.1, 0.62, head); b(0.3, 0.75, 0.22, dark, -0.12, 0.1, -0.62, head);
    g.add(head);
    this.paws = [[0.8, 0.35], [0.8, -0.35], [-0.8, 0.35], [-0.8, -0.35]].map(([x, z]) => b(0.32, 0.95, 0.32, white, x, 0.45, z));
    this.tail = new THREE.Group();
    this.tail.position.set(-1.15, 1.75, 0);
    b(0.24, 0.95, 0.24, brown, -0.12, 0.4, 0, this.tail);
    g.add(this.tail);
    g.scale.setScalar(1.05);
    this.dog = g;
    this.dogHead = head;
    this.scene.add(g);
  }

  _drain() {
    const d = this.place.drain;
    const g = this._group(d.x, d.y, 0.03);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 26), new THREE.MeshBasicMaterial({ color: '#10181f' })); disc.rotation.x = -Math.PI / 2; g.add(disc);
    for (let i = -2; i <= 2; i += 1) { const b = block(1.8 * Math.sqrt(1 - (i / 2.9) ** 2), 0.05, 0.12, lam('#7e878c'), 0, 0, i * 0.33); g.add(b); }
    for (const r of [4, 8, 12.5]) { const o = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.13, 60), new THREE.MeshBasicMaterial({ color: '#10304a', transparent: true, opacity: 0.18, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.y = 0.01; g.add(o); }
  }

  _flag() {
    const p = this.place;
    const g = this._group(p.w / 2 - 0.4, p.l - 0.6);
    g.add(block(0.18, 8, 0.18, lam('#f7f3e6')));
    this.flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.7, 8, 1), lam('#ff5f3f', { side: THREE.DoubleSide }));
    const arm = new THREE.Group();
    arm.position.y = 7;
    this.flag.position.x = 1.5;
    arm.add(this.flag);
    const a = this.at(p.wind.x, p.l / 2 + p.wind.y);
    arm.rotation.y = Math.atan2(-a.z, a.x);
    g.add(arm);
  }

  _lamps() {
    const p = this.place;
    this.lamp = new THREE.SpotLight('#ffe2a6', 2600, 70, 0.5, 0.35, 1.6);
    this.lamp.castShadow = false;
    this.scene.add(this.lamp, this.lamp.target);
    const [bx, by] = p.basket;
    const l = new THREE.PointLight('#ffd98a', 160, 18, 1.8);
    this.at(bx, by, 5, l.position);
    this.scene.add(l);
    this.see = p.dark || 9;
  }

  /** A ball on its way from the ground to the scooper, or from the scooper to the basket. */
  toss(id, from, to, wait = 0, long = 0.16, high = 0.6) { this.fly.push({ id, from, to, t: -wait, long, high }); }

  cheer() { this.hop = this.still ? 0 : 1; }

  /** Draw it all. `round` is the game; `more` is what's only for show. */
  draw(dt, more = {}) {
    const R = this.round;
    const p = this.place;
    this.t += dt;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const v = V(0, 0, 0);
    const none = new THREE.Matrix4().makeScale(0, 0, 0);
    // Him.
    const walking = R.path.length > 0 && !R.over;
    this.at(R.p[0], R.p[1], 0, this.him.position);
    const f = this.wide ? [R.face[1], R.face[0]] : [R.face[0], -R.face[1]]; // across the screen, toward you
    const heading = Math.atan2(f[0], f[1]);
    const turn = (a, b, k) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * Math.min(1, k); };
    this.aim = turn(this.aim, heading, dt * 14);
    const look = clamp(Math.sin(heading) * 0.75, -0.7, 0.7);
    this.yaw = lerp(this.yaw, walking ? look : 0, Math.min(1, dt * 9));
    this.him.rotation.y = this.yaw;
    if (walking) this.stride += dt * 15;
    const st = walking ? Math.sin(this.stride) : 0;
    this.legs[0].rotation.x = st * 0.75;
    this.legs[1].rotation.x = -st * 0.75;
    this.lean.position.y = walking ? Math.abs(Math.cos(this.stride)) * 0.16 : Math.sin(this.t * 2) * 0.03;
    this.lean.rotation.z = walking ? st * 0.035 : 0;
    // What he's pushing.
    this.gear.position.copy(this.him.position);
    this.gear.rotation.y = this.tool === 'tube' || this.tool === 'hands' ? this.yaw * 0.9 : this.aim;
    if (this.tool === 'tube' || this.tool === 'hands') this.gear.position.y = this.lean.position.y;
    if (this.cage && walking) this.cage.rotation.x += dt * 14;
    if (this.discs && walking) this.discs.forEach((d) => { d.rotation.x += dt * 16; });
    if (this.puffs) this.puffs.forEach((o, i) => { const u = (this.t * 1.7 + i / 7) % 1; o.position.set(1.0 - u * 0.8 + Math.sin(i * 9 + this.t * 6) * 0.4 * u, 0.5 + 0.3 * (1 - u), 3.3 + u * 4.6); o.scale.setScalar(0.4 + u * 1.7); o.material.opacity = walking ? 0.5 * (1 - u) : 0; });
    this.gear.updateMatrixWorld();
    // The balls.
    const flying = new Map();
    this.fly = this.fly.filter((a) => { a.t += dt; if (a.t < a.long) { flying.set(a.id, a); return true; } a.done?.(); return false; });
    const load = new Map(R.load.map((b, i) => [b.id, i]));
    let inside = 0;
    const lit = this.see ? (x, y) => Math.hypot(x - R.p[0], y - R.p[1]) < this.see || Math.hypot(x - p.basket[0], y - p.basket[1]) < 5 : () => true;
    R.balls.forEach((b, i) => {
      let s = 1;
      let ground = false;
      const a = flying.get(b.id);
      const held = load.get(b.id);
      if (b.s === 'out') { this.at(b.x, b.y, BALL, v); ground = lit(b.x, b.y); if (!ground) s = 0; } else if (b.s === 'held') {
        const h = this.held[Math.min(held ?? 0, this.held.length - 1)];
        if (h) { v.set(h[0], h[1], h[2]); this.gear.localToWorld(v); s = this.small; } else s = 0;
      } else if (b.s === 'in') { const h = this.pile[inside]; inside += 1; if (h) { v.set(this.home.position.x + h[0], h[1], this.home.position.z + h[2]); s = 0.86; } else s = 0; } else if (b.s === 'dog') { this.at(R.dog.x, R.dog.y, 0, v); v.x += (this.dog.scale.x > 0 ? 1 : -1) * 2.5; v.y = 1.95; s = 0.9; } else s = 0;
      if (a) {
        const u = clamp(a.t / a.long, 0, 1);
        const from = a.from;
        const to = b.s === 'out' || !s ? a.to : v;
        const e = u * u * (3 - 2 * u);
        v.set(lerp(from.x, to.x, e), lerp(from.y, to.y, e) + Math.sin(u * Math.PI) * a.high, lerp(from.z, to.z, e));
        s = b.s === 'lost' ? 1 - u : Math.max(s, 0.86);
        ground = false;
      }
      const w = this.last[i];
      if (b.s === 'out') {
        const dx = b.x - w[0];
        const dy = b.y - w[1];
        const d = Math.hypot(dx, dy);
        if (d > 1e-4 && d < 3) { const ax = this.wide ? V(dx, 0, -dy) : V(-dy, 0, -dx); this.spin[i].premultiply(q.setFromAxisAngle(ax.normalize(), d / BALL)); }
        w[0] = b.x;
        w[1] = b.y;
      }
      this.mesh.setMatrixAt(i, s ? m.compose(v, this.spin[i], V(s, s, s)) : none);
      this.spots.setMatrixAt(i, ground ? m.compose(this.at(b.x, b.y, 0.045).add(V(0.13, 0, 0.05)), flat, V(1, 1, 1)) : none);
      const no = ground && more.rings !== false && this.tool !== 'blower' && R.world.cant(this.tool, b.x, b.y);
      this.peek.setMatrixAt(i, ground && !a && R.world.cover(b.x, b.y) ? m.compose(this.at(b.x, b.y, BALL), flat, V(1, 1, 1)) : none);
      this.rings.setMatrixAt(i, no ? m.compose(this.at(b.x, b.y, 0.06), flat, V(1, 1, 1)) : none);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.spots.instanceMatrix.needsUpdate = true;
    this.rings.instanceMatrix.needsUpdate = true;
    this.peek.instanceMatrix.needsUpdate = true;
    this.rings.material.opacity = 0.72 + 0.24 * Math.sin(this.t * 4);
    if (this.band.children[0]) this.band.children[0].material.opacity = 0.32 + 0.6 * Math.max(0, 1 - (this.t - this.bandAt - 1.6) / 1.4 > 1 ? 1 : 1 - (this.t - this.bandAt - 1.6) / 1.4);
    // The line he's going to walk.
    let n = 0;
    let at = R.p;
    let carry = 0.8;
    for (const c of R.path) {
      const d = Math.hypot(c[0] - at[0], c[1] - at[1]);
      for (let u = carry; u < d && n < 260; u += 0.8) { this.dots.setMatrixAt(n, m.compose(this.at(at[0] + ((c[0] - at[0]) * u) / d, at[1] + ((c[1] - at[1]) * u) / d, 0.07), flat, V(1, 1, 1))); n += 1; }
      carry = d ? 0.8 - ((d - carry) % 0.8) : carry;
      if (carry > 0.8 || !Number.isFinite(carry)) carry = 0.8;
      at = c;
    }
    this.dots.count = n;
    this.dots.instanceMatrix.needsUpdate = true;
    this.tip.visible = R.path.length > 0;
    if (this.tip.visible) { this.at(at[0], at[1], 0.075, this.tip.position); this.tip.scale.setScalar(1 + 0.1 * Math.sin(this.t * 8)); }
    this.ring.material.opacity = R.load.length ? 0.65 + 0.35 * Math.sin(this.t * 5) : 0.4;
    // Everybody else.
    if (this.dog && R.dog) {
      const g = R.dog;
      this.at(g.x, g.y, 0, this.dog.position);
      const go = g.path.length > 0;
      const to = g.path[0] || [g.x + g.face, g.y];
      const e = this.wide ? to[1] - g.y : to[0] - g.x;
      if (Math.abs(e) > 0.1) this.dog.scale.x = Math.sign(e) * Math.abs(this.dog.scale.x);
      this.paws.forEach((o, i) => { o.rotation.z = go ? Math.sin(this.t * 24 + (i % 2) * 3) * 0.7 : 0; });
      this.dog.position.y = go ? Math.abs(Math.sin(this.t * 12)) * 0.35 : 0;
      this.tail.rotation.x = Math.sin(this.t * (go ? 10 : 17)) * 0.7;
      this.dog.visible = lit(g.x, g.y);
    }
    if (this.fans) this.fans.forEach((o) => { o.rotation.y += dt * 9; });
    if (this.flag) { const a = this.flag.geometry.attributes.position; for (let i = 0; i < a.count; i += 1) a.setZ(i, Math.sin(a.getX(i) * 2.2 - this.t * 9) * 0.22 * (a.getX(i) + 1.5)); a.needsUpdate = true; }
    if (this.pickle) { this.hop = Math.max(0, this.hop - dt * 0.55); const u = 1 - this.hop; this.pickle.position.y = this.hop ? Math.abs(Math.sin(u * Math.PI * 4)) * 1.4 * this.hop : 0; }
    if (this.lamp) { this.at(R.p[0], R.p[1], 26, this.lamp.position); this.lamp.position.z += 6; this.at(R.p[0], R.p[1], 0, this.lamp.target.position); this.lamp.angle = Math.atan((this.see + 0.6) / 26); }
    this.renderer.render(this.scene, this.camera);
  }
}
