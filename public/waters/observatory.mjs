import { formatCoords, compassLabel } from '/shared/world-land.mjs';

const dataEl = document.getElementById('watersCatalogJson');
const CATALOG = dataEl ? JSON.parse(dataEl.textContent || '[]') : [];
const BY_SLUG = new Map(CATALOG.map((w) => [w.slug, w]));

let current = null;
let liveMap = window.__watersLive?.live || {};

// Synthesized WebAudio water soundscape tailored to each water kind + live conditions
let audioCtx = null;
let audioGain = null;
let audioOn = false;
let waveLfo = null;
let filterNode = null;

function ensureAudio() {
  if (audioCtx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audioCtx = new AC();
  audioGain = audioCtx.createGain();
  audioGain.gain.value = 0.0001;
  audioGain.connect(audioCtx.destination);

  const len = audioCtx.sampleRate * 4;
  const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      d[i] = last * 1.9 + white * 0.04;
    }
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  filterNode = audioCtx.createBiquadFilter();
  filterNode.type = 'lowpass';
  filterNode.frequency.value = 500;

  const modGain = audioCtx.createGain();
  modGain.gain.value = 0.55;
  waveLfo = audioCtx.createOscillator();
  waveLfo.type = 'sine';
  waveLfo.frequency.value = 0.12;
  const lfoDepth = audioCtx.createGain();
  lfoDepth.gain.value = 0.25;
  waveLfo.connect(lfoDepth);
  lfoDepth.connect(modGain.gain);
  waveLfo.start();

  src.connect(filterNode);
  filterNode.connect(modGain);
  modGain.connect(audioGain);
  src.start();
}

function tuneAudioForBody(body, live) {
  if (!audioCtx || !audioOn || !body) return;
  const now = audioCtx.currentTime;
  if (body.kind === 'river') {
    const flow = live?.river?.dischargeM3s || 50;
    filterNode.frequency.setTargetAtTime(Math.min(1800, 420 + Math.log10(flow + 1) * 280), now, 0.5);
    waveLfo.frequency.setTargetAtTime(0.45, now, 0.5);
  } else if (body.kind === 'ice') {
    filterNode.frequency.setTargetAtTime(240, now, 0.6);
    waveLfo.frequency.setTargetAtTime(0.06, now, 0.6);
  } else if (body.kind === 'lake' || body.kind === 'wetland') {
    filterNode.frequency.setTargetAtTime(380, now, 0.5);
    waveLfo.frequency.setTargetAtTime(0.22, now, 0.5);
  } else {
    const period = Math.max(4, Math.min(20, live?.marine?.wavePeriodS || 10));
    filterNode.frequency.setTargetAtTime(520 + (live?.marine?.waveHeightM || 1) * 140, now, 0.5);
    waveLfo.frequency.setTargetAtTime(1 / period, now, 0.5);
  }
}

document.getElementById('obsSoundBtn')?.addEventListener('click', (e) => {
  const btn = e.currentTarget;
  audioOn = !audioOn;
  if (audioOn) {
    ensureAudio();
    if (audioCtx?.state === 'suspended') audioCtx.resume();
    if (audioGain && audioCtx) audioGain.gain.setTargetAtTime(0.42, audioCtx.currentTime, 0.35);
    tuneAudioForBody(current, liveMap[current?.slug]);
  } else if (audioGain && audioCtx) {
    audioGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
  }
  btn.textContent = audioOn ? 'Mute water sound' : 'Listen to this water';
  btn.setAttribute('aria-pressed', String(audioOn));
});

