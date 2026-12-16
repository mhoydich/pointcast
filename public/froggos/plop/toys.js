// Five plop.toys-inspired tactile Froggo toys on a single full-viewport spotlight canvas:
// 1. JELLY  — Giant glossy scalloped Froggo pudding dome (hold/charge/shear/release spring physics + soap bubbles)
// 2. PETALS — Giant pastel lotus blossom cradling real Froggo (pop petals + bloom chord + regrow)
// 3. MOCHI  — Squishy elastic real Tezos Froggo mochi-charms (grab/stretch/fling/boing collisions)
// 4. MEADOW — Plush moss & kinetic sand terrarium (swipe to mow/carve & reveal hidden Froggo art + hovering bee)
// 5. CHIMES — Suspended elastic glass droplet strings around Froggo (swipe to bend & chime pentatonic bells)

import { PENTATONIC } from './audio.js';

const FROGGO_IDS = ['1710', '420', '2360', '1648', '294', '777', '1482', '2078'];

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }

export class FroggoToyStage {
  constructor(canvas, { audio, duplex, onProgress, onToyHint }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.audio = audio;
    this.duplex = duplex;
    this.onProgress = onProgress;
    this.onToyHint = onToyHint;

    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.theme = 'day'; // 'day' | 'night'
    this.zoomed = false;
    this.focusMode = false;

    this.activeToy = 'jelly'; // jelly | petals | mochi | meadow | chimes
    this.activeFroggoId = '1710';
    this.round = 1;
    this.progress = 0; // 0..100 per round

    // Loaded actual original Froggo images
    this.images = {};
    this.imagesReady = false;
    this._loadFroggos();

    // Pointer state
    this.pointer = { down: false, x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, px: 0, py: 0 };
    this.spaceHeld = false;
    this.time = 0;

    // Shared floating micro-rewards (iridescent bubbles, sparkles, tiny flowers, music notes)
    this.particles = [];
    this.buddies = []; // tiny smiling flowers/mushrooms that sprout around the spotlight

    // Vocal / Duplex reactivity (0..1)
    this.voicePulse = 0;
    this.userVoicePulse = 0;

    // --- Toy 1: JELLY state ---
    this.jelly = {
      squash: 0, squashV: 0,
      shear: 0, shearV: 0,
      topLag: 0, topLagV: 0,
      charge: 0,
      wobblePhase: 0,
      holding: false,
      happyTimer: 0,
      flavorIdx: 0,
    };
    this.jellyFlavors = [
      { top: '#F06A82', mid: '#F7C95B', glow: 'rgba(255, 194, 71, 0.55)', name: 'Peach Matcha' },
      { top: '#78C7A4', mid: '#E8F29A', glow: 'rgba(130, 224, 170, 0.52)', name: 'Pond Matcha' },
      { top: '#A98CF5', mid: '#F7A8C4', glow: 'rgba(195, 155, 255, 0.52)', name: 'Taro Berry' },
      { top: '#6BB8F0', mid: '#F9D976', glow: 'rgba(120, 195, 255, 0.52)', name: 'Sky Yuzu' },
    ];

    // --- Toy 2: PETALS state ---
    this.petals = {
      items: [],
      bloomScale: 1,
      bloomV: 0,
      hueShift: 0,
      centerSquish: 0,
      centerV: 0,
    };

    // --- Toy 3: MOCHI state ---
    this.mochis = [];
    this.draggedMochi = null;

    // --- Toy 4: MEADOW state ---
    this.meadow = {
      maskCanvas: document.createElement('canvas'),
      maskCtx: null,
      mownGrid: new Uint8Array(24 * 24),
      mownPct: 0,
      tufts: [],
      beeAngle: 0,
      revealFroggoId: '1648',
      celebrated: false,
    };
    this.meadow.maskCanvas.width = 480;
    this.meadow.maskCanvas.height = 480;
    this.meadow.maskCtx = this.meadow.maskCanvas.getContext('2d');

    // --- Toy 5: CHIMES state ---
    this.chimes = {
      strings: [],
      froggoBob: 0,
      froggoV: 0,
    };

    this._initPetals();
    this._initMochis();
    this._initMeadow();
    this._initChimes();
    this._bindEvents();
    this.resize();
    this._loop();
  }

  _loadFroggos() {
    let loaded = 0;
    FROGGO_IDS.forEach((id) => {
      const img = new Image();
      img.onload = () => {
        loaded++;
        if (loaded === FROGGO_IDS.length) this.imagesReady = true;
      };
      img.src = `./froggos/${id}.png`;
      this.images[id] = img;
    });
  }

  setTheme(theme) {
    this.theme = theme;
  }

  setZoom(zoomed) {
    this.zoomed = zoomed;
  }

  setFocusMode(focus) {
    this.focusMode = focus;
  }

  setFroggo(id) {
    if (FROGGO_IDS.includes(id)) {
      this.activeFroggoId = id;
      this.jelly.squashV -= 0.16;
      this.spawnBurst(this.w / 2, this.h / 2, 10, 'sparkle');
    }
  }

  setToy(toy) {
    this.activeToy = toy;
    this.audio.setSandVelocity(0);
    if (toy === 'petals' && this.petals.items.every((p) => p.popped)) this._initPetals();
    if (toy === 'meadow' && this.meadow.mownPct >= 95) this._initMeadow();
    if (toy === 'chimes') this._initChimes();
    if (toy === 'mochi' && !this.mochis.length) this._initMochis();
    this.spawnBurst(this.w / 2, this.h / 2, 8, 'bubble');
    this._emitHint();
  }

  resetCurrentToy() {
    this.audio.ensure();
    if (this.activeToy === 'jelly') {
      this.jelly.flavorIdx = (this.jelly.flavorIdx + 1) % this.jellyFlavors.length;
      this.jelly.squashV = -0.22;
      this.jelly.charge = 0;
      this.audio.playJellyWobble(this.jelly.flavorIdx * 2, 0.9, false);
    } else if (this.activeToy === 'petals') {
      this.petals.hueShift = (this.petals.hueShift + 55) % 360;
      this._initPetals();
      this.audio.playBloomChord();
    } else if (this.activeToy === 'mochi') {
      this._initMochis();
      this.audio.playSquish(0, 0.9, false);
    } else if (this.activeToy === 'meadow') {
      const nextIdx = (FROGGO_IDS.indexOf(this.meadow.revealFroggoId) + 1) % FROGGO_IDS.length;
      this.meadow.revealFroggoId = FROGGO_IDS[nextIdx];
      this._initMeadow();
      this.audio.playPebble(4, false);
    } else if (this.activeToy === 'chimes') {
      this._initChimes();
      this.audio.playBloomChord();
    }
    this.buddies = [];
    this.spawnBurst(this.w / 2, this.h / 2, 14, 'sparkle');
  }

