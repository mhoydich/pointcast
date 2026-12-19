/**
 * PointCast Signal — Pure-JS Spec-Compliant QR Code Encoder (Versions 1..10, ECC Level L)
 *
 * Generates real scannable QR matrices and SVG strings with zero external packages,
 * plus an Offline Animated QR Fountain chunker/reassembler (`PF1:i/n:chunk`) for
 * passing Relay Capsules or offline WebRTC offers camera-to-screen.
 */

// GF(256) with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
}

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (const b of data) {
    const factor = b ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    for (let j = 0; j < ecLen; j++) {
      res[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return res;
}

// QR Version table (ECC Level L): [version, size, totalDataCodewords, ecPerBlock, [[numBlocks, dataCodewordsPerBlock], ...], alignmentCenters]
const QR_VERSIONS_L = [
  null,
  { v: 1, size: 21, cap: 17, ec: 7, blocks: [[1, 19]], align: [] },
  { v: 2, size: 25, cap: 32, ec: 10, blocks: [[1, 34]], align: [6, 18] },
  { v: 3, size: 29, cap: 53, ec: 15, blocks: [[1, 55]], align: [6, 22] },
  { v: 4, size: 33, cap: 78, ec: 20, blocks: [[1, 80]], align: [6, 26] },
  { v: 5, size: 37, cap: 106, ec: 26, blocks: [[1, 108]], align: [6, 30] },
  { v: 6, size: 41, cap: 134, ec: 18, blocks: [[2, 68]], align: [6, 34] },
  { v: 7, size: 45, cap: 154, ec: 20, blocks: [[2, 78]], align: [6, 22, 38] },
  { v: 8, size: 49, cap: 192, ec: 24, blocks: [[2, 97]], align: [6, 24, 42] },
  { v: 9, size: 53, cap: 230, ec: 30, blocks: [[2, 116]], align: [6, 26, 46] },
  { v: 10, size: 57, cap: 271, ec: 18, blocks: [[2, 68], [2, 69]], align: [6, 28, 50] },
];

// Format info strings for ECC Level L (01) and Mask 0..7 (pre-computed with BCH(15,5) + 0x5412 mask)
const FORMAT_INFO_L = [
  0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976,
];

// Version info bits for versions 7..10
const VERSION_INFO = {
  7: 0x07c94,
  8: 0x085bc,
  9: 0x09a99,
  10: 0x0a4d3,
};

function selectVersion(byteLen) {
  for (let v = 1; v < QR_VERSIONS_L.length; v++) {
    if (byteLen <= QR_VERSIONS_L[v].cap) return QR_VERSIONS_L[v];
  }
  throw new Error(`QR payload too large (${byteLen} bytes > 271 byte limit)`);
}

function buildCodewords(bytes, spec) {
  const totalData = spec.blocks.reduce((sum, [n, c]) => sum + n * c, 0);
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  // Byte mode indicator: 0100
  pushBits(0b0100, 4);
  // Character count indicator (8 bits for v1..9, 16 bits for v10+)
  pushBits(bytes.length, spec.v >= 10 ? 16 : 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminator up to 4 zero bits
  const maxBits = totalData * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = new Uint8Array(totalData);
  let byteIdx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let b = 0; b < 8; b++) v = (v << 1) | bits[i + b];
    data[byteIdx++] = v;
  }
  let padToggle = 0;
  while (byteIdx < totalData) {
    data[byteIdx++] = padToggle++ % 2 === 0 ? 0xec : 0x11;
  }

  // Split into RS blocks & interleave
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (const [count, cwLen] of spec.blocks) {
    for (let i = 0; i < count; i++) {
      const slice = data.subarray(offset, offset + cwLen);
      offset += cwLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, spec.ec));
    }
  }

  const out = [];
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ec; i++) {
    for (const blk of ecBlocks) out.push(blk[i]);
  }
  return new Uint8Array(out);
}

