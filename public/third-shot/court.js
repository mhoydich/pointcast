// Third shot — painted outdoor pickleball court in late sun, parabolic net with shudder,
// whole Office Nouns with simple articulated knees & paddle reach, crisp ball shadow,
// foreground ball + player paddle, and a camera that stays still during flight.
//
// Physics meters (x toward opponents, y to hitter's left, z up)
// map to Three.js feet (X = -y * M_TO_FT, Y = z * M_TO_FT, Z = -x * M_TO_FT).

import * as THREE from './vendor/three.module.min.js';
import {
  BALL_R,
  COURT_HALF_W,
  BASELINE_X,
  KITCHEN_X,
  NET_POST_HALF_W,
  ATTACK_X,
  tapeHeight,
  camYawDegFor,
  ballAt,
  clamp,
} from './flight.js';

const M_TO_FT = 1 / 0.3048;
const BALL_R_FT = BALL_R * M_TO_FT;
const HALF_W_FT = COURT_HALF_W * M_TO_FT; // 10 ft
const BASE_FT = BASELINE_X * M_TO_FT; // 20 ft (matches plan-third.txt 6.096 m baseline)
const KIT_FT = KITCHEN_X * M_TO_FT; // 7 ft
const POST_FT = NET_POST_HALF_W * M_TO_FT; // 11 ft

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mToV(x, y, z, out = new THREE.Vector3()) {
  return out.set(-y * M_TO_FT, z * M_TO_FT, -x * M_TO_FT);
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Clear late afternoon at the beach: bright pale warm sky, crisp sun, long warm shadows. */
const AFTERNOON = [
  { u: 0.0, elev: 22, az: 298, sun: '#fff3d4', sunI: 3.35, top: '#5aa5e5', mid: '#a6d6f0', low: '#fcedd4', hemiS: '#d6ebf8', hemiG: '#cda082', hemiI: 1.32, exp: 1.08 },
  { u: 0.5, elev: 16, az: 293, sun: '#ffe0a8', sunI: 3.40, top: '#5196d8', mid: '#b9d6e8', low: '#fde2b4', hemiS: '#cde1f2', hemiG: '#ca997b', hemiI: 1.28, exp: 1.12 },
  { u: 1.0, elev: 11.5, az: 288, sun: '#ffc985', sunI: 3.35, top: '#4a86ca', mid: '#c8d1e0', low: '#fdd39a', hemiS: '#c1d4ec', hemiG: '#c28d72', hemiI: 1.24, exp: 1.15 },
];

function sunAt(u) {
  const t0 = clamp01(u);
  const seg = t0 < 0.5 ? [AFTERNOON[0], AFTERNOON[1], t0 * 2] : [AFTERNOON[1], AFTERNOON[2], (t0 - 0.5) * 2];
  const [a, b, t] = seg;
  const c = (k) => new THREE.Color(a[k]).lerp(new THREE.Color(b[k]), t);
  const n = (k) => lerp(a[k], b[k], t);
  return { elev: n('elev'), az: n('az'), sun: c('sun'), sunI: n('sunI'), top: c('top'), mid: c('mid'), low: c('low'), hemiS: c('hemiS'), hemiG: c('hemiG'), hemiI: n('hemiI'), exp: n('exp') };
}

function noiseTexture() {
  const S = 512;
  const data = new Uint8Array(S * S * 4);
  const random = rng(90210);
  const layer = (cells) => {
    const g = new Float32Array(cells * cells);
    for (let i = 0; i < g.length; i += 1) g[i] = random();
    return (x, y) => {
      const fx = (x / S) * cells;
      const fy = (y / S) * cells;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      let tx = fx - x0;
      let ty = fy - y0;
      tx = tx * tx * (3 - 2 * tx);
      ty = ty * ty * (3 - 2 * ty);
      const at = (i, j) => g[((j + cells) % cells) * cells + ((i + cells) % cells)];
      return lerp(lerp(at(x0, y0), at(x0 + 1, y0), tx), lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), tx), ty);
    };
  };
  const a1 = layer(6);
  const a2 = layer(14);
  const a3 = layer(31);
  const b1 = layer(37);
  const b2 = layer(83);
  const c1 = layer(128);
  const c2 = layer(256);
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const i = (y * S + x) * 4;
      data[i] = 255 * (a1(x, y) * 0.55 + a2(x, y) * 0.3 + a3(x, y) * 0.15);
      data[i + 1] = 255 * (b1(x, y) * 0.6 + b2(x, y) * 0.4);
      data[i + 2] = 255 * (c1(x, y) * 0.45 + c2(x, y) * 0.55);
      data[i + 3] = random() > 0.985 ? 255 : Math.floor(random() * 90);
    }
  }
  const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

const GROUND_PARS = /* glsl */ `
uniform sampler2D uNoise;
uniform vec3 uBall;
uniform float uBallOn;
uniform float uBR;
uniform vec3 uSunDir;
uniform vec3 uHaze;
uniform vec2 uRipple;
uniform float uRippleT;
varying vec3 vW;

float rectD(vec2 p, vec2 c, vec2 h) { vec2 q = abs(p - c) - h; return max(q.x, q.y); }

float linesD(vec2 p) {
  const float w = ${(1 / 12).toFixed(6)};
  vec2 a = abs(p);
  float d = rectD(a, vec2(${(HALF_W_FT - 1 / 12).toFixed(6)}, ${(BASE_FT / 2).toFixed(6)}), vec2(w, ${(BASE_FT / 2).toFixed(6)}));
  d = min(d, rectD(a, vec2(${(HALF_W_FT / 2).toFixed(6)}, ${(BASE_FT - 1 / 12).toFixed(6)}), vec2(${(HALF_W_FT / 2).toFixed(6)}, w)));
  d = min(d, rectD(a, vec2(${(HALF_W_FT / 2).toFixed(6)}, ${(KIT_FT - 1 / 12).toFixed(6)}), vec2(${(HALF_W_FT / 2).toFixed(6)}, w)));
  d = min(d, rectD(a, vec2(0.0, ${((KIT_FT + BASE_FT) / 2).toFixed(6)}), vec2(w, ${((BASE_FT - KIT_FT) / 2).toFixed(6)})));
  return d;
}

float ballShade(vec3 P, vec3 L, float soft) {
  vec3 v = uBall - P;
  float tca = dot(v, L);
  if (tca < 0.0) return 1.0;
  float d = sqrt(max(0.0, dot(v, v) - tca * tca));
  float rad = uBR * 1.65;
  float w = max(tca * soft, 0.04) + fwidth(P.x) * 0.65 + fwidth(P.z) * 0.65;
  return mix(0.28, 1.0, smoothstep(rad - w, rad + w, d));
}
`;

