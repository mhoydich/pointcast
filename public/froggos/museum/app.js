// Froggos × Museum Collaboratory — Wing II (16 Verified Public Domain Masterworks + 24 Tezos Froggos)
// 4 Art-History Poster Systems · 4 Froggo Glaze Modes · 3 Export Formats (4:5, 16:9, 9:16) · Banana 3 Handoff

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];

const FORMAT_SPECS = {
  '4:5': { w: 1080, h: 1350, label: '1080×1350', frameClass: '' },
  '16:9': { w: 1200, h: 675, label: '1200×675', frameClass: 'fmt-16x9' },
  '9:16': { w: 1080, h: 1920, label: '1080×1920', frameClass: 'fmt-9x16' },
};

const wallView = document.getElementById('wallView');
const studioView = document.getElementById('studioView');
const galleryGrid = document.getElementById('galleryGrid');
const posterFrame = document.getElementById('posterFrame');
const posterCanvas = document.getElementById('posterCanvas');
const ctx = posterCanvas.getContext('2d');

const plateStrip = document.getElementById('plateStrip');
const plateLicense = document.getElementById('plateLicense');
const museumWallLabel = document.getElementById('museumWallLabel');
const layerChips = document.getElementById('layerChips');
const froggoPicker = document.getElementById('froggoPicker');
const frogScale = document.getElementById('frogScale');
const flipFrogBtn = document.getElementById('flipFrogBtn');
const cutoutToggleBtn = document.getElementById('cutoutToggleBtn');
const addFrogBtn = document.getElementById('addFrogBtn');
const removeFrogBtn = document.getElementById('removeFrogBtn');
const headlineInput = document.getElementById('headlineInput');
const noteInput = document.getElementById('noteInput');
const pinToWallBtn = document.getElementById('pinToWallBtn');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const openBananaBtn = document.getElementById('openBananaBtn');
const postLoomBtn = document.getElementById('postLoomBtn');
const randomPairBtn = document.getElementById('randomPairBtn');
const exportPngBtn = document.getElementById('exportPngBtn');
const communityStrip = document.getElementById('communityStrip');
const communityList = document.getElementById('communityList');
const toastEl = document.getElementById('toast');

let artworks = [];
let froggoIds = [];
let froggoBase = './froggos';
const artImages = new Map();
const frogRawImages = new Map();
const frogCutoutCache = new Map();

// Active Studio Document State
let state = {
  plateIdx: 0,
  style: 'moma', // moma | litho | plate | zine
  treatment: 'archival', // archival | grain | duotone | riso
  format: '4:5', // 4:5 | 16:9 | 9:16
  glaze: 'original', // original | oil | woodblock | multiply
  headline: '',
  note: '',
  frogs: [
    { id: '1710', x: 0.72, y: 0.76, scale: 0.36, flip: false, cutout: true },
  ],
  selectedFrogIdx: 0,
};

let wallStyle = 'moma';
let wallWing = 'all';
let pinnedRemixes = [];
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Flood-fill corner chroma removal so flat-background Tezos Froggos sit seamlessly INSIDE museum paintings!
function getCutoutFroggo(id) {
  if (frogCutoutCache.has(id)) return frogCutoutCache.get(id);
  const img = frogRawImages.get(id);
  if (!img) return null;

  const w = 500;
  const h = 500;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0, w, h);

  const im = g.getImageData(0, 0, w, h);
  const d = im.data;
  const bgR = d[0], bgG = d[1], bgB = d[2];
  const visited = new Uint8Array(w * h);
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  const tol = 46;

  while (stack.length) {
    const idx = stack.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const p = idx * 4;
    const dr = d[p] - bgR;
    const dg = d[p + 1] - bgG;
    const db = d[p + 2] - bgB;
    if (dr * dr + dg * dg + db * db <= tol * tol) {
      d[p + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0 && !visited[idx - 1]) stack.push(idx - 1);
      if (x < w - 1 && !visited[idx + 1]) stack.push(idx + 1);
      if (y > 0 && !visited[idx - w]) stack.push(idx - w);
      if (y < h - 1 && !visited[idx + w]) stack.push(idx + w);
    }
  }

  g.putImageData(im, 0, 0);
  frogCutoutCache.set(id, c);
  return c;
}

// Subtle procedural museum paper texture tile
let grainPatternCanvas = null;
function getGrainCanvas() {
  if (grainPatternCanvas) return grainPatternCanvas;
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const g = c.getContext('2d');
  const im = g.createImageData(160, 160);
  for (let i = 0; i < im.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 48;
    im.data[i] = v;
    im.data[i + 1] = v - 2;
    im.data[i + 2] = v - 6;
    im.data[i + 3] = 22;
  }
  g.putImageData(im, 0, 0);
  grainPatternCanvas = c;
  return c;
}