function createEmptyGrid(size) {
  return {
    size,
    modules: Array.from({ length: size }, () => new Uint8Array(size)),
    isFunction: Array.from({ length: size }, () => new Uint8Array(size)),
  };
}

function setFunc(grid, r, c, dark) {
  grid.modules[r][c] = dark ? 1 : 0;
  grid.isFunction[r][c] = 1;
}

function drawFinder(grid, top, left) {
  const { size } = grid;
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = top + dr;
      const c = left + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
      const dark = dist !== 2 && dist !== 4;
      setFunc(grid, r, c, dark);
    }
  }
}

function drawAlignment(grid, centerR, centerC) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dist = Math.max(Math.abs(dr), Math.abs(dc));
      setFunc(grid, centerR + dr, centerC + dc, dist !== 1);
    }
  }
}

function drawFormatBits(grid, mask) {
  const bits = FORMAT_INFO_L[mask];
  const s = grid.size;
  for (let i = 0; i <= 5; i++) setFunc(grid, 8, i, (bits >> (14 - i)) & 1);
  setFunc(grid, 8, 7, (bits >> 8) & 1);
  setFunc(grid, 8, 8, (bits >> 7) & 1);
  setFunc(grid, 7, 8, (bits >> 6) & 1);
  for (let i = 9; i < 15; i++) setFunc(grid, 14 - i, 8, (bits >> (14 - i)) & 1);

  for (let i = 0; i < 8; i++) setFunc(grid, 8, s - 1 - i, (bits >> i) & 1);
  for (let i = 8; i < 15; i++) setFunc(grid, s - 15 + i, 8, (bits >> i) & 1);
  setFunc(grid, s - 8, 8, 1); // Dark module
}

function drawVersionBits(grid, version) {
  const bits = VERSION_INFO[version];
  if (!bits) return;
  const s = grid.size;
  for (let i = 0; i < 18; i++) {
    const dark = (bits >> i) & 1;
    const a = s - 11 + (i % 3);
    const b = Math.floor(i / 3);
    setFunc(grid, a, b, dark);
    setFunc(grid, b, a, dark);
  }
}

const MASK_FNS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function penaltyScore(modules) {
  const s = modules.length;
  let score = 0;
  // Adjacent same-color runs
  for (let r = 0; r < s; r++) {
    let runColor = modules[r][0];
    let runLen = 1;
    for (let c = 1; c < s; c++) {
      if (modules[r][c] === runColor) {
        runLen++;
        if (runLen === 5) score += 3;
        else if (runLen > 5) score += 1;
      } else {
        runColor = modules[r][c];
        runLen = 1;
      }
    }
  }
  for (let c = 0; c < s; c++) {
    let runColor = modules[0][c];
    let runLen = 1;
    for (let r = 1; r < s; r++) {
      if (modules[r][c] === runColor) {
        runLen++;
        if (runLen === 5) score += 3;
        else if (runLen > 5) score += 1;
      } else {
        runColor = modules[r][c];
        runLen = 1;
      }
    }
  }
  // 2x2 blocks
  for (let r = 0; r < s - 1; r++) {
    for (let c = 0; c < s - 1; c++) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        score += 3;
      }
    }
  }
  return score;
}

