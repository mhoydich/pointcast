// Froggo Pond Pachinko — Tactile Musical Marble-Drop Synth with 24 Real Tezos Froggos
// Pure 2D rigid-body bounce physics + Web Audio pentatonic/Rhodes/celesta synthesizer + editable boards

const W = 760;
const H = 940;
const BUCKET_Y = 842;
const LAUNCH_Y = 66;
const BUCKETS = [
  { label: 'I', pts: 100, color: '#38bdf8', chord: [0, 2, 4] },
  { label: 'IV', pts: 200, color: '#34d399', chord: [3, 5, 7] },
  { label: '★ JACKPOT', pts: 500, color: '#f6c445', chord: [0, 2, 4, 7] },
  { label: 'V', pts: 200, color: '#a78bfa', chord: [4, 6, 8] },
  { label: 'vi', pts: 100, color: '#f472b6', chord: [5, 7, 9] },
];

const SCALES = {
  kyoto: {
    name: 'D Maj Pentatonic',
    notes: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0, 987.77, 1174.66],
    wave: 'triangle',
    decay: 0.45,
  },
  rhodes: {
    name: 'F Maj9 Rhodes',
    notes: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 523.25, 587.33, 659.25, 698.46, 783.99],
    wave: 'sine',
    decay: 0.72,
  },
  celesta: {
    name: 'Midnight Lydian',
    notes: [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 739.99],
    wave: 'sine',
    decay: 0.9,
  },
  marimba: {
    name: 'C Sun Marimba',
    notes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
    wave: 'triangle',
    decay: 0.28,
  },
};

const canvas = document.getElementById('pachinkoCanvas');
const ctx = canvas.getContext('2d');
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

const state = {
  preset: 'kyoto',
  scale: 'kyoto',
  tool: 'drop', // drop | peg | bumper | spinner | erase
  soundOn: true,
  autoRain: false,
  gravity: 1.0,
  bounce: 0.78,

  score: 0,
  streak: 0,
  fever: 0, // 0..100
  feverActiveUntil: 0,
  bucketsLit: [false, false, false, false, false],

  froggos: [], // { id, url, img, circleCanvas }
  froggoBase: './froggos',
  mixAllFroggos: true,
  selectedFroggoId: '1710',

  pegs: [], // { x, y, r, type: 'peg'|'bumper'|'spinner', noteIdx, glow, angle, angVel }
  marbles: [], // { x, y, vx, vy, r, frogIdx, angle, angVel, squash, hits, trail[] }
  ripples: [], // { x, y, r, maxR, color, alpha }
  particles: [], // { x, y, vx, vy, r, color, life, maxLife }
  bucketGlow: [0, 0, 0, 0, 0],

  aimX: W / 2,
  isAiming: false,
  lastRainAt: 0,
};

let audioCtx = null;
let masterGain = null;

function ensureAudio() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.28;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playNote(noteIdx, velocity = 0.7, isBumper = false) {
  const ac = ensureAudio();
  if (!ac || !masterGain) return;
  const sc = SCALES[state.scale] || SCALES.kyoto;
  const freq = sc.notes[Math.abs(noteIdx) % sc.notes.length];
  const now = ac.currentTime;

  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = isBumper ? 'sine' : sc.wave;
  osc.frequency.setValueAtTime(freq, now);
  if (isBumper) {
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.09);
  }

  const peak = Math.min(0.45, 0.12 + velocity * 0.26);
  const decay = isBumper ? sc.decay * 1.35 : sc.decay;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + decay + 0.04);

  // Subtle harmonic overtone shimmer for celesta / Rhodes
  if (state.scale === 'celesta' || state.scale === 'rhodes' || isBumper) {
    const ov = ac.createOscillator();
    const og = ac.createGain();
    ov.type = 'sine';
    ov.frequency.setValueAtTime(freq * 2, now);
    og.gain.setValueAtTime(0.0001, now);
    og.gain.exponentialRampToValueAtTime(peak * 0.28, now + 0.01);
    og.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.65);
    ov.connect(og);
    og.connect(masterGain);
    ov.start(now);
    ov.stop(now + decay * 0.7);
  }
}

function playChord(chordIndices) {
  chordIndices.forEach((n, i) => {
    setTimeout(() => playNote(n, 0.85, i === chordIndices.length - 1), i * 38);
  });
}

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
}

// ---------- BOARD PRESETS ----------