const GROUND_COLOR = /* glsl */ `
  vec2 cp = vec2(vW.x, -vW.z);
  float vdist = length(vViewPosition);
  float near = 1.0 - smoothstep(10.0, 36.0, vdist);
  vec4 nA = texture2D(uNoise, cp / 41.0);
  vec4 nB = texture2D(uNoise, cp / 7.3 + 0.37);
  vec4 nC = texture2D(uNoise, cp / 1.7 + 0.11);
  vec3 inCourt = vec3(0.052, 0.228, 0.380);
  vec3 kitchen = vec3(0.098, 0.345, 0.502);
  vec3 apron = vec3(0.680, 0.285, 0.205);
  vec3 path = vec3(0.620, 0.505, 0.375);
  vec2 ap = abs(cp);
  float aaC = max(fwidth(cp.x), fwidth(cp.y)) + 0.0005;
  float court = 1.0 - smoothstep(-aaC, aaC, max(ap.x - ${HALF_W_FT.toFixed(4)}, ap.y - ${BASE_FT.toFixed(4)}));
  float kit = 1.0 - smoothstep(-aaC, aaC, max(ap.x - ${HALF_W_FT.toFixed(4)}, ap.y - ${KIT_FT.toFixed(4)}));
  float slab = 1.0 - smoothstep(-0.1, 0.1, max(ap.x - 26.0, ap.y - 38.0));
  vec3 paint = mix(apron, inCourt, court);
  paint = mix(paint, kitchen, kit);
  paint *= 0.87 + 0.26 * nA.r;
  paint *= 0.93 + 0.14 * nB.r;
  paint *= mix(1.0, 0.91 + 0.18 * nC.g, near);
  float scuff = smoothstep(0.62, 0.95, nB.g * 0.5 + nA.g * 0.55) * 0.065;
  paint = mix(paint, vec3(0.55, 0.52, 0.48), scuff * near);
  float ld = linesD(cp);
  float aaL = fwidth(ld) * 0.78 + 0.0003;
  float ln = 1.0 - smoothstep(-aaL, aaL, ld);
  vec3 white = vec3(0.92, 0.905, 0.86) * (0.94 + 0.08 * nC.g);
  paint = mix(paint, white, ln);
  if (uRippleT > 0.0 && uRippleT < 1.0) {
    float rd = length(vW.xz - uRipple);
    float ringR = 0.22 + uRippleT * 2.1;
    float band = 1.0 - smoothstep(0.0, 0.14 + uRippleT * 0.12, abs(rd - ringR));
    paint = mix(paint, vec3(0.96, 0.98, 0.72), band * (1.0 - uRippleT) * 0.55);
  }
  vec3 sand = path * (0.82 + 0.36 * nB.r);
  diffuseColor.rgb = mix(sand, paint, slab);
`;

const GROUND_LIGHT = /* glsl */ `
  // Real sun-cast ball shadow (slightly thickened so it reads on small phone screens in bright sun).
  float sunSh = mix(1.0, ballShade(vW, uSunDir, 0.011), uBallOn);
  reflectedLight.directDiffuse *= sunSh;

  // Crisp vertical drop shadow right underneath the ball on the blue so height and depth read instantly.
  float h = max(0.0, uBall.y - uBR);
  vec2 flatD = vW.xz - uBall.xz;
  float rFoot = mix(uBR * 1.48, uBR * 3.1, smoothstep(0.0, 7.0, h));
  float softFoot = mix(0.08, 0.52, smoothstep(0.0, 7.0, h));
  float dropMask = 1.0 - smoothstep(rFoot - softFoot, rFoot + softFoot, length(flatD));
  float dropDark = mix(0.72, 0.20, smoothstep(0.0, 9.0, h));
  float occ = uBallOn * dropMask * dropDark;
  reflectedLight.indirectDiffuse *= 1.0 - occ * 0.78;
  reflectedLight.directDiffuse *= 1.0 - occ * 0.62;
`;

const BALL_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vO; varying vec3 vP;
#ifdef SMEAR
  attribute float aFade; varying float vFade;
