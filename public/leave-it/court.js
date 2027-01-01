// The court, the Nouns and the light, built by the office desk for In or out?
// This is their file from /in-or-out/ as it was on December 26, 2026, kept here so that a change
// over there can't surprise a game over here. What's new for this game is in kitchen.js.
//
// Court feet (x right, y away from you, z up) become three.js (x, z, -y).

import * as THREE from '/one-point/vendor/three.module.min.js';
import { ballAt, BALL_R, rng } from './balls.js';

const V = (p, out = new THREE.Vector3()) => out.set(p[0], p[2] ?? 0, -p[1]);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const LAMPS = [[-19, 13, 21], [19, 13, 21], [-19, -13, 21], [19, -13, 21]];

/** The evening. u runs 0 (late afternoon, ball one) to 1 (under the lights, ball ten). */
const EVENING = [
  { u: 0.0, elev: 31, az: 304, sun: '#fff0d2', sunI: 3.1, top: '#5d97c2', mid: '#a9c9d6', low: '#e9e6d2', hemiS: '#c4dbea', hemiG: '#b98f7c', hemiI: 1.25, lamps: 0, exp: 1.0 },
  { u: 0.34, elev: 17, az: 296, sun: '#ffdba4', sunI: 3.2, top: '#5b8fbb', mid: '#b5c8cb', low: '#f8dfb0', hemiS: '#bcd0e2', hemiG: '#bb8d74', hemiI: 1.12, lamps: 0, exp: 1.03 },
  { u: 0.6, elev: 7.5, az: 288, sun: '#ffab66', sunI: 2.9, top: '#4f6fa6', mid: '#cfa7a6', low: '#ffbd80', hemiS: '#a8b0d2', hemiG: '#a8776a', hemiI: 1.0, lamps: 0.0, exp: 1.08 },
  { u: 0.76, elev: 3.2, az: 284, sun: '#ff7e4e', sunI: 1.5, top: '#3f4f8e', mid: '#b57e9c', low: '#ff9a6b', hemiS: '#8f93c4', hemiG: '#7c5a63', hemiI: 0.95, lamps: 0.3, exp: 1.14 },
  { u: 0.88, elev: 1.0, az: 281, sun: '#e8704f', sunI: 0.25, top: '#27336b', mid: '#7d5c8c', low: '#ee8468', hemiS: '#6470b0', hemiG: '#4a3d55', hemiI: 0.66, lamps: 0.75, exp: 1.18 },
  { u: 1.0, elev: 1.0, az: 279, sun: '#c86a5a', sunI: 0.0, top: '#0f1737', mid: '#33305e', low: '#8a5568', hemiS: '#3f4a8c', hemiG: '#2c2740', hemiI: 0.46, lamps: 1.0, exp: 1.18 },
];

function eveningAt(u) {
  let i = 0;
  while (i < EVENING.length - 2 && u > EVENING[i + 1].u) i += 1;
  const a = EVENING[i];
  const b = EVENING[i + 1];
  const t = clamp01((u - a.u) / (b.u - a.u));
  const c = (k) => new THREE.Color(a[k]).lerp(new THREE.Color(b[k]), t);
  const n = (k) => lerp(a[k], b[k], t);
  return { elev: n('elev'), az: n('az'), sun: c('sun'), sunI: n('sunI'), top: c('top'), mid: c('mid'), low: c('low'), hemiS: c('hemiS'), hemiG: c('hemiG'), hemiI: n('hemiI'), lamps: n('lamps'), exp: n('exp') };
}

/** Tiling value noise: r = broad blotches, g = medium, b = fine grit, a = sparse specks. */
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
uniform vec3 uLamp[4];
uniform vec3 uLampCol;
uniform float uMacro;
uniform sampler2D uBack;
uniform vec2 uRes;
uniform vec2 uFocus;
uniform vec3 uHaze;
varying vec3 vW;

float rectD(vec2 p, vec2 c, vec2 h) { vec2 q = abs(p - c) - h; return max(q.x, q.y); }

float linesD(vec2 p) {
  const float w = ${(1 / 12).toFixed(6)};
  vec2 a = abs(p);
  float d = rectD(a, vec2(10.0 - w, 11.0), vec2(w, 11.0));
  d = min(d, rectD(a, vec2(5.0, 22.0 - w), vec2(5.0, w)));
  d = min(d, rectD(a, vec2(5.0, 7.0 - w), vec2(5.0, w)));
  d = min(d, rectD(a, vec2(0.0, 14.5), vec2(w, 7.5)));
  return d;
}

float ballShade(vec3 P, vec3 L, float soft) {
  vec3 v = uBall - P;
  float tca = dot(v, L);
  if (tca < 0.0) return 1.0;
  float d = sqrt(max(0.0, dot(v, v) - tca * tca));
  float w = max(tca * soft, 0.0022) + fwidth(P.x) * 0.6 + fwidth(P.z) * 0.6;
  return smoothstep(uBR - w, uBR + w, d);
}
`;

const GROUND_COLOR = /* glsl */ `
  vec2 cp = vec2(vW.x, -vW.z);
  float vdist = length(vViewPosition);
  float near = 1.0 - smoothstep(10.0, 34.0, vdist);
  vec4 nA = texture2D(uNoise, cp / 41.0);
  vec4 nB = texture2D(uNoise, cp / 7.3 + 0.37);
  vec4 nC = texture2D(uNoise, cp / 1.7 + 0.11);
  float grit = 0.5;
  float speck = 0.0;
  vec2 dg = vec2(0.0);
  if (uMacro > 0.5) {
    vec4 m0 = texture2D(uNoise, cp / 0.62);
    float e = 0.0016;
    float hx = texture2D(uNoise, (cp + vec2(e, 0.0)) / 0.62).b;
    float hy = texture2D(uNoise, (cp + vec2(0.0, e)) / 0.62).b;
    grit = m0.b;
    dg = vec2(hx - m0.b, hy - m0.b);
    vec4 m1 = texture2D(uNoise, cp / 0.23 + 0.5);
    speck = m1.a;
    grit = mix(grit, m1.b, 0.45);
  }
  vec3 inCourt = vec3(0.050, 0.205, 0.330);
  vec3 kitchen = vec3(0.075, 0.275, 0.400);
  vec3 apron = vec3(0.640, 0.260, 0.200);
  vec3 path = vec3(0.560, 0.450, 0.330);
  vec2 ap = abs(cp);
  float aaC = max(fwidth(cp.x), fwidth(cp.y)) + 0.0004;
  float court = 1.0 - smoothstep(-aaC, aaC, max(ap.x - 10.0, ap.y - 22.0));
  float kit = 1.0 - smoothstep(-aaC, aaC, max(ap.x - 10.0, ap.y - 7.0));
  float slab = 1.0 - smoothstep(-0.1, 0.1, max(ap.x - 23.0, ap.y - 35.0));
  vec3 paint = mix(apron, inCourt, court);
  paint = mix(paint, kitchen, kit);
  paint *= 0.86 + 0.28 * nA.r;
  paint *= 0.93 + 0.14 * nB.r;
  paint *= mix(1.0, 0.90 + 0.20 * nC.g, near);
  float scuff = smoothstep(0.62, 0.95, nB.g * 0.5 + nA.g * 0.55) * 0.07;
  paint = mix(paint, vec3(0.55, 0.52, 0.48), scuff * near);
  float ld = linesD(cp);
  float aaL = fwidth(ld) * 0.75 + 0.0002;
  if (uMacro > 0.5) ld += (nC.b - 0.5) * 0.0036 + (grit - 0.5) * 0.0030;
  float ln = 1.0 - smoothstep(-aaL, aaL, ld);
  vec3 white = vec3(0.90, 0.885, 0.84) * (0.93 + 0.10 * nC.g);
  if (uMacro > 0.5) {
    float g = smoothstep(0.20, 0.80, grit);
    paint *= 0.70 + 0.62 * g;
    paint += vec3(0.16, 0.15, 0.13) * smoothstep(0.90, 1.0, speck) * 0.55;
    white *= 0.86 + 0.20 * g;
    float chip = smoothstep(0.80, 0.90, nC.g * 0.5 + grit * 0.58);
    ln *= 1.0 - chip * 0.55;
  }
  paint = mix(paint, white, ln);
  vec3 sand = path * (0.80 + 0.40 * nB.r);
  diffuseColor.rgb = mix(sand, paint, slab);
