// Hold it up to the light — interactive controller, physics, discovery & film hook
import {
  NOTE_MM,
  NOUN_DAY,
  MICROPRINT_TEXT,
  ZONES,
  buildNoteTextures,
  renderLoupeVector,
  renderStillFallback,
} from './engraving.js';
import { createNoteRenderer } from './renderer.js';
import { createPaperAudio } from './audio.js';

const FEATURES = [
  { id: 'intaglio', name: 'raised ink', hint: 'Tilt the note slowly to catch the light on the ink.' },
  { id: 'ovi', name: 'shifting 2027', hint: 'Watch the 2027 at the bottom as you tilt it sideways.' },
  { id: 'foil', name: 'sunrise foil', hint: 'Tilt the foil strip along the edge to watch the sun rise.' },
  { id: 'watermark', name: 'watermark', hint: 'Try holding it up to the window.' },
  { id: 'microprint', name: 'hidden line', hint: 'Bring the lens over the thin line under art note, no cash value.' },
  { id: 'uv', name: 'uv drawing', hint: 'Switch on the lamp and move it slowly over the paper.' },
];

const params = new URLSearchParams(window.location.search);
const isFilmMode = params.get('film') === '1';
const forceNoWebGL = params.get('nowebgl') === '1';
const forceReduced = params.get('reduced') === '1';
const forceHighRes = params.get('highres') === '1';

const reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
let reducedMotion = forceReduced || Boolean(reducedQuery && reducedQuery.matches);

if (isFilmMode) {
  document.body.classList.add('film-mode');
}

// DOM elements
const stageEl = document.getElementById('stage');
const glCanvas = document.getElementById('gl-canvas');
const fallbackCanvas = document.getElementById('fallback-canvas');
const stillFallbackEl = document.getElementById('still-fallback');
const loupeEl = document.getElementById('loupe');
const loupeCanvas = document.getElementById('loupe-canvas');
const loupeMagEl = document.getElementById('loupe-mag');
const hintEl = document.getElementById('hint');
const markLabelEl = document.getElementById('mark-label');
const marksEl = document.getElementById('marks');
const tiltPromptEl = document.getElementById('tilt-prompt');
const dockEl = document.getElementById('dock');

const btnWindow = document.getElementById('btn-window');
const btnLens = document.getElementById('btn-lens');
const btnLamp = document.getElementById('btn-lamp');
const btnFlip = document.getElementById('btn-flip');
const btnSound = document.getElementById('btn-sound');

// Optional film title element (used only when ?film=1)
let filmTitleEl = null;
if (isFilmMode) {
  filmTitleEl = document.createElement('p');
  filmTitleEl.className = 'film-caption';
  filmTitleEl.style.opacity = '0';
  document.body.appendChild(filmTitleEl);
}

// Build authentic whole Office Noun (Day 14: vivid coffee bean, coral noggles, cobalt body)
const noun = globalThis.OfficeNoun.forDay(NOUN_DAY);
const audio = createPaperAudio();

// Interactive state
const state = {
  tiltX: 0.07,
  tiltY: -0.09,
  flipAngle: 0,
  flexX: 0,
  flexY: 0,
  flexVel: 0,
  windowAmt: 0,
  uvAmt: 0,
  lightX: -0.38,
  lightY: 0.44,
  lampU: 0.48,
  lampV: 0.48,
  lampScreenX: 0.5,
  lampScreenY: 0.48,
  time: 0,
  reducedMotion,
  zoomScale: 1.0,
  noteOffsetX: 0.0,
  noteOffsetY: 0.0,

  // Targets
  targetTiltX: 0.07,
  targetTiltY: -0.09,
  targetFlip: 0,
  targetWindow: 0,
  targetUv: 0,
  targetLightX: -0.38,
  targetLightY: 0.44,
  targetLampU: 0.48,
  targetLampV: 0.48,

  // Modes
  windowOn: false,
  lensOn: false,
  lampOn: false,
  isBack: false,

  // Loupe state (20x default)
  loupeU: 0.42,
  loupeV: ZONES.microprint.v,
  loupeZoom: 20,
  loupeScreenX: window.innerWidth * 0.5,
  loupeScreenY: window.innerHeight * 0.48,
  loupeVisible: false,

  // Interaction
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  lastPointerX: 0,
  lastPointerY: 0,
  pointerType: 'mouse',
  gyroActive: false,
  gyroBaseBeta: null,
  gyroBaseGamma: null,
  soundUnlocked: false,
  usedTool: false,
};

// Sync reduced-motion media query immediately when OS preference toggles
if (reducedQuery && reducedQuery.addEventListener) {
  reducedQuery.addEventListener('change', (e) => {
    reducedMotion = forceReduced || e.matches;
    state.reducedMotion = reducedMotion;
    if (reducedMotion) {
      state.flexX = 0;
      state.flexY = 0;
      state.flexVel = 0;
    }
  });
}