function buildPreset(name) {
  state.preset = name;
  const pegs = [];

  if (name === 'kyoto') {
    // Classic diamond lattice with 3 glowing lotus bumpers + 2 bamboo spinners
    const rows = 9;
    for (let row = 0; row < rows; row++) {
      const y = 165 + row * 68;
      const cols = row % 2 === 0 ? 7 : 6;
      const span = cols === 7 ? 560 : 480;
      const startX = (W - span) / 2;
      const step = cols > 1 ? span / (cols - 1) : 0;
      for (let c = 0; c < cols; c++) {
        const x = startX + c * step;
        // Replace 3 hero nodes with Lotus Bumpers
        const isBumper = (row === 2 && c === 3) || (row === 5 && (c === 1 || c === 4));
        const isSpinner = row === 7 && (c === 2 || c === 3);
        pegs.push({
          x,
          y,
          r: isBumper ? 25 : isSpinner ? 14 : 11,
          type: isBumper ? 'bumper' : isSpinner ? 'spinner' : 'peg',
          noteIdx: (c + row) % 11,
          glow: 0,
          angle: 0,
          angVel: 0,
        });
      }
    }
  } else if (name === 'pinball') {
    // High-energy bouncy Lotus Pinball arena
    const bumperCoords = [
      [380, 220], [210, 310], [550, 310],
      [380, 420], [250, 560], [510, 560],
    ];
    bumperCoords.forEach(([x, y], i) => {
      pegs.push({ x, y, r: 28, type: 'bumper', noteIdx: i * 2, glow: 0, angle: 0, angVel: 0 });
    });
    const spinnerCoords = [[160, 440], [600, 440], [380, 650]];
    spinnerCoords.forEach(([x, y], i) => {
      pegs.push({ x, y, r: 14, type: 'spinner', noteIdx: i + 4, glow: 0, angle: i, angVel: 0 });
    });
    // Outer chime guide rails
    for (let i = 0; i < 6; i++) {
      pegs.push({ x: 95 + i * 26, y: 175 + i * 95, r: 10, type: 'peg', noteIdx: i, glow: 0, angle: 0, angVel: 0 });
      pegs.push({ x: W - 95 - i * 26, y: 175 + i * 95, r: 10, type: 'peg', noteIdx: 10 - i, glow: 0, angle: 0, angVel: 0 });
    }
    for (let c = 0; c < 5; c++) {
      pegs.push({ x: 180 + c * 100, y: 740, r: 11, type: 'peg', noteIdx: c * 2, glow: 0, angle: 0, angVel: 0 });
    }
  } else {
    // Zen Rain Loom — wide melodic harp waves
    for (let row = 0; row < 7; row++) {
      const y = 175 + row * 90;
      const cols = 6;
      for (let c = 0; c < cols; c++) {
        const waveY = y + Math.sin(c * 1.15 + row) * 22;
        const x = 115 + c * 106;
        const isSpinner = row === 3 && (c === 1 || c === 4);
        const isBumper = row === 5 && (c === 2 || c === 3);
        pegs.push({
          x,
          y: waveY,
          r: isBumper ? 24 : isSpinner ? 14 : 11,
          type: isBumper ? 'bumper' : isSpinner ? 'spinner' : 'peg',
          noteIdx: c + row,
          glow: 0,
          angle: 0,
          angVel: 0,
        });
      }
    }
  }

  state.pegs = pegs;
  updatePegBadge();
}

function updatePegBadge() {
  $('#pegCountBadge').textContent = `${state.pegs.length} pegs`;
}

// ---------- LOAD 24 REAL TEZOS FROGGOS (ZERO DUPLICATION!) ----------

function makeCircleMarbleCanvas(img) {
  const sz = 128;
  const c = document.createElement('canvas');
  c.width = sz;
  c.height = sz;
  const g = c.getContext('2d');
  g.save();
  g.beginPath();
  g.arc(sz / 2, sz / 2, sz / 2 - 4, 0, Math.PI * 2);
  g.closePath();
  g.clip();
  g.drawImage(img, 0, 0, sz, sz);
  g.restore();

  // Tactile glass marble highlight + brass rim
  const gloss = g.createRadialGradient(sz * 0.34, sz * 0.28, 4, sz * 0.45, sz * 0.45, sz * 0.55);
  gloss.addColorStop(0, 'rgba(255,255,255,0.46)');
  gloss.addColorStop(0.35, 'rgba(255,255,255,0.08)');
  gloss.addColorStop(1, 'rgba(0,0,0,0.18)');
  g.fillStyle = gloss;
  g.beginPath();
  g.arc(sz / 2, sz / 2, sz / 2 - 4, 0, Math.PI * 2);
  g.fill();

  g.strokeStyle = 'rgba(255,255,255,0.72)';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(sz / 2, sz / 2, sz / 2 - 4, 0, Math.PI * 2);
  g.stroke();

  return c;
}