function drawCover(targetCtx, img, x, y, w, h) {
  const ir = img.naturalWidth / img.naturalHeight;
  const rr = w / h;
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
  if (ir > rr) {
    sw = img.naturalHeight * rr;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / rr;
    sy = (img.naturalHeight - sh) / 2;
  }
  targetCtx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawWrapped(targetCtx, text, x, y, maxW, lineH, maxLines = 2) {
  const words = (text || '').split(/\s+/);
  let line = '';
  const lines = [];
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (targetCtx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((ln, i) => targetCtx.fillText(ln, x, y + i * lineH));
}

// Shared helper: render painting + Froggos with fine-art glaze modes inside artBox
function drawPaintingAndFroggos(targetCtx, artBox, plate, doc, s) {
  const artImg = artImages.get(plate.slug);
  targetCtx.save();
  targetCtx.beginPath();
  targetCtx.rect(artBox.x, artBox.y, artBox.w, artBox.h);
  targetCtx.clip();

  if (artImg) {
    if (doc.treatment === 'duotone') {
      targetCtx.filter = 'grayscale(100%) contrast(112%)';
    } else if (doc.treatment === 'riso') {
      targetCtx.filter = 'contrast(118%) saturate(132%)';
    }
    drawCover(targetCtx, artImg, artBox.x, artBox.y, artBox.w, artBox.h);
    targetCtx.filter = 'none';

    if (doc.treatment === 'duotone') {
      targetCtx.globalCompositeOperation = 'multiply';
      targetCtx.fillStyle = `${plate.accent}88`;
      targetCtx.fillRect(artBox.x, artBox.y, artBox.w, artBox.h);
      targetCtx.globalCompositeOperation = 'source-over';
    } else if (doc.treatment === 'riso') {
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.fillStyle = `${plate.accent}24`;
      targetCtx.fillRect(artBox.x, artBox.y, artBox.w, artBox.h);
      targetCtx.globalCompositeOperation = 'source-over';
    }
  }

  const glaze = doc.glaze || 'original';

  doc.frogs.forEach((f, idx) => {
    const fx = artBox.x + f.x * artBox.w;
    const fy = artBox.y + f.y * artBox.h;
    const size = f.scale * Math.min(artBox.w, artBox.h * 1.15);

    targetCtx.save();
    targetCtx.translate(fx, fy);
    if (f.flip) targetCtx.scale(-1, 1);

    // Apply requested Froggo glaze mode inside the painting
    if (glaze === 'oil') {
      targetCtx.filter = 'sepia(14%) saturate(92%) contrast(106%)';
    } else if (glaze === 'woodblock') {
      targetCtx.filter = 'contrast(124%) saturate(85%) sepia(18%)';
      targetCtx.globalCompositeOperation = 'darken';
    } else if (glaze === 'multiply') {
      targetCtx.globalCompositeOperation = 'multiply';
      targetCtx.filter = 'contrast(108%)';
    }

    if (f.cutout) {
      const cut = getCutoutFroggo(f.id);
      if (cut) {
        if (glaze === 'original' || glaze === 'oil') {
          targetCtx.shadowColor = 'rgba(15, 12, 8, 0.34)';
          targetCtx.shadowBlur = 24 * s;
          targetCtx.shadowOffsetY = 10 * s;
        }
        targetCtx.drawImage(cut, -size / 2, -size / 2, size, size);
        targetCtx.shadowBlur = 0;
        targetCtx.shadowOffsetY = 0;
      }
    } else {
      const raw = frogRawImages.get(f.id);
      if (raw) {
        targetCtx.filter = 'none';
        targetCtx.globalCompositeOperation = 'source-over';
        const pad = 12 * s;
        targetCtx.shadowColor = 'rgba(15, 12, 8, 0.28)';
        targetCtx.shadowBlur = 20 * s;
        targetCtx.fillStyle = '#FBF9F3';
        targetCtx.fillRect(-size / 2 - pad, -size / 2 - pad, size + pad * 2, size + pad * 2 + 24 * s);
        targetCtx.shadowBlur = 0;
        targetCtx.drawImage(raw, -size / 2, -size / 2, size, size);
        targetCtx.save();
        if (f.flip) targetCtx.scale(-1, 1);
        targetCtx.fillStyle = '#161513';
        targetCtx.font = `600 ${13 * s}px "JetBrains Mono", monospace`;
        targetCtx.textAlign = 'center';
        targetCtx.fillText(`FROGGO #${f.id}`, 0, size / 2 + 16 * s);
        targetCtx.restore();
      }
    }

    targetCtx.filter = 'none';
    targetCtx.globalCompositeOperation = 'source-over';

    if (doc.showGuides && idx === doc.selectedFrogIdx) {
      targetCtx.strokeStyle = '#FFCF37';
      targetCtx.lineWidth = 3 * s;
      targetCtx.setLineDash([10 * s, 8 * s]);
      targetCtx.strokeRect(-size / 2, -size / 2, size, size);
    }
    targetCtx.restore();
  });

  targetCtx.restore();

  targetCtx.strokeStyle = 'rgba(22, 21, 19, 0.22)';
  targetCtx.lineWidth = 2 * s;
  targetCtx.strokeRect(artBox.x, artBox.y, artBox.w, artBox.h);
}

// ---------- MULTI-FORMAT EXHIBITION RENDERER (4:5 Poster, 16:9 X Card, 9:16 Story) ----------
function renderPoster(targetCtx, W, H, doc) {
  const plate = artworks[doc.plateIdx] || artworks[0];
  if (!plate) return;
  const fmt = doc.format || '4:5';
  const frogList = doc.frogs.map((f) => `#${f.id}`).join(', ');
  const primaryFrog = frogRawImages.get(doc.frogs[0]?.id || plate.defaultFroggo);

  targetCtx.save();
  targetCtx.clearRect(0, 0, W, H);
  targetCtx.fillStyle = plate.paper || '#F7F4EC';
  targetCtx.fillRect(0, 0, W, H);

  let artBox;

  if (fmt === '16:9') {
    // 1200×675 Twitter/X Editorial Split Card
    const s = W / 1200;
    artBox = { x: 40 * s, y: 40 * s, w: 690 * s, h: H - 80 * s };
    drawPaintingAndFroggos(targetCtx, artBox, plate, doc, s);

    const rx = 762 * s;
    const rw = W - rx - 42 * s;

    // Accent bar on top-right
    targetCtx.fillStyle = plate.accent || '#2E5EAA';
    targetCtx.fillRect(rx, 40 * s, rw, 10 * s);

    targetCtx.fillStyle = '#161513';
    targetCtx.font = `600 ${13 * s}px "JetBrains Mono", monospace`;
    targetCtx.fillText(`MUSEUM COLLABORATORY · PLATE ${ROMAN[doc.plateIdx] || doc.plateIdx + 1}`, rx, 82 * s, rw);

    targetCtx.fillStyle = '#161513';
    targetCtx.font = doc.style === 'plate'
      ? `italic 400 ${54 * s}px "Instrument Serif", Georgia, serif`
      : `900 ${48 * s}px "Inter", sans-serif`;
    drawWrapped(targetCtx, (doc.headline || plate.headline).toUpperCase(), rx, 146 * s, rw, 52 * s, 2);

    targetCtx.strokeStyle = 'rgba(22,21,19,0.2)';
    targetCtx.lineWidth = 1.5 * s;
    targetCtx.beginPath();
    targetCtx.moveTo(rx, 224 * s);
    targetCtx.lineTo(rx + rw, 224 * s);
    targetCtx.stroke();

    targetCtx.fillStyle = '#161513';
    targetCtx.font = `800 ${19 * s}px "Inter", sans-serif`;
    drawWrapped(targetCtx, `${plate.artist} — ${plate.title} (${plate.year})`, rx, 260 * s, rw, 24 * s, 2);

    targetCtx.fillStyle = '#4B473F';
    targetCtx.font = `italic 400 ${22 * s}px "Instrument Serif", Georgia, serif`;
    drawWrapped(targetCtx, doc.note || plate.note, rx, 326 * s, rw, 27 * s, 3);

    // Bottom specimen stamp + provenance
    const stampSize = 114 * s;
    const sx = rx;
    const sy = H - 40 * s - stampSize;
    if (primaryFrog) {
      targetCtx.fillStyle = '#FFFFFF';
      targetCtx.strokeStyle = '#161513';
      targetCtx.lineWidth = 2 * s;
      targetCtx.fillRect(sx - 5 * s, sy - 5 * s, stampSize + 10 * s, stampSize + 10 * s);
      targetCtx.strokeRect(sx - 5 * s, sy - 5 * s, stampSize + 10 * s, stampSize + 10 * s);
      targetCtx.drawImage(primaryFrog, sx, sy, stampSize, stampSize);
    }

    const px = sx + stampSize + 18 * s;
    const pw = W - px - 40 * s;
    targetCtx.fillStyle = '#6A6459';
    targetCtx.font = `600 ${12 * s}px "JetBrains Mono", monospace`;
    drawWrapped(targetCtx, plate.museum, px, sy + 20 * s, pw, 17 * s, 2);
    drawWrapped(targetCtx, plate.license, px, sy + 64 * s, pw, 17 * s, 1);
    targetCtx.fillStyle = '#161513';
    targetCtx.fillText(`TEZOS FROGGOS ${frogList}`, px, sy + 94 * s, pw);
    targetCtx.fillStyle = plate.accent;
    targetCtx.fillText('pointcast.xyz/froggos/museum', px, sy + 114 * s, pw);

  } else if (fmt === '9:16') {
    // 1080×1920 Vertical Exhibition Story / TikTok Print
    const s = W / 1080;
    artBox = { x: 64 * s, y: 340 * s, w: W - 128 * s, h: 1120 * s };

    if (doc.style === 'litho') {
      targetCtx.fillStyle = plate.accent || '#2E5EAA';
      targetCtx.fillRect(0, 0, W, 300 * s);
      targetCtx.fillStyle = '#FBF8F0';
    } else {
      targetCtx.fillStyle = '#161513';
    }

    targetCtx.textAlign = 'center';
    targetCtx.font = `600 ${18 * s}px "JetBrains Mono", monospace`;
    targetCtx.fillText(`FROGGOS MUSEUM COLLABORATORY · PLATE ${ROMAN[doc.plateIdx] || doc.plateIdx + 1}`, W / 2, 118 * s);
    targetCtx.font = doc.style === 'plate'
      ? `italic 400 ${86 * s}px "Instrument Serif", Georgia, serif`
      : `900 ${82 * s}px "Inter", sans-serif`;
    targetCtx.fillText((doc.headline || plate.headline).toUpperCase(), W / 2, 232 * s, W - 110 * s);
    targetCtx.textAlign = 'left';

    drawPaintingAndFroggos(targetCtx, artBox, plate, doc, s);

    // Wall Label below painting
    const footY = artBox.y + artBox.h + 56 * s;
    const stampSize = 136 * s;
    const sx = W - 64 * s - stampSize;
    const sy = footY;
    if (primaryFrog) {
      targetCtx.fillStyle = '#FFFFFF';
      targetCtx.strokeStyle = '#161513';
      targetCtx.lineWidth = 2.5 * s;
      targetCtx.fillRect(sx - 6 * s, sy - 6 * s, stampSize + 12 * s, stampSize + 12 * s);
      targetCtx.strokeRect(sx - 6 * s, sy - 6 * s, stampSize + 12 * s, stampSize + 12 * s);
      targetCtx.drawImage(primaryFrog, sx, sy, stampSize, stampSize);
    }

    const textMaxW = sx - 64 * s - 28 * s;
    targetCtx.fillStyle = '#161513';
    targetCtx.font = `800 ${28 * s}px "Inter", sans-serif`;
    drawWrapped(targetCtx, `${plate.artist} — ${plate.title} (${plate.year})`, 64 * s, footY + 26 * s, textMaxW, 34 * s, 2);

    targetCtx.fillStyle = '#4B473F';
    targetCtx.font = `italic 400 ${28 * s}px "Instrument Serif", Georgia, serif`;
    drawWrapped(targetCtx, doc.note || plate.note, 64 * s, footY + 104 * s, textMaxW, 34 * s, 2);

    targetCtx.fillStyle = '#6A6459';
    targetCtx.font = `600 ${15 * s}px "JetBrains Mono", monospace`;
    targetCtx.fillText(`${plate.museum} · ${plate.license}`, 64 * s, H - 140 * s, W - 128 * s);
    targetCtx.fillStyle = plate.accent;
    targetCtx.fillText(`TEZOS FROGGOS ${frogList}  ·  pointcast.xyz/froggos/museum`, 64 * s, H - 108 * s, W - 128 * s);

  } else {
    // 1080×1350 Classic 4:5 Exhibition Poster
    const s = W / 1080;
    artBox = { x: 64 * s, y: 208 * s, w: W - 128 * s, h: 830 * s };
    if (doc.style === 'litho') {
      artBox = { x: 48 * s, y: 240 * s, w: W - 96 * s, h: 880 * s };
    } else if (doc.style === 'plate') {
      artBox = { x: 108 * s, y: 180 * s, w: W - 216 * s, h: 830 * s };
    } else if (doc.style === 'zine') {
      artBox = { x: 56 * s, y: 152 * s, w: W - 112 * s, h: 940 * s };
    }

    if (doc.style === 'moma') {
      targetCtx.fillStyle = '#161513';
      targetCtx.font = `600 ${17 * s}px "JetBrains Mono", monospace`;
      targetCtx.fillText(`MUSEUM COLLABORATORY · PLATE ${ROMAN[doc.plateIdx] || doc.plateIdx + 1}`, 64 * s, 68 * s);
      targetCtx.textAlign = 'right';
      targetCtx.fillStyle = plate.accent;
      targetCtx.fillText('PUBLIC DOMAIN × TEZOS FROGGOS', W - 64 * s, 68 * s);
      targetCtx.textAlign = 'left';

      targetCtx.strokeStyle = '#161513';
      targetCtx.lineWidth = 2.5 * s;
      targetCtx.beginPath();
      targetCtx.moveTo(64 * s, 86 * s);
      targetCtx.lineTo(W - 64 * s, 86 * s);
      targetCtx.stroke();

      targetCtx.fillStyle = '#161513';
      targetCtx.font = `900 ${78 * s}px "Inter", "Helvetica Neue", sans-serif`;
      targetCtx.fillText((doc.headline || plate.headline).toUpperCase(), 62 * s, 174 * s, W - 124 * s);
    } else if (doc.style === 'litho') {
      targetCtx.fillStyle = plate.accent || '#2E5EAA';
      targetCtx.fillRect(0, 0, W, 212 * s);
      targetCtx.fillStyle = '#FBF8F0';
      targetCtx.font = `600 ${16 * s}px "JetBrains Mono", monospace`;
      targetCtx.fillText(`${plate.museum.toUpperCase()} · ${plate.year}`, 48 * s, 56 * s);
      targetCtx.font = `900 ${86 * s}px "Inter", sans-serif`;
      targetCtx.fillText((doc.headline || plate.headline).toUpperCase(), 46 * s, 162 * s, W - 92 * s);
    } else if (doc.style === 'plate') {
      targetCtx.fillStyle = '#161513';
      targetCtx.textAlign = 'center';
      targetCtx.font = `600 ${16 * s}px "JetBrains Mono", monospace`;
      targetCtx.fillText(`CATALOGUE PLATE ${ROMAN[doc.plateIdx] || doc.plateIdx + 1} · ${plate.year}`, W / 2, 76 * s);
      targetCtx.font = `italic 400 ${66 * s}px "Instrument Serif", Georgia, serif`;
      targetCtx.fillText(doc.headline || plate.headline, W / 2, 146 * s, W - 160 * s);
      targetCtx.textAlign = 'left';
    } else if (doc.style === 'zine') {
      targetCtx.fillStyle = '#161513';
      targetCtx.font = `900 ${64 * s}px "Inter", sans-serif`;
      targetCtx.fillText((doc.headline || plate.headline).toUpperCase(), 56 * s, 112 * s, W - 300 * s);
      targetCtx.fillStyle = plate.accent;
      targetCtx.beginPath();
      targetCtx.roundRect(W - 256 * s, 54 * s, 200 * s, 44 * s, 22 * s);
      targetCtx.fill();
      targetCtx.fillStyle = '#FFFDF8';
      targetCtx.font = `700 ${16 * s}px "JetBrains Mono", monospace`;
      targetCtx.textAlign = 'center';
      targetCtx.fillText('COLLAB ZINE', W - 156 * s, 82 * s);
      targetCtx.textAlign = 'left';
    }

    drawPaintingAndFroggos(targetCtx, artBox, plate, doc, s);

    const footY = artBox.y + artBox.h + 36 * s;
    const leftX = doc.style === 'plate' ? 108 * s : doc.style === 'litho' ? 48 * s : 64 * s;
    const rightX = W - leftX;

    const stampSize = 112 * s;
    const sx = rightX - stampSize;
    const sy = footY - 8 * s;
    if (primaryFrog) {
      targetCtx.save();
      targetCtx.fillStyle = '#FFFFFF';
      targetCtx.strokeStyle = '#161513';
      targetCtx.lineWidth = 2 * s;
      targetCtx.fillRect(sx - 6 * s, sy - 6 * s, stampSize + 12 * s, stampSize + 12 * s);
      targetCtx.strokeRect(sx - 6 * s, sy - 6 * s, stampSize + 12 * s, stampSize + 12 * s);
      targetCtx.drawImage(primaryFrog, sx, sy, stampSize, stampSize);
      targetCtx.restore();
    }

    const textMaxW = sx - leftX - 28 * s;
    targetCtx.fillStyle = '#161513';
    targetCtx.font = `800 ${26 * s}px "Inter", sans-serif`;
    targetCtx.fillText(`${plate.artist} — ${plate.title} (${plate.year})`, leftX, footY + 18 * s, textMaxW);

    targetCtx.fillStyle = '#4B473F';
    targetCtx.font = `italic 400 ${24 * s}px "Instrument Serif", Georgia, serif`;
    drawWrapped(targetCtx, doc.note || plate.note, leftX, footY + 54 * s, textMaxW, 28 * s, 2);

    targetCtx.fillStyle = '#6A6459';
    targetCtx.font = `600 ${13.5 * s}px "JetBrains Mono", monospace`;
    targetCtx.fillText(`${plate.museum} · ${plate.accession}`, leftX, H - 64 * s, textMaxW);
    targetCtx.fillText(`${plate.license}  ·  TEZOS FROGGOS ${frogList}`, leftX, H - 40 * s, textMaxW);
  }

  // Subtle tactile archival paper grain over full poster
  if (doc.treatment !== 'archival' || doc.style === 'plate' || doc.style === 'zine') {
    const pat = targetCtx.createPattern(getGrainCanvas(), 'repeat');
    if (pat) {
      targetCtx.fillStyle = pat;
      targetCtx.fillRect(0, 0, W, H);
    }
  }

  targetCtx.restore();
  return artBox;
}

let lastArtBox = { x: 64, y: 208, w: 952, h: 830 };

function redrawStudio() {
  const spec = FORMAT_SPECS[state.format] || FORMAT_SPECS['4:5'];
  if (posterCanvas.width !== spec.w || posterCanvas.height !== spec.h) {
    posterCanvas.width = spec.w;
    posterCanvas.height = spec.h;
  }
  posterFrame.className = `poster-frame ${spec.frameClass}`.trim();
  exportPngBtn.textContent = `↓ Export ${spec.label} PNG`;
  lastArtBox = renderPoster(ctx, spec.w, spec.h, { ...state, showGuides: true }) || lastArtBox;
}

// ---------- BUILD GALLERY WALL (WITH WING FILTERS) ----------
function renderGalleryWall() {
  galleryGrid.innerHTML = '';

  const curated = artworks
    .map((plate, i) => ({ plate, i }))
    .filter(({ plate }) => wallWing === 'all' || plate.wing === wallWing)
    .map(({ plate, i }) => ({
      doc: {
        plateIdx: i,
        style: wallStyle,
        treatment: wallStyle === 'zine' ? 'riso' : wallStyle === 'plate' ? 'grain' : 'archival',
        format: '4:5',
        glaze: 'original',
        headline: plate.headline,
        note: plate.note,
        frogs: [{ id: plate.defaultFroggo, x: i % 2 === 0 ? 0.72 : 0.28, y: 0.76, scale: 0.37, flip: i % 2 === 1, cutout: true }],
        selectedFrogIdx: 0,
      },
      pinned: false,
      label: plate.museum.includes('MoMA')
        ? 'MoMA PD'
        : plate.museum.includes('Metropolitan')
        ? 'Met CC0'
        : plate.museum.includes('Chicago')
        ? 'AIC CC0'
        : 'PD-US',
    }));

  const allEntries = [
    ...(wallWing === 'all'
      ? pinnedRemixes.map((r, i) => ({ doc: r, pinned: true, label: `Remix #${i + 1}` }))
      : []),
    ...curated,
  ];

  allEntries.forEach(({ doc, pinned, label }) => {
    const plate = artworks[doc.plateIdx];
    if (!plate) return;
    const card = document.createElement('article');
    card.className = 'wall-card';

    const c = document.createElement('canvas');
    c.width = 540;
    c.height = 675;
    renderPoster(c.getContext('2d'), 540, 675, { ...doc, format: '4:5', showGuides: false });

    const meta = document.createElement('div');
    meta.className = 'wall-card-meta';
    meta.innerHTML = `
      <div>
        <div class="wall-card-title">${doc.headline}</div>
        <div class="wall-card-sub">${plate.artist} · Froggo ${doc.frogs.map((f) => '#' + f.id).join(' ')}</div>
      </div>
      <span class="wall-card-tag">${pinned ? '📌 ' : ''}${label}</span>
    `;

    card.appendChild(c);
    card.appendChild(meta);
    card.addEventListener('click', () => {
      state = JSON.parse(JSON.stringify(doc));
      syncStudioUI();
      switchView('studio');
    });
    galleryGrid.appendChild(card);
  });
}

// ---------- LIVE #FROGGOS LOOM COLLABORATORY STRIP ----------
function encodeRemixHash(doc) {
  return btoa(unescape(encodeURIComponent(JSON.stringify({
    p: doc.plateIdx,
    s: doc.style,
    t: doc.treatment,
    fmt: doc.format || '4:5',
    g: doc.glaze || 'original',
    h: doc.headline,
    n: doc.note,
    f: doc.frogs,
  }))));
}

function decodeRemixHash(b64) {
  const parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
  const idx = Math.min(artworks.length - 1, Math.max(0, parsed.p ?? 0));
  const plate = artworks[idx] || artworks[0];
  return {
    plateIdx: idx,
    style: parsed.s || 'moma',
    treatment: parsed.t || 'archival',
    format: FORMAT_SPECS[parsed.fmt] ? parsed.fmt : '4:5',
    glaze: parsed.g || 'original',
    headline: parsed.h || plate.headline,
    note: parsed.n || plate.note,
    frogs: Array.isArray(parsed.f) && parsed.f.length
      ? parsed.f
      : [{ id: plate.defaultFroggo, x: 0.72, y: 0.76, scale: 0.36, flip: false, cutout: true }],
    selectedFrogIdx: 0,
  };
}

async function loadCommunityRemixes() {
  if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') return;
  try {
    const res = await fetch('/api/loom?to=%23froggos&limit=30');
    if (!res.ok) return;
    const data = await res.json();
    const msgs = Array.isArray(data) ? data : (data.messages || data.items || []);
    const remixes = [];
    for (const m of msgs) {
      const txt = String(m.text || m.body || '');
      const match = /#collab=([A-Za-z0-9+/=]+)/.exec(txt);
      if (!match) continue;
      try {
        const doc = decodeRemixHash(match[1]);
        remixes.push({ doc, who: m.from || m.author || 'curator' });
      } catch {}
      if (remixes.length >= 8) break;
    }
    if (!remixes.length) return;
    communityStrip.classList.remove('hidden');
    communityList.innerHTML = '';
    remixes.forEach(({ doc, who }) => {
      const btn = document.createElement('button');
      btn.className = 'community-chip';
      btn.textContent = `🎨 ${doc.headline} · @${who}`;
      btn.onclick = () => {
        state = JSON.parse(JSON.stringify(doc));
        syncStudioUI();
        switchView('studio');
      };
      communityList.appendChild(btn);
    });
  } catch {}
}

// ---------- STUDIO UI SYNC ----------
function syncStudioUI() {
  const plate = artworks[state.plateIdx];
  if (!plate) return;

  plateLicense.textContent = plate.license;
  museumWallLabel.innerHTML = `
    <strong>${plate.artist}, <em>${plate.title}</em> (${plate.year})</strong>
    <div>${plate.medium} · ${plate.museum}</div>
    <div class="acc">${plate.accession}</div>
  `;

  headlineInput.value = state.headline;
  noteInput.value = state.note;

  document.querySelectorAll('#plateStrip .plate-thumb').forEach((el, i) => {
    el.classList.toggle('active', i === state.plateIdx);
  });
  document.querySelectorAll('#studioStyleGroup .seg').forEach((el) => {
    el.classList.toggle('active', el.dataset.style === state.style);
  });
  document.querySelectorAll('#treatmentGroup .seg').forEach((el) => {
    el.classList.toggle('active', el.dataset.treat === state.treatment);
  });
  document.querySelectorAll('#glazeGroup .seg').forEach((el) => {
    el.classList.toggle('active', el.dataset.glaze === (state.glaze || 'original'));
  });
  document.querySelectorAll('.format-bar .seg').forEach((el) => {
    el.classList.toggle('active', el.dataset.format === (state.format || '4:5'));
  });

  layerChips.innerHTML = '';
  state.frogs.forEach((f, idx) => {
    const chip = document.createElement('button');
    chip.className = `layer-chip ${idx === state.selectedFrogIdx ? 'active' : ''}`;
    chip.innerHTML = `<img src="${froggoBase}/${f.id}.png" alt="#${f.id}" /><span>#${f.id}</span>`;
    chip.addEventListener('click', () => {
      state.selectedFrogIdx = idx;
      syncStudioUI();
    });
    layerChips.appendChild(chip);
  });

  const activeFrog = state.frogs[state.selectedFrogIdx] || state.frogs[0];
  if (activeFrog) {
    frogScale.value = activeFrog.scale;
    cutoutToggleBtn.classList.toggle('active', activeFrog.cutout);
    cutoutToggleBtn.textContent = activeFrog.cutout ? '✂ Cutout' : '▣ Raw Frame';
    document.querySelectorAll('#froggoPicker .frog-btn').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === activeFrog.id);
    });
  }

  redrawStudio();
}

