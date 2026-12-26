import * as THREE from '../vendor/three.module.min.js';
import {
  getSunPosition,
  getMoonPosition,
  getStarDirections,
  getSkyPalette,
  getSunsetUtc,
} from './astro.js';
import { getDefaultConditions, fetchLiveConditions } from './live.js';
import { GlideAudio } from './audio.js';
import { loadTerrainData, createCoastalWorld } from './terrain.js';
import { createFlightController } from './flight.js';
import { createLandmarks } from './landmarks.js';

const params = new URLSearchParams(window.location.search);
const isFilmMode = params.get('film') === '1';
const stillPreset = params.get('still') || '';
const forceNoWebGL = params.get('nowebgl') === '1';

const canvas = document.getElementById('glide-canvas');
const openingEl = document.getElementById('opening');
const openingPlaceTimeEl = document.getElementById('opening-place-time');
const cueEl = document.getElementById('cue');
const aboutBtn = document.getElementById('about-btn');
const aboutBackdrop = document.getElementById('about-backdrop');
const aboutCloseBtn = document.getElementById('about-close');
const soundBtn = document.getElementById('sound-btn');
const soundLabel = document.getElementById('sound-label');
const scrubberEl = document.getElementById('scrubber');
const scrubberDotEl = document.getElementById('scrubber-dot');
const timeReadoutEl = document.getElementById('time-readout');
const fallbackEl = document.getElementById('fallback');
const filmTitleEl = document.getElementById('film-title');

function showFallback() {
  if (fallbackEl) fallbackEl.hidden = false;
  if (canvas) canvas.style.display = 'none';
  if (openingEl) openingEl.style.display = 'none';
  if (aboutBtn) aboutBtn.style.display = 'none';
  if (soundBtn) soundBtn.style.display = 'none';
  const sw = document.getElementById('scrubber-wrap');
  if (sw) sw.style.display = 'none';
  window.__GLIDE_STATS__ = {
    webgl: false,
    fallback: true,
    quality: 'fallback',
    calls: 0,
    triangles: 0,
  };
}

function detectQuality(renderer) {
  const forced = params.get('quality');
  if (forced === 'lite' || forced === 'full') return forced;
  if (isFilmMode || stillPreset) return 'full';

  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  const isSmallScreen = Math.min(window.innerWidth, window.innerHeight) <= 430;
  let gpuName = '';
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpuName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
  } catch {
    // ignore
  }
  const lowGpu = /Mali-G5|Mali-T|Adreno \(TM\) 5|Adreno \(TM\) 61|PowerVR|Apple A1[0-3]/i.test(gpuName);
  if (
    mem <= 4 ||
    cores <= 2 ||
    lowGpu ||
    (isSmallScreen && (cores <= 4 || ((window.devicePixelRatio || 1) >= 3 && mem <= 6)))
  ) {
    return 'lite';
  }
  return 'full';
}

function formatElSegundoPlaceTime(date) {
  try {
    const str = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return `El Segundo, ${str.toLowerCase()}`;
  } catch {
    return 'El Segundo';
  }
}

