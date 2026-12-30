import {
  ANCHOR_PLACES,
  PRACTICES,
  SIX_DIRECTIONS,
  angleDiff,
  bearingBetween,
  buildSolarIcs,
  buildSolsticeIcs,
  compass16,
  lunarPhase,
  normDeg,
  seasonalGatherings,
  seasonalTurn,
  solarPosition,
  solarSchedule,
  subsolarPoint,
  wrapLon,
} from '/align/astro.mjs';
import { createDialRenderer } from '/align/dial.mjs';
import { createGlobeRenderer } from '/align/globe.mjs';
import { watershedEcology } from '/align/ecology.mjs';
import { createAlignSound } from '/align/sound.mjs';

const $ = (id) => document.getElementById(id);
const setText = (id, text) => {
  const el = $(id);
  if (el && el.textContent !== text) el.textContent = text;
};

const LEDGER_KEY = 'align-ledger-v1';
const dialCanvas = $('dialCanvas');
const dial = createDialRenderer(dialCanvas);
const globe = createGlobeRenderer(dialCanvas);
const sound = createAlignSound();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  place: ANCHOR_PLACES[0],
  customLat: null,
  customLon: null,
  skyOverride: 'auto', // auto | day | night
  mode: 'align', // align | pray | honor | horizon
  targetId: 'sun', // sun | east | south | west | north | water
  facingDeg: 118,
  wasAligned: false,
  compassActive: false,
  bellsArmed: false,
  lastBellFiredKey: null,
  liveWeather: null,
  nearestWater: {
    name: ANCHOR_PLACES[0].waterName,
    slug: ANCHOR_PLACES[0].waterSlug,
    lat: ANCHOR_PLACES[0].waterLat,
    lon: ANCHOR_PLACES[0].waterLon,
    distanceKm: 21,
  },
  // Pray state
  practiceId: 'earth',
  sessionMins: 3,
  prayRunning: false,
  prayElapsed: 0,
  breathSwell: 0.35,
  // Honor state
  honorIdx: 0,
  honoredSet: new Set(),
  // Opt-in Silent Horizon room state
  roomWanted: false,
  roomConnected: false,
  roomHumans: 0,
  lights: [],
};

function currentCoords() {
  return {
    lat: state.customLat ?? state.place.lat,
    lon: state.customLon ?? state.place.lon,
  };
}