function switchView(view) {
  document.querySelectorAll('.view-tab').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  wallView.classList.toggle('hidden', view !== 'wall');
  studioView.classList.toggle('hidden', view !== 'studio');
  if (view === 'studio') redrawStudio();
  else renderGalleryWall();
}

// ---------- DIRECT CANVAS DRAG & WHEEL FOR FROGGOS (ALL 3 FORMATS!) ----------
let dragging = false;
let dragOffset = { x: 0, y: 0 };

function canvasCoords(ev) {
  const r = posterCanvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * posterCanvas.width,
    y: ((ev.clientY - r.top) / r.height) * posterCanvas.height,
  };
}

posterCanvas.addEventListener('pointerdown', (e) => {
  posterCanvas.setPointerCapture(e.pointerId);
  const pt = canvasCoords(e);
  for (let i = state.frogs.length - 1; i >= 0; i--) {
    const f = state.frogs[i];
    const fx = lastArtBox.x + f.x * lastArtBox.w;
    const fy = lastArtBox.y + f.y * lastArtBox.h;
    const half = (f.scale * Math.min(lastArtBox.w, lastArtBox.h * 1.15)) / 2;
    if (Math.abs(pt.x - fx) <= half && Math.abs(pt.y - fy) <= half) {
      state.selectedFrogIdx = i;
      dragging = true;
      dragOffset = { x: pt.x - fx, y: pt.y - fy };
      syncStudioUI();
      return;
    }
  }
});

posterCanvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const pt = canvasCoords(e);
  const f = state.frogs[state.selectedFrogIdx];
  if (!f) return;
  f.x = Math.max(0.05, Math.min(0.95, (pt.x - dragOffset.x - lastArtBox.x) / lastArtBox.w));
  f.y = Math.max(0.08, Math.min(0.94, (pt.y - dragOffset.y - lastArtBox.y) / lastArtBox.h));
  redrawStudio();
});

const stopDrag = () => { dragging = false; };
posterCanvas.addEventListener('pointerup', stopDrag);
posterCanvas.addEventListener('pointercancel', stopDrag);

posterCanvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const f = state.frogs[state.selectedFrogIdx];
  if (!f) return;
  f.scale = Math.max(0.14, Math.min(0.72, f.scale - e.deltaY * 0.0005));
  frogScale.value = f.scale;
  redrawStudio();
}, { passive: false });

// ---------- WIRE CONTROLS ----------
document.querySelectorAll('.view-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.querySelectorAll('#wingFilterGroup .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    wallWing = btn.dataset.wing;
    document.querySelectorAll('#wingFilterGroup .seg').forEach((b) => b.classList.toggle('active', b === btn));
    renderGalleryWall();
  });
});

document.querySelectorAll('#wallStyleGroup .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    wallStyle = btn.dataset.style;
    document.querySelectorAll('#wallStyleGroup .seg').forEach((b) => b.classList.toggle('active', b === btn));
    renderGalleryWall();
  });
});

