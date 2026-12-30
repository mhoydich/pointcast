// Third shot 2: the first game's court, with a camera that walks up with you, some wind, and somebody watching from a chair.
//
// Meters (x toward the other side, y to your left, z up) become feet on screen: X = -y, Y = z, Z = -x.

import * as THREE from '../vendor/three.module.min.js';
import { Court, nounGeometry } from '../court.js';
import { BALL_R, KITCHEN_X, COURT_HALF_W, BOUNCE_RETAIN_XY, BOUNCE_RESTITUTION_Z, tapeHeight, camYawDegFor, clamp } from './flight.js';

const FT = 1 / 0.3048;
const KIT = KITCHEN_X * FT;
const HALF = COURT_HALF_W * FT;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const at = (x, y, z, out = new THREE.Vector3()) => out.set(-y * FT, z * FT, -x * FT);

// The pickle, 32 squares by 32, in a rust sweatshirt and red glasses. CC0, from the Nouns traits.
const PICKLE = {
  a: '#068940', b: '#8dd122', c: '#0b5027', d: '#f3322c', e: '#ffffff', f: '#000000', g: '#c54e38', h: '#d7d3cd',
  rows: `...|.........aaaa|.......aaaaaaaa|......aaabaaaaaa|......aaacaaabaa|.....aabaaaaaacaa|.....aacaaabaaaaaaa|.....aaaaaacaaaabcaaaaa|.....abaaaaaaaaaaaaaaaaaa|.....acaaaddddddaddddddaaa|.....aaaaadeeffdadeeffdaaa|.....aaddddeeffdddeeffdaaaa|......adaadeeffdadeeffdaaaa|......adaadeeffdadeeffdaaba|......aabaddddddaddddddaaca|.......acaaaaaaaaaaaaaaaaaa|.......aaaaaaaaaaafbbcaaaa|........aaabcabaaaaccaaaaa|..........aaaaacaaaaaaaaa|.........gggaaaaaaaaaaa|.........ggggggegeggggg|.........ggggggegeggggg|.........ggggggegeggggg|.........gg.gggeghggggg|.........gg.gggeggggggg|.........gg.ggghggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg|.........gg.ggggggggggg`,
};
function pickleGrid() {
  const rows = PICKLE.rows.split('|');
  return Array.from({ length: 32 }, (_, r) => Array.from({ length: 32 }, (_, k) => { const c = (rows[r - (32 - rows.length)] || '')[k]; return c && c !== '.' ? PICKLE[c] : null; }));
}

/** The ball coming back: off their paddle, over the net, one bounce by your feet, and up to where you hit it. */
export function comingBack(from, to) {
  const DT = 1 / 240;
  const reach = Math.hypot(to.x - from.x, to.y - from.y);
  const ux = (to.x - from.x) / reach;
  const uy = (to.y - from.y) / reach;
  const land = { x: to.x - ux * 0.62, y: to.y - uy * 0.62 };
  const far = Math.hypot(land.x - from.x, land.y - from.y);
  const g = 9.81;
  let T = 0.78;
  let vz = 0;
  // Take as long as it needs to clear the tape by a hand.
  for (; T < 1.3; T += 0.02) {
    vz = (BALL_R - from.z + 0.5 * g * T * T) / T;
    const tn = T * clamp((0 - from.x) / (land.x - from.x), 0, 1);
    const yn = from.y + (land.y - from.y) * (tn / T);
    if (from.z + vz * tn - 0.5 * g * tn * tn >= tapeHeight(yn) + 0.17) break;
  }
  const v = far / T;
  const a = [];
  for (let t = 0; t < T; t += DT) a.push(from.x + ux * v * t, from.y + uy * v * t, Math.max(BALL_R, from.z + vz * t - 0.5 * g * t * t));
  a.push(land.x, land.y, BALL_R);
  const up = Math.abs(vz - g * T) * BOUNCE_RESTITUTION_Z;
  const out = v * BOUNCE_RETAIN_XY;
  // Up off the bounce, easing into the spot you hit it from.
  const H = clamp(0.62 / Math.max(1.5, out) * 1.35, 0.16, 0.36);
  const b = [];
  for (let t = 0; t < H; t += DT) { const k = t / H; const s = 1 - (1 - k) * (1 - k); b.push(lerp(land.x, to.x, s), lerp(land.y, to.y, s), Math.max(BALL_R, lerp(BALL_R + Math.min(up * t, 0.9) * (1 - k), to.z, k * k * (3 - 2 * k)))); }
  b.push(to.x, to.y, to.z);
  return {
    start: { ...from }, ux, uy, spin: 26, result: 'back', attacker: null, attackCross: null, bounce: null, contact: null,
    tNet: null, tAttack: null, tBounce: T, tSecondBounce: null, tEvent: T, tEnd: T + H, aimDeg: 0,
    legs: [{ t0: 0, t1: T, dt: DT, samples: Float32Array.from(a) }, { t0: T, t1: T + H, dt: DT, samples: Float32Array.from(b) }],
  };
}

