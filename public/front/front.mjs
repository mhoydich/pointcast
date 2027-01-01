import {
  LAND_RINGS,
  advanceByWind,
  clampLat,
  compassLabel,
  formatCoords,
  haversineKm,
  latToMercY,
  lonToMercX,
  mercXToLon,
  mercYToLat,
  solarElevation,
  wrapLon,
} from '/shared/world-land.mjs';
import { createSkyRenderer } from '/front/sky.mjs';
import { createWeatherSound } from '/front/sound.mjs';

const $ = (id) => document.getElementById(id);
const mapCanvas = $('mapCanvas');
const mapCtx = mapCanvas.getContext('2d');
const sky = createSkyRenderer($('skyCanvas'));
const sound = createWeatherSound();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const REGIME_COLORS = {
  rain: '#56d6ff',
  storm: '#ffb15e',
  snow: '#eaf7ff',
  fog: '#c9d7e0',
  cloud: '#a8c1d1',
  clear: '#ffcf83',
};

// State
const state = {
  stations: [],
  queues: { raining: [], snowing: [], cloudy: [], windiest: [], counts: {} },
  queueIdx: { rain: 0, snow: 0, cloud: 0, wind: 0 },
  radar: null,
  radarEnabled: true,
  radarFrameIdx: 0,
  radarPlaying: false,
  radarTimer: 0,
  // Map camera in normalized Web Mercator [0..1]
  camX: lonToMercX(-118.416),
  camY: latToMercY(33.919),
  zoom: 2.3,
  // Drifting weather parcel
  parcel: {
    lat: 33.919,
    lon: -118.416,
    name: 'El Segundo',
    region: 'California',
    elevationM: 35,
    tempC: 18,
    feelsLikeC: 18,
    precipMm: 0,
    rainMm: 0,
    snowfallCm: 0,
    cloudCoverPct: 40,
    pressureHpa: 1015,
    wind10Kmh: 12,
    wind10DirDeg: 250,
    wind80Kmh: 16,
    wind80DirDeg: 255,
    regime: 'cloud',
    condition: 'Sampling live sky…',
    verb: 'Drifting',
    nearestWater: { slug: 'santa-monica-bay', name: 'Santa Monica Bay', distanceKm: 18 },
    trail: [],
    distanceKm: 0,
    lastSampleLat: 33.919,
    lastSampleLon: -118.416,
    lastSampleMs: 0,
    sampling: false,
  },
  drifting: !reducedMotion,
  speedMult: 300,
  altitudeM: 80,
  followParcel: false,
  pulses: [], // optional co-rider ripples
};

// Wind flow streamlines in normalized Mercator space
const STREAMLINES = Array.from({ length: 180 }, (_, i) => ({
  x: ((i * 0.6180339) % 1),
  y: 0.14 + ((i * 0.381966) % 0.72),
  age: Math.random() * 140,
  maxAge: 90 + Math.random() * 90,
}));