function getLedger() {
  try {
    const raw = localStorage.getItem(LEDGER_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

function markTodayStone() {
  const today = new Date().toISOString().slice(0, 10);
  const existing = getLedger();
  if (!existing.includes(today)) {
    existing.push(today);
    try { localStorage.setItem(LEDGER_KEY, JSON.stringify(existing.slice(-60))); } catch { /* private browsing */ }
  }
  renderLedger();
}

let toastTimer;
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function formatLocalTime(ms) {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return new Date(ms).toISOString().slice(11, 16) + 'Z';
  }
}

function formatDurationMin(mins) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function downloadIcs(filename, icsText) {
  const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function currentTargetBearing(sol) {
  const { lat, lon } = currentCoords();
  if (state.targetId === 'sun') return sol.azimuthDeg;
  if (state.targetId === 'east') return 90;
  if (state.targetId === 'south') return 180;
  if (state.targetId === 'west') return 270;
  if (state.targetId === 'north') return 0;
  if (state.targetId === 'water') {
    const w = state.nearestWater;
    return bearingBetween(lat, lon, w.lat, w.lon);
  }
  return sol.azimuthDeg;
}

function computeSkyPhase(sol) {
  if (state.skyOverride === 'day') return 'day';
  if (state.skyOverride === 'night') return 'night';
  return sol.skyPhase;
}

function updateSolarBells(now) {
  const { lat, lon } = currentCoords();
  const sched = solarSchedule(lat, lon, now);
  setText('btDawn', formatLocalTime(sched.civilDawnMs));
  setText('btRise', formatLocalTime(sched.sunriseMs));
  setText('btNoon', formatLocalTime(sched.solarNoonMs));
  setText('btSet', formatLocalTime(sched.sunsetMs));
  setText('btDusk', formatLocalTime(sched.civilDuskMs));
  if (sched.nextBell) {
    setText('nextBellLabel', `Next: ${sched.nextBell.name} in ${formatDurationMin(sched.nextBell.minutesUntil)}`);
  } else {
    setText('nextBellLabel', sched.polarMode === 'midnight-sun' ? 'Midnight sun' : 'Polar night');
  }

  // If Solar Bells are armed, chime gently once when crossing any solar bell within +-35s
  if (state.bellsArmed) {
    const nowMs = now.getTime();
    for (const b of sched.bells) {
      const delta = Math.abs(nowMs - b.atMs);
      const key = `${b.id}-${Math.floor(b.atMs / 3600000)}`;
      if (delta <= 35000 && state.lastBellFiredKey !== key) {
        state.lastBellFiredKey = key;
        sound.ringSolarBell(b.id);
        showToast(`${b.name} bell — ${state.place.name}`);
      }
    }
  }
}

function updateEphemeris() {
  const now = new Date();
  const { lat, lon } = currentCoords();
  const sol = solarPosition(lat, lon, now);
  const moon = lunarPhase(now);
  const season = seasonalTurn(now);
  const wBearing = bearingBetween(lat, lon, state.nearestWater.lat, state.nearestWater.lon);
  const skyPhase = computeSkyPhase(sol);

  if (document.documentElement.dataset.sky !== skyPhase) {
    document.documentElement.dataset.sky = skyPhase;
  }

  setText('ephSun', `${Math.round(sol.azimuthDeg)}° ${compass16(sol.azimuthDeg)} · ${sol.elevationDeg >= 0 ? '+' : ''}${sol.elevationDeg}°`);
  setText('ephHorizon', sol.sunriseAzimuthDeg != null
    ? `Rise ${Math.round(sol.sunriseAzimuthDeg)}° · Set ${Math.round(sol.sunsetAzimuthDeg)}° (${sol.daylightHours}h)`
    : `${sol.daylightHours}h polar light`);
  setText('ephMoon', `${moon.name} · ${moon.illuminationPct}%`);
  setText('ephSeason', `${season.daysUntil}d to ${season.nextName}`);
  setText('ephWater', `${state.nearestWater.name} (${Math.round(wBearing)}° ${compass16(wBearing)})`);
  setText('tSun', `${Math.round(sol.azimuthDeg)}° ${compass16(sol.azimuthDeg)}`);
  setText('tWater', `${Math.round(wBearing)}° ${compass16(wBearing)}`);

  const waterLink = $('exploreWaterBtn');
  if (waterLink && state.nearestWater.slug) {
    const nextHref = `/waters/explore/?body=${encodeURIComponent(state.nearestWater.slug)}`;
    if (waterLink.getAttribute('href') !== nextHref) waterLink.setAttribute('href', nextHref);
  }

  if (state.liveWeather && typeof state.liveWeather.tempC === 'number') {
    setText('ephSky', `${state.liveWeather.condition} · ${state.liveWeather.tempC.toFixed(0)}°C`);
  } else {
    setText('ephSky', `${skyPhase[0].toUpperCase() + skyPhase.slice(1)} · local math`);
  }

  const targetBearing = currentTargetBearing(sol);
  const diff = Math.abs(angleDiff(state.facingDeg, targetBearing));
  const aligned = diff <= 6;

  if (aligned && !state.wasAligned && state.mode === 'align') {
    sound.ringLock();
    markTodayStone();
  }
  state.wasAligned = aligned;

  setText('alignStatus', aligned
    ? `ALIGNED · ${Math.round(normDeg(state.facingDeg))}° ${compass16(state.facingDeg)}`
    : `TURN ${Math.round(diff)}° TO MEET ${state.targetId.toUpperCase()}`);

  if (sol.sunriseAzimuthDeg != null) {
    setText('solarEssay', `Today at ${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}, the sun rises at ${Math.round(sol.sunriseAzimuthDeg)}° (${compass16(sol.sunriseAzimuthDeg)}) and sets at ${Math.round(sol.sunsetAzimuthDeg)}° (${compass16(sol.sunsetAzimuthDeg)}), giving ${sol.daylightHours} hours of daylight — ${season.daysUntil} days before the ${season.nextName}.`);
  }

  // Horizon longitude readout
  const sub = subsolarPoint(now);
  const dawnLon = Math.round(wrapLon(sub.lon - 90));
  const duskLon = Math.round(wrapLon(sub.lon + 90));
  setText('horizonStatus', `DAWN AT ${Math.abs(dawnLon)}°${dawnLon >= 0 ? 'E' : 'W'} · DUSK AT ${Math.abs(duskLon)}°${duskLon >= 0 ? 'E' : 'W'}`);

  updateSolarBells(now);

  return { now, sol, moon, season, wBearing, skyPhase, targetBearing, aligned };
}

function renderEcology() {
  const { lat } = currentCoords();
  const placeKey = state.customLat != null ? '__custom__' : state.place.id;
  const eco = watershedEcology(placeKey, lat, state.nearestWater.name, new Date());
  setText('ecoWatershed', eco.watershed.toUpperCase());
  setText('ecoSeason', `${eco.seasonLabel} rhythm`);
  setText('ecoNote', eco.note);
  const box = $('ecoStewards');
  if (box) {
    box.replaceChildren(...eco.stewards.map((s) => {
      const a = document.createElement('a');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noreferrer';
      a.textContent = `${s.name} ↗`;
      return a;
    }));
  }
}

function renderGatherings() {
  const grid = $('gatheringGrid');
  if (!grid) return;
  const items = seasonalGatherings(new Date());
  grid.replaceChildren(...items.map((g) => {
    const tile = document.createElement('div');
    tile.className = 'gathering-tile';
    const strong = document.createElement('strong');
    strong.textContent = g.name;
    const dateSpan = document.createElement('span');
    dateSpan.className = 'g-date';
    const d = new Date(g.ms);
    const localStr = d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    dateSpan.textContent = `${localStr} · in ${g.daysUntil}d`;
    const p = document.createElement('p');
    p.textContent = g.note;
    tile.append(strong, dateSpan, p);
    return tile;
  }));
}

async function fetchLiveContext() {
  const { lat, lon } = currentCoords();
  try {
    const res = await fetch(`/api/front?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}`);
    if (!res.ok) return;
    const data = await res.json();
    if (data.point) state.liveWeather = data.point;
    if (data.nearestWater) {
      state.nearestWater = {
        name: data.nearestWater.name,
        slug: data.nearestWater.slug,
        lat: data.nearestWater.lat,
        lon: data.nearestWater.lon,
        distanceKm: data.nearestWater.distanceKm,
      };
    }
    updateEphemeris();
    renderHonorStep();
    renderEcology();
  } catch { /* Offline-first: local astronomy runs cleanly without network */ }
}

// Mode switching
function setMode(mode) {
  state.mode = mode;
  ['align', 'pray', 'honor', 'horizon'].forEach((m) => {
    const tab = $('tab' + m[0].toUpperCase() + m.slice(1));
    const pane = $('pane' + m[0].toUpperCase() + m.slice(1));
    if (tab) tab.setAttribute('aria-selected', String(m === mode));
    if (pane) pane.hidden = m !== mode;
  });
  $('prayOverlay').hidden = mode !== 'pray' || !state.prayRunning;
  dialCanvas.style.cursor = mode === 'align' ? 'grab' : 'default';
  if (mode === 'honor') {
    renderHonorStep();
    renderEcology();
  }
  if (mode === 'horizon') {
    renderGatherings();
  }
}

document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('goPrayBtn').addEventListener('click', () => setMode('pray'));
$('goHonorBtn').addEventListener('click', () => setMode('honor'));

// Align targets & smooth rotation
let smoothAnim = null;
function smoothTurnTo(deg) {
  const start = state.facingDeg;
  const delta = angleDiff(deg, start);
  const t0 = performance.now();
  const dur = reducedMotion ? 10 : 620;
  cancelAnimationFrame(smoothAnim);
  function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    state.facingDeg = normDeg(start + delta * ease);
    if (p < 1) smoothAnim = requestAnimationFrame(step);
  }
  smoothAnim = requestAnimationFrame(step);
}

document.querySelectorAll('[data-target]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.targetId = btn.dataset.target;
    document.querySelectorAll('[data-target]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const { targetBearing } = updateEphemeris();
    if (Math.abs(angleDiff(state.facingDeg, targetBearing)) < 1) state.wasAligned = true;
  });
});

