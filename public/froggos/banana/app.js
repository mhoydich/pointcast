// Froggos × Nano Banana 3 Studio
// Step-by-step pinpoint & mask editing, 3D scene layer splitting, native RGBA cutouts, and live editable layered SVGs.

const KEY_STORAGE = 'froggos_gemini_api_key';

const state = {
  mode: 'pin_edit', // pin_edit | layer_split | isolate | svg_layering
  sourceTab: 'vinyl', // vinyl | museum | froggo | upload
  apiKey: localStorage.getItem(KEY_STORAGE) || '',
  hasServerKey: false,

  froggos: [], // { id, url }
  froggoBase: '',
  artworks: [], // museum plates
  artworkBase: '',

  selectedFroggoId: '1710',
  selectedArtworkSlug: 'met-great-wave',

  // Vinyl demo live parameters (for zero-key live pin preview!)
  vinyl: {
    title: 'Pond Conservatory',
    font: "'Playfair Display', Georgia, serif",
    sleeveColor: '#F4F0E4',
    inkColor: '#141413',
    wallColor: '#1D6D9A',
    accentGlow: false,
  },

  // Pin & Mask Edit state
  tool: 'pin', // pin | mask
  pins: [
    { id: 1, x: 0.28, y: 0.34, text: 'Change font to Syne ExtraBold', swatch: null },
    { id: 2, x: 0.72, y: 0.68, text: 'Change colour to #BB800C', swatch: '#BB800C' },
  ],
  nextPinId: 3,
  hasMaskStroke: false,
  steps: [], // { label, dataUrl, interactionId }
  activeStepIdx: 0,

  // 3D Layer Split state
  layers: [], // { name, dataUrl, visible, isAi }
  froggoDepth: 1, // inserted AFTER layer index froggoDepth (0..layers.length-1)
  froggoX: 52,
  froggoY: 58,
  froggoScale: 38,
  layerSpread: 58,
  layerTilt: 22,
  isExploded: true,

  // Isolate RGBA state
  isolateDataUrl: null,
  isolateBg: 'checker',

  // SVG state
  svgMarkup: '',
  svgFromAi: false,
};

const imgCache = new Map();
const cutoutCache = new Map();

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function setStatus(elId, msg, type = '') {
  const el = $(elId);
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = msg;
  el.className = `status-box ${type}`.trim();
  el.classList.remove('hidden');
}

function loadImage(src) {
  if (imgCache.has(src)) return imgCache.get(src);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
  imgCache.set(src, p);
  return p;
}

// Fast local corner-flood RGBA cutout for pixel/illustrated Froggos (zero-key instant mode)
async function getLocalFroggoCutout(froggoUrl) {
  if (cutoutCache.has(froggoUrl)) return cutoutCache.get(froggoUrl);
  const img = await loadImage(froggoUrl);
  const w = img.naturalWidth || 512;
  const h = img.naturalHeight || 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // Sample 4 corners to detect solid studio backdrop
  const corners = [
    0,
    (w - 1) * 4,
    (h - 1) * w * 4,
    ((h - 1) * w + (w - 1)) * 4,
  ];
  const bgR = Math.round(corners.reduce((s, i) => s + d[i], 0) / 4);
  const bgG = Math.round(corners.reduce((s, i) => s + d[i + 1], 0) / 4);
  const bgB = Math.round(corners.reduce((s, i) => s + d[i + 2], 0) / 4);

  const visited = new Uint8Array(w * h);
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  const tol = 38;

  while (stack.length) {
    const idx = stack.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const p = idx * 4;
    const dist = Math.abs(d[p] - bgR) + Math.abs(d[p + 1] - bgG) + Math.abs(d[p + 2] - bgB);
    if (dist > tol * 2.1) continue;
    d[p + 3] = 0;

    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0 && !visited[idx - 1]) stack.push(idx - 1);
    if (x < w - 1 && !visited[idx + 1]) stack.push(idx + 1);
    if (y > 0 && !visited[idx - w]) stack.push(idx - w);
    if (y < h - 1 && !visited[idx + w]) stack.push(idx + w);
  }

  ctx.putImageData(imgData, 0, 0);
  const url = c.toDataURL('image/png');
  cutoutCache.set(froggoUrl, url);
  return url;
}

function getSelectedFroggo() {
  return state.froggos.find((f) => String(f.id) === String(state.selectedFroggoId)) || state.froggos[0] || null;
}

function getSelectedArtwork() {
  return state.artworks.find((a) => a.slug === state.selectedArtworkSlug) || state.artworks[0] || null;
}

function dataUrlToParts(dataUrl) {
  const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl || '');
  if (!m) return null;
  return { mimeType: m[1], data: m[2] };
}

async function imageUrlToBase64Parts(url, maxDim = 1024) {
  if (url.startsWith('data:')) return dataUrlToParts(url);
  const img = await loadImage(url);
  let w = img.naturalWidth || 800;
  let h = img.naturalHeight || 800;
  if (Math.max(w, h) > maxDim) {
    const scale = maxDim / Math.max(w, h);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
  }
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d').drawImage(img, 0, 0, w, h);
  return dataUrlToParts(c.toDataURL('image/png'));
}

function closestAspectRatio(w, h) {
  const r = w / h;
  const options = [
    ['1:1', 1],
    ['4:3', 4 / 3],
    ['3:4', 3 / 4],
    ['16:9', 16 / 9],
    ['9:16', 9 / 16],
    ['4:5', 4 / 5],
    ['3:2', 3 / 2],
  ];
  let best = '1:1';
  let bestDiff = Infinity;
  for (const [label, val] of options) {
    const d = Math.abs(r - val);
    if (d < bestDiff) {
      bestDiff = d;
      best = label;
    }
  }
  return best;
}

// ---------- API KEY & HEALTH ----------

async function checkServerHealth() {
  try {
    const res = await fetch('/api/froggos-nb3');
    if (res.ok) {
      const data = await res.json();
      state.hasServerKey = Boolean(data.hasServerKey);
    }
  } catch {}
  updateKeyIndicator();
}

function updateKeyIndicator() {
  const dot = $('#keyDot');
  const txt = $('#keyStatusText');
  if (state.apiKey) {
    dot.classList.add('ready');
    txt.textContent = 'BYOK Ready';
  } else if (state.hasServerKey) {
    dot.classList.add('ready');
    txt.textContent = 'Nano Banana 3 Live';
  } else {
    dot.classList.remove('ready');
    txt.textContent = 'Connect Key';
  }
}

