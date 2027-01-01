// Leave it? — what you see from the kitchen line, and then what you couldn't see from there.
//
// The court itself is the office desk's (court.js). This adds your eyes, your paddle, and the
// view from behind your baseline with the whole flight hanging in the air.

import * as THREE from '/one-point/vendor/three.module.min.js';
import { Court } from './court.js';
import { ballAt, BALL_R, YOU_Y } from './balls.js';

const V = (p, out = new THREE.Vector3()) => out.set(p[0], p[2] ?? 0, -p[1]);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const turn = (from, to, k) => {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return from + d * k;
};

const FACE = 1.15; // from a Noun's hand to the middle of his paddle
const STROBE = 1 / 36; // seconds between the balls left hanging in the air

export class Kitchen extends Court {
  constructor(canvas, cast, opt = {}) {
    super(canvas, cast, opt);
    this.me = this.makeNoun(cast.me, '#dcef3c', true);
    this.me.visible = false;
    this.hand = this.makePaddle('#dcef3c');
    this.hand.scale.setScalar(0.74);
    this.hand.castShadow = false;
    this.far.add(this.hand);
    const N = 72;
    const g = new THREE.SphereGeometry(BALL_R * 1.3, 18, 12);
    this.hangFade = new THREE.InstancedBufferAttribute(new Float32Array(N), 1);
    g.setAttribute('aFade', this.hangFade);
    this.hang = new THREE.InstancedMesh(g, this.smear.material, N);
    this.hang.frustumCulled = false;
    this.hang.visible = false;
    this.hang.renderOrder = 3;
    this.scene.add(this.hang);
    this.N = N;
    // Two light poles stand where the side-on view is taken from.
    this.poles = [];
    this.far.traverse((o) => { if (o.isMesh && Math.abs(o.position.x + 21.6) < 0.1 && Math.abs(o.position.y - 10.7) < 0.1) this.poles.push(o); });
  }