  setVoiceLevels(aiLevel, userLevel) {
    this.voicePulse = lerp(this.voicePulse, aiLevel || 0, 0.35);
    this.userVoicePulse = lerp(this.userVoicePulse, userLevel || 0, 0.35);
    if (aiLevel > 0.45 && Math.random() < 0.25) {
      this.spawnBurst(this.w / 2 + (Math.random() - 0.5) * 140, this.h / 2 - 40, 1, 'note');
    }
  }

  pulseFromSequencer(stepIdx, slot) {
    if (!slot) return;
    // Gentle sympathetic bounce on every planted beat!
    this.jelly.squashV -= 0.025;
    this.petals.centerV -= 0.03;
    this.chimes.froggoV -= 0.035;
    if (this.mochis.length) {
      const m = this.mochis[stepIdx % this.mochis.length];
      if (m) m.squashV -= 0.08;
    }
  }

  _advanceProgress(amount, verbLabel) {
    this.progress += amount;
    if (this.progress >= 100) {
      this.progress = 0;
      this.round++;
      this.audio.playBloomChord();
      this._spawnPondBuddy();
      this.spawnBurst(this.w / 2, this.h / 2, 18, 'sparkle');
    }
    this.onProgress?.({
      round: this.round,
      progress: Math.round(this.progress),
      verb: verbLabel,
      toy: this.activeToy,
    });
  }

  _emitHint() {
    const hints = {
      jelly: { title: 'Froggo Jelly', hint: 'Hold & drag to squish, release to plop', key: 'Hold Space, then release' },
      petals: { title: 'Lily Pop', hint: 'Tap or swipe petals to grow a melody', key: 'Press Space to pop a petal' },
      mochi: { title: 'Mochi Froggos', hint: 'Grab, stretch & fling Froggos to bounce', key: 'Press Space to boing all' },
      meadow: { title: 'Moss Reveal', hint: 'Swipe plush grass to uncover a Froggo', key: 'Press Space to brush a swath' },
      chimes: { title: 'Bell Chimes', hint: 'Drag across glowing strings to chime', key: 'Press Space to strum a chord' },
    };
    this.onToyHint?.(hints[this.activeToy]);
  }