async function callNanoBanana3(payload) {
  if (!state.apiKey && !state.hasServerKey) {
    $('#keyDrawer').classList.remove('hidden');
    $('#apiKeyInput').focus();
    throw new Error('Paste a paid-tier Gemini API key in the top bar to run live Nano Banana 3 calls (or try the Zero-Key live preview buttons!).');
  }
  const headers = { 'Content-Type': 'application/json' };
  if (state.apiKey) headers['X-Gemini-Api-Key'] = state.apiKey;

  const res = await fetch('/api/froggos-nb3', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Nano Banana 3 returned HTTP ${res.status}`);
  }
  return data;
}

// ---------- LOAD REAL FROGGOS & PUBLIC DOMAIN MUSEUM ARTWORKS ----------

async function loadAssets() {
  const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  const froggoCandidates = isLocal
    ? ['./froggos', '../plop/froggos']
    : ['../plop/froggos', './froggos'];

  for (const base of froggoCandidates) {
    try {
      const r = await fetch(`${base}/manifest.json`);
      if (r.ok) {
        const m = await r.json();
        const ids = Array.isArray(m) ? m : (m.ids || m.froggos || []);
        state.froggoBase = base;
        state.froggos = ids.map((item) => {
          const id = typeof item === 'object' ? item.id : item;
          const file = typeof item === 'object' && item.file ? item.file : `${id}.png`;
          return { id: String(id), url: `${base}/${file}` };
        });
        break;
      }
    } catch {}
  }

  const artCandidates = isLocal
    ? ['./artworks', '../museum/artworks']
    : ['../museum/artworks', './artworks'];

  for (const base of artCandidates) {
    try {
      const r = await fetch(`${base}/artworks.json`);
      if (r.ok) {
        const list = await r.json();
        state.artworkBase = base;
        state.artworks = list.map((a) => ({
          ...a,
          url: `${base}/${a.file.replace(/^\.\/artworks\//, '')}`,
        }));
        const mTab = $('#museumSrcTab');
        if (mTab) mTab.textContent = `🏛️ Museum Plates (${state.artworks.length})`;
        break;
      }
    } catch {}
  }

  renderFroggoPickers();
}

function renderFroggoPickers() {
  const targets = ['#refFroggoStrip', '#layerFroggoStrip', '#isolateFroggoStrip'];
  for (const sel of targets) {
    const el = $(sel);
    if (!el) continue;
    el.innerHTML = '';
    for (const f of state.froggos) {
      const btn = document.createElement('button');
      btn.className = `mini-frog-btn ${String(f.id) === String(state.selectedFroggoId) ? 'active' : ''}`;
      btn.title = `Froggo #${f.id}`;
      btn.innerHTML = `<img src="${f.url}" alt="Froggo #${f.id}" loading="lazy" />`;
      btn.onclick = () => selectFroggo(f.id);
      el.appendChild(btn);
    }
  }
}

async function selectFroggo(id) {
  state.selectedFroggoId = String(id);
  renderFroggoPickers();
  if (state.sourceTab === 'vinyl') {
    await renderVinylSceneToBase();
  } else if (state.sourceTab === 'froggo') {
    await loadCurrentSourceToBase();
  }
  await update3DFroggoLayer();
  if (state.mode === 'isolate') {
    await runLocalFroggoCutout(false);
  }
  if (!state.svgFromAi) {
    renderLocalLayeredSvg();
  }
}

// ---------- POND CONSERVATORY VINYL SCENE (Tweet-inspired live canvas!) ----------

async function renderVinylSceneToBase(pushReset = true) {
  const canvas = $('#baseCanvas');
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  const v = state.vinyl;

  // 1. Cobalt paneled record-shop wall
  ctx.fillStyle = v.wallColor;
  ctx.fillRect(0, 0, 1200, 900);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 4;
  for (let x = 90; x < 1200; x += 150) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 900);
    ctx.stroke();
  }
  const vig = ctx.createRadialGradient(600, 420, 180, 600, 450, 760);
  vig.addColorStop(0, 'rgba(255,255,255,0.08)');
  vig.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1200, 900);

  // 2. Red vinyl crate at bottom
  ctx.fillStyle = '#B81D18';
  ctx.fillRect(120, 650, 960, 250);
  ctx.fillStyle = '#8F1310';
  ctx.fillRect(120, 650, 960, 26);
  // Record spines inside crate
  const spineColors = ['#F4C430', '#E7E1D3', '#2B4C7E', '#3A6B5C', '#D87A32', '#1F1E1C', '#E4D5B7'];
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = spineColors[i % spineColors.length];
    ctx.fillRect(150 + i * 34, 610 + (i % 3) * 6, 24, 90);
  }

  // 3. Tilted cream vinyl sleeve held upright
  ctx.save();
  ctx.translate(600, 465);
  ctx.rotate(-0.11);

  // Drop shadow
  ctx.shadowColor = 'rgba(0,0,0,0.42)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = v.sleeveColor;
  ctx.fillRect(-285, -310, 570, 590);
  ctx.shadowColor = 'transparent';

  // Subtle paper border & optional gold sheen
  ctx.strokeStyle = 'rgba(20,20,19,0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-285, -310, 570, 590);
  if (v.accentGlow) {
    const g = ctx.createLinearGradient(-285, -310, 285, 280);
    g.addColorStop(0, 'rgba(244,196,48,0.22)');
    g.addColorStop(0.5, 'rgba(187,128,12,0.06)');
    g.addColorStop(1, 'rgba(244,196,48,0.26)');
    ctx.fillStyle = g;
    ctx.fillRect(-285, -310, 570, 590);
  }

  // Sleeve typography
  ctx.fillStyle = v.inkColor;
  ctx.textAlign = 'center';
  const words = v.title.split(' ');
  const line1 = words[0] || 'Pond';
  const line2 = words.slice(1).join(' ') || 'Conservatory';
  ctx.font = `700 72px ${v.font}`;
  ctx.fillText(line1, 0, -212);
  ctx.font = `700 64px ${v.font}`;
  ctx.fillText(line2, 0, -142);

  // Hand-drawn botanical ring around the Froggo
  ctx.strokeStyle = v.inkColor;
  ctx.lineWidth = 7;
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2 - 0.3;
    const px = Math.cos(ang) * 112;
    const py = 26 + Math.sin(ang) * 112;
    ctx.beginPath();
    ctx.ellipse(px, py, 48, 28, ang, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Real minted Tezos Froggo centerpiece (cutout!)
  const frog = getSelectedFroggo();
  if (frog) {
    try {
      const cutUrl = await getLocalFroggoCutout(frog.url);
      const cutImg = await loadImage(cutUrl);
      ctx.drawImage(cutImg, -108, -76, 216, 216);
    } catch {}
  }

  // Tracklist footer
  ctx.fillStyle = v.inkColor;
  ctx.globalAlpha = 0.8;
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText(`A1 LILY PAD SYNTHESIS  ·  A2 NIGHT-BLOOMING FROGGO #${state.selectedFroggoId}`, 0, 216);
  ctx.fillText('B1 MUSEUM ECHOES  ·  B2 NANO BANANA 3 LAYER SUITE', 0, 238);
  ctx.globalAlpha = 1;

  ctx.restore();

  // Foreground red crate rim overlapping sleeve bottom
  ctx.fillStyle = '#C9241E';
  ctx.fillRect(105, 735, 990, 165);
  ctx.fillStyle = '#9D1712';
  ctx.fillRect(105, 735, 990, 16);

  syncMaskCanvasSize();
  if (pushReset) {
    resetStepsWithCanvas('Vinyl Base');
    await buildLocalDemoLayers();
  }
}

async function loadCurrentSourceToBase() {
  if (state.sourceTab === 'vinyl') {
    await renderVinylSceneToBase(true);
    $('#sourceMeta').textContent = 'Vinyl Sleeve Demo · Click anywhere on the sleeve to drop an edit pin';
    return;
  }

  let imgUrl = null;
  let label = 'Base';
  if (state.sourceTab === 'museum') {
    const art = getSelectedArtwork();
    if (!art) return;
    imgUrl = art.url;
    label = art.title.slice(0, 18);
    $('#sourceMeta').textContent = `${art.artist} · ${art.title} (${art.year}) · ${art.license}`;
  } else if (state.sourceTab === 'froggo') {
    const frog = getSelectedFroggo();
    if (!frog) return;
    imgUrl = frog.url;
    label = `Froggo #${frog.id}`;
    $('#sourceMeta').textContent = `Original Tezos Froggo #${frog.id} · Click to pin edits, split layers, or isolate RGBA`;
  }

  if (!imgUrl) return;
  const img = await loadImage(imgUrl);
  drawImageToBaseCanvas(img, label);
  await buildLocalDemoLayers();
}