// Radar tile cache (key -> Image)
const tileCache = new Map();
function getRadarTile(host, path, z, x, y) {
  const key = `${path}/${z}/${x}/${y}`;
  if (tileCache.has(key)) return tileCache.get(key);
  if (tileCache.size > 260) {
    const oldest = tileCache.keys().next().value;
    tileCache.delete(oldest);
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = `${host}${path}/256/${z}/${x}/${y}/2/1_1.png`;
  const entry = { img, loaded: false, failed: false };
  img.onload = () => { entry.loaded = true; };
  img.onerror = () => { entry.failed = true; };
  tileCache.set(key, entry);
  return entry;
}

let toastTimer;
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function activeWind() {
  const p = state.parcel;
  return state.altitudeM === 10
    ? { kmh: p.wind10Kmh, dirFrom: p.wind10DirDeg }
    : { kmh: p.wind80Kmh, dirFrom: p.wind80DirDeg };
}

function worldSizePx(w, h) {
  return Math.max(w, h) * 0.52 * Math.pow(2, state.zoom - 1);
}

function project(lon, lat, w, h) {
  const size = worldSizePx(w, h);
  let dx = lonToMercX(lon) - state.camX;
  if (dx > 0.5) dx -= 1;
  if (dx < -0.5) dx += 1;
  const dy = latToMercY(lat) - state.camY;
  return [w / 2 + dx * size, h / 2 + dy * size];
}

function unproject(px, py, w, h) {
  const size = worldSizePx(w, h);
  const mx = (state.camX + (px - w / 2) / size + 10) % 1;
  const my = Math.max(0.01, Math.min(0.99, state.camY + (py - h / 2) / size));
  return { lon: mercXToLon(mx), lat: mercYToLat(my) };
}

// Inverse-distance weighted wind vector from live stations + active parcel
function sampleFieldWind(lon, lat) {
  let u = 0, v = 0, wSum = 0;
  const sources = state.stations.length ? state.stations : [state.parcel];
  for (let i = 0; i < sources.length; i++) {
    const s = sources[i];
    let dLon = s.lon - lon;
    if (dLon > 180) dLon -= 360;
    if (dLon < -180) dLon += 360;
    const dLat = s.lat - lat;
    const d2 = dLon * dLon + dLat * dLat + 18;
    const w = 1 / (d2 * d2);
    const spd = state.altitudeM === 10 ? (s.wind10Kmh ?? 12) : (s.wind80Kmh ?? 18);
    const heading = (((state.altitudeM === 10 ? s.wind10DirDeg : s.wind80DirDeg) ?? 260) + 180) * Math.PI / 180;
    u += Math.sin(heading) * spd * w;
    v += -Math.cos(heading) * spd * w; // screen Y down = South
    wSum += w;
  }
  return wSum > 0 ? { u: u / wSum, v: v / wSum } : { u: 12, v: 0 };
}

function updateHUD() {
  const p = state.parcel;
  const wind = activeWind();
  const heading = (wind.dirFrom + 180) % 360;
  const tempF = Math.round(p.tempC * 9 / 5 + 32);

  $('parcelCoords').textContent = `${formatCoords(p.lat, p.lon)} · ${p.elevationM || 0} m · ${state.altitudeM} m wind`;
  $('parcelName').textContent = p.name;
  $('parcelCondition').textContent = `${p.condition} · drifting ${compassLabel(heading)} with a ${compassLabel(wind.dirFrom)} wind`;
  $('mTemp').textContent = `${p.tempC.toFixed(1)}°C / ${tempF}°F`;
  $('mWind').textContent = `${Math.round(wind.kmh)} km/h → ${compassLabel(heading)}`;
  $('mPrecip').textContent = p.snowfallCm > 0.01
    ? `${p.snowfallCm.toFixed(1)} cm snow`
    : p.rainMm > 0.05
      ? `${p.rainMm.toFixed(1)} mm rain`
      : 'Dry';
  $('mCloud').textContent = `${p.cloudCoverPct}%`;
  $('mDist').textContent = `${p.distanceKm.toFixed(1)} km`;

  $('skyRegime').textContent = `${p.verb || p.condition} · ${p.tempC.toFixed(0)}°C`;
  $('skyNarrative').textContent = p.snowfallCm > 0.01
    ? `Snow falling over ${p.name}, carried ${compassLabel(heading)} at ${Math.round(wind.kmh)} km/h.`
    : p.rainMm > 0.05
      ? `Rain moving ${compassLabel(heading)} across ${p.name} (${p.rainMm.toFixed(1)} mm/h).`
      : p.cloudCoverPct >= 65
        ? `Riding ${p.cloudCoverPct}% cloud deck over ${p.name} toward ${compassLabel(heading)}.`
        : `Clear air over ${p.name}, gliding ${compassLabel(heading)} at ${Math.round(wind.kmh)} km/h.`;

  if (p.nearestWater) {
    const link = $('nearestWaterLink');
    link.href = `/waters/explore/?body=${encodeURIComponent(p.nearestWater.slug)}`;
    link.textContent = p.nearestWater.name;
    $('nearestWaterDist').textContent = `(${p.nearestWater.distanceKm.toLocaleString()} km)`;
  }

  sound.update({ ...p, windKmh: wind.kmh, windDirDeg: wind.dirFrom });
}

function setParcelFromStation(st, center = true) {
  const p = state.parcel;
  p.lat = st.lat;
  p.lon = st.lon;
  p.name = st.name;
  p.region = st.region || '';
  p.elevationM = st.elevationM || 0;
  p.tempC = st.tempC;
  p.feelsLikeC = st.feelsLikeC ?? st.tempC;
  p.precipMm = st.precipMm;
  p.rainMm = st.rainMm;
  p.snowfallCm = st.snowfallCm;
  p.cloudCoverPct = st.cloudCoverPct;
  p.pressureHpa = st.pressureHpa;
  p.wind10Kmh = st.wind10Kmh;
  p.wind10DirDeg = st.wind10DirDeg;
  p.wind80Kmh = st.wind80Kmh;
  p.wind80DirDeg = st.wind80DirDeg;
  p.regime = st.regime;
  p.condition = st.condition;
  p.verb = st.verb;
  p.nearestWater = st.nearestWater || p.nearestWater;
  p.trail = [{ lat: st.lat, lon: st.lon, regime: st.regime }];
  p.distanceKm = 0;
  p.lastSampleLat = st.lat;
  p.lastSampleLon = st.lon;
  p.lastSampleMs = Date.now();
  if (center) {
    state.camX = lonToMercX(st.lon);
    state.camY = latToMercY(st.lat);
    state.zoom = Math.max(state.zoom, 3.3);
  }
  updateHUD();
  announceRoomPulse();
}

async function samplePoint(lat, lon, resetTrail = false, center = false) {
  const p = state.parcel;
  if (p.sampling && !resetTrail) return;
  p.sampling = true;
  const cleanLat = clampLat(lat, 82);
  const cleanLon = wrapLon(lon);
  if (resetTrail) {
    p.lat = cleanLat;
    p.lon = cleanLon;
    p.name = 'Drifting parcel';
    p.condition = 'Sampling live conditions…';
    p.trail = [{ lat: cleanLat, lon: cleanLon, regime: p.regime }];
    p.distanceKm = 0;
    if (center) {
      state.camX = lonToMercX(cleanLon);
      state.camY = latToMercY(cleanLat);
      state.zoom = Math.max(state.zoom, 3.2);
    }
    updateHUD();
  }
  try {
    const res = await fetch(`/api/front?lat=${cleanLat.toFixed(3)}&lon=${cleanLon.toFixed(3)}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const obs = data.point;
    if (obs) {
      p.elevationM = obs.elevationM;
      p.tempC = obs.tempC;
      p.feelsLikeC = obs.feelsLikeC;
      p.precipMm = obs.precipMm;
      p.rainMm = obs.rainMm;
      p.snowfallCm = obs.snowfallCm;
      p.cloudCoverPct = obs.cloudCoverPct;
      p.pressureHpa = obs.pressureHpa;
      p.wind10Kmh = obs.wind10Kmh;
      p.wind10DirDeg = obs.wind10DirDeg;
      p.wind80Kmh = obs.wind80Kmh;
      p.wind80DirDeg = obs.wind80DirDeg;
      p.regime = obs.regime;
      p.condition = obs.condition;
      p.verb = obs.verb;
      p.lastSampleLat = cleanLat;
      p.lastSampleLon = cleanLon;
      p.lastSampleMs = Date.now();
      if (data.nearestWater) p.nearestWater = data.nearestWater;
      const ns = data.nearestStation;
      const nw = data.nearestWater;
      if (ns && ns.distanceKm < 140) p.name = ns.distanceKm < 25 ? ns.name : `Near ${ns.name}`;
      else if (nw && nw.distanceKm < 450) p.name = `Over ${nw.name}`;
      else p.name = formatCoords(cleanLat, cleanLon);
      if (resetTrail) {
        p.trail = [{ lat: cleanLat, lon: cleanLon, regime: obs.regime }];
        announceRoomPulse();
      }
      updateHUD();
    }
  } catch {
    $('trailNote').textContent = 'Live weather sample paused — keeping current wind vector.';
  } finally {
    p.sampling = false;
  }
}

function jumpToQueue(kind) {
  if (!state.stations.length) return;
  const byId = new Map(state.stations.map((s) => [s.id, s]));
  if (kind === 'home') {
    const home = byId.get('el-segundo') || state.stations[0];
    setParcelFromStation(home, true);
    showToast(`Dropped into ${home.name} (${home.condition})`);
    return;
  }
  const mapKey = kind === 'rain' ? 'raining' : kind === 'snow' ? 'snowing' : kind === 'cloud' ? 'cloudy' : 'windiest';
  const ids = state.queues[mapKey] || [];
  if (!ids.length) {
    showToast(`No watchpoints currently reporting ${kind} — try clicking the radar!`);
    return;
  }
  const idx = state.queueIdx[kind] % ids.length;
  state.queueIdx[kind] = (idx + 1) % ids.length;
  const target = byId.get(ids[idx]);
  if (target) {
    setParcelFromStation(target, true);
    $('trailNote').textContent = `${idx + 1} of ${ids.length} active ${kind} fronts — click again for the next.`;
    showToast(`Riding ${target.condition.toLowerCase()} in ${target.name}`);
  }
}

// Optional opt-in co-riding presence via PointCast's /api/room WebSocket
let roomSocket = null;
let roomSid = null;
let roomWanted = false;
let roomKeep = null;
function closeRoom() {
  clearInterval(roomKeep);
  const old = roomSocket;
  roomSocket = null;
  old?.close();
}
function leaveRoom() {
  roomWanted = false;
  closeRoom();
  roomSid = null;
  const btn = $('togetherBtn');
  btn.textContent = 'Ride together';
  btn.setAttribute('aria-pressed', 'false');
}
function connectRoom() {
  if (!roomWanted || document.hidden || roomSocket) return;
  const btn = $('togetherBtn');
  btn.textContent = 'Connecting…';
  try {
    const url = new URL('/api/room', location.origin);
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    url.searchParams.set('url', '/front');
    url.searchParams.set('sid', roomSid);
    const ws = new WebSocket(url);
    roomSocket = ws;
    ws.onopen = () => {
      if (ws !== roomSocket) return;
      btn.textContent = 'Leave sky';
      btn.setAttribute('aria-pressed', 'true');
      showToast('Connected to live Front riders.');
      roomKeep = setInterval(() => { if (ws.readyState === 1) ws.send('{"type":"ping"}'); }, 17000);
      announceRoomPulse();
    };
    ws.onmessage = ({ data }) => {
      if (typeof data !== 'string' || data.length > 160000) return;
      let frame;
      try { frame = JSON.parse(data); } catch { return; }
      if (!Array.isArray(frame?.signals)) return;
      const now = Date.now();
      for (const sig of frame.signals.slice(-12)) {
        if (sig?.event !== 'front:drop' || sig.sid === roomSid.slice(0, 8)) continue;
        if (!Number.isSafeInteger(sig.at) || sig.at < now - 8000) continue;
        const lon = (sig.x / 10000) * 360 - 180;
        const lat = 80 - (sig.y / 10000) * 160;
        if (!state.pulses.some((p) => p.id === sig.id)) {
          state.pulses.push({ id: sig.id, lat, lon, born: performance.now() });
          if (state.pulses.length > 20) state.pulses.shift();
        }
      }
    };
    ws.onclose = () => { if (roomSocket === ws) closeRoom(); };
    ws.onerror = () => ws.close();
  } catch {
    leaveRoom();
    showToast('Shared sky unavailable. Riding solo.');
  }
}
function announceRoomPulse() {
  if (roomSocket?.readyState !== 1) return;
  const x = Math.round(((state.parcel.lon + 180) / 360) * 10000);
  const y = Math.round(((80 - Math.max(-80, Math.min(80, state.parcel.lat))) / 160) * 10000);
  try {
    roomSocket.send(JSON.stringify({ type: 'signal', event: 'front:drop', x, y, hue: 196 }));
  } catch { /* ignore */ }
}

// Draw map frame
let lastFrameMs = 0;
function drawMap(nowMs) {
  const dt = lastFrameMs ? Math.min(0.06, (nowMs - lastFrameMs) / 1000) : 0.016;
  lastFrameMs = nowMs;

  // Advance drifting parcel by real meteorological wind vector
  if (state.drifting) {
    const wind = activeWind();
    const step = advanceByWind(state.parcel.lat, state.parcel.lon, Math.max(4, wind.kmh), wind.dirFrom, dt * state.speedMult);
    state.parcel.lat = step.lat;
    state.parcel.lon = step.lon;
    state.parcel.distanceKm += step.distanceKm;

    const trail = state.parcel.trail;
    const prev = trail[trail.length - 1];
    if (!prev || haversineKm(prev.lat, prev.lon, step.lat, step.lon) > 8) {
      trail.push({ lat: step.lat, lon: step.lon, regime: state.parcel.regime });
      if (trail.length > 180) trail.shift();
    }
    if (state.followParcel) {
      state.camX = lonToMercX(step.lon);
      state.camY = latToMercY(step.lat);
    }
    const movedSinceSample = haversineKm(state.parcel.lastSampleLat, state.parcel.lastSampleLon, step.lat, step.lon);
    if (movedSinceSample > 55 && Date.now() - state.parcel.lastSampleMs > 9000) {
      samplePoint(step.lat, step.lon, false, false);
    }
    if (Math.floor(nowMs / 250) !== Math.floor((nowMs - dt * 1000) / 250)) {
      $('mDist').textContent = `${state.parcel.distanceKm.toFixed(1)} km`;
      $('parcelCoords').textContent = `${formatCoords(state.parcel.lat, state.parcel.lon)} · ${state.parcel.elevationM || 0} m · ${state.altitudeM} m wind`;
    }
  }

  // Advance radar playback
  if (state.radarPlaying && state.radar?.frames?.length > 1) {
    state.radarTimer += dt;
    if (state.radarTimer >= 0.75) {
      state.radarTimer = 0;
      state.radarFrameIdx = (state.radarFrameIdx + 1) % state.radar.frames.length;
      syncRadarUI();
    }
  }

  // Resize map canvas
  const rect = mapCanvas.getBoundingClientRect();
  if (rect.width >= 2 && rect.height >= 2) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (mapCanvas.width !== w || mapCanvas.height !== h) {
      mapCanvas.width = w;
      mapCanvas.height = h;
    }

    // Deep ocean background
    const bg = mapCtx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bg.addColorStop(0, '#0a2130');
    bg.addColorStop(1, '#040d15');
    mapCtx.fillStyle = bg;
    mapCtx.fillRect(0, 0, w, h);

    // Subtle lat/lon graticule
    mapCtx.strokeStyle = 'rgba(166, 208, 228, 0.07)';
    mapCtx.lineWidth = dpr;
    mapCtx.beginPath();
    for (let lon = -180; lon <= 180; lon += 30) {
      const [x1, y1] = project(lon, 80, w, h);
      const [, y2] = project(lon, -75, w, h);
      mapCtx.moveTo(x1, y1);
      mapCtx.lineTo(x1, y2);
    }
    for (let lat = -60; lat <= 75; lat += 15) {
      const [, y] = project(0, lat, w, h);
      mapCtx.moveTo(0, y);
      mapCtx.lineTo(w, y);
    }
    mapCtx.stroke();

    // Natural Earth 110m vector landmasses (render across -1, 0, +1 world wraps)
    const size = worldSizePx(w, h);
    mapCtx.fillStyle = '#0f2534';
    mapCtx.strokeStyle = 'rgba(116, 178, 204, 0.34)';
    mapCtx.lineWidth = Math.max(1, 0.9 * dpr);
    for (let wrap = -1; wrap <= 1; wrap++) {
      const offsetX = wrap * size;
      mapCtx.beginPath();
      for (let r = 0; r < LAND_RINGS.length; r++) {
        const ring = LAND_RINGS[r];
        for (let i = 0; i < ring.length; i += 2) {
          const mx = lonToMercX(ring[i]) - state.camX;
          const my = latToMercY(ring[i + 1]) - state.camY;
          const px = w / 2 + mx * size + offsetX;
          const py = h / 2 + my * size;
          if (i === 0) mapCtx.moveTo(px, py);
          else mapCtx.lineTo(px, py);
        }
        mapCtx.closePath();
      }
      mapCtx.fill();
      mapCtx.stroke();
    }

    // Real-time solar day/night shade
    const nowDate = new Date();
    const cols = 48;
    const rows = 24;
    const cellW = w / cols;
    const cellH = h / rows;
    for (let gy = 0; gy < rows; gy++) {
      const py = (gy + 0.5) * cellH;
      const lat = unproject(w * 0.5, py, w, h).lat;
      for (let gx = 0; gx < cols; gx++) {
        const px = (gx + 0.5) * cellW;
        const lon = unproject(px, py, w, h).lon;
        const elev = solarElevation(lat, lon, nowDate);
        if (elev < 0) {
          const dark = Math.min(0.26, (-elev / 18) * 0.26);
          mapCtx.fillStyle = `rgba(2, 7, 14, ${dark.toFixed(3)})`;
          mapCtx.fillRect(gx * cellW, gy * cellH, cellW + 1, cellH + 1);
        }
      }
    }

    // Live RainViewer precipitation radar tiles (exact Web Mercator alignment)
    if (state.radarEnabled && state.radar?.frames?.length) {
      const frame = state.radar.frames[state.radarFrameIdx] || state.radar.frames[state.radar.frames.length - 1];
      const tileZoom = Math.max(1, Math.min(5, Math.round(Math.log2(size / 256))));
      const n = 1 << tileZoom;
      const tilePx = size / n;
      const minX = Math.floor((state.camX - (w / 2) / size) * n) - 1;
      const maxX = Math.ceil((state.camX + (w / 2) / size) * n) + 1;
      const minY = Math.max(0, Math.floor((state.camY - (h / 2) / size) * n));
      const maxY = Math.min(n - 1, Math.ceil((state.camY + (h / 2) / size) * n));

      mapCtx.save();
      mapCtx.globalAlpha = 0.62;
      for (let ty = minY; ty <= maxY; ty++) {
        const py = h / 2 + (ty / n - state.camY) * size;
        for (let tx = minX; tx <= maxX; tx++) {
          const wrappedTx = ((tx % n) + n) % n;
          const px = w / 2 + (tx / n - state.camX) * size;
          const tile = getRadarTile(state.radar.host, frame.path, tileZoom, wrappedTx, ty);
          if (tile.loaded) {
            mapCtx.drawImage(tile.img, px, py, tilePx + 0.5, tilePx + 0.5);
          }
        }
      }
      mapCtx.restore();
    }

    // Animated wind streamlines
    if (!reducedMotion) {
      mapCtx.strokeStyle = 'rgba(196, 232, 248, 0.24)';
      mapCtx.lineWidth = Math.max(1, 1.15 * dpr);
      mapCtx.beginPath();
      for (const s of STREAMLINES) {
        const lon = mercXToLon(s.x);
        const lat = mercYToLat(s.y);
        const vec = sampleFieldWind(lon, lat);
        const [x0, y0] = project(lon, lat, w, h);
        const stepScale = 0.00028 * dt * 60;
        s.x = (s.x + vec.u * stepScale * 0.26 + 1) % 1;
        s.y = Math.max(0.08, Math.min(0.92, s.y + vec.v * stepScale * 0.26));
        s.age += dt * 45;
        if (s.age > s.maxAge) {
          s.x = Math.random();
          s.y = 0.12 + Math.random() * 0.76;
          s.age = 0;
          continue;
        }
        const [x1, y1] = project(mercXToLon(s.x), mercYToLat(s.y), w, h);
        if (Math.hypot(x1 - x0, y1 - y0) < 42 * dpr) {
          mapCtx.moveTo(x0, y0);
          mapCtx.lineTo(x1, y1);
        }
      }
      mapCtx.stroke();
    }

    // 36 live global watchpoint markers
    for (const st of state.stations) {
      const [px, py] = project(st.lon, st.lat, w, h);
      if (px < -30 || px > w + 30 || py < -30 || py > h + 30) continue;
      const color = REGIME_COLORS[st.regime] || REGIME_COLORS.clear;
      const active = st.regime === 'rain' || st.regime === 'snow' || st.regime === 'storm';

      if (active && !reducedMotion) {
        const pulse = (((nowMs * 0.0014 + st.lon * 0.1) % 1) + 1) % 1;
        mapCtx.strokeStyle = color;
        mapCtx.globalAlpha = (1 - pulse) * 0.55;
        mapCtx.lineWidth = 1.5 * dpr;
        mapCtx.beginPath();
        mapCtx.arc(px, py, (4 + pulse * 14) * dpr, 0, Math.PI * 2);
        mapCtx.stroke();
        mapCtx.globalAlpha = 1;
      }

      mapCtx.fillStyle = color;
      mapCtx.beginPath();
      mapCtx.arc(px, py, (active ? 4.4 : 3.1) * dpr, 0, Math.PI * 2);
      mapCtx.fill();

      if (state.zoom >= 2.2 || active || st.id === 'el-segundo') {
        mapCtx.font = `600 ${Math.round(11 * dpr)}px Ysabeau, system-ui, sans-serif`;
        mapCtx.fillStyle = 'rgba(235, 245, 250, 0.85)';
        mapCtx.fillText(st.name, px + 7 * dpr, py + 4 * dpr);
      }
    }

    // Optional co-rider ripples
    for (let i = state.pulses.length - 1; i >= 0; i--) {
      const rp = state.pulses[i];
      const age = (nowMs - rp.born) / 3600;
      if (age >= 1) { state.pulses.splice(i, 1); continue; }
      const [px, py] = project(rp.lon, rp.lat, w, h);
      mapCtx.strokeStyle = `rgba(86, 214, 255, ${(1 - age) * 0.8})`;
      mapCtx.lineWidth = 2 * dpr;
      mapCtx.beginPath();
      mapCtx.arc(px, py, (6 + age * 28) * dpr, 0, Math.PI * 2);
      mapCtx.stroke();
    }

    // Drifting parcel luminous trail
    const trail = state.parcel.trail;
    if (trail.length > 1) {
      mapCtx.lineCap = 'round';
      mapCtx.lineWidth = 2.6 * dpr;
      for (let i = 1; i < trail.length; i++) {
        const [x0, y0] = project(trail[i - 1].lon, trail[i - 1].lat, w, h);
        const [x1, y1] = project(trail[i].lon, trail[i].lat, w, h);
        if (Math.hypot(x1 - x0, y1 - y0) > 120 * dpr) continue;
        mapCtx.strokeStyle = REGIME_COLORS[trail[i].regime] || '#ffcf83';
        mapCtx.globalAlpha = 0.25 + (i / trail.length) * 0.72;
        mapCtx.beginPath();
        mapCtx.moveTo(x0, y0);
        mapCtx.lineTo(x1, y1);
        mapCtx.stroke();
      }
      mapCtx.globalAlpha = 1;
    }

    // Active drifting parcel beacon + heading vector
    const [bx, by] = project(state.parcel.lon, state.parcel.lat, w, h);
    const wind = activeWind();
    const hRad = ((wind.dirFrom + 180) % 360) * Math.PI / 180;
    const pColor = REGIME_COLORS[state.parcel.regime] || '#ffcf83';

    mapCtx.save();
    mapCtx.strokeStyle = pColor;
    mapCtx.lineWidth = 2.2 * dpr;
    mapCtx.beginPath();
    mapCtx.moveTo(bx, by);
    mapCtx.lineTo(bx + Math.sin(hRad) * 24 * dpr, by - Math.cos(hRad) * 24 * dpr);
    mapCtx.stroke();

    const halo = mapCtx.createRadialGradient(bx, by, 2 * dpr, bx, by, 18 * dpr);
    halo.addColorStop(0, pColor);
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    mapCtx.fillStyle = halo;
    mapCtx.beginPath();
    mapCtx.arc(bx, by, 18 * dpr, 0, Math.PI * 2);
    mapCtx.fill();

    mapCtx.fillStyle = '#ffffff';
    mapCtx.beginPath();
    mapCtx.arc(bx, by, 5.2 * dpr, 0, Math.PI * 2);
    mapCtx.fill();
    mapCtx.restore();
  }

  // Render live sky canvas
  const wind = activeWind();
  sky.render(nowMs, {
    lat: state.parcel.lat,
    lon: state.parcel.lon,
    cloudCoverPct: state.parcel.cloudCoverPct,
    rainMm: state.parcel.rainMm,
    snowfallCm: state.parcel.snowfallCm,
    windKmh: wind.kmh,
    windDirDeg: wind.dirFrom,
    regime: state.parcel.regime,
  }, reducedMotion);

  requestAnimationFrame(drawMap);
}

// Pointer drag & click-to-drop interaction on mapCanvas
let drag = null;
mapCanvas.addEventListener('pointerdown', (e) => {
  mapCanvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, camX: state.camX, camY: state.camY, moved: false };
});
mapCanvas.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.sx;
  const dy = e.clientY - drag.sy;
  if (Math.hypot(dx, dy) > 5) drag.moved = true;
  if (!drag.moved) return;
  state.followParcel = false;
  const rect = mapCanvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = worldSizePx(rect.width * dpr, rect.height * dpr) / dpr;
  state.camX = (drag.camX - dx / size + 10) % 1;
  state.camY = Math.max(0.06, Math.min(0.94, drag.camY - dy / size));
});
mapCanvas.addEventListener('pointerup', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const wasClick = !drag.moved;
  drag = null;
  if (!wasClick) return;

  const rect = mapCanvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const px = (e.clientX - rect.left) * dpr;
  const py = (e.clientY - rect.top) * dpr;
  const w = mapCanvas.width;
  const h = mapCanvas.height;

  // Check if user tapped close to one of the 36 live watchpoints
  let closest = null;
  let closestPx = 22 * dpr;
  for (const st of state.stations) {
    const [sx, sy] = project(st.lon, st.lat, w, h);
    const dist = Math.hypot(sx - px, sy - py);
    if (dist < closestPx) { closestPx = dist; closest = st; }
  }
  if (closest) {
    setParcelFromStation(closest, false);
    showToast(`Dropped into ${closest.name} (${closest.condition})`);
    return;
  }
  const { lat, lon } = unproject(px, py, w, h);
  samplePoint(lat, lon, true, false);
  showToast(`Dropped into ${formatCoords(lat, lon)}`);
});
mapCanvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const delta = e.deltaY > 0 ? -0.35 : 0.35;
  state.zoom = Math.max(1.1, Math.min(6.5, state.zoom + delta));
}, { passive: false });

// Keyboard support on map canvas
mapCanvas.addEventListener('keydown', (e) => {
  const step = 0.08 / Math.pow(2, state.zoom - 1);
  if (e.key === '+' || e.key === '=') state.zoom = Math.min(6.5, state.zoom + 0.5);
  else if (e.key === '-' || e.key === '_') state.zoom = Math.max(1.1, state.zoom - 0.5);
  else if (e.key === 'ArrowLeft') state.camX = (state.camX - step + 1) % 1;
  else if (e.key === 'ArrowRight') state.camX = (state.camX + step + 1) % 1;
  else if (e.key === 'ArrowUp') state.camY = Math.max(0.06, state.camY - step);
  else if (e.key === 'ArrowDown') state.camY = Math.min(0.94, state.camY + step);
  else if (e.key === ' ') { e.preventDefault(); $('driftToggle').click(); }
});

// UI wiring
function setView(mode) {
  document.body.dataset.view = mode;
  document.querySelectorAll('[data-set-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setView === mode)));
  $('skyExpand').textContent = mode === 'sky' ? 'Back to map ↙' : 'Look up ↗';
}
document.querySelectorAll('[data-set-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.setView)));
$('skyExpand').addEventListener('click', () => setView(document.body.dataset.view === 'sky' ? 'map' : 'sky'));

document.querySelectorAll('[data-follow]').forEach((b) => b.addEventListener('click', () => jumpToQueue(b.dataset.follow)));

$('zoomIn').addEventListener('click', () => { state.zoom = Math.min(6.5, state.zoom + 0.65); });
$('zoomOut').addEventListener('click', () => { state.zoom = Math.max(1.1, state.zoom - 0.65); });
$('centerParcel').addEventListener('click', () => {
  state.camX = lonToMercX(state.parcel.lon);
  state.camY = latToMercY(state.parcel.lat);
  state.zoom = Math.max(state.zoom, 3.2);
  state.followParcel = true;
  showToast('Following your moving weather parcel.');
});
$('resetWorld').addEventListener('click', () => {
  state.followParcel = false;
  state.camX = 0.5;
  state.camY = 0.44;
  state.zoom = 1.25;
});

$('driftToggle').addEventListener('click', () => {
  state.drifting = !state.drifting;
  $('driftToggle').textContent = state.drifting ? 'Pause drift' : 'Resume drift';
  $('driftToggle').setAttribute('aria-pressed', String(state.drifting));
});

document.querySelectorAll('[data-speed]').forEach((b) => b.addEventListener('click', () => {
  state.speedMult = Number(b.dataset.speed);
  document.querySelectorAll('[data-speed]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));

document.querySelectorAll('[data-alt]').forEach((b) => b.addEventListener('click', () => {
  state.altitudeM = Number(b.dataset.alt);
  document.querySelectorAll('[data-alt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  updateHUD();
  const w = activeWind();
  showToast(`Altitude ${state.altitudeM} m — ${Math.round(w.kmh)} km/h toward ${compassLabel((w.dirFrom + 180) % 360)}`);
}));

$('radarToggle').addEventListener('click', () => {
  state.radarEnabled = !state.radarEnabled;
  $('radarToggle').textContent = state.radarEnabled ? 'Radar on' : 'Radar off';
  $('radarToggle').setAttribute('aria-pressed', String(state.radarEnabled));
  $('radarBar').hidden = !state.radarEnabled || !state.radar?.frames?.length;
});

function syncRadarUI() {
  if (!state.radar?.frames?.length) return;
  const scrub = $('radarScrub');
  scrub.max = String(state.radar.frames.length - 1);
  scrub.value = String(state.radarFrameIdx);
  const f = state.radar.frames[state.radarFrameIdx];
  const minsAgo = Math.round((Date.now() - f.time * 1000) / 60000);
  $('radarTime').textContent = minsAgo <= 2 ? 'LIVE' : minsAgo < 0 ? `+${Math.abs(minsAgo)}m` : `-${minsAgo}m`;
}
$('radarPlay').addEventListener('click', () => {
  state.radarPlaying = !state.radarPlaying;
  $('radarPlay').textContent = state.radarPlaying ? '❚❚ Radar' : '▶ Radar';
});
$('radarScrub').addEventListener('input', (e) => {
  state.radarPlaying = false;
  $('radarPlay').textContent = '▶ Radar';
  state.radarFrameIdx = Number(e.target.value);
  syncRadarUI();
});

$('soundToggle').addEventListener('click', () => {
  const on = sound.toggle();
  $('soundToggle').textContent = on ? 'Sound on' : 'Sound off';
  $('soundToggle').setAttribute('aria-pressed', String(on));
  if (on) updateHUD();
});

$('geoBtn').addEventListener('click', () => {
  if (!navigator.geolocation) { showToast('Location is unavailable in this browser.'); return; }
  showToast('Finding your local sky…');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      samplePoint(pos.coords.latitude, pos.coords.longitude, true, true);
      showToast('Dropped into your local sky.');
    },
    () => showToast('Location permission declined — click any spot on the map instead.'),
    { timeout: 8000 },
  );
});

$('shareBtn').addEventListener('click', async () => {
  const hash = `#at=${state.parcel.lat.toFixed(2)},${state.parcel.lon.toFixed(2)}&alt=${state.altitudeM}&view=${document.body.dataset.view}`;
  const shareUrl = `${location.origin}/front/${hash}`;
  history.replaceState(null, '', hash);
  try {
    if (navigator.share) await navigator.share({ title: `Front · ${state.parcel.name}`, text: `${state.parcel.condition} — ride this live weather parcel on PointCast.`, url: shareUrl });
    else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareUrl); showToast('Drift link copied.'); }
    else showToast(shareUrl);
  } catch { /* user cancelled share sheet */ }
});