  /** It's been on the fence the whole time. */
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
    x.font = '400 80px Caprasimo, Georgia, serif';
    x.fillText('Still climbing? Let it go.', 512, 158);
    this.signTex.needsUpdate = true;
  }

  ready(ball) {
    this.current = ball;
    this.setMacro(false);
    this.prevT = null;
    const [hx, hy, hz] = ball.hit;
    ball.pre = ball.kind === 'hands' ? 0.78 : ball.kind === 'mid' ? 0.98 : 1.25;
    ball.from = [ball.eye[0] + 0.8, YOU_Y + 0.4, 3.1];
    const i = hx < 0 ? 0 : 1;
    this.hitterIndex = i;
    const s = hx < 0 ? -1 : 1; // he stands on the middle side of the ball
    const h = this.them[i];
    h.position.set(hx - s * 1.85, 0, -(hy + 0.32));
    h.userData.side = s;
    h.userData.low = hz < 2.75;
    h.userData.big = ball.kind === 'hands' ? 0.62 : ball.kind === 'mid' ? 1 : 1.35;
    const o = this.them[1 - i];
    o.position.set(-s * 5.4, 0, -(ball.kind === 'drive' ? Math.max(8.4, hy - 2.5) : 8.3));
    o.userData.side = -s;
    o.userData.low = false;
    this.them.forEach((g) => {
      const arm = g.userData.arm;
      const low = g.userData.low;
      const at = g === h ? hz : 3.05;
      arm.position.set(g.userData.side * 1.75, low ? at + FACE : at - FACE, 0.62);
      g.rotation.set(0, 0, 0);
      g.userData.hop.position.set(0, 0, 0);
      g.userData.hop.rotation.set(0, 0, 0);
      g.userData.hop.scale.set(1, 1, 1);
    });
    this.partner.position.set(-5.2, 0, 8.4);
    this.partner.rotation.set(0, Math.PI, 0);
    this.partner.userData.hop.position.set(0, 0, 0);
    this.me.position.set(ball.eye[0], 0, 8.5);
    this.me.rotation.set(0, Math.PI, 0);
    this.bench.forEach((g) => { g.rotation.set(0, -Math.PI / 2, 0); });
    this.ours?.forEach((m) => { m.visible = false; });
    this.renderer.shadowMap.needsUpdate = true;
  }

  /** The shot you'd just played, on its way to them. */
  _before(ball, t, out) {
    const u = clamp01((t + ball.pre) / ball.pre);
    const [sx, sy, sz] = ball.from;
    const [hx, hy, hz] = ball.hit;
    if (ball.kind === 'drive') {
      // It lands in front of him and comes up into his swing.
      const b = 0.66;
      const by = hy - 5;
      const bx = lerp(sx, hx, (by - sy) / (hy - sy));
      if (u < b) {
        const k = u / b;
        out[0] = lerp(sx, bx, k); out[1] = lerp(sy, by, k); out[2] = lerp(sz, BALL_R, k) + 4 * 4.2 * k * (1 - k);
      } else {
        const k = (u - b) / (1 - b);
        out[0] = lerp(bx, hx, k); out[1] = lerp(by, hy, k); out[2] = lerp(BALL_R, hz, k) + 4 * 0.55 * k * (1 - k);
      }
      return out;
    }
    const lift = ball.kind === 'hands' ? 0.75 : 2.1;
    out[0] = lerp(sx, hx, u); out[1] = lerp(sy, hy, u); out[2] = lerp(sz, hz, u) + 4 * lift * u * (1 - u);
    return out;
  }

  /** Everybody across the net. */
  _them(ball, t) {
    this.them.forEach((g, i) => {
      const me = i === this.hitterIndex;
      const { arm, hop, side, low, big = 1 } = g.userData;
      const k = me ? t + 0.05 : t - 0.02;
      const j = Math.max(0, 1 - Math.abs(k) / 0.17);
      hop.position.y = me && low ? -0.22 * Math.sin(smooth(-0.4, -0.05, t) * Math.PI * 0.5) : Math.sin(j * Math.PI * 0.5) * (me ? 0.3 : 0.18);
      const sw = me ? smooth(-0.34, -0.09, t) - 1.75 * smooth(-0.09, 0.09, t) + 0.75 * smooth(0.25, 0.7, t) : 0;
      const way = low ? -1 : 1;
      arm.rotation.set(-0.95 * sw * big * way, 0.4 * sw * side, (low ? Math.PI : 0) - side * (0.12 + 0.4 * sw));
    });
    this.frameNo += 1;
    if (this.frameNo % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
  }

  _watch(p, stare = 0) {
    const eye = this.camera.position;
    this.bench.forEach((g) => {
      const b = Math.atan2(p[0] - g.position.x, -p[1] - g.position.z);
      const a = Math.atan2(eye.x - g.position.x, eye.z - g.position.z);
      g.rotation.y = lerp(-Math.PI / 2, lerp(b, a, stare), 0.62);
    });
  }

  /**
   * What you see. Their hit is t = 0. `lean` is you getting out of its way, `reach` is you not.
   */
  look(ball, t, { lean = 0, reach = 0, sway = 0, pose = false } = {}) {
    if (this.mode !== 'eyes') this.setMacro(false);
    const p = this.tmp;
    const met = ball.tYou - 0.042; // you meet it a little in front of you
    if (t < 0) this._before(ball, t, p);
    else ballAt(ball.path, reach > 0 ? Math.min(t, met) : t, p);
    if (reach > 0 && t > met) {
      // And back it goes.
      const d = (t - met) * 52;
      p[0] += -0.28 * d;
      p[1] += 0.95 * d;
      p[2] += 0.12 * d;
    }
    const away = -Math.sign(ball.contact[0] - ball.eye[0] || 1);
    const eye = new THREE.Vector3(
      ball.eye[0] + away * lean * 1.15 + sway * 0.03,
      ball.eye[2] - Math.abs(lean) * 0.55 + sway * 0.012,
      -ball.eye[1],
    );
    const at = new THREE.Vector3(ball.hit[0], 3.5, -ball.hit[1]);
    const bv = V(p);
    const [y0, p0] = this._angles(eye, at);
    const [y1, p1] = this._angles(eye, bv);
    const s = smooth(0, Math.max(0.12, ball.stop), t);
    const tall = this.portrait;
    let yaw = turn(y0, y1, t < 0 ? 0.14 : lerp(0.14, tall ? 0.72 : 0.42, s));
    let pit = lerp(p0, Math.max(-0.62, Math.min(0.45, p1)), Math.max(0.62 * reach, t < 0 ? 0.1 : lerp(0.1, tall ? 0.3 : 0.46, s)));
    if (pose) {
      // The first screen: all of him, and the ball, with room for the name.
      const [ya] = this._angles(eye, new THREE.Vector3(this.them[this.hitterIndex].position.x, 3, -ball.hit[1]));
      yaw = turn(ya, y1, 0.56);
      pit = lerp(p0, p1, 0.3);
    }
    const target = eye.clone().add(new THREE.Vector3(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), -Math.cos(yaw) * Math.cos(pit)));
    this._aim(eye, target, tall ? 62 : 46, tall ? 0.36 : pose ? 0.5 : 0.42, pose && !tall ? 0.7 : 0.5);

    this.me.visible = false;
    this.partner.visible = false;
    this._them(ball, t);
    this._watch(p);

    // Your paddle, up in front of you where it should be.
    const hold = new THREE.Vector3(tall ? 0.62 : 1.2, tall ? -1.86 : -1.5, tall ? -3.1 : -3.0).applyAxisAngle(new THREE.Vector3(0, 1, 0), -yaw * 0.8);
    const h = eye.clone().add(hold);
    const rot = new THREE.Euler(-0.3, -yaw * 0.8 + 0.1, 0.42);
    if (reach > 0) {
      const q = [0, 0, 0];
      ballAt(ball.path, met, q);
      const c = V(q).add(new THREE.Vector3(0.14, -0.42, 0.12 + 0.5 * (1 - reach)));
      h.lerp(c, reach);
      rot.x = lerp(rot.x, 0.1, reach) - 0.5 * smooth(met, met + 0.08, t);
      rot.z = lerp(rot.z, 0.24, reach);
    }
    h.y -= lean * 1.6;
    this.hand.visible = true;
    this.hand.position.copy(h);
    this.hand.rotation.copy(rot);

    this._spin(p, t, ball);
    this._streak(ball, t);
    this.hang.visible = false;
    this.ball.visible = true;
    this.groundU.uBallOn.value = 1;
    this.fences.forEach((f) => { f.visible = true; });
    this.poles.forEach((o) => { o.visible = true; });
    this.them[1 - this.hitterIndex].visible = !pose;
    this.renderer.render(this.scene, this.camera);
  }

  _spin(p, t, ball) {
    V(p, this.ball.position);
    this.groundU.uBall.value.copy(this.ball.position);
    this.ball.quaternion.setFromAxisAngle(new THREE.Vector3(-ball.path.uy, 0, -ball.path.ux).normalize(), -44 * t + 0.6);
    this.ball.scale.set(1, 1, 1);
  }

  /** The smear a fast ball leaves on an eye. It's also the only thing left to go on once it stops. */
  _streak(ball, t) {
    const p = [0, 0, 0];
    const q = [0, 0, 0];
    const put = (ti, out) => (ti < 0 ? this._before(ball, ti, out) : ballAt(ball.path, ti, out));
    put(t, p);
    const span = t > 0 ? Math.min(0.036, t) : 0.02;
    put(t - span, q);
    const len = Math.max(0.05, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
    const cover = Math.max(1, (this.K * BALL_R * 2) / len);
    const want = Math.min(0.42, 0.12 + (0.30 * BALL_R * 2) / len);
    const each = 1 - (1 - want) ** (1 / cover);
    const m = new THREE.Matrix4();
    for (let i = 0; i < this.K; i += 1) {
      const f = (i + 1) / this.K;
      put(t - span * f, q);
      m.makeTranslation(q[0], q[2], -q[1]);
      this.smear.setMatrixAt(i, m);
      this.fade.setX(i, each * (1 - f * f));
    }
    this.smear.instanceMatrix.needsUpdate = true;
    this.fade.needsUpdate = true;
    this.smear.visible = true;
  }

  /** From behind your baseline: the whole flight, hanging there. `ghost` is a ball you'd already hit. */
  reveal(ball, t, { ghost = false, settle = 0 } = {}) {
    if (this.mode !== 'eyes') this.setMacro(false);
    const p = this.tmp;
    ballAt(ball.path, Math.max(0, t), p);
    const [lx, ly] = ball.contact;
    const mx = ball.eye[0];
    const tall = this.portrait;
    const L = new THREE.Vector3(lx, 0, -ly);
    let eye;
    let target;
    if (tall) {
      const s = Math.sign(lx - mx) || 1;
      const back = 13.5 - settle * 0.7;
      eye = new THREE.Vector3(lx + s * 3.1, 5.1, -ly + back);
      target = new THREE.Vector3(lerp(lx, mx, 0.34), 0.6, -ly - 1.5);
      this._aim(eye, target, 57, 0.43);
    } else {
      // Side on, so you can see where the top of it was.
      const end = Math.max(-ly, 22);
      const mid = (-3 + end) / 2;
      const wide = this.w / this.h;
      const need = (end + 9) / 2; // half of what has to fit: the net, you, the baseline and the ball
      const fov = 40;
      const D = Math.max(20, need / (Math.tan((fov * Math.PI) / 360) * wide));
      eye = new THREE.Vector3(mx - D + settle * 0.6, 6.4, mid + 2.2);
      target = new THREE.Vector3(mx, 2.4, mid);
      this._aim(eye, target, fov, 0.31);
    }
    this.hand.visible = false;
    this.smear.visible = false;
    this._them(ball, Math.max(t, 0.5));

    // You, turning round to watch where it comes down.
    const me = this.me;
    me.visible = true;
    const { hop, arm } = me.userData;
    const past = smooth(ball.tYou - 0.05, ball.tYou + 0.34, t);
    const toL = Math.atan2(lx - mx, -ly - me.position.z);
    const toCam = Math.atan2(eye.x - mx, eye.z - me.position.z);
    me.rotation.y = turn(Math.PI, lerp(toL, toCam, 0.45), past);
    if (ghost) {
      hop.rotation.z = 0;
      arm.position.set(1.75, Math.max(0.5, ball.zYou - FACE), 0.62);
      arm.rotation.set(-0.5 * (1 - past), 0, 0.1);
    } else {
      const lean = smooth(ball.tYou - 0.16, ball.tYou, t) * (1 - smooth(ball.tYou + 0.1, ball.tYou + 0.5, t));
      hop.rotation.z = Math.sign(ball.contact[0] - mx || 1) * 0.2 * lean;
      arm.position.set(1.75, 1.7, 0.62);
      arm.rotation.set(0, 0, -0.9 * lean - 0.1);
    }
    this.partner.visible = tall;
    this.partner.rotation.y = turn(Math.PI, Math.atan2(lx - this.partner.position.x, -ly - this.partner.position.z), past * 0.8);
    this._watch(p);

    // Each ball it left behind.
    const m = new THREE.Matrix4();
    const q = [0, 0, 0];
    const tb = ball.path.tBounce;
    for (let i = 0; i < this.N; i += 1) {
      const ti = i * STROBE;
      const on = ti <= Math.min(t, tb) + 1e-6;
      ballAt(ball.path, ti, q);
      m.makeTranslation(q[0], q[2], -q[1]);
      this.hang.setMatrixAt(i, m);
      this.hangFade.setX(i, on ? (ghost && ti > ball.tYou ? 0.36 : 0.92) : 0);
    }
    this.hang.instanceMatrix.needsUpdate = true;
    this.hangFade.needsUpdate = true;
    this.hang.visible = true;

    this._spin(p, t, ball);
    this.ball.visible = !ghost || t < ball.tYou;
    this.groundU.uBallOn.value = this.ball.visible ? 1 : 0;
    // The fence behind you comes down while you're standing on the other side of it.
    this.fences.forEach((f, i) => { f.visible = tall ? i !== 2 : i !== 3; });
    this.poles.forEach((o) => { o.visible = tall; });
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
    return { L, eye };
  }

  goodGame(t = 0) {
    this.me.visible = false;
    this.hand.visible = false;
    this.hang.visible = false;
    this.fences.forEach((f) => { f.visible = true; });
    this.poles.forEach((o) => { o.visible = true; });
    this.them.forEach((g) => { g.visible = true; g.userData.hop.rotation.set(0, 0, 0); });
    super.goodGame(t);
  }
}