$('snapAlignBtn').addEventListener('click', () => {
  const { targetBearing } = updateEphemeris();
  smoothTurnTo(targetBearing);
});

// Solar Bells controls
$('armBellsBtn').addEventListener('click', () => {
  state.bellsArmed = !state.bellsArmed;
  const btn = $('armBellsBtn');
  btn.setAttribute('aria-pressed', String(state.bellsArmed));
  btn.textContent = state.bellsArmed ? 'Solar bells armed' : 'Arm solar bells';
  if (state.bellsArmed) {
    if (!sound.enabled) {
      sound.toggle(true);
      $('soundBtn').textContent = 'Sound on';
      $('soundBtn').setAttribute('aria-pressed', 'true');
    }
    sound.ringSolarBell('sunrise');
    showToast('Solar bells armed for Dawn, Sunrise, Noon, Sunset & Dusk.');
  } else {
    showToast('Solar bells disarmed.');
  }
});

$('previewBellBtn').addEventListener('click', () => {
  if (!sound.enabled) {
    sound.toggle(true);
    $('soundBtn').textContent = 'Sound on';
    $('soundBtn').setAttribute('aria-pressed', 'true');
  }
  sound.ringSolarBell('dawn');
  showToast('Dawn solar chime — pure harmonic fifth.');
});

