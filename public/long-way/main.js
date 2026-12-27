// Main controller for "The long way to midnight".
// Orchestrates 3D scene playback, NYE wall-clock sync, spatial Web Audio foley,
// touch/mouse/keyboard interaction, tab visibility pause, reduced motion, and WebGL fallback.

import { RUN_DATA } from './run-data.js';
import { OfficeScene } from './scene.js';
import { SpatialFoleyEngine } from './audio.js';
import { MidnightClock, RUN_DURATION, TOTAL_DURATION, getLocalizedGreeting, formatCountdown } from './clock.js';

const canvas = document.getElementById('scene-canvas');
const fallbackEl = document.getElementById('fallback');
const introEl = document.getElementById('intro');
const startBtn = document.getElementById('start-btn');
const nyeHintEl = document.getElementById('nye-hint');
const clockReadoutEl = document.getElementById('clock-readout');
const soundBtn = document.getElementById('sound-btn');
const liveSoundPromptEl = document.getElementById('live-sound-prompt');
const liveSoundBtn = document.getElementById('live-sound-btn');
const finaleEl = document.getElementById('finale');
const greetingEl = document.getElementById('greeting');
const againBtn = document.getElementById('again-btn');
const shareBtn = document.getElementById('share-btn');
const shareStatusEl = document.getElementById('share-status');
const srStatusEl = document.getElementById('sr-status');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = reducedMotionQuery.matches;

const clock = new MidnightClock();
const audio = new SpatialFoleyEngine(RUN_DATA.events);

// Set localized "happy new year"
greetingEl.textContent = getLocalizedGreeting();

// Check for film-rendering deterministic mode (?film=1 hides UI chrome and disables rAF)
const params = new URLSearchParams(window.location.search);
const isFilmMode = params.get('film') === '1';
if (isFilmMode) {
  introEl.hidden = true;
  document.querySelector('.top-bar').hidden = true;
  document.querySelector('.colophon').hidden = true;
  finaleEl.hidden = true;
}

