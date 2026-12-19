/* Froggos #1710 × Plop Pond — Interactive Squishy Toy & Sticker Sheet App */

const STICKERS = [
  {
    id: 'gm',
    label: 'GM!',
    phrase: 'gm! ☕',
    desc: 'Cozy steaming terracotta mug & sleepy morning eyes.',
    box: { x: 0.06, y: 0.21, w: 0.295, h: 0.238 },
    pitch: 330,
  },
  {
    id: 'omw',
    label: 'ON MY WAY',
    phrase: 'omw! 💨',
    desc: 'Brisk Froggo stride with puffy speed clouds.',
    box: { x: 0.352, y: 0.21, w: 0.295, h: 0.238 },
    pitch: 392,
  },
  {
    id: 'brb',
    label: 'BRB',
    phrase: 'brb ✌️',
    desc: 'Lounging on a glossy jelly lily pad flashing peace.',
    box: { x: 0.644, y: 0.21, w: 0.295, h: 0.238 },
    pitch: 360,
  },
  {
    id: 'got-this',
    label: 'YOU GOT THIS!',
    phrase: 'you got this! ✨',
    desc: 'Enthusiastic double thumbs-up with golden star sparkles.',
    box: { x: 0.06, y: 0.458, w: 0.295, h: 0.238 },
    pitch: 440,
  },
  {
    id: 'thank-you',
    label: 'THANK YOU!',
    phrase: 'thank you! 🌼',
    desc: 'Offering a bright sculpted California poppy flower.',
    box: { x: 0.352, y: 0.458, w: 0.295, h: 0.238 },
    pitch: 415,
  },
  {
    id: 'nope',
    label: 'NOPE.',
    phrase: 'nope. 🐸',
    desc: 'Arms crossed, deadpan side-eye, pure unbothered energy.',
    box: { x: 0.644, y: 0.458, w: 0.295, h: 0.238 },
    pitch: 220,
  },
  {
    id: 'deep-breath',
    label: 'DEEP BREATH',
    phrase: 'inhale... exhale 🪷',
    desc: 'Cross-legged lily-pad zen meditation pose.',
    box: { x: 0.06, y: 0.706, w: 0.295, h: 0.238 },
    pitch: 294,
  },
  {
    id: 'so-proud',
    label: 'SO PROUD',
    phrase: 'so proud! ⭐',
    desc: 'Beaming smile holding up a glowing gold-jelly star charm.',
    box: { x: 0.352, y: 0.706, w: 0.295, h: 0.238 },
    pitch: 494,
  },
  {
    id: 'good-night',
    label: 'GOOD NIGHT',
    phrase: 'zzz... 🌙',
    desc: 'Tucked snugly under a quilted butter-cream blanket.',
    box: { x: 0.644, y: 0.706, w: 0.295, h: 0.238 },
    pitch: 262,
  },
];

const TOYS = [
  {
    id: 'hero',
    label: 'Hero #1710',
    phrase: 'plop! 🐸',
    pitch: 350,
    isHero: true,
  },
  ...STICKERS.map((s) => ({
    id: s.id,
    label: s.label,
    phrase: s.phrase,
    pitch: s.pitch,
    sticker: s,
  })),
];

const LEVELS = [
  { min: 0, name: 'Pond Chill' },
  { min: 8, name: 'Jelly Wobbler' },
  { min: 20, name: 'Lily Pad Pro' },
  { min: 40, name: 'Poppy Collector' },
  { min: 70, name: 'EVA-01 Sync' },
  { min: 110, name: 'Master Plopper' },
];

/* State */
const state = {
  theme: 'daylight', // 'daylight' | 'nightfall'
  mode: 'toy',       // 'toy' | 'sheet'
  soundOn: true,
  zoomed: false,
  activeToyId: 'hero',
  selectedStickerId: 'gm',
  squishes: 0,
  images: {
    hero: null,
    daylight: null,
    nightfall: null,
  },
  heroCutoutCanvas: null,
};

/* Spring-mass jelly physics */
const physics = {
  scaleX: 1,
  scaleY: 1,
  vx: 0,
  vy: 0,
  rot: 0,
  vrot: 0,
  offsetX: 0,
  offsetY: 0,
  vox: 0,
  voy: 0,
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  lastClickTime: 0,
  particles: [],
  floatingTexts: [],
  time: 0,
};