$('togetherBtn').addEventListener('click', () => {
  if (roomWanted) { leaveRoom(); showToast('Riding solo.'); return; }
  const dlg = $('joinDialog');
  dlg.returnValue = 'cancel';
  dlg.showModal();
});
$('joinDialog').addEventListener('close', () => {
  if ($('joinDialog').returnValue !== 'join') return;
  roomSid = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2);
  roomWanted = true;
  connectRoom();
});

$('aboutBtn').addEventListener('click', () => {
  const open = $('aboutModal').hidden;
  $('aboutModal').hidden = !open;
  $('aboutBtn').setAttribute('aria-expanded', String(open));
});
$('closeAbout').addEventListener('click', () => {
  $('aboutModal').hidden = true;
  $('aboutBtn').setAttribute('aria-expanded', 'false');
});

function parseHash() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return null;
  const params = new URLSearchParams(raw);
  const at = params.get('at');
  const alt = Number(params.get('alt'));
  const view = params.get('view');
  if (view && ['map', 'split', 'sky'].includes(view)) setView(view);
  if (alt === 10 || alt === 80) {
    state.altitudeM = alt;
    document.querySelectorAll('[data-alt]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.alt) === alt)));
  }
  if (at) {
    const [la, lo] = at.split(',').map(Number);
    if (Number.isFinite(la) && Number.isFinite(lo)) return { lat: la, lon: lo };
  }
  return null;
}