document.querySelectorAll('.format-bar .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.format = btn.dataset.format;
    syncStudioUI();
  });
});

document.querySelectorAll('#studioStyleGroup .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.style = btn.dataset.style;
    syncStudioUI();
  });
});

document.querySelectorAll('#treatmentGroup .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.treatment = btn.dataset.treat;
    syncStudioUI();
  });
});

document.querySelectorAll('#glazeGroup .seg').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.glaze = btn.dataset.glaze;
    syncStudioUI();
  });
});

frogScale.addEventListener('input', () => {
  const f = state.frogs[state.selectedFrogIdx];
  if (f) { f.scale = Number(frogScale.value); redrawStudio(); }
});

flipFrogBtn.addEventListener('click', () => {
  const f = state.frogs[state.selectedFrogIdx];
  if (f) { f.flip = !f.flip; redrawStudio(); }
});

cutoutToggleBtn.addEventListener('click', () => {
  const f = state.frogs[state.selectedFrogIdx];
  if (f) { f.cutout = !f.cutout; syncStudioUI(); }
});

addFrogBtn.addEventListener('click', () => {
  if (state.frogs.length >= 4) { showToast('Max 4 Froggos per poster plate'); return; }
  const nextId = froggoIds[Math.floor(Math.random() * froggoIds.length)] || '420';
  state.frogs.push({
    id: nextId,
    x: 0.25 + Math.random() * 0.5,
    y: 0.52 + Math.random() * 0.3,
    scale: 0.30,
    flip: Math.random() < 0.5,
    cutout: true,
  });
  state.selectedFrogIdx = state.frogs.length - 1;
  syncStudioUI();
  showToast(`Added Froggo #${nextId} to the painting`);
});