export function encodeQR(text) {
  const bytes = typeof text === 'string' ? new TextEncoder().encode(text) : new Uint8Array(text);
  const spec = selectVersion(bytes.length);
  const codewords = buildCodewords(bytes, spec);

  const base = createEmptyGrid(spec.size);
  drawFinder(base, 0, 0);
  drawFinder(base, 0, spec.size - 7);
  drawFinder(base, spec.size - 7, 0);

  // Timing patterns
  for (let i = 8; i < spec.size - 8; i++) {
    setFunc(base, 6, i, i % 2 === 0);
    setFunc(base, i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = spec.align;
  for (let i = 0; i < centers.length; i++) {
    for (let j = 0; j < centers.length; j++) {
      const isCorner =
        (i === 0 && j === 0) ||
        (i === 0 && j === centers.length - 1) ||
        (i === centers.length - 1 && j === 0);
      if (!isCorner) drawAlignment(base, centers[i], centers[j]);
    }
  }

  // Reserve format & version areas before placing data
  drawFormatBits(base, 0);
  drawVersionBits(base, spec.v);

  // Place data bits in standard upward/downward zigzag
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let right = spec.size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let vert = 0; vert < spec.size; vert++) {
      const r = upward ? spec.size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!base.isFunction[r][c]) {
          let dark = 0;
          if (bitIdx < totalBits) {
            dark = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          base.modules[r][c] = dark;
        }
      }
    }
  }

  // Pick the lowest-penalty mask
  let bestMask = 0;
  let bestScore = Infinity;
  let bestModules = null;

  for (let m = 0; m < 8; m++) {
    const candidate = {
      size: spec.size,
      modules: base.modules.map((row) => new Uint8Array(row)),
      isFunction: base.isFunction,
    };
    const fn = MASK_FNS[m];
    for (let r = 0; r < spec.size; r++) {
      for (let c = 0; c < spec.size; c++) {
        if (!candidate.isFunction[r][c] && fn(r, c)) {
          candidate.modules[r][c] ^= 1;
        }
      }
    }
    drawFormatBits(candidate, m);
    const score = penaltyScore(candidate.modules);
    if (score < bestScore) {
      bestScore = score;
      bestMask = m;
      bestModules = candidate.modules;
    }
  }

  return {
    version: spec.v,
    size: spec.size,
    mask: bestMask,
    modules: bestModules,
  };
}

export function renderQRSvg(text, { fg = '#111317', bg = '#f4efe4', quiet = 3, pixelSize = 220 } = {}) {
  const qr = encodeQR(text);
  const dim = qr.size + quiet * 2;
  const paths = [];
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.modules[r][c]) {
        paths.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${pixelSize}" height="${pixelSize}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${dim}" height="${dim}" fill="${bg}"/><path d="${paths.join('')}" fill="${fg}"/></svg>`;
}

// ============================================================================
// Offline Animated QR Fountain (splits larger signed payloads into scannable frames)
// ============================================================================

export function splitIntoFountainFrames(payloadText, maxChunkLen = 170) {
  const id = Math.random().toString(36).slice(2, 6).toUpperCase();
  const chunks = [];
  for (let i = 0; i < payloadText.length; i += maxChunkLen) {
    chunks.push(payloadText.slice(i, i + maxChunkLen));
  }
  return chunks.map((chunk, idx) => `PF1|${id}|${idx + 1}/${chunks.length}|${chunk}`);
}

export class FountainReassembler {
  constructor() {
    this.sessions = new Map();
  }

  ingest(frameText) {
    if (!frameText.startsWith('PF1|')) {
      return { complete: true, text: frameText, progress: 1, total: 1 };
    }
    const firstBar = frameText.indexOf('|');
    const secondBar = frameText.indexOf('|', firstBar + 1);
    const thirdBar = frameText.indexOf('|', secondBar + 1);
    if (secondBar < 0 || thirdBar < 0) return { complete: false, error: 'malformed frame' };

    const id = frameText.slice(firstBar + 1, secondBar);
    const [idxStr, totalStr] = frameText.slice(secondBar + 1, thirdBar).split('/');
    const idx = parseInt(idxStr, 10);
    const total = parseInt(totalStr, 10);
    const chunk = frameText.slice(thirdBar + 1);

    if (!this.sessions.has(id)) {
      this.sessions.set(id, { total, parts: new Map() });
    }
    const sess = this.sessions.get(id);
    sess.parts.set(idx, chunk);

    if (sess.parts.size === sess.total) {
      let full = '';
      for (let i = 1; i <= sess.total; i++) full += sess.parts.get(i) || '';
      this.sessions.delete(id);
      return { complete: true, text: full, progress: sess.total, total: sess.total };
    }
    return { complete: false, progress: sess.parts.size, total: sess.total };
  }
}