$('exportSolarIcsBtn').addEventListener('click', () => {
  const { lat, lon } = currentCoords();
  const ics = buildSolarIcs(lat, lon, state.place.name, 7, new Date());
  downloadIcs('align-solar-bells.ics', ics);
  showToast('Saved 7-day true Sunrise & Sunset calendar (.ics).');
});

$('exportSolsticeIcsBtn').addEventListener('click', () => {
  const ics = buildSolsticeIcs(new Date());
  downloadIcs('align-solstice-equinox.ics', ics);
  showToast('Saved 4 Solstice & Equinox silent horizon turns (.ics).');
});

// Opt-in Silent Horizon WebSocket room (/api/room?url=/align/horizon)
let roomSocket = null;
let roomSid = null;
let roomKeep = null;

function closeHorizonRoom() {
  clearInterval(roomKeep);
  const old = roomSocket;
  roomSocket = null;
  state.roomConnected = false;
  old?.close();
}

function leaveHorizonRoom() {
  state.roomWanted = false;
  closeHorizonRoom();
  roomSid = null;
  state.roomHumans = 0;
  const btn = $('joinHorizonBtn');
  btn.textContent = 'Join silent horizon';
  btn.setAttribute('aria-pressed', 'false');
  setText('roomCountLabel', 'Solo until you join');
}

function dropHorizonLight(broadcast = true) {
  const { lat, lon } = currentCoords();
  // Round to nearest ~1 degree (~110 km) for privacy
  const rLat = Math.max(-80, Math.min(80, Math.round(lat)));
  const rLon = Math.round(wrapLon(lon));
  state.lights.push({ id: `local-${Date.now()}`, lat: rLat, lon: rLon, born: performance.now() });
  if (state.lights.length > 40) state.lights.shift();
  sound.ringSolarBell('light');
  markTodayStone();

  if (broadcast && roomSocket?.readyState === 1) {
    const x = Math.round(((rLon + 180) / 360) * 10000);
    const y = Math.round(((80 - rLat) / 160) * 10000);
    try {
      roomSocket.send(JSON.stringify({ type: 'signal', event: 'align:light', x, y, hue: 42 }));
    } catch { /* ignore */ }
    showToast(`Silent light placed near ${Math.abs(rLat)}°${rLat >= 0 ? 'N' : 'S'}, ${Math.abs(rLon)}°${rLon >= 0 ? 'E' : 'W'}.`);
  } else if (broadcast) {
    showToast('Light placed locally on your horizon. Join to share silently.');
  }
}