// Quiet dock once somebody has used a button
let dockAwakeTimer = 0;
function markToolUsed() {
  if (isFilmMode) return;
  if (!state.usedTool) {
    state.usedTool = true;
    document.body.classList.add('has-used-tool');
  }
  document.body.classList.add('dock-awake');
  if (dockAwakeTimer) window.clearTimeout(dockAwakeTimer);
  dockAwakeTimer = window.setTimeout(() => {
    document.body.classList.remove('dock-awake');
    dockAwakeTimer = 0;
  }, 1300);
}

// Discovery tracking
const discovered = new Set();
const progress = {
  tiltAccum: 0,
  lastTiltX: state.tiltX,
  lastTiltY: state.tiltY,
  windowTime: 0,
  foilLowSeen: false,
  foilHighSeen: false,
  foilTime: 0,
  oviGreenSeen: false,
  oviBlueSeen: false,
  oviTime: 0,
  microTime: 0,
  uvTime: 0,
  lastDiscoveryAt: performance.now(),
  hintVisible: false,
  finaleTriggered: false,
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function impulseFlex(amount) {
  if (reducedMotion) return;
  state.flexVel = clamp(state.flexVel + amount, -4, 4);
}

function isLandscapeLayout() {
  const rect = stageEl.getBoundingClientRect();
  return (rect.width / Math.max(1, rect.height)) >= 1.0;
}

function syncBodyMode() {
  if (state.lampOn) {
    document.body.dataset.mode = 'uv';
  } else if (state.windowOn) {
    document.body.dataset.mode = 'window';
  } else {
    document.body.dataset.mode = 'desk';
  }
  btnWindow.setAttribute('aria-pressed', String(state.windowOn));
  btnLens.setAttribute('aria-pressed', String(state.lensOn));
  btnLamp.setAttribute('aria-pressed', String(state.lampOn));
  btnFlip.setAttribute('aria-pressed', String(state.isBack));
  btnSound.setAttribute('aria-pressed', String(state.soundUnlocked && !audio.isMuted()));
  btnSound.textContent = (state.soundUnlocked && !audio.isMuted()) ? 'Sound on' : 'Sound off';
}

function setHint(text) {
  if (!hintEl) return;
  if (!text) {
    hintEl.textContent = '';
    hintEl.classList.add('is-hidden');
    progress.hintVisible = false;
    return;
  }
  hintEl.textContent = text;
  hintEl.classList.remove('is-hidden');
  progress.hintVisible = true;
}

function showMarkLabel(text) {
  if (!markLabelEl) return;
  markLabelEl.textContent = text;
  markLabelEl.classList.add('is-visible');
}

function unlockAudioOnGesture() {
  if (!state.soundUnlocked) {
    audio.unlock();
    state.soundUnlocked = true;
    syncBodyMode();
  }
}

function markDiscovered(id) {
  if (discovered.has(id) || isFilmMode) return;
  discovered.add(id);
  progress.lastDiscoveryAt = performance.now();
  setHint('');

  const meta = FEATURES.find((f) => f.id === id);
  const dot = marksEl ? marksEl.querySelector(`[data-feature="${id}"]`) : null;
  if (dot) {
    dot.classList.add('is-found');
    dot.setAttribute('aria-label', `${meta ? meta.name : id}, found`);
  }

  if (discovered.size < FEATURES.length) {
    audio.playDiscover(discovered.size);
    showMarkLabel(`${meta ? meta.name : id} · ${discovered.size} of 6`);
  } else if (!progress.finaleTriggered) {
    progress.finaleTriggered = true;
    if (marksEl) marksEl.classList.add('all-found');
    audio.playAllFound();
    showMarkLabel('All six found.');
    window.setTimeout(() => {
      if (state.lensOn) setLens(false, { silent: true });
      if (state.lampOn) setLamp(false, { silent: true });
      if (state.windowOn) setWindow(false, { silent: true });
      state.isBack = !state.isBack;
      state.targetFlip = state.isBack ? Math.PI : 0;
      state.targetTiltX = 0.05;
      state.targetTiltY = -0.06;
      impulseFlex(1.3);
      audio.playFlip();
      syncBodyMode();
    }, 850);
  }
}

function setWindow(on, { silent = false } = {}) {
  state.windowOn = Boolean(on);
  if (state.windowOn && state.lampOn) {
    state.lampOn = false;
    state.targetUv = 0;
  }
  state.targetWindow = state.windowOn ? 1 : 0;
  if (!silent) {
    audio.playWindow(state.windowOn);
    impulseFlex(state.windowOn ? 0.85 : -0.65);
  }
  syncBodyMode();
}

function setLamp(on, { silent = false } = {}) {
  state.lampOn = Boolean(on);
  if (state.lampOn && state.windowOn) {
    state.windowOn = false;
    state.targetWindow = 0;
  }
  if (state.lampOn) {
    state.targetLampU = 0.50;
    state.targetLampV = 0.34;
    state.lampScreenX = 0.50;
    state.lampScreenY = 0.38;
  }
  state.targetUv = state.lampOn ? 1 : 0;
  if (!silent) audio.playTool('lamp');
  syncBodyMode();
}

function setLens(on, { silent = false } = {}) {
  state.lensOn = Boolean(on);
  state.loupeVisible = state.lensOn;
  if (loupeEl) {
    loupeEl.hidden = !state.lensOn;
  }
  if (state.lensOn) {
    state.loupeU = clamp(state.loupeU || 0.42, 0.08, 0.92);
    state.loupeV = clamp(state.loupeV || ZONES.microprint.v, 0.08, 0.92);
    positionLoupeFromUV(state.loupeU, state.loupeV);
    updateLoupeMagLabel();
  }
  if (!silent) audio.playTool('lens');
  syncBodyMode();
}

function toggleFlip() {
  state.isBack = !state.isBack;
  state.targetFlip = state.isBack ? Math.PI : 0;
  impulseFlex(1.4);
  audio.playFlip();
  syncBodyMode();
}

function resetView() {
  state.targetTiltX = 0.07;
  state.targetTiltY = -0.09;
  state.targetLightX = -0.38;
  state.targetLightY = 0.44;
  setWindow(false, { silent: true });
  setLamp(false, { silent: true });
  setLens(false, { silent: true });
  state.isBack = false;
  state.targetFlip = 0;
  syncBodyMode();
}

function updateLoupeMagLabel() {
  if (loupeMagEl) {
    loupeMagEl.textContent = `${Math.round(state.loupeZoom)}×`;
  }
}

// Compute aspect-preserved screen box matching upright-on-phone & sideways-on-laptop
function getNoteScreenBox() {
  const rect = stageEl.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  const sideways = (w / Math.max(1, h)) >= 1.0;
  const visualAspect = sideways ? (1 / NOTE_MM.aspect) : NOTE_MM.aspect;

  const fillW = useFallback2D ? 0.84 : (sideways ? 0.72 : 0.80);
  const fillH = useFallback2D ? 0.78 : (sideways ? 0.58 : 0.69);
  const availW = Math.max(100, w * fillW);
  const availH = Math.max(100, h * fillH);

  let noteW = availW;
  let noteH = noteW / visualAspect;
  if (noteH > availH) {
    noteH = availH;
    noteW = noteH * visualAspect;
  }
  const nudgeY = (!useFallback2D && !sideways) ? -h * 0.015 : 0;
  return {
    left: rect.left + (w - noteW) * 0.5,
    top: rect.top + (h - noteH) * 0.5 + nudgeY,
    width: noteW,
    height: noteH,
    sideways,
    stageRect: rect,
  };
}

let textures = null;
let renderer = null;
let useFallback2D = false;

function clientToNoteUV(clientX, clientY) {
  if (renderer && !useFallback2D) {
    const hit = renderer.screenToNoteUV(clientX, clientY, state);
    if (hit) {
      return {
        u: hit.clampedU,
        v: hit.clampedV,
        inside: hit.hit,
      };
    }
  }
  const box = getNoteScreenBox();
  const nx = (clientX - box.left) / Math.max(1, box.width);
  const ny = (clientY - box.top) / Math.max(1, box.height);
  let u, v;
  if (box.sideways) {
    // Sideways: top of note (v=0) is at screen left (nx=0), right of note (u=1) is at screen top (ny=0)
    v = nx;
    u = 1 - ny;
  } else {
    u = nx;
    v = ny;
  }
  return {
    u: clamp(u, 0.02, 0.98),
    v: clamp(v, 0.02, 0.98),
    inside: nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1,
  };
}

function positionLoupeElement(clientX, clientY) {
  if (!loupeEl || !state.loupeVisible) return;
  const rect = stageEl.getBoundingClientRect();
  const lSize = loupeEl.offsetWidth || 220;
  const half = lSize * 0.5;
  const x = clamp(clientX, half + 8, Math.max(half + 8, rect.width - half - 8));
  const y = clamp(clientY, half + 8, Math.max(half + 8, rect.height - half - 8));
  state.loupeScreenX = x;
  state.loupeScreenY = y;
  loupeEl.style.left = `${x.toFixed(1)}px`;
  loupeEl.style.top = `${y.toFixed(1)}px`;
}

function positionLoupeFromUV(u, v) {
  const box = getNoteScreenBox();
  let cx, cy;
  if (box.sideways) {
    cx = box.left + v * box.width;
    cy = box.top + (1 - u) * box.height;
  } else {
    cx = box.left + u * box.width;
    cy = box.top + v * box.height;
  }
  positionLoupeElement(cx, cy);
}

// Button handlers
btnWindow.addEventListener('click', () => {
  unlockAudioOnGesture();
  markToolUsed();
  setWindow(!state.windowOn);
});
btnLens.addEventListener('click', () => {
  unlockAudioOnGesture();
  markToolUsed();
  setLens(!state.lensOn);
});
btnLamp.addEventListener('click', () => {
  unlockAudioOnGesture();
  markToolUsed();
  setLamp(!state.lampOn);
});
btnFlip.addEventListener('click', () => {
  unlockAudioOnGesture();
  markToolUsed();
  toggleFlip();
});
btnSound.addEventListener('click', () => {
  markToolUsed();
  if (!state.soundUnlocked) {
    unlockAudioOnGesture();
    audio.setMuted(false);
  } else {
    audio.setMuted(!audio.isMuted());
  }
  syncBodyMode();
});

// Pointer interactions (one thumb on phone, mouse on laptop)
let lastTapTime = 0;

stageEl.addEventListener('pointerdown', (e) => {
  if (isFilmMode) return;
  unlockAudioOnGesture();
  state.pointerType = e.pointerType || 'mouse';
  state.dragging = true;
  state.dragStartX = e.clientX;
  state.dragStartY = e.clientY;
  state.lastPointerX = e.clientX;
  state.lastPointerY = e.clientY;
  try { stageEl.setPointerCapture(e.pointerId); } catch {}

  if (state.lensOn) {
    const offsetY = state.pointerType === 'touch' ? -72 : 0;
    const sampleY = e.clientY + offsetY;
    const uv = clientToNoteUV(e.clientX, sampleY);
    state.loupeU = uv.u;
    state.loupeV = uv.v;
    positionLoupeElement(e.clientX, sampleY);
  } else if (state.lampOn) {
    const uv = clientToNoteUV(e.clientX, e.clientY);
    state.targetLampU = uv.u;
    state.targetLampV = uv.v;
    const rect = stageEl.getBoundingClientRect();
    state.lampScreenX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    state.lampScreenY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
  }
});

stageEl.addEventListener('pointermove', (e) => {
  if (isFilmMode) return;
  const rect = stageEl.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
  const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

  if (!state.dragging && e.pointerType === 'mouse') {
    if (state.lampOn) {
      const uv = clientToNoteUV(e.clientX, e.clientY);
      state.targetLampU = uv.u;
      state.targetLampV = uv.v;
      state.lampScreenX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      state.lampScreenY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      state.targetLightX = clamp(nx * 0.7, -0.9, 0.9);
      state.targetLightY = clamp(ny * 0.7, -0.9, 0.9);
      return;
    }
    if (state.lensOn) {
      const uv = clientToNoteUV(e.clientX, e.clientY);
      state.loupeU = uv.u;
      state.loupeV = uv.v;
      positionLoupeElement(e.clientX, e.clientY);
      return;
    }
    state.targetLightX = clamp(-0.28 + nx * 0.58, -0.95, 0.95);
    state.targetLightY = clamp(0.35 + ny * 0.45, -0.85, 0.95);
    return;
  }

  if (!state.dragging) return;

  const dx = e.clientX - state.lastPointerX;
  const dy = e.clientY - state.lastPointerY;
  state.lastPointerX = e.clientX;
  state.lastPointerY = e.clientY;

  if (state.lensOn) {
    const offsetY = state.pointerType === 'touch' ? -72 : 0;
    const sampleY = e.clientY + offsetY;
    const uv = clientToNoteUV(e.clientX, sampleY);
    state.loupeU = uv.u;
    state.loupeV = uv.v;
    positionLoupeElement(e.clientX, sampleY);
    state.targetTiltY = clamp(state.targetTiltY + dx * 0.0012, -0.35, 0.35);
    state.targetTiltX = clamp(state.targetTiltX + dy * 0.0012, -0.30, 0.30);
    return;
  }

  if (state.lampOn && state.pointerType === 'touch') {
    const uv = clientToNoteUV(e.clientX, e.clientY);
    state.targetLampU = uv.u;
    state.targetLampV = uv.v;
    state.lampScreenX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    state.lampScreenY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    state.targetTiltY = clamp(state.targetTiltY + dx * 0.0026, -0.56, 0.56);
    state.targetTiltX = clamp(state.targetTiltX + dy * 0.0024, -0.46, 0.46);
    impulseFlex(Math.hypot(dx, dy) * 0.012);
    return;
  }

  const sens = state.pointerType === 'touch' ? 0.0056 : 0.0048;
  state.targetTiltY = clamp(state.targetTiltY + dx * sens, -0.68, 0.68);
  state.targetTiltX = clamp(state.targetTiltX + dy * sens, -0.54, 0.54);
  state.targetLightX = clamp(-0.2 + state.targetTiltY * 0.9, -0.95, 0.95);
  state.targetLightY = clamp(0.35 - state.targetTiltX * 0.85, -0.85, 0.95);

  const speed = Math.hypot(dx, dy);
  impulseFlex(speed * 0.024);
  if (speed > 2.5) {
    audio.onPaperMove(Math.min(1, speed / 32), Math.hypot(state.flexX, state.flexY));
  }
});

function endPointerDrag(e) {
  if (!state.dragging) return;
  const dist = Math.hypot(e.clientX - state.dragStartX, e.clientY - state.dragStartY);
  state.dragging = false;
  if (dist < 8 && !state.lensOn) {
    const now = performance.now();
    if (now - lastTapTime < 320) {
      toggleFlip();
      lastTapTime = 0;
    } else {
      lastTapTime = now;
    }
  }
}

stageEl.addEventListener('pointerup', endPointerDrag);
stageEl.addEventListener('pointercancel', endPointerDrag);

stageEl.addEventListener('wheel', (e) => {
  if (!state.lensOn || isFilmMode) return;
  e.preventDefault();
  state.loupeZoom = clamp(state.loupeZoom - Math.sign(e.deltaY) * 2, 8, 20);
  updateLoupeMagLabel();
}, { passive: false });

// Keyboard-only complete control
window.addEventListener('keydown', (e) => {
  if (isFilmMode) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toLowerCase();

  const wasSoundUnlocked = state.soundUnlocked;
  if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'w', 'l', 'u', 'f', 'm', 'r', ' ', '+', '=', '-', '[', ']'].includes(key)) {
    unlockAudioOnGesture();
  }

  if (key === 'w') { e.preventDefault(); markToolUsed(); setWindow(!state.windowOn); return; }
  if (key === 'l') { e.preventDefault(); markToolUsed(); setLens(!state.lensOn); return; }
  if (key === 'u') { e.preventDefault(); markToolUsed(); setLamp(!state.lampOn); return; }
  if (key === 'f' || (key === ' ' && document.activeElement === stageEl)) {
    e.preventDefault();
    markToolUsed();
    toggleFlip();
    return;
  }
  if (key === 'm') {
    e.preventDefault();
    markToolUsed();
    if (!wasSoundUnlocked) {
      audio.setMuted(false);
    } else {
      audio.setMuted(!audio.isMuted());
    }
    syncBodyMode();
    return;
  }
  if (key === 'r') { e.preventDefault(); resetView(); return; }
  if (state.lensOn && (key === '+' || key === '=' || key === ']')) {
    e.preventDefault();
    state.loupeZoom = clamp(state.loupeZoom + 2, 8, 20);
    updateLoupeMagLabel();
    return;
  }
  if (state.lensOn && (key === '-' || key === '[')) {
    e.preventDefault();
    state.loupeZoom = clamp(state.loupeZoom - 2, 8, 20);
    updateLoupeMagLabel();
    return;
  }

  const step = e.shiftKey ? 0.025 : 0.055;
  if (key === 'arrowleft' || key === 'arrowright' || key === 'arrowup' || key === 'arrowdown') {
    e.preventDefault();
    const dx = key === 'arrowright' ? 1 : (key === 'arrowleft' ? -1 : 0);
    const dy = key === 'arrowdown' ? 1 : (key === 'arrowup' ? -1 : 0);
    const sideways = isLandscapeLayout();

    if (state.lensOn) {
      const uvStep = e.shiftKey ? 0.015 : 0.038;
      // Move loupe intuitively in screen directions regardless of upright/sideways orientation
      const du = sideways ? -dy * uvStep : dx * uvStep;
      const dv = sideways ? dx * uvStep : dy * uvStep;
      state.loupeU = clamp(state.loupeU + du, 0.04, 0.96);
      state.loupeV = clamp(state.loupeV + dv, 0.04, 0.96);
      positionLoupeFromUV(state.loupeU, state.loupeV);
    } else if (state.lampOn) {
      const uvStep = 0.055;
      const du = sideways ? -dy * uvStep : dx * uvStep;
      const dv = sideways ? dx * uvStep : dy * uvStep;
      state.targetLampU = clamp(state.targetLampU + du, 0.05, 0.95);
      state.targetLampV = clamp(state.targetLampV + dv, 0.05, 0.95);
      state.lampScreenX = clamp(state.lampScreenX + dx * 0.055, 0.08, 0.92);
      state.lampScreenY = clamp(state.lampScreenY + dy * 0.055, 0.08, 0.92);
    } else {
      state.targetTiltY = clamp(state.targetTiltY + dx * step * 2.2, -0.68, 0.68);
      state.targetTiltX = clamp(state.targetTiltX + dy * step * 2.0, -0.54, 0.54);
      state.targetLightX = clamp(-0.2 + state.targetTiltY * 0.9, -0.95, 0.95);
      state.targetLightY = clamp(0.35 - state.targetTiltX * 0.85, -0.85, 0.95);
      impulseFlex(0.60);
      audio.onPaperMove(0.42, 0.35);
    }
  }
});