function parseForcedDate() {
  const utcParam = params.get('utc');
  if (utcParam) {
    const d = new Date(utcParam);
    if (!Number.isNaN(d.getTime())) return d;
  }
  const tParam = params.get('t');
  if (!tParam) return null;
  const now = new Date();
  const sunset = getSunsetUtc(now);
  if (tParam === 'sunset') return new Date(sunset.getTime() - 17 * 60 * 1000); // ~4:30 pm golden light
  if (tParam === 'dusk') return new Date(sunset.getTime() + 18 * 60 * 1000);
  if (tParam === 'night') return new Date(sunset.getTime() + 140 * 60 * 1000);
  if (tParam === '2am') return new Date(sunset.getTime() + 9.2 * 60 * 60 * 1000);
  if (tParam === 'noon') return new Date(sunset.getTime() - 4.8 * 60 * 60 * 1000);
  if (tParam === 'dawn') return new Date(sunset.getTime() - 9.8 * 60 * 60 * 1000);
  const m = /^sunset([+-]\d+(?:\.\d+)?)$/.exec(tParam);
  if (m) return new Date(sunset.getTime() + parseFloat(m[1]) * 60 * 1000);
  return null;
}

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// ============================================================================
// FILM & STILL CHOREOGRAPHY
// 20 seconds: Palos Verdes to El Segundo, last half hour before sunset (~4:17 -> 4:47 pm),
// with the final 3.8 seconds holding on a serene golden vista while the gull glides on
// and the coastal soundscape fades gently by itself.
// ============================================================================
function createFilmChoreography(terrain) {
  const shorePV = terrain.findShoreX(10200, 0.85);
  const shoreRedondo = terrain.findShoreX(6800, 0.85);
  const shorePier = terrain.findShoreX(3904, 0.85);
  const shoreJetty = terrain.findShoreX(887, 0.85);
  const shoreFire = terrain.findShoreX(-921, 0.85);
  const shoreDunes = terrain.findShoreX(-2474, 0.85);

  const waypoints = [
    new THREE.Vector3(shorePV - 280, 178, 10200),     // 0.00: Tall Palos Verdes cliffs sloping to sea
    new THREE.Vector3(shoreRedondo - 340, 118, 6800), // 0.22: Sweeping north over Redondo/Hermosa surf
    new THREE.Vector3(shorePier - 295, 62, 3960),     // 0.44: Passing right beside Manhattan Beach Pier & Roundhouse lamp
    new THREE.Vector3(shoreJetty - 210, 62, 920),     // 0.65: Skimming El Segundo Jetty & surf pelicans
    new THREE.Vector3(shoreFire - 165, 76, -860),     // 0.83: Riding El Segundo bluff beside Dockweiler beach fire & town
    new THREE.Vector3(shoreDunes - 125, 82, -2380),   // 1.00: Gliding on toward the dunes & Malibu in golden light
  ];
  const gullCurve = new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.45);
  const baseSunset = getSunsetUtc(new Date('2026-12-26T20:00:00Z'));

  // Compute the held final camera anchor at tHold = 16.2s (uHold = 0.81)
  const HOLD_START = 16.2;
  function getTrackingFrame(u, tSec) {
    const gullPos = gullCurve.getPoint(u);
    const lookAheadU = Math.min(1, u + 0.032);
    const aheadPos = gullCurve.getPoint(lookAheadU);
    const tangent = aheadPos.clone().sub(gullPos).normalize();
    const heading = Math.atan2(tangent.x, -tangent.z);

    const prevU = Math.max(0, u - 0.024);
    const prevTan = gullCurve.getPoint(u).sub(gullCurve.getPoint(prevU)).normalize();
    const crossY = prevTan.x * tangent.z - prevTan.z * tangent.x;
    const bank = Math.max(-0.30, Math.min(0.30, crossY * 14.0 + Math.sin(tSec * 0.62) * 0.07));

    gullPos.y += Math.sin(tSec * 0.46) * 2.8;

    const backDist = 9.4;
    const rightVec = new THREE.Vector3(Math.cos(heading), 0, Math.sin(heading));
    const camPos = gullPos
      .clone()
      .addScaledVector(tangent, -backDist)
      .addScaledVector(rightVec, -2.2);
    camPos.y += 2.4;

    const coastBias = 28 + Math.sin(u * Math.PI) * 26;
    const lookAt = gullPos
      .clone()
      .addScaledVector(tangent, 165)
      .addScaledVector(rightVec, coastBias);
    lookAt.y -= 5.0 - u * 2.5;

    return { gullPos, heading, bank, camPos, lookAt, tangent, rightVec };
  }

  const holdAnchor = getTrackingFrame(HOLD_START / 20.0, HOLD_START);

  function evaluate(tSec, duration = 20.0) {
    const u = Math.max(0, Math.min(1, tSec / duration));
    const track = getTrackingFrame(u, tSec);

    // Three graceful flaps (first immediately at t=0.25s for motion in the first second!)
    const flapTimes = [0.25, 6.2, 13.0];
    let flapPhase = 0;
    for (const ft of flapTimes) {
      const dtF = tSec - ft;
      if (dtF >= 0 && dtF <= 0.90) {
        flapPhase = dtF / 0.90;
        break;
      }
    }

    // Smoothly settle camera into a serene 3.8-second held composition over El Segundo from t=16.2..20.0s,
    // while the gull continues gliding calmly away into the sunset mist so sound can fade by itself!
    let camPos = track.camPos;
    let lookAt = track.lookAt;
    if (tSec > HOLD_START - 0.8) {
      const holdBlend = smoothstep(HOLD_START - 0.8, HOLD_START + 0.6, tSec);
      const holdAge = Math.max(0, tSec - HOLD_START);
      // Tiny imperceptible breathing drift (only ~1.2m/s) so the held painting feels alive, not frozen
      const heldCam = holdAnchor.camPos
        .clone()
        .addScaledVector(holdAnchor.tangent, holdAge * 1.4);
      const heldLook = holdAnchor.lookAt
        .clone()
        .addScaledVector(holdAnchor.tangent, holdAge * 4.0);
      camPos = track.camPos.clone().lerp(heldCam, holdBlend);
      lookAt = track.lookAt.clone().lerp(heldLook, holdBlend);
    }

    // Last half hour before sunset (~4:17 pm -> ~4:47 pm PST), keeping luminous golden 4:30 pm light!
    // Slow light progression slightly during the held ending so the golden glow lingers like a painting.
    const lightU = tSec <= HOLD_START ? (tSec / HOLD_START) * 0.88 : 0.88 + ((tSec - HOLD_START) / (duration - HOLD_START)) * 0.12;
    const minsBeforeSunset = 29.0 * (1.0 - lightU) + 2.0 * lightU;
    const skyDate = new Date(baseSunset.getTime() - minsBeforeSunset * 60 * 1000);

    // Title card (5 words: "Glide" / "El Segundo, 4:30 pm"), upper-left safe zone, visible 0.35s .. 4.9s
    let titleOpacity = 0;
    if (tSec > 0.35 && tSec < 1.25) titleOpacity = (tSec - 0.35) / 0.9;
    else if (tSec >= 1.25 && tSec <= 3.8) titleOpacity = 1.0;
    else if (tSec > 3.8 && tSec < 4.9) titleOpacity = 1.0 - (tSec - 3.8) / 1.1;

    return {
      gullPos: track.gullPos,
      heading: track.heading,
      bank: track.bank,
      flapPhase,
      camPos,
      lookAt,
      skyDate,
      titleOpacity,
    };
  }

  return { evaluate, baseSunset };
}