export class Walk extends Court {
  constructor(canvas, cast, opts = {}) {
    super(canvas, cast, opts);
    this.breeze = null;
    this._watching();
    this._leaves();
  }

  /** Where the camera goes for a ball at `start`. The same idea as the first game, brought in as you walk up. */
  _frame(start) {
    const near = clamp((start.x + 6) / 3.5, 0, 1); // 0 at the baseline, 1 at the kitchen
    const kx = KITCHEN_X * 0.5;
    const yaw = (camYawDegFor(start) * Math.PI) / 180;
    const back = lerp(2.8, 2.65, near);
    const height = (this.portrait ? 2.4 : 2.15) - near * 0.25;
    const pos = at(start.x - back * Math.cos(yaw), start.y - back * Math.sin(yaw), height);
    const target = at(kx, 0, tapeHeight(0) - near * 0.12);
    const fwd = target.clone().sub(pos).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    let need = 0;
    for (const side of [1, -1]) {
      const rel = at(KITCHEN_X, COURT_HALF_W * side, 0).sub(pos);
      need = Math.max(need, Math.abs(rel.dot(right)) / Math.max(0.1, rel.dot(fwd)));
    }
    const margin = Math.min(38, this.w * 0.12);
    const usable = Math.max(0.5, (this.w * 0.5 - margin) / (this.w * 0.5));
    const fov = clamp((Math.atan(need / usable / (this.w / this.h)) * 360) / Math.PI, this.portrait ? 58 : 54, 78 + near * 4);
    return { pos, target, fov, at: this.portrait ? 0.41 - near * 0.02 : 0.35, yaw };
  }

  _use(f) {
    this.camYawRad = f.yaw;
    this.camYawDeg = (f.yaw * 180) / Math.PI;
    this.camFwdH = new THREE.Vector3(-Math.sin(f.yaw), 0, -Math.cos(f.yaw)).normalize();
    this.camRightH = new THREE.Vector3(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).normalize();
    this.camPos.copy(f.pos);
    this.camTarget.copy(f.target);
    this.camFov = f.fov;
    this.camAt = f.at;
    this._applyCamera();
  }

  frameBall(start) {
    this.lastStart = start;
    this._use(this._frame(start));
  }

  /** Part of the way from one place to the next. */
  walk(a, b, u) {
    const A = this._frame(a);
    const B = this._frame(b);
    const k = ease(0, 1, u);
    const bob = this.still ? 0 : Math.sin(u * Math.PI * 5) * 0.09 * Math.sin(u * Math.PI);
    const pos = A.pos.lerp(B.pos, k);
    pos.y += bob;
    this.lastStart = b;
    this._use({ pos, target: A.target.lerp(B.target, k), fov: lerp(A.fov, B.fov, k), at: lerp(A.at, B.at, k), yaw: lerp(A.yaw, B.yaw, k) });
  }