// Gentle mobile tilt (DeviceOrientation)
const isTouchDevice = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
if (!isFilmMode && isTouchDevice && 'DeviceOrientationEvent' in window && tiltPromptEl) {
  tiltPromptEl.hidden = false;
  tiltPromptEl.addEventListener('click', async () => {
    unlockAudioOnGesture();
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') {
          tiltPromptEl.hidden = true;
          return;
        }
      }
      state.gyroActive = true;
      tiltPromptEl.hidden = true;
      window.addEventListener('deviceorientation', (ev) => {
        if (!state.gyroActive || state.dragging || ev.beta == null || ev.gamma == null) return;
        if (state.gyroBaseBeta === null) {
          state.gyroBaseBeta = ev.beta;
          state.gyroBaseGamma = ev.gamma;
        }
        const dBeta = clamp((ev.beta - state.gyroBaseBeta) * (Math.PI / 180), -0.52, 0.52);
        const dGamma = clamp((ev.gamma - state.gyroBaseGamma) * (Math.PI / 180), -0.64, 0.64);
        state.targetTiltX = dBeta * 0.95;
        state.targetTiltY = dGamma * 0.95;
        state.targetLightX = clamp(-0.2 + dGamma * 0.9, -0.95, 0.95);
        state.targetLightY = clamp(0.35 - dBeta * 0.85, -0.85, 0.95);
      });
    } catch {
      tiltPromptEl.hidden = true;
    }
  });
}