#endif
void main() {
  vO = normalize(position);
  vec4 w = vec4(position, 1.0);
  vec3 n = normal;
  #ifdef SMEAR
    w = instanceMatrix * w; vFade = aFade;
  #endif
  w = modelMatrix * w;
  vN = normalize(mat3(modelMatrix) * n);
  vP = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const BALL_FRAG = /* glsl */ `
uniform vec3 uHole[40];
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSky; uniform vec3 uGnd;
uniform float uAlpha; uniform float uDetail;
varying vec3 vN; varying vec3 vO; varying vec3 vP;
#ifdef SMEAR
  varying float vFade;
#endif
#include <common>
void main() {
  vec3 n = normalize(vN);
  vec3 o = normalize(vO);
  vec3 v = normalize(cameraPosition - vP);
  vec3 base = vec3(0.76, 0.90, 0.055);
  float hole = 0.0; float rim = 0.0; float inner = 0.0;
  if (uDetail > 0.01) {
    float m = -1.0; vec3 hd = vec3(0.0, 1.0, 0.0);
    for (int i = 0; i < 40; i++) { float k = dot(o, uHole[i]); if (k > m) { m = k; hd = uHole[i]; } }
    float ang = acos(clamp(m, -1.0, 1.0));
    float aa = fwidth(ang) * 0.8 + 0.001;
    hole = 1.0 - smoothstep(0.108 - aa, 0.108 + aa, ang);
    rim = (1.0 - smoothstep(0.0, 0.028 + aa, abs(ang - 0.118))) * uDetail;
    inner = clamp(dot(normalize(o - hd * m + 1e-5), v) * 0.5 + 0.5, 0.0, 1.0);
    hole *= uDetail;
  }
  vec3 bent = normalize(n);
  float nl = dot(bent, uSunDir);
  float wrap = clamp((nl + 0.34) / 1.34, 0.0, 1.0);
  vec3 light = uSunCol * wrap * wrap * 0.96;
  light += mix(uGnd, uSky, bent.y * 0.5 + 0.5);
  vec3 col = base * light * RECIPROCAL_PI * 1.12;
  col += base * vec3(0.95, 1.0, 0.52) * uSunCol * 0.075 * (1.0 - smoothstep(-0.7, 0.35, nl));
  vec3 h = normalize(uSunDir + v);
  col += uSunCol * 0.09 * pow(max(0.0, dot(bent, h)), 52.0);
  float fr = pow(1.0 - max(0.0, dot(n, v)), 3.0);
  col += uSky * 0.11 * fr;
  col *= 1.0 + rim * 0.16;
  vec3 dark = base * (uSky + uGnd) * 0.065 * (0.5 + inner) + base * uSunCol * 0.015;
  col = mix(col, dark, hole * 0.92);
  gl_FragColor = vec4(col, uAlpha);
  #ifdef SMEAR
    gl_FragColor.a *= vFade;
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uLow; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform sampler2D uNoise;
varying vec3 vD;
#include <common>
void main() {
  vec3 d = normalize(vD);
  float h = clamp(d.y, -0.05, 1.0);
  vec3 col = mix(uLow, uMid, smoothstep(0.0, 0.16, h));
  col = mix(col, uTop, smoothstep(0.14, 0.68, h));
  vec2 cuv = d.xz / (0.16 + max(0.0, d.y)) * 0.055;
  float c1 = texture2D(uNoise, cuv * vec2(0.55, 1.5) + 0.2).r;
  float c2 = texture2D(uNoise, cuv * vec2(1.7, 4.6)).g;
  float cloud = smoothstep(0.58, 0.84, c1 * 0.72 + c2 * 0.34) * smoothstep(0.04, 0.16, h) * (1.0 - smoothstep(0.45, 0.85, h));
  float s = max(0.0, dot(d, uSunDir));
  vec3 lit = mix(uMid * 1.15, uLow * 1.18, 0.4 + 0.6 * pow(s, 2.5));
  col = mix(col, lit, cloud * 0.28);
  col += uSunCol * (0.16 * pow(s, 22.0) + 0.07 * pow(s, 4.5));
  col += uSunCol * 2.0 * smoothstep(0.99955, 0.99985, s);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Whole Office Noun extruded from its 32x32 pixel grid, painted front and back. */
export function nounGeometry(grid, px, depth) {
  const pos = [];
  const nor = [];
  const col = [];
  const c = new THREE.Color();
  const N = 32;
  const has = (r, k) => r >= 0 && r < N && k >= 0 && k < N && Boolean(grid[r][k]);
  const quad = (a, b, d, e, n, color) => {
    for (const p of [a, b, d, a, d, e]) {
      pos.push(...p);
      nor.push(...n);
      col.push(color.r, color.g, color.b);
    }
  };
  const z0 = -depth / 2;
  const z1 = depth / 2;
  for (let r = 0; r < N; r += 1) {
    for (let k = 0; k < N; k += 1) {
      if (!has(r, k)) continue;
      c.set(grid[r][k]);
      const x0 = (k - 16) * px;
      const x1 = x0 + px;
      const y1 = (N - r) * px;
      const y0 = y1 - px;
      quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], c);
      quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], c);
      const edge = c.clone().multiplyScalar(0.74);
      if (!has(r - 1, k)) quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], edge);
      if (!has(r + 1, k)) quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], edge);
      if (!has(r, k - 1)) quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], edge);
      if (!has(r, k + 1)) quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], edge);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

function paddleGeometry() {
  const s = new THREE.Shape();
  const w = 0.31;
  const top = 0.92;
  const r = 0.2;
  s.moveTo(-0.055, -0.46);
  s.lineTo(0.055, -0.46);
  s.lineTo(0.06, -0.02);
  s.quadraticCurveTo(0.09, 0.09, w - 0.04, 0.2);
  s.quadraticCurveTo(w, 0.24, w, 0.34);
  s.lineTo(w, top - r);
  s.quadraticCurveTo(w, top, w - r, top);
  s.lineTo(-w + r, top);
  s.quadraticCurveTo(-w, top, -w, top - r);
  s.lineTo(-w, 0.34);
  s.quadraticCurveTo(-w, 0.24, -w + 0.04, 0.2);
  s.quadraticCurveTo(-0.09, 0.09, -0.06, -0.02);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.065, bevelEnabled: false, curveSegments: 6 });
}

function palm(random, height) {
  const g = new THREE.Group();
  const lean = 1.2 + random() * 1.8;
  const dir = random() * Math.PI * 2;
  const pts = [];
  for (let i = 0; i <= 5; i += 1) {
    const u = i / 5;
    pts.push(new THREE.Vector3(Math.cos(dir) * lean * u * u, height * u, Math.sin(dir) * lean * u * u));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.34, 6, false), new THREE.MeshLambertMaterial({ color: '#7c6753' }));
  g.add(trunk);
  const crown = new THREE.Group();
  crown.position.copy(curve.getPoint(1));
  const frond = (len, wid, droop) => {
    const v = [];
    const idx = [];
    const n = 9;
    for (let i = 0; i <= n; i += 1) {
      const u = i / n;
      const y = Math.sin(u * 2.2) * len * 0.24 - u * u * droop;
      const w = wid * Math.sin(u ** 0.7 * Math.PI) * (i % 2 ? 1 : 0.72);
      v.push(len * u, y, 0, len * u, y - w * 0.35, -w, len * u, y - w * 0.35, w);
      if (i < n) {
        const b = i * 3;
        const m = b + 3;
        idx.push(b, b + 1, m, b + 1, m + 1, m, b, m, b + 2, b + 2, m, m + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  };
  const mats = ['#4d6b4a', '#5d7a50'].map((color) => new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
  const long = frond(6.6, 0.95, 3.4);
  const high = frond(5.4, 0.8, 1.3);
  for (let i = 0; i < 13; i += 1) {
    const f = new THREE.Mesh(i % 3 ? long : high, mats[i % 2]);
    f.rotation.set(0, (i / 13) * Math.PI * 2 + random() * 0.3, i % 3 ? -0.05 : 0.38);
    crown.add(f);
  }
  g.add(crown);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

/** Find a dominant non-white torso color from rows 22-30 so the simple knees match the Noun. */
function legColorOf(grid) {
  const counts = new Map();
  for (let r = 23; r <= 30; r += 1) {
    for (let k = 10; k <= 21; k += 1) {
      const hex = grid[r]?.[k];
      if (!hex) continue;
      counts.set(hex, (counts.get(hex) || 0) + 1);
    }
  }
  let best = '#3d4652';
  let max = 0;
  for (const [hex, n] of counts.entries()) {
    if (n > max) {
      max = n;
      best = hex;
    }
  }
  return new THREE.Color(best).multiplyScalar(0.85);
}

export class Court {
  constructor(canvas, cast, { small = false, still = false } = {}) {
    this.canvas = canvas;
    this.cast = cast;
    this.still = still;
    this.u = 0;
    this.w = 1;
    this.h = 1;
    this.portrait = true;

    const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.renderer = r;
    this.maxDpr = 2;
    this.shadowEvery = small ? 3 : 1;
    this.shadowDirty = true;
    this.frameNo = 0;
    this.small = small;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.05, 650);
    this.noise = noiseTexture();
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.shared = { uSunDir: { value: this.sunDir } };

    this._lights();
    this._sky();
    this._ground();
    this._net();
    this._around(small);
    this._nouns();
    this._ball();
    this._playerPaddle();
    this.setLight(0);

    this.netShudder = { active: false, t: 0, hitX: 0 };
    this.ripple = { active: false, t: 0, x: 0, z: 0 };
    this.camPos = new THREE.Vector3(0, 7.6, 29.5);
    this.camTarget = new THREE.Vector3(0, 2.8, 0);
    this.camFov = 62;
    this.camAt = 0.45;
  }

  _lights() {
    this.hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1);
    this.scene.add(this.hemi);
    const s = new THREE.DirectionalLight('#ffffff', 3.1);
    s.castShadow = true;
    const ms = this.small ? 1024 : 1536;
    s.shadow.mapSize.set(ms, ms);
    const c = s.shadow.camera;
    c.left = -32; c.right = 32; c.top = 32; c.bottom = -32; c.near = 1; c.far = 220;
    s.shadow.bias = -0.0007;
    s.shadow.normalBias = 0.04;
    s.shadow.radius = 2.4;
    this.sun = s;
    this.scene.add(s, s.target);
  }

  _sky() {
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uLow: { value: new THREE.Color() },
        uSunDir: this.shared.uSunDir, uSunCol: { value: new THREE.Color() }, uNoise: { value: this.noise },
      },
      vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: SKY_FRAG,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 36, 20), this.skyMat);
    sky.renderOrder = -5;
    this.scene.add(sky);
  }

  _ground() {
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    this.groundU = {
      uNoise: { value: this.noise },
      uBall: { value: new THREE.Vector3(0, 2.4, 19.6) },
      uBallOn: { value: 1 },
      uBR: { value: BALL_R_FT },
      uHaze: { value: new THREE.Color('#dbe3dd') },
      uRipple: { value: new THREE.Vector2(0, 0) },
      uRippleT: { value: 0 },
      ...this.shared,
    };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.groundU);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>\n${GROUND_PARS}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n${GROUND_COLOR}`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${GROUND_LIGHT}`)
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, smoothstep(65.0, 340.0, vdist) * 0.85);`);
    };
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(650, 650, 24, 24), mat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);
  }

  _net() {
    const g = new THREE.Group();
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const x = c.getContext('2d');
    x.strokeStyle = 'rgba(16,22,28,0.72)';
    x.lineWidth = 3.2;
    x.strokeRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;

    const seg = 48;
    const v = []; const uv = []; const idx = [];
    const tv = []; const ti = [];
    const baseNetZ = [];
    const baseTapeZ = [];
    const tapePtsX = [];
    const netPtsX = [];

    for (let i = 0; i <= seg; i += 1) {
      const px = -POST_FT + (POST_FT * 2 * i) / seg;
      const topFt = tapeHeight(-px / M_TO_FT) * M_TO_FT;
      v.push(px, 0.10, 0, px, topFt - 0.11, 0);
      netPtsX.push(px, px);
      baseNetZ.push(0, 0);
      uv.push(px / 0.16, 0, px / 0.16, 2.7 / 0.16);
      tv.push(px, topFt - 0.15, 0.035, px, topFt, 0.035, px, topFt - 0.15, -0.035, px, topFt, -0.035);
      tapePtsX.push(px, px, px, px);
      baseTapeZ.push(0.035, 0.035, -0.035, -0.035);
      if (i < seg) {
        const b = i * 2;
        idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        const q = i * 4;
        ti.push(q, q + 4, q + 1, q + 1, q + 4, q + 5, q + 2, q + 3, q + 6, q + 3, q + 7, q + 6, q + 1, q + 5, q + 3, q + 3, q + 5, q + 7);
      }
    }

    this.netGeo = new THREE.BufferGeometry();
    this.netGeo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    this.netGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    this.netGeo.setIndex(idx);
    this.netGeo.computeVertexNormals();
    this.netBaseZ = baseNetZ;
    this.netPtsX = netPtsX;

    const mesh = new THREE.Mesh(this.netGeo, new THREE.MeshLambertMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }));

    this.tapeGeo = new THREE.BufferGeometry();
    this.tapeGeo.setAttribute('position', new THREE.Float32BufferAttribute(tv, 3));
    this.tapeGeo.setIndex(ti);
    this.tapeGeo.computeVertexNormals();
    this.tapeBaseZ = baseTapeZ;
    this.tapePtsX = tapePtsX;

    const tape = new THREE.Mesh(this.tapeGeo, new THREE.MeshLambertMaterial({ color: '#f6f1e4', side: THREE.DoubleSide }));
    tape.castShadow = true;

    const postGeo = new THREE.CylinderGeometry(0.115, 0.115, 3.12, 12);
    const pm = new THREE.MeshLambertMaterial({ color: '#24303b' });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(postGeo, pm);
      p.position.set(s * POST_FT, 1.56, 0);
      p.castShadow = true;
      g.add(p);
    }
    // Thin center strap anchored to court surface.
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.14, tapeHeight(0) * M_TO_FT, 0.04), new THREE.MeshLambertMaterial({ color: '#f6f1e4' }));
    strap.position.set(0, (tapeHeight(0) * M_TO_FT) * 0.5, 0);
    g.add(mesh, tape, strap);
    this.scene.add(g);
  }

  triggerNetShudder(yMeters) {
    this.netShudder.active = true;
    this.netShudder.t = 0;
    this.netShudder.hitX = -yMeters * M_TO_FT;
  }

  _updateNetShudder(dt) {
    if (!this.netShudder.active) return;
    this.netShudder.t += dt;
    const t = this.netShudder.t;
    const done = t > 0.72;
    const amp = done ? 0 : Math.exp(-t * 6.5) * Math.sin(t * 42) * 0.42;
    const np = this.netGeo.attributes.position;
    for (let i = 0; i < np.count; i += 1) {
      const px = this.netPtsX[i];
      const top = i % 2 === 1 ? 1 : 0.35;
      const w = Math.exp(-((px - this.netShudder.hitX) ** 2) / 14) * (1 - (Math.abs(px) / POST_FT) ** 2);
      np.setZ(i, this.netBaseZ[i] + amp * w * top);
    }
    np.needsUpdate = true;

    const tp = this.tapeGeo.attributes.position;
    for (let i = 0; i < tp.count; i += 1) {
      const px = this.tapePtsX[i];
      const w = Math.exp(-((px - this.netShudder.hitX) ** 2) / 14) * (1 - (Math.abs(px) / POST_FT) ** 2);
      tp.setZ(i, this.tapeBaseZ[i] + amp * w);
    }
    tp.needsUpdate = true;

    if (done) this.netShudder.active = false;
  }

  triggerBounceRipple(xMeters, yMeters, good = false) {
    this.ripple.active = good;
    this.ripple.t = 0;
    this.ripple.x = -yMeters * M_TO_FT;
    this.ripple.z = -xMeters * M_TO_FT;
    this.groundU.uRipple.value.set(this.ripple.x, this.ripple.z);
    this.groundU.uRippleT.value = good ? 0.01 : 0;
  }

  _updateRipple(dt) {
    if (!this.ripple.active) return;
    this.ripple.t += dt / 0.58;
    if (this.ripple.t >= 1) {
      this.ripple.active = false;
      this.groundU.uRippleT.value = 0;
      return;
    }
    this.groundU.uRippleT.value = this.ripple.t;
  }

  _around(small) {
    const random = rng(717);
    const g = new THREE.Group();
    const steel = new THREE.MeshLambertMaterial({ color: '#39444c' });
    const screen = new THREE.MeshLambertMaterial({ color: '#2b6a58', side: THREE.DoubleSide });
    const linkC = document.createElement('canvas');
    linkC.width = 64; linkC.height = 64;
    const lx = linkC.getContext('2d');
    lx.strokeStyle = 'rgba(28, 38, 44, 0.32)';
    lx.lineWidth = 2.4;
    lx.beginPath();
    lx.moveTo(0, 32); lx.lineTo(32, 0); lx.lineTo(64, 32); lx.lineTo(32, 64); lx.closePath();
    lx.stroke();
    const linkTex = new THREE.CanvasTexture(linkC);
    linkTex.wrapS = THREE.RepeatWrapping; linkTex.wrapT = THREE.RepeatWrapping;
    const rail = (x0, z0, x1, z1) => {
      const f = new THREE.Group();
      g.add(f);
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = Math.atan2(-(z1 - z0), x1 - x0);
      const n = Math.max(2, Math.round(len / 9));
      for (let i = 0; i <= n; i += 1) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 9.6, 7), steel);
        p.position.set(lerp(x0, x1, i / n), 4.8, lerp(z0, z1, i / n));
        p.castShadow = true;
        f.add(p);
      }
      const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 6), steel);
      topRail.position.set((x0 + x1) / 2, 9.55, (z0 + z1) / 2);
      topRail.rotation.set(0, ang, Math.PI / 2);
      f.add(topRail);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(len, 6.4), screen);
      s.position.set((x0 + x1) / 2, 3.3, (z0 + z1) / 2);
      s.rotation.y = ang;
      f.add(s);
      // Subtle diamond chain-link mesh between windscreen top (6.5 ft) and top rail (9.55 ft).
      const lt = linkTex.clone();
      lt.repeat.set(len / 0.9, 3.0 / 0.9);
      lt.needsUpdate = true;
      const wire = new THREE.Mesh(
        new THREE.PlaneGeometry(len, 3.05),
        new THREE.MeshBasicMaterial({ map: lt, transparent: true, side: THREE.DoubleSide, depthWrite: false })
      );
      wire.position.set((x0 + x1) / 2, 8.02, (z0 + z1) / 2);
      wire.rotation.y = ang;
      f.add(wire);
    };
    rail(-26, -38, 26, -38);
    rail(26, -38, 26, 38);
    rail(26, 38, -26, 38);
    rail(-26, 38, -26, -38);

    const spots = small
      ? [[-31, -43, 27], [-10, -51, 31], [13, -46, 25], [33, -40, 29], [-36, 5, 28], [35, 9, 26]]
      : [[-31, -43, 27], [-10, -51, 31], [13, -46, 25], [33, -40, 29], [-38, -14, 24], [-36, 16, 28], [36, 12, 26], [38, -16, 30]];
    for (const [x, z, h] of spots) {
      const p = palm(random, h);
      p.position.set(x, 0, z);
      g.add(p);
    }
    this.scene.add(g);
  }

  /** Whole Office Noun standing on simple articulated knee joints and flat court shoes. */
  makeNoun(noun, paddleColor, handSide = 1) {
    const px = 0.142; // 32 px torso+head = 4.54 ft above 1.15 ft knees = 5.69 ft total (~1.73 m)
    const legH = 1.16;
    const thighH = 0.58;
    const shinH = 0.58;

    const root = new THREE.Group();
    const bodyLegMat = new THREE.MeshLambertMaterial({ color: legColorOf(noun.grid) });
    const shoeMat = new THREE.MeshLambertMaterial({ color: '#f3ede0' });
    const soleMat = new THREE.MeshLambertMaterial({ color: '#2b323a' });

    const legs = [-0.55, 0.55].map((sx) => {
      const hip = new THREE.Group();
      hip.position.set(sx, legH, 0);
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.46, thighH + 0.08, 0.44), bodyLegMat);
      thigh.position.set(0, -thighH * 0.5, 0);
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.set(0, -thighH, 0);
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.42, shinH + 0.04, 0.42), bodyLegMat);
      shin.position.set(0, -shinH * 0.5 + 0.04, 0);
      shin.castShadow = true;
      knee.add(shin);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.88), shoeMat);
      shoe.position.set(0, -shinH + 0.12, 0.18);
      shoe.castShadow = true;
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.07, 0.92), soleMat);
      sole.position.set(0, -shinH + 0.035, 0.18);
      knee.add(shoe, sole);

      hip.add(knee);
      root.add(hip);
      return { hip, knee, sx };
    });

    const torso = new THREE.Group();
    torso.position.set(0, legH - 0.06, 0);
    const bodyMesh = new THREE.Mesh(nounGeometry(noun.grid, px, px * 2.8), new THREE.MeshLambertMaterial({ vertexColors: true }));
    bodyMesh.castShadow = true;
    torso.add(bodyMesh);

    // Paddle arm attached at the shoulder of the Noun torso.
    const arm = new THREE.Group();
    arm.position.set(handSide * 1.48, 1.5, 0.35);
    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 1.35), bodyLegMat);
    forearm.position.set(0, 0, 0.65);
    forearm.castShadow = true;
    arm.add(forearm);

    const paddle = this.makePaddle(paddleColor);
    paddle.position.set(0, 0.05, 1.45);
    paddle.rotation.set(Math.PI * 0.42, 0, 0);
    arm.add(paddle);
    torso.add(arm);

    root.add(torso);
    this.scene.add(root);

    root.userData = {
      noun,
      legs,
      torso,
      arm,
      paddle,
      handSide,
      legH,
      thighH,
      homeX: 0,
      homeZ: -(KIT_FT + 0.72), // feet just behind kitchen line
      curX: 0,
      curZ: -(KIT_FT + 0.72),
    };
    return root;
  }

  makePaddle(color) {
    this.paddleGeo ||= paddleGeometry();
    const p = new THREE.Mesh(
      this.paddleGeo,
      [
        new THREE.MeshLambertMaterial({ color }),
        new THREE.MeshLambertMaterial({ color: '#1e242a' }),
      ]
    );
    p.scale.setScalar(1.38);
    p.castShadow = true;
    return p;
  }

  _nouns() {
    // cast.left (Calendar on day 0) stands on hitter's left (+y -> Three.js -X)
    // cast.right (Coffee on day 0) stands on hitter's right (-y -> Three.js +X)
    this.leftNoun = this.makeNoun(this.cast.left, '#df5135', 1);
    this.rightNoun = this.makeNoun(this.cast.right, '#f0b82e', -1);
    this.leftNoun.userData.homeX = -4.6;
    this.rightNoun.userData.homeX = 4.6;
    this.leftNoun.position.set(-4.6, 0, -(KIT_FT + 0.72));
    this.rightNoun.position.set(4.6, 0, -(KIT_FT + 0.72));
    this.leftNoun.userData.curX = -4.6;
    this.rightNoun.userData.curX = 4.6;
    this.opponents = [this.leftNoun, this.rightNoun];
  }

  _ball() {
    const holes = [];
    const N = 40;
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (2 * (i + 0.5)) / N;
      const a = i * Math.PI * (3 - Math.sqrt(5));
      const s = Math.sqrt(1 - y * y);
      holes.push(new THREE.Vector3(Math.cos(a) * s, y, Math.sin(a) * s));
    }
    this.ballU = {
      uHole: { value: holes },
      uSunCol: { value: new THREE.Color() },
      uSky: { value: new THREE.Color() },
      uGnd: { value: new THREE.Color() },
      uAlpha: { value: 1 },
      uDetail: { value: 1 },
      ...this.shared,
    };
    const geo = new THREE.SphereGeometry(BALL_R_FT, 44, 28);
    this.ballMat = new THREE.ShaderMaterial({ uniforms: this.ballU, vertexShader: BALL_VERT, fragmentShader: BALL_FRAG });
    this.ball = new THREE.Mesh(geo, this.ballMat);
    this.ball.castShadow = true;
    this.scene.add(this.ball);

    // Subtle trail copies behind a fast ball so motion stays crisp at 24–120 fps.
    const K = 14;
    const g2 = new THREE.SphereGeometry(BALL_R_FT, 14, 8);
    this.fade = new THREE.InstancedBufferAttribute(new Float32Array(K), 1);
    g2.setAttribute('aFade', this.fade);
    this.smear = new THREE.InstancedMesh(
      g2,
      new THREE.ShaderMaterial({
        defines: { SMEAR: 1 },
        uniforms: { ...this.ballU, uDetail: { value: 0 } },
        vertexShader: BALL_VERT,
        fragmentShader: BALL_FRAG,
        transparent: true,
        depthWrite: false,
      }),
      K
    );
    this.smear.frustumCulled = false;
    this.smear.visible = false;
    this.smear.renderOrder = 3;
    this.scene.add(this.smear);
    this.K = K;
  }

  _playerPaddle() {
    // Player's paddle hovering slightly below/behind the foreground ball.
    const g = new THREE.Group();
    const faceMat = new THREE.MeshLambertMaterial({ color: '#273848' });
    const rimMat = new THREE.MeshLambertMaterial({ color: '#dcef3c' });
    const gripMat = new THREE.MeshLambertMaterial({ color: '#dcef3c' });
    const head = new THREE.Mesh(paddleGeometry(), [faceMat, rimMat]);
    head.scale.setScalar(0.95);
    head.castShadow = true;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.56, 10), gripMat);
    handle.position.set(0, -0.58, 0.032);
    g.add(head, handle);
    this.playerPaddle = g;
    this.scene.add(g);
  }

  setLight(u) {
    this.u = u;
    const e = sunAt(u);
    const el = (e.elev * Math.PI) / 180;
    const az = (e.az * Math.PI) / 180;
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
    this.sunCol = e.sun.clone().multiplyScalar(e.sunI);
    this.hemi.color.copy(e.hemiS);
    this.hemi.groundColor.copy(e.hemiG);
    this.hemi.intensity = e.hemiI;
    this.sun.position.copy(this.sunDir).multiplyScalar(110);
    this.sun.color.copy(e.sun);
    this.sun.intensity = e.sunI;
    this.skyMat.uniforms.uTop.value.copy(e.top);
    this.skyMat.uniforms.uMid.value.copy(e.mid);
    this.skyMat.uniforms.uLow.value.copy(e.low);
    this.skyMat.uniforms.uSunCol.value.copy(e.sun).multiplyScalar(1.4);
    this.groundU.uHaze.value.copy(e.low).lerp(e.mid, 0.42).multiplyScalar(0.86);
    this.ballU.uSunCol.value.copy(this.sunCol);
    this.ballU.uSky.value.copy(e.hemiS).multiplyScalar(e.hemiI);
    this.ballU.uGnd.value.copy(e.hemiG).multiplyScalar(e.hemiI * 0.72);
    this.renderer.toneMappingExposure = e.exp;
    this.renderer.shadowMap.needsUpdate = true;
  }

  resize(w, h, dpr = window.devicePixelRatio || 1) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.renderer.setPixelRatio(Math.min(dpr, this.maxDpr));
    this.renderer.setSize(this.w, this.h, false);
    this.portrait = this.h > this.w * 1.05;
    this.landscapeShort = !this.portrait && this.h <= 520;
    if (this.lastStart) this.frameBall(this.lastStart);
    else this._applyCamera();
  }

  /**
   * Place the static camera 2.8 m behind the contact point along the line from the
   * far kitchen middle (x = 1.0668, y = 0) through the ball, looking straight along
   * that line so the ball sits centered and both far kitchen corners fit with margin.
   */
  frameBall(start) {
    this.lastStart = start;
    const kx = KITCHEN_X * 0.5;
    const ky = 0;
    const dx = kx - start.x;
    const dy = ky - start.y;
    const len = Math.max(1e-6, Math.hypot(dx, dy));
    const fx = dx / len;
    const fy = dy / len;
    const camBackM = 2.8;
    const camYM = this.portrait ? 2.4 : 2.15;
    const aspect = this.w / this.h;

    this.camYawDeg = camYawDegFor(start);
    this.camYawRad = (this.camYawDeg * Math.PI) / 180;
    this.camFwdH = new THREE.Vector3(-Math.sin(this.camYawRad), 0, -Math.cos(this.camYawRad)).normalize();
    this.camRightH = new THREE.Vector3(Math.cos(this.camYawRad), 0, -Math.sin(this.camYawRad)).normalize();

    mToV(start.x - camBackM * fx, start.y - camBackM * fy, camYM, this.camPos);
    mToV(kx, ky, tapeHeight(0), this.camTarget);

    // Compute horizontal FOV needed so both far kitchen corners clear the viewport edges with >= 36 px margin.
    const fwd = this.camTarget.clone().sub(this.camPos).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const cL = mToV(KITCHEN_X, COURT_HALF_W, 0);
    const cR = mToV(KITCHEN_X, -COURT_HALF_W, 0);
    let reqTanH = 0;
    for (const corner of [cL, cR]) {
      const rel = corner.clone().sub(this.camPos);
      const cz = Math.max(0.1, rel.dot(fwd));
      reqTanH = Math.max(reqTanH, Math.abs(rel.dot(right)) / cz);
    }
    const edgeMargin = Math.min(38, this.w * 0.12);
    const usableHalf = Math.max(0.5, (this.w * 0.5 - edgeMargin) / (this.w * 0.5));
    const needTanV = (reqTanH / usableHalf) / aspect;
    const minVfov = this.portrait ? 58 : 56;
    this.camFov = clamp((Math.atan(needTanV) * 2 * 180) / Math.PI, minVfov, 78);
    this.camAt = this.portrait ? 0.41 : 0.35;
    this._applyCamera();
  }

  _applyCamera() {
    const c = this.camera;
    c.fov = this.camFov;
    c.aspect = this.w / this.h;
    c.position.copy(this.camPos);
    c.up.set(0, 1, 0);
    c.lookAt(this.camTarget);
    const offY = Math.round((0.5 - this.camAt) * this.h);
    c.setViewOffset(this.w, this.h, 0, offY, this.w, this.h);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  }

  projectWorld(v) {
    const p = v.clone().project(this.camera);
    return [(p.x * 0.5 + 0.5) * this.w, (-p.y * 0.5 + 0.5) * this.h];
  }

  paddleFaceWorld() {
    this.playerPaddle.updateMatrixWorld(true);
    return this.playerPaddle.localToWorld(new THREE.Vector3(0, 0.53, 0.03));
  }

  project(xMeters, yMeters, zMeters = 0) {
    return this.projectWorld(mToV(xMeters, yMeters, zMeters));
  }

  _poseOpponent(noun, { x, z, crouch = 0, lean = 0, sway = 0, armPitch = -0.35, armYaw = 0, armRoll = 0, reachZ = 0, squash = 0, armLen = 1 }) {
    const d = noun.userData;
    noun.position.set(x, 0, z);
    noun.rotation.set(0, 0, sway);

    // Simple hinged knee bend keeping feet flat on the painted court behind the line.
    const bend = clamp01(crouch);
    const hipDrop = bend * 0.24;
    const thighAng = -bend * 0.56 - lean * 0.22;
    const kneeAng = bend * 1.08 + lean * 0.22;
    for (const leg of d.legs) {
      leg.hip.position.y = d.legH - hipDrop;
      leg.hip.rotation.x = thighAng;
      leg.knee.rotation.x = kneeAng;
    }

    d.torso.position.set(0, d.legH - 0.06 - hipDrop, lean * 0.44 + reachZ);
    d.torso.rotation.set(lean * 0.42, 0, sway * 0.4);
    d.torso.scale.set(1 + squash * 0.04, 1 - squash * 0.07, 1);

    // Arm stays firmly attached at the shoulder joint; only extends naturally when reaching over the kitchen.
    d.arm.position.set(d.handSide * 1.48, 1.5, 0.28);
    d.arm.rotation.set(armPitch, armYaw, armRoll);
    d.arm.scale.set(1, 1, armLen);
  }

  /** Ready idle pose before launch (or gentle anticipation while pulling). */
  resetOpponents(start, idleTime = 0) {
    const breath = this.still ? 0 : Math.sin(idleTime * 2.1) * 0.06;
    const biasX = clamp(-start.y * M_TO_FT * 0.12, -1.6, 1.6);
    this._poseOpponent(this.leftNoun, {
      x: -4.4 + biasX,
      z: -(KIT_FT + 0.72),
      crouch: 0.22 + breath,
      armPitch: 0.15,
      armYaw: -0.18,
      armRoll: -0.22,
    });
    this._poseOpponent(this.rightNoun, {
      x: 4.4 + biasX,
      z: -(KIT_FT + 0.72),
      crouch: 0.22 - breath * 0.7,
      armPitch: 0.18,
      armYaw: 0.18,
      armRoll: 0.22,
    });
  }

  /** Animate both opponents responding to the live flight. */
  animateOpponents(flight, t, idleTime = 0) {
    const atkXFt = flight.attackCross ? -flight.attackCross.y * M_TO_FT : flight.bounce ? -flight.bounce.y * M_TO_FT : -flight.start.y * M_TO_FT;
    const targetSide = flight.attacker || (atkXFt <= 0 ? 'left' : 'right');
    const atkTime = flight.tAttack ?? flight.tNet ?? 0.6;
    const moveU = smooth(0, Math.max(0.25, atkTime), t);
    const hitU = flight.result === 'putaway' ? smooth(atkTime - 0.18, atkTime, t) : 0;
    const followU = flight.result === 'putaway' ? smooth(atkTime + 0.02, atkTime + 0.22, t) : 0;
    const afterGood = flight.result === 'good' ? smooth(flight.tEvent - 0.22, flight.tEvent + 0.25, t) : 0;
    const afterLong = flight.result === 'long' || flight.result === 'wide' ? smooth(flight.tNet ?? 0.4, flight.tEvent + 0.2, t) : 0;
    const relaxNet = flight.result === 'net' ? smooth(flight.tEvent, flight.tEvent + 0.4, t) : 0;

    // Combined coverage spans the entire court width, keeping center ball on hitter's left (Calendar).
    for (const [side, noun] of [['left', this.leftNoun], ['right', this.rightNoun]]) {
      const isActive = side === targetSide;
      const homeX = noun.userData.homeX;
      const baseZ = -(KIT_FT + 0.72);
      const goalX = isActive
        ? clamp(atkXFt + (side === 'left' ? -0.9 : 0.9), -HALF_W_FT + 0.5, HALF_W_FT - 0.5)
        : clamp(atkXFt * 0.35 + (side === 'left' ? -4.2 : 4.2), -HALF_W_FT + 0.4, HALF_W_FT - 0.4);

      const x = lerp(homeX, goalX, isActive ? moveU * 0.92 : moveU * 0.5);
      const sway = isActive ? clamp((homeX - goalX) * 0.035, -0.1, 0.1) * (1 - moveU) : 0;

      if (isActive && flight.result === 'putaway') {
        // Plant feet just behind the kitchen line, align paddle shoulder with ball, and reach straight onto contact.
        const ballW = mToV(flight.attackCross.x, flight.attackCross.y, flight.attackCross.z);
        const hs = noun.userData.handSide;
        const hitX = clamp(ballW.x - hs * 1.48, -HALF_W_FT + 0.2, HALF_W_FT - 0.2);
        const z = lerp(baseZ, -(KIT_FT + 0.26), hitU);
        const lean = 0.85 * hitU - 0.12 * followU;
        const reachZ = 0.88 * hitU - 0.10 * followU;
        const curX = lerp(homeX, hitX, hitU * 0.94 + moveU * 0.06);
        this._poseOpponent(noun, {
          x: curX,
          z,
          crouch: 0.42 + 0.32 * hitU,
          lean,
          sway,
          reachZ,
          squash: hitU * (1 - followU) * 0.55,
          armPitch: 0,
          armYaw: 0,
          armRoll: 0,
          armLen: 1,
        });
        // Compute exact world shoulder -> ball vector so the paddle face meets the ball in 3D space.
        noun.updateMatrixWorld(true);
        const shoulderW = new THREE.Vector3();
        noun.userData.arm.getWorldPosition(shoulderW);
        const toBall = ballW.clone().sub(shoulderW);
        const dist = Math.max(0.8, toBall.length());
        const yawWorld = Math.atan2(toBall.x, toBall.z);
        const pitchWorld = -Math.atan2(toBall.y, Math.hypot(toBall.x, toBall.z));
        const torsoPitch = noun.userData.torso.rotation.x;
        noun.userData.arm.rotation.order = 'YXZ';
        noun.userData.arm.rotation.set(
          lerp(0.18, pitchWorld - torsoPitch, hitU) + followU * 0.85,
          lerp(0, yawWorld, hitU) + followU * (hs * 0.18),
          lerp(hs * -0.18, 0, hitU)
        );
        // Scale forearm/paddle reach modestly to bridge exact contact distance (~2.0 ft baseline paddle reach).
        noun.userData.arm.scale.set(1, 1, lerp(1, clamp(dist / 1.95, 0.9, 1.38), hitU));
      } else if (isActive && flight.result === 'good') {
        // Steps forward expecting a float, then lowers paddle and concedes the kitchen drop.
        const z = lerp(baseZ, -(KIT_FT + 0.55), moveU * (1 - afterGood * 0.6));
        const crouch = lerp(0.28, 0.72, moveU * (1 - afterGood * 0.35));
        const armDrop = lerp(0.15, 0.98, afterGood);
        noun.userData.arm.rotation.order = 'XYZ';
        this._poseOpponent(noun, {
          x,
          z,
          crouch,
          lean: lerp(0.32, 0.10, afterGood) * moveU,
          sway,
          armPitch: armDrop,
          armYaw: side === 'left' ? -0.2 : 0.2,
          armRoll: side === 'left' ? -0.35 * (1 - afterGood) : 0.35 * (1 - afterGood),
          reachZ: 0.28 * moveU * (1 - afterGood),
        });
      } else if (flight.result === 'long' || flight.result === 'wide') {
        // Pull back and watch it sail out.
        const z = baseZ - afterLong * 1.1;
        noun.userData.arm.rotation.order = 'XYZ';
        this._poseOpponent(noun, {
          x,
          z,
          crouch: 0.25 * (1 - afterLong * 0.5),
          lean: -0.14 * afterLong,
          sway,
          armPitch: 0.45 + 0.25 * afterLong,
          armRoll: side === 'left' ? -0.45 : 0.45,
        });
      } else {
        // Partner or net relax.
        const breathe = this.still ? 0 : Math.sin(idleTime * 2) * 0.03;
        noun.userData.arm.rotation.order = 'XYZ';
        this._poseOpponent(noun, {
          x,
          z: baseZ,
          crouch: (0.28 - 0.14 * relaxNet) + breathe,
          lean: 0.06 * moveU * (1 - relaxNet),
          sway,
          armPitch: 0.2 + 0.45 * relaxNet,
          armRoll: side === 'left' ? -0.22 : 0.22,
        });
      }
    }
  }

  /** Set the foreground ball + player paddle while aiming/drawing before release. */
  renderReady({ start, pullFrac = 0, aimDeg = 0, spin = -20, swing = 0, rollIn = 1, idleTime = 0, shadow = false }) {
    const r = clamp01(rollIn);
    const bx = start.x - (1 - r) * 0.45;
    const by = start.y + (1 - r) * (start.side || -1) * 0.85;
    const bz = start.z - (1 - r) * (start.z - BALL_R) * 0.6;
    mToV(bx, by, bz, this.ball.position);
    this.ball.visible = true;
    this.ball.scale.set(1, 1, 1);
    this.ball.rotation.set(0.3, idleTime * 0.15, 0.2);
    this.smear.visible = false;
    this.groundU.uBall.value.copy(this.ball.position);
    this.groundU.uBallOn.value = 1;

    // Hold paddle in the camera's local right/back frame so ball and paddle stay centered and visible on every ball 1-10.
    const pV = mToV(start.x, start.y, start.z);
    const fwdH = this.camFwdH || new THREE.Vector3(0, 0, -1);
    const rightH = this.camRightH || new THREE.Vector3(1, 0, 0);
    const yawRad = this.camYawRad || 0;
    const relAimRad = (aimDeg * Math.PI) / 180;
    const sideOff = lerp(0.65, 0.14, pullFrac) + Math.sin(relAimRad) * 0.58 * pullFrac;
    const backOff = 0.45 + pullFrac * 1.45 - swing * 1.65;
    const faceYOff = -0.35 - pullFrac * 0.52 + swing * 0.28;
    const tiltSpin = clamp((spin + 20) / 60, 0, 1);

    this.playerPaddle.visible = true;
    this.playerPaddle.position
      .copy(pV)
      .addScaledVector(rightH, sideOff)
      .addScaledVector(fwdH, -backOff);
    this.playerPaddle.position.y += faceYOff - 0.53;
    this.playerPaddle.rotation.order = 'YXZ';
    this.playerPaddle.rotation.set(
      -0.30 - pullFrac * 0.48 + swing * 1.1 - tiltSpin * 0.20,
      yawRad + relAimRad * 0.65 - 0.16 * (1 - pullFrac),
      -0.12
    );

    this.resetOpponents(start, idleTime);
    this.frameNo += 1;
    if (shadow || this.shadowDirty || r < 1 || pullFrac > 0) {
      if (this.shadowDirty || this.frameNo % this.shadowEvery === 0) {
        this.renderer.shadowMap.needsUpdate = true;
        this.shadowDirty = false;
      }
    }
    this.renderer.render(this.scene, this.camera);
  }

  /** Render one frame during or immediately after flight using exact fixed-step ballAt(flight, t). */
  renderFlight({ flight, t, dt = 1 / 60, idleTime = 0, showPaddle = true }) {
    this._updateNetShudder(dt);
    this._updateRipple(dt);

    const p = ballAt(flight, t);
    mToV(p[0], p[1], p[2], this.ball.position);
    this.ball.visible = true;
    this.groundU.uBall.value.copy(this.ball.position);
    this.groundU.uBallOn.value = 1;

    // Physical ball spin around its left-pointing horizontal axis.
    const ux = flight.ux;
    const uy = flight.uy;
    const worldSpinAxis = new THREE.Vector3(-ux, 0, uy).normalize();
    this.ball.quaternion.setFromAxisAngle(worldSpinAxis, flight.spin * t + 0.5);

    // Subtle squash at first bounce.
    let sq = 0;
    if (flight.tBounce !== null && Math.abs(t - flight.tBounce) < 0.045) {
      sq = (1 - Math.abs(t - flight.tBounce) / 0.045) * 0.12;
    }
    this.ball.scale.set(1 + sq * 0.45, 1 - sq, 1 + sq * 0.45);

    // Crisp brief trail copies.
    if (t > 0.01 && t < flight.tEnd && !this.still) {
      const m = new THREE.Matrix4();
      const q = [0, 0, 0];
      const span = 0.055;
      for (let i = 0; i < this.K; i += 1) {
        const f = (i + 1) / this.K;
        const ti = Math.max(0, t - span * f);
        ballAt(flight, ti, q);
        m.makeTranslation(-q[1] * M_TO_FT, q[2] * M_TO_FT, -q[0] * M_TO_FT);
        this.smear.setMatrixAt(i, m);
        this.fade.setX(i, 0.24 * (1 - f) * (1 - f));
      }
      this.smear.instanceMatrix.needsUpdate = true;
      this.fade.needsUpdate = true;
      this.smear.visible = true;
    } else {
      this.smear.visible = false;
    }

    // Player paddle follow-through along the camera's sightline, then settle out of view.
    if (showPaddle && t < 0.34) {
      const pV = mToV(flight.start.x, flight.start.y, flight.start.z);
      const fwdH = this.camFwdH || new THREE.Vector3(0, 0, -1);
      const rightH = this.camRightH || new THREE.Vector3(1, 0, 0);
      const yawRad = this.camYawRad || 0;
      const relAimRad = ((flight.aimDeg - (this.camYawDeg || 0)) * Math.PI) / 180;
      const sw = smooth(0, 0.09, t);
      const drop = smooth(0.14, 0.34, t);
      this.playerPaddle.visible = true;
      this.playerPaddle.position
        .copy(pV)
        .addScaledVector(rightH, 0.32)
        .addScaledVector(fwdH, sw * 1.15 - 0.32);
      this.playerPaddle.position.y += -0.82 - drop * 1.25;
      this.playerPaddle.rotation.order = 'YXZ';
      this.playerPaddle.rotation.set(0.30 + sw * 0.44, yawRad + relAimRad * 0.5, -0.08);
    } else {
      this.playerPaddle.visible = false;
    }

    this.animateOpponents(flight, t, idleTime);
    this.frameNo += 1;
    if (this.frameNo % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  /** Step idle effects (like ripple/shudder) without changing camera. */
  renderHold({ flight, t, dt = 1 / 60, idleTime = 0 }) {
    this.renderFlight({ flight, t, dt, idleTime, showPaddle: false });
  }
}
