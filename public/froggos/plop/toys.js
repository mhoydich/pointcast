// Froggo Plop · Flow Set — 5 Brand-New Hypnotic Tactile Toys Starring Real Minted Tezos Froggos
// 1. SNAP   — Artisan 3D Froggo Chocolate Bar (tap/swipe squares to snap off cocoa chunks & reveal golden Froggo #1710 foil)
// 2. BUBBLE — 4x4 Glossy Iridescent Dew-Bubble Sheet over Froggo #420 (press/glide to dimple & pop with harmonic splash)
// 3. SLICE  — Pastel Rainbow Kinetic Sand Loaf with Froggo #2360 (drag across to slice falling velvet slabs & ASMR sand)
// 4. RIPPLE — Sunlit Zen Lotus Pond with Froggo #1648 (tap/glide water refraction rings to bloom lotus buds & bell choir)
// 5. ORBIT  — Spinning 3D-Lit Froggo Vinyl Music Box with Froggo #294 + 8 Froggo Charms (spin/scratch/tap live stems!)

import { SCALE } from './audio.js';

const FROGGO_IDS = ['1710', '420', '2360', '1648', '294', '777', '1482', '2078'];
export const FLOW_TOYS = ['snap', 'bubble', 'slice', 'ripple', 'orbit'];

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }

export class FlowToyStage {
  constructor(canvas, { audio, duplex, onProgress, onToyHint, onToyComplete }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.audio = audio;
    this.duplex = duplex;
    this.onProgress = onProgress;
    this.onToyHint = onToyHint;
    this.onToyComplete = onToyComplete;

    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.theme = 'day';
    this.focusMode = false;

    this.activeToy = 'snap';
    this.activeFroggoId = '1710';
    this.flowRound = 1;
    this.time = 0;
    this.voicePulse = 0;

    this.images = {};
    this._loadFroggos();

    this.pointer = { down: false, x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0 };
    this.particles = [];
    this.rings = [];
    this.buddies = [];

    // --- 1. SNAP (Chocolate Bar) ---
    this.snap = { cols: 4, rows: 3, pieces: [], falling: [], barShake: 0, completed: false };

    // --- 2. BUBBLE (4x4 Iridescent Dew Sheet) ---
    this.bubble = { cols: 4, rows: 4, domes: [], waveReset: 0, completed: false };

    // --- 3. SLICE (Rainbow Kinetic Sand Loaf) ---
    this.slice = { slabs: [], fallen: [], dragTrail: [], completed: false };

    // --- 4. RIPPLE (Zen Lotus Pond) ---
    this.ripple = { buds: [], ripples: [], koi: [], padBob: 0, padV: 0, completed: false };

    // --- 5. ORBIT (Spinning Froggo Vinyl Music Box) ---
    this.orbit = { angle: 0, vel: 0.016, dragging: false, lastAngle: 0, charms: [], beatPulse: 0 };

    this._initSnap();
    this._initBubble();
    this._initSlice();
    this._initRipple();
    this._initOrbit();
    this._bindEvents();
    this.resize();
    this._emitHint();
    this._loop();
  }

  _loadFroggos() {
    FROGGO_IDS.forEach((id) => {
      const img = new Image();
      img.src = `./froggos/${id}.png`;
      this.images[id] = img;
    });
  }

  setTheme(t) { this.theme = t; }
  setFocusMode(f) { this.focusMode = f; }

  setFroggo(id) {
    if (FROGGO_IDS.includes(id)) {
      this.activeFroggoId = id;
      this.spawnBurst(this.w / 2, this.h / 2, 10, 'sparkle');
    }
  }

  setVoiceLevels(aiLevel) {
    this.voicePulse = lerp(this.voicePulse, aiLevel || 0, 0.3);
  }

  pulseFromSequencer(stepIdx, slot) {
    if (!slot) return;
    this.orbit.beatPulse = 1;
    this.ripple.padV -= 0.04;
    if (this.activeToy === 'orbit' && this.orbit.charms[stepIdx]) {
      this.orbit.charms[stepIdx].pulse = 1;
    }
  }

  setToy(toy) {
    if (!FLOW_TOYS.includes(toy)) return;
    this.activeToy = toy;
    this.audio.setSandVelocity(0);
    this.audio.setVinylRate(1.0);
    if (toy === 'snap' && this.snap.completed) this._initSnap();
    if (toy === 'bubble' && this.bubble.completed) this._initBubble();
    if (toy === 'slice' && this.slice.completed) this._initSlice();
    if (toy === 'ripple' && this.ripple.completed) this._initRipple();
    this.spawnBurst(this.w / 2, this.h / 2, 8, 'bubble');
    this._emitHint();
    this._reportCurrentProgress();
  }

  nextToy() {
    const idx = (FLOW_TOYS.indexOf(this.activeToy) + 1) % FLOW_TOYS.length;
    this.setToy(FLOW_TOYS[idx]);
    return FLOW_TOYS[idx];
  }