  /** Behind the far baseline, in a folding chair, for as long as anybody can remember. */
  _watching() {
    const g = new THREE.Group();
    const alu = new THREE.MeshLambertMaterial({ color: '#d5dbde' });
    const web = [new THREE.MeshLambertMaterial({ color: '#f2ede2' }), new THREE.MeshLambertMaterial({ color: '#3b7a75' })];
    const green = new THREE.MeshLambertMaterial({ color: '#068940' });
    const white = new THREE.MeshLambertMaterial({ color: '#fbfcf8' });
    const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
    for (let i = 0; i < 6; i += 1) { box(0.62, 0.12, 2.3, -1.55 + i * 0.62, 1.62, 0, web[i % 2]); box(0.62, 2.5, 0.12, -1.55 + i * 0.62, 3.0, -1.2, web[i % 2]); }
    for (const s of [-1, 1]) { box(0.16, 4.5, 0.16, s * 2.0, 2.25, -1.2, alu); box(0.16, 2.6, 0.16, s * 2.0, 1.3, 1.1, alu); box(0.24, 0.14, 2.5, s * 2.0, 2.65, -0.05, alu); }
    const him = new THREE.Group();
    const body = new THREE.Mesh(nounGeometry(pickleGrid(), 0.142, 0.4), new THREE.MeshLambertMaterial({ vertexColors: true }));
    body.castShadow = true;
    body.position.set(0, 1.66, -0.55);
    him.add(body);
    for (const s of [-0.55, 0.55]) {
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 1.5), green); thigh.position.set(s, 1.9, 0.45);
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 0.42), green); shin.position.set(s, 1.1, 1.15);
      const sock = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.6, 0.46), white); sock.position.set(s, 0.5, 1.15);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.92), white); shoe.position.set(s, 0.14, 1.35);
      him.add(thigh, shin, sock, shoe);
    }
    g.add(him);
    g.position.set(0.9, 0, -33.6);
    g.rotation.y = 0;
    this.scene.add(g);
    this.pickle = him;
    this.hop = 0;
  }

  /** He doesn't get up for much. */
  cheer() { this.hop = this.still ? 0 : 1; }

  /** Leaves, so you can see which way the wind's going. */
  _leaves() {
    const N = 16;
    const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    this.leaves = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.22), mat, N);
    this.leafAt = Array.from({ length: N }, (_, i) => ({ x: ((i * 7.3) % 24) - 12, z: -2 - ((i * 5.7) % 20), y: 0.25 + ((i * 1.7) % 3.2), a: i * 1.9 }));
    const c = new THREE.Color();
    for (let i = 0; i < N; i += 1) this.leaves.setColorAt(i, c.set(['#e0a32c', '#c65a2a', '#8f9a3a', '#d9812f'][i % 4]));
    this.leaves.visible = false;
    this.leaves.frustumCulled = false;
    this.scene.add(this.leaves);
  }

  setBreeze(wind) {
    this.breeze = wind;
    this.leaves.visible = Boolean(wind);
  }

  _air(dt) {
    if (this.hop > 0) { this.hop = Math.max(0, this.hop - dt * 0.9); const k = 1 - this.hop; this.pickle.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.9 * (1 - k); }
    if (!this.breeze) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const vx = -this.breeze.y * FT * 0.9;
    const vz = -this.breeze.x * FT * 1.5;
    this.leafAt.forEach((l, i) => {
      if (!this.still) {
        l.a += dt * (2.2 + (i % 3));
        l.x += (vx + Math.sin(l.a) * 0.5) * dt;
        l.z += (vz + Math.cos(l.a * 0.7) * 0.4) * dt;
        l.y = 0.3 + Math.abs(Math.sin(l.a * 0.6 + i)) * 2.2;
        if (l.x > 13) l.x -= 26; if (l.x < -13) l.x += 26;
        if (l.z > 1) l.z -= 24; if (l.z < -23) l.z += 24;
      }
      m.compose(new THREE.Vector3(l.x, l.y, l.z), q.setFromEuler(e.set(l.a, l.a * 0.7, 0)), new THREE.Vector3(1, 1, 1));
      this.leaves.setMatrixAt(i, m);
    });
    this.leaves.instanceMatrix.needsUpdate = true;
  }

  renderReady(o) { this._air(o.dt || 1 / 60); super.renderReady(o); }
  renderFlight(o) { this._air(o.dt || 1 / 60); super.renderFlight(o); }

  /** While the ball's on its way back, whoever's closest has just scooped it up, and the other one's hoping. */
  animateOpponents(flight, t, idleTime = 0) {
    if (flight.result !== 'back') { super.animateOpponents(flight, t, idleTime); return; }
    const bx = -flight.start.y * FT;
    const who = bx <= 0 ? 'left' : 'right';
    for (const [side, noun] of [['left', this.leftNoun], ['right', this.rightNoun]]) {
      const home = noun.userData.homeX;
      const mine = side === who;
      const hs = noun.userData.handSide;
      const reach = mine ? clamp(bx - hs * 1.3, -HALF + 0.4, HALF - 0.4) : lerp(home, bx * 0.35 + home * 0.65, 0.5);
      const go = ease(0.25, 1.1, t);
      const lift = ease(0, 0.24, t);
      noun.userData.arm.rotation.order = 'XYZ';
      this._poseOpponent(noun, {
        x: lerp(reach, home, go),
        z: lerp(mine ? Math.min(-(KIT + 0.3), -flight.start.x * FT + -0.9) : -(KIT + 0.72), -(KIT + 0.72), go),
        crouch: mine ? lerp(0.85, 0.24, ease(0.1, 0.6, t)) : 0.24,
        lean: mine ? 0.35 * (1 - lift) : 0.04,
        armPitch: mine ? lerp(1.0, -0.55, lift) + 0.7 * go : 0.18,
        armRoll: (side === 'left' ? -1 : 1) * 0.22,
      });
    }
  }
}