removeFrogBtn.addEventListener('click', () => {
  if (state.frogs.length <= 1) { showToast('Keep at least one Froggo in the painting'); return; }
  state.frogs.splice(state.selectedFrogIdx, 1);
  state.selectedFrogIdx = Math.max(0, state.selectedFrogIdx - 1);
  syncStudioUI();
});

headlineInput.addEventListener('input', () => { state.headline = headlineInput.value; redrawStudio(); });
noteInput.addEventListener('input', () => { state.note = noteInput.value; redrawStudio(); });

pinToWallBtn.addEventListener('click', () => {
  pinnedRemixes.unshift(JSON.parse(JSON.stringify(state)));
  if (pinnedRemixes.length > 8) pinnedRemixes.pop();
  wallWing = 'all';
  document.querySelectorAll('#wingFilterGroup .seg').forEach((b) => b.classList.toggle('active', b.dataset.wing === 'all'));
  showToast('Pinned your remix to the Gallery Wall!');
  switchView('wall');
});

copyLinkBtn.addEventListener('click', async () => {
  const payload = encodeRemixHash(state);
  const url = `${location.origin}${location.pathname}#collab=${payload}`;
  history.replaceState(null, '', `#collab=${payload}`);
  try { await navigator.clipboard.writeText(url); } catch {}
  showToast('Copied Collaboratory remix link!');
});

