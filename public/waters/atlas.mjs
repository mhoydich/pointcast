import { LAND_RINGS, latToMercY, lonToMercX, formatCoords } from '/shared/world-land.mjs';

const KIND_COLORS = {
  ocean: '#38bdf8',
  'sea-bay': '#2dd4bf',
  river: '#60a5fa',
  lake: '#818cf8',
  wetland: '#4ade80',
  strait: '#f59e0b',
  ice: '#e2f3ff',
};

const VIEW_PRESETS = {
  all: { lon: -40, lat: 20, zoom: 1.18 },
  global: { lon: -20, lat: 14, zoom: 1.18 },
  continental: { lon: -96, lat: 39, zoom: 2.75 },
  regional: { lon: -119.5, lat: 38.5, zoom: 4.9 },
  local: { lon: -118.42, lat: 33.85, zoom: 8.6 },
};

const dataEl = document.getElementById('watersCatalogJson');
const CATALOG = dataEl ? JSON.parse(dataEl.textContent || '[]') : [];
const canvas = document.getElementById('watersMapCanvas');
const ctx = canvas?.getContext('2d');

const state = {
  scale: 'all',
  kind: 'all',
  liveFilter: 'all',
  query: '',
  sort: 'distance',
  selected: CATALOG[0] || null,
  camX: lonToMercX(-40),
  camY: latToMercY(20),
  zoom: 1.18,
  live: window.__watersLive?.live || {},
};

function setCameraForScale(scaleKey) {
  const preset = VIEW_PRESETS[scaleKey] || VIEW_PRESETS.all;
  state.camX = lonToMercX(preset.lon);
  state.camY = latToMercY(preset.lat);
  state.zoom = preset.zoom;
}

function project(lon, lat, w, h) {
  const size = Math.max(w, h) * 0.56 * Math.pow(2, state.zoom - 1);
  let dx = lonToMercX(lon) - state.camX;
  if (dx > 0.5) dx -= 1;
  if (dx < -0.5) dx += 1;
  const dy = latToMercY(lat) - state.camY;
  return [w / 2 + dx * size, h / 2 + dy * size];
}

function liveSummaryText(body) {
  const rec = state.live[body.slug];
  if (!rec) return 'Loading live telemetry…';
  const parts = [];
  if (rec.marine?.waveHeightM != null) parts.push(`Wave ${rec.marine.waveHeightM.toFixed(1)} m`);
  if (rec.marine?.seaTempC != null) parts.push(`Sea ${rec.marine.seaTempC.toFixed(1)}°C`);
  if (rec.river?.dischargeM3s != null) parts.push(`Flow ${Math.round(rec.river.dischargeM3s).toLocaleString()} m³/s`);
  if (rec.weather) parts.push(`${rec.weather.condition} · ${rec.weather.tempC?.toFixed(0) ?? '—'}°C`);
  return parts.length ? parts.join(' · ') : 'Reference atlas data';
}

function updateSelectedCard() {
  const b = state.selected;
  if (!b) return;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('mapCardKicker', `${b.scale.toUpperCase()} · ${b.kind.replace('-', ' & ').toUpperCase()} · ${formatCoords(b.lat, b.lon)}`);
  set('mapCardTitle', b.name);
  set('mapCardLive', liveSummaryText(b));
  const obsLink = document.getElementById('mapCardExplore');
  const frontLink = document.getElementById('mapCardFront');
  if (obsLink) obsLink.href = `/waters/explore/?body=${encodeURIComponent(b.slug)}`;
  if (frontLink) frontLink.href = `/front/#at=${b.lat.toFixed(2)},${b.lon.toFixed(2)}`;
}