// Attempt WebGL scene boot; gracefully show still.jpg fallback if WebGL is disabled/unavailable
let scene = null;
function hasWebGL() {
  if (params.get('nowebgl') === '1') return false;
  try {
    const test = document.createElement('canvas');
    return !!(test.getContext('webgl2') || test.getContext('webgl') || test.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

if (hasWebGL()) {
  try {
    scene = new OfficeScene(canvas, { reducedMotion });
  } catch (err) {
    console.warn('WebGL init failed, showing still fallback:', err);
    scene = null;
  }
}

if (!scene) {
  fallbackEl.hidden = false;
  introEl.hidden = true;
  soundBtn.hidden = true;
  canvas.hidden = true;
}

// Playback state
const state = {
  phase: 'idle', // 'idle' | 'running' | 'done'
  source: 'manual', // 'manual' | 'nye_live'
  runTime: 0,
  prevRunTime: 0,
  manualStartPerfMs: 0,
  soundUnlocked: false,
  soundMuted: true,
  gongLandedAtMs: null,
  finaleShown: false,
  lastMilestoneAnnounced: -1,
};

const MILESTONE_CALLOUTS = [
  [0.1, 'The marble rolls off the ledger stack.'],
  [5.6, 'Rolling down the wooden ruler.'],
  [11.6, 'The pencil seesaw tips a brass cylinder.'],
  [14.7, 'Nine office binders topple in a row.'],
  [24.9, 'The hole punch clicks and turns on the desk fan.'],
  [33.8, 'The fan breeze turns a stack of memos page by page.'],
  [41.8, 'A coffee mug slides down the meeting table.'],
  [51.2, 'The mug slows to a near stop at the table seam.'],
  [54.2, 'It slips free and reaches the water cooler.'],
  [57.2, 'The water cooler glugs and lifts a cork on a string.'],
  [71.6, 'The brass desk lamp swings its light across the room.'],
  [77.8, 'The calendar turns from 2026 to 2027.'],
  [88.0, 'Midnight. The brass gong rings.'],
];

function soundIsOn() {
  return state.soundUnlocked && !state.soundMuted && audio.ctx?.state === 'running';
}

var soundCheck = 0;
function updateSoundButton() {
  clearTimeout(soundCheck);
  // Asked for sound and it isn't there: it's either starting or a phone call has it. Give it a moment before saying so.
  if (state.soundUnlocked && !state.soundMuted && !soundIsOn()) soundCheck = setTimeout(paintSound, 800);
  else paintSound();
}

function paintSound() {
  const on = soundIsOn();
  soundBtn.textContent = on ? 'Sound on' : 'Sound off';
  soundBtn.setAttribute('aria-pressed', String(on));
  liveSoundPromptEl.hidden = !(state.source === 'nye_live' && state.phase === 'running' && !on && !state.finaleShown);
}

function enableSoundFromGesture() {
  void keepScreenAwake();
  audio.unlock().then(updateSoundButton, updateSoundButton);
  if (audio.ctx) audio.ctx.onstatechange = updateSoundButton;
  state.soundUnlocked = true;
  state.soundMuted = false;
  audio.setMuted(false);
  updateSoundButton();
}

function toggleSound() {
  // A phone call can stop the sound underneath us. Then this button starts it again.
  if (!state.soundUnlocked || audio.ctx?.state !== 'running') {
    enableSoundFromGesture();
  } else {
    state.soundMuted = !state.soundMuted;
    audio.setMuted(state.soundMuted);
    updateSoundButton();
  }
}

function showFinale() {
  if (state.finaleShown || isFilmMode) return;
  state.finaleShown = true;
  finaleEl.hidden = false;
  updateSoundButton();
  requestAnimationFrame(() => finaleEl.classList.add('visible'));
}

function hideFinale() {
  state.finaleShown = false;
  finaleEl.classList.remove('visible');
  finaleEl.hidden = true;
  shareStatusEl.textContent = '';
}

let midnightGongTimer = 0;
function clearMidnightGongTimer() {
  if (midnightGongTimer) {
    clearTimeout(midnightGongTimer);
    midnightGongTimer = 0;
  }
}

function schedulePrecisionMidnightGong(cs) {
  if (state.source !== 'nye_live' || state.gongLandedAtMs !== null || midnightGongTimer) return;
  if (cs.mode !== 'nye_live' || cs.secondsUntilMidnight <= 0 || cs.secondsUntilMidnight > 3.5) return;
  const delayMs = Math.max(0, cs.secondsUntilMidnight * 1000);
  midnightGongTimer = setTimeout(() => {
    midnightGongTimer = 0;
    if (state.source !== 'nye_live' || state.gongLandedAtMs !== null) return;
    state.gongLandedAtMs = clock.nowMs();
    if (!tabHidden && state.soundUnlocked && !state.soundMuted) {
      audio.triggerGongNow(RUN_DATA.layout.gongPos);
    }
  }, delayMs);
}

function setIntroHidden(hidden) {
  introEl.classList.toggle('hidden-fade', hidden);
  introEl.inert = hidden;
  startBtn.disabled = hidden;
}

function startManualRun({ fromGesture = true } = {}) {
  if (!scene) return;
  if (fromGesture && (!state.soundUnlocked || (!state.soundMuted && audio.ctx?.state !== 'running'))) {
    enableSoundFromGesture();
  }
  clearMidnightGongTimer();
  hideFinale();
  state.phase = 'running';
  state.source = 'manual';
  state.runTime = 0;
  state.prevRunTime = -0.01;
  state.manualStartPerfMs = performance.now();
  state.gongLandedAtMs = null;
  state.lastMilestoneAnnounced = -1;
  audio.reset();
  setIntroHidden(true);
  updateSoundButton();
}

function enterLiveNYERun(initialRunTime) {
  if (!scene) return;
  clearMidnightGongTimer();
  hideFinale();
  state.phase = initialRunTime >= TOTAL_DURATION ? 'done' : 'running';
  state.source = 'nye_live';
  state.runTime = Math.min(initialRunTime, TOTAL_DURATION);
  // Prevent firing a burst of past sound events when joining mid-run (e.g. 11:59:30)
  state.prevRunTime = state.runTime - 0.001;
  state.gongLandedAtMs = null;
  state.lastMilestoneAnnounced = -1;
  audio.joinIn();
  setIntroHidden(true);
  scene.applyTime(state.runTime);
  if (state.runTime >= RUN_DURATION + 2.2) {
    showFinale();
  }
  updateSoundButton();
}

function syncWithClockOnBoot() {
  clearMidnightGongTimer();
  const cs = clock.getState();
  if (cs.mode === 'nye_live' || cs.mode === 'nye_afterglow') {
    enterLiveNYERun(cs.runTime);
    schedulePrecisionMidnightGong(cs);
  } else {
    state.phase = 'idle';
    state.source = 'manual';
    state.runTime = 0;
    setIntroHidden(false);
    if (scene) scene.applyTime(0);
    updateNYEUI(cs);
  }
}

function updateNYEUI(cs) {
  if (isFilmMode) return;
  if (cs.mode === 'nye_countdown') {
    clockReadoutEl.textContent = `${cs.clockLabel} · starts in ${formatCountdown(cs.secondsUntilStart)}`;
    nyeHintEl.hidden = false;
    // In the evening, the one thing you have to do is turn the sound on. No phone will do that by itself.
    const evening = cs.secondsUntilStart < EVENING;
    const soundOn = soundIsOn();
    const wait = `Starts by itself at 11:58:32 pm (${formatCountdown(cs.secondsUntilStart)}).`;
    const words = !evening ? wait
      : !soundOn ? `${wait} Plug your phone in, turn the sound on, and leave this open.`
        : wakeRefused ? `${wait} Leave this open, and turn off auto-lock so your phone stays awake.`
          : `${wait} You’re all set. Leave this open.`;
    if (nyeHintEl.textContent !== words) nyeHintEl.textContent = words;
    startBtn.textContent = evening && !soundOn ? 'Turn sound on' : 'Preview now';
  } else if (cs.mode === 'nye_live') {
    const rem = Math.max(0, cs.secondsUntilMidnight);
    clockReadoutEl.textContent = rem > 0.05
      ? `${cs.clockLabel} · ${rem.toFixed(1)}s to midnight`
      : '00:00:00';
    nyeHintEl.hidden = true;
  } else if (cs.mode === 'nye_afterglow') {
    clockReadoutEl.textContent = '00:00:00';
    nyeHintEl.hidden = true;
  } else {
    // Normal day (e.g. Dec 26 or Jan 3)
    if (state.phase === 'running') {
      const rem = Math.max(0, RUN_DURATION - state.runTime);
      clockReadoutEl.textContent = rem > 0.05 ? `${Math.ceil(rem)}s` : '';
    } else {
      clockReadoutEl.textContent = '';
    }
    nyeHintEl.hidden = true;
    startBtn.textContent = 'Touch the marble';
  }
}

// =============================================================================
// INPUT: TOUCH / MOUSE (DRAG TO LOOK AROUND, DRIFT BACK, TAP MARBLE TO START)
// =============================================================================
let pointerDown = false;
let pointerMoved = false;
let lastPointerX = 0;
let lastPointerY = 0;

canvas.addEventListener('pointerdown', (e) => {
  if (!scene) return;
  pointerDown = true;
  pointerMoved = false;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  scene.isDragging = true;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', (e) => {
  if (!scene) return;
  if (!pointerDown) {
    if (state.phase === 'idle') {
      canvas.classList.toggle('marble-hover', scene.hitTestMarble(e.clientX, e.clientY));
    } else {
      canvas.classList.remove('marble-hover');
    }
    return;
  }
  const dx = e.clientX - lastPointerX;
  const dy = e.clientY - lastPointerY;
  if (Math.hypot(dx, dy) > 4) pointerMoved = true;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  scene.nudgeLook(-dx * 0.0042, dy * 0.0032);
});

function endPointer(e) {
  if (!scene || !pointerDown) return;
  pointerDown = false;
  scene.isDragging = false;
  if (!pointerMoved && state.phase === 'idle') {
    if (scene.hitTestMarble(e.clientX, e.clientY)) {
      startManualRun({ fromGesture: true });
    }
  }
}

canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);

startBtn.addEventListener('click', () => {
  if (startBtn.textContent === 'Turn sound on') {
    enableSoundFromGesture();
    return;
  }
  startManualRun({ fromGesture: true });
});
soundBtn.addEventListener('click', toggleSound);
liveSoundBtn.addEventListener('click', enableSoundFromGesture);
againBtn.addEventListener('click', () => startManualRun({ fromGesture: true }));

shareBtn.addEventListener('click', async () => {
  const url = 'https://pointcast.xyz/long-way/';
  const title = 'The long way to midnight';
  const text = 'One marble, an office after hours, and a gong that lands on midnight.';
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      shareStatusEl.textContent = 'Sent.';
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(url);
    shareStatusEl.textContent = 'Link copied.';
  } catch {
    shareStatusEl.textContent = url;
  }
});

// Keyboard-only full support
window.addEventListener('keydown', (e) => {
  if (!scene) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = document.activeElement?.tagName;
  const onButton = tag === 'BUTTON' || tag === 'A';

  if (e.key === 'm' || e.key === 'M') {
    e.preventDefault();
    toggleSound();
  } else if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    startManualRun({ fromGesture: true });
  } else if ((e.key === ' ' || e.key === 'Enter') && !onButton) {
    e.preventDefault();
    if (state.phase === 'idle' || state.phase === 'done') {
      startManualRun({ fromGesture: true });
    }
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    scene.nudgeLook(0.14, 0);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    scene.nudgeLook(-0.14, 0);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    scene.nudgeLook(0, 0.08);
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    scene.nudgeLook(0, -0.08);
  }
});