openBananaBtn.addEventListener('click', () => {
  const plate = artworks[state.plateIdx];
  const frogId = state.frogs[0]?.id || plate?.defaultFroggo || '1710';
  const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  const base = isLocal ? 'http://127.0.0.1:4323/' : '/froggos/banana/';
  const target = `${base}?plate=${encodeURIComponent(plate.slug)}&froggo=${encodeURIComponent(frogId)}`;
  window.open(target, '_blank', 'noopener');
});

postLoomBtn.addEventListener('click', async () => {
  const payload = encodeRemixHash(state);
  const url = `${location.origin}/froggos/museum/#collab=${payload}`;
  const plate = artworks[state.plateIdx];
  const frogId = state.frogs[0]?.id || '1710';
  const text = `🏛️ ${state.headline || plate.headline} (${plate.artist} × Froggo #${frogId}) — remix: ${url}`;
  try {
    const res = await fetch('/api/loom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: '#froggos', from: `froggo-${frogId}`, text }),
    });
    if (res.ok) {
      showToast('Posted museum remix to #froggos Loom!');
      loadCommunityRemixes();
    } else {
      try { await navigator.clipboard.writeText(text); } catch {}
      showToast('Copied Loom post text to clipboard!');
    }
  } catch {
    try { await navigator.clipboard.writeText(text); } catch {}
    showToast('Copied Loom post text to clipboard!');
  }
});