  resetCurrentToy() {
    this.audio.ensure();
    if (this.activeToy === 'snap') this._initSnap();
    else if (this.activeToy === 'bubble') this._initBubble();
    else if (this.activeToy === 'slice') this._initSlice();
    else if (this.activeToy === 'ripple') this._initRipple();
    else if (this.activeToy === 'orbit') {
      this._initOrbit();
      this.audio.randomizeLoop();
    }
    this.audio.playFlowCompleteChord();
    this.spawnBurst(this.w / 2, this.h / 2, 14, 'sparkle');
    this._reportCurrentProgress();
  }

  _heroSize() {
    return Math.min(this.h * (this.focusMode ? 0.76 : 0.62), this.w * 0.84);
  }

  _emitHint() {
    const hints = {
      snap: { title: 'Cocoa Snap', hint: 'Tap or swipe squares to snap off rich chocolate & reveal the golden Froggo ticket', key: 'Press Space to snap a square' },
      bubble: { title: 'Dew Bubbles', hint: 'Press or glide across glossy pond bubbles to pop a kalimba melody', key: 'Press Space to pop a bubble' },
      slice: { title: 'Sand Loaf', hint: 'Drag smoothly across the pastel sand loaf to slice silky slabs', key: 'Press Space to slice a slab' },
      ripple: { title: 'Lotus Pond', hint: 'Tap or glide through water ripples to bloom every floating lotus bell', key: 'Press Space to drop a ripple' },
      orbit: { title: 'Vinyl Pond Box', hint: 'Spin the record with your finger to bend tempo & tap Froggo charms to chime', key: 'Press Space to boost spin' },
    };
    this.onToyHint?.(hints[this.activeToy]);
  }

  _completeRound(stemLevel, label) {
    this.flowRound++;
    this.audio.unlockStem(stemLevel);
    this.audio.playFlowCompleteChord();
    this._spawnMicroBuddy();
    this.spawnBurst(this.w / 2, this.h / 2, 22, 'sparkle');
    this.spawnBurst(this.w / 2, this.h / 2, 10, 'bubble');
    this.onToyComplete?.({
      toy: this.activeToy,
      round: this.flowRound,
      stemLevel,
      label,
    });
  }

  _spawnMicroBuddy() {
    const angle = Math.random() * Math.PI * 2;
    const rad = Math.min(this.w, this.h) * (0.31 + Math.random() * 0.09);
    this.buddies.push({
      x: this.w / 2 + Math.cos(angle) * rad,
      y: this.h / 2 + Math.sin(angle) * rad * 0.75,
      color: SCALE[Math.floor(Math.random() * SCALE.length)].color,
      scale: 0.01,
      target: 0.85 + Math.random() * 0.4,
      phase: Math.random() * 6.28,
    });
    if (this.buddies.length > 8) this.buddies.shift();
  }