// Discovery evaluator
function evaluateDiscoveries(dt) {
  if (isFilmMode) return;
  const frontFacing = Math.cos(state.flipAngle) > 0.35;
  const daylight = state.windowAmt < 0.45 && state.uvAmt < 0.45;
  const tiltMag = Math.hypot(state.tiltX, state.tiltY);

  // 1. Raised ink
  const dTilt = Math.hypot(state.tiltX - progress.lastTiltX, state.tiltY - progress.lastTiltY);
  progress.lastTiltX = state.tiltX;
  progress.lastTiltY = state.tiltY;
  if (daylight && tiltMag > 0.24) {
    progress.tiltAccum += dTilt + dt * (tiltMag > 0.34 ? 0.38 : 0.0);
    if (progress.tiltAccum > 0.95) markDiscovered('intaglio');
  }

  // 2. Watermark + thread + see-through register
  if (state.windowAmt > 0.72) {
    progress.windowTime += dt;
    if (progress.windowTime > 0.9) markDiscovered('watermark');
  }

  // 3. Sunrise foil
  if (frontFacing && daylight) {
    const sunLift = clamp(0.24 + state.tiltY * 0.95 - state.tiltX * 0.70, 0, 1);
    if (sunLift < 0.36) progress.foilLowSeen = true;
    if (sunLift > 0.58) {
      progress.foilHighSeen = true;
      progress.foilTime += dt;
    }
    if ((progress.foilLowSeen && progress.foilHighSeen && progress.foilTime > 0.35) || progress.foilTime > 1.1) {
      markDiscovered('foil');
    }
  }

  // 4. Shifting 2027 (OVI green -> blue)
  if (frontFacing && daylight) {
    if (tiltMag < 0.25) progress.oviGreenSeen = true;
    if (tiltMag > 0.42 || Math.abs(state.tiltY) > 0.38) {
      progress.oviBlueSeen = true;
      progress.oviTime += dt;
    }
    if ((progress.oviGreenSeen && progress.oviBlueSeen && progress.oviTime > 0.35) || progress.oviTime > 1.0) {
      markDiscovered('ovi');
    }
  }

  // 5. Microprint hidden line under the 20x lens
  if (state.lensOn && frontFacing && state.loupeZoom >= 12) {
    const mp = ZONES.microprint;
    const onLine = state.loupeU >= mp.u0 - 0.04 && state.loupeU <= mp.u1 + 0.04 &&
      Math.abs(state.loupeV - mp.v) <= 0.045;
    if (onLine) {
      progress.microTime += dt;
      if (progress.microTime > 0.65) markDiscovered('microprint');
    }
  }

  // 6. UV lamp drawing
  if (state.uvAmt > 0.72) {
    progress.uvTime += dt;
    if (progress.uvTime > 0.9) markDiscovered('uv');
  }

  // Gentle hint after 15 seconds without a new discovery
  if (discovered.size < FEATURES.length && !progress.hintVisible) {
    const idleMs = performance.now() - progress.lastDiscoveryAt;
    if (idleMs > 15000) {
      const next = FEATURES.find((f) => !discovered.has(f.id));
      if (next) setHint(next.hint);
    }
  }
}