function connectHorizonRoom() {
  if (!state.roomWanted || roomSocket) return;
  const btn = $('joinHorizonBtn');
  btn.textContent = 'Connecting…';
  roomSid = roomSid || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
  try {
    const url = new URL('/api/room', location.origin);
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    url.searchParams.set('url', '/align/horizon');
    url.searchParams.set('sid', roomSid);
    const ws = new WebSocket(url);
    roomSocket = ws;
    ws.onopen = () => {
      if (ws !== roomSocket) return;
      state.roomConnected = true;
      state.roomHumans = Math.max(1, state.roomHumans);
      btn.textContent = 'Leave silent horizon';
      btn.setAttribute('aria-pressed', 'true');
      setText('roomCountLabel', `${state.roomHumans} horizon${state.roomHumans === 1 ? '' : 's'} present · silent`);
      roomKeep = setInterval(() => { if (ws.readyState === 1) ws.send('{"type":"ping"}'); }, 17000);
      dropHorizonLight(true);
    };
    ws.onmessage = ({ data }) => {
      if (typeof data !== 'string' || data.length > 160000) return;
      let frame;
      try { frame = JSON.parse(data); } catch { return; }
      if (typeof frame?.humans === 'number') {
        state.roomHumans = Math.max(1, frame.humans);
        setText('roomCountLabel', `${state.roomHumans} horizon${state.roomHumans === 1 ? '' : 's'} present · silent`);
      }
      if (!Array.isArray(frame?.signals)) return;
      const now = Date.now();
      for (const sig of frame.signals.slice(-24)) {
        if (sig?.event !== 'align:light' || sig.sid === roomSid.slice(0, 8)) continue;
        if (!Number.isSafeInteger(sig.at) || sig.at < now - 60000) continue;
        if (state.lights.some((l) => l.id === sig.id)) continue;
        const lon = (sig.x / 10000) * 360 - 180;
        const lat = 80 - (sig.y / 10000) * 160;
        state.lights.push({ id: sig.id, lat, lon, born: performance.now() });
        if (state.lights.length > 40) state.lights.shift();
        sound.ringSolarBell('light');
      }
    };
    ws.onclose = () => {
      if (roomSocket === ws) {
        closeHorizonRoom();
        if (state.roomWanted) {
          btn.textContent = 'Join silent horizon';
          btn.setAttribute('aria-pressed', 'false');
          setText('roomCountLabel', 'Disconnected · solo view');
          state.roomWanted = false;
        }
      }
    };
    ws.onerror = () => ws.close();
  } catch {
    leaveHorizonRoom();
    showToast('Silent horizon unavailable offline. Viewing solo.');
  }
}

$('joinHorizonBtn').addEventListener('click', () => {
  if (state.roomWanted) {
    leaveHorizonRoom();
    showToast('Left silent horizon cleanly.');
  } else {
    state.roomWanted = true;
    connectHorizonRoom();
  }
});

$('dropLightBtn').addEventListener('click', () => dropHorizonLight(true));

// Pointer drag on sundial
let dragging = false;
function angleFromEvent(e) {
  const rect = dialCanvas.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);
  return normDeg(Math.atan2(dy, dx) * (180 / Math.PI) + 90);
}
dialCanvas.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'align') return;
  dragging = true;
  dialCanvas.setPointerCapture(e.pointerId);
  state.facingDeg = angleFromEvent(e);
});
dialCanvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  state.facingDeg = angleFromEvent(e);
});
dialCanvas.addEventListener('pointerup', () => { dragging = false; });

dialCanvas.addEventListener('keydown', (e) => {
  if (state.mode === 'align') {
    if (e.key === 'ArrowLeft') { e.preventDefault(); state.facingDeg = normDeg(state.facingDeg - 4); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); state.facingDeg = normDeg(state.facingDeg + 4); }
  } else if (state.mode === 'pray' && e.key === ' ') {
    e.preventDefault();
    $('prayStartBtn').click();
  }
});

// Optional mobile compass
$('compassBtn').addEventListener('click', async () => {
  if (state.compassActive) {
    state.compassActive = false;
    $('compassBtn').textContent = 'Phone compass';
    showToast('Manual sundial control restored.');
    return;
  }
  if (typeof DeviceOrientationEvent === 'undefined') {
    showToast('Compass sensor unavailable on this device — drag the dial instead.');
    return;
  }
  try {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') { showToast('Compass permission declined.'); return; }
    }
    state.compassActive = true;
    $('compassBtn').textContent = 'Compass active';
    showToast('Turn your body slowly to align with the horizon.');
  } catch {
    showToast('Compass unavailable here — drag the stone ring instead.');
  }
});

window.addEventListener('deviceorientation', (e) => {
  if (!state.compassActive) return;
  const heading = typeof e.webkitCompassHeading === 'number'
    ? e.webkitCompassHeading
    : (typeof e.alpha === 'number' ? normDeg(360 - e.alpha) : null);
  if (heading !== null) state.facingDeg = heading;
});