// ============================================================================
// MAIN BOOTSTRAP
// ============================================================================
async function boot() {
  if (forceNoWebGL) {
    showFallback();
    return;
  }

  let renderer;
  try {
    const testGl =
      canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl', { antialias: true });
    if (!testGl) {
      showFallback();
      return;
    }
    renderer = new THREE.WebGLRenderer({
      canvas,
      context: testGl,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: isFilmMode || Boolean(stillPreset),
    });
  } catch {
    showFallback();
    return;
  }

  if (isFilmMode || stillPreset) {
    document.body.classList.add('film-mode');
  }

  const quality = detectQuality(renderer);
  const isLite = quality === 'lite';
  const maxDpr = isFilmMode || stillPreset ? 1.0 : isLite ? 1.0 : 1.75;

  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor('#2e435d', 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    isFilmMode ? 52 : 54,
    window.innerWidth / Math.max(1, window.innerHeight),
    1.2,
    130000
  );

  // Ambient + directional lights for standard-material landmarks
  const hemiLight = new THREE.HemisphereLight('#a8bdd4', '#6c5a4d', 0.95);
  scene.add(hemiLight);
  const sunDirLight = new THREE.DirectionalLight('#ffd3a0', 1.35);
  sunDirLight.position.set(-1000, 350, 400);
  scene.add(sunDirLight);

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.fov = isFilmMode ? 52 : w < h ? 60 : 52;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Load baked USGS 3DEP + NOAA bathymetry data
  let terrain;
  try {
    terrain = await loadTerrainData('.');
  } catch (err) {
    console.error('Glide terrain load failed:', err);
    showFallback();
    return;
  }

  const world = createCoastalWorld(scene, terrain, quality);
  const flight = createFlightController(terrain, scene);
  const landmarks = createLandmarks(scene, terrain, quality);
  const audio = new GlideAudio();

  // Reduced motion preference
  const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionMq.matches && !isFilmMode;
  flight.setReducedMotion(reducedMotion);
  motionMq.addEventListener?.('change', (e) => {
    reducedMotion = e.matches && !isFilmMode;
    flight.setReducedMotion(reducedMotion);
  });

  // Live NOAA tide + NWS weather.gov (silent calm-clear fallback immediately, then seamless live blend)
  const conditions = getDefaultConditions();
  const targetConditions = { ...conditions };
  if (!isFilmMode && !stillPreset) {
    fetchLiveConditions(4500).then((live) => {
      Object.assign(targetConditions, live);
    });
  } else {
    targetConditions.tideM = 0.88;
    targetConditions.windSpeedMs = 4.8;
    targetConditions.windFromDeg = 256;
    targetConditions.cloudCover = 0.24;
    targetConditions.fogDensity = 0.14;
    Object.assign(conditions, targetConditions);
  }

  // Time scrubber state (-12h .. +12h, springs smoothly back to 0 on release)
  const forcedBaseDate = parseForcedDate();
  let timeOffsetHours = 0;
  let isScrubbing = false;
  let keyScrubDir = 0;

  function updateScrubberUI(activeDate) {
    const pct = 50 + (timeOffsetHours / 12) * 50;
    if (scrubberDotEl) scrubberDotEl.style.left = `${Math.max(0, Math.min(100, pct))}%`;
    if (scrubberEl) {
      scrubberEl.setAttribute('aria-valuenow', timeOffsetHours.toFixed(1));
      scrubberEl.setAttribute(
        'aria-valuetext',
        Math.abs(timeOffsetHours) < 0.08 ? 'Right now' : formatElSegundoPlaceTime(activeDate)
      );
      scrubberEl.classList.toggle('dragging', isScrubbing || keyScrubDir !== 0);
    }
    if (timeReadoutEl) {
      const show = isScrubbing || keyScrubDir !== 0 || Math.abs(timeOffsetHours) > 0.15;
      timeReadoutEl.classList.toggle('active', show);
      if (show) {
        timeReadoutEl.textContent = formatElSegundoPlaceTime(activeDate);
      }
    }
  }

  // "about" quiet archival paper sheet
  let aboutOpen = false;
  function setAboutOpen(next) {
    aboutOpen = next;
    if (aboutBackdrop) aboutBackdrop.hidden = !next;
    if (aboutBtn) aboutBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (next) {
      dismissOpening();
      aboutCloseBtn?.focus();
    } else {
      aboutBtn?.focus();
    }
  }

  aboutBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setAboutOpen(!aboutOpen);
  });
  aboutCloseBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setAboutOpen(false);
  });
  aboutBackdrop?.addEventListener('click', (e) => {
    if (e.target === aboutBackdrop) setAboutOpen(false);
  });

  // Sound state & button
  let userMutedExplicitly = false;
  function syncSoundButton() {
    const on = audio.isUnlocked() && !audio.isMuted();
    if (soundBtn) {
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      soundBtn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    }
    if (soundLabel) {
      soundLabel.textContent = on ? 'sound on' : 'sound off';
    }
  }

  function unlockAudioOnGesture() {
    if (isFilmMode || userMutedExplicitly) return;
    if (!audio.isUnlocked()) {
      audio.unlock();
      audio.setMuted(false);
      syncSoundButton();
    }
  }

  soundBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!audio.isUnlocked()) {
      userMutedExplicitly = false;
      audio.unlock();
      audio.setMuted(false);
    } else {
      const nextMuted = !audio.isMuted();
      userMutedExplicitly = nextMuted;
      audio.setMuted(nextMuted);
    }
    syncSoundButton();
  });

  // Opening where-and-when line ("El Segundo, 4:42 pm") — fades quietly, leaving nothing until you come across something
  const initialDate = forcedBaseDate || new Date();
  if (openingPlaceTimeEl) {
    openingPlaceTimeEl.textContent = formatElSegundoPlaceTime(initialDate);
  }
  let openingDismissed = false;
  let openingDismissedAt = -1;
  function dismissOpening() {
    if (openingDismissed) return;
    openingDismissed = true;
    openingDismissedAt = elapsed;
    openingEl?.classList.add('faded');
  }
  if (isFilmMode || stillPreset) {
    openingDismissed = true;
    openingEl?.classList.add('faded');
  }

  // One-thumb touch & mouse flight steering on canvas
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTime = 0;
  let dragMoved = false;
  let pointerTurn = 0;
  let pointerPitch = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (isFilmMode || aboutOpen) return;
    dismissOpening();
    unlockAudioOnGesture();
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartTime = performance.now();
    dragMoved = false;
    pointerTurn = 0;
    pointerPitch = 0;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== dragPointerId) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.hypot(dx, dy) > 12) dragMoved = true;
    const span = Math.max(90, Math.min(window.innerWidth, window.innerHeight) * 0.24);
    pointerTurn = Math.max(-1, Math.min(1, dx / span));
    pointerPitch = Math.max(-1, Math.min(1, dy / span));
  });

  function endCanvasPointer(e) {
    if (e.pointerId !== dragPointerId) return;
    const dtTap = performance.now() - dragStartTime;
    if (!dragMoved && dtTap < 300) {
      flight.flap();
      audio.triggerFlap();
    }
    dragPointerId = null;
    pointerTurn = 0;
    pointerPitch = 0;
  }
  canvas.addEventListener('pointerup', endCanvasPointer);
  canvas.addEventListener('pointercancel', endCanvasPointer);

  // Scrubber pointer drag
  let scrubPointerId = null;
  function setOffsetFromClientX(clientX) {
    const rect = scrubberEl.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    timeOffsetHours = (frac - 0.5) * 24;
  }

  scrubberEl?.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (aboutOpen) setAboutOpen(false);
    dismissOpening();
    unlockAudioOnGesture();
    scrubPointerId = e.pointerId;
    isScrubbing = true;
    scrubberEl.setPointerCapture?.(e.pointerId);
    setOffsetFromClientX(e.clientX);
  });

  scrubberEl?.addEventListener('pointermove', (e) => {
    if (e.pointerId !== scrubPointerId) return;
    setOffsetFromClientX(e.clientX);
  });

  function endScrub(e) {
    if (e.pointerId !== scrubPointerId) return;
    scrubPointerId = null;
    isScrubbing = false;
  }
  scrubberEl?.addEventListener('pointerup', endScrub);
  scrubberEl?.addEventListener('pointercancel', endScrub);

  // Keyboard controls (full standalone keyboard playability!)
  const keys = new Set();
  window.addEventListener('keydown', (e) => {
    if (isFilmMode) return;
    const code = e.code;

    if (code === 'Escape' && aboutOpen) {
      e.preventDefault();
      setAboutOpen(false);
      return;
    }
    if (aboutOpen) return;

    const onScrubber = document.activeElement === scrubberEl;
    if (onScrubber && (code === 'ArrowLeft' || code === 'ArrowRight')) {
      e.preventDefault();
      dismissOpening();
      unlockAudioOnGesture();
      keyScrubDir = code === 'ArrowRight' ? 1 : -1;
      timeOffsetHours = Math.max(-12, Math.min(12, timeOffsetHours + keyScrubDir * 0.65));
      return;
    }

    if (code === 'Space' && document.activeElement?.tagName === 'BUTTON') {
      return;
    }

    if (
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'KeyA' ||
      code === 'KeyD' ||
      code === 'KeyW' ||
      code === 'KeyS' ||
      code === 'Space'
    ) {
      e.preventDefault();
      dismissOpening();
      unlockAudioOnGesture();
    }

    if (code === 'Space' && !e.repeat) {
      flight.flap();
      audio.triggerFlap();
    } else if (code === 'KeyM' && !e.repeat) {
      if (!audio.isUnlocked()) {
        userMutedExplicitly = false;
        audio.unlock();
        audio.setMuted(false);
      } else {
        const nextMuted = !audio.isMuted();
        userMutedExplicitly = nextMuted;
        audio.setMuted(nextMuted);
      }
      syncSoundButton();
    } else if (code === 'BracketLeft' || code === 'Comma') {
      dismissOpening();
      keyScrubDir = -1;
    } else if (code === 'BracketRight' || code === 'Period') {
      dismissOpening();
      keyScrubDir = 1;
    } else if (code === 'KeyN') {
      keyScrubDir = 0;
      timeOffsetHours = 0;
    }

    keys.add(code);
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    if (
      e.code === 'BracketLeft' ||
      e.code === 'BracketRight' ||
      e.code === 'Comma' ||
      e.code === 'Period' ||
      (document.activeElement === scrubberEl && (e.code === 'ArrowLeft' || e.code === 'ArrowRight'))
    ) {
      keyScrubDir = 0;
    }
  });

  // Tab visibility: stop loop & suspend audio cleanly when hidden
  let tabHidden = document.hidden;
  let lastFrameMs = performance.now();
  let elapsed = 0;
  let rafId = null;

  document.addEventListener('visibilitychange', () => {
    tabHidden = document.hidden;
    if (window.__GLIDE_STATS__) {
      window.__GLIDE_STATS__.tabHidden = tabHidden;
    }
    if (tabHidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      audio.suspend();
    } else {
      lastFrameMs = performance.now();
      audio.resume();
      if (!isFilmMode && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    }
  });

  let lastStarDateMs = -Infinity;
  let cachedStars = [];

  function stepScene(dt, elapsedSec, skyDate, filmTime = null) {
    const blend = Math.min(1, dt * 1.4);
    conditions.tideM += (targetConditions.tideM - conditions.tideM) * blend;
    conditions.windSpeedMs += (targetConditions.windSpeedMs - conditions.windSpeedMs) * blend;
    conditions.windFromDeg += (targetConditions.windFromDeg - conditions.windFromDeg) * blend;
    conditions.cloudCover += (targetConditions.cloudCover - conditions.cloudCover) * blend;
    conditions.fogDensity += (targetConditions.fogDensity - conditions.fogDensity) * blend;

    const sunPos = getSunPosition(skyDate);
    const moonPos = getMoonPosition(skyDate);
    const sunAltDeg = (sunPos.altitude * 180) / Math.PI;
    const palette = getSkyPalette(sunAltDeg, conditions.cloudCover, conditions.fogDensity);

    if (Math.abs(skyDate.getTime() - lastStarDateMs) > 15000) {
      cachedStars = getStarDirections(skyDate);
      lastStarDateMs = skyDate.getTime();
    }

    // Update Three.js lights for standard-material landmarks
    hemiLight.color.set(palette.ambientSkyColor);
    hemiLight.groundColor.set(palette.ambientGroundColor);
    hemiLight.intensity = 0.78 + Math.max(0, Math.min(0.45, (sunAltDeg + 6) / 35));
    sunDirLight.color.set(palette.sunLightColor);
    sunDirLight.intensity = Math.max(0.18, palette.sunIntensity * 0.65);
    sunDirLight.position.set(
      sunPos.direction[0] * 1000,
      Math.max(40, sunPos.direction[1] * 1000),
      sunPos.direction[2] * 1000
    );

    // Keep the sunlit gouache gull catching the live sun & coastal sky
    flight.gull.updateLight({ sunDir: sunPos.direction, palette });

    world.updateAtmosphere({
      time: elapsedSec,
      tideM: conditions.tideM,
      sunPos,
      moonPos,
      palette,
      stars: cachedStars,
      cloudCover: conditions.cloudCover,
      fogDensity: conditions.fogDensity,
      windSpeedMs: conditions.windSpeedMs,
      windFromDeg: conditions.windFromDeg,
      pixelRatio: renderer.getPixelRatio(),
    });

    const kbTurn =
      (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) -
      (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0);
    const kbPitch =
      (keys.has('ArrowDown') || keys.has('KeyS') ? 1 : 0) -
      (keys.has('ArrowUp') || keys.has('KeyW') ? 1 : 0);
    const turn = Math.max(-1, Math.min(1, pointerTurn + kbTurn));
    const pitch = Math.max(-1, Math.min(1, pointerPitch + kbPitch));
    flight.setSteer(turn, pitch);

    const fState = flight.update(
      dt,
      elapsedSec,
      {
        tideM: conditions.tideM,
        windSpeedMs: conditions.windSpeedMs,
        windFromDeg: conditions.windFromDeg,
      },
      camera
    );

    landmarks.update(dt, elapsedSec, {
      tideM: conditions.tideM,
      windSpeedMs: conditions.windSpeedMs,
      windFromDeg: conditions.windFromDeg,
      sunAltDeg,
      cityLightIntensity: palette.cityLightIntensity,
      fogColor: palette.fogColor,
      fogDensity: conditions.fogDensity,
      gullPos: fState.pos,
      gullHeading: fState.heading,
      filmTime,
    });

    if (!isFilmMode && !stillPreset) {
      // Ensure camera matrices are current for exact on-screen visibility gating
      camera.updateMatrixWorld();
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
      // Nothing on screen until the opening place/time has cleanly faded, then at most one quiet line at a time
      const openingClear = openingDismissed && (elapsedSec - openingDismissedAt) > 0.85;
      const cue = openingClear && !aboutOpen ? landmarks.getActiveCue(fState.pos, elapsedSec, camera) : null;
      if (cue && cue.opacity > 0.02) {
        if (cueEl.textContent !== cue.text) cueEl.textContent = cue.text;
        cueEl.classList.add('visible');
        cueEl.style.opacity = String(cue.opacity.toFixed(3));
      } else {
        cueEl.classList.remove('visible');
        cueEl.style.opacity = '0';
      }

      if (fState.waterTouchEvent) {
        audio.triggerWaterTouch();
      }
      const hints = landmarks.getAudioHints(fState.pos);
      audio.update(dt, {
        airspeed: fState.airspeed,
        lift: fState.lift,
        altitudeM: fState.altitudeM,
        overWater: fState.overWater,
        onWater: fState.onWater,
        planeDist: hints.planeDist,
        buoyDist: hints.buoyDist,
        fireDist: hints.fireDist,
      });
    }

    renderer.render(scene, camera);

    window.__GLIDE_STATS__ = {
      webgl: true,
      fallback: false,
      quality,
      reducedMotion,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      pixelRatio: renderer.getPixelRatio(),
      gull: {
        x: Math.round(fState.pos.x),
        y: Math.round(fState.pos.y * 10) / 10,
        z: Math.round(fState.pos.z),
        altitudeM: Math.round(fState.altitudeM * 10) / 10,
        lift: Math.round(fState.lift * 100) / 100,
        onWater: fState.onWater,
        overWater: fState.overWater,
      },
      timeOffsetHours: Math.round(timeOffsetHours * 100) / 100,
      sunAltDeg: Math.round(sunAltDeg * 10) / 10,
      skyIso: skyDate.toISOString(),
      soundOn: audio.isUnlocked() && !audio.isMuted(),
      aboutOpen,
      tabHidden,
    };
  }

  const filmChoreo = createFilmChoreography(terrain);

  if (stillPreset) {
    const tHero = stillPreset === 'tall' ? 8.2 : 12.6;
    const frame = filmChoreo.evaluate(tHero, 20.0);
    flight.setCameraOverride(
      frame.camPos,
      frame.lookAt,
      frame.gullPos,
      frame.heading,
      frame.bank,
      stillPreset === 'tall' ? 0.18 : 0.24
    );
    stepScene(0.033, tHero, frame.skyDate, tHero);
    stepScene(0.033, tHero, frame.skyDate, tHero);
    window.__GLIDE_READY__ = true;
    return;
  }

  if (isFilmMode) {
    window.__GLIDE_FILM__ = {
      renderFrame(frameIdx, totalFrames = 600, fps = 30) {
        const tSec = frameIdx / fps;
        const duration = totalFrames / fps;
        const f = filmChoreo.evaluate(tSec, duration);
        flight.setCameraOverride(f.camPos, f.lookAt, f.gullPos, f.heading, f.bank, f.flapPhase);
        if (filmTitleEl) {
          filmTitleEl.style.opacity = f.titleOpacity.toFixed(4);
        }
        stepScene(1 / fps, tSec, f.skyDate, tSec);
        return {
          tSec,
          gull: { x: f.gullPos.x, y: f.gullPos.y, z: f.gullPos.z },
          calls: renderer.info.render.calls,
          triangles: renderer.info.render.triangles,
        };
      },
      renderCustomView({ camPos, lookAt, gullPos, heading = 0, bank = 0, flapPhase = 0, skyIso, simTime = 10 }) {
        if (filmTitleEl) filmTitleEl.style.opacity = '0';
        flight.setCameraOverride(
          new THREE.Vector3(...camPos),
          new THREE.Vector3(...lookAt),
          new THREE.Vector3(...gullPos),
          heading,
          bank,
          flapPhase
        );
        const d = skyIso ? new Date(skyIso) : filmChoreo.baseSunset;
        stepScene(0.033, simTime, d, simTime);
        stepScene(0.033, simTime, d, simTime);
        return { positions: landmarks.positions, stats: window.__GLIDE_STATS__ };
      },
      positions: landmarks.positions,
      baseSunsetIso: filmChoreo.baseSunset.toISOString(),
    };
    window.__GLIDE_FILM__.renderFrame(0, 600, 30);
    window.__GLIDE_READY__ = true;
    return;
  }

  function tick(nowMs) {
    if (tabHidden) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    elapsed += dt;

    if (keyScrubDir !== 0) {
      timeOffsetHours = Math.max(-12, Math.min(12, timeOffsetHours + keyScrubDir * dt * 3.8));
    } else if (!isScrubbing && Math.abs(timeOffsetHours) > 0.002) {
      timeOffsetHours *= Math.exp(-dt * 2.8);
      if (Math.abs(timeOffsetHours) < 0.01) timeOffsetHours = 0;
    }

    const baseTimeMs = forcedBaseDate ? forcedBaseDate.getTime() : Date.now();
    const skyDate = new Date(baseTimeMs + timeOffsetHours * 3600 * 1000);
    updateScrubberUI(skyDate);

    stepScene(dt, elapsed, skyDate, null);
    rafId = requestAnimationFrame(tick);
  }

  updateScrubberUI(initialDate);
  stepScene(0.016, 0.016, initialDate, null);
  setTimeout(dismissOpening, 4200);
  window.__GLIDE_READY__ = true;
  rafId = requestAnimationFrame(tick);
}

boot();