// Resize handling
let lastFallbackKey = '';

function handleResize() {
  const rect = stageEl.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, isFilmMode ? 1 : 2);

  if (renderer && !useFallback2D) {
    renderer.resize(w, h, dpr);
  } else if (fallbackCanvas && !fallbackCanvas.hidden) {
    fallbackCanvas.width = Math.round(w * dpr);
    fallbackCanvas.height = Math.round(h * dpr);
    fallbackCanvas.style.width = `${w}px`;
    fallbackCanvas.style.height = `${h}px`;
    lastFallbackKey = '';
  }

  if (state.loupeVisible) {
    positionLoupeFromUV(state.loupeU, state.loupeV);
  }
}

window.addEventListener('resize', handleResize);

const loupeCtx = loupeCanvas ? loupeCanvas.getContext('2d') : null;

function renderAll(forceFallback = false) {
  state.reducedMotion = reducedMotion;

  if (renderer && !useFallback2D) {
    renderer.render(state);
  } else if (fallbackCanvas && !fallbackCanvas.hidden && textures) {
    const side = Math.cos(state.flipAngle) < 0 ? 'back' : 'front';
    const key = [
      side,
      state.tiltX.toFixed(3),
      state.tiltY.toFixed(3),
      state.windowAmt.toFixed(3),
      state.uvAmt.toFixed(3),
      state.lightX.toFixed(2),
      state.lightY.toFixed(2),
      state.lampU.toFixed(3),
      state.lampV.toFixed(3),
      fallbackCanvas.width,
      fallbackCanvas.height,
    ].join('|');
    if (forceFallback || key !== lastFallbackKey) {
      lastFallbackKey = key;
      renderStillFallback(fallbackCanvas, noun, {
        ...state,
        side,
        sideways: isLandscapeLayout(),
      }, textures);
    }
  }

  if (state.loupeVisible && loupeCtx) {
    const side = Math.cos(state.flipAngle) < 0 ? 'back' : 'front';
    renderLoupeVector(loupeCtx, loupeCanvas.width, {
      noun,
      side,
      u: state.loupeU,
      v: state.loupeV,
      zoom: state.loupeZoom,
      tiltX: state.tiltX,
      tiltY: state.tiltY,
      lightX: state.lightX,
      lightY: state.lightY,
      windowAmt: state.windowAmt,
      uvAmt: state.uvAmt,
      lampU: state.lampU,
      lampV: state.lampV,
    });
  }
}