function drawImageToBaseCanvas(img, label = 'Base') {
  const canvas = $('#baseCanvas');
  const maxW = 1200;
  const maxH = 900;
  let w = img.naturalWidth || 1000;
  let h = img.naturalHeight || 800;
  const ratio = Math.min(maxW / w, maxH / h, 1);
  w = Math.round(w * ratio);
  h = Math.round(h * ratio);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  syncMaskCanvasSize();
  resetStepsWithCanvas(label);
}

function syncMaskCanvasSize() {
  const base = $('#baseCanvas');
  const mask = $('#maskOverlayCanvas');
  mask.width = base.width;
  mask.height = base.height;
  clearMaskCanvas();
}

function clearMaskCanvas() {
  const mask = $('#maskOverlayCanvas');
  mask.getContext('2d').clearRect(0, 0, mask.width, mask.height);
  state.hasMaskStroke = false;
}

// Export strict binary white-on-black PNG mask matching base_image dimensions (for Nano Banana 3!)
function exportBinaryMaskBase64() {
  if (!state.hasMaskStroke) return null;
  const src = $('#maskOverlayCanvas');
  const out = document.createElement('canvas');
  out.width = src.width;
  out.height = src.height;
  const octx = out.getContext('2d');
  octx.fillStyle = '#000000';
  octx.fillRect(0, 0, out.width, out.height);

  const sData = src.getContext('2d').getImageData(0, 0, src.width, src.height).data;
  const oImg = octx.getImageData(0, 0, out.width, out.height);
  const od = oImg.data;
  for (let i = 0; i < sData.length; i += 4) {
    if (sData[i + 3] > 20) {
      od[i] = 255;
      od[i + 1] = 255;
      od[i + 2] = 255;
      od[i + 3] = 255;
    }
  }
  octx.putImageData(oImg, 0, 0);
  return dataUrlToParts(out.toDataURL('image/png'));
}

// ---------- STEP TIMELINE ----------

function resetStepsWithCanvas(label) {
  const dataUrl = $('#baseCanvas').toDataURL('image/png');
  state.steps = [{ label, dataUrl, interactionId: null }];
  state.activeStepIdx = 0;
  renderStepTimeline();
}

function pushNewStep(label, dataUrl, interactionId = null) {
  state.steps = state.steps.slice(0, state.activeStepIdx + 1);
  state.steps.push({ label, dataUrl, interactionId });
  state.activeStepIdx = state.steps.length - 1;
  renderStepTimeline();
  drawStepToBase(state.activeStepIdx);
}

async function drawStepToBase(idx) {
  const step = state.steps[idx];
  if (!step) return;
  state.activeStepIdx = idx;
  const img = await loadImage(step.dataUrl);
  const canvas = $('#baseCanvas');
  canvas.width = img.naturalWidth || 1200;
  canvas.height = img.naturalHeight || 900;
  canvas.getContext('2d').drawImage(img, 0, 0);
  syncMaskCanvasSize();
  renderStepTimeline();
}

function renderStepTimeline() {
  const wrap = $('#stepTimeline');
  wrap.innerHTML = '';
  state.steps.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.className = `step-chip ${idx === state.activeStepIdx ? 'active' : ''}`;
    btn.innerHTML = `<img src="${s.dataUrl}" alt="" /><span>${idx}. ${s.label}</span>`;
    btn.onclick = () => drawStepToBase(idx);
    wrap.appendChild(btn);
  });
  const active = state.steps[state.activeStepIdx];
  $('#turnBadge').textContent = `Step ${state.activeStepIdx} · ${active?.interactionId ? 'NB3 Chained' : active?.label || 'Base'}`;
}

// ---------- CALLOUT PINS UI ----------

function extractHex(text) {
  const m = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/.exec(text || '');
  return m ? m[0] : null;
}