// =============================================================================
// VISIBILITY & REDUCED MOTION & RESIZE
// =============================================================================
var tabHidden = document.hidden;

// Leaving this open only works if the phone doesn't go to sleep first.
var wakeLock = null;
var wakeAsked = false;
var wakeRefused = false;
async function keepScreenAwake() {
  if (document.hidden || wakeLock || wakeAsked) return;
  wakeAsked = true;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeRefused = false;
    wakeLock.addEventListener('release', () => { wakeLock = null; });
  } catch {
    wakeRefused = true;
  }
  // Ask again in a while, or straight away on the next touch.
  setTimeout(() => { wakeAsked = false; }, 20000);
}

function letScreenSleep() {
  const lock = wakeLock;
  wakeLock = null;
  lock?.release().catch(() => {});
}

// From about five in the afternoon on the 31st
var EVENING = 7 * 3600;

// Nobody touches it for hours on the night. Don't cook the phone while it waits.
var lastTouchMs = performance.now();
for (const type of ['pointerdown', 'pointerup', 'keydown']) {
  window.addEventListener(type, (e) => {
    lastTouchMs = performance.now();
    // With a finger, sound can only start when the finger comes up. The buttons see to themselves.
    if (type !== 'pointerdown' && !e.target.closest?.('button') && state.soundUnlocked && !state.soundMuted && audio.ctx && audio.ctx.state !== 'running') {
      audio.unlock().then(updateSoundButton, updateSoundButton);
    }
    if (clock.getState().isNYE) {
      wakeAsked = false;
      void keepScreenAwake();
    }
  }, { capture: true, passive: true });
}