// Main 60fps animation loop — stops cleanly when tab is hidden
let rafId = 0;
let lastFrameMs = performance.now();

function tick(now) {
  if (document.hidden || isFilmMode) {
    rafId = 0;
    return;
  }
  const dt = clamp((now - lastFrameMs) / 1000, 0.001, 0.05);
  lastFrameMs = now;
  state.time += dt;

  const smooth = reducedMotion ? 1.0 : (1 - Math.exp(-dt * 9.5));
  const modeSmooth = reducedMotion ? 1.0 : (1 - Math.exp(-dt * 6.5));
  const flipSmooth = reducedMotion ? 1.0 : (1 - Math.exp(-dt * 7.2));

  const breathX = (!useFallback2D && !state.dragging && !state.lensOn && !reducedMotion)
    ? Math.sin(state.time * 0.85) * 0.016
    : 0;
  const breathY = (!useFallback2D && !state.dragging && !state.lensOn && !reducedMotion)
    ? Math.cos(state.time * 0.65) * 0.020
    : 0;

  const prevTiltX = state.tiltX;
  const prevTiltY = state.tiltY;
  const prevFlip = state.flipAngle;

  state.tiltX = lerp(state.tiltX, state.targetTiltX + breathX, smooth);
  state.tiltY = lerp(state.tiltY, state.targetTiltY + breathY, smooth);
  state.flipAngle = lerp(state.flipAngle, state.targetFlip, flipSmooth);
  state.windowAmt = lerp(state.windowAmt, state.targetWindow, modeSmooth);
  state.uvAmt = lerp(state.uvAmt, state.targetUv, modeSmooth);
  state.lightX = lerp(state.lightX, state.targetLightX, smooth);
  state.lightY = lerp(state.lightY, state.targetLightY, smooth);
  state.lampU = lerp(state.lampU, state.targetLampU, smooth);
  state.lampV = lerp(state.lampV, state.targetLampV, smooth);

  if (reducedMotion) {
    state.flexX = 0;
    state.flexY = 0;
    state.flexVel = 0;
  } else {
    const velY = (state.tiltY - prevTiltY) / dt;
    const velX = (state.tiltX - prevTiltX) / dt;
    const velFlip = (state.flipAngle - prevFlip) / dt;
    const flexTargetX = clamp(velY * 0.055 + velFlip * 0.045, -0.32, 0.32);
    const flexTargetY = clamp(velX * 0.055, -0.28, 0.28);
    state.flexX = lerp(state.flexX, flexTargetX, 1 - Math.exp(-dt * 12));
    state.flexY = lerp(state.flexY, flexTargetY, 1 - Math.exp(-dt * 12));
    state.flexVel *= Math.exp(-dt * 6.5);
  }

  evaluateDiscoveries(dt);
  renderAll();
  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (!rafId && !document.hidden && !isFilmMode) {
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(tick);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    audio.suspend();
  } else {
    audio.resume();
    startLoop();
  }
});