function drawBathymetry(body) {
  const svg = document.getElementById('obsBathymetry');
  if (!svg || !body) return;
  const maxD = Math.max(20, body.maxDepthM || 10);
  const scaleMax = maxD <= 60 ? 60 : maxD <= 650 ? 700 : maxD <= 2000 ? 2000 : maxD <= 5500 ? 5500 : 11200;
  const yOf = (m) => 38 + (Math.min(m, scaleMax) / scaleMax) * 204;
  const meanY = yOf(body.meanDepthM || maxD * 0.45);
  const maxY = yOf(maxD);

  const zones = [
    { m: 0, label: 'Surface (0 m)' },
    { m: 200, label: 'Sunlight limit (200 m)' },
    { m: 1000, label: 'Midnight zone (1,000 m)' },
    { m: 4000, label: 'Abyssal plain (4,000 m)' },
    { m: 6000, label: 'Hadal trench (6,000 m)' },
    { m: 8849, label: 'Mt. Everest inverted (8,849 m)' },
  ].filter((z) => z.m > 0 && z.m < scaleMax);

  const zoneLines = zones.map((z) => {
    const y = yOf(z.m).toFixed(1);
    return `<line x1="20" y1="${y}" x2="540" y2="${y}" stroke="rgba(119,212,230,0.22)" stroke-dasharray="4 4"/>
            <text x="534" y="${(Number(y) - 4).toFixed(1)}" text-anchor="end" fill="#8fb8cc" font-size="10.5" font-family="monospace">${z.label}</text>`;
  }).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="bSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1c89aa"/>
        <stop offset="35%" stop-color="#0a3a54"/>
        <stop offset="100%" stop-color="#030b14"/>
      </linearGradient>
    </defs>
    <rect x="0" y="38" width="560" height="222" fill="url(#bSea)"/>
    <path d="M 0 38 Q 140 32 280 38 T 560 38 L 560 260 L 0 260 Z" fill="rgba(119,212,230,0.08)"/>
    <path d="M 0 38 L 46 38 Q 140 ${meanY.toFixed(1)} 255 ${maxY.toFixed(1)} Q 355 ${maxY.toFixed(1)} 475 ${meanY.toFixed(1)} L 530 38 L 560 38 L 560 260 L 0 260 Z" fill="#132631" stroke="#4f8398" stroke-width="2"/>
    ${zoneLines}
    <line x1="20" y1="${meanY.toFixed(1)}" x2="290" y2="${meanY.toFixed(1)}" stroke="#ffcf83" stroke-dasharray="3 3"/>
    <text x="26" y="${(meanY - 5).toFixed(1)}" fill="#ffcf83" font-size="11" font-family="monospace">Mean depth · ${body.meanDepthM.toLocaleString()} m</text>
    <circle cx="305" cy="${maxY.toFixed(1)}" r="5" fill="#77d4e6"/>
    <text x="316" y="${Math.min(252, maxY + 4).toFixed(1)}" fill="#ffffff" font-size="12" font-weight="600" font-family="monospace">Max · ${body.maxDepthM.toLocaleString()} m</text>
    <text x="20" y="24" fill="#cde6f0" font-size="11.5" font-family="monospace">BATHYMETRY PROFILE · SCALE 0 – ${scaleMax.toLocaleString()} m</text>
  `;
}

function renderBody(slug, pushUrl = true) {
  const body = BY_SLUG.get(slug) || CATALOG[0];
  if (!body) return;
  current = body;
  if (pushUrl) {
    const nextUrl = `/waters/explore/?body=${encodeURIComponent(body.slug)}`;
    history.replaceState(null, '', nextUrl);
  }
  document.title = `${body.name} · Observatory · PointCast Waters`;

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('obsKicker', `${body.scale.toUpperCase()} · ${body.kind.replace('-', ' & ').toUpperCase()} · ${body.distanceFromElSegundoKm.toLocaleString()} KM FROM EL SEGUNDO`);
  set('obsTitle', body.name);
  set('obsRegion', `${body.region} · ${formatCoords(body.lat, body.lon)} · Surface elevation ${body.elevationM} m`);
  set('obsStory', body.story);
  set('obsHuman', body.humanNote);
  set('obsSource', body.sourceNote);
  set('obsDepth', `${body.maxDepthM.toLocaleString()} m max / ${body.meanDepthM.toLocaleString()} m mean`);
  set('obsArea', body.areaKm2 ? `${body.areaKm2.toLocaleString()} km²` : '—');
  set('obsSalinity', body.salinityLabel);
  set('obsLength', body.lengthKm ? `${body.lengthKm.toLocaleString()} km` : 'Basin / marine');

  const frontLink = document.getElementById('obsRideFront');
  if (frontLink) frontLink.href = `/front/#at=${body.lat.toFixed(2)},${body.lon.toFixed(2)}`;

  // Species tags
  const spList = document.getElementById('obsSpecies');
  if (spList) {
    spList.replaceChildren(...(body.species || []).map((name) => {
      const li = document.createElement('li');
      li.textContent = name;
      return li;
    }));
  }

  // Hydrologic flow chain
  const chainEl = document.getElementById('obsChain');
  if (chainEl) {
    const nodes = [];
    for (const u of body.upstream || []) {
      const target = BY_SLUG.get(u);
      if (target) nodes.push({ slug: target.slug, label: target.name, role: 'up' });
    }
    nodes.push({ slug: body.slug, label: body.name, role: 'here' });
    for (const d of body.downstream || []) {
      const target = BY_SLUG.get(d);
      if (target) nodes.push({ slug: target.slug, label: target.name, role: 'down' });
    }
    chainEl.replaceChildren();
    nodes.forEach((n, idx) => {
      if (idx > 0) {
        const arrow = document.createElement('span');
        arrow.textContent = '→';
        arrow.setAttribute('aria-hidden', 'true');
        chainEl.appendChild(arrow);
      }
      if (n.role === 'here') {
        const span = document.createElement('span');
        span.className = 'w-chain-node w-chain-node--here';
        span.textContent = n.label;
        chainEl.appendChild(span);
      } else {
        const a = document.createElement('a');
        a.className = 'w-chain-node';
        a.href = `/waters/explore/?body=${encodeURIComponent(n.slug)}`;
        a.textContent = n.label;
        a.addEventListener('click', (ev) => { ev.preventDefault(); renderBody(n.slug, true); });
        chainEl.appendChild(a);
      }
    });
  }

  // Highlight sidebar item
  document.querySelectorAll('#obsList button').forEach((btn) => {
    btn.setAttribute('aria-current', btn.dataset.slug === body.slug ? 'true' : 'false');
  });

  drawBathymetry(body);
  renderLiveTelemetry(body);
  tuneAudioForBody(body, liveMap[body.slug]);
}