// Pray controls & breathing engine
function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function selectPractice(id) {
  state.practiceId = id;
  const p = PRACTICES.find((x) => x.id === id) || PRACTICES[0];
  document.querySelectorAll('[data-practice]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.practice === id)));
  $('practiceNote').textContent = p.note;
  sound.setElement(id);
}
document.querySelectorAll('[data-practice]').forEach((b) => b.addEventListener('click', () => selectPractice(b.dataset.practice)));

document.querySelectorAll('[data-mins]').forEach((b) => b.addEventListener('click', () => {
  state.sessionMins = Number(b.dataset.mins);
  state.prayElapsed = 0;
  document.querySelectorAll('[data-mins]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $('timerDisplay').textContent = formatClock(state.sessionMins * 60);
}));

$('prayStartBtn').addEventListener('click', () => {
  state.prayRunning = !state.prayRunning;
  $('prayStartBtn').textContent = state.prayRunning ? 'Pause stillness' : 'Resume stillness';
  $('prayOverlay').hidden = !state.prayRunning;
  if (state.prayRunning) {
    sound.setElement(state.practiceId);
    sound.ringBell(293.66, 0.16);
    $('prayStatus').textContent = 'IN STILLNESS · BREATHE WITH THE RING';
  } else {
    $('prayStatus').textContent = 'PAUSED';
  }
});

$('bellBtn').addEventListener('click', () => {
  if (!sound.enabled) {
    sound.toggle(true);
    $('soundBtn').textContent = 'Sound on';
    $('soundBtn').setAttribute('aria-pressed', 'true');
  } else {
    sound.ringBell(293.66, 0.18);
  }
});

// Honor six-direction gratitude walk
function renderHonorStep() {
  const step = SIX_DIRECTIONS[state.honorIdx] || SIX_DIRECTIONS[0];
  const { lat, lon } = currentCoords();
  const sol = solarPosition(lat, lon, new Date());

  $('honorProgress').textContent = `SIX DIRECTIONS + CENTER · ${state.honoredSet.size} OF 7 HONORED`;
  $('honorTitle').textContent = `${step.name} · ${step.title}`;
  $('honorPrompt').textContent = step.prompt;

  let detail = '';
  if (step.id === 'east') detail = sol.sunriseAzimuthDeg != null ? `Today’s sunrise horizon: ${Math.round(sol.sunriseAzimuthDeg)}° (${compass16(sol.sunriseAzimuthDeg)})` : 'Polar daylight horizon';
  else if (step.id === 'south') detail = `Current solar elevation: ${sol.elevationDeg >= 0 ? '+' : ''}${sol.elevationDeg}° at ${Math.round(sol.azimuthDeg)}° ${compass16(sol.azimuthDeg)}`;
  else if (step.id === 'west') detail = `Nearest water: ${state.nearestWater.name}${sol.sunsetAzimuthDeg != null ? ` · Sunset ${Math.round(sol.sunsetAzimuthDeg)}°` : ''}`;
  else if (step.id === 'north') detail = `True geographic North (000°) · Latitude ${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
  else if (step.id === 'below') detail = `Ground & watershed: ${state.place.name} · ${state.liveWeather?.elevationM ?? 0} m elevation`;
  else if (step.id === 'above') detail = state.liveWeather ? `Live sky right now: ${state.liveWeather.condition}, ${state.liveWeather.cloudCoverPct}% clouds, ${Math.round(state.liveWeather.wind10Kmh)} km/h wind` : 'Thin moving sky overhead';
  else detail = `All six directions meet here · ${lunarPhase().name} (day ${lunarPhase().dayNumber} of 29)`;
  $('honorPlaceDetail').textContent = detail;

  const pills = $('dirPills');
  pills.replaceChildren(...SIX_DIRECTIONS.map((d, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dir-pill' + (state.honoredSet.has(d.id) ? ' done' : '');
    b.textContent = d.name;
    b.setAttribute('aria-current', i === state.honorIdx ? 'true' : 'false');
    b.addEventListener('click', () => { state.honorIdx = i; renderHonorStep(); });
    return b;
  }));

  $('honorStepBtn').textContent = state.honoredSet.size >= 7
    ? 'Circle complete · Begin anew'
    : `Honor ${step.name}`;
}

$('honorStepBtn').addEventListener('click', () => {
  if (state.honoredSet.size >= 7) {
    state.honoredSet.clear();
    state.honorIdx = 0;
    renderHonorStep();
    return;
  }
  const step = SIX_DIRECTIONS[state.honorIdx];
  state.honoredSet.add(step.id);
  sound.ringBell(293.66 + state.honorIdx * 24, 0.12);
  if (state.honoredSet.size >= 7) {
    markTodayStone();
    sound.ringLock();
    showToast('All six directions and center honored. A stone is placed for today.');
  } else {
    state.honorIdx = (state.honorIdx + 1) % SIX_DIRECTIONS.length;
  }
  renderHonorStep();
});

// 29-day local lunar ledger
function renderLedger() {
  const days = new Set(getLedger());
  const moon = lunarPhase(new Date());
  const container = $('lunarStones');
  const todayIso = new Date().toISOString().slice(0, 10);
  const startMs = Date.now() - (moon.dayNumber - 1) * 86400000;
  let countInCycle = 0;

  container.replaceChildren(...Array.from({ length: 29 }, (_, idx) => {
    const iso = new Date(startMs + idx * 86400000).toISOString().slice(0, 10);
    const kept = days.has(iso);
    if (kept) countInCycle++;
    const dot = document.createElement('div');
    dot.className = 'stone' + (kept ? ' kept' : '') + (iso === todayIso ? ' today' : '');
    dot.title = `Lunar day ${idx + 1} (${iso})${kept ? ' — aligned' : ''}`;
    return dot;
  }));
  $('ledgerSummary').textContent = `${countInCycle} stone${countInCycle === 1 ? '' : 's'} placed this lunar cycle (Day ${moon.dayNumber} of 29)`;
}

// Header controls: place, GPS, sky mode, sound, share, foundations
const select = $('placeSelect');
ANCHOR_PLACES.forEach((p) => {
  const opt = document.createElement('option');
  opt.value = p.id;
  opt.textContent = p.name;
  select.appendChild(opt);
});
select.addEventListener('change', () => {
  const found = ANCHOR_PLACES.find((p) => p.id === select.value);
  if (!found) return;
  state.place = found;
  state.customLat = null;
  state.customLon = null;
  state.liveWeather = null;
  state.nearestWater = { name: found.waterName, slug: found.waterSlug, lat: found.waterLat, lon: found.waterLon, distanceKm: 0 };
  updateEphemeris();
  renderHonorStep();
  renderEcology();
  fetchLiveContext();
});

$('geoBtn').addEventListener('click', () => {
  if (!navigator.geolocation) { showToast('Location unavailable here — choose a place from the menu.'); return; }
  showToast('Reading your horizon…');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.customLat = pos.coords.latitude;
      state.customLon = pos.coords.longitude;
      state.place = { ...state.place, name: `${Math.abs(state.customLat).toFixed(2)}°${state.customLat >= 0 ? 'N' : 'S'}, ${Math.abs(state.customLon).toFixed(2)}°${state.customLon >= 0 ? 'E' : 'W'}` };
      updateEphemeris();
      renderEcology();
      fetchLiveContext();
      showToast('Aligned to your local coordinates.');
    },
    () => showToast('Location permission declined — using selected place.'),
    { timeout: 8000 },
  );
});

$('skyModeBtn').addEventListener('click', () => {
  const order = ['auto', 'day', 'night'];
  state.skyOverride = order[(order.indexOf(state.skyOverride) + 1) % order.length];
  $('skyModeBtn').textContent = state.skyOverride === 'auto' ? 'Sky: Auto' : state.skyOverride === 'day' ? 'Sky: Sandstone' : 'Sky: Lapis';
  updateEphemeris();
});

$('soundBtn').addEventListener('click', () => {
  const on = sound.toggle();
  $('soundBtn').textContent = on ? 'Sound on' : 'Sound off';
  $('soundBtn').setAttribute('aria-pressed', String(on));
  if (on) sound.setElement(state.practiceId);
});

$('shareBtn').addEventListener('click', async () => {
  const { lat, lon } = currentCoords();
  const hash = `#at=${lat.toFixed(2)},${lon.toFixed(2)}&dir=${state.targetId}&el=${state.practiceId}`;
  const url = `${location.origin}/align/${hash}`;
  history.replaceState(null, '', hash);
  try {
    if (navigator.share) await navigator.share({ title: 'Align · Pray, Align, Honor', text: 'Meet me on this horizon — Align on PointCast.', url });
    else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); showToast('Horizon link copied (coordinates & direction only).'); }
    else showToast(url);
  } catch { /* cancelled */ }
});