`;

const GROUND_NORMAL = /* glsl */ `
  if (uMacro > 0.5) {
    float k = 1.0 - smoothstep(1.4, 4.5, length(vViewPosition));
    vec3 nw = normalize(vec3(-dg.x * 1.9 * k, 1.0, dg.y * 1.9 * k));
    normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);
  }
`;

const GROUND_LIGHT = /* glsl */ `
  float sunSh = mix(1.0, ballShade(vW, uSunDir, 0.012), uBallOn);
  reflectedLight.directDiffuse *= sunSh;
  vec3 toB = uBall - vW;
  float bd2 = max(dot(toB, toB), uBR * uBR);
  float occ = uBallOn * clamp(uBR * uBR / bd2, 0.0, 1.0) * clamp(toB.y / sqrt(bd2), 0.0, 1.0);
  reflectedLight.indirectDiffuse *= 1.0 - 0.92 * occ;
  vec3 nWorld = inverseTransformDirection(normal, viewMatrix);
  for (int i = 0; i < 4; i++) {
    vec3 Lv = uLamp[i] - vW;
    float l2 = dot(Lv, Lv);
    vec3 Ld = Lv / sqrt(l2);
    float sh = mix(1.0, ballShade(vW, Ld, 0.02), uBallOn);
    vec3 aimAt = normalize(uLamp[i] - vec3(uLamp[i].x * 0.18, 0.0, uLamp[i].z * 0.75));
    float cone = smoothstep(0.62, 0.97, dot(Ld, aimAt));
    reflectedLight.directDiffuse += diffuseColor.rgb * uLampCol * max(0.0, dot(nWorld, Ld)) * sh * (0.10 + 0.90 * cone) / l2;
  }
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
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSky; uniform vec3 uGnd; uniform vec3 uLampCol; uniform vec3 uLamp[4];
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
  vec3 base = vec3(0.68, 0.86, 0.045);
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
  float wrap = clamp((nl + 0.30) / 1.30, 0.0, 1.0);
  vec3 light = uSunCol * wrap * wrap * 0.92;
  light += mix(uGnd, uSky, bent.y * 0.5 + 0.5);
  light += uLampCol * 0.0052 * (0.55 - 0.45 * bent.y);
  for (int i = 0; i < 4; i++) {
    vec3 Lv = uLamp[i] - vP; float l2 = dot(Lv, Lv);
    light += uLampCol * 4.2 * clamp((dot(bent, Lv / sqrt(l2)) + 0.25) / 1.25, 0.0, 1.0) / l2;
  }
  vec3 col = base * light * RECIPROCAL_PI * 1.05;
  // light glowing through the plastic on the shaded side
  col += base * vec3(0.9, 1.0, 0.5) * uSunCol * 0.055 * smoothstep(0.35, -0.7, nl);
  vec3 h = normalize(uSunDir + v);
  col += uSunCol * 0.07 * pow(max(0.0, dot(bent, h)), 60.0);
  float fr = pow(1.0 - max(0.0, dot(n, v)), 3.0);
  col += uSky * 0.10 * fr;
  col *= 1.0 + rim * 0.16;
  vec3 dark = base * (uSky + uGnd) * 0.055 * (0.5 + inner) + base * uSunCol * 0.010;
  col = mix(col, dark, hole * 0.94);
  gl_FragColor = vec4(col, uAlpha);
  #ifdef SMEAR
    gl_FragColor.a *= vFade;
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uLow; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform sampler2D uNoise; uniform float uStars;
varying vec3 vD;
#include <common>
void main() {
  vec3 d = normalize(vD);
  float h = clamp(d.y, -0.05, 1.0);
  vec3 col = mix(uLow, uMid, smoothstep(0.0, 0.17, h));
  col = mix(col, uTop, smoothstep(0.10, 0.62, h));
  vec2 cuv = d.xz / (0.16 + max(0.0, d.y)) * 0.055;
  float c1 = texture2D(uNoise, cuv * vec2(0.55, 1.5) + 0.2).r;
  float c2 = texture2D(uNoise, cuv * vec2(1.7, 4.6)).g;
  float cloud = smoothstep(0.50, 0.78, c1 * 0.72 + c2 * 0.34) * smoothstep(0.02, 0.14, h) * (1.0 - smoothstep(0.50, 0.9, h));
  float s = max(0.0, dot(d, uSunDir));
  vec3 lit = mix(uMid * 1.12, uLow * 1.25, 0.35 + 0.65 * pow(s, 3.0));
  col = mix(col, lit, cloud * 0.55);
  col += uSunCol * (0.16 * pow(s, 24.0) + 0.06 * pow(s, 5.0));
  col += uSunCol * 2.4 * smoothstep(0.99955, 0.99985, s);
  float st = step(0.9972, texture2D(uNoise, d.xz / (0.4 + d.y) * 1.9).a) * smoothstep(0.2, 0.6, h);
  col += vec3(0.8, 0.85, 1.0) * st * uStars * 0.55;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const QUAD_VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }';