async function loadFroggos() {
  const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  const order = isLocal ? ['./froggos', '../plop/froggos'] : ['../plop/froggos', './froggos'];
  let ids = ['1710', '420', '2360', '1648', '294', '777', '1482', '2078'];

  for (const base of order) {
    try {
      const r = await fetch(`${base}/manifest.json`);
      if (r.ok) {
        const m = await r.json();
        state.froggoBase = base;
        ids = Array.isArray(m) ? m : (m.ids || ids);
        break;
      }
    } catch {}
  }

  const loaded = await Promise.all(
    ids.map(
      (id) =>
        new Promise((resolve) => {
          const url = `${state.froggoBase}/${id}.png`;
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve({ id: String(id), url, img, circleCanvas: makeCircleMarbleCanvas(img) });
          img.onerror = () => resolve(null);
          img.src = url;
        })
    )
  );

  state.froggos = loaded.filter(Boolean);
  renderFroggoGrid();
}

function renderFroggoGrid() {
  const grid = $('#froggoGrid');
  grid.innerHTML = '';
  state.froggos.forEach((f) => {
    const b = document.createElement('button');
    b.className = `frog-tile ${!state.mixAllFroggos && f.id === state.selectedFroggoId ? 'active' : ''}`;
    b.title = `Froggo #${f.id}`;
    b.innerHTML = `<img src="${f.url}" alt="Froggo #${f.id}" loading="lazy" />`;
    b.onclick = () => {
      state.mixAllFroggos = false;
      state.selectedFroggoId = f.id;
      $('#shuffleCrewBtn').classList.remove('active');
      renderFroggoGrid();
      dropFroggo(W / 2 + (Math.random() - 0.5) * 160, LAUNCH_Y);
    };
    grid.appendChild(b);
  });
}

// ---------- DROP FROGGOS ----------

function pickFroggoIndex() {
  if (!state.froggos.length) return 0;
  if (state.mixAllFroggos) return Math.floor(Math.random() * state.froggos.length);
  const idx = state.froggos.findIndex((f) => f.id === state.selectedFroggoId);
  return idx >= 0 ? idx : 0;
}

function dropFroggo(x, y = LAUNCH_Y, vx = (Math.random() - 0.5) * 2.4, vy = 1.2) {
  if (state.marbles.length > 42) state.marbles.shift();
  const clampedX = Math.max(48, Math.min(W - 48, x));
  state.marbles.push({
    x: clampedX,
    y: Math.max(38, Math.min(130, y)),
    vx,
    vy,
    r: 22,
    frogIdx: pickFroggoIndex(),
    angle: 0,
    angVel: vx * 0.03,
    squash: 0,
    hits: 0,
    trail: [],
  });
  spawnRipple(clampedX, Math.max(38, Math.min(130, y)), 48, '#5eead4');
}

function triggerPondStorm(count = 8) {
  ensureAudio();
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = 110 + ((W - 220) * i) / Math.max(1, count - 1) + (Math.random() - 0.5) * 24;
      dropFroggo(x, LAUNCH_Y, (Math.random() - 0.5) * 3.5, 1.5);
    }, i * 110);
  }
}

function spawnRipple(x, y, maxR, color) {
  state.ripples.push({ x, y, r: 8, maxR, color, alpha: 0.9 });
}

function spawnParticles(x, y, color, count = 10) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const sp = 1.6 + Math.random() * 4.2;
    state.particles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.2,
      r: 2.5 + Math.random() * 3.5,
      color,
      life: 1,
      maxLife: 24 + Math.random() * 18,
    });
  }
}

// ---------- PHYSICS STEP ----------

function updateHud() {
  $('#scoreVal').textContent = state.score.toLocaleString();
  $('#streakVal').textContent = `${state.streak}×`;
  const isFever = performance.now() < state.feverActiveUntil;
  $('#feverFill').style.width = `${isFever ? 100 : Math.min(100, state.fever)}%`;
  $('#feverBanner').classList.toggle('hidden', !isFever);
}