randomPairBtn.addEventListener('click', () => {
  const idx = Math.floor(Math.random() * artworks.length);
  const plate = artworks[idx];
  const styles = ['moma', 'litho', 'plate', 'zine'];
  const glazes = ['original', 'oil', 'woodblock'];
  const f1 = froggoIds[Math.floor(Math.random() * froggoIds.length)];
  state = {
    plateIdx: idx,
    style: styles[Math.floor(Math.random() * styles.length)],
    treatment: 'archival',
    format: state.format || '4:5',
    glaze: glazes[Math.floor(Math.random() * glazes.length)],
    headline: plate.headline,
    note: `${plate.title} (${plate.year}) — curated with Tezos Froggo #${f1}.`,
    frogs: [{ id: f1, x: 0.28 + Math.random() * 0.44, y: 0.72, scale: 0.36, flip: Math.random() < 0.5, cutout: true }],
    selectedFrogIdx: 0,
  };
  syncStudioUI();
  switchView('studio');
});

exportPngBtn.addEventListener('click', () => {
  const spec = FORMAT_SPECS[state.format] || FORMAT_SPECS['4:5'];
  const exp = document.createElement('canvas');
  exp.width = spec.w;
  exp.height = spec.h;
  renderPoster(exp.getContext('2d'), spec.w, spec.h, { ...state, showGuides: false });
  const plate = artworks[state.plateIdx];
  const fmtTag = state.format.replace(':', 'x');
  const a = document.createElement('a');
  a.download = `froggos-${plate.slug}-${state.frogs[0]?.id || '1710'}-${fmtTag}.png`;
  a.href = exp.toDataURL('image/png');
  a.click();
  showToast(`Exported ${spec.label} PNG (${a.download})`);
});

// ---------- BOOTSTRAP ----------
async function loadFroggoManifest() {
  const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  const order = isLocal ? ['./froggos', '../plop/froggos'] : ['../plop/froggos', './froggos'];
  for (const base of order) {
    try {
      const r = await fetch(`${base}/manifest.json`);
      if (r.ok) {
        froggoBase = base;
        return await r.json();
      }
    } catch {}
  }
  froggoBase = '../plop/froggos';
  return { ids: ['1710', '420', '2360', '1648', '294', '777', '1482', '2078'] };
}

async function init() {
  const [arts, manifest] = await Promise.all([
    fetch('./artworks/artworks.json').then((r) => r.json()),
    loadFroggoManifest(),
  ]);
  artworks = arts;
  froggoIds = manifest.ids || ['1710', '420', '2360', '1648', '294', '777', '1482', '2078'];

  await Promise.all([
    ...artworks.map((a) => loadImage(a.file).then((img) => artImages.set(a.slug, img)).catch(() => {})),
    ...froggoIds.map((id) => loadImage(`${froggoBase}/${id}.png`).then((img) => frogRawImages.set(id, img)).catch(() => {})),
  ]);

  artworks.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.className = 'plate-thumb';
    btn.title = `${p.artist} — ${p.title} (${p.museum})`;
    btn.innerHTML = `<img src="${p.file}" alt="${p.title}" loading="lazy" />`;
    btn.addEventListener('click', () => {
      state.plateIdx = idx;
      state.headline = p.headline;
      state.note = p.note;
      syncStudioUI();
    });
    plateStrip.appendChild(btn);
  });

  froggoIds.forEach((id) => {
    const btn = document.createElement('button');
    btn.className = 'frog-btn';
    btn.dataset.id = id;
    btn.title = `Froggo #${id}`;
    btn.innerHTML = `<img src="${froggoBase}/${id}.png" alt="Froggo #${id}" loading="lazy" />`;
    btn.addEventListener('click', () => {
      const f = state.frogs[state.selectedFrogIdx];
      if (f) { f.id = id; syncStudioUI(); }
    });
    froggoPicker.appendChild(btn);
  });

  const first = artworks[0];
  state.headline = first.headline;
  state.note = first.note;
  state.frogs = [{ id: first.defaultFroggo, x: 0.72, y: 0.76, scale: 0.37, flip: false, cutout: true }];

  loadCommunityRemixes();

  if (location.hash.startsWith('#collab=')) {
    try {
      state = decodeRemixHash(location.hash.slice(8));
      syncStudioUI();
      switchView('studio');
      return;
    } catch {}
  }

  syncStudioUI();
  renderGalleryWall();
}

init();
