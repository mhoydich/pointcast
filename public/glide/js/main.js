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
const cueEl = document.getElementById('cue');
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
  if (mem <= 4 || cores <= 4 || lowGpu || (isSmallScreen && (window.devicePixelRatio || 1) >= 3 && mem <= 6)) {
    return 'lite';
  }
  return 'full';
}

function formatElSegundoTime(date) {
  try {
    const str = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return `${str.toLowerCase()} — El Segundo`;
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
  if (tParam === 'sunset') return new Date(sunset.getTime() - 12 * 60 * 1000);
  if (tParam === 'dusk') return new Date(sunset.getTime() + 18 * 60 * 1000);
  if (tParam === 'night') return new Date(sunset.getTime() + 140 * 60 * 1000);
  if (tParam === 'noon') return new Date(sunset.getTime() - 5 * 60 * 60 * 1000);
  if (tParam === 'dawn') return new Date(sunset.getTime() - 10 * 60 * 60 * 1000);
  const m = /^sunset([+-]\d+(?:\.\d+)?)$/.exec(tParam);
  if (m) return new Date(sunset.getTime() + parseFloat(m[1]) * 60 * 1000);
  return null;
}

// ============================================================================
// FILM & STILL CHOREOGRAPHY (Palos Verdes -> El Segundo, last 30 min to sunset)
// ============================================================================
function createFilmChoreography(terrain) {
  // Smooth coastal spline from Palos Verdes headland -> Manhattan Beach Pier -> El Segundo Jetty -> Dockweiler Bluff -> Blue Butterfly Dunes
  const shorePV = terrain.findShoreX(10400, 0.85);
  const shorePier = terrain.findShoreX(3904, 0.85);
  const shoreJetty = terrain.findShoreX(887, 0.85);
  const shoreFire = terrain.findShoreX(-921, 0.85);
  const shoreDunes = terrain.findShoreX(-2474, 0.85);

  const waypoints = [
    new THREE.Vector3(shorePV - 520, 152, 10600),     // 0.00: Palos Verdes northern cliffs, Catalina in haze
    new THREE.Vector3(shorePier - 980, 108, 6900),    // 0.20: Sweeping across Redondo/Hermosa shallows
    new THREE.Vector3(shorePier - 620, 74, 3820),     // 0.42: Gliding past Manhattan Beach Pier & golden lamp
    new THREE.Vector3(shoreJetty - 520, 62, 1050),    // 0.62: Skimming El Segundo Jetty & pelicans in surf trough
    new THREE.Vector3(shoreFire - 360, 76, -820),     // 0.82: Riding El Segundo bluff lift past Dockweiler fire & town lights
    new THREE.Vector3(shoreDunes - 260, 72, -2380),   // 1.00: Reaching El Segundo blue butterfly dunes at sunset
  ];
  const gullCurve = new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.45);

  const baseSunset = getSunsetUtc(new Date('2026-12-26T20:00:00Z'));

  function evaluate(tSec, duration = 20.0) {
    const u = Math.max(0, Math.min(1, tSec / duration));
    // Smooth ease so motion is ALREADY alive at t=0 and settles poetically at t=20
    const s = u;
    const gullPos = gullCurve.getPoint(s);
    const lookAheadS = Math.min(1, s + 0.032);
    const aheadPos = gullCurve.getPoint(lookAheadS);
    const tangent = aheadPos.clone().sub(gullPos).normalize();
    const heading = Math.atan2(tangent.x, -tangent.z);

    // Subtle graceful banking into curves
    const sPrev = Math.max(0, s - 0.025);
    const prevTan = gullCurve.getPoint(s).sub(gullCurve.getPoint(sPrev)).normalize();
    const crossY = prevTan.x * tangent.z - prevTan.z * tangent.x;
    const bank = Math.max(-0.34, Math.min(0.34, crossY * 14.0 + Math.sin(tSec * 0.55) * 0.07));

    // Three gentle graceful flaps across the 20s film (first one at t=0.45s -> immediate life in first second!)
    const flapTimes = [0.35, 6.4, 13.6];
    let flapPhase = 0;
    for (const ft of flapTimes) {
      const dtF = tSec - ft;
      if (dtF >= 0 && dtF <= 0.92) {
        flapPhase = dtF / 0.92;
        break;
      }
    }

    // Gentle swoop elevation modulation for breathing flight feel
    gullPos.y += Math.sin(tSec * 0.42) * 3.5;

    // Camera glides poetically behind and slightly right-above the gull so both the coastal bluff/landmarks AND the sunset ocean horizon compose together!
    const backDist = 11.5;
    const rightOffset = 3.2 - Math.sin(u * Math.PI) * 1.6;
    const rightVec = new THREE.Vector3(Math.cos(heading), 0, Math.sin(heading));
    const camPos = gullPos
      .clone()
      .addScaledVector(tangent, -backDist)
      .addScaledVector(rightVec, rightOffset);
    camPos.y += 3.1;

    // Look ahead and gently ocean-ward toward the sunset glow as we reach El Segundo
    const lookAt = gullPos
      .clone()
      .addScaledVector(tangent, 120)
      .addScaledVector(rightVec, -18 - u * 26);
    lookAt.y -= 6.5 - u * 4.0;

    // Last half hour before sunset: sunset - 30 min -> sunset + 1 min
    const minsBeforeSunset = 30.0 * (1.0 - u) - 1.0 * u;
    const skyDate = new Date(baseSunset.getTime() - minsBeforeSunset * 60 * 1000);

    // Title card envelope (5 words: "Glide" / "El Segundo, right now"), visible 0.5s .. 5.2s
    let titleOpacity = 0;
    if (tSec > 0.4 && tSec < 1.4) titleOpacity = (tSec - 0.4) / 1.0;
    else if (tSec >= 1.4 && tSec <= 4.0) titleOpacity = 1.0;
    else if (tSec > 4.0 && tSec < 5.2) titleOpacity = 1.0 - (tSec - 4.0) / 1.2;

    return { gullPos, heading, bank, flapPhase, camPos, lookAt, skyDate, titleOpacity };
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

  // Subtle ambient + directional lighting for standard-material landmarks & gull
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
    // Slightly wider vertical framing on narrow portrait phones so horizon & coast feel expansive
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
    // Film & hero stills: serene clear golden sunset evening with gentle onshore sea breeze & clear Catalina visibility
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
        Math.abs(timeOffsetHours) < 0.08 ? 'Right now' : formatElSegundoTime(activeDate)
      );
      scrubberEl.classList.toggle('dragging', isScrubbing || keyScrubDir !== 0);
    }
    if (timeReadoutEl) {
      const show = isScrubbing || keyScrubDir !== 0 || Math.abs(timeOffsetHours) > 0.15;
      timeReadoutEl.classList.toggle('active', show);
      if (show) {
        timeReadoutEl.textContent = formatElSegundoTime(activeDate);
      }
    }
  }

  // Sound state & button
  let userMutedExplicitly = false;
  function syncSoundButton() {
    const on = audio.isUnlocked() && !audio.isMuted();
    if (soundBtn) {
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      soundBtn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    }
    if (soundLabel) {
      soundLabel.textContent = on ? 'Sound on' : 'Sound off';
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

  // Opening title fade helper
  let openingDismissed = false;
  function dismissOpening() {
    if (openingDismissed) return;
    openingDismissed = true;
    openingEl?.classList.add('faded');
  }
  if (!isFilmMode && !stillPreset) {
    setTimeout(dismissOpening, 6200);
  } else if (stillPreset) {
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
    if (isFilmMode) return;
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
    // Dragging thumb down pulls nose up gently (like a kite / glider); dragging up dives gently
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

  // Keyboard controls (standalone keyboard playability!)
  const keys = new Set();
  window.addEventListener('keydown', (e) => {
    if (isFilmMode) return;
    const code = e.code;
    const onScrubber = document.activeElement === scrubberEl;

    if (onScrubber && (code === 'ArrowLeft' || code === 'ArrowRight')) {
      e.preventDefault();
      dismissOpening();
      unlockAudioOnGesture();
      keyScrubDir = code === 'ArrowRight' ? 1 : -1;
      timeOffsetHours = Math.max(-12, Math.min(12, timeOffsetHours + keyScrubDir * 0.65));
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

  // Cache star calculations every ~15s of sky time so we don't recompute 175 trig ops every single frame
  let lastStarDateMs = -Infinity;
  let cachedStars = [];

  function stepScene(dt, elapsedSec, skyDate, filmTime = null) {
    // Smoothly blend live weather & tide into current conditions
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

    // Update Three.js lights for standard-material landmarks & gull
    hemiLight.color.set(palette.ambientSkyColor);
    hemiLight.groundColor.set(palette.ambientGroundColor);
    hemiLight.intensity = 0.72 + Math.max(0, Math.min(0.45, (sunAltDeg + 6) / 35));
    sunDirLight.color.set(palette.sunLightColor);
    sunDirLight.intensity = Math.max(0.16, palette.sunIntensity * 0.62);
    sunDirLight.position.set(
      sunPos.direction[0] * 1000,
      Math.max(40, sunPos.direction[1] * 1000),
      sunPos.direction[2] * 1000
    );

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

    // Combine touch/mouse + keyboard steer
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
      const cue = openingDismissed ? landmarks.getActiveCue(fState.pos, elapsedSec) : null;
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

    // Expose live metrics for automated performance & QA testing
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
      tabHidden,
    };
  }

  // Deterministic hero still presets (?still=share or ?still=tall) or film mode (?film=1)
  const filmChoreo = createFilmChoreography(terrain);

  if (stillPreset) {
    // Frame the quintessential California gouache sunset view: gull gliding along the El Segundo bluff past Manhattan Pier & Dockweiler toward golden sunset & Palos Verdes/Catalina!
    const tHero = stillPreset === 'tall' ? 11.4 : 13.8;
    const frame = filmChoreo.evaluate(tHero, 20.0);
    flight.setCameraOverride(
      frame.camPos,
      frame.lookAt,
      frame.gullPos,
      frame.heading,
      frame.bank,
      0.22
    );
    // Warm up 2 steps so dynamic landmarks settle cleanly
    stepScene(0.033, tHero, frame.skyDate, tHero);
    stepScene(0.033, tHero, frame.skyDate, tHero);
    window.__GLIDE_READY__ = true;
    return;
  }

  if (isFilmMode) {
    // Exposed deterministic frame-by-frame renderer for 1080x1920 30fps film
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
    };
    // Render frame 0 immediately
    window.__GLIDE_FILM__.renderFrame(0, 600, 30);
    window.__GLIDE_READY__ = true;
    return;
  }

  // Normal interactive real-time loop
  function tick(nowMs) {
    if (tabHidden) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    elapsed += dt;

    // Keyboard time scrubbing or smooth spring-back to now when released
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

  // Paint frame 1 immediately!
  const initialDate = forcedBaseDate || new Date();
  updateScrubberUI(initialDate);
  stepScene(0.016, 0.016, initialDate, null);
  window.__GLIDE_READY__ = true;
  rafId = requestAnimationFrame(tick);
}

boot();