$('foundationsBtn').addEventListener('click', () => {
  const open = $('foundationsSheet').hidden;
  $('foundationsSheet').hidden = !open;
  $('foundationsBtn').setAttribute('aria-expanded', String(open));
});
$('closeFoundations').addEventListener('click', () => {
  $('foundationsSheet').hidden = true;
  $('foundationsBtn').setAttribute('aria-expanded', 'false');
});

// Animation & breath timer loop
let prevMs = 0;
function tick(nowMs) {
  const dt = prevMs ? Math.min(0.1, (nowMs - prevMs) / 1000) : 0.016;
  prevMs = nowMs;

  if (state.prayRunning) {
    state.prayElapsed += dt;
    const totalSec = state.sessionMins * 60;
    const rem = totalSec - state.prayElapsed;
    $('timerDisplay').textContent = formatClock(rem);

    const prac = PRACTICES.find((p) => p.id === state.practiceId) || PRACTICES[0];
    const [iSec, h1Sec, eSec, h2Sec] = prac.cadence;
    const cycle = iSec + h1Sec + eSec + h2Sec;
    if (cycle > 0) {
      const t = state.prayElapsed % cycle;
      let cue = prac.labels[0];
      let count = 1;
      let swell = 0.5;
      if (t < iSec) {
        cue = prac.labels[0];
        count = Math.ceil(iSec - t);
        swell = t / iSec;
      } else if (t < iSec + h1Sec) {
        cue = prac.labels[1];
        count = Math.ceil(iSec + h1Sec - t);
        swell = 1;
      } else if (t < iSec + h1Sec + eSec) {
        const et = t - iSec - h1Sec;
        cue = prac.labels[2];
        count = Math.ceil(eSec - et);
        swell = 1 - et / eSec;
      } else {
        cue = prac.labels[3];
        count = Math.ceil(cycle - t);
        swell = 0;
      }
      state.breathSwell = swell;
      $('breathCue').textContent = cue;
      $('breathCount').textContent = String(count);
      sound.setBreath(swell);
    } else {
      state.breathSwell = 0.38 + 0.14 * Math.sin(state.prayElapsed * 0.45);
      $('breathCue').textContent = 'Open sky';
      $('breathCount').textContent = formatClock(rem);
      sound.setBreath(state.breathSwell);
    }

    if (rem <= 0) {
      state.prayRunning = false;
      state.prayElapsed = 0;
      $('prayStartBtn').textContent = 'Begin stillness';
      $('prayOverlay').hidden = true;
      $('prayStatus').textContent = 'STILLNESS COMPLETE · STONE PLACED';
      $('timerDisplay').textContent = formatClock(totalSec);
      sound.ringBell(293.66, 0.22);
      markTodayStone();
      showToast('Stillness complete. A stone is placed for today.');
    }
  }

  const eph = updateEphemeris();
  if (state.mode === 'horizon') {
    const { lat, lon } = currentCoords();
    globe.render(nowMs, {
      skyPhase: eph.skyPhase,
      nowDate: eph.now,
      userLat: lat,
      userLon: lon,
      lights: state.lights,
      roomConnected: state.roomConnected,
      roomHumans: state.roomHumans,
    }, reducedMotion);
  } else {
    dial.render(nowMs, {
      mode: state.mode,
      skyPhase: eph.skyPhase,
      solar: eph.sol,
      waterBearing: eph.wBearing,
      targetBearing: eph.targetBearing,
      facingDeg: state.facingDeg,
      aligned: eph.aligned,
      element: state.practiceId,
      breathSwell: state.breathSwell,
      honoredSet: state.honoredSet,
      honorStepId: SIX_DIRECTIONS[state.honorIdx]?.id,
    }, reducedMotion);
  }

  requestAnimationFrame(tick);
}