function stepPhysics(now) {
  // Auto-rain beat drop
  if (state.autoRain && now - state.lastRainAt > 920) {
    state.lastRainAt = now;
    dropFroggo(120 + Math.random() * (W - 240), LAUNCH_Y);
  }

  const grav = 0.28 * state.gravity;
  const wallLeft = 26;
  const wallRight = W - 26;
  const bucketW = (wallRight - wallLeft) / BUCKETS.length;
  const isFever = now < state.feverActiveUntil;

  // Decay peg glows & spin bamboo paddles
  for (const p of state.pegs) {
    if (p.glow > 0) p.glow = Math.max(0, p.glow - 0.045);
    if (p.type === 'spinner') {
      p.angle += p.angVel + 0.012;
      p.angVel *= 0.96;
    }
  }
  for (let i = 0; i < state.bucketGlow.length; i++) {
    state.bucketGlow[i] = Math.max(0, state.bucketGlow[i] - 0.035);
  }

  // Update Froggo marbles
  for (let i = state.marbles.length - 1; i >= 0; i--) {
    const m = state.marbles[i];
    m.vy += grav;
    m.vx *= 0.997;
    m.vy = Math.min(m.vy, 14);
    m.x += m.vx;
    m.y += m.vy;
    m.angle += m.angVel;
    m.squash *= 0.84;

    m.trail.push({ x: m.x, y: m.y });
    if (m.trail.length > 9) m.trail.shift();

    // Side walls
    if (m.x - m.r < wallLeft) {
      m.x = wallLeft + m.r;
      m.vx = Math.abs(m.vx) * state.bounce;
      m.angVel = m.vy * 0.04;
    } else if (m.x + m.r > wallRight) {
      m.x = wallRight - m.r;
      m.vx = -Math.abs(m.vx) * state.bounce;
      m.angVel = -m.vy * 0.04;
    }

    // Peg, Lotus Bumper & Bamboo Spinner collisions
    for (const p of state.pegs) {
      const dx = m.x - p.x;
      const dy = m.y - p.y;
      const minDist = m.r + (p.type === 'spinner' ? p.r + 12 : p.r);
      const distSq = dx * dx + dy * dy;
      if (distSq < minDist * minDist && distSq > 0.001) {
        const dist = Math.sqrt(distSq);
        const nx = dx / dist;
        const ny = dy / dist;
        m.x = p.x + nx * (minDist + 0.5);
        m.y = p.y + ny * (minDist + 0.5);

        const dot = m.vx * nx + m.vy * ny;
        const boost = p.type === 'bumper' ? 1.32 : p.type === 'spinner' ? 1.08 : state.bounce;
        m.vx = (m.vx - 2 * dot * nx) * boost + (Math.random() - 0.5) * 0.45;
        m.vy = (m.vy - 2 * dot * ny) * boost;
        if (p.type === 'bumper') {
          m.vx = Math.max(-11, Math.min(11, m.vx));
          m.vy = Math.max(-11, Math.min(11, m.vy));
        }
        if (p.type === 'spinner') {
          p.angVel += (m.vx > 0 ? 0.24 : -0.24);
          m.vx += p.angVel * 5;
        }
        m.angVel = m.vx * 0.05;
        m.squash = 0.26;
        m.hits++;

        p.glow = 1;
        const speed = Math.hypot(m.vx, m.vy);
        playNote(p.noteIdx, Math.min(1, speed / 9), p.type === 'bumper');
        spawnRipple(p.x, p.y, p.type === 'bumper' ? 76 : 42, p.type === 'bumper' ? '#f472b6' : '#5eead4');
        spawnParticles(p.x, p.y, p.type === 'bumper' ? '#f472b6' : '#f6c445', p.type === 'bumper' ? 10 : 5);

        const pts = (p.type === 'bumper' ? 35 : 15) * (isFever ? 2 : 1);
        state.score += pts;
        state.streak++;
        if (!isFever) {
          state.fever = Math.min(100, state.fever + (p.type === 'bumper' ? 7 : 3));
          if (state.fever >= 100) {
            state.feverActiveUntil = now + 9000;
            state.fever = 0;
            playChord([0, 2, 4, 7, 9]);
            triggerPondStorm(6);
            showToast('✨ POND FEVER! 2× Points + Free Froggo Cascade!');
          }
        }
        updateHud();
      }
    }

    // Bucket divider posts
    if (m.y > BUCKET_Y - 30) {
      for (let b = 1; b < BUCKETS.length; b++) {
        const px = wallLeft + b * bucketW;
        const dx = m.x - px;
        const dy = m.y - BUCKET_Y;
        const minD = m.r + 7;
        if (dx * dx + dy * dy < minD * minD) {
          const d = Math.max(0.01, Math.hypot(dx, dy));
          m.x = px + (dx / d) * minD;
          m.vx *= -0.7;
        }
      }
    }

    // Landed in bottom harmonic bucket!
    if (m.y > H - 36) {
      const bIdx = Math.max(0, Math.min(BUCKETS.length - 1, Math.floor((m.x - wallLeft) / bucketW)));
      const bucket = BUCKETS[bIdx];
      state.bucketGlow[bIdx] = 1;
      state.bucketsLit[bIdx] = true;
      const bonus = bucket.pts * (isFever ? 2 : 1);
      state.score += bonus;
      playChord(bucket.chord);
      spawnParticles(m.x, H - 52, bucket.color, 18);
      spawnRipple(m.x, H - 52, 95, bucket.color);

      if (state.bucketsLit.every(Boolean)) {
        state.bucketsLit = [false, false, false, false, false];
        state.feverActiveUntil = now + 9000;
        showToast('🌈 ALL 5 HARMONIC BUCKETS LIT · POND FEVER!');
        triggerPondStorm(5);
      }

      state.marbles.splice(i, 1);
      updateHud();
    }
  }

  // Marble-to-marble soft collisions
  for (let i = 0; i < state.marbles.length; i++) {
    for (let j = i + 1; j < state.marbles.length; j++) {
      const a = state.marbles[i];
      const b = state.marbles[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const minD = a.r + b.r;
      const dSq = dx * dx + dy * dy;
      if (dSq < minD * minD && dSq > 0.01) {
        const d = Math.sqrt(dSq);
        const nx = dx / d;
        const ny = dy / d;
        const overlap = (minD - d) * 0.5;
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;
        const dvx = b.vx - a.vx;
        const dvy = b.vy - a.vy;
        const imp = (dvx * nx + dvy * ny) * 0.85;
        if (imp < 0) {
          a.vx += imp * nx;
          a.vy += imp * ny;
          b.vx -= imp * nx;
          b.vy -= imp * ny;
        }
      }
    }
  }

  // Ripples & particles
  for (let i = state.ripples.length - 1; i >= 0; i--) {
    const r = state.ripples[i];
    r.r += (r.maxR - r.r) * 0.16;
    r.alpha -= 0.035;
    if (r.alpha <= 0) state.ripples.splice(i, 1);
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vy += 0.12;
    pt.life++;
    if (pt.life >= pt.maxLife) state.particles.splice(i, 1);
  }
}

// ---------- RENDER BOARD ----------

function renderBoard(targetCtx = ctx) {
  const g = targetCtx;
  const wallLeft = 26;
  const wallRight = W - 26;
  const bucketW = (wallRight - wallLeft) / BUCKETS.length;

  // Pond felt gradient background
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0f2722');
  bg.addColorStop(0.55, '#12312a');
  bg.addColorStop(1, '#0b1d19');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Subtle decorative lily-ring waterlines
  g.strokeStyle = 'rgba(94, 234, 212, 0.06)';
  g.lineWidth = 2;
  for (let r = 120; r <= 480; r += 120) {
    g.beginPath();
    g.arc(W / 2, 470, r, 0, Math.PI * 2);
    g.stroke();
  }

  // Brass side rails
  g.fillStyle = '#5c4028';
  g.fillRect(0, 0, wallLeft, H);
  g.fillRect(wallRight, 0, wallLeft, H);
  g.fillStyle = 'rgba(246, 196, 69, 0.35)';
  g.fillRect(wallLeft - 3, 0, 3, H);
  g.fillRect(wallRight, 0, 3, H);

  // Top drop rail zone
  g.fillStyle = 'rgba(94, 234, 212, 0.07)';
  g.fillRect(wallLeft, 0, wallRight - wallLeft, 118);
  g.strokeStyle = 'rgba(94, 234, 212, 0.25)';
  g.setLineDash([7, 7]);
  g.beginPath();
  g.moveTo(wallLeft + 10, 118);
  g.lineTo(wallRight - 10, 118);
  g.stroke();
  g.setLineDash([]);

  // Aim launcher Froggo preview on drop mode
  if (state.tool === 'drop' && state.froggos.length) {
    const f = state.froggos[pickFroggoIndex()];
    g.save();
    g.globalAlpha = 0.85;
    g.drawImage(f.circleCanvas, state.aimX - 20, LAUNCH_Y - 20, 40, 40);
    g.strokeStyle = 'rgba(246, 196, 69, 0.45)';
    g.lineWidth = 2;
    g.setLineDash([5, 6]);
    g.beginPath();
    g.moveTo(state.aimX, LAUNCH_Y + 24);
    g.lineTo(state.aimX, LAUNCH_Y + 72);
    g.stroke();
    g.setLineDash([]);
    g.restore();
  }

  // Ripples
  for (const r of state.ripples) {
    g.save();
    g.globalAlpha = Math.max(0, r.alpha);
    g.strokeStyle = r.color;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(r.x, r.y, r.r, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  // Pegs, Lotus Bumpers & Bamboo Spinners
  for (const p of state.pegs) {
    g.save();
    g.translate(p.x, p.y);
    const scale = 1 + p.glow * 0.26;
    g.scale(scale, scale);

    if (p.type === 'bumper') {
      // Glowing lotus bumper
      g.shadowColor = '#f472b6';
      g.shadowBlur = 14 + p.glow * 26;
      const grad = g.createRadialGradient(-6, -6, 4, 0, 0, p.r);
      grad.addColorStop(0, '#fbcfe8');
      grad.addColorStop(0.6, '#ec4899');
      grad.addColorStop(1, '#9d174d');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(0, 0, p.r, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#fff5f8';
      g.lineWidth = 3;
      g.stroke();

      g.fillStyle = '#fff';
      g.font = "700 11px 'JetBrains Mono', monospace";
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('2×', 0, 1);
    } else if (p.type === 'spinner') {
      // Rotating bamboo paddle wheel
      g.rotate(p.angle);
      g.shadowColor = '#5eead4';
      g.shadowBlur = 8 + p.glow * 20;
      g.strokeStyle = '#5eead4';
      g.lineWidth = 7;
      g.lineCap = 'round';
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        g.beginPath();
        g.moveTo(Math.cos(a) * -26, Math.sin(a) * -26);
        g.lineTo(Math.cos(a) * 26, Math.sin(a) * 26);
        g.stroke();
      }
      g.fillStyle = '#f6c445';
      g.beginPath();
      g.arc(0, 0, 8, 0, Math.PI * 2);
      g.fill();
    } else {
      // Brass & jade chime peg
      g.shadowColor = p.glow > 0.05 ? '#f6c445' : 'rgba(0,0,0,0.4)';
      g.shadowBlur = p.glow > 0.05 ? 20 : 6;
      g.fillStyle = p.glow > 0.1 ? '#fef08a' : '#d9a441';
      g.beginPath();
      g.arc(0, 0, p.r, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.lineWidth = 2;
      g.stroke();
    }
    g.restore();
  }

  // Bottom Harmonic Buckets
  BUCKETS.forEach((b, idx) => {
    const bx = wallLeft + idx * bucketW;
    const glow = state.bucketGlow[idx];
    const lit = state.bucketsLit[idx];
    g.save();
    g.fillStyle = b.color;
    g.globalAlpha = 0.14 + glow * 0.45 + (lit ? 0.12 : 0);
    g.fillRect(bx + 4, BUCKET_Y, bucketW - 8, H - BUCKET_Y - 12);
    g.globalAlpha = 1;

    // Top glowing lip
    g.fillStyle = b.color;
    g.fillRect(bx + 6, BUCKET_Y, bucketW - 12, 5);

    g.fillStyle = '#f3f7f2';
    g.font = "700 15px 'Fredoka', sans-serif";
    g.textAlign = 'center';
    g.fillText(b.label, bx + bucketW / 2, BUCKET_Y + 42);
    g.fillStyle = b.color;
    g.font = "700 12px 'JetBrains Mono', monospace";
    g.fillText(`+${b.pts}`, bx + bucketW / 2, BUCKET_Y + 64);
    if (lit) {
      g.fillText('●', bx + bucketW / 2, BUCKET_Y + 82);
    }
    g.restore();
  });

  // Bucket divider brass posts
  for (let b = 1; b < BUCKETS.length; b++) {
    const px = wallLeft + b * bucketW;
    g.fillStyle = '#d9a441';
    g.fillRect(px - 3.5, BUCKET_Y, 7, H - BUCKET_Y);
    g.beginPath();
    g.arc(px, BUCKET_Y, 7, 0, Math.PI * 2);
    g.fill();
  }

  // Froggo Marbles + Glowing Motion Trails
  for (const m of state.marbles) {
    if (m.trail.length > 1) {
      g.save();
      for (let t = 0; t < m.trail.length; t++) {
        const pt = m.trail[t];
        g.globalAlpha = (t / m.trail.length) * 0.24;
        g.fillStyle = '#5eead4';
        g.beginPath();
        g.arc(pt.x, pt.y, m.r * (0.4 + (t / m.trail.length) * 0.5), 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    const frog = state.froggos[m.frogIdx];
    g.save();
    g.translate(m.x, m.y);
    g.rotate(m.angle);
    const sx = 1 + m.squash;
    const sy = 1 - m.squash * 0.65;
    g.scale(sx, sy);
    if (frog?.circleCanvas) {
      g.drawImage(frog.circleCanvas, -m.r, -m.r, m.r * 2, m.r * 2);
    } else {
      g.fillStyle = '#34d399';
      g.beginPath();
      g.arc(0, 0, m.r, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  // Sparkle particles
  for (const pt of state.particles) {
    g.save();
    g.globalAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
    g.fillStyle = pt.color;
    g.beginPath();
    g.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
}

function tick(now) {
  stepPhysics(now);
  renderBoard(ctx);
  requestAnimationFrame(tick);
}

// ---------- BOARD INTERACTIONS ----------

function canvasPoint(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * W,
    y: ((e.clientY - r.top) / r.height) * H,
  };
}

canvas.addEventListener('pointermove', (e) => {
  const pt = canvasPoint(e);
  state.aimX = Math.max(52, Math.min(W - 52, pt.x));
});

canvas.addEventListener('pointerdown', (e) => {
  ensureAudio();
  const pt = canvasPoint(e);
  state.aimX = Math.max(52, Math.min(W - 52, pt.x));

  if (state.tool === 'drop') {
    const vx = (pt.x - state.aimX) * 0.05 + (Math.random() - 0.5) * 1.8;
    dropFroggo(state.aimX, LAUNCH_Y, vx, 1.4);
    return;
  }

  if (state.tool === 'erase') {
    const before = state.pegs.length;
    state.pegs = state.pegs.filter((p) => Math.hypot(p.x - pt.x, p.y - pt.y) > Math.max(24, p.r + 12));
    if (state.pegs.length < before) {
      updatePegBadge();
      showToast('Removed peg');
    }
    return;
  }

  // Add musical peg / bumper / spinner
  if (pt.y < 125 || pt.y > BUCKET_Y - 30) {
    showToast('Place pegs inside the middle playfield!');
    return;
  }
  const type = state.tool;
  const noteIdx = Math.floor(((pt.x - 30) / (W - 60)) * 11);
  state.pegs.push({
    x: Math.round(pt.x),
    y: Math.round(pt.y),
    r: type === 'bumper' ? 26 : type === 'spinner' ? 14 : 11,
    type,
    noteIdx,
    glow: 1,
    angle: 0,
    angVel: 0,
  });
  playNote(noteIdx, 0.75, type === 'bumper');
  spawnRipple(pt.x, pt.y, 48, type === 'bumper' ? '#f472b6' : '#5eead4');
  updatePegBadge();
});

// ---------- SHARE & EXPORT ----------

function encodeBoardHash() {
  const payload = {
    sc: state.scale,
    g: state.gravity,
    b: state.bounce,
    p: state.pegs.map((p) => [Math.round(p.x), Math.round(p.y), p.type[0], p.noteIdx]),
  };
  return btoa(JSON.stringify(payload));
}

function hydrateBoardHash() {
  if (!location.hash.startsWith('#board=')) return false;
  try {
    const parsed = JSON.parse(atob(location.hash.slice(7)));
    if (SCALES[parsed.sc]) state.scale = parsed.sc;
    if (typeof parsed.g === 'number') state.gravity = parsed.g;
    if (typeof parsed.b === 'number') state.bounce = parsed.b;
    if (Array.isArray(parsed.p) && parsed.p.length) {
      state.pegs = parsed.p.map(([x, y, t, n]) => {
        const type = t === 'b' ? 'bumper' : t === 's' ? 'spinner' : 'peg';
        return { x, y, r: type === 'bumper' ? 26 : type === 'spinner' ? 14 : 11, type, noteIdx: n || 0, glow: 0, angle: 0, angVel: 0 };
      });
      updatePegBadge();
      return true;
    }
  } catch {}
  return false;
}

function exportBoardCard() {
  const out = document.createElement('canvas');
  out.width = 1080;
  out.height = 1350;
  const g = out.getContext('2d');
  g.fillStyle = '#0f1815';
  g.fillRect(0, 0, 1080, 1350);

  g.fillStyle = '#f6c445';
  g.font = "700 44px 'Fredoka', sans-serif";
  g.fillText('FROGGO POND PACHINKO', 64, 86);
  g.fillStyle = '#98b4a8';
  g.font = "700 18px 'JetBrains Mono', monospace";
  g.fillText(`SCORE ${state.score.toLocaleString()} · ${SCALES[state.scale].name.toUpperCase()} · pointcast.xyz/froggos/pachinko`, 64, 122);

  // Draw crisp frame + live board snapshot
  g.drawImage(canvas, 95, 160, 890, 1100);
  g.strokeStyle = '#f6c445';
  g.lineWidth = 6;
  g.strokeRect(95, 160, 890, 1100);

  const a = document.createElement('a');
  a.download = `froggo-pond-pachinko-${state.score}.png`;
  a.href = out.toDataURL('image/png');
  a.click();
  showToast('Saved 1080×1350 Pachinko Board Card!');
}

// ---------- WIRE UI ----------

function wireUI() {
  $$('#presetGroup .seg').forEach((b) => {
    b.onclick = () => {
      $$('#presetGroup .seg').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      buildPreset(b.dataset.preset);
      triggerPondStorm(4);
      showToast(`Loaded ${b.textContent.trim()}`);
    };
  });

  $$('#scaleGroup .seg').forEach((b) => {
    b.onclick = () => {
      $$('#scaleGroup .seg').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.scale = b.dataset.scale;
      $('#scaleBadge').textContent = SCALES[state.scale].name;
      playChord([0, 2, 4, 7]);
    };
  });

  const helpMap = {
    drop: 'Click anywhere on the board to drop a Froggo marble right toward your cursor!',
    peg: 'Click inside the playfield to place a brass musical chime peg.',
    bumper: 'Click inside the playfield to place a 2× bouncy glowing Lotus Bumper!',
    spinner: 'Click inside the playfield to place a rotating bamboo paddle spinner!',
    erase: 'Click any peg, bumper, or spinner to remove it from your board.',
  };

  $$('#toolGroup .seg').forEach((b) => {
    b.onclick = () => {
      $$('#toolGroup .seg').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.tool = b.dataset.tool;
      $('#toolHelp').textContent = helpMap[state.tool] || '';
    };
  });

  $('#gravitySlider').oninput = (e) => {
    state.gravity = Number(e.target.value);
    $('#gravVal').textContent = `${state.gravity.toFixed(2)}×`;
  };
  $('#bounceSlider').oninput = (e) => {
    state.bounce = Number(e.target.value);
    $('#bounceVal').textContent = state.bounce.toFixed(2);
  };

  $('#soundToggleBtn').onclick = () => {
    state.soundOn = !state.soundOn;
    $('#soundToggleBtn').classList.toggle('active', state.soundOn);
    $('#soundToggleBtn').textContent = state.soundOn ? '🔊 Sound On' : '🔇 Muted';
  };

  $('#autoRainBtn').onclick = () => {
    state.autoRain = !state.autoRain;
    $('#autoRainBtn').classList.toggle('active', state.autoRain);
    if (state.autoRain) {
      ensureAudio();
      showToast('Auto-Rain started — sit back & tweak your pegs!');
    }
  };

  $('#stormBtn').onclick = () => triggerPondStorm(8);

  $('#resetBoardBtn').onclick = () => {
    buildPreset(state.preset);
    state.marbles = [];
    showToast('Board reset!');
  };

  $('#shuffleCrewBtn').onclick = () => {
    state.mixAllFroggos = true;
    $('#shuffleCrewBtn').classList.add('active');
    renderFroggoGrid();
    showToast('Dropping all 24 real Tezos Froggos!');
  };

  $('#shareBoardBtn').onclick = async () => {
    const hash = `#board=${encodeBoardHash()}`;
    history.replaceState(null, '', hash);
    const url = `${location.origin}${location.pathname}${hash}`;
    try { await navigator.clipboard.writeText(url); } catch {}
    showToast('Copied custom Pachinko board link!');
  };

  $('#exportCardBtn').onclick = exportBoardCard;
}

// ---------- BOOT ----------

async function boot() {
  wireUI();
  if (!hydrateBoardHash()) buildPreset('kyoto');
  await loadFroggos();
  // Drop an initial trio of Froggos on load so the board comes alive visually right away!
  setTimeout(() => triggerPondStorm(3), 260);
  requestAnimationFrame(tick);
}

boot();