async function boot() {
  const hashTarget = parseHash();
  requestAnimationFrame(drawMap);

  try {
    const res = await fetch('/api/front');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    state.stations = data.stations || [];
    state.queues = data.queues || state.queues;
    state.radar = data.radar || null;

    const c = state.queues.counts || {};
    $('globalPulse').textContent = `Live now · ${c.raining || 0} raining · ${c.snowing || 0} snowing · ${c.cloudy || 0} cloudy`;
    $('countRain').textContent = String(c.raining || 0);
    $('countSnow').textContent = String(c.snowing || 0);
    $('countCloud').textContent = String(c.cloudy || 0);

    if (state.radar?.frames?.length) {
      state.radarFrameIdx = state.radar.frames.length - 1;
      $('radarBar').hidden = !state.radarEnabled;
      syncRadarUI();
    }

    if (hashTarget) {
      await samplePoint(hashTarget.lat, hashTarget.lon, true, true);
    } else if (state.queues.raining?.length) {
      // Drop straight into active live rain or El Segundo!
      const start = state.stations.find((s) => s.id === state.queues.raining[0]) || state.stations[0];
      setParcelFromStation(start, true);
      state.zoom = 2.6;
      $('trailNote').textContent = `Dropped into active rain in ${start.name}. Click Follow Snow, El Segundo, or anywhere on the map.`;
    } else if (state.stations.length) {
      setParcelFromStation(state.stations[0], true);
    }
  } catch {
    $('globalPulse').textContent = 'Live weather temporarily offline';
    $('parcelCondition').textContent = 'Weather feed unavailable — retry in a moment.';
  }
}

// Expose state hook for automated verification
window.__front = { state, jumpToQueue, samplePoint, setView };
boot();