/** A whole Office Noun cut out of a thick board: his own pixels in front, bare wood behind. */
export function nounGeometry(grid, px, depth, both = false) {
  const pos = [];
  const nor = [];
  const col = [];
  const c = new THREE.Color();
  const wood = new THREE.Color('#c79d6c');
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
      quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], both ? c : wood);
      const edge = c.clone().multiplyScalar(0.72);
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
  return new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false, curveSegments: 6 });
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

export class Court {
  constructor(canvas, cast, { small = false, still = false } = {}) {
    this.canvas = canvas;
    this.cast = cast;
    this.still = still;
    this.mode = 'eyes';
    this.u = 0;
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: Boolean(window.__FILM__) });
    this.renderer = r;
    this.maxDpr = 2;
    this.shadowEvery = small ? 3 : 1; // phones redraw the shadows a third as often
    this.frameNo = 0;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.05, 700);
    this.far = new THREE.Group();
    this.scene.add(this.far);
    this.noise = noiseTexture();
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.lampPos = LAMPS.map((p) => V(p));
    this.shared = {
      uSunDir: { value: this.sunDir },
      uLamp: { value: this.lampPos },
      uLampCol: { value: new THREE.Color(0, 0, 0) },
    };
    this.tmp = [0, 0, 0];

    this._lights();
    this._sky();
    this._ground();
    this._net();
    this._around(small);
    this._nouns();
    this._ball();
    this._backdrop();
    this.setLight(0);
  }

  _lights() {
    this.hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1);
    this.scene.add(this.hemi);
    const s = new THREE.DirectionalLight('#ffffff', 2);
    s.castShadow = true;
    s.shadow.mapSize.set(2048, 2048);
    const c = s.shadow.camera;
    c.left = -34; c.right = 34; c.top = 34; c.bottom = -34; c.near = 1; c.far = 220;
    s.shadow.bias = -0.0008;
    s.shadow.normalBias = 0.05;
    s.shadow.radius = 3;
    this.sun = s;
    this.scene.add(s, s.target);
    // At night the lamps light the Nouns through two plain lights; the court does its own.
    this.lampFill = [new THREE.DirectionalLight('#eef2ff', 0), new THREE.DirectionalLight('#eef2ff', 0)];
    this.lampFill[0].position.set(-19, 21, 13);
    this.lampFill[1].position.set(19, 21, 13);
    this.lampFill.forEach((l) => this.scene.add(l));
  }

  _sky() {
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uLow: { value: new THREE.Color() },
        uSunDir: this.shared.uSunDir, uSunCol: { value: new THREE.Color() }, uNoise: { value: this.noise }, uStars: { value: 0 },
      },
      vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: SKY_FRAG,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 40, 24), this.skyMat);
    sky.renderOrder = -5;
    this.far.add(sky);
    // A strip of sea, and the town's low hills off to one side.
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(1000, 300), new THREE.MeshBasicMaterial({ color: '#6f93a6' }));
    this.sea.rotation.x = -Math.PI / 2;
    this.sea.rotation.z = Math.PI / 2;
    this.sea.position.set(-330, -0.4, 0);
    this.far.add(this.sea);
  }

  _ground() {
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    this.groundU = {
      uNoise: { value: this.noise },
      uBall: { value: new THREE.Vector3(0, -99, 0) },
      uBallOn: { value: 0 },
      uBR: { value: BALL_R },
      uMacro: { value: 0 },
      uBack: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uFocus: { value: new THREE.Vector2(2.6, 6.5) },
      uHaze: { value: new THREE.Color('#ffffff') },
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
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${GROUND_NORMAL}`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${GROUND_LIGHT}`)
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, smoothstep(60.0, 330.0, vdist) * 0.9);
          if (uMacro > 0.5) gl_FragColor.rgb = mix(gl_FragColor.rgb, texture2D(uBack, gl_FragCoord.xy / uRes).rgb, smoothstep(uFocus.x, uFocus.y, vdist));`);
    };
    // The middle is finely cut so close-up depth stays exact.
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700, 40, 40), mat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);
  }

  _net() {
    const g = new THREE.Group();
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const x = c.getContext('2d');
    x.strokeStyle = 'rgba(16,20,26,0.92)';
    x.lineWidth = 5;
    x.strokeRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    const top = (px) => 34 / 12 + (2 / 12) * Math.min(1, Math.abs(px) / 11);
    const seg = 44;
    const v = []; const uv = []; const idx = [];
    const tv = []; const ti = [];
    for (let i = 0; i <= seg; i += 1) {
      const px = -11 + (22 * i) / seg;
      v.push(px, 0.12, 0, px, top(px) - 0.1, 0);
      uv.push(px / 0.16, 0, px / 0.16, 2.7 / 0.16);
      tv.push(px, top(px) - 0.15, 0.03, px, top(px), 0.03, px, top(px) - 0.15, -0.03, px, top(px), -0.03);
      if (i < seg) {
        const b = i * 2;
        idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        const q = i * 4;
        ti.push(q, q + 4, q + 1, q + 1, q + 4, q + 5, q + 2, q + 3, q + 6, q + 3, q + 7, q + 6, q + 1, q + 5, q + 3, q + 3, q + 5, q + 7);
      }
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    mg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    mg.setIndex(idx);
    mg.computeVertexNormals();
    const mesh = new THREE.Mesh(mg, new THREE.MeshLambertMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute(tv, 3));
    tg.setIndex(ti);
    tg.computeVertexNormals();
    const tape = new THREE.Mesh(tg, new THREE.MeshLambertMaterial({ color: '#f4efe2', side: THREE.DoubleSide }));
    tape.castShadow = true;
    const post = new THREE.CylinderGeometry(0.11, 0.11, 3.05, 12);
    const pm = new THREE.MeshLambertMaterial({ color: '#26303a' });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(post, pm);
      p.position.set(s * 11, 1.52, 0);
      p.castShadow = true;
      g.add(p);
    }
    g.add(mesh, tape);
    this.far.add(g);
  }

  _around(small) {
    const random = rng(717);
    const g = new THREE.Group();
    const steel = new THREE.MeshLambertMaterial({ color: '#39434a' });
    const screen = new THREE.MeshLambertMaterial({ color: '#2f6f6c', side: THREE.DoubleSide });
    this.fences = [];
    const rail = (x0, z0, x1, z1) => {
      const f = new THREE.Group();
      this.fences.push(f);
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
      for (const y of [9.55]) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 6), steel);
        b.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
        b.rotation.set(0, ang, Math.PI / 2);
        f.add(b);
      }
      const s = new THREE.Mesh(new THREE.PlaneGeometry(len, 6.4), screen);
      s.position.set((x0 + x1) / 2, 3.3, (z0 + z1) / 2);
      s.rotation.y = ang;
      f.add(s);
    };
    rail(-23, -35, 23, -35);
    rail(23, -35, 23, 35);
    rail(23, 35, -23, 35);
    rail(-23, 35, -23, -35);

    // The house rule, on the fence.
    const sc = document.createElement('canvas');
    sc.width = 1024; sc.height = 300;
    this.signCanvas = sc;
    this.signTex = new THREE.CanvasTexture(sc);
    this.signTex.colorSpace = THREE.SRGBColorSpace;
    this.signTex.anisotropy = 8;
    this._drawSign();
    const sign = new THREE.Mesh(new THREE.BoxGeometry(11, 3.2, 0.12), [steel, steel, steel, steel, new THREE.MeshLambertMaterial({ map: this.signTex }), steel]);
    sign.position.set(0, 4.1, -34.8);
    g.add(sign);

    // Light poles.
    this.lampGlow = [];
    const glowC = document.createElement('canvas');
    glowC.width = 128; glowC.height = 128;
    const gx = glowC.getContext('2d');
    const gr = gx.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,250,1)');
    gr.addColorStop(0.12, 'rgba(240,246,255,0.75)');
    gr.addColorStop(0.4, 'rgba(200,215,255,0.16)');
    gr.addColorStop(1, 'rgba(190,205,255,0)');
    gx.fillStyle = gr;
    gx.fillRect(0, 0, 128, 128);
    const glowT = new THREE.CanvasTexture(glowC);
    this.lampMat = new THREE.MeshBasicMaterial({ color: '#59626b' });
    for (const p of LAMPS) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 21.5, 8), steel);
      pole.position.set(p[0] + Math.sign(p[0]) * 2.6, 10.7, -p[1]);
      pole.castShadow = true;
      g.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(3, 0.16, 0.16), steel);
      arm.position.set(p[0] + Math.sign(p[0]) * 1.3, 21.3, -p[1]);
      g.add(arm);
      const head = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 2.4), this.lampMat);
      head.position.set(p[0], 21.2, -p[1]);
      g.add(head);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
      sp.scale.set(15, 15, 1);
      sp.position.set(p[0], 21, -p[1]);
      g.add(sp);
      this.lampGlow.push(sp);
    }

    // The bench, and next games' paddles leaning in the rack.
    const plank = new THREE.MeshLambertMaterial({ color: '#a97c52' });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 15), plank);
    seat.position.set(17.4, 1.5, 9.5);
    seat.castShadow = true; seat.receiveShadow = true;
    g.add(seat);
    for (const z of [3, 9.5, 16]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.16), steel);
      leg.position.set(17.4, 0.75, z);
      g.add(leg);
    }
    const cooler = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 1.5, 18), new THREE.MeshLambertMaterial({ color: '#e07a2f' }));
    cooler.position.set(17.4, 2.33, 17.9);
    cooler.castShadow = true;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.18, 18), new THREE.MeshLambertMaterial({ color: '#f2ead9' }));
    lid.position.set(17.4, 3.15, 17.9);
    const stool = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.58, 1.4), plank);
    stool.position.set(17.4, 0.79, 17.9);
    g.add(cooler, lid, stool);

    // Palms past the fence.
    const spots = small
      ? [[-31, -44, 27], [-10, -52, 31], [13, -47, 25], [33, -40, 29], [-38, 6, 28], [36, 10, 26], [9, 47, 28], [-12, 52, 31]]
      : [[-31, -44, 27], [-10, -52, 31], [13, -47, 25], [33, -40, 29], [-38, -14, 24], [-36, 16, 28], [36, 12, 26], [38, -16, 30], [-16, 46, 27], [20, 48, 30]];
    for (const [x, z, h] of spots) {
      const p = palm(random, h);
      p.position.set(x, 0, z);
      g.add(p);
    }
    this.far.add(g);
  }

  _drawSign() {
    const c = this.signCanvas;
    const x = c.getContext('2d');
    x.fillStyle = '#f3ecd9';
    x.fillRect(0, 0, 1024, 300);
    x.strokeStyle = '#1f4a4c';
    x.lineWidth = 12;
    x.strokeRect(20, 20, 984, 260);
    x.fillStyle = '#1f3a4c';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '400 84px Caprasimo, Georgia, serif';
    x.fillText('When in doubt, it’s in.', 512, 158);
    this.signTex.needsUpdate = true;
  }

  /** One whole Noun, with a paddle if he's playing. `both` paints his back as well as his front. */
  makeNoun(n, faceColor, both = false) {
    const px = this.PX;
    this.nounMat ||= new THREE.MeshLambertMaterial({ vertexColors: true });
    this.paddleGeo ||= paddleGeometry();
    const g = new THREE.Group();
    const body = new THREE.Mesh(nounGeometry(n.grid, px, px * 3, both), this.nounMat);
    body.castShadow = true;
    const hop = new THREE.Group();
    hop.add(body);
    g.add(hop);
    if (faceColor) {
      const p = this.makePaddle(faceColor);
      const arm = new THREE.Group();
      arm.position.set(1.75, 1.9, 0.62);
      p.position.set(0.1, 0.35, 0);
      arm.add(p);
      hop.add(arm);
      g.userData.arm = arm;
      g.userData.paddle = p;
    }
    g.userData.hop = hop;
    this.far.add(g);
    return g;
  }

  makePaddle(color) {
    this.paddleGeo ||= paddleGeometry();
    const p = new THREE.Mesh(this.paddleGeo, [new THREE.MeshLambertMaterial({ color }), new THREE.MeshLambertMaterial({ color: '#20262c' })]);
    p.scale.setScalar(1.45);
    p.castShadow = true;
    return p;
  }

  _nouns() {
    this.PX = 0.172;
    const cast = this.cast;
    this.them = cast.them.map((n, i) => this.makeNoun(n, ['#d9482b', '#f0b429'][i]));
    this.partner = this.makeNoun(cast.partner, '#2f7fb8');
    this.bench = this.makeBench(cast.bench);
  }

  makeBench(nouns) {
    return nouns.map((n, i) => {
      const g = this.makeNoun(n, null);
      g.position.set(17.4, 1.0, 4.4 + i * 3.6);
      g.rotation.y = -Math.PI / 2;
      g.scale.setScalar(0.8);
      return g;
    });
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
    const geo = new THREE.SphereGeometry(BALL_R, 48, 32);
    this.ballMat = new THREE.ShaderMaterial({ uniforms: this.ballU, vertexShader: BALL_VERT, fragmentShader: BALL_FRAG });
    this.ball = new THREE.Mesh(geo, this.ballMat);
    this.ball.visible = false;
    this.scene.add(this.ball);
    // The smear a fast ball leaves on an eye: a few faint copies between frames.
    const K = 26;
    const g2 = new THREE.SphereGeometry(BALL_R, 16, 10);
    this.fade = new THREE.InstancedBufferAttribute(new Float32Array(K), 1);
    g2.setAttribute('aFade', this.fade);
    this.smear = new THREE.InstancedMesh(g2, new THREE.ShaderMaterial({
      defines: { SMEAR: 1 }, uniforms: { ...this.ballU, uDetail: { value: 0 } }, vertexShader: BALL_VERT, fragmentShader: BALL_FRAG, transparent: true, depthWrite: false,
    }), K);
    this.smear.frustumCulled = false;
    this.smear.visible = false;
    this.smear.renderOrder = 4;
    this.scene.add(this.smear);
    this.K = K;
  }

  _backdrop() {
    const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
    this.rtA = new THREE.WebGLRenderTarget(4, 4, opt);
    this.rtB = new THREE.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false });
    this.groundU.uBack.value = this.rtA.texture;
    const tri = new THREE.PlaneGeometry(2, 2);
    this.quadMat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { t: { value: this.rtA.texture } },
      vertexShader: QUAD_VERT,
      fragmentShader: `uniform sampler2D t; varying vec2 vUv;
        #include <common>
        void main() { gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    });
    this.quad = new THREE.Mesh(tri, this.quadMat);
    this.quad.frustumCulled = false;
    this.quad.renderOrder = -20;
    this.quad.visible = false;
    this.scene.add(this.quad);
    this.blurMat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } },
      vertexShader: QUAD_VERT,
      fragmentShader: `uniform sampler2D t; uniform vec2 d; varying vec2 vUv;
        void main() {
          vec3 c = min(texture2D(t, vUv).rgb, vec3(6.0)) * 0.1964;
          c += min(texture2D(t, vUv + d * 1.41).rgb, vec3(6.0)) * 0.2969; c += min(texture2D(t, vUv - d * 1.41).rgb, vec3(6.0)) * 0.2969;
          c += min(texture2D(t, vUv + d * 3.29).rgb, vec3(6.0)) * 0.0945; c += min(texture2D(t, vUv - d * 3.29).rgb, vec3(6.0)) * 0.0945;
          c += min(texture2D(t, vUv + d * 5.18).rgb, vec3(6.0)) * 0.0104; c += min(texture2D(t, vUv - d * 5.18).rgb, vec3(6.0)) * 0.0104;
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    this.blurScene = new THREE.Scene();
    const bq = new THREE.Mesh(tri, this.blurMat);
    bq.frustumCulled = false;
    this.blurScene.add(bq);
    this.blurCam = new THREE.Camera();
  }

  /** 0 = late afternoon, 1 = under the lights. */
  setLight(u) {
    this.u = u;
    const e = eveningAt(u);
    const el = (e.elev * Math.PI) / 180;
    const az = (e.az * Math.PI) / 180; // 270 is straight out over the water, to your left; more than that is over your shoulder
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el) * (this.sunFlip ? -1 : 1)).normalize();
    this.sunCol = e.sun.clone().multiplyScalar(e.sunI);
    this.hemi.color.copy(e.hemiS);
    this.hemi.groundColor.copy(e.hemiG);
    this.hemi.intensity = e.hemiI;
    // After the sun's gone the same shadow-casting light stands in for the nearest lamp.
    const night = smooth(0.8, 0.95, u);
    this.night = night;
    if (night > 0.5) {
      this.sun.position.set(-19 * 2.2, 21 * 2.2, -13 * 2.2);
      this.sun.color.set('#e9efff');
      this.sun.intensity = 0.62 * (night - 0.5) * 2;
    } else {
      this.sun.position.copy(this.sunDir).multiplyScalar(110);
      this.sun.color.copy(e.sun);
      this.sun.intensity = e.sunI * (1 - night * 2);
    }
    this.keyDir = this.sun.position.clone().normalize();
    this.shared.uLampCol.value.set('#eef3ff').multiplyScalar(e.lamps * 118);
    this.lampFill[0].intensity = e.lamps * 0.75;
    this.lampFill[1].intensity = e.lamps * 0.55;
    this.lampMat.color.set(e.lamps > 0.02 ? '#ffffff' : '#59626b');
    this.lampGlow.forEach((s) => { s.material.opacity = e.lamps * 0.85; });
    this.skyMat.uniforms.uTop.value.copy(e.top);
    this.skyMat.uniforms.uMid.value.copy(e.mid);
    this.skyMat.uniforms.uLow.value.copy(e.low);
    this.skyMat.uniforms.uSunCol.value.copy(e.sun).multiplyScalar(Math.min(1.6, e.sunI * 0.7));
    this.skyMat.uniforms.uStars.value = smooth(0.84, 1, u);
    this.sea.material.color.copy(e.mid).lerp(e.low, 0.35).multiplyScalar(0.72);
    this.groundU.uHaze.value.copy(e.low).lerp(e.mid, 0.4).multiplyScalar(0.8);
    this.ballU.uSunCol.value.copy(night > 0.5 ? new THREE.Color(0, 0, 0) : this.sunCol);
    this.ballU.uSky.value.copy(e.hemiS).multiplyScalar(e.hemiI);
    this.ballU.uGnd.value.copy(e.hemiG).multiplyScalar(e.hemiI * 0.7);
    this.renderer.toneMappingExposure = e.exp;
    this.renderer.shadowMap.needsUpdate = true;
  }

  resize(w, h, dpr = window.devicePixelRatio || 1) {
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(Math.min(dpr, this.maxDpr));
    this.renderer.setSize(w, h, false);
    const s = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.groundU.uRes.value.copy(s);
    const bw = Math.max(64, Math.round(s.x / 5));
    const bh = Math.max(64, Math.round(s.y / 5));
    this.rtA.setSize(bw, bh);
    this.rtB.setSize(bw, bh);
    this.portrait = h > w * 1.05;
    this.backFresh = false;
  }

  /** Point the camera, with the thing you're looking at sitting `at` of the way down the screen. */
  _aim(pos, target, vfov, at = 0.5, atX = 0.5) {
    const c = this.camera;
    c.fov = vfov;
    c.aspect = this.w / this.h;
    c.position.copy(pos);
    c.up.set(0, 1, 0);
    c.lookAt(target);
    const off = Math.round((0.5 - at) * this.h);
    c.setViewOffset(this.w, this.h, Math.round((0.5 - atX) * this.w), off, this.w, this.h);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  }

  placeNouns(ball) {
    const hx = ball.hit[0];
    const hy = Math.max(7.8, ball.hit[1] + 0.9);
    const i = hx < 0 ? 0 : 1;
    this.hitterIndex = i;
    const other = 1 - i;
    this.them[i].position.set(hx + (hx < 0 ? -1.6 : 1.6) * 0.9, 0, -hy);
    this.them[other].position.set((other === 0 ? -1 : 1) * 5.2, 0, -(ball.kind === 'serve' ? 8.2 : Math.max(8, hy - 1.5)));
    this.them.forEach((g) => { g.rotation.set(0, 0, 0); g.userData.hop.position.set(0, 0, 0); g.userData.hop.scale.set(1, 1, 1); });
    const ex = ball.eye[0];
    this.partner.position.set(ex > 0 ? -5.4 : 5.4, 0, ball.kind === 'lob' ? 10.5 : 9.2);
    this.partner.rotation.set(0, Math.PI, 0);
    this.partner.userData.hop.position.set(0, 0, 0);
    // Anybody standing where you're looking from, or in front of the line, steps aside.
    this.partner.visible = Math.abs(this.partner.position.x - ball.contact[0]) > 4.5 || ball.kind === 'side';
    this.bench.forEach((g) => { g.rotation.set(0, -Math.PI / 2, 0); });
    this.them.forEach((g) => { g.userData.arm.position.set(1.75, 1.9, 0.62); });
    this.ours?.forEach((m) => { m.visible = false; });
    this.renderer.shadowMap.needsUpdate = true;
  }

  /** How everybody moves at time t (their hit is t = 0). */
  _moveNouns(ball, t, stare = 0) {
    const eye = this.camera.position;
    const hop = (g, h, squash) => {
      g.userData.hop.position.y = h;
      g.userData.hop.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
    };
    this.them.forEach((g, i) => {
      const me = i === this.hitterIndex;
      const k = me ? t + 0.05 : t - 0.02;
      const j = Math.max(0, 1 - Math.abs(k) / 0.17);
      const jump = me ? 0.34 : 0.2;
      hop(g, Math.sin(j * Math.PI * 0.5) * jump, k > 0.12 && k < 0.3 ? 0.06 * Math.sin(((k - 0.12) / 0.18) * Math.PI) : 0);
      const arm = g.userData.arm;
      if (arm) {
        const sw = me ? smooth(-0.3, -0.08, t) - 1.9 * smooth(-0.08, 0.1, t) + 0.9 * smooth(0.25, 0.7, t) : 0;
        arm.rotation.set(-0.9 * sw, 0.5 * sw, 0.15 + 0.5 * sw);
      }
      if (stare > 0) {
        const a = Math.atan2(eye.x - g.position.x, eye.z - g.position.z);
        g.rotation.y = a * stare;
      }
    });
    const pa = Math.atan2(eye.x - this.partner.position.x, eye.z - this.partner.position.z);
    this.partner.rotation.y = lerp(Math.PI, pa > 0 ? pa : pa + Math.PI * 2 > Math.PI * 1.5 ? pa + 0 : pa, stare);
    this.bench.forEach((g) => {
      const a = Math.atan2(eye.x - g.position.x, eye.z - g.position.z);
      // They follow the ball with their whole selves; it's the only way a cutout can look at anything.
      const bx = this.tmp[0];
      const bz = -this.tmp[1];
      const b = Math.atan2(bx - g.position.x, bz - g.position.z);
      const want = lerp(b, a, stare);
      g.rotation.y = lerp(-Math.PI / 2, want, 0.62 + 0.38 * stare);
    });
    this.frameNo += 1;
    if (this.frameNo % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
  }

  /** Your own shot going over, before they hit it back. Runs from -pre to 0. */
  _before(ball, t, out) {
    if (ball.kind === 'serve') {
      // He bounces it once and serves.
      const u = clamp01((t + ball.pre) / ball.pre);
      const drop = Math.abs(Math.cos(u * Math.PI));
      out[0] = ball.hit[0]; out[1] = ball.hit[1]; out[2] = lerp(BALL_R, ball.hit[2], u > 0.98 ? 1 : drop);
      return out;
    }
    const s = ball.from;
    const u = clamp01((t + ball.pre) / ball.pre);
    const lift = ball.kind === 'dink' || ball.kind === 'lob' ? 2.4 : 5.2;
    out[0] = lerp(s[0], ball.hit[0], u);
    out[1] = lerp(s[1], ball.hit[1], u);
    out[2] = lerp(s[2], ball.hit[2], u) + lift * 4 * u * (1 - u);
    return out;
  }

  prepare(ball) {
    this.current = ball;
    ball.pre = ball.kind === 'serve' ? 1.0 : ball.kind === 'dink' || ball.kind === 'lob' ? 0.85 : 1.05;
    const e = ball.kind === 'lob' ? [ball.contact[0] * 0.4, -9.2, 5.25] : ball.eye;
    ball.start = e;
    ball.from = [e[0] + (e[0] > 0 ? -1.1 : 1.1), e[1] + 2.2, 2.7];
    this.placeNouns(ball);
    const r = rng(ball.index * 7919 + Math.round(Math.abs(ball.contact[0]) * 1000));
    ball.look2 = [ball.contact[0] + (r() - 0.5) * 0.9, ball.contact[1] + (r() - 0.5) * 0.9, 0];
    this.prevT = null;
    this.setMacro(false);
  }

  setMacro(on) {
    this.mode = on ? 'macro' : 'eyes';
    this.groundU.uMacro.value = on ? 1 : 0;
    this.far.visible = !on;
    this.quad.visible = on;
    if (on) this.smear.visible = false;
  }

  _angles(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    return [Math.atan2(dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))];
  }

  /** What you see at time t. Their hit is t = 0. */
  eyes(ball, t, { stare = 0 } = {}) {
    if (this.mode !== 'eyes') this.setMacro(false);
    const p = this.tmp;
    if (t < 0) this._before(ball, t, p);
    else ballAt(ball.path, t, p);
    const tb = ball.path.tBounce;

    // Where your head is.
    const eye = new THREE.Vector3();
    const run = ball.kind === 'lob' ? smooth(0.2, 1.25, t) : 1;
    eye.set(lerp(ball.start[0], ball.eye[0], run), ball.eye[2], -lerp(ball.start[1], ball.eye[1], run));
    if (ball.kind === 'lob' && !this.still) eye.y += Math.abs(Math.sin(t * 9)) * 0.10 * smooth(0.2, 0.4, t) * (1 - smooth(1.1, 1.3, t));

    // Where you're looking: the ball, and then, like everybody does, ahead to where it'll land.
    const bv = V(p);
    const net = new THREE.Vector3(lerp(ball.hit[0], bv.x, 0.45), 3.0, -9);
    const early = smooth(-ball.pre, -ball.pre + 0.5, t);
    const track = net.lerp(bv, t < 0 ? 0.22 * early : lerp(0.22, 1, smooth(0, 0.2, t)));
    const [y0, p0] = this._angles(eye, track);
    const [y1, p1] = this._angles(eye, V(ball.look2));
    const s0 = ball.kind === 'lob' ? 0.34 : tb * 0.2;
    const s1 = ball.kind === 'lob' ? tb * 0.8 : tb * 0.74;
    const k = smooth(s0, s1, t);
    let dy = y1 - y0;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    let yaw = y0 + dy * k;
    let pit = lerp(p0, p1, k);
    if (ball.kind === 'lob') pit = lerp(Math.min(p0, 0.95), p1, smooth(s0 + (s1 - s0) * 0.42, s1, t)) + 0.12 * Math.sin(k * Math.PI);
    if (stare > 0) {
      const c = new THREE.Vector3(0, 2.6, -9);
      const [ys, ps] = this._angles(eye, c);
      yaw = ys;
      pit = ps;
    }
    const target = eye.clone().add(new THREE.Vector3(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), -Math.cos(yaw) * Math.cos(pit)));
    const wide = this.portrait ? 64 : 44;
    const fov = ball.kind === 'serve' ? lerp(wide * 0.86, wide * 0.6, k) : wide;
    this._aim(eye, target, fov, this.portrait ? 0.45 : 0.46);

    this._moveNouns(ball, t, stare);
    this._setBall(p, t, ball);

    // Smear: where the ball's been since the last frame, plus the instant it touched.
    const prev = this.prevT === null || this.prevT > t ? t - 1 / 60 : Math.max(this.prevT, t - 1 / 24);
    this.prevT = t;
    const m = new THREE.Matrix4();
    const q = [0, 0, 0];
    const span = Math.max(t - prev, 1 / 90) * 1.7;
    if (t - span < 0) this._before(ball, t - span, q);
    else ballAt(ball.path, t - span, q);
    const len = Math.max(0.05, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
    const cover = Math.max(1, (this.K * BALL_R * 2) / len);
    const want = Math.min(0.42, 0.10 + (0.30 * BALL_R * 2) / len);
    const each = 1 - (1 - want) ** (1 / cover);
    for (let i = 0; i < this.K; i += 1) {
      const f = (i + 1) / this.K;
      let ti = t - span * f;
      let a = each * (1 - f * f);
      if (i === 0 && t >= tb && t - tb < 0.085) { ti = tb; a = 0.62 * (1 - (t - tb) / 0.085); }
      if (ti < 0) this._before(ball, ti, q);
      else ballAt(ball.path, ti, q);
      m.makeTranslation(q[0], q[2], -q[1]);
      this.smear.setMatrixAt(i, m);
      this.fade.setX(i, a);
    }
    this.smear.instanceMatrix.needsUpdate = true;
    this.fade.needsUpdate = true;
    this.smear.visible = stare === 0;
    this.ball.visible = stare === 0;
    this.groundU.uBallOn.value = stare === 0 ? 1 : 0;
    this.renderer.render(this.scene, this.camera);
  }

  _setBall(p, t, ball) {
    V(p, this.ball.position);
    this.groundU.uBall.value.copy(this.ball.position);
    this.groundU.uSunDir = this.shared.uSunDir;
    // Topspin on drives, a lazy tumble on the rest.
    const rate = ball && (ball.kind === 'side' || ball.kind === 'deep') ? 46 : 16;
    const ax = ball ? new THREE.Vector3(-ball.path.uy, 0, -ball.path.ux).normalize() : new THREE.Vector3(1, 0, 0);
    this.ball.quaternion.setFromAxisAngle(ax, -rate * t + 0.6);
    this.ball.scale.set(1, 1, 1);
  }

  /** You called a good ball out. Nobody says anything for a second. */
  stare(t) {
    if (this.mode !== 'eyes') this.setMacro(false);
    const [a, b] = this.them;
    const tall = this.portrait;
    a.position.set(tall ? 1.5 : -3.4, 0, -8.3);
    b.position.set(tall ? 6.0 : 4.6, 0, -8.3);
    const p = this.partner;
    p.visible = true;
    p.position.set(tall ? -1.35 : -5.2, 0, tall ? 9.6 : 9.2);
    const eye = new THREE.Vector3(0.4, 5.4, 20.6);
    this._aim(eye, new THREE.Vector3(tall ? 0.5 : 0, tall ? 3.3 : 3, -6), tall ? 60 : 44, tall ? 0.4 : 0.46);
    const facing = (g) => Math.atan2(eye.x - g.position.x, eye.z - g.position.z);
    [a, b, p, ...this.bench].forEach((g) => {
      g.userData.hop.position.y = 0;
      g.userData.hop.scale.set(1, 1, 1);
      if (g.userData.arm) g.userData.arm.rotation.set(0, 0, -0.1);
    });
    a.rotation.y = facing(a) * smooth(0, 0.25, t);
    b.rotation.y = facing(b) * smooth(0.06, 0.3, t);
    p.rotation.y = lerp(Math.PI, facing(p), smooth(0.35, 0.85, t));
    this.bench.forEach((g, i) => { g.rotation.y = lerp(-Math.PI / 2, facing(g), smooth(0.1 + i * 0.07, 0.4 + i * 0.07, t)); });
    this._plain();
  }

  /** Game over. Everybody comes to the net and taps paddles; the two from below are yours and your partner's. */
  goodGame(t = 0) {
    if (this.mode !== 'eyes') this.setMacro(false);
    const [a, b] = this.them;
    a.position.set(-2.45, 0, -2.1);
    b.position.set(2.55, 0, -2.3);
    a.rotation.y = 0.1;
    b.rotation.y = -0.1;
    this.partner.visible = false;
    if (!this.ours) {
      this.ours = ['#dcef3c', '#2f7fb8'].map((color, i) => {
        const m = this.makePaddle(color);
        this.far.add(m);
        m.userData.s = i ? -1 : 1;
        return m;
      });
    }
    const up = smooth(0.1, 0.62, t);
    const tap = Math.max(0, 1 - Math.abs(t - 0.78) / 0.13) + 0.6 * Math.max(0, 1 - Math.abs(t - 1.06) / 0.12);
    [a, b].forEach((g, i) => {
      const m = g.userData.arm;
      const s = i ? 1 : -1;
      if (m) {
        m.position.set(-s * lerp(1.9, 1.62, up), lerp(1.4, 2.9, up), 0.95);
        m.rotation.set(0.12 * up, 0, s * (0.42 * up - 0.12 * tap));
      }
      g.userData.hop.position.y = 0.06 * tap;
      g.userData.hop.scale.set(1, 1, 1);
    });
    this.ours.forEach((m) => {
      const s = m.userData.s;
      m.visible = true;
      m.position.set(s * lerp(1.5, 0.82 - 0.1 * tap, up), lerp(-0.6, 3.05, up), 0.75);
      m.rotation.set(-0.16, 0, s * (0.5 - 0.12 * tap));
    });
    this.bench.forEach((g) => { g.rotation.y = -Math.PI / 2 - 0.35; });
    const tall = this.portrait;
    this._aim(new THREE.Vector3(0.5, 5.6, 14), new THREE.Vector3(0.05, 3.5, -2), tall ? 56 : 38, tall ? 0.25 : 0.29);
    this._plain();
  }

  /** Draw it with no ball in it. */
  _plain() {
    this.ball.visible = false;
    this.smear.visible = false;
    this.groundU.uBallOn.value = 0;
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  /** Set the camera down at the line. Draws the world once, out of focus, and keeps it. */
  startReplay(ball, atX = 0.5) {
    this.current = ball;
    const c = new THREE.Vector3(ball.contact[0], 0, -ball.contact[1]);
    const look = new THREE.Vector3(ball.look[0], 0, -ball.look[1]);
    const dist = this.portrait ? 1.72 : 1.5;
    // Stand on the outside of the line, a touch, so you look along it and across the gap.
    const across = new THREE.Vector3(0, 0, 0);
    if (ball.line === 'left') across.set(-1, 0, 0);
    else if (ball.line === 'right') across.set(1, 0, 0);
    else across.set(0, 0, 1);
    if (ball.kind === 'serve') across.multiplyScalar(-1);
    const pos = c.clone().addScaledVector(look, -dist).addScaledVector(across, 0.10);
    pos.y = this.portrait ? 0.29 : 0.25;
    const target = c.clone().addScaledVector(look, 0.1);
    target.y = 0.085;
    this.macroCam = { pos, target, fov: this.portrait ? 47 : 30, at: this.portrait ? 0.44 : 0.47, atX };
    this._aim(pos, target, this.macroCam.fov, this.macroCam.at, atX);
    this._freezeBackdrop();
    const sp = Math.max(8, ball.path.speedLand);
    this.replayHalf = 0.62 / sp; // seconds of flight on each side of the touch that fit on screen
  }

  _freezeBackdrop() {
    const r = this.renderer;
    const U = this.groundU;
    this.far.visible = true;
    this.quad.visible = false;
    this.ball.visible = false;
    this.smear.visible = false;
    U.uMacro.value = 0;
    U.uBallOn.value = 0;
    U.uBack.value = null;
    r.shadowMap.needsUpdate = true;
    r.setRenderTarget(this.rtA);
    r.clear();
    r.render(this.scene, this.camera);
    const h = this.rtA.height;
    const w = this.rtA.width;
    const step = h * 0.0042;
    for (let i = 0; i < 4; i += 1) {
      const s = step * (0.6 + i * 0.75);
      this.blurMat.uniforms.t.value = this.rtA.texture;
      this.blurMat.uniforms.d.value.set(s / w, 0);
      r.setRenderTarget(this.rtB);
      r.render(this.blurScene, this.blurCam);
      this.blurMat.uniforms.t.value = this.rtB.texture;
      this.blurMat.uniforms.d.value.set(0, s / h);
      r.setRenderTarget(this.rtA);
      r.render(this.blurScene, this.blurCam);
    }
    r.setRenderTarget(null);
    U.uBack.value = this.rtA.texture;
    this.setMacro(true);
  }

  /** One frame of the replay. `k` runs -1 (coming in) through 0 (touching) to 1 (gone). */
  replay(ball, k) {
    if (this.mode !== 'macro') this.setMacro(true);
    const mc = this.macroCam;
    this._aim(mc.pos, mc.target, mc.fov, mc.at, mc.atX);
    const t = ball.path.tBounce + k * this.replayHalf;
    const p = this.tmp;
    ballAt(ball.path, t, p);
    this._setBall(p, t, ball);
    // It gives, very slightly.
    const sq = Math.max(0, 1 - Math.abs(k) / 0.06) * 0.035;
    this.ball.scale.set(1 + sq * 0.4, 1 - sq, 1 + sq * 0.4);
    this.ball.position.y -= sq * BALL_R;
    this.groundU.uBall.value.copy(this.ball.position);
    this.groundU.uBallOn.value = 1;
    this.ball.visible = true;
    this.renderer.render(this.scene, this.camera);
  }

  /** The replay with the ball held somewhere: for the first screen. */
  hold(ball, height, turn = 0) {
    if (this.mode !== 'macro') this.setMacro(true);
    const mc = this.macroCam;
    this._aim(mc.pos, mc.target, mc.fov, mc.at, mc.atX);
    this._setBall([ball.contact[0], ball.contact[1], BALL_R + height], turn, null);
    this.groundU.uBallOn.value = 1;
    this.ball.visible = true;
    this.renderer.render(this.scene, this.camera);
  }

  /** Where a spot on the court lands on the page, in CSS pixels. */
  project(x, y, z = 0) {
    const v = new THREE.Vector3(x, z, -y).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.w, (-v.y * 0.5 + 0.5) * this.h];
  }
}