function renderLiveTelemetry(body) {
  const grid = document.getElementById('obsTelemetry');
  if (!grid || !body) return;
  const rec = liveMap[body.slug];
  const cards = [];

  if (rec?.weather) {
    const tF = rec.weather.tempC != null ? `${Math.round(rec.weather.tempC * 9 / 5 + 32)}°F` : '';
    cards.push({
      label: 'Live Sky & Air',
      val: rec.weather.tempC != null ? `${rec.weather.tempC.toFixed(1)}°C / ${tF}` : '—',
      sub: `${rec.weather.condition} · ${rec.weather.cloudCoverPct ?? 0}% clouds`,
    });
    cards.push({
      label: 'Surface Wind',
      val: rec.weather.windKmh != null ? `${Math.round(rec.weather.windKmh)} km/h` : '—',
      sub: rec.weather.windDirDeg != null ? `From ${compassLabel(rec.weather.windDirDeg)} (${rec.weather.windDirDeg}°)` : '—',
    });
  }
  if (rec?.marine) {
    cards.push({
      label: rec.marine.observedByBuoy ? 'NOAA Buoy 46221 Swell' : 'Marine Wave Swell',
      val: rec.marine.waveHeightM != null ? `${rec.marine.waveHeightM.toFixed(2)} m` : '—',
      sub: rec.marine.wavePeriodS != null ? `Period ${rec.marine.wavePeriodS} s${rec.marine.waveDirectionDeg != null ? ' · ' + compassLabel(rec.marine.waveDirectionDeg) : ''}` : 'Marine forecast',
    });
    cards.push({
      label: 'Water Temperature',
      val: rec.marine.seaTempC != null ? `${rec.marine.seaTempC.toFixed(1)}°C` : '—',
      sub: rec.marine.seaTempC != null ? `${Math.round(rec.marine.seaTempC * 9 / 5 + 32)}°F${rec.marine.currentVelocityMs != null ? ' · Current ' + rec.marine.currentVelocityMs.toFixed(2) + ' m/s' : ''}` : '—',
    });
  }
  if (rec?.river) {
    cards.push({
      label: 'Live River Discharge',
      val: rec.river.dischargeM3s != null ? `${Math.round(rec.river.dischargeM3s).toLocaleString()} m³/s` : '—',
      sub: rec.river.ratioToMean != null ? `${Math.round(rec.river.ratioToMean * 100)}% of seasonal mean (GloFAS)` : 'Open-Meteo GloFAS',
    });
  }
  if (!cards.length) {
    cards.push({ label: 'Live Telemetry', val: 'Loading…', sub: 'Connecting to /api/waters' });
  }

  grid.replaceChildren(...cards.map((c) => {
    const div = document.createElement('div');
    div.className = 'w-tel-box';
    const sp = document.createElement('span'); sp.textContent = c.label;
    const st = document.createElement('strong'); st.textContent = c.val;
    const sm = document.createElement('small'); sm.textContent = c.sub;
    div.append(sp, st, sm);
    return div;
  }));
}

// Sidebar search & click wiring
document.querySelectorAll('#obsList button').forEach((btn) => {
  btn.addEventListener('click', () => renderBody(btn.dataset.slug, true));
});
document.getElementById('obsFilter')?.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#obsList li').forEach((li) => {
    li.hidden = !!q && !li.textContent.toLowerCase().includes(q);
  });
});

window.addEventListener('waters:live', (e) => {
  liveMap = e.detail?.live || {};
  if (current) {
    renderLiveTelemetry(current);
    tuneAudioForBody(current, liveMap[current.slug]);
  }
});

const params = new URLSearchParams(location.search);
const initialSlug = params.get('body') || location.hash.replace(/^#/, '') || 'santa-monica-bay';
renderBody(initialSlug, false);