document.addEventListener('visibilitychange', () => {
  tabHidden = document.hidden;
  audio.setPaused(tabHidden);
  if (!tabHidden && scene) {
    lastRafMs = performance.now();
    // On NYE, snap live runs back to exact wall-clock midnight sync without overriding a manual replay in afterglow
    const cs = clock.getState();
    if (cs.isNYE) {
      wakeAsked = false;
      void keepScreenAwake();
    }
    // Picked up the phone a few seconds after midnight? You still get the end of it.
    if (cs.mode === 'nye_live' || (cs.mode === 'nye_afterglow' && (state.source === 'nye_live' || state.phase !== 'running'))) {
      enterLiveNYERun(cs.runTime);
      schedulePrecisionMidnightGong(cs);
    } else if (state.phase === 'running') {
      state.manualStartPerfMs = performance.now() - state.runTime * 1000;
    }
    scheduleFrame();
  }
});

reducedMotionQuery.addEventListener('change', (e) => {
  reducedMotion = e.matches;
  if (scene) scene.reducedMotion = reducedMotion;
});

window.addEventListener('resize', () => {
  if (scene) {
    scene.resize(window.innerWidth, window.innerHeight);
    scene.render();
  }
});

// =============================================================================
// MAIN ANIMATION LOOP (60fps, stops when tab is hidden)
// =============================================================================
let rafId = 0;
let lastRafMs = performance.now();
let doneMs = performance.now();