function drawMap() {
  if (!canvas || !ctx) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(rect.width * dpr);
  const h = Math.round(rect.height * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  grad.addColorStop(0, '#0c293b');
  grad.addColorStop(1, '#04111a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Graticule
  ctx.strokeStyle = 'rgba(130, 195, 220, 0.08)';
  ctx.lineWidth = dpr;
  ctx.beginPath();
  for (let lon = -180; lon <= 180; lon += 30) {
    const [x] = project(lon, 0, w, h);
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let lat = -60; lat <= 75; lat += 15) {
    const [, y] = project(0, lat, w, h);
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  // Natural Earth 110m landmasses
  const size = Math.max(w, h) * 0.56 * Math.pow(2, state.zoom - 1);
  ctx.fillStyle = '#142f3e';
  ctx.strokeStyle = 'rgba(124, 192, 214, 0.36)';
  ctx.lineWidth = Math.max(1, 0.9 * dpr);
  for (let wrap = -1; wrap <= 1; wrap++) {
    const offsetX = wrap * size;
    ctx.beginPath();
    for (let r = 0; r < LAND_RINGS.length; r++) {
      const ring = LAND_RINGS[r];
      for (let i = 0; i < ring.length; i += 2) {
        const px = w / 2 + (lonToMercX(ring[i]) - state.camX) * size + offsetX;
        const py = h / 2 + (latToMercY(ring[i + 1]) - state.camY) * size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();
  }

  // Draw hydrologic flow links between bodies on the map
  ctx.strokeStyle = 'rgba(119, 212, 230, 0.2)';
  ctx.lineWidth = 1.2 * dpr;
  ctx.setLineDash([4 * dpr, 4 * dpr]);
  const bySlug = new Map(CATALOG.map((b) => [b.slug, b]));
  for (const b of CATALOG) {
    const [x1, y1] = project(b.lon, b.lat, w, h);
    for (const dn of b.downstream || []) {
      const target = bySlug.get(dn);
      if (!target) continue;
      const [x2, y2] = project(target.lon, target.lat, w, h);
      if (Math.hypot(x2 - x1, y2 - y1) < w * 0.55) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }
  }
  ctx.setLineDash([]);

  // Plot all 40 bodies of water
  const filteredSlugs = new Set(getFilteredBodies().map((b) => b.slug));
  for (const b of CATALOG) {
    const [px, py] = project(b.lon, b.lat, w, h);
    if (px < -24 || px > w + 24 || py < -24 || py > h + 24) continue;
    const isMatch = filteredSlugs.has(b.slug);
    const isSel = state.selected?.slug === b.slug;
    const rec = state.live[b.slug];
    const precip = rec?.weather?.regime === 'rain' || rec?.weather?.regime === 'snow' || rec?.weather?.regime === 'storm';
    const color = KIND_COLORS[b.kind] || '#38bdf8';

    ctx.globalAlpha = isMatch ? 1 : 0.22;
    if (precip) {
      ctx.strokeStyle = '#77d4e6';
      ctx.lineWidth = 1.6 * dpr;
      ctx.beginPath();
      ctx.arc(px, py, 9 * dpr, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (isSel) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2 * dpr;
      ctx.beginPath();
      ctx.arc(px, py, 11 * dpr, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px, py, (isSel ? 6 : 4.6) * dpr, 0, Math.PI * 2);
    ctx.fill();

    if (isSel || state.zoom >= 3.5 || b.scale === 'global') {
      ctx.font = `600 ${Math.round(11 * dpr)}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = isSel ? '#ffffff' : 'rgba(232, 244, 250, 0.85)';
      ctx.fillText(b.name.split(' & ')[0], px + 8 * dpr, py + 4 * dpr);
    }
  }
  ctx.globalAlpha = 1;
}

function getFilteredBodies() {
  const q = state.query.trim().toLowerCase();
  const list = CATALOG.filter((b) => {
    if (state.scale !== 'all' && b.scale !== state.scale) return false;
    if (state.kind !== 'all' && b.kind !== state.kind) return false;
    if (state.liveFilter === 'precip') {
      const reg = state.live[b.slug]?.weather?.regime;
      if (reg !== 'rain' && reg !== 'snow' && reg !== 'storm') return false;
    } else if (state.liveFilter === 'waves') {
      if (state.live[b.slug]?.marine?.waveHeightM == null) return false;
    } else if (state.liveFilter === 'flow') {
      if (state.live[b.slug]?.river?.dischargeM3s == null) return false;
    }
    if (q) {
      const hay = `${b.name} ${b.region} ${b.kind} ${b.scale} ${b.story}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return list.sort((a, b) => {
    if (state.sort === 'depth') return (b.maxDepthM || 0) - (a.maxDepthM || 0);
    if (state.sort === 'area') return (b.areaKm2 || 0) - (a.areaKm2 || 0);
    if (state.sort === 'temp') {
      const ta = state.live[a.slug]?.marine?.seaTempC ?? state.live[a.slug]?.weather?.tempC ?? -999;
      const tb = state.live[b.slug]?.marine?.seaTempC ?? state.live[b.slug]?.weather?.tempC ?? -999;
      return tb - ta;
    }
    return (a.distanceFromElSegundoKm || 0) - (b.distanceFromElSegundoKm || 0);
  });
}

function renderDirectory() {
  const grid = document.getElementById('watersGrid');
  const countEl = document.getElementById('watersCount');
  if (!grid) return;
  const rows = getFilteredBodies();
  if (countEl) countEl.textContent = `${rows.length} of ${CATALOG.length} bodies of water`;

  const bySlugCards = new Map([...grid.querySelectorAll('.w-card')].map((el) => [el.dataset.slug, el]));
  const visibleSet = new Set(rows.map((r) => r.slug));

  for (const [slug, el] of bySlugCards) {
    el.hidden = !visibleSet.has(slug);
    const liveEl = el.querySelector('[data-live-summary]');
    const body = CATALOG.find((x) => x.slug === slug);
    if (liveEl && body) liveEl.textContent = liveSummaryText(body);
  }
  for (const r of rows) {
    const el = bySlugCards.get(r.slug);
    if (el) grid.appendChild(el);
  }
}

// Hydrate Home Waters Hero Buoy card
function hydrateHeroBuoy(data) {
  const smb = data?.live?.['santa-monica-bay'];
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  if (smb?.marine) {
    const ft = smb.marine.waveHeightM != null ? `${(smb.marine.waveHeightM * 3.28084).toFixed(1)} ft` : '—';
    set('heroBuoyHeight', ft);
    set('heroBuoyPeriod', smb.marine.wavePeriodS != null ? `${smb.marine.wavePeriodS} s` : '—');
    set('heroBuoyTemp', smb.marine.seaTempC != null ? `${Math.round(smb.marine.seaTempC * 9 / 5 + 32)}°F` : '—');
  }
  if (smb?.weather) {
    set('heroBuoySky', `${smb.weather.condition} · ${Math.round(smb.weather.windKmh ?? 0)} km/h wind`);
  }
}

// Interactions
document.querySelectorAll('[data-scale-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.scaleBtn;
    state.scale = state.scale === next && next !== 'all' ? 'all' : next;
    document.querySelectorAll('[data-scale-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scaleBtn === state.scale)));
    setCameraForScale(state.scale);
    const first = getFilteredBodies()[0];
    if (first) state.selected = first;
    updateSelectedCard();
    renderDirectory();
    drawMap();
  });
});

document.querySelectorAll('[data-kind-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.kind = btn.dataset.kindBtn;
    document.querySelectorAll('[data-kind-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderDirectory();
    drawMap();
  });
});

document.querySelectorAll('[data-live-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.liveFilter = state.liveFilter === btn.dataset.liveBtn ? 'all' : btn.dataset.liveBtn;
    document.querySelectorAll('[data-live-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.liveBtn === state.liveFilter)));
    renderDirectory();
    drawMap();
  });
});

document.getElementById('watersSearch')?.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderDirectory();
  drawMap();
});
document.getElementById('watersSort')?.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderDirectory();
});

canvas?.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const px = (e.clientX - rect.left) * dpr;
  const py = (e.clientY - rect.top) * dpr;
  let best = null;
  let bestD = 26 * dpr;
  for (const b of CATALOG) {
    const [bx, by] = project(b.lon, b.lat, canvas.width, canvas.height);
    const d = Math.hypot(bx - px, by - py);
    if (d < bestD) { bestD = d; best = b; }
  }
  if (best) {
    state.selected = best;
    updateSelectedCard();
    drawMap();
  }
});

window.addEventListener('resize', drawMap);
window.addEventListener('waters:live', (e) => {
  state.live = e.detail?.live || {};
  hydrateHeroBuoy(e.detail);
  updateSelectedCard();
  renderDirectory();
  drawMap();
});

if (window.__watersLive) {
  state.live = window.__watersLive.live || {};
  hydrateHeroBuoy(window.__watersLive);
}
updateSelectedCard();
renderDirectory();
drawMap();