  _spawnPondBuddy() {
    const angle = Math.random() * Math.PI * 2;
    const rad = Math.min(this.w, this.h) * (0.28 + Math.random() * 0.11);
    const kind = Math.random() < 0.55 ? 'flower' : 'mushroom';
    this.buddies.push({
      x: this.w / 2 + Math.cos(angle) * rad,
      y: this.h / 2 + Math.sin(angle) * rad * 0.78,
      kind,
      scale: 0.01,
      targetScale: 0.8 + Math.random() * 0.45,
      color: PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)].color,
      phase: Math.random() * 6.28,
    });
    if (this.buddies.length > 9) this.buddies.shift();
  }

  spawnBurst(x, y, count = 8, kind = 'bubble') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.2 + Math.random() * 4.4;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (kind === 'bubble' ? 1.8 : 1.2),
        size: kind === 'bubble' ? 9 + Math.random() * 14 : 5 + Math.random() * 7,
        life: 1,
        decay: kind === 'bubble' ? 0.012 + Math.random() * 0.008 : 0.02 + Math.random() * 0.015,
        kind,
        color: PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)].color,
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.12,
      });
    }
  }

  _heroScale() {
    const base = Math.min(this.h * (this.focusMode ? 0.78 : 0.62), this.w * 0.82);
    return base * (this.zoomed ? 1.15 : 1.0);
  }

  // ---------- INIT INDIVIDUAL TOYS ----------
  _initPetals() {
    const count = 10;
    this.petals.items = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
      this.petals.items.push({
        idx: i,
        angle,
        popped: false,
        popAnim: 0,
        ox: 0, oy: 0, vx: 0, vy: 0, rot: 0,
        wobble: 0,
        color: PENTATONIC[i % PENTATONIC.length].color,
      });
    }
    this.petals.bloomScale = 0.25;
    this.petals.bloomV = 0.12;
  }

  _initMochis() {
    const ids = ['1710', '420', '2360', '1648', '294', '777'];
    const cx = this.w / 2;
    const cy = this.h / 2;
    const ring = Math.min(this.w, this.h) * 0.2;
    this.mochis = ids.map((id, i) => {
      const a = (i / ids.length) * Math.PI * 2 - Math.PI / 2;
      return {
        id,
        noteIdx: i % 8,
        x: cx + Math.cos(a) * ring,
        y: cy + Math.sin(a) * ring * 0.82,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        r: Math.max(44, Math.min(68, Math.min(this.w, this.h) * 0.088)),
        squash: 0,
        squashV: 0,
        rot: (Math.random() - 0.5) * 0.16,
        vrot: 0,
        color: PENTATONIC[i % PENTATONIC.length].color,
      };
    });
  }

  _initMeadow() {
    this.meadow.mownGrid.fill(0);
    this.meadow.mownPct = 0;
    this.meadow.celebrated = false;
    const ctx = this.meadow.maskCtx;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, 480, 480);

    // Rich lush velvety meadow turf gradient
    const g = ctx.createRadialGradient(200, 160, 20, 240, 240, 260);
    g.addColorStop(0, '#9AD48E');
    g.addColorStop(0.65, '#6FB870');
    g.addColorStop(1, '#52995A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 480, 480);

    // Draw plush tactile grass blades + tiny wildflowers onto the turf mask
    this.meadow.tufts = [];
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * 480;
      const y = Math.random() * 480;
      ctx.strokeStyle = i % 3 === 0 ? '#BCE6A5' : '#4E9456';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y + 8);
      ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 8, y, x + (Math.random() - 0.5) * 10, y - 9);
      ctx.stroke();
      if (i % 16 === 0) {
        ctx.fillStyle = i % 32 === 0 ? '#FFF7D6' : '#FFD166';
        ctx.beginPath();
        ctx.arc(x, y - 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  _initChimes() {
    const count = 8;
    this.chimes.strings = [];
    for (let i = 0; i < count; i++) {
      this.chimes.strings.push({
        idx: i,
        noteIdx: i,
        color: PENTATONIC[i].color,
        amp: 0,
        ampV: 0,
        glow: 0,
        lastHit: 0,
      });
    }
  }

  // ---------- EVENTS ----------
  _bindEvents() {
    window.addEventListener('resize', () => this.resize());

    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      this.canvas.setPointerCapture(e.pointerId);
      this.audio.ensure();
      const p = getPos(e);
      this.pointer.down = true;
      this.pointer.x = this.pointer.sx = this.pointer.px = p.x;
      this.pointer.y = this.pointer.sy = this.pointer.py = p.y;
      this.pointer.vx = this.pointer.vy = 0;
      this._onPointerDown(p.x, p.y);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const p = getPos(e);
      this.pointer.vx = p.x - this.pointer.x;
      this.pointer.vy = p.y - this.pointer.y;
      this.pointer.px = this.pointer.x;
      this.pointer.py = this.pointer.y;
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      if (this.pointer.down) {
        this._onPointerMove(p.x, p.y);
      }
    });

    const endPointer = () => {
      if (!this.pointer.down) return;
      this.pointer.down = false;
      this._onPointerUp();
    };
    this.canvas.addEventListener('pointerup', endPointer);
    this.canvas.addEventListener('pointercancel', endPointer);

    // Keyboard accessibility (mirrors plop.toys Spacebar interactions!)
    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        this.audio.ensure();
        this.spaceHeld = true;
        if (this.activeToy === 'jelly') {
          this.jelly.holding = true;
          this.audio.playJellyWobble(1, 0.55, false);
        } else if (this.activeToy === 'petals') {
          const next = this.petals.items.find((p) => !p.popped);
          if (next) this._popPetal(next);
          else this._initPetals();
        } else if (this.activeToy === 'mochi') {
          this.mochis.forEach((m, i) => {
            m.vy -= 8 + Math.random() * 4;
            m.squashV -= 0.25;
            if (i === 0) this.audio.playSquish(Math.floor(Math.random() * 8), 0.9, true);
          });
          this._advanceProgress(18, 'Boing!');
          this.duplex.notifyGesture('squish', 'Bounced all Mochi Froggos together');
        } else if (this.activeToy === 'meadow') {
          this._mowRowAuto();
        } else if (this.activeToy === 'chimes') {
          this.chimes.strings.forEach((s, i) => {
            setTimeout(() => {
              s.ampV += (i % 2 ? 1 : -1) * 16;
              s.glow = 1;
              this.audio.playChime(s.noteIdx, i === 0 || i === 4);
            }, i * 55);
          });
          this._advanceProgress(22, 'Strum!');
          this.duplex.notifyGesture('chime', 'Strummed all eight Froggo chimes');
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' && this.spaceHeld) {
        this.spaceHeld = false;
        if (this.activeToy === 'jelly' && this.jelly.holding) {
          this._releaseJelly();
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

  // ---------- POINTER HANDLERS ----------
  _onPointerDown(x, y) {
    const cx = this.w / 2;
    const cy = this.h / 2;

    if (this.activeToy === 'jelly') {
      this.jelly.holding = true;
      this.jelly.squashV += 0.14;
      this.audio.playJellyWobble(Math.floor(Math.random() * 8), 0.5, false);
      this.spawnBurst(x, y, 4, 'bubble');
      return;
    }

    if (this.activeToy === 'petals') {
      this._tryHitPetal(x, y);
      if (Math.hypot(x - cx, y - cy) < this._heroScale() * 0.22) {
        this.petals.centerV -= 0.18;
        this.audio.playSquish(0, 0.7, true);
        this.spawnBurst(cx, cy, 6, 'bubble');
      }
      return;
    }

    if (this.activeToy === 'mochi') {
      // Check hit on any mochi Froggo
      let hit = null;
      for (let i = this.mochis.length - 1; i >= 0; i--) {
        const m = this.mochis[i];
        if (Math.hypot(x - m.x, y - m.y) <= m.r * 1.15) {
          hit = m;
          break;
        }
      }
      if (hit) {
        this.draggedMochi = hit;
        hit.squashV += 0.22;
        this.audio.playSquish(hit.noteIdx, 0.9, true);
        this.spawnBurst(hit.x, hit.y, 6, 'bubble');
        this._advanceProgress(14, `Squish #${hit.id}`);
        this.duplex.notifyGesture('squish', `Grabbed and squished Froggo #${hit.id}`);
      } else {
        // Plop a fresh Froggo mochi right where they tapped!
        const nextId = FROGGO_IDS[this.mochis.length % FROGGO_IDS.length];
        const noteIdx = Math.floor(Math.random() * 8);
        const fresh = {
          id: nextId,
          noteIdx,
          x, y,
          vx: (Math.random() - 0.5) * 4,
          vy: -5,
          r: Math.max(44, Math.min(64, Math.min(this.w, this.h) * 0.082)),
          squash: -0.35,
          squashV: 0.2,
          rot: 0, vrot: (Math.random() - 0.5) * 0.08,
          color: PENTATONIC[noteIdx].color,
        };
        this.mochis.push(fresh);
        if (this.mochis.length > 10) this.mochis.shift();
        this.audio.playSquish(noteIdx, 1.0, true);
        this.spawnBurst(x, y, 8, 'sparkle');
        this._advanceProgress(16, `Plop #${nextId}!`);
        this.duplex.notifyGesture('squish', `Plopped new Froggo #${nextId} into the pond`);
      }
      return;
    }

    if (this.activeToy === 'meadow') {
      this._mowAt(x, y);
      return;
    }

    if (this.activeToy === 'chimes') {
      this._tryStrumChimes(x, y, x, y);
    }
  }

  _onPointerMove(x, y) {
    if (this.activeToy === 'jelly' && this.jelly.holding) {
      const dx = clamp((x - this.pointer.sx) / (this._heroScale() * 0.65), -0.55, 0.55);
      this.jelly.shear = lerp(this.jelly.shear, dx, 0.35);
      if (Math.random() < 0.14) {
        this.spawnBurst(this.w / 2 + (Math.random() - 0.5) * 140, this.h / 2 - 20, 1, 'bubble');
      }
      return;
    }

    if (this.activeToy === 'petals') {
      this._tryHitPetal(x, y);
      return;
    }

    if (this.activeToy === 'mochi' && this.draggedMochi) {
      this.draggedMochi.x = lerp(this.draggedMochi.x, x, 0.45);
      this.draggedMochi.y = lerp(this.draggedMochi.y, y, 0.45);
      this.draggedMochi.vx = this.pointer.vx * 0.72;
      this.draggedMochi.vy = this.pointer.vy * 0.72;
      return;
    }

    if (this.activeToy === 'meadow') {
      this._mowAt(x, y);
      const speed = Math.hypot(this.pointer.vx, this.pointer.vy);
      this.audio.setSandVelocity(speed);
      return;
    }

    if (this.activeToy === 'chimes') {
      this._tryStrumChimes(this.pointer.px, this.pointer.py, x, y);
    }
  }

  _onPointerUp() {
    this.audio.setSandVelocity(0);
    if (this.activeToy === 'jelly' && this.jelly.holding) {
      this._releaseJelly();
    }
    if (this.activeToy === 'mochi' && this.draggedMochi) {
      const m = this.draggedMochi;
      m.vx = clamp(this.pointer.vx * 1.15, -24, 24);
      m.vy = clamp(this.pointer.vy * 1.15, -24, 24);
      m.squashV -= 0.18;
      this.draggedMochi = null;
    }
  }

  _releaseJelly() {
    this.jelly.holding = false;
    const boost = 0.25 + this.jelly.charge * 0.45;
    this.jelly.squashV = -boost;
    this.jelly.shearV = -this.jelly.shear * 0.42;
    this.jelly.happyTimer = 1.4;
    const noteIdx = Math.min(7, Math.floor(this.jelly.charge * 7.99));
    this.audio.playJellyWobble(noteIdx, 0.65 + this.jelly.charge * 0.35, true);
    this.spawnBurst(this.w / 2, this.h / 2 - 20, Math.round(7 + this.jelly.charge * 12), 'bubble');
    this.spawnBurst(this.w / 2, this.h / 2 - 40, 8, 'sparkle');
    this._advanceProgress(18 + this.jelly.charge * 28, `Plop · ${Math.round(this.jelly.charge * 100)}%`);
    this.duplex.notifyGesture('jelly', `Squeezed Froggo jelly to ${Math.round(this.jelly.charge * 100)}% and released with huge wobble`);
    this.jelly.charge = 0;
  }

  _tryHitPetal(x, y) {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const rad = this._heroScale() * 0.36;
    for (const p of this.petals.items) {
      if (p.popped) continue;
      const px = cx + Math.cos(p.angle) * rad;
      const py = cy + Math.sin(p.angle) * rad;
      if (Math.hypot(x - px, y - py) < this._heroScale() * 0.145) {
        this._popPetal(p);
        break;
      }
    }
  }

  _popPetal(p) {
    p.popped = true;
    p.vx = Math.cos(p.angle) * (4.5 + Math.random() * 2.5);
    p.vy = Math.sin(p.angle) * (4.5 + Math.random() * 2.5) - 2.2;
    this.petals.centerV -= 0.12;
    const cx = this.w / 2;
    const cy = this.h / 2;
    const rad = this._heroScale() * 0.36;
    const px = cx + Math.cos(p.angle) * rad;
    const py = cy + Math.sin(p.angle) * rad;
    this.audio.playPetalPop(p.idx % 8, true);
    this.spawnBurst(px, py, 7, 'bubble');
    this._advanceProgress(12, 'Pop!');
    this.duplex.notifyGesture('petal', `Popped pastel lotus petal #${p.idx + 1}`);

    // If all popped, bloom fresh lotus!
    if (this.petals.items.every((item) => item.popped)) {
      setTimeout(() => {
        this.audio.playBloomChord();
        this.petals.hueShift = (this.petals.hueShift + 45) % 360;
        this._initPetals();
        this.spawnBurst(cx, cy, 18, 'sparkle');
      }, 650);
    }
  }

  _mowAt(x, y) {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const size = this._heroScale() * 0.78;
    const half = size / 2;
    if (x < cx - half || x > cx + half || y < cy - half || y > cy + half) return;

    const u = ((x - (cx - half)) / size) * 480;
    const v = ((y - (cy - half)) / size) * 480;
    const ctx = this.meadow.maskCtx;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const rg = ctx.createRadialGradient(u, v, 8, u, v, 44);
    rg.addColorStop(0, 'rgba(0,0,0,1)');
    rg.addColorStop(0.75, 'rgba(0,0,0,0.85)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(u, v, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Update mown coverage grid
    const gx = clamp(Math.floor((u / 480) * 24), 0, 23);
    const gy = clamp(Math.floor((v / 480) * 24), 0, 23);
    let newlyCleared = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = gx + dx;
        const ny = gy + dy;
        if (nx >= 0 && nx < 24 && ny >= 0 && ny < 24) {
          const idx = ny * 24 + nx;
          if (!this.meadow.mownGrid[idx]) {
            this.meadow.mownGrid[idx] = 1;
            newlyCleared++;
          }
        }
      }
    }

    if (newlyCleared > 0) {
      let total = 0;
      for (let i = 0; i < this.meadow.mownGrid.length; i++) total += this.meadow.mownGrid[i];
      this.meadow.mownPct = Math.round((total / this.meadow.mownGrid.length) * 100);
      if (Math.random() < 0.35) {
        this.spawnBurst(x, y, 2, 'sparkle');
        this.audio.playPebble(Math.floor((gx / 24) * 8), Math.random() < 0.3);
      }
      this._advanceProgress(newlyCleared * 0.55, `${this.meadow.mownPct}% revealed`);
      if (this.meadow.mownPct >= 78 && !this.meadow.celebrated) {
        this.meadow.celebrated = true;
        this.audio.playBloomChord();
        this.spawnBurst(cx, cy, 20, 'bubble');
        this.duplex.notifyGesture('sand', `Revealed hidden Froggo #${this.meadow.revealFroggoId} beneath the meadow`);
      } else if (Math.random() < 0.08) {
        this.duplex.notifyGesture('sand', `Brushing plush moss (${this.meadow.mownPct}% revealed)`);
      }
    }
  }

  _mowRowAuto() {
    const cx = this.w / 2;
    const cy = this.h / 2;
    const size = this._heroScale() * 0.78;
    const y = cy - size * 0.38 + Math.random() * size * 0.76;
    for (let i = 0; i <= 14; i++) {
      const x = cx - size * 0.42 + (i / 14) * size * 0.84;
      setTimeout(() => this._mowAt(x, y), i * 18);
    }
  }

  _tryStrumChimes(x0, y0, x1, y1) {
    const span = Math.min(this.w * 0.76, this._heroScale() * 1.15);
    const left = this.w / 2 - span / 2;
    const now = performance.now();
    this.chimes.strings.forEach((s, i) => {
      const sx = left + (i / (this.chimes.strings.length - 1)) * span;
      const crossed = (x0 <= sx && x1 >= sx) || (x0 >= sx && x1 <= sx) || Math.abs(x1 - sx) < 16;
      if (crossed && now - s.lastHit > 140) {
        s.lastHit = now;
        const dir = x1 >= x0 ? 1 : -1;
        s.ampV += dir * clamp(Math.abs(x1 - x0) * 0.9 + 12, 10, 26);
        s.glow = 1;
        this.chimes.froggoV -= 0.08;
        this.audio.playChime(s.noteIdx, true);
        this.spawnBurst(sx, y1, 5, 'sparkle');
        this._advanceProgress(11, PENTATONIC[s.noteIdx].name);
        this.duplex.notifyGesture('chime', `Strummed ${PENTATONIC[s.noteIdx].name} glass chime`);
      }
    });
  }

  // ---------- MAIN LOOP ----------
  _loop() {
    this.time += 0.016;
    this._update();
    this._render();
    requestAnimationFrame(() => this._loop());
  }

  _update() {
    // 1. Jelly spring physics
    if (this.jelly.holding) {
      this.jelly.charge = clamp(this.jelly.charge + 0.014, 0, 1);
      const targetSquash = 0.24 + this.jelly.charge * 0.22;
      this.jelly.squashV += (targetSquash - this.jelly.squash) * 0.22;
      this.jelly.squashV *= 0.72;
      this.jelly.squash += this.jelly.squashV;
      if (Math.random() < 0.08) {
        this.onProgress?.({
          round: this.round,
          progress: Math.round(this.progress),
          verb: `Hold · ${Math.round(this.jelly.charge * 100)}%`,
          toy: 'jelly',
        });
      }
    } else {
      const voiceSquash = -this.voicePulse * 0.14;
      this.jelly.squashV += (voiceSquash - this.jelly.squash) * 0.18;
      this.jelly.squashV *= 0.84;
      this.jelly.squash += this.jelly.squashV;

      this.jelly.shearV += (0 - this.jelly.shear) * 0.14;
      this.jelly.shearV *= 0.82;
      this.jelly.shear += this.jelly.shearV;
    }
    this.jelly.topLagV += (this.jelly.shear * 1.35 - this.jelly.topLag) * 0.12;
    this.jelly.topLagV *= 0.8;
    this.jelly.topLag += this.jelly.topLagV;
    if (this.jelly.happyTimer > 0) this.jelly.happyTimer -= 0.016;

    // 2. Petals spring physics
    this.petals.bloomV += (1 - this.petals.bloomScale) * 0.14;
    this.petals.bloomV *= 0.82;
    this.petals.bloomScale += this.petals.bloomV;

    const pVoice = -this.voicePulse * 0.12;
    this.petals.centerV += (pVoice - this.petals.centerSquish) * 0.18;
    this.petals.centerV *= 0.82;
    this.petals.centerSquish += this.petals.centerV;

    for (const p of this.petals.items) {
      if (p.popped && p.popAnim < 1.2) {
        p.popAnim += 0.03;
        p.ox += p.vx;
        p.oy += p.vy;
        p.vy += 0.14;
        p.rot += 0.09;
      }
    }

    // 3. Mochi physics & collisions
    if (this.activeToy === 'mochi') {
      const cx = this.w / 2;
      const cy = this.h / 2;
      const boundR = Math.min(this.w * 0.43, this.h * 0.36);
      for (let i = 0; i < this.mochis.length; i++) {
        const m = this.mochis[i];
        if (m !== this.draggedMochi) {
          // Gentle gravity-free pond buoyancy + soft centering spring
          m.x += m.vx;
          m.y += m.vy;
          m.vx *= 0.965;
          m.vy *= 0.965;
          m.rot += m.vrot;
          m.vrot *= 0.94;
          const dx = m.x - cx;
          const dy = m.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > boundR) {
            const nx = dx / dist;
            const ny = dy / dist;
            m.x = cx + nx * boundR;
            m.y = cy + ny * boundR;
            m.vx = -m.vx * 0.78;
            m.vy = -m.vy * 0.78;
            m.squashV += 0.18;
            if (Math.hypot(m.vx, m.vy) > 3.2) {
              this.audio.playSquish(m.noteIdx, 0.5, false);
            }
          }
        }
        m.squashV += (-this.voicePulse * 0.08 - m.squash) * 0.2;
        m.squashV *= 0.8;
        m.squash += m.squashV;

        // Pairwise mochi boing!
        for (let j = i + 1; j < this.mochis.length; j++) {
          const b = this.mochis[j];
          const dx = b.x - m.x;
          const dy = b.y - m.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const minD = (m.r + b.r) * 0.94;
          if (d < minD) {
            const overlap = (minD - d) * 0.52;
            const nx = dx / d;
            const ny = dy / d;
            m.x -= nx * overlap;
            m.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            const rel = Math.hypot(m.vx - b.vx, m.vy - b.vy);
            m.vx -= nx * (1.2 + rel * 0.35);
            m.vy -= ny * (1.2 + rel * 0.35);
            b.vx += nx * (1.2 + rel * 0.35);
            b.vy += ny * (1.2 + rel * 0.35);
            if (rel > 3.5) {
              m.squashV += 0.2;
              b.squashV += 0.2;
              this.audio.playSquish((m.noteIdx + b.noteIdx) % 8, 0.65, false);
              this.spawnBurst((m.x + b.x) / 2, (m.y + b.y) / 2, 4, 'bubble');
            }
          }
        }
      }
    }

    // 4. Meadow bee hover
    this.meadow.beeAngle += 0.024;

    // 5. Chimes string vibration
    for (const s of this.chimes.strings) {
      s.ampV += (0 - s.amp) * 0.28;
      s.ampV *= 0.89;
      s.amp += s.ampV;
      s.glow = Math.max(0, s.glow - 0.022);
    }
    this.chimes.froggoV += (-this.voicePulse * 0.1 - this.chimes.froggoBob) * 0.18;
    this.chimes.froggoV *= 0.82;
    this.chimes.froggoBob += this.chimes.froggoV;

    // 6. Particles & micro-buddies
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.kind === 'bubble') {
        p.vy -= 0.03;
        p.vx *= 0.97;
      } else {
        p.vy += 0.06;
      }
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (const b of this.buddies) {
      b.scale = lerp(b.scale, b.targetScale, 0.12);
      b.phase += 0.04;
    }
  }

  // ---------- RENDER ----------
  _render() {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const cx = w / 2;
    const cy = h / 2;

    // Room radial spotlight (authentic plop.toys Daylight / Nightfall room!)
    const bg = ctx.createRadialGradient(cx, cy * 0.92, 40, cx, cy, Math.max(w, h) * 0.72);
    if (this.theme === 'night') {
      bg.addColorStop(0, '#232B47');
      bg.addColorStop(0.55, '#181F36');
      bg.addColorStop(1, '#101528');
    } else {
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.55, '#FFFDF8');
      bg.addColorStop(1, '#F1ECE1');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle ground spotlight shadow / nightlight amber glow beneath hero
    const heroR = this._heroScale() * 0.44;
    const shadowG = ctx.createRadialGradient(cx, cy + heroR * 0.72, 10, cx, cy + heroR * 0.72, heroR * 1.18);
    if (this.theme === 'night') {
      shadowG.addColorStop(0, `rgba(255, 198, 92, ${0.26 + this.jelly.charge * 0.25 + this.voicePulse * 0.2})`);
      shadowG.addColorStop(0.6, 'rgba(255, 175, 65, 0.07)');
      shadowG.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
      shadowG.addColorStop(0, 'rgba(113, 78, 41, 0.16)');
      shadowG.addColorStop(0.65, 'rgba(113, 78, 41, 0.05)');
      shadowG.addColorStop(1, 'rgba(113, 78, 41, 0)');
    }
    ctx.fillStyle = shadowG;
    ctx.beginPath();
    ctx.ellipse(cx, cy + heroR * 0.72, heroR * 1.15, heroR * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Render sprouted micro-buddies around the spotlight
    this._renderBuddies(ctx);

    // Render active tactile toy center-stage
    if (this.activeToy === 'jelly') this._renderJelly(ctx, cx, cy);
    else if (this.activeToy === 'petals') this._renderPetals(ctx, cx, cy);
    else if (this.activeToy === 'mochi') this._renderMochi(ctx);
    else if (this.activeToy === 'meadow') this._renderMeadow(ctx, cx, cy);
    else if (this.activeToy === 'chimes') this._renderChimes(ctx, cx, cy);

    // Floating iridescent soap bubbles, sparkles & musical notes
    this._renderParticles(ctx);
  }

  _renderBuddies(ctx) {
    for (const b of this.buddies) {
      ctx.save();
      ctx.translate(b.x, b.y + Math.sin(b.phase) * 3);
      ctx.scale(b.scale, b.scale);
      if (b.kind === 'flower') {
        ctx.fillStyle = b.color;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 10, Math.sin(a) * 10, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#FFF5CC';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#432B20';
        ctx.beginPath();
        ctx.arc(-2.5, -1, 1.3, 0, Math.PI * 2);
        ctx.arc(2.5, -1, 1.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Cute mini mushroom
        ctx.fillStyle = '#F7EFE1';
        ctx.beginPath();
        ctx.roundRect(-6, 0, 12, 13, 5);
        ctx.fill();
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(0, 1, 13, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-5, -5, 2.5, 0, Math.PI * 2);
        ctx.arc(4, -7, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  _drawClippedFroggo(ctx, id, x, y, r, alpha = 1) {
    const img = this.images[id] || this.images['1710'];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  // ---------- 1. GIANT GLOSSY FROGGO JELLY DOME ----------
  _renderJelly(ctx, cx, cy) {
    const scale = this._heroScale();
    const rx = scale * 0.44;
    const ry = scale * 0.36;
    const sx = 1 + this.jelly.squash * 0.58;
    const sy = 1 - this.jelly.squash * 0.44;
    const flavor = this.jellyFlavors[this.jelly.flavorIdx];

    ctx.save();
    // Anchor at the base of the jelly so squashing pancakes downward onto the room floor!
    const baseY = cy + ry * 0.78;
    ctx.translate(cx, baseY);
    ctx.transform(sx, 0, this.jelly.shear * 0.55, sy, 0, 0);

    // Scalloped pudding-dome silhouette (8 soft lobes!)
    const lobes = 7;
    ctx.beginPath();
    const topW = rx * 0.72;
    const botW = rx * 1.05;
    const domeH = ry * 1.65;
    ctx.moveTo(-botW, 0);
    // Scalloped bottom base edge
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = lerp(-botW, botW, t);
      const wave = Math.sin(t * Math.PI * lobes) * 8;
      const y = Math.sin(t * Math.PI) * 22 + wave * Math.sin(t * Math.PI);
      ctx.lineTo(x, y);
    }
    // Right glossy flank curving to rounded pudding crown
    ctx.bezierCurveTo(botW * 1.04, -domeH * 0.48, topW * 1.12, -domeH * 0.96, topW * 0.65, -domeH);
    ctx.quadraticCurveTo(0, -domeH * 1.08, -topW * 0.65, -domeH);
    ctx.bezierCurveTo(-topW * 1.12, -domeH * 0.96, -botW * 1.04, -domeH * 0.48, -botW, 0);
    ctx.closePath();

    // Lush translucent jelly gradient + golden charge glow rising from base
    const jGrad = ctx.createLinearGradient(0, -domeH, 0, 26);
    jGrad.addColorStop(0, flavor.top);
    jGrad.addColorStop(0.42, flavor.top);
    jGrad.addColorStop(0.54, flavor.mid);
    jGrad.addColorStop(1, this.jelly.charge > 0.05 ? '#FFD447' : flavor.mid);
    ctx.fillStyle = jGrad;
    ctx.fill();

    // Clip interior for real Froggo + golden charge aura + specular shine
    ctx.save();
    ctx.clip();

    // Vertical pudding flutes
    for (let i = -3; i <= 3; i++) {
      const fx = i * (botW * 0.3);
      const fg = ctx.createLinearGradient(fx - 20, 0, fx + 20, 0);
      fg.addColorStop(0, 'rgba(255,255,255,0)');
      fg.addColorStop(0.5, 'rgba(255,255,255,0.22)');
      fg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(fx - 20, -domeH, 40, domeH + 35);
    }

    // Golden charge fill rising from the bottom as you hold!
    if (this.jelly.charge > 0.02) {
      const chH = (domeH + 30) * this.jelly.charge;
      const cg = ctx.createLinearGradient(0, 26 - chH, 0, 26);
      cg.addColorStop(0, 'rgba(255, 240, 140, 0.05)');
      cg.addColorStop(0.5, 'rgba(255, 214, 70, 0.42)');
      cg.addColorStop(1, 'rgba(255, 178, 36, 0.65)');
      ctx.fillStyle = cg;
      ctx.fillRect(-botW * 1.2, 26 - chH, botW * 2.4, chH + 10);
    }

    // REAL ORIGINAL FROGGO suspended inside the glossy jelly dome!
    const frogR = Math.min(rx, ry) * 0.56;
    const frogY = -domeH * 0.44 + Math.sin(this.time * 2.4) * 4;
    // Soft white halo ring behind the real Froggo
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.arc(0, frogY, frogR + 7, 0, Math.PI * 2);
    ctx.fill();
    this._drawClippedFroggo(ctx, this.activeFroggoId, 0, frogY, frogR, 0.94);

    // Glossy translucent jelly glass reflection over the Froggo
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-rx * 0.36, -domeH * 0.68, rx * 0.22, ry * 0.32, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.beginPath();
    ctx.ellipse(-rx * 0.44, -domeH * 0.78, rx * 0.09, ry * 0.14, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle crisp espresso-tinted outer rim
    ctx.strokeStyle = this.theme === 'night' ? 'rgba(255,240,210,0.22)' : 'rgba(92,56,36,0.14)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Secondary-inertia whipped lily-cream + glossy cherry topper (just like plop.toys!)
    ctx.save();
    ctx.translate(this.jelly.topLag * 38, -domeH * 0.98);
    ctx.rotate(this.jelly.topLag * 0.4);

    // Cream swirl puffs
    ctx.fillStyle = '#FFF9EF';
    ctx.shadowColor = 'rgba(90,50,30,0.15)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(0, -6, rx * 0.34, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -19, rx * 0.25, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -30, rx * 0.14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Glossy red cherry + little green leaf
    const cherryR = Math.max(16, rx * 0.13);
    const cg = ctx.createRadialGradient(-5, -48, 2, 0, -43, cherryR);
    cg.addColorStop(0, '#FF8C94');
    cg.addColorStop(0.5, '#EA3C53');
    cg.addColorStop(1, '#A61C31');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, -43, cherryR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.ellipse(-cherryR * 0.32, -43 - cherryR * 0.34, cherryR * 0.24, cherryR * 0.14, -0.5, 0, Math.PI * 2);
    ctx.fill();
    // Stem + leaf
    ctx.strokeStyle = '#4B8B3B';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -43 - cherryR * 0.85);
    ctx.quadraticCurveTo(8, -43 - cherryR * 2.1, 22, -43 - cherryR * 2.35);
    ctx.stroke();
    ctx.fillStyle = '#6DC058';
    ctx.beginPath();
    ctx.ellipse(-10, -43 - cherryR * 1.9, 16, 8, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // ---------- 2. LILY POP PETALS ----------
  _renderPetals(ctx, cx, cy) {
    const scale = this._heroScale() * this.petals.bloomScale;
    const rad = scale * 0.36;

    // Soft lily pad halo behind blossom
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = this.theme === 'night' ? 'rgba(92, 178, 128, 0.24)' : 'rgba(130, 198, 140, 0.32)';
    ctx.beginPath();
    ctx.arc(0, 0, scale * 0.48, 0.2, Math.PI * 2 - 0.12);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    // Draw each plush tactile petal
    for (const p of this.petals.items) {
      if (p.popped && p.popAnim >= 1.15) continue;
      ctx.save();
      const px = Math.cos(p.angle) * rad + p.ox;
      const py = Math.sin(p.angle) * rad + p.oy;
      ctx.translate(px, py);
      ctx.rotate(p.angle + Math.PI / 2 + p.rot);
      ctx.globalAlpha = p.popped ? Math.max(0, 1 - p.popAnim) : 1;

      const pw = scale * 0.14;
      const ph = scale * 0.21;
      const g = ctx.createRadialGradient(-pw * 0.2, -ph * 0.2, 4, 0, 0, ph);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.28, p.color);
      g.addColorStop(1, p.color);
      ctx.fillStyle = g;
      ctx.shadowColor = 'rgba(67,43,32,0.14)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.ellipse(0, 0, pw, ph, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Glossy highlight dot
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(-pw * 0.26, -ph * 0.3, pw * 0.22, ph * 0.2, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Center Frog Cushion (real original Froggo!)
    const csx = 1 + this.petals.centerSquish * 0.4;
    const csy = 1 - this.petals.centerSquish * 0.35;
    ctx.scale(csx, csy);
    const frogR = scale * 0.21;
    ctx.fillStyle = '#FFF6D6';
    ctx.shadowColor = 'rgba(67,43,32,0.18)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(0, 0, frogR + 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    this._drawClippedFroggo(ctx, this.activeFroggoId, 0, 0, frogR);
    ctx.restore();
  }

  // ---------- 3. MOCHI FROGGOS ----------
  _renderMochi(ctx) {
    // Subtle pond ring guide
    const cx = this.w / 2;
    const cy = this.h / 2;
    const ringR = Math.min(this.w * 0.44, this.h * 0.37);
    ctx.save();
    ctx.strokeStyle = this.theme === 'night' ? 'rgba(255,245,220,0.09)' : 'rgba(67,43,32,0.08)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 12]);
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    for (const m of this.mochis) {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.rot);
      const sx = 1 + m.squash * 0.42 + (m === this.draggedMochi ? Math.min(0.28, Math.abs(this.pointer.vx) * 0.014) : 0);
      const sy = 1 - m.squash * 0.36 + (m === this.draggedMochi ? Math.min(0.28, Math.abs(this.pointer.vy) * 0.014) : 0);
      ctx.scale(sx, sy);

      // Soft pillow shadow + glossy pastel rim
      ctx.shadowColor = this.theme === 'night' ? 'rgba(0,0,0,0.45)' : 'rgba(85,55,30,0.18)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 7;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(0, 0, m.r + 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Exact original Froggo inside mochi cushion!
      this._drawClippedFroggo(ctx, m.id, 0, 0, m.r);

      // Glossy top mochi sheen
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      ctx.ellipse(-m.r * 0.32, -m.r * 0.38, m.r * 0.3, m.r * 0.16, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Tiny token tag pill
      ctx.fillStyle = 'rgba(255, 253, 248, 0.92)';
      ctx.beginPath();
      ctx.roundRect(-24, m.r - 12, 48, 19, 9);
      ctx.fill();
      ctx.fillStyle = '#432B20';
      ctx.font = '700 10px "Fredoka", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`#${m.id}`, 0, m.r - 2);
      ctx.restore();
    }
  }

  // ---------- 4. MEADOW MOSS REVEAL ----------
  _renderMeadow(ctx, cx, cy) {
    const size = this._heroScale() * 0.78;
    const half = size / 2;

    ctx.save();
    // Wooden rounded planter tray frame (plop.toys Meadow style!)
    ctx.shadowColor = this.theme === 'night' ? 'rgba(0,0,0,0.48)' : 'rgba(85,55,30,0.22)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#DFC498';
    ctx.beginPath();
    ctx.roundRect(cx - half - 14, cy - half - 14, size + 28, size + 28, 44);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Clip inner square
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cx - half, cy - half, size, size, 32);
    ctx.clip();

    // Underneath: Exact original Froggo artwork waiting to be revealed!
    const img = this.images[this.meadow.revealFroggoId] || this.images['1648'];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, cx - half, cy - half, size, size);
    }

    // Overtop: Swipeable plush meadow turf mask
    ctx.drawImage(this.meadow.maskCanvas, cx - half, cy - half, size, size);
    ctx.restore();

    // Inner planter bevel rim
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - half, cy - half, size, size, 32);
    ctx.stroke();

    // Hovering chubby bee buddy!
    const bx = cx + Math.cos(this.meadow.beeAngle) * (half * 0.72);
    const by = cy + Math.sin(this.meadow.beeAngle * 1.4) * (half * 0.56);
    ctx.save();
    ctx.translate(bx, by);
    // Wings
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.ellipse(-4, -9, 7, 5, -0.4 + Math.sin(this.time * 32) * 0.25, 0, Math.PI * 2);
    ctx.ellipse(4, -9, 7, 5, 0.4 - Math.sin(this.time * 32) * 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Chubby bee body
    ctx.fillStyle = '#FFD147';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#432B20';
    ctx.fillRect(-3, -8, 3, 16);
    ctx.fillRect(3, -7, 3, 14);
    ctx.restore();

    ctx.restore();
  }

  // ---------- 5. CHIMES (ELASTIC BELL STRINGS) ----------
  _renderChimes(ctx, cx, cy) {
    const span = Math.min(this.w * 0.74, this._heroScale() * 1.15);
    const left = cx - span / 2;
    const topY = cy - this._heroScale() * 0.42;
    const botY = cy + this._heroScale() * 0.36;

    // Top wooden chime bar
    ctx.save();
    ctx.fillStyle = this.theme === 'night' ? '#364166' : '#E7D8C3';
    ctx.beginPath();
    ctx.roundRect(left - 22, topY - 12, span + 44, 16, 8);
    ctx.fill();

    // Elastic chime strings + glossy hanging beads
    this.chimes.strings.forEach((s, i) => {
      const sx = left + (i / (this.chimes.strings.length - 1)) * span;
      const beadY = lerp(topY + 60, botY - 40, (i % 4) / 3.4);

      ctx.strokeStyle = s.glow > 0.1
        ? s.color
        : (this.theme === 'night' ? 'rgba(255,245,220,0.28)' : 'rgba(67,43,32,0.22)');
      ctx.lineWidth = 2.5 + s.glow * 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, topY + 4);
      ctx.quadraticCurveTo(sx + s.amp, (topY + botY) / 2, sx, botY);
      ctx.stroke();

      // Glossy musical chime droplet on each string
      const bx = sx + s.amp * 0.55;
      const br = 19 + s.glow * 6;
      ctx.save();
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 10 + s.glow * 20;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(bx, beadY, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.beginPath();
      ctx.ellipse(bx - 5, beadY - 6, 5, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#432B20';
      ctx.font = '700 11px "Fredoka", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(PENTATONIC[s.noteIdx].name, bx, beadY + 1);
      ctx.restore();
    });

    // Real Froggo listening blissfully at the base of the chimes!
    const fr = Math.min(54, this._heroScale() * 0.14);
    const fy = botY + 8 + this.chimes.froggoBob * 24;
    ctx.fillStyle = '#FFF9EE';
    ctx.beginPath();
    ctx.arc(cx, fy, fr + 6, 0, Math.PI * 2);
    ctx.fill();
    this._drawClippedFroggo(ctx, this.activeFroggoId, cx, fy, fr);
    ctx.restore();
  }

  _renderParticles(ctx) {
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.kind === 'bubble') {
        // Iridescent soap bubble (plop.toys signature!)
        const bg = ctx.createRadialGradient(-p.size * 0.3, -p.size * 0.3, 1, 0, 0, p.size);
        bg.addColorStop(0, 'rgba(255,255,255,0.85)');
        bg.addColorStop(0.55, 'rgba(220,245,255,0.22)');
        bg.addColorStop(0.85, 'rgba(255,190,235,0.45)');
        bg.addColorStop(1, 'rgba(170,225,255,0.65)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      } else if (p.kind === 'note') {
        ctx.fillStyle = p.color;
        ctx.font = '700 20px system-ui, sans-serif';
        ctx.fillText('♪', -6, 6);
      } else {
        // 4-point sparkle star
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const r = p.size;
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