function step(nowMs) {
  rafId = 0;
  if (tabHidden || !scene || isFilmMode) return;

  const dtReal = Math.min(0.1, Math.max(0.001, (nowMs - lastRafMs) / 1000));
  lastRafMs = nowMs;

  const cs = clock.getState();

  // Auto-trigger at 23:58:32.000 on Dec 31!
  if (state.source !== 'nye_live' && (cs.mode === 'nye_live' || (cs.mode === 'nye_afterglow' && state.phase === 'idle'))) {
    enterLiveNYERun(cs.runTime);
  }
  if (state.source === 'nye_live') {
    schedulePrecisionMidnightGong(cs);
  }

  state.prevRunTime = state.runTime;

  if (state.source === 'nye_live') {
    if (cs.mode === 'nye_live' || cs.mode === 'nye_afterglow') {
      state.runTime = Math.min(cs.runTime, TOTAL_DURATION);
    } else {
      state.runTime = Math.min(state.runTime + dtReal, TOTAL_DURATION);
    }
    if (state.runTime >= TOTAL_DURATION) {
      state.phase = 'done';
    }
  } else if (state.phase === 'running') {
    state.runTime = Math.min((nowMs - state.manualStartPerfMs) / 1000, TOTAL_DURATION);
    if (state.runTime >= TOTAL_DURATION) {
      state.phase = 'done';
    }
  }

  // Record exact wall-clock ms when gong crosses 88.000s (if precision timer hasn't already landed it)
  const gongAlreadyFired = state.gongLandedAtMs !== null;
  if (!gongAlreadyFired && state.prevRunTime < RUN_DURATION && state.runTime >= RUN_DURATION) {
    state.gongLandedAtMs = clock.nowMs();
  }

  // Show quiet localized "happy new year" 2.4s after the gong rings
  if (state.runTime >= RUN_DURATION + 2.4 && !state.finaleShown) {
    showFinale();
  }

  // Announce milestone callouts for screen readers
  if (state.phase === 'running') {
    for (let i = state.lastMilestoneAnnounced + 1; i < MILESTONE_CALLOUTS.length; i++) {
      if (state.runTime >= MILESTONE_CALLOUTS[i][0]) {
        state.lastMilestoneAnnounced = i;
        srStatusEl.textContent = MILESTONE_CALLOUTS[i][1];
      }
    }
  }

  // Advance visuals & render
  scene.tickVisuals(dtReal);
  scene.applyTime(state.runTime);
  scene.render();

  // Sync spatial Web Audio listener & trigger any contact sounds crossed in (prevRunTime, runTime]
  // Skip re-triggering gong_strike if precision midnight timer already sounded it!
  if (state.phase === 'running' || (state.phase === 'done' && state.runTime < TOTAL_DURATION)) {
    const pose = scene.getListenerPose();
    audio.updateListener(pose.pos, pose.forward, pose.up);
    const audioPrev = gongAlreadyFired && state.prevRunTime < RUN_DURATION && state.runTime >= RUN_DURATION
      ? RUN_DURATION + 0.001
      : state.prevRunTime;
    audio.syncToTime(state.runTime, audioPrev, true);
  }

  updateNYEUI(cs);
  if (cs.mode === 'nye_live' || (cs.mode === 'nye_countdown' && cs.secondsUntilStart < EVENING)) void keepScreenAwake();

  // Waiting for the night to come round: four pictures a second is plenty, until it's nearly time.
  if (state.phase !== 'done') doneMs = nowMs;
  const untouchedFor = nowMs - lastTouchMs;
  const waiting = state.phase !== 'running' && cs.mode === 'nye_countdown' && cs.secondsUntilStart > 8 && untouchedFor > 15000;
  // And a minute after it's over, let the phone go to sleep. You should, too.
  const over = nowMs - doneMs > 60000 && untouchedFor > 60000;
  if (over && wakeLock && !cs.isNYE) letScreenSleep();
  if (waiting || over) setTimeout(scheduleFrame, 250);
  else scheduleFrame();
}

function scheduleFrame() {
  if (!rafId && !tabHidden && scene && !isFilmMode) {
    rafId = requestAnimationFrame(step);
  }
}

// =============================================================================
// DETERMINISTIC HOOK FOR FRAME-BY-FRAME FILM RENDERING & AUTOMATED CLOCK QA
// =============================================================================
window.__LONG_WAY__ = {
  seek(t, customCam = null) {
    if (!scene) return;
    scene.cameraOverride = customCam;
    scene.realTime = t;
    scene.applyTime(t);
    scene.render();
  },
  setSize(w, h) {
    if (!scene) return;
    scene.renderer.setPixelRatio(1);
    scene.resize(w, h);
    scene.render();
  },
  setVirtualNow(isoOrMs) {
    clock.setVirtualNow(isoOrMs);
    syncWithClockOnBoot();
  },
  start() {
    startManualRun({ fromGesture: false });
  },
  getState() {
    const cs = clock.getState();
    return {
      phase: state.phase,
      source: state.source,
      runTime: state.runTime,
      gongLandedAtMs: state.gongLandedAtMs,
      finaleShown: state.finaleShown,
      soundUnlocked: state.soundUnlocked,
      soundMuted: state.soundMuted,
      clockState: cs,
      hasWebGL: !!scene,
      milestones: RUN_DATA.milestones,
    };
  },
  runData: RUN_DATA,
};

// Boot!
if (scene) {
  syncWithClockOnBoot();
  scene.render();
  if (!isFilmMode) {
    lastRafMs = performance.now();
    scheduleFrame();
  }
}