  spawnBurst(x, y, count = 8, kind = 'sparkle', colorOverride = null) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.4 + Math.random() * 4.5;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (kind === 'bubble' ? 1.8 : 1.4),
        size: kind === 'bubble' ? 8 + Math.random() * 12 : kind === 'crumb' ? 3 + Math.random() * 4.5 : 5 + Math.random() * 6,
        life: 1,
        decay: kind === 'bubble' ? 0.014 : 0.022 + Math.random() * 0.012,
        kind,
        color: colorOverride || SCALE[Math.floor(Math.random() * SCALE.length)].color,
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.14,
      });
    }
  }

  // ---------- INIT 5 FLOW TOYS ----------
  _initSnap() {
    this.snap.pieces = [];
    this.snap.falling = [];
    this.snap.completed = false;
    this.snap.barShake = 0;
    for (let r = 0; r < this.snap.rows; r++) {
      for (let c = 0; c < this.snap.cols; c++) {
        this.snap.pieces.push({ r, c, snapped: false, idx: r * this.snap.cols + c, hover: 0 });
      }
    }
  }

  _initBubble() {
    this.bubble.domes = [];
    this.bubble.completed = false;
    for (let r = 0; r < this.bubble.rows; r++) {
      for (let c = 0; c < this.bubble.cols; c++) {
        const idx = r * this.bubble.cols + c;
        this.bubble.domes.push({
          r, c, idx,
          popped: false,
          squish: 0, squishV: 0,
          popAnim: 0,
          color: SCALE[idx % SCALE.length].color,
        });
      }
    }
  }

  _initSlice() {
    this.slice.slabs = [];
    this.slice.fallen = [];
    this.slice.completed = false;
    const palette = ['#F48B8E', '#F7A678', '#F9C76B', '#B8E086', '#9BD1A5', '#7AD0C7', '#82B8F8', '#C6B1FA'];
    for (let i = 0; i < 8; i++) {
      this.slice.slabs.push({
        idx: i,
        sliced: false,
        color: palette[i],
        wobble: 0,
      });
    }
  }

  _initRipple() {
    this.ripple.buds = [];
    this.ripple.ripples = [];
    this.ripple.completed = false;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
      this.ripple.buds.push({
        idx: i,
        angle,
        dist: 0.34 + (i % 2) * 0.055,
        bloom: 0,
        bloomed: false,
        color: SCALE[i].color,
        bobPhase: i * 0.85,
      });
    }
    this.ripple.koi = [
      { angle: 0.4, speed: 0.008, dist: 0.25, color: '#F48B72' },
      { angle: 3.5, speed: -0.007, dist: 0.41, color: '#F9C76B' },
    ];
  }

  _initOrbit() {
    this.orbit.charms = FROGGO_IDS.map((id, i) => ({
      id,
      noteIdx: i,
      angleOffset: (i / FROGGO_IDS.length) * Math.PI * 2,
      color: SCALE[i].color,
      pulse: 0,
    }));
  }

  _reportCurrentProgress(verb = '') {
    let pct = 0;
    let name = '';
    if (this.activeToy === 'snap') {
      const done = this.snap.pieces.filter((p) => p.snapped).length;
      pct = Math.round((done / this.snap.pieces.length) * 100);
      name = 'Cocoa Snap';
      verb = verb || `${done}/${this.snap.pieces.length} snapped`;
    } else if (this.activeToy === 'bubble') {
      const done = this.bubble.domes.filter((d) => d.popped).length;
      pct = Math.round((done / this.bubble.domes.length) * 100);
      name = 'Dew Bubbles';
      verb = verb || `${done}/${this.bubble.domes.length} popped`;
    } else if (this.activeToy === 'slice') {
      const done = this.slice.slabs.filter((s) => s.sliced).length;
      pct = Math.round((done / this.slice.slabs.length) * 100);
      name = 'Sand Loaf';
      verb = verb || `${done}/${this.slice.slabs.length} sliced`;
    } else if (this.activeToy === 'ripple') {
      const done = this.ripple.buds.filter((b) => b.bloomed).length;
      pct = Math.round((done / this.ripple.buds.length) * 100);
      name = 'Lotus Pond';
      verb = verb || `${done}/${this.ripple.buds.length} bloomed`;
    } else {
      pct = 100;
      name = 'Vinyl Pond';
      verb = verb || `${Math.round(this.audio.vinylRate * 100)}% speed · All stems`;
    }
    this.onProgress?.({ round: this.flowRound, progress: pct, toyName: name, verb, toy: this.activeToy });
  }

  // ---------- EVENTS ----------
  _bindEvents() {
    window.addEventListener('resize', () => this.resize());
    const getPos = (e) => {
      const r = this.canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      this.canvas.setPointerCapture(e.pointerId);
      this.audio.ensure();
      const p = getPos(e);
      this.pointer.down = true;
      this.pointer.x = this.pointer.px = p.x;
      this.pointer.y = this.pointer.py = p.y;
      this.pointer.vx = this.pointer.vy = 0;
      this._handleDown(p.x, p.y);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const p = getPos(e);
      this.pointer.vx = p.x - this.pointer.x;
      this.pointer.vy = p.y - this.pointer.y;
      this.pointer.px = this.pointer.x;
      this.pointer.py = this.pointer.y;
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      if (this.pointer.down) this._handleMove(p.x, p.y);
    });

    const end = () => {
      if (!this.pointer.down) return;
      this.pointer.down = false;
      this.orbit.dragging = false;
      this.audio.setSandVelocity(0);
    };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);

    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        this.audio.ensure();
        if (this.activeToy === 'snap') {
          const next = this.snap.pieces.find((p) => !p.snapped);
          if (next) this._snapPiece(next);
          else this._initSnap();
        } else if (this.activeToy === 'bubble') {
          const next = this.bubble.domes.find((d) => !d.popped);
          if (next) this._popDome(next);
          else this._initBubble();
        } else if (this.activeToy === 'slice') {
          const next = this.slice.slabs.find((s) => !s.sliced);
          if (next) this._sliceSlab(next);
          else this._initSlice();
        } else if (this.activeToy === 'ripple') {
          const next = this.ripple.buds.find((b) => !b.bloomed);
          if (next) {
            const pos = this._budPos(next);
            this._castRipple(pos.x, pos.y);
          } else {
            this._castRipple(this.w / 2, this.h / 2);
          }
        } else if (this.activeToy === 'orbit') {
          this.orbit.vel = clamp(this.orbit.vel + 0.045, -0.14, 0.14);
          this.audio.playVinylCharm(Math.floor(Math.random() * 8));
        }
      }
    });
  }

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.canvas.style.width = `${this.w}px`;
    this.canvas.style.height = `${this.h}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  // ---------- INTERACTION LOGIC ----------
  _handleDown(x, y) {
    if (this.activeToy === 'snap') {
      this._tryHitSnap(x, y);
    } else if (this.activeToy === 'bubble') {
      this._tryHitBubble(x, y);
    } else if (this.activeToy === 'slice') {
      this._tryHitSlice(x, y);
    } else if (this.activeToy === 'ripple') {
      this._castRipple(x, y);
    } else if (this.activeToy === 'orbit') {
      if (!this._tryHitOrbitCharm(x, y)) {
        this.orbit.dragging = true;
        this.orbit.lastAngle = Math.atan2(y - this.h / 2, x - this.w / 2);
      }
    }
  }

  _handleMove(x, y) {
    if (this.activeToy === 'snap') {
      this._tryHitSnap(x, y);
    } else if (this.activeToy === 'bubble') {
      this._tryHitBubble(x, y);
    } else if (this.activeToy === 'slice') {
      this.audio.setSandVelocity(Math.hypot(this.pointer.vx, this.pointer.vy));
      this._tryHitSlice(x, y);
    } else if (this.activeToy === 'ripple') {
      if (Math.hypot(this.pointer.vx, this.pointer.vy) > 9 && Math.random() < 0.35) {
        this._castRipple(x, y, true);
      }
    } else if (this.activeToy === 'orbit' && this.orbit.dragging) {
      const a = Math.atan2(y - this.h / 2, x - this.w / 2);
      let da = a - this.orbit.lastAngle;
      if (da > Math.PI) da -= Math.PI * 2;
      if (da < -Math.PI) da += Math.PI * 2;
      this.orbit.angle += da;
      this.orbit.vel = lerp(this.orbit.vel, da, 0.5);
      this.orbit.lastAngle = a;
      const speedRatio = clamp(1 + (this.orbit.vel - 0.016) * 8, 0.65, 1.55);
      this.audio.setVinylRate(speedRatio);
      this._reportCurrentProgress(`${Math.round(speedRatio * 100)}% vinyl flow`);
    }
  }

  // 1. SNAP helpers
  _snapGeom() {
    const bw = this._heroSize() * 0.92;
    const bh = bw * 0.72;
    return { x: this.w / 2 - bw / 2, y: this.h / 2 - bh / 2, w: bw, h: bh, cw: bw / 4, ch: bh / 3 };
  }

  _tryHitSnap(x, y) {
    const g = this._snapGeom();
    for (const p of this.snap.pieces) {
      if (p.snapped) continue;
      const px = g.x + p.c * g.cw;
      const py = g.y + p.r * g.ch;
      if (x >= px && x <= px + g.cw && y >= py && y <= py + g.ch) {
        this._snapPiece(p);
        break;
      }
    }
  }

  _snapPiece(p) {
    if (p.snapped) return;
    p.snapped = true;
    const g = this._snapGeom();
    const px = g.x + p.c * g.cw + g.cw / 2;
    const py = g.y + p.r * g.ch + g.ch / 2;
    this.snap.barShake = 7;
    this.snap.falling.push({
      x: px, y: py, w: g.cw - 6, h: g.ch - 6,
      vx: (p.c - 1.5) * 2.2 + (Math.random() - 0.5) * 2,
      vy: -3.5 - Math.random() * 2,
      rot: 0, vrot: (Math.random() - 0.5) * 0.14, life: 1,
    });
    const note = this.audio.playSnap(p.idx % 8);
    this.spawnBurst(px, py, 9, 'crumb', '#5C3824');
    this.spawnBurst(px, py, 4, 'sparkle', note.color);
    this.duplex.notifyGesture('squish', `Snapped chocolate square #${p.idx + 1} (${note.name})`);

    if (this.snap.pieces.every((item) => item.snapped) && !this.snap.completed) {
      this.snap.completed = true;
      this._completeRound(2, 'Shaker stem unlocked!');
    }
    this._reportCurrentProgress(`Snap · ${note.name}`);
  }

  // 2. BUBBLE helpers
  _bubbleGeom() {
    const s = this._heroSize() * 0.84;
    return { x: this.w / 2 - s / 2, y: this.h / 2 - s / 2, s, cell: s / 4 };
  }

  _tryHitBubble(x, y) {
    const g = this._bubbleGeom();
    for (const d of this.bubble.domes) {
      if (d.popped) continue;
      const cx = g.x + (d.c + 0.5) * g.cell;
      const cy = g.y + (d.r + 0.5) * g.cell;
      if (Math.hypot(x - cx, y - cy) < g.cell * 0.44) {
        this._popDome(d);
        break;
      }
    }
  }

  _popDome(d) {
    if (d.popped) return;
    d.popped = true;
    d.popAnim = 1;
    const g = this._bubbleGeom();
    const cx = g.x + (d.c + 0.5) * g.cell;
    const cy = g.y + (d.r + 0.5) * g.cell;
    const note = this.audio.playBubblePop(d.idx % 8, 1 + (d.r * 0.04));
    this.spawnBurst(cx, cy, 8, 'bubble', d.color);
    this.spawnBurst(cx, cy, 5, 'sparkle', d.color);
    this.duplex.notifyGesture('petal', `Popped pond dew bubble #${d.idx + 1} (${note.name})`);

    if (this.bubble.domes.every((b) => b.popped) && !this.bubble.completed) {
      this.bubble.completed = true;
      this._completeRound(3, 'Warm bass stem unlocked!');
    }
    this._reportCurrentProgress(`Pop · ${note.name}`);
  }

  // 3. SLICE helpers
  _sliceGeom() {
    const lw = this._heroSize() * 0.92;
    const lh = lw * 0.62;
    return { x: this.w / 2 - lw / 2, y: this.h / 2 - lh / 2, w: lw, h: lh, sw: lw / 8 };
  }

  _tryHitSlice(x, y) {
    const g = this._sliceGeom();
    if (y < g.y - 24 || y > g.y + g.h + 24) return;
    for (const s of this.slice.slabs) {
      if (s.sliced) continue;
      const sx = g.x + s.idx * g.sw;
      if (x >= sx && x <= sx + g.sw) {
        this._sliceSlab(s);
        break;
      }
    }
  }

  _sliceSlab(s) {
    if (s.sliced) return;
    s.sliced = true;
    const g = this._sliceGeom();
    const cx = g.x + (s.idx + 0.5) * g.sw;
    const cy = g.y + g.h / 2;
    this.slice.fallen.push({
      x: cx, y: cy, w: g.sw - 2, h: g.h,
      vx: (s.idx < 4 ? -2.4 : 2.4) + (Math.random() - 0.5),
      vy: -2.2,
      rot: 0, vrot: s.idx < 4 ? -0.055 : 0.055,
      color: s.color, life: 1,
    });
    const note = this.audio.playSliceDrop(s.idx);
    this.spawnBurst(cx, cy, 12, 'crumb', s.color);
    this.duplex.notifyGesture('sand', `Sliced pastel sand slab #${s.idx + 1} (${note.name})`);

    if (this.slice.slabs.every((sl) => sl.sliced) && !this.slice.completed) {
      this.slice.completed = true;
      this._completeRound(4, 'Bell Choir stem unlocked!');
    }
    this._reportCurrentProgress(`Slice · ${note.name}`);
  }

  // 4. RIPPLE helpers
  _budPos(b) {
    const r = this._heroSize() * b.dist;
    return {
      x: this.w / 2 + Math.cos(b.angle) * r,
      y: this.h / 2 + Math.sin(b.angle) * r + Math.sin(this.time * 2 + b.bobPhase) * 4,
    };
  }

  _castRipple(x, y, soft = false) {
    this.ripple.ripples.push({ x, y, r: 10, maxR: this._heroSize() * 0.42, life: 1 });
    this.ripple.padV -= 0.08;
    let bloomedNow = null;
    for (const b of this.ripple.buds) {
      const bp = this._budPos(b);
      if (Math.hypot(x - bp.x, y - bp.y) < this._heroSize() * 0.14) {
        if (!b.bloomed) {
          b.bloomed = true;
          bloomedNow = b;
        }
        const note = this.audio.playRippleBell(b.idx, !soft);
        this.spawnBurst(bp.x, bp.y, 7, 'sparkle', b.color);
        this._reportCurrentProgress(`Bloom · ${note.name}`);
        break;
      }
    }
    if (!bloomedNow && !soft) {
      const noteIdx = clamp(Math.floor((x / this.w) * 8), 0, 7);
      const note = this.audio.playRippleBell(noteIdx, true);
      this.spawnBurst(x, y, 4, 'bubble', note.color);
      this._reportCurrentProgress(`Ripple · ${note.name}`);
    }
    this.duplex.notifyGesture('chime', 'Cast water ripple across the Froggo lotus pond');

    if (this.ripple.buds.every((b) => b.bloomed) && !this.ripple.completed) {
      this.ripple.completed = true;
      this._completeRound(5, 'All 5 Flow stems alive!');
    }
  }

  // 5. ORBIT helpers
  _tryHitOrbitCharm(x, y) {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const trackR = this._heroSize() * 0.34;
    for (const ch of this.orbit.charms) {
      const a = this.orbit.angle + ch.angleOffset;
      const px = cx + Math.cos(a) * trackR;
      const py = cy + Math.sin(a) * trackR;
      if (Math.hypot(x - px, y - py) < 34) {
        ch.pulse = 1;
        const note = this.audio.playVinylCharm(ch.noteIdx);
        this.spawnBurst(px, py, 7, 'sparkle', ch.color);
        this.duplex.notifyGesture('chime', `Tapped Froggo #${ch.id} on the vinyl pond`);
        this._reportCurrentProgress(`#${ch.id} · ${note.name}`);
        return true;
      }
    }
    return false;
  }

  // ---------- UPDATE & RENDER LOOP ----------
  _loop() {
    this.time += 0.016;
    this._update();
    this._render();
    requestAnimationFrame(() => this._loop());
  }

  _update() {
    // 1. Snap falling chocolate chunks
    this.snap.barShake *= 0.82;
    for (let i = this.snap.falling.length - 1; i >= 0; i--) {
      const f = this.snap.falling[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.34;
      f.rot += f.vrot;
      f.life -= 0.018;
      if (f.life <= 0) this.snap.falling.splice(i, 1);
    }

    // 2. Bubble pop recovery glow
    for (const d of this.bubble.domes) {
      if (d.popAnim > 0) d.popAnim = Math.max(0, d.popAnim - 0.04);
    }

    // 3. Slice fallen kinetic sand slabs
    for (let i = this.slice.fallen.length - 1; i >= 0; i--) {
      const f = this.slice.fallen[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.28;
      f.rot += f.vrot;
      f.life -= 0.016;
      if (f.life <= 0) this.slice.fallen.splice(i, 1);
    }

    // 4. Ripple expansion & lotus blooming
    for (let i = this.ripple.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripple.ripples[i];
      rp.r += 3.2;
      rp.life = 1 - rp.r / rp.maxR;
      // Auto-bloom buds touched by expanding ripple!
      for (const b of this.ripple.buds) {
        if (b.bloomed) continue;
        const bp = this._budPos(b);
        if (Math.abs(Math.hypot(rp.x - bp.x, rp.y - bp.y) - rp.r) < 12) {
          b.bloomed = true;
          this.audio.playRippleBell(b.idx, false);
          this.spawnBurst(bp.x, bp.y, 6, 'sparkle', b.color);
          this._reportCurrentProgress(`Bloom · ${SCALE[b.idx].name}`);
          if (this.ripple.buds.every((bud) => bud.bloomed) && !this.ripple.completed) {
            this.ripple.completed = true;
            this._completeRound(5, 'All 5 Flow stems alive!');
          }
        }
      }
      if (rp.life <= 0) this.ripple.ripples.splice(i, 1);
    }
    for (const b of this.ripple.buds) {
      b.bloom = lerp(b.bloom, b.bloomed ? 1 : 0, 0.12);
    }
    this.ripple.padV += (-this.voicePulse * 0.08 - this.ripple.padBob) * 0.16;
    this.ripple.padV *= 0.84;
    this.ripple.padBob += this.ripple.padV;
    for (const k of this.ripple.koi) k.angle += k.speed;

    // 5. Orbit vinyl rotation inertia
    if (!this.orbit.dragging) {
      this.orbit.vel = lerp(this.orbit.vel, 0.015, 0.03);
      this.orbit.angle += this.orbit.vel;
      this.audio.setVinylRate(lerp(this.audio.vinylRate, 1.0, 0.05));
    }
    this.orbit.beatPulse *= 0.88;
    for (const ch of this.orbit.charms) ch.pulse *= 0.86;

    // Shared particles & buddies
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.kind === 'bubble') { p.vy -= 0.025; p.vx *= 0.97; }
      else if (p.kind === 'crumb') { p.vy += 0.22; }
      else { p.vy += 0.05; }
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (const b of this.buddies) {
      b.scale = lerp(b.scale, b.target, 0.1);
      b.phase += 0.04;
    }
  }

  _render() {
    const ctx = this.ctx;
    const w = this.w, h = this.h, cx = w / 2, cy = h / 2;

    // Warm plop.toys room spotlight
    const bg = ctx.createRadialGradient(cx, cy * 0.92, 40, cx, cy, Math.max(w, h) * 0.72);
    if (this.theme === 'night') {
      bg.addColorStop(0, '#232C4A');
      bg.addColorStop(0.56, '#171E35');
      bg.addColorStop(1, '#0F1426');
    } else {
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.56, '#FFFDF8');
      bg.addColorStop(1, '#F1ECE0');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Soft ambient underglow / floor contact shadow
    const r = this._heroSize() * 0.48;
    const sg = ctx.createRadialGradient(cx, cy + r * 0.72, 10, cx, cy + r * 0.72, r * 1.18);
    if (this.theme === 'night') {
      sg.addColorStop(0, `rgba(255, 202, 105, ${0.24 + this.voicePulse * 0.2})`);
      sg.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
      sg.addColorStop(0, 'rgba(113, 78, 41, 0.15)');
      sg.addColorStop(1, 'rgba(113, 78, 41, 0)');
    }
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.72, r * 1.12, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sprouted micro flowers
    for (const b of this.buddies) {
      ctx.save();
      ctx.translate(b.x, b.y + Math.sin(b.phase) * 3);
      ctx.scale(b.scale, b.scale);
      ctx.fillStyle = b.color;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 9, Math.sin(a) * 9, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FFF7D6';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (this.activeToy === 'snap') this._renderSnap(ctx);
    else if (this.activeToy === 'bubble') this._renderBubble(ctx);
    else if (this.activeToy === 'slice') this._renderSlice(ctx);
    else if (this.activeToy === 'ripple') this._renderRipple(ctx);
    else this._renderOrbit(ctx);

    this._renderParticles(ctx);
  }

  _drawFroggoCircle(ctx, id, x, y, r) {
    const img = this.images[id] || this.images['1710'];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  // ---------- RENDER 1: COCOA SNAP ----------
  _renderSnap(ctx) {
    const g = this._snapGeom();
    const shakeX = (Math.random() - 0.5) * this.snap.barShake;
    const shakeY = (Math.random() - 0.5) * this.snap.barShake;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // Golden foil tray underneath revealing exact original Froggo!
    ctx.shadowColor = this.theme === 'night' ? 'rgba(0,0,0,0.45)' : 'rgba(95,60,25,0.22)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    const foil = ctx.createLinearGradient(g.x, g.y, g.x + g.w, g.y + g.h);
    foil.addColorStop(0, '#FFE484');
    foil.addColorStop(0.5, '#F6BF42');
    foil.addColorStop(1, '#FFD96B');
    ctx.fillStyle = foil;
    ctx.beginPath();
    ctx.roundRect(g.x - 14, g.y - 14, g.w + 28, g.h + 28, 28);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Inner golden Froggo ticket plate
    ctx.fillStyle = '#FFF9E8';
    ctx.beginPath();
    ctx.roundRect(g.x - 4, g.y - 4, g.w + 8, g.h + 8, 20);
    ctx.fill();

    const frogR = Math.min(g.w, g.h) * 0.36;
    this._drawFroggoCircle(ctx, this.activeFroggoId, this.w / 2, this.h / 2 - 6, frogR);

    ctx.fillStyle = '#5C3824';
    ctx.font = '700 13px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`GOLDEN FROGGO #${this.activeFroggoId} · FLOW TICKET`, this.w / 2, g.y + g.h - 10);

    // Intact 3D beveled dark-chocolate squares on top
    for (const p of this.snap.pieces) {
      if (p.snapped) continue;
      const x = g.x + p.c * g.cw + 3;
      const y = g.y + p.r * g.ch + 3;
      const w = g.cw - 6;
      const h = g.ch - 6;
      this._drawChocoSquare(ctx, x, y, w, h, p.idx);
    }

    // Falling snapped squares
    for (const f of this.snap.falling) {
      ctx.save();
      ctx.globalAlpha = clamp(f.life, 0, 1);
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      this._drawChocoSquare(ctx, -f.w / 2, -f.h / 2, f.w, f.h, 0);
      ctx.restore();
    }

    ctx.restore();
  }

  _drawChocoSquare(ctx, x, y, w, h, idx) {
    // Rich dark cocoa base
    ctx.fillStyle = '#4B2A1B';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    // Top warm specular bevel
    const cg = ctx.createLinearGradient(x, y, x + w, y + h);
    cg.addColorStop(0, '#784830');
    cg.addColorStop(0.45, '#5D3522');
    cg.addColorStop(1, '#3D2014');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.roundRect(x + 7, y + 7, w - 14, h - 14, 9);
    ctx.fill();
    // Tiny embossed note dot
    ctx.fillStyle = 'rgba(255, 224, 170, 0.25)';
    ctx.font = '700 11px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(SCALE[idx % SCALE.length].name, x + w / 2, y + h / 2);
  }

  // ---------- RENDER 2: DEW BUBBLES ----------
  _renderBubble(ctx) {
    const g = this._bubbleGeom();
    ctx.save();
    // Soft translucent aqua cushion tray
    ctx.shadowColor = this.theme === 'night' ? 'rgba(0,0,0,0.45)' : 'rgba(85,115,130,0.22)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = this.theme === 'night' ? '#24354F' : '#EBF5F2';
    ctx.beginPath();
    ctx.roundRect(g.x - 14, g.y - 14, g.s + 28, g.s + 28, 38);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Exact original Froggo #420 (or selected buddy) peeking clearly beneath the translucent dew sheet!
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(g.x, g.y, g.s, g.s, 28);
    ctx.clip();
    const img = this.images[this.activeFroggoId === '1710' ? '420' : this.activeFroggoId] || this.images['420'];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.globalAlpha = 0.88;
      ctx.drawImage(img, g.x, g.y, g.s, g.s);
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    // 4x4 Glossy Iridescent Dew-Bubble Domes
    for (const d of this.bubble.domes) {
      const cx = g.x + (d.c + 0.5) * g.cell;
      const cy = g.y + (d.r + 0.5) * g.cell;
      const r = g.cell * 0.41;

      if (d.popped) {
        // Soft sunken dimple ring
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        continue;
      }

      const bg = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 3, cx, cy, r);
      bg.addColorStop(0, 'rgba(255,255,255,0.92)');
      bg.addColorStop(0.45, `${d.color}88`);
      bg.addColorStop(0.85, `${d.color}CC`);
      bg.addColorStop(1, 'rgba(255,255,255,0.72)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Glossy specular crescent
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.3, cy - r * 0.34, r * 0.28, r * 0.14, -0.55, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---------- RENDER 3: SAND LOAF ----------
  _renderSlice(ctx) {
    const g = this._sliceGeom();
    ctx.save();

    // Warm wooden cutting board base
    ctx.shadowColor = this.theme === 'night' ? 'rgba(0,0,0,0.46)' : 'rgba(110,72,38,0.2)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = '#E5CBA2';
    ctx.beginPath();
    ctx.roundRect(g.x - 22, g.y - 16, g.w + 44, g.h + 44, 34);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Hidden Froggo #2360 on the board revealed as you slice slabs off!
    this._drawFroggoCircle(ctx, this.activeFroggoId === '1710' ? '2360' : this.activeFroggoId, this.w / 2, this.h / 2, g.h * 0.42);

    // Remaining vertical pastel rainbow kinetic-sand slabs
    for (const s of this.slice.slabs) {
      if (s.sliced) continue;
      const sx = g.x + s.idx * g.sw;
      this._drawSandSlab(ctx, sx + 1, g.y, g.sw - 2, g.h, s.color);
    }

    // Falling sliced slabs
    for (const f of this.slice.fallen) {
      ctx.save();
      ctx.globalAlpha = clamp(f.life, 0, 1);
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      this._drawSandSlab(ctx, -f.w / 2, -f.h / 2, f.w, f.h, f.color);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawSandSlab(ctx, x, y, w, h, color) {
    const sg = ctx.createLinearGradient(x, y, x, y + h);
    sg.addColorStop(0, '#FFFFFF');
    sg.addColorStop(0.14, color);
    sg.addColorStop(1, color);
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    // Soft highlight stripe
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(x + 4, y + 10, 4, h - 20);
  }

  // ---------- RENDER 4: ZEN LOTUS POND ----------
  _renderRipple(ctx) {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const pondR = this._heroSize() * 0.47;

    ctx.save();
    // Glowing jade-teal circular water mirror
    ctx.shadowColor = this.theme === 'night' ? 'rgba(100,210,210,0.22)' : 'rgba(60,120,115,0.2)';
    ctx.shadowBlur = 32;
    const wg = ctx.createRadialGradient(cx - pondR * 0.25, cy - pondR * 0.25, 20, cx, cy, pondR);
    if (this.theme === 'night') {
      wg.addColorStop(0, '#2A6373');
      wg.addColorStop(1, '#143342');
    } else {
      wg.addColorStop(0, '#A5E3DA');
      wg.addColorStop(0.65, '#69BDB6');
      wg.addColorStop(1, '#4C9F9B');
    }
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.arc(cx, cy, pondR, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, pondR, 0, Math.PI * 2);
    ctx.clip();

    // Subtle swimming koi fish silhouettes beneath water
    for (const k of this.ripple.koi) {
      const kx = cx + Math.cos(k.angle) * (this._heroSize() * k.dist);
      const ky = cy + Math.sin(k.angle) * (this._heroSize() * k.dist);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(k.angle + (k.speed > 0 ? Math.PI / 2 : -Math.PI / 2));
      ctx.fillStyle = `${k.color}88`;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Concentric refraction ripples
    for (const rp of this.ripple.ripples) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${clamp(rp.life * 0.72, 0, 1)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center Lily Pad + Exact original Froggo #1648!
    const padR = pondR * 0.36;
    ctx.save();
    ctx.translate(cx, cy + this.ripple.padBob * 20);
    ctx.fillStyle = '#73B977';
    ctx.beginPath();
    ctx.arc(0, 0, padR, 0.22, Math.PI * 2 - 0.14);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    this._drawFroggoCircle(ctx, this.activeFroggoId === '1710' ? '1648' : this.activeFroggoId, 0, 0, padR * 0.78);
    ctx.restore();

    // 8 Floating Lotus Buds -> Full Glowing Blossoms!
    for (const b of this.ripple.buds) {
      const bp = this._budPos(b);
      ctx.save();
      ctx.translate(bp.x, bp.y);
      const petals = 6;
      const spread = 8 + b.bloom * 14;
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + this.time * 0.3;
        ctx.fillStyle = b.bloomed ? b.color : '#FFF9EB';
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * spread * 0.65, Math.sin(a) * spread * 0.65, 6 + b.bloom * 6, 10 + b.bloom * 5, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = b.bloomed ? '#FFE27A' : b.color;
      ctx.beginPath();
      ctx.arc(0, 0, 6 + b.bloom * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, pondR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // ---------- RENDER 5: ORBIT VINYL MUSIC BOX ----------
  _renderOrbit(ctx) {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const discR = this._heroSize() * 0.45 + this.orbit.beatPulse * 4;

    ctx.save();
    // Spinning dark glossy vinyl record
    ctx.shadowColor = 'rgba(0,0,0,0.34)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 12;
    const vg = ctx.createRadialGradient(cx, cy, discR * 0.25, cx, cy, discR);
    vg.addColorStop(0, '#2C2926');
    vg.addColorStop(0.5, '#1D1B1A');
    vg.addColorStop(0.85, '#292625');
    vg.addColorStop(1, '#141312');
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.arc(cx, cy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Subtle concentric vinyl grooves
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.2;
    for (let r = discR * 0.36; r < discR * 0.94; r += 10) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center golden label with exact original Froggo #294 (rotating with vinyl!)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.orbit.angle);
    ctx.fillStyle = '#FFCF37';
    ctx.beginPath();
    ctx.arc(0, 0, discR * 0.34, 0, Math.PI * 2);
    ctx.fill();
    this._drawFroggoCircle(ctx, this.activeFroggoId === '1710' ? '294' : this.activeFroggoId, 0, 0, discR * 0.29);
    // Tiny silver spindle hole
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 8 Real Froggo Charms orbiting on the vinyl groove!
    const trackR = this._heroSize() * 0.34;
    for (const ch of this.orbit.charms) {
      const a = this.orbit.angle + ch.angleOffset;
      const px = cx + Math.cos(a) * trackR;
      const py = cy + Math.sin(a) * trackR;
      const cr = 23 + ch.pulse * 8;
      ctx.save();
      ctx.shadowColor = ch.color;
      ctx.shadowBlur = 6 + ch.pulse * 18;
      ctx.fillStyle = ch.color;
      ctx.beginPath();
      ctx.arc(px, py, cr + 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      this._drawFroggoCircle(ctx, ch.id, px, py, cr);
      ctx.restore();
    }

    ctx.restore();
  }

  _renderParticles(ctx) {
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.kind === 'bubble') {
        const bg = ctx.createRadialGradient(-p.size * 0.3, -p.size * 0.3, 1, 0, 0, p.size);
        bg.addColorStop(0, 'rgba(255,255,255,0.9)');
        bg.addColorStop(0.65, `${p.color}55`);
        bg.addColorStop(1, 'rgba(255,255,255,0.75)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'crumb') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-p.size / 2, -p.size / 2, p.size, p.size, 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        const r = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}