/* Procedural Web Audio squishy synth */
let audioCtx = null;
function ensureAudio() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playPlopSound(baseFreq = 340, mega = false) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFreq * 0.65, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * (mega ? 1.9 : 1.45), now + 0.085);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, now + 0.22);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(mega ? 0.28 : 0.2, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + (mega ? 0.34 : 0.24));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.36);

  if (mega) {
    // Sparkle chime harmonic
    [1.25, 1.5, 2].forEach((mult, i) => {
      const ch = ctx.createOscillator();
      const cg = ctx.createGain();
      ch.type = 'triangle';
      const t0 = now + 0.05 + i * 0.05;
      ch.frequency.setValueAtTime(baseFreq * mult, t0);
      cg.gain.setValueAtTime(0.001, t0);
      cg.gain.linearRampToValueAtTime(0.09, t0 + 0.015);
      cg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      ch.connect(cg);
      cg.connect(ctx.destination);
      ch.start(t0);
      ch.stop(t0 + 0.3);
    });
  }
}

function playPopSound(freq = 520) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq * 0.8, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.6, now + 0.06);
  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/* DOM elements */
const toyCanvas = document.getElementById('toyCanvas');
const ctx = toyCanvas.getContext('2d');
const sheetImg = document.getElementById('sheetImg');
const stickerOverlay = document.getElementById('stickerOverlay');
const stickerPreviewCanvas = document.getElementById('stickerPreviewCanvas');
const previewCtx = stickerPreviewCanvas.getContext('2d');
const toyDock = document.getElementById('toyDock');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* Build Starfield for Nightfall */
function initStarfield() {
  const sf = document.getElementById('starfield');
  for (let i = 0; i < 42; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    const size = 1.5 + Math.random() * 2.8;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 3}s`;
    sf.appendChild(s);
  }
}

/* Load Images & Create Soft-Alpha Cutout for Hero Toy */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function buildHeroCutout(img) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const cctx = c.getContext('2d');
  cctx.drawImage(img, 0, 0);

  // Softly remove the bright warm ivory studio backdrop (#fcfaf4) near edges
  // using flood-fill from image borders so Froggo's butter-cream belly stays 100% opaque!
  const imgData = cctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  const w = c.width;
  const h = c.height;
  const visited = new Uint8Array(w * h);
  const bgR = d[0], bgG = d[1], bgB = d[2];

  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  function enqueue(idx) {
    if (!visited[idx]) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  }

  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const p = idx * 4;
    const dr = d[p] - bgR;
    const dg = d[p + 1] - bgG;
    const db = d[p + 2] - bgB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);

    if (dist < 38) {
      d[p + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(idx - 1);
      if (x < w - 1) enqueue(idx + 1);
      if (y > 0) enqueue(idx - w);
      if (y < h - 1) enqueue(idx + w);
    } else if (dist < 62) {
      // Soft anti-aliased edge feather
      d[p + 3] = Math.round(((dist - 38) / 24) * 255);
    }
  }

  cctx.putImageData(imgData, 0, 0);
  return c;
}

/* Crop a single sticker cleanly from active sheet */
function drawStickerCrop(targetCtx, sticker, size, theme = state.theme) {
  const sheet = theme === 'nightfall' ? state.images.nightfall : state.images.daylight;
  if (!sheet) return;
  const sx = sticker.box.x * sheet.naturalWidth;
  const sy = sticker.box.y * sheet.naturalHeight;
  const sw = sticker.box.w * sheet.naturalWidth;
  const sh = sticker.box.h * sheet.naturalHeight;

  targetCtx.clearRect(0, 0, size, size);
  const pad = size * 0.04;
  const avail = size - pad * 2;
  const aspect = sw / sh;
  let dw = avail;
  let dh = avail / aspect;
  if (dh > avail) {
    dh = avail;
    dw = avail * aspect;
  }
  const dx = (size - dw) / 2;
  const dy = (size - dh) / 2;

  targetCtx.save();
  // Soft rounded mask
  const r = size * 0.14;
  targetCtx.beginPath();
  targetCtx.roundRect(dx, dy, dw, dh, r);
  targetCtx.clip();
  targetCtx.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  targetCtx.restore();
}

/* Render Dock Thumbnails */
function buildDock() {
  toyDock.innerHTML = '';
  TOYS.forEach((toy) => {
    const btn = document.createElement('button');
    btn.className = 'dock-item' + (toy.id === state.activeToyId ? ' active' : '');
    btn.type = 'button';
    btn.title = toy.label;
    btn.setAttribute('role', 'option');
    btn.dataset.toyId = toy.id;

    const c = document.createElement('canvas');
    c.width = 112;
    c.height = 112;
    btn.appendChild(c);

    const badge = document.createElement('span');
    badge.className = 'dock-badge';
    badge.textContent = '✓';
    btn.appendChild(badge);

    btn.addEventListener('click', () => selectToy(toy.id));
    toyDock.appendChild(btn);
  });
  refreshDockThumbnails();
}

function refreshDockThumbnails() {
  toyDock.querySelectorAll('.dock-item').forEach((btn) => {
    const id = btn.dataset.toyId;
    const toy = TOYS.find((t) => t.id === id);
    const c = btn.querySelector('canvas');
    const cctx = c.getContext('2d');
    cctx.clearRect(0, 0, c.width, c.height);

    if (toy.isHero && state.heroCutoutCanvas) {
      cctx.drawImage(state.heroCutoutCanvas, 4, 4, 104, 104);
    } else if (toy.sticker) {
      drawStickerCrop(cctx, toy.sticker, 112, state.theme);
    }
  });
}

function selectToy(id) {
  state.activeToyId = id;
  toyDock.querySelectorAll('.dock-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.toyId === id);
  });
  const toy = TOYS.find((t) => t.id === id);
  triggerSquish(0.24, -0.22, false, toy?.phrase || 'plop!');
  playPlopSound(toy?.pitch || 350, false);
}

/* Build Sticker Sheet Hotspots */
function buildStickerHotspots() {
  stickerOverlay.innerHTML = '';
  STICKERS.forEach((st) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sticker-hotspot' + (st.id === state.selectedStickerId ? ' selected' : '');
    btn.style.left = `${st.box.x * 100}%`;
    btn.style.top = `${st.box.y * 100}%`;
    btn.style.width = `${st.box.w * 100}%`;
    btn.style.height = `${st.box.h * 100}%`;
    btn.title = `${st.label} — click to pop & inspect`;
    btn.dataset.stickerId = st.id;

    btn.addEventListener('click', () => {
      state.selectedStickerId = st.id;
      stickerOverlay.querySelectorAll('.sticker-hotspot').forEach((h) => {
        h.classList.toggle('selected', h.dataset.stickerId === st.id);
      });
      btn.classList.remove('popped');
      void btn.offsetWidth;
      btn.classList.add('popped');
      playPopSound(st.pitch + 140);
      addSquishProgress(1);
      updateStickerTray();
    });

    stickerOverlay.appendChild(btn);
  });
}

function updateStickerTray() {
  const st = STICKERS.find((s) => s.id === state.selectedStickerId) || STICKERS[0];
  document.getElementById('trayTitle').textContent = st.label;
  document.getElementById('trayDesc').textContent = st.desc;
  document.getElementById('trayEyebrow').textContent =
    state.theme === 'nightfall' ? 'NIGHTFALL EDITION · STICKER' : 'DAYLIGHT EDITION · STICKER';
  drawStickerCrop(previewCtx, st, stickerPreviewCanvas.width, state.theme);
}

/* Level & Progress */
function addSquishProgress(amount = 1) {
  const prevLevel = getLevelInfo(state.squishes).level;
  state.squishes += amount;
  const info = getLevelInfo(state.squishes);
  document.getElementById('levelTitle').textContent = `Level ${info.level}`;
  document.getElementById('levelNext').textContent = info.nextName;
  document.getElementById('levelSub').textContent = `Squishes · ${state.squishes}`;
  document.getElementById('levelBarFill').style.width = `${Math.max(8, info.pct)}%`;

  if (info.level > prevLevel) {
    showToast(`🎉 Level ${info.level} unlocked: ${info.name}!`);
    playPlopSound(520, true);
  }
}

function getLevelInfo(count) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (count >= LEVELS[i].min) idx = i;
  }
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const pct = next
    ? Math.min(100, Math.round(((count - cur.min) / (next.min - cur.min)) * 100))
    : 100;
  return {
    level: idx + 1,
    name: cur.name,
    nextName: next ? `${next.name} next` : 'Max Pond Zen',
    pct,
  };
}

/* Particles & Floating Phrases */
function spawnParticles(cx, cy, count = 12) {
  const palette = state.theme === 'nightfall'
    ? ['#ffe082', '#85ef5c', '#ff9e6d', '#c5a3ff']
    : ['#f0b443', '#69be4a', '#e76f42', '#7c62ad'];

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 2.8 + Math.random() * 5.2;
    physics.particles.push({
      x: cx + (Math.random() - 0.5) * 40,
      y: cy + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      size: 5 + Math.random() * 7,
      color: palette[i % palette.length],
      life: 1,
      star: i % 2 === 0,
    });
  }
}

function spawnPhrase(cx, cy, text) {
  physics.floatingTexts.push({
    x: cx + (Math.random() - 0.5) * 90,
    y: cy - 110,
    vy: -1.6,
    text,
    life: 1,
  });
}

function triggerSquish(dx = 0.22, dy = -0.2, mega = false, phrase = null) {
  const mult = mega ? 1.55 : 1;
  physics.vx += dx * mult;
  physics.vy += dy * mult;
  physics.vrot += (Math.random() - 0.5) * (mega ? 0.16 : 0.08);
  spawnParticles(480, 460, mega ? 22 : 10);
  const active = TOYS.find((t) => t.id === state.activeToyId);
  spawnPhrase(480, 320, phrase || active?.phrase || 'plop!');
  addSquishProgress(mega ? 3 : 1);
  const hint = document.getElementById('toyHint');
  if (hint) hint.style.opacity = '0';
}

/* Pointer Interaction on Toy Canvas */
function setupToyInteractions() {
  toyCanvas.addEventListener('pointerdown', (e) => {
    toyCanvas.setPointerCapture(e.pointerId);
    physics.dragging = true;
    physics.dragStartX = e.clientX;
    physics.dragStartY = e.clientY;

    const now = performance.now();
    const isDouble = now - physics.lastClickTime < 280;
    physics.lastClickTime = now;

    const toy = TOYS.find((t) => t.id === state.activeToyId);
    if (isDouble) {
      triggerSquish(0.32, -0.28, true, toy?.phrase || 'MEGA PLOP!');
      playPlopSound((toy?.pitch || 350) * 1.15, true);
    } else {
      physics.scaleX = 1.14;
      physics.scaleY = 0.87;
      playPlopSound(toy?.pitch || 350, false);
    }
  });

  toyCanvas.addEventListener('pointermove', (e) => {
    if (!physics.dragging) return;
    const dx = Math.max(-130, Math.min(130, e.clientX - physics.dragStartX));
    const dy = Math.max(-130, Math.min(130, e.clientY - physics.dragStartY));
    physics.offsetX = dx * 0.55;
    physics.offsetY = dy * 0.55;
    physics.scaleX = 1 + Math.abs(dx) * 0.0022 - dy * 0.0018;
    physics.scaleY = 1 + Math.abs(dy) * 0.0024 - Math.abs(dx) * 0.0014;
    physics.rot = dx * 0.0016;
  });

  function endDrag() {
    if (!physics.dragging) return;
    physics.dragging = false;
    const pulled = Math.hypot(physics.offsetX, physics.offsetY);
    if (pulled > 14) {
      const toy = TOYS.find((t) => t.id === state.activeToyId);
      triggerSquish(0.18, -0.18, pulled > 52, toy?.phrase);
      playPlopSound((toy?.pitch || 350) * 1.08, pulled > 52);
    } else {
      triggerSquish(0.16, -0.15, false);
    }
  }

  toyCanvas.addEventListener('pointerup', endDrag);
  toyCanvas.addEventListener('pointercancel', endDrag);
}

/* Main 60fps Render Loop */
function renderLoop() {
  physics.time += 0.025;

  // Damped spring return
  if (!physics.dragging) {
    const k = 0.16;
    const damp = 0.78;
    physics.vx = (physics.vx + (1 - physics.scaleX) * k) * damp;
    physics.vy = (physics.vy + (1 - physics.scaleY) * k) * damp;
    physics.scaleX += physics.vx;
    physics.scaleY += physics.vy;

    physics.vrot = (physics.vrot + (0 - physics.rot) * 0.14) * 0.78;
    physics.rot += physics.vrot;

    physics.vox = (physics.vox + (0 - physics.offsetX) * 0.18) * 0.74;
    physics.voy = (physics.voy + (0 - physics.offsetY) * 0.18) * 0.74;
    physics.offsetX += physics.vox;
    physics.offsetY += physics.voy;
  }

  ctx.clearRect(0, 0, toyCanvas.width, toyCanvas.height);

  const cx = 480 + physics.offsetX;
  const idleBob = Math.sin(physics.time * 1.6) * 5;
  const cy = 480 + physics.offsetY + idleBob;
  const zoomMult = state.zoomed ? 1.16 : 1.0;

  // Soft studio contact shadow underneath Froggo
  ctx.save();
  const shadowScaleX = (1.05 + (physics.scaleX - 1) * 0.6) * zoomMult;
  const shadowAlpha = state.theme === 'nightfall' ? 0.55 : 0.16;
  const grad = ctx.createRadialGradient(cx, 742, 20, cx, 742, 250 * shadowScaleX);
  if (state.theme === 'nightfall') {
    grad.addColorStop(0, 'rgba(133, 239, 92, 0.22)');
    grad.addColorStop(0.45, 'rgba(240, 180, 67, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    grad.addColorStop(0, `rgba(92, 65, 36, ${shadowAlpha})`);
    grad.addColorStop(1, 'rgba(92, 65, 36, 0)');
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, 742, 260 * shadowScaleX, 54 * zoomMult, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Draw Active Toy with squash-and-stretch anchored near base
  ctx.save();
  ctx.translate(cx, cy + 165);
  ctx.rotate(physics.rot);
  ctx.scale(physics.scaleX * zoomMult, physics.scaleY * zoomMult);
  ctx.translate(0, -165);

  const activeToy = TOYS.find((t) => t.id === state.activeToyId);
  if (activeToy?.isHero && state.heroCutoutCanvas) {
    const drawSize = 680;
    ctx.drawImage(state.heroCutoutCanvas, -drawSize / 2, -drawSize / 2 - 12, drawSize, drawSize);
  } else if (activeToy?.sticker) {
    const sheet = state.theme === 'nightfall' ? state.images.nightfall : state.images.daylight;
    if (sheet) {
      const box = activeToy.sticker.box;
      const sx = box.x * sheet.naturalWidth;
      const sy = box.y * sheet.naturalHeight;
      const sw = box.w * sheet.naturalWidth;
      const sh = box.h * sheet.naturalHeight;
      const dw = 510;
      const dh = dw * (sh / sw);

      // Puffy floating card backing
      ctx.save();
      ctx.shadowColor = state.theme === 'nightfall' ? 'rgba(0,0,0,0.6)' : 'rgba(95,68,38,0.22)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 18;
      ctx.beginPath();
      ctx.roundRect(-dw / 2, -dh / 2 - 10, dw, dh, 54);
      ctx.fillStyle = state.theme === 'nightfall' ? '#192040' : '#f7f3e8';
      ctx.fill();
      ctx.clip();
      ctx.drawImage(sheet, sx, sy, sw, sh, -dw / 2, -dh / 2 - 10, dw, dh);
      ctx.restore();
    }
  }
  ctx.restore();

  // Draw Particles
  for (let i = physics.particles.length - 1; i >= 0; i--) {
    const p = physics.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.life -= 0.025;
    if (p.life <= 0) {
      physics.particles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    if (p.star) {
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5 - Math.PI / 2;
        const r = p.size;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        const a2 = a + Math.PI / 5;
        ctx.lineTo(Math.cos(a2) * r * 0.45, Math.sin(a2) * r * 0.45);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Draw Floating Phrases
  for (let i = physics.floatingTexts.length - 1; i >= 0; i--) {
    const f = physics.floatingTexts[i];
    f.y += f.vy;
    f.life -= 0.02;
    if (f.life <= 0) {
      physics.floatingTexts.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = f.life;
    ctx.font = '700 32px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = state.theme === 'nightfall' ? '#14182e' : '#fcfaf4';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = state.theme === 'nightfall' ? '#ffe599' : '#3c2618';
    ctx.fillText(f.text, f.x, f.y);
    ctx.restore();
  }

  requestAnimationFrame(renderLoop);
}

/* Downloads */
function downloadStickerPNG(sticker) {
  const out = document.createElement('canvas');
  out.width = 640;
  out.height = 640;
  const octx = out.getContext('2d');
  drawStickerCrop(octx, sticker, 640, state.theme);
  const link = document.createElement('a');
  link.download = `froggos-1710-${sticker.id}-${state.theme}.png`;
  link.href = out.toDataURL('image/png');
  link.click();
  playPopSound(620);
  showToast(`Saved "${sticker.label}" (${state.theme}) PNG!`);
}

function downloadFullSheet() {
  const link = document.createElement('a');
  link.download = `froggos-1710-sticker-sheet-${state.theme}.jpg`;
  link.href = state.theme === 'nightfall' ? './assets/sheet-nightfall.jpg' : './assets/sheet-daylight.jpg';
  link.click();
  playPopSound(560);
  showToast(`Saved full ${state.theme} sticker sheet!`);
}

/* Theme & Mode Controls */
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  document.getElementById('themeIcon').textContent = theme === 'nightfall' ? '☀️' : '🌙';
  sheetImg.src = theme === 'nightfall' ? './assets/sheet-nightfall.jpg' : './assets/sheet-daylight.jpg';
  refreshDockThumbnails();
  updateStickerTray();
  playPopSound(theme === 'nightfall' ? 320 : 520);
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  document.getElementById('viewToy').hidden = mode !== 'toy';
  document.getElementById('viewSheet').hidden = mode !== 'sheet';
  document.getElementById('toyDockWrap').style.visibility = mode === 'toy' ? 'visible' : 'hidden';
  if (mode === 'sheet') updateStickerTray();
  playPopSound(460);
}

function bindControls() {
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.dataset.mode));
  });

  document.getElementById('wordmarkBtn').addEventListener('click', () => {
    if (state.mode !== 'toy') setMode('toy');
    triggerSquish(0.28, -0.26, true, 'ribbit! 🐸');
    playPlopSound(420, true);
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    setTheme(state.theme === 'daylight' ? 'nightfall' : 'daylight');
  });

  document.getElementById('soundBtn').addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    document.getElementById('soundIcon').textContent = state.soundOn ? '🔊' : '🔇';
    if (state.soundOn) playPopSound(520);
    showToast(state.soundOn ? 'Sound on' : 'Sound muted');
  });

  document.getElementById('focusBtn').addEventListener('click', () => {
    document.body.classList.add('focus-mode');
    document.getElementById('exitFocusBtn').hidden = false;
    playPopSound(440);
  });

  document.getElementById('exitFocusBtn').addEventListener('click', () => {
    document.body.classList.remove('focus-mode');
    document.getElementById('exitFocusBtn').hidden = true;
    playPopSound(480);
  });

  document.getElementById('zoomBtn').addEventListener('click', () => {
    state.zoomed = !state.zoomed;
    document.getElementById('zoomLabel').textContent = state.zoomed ? '1.16×' : 'Zoom';
    playPopSound(state.zoomed ? 560 : 380);
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    state.zoomed = false;
    document.getElementById('zoomLabel').textContent = 'Zoom';
    selectToy('hero');
    showToast('Reset to Hero Froggo #1710!');
  });

  const infoModal = document.getElementById('infoModal');
  document.getElementById('infoBtn').addEventListener('click', () => {
    infoModal.hidden = false;
    playPopSound(480);
  });
  document.getElementById('closeModalBtn').addEventListener('click', () => {
    infoModal.hidden = true;
  });
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) infoModal.hidden = true;
  });

  document.getElementById('squishSelectedBtn').addEventListener('click', () => {
    setMode('toy');
    selectToy(state.selectedStickerId);
  });

  document.getElementById('downloadStickerBtn').addEventListener('click', () => {
    const st = STICKERS.find((s) => s.id === state.selectedStickerId) || STICKERS[0];
    downloadStickerPNG(st);
  });

  document.getElementById('downloadSheetBtn').addEventListener('click', downloadFullSheet);
}

/* Boot */
async function init() {
  initStarfield();
  bindControls();
  setupToyInteractions();

  try {
    const [hero, daylight, nightfall] = await Promise.all([
      loadImage('./assets/froggos-hero.jpg'),
      loadImage('./assets/sheet-daylight.jpg'),
      loadImage('./assets/sheet-nightfall.jpg'),
    ]);
    state.images.hero = hero;
    state.images.daylight = daylight;
    state.images.nightfall = nightfall;
    state.heroCutoutCanvas = buildHeroCutout(hero);

    buildDock();
    buildStickerHotspots();
    updateStickerTray();
    renderLoop();
  } catch (err) {
    console.error('Failed to load Froggos assets:', err);
    showToast('Could not load Froggos assets.');
  }
}

init();
