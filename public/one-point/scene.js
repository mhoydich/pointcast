// One point: the rally, played out on the same court as In or out?
//
// point.json: x in [-10, +10] (left to right), y in [-22, +22] (near to far), z up, all in feet.
// Three.js:   X = x, Y = z, Z = -y.
//
// The court, the net, the light, the ball and the Nouns all come from ../in-or-out/court.js.
// This file adds the four players, their footwork and swings, the trail, and the cameras.

import * as THREE from './vendor/three.module.min.js';
import { Court } from '../in-or-out/court.js';
import { BALL_R } from '../in-or-out/balls.js';
import { evaluateBall, evaluateShotBall, evaluateFeet, getShotIndexAtTime } from './trajectory.js';

const V = (p, out = new THREE.Vector3()) => out.set(p[0], p[2] ?? 0, -p[1]);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// A real ball is under three inches across. From behind the baseline you'd never find it,
// so it's drawn bigger there, and closer to life when you ride along behind it.
const SHOWN = { baseline: 0.235, above: 0.34, ball: 0.17 };
const PADDLES = ['#d9482b', '#f0b429', '#f4efe2', '#8a5bb0'];
const FACE = 0.81; // from the bottom of a paddle's handle to the middle of its face, as drawn

export class CourtScene3D extends Court {
  constructor(container, point, options = {}) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    container.appendChild(canvas);
    super(canvas, { point }, { small: Math.min(window.innerWidth, window.innerHeight) < 700, still: Boolean(options.reducedMotion) });
    this.container = container;
    this.point = point;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.onViewChange = typeof options.onViewChange === 'function' ? options.onViewChange : null;
    this.viewMode = 'baseline';
    this.orbit = { yaw: 0.11, pitch: 0.4, distance: 42, target: new THREE.Vector3(0, 1, -0.5) };
    this.userOrbiting = false;
    this.camPosCur = new THREE.Vector3();
    this.camTargetCur = new THREE.Vector3();
    this.camInitialized = false;
    this.overrideCamera = null;
    // The part of the screen with nothing written over it, as fractions of the height.
    this.band = { top: 0, bottom: 1 };
    this.lens = null;
    this.setLight(0.3);
    const face = new FontFace('Caprasimo', 'url(../in-or-out/fonts/caprasimo-latin-400-normal.woff2)');
    face.load().then((f) => { document.fonts.add(f); this._drawSign(); }).catch(() => {});
    this._marks();
    this._ribbon();
    this._bindPointerOrbit();
    this.resize();
  }

  /** Called while the court is being built: the four in the rally, and three on the bench. */
  _nouns() {
    const { point } = this.cast;
    const get = (day) => window.OfficeNoun.forDay(day);
    this.PX = 0.148;
    this.players = new Map();
    point.players.forEach((p, i) => {
      const noun = get(p.noun_day);
      const group = this.makeNoun(noun, null, true);
      const paddle = this.makePaddle(PADDLES[i % PADDLES.length]);
      this.far.add(paddle);
      const top = noun.grid.findIndex((row) => row.some(Boolean));
      const tag = this._tag(p.name);
      tag.position.y = (32 - top) * this.PX + 0.75;
      group.add(tag);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.25, 1.42, 40),
        new THREE.MeshBasicMaterial({ color: '#dcef3c', transparent: true, opacity: 0, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      group.add(ring);
      const mine = point.shots.filter((s) => s.hitter === p.id);
      this.players.set(p.id, { player: p, group, paddle, tag, ring, mine, near: p.side === 'near' });
    });
    this.bench = this.makeBench([25, 23, 27].map(get));
  }

  _tag(text) {
    const c = document.createElement('canvas');
    c.width = 384; c.height = 96;
    const x = c.getContext('2d');
    x.font = '700 52px "Libre Caslon Text", Georgia, serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    x.strokeStyle = 'rgba(14,33,53,0.82)';
    x.lineWidth = 13;
    x.strokeText(text, 192, 48);
    x.fillStyle = '#fdf6e6';
    x.fillText(text, 192, 48);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, sizeAttenuation: false }));
    s.scale.set(0.168, 0.042, 1);
    s.renderOrder = 9;
    return s;
  }

  /** Chalk where each ball came down, and a ring where the last one caught the tape. */
  _marks() {
    this.bounceRings = [];
    this.point.shots.forEach((shot, idx) => {
      if (!shot.bounce) return;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.36, 28),
        new THREE.MeshBasicMaterial({ color: shot.turning_point ? '#ff8c6e' : '#fdf6e6', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(shot.bounce.pos[0], 0.02, -shot.bounce.pos[1]);
      this.scene.add(ring);
      this.bounceRings.push({ ring, tBounce: shot.bounce.t, shotIndex: idx });
    });
    const clip = this.point.shots.find((s) => s.net_hit);
    this.netClip = clip ? clip.net_hit : null;
    this.netClipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.2, 0.34, 28),
      new THREE.MeshBasicMaterial({ color: '#ff8c6e', side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false })
    );
    if (this.netClip) this.netClipRing.position.set(this.netClip.pos[0], this.netClip.pos[2], 0.12);
    this.scene.add(this.netClipRing);

    const line = (color, opacity) => {
      const l = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      l.frustumCulled = false;
      this.scene.add(l);
      return l;
    };
    this.heightDropLine = line('#fdf6e6', 0.6);
    this.heightErrBar = line('#ff8c6e', 0.95);
  }

  _ribbon() {
    const N = 84;
    this.ribbonSamples = N;
    const idx = [];
    for (let i = 0; i < N - 1; i += 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(N * 6), 3));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(N * 2), 1));
    g.setIndex(idx);
    this.trail = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `attribute vec3 aColor; attribute float aAlpha; varying vec3 vC; varying float vA;
        void main() { vC = aColor; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: 'varying vec3 vC; varying float vA; void main() { if (vA <= 0.005) discard; gl_FragColor = vec4(vC, vA); }',
    }));
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 3;
    this.scene.add(this.trail);
  }

  _drawRibbon(t) {
    const N = this.ribbonSamples;
    const span = 2.2;
    const { position, aColor, aAlpha } = this.trail.geometry.attributes;
    const cam = this.camera.position;
    const wide = { baseline: 0.13, above: 0.2, ball: 0.07 }[this.viewMode] ?? 0.13;
    const lift = SHOWN[this.viewMode] ?? 0.2;
    const turnAt = (this.point.shots.find((s) => s.turning_point) || { t_hit: Infinity }).t_hit;
    const pts = [];
    for (let i = 0; i < N; i += 1) {
      const ts = Math.max(0, t - (i / (N - 1)) * span);
      const p = evaluateShotBall(this.point, getShotIndexAtTime(this.point, ts), ts);
      pts.push(V([p[0], p[1], Math.max(lift, p[2])]));
    }
    const tan = new THREE.Vector3();
    const to = new THREE.Vector3();
    const side = new THREE.Vector3();
    for (let i = 0; i < N; i += 1) {
      const u = i / (N - 1);
      tan.subVectors(pts[Math.max(0, i - 1)], pts[Math.min(N - 1, i + 1)]);
      if (tan.lengthSq() < 1e-6) tan.set(0, 0, -1);
      to.subVectors(cam, pts[i]).normalize();
      side.crossVectors(tan.normalize(), to);
      if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
      side.normalize().multiplyScalar(wide * (0.15 + 0.85 * (1 - u) ** 0.8));
      const p = pts[i];
      position.setXYZ(i * 2, p.x - side.x, p.y - side.y, p.z - side.z);
      position.setXYZ(i * 2 + 1, p.x + side.x, p.y + side.y, p.z + side.z);
      const ts = t - u * span;
      const hot = ts >= turnAt;
      const a = ts >= 0 ? (1 - u) ** 1.7 * (hot ? 0.95 : 0.72) : 0;
      for (const k of [0, 1]) {
        aColor.setXYZ(i * 2 + k, hot ? 1 : 0.93, hot ? 0.5 : 0.97, hot ? 0.36 : 0.52);
        aAlpha.setX(i * 2 + k, a);
      }
    }
    position.needsUpdate = true;
    aColor.needsUpdate = true;
    aAlpha.needsUpdate = true;
  }

  /** Where everybody's feet are, which way they're turned, and what their paddles are doing. */
  _movePlayers(t, ball, hide = null) {
    const feet = evaluateFeet(this.point, t);
    const before = evaluateFeet(this.point, Math.max(0, t - 0.07));
    const active = this.point.shots[getShotIndexAtTime(this.point, t)];
    const flat = this.viewMode === 'above' && !this.overrideCamera;
    const turned = flat && this._turned();
    for (const [id, e] of this.players) {
      const f = feet[id];
      if (!f) continue;
      const g = e.group;
      const hop = g.userData.hop;
      if (hide) {
        // Standing in, the same few seconds come round again, so let everybody drift back to their marks.
        const soft = (this.soft ||= {})[id] ||= [f[0], f[1]];
        soft[0] += (f[0] - soft[0]) * 0.16;
        soft[1] += (f[1] - soft[1]) * 0.16;
        f[0] = soft[0];
        f[1] = soft[1];
      }
      g.visible = id !== hide;
      const vx = hide ? 0 : (f[0] - before[id][0]) / 0.07;
      const vy = hide ? 0 : (f[1] - before[id][1]) / 0.07;
      const speed = Math.hypot(vx, vy);
      g.position.set(f[0], 0, -f[1]);

      // The swing: out to exactly where the ball was met, through it, and back.
      let shot = null;
      let near = Infinity;
      for (const s of e.mine) {
        const d = Math.abs(t - s.t_hit);
        if (d < near) { near = d; shot = s; }
      }
      const right = e.near ? 1 : -1;
      const toNet = e.near ? 1 : -1;
      // Your own paddle, when you're standing in, is up in front of you where you can see it.
      const rest = id === hide ? [f[0] - 0.1, f[1] - 1.7, 3.15] : [f[0] + right * 1.9, f[1] + toNet * 0.9, 3.05];
      let P = rest;
      let w = 0;
      if (shot) {
        const dt = t - shot.t_hit;
        w = smooth(-0.36, -0.02, dt) * (1 - smooth(0.08, 0.5, dt));
        const h = shot.hit_pos;
        const go = smooth(-0.02, 0.2, dt) * 1.1;
        const aim = shot.bounce ? shot.bounce.pos : [0, -h[1], 0];
        const L = Math.hypot(aim[0] - h[0], aim[1] - h[1]) || 1;
        const back = -0.8 * smooth(-0.4, -0.18, dt) * (1 - smooth(-0.16, 0, dt));
        const reach = go + back;
        P = [
          lerp(rest[0], h[0] + ((aim[0] - h[0]) / L) * reach, w),
          lerp(rest[1], h[1] + ((aim[1] - h[1]) / L) * reach, w),
          lerp(rest[2], h[2] + go * 0.5, w),
        ];
      }
      const hand = id === hide ? [f[0] - 0.5, 1.9] : [f[0] + right * 0.75, 2.5];
      const spin = -Math.atan2(P[0] - hand[0], Math.max(-2.2, P[2] - hand[1]) || 0.001);
      e.paddle.rotation.set(flat ? -1.18 : 0.12, 0, spin);
      const up = new THREE.Vector3(0, FACE, 0).applyEuler(e.paddle.rotation);
      e.paddle.position.set(P[0] - up.x, P[2] - up.y, -P[1] - up.z);

      const hitBob = shot ? Math.max(0, 1 - Math.abs(t - shot.t_hit) / 0.16) : 0;
      hop.position.y = Math.abs(Math.sin(t * 10.5)) * Math.min(0.34, speed * 0.035) + (flat ? 0.4 : 0);
      hop.scale.set(1 + hitBob * 0.05, 1 - hitBob * 0.07, 1);
      if (flat) {
        if (turned) {
          hop.rotation.set(0, Math.PI / 2, 0);
          hop.rotateX(-1.18);
        } else hop.rotation.set(-1.18, 0, 0);
        g.rotation.y = 0;
      } else {
        hop.rotation.set(0, 0, clamp(-vx * 0.022, -0.16, 0.16));
        const dx = ball.x - f[0];
        const dz = Math.abs(ball.z + f[1]) + 5;
        const yaw = clamp(Math.atan2(dx, dz), -0.5, 0.5);
        g.rotation.y = e.near ? -yaw : yaw;
      }
      e.tag.visible = !flat && !this.hideTags && g.position.distanceTo(this.camera.position) > 9;
      e.ring.material.opacity = active && active.hitter === id && !flat && !hide ? 0.75 * (1 - smooth(0.25, 0.8, t - active.t_hit)) : 0;
    }
    this.bench.forEach((g) => {
      const a = Math.atan2(ball.x - g.position.x, ball.z - g.position.z);
      g.rotation.y = lerp(-Math.PI / 2, a, 0.7);
    });
  }

  _bindPointerOrbit() {
    const dom = this.renderer.domElement;
    const pointers = new Map();
    let pinch = null;
    const free = () => {
      if (this.viewMode !== 'baseline') {
        this.viewMode = 'baseline';
        this.onViewChange?.('baseline');
      }
    };
    dom.addEventListener('pointerdown', (e) => {
      dom.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) this.userOrbiting = true;
      if (pointers.size === 2) {
        const p = [...pointers.values()];
        pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      }
    });
    dom.addEventListener('pointermove', (e) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        if (Math.abs(dx) + Math.abs(dy) > 0) free();
        this.orbit.yaw -= dx * 0.0065;
        this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.0055, 0.05, 1.48);
      } else if (pointers.size === 2) {
        const p = [...pointers.values()];
        const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        if (pinch != null && Math.abs(d - pinch) > 0.5) {
          free();
          this.orbit.distance = clamp(this.orbit.distance * (pinch / Math.max(10, d)), 14, 66);
        }
        pinch = d;
      }
    });
    const release = (e) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 0) this.userOrbiting = false;
    };
    dom.addEventListener('pointerup', release);
    dom.addEventListener('pointercancel', release);
    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      free();
      this.orbit.distance = clamp(this.orbit.distance * (1 + e.deltaY * 0.0009), 14, 66);
    }, { passive: false });
  }

  /** Where you start: behind one baseline. Look down on it more when there's not much width to spread it over. */
  _home() {
    const b = this._band();
    return { yaw: 0.1, pitch: clamp(0.56 - 0.12 * (b.w / b.h), 0.33, 0.47), distance: 46 };
  }

  resetOrbit() {
    Object.assign(this.orbit, this._home());
    this.orbit.target.set(0, 1, 0);
  }

  setBand(top, bottom) {
    this.band = { top, bottom: Math.max(top + 0.2, bottom) };
    this.resize();
  }

  _band() {
    const h = this.h || 1;
    return { w: this.w || 1, h: (this.band.bottom - this.band.top) * h, mid: ((this.band.top + this.band.bottom) / 2) * h };
  }

  /** From above, the court lies along whichever way there's more room. */
  _turned() {
    const b = this._band();
    return b.w >= b.h;
  }

  /** How far to zoom, and how far to slide the picture, so what matters sits inside the band. */
  _lensFor(mode) {
    const b = this._band();
    const mid = { f: 0, x: 0, y: this.h / 2 - b.mid };
    if (mode === 'stand-in') return { ...mid, f: Math.min(b.h / 0.66, b.w) };
    if (mode === 'ball') return { ...mid, f: Math.min(b.h / 0.66, b.w / 0.72) };
    if (mode === 'above') {
      const [across, down] = this._turned() ? [57, 27] : [27, 57];
      return { ...mid, f: 60 * Math.min(b.w / across, b.h / down) };
    }
    if (!this.baseLens) {
      const o = this._home();
      const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      const t = new THREE.Vector3(0, 1, 0);
      const cp = Math.cos(o.pitch);
      cam.position.set(o.distance * cp * Math.sin(o.yaw), 1 + o.distance * Math.sin(o.pitch), o.distance * cp * Math.cos(o.yaw));
      cam.lookAt(t);
      cam.updateMatrixWorld();
      let [x0, x1, y0, y1] = [9, -9, 9, -9];
      for (const [x, y, z] of [[-10.6, 0, 23.6], [10.6, 0, 23.6], [-9, 7.4, 23], [9, 7.4, 23], [-9, 7.6, -23.5], [9, 7.6, -23.5]]) {
        const v = new THREE.Vector3(x, y, z).applyMatrix4(cam.matrixWorldInverse);
        x0 = Math.min(x0, v.x / -v.z); x1 = Math.max(x1, v.x / -v.z);
        y0 = Math.min(y0, v.y / -v.z); y1 = Math.max(y1, v.y / -v.z);
      }
      const f = Math.min((b.w * 0.97) / (x1 - x0), (b.h * 0.98) / (y1 - y0));
      this.baseLens = { f, x: ((x0 + x1) / 2) * f, y: this.h / 2 - ((y0 + y1) / 2) * f - b.mid };
    }
    return this.baseLens;
  }

  _useLens(to, k = 1) {
    const l = this.lens;
    this.lens = !l || k >= 1 ? { ...to } : { f: lerp(l.f, to.f, k), x: lerp(l.x, to.x, k), y: lerp(l.y, to.y, k) };
    const c = this.camera;
    c.aspect = this.w / this.h;
    c.fov = (2 * Math.atan(this.h / 2 / this.lens.f) * 180) / Math.PI;
    c.setViewOffset(this.w, this.h, this.lens.x, this.lens.y, this.w, this.h);
  }

  setView(mode) {
    this.viewMode = mode;
    this.overrideCamera = null;
    if (mode === 'baseline') this.resetOrbit();
  }

  setCameraOverride(pos, target, fov = null) {
    this.overrideCamera = { pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target), fov };
  }

  clearCameraOverride() {
    this.overrideCamera = null;
  }

  resize(w0, h0) {
    const r = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(w0 || r.width));
    const h = Math.max(1, Math.floor(h0 || r.height));
    super.resize(w, h, window.devicePixelRatio || 1);
    this.camera.aspect = w / h;
    this.baseLens = null;
    this.lens = null;
    if (!this.camInitialized) this.resetOrbit();
    this._useLens(this._lensFor(this.viewMode));
  }

  update(t, opts = {}) {
    const { paused = false, snapCamera = false } = opts;
    const st = evaluateBall(this.point, t);
    const R = SHOWN[this.viewMode] ?? 0.2;
    const b = V([st.pos[0], st.pos[1], Math.max(R, st.pos[2])]);

    this.ball.position.copy(b);
    this.ball.scale.setScalar(R / BALL_R);
    const sp = Math.hypot(st.vel[0], st.vel[1]);
    if (sp > 0.5) this.ball.quaternion.setFromAxisAngle(new THREE.Vector3(-st.vel[1] / sp, 0, -st.vel[0] / sp), -t * 11);
    this.ball.visible = true;
    this.smear.visible = false;
    this.groundU.uBall.value.copy(b);
    this.groundU.uBR.value = R;
    this.groundU.uBallOn.value = 1;

    this._movePlayers(t, b);

    const setLine = (l, x, y0, y1) => {
      const p = l.geometry.attributes.position;
      p.setXYZ(0, x, y0, b.z);
      p.setXYZ(1, x, y1, b.z);
      p.needsUpdate = true;
    };
    const err = st.shot.height_error_ft || 0.3;
    setLine(this.heightDropLine, b.x, 0.02, b.y);
    setLine(this.heightErrBar, b.x + R + 0.16, Math.max(0.05, st.pos[2] - err), st.pos[2] + err);
    this.heightDropLine.visible = paused;
    this.heightErrBar.visible = paused && this.viewMode !== 'above';

    for (const br of this.bounceRings) {
      const d = t - br.tBounce;
      br.ring.visible = d >= 0;
      if (d < 0) continue;
      br.ring.scale.setScalar(d < 0.32 ? 1 + 0.65 * Math.sin((d / 0.32) * Math.PI) : 1);
      br.ring.material.opacity = (br.shotIndex === st.shotIndex ? 0.9 : 0.42) * Math.max(0.16, 1 - d / 6);
    }
    const dn = this.netClip ? t - this.netClip.t : -1;
    this.netClipRing.visible = dn >= 0 && dn < 1.1;
    if (this.netClipRing.visible) {
      this.netClipRing.material.opacity = 1 - dn / 1.1;
      this.netClipRing.scale.setScalar(1 + dn * 3);
    }

    this._moveCamera(st, b, snapCamera);
    // The fence behind you comes down when you're standing outside it.
    this.fences.forEach((f, i) => {
      const c = this.camera.position;
      f.visible = !(i === 2 && c.z > 33) && !(i === 1 && c.x > 21) && !(i === 3 && c.x < -21) && !(i === 0 && c.z < -33);
    });
    this._drawRibbon(t);
    this.frameNo += 1;
    if (paused || snapCamera || this.frameNo % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  /** What Calendar sees from his spot at the line. `real` is the moment of the rally everybody's acting out. */
  standIn(p, real, live) {
    const id = 'far_left';
    const R = 0.15;
    const b = V([p[0], p[1], Math.max(R, p[2])]);
    this.viewMode = 'stand-in';
    this.ball.position.copy(b);
    this.ball.scale.setScalar(R / BALL_R);
    this.ball.quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), real * 13);
    this.ball.visible = true;
    this.smear.visible = false;
    this.trail.visible = false;
    this.groundU.uBall.value.copy(b);
    this.groundU.uBR.value = R;
    this.groundU.uBallOn.value = 1;
    this._movePlayers(real, b, id);
    this.heightDropLine.visible = false;
    this.heightErrBar.visible = false;
    this.netClipRing.visible = false;
    this.bounceRings.forEach((r) => { r.ring.visible = false; });
    this.fences.forEach((f) => { f.visible = true; });
    const me = this.soft?.[id] || [-4.4, 7.8];
    const c = this.camera;
    this._useLens(this._lensFor('stand-in'));
    c.up.set(0, 1, 0);
    c.position.set(me[0] - 0.2, 5.15, -(me[1] + 1.7));
    const track = clamp((9 - Math.hypot(b.x - c.position.x, b.z - c.position.z)) / 9, 0, 0.55);
    c.lookAt(lerp(1.4, b.x, 0.22 - track * 0.2), lerp(2.5, b.y, 0.12), 6.5);
    c.updateMatrixWorld();
    this.frameNo += 1;
    if (!live || this.frameNo % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, c);
  }

  endStandIn() {
    this.soft = null;
    this.trail.visible = true;
    this.players.forEach((e) => { e.group.visible = true; });
    this.viewMode = 'baseline';
    this.camInitialized = false;
    this.resize();
  }

  _moveCamera(st, b, snap) {
    const pos = new THREE.Vector3();
    const target = new THREE.Vector3();
    if (this.overrideCamera) {
      pos.copy(this.overrideCamera.pos);
      target.copy(this.overrideCamera.target);
      if (this.overrideCamera.fov) this.camera.fov = this.overrideCamera.fov;
      this.camera.clearViewOffset();
      this.camera.updateProjectionMatrix();
    } else if (this.viewMode === 'above') {
      pos.set(0, 60, 0.01);
    } else if (this.viewMode === 'ball') {
      const [vx, vy] = st.vel;
      const s = Math.hypot(vx, vy);
      const dx = s > 0.8 ? vx / s : 0;
      const dz = s > 0.8 ? -vy / s : b.z >= 0 ? -1 : 1;
      pos.set(b.x - dx * 8 + (dx >= 0 ? -1.3 : 1.3), Math.max(2.5, b.y + 2), b.z - dz * 8);
      target.set(b.x + dx * 9.5, Math.max(1.2, b.y * 0.65), b.z + dz * 9.5);
    } else {
      const cp = Math.cos(this.orbit.pitch);
      target.copy(this.orbit.target);
      pos.set(
        target.x + this.orbit.distance * cp * Math.sin(this.orbit.yaw),
        target.y + this.orbit.distance * Math.sin(this.orbit.pitch),
        target.z + this.orbit.distance * cp * Math.cos(this.orbit.yaw)
      );
    }
    if (!this.camInitialized || this.reducedMotion || snap || this.userOrbiting || this.overrideCamera) {
      this.camPosCur.copy(pos);
      this.camTargetCur.copy(target);
      this.camInitialized = true;
      if (!this.overrideCamera) this._useLens(this._lensFor(this.viewMode));
    } else {
      const k = this.viewMode === 'ball' ? 0.11 : 0.14;
      this.camPosCur.lerp(pos, k);
      this.camTargetCur.lerp(target, k);
      this._useLens(this._lensFor(this.viewMode), k);
    }
    if (this.viewMode === 'above' && !this.overrideCamera) this.camera.up.set(this._turned() ? -1 : 0, 0, this._turned() ? 0 : -1);
    else this.camera.up.set(0, 1, 0);
    this.camera.position.copy(this.camPosCur);
    this.camera.lookAt(this.camTargetCur);
    this.camera.updateMatrixWorld();
  }

  destroy() {
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