// Parse optional #at=lat,lon&dir=sun&el=earth&view=horizon hash
function applyHash() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return;
  const p = new URLSearchParams(raw);
  const at = p.get('at');
  if (at) {
    const [la, lo] = at.split(',').map(Number);
    if (Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la) <= 85 && Math.abs(lo) <= 180) {
      state.customLat = la;
      state.customLon = lo;
    }
  }
  const dir = p.get('dir');
  if (['sun', 'east', 'south', 'west', 'north', 'water'].includes(dir)) {
    state.targetId = dir;
    document.querySelectorAll('[data-target]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.target === dir)));
  }
  const el = p.get('el');
  if (['earth', 'water', 'fire', 'air'].includes(el)) selectPractice(el);
  const view = p.get('view');
  if (['align', 'pray', 'honor', 'horizon'].includes(view)) setMode(view);
}

// Offline PWA Service Worker registration
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/align/sw.js', { scope: '/align/' }).catch(() => { /* ignore */ });
  });
}

applyHash();
const initEph = updateEphemeris();
state.facingDeg = normDeg(initEph.targetBearing - 26); // Start gently 26 deg off so turning to align feels tactile
renderHonorStep();
renderEcology();
renderGatherings();
renderLedger();
fetchLiveContext();
requestAnimationFrame(tick);

window.__align = { state, setMode, smoothTurnTo, updateEphemeris, dropHorizonLight };