// Boot once bundled woff2 fonts are ready (fast local load, 450ms safety guard)
async function boot() {
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 450)),
      ]);
    } catch {}
  }

  const isSmallPhone = Math.min(window.innerWidth, window.innerHeight) < 500;
  const maxDim = isFilmMode || forceHighRes ? 3072 : (isSmallPhone ? 1536 : 2048);

  try {
    textures = buildNoteTextures(noun, { maxDim, width: maxDim });
    if (!forceNoWebGL) {
      renderer = createNoteRenderer(glCanvas, textures);
    }
  } catch (err) {
    console.warn('Note WebGL setup fell back:', err);
    renderer = null;
  }

  if (!renderer) {
    useFallback2D = true;
    glCanvas.hidden = true;
    if (textures && fallbackCanvas && fallbackCanvas.getContext) {
      fallbackCanvas.hidden = false;
    } else if (stillFallbackEl) {
      stillFallbackEl.hidden = false;
    }
  }

  handleResize();
  syncBodyMode();

  // Expose deterministic test & film rendering API once ready
  window.__LIGHT_API = {
    NOTE_MM,
    ZONES,
    MICROPRINT_TEXT,
    isWebGL2: Boolean(renderer && !useFallback2D),
    isSideways: () => isLandscapeLayout(),
    getState: () => ({ ...state, discovered: [...discovered] }),
    getDiscovered: () => [...discovered],
    setState: (patch = {}) => {
      Object.assign(state, patch);
      if (patch.tiltX !== undefined) state.targetTiltX = patch.tiltX;
      if (patch.tiltY !== undefined) state.targetTiltY = patch.tiltY;
      if (patch.flipAngle !== undefined) {
        state.targetFlip = patch.flipAngle;
        state.isBack = Math.cos(patch.flipAngle) < 0;
      }
      if (patch.windowAmt !== undefined) {
        state.targetWindow = patch.windowAmt;
        state.windowOn = patch.windowAmt > 0.5;
      }
      if (patch.uvAmt !== undefined) {
        state.targetUv = patch.uvAmt;
        state.lampOn = patch.uvAmt > 0.5;
      }
      if (patch.lightX !== undefined) state.targetLightX = patch.lightX;
      if (patch.lightY !== undefined) state.targetLightY = patch.lightY;
      if (patch.lampU !== undefined) state.targetLampU = patch.lampU;
      if (patch.lampV !== undefined) state.targetLampV = patch.lampV;
      if (patch.lensOn !== undefined) {
        state.lensOn = Boolean(patch.lensOn);
        state.loupeVisible = state.lensOn;
        if (loupeEl) loupeEl.hidden = !state.lensOn;
      }
      if (patch.loupeScreenX !== undefined && patch.loupeScreenY !== undefined && loupeEl) {
        loupeEl.style.left = `${patch.loupeScreenX.toFixed(1)}px`;
        loupeEl.style.top = `${patch.loupeScreenY.toFixed(1)}px`;
      } else if (state.loupeVisible && (patch.loupeU !== undefined || patch.loupeV !== undefined)) {
        positionLoupeFromUV(state.loupeU, state.loupeV);
      }
      if (patch.loupeZoom !== undefined) updateLoupeMagLabel();
      syncBodyMode();
      renderAll(true);
    },
    renderFrame: () => renderAll(true),
    setFilmCaption: (text, opacity = 1) => {
      if (!filmTitleEl) return;
      filmTitleEl.textContent = text || '';
      filmTitleEl.style.opacity = String(opacity);
    },
    triggerAllFound: () => {
      for (const f of FEATURES) markDiscovered(f.id);
    },
  };

  progress.lastDiscoveryAt = performance.now();
  renderAll(true);
  if (!isFilmMode) {
    startLoop();
  }
}

boot();