function renderPins() {
  const layer = $('#pinsLayer');
  const list = $('#pinsList');
  layer.innerHTML = '';
  list.innerHTML = '';
  $('#pinCountBadge').textContent = `${state.pins.length} pin${state.pins.length === 1 ? '' : 's'}`;

  state.pins.forEach((pin, idx) => {
    const num = idx + 1;
    const hex = pin.swatch || extractHex(pin.text);

    // Floating canvas callout
    const el = document.createElement('div');
    el.className = 'callout-pin';
    el.style.left = `${pin.x * 100}%`;
    el.style.top = `${pin.y * 100}%`;
    el.innerHTML = `
      <div class="pin-dot" title="Drag pin">${num}</div>
      <div class="pin-bubble">
        <span>${escapeHtml(pin.text || 'Describe edit...')}</span>
        ${hex ? `<span class="pin-swatch" style="background:${hex}"></span>` : ''}
        <button class="pin-remove" title="Remove pin">×</button>
      </div>
    `;
    el.querySelector('.pin-remove').onclick = (e) => {
      e.stopPropagation();
      state.pins = state.pins.filter((p) => p.id !== pin.id);
      renderPins();
    };
    const dot = el.querySelector('.pin-dot');
    dot.onpointerdown = (e) => {
      e.stopPropagation();
      const wrapRect = $('#pinCanvasWrap').getBoundingClientRect();
      const move = (ev) => {
        pin.x = Math.min(0.95, Math.max(0.05, (ev.clientX - wrapRect.left) / wrapRect.width));
        pin.y = Math.min(0.95, Math.max(0.05, (ev.clientY - wrapRect.top) / wrapRect.height));
        el.style.left = `${pin.x * 100}%`;
        el.style.top = `${pin.y * 100}%`;
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    };
    layer.appendChild(el);

    // Sidebar editable row
    const row = document.createElement('div');
    row.className = 'pin-row';
    row.innerHTML = `
      <span class="pin-num">${num}</span>
      <input type="text" value="${escapeAttr(pin.text)}" placeholder="e.g. Change colour to #BB800C" />
      <button class="pin-remove" title="Remove">×</button>
    `;
    const inp = row.querySelector('input');
    inp.oninput = () => {
      pin.text = inp.value;
      pin.swatch = extractHex(inp.value);
      const bubbleSpan = el.querySelector('.pin-bubble span');
      if (bubbleSpan) bubbleSpan.textContent = pin.text || 'Describe edit...';
    };
    row.querySelector('.pin-remove').onclick = () => {
      state.pins = state.pins.filter((p) => p.id !== pin.id);
      renderPins();
    };
    list.appendChild(row);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function escapeAttr(s) {
  return escapeHtml(s);
}

// Local instant pin preview (applies font & hex color pins directly on the Vinyl Sleeve demo!)
async function applyLocalPinDemo() {
  if (state.sourceTab !== 'vinyl') {
    showToast('Zero-key pin preview works on the Vinyl Sleeve demo — connect a Gemini key to edit any museum painting or photo!');
    return;
  }
  let changed = false;
  for (const pin of state.pins) {
    const t = pin.text.toLowerCase();
    const hex = extractHex(pin.text);
    if (t.includes('syne') || t.includes('phudu')) {
      state.vinyl.font = "'Syne', sans-serif";
      changed = true;
    } else if (t.includes('mono')) {
      state.vinyl.font = "'JetBrains Mono', monospace";
      changed = true;
    } else if (t.includes('space') || t.includes('swiss')) {
      state.vinyl.font = "'Space Grotesk', sans-serif";
      changed = true;
    } else if (t.includes('serif') || t.includes('playfair')) {
      state.vinyl.font = "'Playfair Display', Georgia, serif";
      changed = true;
    }
    if (hex) {
      if (t.includes('wall') || t.includes('background')) {
        state.vinyl.wallColor = hex;
      } else {
        state.vinyl.sleeveColor = hex;
        state.vinyl.inkColor = isDarkHex(hex) ? '#FAF6ED' : '#141413';
      }
      changed = true;
    }
    if (t.includes('gold')) {
      state.vinyl.accentGlow = true;
      changed = true;
    }
  }
  await renderVinylSceneToBase(false);
  pushNewStep(changed ? 'Pin Preview' : 'Refreshed', $('#baseCanvas').toDataURL('image/png'), null);
  showToast('Applied pin changes live on the sleeve!');
}

function isDarkHex(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
}

// ---------- LIVE NANO BANANA 3: PIN / MASK STEP EDIT ----------

async function runNanoBananaPinEdit() {
  const btn = $('#runPinEditBtn');
  btn.disabled = true;
  setStatus('#editStatusMsg', '🍌 Running precision step edit on gemini-nano-banana-3…');
  try {
    const activeStep = state.steps[state.activeStepIdx];
    const baseParts = dataUrlToParts(activeStep.dataUrl);
    const maskParts = exportBinaryMaskBase64();
    const refImages = [];

    if ($('#attachFroggoCheck').checked) {
      const frog = getSelectedFroggo();
      if (frog) {
        const fp = await imageUrlToBase64Parts(frog.url, 768);
        if (fp) refImages.push(fp);
      }
    }

    const pinLines = state.pins.map(
      (p, i) => `Pin #${i + 1} at (${Math.round(p.x * 100)}% from left, ${Math.round(p.y * 100)}% from top): ${p.text}`
    );
    const extra = $('#editPromptInput').value.trim();
    const fullPrompt = [
      maskParts
        ? 'Edit ONLY the white masked region while keeping all black unmasked pixels strictly unchanged.'
        : 'Apply these exact localized edits while preserving the rest of the image untouched:',
      ...pinLines,
      extra,
      refImages.length
        ? `If incorporating the Froggo character, use the exact frog from the attached reference image (Froggo #${state.selectedFroggoId}).`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const canvas = $('#baseCanvas');
    const result = await callNanoBanana3({
      mode: 'pin_edit',
      prompt: fullPrompt,
      baseImage: baseParts,
      maskImage: maskParts,
      refImages,
      aspectRatio: closestAspectRatio(canvas.width, canvas.height),
      imageSize: $('#editSizeSelect').value,
      previousInteractionId: activeStep?.interactionId || null,
    });

    const outImg = result.images?.find((im) => !im.isSvg);
    if (!outImg) throw new Error('Nano Banana 3 returned no image output.');
    const dataUrl = `data:${outImg.mimeType};base64,${outImg.data}`;
    pushNewStep(`NB3 Edit`, dataUrl, result.id);
    setStatus('#editStatusMsg', `✓ Step ${state.activeStepIdx} complete (${result.id?.slice(0, 14) || 'stored'}). Keep dropping pins to continue step-by-step!`, 'success');
    showToast('Nano Banana 3 step edit complete!');
  } catch (err) {
    setStatus('#editStatusMsg', err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

async function runNanoBananaUpscale() {
  const btn = $('#upscaleBtn');
  btn.disabled = true;
  setStatus('#editStatusMsg', '⬆ Upscaling current step via gemini-nano-banana-3 (task: upscale)…');
  try {
    const activeStep = state.steps[state.activeStepIdx];
    const result = await callNanoBanana3({
      mode: 'upscale',
      baseImage: dataUrlToParts(activeStep.dataUrl),
      imageSize: $('#editSizeSelect').value === '4K' ? '4K' : '2K',
    });
    const outImg = result.images?.[0];
    if (!outImg) throw new Error('No upscaled image returned.');
    pushNewStep('Upscale', `data:${outImg.mimeType};base64,${outImg.data}`, null);
    setStatus('#editStatusMsg', '✓ Direct Nano Banana 3 upscale complete!', 'success');
    showToast('Upscaled image added to timeline!');
  } catch (err) {
    setStatus('#editStatusMsg', err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

// ---------- 3D EXPLODED LAYER SPLIT ----------

async function buildLocalDemoLayers() {
  // Creates a crisp 3-layer demo stack from the current base canvas so 3D Layer Peeler is immediately fun!
  const base = $('#baseCanvas');
  const w = base.width || 1200;
  const h = base.height || 900;

  // Layer 0: Backdrop (current base canvas)
  const bgUrl = base.toDataURL('image/png');

  // Layer 1: Soft atmospheric vignette / gallery mat mid-layer
  const midC = document.createElement('canvas');
  midC.width = w;
  midC.height = h;
  const mctx = midC.getContext('2d');
  mctx.strokeStyle = 'rgba(244, 196, 48, 0.85)';
  mctx.lineWidth = Math.max(8, Math.round(w * 0.012));
  mctx.strokeRect(w * 0.06, h * 0.07, w * 0.88, h * 0.86);
  const midUrl = midC.toDataURL('image/png');

  // Layer 2: Foreground museum placard + botanical wave accent (so Froggo can sit BEHIND it!)
  const fgC = document.createElement('canvas');
  fgC.width = w;
  fgC.height = h;
  const fctx = fgC.getContext('2d');
  fctx.fillStyle = 'rgba(20, 20, 19, 0.92)';
  fctx.fillRect(w * 0.08, h * 0.77, w * 0.84, h * 0.14);
  fctx.fillStyle = '#F4C430';
  fctx.font = `700 ${Math.round(w * 0.032)}px 'Syne', sans-serif`;
  fctx.fillText('FROGGOS × NANO BANANA 3 · DEPTH LAYER', w * 0.11, h * 0.845);
  fctx.fillStyle = '#E7E1D3';
  fctx.font = `500 ${Math.round(w * 0.017)}px 'JetBrains Mono', monospace`;
  fctx.fillText('SCRUB FROGGO DEPTH SLIDER TO TUCK BEHIND FOREGROUND', w * 0.11, h * 0.882);
  const fgUrl = fgC.toDataURL('image/png');

  state.layers = [
    { name: 'Layer 0 · Scene Base', dataUrl: bgUrl, visible: true, isAi: false },
    { name: 'Layer 1 · Frame Guide', dataUrl: midUrl, visible: true, isAi: false },
    { name: 'Layer 2 · Foreground Bar', dataUrl: fgUrl, visible: true, isAi: false },
  ];
  state.froggoDepth = 1;
  syncDepthSliderRange();
  await render3DLayerStack();
}

async function runNanoBananaLayerSplit() {
  const btn = $('#runLayerSplitBtn');
  btn.disabled = true;
  const count = Number($('#layerCountSelect').value) || 4;
  setStatus('#splitStatusMsg', `🍌 Splitting scene into ${count} registered PNG layers (thinking_level: high)… this takes ~15–30s.`);
  try {
    const activeStep = state.steps[state.activeStepIdx];
    const canvas = $('#baseCanvas');
    const result = await callNanoBanana3({
      mode: 'layer_split',
      baseImage: dataUrlToParts(activeStep.dataUrl),
      layerCount: count,
      prompt: $('#splitPromptInput').value.trim(),
      aspectRatio: closestAspectRatio(canvas.width, canvas.height),
      imageSize: '1K',
    });

    const imgs = (result.images || []).filter((im) => !im.isSvg);
    if (!imgs.length) throw new Error('Nano Banana 3 did not return decomposed layers.');
    state.layers = imgs.map((im, i) => ({
      name: i === 0 ? 'Layer 0 · Inpainted BG' : `Layer ${i} · Cutout PNG`,
      dataUrl: `data:${im.mimeType};base64,${im.data}`,
      visible: true,
      isAi: true,
    }));
    state.froggoDepth = Math.max(0, state.layers.length - 2);
    syncDepthSliderRange();
    await render3DLayerStack();
    setStatus('#splitStatusMsg', `✓ Decomposed into ${imgs.length} real Nano Banana 3 layers! Slide Froggo Depth to tuck your Froggo between layers.`, 'success');
    showToast(`Split into ${imgs.length} registered layers!`);
  } catch (err) {
    setStatus('#splitStatusMsg', err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

function syncDepthSliderRange() {
  const slider = $('#froggoDepthSlider');
  const max = Math.max(0, state.layers.length - 1);
  slider.max = String(max);
  state.froggoDepth = Math.min(state.froggoDepth, max);
  slider.value = String(state.froggoDepth);
  updateDepthLabel();
}

function updateDepthLabel() {
  const d = state.froggoDepth;
  const total = state.layers.length;
  const lbl = $('#froggoDepthLabel');
  if (d >= total - 1) lbl.textContent = `In Front of All (${total} layers)`;
  else lbl.textContent = `Between Layer ${d} & Layer ${d + 1}`;
}

async function renderFroggoLayerDataUrl() {
  const base = $('#baseCanvas');
  const w = base.width || 1200;
  const h = base.height || 900;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const frog = getSelectedFroggo();
  if (frog) {
    try {
      const cutUrl = state.isolateDataUrl || (await getLocalFroggoCutout(frog.url));
      const img = await loadImage(cutUrl);
      const size = Math.round(Math.min(w, h) * (state.froggoScale / 100));
      const x = Math.round((state.froggoX / 100) * w - size / 2);
      const y = Math.round((state.froggoY / 100) * h - size / 2);
      ctx.drawImage(img, x, y, size, size);
    } catch {}
  }
  return c.toDataURL('image/png');
}

async function update3DFroggoLayer() {
  if (!state.layers.length) return;
  await render3DLayerStack();
}

async function render3DLayerStack() {
  const stack = $('#layer3dStack');
  const chips = $('#layerChipsBar');
  stack.innerHTML = '';
  chips.innerHTML = '';

  const froggoUrl = await renderFroggoLayerDataUrl();
  const combined = [];
  state.layers.forEach((layer, idx) => {
    combined.push({ ...layer, isFroggo: false, origIdx: idx });
    if (idx === state.froggoDepth) {
      combined.push({
        name: `🐸 Froggo #${state.selectedFroggoId}`,
        dataUrl: froggoUrl,
        visible: true,
        isFroggo: true,
      });
    }
  });

  const spread = state.isExploded ? state.layerSpread * 1.15 : 0;
  const tiltY = state.isExploded ? state.layerTilt : 0;
  const tiltX = state.isExploded ? 10 : 0;
  stack.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

  const mid = (combined.length - 1) / 2;
  combined.forEach((item, i) => {
    const z = (i - mid) * spread;
    const plane = document.createElement('div');
    plane.className = `layer-3d-plane ${item.isFroggo ? 'is-froggo-layer' : ''}`;
    plane.style.backgroundImage = `url("${item.dataUrl}")`;
    plane.style.transform = `translateZ(${z}px)`;
    plane.style.opacity = item.visible ? '1' : '0';
    if (state.isExploded) {
      plane.innerHTML = `<span class="layer-plane-tag">${escapeHtml(item.name)}</span>`;
    }
    stack.appendChild(plane);

    const chip = document.createElement('div');
    chip.className = `layer-card-chip ${!item.visible ? 'hidden-layer' : ''} ${item.isFroggo ? 'froggo-chip' : ''}`;
    chip.innerHTML = `
      <img src="${item.dataUrl}" alt="" />
      <span>${escapeHtml(item.name)}</span>
      ${!item.isFroggo ? `<button class="layer-mini-btn toggle-vis">${item.visible ? 'Hide' : 'Show'}</button>` : ''}
      <button class="layer-mini-btn dl-layer">↓</button>
    `;
    const visBtn = chip.querySelector('.toggle-vis');
    if (visBtn) {
      visBtn.onclick = () => {
        state.layers[item.origIdx].visible = !state.layers[item.origIdx].visible;
        render3DLayerStack();
      };
    }
    chip.querySelector('.dl-layer').onclick = () => {
      downloadDataUrl(item.dataUrl, `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`);
    };
    chips.appendChild(chip);
  });
}

async function exportLayerComposite() {
  const base = $('#baseCanvas');
  const w = base.width || 1200;
  const h = base.height || 900;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');
  const froggoUrl = await renderFroggoLayerDataUrl();

  for (let i = 0; i < state.layers.length; i++) {
    const l = state.layers[i];
    if (l.visible) {
      const img = await loadImage(l.dataUrl);
      ctx.drawImage(img, 0, 0, w, h);
    }
    if (i === state.froggoDepth) {
      const fimg = await loadImage(froggoUrl);
      ctx.drawImage(fimg, 0, 0, w, h);
    }
  }
  downloadDataUrl(out.toDataURL('image/png'), `froggo-nb3-layered-${state.selectedFroggoId}.png`);
  showToast('Exported flattened multi-layer PNG!');
}

// ---------- ISOLATE OBJECT (NATIVE RGBA TRANSPARENCY) ----------

async function runLocalFroggoCutout(toast = true) {
  const frog = getSelectedFroggo();
  if (!frog) return;
  const cutUrl = await getLocalFroggoCutout(frog.url);
  state.isolateDataUrl = cutUrl;
  await drawIsolatePreview(cutUrl);
  $('#isolateMeta').textContent = `Instant local cutout of Froggo #${frog.id} · Click "Isolate with Nano Banana 3" for AI object extraction on any photo!`;
  if (toast) showToast(`Cut out Froggo #${frog.id} to transparent RGBA PNG!`);
}

async function runNanoBananaIsolate() {
  const btn = $('#runIsolateBtn');
  btn.disabled = true;
  setStatus('#isolateStatusMsg', '✂️ Isolating object on native RGBA transparent background via gemini-nano-banana-3…');
  try {
    const target = $('#isolateTargetInput').value.trim();
    const activeStep = state.steps[state.activeStepIdx];
    const baseParts = activeStep ? dataUrlToParts(activeStep.dataUrl) : null;
    const result = await callNanoBanana3({
      mode: 'isolate',
      prompt: target,
      baseImage: baseParts,
      aspectRatio: '1:1',
      imageSize: '2K',
    });
    const outImg = result.images?.find((im) => !im.isSvg);
    if (!outImg) throw new Error('No transparent PNG returned.');
    const url = `data:${outImg.mimeType};base64,${outImg.data}`;
    state.isolateDataUrl = url;
    await drawIsolatePreview(url);
    $('#isolateMeta').textContent = '✓ Native RGBA transparent PNG generated by Nano Banana 3 (background: "transparent")';
    setStatus('#isolateStatusMsg', '✓ Crisp RGBA cutout ready! Toggle studio backdrops, download PNG, or send directly into the 3D Layer Stack.', 'success');
    showToast('Nano Banana 3 RGBA cutout ready!');
  } catch (err) {
    setStatus('#isolateStatusMsg', err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

async function drawIsolatePreview(url) {
  const img = await loadImage(url);
  const c = $('#isolateCanvas');
  c.width = img.naturalWidth || 900;
  c.height = img.naturalHeight || 900;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0);
}

// ---------- LIVE EDITABLE LAYERED SVG ----------

async function renderLocalLayeredSvg() {
  const frog = getSelectedFroggo();
  let frogDataUrl = '';
  if (frog) {
    try {
      frogDataUrl = await getLocalFroggoCutout(frog.url);
    } catch {}
  }

  const title = $('#svgTitleInput').value.trim() || 'Pond Conservatory';
  const font = $('#svgFontSelect').value;
  const activeSwatch = $('#svgSwatches .swatch.active');
  const sleeve = activeSwatch?.dataset.sleeve || '#F4F0E4';
  const accent = activeSwatch?.dataset.accent || '#141413';
  const wall = activeSwatch?.dataset.wall || '#1D6D9A';

  const words = title.split(' ');
  const line1 = escapeHtml(words[0] || 'Pond');
  const line2 = escapeHtml(words.slice(1).join(' ') || 'Conservatory');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900" width="900" height="900">
  <g id="layer-wall">
    <rect width="900" height="900" fill="${wall}" />
    <g stroke="#000" stroke-opacity="0.18" stroke-width="4">
      <line x1="150" y1="0" x2="150" y2="900" />
      <line x1="300" y1="0" x2="300" y2="900" />
      <line x1="450" y1="0" x2="450" y2="900" />
      <line x1="600" y1="0" x2="600" y2="900" />
      <line x1="750" y1="0" x2="750" y2="900" />
    </g>
  </g>
  <g id="layer-sleeve" transform="translate(450 455) rotate(-5)">
    <rect x="-295" y="-315" width="590" height="620" rx="4" fill="#000" fill-opacity="0.28" transform="translate(12 18)" />
    <rect x="-295" y="-315" width="590" height="620" rx="4" fill="${sleeve}" stroke="${accent}" stroke-opacity="0.18" stroke-width="3" />
    <g id="layer-botanical" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round" transform="translate(0 -16)">
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(0 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(51 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(102 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(154 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(205 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(257 0 65)" />
      <ellipse cx="0" cy="-22" rx="34" ry="82" transform="rotate(308 0 65)" />
    </g>
    <g id="layer-froggo" transform="translate(0 -16)">
      ${frogDataUrl ? `<image href="${frogDataUrl}" x="-108" y="-42" width="216" height="216" />` : ''}
    </g>
    <g id="layer-typography" fill="${accent}" text-anchor="middle">
      <text x="0" y="-212" font-family="${font}" font-weight="800" font-size="72">${line1}</text>
      <text x="0" y="-140" font-family="${font}" font-weight="800" font-size="64">${line2}</text>
      <text x="0" y="232" font-family="'JetBrains Mono', monospace" font-weight="600" font-size="13" opacity="0.82">A1 LILY SYNTHESIS · A2 FROGGO #${state.selectedFroggoId} · B1 MUSEUM ECHOES</text>
      <text x="0" y="256" font-family="'JetBrains Mono', monospace" font-weight="600" font-size="12" opacity="0.72">FROGGOS × NANO BANANA 3 · LAYERED VECTOR EDITION</text>
    </g>
  </g>
  <g id="layer-crate">
    <rect x="70" y="756" width="760" height="144" fill="#C9241E" />
    <rect x="70" y="756" width="760" height="18" fill="#9A1612" />
  </g>
</svg>`;

  state.svgMarkup = svg;
  state.svgFromAi = false;
  mountSvgMarkup(svg);
}

function mountSvgMarkup(svg) {
  const host = $('#svgStageInner');
  host.innerHTML = svg;
  const svgEl = host.querySelector('svg');
  const list = $('#svgLayersList');
  list.innerHTML = '';
  if (!svgEl) return;

  const groups = Array.from(svgEl.querySelectorAll('g[id]'));
  groups.forEach((g) => {
    const row = document.createElement('div');
    row.className = 'svg-layer-item';
    row.innerHTML = `<span>&lt;g id="${escapeHtml(g.id)}"&gt;</span><button class="layer-mini-btn">Hide</button>`;
    const btn = row.querySelector('button');
    btn.onclick = () => {
      const hidden = g.style.display === 'none';
      g.style.display = hidden ? '' : 'none';
      btn.textContent = hidden ? 'Hide' : 'Show';
    };
    list.appendChild(row);
  });

  // Render quick tweet-inspired live pin buttons
  const pinsWrap = $('#svgQuickPins');
  pinsWrap.innerHTML = '';
  const quickActions = [
    {
      label: 'Change font to Syne',
      run: () => {
        $('#svgFontSelect').value = "'Syne', sans-serif";
        applySvgLiveOverrides();
      },
    },
    {
      label: 'Change colour to #BB800C',
      swatch: '#BB800C',
      run: () => {
        $$('#svgSwatches .swatch').forEach((s) => s.classList.remove('active'));
        const ochre = $('#svgSwatches .swatch[data-sleeve="#BB800C"]');
        if (ochre) ochre.classList.add('active');
        applySvgLiveOverrides();
      },
    },
    {
      label: 'Nano Banana #F4C430',
      swatch: '#F4C430',
      run: () => {
        $$('#svgSwatches .swatch').forEach((s) => s.classList.remove('active'));
        const ban = $('#svgSwatches .swatch[data-sleeve="#F4C430"]');
        if (ban) ban.classList.add('active');
        applySvgLiveOverrides();
      },
    },
  ];
  quickActions.forEach((act) => {
    const b = document.createElement('button');
    b.className = 'chip-btn';
    b.innerHTML = act.swatch
      ? `<span class="pin-swatch" style="display:inline-block;vertical-align:middle;margin-right:5px;background:${act.swatch}"></span>${act.label}`
      : act.label;
    b.onclick = act.run;
    pinsWrap.appendChild(b);
  });
}

function applySvgLiveOverrides() {
  if (!state.svgFromAi) {
    renderLocalLayeredSvg();
    return;
  }
  const svgEl = $('#svgStageInner svg');
  if (!svgEl) return;
  const font = $('#svgFontSelect').value;
  const title = $('#svgTitleInput').value.trim();
  const texts = Array.from(svgEl.querySelectorAll('text'));
  texts.forEach((t, idx) => {
    t.setAttribute('font-family', font);
    if (idx === 0 && title) t.textContent = title;
  });
  state.svgMarkup = $('#svgStageInner').innerHTML;
}

async function runNanoBananaLayeredSvg() {
  const btn = $('#runSvgBtn');
  btn.disabled = true;
  setStatus('#svgStatusMsg', '✦ Generating editable layered SVG via gemini-nano-banana-3 (task: svg_layering)…');
  try {
    const refImages = [];
    const frog = getSelectedFroggo();
    if (frog) {
      const fp = await imageUrlToBase64Parts(frog.url, 512);
      if (fp) refImages.push(fp);
    }
    const result = await callNanoBanana3({
      mode: 'svg_layering',
      prompt: $('#svgPromptInput').value.trim(),
      refImages,
      aspectRatio: '1:1',
      imageSize: '2K',
    });
    const svgItem = result.images?.find((im) => im.isSvg);
    if (!svgItem) throw new Error('Nano Banana 3 did not return an SVG vector layer.');
    const decoded = atob(svgItem.data);
    state.svgMarkup = decoded;
    state.svgFromAi = true;
    mountSvgMarkup(decoded);
    setStatus('#svgStatusMsg', '✓ Live editable Layered SVG generated! Inspect <g> groups or edit live typography below.', 'success');
    showToast('Nano Banana 3 Layered SVG generated!');
  } catch (err) {
    setStatus('#svgStatusMsg', err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

// ---------- DOWNLOAD HELPERS ----------

function downloadDataUrl(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function downloadSvgFile() {
  const blob = new Blob([state.svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  downloadDataUrl(url, `froggos-nb3-layered-${state.selectedFroggoId}.svg`);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Downloaded editable .SVG!');
}

async function downloadSvgAsPng() {
  const blob = new Blob([state.svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const c = document.createElement('canvas');
    c.width = 1800;
    c.height = 1800;
    c.getContext('2d').drawImage(img, 0, 0, 1800, 1800);
    downloadDataUrl(c.toDataURL('image/png'), `froggos-nb3-svg-poster-${state.selectedFroggoId}.png`);
    showToast('Exported crisp 1800×1800 PNG!');
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------- MODE & SOURCE SWITCHING ----------

function switchMode(mode) {
  state.mode = mode;
  $$('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  $('#stagePinEdit').classList.toggle('hidden', mode !== 'pin_edit');
  $('#stageLayerSplit').classList.toggle('hidden', mode !== 'layer_split');
  $('#stageIsolate').classList.toggle('hidden', mode !== 'isolate');
  $('#stageSvg').classList.toggle('hidden', mode !== 'svg_layering');

  $('#panelPinEdit').classList.toggle('hidden', mode !== 'pin_edit');
  $('#panelLayerSplit').classList.toggle('hidden', mode !== 'layer_split');
  $('#panelIsolate').classList.toggle('hidden', mode !== 'isolate');
  $('#panelSvg').classList.toggle('hidden', mode !== 'svg_layering');

  if (mode === 'layer_split') render3DLayerStack();
  if (mode === 'isolate' && !state.isolateDataUrl) runLocalFroggoCutout(false);
  if (mode === 'svg_layering' && !state.svgMarkup) renderLocalLayeredSvg();
}

function renderSourceTray() {
  const tray = $('#sourceTray');
  if (state.sourceTab === 'vinyl' || state.sourceTab === 'upload') {
    tray.classList.add('hidden');
    return;
  }
  tray.classList.remove('hidden');
  tray.innerHTML = '';
  if (state.sourceTab === 'museum') {
    state.artworks.forEach((a) => {
      const b = document.createElement('button');
      b.className = `tray-item ${a.slug === state.selectedArtworkSlug ? 'active' : ''}`;
      b.innerHTML = `<img src="${a.url}" alt="${escapeAttr(a.title)}" loading="lazy" /><span>${escapeHtml(a.title)}</span>`;
      b.onclick = () => {
        state.selectedArtworkSlug = a.slug;
        renderSourceTray();
        loadCurrentSourceToBase();
      };
      tray.appendChild(b);
    });
  } else if (state.sourceTab === 'froggo') {
    state.froggos.forEach((f) => {
      const b = document.createElement('button');
      b.className = `tray-item ${String(f.id) === String(state.selectedFroggoId) ? 'active' : ''}`;
      b.innerHTML = `<img src="${f.url}" alt="Froggo #${f.id}" loading="lazy" /><span>Froggo #${f.id}</span>`;
      b.onclick = () => {
        state.selectedFroggoId = String(f.id);
        renderSourceTray();
        renderFroggoPickers();
        loadCurrentSourceToBase();
      };
      tray.appendChild(b);
    });
  }
}

// ---------- WIRE EVENTS ----------

function wireEvents() {
  // Mode tabs
  $$('.mode-tab').forEach((b) => (b.onclick = () => switchMode(b.dataset.mode)));

  // Source tabs
  $$('.src-tab[data-src]').forEach((b) => {
    b.onclick = () => {
      state.sourceTab = b.dataset.src;
      $$('.src-tab[data-src]').forEach((t) => t.classList.toggle('active', t === b));
      renderSourceTray();
      loadCurrentSourceToBase();
    };
  });

  // Upload image
  $('#uploadInput').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      state.sourceTab = 'upload';
      $$('.src-tab[data-src]').forEach((t) => t.classList.remove('active'));
      renderSourceTray();
      const img = await loadImage(reader.result);
      drawImageToBaseCanvas(img, file.name.slice(0, 14));
      await buildLocalDemoLayers();
      $('#sourceMeta').textContent = `Uploaded: ${file.name} · Drop pins, paint a hard mask, or split into 3D layers`;
      showToast(`Loaded ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  // Key drawer
  $('#keyDrawerBtn').onclick = () => {
    $('#keyDrawer').classList.toggle('hidden');
    if (!$('#keyDrawer').classList.contains('hidden')) {
      $('#apiKeyInput').value = state.apiKey;
      $('#apiKeyInput').focus();
    }
  };
  $('#saveKeyBtn').onclick = () => {
    state.apiKey = $('#apiKeyInput').value.trim();
    if (state.apiKey) localStorage.setItem(KEY_STORAGE, state.apiKey);
    else localStorage.removeItem(KEY_STORAGE);
    updateKeyIndicator();
    $('#keyDrawer').classList.add('hidden');
    showToast(state.apiKey ? 'Gemini API key saved locally!' : 'Key cleared');
  };
  $('#clearKeyBtn').onclick = () => {
    state.apiKey = '';
    $('#apiKeyInput').value = '';
    localStorage.removeItem(KEY_STORAGE);
    updateKeyIndicator();
    showToast('Cleared saved API key');
  };

  // Pin vs Mask tool
  $('#toolPinBtn').onclick = () => {
    state.tool = 'pin';
    $('#toolPinBtn').classList.add('active');
    $('#toolMaskBtn').classList.remove('active');
    $('#maskOverlayCanvas').classList.add('hidden');
    $('#brushSizeWrap').classList.add('hidden');
  };
  $('#toolMaskBtn').onclick = () => {
    state.tool = 'mask';
    $('#toolMaskBtn').classList.add('active');
    $('#toolPinBtn').classList.remove('active');
    $('#maskOverlayCanvas').classList.remove('hidden');
    $('#brushSizeWrap').classList.remove('hidden');
    showToast('Paint over the region to edit — untouched pixels stay locked!');
  };
  $('#clearPinsBtn').onclick = () => {
    state.pins = [];
    clearMaskCanvas();
    renderPins();
    showToast('Cleared pins & mask');
  };

  // Click canvas to drop a pin
  $('#pinCanvasWrap').onclick = (e) => {
    if (state.tool !== 'pin') return;
    if (e.target.closest('.callout-pin')) return;
    const rect = $('#baseCanvas').getBoundingClientRect();
    const x = Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width));
    const y = Math.min(0.95, Math.max(0.05, (e.clientY - rect.top) / rect.height));
    state.pins.push({ id: state.nextPinId++, x, y, text: 'Edit this spot…', swatch: null });
    renderPins();
    const inputs = $$('#pinsList input');
    inputs[inputs.length - 1]?.focus();
    inputs[inputs.length - 1]?.select();
  };

  // Hard mask painting
  const maskCanvas = $('#maskOverlayCanvas');
  let painting = false;
  const paintAt = (e) => {
    const rect = maskCanvas.getBoundingClientRect();
    const scaleX = maskCanvas.width / rect.width;
    const scaleY = maskCanvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const r = Number($('#brushSize').value) * (scaleX * 0.7);
    const ctx = maskCanvas.getContext('2d');
    ctx.fillStyle = '#F4C430';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    state.hasMaskStroke = true;
  };
  maskCanvas.onpointerdown = (e) => {
    if (state.tool !== 'mask') return;
    painting = true;
    maskCanvas.setPointerCapture(e.pointerId);
    paintAt(e);
  };
  maskCanvas.onpointermove = (e) => {
    if (painting) paintAt(e);
  };
  maskCanvas.onpointerup = () => (painting = false);

  // Quick pin chips
  $$('.chip-btn[data-quick-pin]').forEach((b) => {
    b.onclick = () => {
      const txt = b.dataset.quickPin;
      state.pins.push({
        id: state.nextPinId++,
        x: 0.25 + Math.random() * 0.5,
        y: 0.25 + Math.random() * 0.5,
        text: txt,
        swatch: extractHex(txt),
      });
      renderPins();
    };
  });

  // Pin edit actions
  $('#runPinEditBtn').onclick = runNanoBananaPinEdit;
  $('#applyLocalPinDemoBtn').onclick = applyLocalPinDemo;
  $('#upscaleBtn').onclick = runNanoBananaUpscale;

  // 3D Layer controls
  $('#layerSpread').oninput = (e) => {
    state.layerSpread = Number(e.target.value);
    state.isExploded = state.layerSpread > 0;
    render3DLayerStack();
  };
  $('#layerTilt').oninput = (e) => {
    state.layerTilt = Number(e.target.value);
    render3DLayerStack();
  };
  $('#flatViewBtn').onclick = () => {
    state.isExploded = false;
    $('#flatViewBtn').classList.add('active');
    $('#explodedViewBtn').classList.remove('active');
    render3DLayerStack();
  };
  $('#explodedViewBtn').onclick = () => {
    state.isExploded = true;
    $('#explodedViewBtn').classList.add('active');
    $('#flatViewBtn').classList.remove('active');
    render3DLayerStack();
  };

  // Drag 3D viewport to orbit
  let orbiting = false;
  let orbitStartX = 0;
  let orbitStartTilt = 0;
  $('#layer3dViewport').onpointerdown = (e) => {
    orbiting = true;
    orbitStartX = e.clientX;
    orbitStartTilt = state.layerTilt;
  };
  window.addEventListener('pointermove', (e) => {
    if (!orbiting) return;
    const dx = e.clientX - orbitStartX;
    state.layerTilt = Math.max(-42, Math.min(42, Math.round(orbitStartTilt + dx * 0.25)));
    $('#layerTilt').value = String(state.layerTilt);
    render3DLayerStack();
  });
  window.addEventListener('pointerup', () => (orbiting = false));

  $('#froggoDepthSlider').oninput = (e) => {
    state.froggoDepth = Number(e.target.value);
    updateDepthLabel();
    render3DLayerStack();
  };
  $('#froggoXSlider').oninput = (e) => {
    state.froggoX = Number(e.target.value);
    render3DLayerStack();
  };
  $('#froggoYSlider').oninput = (e) => {
    state.froggoY = Number(e.target.value);
    render3DLayerStack();
  };
  $('#froggoScaleSlider').oninput = (e) => {
    state.froggoScale = Number(e.target.value);
    render3DLayerStack();
  };
  $('#runLayerSplitBtn').onclick = runNanoBananaLayerSplit;
  $('#exportCompositeBtn').onclick = exportLayerComposite;

  // Isolate RGBA controls
  $$('#stageIsolate .tool-btn[data-bg]').forEach((b) => {
    b.onclick = () => {
      $$('#stageIsolate .tool-btn[data-bg]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      $('#isolateViewport').className = `isolate-viewport bg-${b.dataset.bg}`;
    };
  });
  $$('.chip-btn[data-iso]').forEach((b) => {
    b.onclick = () => ($('#isolateTargetInput').value = b.dataset.iso);
  });
  $('#runIsolateBtn').onclick = runNanoBananaIsolate;
  $('#runLocalCutoutBtn').onclick = () => runLocalFroggoCutout(true);
  $('#downloadCutoutBtn').onclick = () => {
    if (!state.isolateDataUrl) return;
    downloadDataUrl(state.isolateDataUrl, `froggo-rgba-cutout-${state.selectedFroggoId}.png`);
    showToast('Downloaded transparent RGBA PNG!');
  };
  $('#sendCutoutTo3dBtn').onclick = () => {
    switchMode('layer_split');
    render3DLayerStack();
    showToast('Cutout loaded into 3D Layer Stack!');
  };

  // Layered SVG controls
  $('#runSvgBtn').onclick = runNanoBananaLayeredSvg;
  $('#svgTitleInput').oninput = applySvgLiveOverrides;
  $('#svgFontSelect').onchange = applySvgLiveOverrides;
  $$('#svgSwatches .swatch').forEach((s) => {
    s.onclick = () => {
      $$('#svgSwatches .swatch').forEach((x) => x.classList.remove('active'));
      s.classList.add('active');
      applySvgLiveOverrides();
    };
  });
  $('#downloadSvgBtn').onclick = downloadSvgFile;
  $('#downloadSvgPngBtn').onclick = downloadSvgAsPng;

  // Top export button adapts to active mode
  $('#exportMainBtn').onclick = () => {
    if (state.mode === 'layer_split') return exportLayerComposite();
    if (state.mode === 'isolate' && state.isolateDataUrl) {
      downloadDataUrl(state.isolateDataUrl, `froggo-rgba-${state.selectedFroggoId}.png`);
      return showToast('Downloaded RGBA PNG!');
    }
    if (state.mode === 'svg_layering') return downloadSvgAsPng();
    downloadDataUrl($('#baseCanvas').toDataURL('image/png'), `froggo-nb3-step-${state.activeStepIdx}.png`);
    showToast('Downloaded current step PNG!');
  };
}

// ---------- BOOT ----------

async function boot() {
  wireEvents();
  renderPins();
  await Promise.all([checkServerHealth(), loadAssets()]);

  // Support deep-link handoff from Museum Collaboratory: ?plate=<slug>&froggo=<id>
  const params = new URLSearchParams(location.search);
  const reqFroggo = params.get('froggo');
  const reqPlate = params.get('plate');
  if (reqFroggo && state.froggos.some((f) => String(f.id) === String(reqFroggo))) {
    state.selectedFroggoId = String(reqFroggo);
    renderFroggoPickers();
  }
  if (reqPlate && state.artworks.some((a) => a.slug === reqPlate)) {
    state.selectedArtworkSlug = reqPlate;
    state.sourceTab = 'museum';
    $$('.src-tab[data-src]').forEach((t) => t.classList.toggle('active', t.dataset.src === 'museum'));
    renderSourceTray();
    await loadCurrentSourceToBase();
    showToast(`Loaded museum plate + Froggo #${state.selectedFroggoId} from Collaboratory!`);
    return;
  }

  await renderVinylSceneToBase(true);
}

boot();
