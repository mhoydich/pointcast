// Hand-painted watercolor & gouache coastal flora for "The Blue"
// Eriogonum parvifolium (coast buckwheat), Eriogonum fasciculatum (California buckwheat),
// coastal dune grass drifts, and soft marine-mist scrub silhouettes.

import * as THREE from './vendor/three.module.min.js';

// ---------------------------------------------------------------------------
// Deterministic PRNG & Color Helpers
// ---------------------------------------------------------------------------

function hashSeed(seed) {
  if (typeof seed === 'number' && Number.isFinite(seed)) {
    return (Math.floor(seed * 2654435761) >>> 0) || 1;
  }
  const str = String(seed ?? 'parvifolium');
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1;
}

function createRng(seed) {
  let a = hashSeed(seed);
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Lightweight Self-Contained BufferGeometry Merger & Vertex Color Helpers
// ---------------------------------------------------------------------------

function mergeGeometries(geometries) {
  const valid = geometries.filter(Boolean);
  if (valid.length === 0) return new THREE.BufferGeometry();

  let totalVerts = 0;
  let totalIndices = 0;
  let hasColor = false;

  for (let i = 0; i < valid.length; i++) {
    const g = valid[i];
    const pos = g.getAttribute('position');
    if (!pos) continue;
    totalVerts += pos.count;
    totalIndices += g.index ? g.index.count : pos.count;
    if (g.getAttribute('color')) hasColor = true;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = hasColor ? new Float32Array(totalVerts * 3) : null;
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (let i = 0; i < valid.length; i++) {
    const g = valid[i];
    const pos = g.getAttribute('position');
    if (!pos) continue;
    const norm = g.getAttribute('normal');
    const uv = g.getAttribute('uv');
    const col = g.getAttribute('color');
    const count = pos.count;

    positions.set(pos.array, vOffset * 3);
    if (norm) {
      normals.set(norm.array, vOffset * 3);
    } else {
      for (let k = 0; k < count; k++) {
        normals[(vOffset + k) * 3 + 1] = 1;
      }
    }
    if (uv) {
      uvs.set(uv.array, vOffset * 2);
    }
    if (colors) {
      if (col) {
        colors.set(col.array, vOffset * 3);
      } else {
        for (let k = 0; k < count * 3; k++) {
          colors[vOffset * 3 + k] = 1;
        }
      }
    }

    if (g.index) {
      const idxArr = g.index.array;
      for (let k = 0; k < idxArr.length; k++) {
        indices[iOffset + k] = idxArr[k] + vOffset;
      }
      iOffset += idxArr.length;
    } else {
      for (let k = 0; k < count; k++) {
        indices[iOffset + k] = vOffset + k;
      }
      iOffset += count;
    }

    vOffset += count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  if (colors) {
    merged.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

function setGeometryVertexColor(geom, colorHex, variation = 0, rng = null) {
  const pos = geom.getAttribute('position');
  if (!pos) return geom;
  const base = new THREE.Color(colorHex);
  const arr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const jitter = variation && rng ? (rng() - 0.5) * variation : 0;
    arr[i * 3] = clamp(base.r + jitter, 0, 1);
    arr[i * 3 + 1] = clamp(base.g + jitter, 0, 1);
    arr[i * 3 + 2] = clamp(base.b + jitter, 0, 1);
  }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

function setGeometryGradientVertexColor(geom, bottomHex, midHex, topHex, yMin, yMax) {
  const pos = geom.getAttribute('position');
  if (!pos) return geom;
  const cBot = new THREE.Color(bottomHex);
  const cMid = new THREE.Color(midHex);
  const cTop = new THREE.Color(topHex);
  const tmp = new THREE.Color();
  const arr = new Float32Array(pos.count * 3);
  const span = yMax - yMin || 1;

  for (let i = 0; i < pos.count; i++) {
    const t = clamp((pos.getY(i) - yMin) / span, 0, 1);
    if (t < 0.5) {
      tmp.copy(cBot).lerp(cMid, t * 2);
    } else {
      tmp.copy(cMid).lerp(cTop, (t - 0.5) * 2);
    }
    arr[i * 3] = tmp.r;
    arr[i * 3 + 1] = tmp.g;
    arr[i * 3 + 2] = tmp.b;
  }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

// ---------------------------------------------------------------------------
// Watercolor & Gouache 2D Canvas Painting Primitives
// ---------------------------------------------------------------------------

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function bleedTransparentEdges(ctx, w, h, passes = 2) {
  if (!ctx || typeof ctx.getImageData !== 'function') return;
  const img = ctx.getImageData(0, 0, w, h);
  const data = img.data;
  const copy = new Uint8ClampedArray(data);

  for (let pass = 0; pass < passes; pass++) {
    copy.set(data);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = (y * w + x) * 4;
        if (copy[idx + 3] > 6) continue;

        let r = 0, g = 0, b = 0, weight = 0;
        const nOffsets = [-4, 4, -w * 4, w * 4, -w * 4 - 4, -w * 4 + 4, w * 4 - 4, w * 4 + 4];
        for (let k = 0; k < nOffsets.length; k++) {
          const nIdx = idx + nOffsets[k];
          const na = copy[nIdx + 3];
          if (na > 20) {
            r += copy[nIdx] * na;
            g += copy[nIdx + 1] * na;
            b += copy[nIdx + 2] * na;
            weight += na;
          }
        }
        if (weight > 0) {
          data[idx] = Math.round(r / weight);
          data[idx + 1] = Math.round(g / weight);
          data[idx + 2] = Math.round(b / weight);
        }
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

function finalizeTexture(canvas, ctx, { bleed = true, linearFilter = true } = {}) {
  if (bleed && ctx) {
    bleedTransparentEdges(ctx, canvas.width, canvas.height, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  if (linearFilter) {
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
  }
  tex.needsUpdate = true;
  return tex;
}

function traceOrganicOval(ctx, cx, cy, rx, ry, rot, rng, wobble = 0.14, steps = 14) {
  ctx.beginPath();
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const n = 1 + (rng() - 0.5) * 2 * wobble;
    const lx = Math.cos(a) * rx * n;
    const ly = Math.sin(a) * ry * n;
    const ca = Math.cos(rot);
    const sa = Math.sin(rot);
    pts.push([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);
  }
  for (let i = 0; i < steps; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % steps];
    const mx = (p0[0] + p1[0]) * 0.5;
    const my = (p0[1] + p1[1]) * 0.5;
    if (i === 0) {
      const prev = pts[steps - 1];
      ctx.moveTo((prev[0] + p0[0]) * 0.5, (prev[1] + p0[1]) * 0.5);
    }
    ctx.quadraticCurveTo(p0[0], p0[1], mx, my);
  }
  ctx.closePath();
}

function paintWatercolorBlob(ctx, cx, cy, rx, ry, rot, fillColor, rimColor, alpha, rng, wobble = 0.14) {
  ctx.save();
  const layers = 3;
  for (let i = 0; i < layers; i++) {
    const ox = (rng() - 0.5) * rx * 0.18;
    const oy = (rng() - 0.5) * ry * 0.18;
    const s = 0.92 + rng() * 0.16;
    traceOrganicOval(ctx, cx + ox, cy + oy, rx * s, ry * s, rot + (rng() - 0.5) * 0.15, rng, wobble, 12);
    ctx.globalAlpha = alpha * (0.48 + i * 0.18);
    ctx.fillStyle = fillColor;
    ctx.fill();
  }
  if (rimColor) {
    traceOrganicOval(ctx, cx, cy, rx * 0.98, ry * 0.98, rot, rng, wobble * 0.9, 12);
    ctx.globalAlpha = alpha * 0.22;
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = Math.max(0.7, Math.min(rx, ry) * 0.1);
    ctx.stroke();
  }
  ctx.restore();
}

function applyPaperTooth(ctx, w, h, rng, count = 420, strength = 0.075) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 0.7 + rng() * 2.5;
    const light = rng() > 0.46;
    ctx.fillStyle = light ? 'rgba(253, 248, 236, 1)' : 'rgba(84, 68, 54, 1)';
    ctx.globalAlpha = (0.35 + rng() * 0.65) * strength;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Texture 1: Eriogonum parvifolium Leaf Cluster (512x512)
// Airy hand-painted coastal olive-sage (#627455-#7c8b6d) oval-to-rolled leaves
// on slender weathered coastal cinnamon-gray-brown twigs with warm sepia shading
// ---------------------------------------------------------------------------

function paintParvLeaf(ctx, x, y, len, wid, angle, variant, rng) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Airy coastal olive-sage palette with delicate warm sepia shading (no heavy dark ink!)
  let bodyCol = '#6c7d5e';
  let midCol = '#7c8b6d';
  let baseCol = '#5c6d4f';
  let hlCol = '#a4b195';
  let sepiaEdge = 'rgba(92, 76, 58, 0.20)';
  let veinCol = 'rgba(86, 74, 58, 0.22)';

  if (variant === 'darkOlive') {
    bodyCol = '#627455';
    midCol = '#718262';
    baseCol = '#556549';
    hlCol = '#93a184';
  } else if (variant === 'underside') {
    // Pale felted coastal sage-silver curled underside
    bodyCol = '#aeb9a1';
    midCol = '#c0cab3';
    baseCol = '#8c997f';
    hlCol = '#d8dfd0';
    sepiaEdge = 'rgba(104, 96, 80, 0.16)';
    veinCol = 'rgba(108, 102, 86, 0.18)';
  } else if (variant === 'rusty') {
    // Soft muted weathered terracotta-rose aged leaf accent (gentle, never harsh red)
    bodyCol = '#a46450';
    midCol = '#b8765f';
    baseCol = '#844c3c';
    hlCol = '#d5a080';
    sepiaEdge = 'rgba(98, 58, 44, 0.22)';
    veinCol = 'rgba(94, 58, 44, 0.20)';
  }

  const tipNarrow = variant === 'underside' ? 0.54 : 0.64 + rng() * 0.14;
  const tipJitter = (rng() - 0.5) * wid * 0.1;
  const drawLeafShape = (scale = 1, ox = 0, oy = 0) => {
    const L = len * scale;
    const W = wid * scale;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.bezierCurveTo(
      ox + L * 0.18, oy - W * 0.90,
      ox + L * 0.66, oy - W * tipNarrow,
      ox + L, oy + tipJitter * scale
    );
    ctx.bezierCurveTo(
      ox + L * 0.66, oy + W * tipNarrow,
      ox + L * 0.18, oy + W * 0.90,
      ox, oy
    );
    ctx.closePath();
  };

  // Delicate outer wet-on-wet watercolor bleed halo
  drawLeafShape(1.06, -0.5, 0);
  ctx.fillStyle = midCol;
  ctx.globalAlpha = 0.24;
  ctx.fill();

  // Main watercolor pigment wash
  drawLeafShape(1.0, 0, 0);
  const grad = ctx.createLinearGradient(0, -wid * 0.55, len, wid * 0.55);
  grad.addColorStop(0, baseCol);
  grad.addColorStop(0.32, bodyCol);
  grad.addColorStop(0.76, midCol);
  grad.addColorStop(1, hlCol);
  ctx.fillStyle = grad;
  ctx.globalAlpha = 0.90;
  ctx.fill();

  // Soft mottled pigment dabs inside clipped leaf silhouette
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 4; i++) {
    const dx = len * (0.18 + rng() * 0.66);
    const dy = (rng() - 0.5) * wid * 0.66;
    const dr = wid * (0.25 + rng() * 0.34);
    ctx.fillStyle = i % 2 === 0 ? hlCol : baseCol;
    ctx.globalAlpha = variant === 'rusty' ? 0.22 : 0.17;
    ctx.beginPath();
    ctx.ellipse(dx, dy, dr * 1.18, dr * 0.72, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  if (variant === 'rusty') {
    for (let s = 0; s < 2; s++) {
      ctx.fillStyle = '#cfa874';
      ctx.globalAlpha = 0.44;
      ctx.beginPath();
      ctx.arc(len * (0.36 + rng() * 0.34), (rng() - 0.5) * wid * 0.42, wid * (0.13 + rng() * 0.09), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Sunlit rolled margin highlight along upper edge
  ctx.strokeStyle = hlCol;
  ctx.globalAlpha = 0.44;
  ctx.lineWidth = Math.max(1.1, wid * 0.11);
  ctx.beginPath();
  ctx.moveTo(len * 0.16, -wid * 0.44);
  ctx.quadraticCurveTo(len * 0.52, -wid * 0.56, len * 0.88, -wid * 0.12);
  ctx.stroke();
  ctx.restore();

  // Subtle warm sepia watercolor drying edge (never heavy black cartoon outline!)
  drawLeafShape(0.99, 0, 0);
  ctx.strokeStyle = sepiaEdge;
  ctx.globalAlpha = 1.0;
  ctx.lineWidth = Math.max(0.8, wid * 0.055);
  ctx.stroke();

  // Delicate whisper-soft botanical midrib
  ctx.strokeStyle = veinCol;
  ctx.lineWidth = Math.max(0.7, wid * 0.045);
  ctx.beginPath();
  ctx.moveTo(len * 0.08, 0);
  ctx.quadraticCurveTo(len * 0.46, (rng() - 0.5) * wid * 0.1, len * 0.84, 0);
  ctx.stroke();

  ctx.restore();
}

function buildParvLeafClusterTexture() {
  const W = 512, H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('parv-leaf-cluster-v2');

  // Slender weathered coastal cinnamon-gray-brown twigs radiating from bottom-center
  const twigs = [
    [[256, 492], [250, 392], [236, 265], [220, 128]],
    [[252, 412], [190, 330], [128, 236], [88, 168]],
    [[248, 378], [326, 314], [386, 224], [426, 154]],
    [[238, 286], [176, 204], [142, 118]],
    [[242, 264], [312, 188], [358, 108]],
  ];

  // Draw fine naturally tapered twigs in muted coastal cinnamon-gray-brown (#7a5a48 -> #655246)
  for (let t = 0; t < twigs.length; t++) {
    const pts = twigs[t];
    const baseWidth = t === 0 ? 5.6 : 3.6;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const strokePath = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
        const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last[0], last[1]);
    };

    strokePath();
    ctx.strokeStyle = '#655246';
    ctx.lineWidth = baseWidth;
    ctx.globalAlpha = 0.88;
    ctx.stroke();

    strokePath();
    ctx.strokeStyle = '#7a5a48';
    ctx.lineWidth = baseWidth * 0.62;
    ctx.globalAlpha = 0.78;
    ctx.stroke();

    strokePath();
    ctx.strokeStyle = '#a38a78';
    ctx.lineWidth = baseWidth * 0.26;
    ctx.globalAlpha = 0.42;
    ctx.stroke();
    ctx.restore();
  }

  const leafQueue = [];
  let rustyBudget = 3;

  for (let t = 0; t < twigs.length; t++) {
    const pts = twigs[t];
    const nodes = t === 0 ? 6 : 4;
    for (let n = 0; n < nodes; n++) {
      const f = (n + 0.42) / (nodes + 0.15);
      const segF = f * (pts.length - 1);
      const idx = Math.min(pts.length - 2, Math.floor(segF));
      const localF = segF - idx;
      const nx = lerp(pts[idx][0], pts[idx + 1][0], localF);
      const ny = lerp(pts[idx][1], pts[idx + 1][1], localF);
      const dirAngle = Math.atan2(pts[idx + 1][1] - pts[idx][1], pts[idx + 1][0] - pts[idx][0]);

      const count = 3 + (rng() > 0.52 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const side = (k % 2 === 0 ? 1 : -1) * (0.45 + rng() * 0.92);
        const angle = dirAngle + side + (rng() - 0.5) * 0.34;
        const scale = (0.76 + rng() * 0.46) * (1.06 - f * 0.24);
        let variant = rng() > 0.46 ? 'olive' : 'darkOlive';
        if (rng() < 0.22) variant = 'underside';
        if (rustyBudget > 0 && n >= 1 && rng() < 0.08) {
          variant = 'rusty';
          rustyBudget--;
        }
        leafQueue.push({
          x: nx + (rng() - 0.5) * 9,
          y: ny + (rng() - 0.5) * 9,
          len: 56 * scale,
          wid: 25 * scale,
          angle,
          variant,
          depth: variant === 'darkOlive' ? 0 : variant === 'olive' ? 1 : 2,
        });
      }
    }
  }

  if (rustyBudget > 1) {
    const pickA = leafQueue[Math.floor(leafQueue.length * 0.38)];
    const pickB = leafQueue[Math.floor(leafQueue.length * 0.74)];
    if (pickA) { pickA.variant = 'rusty'; pickA.depth = 2; }
    if (pickB) { pickB.variant = 'rusty'; pickB.depth = 2; }
  }

  leafQueue.sort((a, b) => a.depth - b.depth);
  for (let i = 0; i < leafQueue.length; i++) {
    const lf = leafQueue[i];
    paintParvLeaf(ctx, lf.x, lf.y, lf.len, lf.wid, lf.angle, lf.variant, rng);
  }

  applyPaperTooth(ctx, W, H, rng, 560, 0.07);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 2: Eriogonum parvifolium Bud Rosette Cluster (256x256)
// Tight pale greenish-cream & dusty-rose watercolor bud rosette for 3D cluster
// (Opaque center region [0.34..0.66] doubles cleanly as core-sphere texture!)
// ---------------------------------------------------------------------------

function buildParvFlowerBudTexture() {
  const W = 256, H = 256;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('parv-flower-bud-rosette-v2');
  const cx = 128, cy = 128;

  // Soft opaque sage-blush watercolor base cushion in center
  paintWatercolorBlob(ctx, cx, cy, 82, 80, 0.1, '#ced4bc', null, 0.96, rng, 0.12);
  paintWatercolorBlob(ctx, cx - 4, cy - 4, 72, 70, -0.2, '#dde0ca', '#a3ab90', 0.9, rng, 0.12);

  // Ring of 8 outer tight buds + 4 central tight rose-green buds forming scalloped rosette
  const buds = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (rng() - 0.5) * 0.25;
    const r = 56 + rng() * 18;
    buds.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, rad: 25 + rng() * 7, rose: rng() });
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const r = 18 + rng() * 14;
    buds.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, rad: 26 + rng() * 6, rose: rng() + 0.15 });
  }

  for (let i = 0; i < buds.length; i++) {
    const b = buds[i];
    const baseCol = b.rose > 0.52 ? '#e3bac2' : '#e2e6cf';
    const rimCol = b.rose > 0.52 ? '#bc848f' : '#a1aa8f';
    paintWatercolorBlob(ctx, b.x, b.y, b.rad, b.rad * 0.92, rng() * Math.PI, baseCol, rimCol, 0.96, rng, 0.12);

    ctx.save();
    ctx.fillStyle = b.rose > 0.36 ? '#dda3b0' : '#f4f1e4';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.arc(b.x - b.rad * 0.18, b.y - b.rad * 0.2, b.rad * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  applyPaperTooth(ctx, W, H, rng, 240, 0.065);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 3: Eriogonum parvifolium Multi-Floret Watercolor Rosette (512x512)
// Lush circular cluster of 7-9 delicate creamy-white & blush-pink star florets
// painted for outward-facing cupped 3D rosettes (zero intersecting planes!).
// Central [0.34..0.66] is opaque warm blush-cream so core sphere shares it cleanly.
// ---------------------------------------------------------------------------

function paintParvFloret(ctx, x, y, size, rot, blushAmt, lightFactor, rng) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  const petals = rng() > 0.32 ? 6 : 5;
  for (let p = 0; p < petals; p++) {
    const a = (p / petals) * Math.PI * 2 + (rng() - 0.5) * 0.16;
    const px = Math.cos(a) * size * 0.54;
    const py = Math.sin(a) * size * 0.54;
    const isBlush = rng() < blushAmt;

    let col = '#f7f3e9';
    if (isBlush) {
      col = lightFactor > 0.55 ? '#f2d3d8' : '#e8bcc5';
    } else if (lightFactor < 0.42) {
      col = '#eae4d7';
    } else if (lightFactor > 0.70) {
      col = '#fdfaf2';
    }

    // Soft translucent petal under-wash
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.94;
    ctx.beginPath();
    ctx.ellipse(px, py, size * 0.54, size * 0.35, a, 0, Math.PI * 2);
    ctx.fill();

    // Gentle blush watercolor flush on petal tips
    if (isBlush || rng() < blushAmt * 0.55) {
      ctx.fillStyle = '#e0a5b1';
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.ellipse(px * 1.15, py * 1.15, size * 0.30, size * 0.20, a, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle sunlit ivory gouache dab on upper petals
    if (lightFactor > 0.52 && rng() > 0.45) {
      ctx.fillStyle = '#fffdf8';
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.ellipse(px * 0.85, py * 0.85, size * 0.24, size * 0.14, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Pale celadon-cream floret throat
  ctx.fillStyle = lightFactor > 0.5 ? '#e3e6cc' : '#cfd0b8';
  ctx.globalAlpha = 0.82;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Whisper-delicate warm sepia-rose shadow arc for crisp floret separation
  ctx.strokeStyle = 'rgba(136, 100, 96, 0.18)';
  ctx.lineWidth = Math.max(0.8, size * 0.065);
  ctx.beginPath();
  ctx.arc(size * 0.05, size * 0.07, size * 0.46, 0.2, Math.PI * 1.1);
  ctx.stroke();

  // Tiny nestled inner ruby-rose pollen fleck deep in some floret centers
  if (rng() < 0.55) {
    ctx.fillStyle = '#b72748';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.arc((rng() - 0.5) * size * 0.22, (rng() - 0.5) * size * 0.22, Math.max(2.2, size * 0.095), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function buildParvFlowerBloomTexture() {
  const W = 512, H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('parv-flower-rosette-bloom-v3');
  const cx = 256, cy = 256;

  // 1. Soft opaque blush-cream-sage watercolor cushion at center (guarantees solid core-sphere UVs!)
  paintWatercolorBlob(ctx, cx + 6, cy + 8, 162, 158, 0.15, '#e2ddd0', null, 0.94, rng, 0.12);
  paintWatercolorBlob(ctx, cx - 6, cy - 6, 148, 144, -0.2, '#f3ece2', '#d7c0c2', 0.92, rng, 0.12);

  // 2. Outer scalloped wreath of 8 star florets creating a fluffy organic botanical edge
  const florets = [];
  const outerCount = 8;
  for (let i = 0; i < outerCount; i++) {
    const a = (i / outerCount) * Math.PI * 2 + (rng() - 0.5) * 0.22;
    const dist = 114 + rng() * 30;
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist;
    const light = clamp(0.58 - ((x - cx) * 0.45 + (y - cy) * 0.55) / 260 + (rng() - 0.5) * 0.16, 0.25, 0.92);
    florets.push({ x, y, size: 54 + rng() * 14, rot: rng() * Math.PI * 2, blush: 0.62, light });
  }

  // 3. Inner crown of 5 lush overlapping cream-and-blush star florets
  const innerCount = 5;
  for (let i = 0; i < innerCount; i++) {
    const a = (i / innerCount) * Math.PI * 2 + 0.35 + (rng() - 0.5) * 0.28;
    const dist = 34 + rng() * 34;
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist;
    const light = clamp(0.68 - ((x - cx) * 0.4 + (y - cy) * 0.5) / 260 + (rng() - 0.5) * 0.14, 0.38, 0.96);
    florets.push({ x, y, size: 58 + rng() * 14, rot: rng() * Math.PI * 2, blush: 0.48, light });
  }

  // Center jewel floret
  florets.push({
    x: cx + (rng() - 0.5) * 14,
    y: cy + (rng() - 0.5) * 14,
    size: 62,
    rot: rng() * Math.PI * 2,
    blush: 0.52,
    light: 0.82,
  });

  for (let i = 0; i < florets.length; i++) {
    const fl = florets[i];
    paintParvFloret(ctx, fl.x, fl.y, fl.size, fl.rot, fl.blush, fl.light, rng);
  }

  // Soft sunlit watercolor highlight dabs across the rosette crown
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const x = cx - 24 + (rng() - 0.5) * 180;
    const y = cy - 24 + (rng() - 0.5) * 180;
    ctx.fillStyle = '#fffdf7';
    ctx.globalAlpha = 0.28 + rng() * 0.22;
    ctx.beginPath();
    ctx.ellipse(x, y, 8 + rng() * 9, 5 + rng() * 6, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  applyPaperTooth(ctx, W, H, rng, 460, 0.06);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 4: Eriogonum parvifolium Rust / Spent Rosette (384x384)
// Warm cinnamon-terracotta & dusty-rose dried autumn florets
// ---------------------------------------------------------------------------

function buildParvFlowerRustTexture() {
  const W = 384, H = 384;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('parv-flower-rust-rosette-v2');
  const cx = 192, cy = 192;

  // Opaque warm terracotta-cinnamon center cushion
  paintWatercolorBlob(ctx, cx + 4, cy + 5, 118, 114, 0.1, '#8c513a', null, 0.95, rng, 0.14);
  paintWatercolorBlob(ctx, cx - 4, cy - 4, 108, 104, -0.2, '#a66449', '#75402c', 0.92, rng, 0.14);

  const palette = ['#a46045', '#92523a', '#b67358', '#bd8572', '#cda086', '#844b35'];

  // Outer scalloped dried papery florets + inner dried cushion
  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 9 : 6;
    const rBase = ring === 0 ? 86 : 34;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.4 + (rng() - 0.5) * 0.24;
      const dist = rBase + rng() * 20;
      const x = cx + Math.cos(a) * dist;
      const y = cy + Math.sin(a) * dist;
      const fSize = 32 + rng() * 10;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rng() * Math.PI * 2);
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2 + (rng() - 0.5) * 0.2;
        const col = palette[Math.floor(rng() * palette.length)];
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.ellipse(Math.cos(pa) * fSize * 0.45, Math.sin(pa) * fSize * 0.45, fSize * 0.44, fSize * 0.28, pa, 0, Math.PI * 2);
        ctx.fill();
      }
      // Papery warm tan edge glint
      ctx.strokeStyle = 'rgba(218, 186, 158, 0.36)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(-2, -2, fSize * 0.42, Math.PI * 0.9, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();
    }
  }

  applyPaperTooth(ctx, W, H, rng, 380, 0.08);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 5: Parvifolium Eggs & Miniature Caterpillar Overlay (256x256)
// Tiny pearlescent ivory eggs & a camouflaged blush-cream El Segundo blue larva
// ---------------------------------------------------------------------------

function buildParvEggCaterpillarTexture() {
  const W = 256, H = 256;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('parv-egg-caterpillar-v2');

  paintWatercolorBlob(ctx, 128, 134, 58, 46, -0.15, '#d8bcba', null, 0.18, rng, 0.18);

  const segCount = 9;
  const curvePts = [];
  for (let i = 0; i < segCount; i++) {
    const t = i / (segCount - 1);
    const a = lerp(-2.35, 0.55, t);
    curvePts.push([
      118 + Math.cos(a) * 44,
      138 + Math.sin(a) * 32,
      lerp(11.5, 16.2, Math.sin(t * Math.PI)) * (i === 0 ? 0.85 : 1),
    ]);
  }

  ctx.save();
  for (let i = 0; i < curvePts.length; i++) {
    const [x, y, r] = curvePts[i];
    ctx.fillStyle = 'rgba(116, 84, 78, 0.22)';
    ctx.beginPath();
    ctx.arc(x + 3, y + 4, r * 0.94, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 0; i < curvePts.length; i++) {
    const [x, y, r] = curvePts[i];
    paintWatercolorBlob(ctx, x, y, r * 1.06, r * 0.92, i * 0.3, '#f3e5db', '#c8a3a2', 0.92, rng, 0.1);
    ctx.save();
    ctx.fillStyle = '#dca2ac';
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.ellipse(x - r * 0.08, y - r * 0.14, r * 0.46, r * 0.30, i * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbf3';
    ctx.globalAlpha = 0.56;
    ctx.beginPath();
    ctx.arc(x - r * 0.25, y - r * 0.3, r * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const eggs = [
    { x: 168, y: 102, r: 10.2 },
    { x: 184, y: 120, r: 9.0 },
    { x: 154, y: 126, r: 8.5 },
    { x: 102, y: 84, r: 8.8 },
  ];

  for (let i = 0; i < eggs.length; i++) {
    const e = eggs[i];
    ctx.save();
    ctx.fillStyle = 'rgba(114, 92, 82, 0.24)';
    ctx.beginPath();
    ctx.arc(e.x + 2, e.y + 3, e.r * 1.02, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createRadialGradient(e.x - e.r * 0.3, e.y - e.r * 0.3, e.r * 0.1, e.x, e.y, e.r);
    g.addColorStop(0, '#fffef9');
    g.addColorStop(0.55, '#f2f0e2');
    g.addColorStop(0.88, '#d6ddc9');
    g.addColorStop(1, '#b2bca8');
    ctx.fillStyle = g;
    ctx.globalAlpha = 0.96;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(154, 164, 144, 0.42)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.arc(e.x - e.r * 0.32, e.y - e.r * 0.34, e.r * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 6: Eriogonum fasciculatum Leaf Cluster (512x512)
// Airy feathery coastal olive-sage narrow linear needle fascicles on fine stems
// ---------------------------------------------------------------------------

function paintNeedleFascicle(ctx, x, y, baseAngle, scale, rng) {
  const needles = 6 + Math.floor(rng() * 4);
  for (let i = 0; i < needles; i++) {
    const spread = (i / (needles - 1) - 0.5) * 1.72 + (rng() - 0.5) * 0.22;
    const a = baseAngle + spread;
    const len = (36 + rng() * 32) * scale;
    const wid = (3.3 + rng() * 2.0) * scale;
    const bend = (rng() - 0.5) * 14 * scale;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);

    const isPale = rng() < 0.30;
    const col = isPale ? '#a6b39a' : (rng() > 0.45 ? '#748567' : '#637557');
    const tipCol = isPale ? '#c6d0bb' : '#8e9e81';

    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, '#5a6b50');
    grad.addColorStop(0.55, col);
    grad.addColorStop(1, tipCol);

    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.90;
    ctx.beginPath();
    ctx.moveTo(0, -wid * 0.45);
    ctx.quadraticCurveTo(len * 0.52, -wid * 0.68 + bend * 0.4, len, bend);
    ctx.quadraticCurveTo(len * 0.52, wid * 0.68 + bend * 0.4, 0, wid * 0.45);
    ctx.closePath();
    ctx.fill();

    // Soft warm sepia shading hairline instead of heavy dark ink
    ctx.strokeStyle = 'rgba(88, 76, 62, 0.16)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }
}

function buildFascLeafClusterTexture() {
  const W = 512, H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('fasc-leaf-cluster-v2');

  const stems = [
    [[256, 492], [254, 340], [250, 190], [244, 72]],
    [[255, 385], [192, 270], [148, 152], [124, 86]],
    [[254, 370], [322, 260], [364, 150], [388, 84]],
    [[252, 250], [198, 162], [174, 90]],
    [[252, 238], [306, 156], [332, 86]],
  ];

  for (let s = 0; s < stems.length; s++) {
    const pts = stems[s];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = '#6c5d50';
    ctx.lineWidth = s === 0 ? 4.8 : 3.0;
    ctx.globalAlpha = 0.88;
    ctx.stroke();

    ctx.strokeStyle = '#998878';
    ctx.lineWidth = s === 0 ? 2.0 : 1.3;
    ctx.globalAlpha = 0.52;
    ctx.stroke();
    ctx.restore();
  }

  for (let s = 0; s < stems.length; s++) {
    const pts = stems[s];
    const nodes = s === 0 ? 8 : 6;
    for (let n = 0; n < nodes; n++) {
      const f = (n + 0.35) / (nodes + 0.1);
      const segF = f * (pts.length - 1);
      const idx = Math.min(pts.length - 2, Math.floor(segF));
      const localF = segF - idx;
      const nx = lerp(pts[idx][0], pts[idx + 1][0], localF);
      const ny = lerp(pts[idx][1], pts[idx + 1][1], localF);
      const dir = Math.atan2(pts[idx + 1][1] - pts[idx][1], pts[idx + 1][0] - pts[idx][0]);
      const sc = lerp(1.06, 0.72, f);

      paintNeedleFascicle(ctx, nx, ny, dir - 0.75, sc, rng);
      paintNeedleFascicle(ctx, nx, ny, dir + 0.75, sc, rng);
    }
  }

  applyPaperTooth(ctx, W, H, rng, 460, 0.065);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 7: Eriogonum fasciculatum Cream-White Floret Rosette (512x512)
// Tiny clustered cream-white & warm champagne florets for flatter wide 3D dome
// ---------------------------------------------------------------------------

function buildFascFlowerBloomTexture() {
  const W = 512, H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('fasc-flower-rosette-bloom-v2');
  const cx = 256, cy = 256;

  // Opaque warm cream-olive center cushion for dome core UVs
  paintWatercolorBlob(ctx, cx + 4, cy + 5, 160, 156, 0.1, '#dcd7c2', null, 0.94, rng, 0.12);
  paintWatercolorBlob(ctx, cx - 4, cy - 4, 146, 144, -0.2, '#f0ead6', '#c6bfa6', 0.92, rng, 0.12);

  // Scalloped cluster of 16 tiny cream-white & ivory starry florets (no ruby anthers)
  const rings = [
    { count: 10, rMin: 104, rMax: 142, sMin: 34, sMax: 44 },
    { count: 6, rMin: 36, rMax: 78, sMin: 36, sMax: 46 },
    { count: 2, rMin: 0, rMax: 24, sMin: 38, sMax: 46 },
  ];

  for (let r = 0; r < rings.length; r++) {
    const spec = rings[r];
    for (let i = 0; i < spec.count; i++) {
      const a = (i / spec.count) * Math.PI * 2 + r * 0.45 + (rng() - 0.5) * 0.25;
      const d = lerp(spec.rMin, spec.rMax, rng());
      const fx = cx + Math.cos(a) * d;
      const fy = cy + Math.sin(a) * d;
      const fSize = lerp(spec.sMin, spec.sMax, rng());

      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(rng() * Math.PI * 2);
      const col = rng() > 0.28 ? '#f8f3e4' : '#ede6d1';
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.94;
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(Math.cos(pa) * fSize * 0.48, Math.sin(pa) * fSize * 0.48, fSize * 0.45, fSize * 0.27, pa, 0, Math.PI * 2);
        ctx.fill();
      }
      // Subtle warm champagne-tan center dot
      ctx.fillStyle = rng() > 0.5 ? '#d4bf98' : '#c6ae89';
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(0, 0, fSize * 0.23, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  applyPaperTooth(ctx, W, H, rng, 420, 0.06);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 8: Eriogonum fasciculatum Rust / Spent Rosette (384x384)
// Warm dried bronze-cinnamon clustered florets
// ---------------------------------------------------------------------------

function buildFascFlowerRustTexture() {
  const W = 384, H = 384;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('fasc-flower-rosette-rust-v2');
  const cx = 192, cy = 192;

  paintWatercolorBlob(ctx, cx + 4, cy + 4, 118, 114, 0.1, '#6f4830', null, 0.94, rng, 0.15);
  paintWatercolorBlob(ctx, cx - 4, cy - 4, 108, 104, -0.2, '#86573b', '#5a3824', 0.92, rng, 0.15);

  const palette = ['#7b4d33', '#8c5a3c', '#69412a', '#9a6848', '#a87d5c'];
  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 10 : 6;
    const rBase = ring === 0 ? 84 : 32;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.5 + (rng() - 0.5) * 0.26;
      const dist = rBase + rng() * 18;
      const fx = cx + Math.cos(a) * dist;
      const fy = cy + Math.sin(a) * dist;
      const rad = 22 + rng() * 8;
      const col = palette[Math.floor(rng() * palette.length)];
      paintWatercolorBlob(ctx, fx, fy, rad, rad * 0.84, rng() * Math.PI, col, '#52311f', 0.88, rng, 0.2);
    }
  }

  applyPaperTooth(ctx, W, H, rng, 340, 0.08);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 9: Coastal Dune Grass / Sea-Oats Graceful Sweeping Fan (512x512)
// Sweeping arched coastal sea-oats & beach grass fan in pale sun-bleached
// coastal straw & misty sage (#9e9a81, #b8b096, #7a836d) with soft rooted base
// ---------------------------------------------------------------------------

function buildDuneGrassTexture() {
  const W = 512, H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('coastal-dune-grass-fan-v2');

  const rootX = 256;
  const rootY = 508;

  // 26 gracefully arching, sweeping fountain-like coastal beach grass blades
  const blades = [];
  const totalBlades = 26;
  for (let i = 0; i < totalBlades; i++) {
    const f = i / (totalBlades - 1); // 0 (far left) .. 1 (far right)
    const spread = (f - 0.5) * 2; // -1..1
    const absS = Math.abs(spread);

    // Outer blades arch lower and wider; inner blades arch tall and sweep gently downwind
    const windBias = 26 + rng() * 24;
    const x0 = rootX + spread * 34 + (rng() - 0.5) * 14;
    const tipX = clamp(rootX + spread * (195 + rng() * 52) + windBias * (0.45 + 0.55 * (1 - absS)), 18, W - 18);
    const tipY = lerp(42, 265, Math.pow(absS, 1.45)) + (rng() - 0.5) * 58;

    // Graceful outward & upward control point creating authentic arched marram grass droop
    const ctrlX = lerp(x0, tipX, 0.42) - spread * 24 + (rng() - 0.5) * 18;
    const ctrlY = Math.min(tipY - 28, lerp(rootY, tipY, 0.68)) - (1 - absS) * 44;

    const palettePick = rng();
    let midCol = '#9e9a81';
    let tipCol = '#cfc7ad';
    let baseCol = '#8a8770';
    if (palettePick < 0.34) {
      // Sun-bleached pale coastal straw
      midCol = '#b8b096';
      tipCol = '#ddd5bc';
      baseCol = '#9c947b';
    } else if (palettePick < 0.68) {
      // Misty sage coastal grass
      midCol = '#7a836d';
      tipCol = '#b8b298';
      baseCol = '#7c816c';
    }

    blades.push({
      x0,
      tipX,
      tipY: clamp(tipY, 26, H - 150),
      ctrlX,
      ctrlY: clamp(ctrlY, 18, H - 140),
      w: 5.5 + rng() * 5.2,
      baseCol,
      midCol,
      tipCol,
      alpha: 0.74 + rng() * 0.22,
      depth: rng(),
    });
  }

  blades.sort((a, b) => a.depth - b.depth);

  for (let i = 0; i < blades.length; i++) {
    const b = blades[i];
    const grad = ctx.createLinearGradient(b.x0, rootY, b.tipX, b.tipY);
    grad.addColorStop(0.0, '#aea387'); // sandy-straw base blending softly into dune sand
    grad.addColorStop(0.18, b.baseCol);
    grad.addColorStop(0.62, b.midCol);
    grad.addColorStop(1.0, b.tipCol);

    ctx.save();
    ctx.fillStyle = grad;
    ctx.globalAlpha = b.alpha;
    ctx.beginPath();
    ctx.moveTo(b.x0 - b.w * 0.52, rootY);
    ctx.quadraticCurveTo(b.ctrlX - b.w * 0.28, b.ctrlY, b.tipX, b.tipY);
    ctx.quadraticCurveTo(b.ctrlX + b.w * 0.30, b.ctrlY + 5, b.x0 + b.w * 0.52, rootY);
    ctx.closePath();
    ctx.fill();

    // Whisper-soft pale sunlit blade edge highlight (no harsh dark strokes!)
    ctx.strokeStyle = 'rgba(238, 232, 212, 0.32)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(b.x0 - b.w * 0.12, rootY - 6);
    ctx.quadraticCurveTo(b.ctrlX - b.w * 0.08, b.ctrlY, b.tipX, b.tipY);
    ctx.stroke();
    ctx.restore();
  }

  // 4 airy nodding coastal sea-oat plumes sweeping gracefully with the ocean breeze
  const plumes = [
    { x0: 244, y0: 360, cx: 185, cy: 170, x1: 112, y1: 72 },
    { x0: 256, y0: 350, cx: 242, cy: 145, x1: 214, y1: 38 },
    { x0: 266, y0: 355, cx: 312, cy: 158, x1: 366, y1: 62 },
    { x0: 274, y0: 372, cx: 360, cy: 198, x1: 428, y1: 124 },
  ];

  for (let p = 0; p < plumes.length; p++) {
    const pl = plumes[p];
    ctx.save();
    ctx.strokeStyle = '#b4ab8e';
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.moveTo(pl.x0, pl.y0);
    ctx.quadraticCurveTo(pl.cx, pl.cy, pl.x1, pl.y1);
    ctx.stroke();

    // Feathery golden-straw nodding spikelets along upper curving third
    for (let k = 0; k < 9; k++) {
      const t = 0.44 + (k / 8) * 0.56;
      const it = 1 - t;
      const sx = it * it * pl.x0 + 2 * it * t * pl.cx + t * t * pl.x1;
      const sy = it * it * pl.y0 + 2 * it * t * pl.cy + t * t * pl.y1;
      const side = k % 2 === 0 ? -1 : 1;
      paintWatercolorBlob(
        ctx,
        sx + side * (5 + rng() * 3),
        sy + 2,
        6.2 + rng() * 2.2,
        2.8 + rng() * 1.1,
        side * 0.55 + 0.25,
        '#dfd6b8',
        '#aba184',
        0.78,
        rng,
        0.15
      );
    }
    ctx.restore();
  }

  // Soft warm sandy-straw base wash narrowing slightly at bottom so sunk roots never show hard edges
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const baseWash = ctx.createLinearGradient(0, H - 72, 0, H);
  baseWash.addColorStop(0, 'rgba(186, 174, 146, 0)');
  baseWash.addColorStop(1, 'rgba(186, 174, 146, 0.48)');
  ctx.fillStyle = baseWash;
  ctx.fillRect(0, H - 72, W, 72);
  ctx.restore();

  applyPaperTooth(ctx, W, H, rng, 340, 0.06);
  return finalizeTexture(canvas, ctx);
}

// ---------------------------------------------------------------------------
// Texture 10: Ultra-Soft Misty Background Coastal Scrub Wash (512x256)
// Wet-on-wet marine-mist dune scrub silhouettes dissolving into morning horizon
// ---------------------------------------------------------------------------

function buildSoftScrubWashTexture() {
  const W = 512, H = 256;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('soft-scrub-wash-v2');

  const domes = [
    { x: 148, y: 176, rx: 118, ry: 64, col: 'rgba(154, 163, 150, 0.26)' },
    { x: 256, y: 164, rx: 148, ry: 78, col: 'rgba(148, 158, 145, 0.30)' },
    { x: 364, y: 178, rx: 118, ry: 62, col: 'rgba(158, 166, 154, 0.24)' },
    { x: 208, y: 150, rx: 94, ry: 52, col: 'rgba(170, 176, 164, 0.24)' },
    { x: 310, y: 154, rx: 98, ry: 54, col: 'rgba(166, 172, 162, 0.22)' },
  ];

  for (let i = 0; i < domes.length; i++) {
    const d = domes[i];
    const g = ctx.createRadialGradient(d.x, d.y - d.ry * 0.12, d.rx * 0.1, d.x, d.y, d.rx);
    g.addColorStop(0, d.col);
    g.addColorStop(0.58, d.col.replace(/[\d.]+\)$/, '0.14)'));
    g.addColorStop(1, 'rgba(168, 174, 166, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ultra-soft misty taupe-sage lower drift
  const baseGrad = ctx.createRadialGradient(256, 210, 20, 256, 210, 224);
  baseGrad.addColorStop(0, 'rgba(142, 146, 136, 0.24)');
  baseGrad.addColorStop(0.6, 'rgba(156, 158, 148, 0.11)');
  baseGrad.addColorStop(1, 'rgba(164, 166, 158, 0)');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.ellipse(256, 202, 226, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  // Whisper-faint misty cream & blush bloom haze along the crest
  for (let i = 0; i < 14; i++) {
    const fx = 110 + rng() * 292;
    const arch = 1 - Math.pow((fx - 256) / 185, 2);
    const fy = 176 - arch * 62 + (rng() - 0.5) * 28;
    const r = 18 + rng() * 26;
    const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, r);
    const tint = rng() > 0.45 ? '244, 239, 228' : '236, 218, 218';
    fg.addColorStop(0, `rgba(${tint}, 0.24)`);
    fg.addColorStop(0.55, `rgba(${tint}, 0.09)`);
    fg.addColorStop(1, `rgba(${tint}, 0)`);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fx, fy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wide radial & vertical edge feather so distant washes melt seamlessly into fog
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createLinearGradient(0, 18, 0, H);
  mask.addColorStop(0, 'rgba(255,255,255,0)');
  mask.addColorStop(0.24, 'rgba(255,255,255,0.92)');
  mask.addColorStop(0.76, 'rgba(255,255,255,0.88)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  return finalizeTexture(canvas, ctx, { bleed: false });
}

// ---------------------------------------------------------------------------
// Texture 11: Soft Radial Watercolor Sand-Shadow Puddle Disc (256x256)
// Pools gently beneath each buckwheat shrub at y = 0.006 for sunlit grounding
// ---------------------------------------------------------------------------

function buildSandShadowPuddleTexture() {
  const W = 256, H = 256;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('sand-shadow-puddle-v2');
  const cx = 128, cy = 128;

  // Deep dark umber-charcoal contact shadow right where the sprawling shrub meets the sand
  // Darker than dune sand under ALL lighting (morning, noon, rain, and sunset!)
  const coreG = ctx.createRadialGradient(cx, cy, 6, cx, cy, 108);
  coreG.addColorStop(0.0, 'rgba(20, 14, 9, 0.78)');
  coreG.addColorStop(0.32, 'rgba(24, 17, 11, 0.62)');
  coreG.addColorStop(0.58, 'rgba(30, 21, 14, 0.32)');
  coreG.addColorStop(0.80, 'rgba(34, 24, 16, 0.10)');
  coreG.addColorStop(1.0, 'rgba(34, 24, 16, 0.0)');
  ctx.fillStyle = coreG;
  ctx.beginPath();
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.fill();

  // Organic irregular shadow lobes under sprawling lower branches (never a sharp circle)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + (rng() - 0.5) * 0.42;
    const dist = 26 + rng() * 30;
    const rx = 30 + rng() * 22;
    const lx = cx + Math.cos(a) * dist;
    const ly = cy + Math.sin(a) * dist;
    const lg = ctx.createRadialGradient(lx, ly, 3, lx, ly, rx);
    lg.addColorStop(0.0, 'rgba(22, 15, 10, 0.34)');
    lg.addColorStop(0.55, 'rgba(28, 20, 13, 0.14)');
    lg.addColorStop(1.0, 'rgba(28, 20, 13, 0.0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly, rx, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine fallen litter & organic soil stipple tucked under the sprawling shrub skirt
  const deadCols = ['#4d311f', '#5d3c26', '#3f2718', '#68452c'];
  for (let i = 0; i < 64; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 16 + Math.pow(rng(), 0.78) * 72;
    const lx = cx + Math.cos(a) * rad;
    const ly = cy + Math.sin(a) * rad;
    const len = 1.4 + rng() * 1.9;
    const wid = 0.8 + rng() * 1.1;
    const rot = rng() * Math.PI * 2;
    const fade = 1 - smoothstep(56, 88, rad);
    if (fade <= 0.05) continue;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.globalAlpha = (0.34 + rng() * 0.28) * fade;
    ctx.fillStyle = deadCols[i % deadCols.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Strict smooth radial alpha mask so quad boundary is guaranteed 100% invisible
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const maskG = ctx.createRadialGradient(cx, cy, 48, cx, cy, 118);
  maskG.addColorStop(0.0, 'rgba(255,255,255,1)');
  maskG.addColorStop(0.75, 'rgba(255,255,255,0.92)');
  maskG.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = maskG;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  return finalizeTexture(canvas, ctx, { bleed: false });
}

// ---------------------------------------------------------------------------
// Texture 12: Tight Soft Dark Contact Shadow Under Each Dune Grass Tuft (128x128)
// ---------------------------------------------------------------------------

function buildTuftContactShadowTexture() {
  const W = 128, H = 128;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('tuft-contact-shadow-v1');
  const cx = 64, cy = 64;

  const coreG = ctx.createRadialGradient(cx, cy, 3, cx, cy, 54);
  coreG.addColorStop(0.0, 'rgba(20, 14, 9, 0.74)');
  coreG.addColorStop(0.32, 'rgba(25, 18, 12, 0.46)');
  coreG.addColorStop(0.64, 'rgba(32, 23, 15, 0.16)');
  coreG.addColorStop(1.0, 'rgba(32, 23, 15, 0.0)');
  ctx.fillStyle = coreG;
  ctx.beginPath();
  ctx.arc(cx, cy, 54, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + (rng() - 0.5) * 0.4;
    const dist = 10 + rng() * 12;
    const r = 14 + rng() * 10;
    const lx = cx + Math.cos(a) * dist;
    const ly = cy + Math.sin(a) * dist;
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, r);
    lg.addColorStop(0.0, 'rgba(22, 16, 10, 0.28)');
    lg.addColorStop(1.0, 'rgba(22, 16, 10, 0.0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(cx, cy, 24, cx, cy, 58);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.75, 'rgba(255,255,255,0.88)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  return finalizeTexture(canvas, ctx, { bleed: false });
}

// ---------------------------------------------------------------------------
// Texture 13: Curved Wind-Dragged Sand Scratch Arcs Drawn by Drooping Blades (256x256)
// ---------------------------------------------------------------------------

function buildGrassArcScratchTexture() {
  const W = 256, H = 256;
  const { canvas, ctx } = makeCanvas(W, H);
  const rng = createRng('grass-arc-scratch-v1');

  // Anchor near left-middle (root origin of old drooping blades) so arcs sweep across the right half
  const ox = 34;
  const oy = 128;

  const arcs = [
    { r: 158, a0: -0.52, a1: 0.44, alpha: 0.42, width: 2.6 },
    { r: 132, a0: -0.36, a1: 0.56, alpha: 0.34, width: 2.1 },
    { r: 184, a0: -0.24, a1: 0.34, alpha: 0.24, width: 1.7 },
  ];

  ctx.lineCap = 'round';
  for (let i = 0; i < arcs.length; i++) {
    const arc = arcs[i];
    const steps = 28;
    for (let s = 0; s < steps; s++) {
      const u0 = s / steps;
      const u1 = (s + 1) / steps;
      const uMid = (u0 + u1) * 0.5;
      // Smooth taper at both ends where the dragging blade tip lifts off the sand
      const env = Math.sin(uMid * Math.PI);
      const envPow = Math.pow(Math.max(0, env), 0.72);
      const jitterR = (rng() - 0.5) * 1.4;
      const ang0 = lerp(arc.a0, arc.a1, u0);
      const ang1 = lerp(arc.a0, arc.a1, u1);
      const rad = arc.r + jitterR;

      const x0 = ox + Math.cos(ang0) * rad;
      const y0 = oy + Math.sin(ang0) * rad;
      const x1 = ox + Math.cos(ang1) * rad;
      const y1 = oy + Math.sin(ang1) * rad;

      // Cool indented groove in sand
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.strokeStyle = `rgba(92, 74, 52, ${(arc.alpha * envPow).toFixed(3)})`;
      ctx.lineWidth = arc.width * (0.65 + 0.35 * envPow);
      ctx.stroke();

      // Delicate sunlit pushed-sand ridge just outside the groove
      const rx0 = ox + Math.cos(ang0) * (rad + 2.6);
      const ry0 = oy + Math.sin(ang0) * (rad + 2.6);
      const rx1 = ox + Math.cos(ang1) * (rad + 2.6);
      const ry1 = oy + Math.sin(ang1) * (rad + 2.6);
      ctx.beginPath();
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx1, ry1);
      ctx.strokeStyle = `rgba(252, 245, 230, ${(arc.alpha * 0.85 * envPow).toFixed(3)})`;
      ctx.lineWidth = arc.width * 0.62;
      ctx.stroke();
    }
  }

  // Strict outer border feather so quad boundary is never visible
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(128, 128, 60, 128, 128, 122);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.80, 'rgba(255,255,255,0.92)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  return finalizeTexture(canvas, ctx, { bleed: false });
}

// ---------------------------------------------------------------------------
// Public API 1: createPlantTextures() — cached watercolor texture atlas
// ---------------------------------------------------------------------------

let _cachedTextures = null;

export function createPlantTextures() {
  if (_cachedTextures) return _cachedTextures;

  _cachedTextures = {
    parvLeafCluster: buildParvLeafClusterTexture(),
    parvFlowerBud: buildParvFlowerBudTexture(),
    parvFlowerBloom: buildParvFlowerBloomTexture(),
    parvFlowerRust: buildParvFlowerRustTexture(),
    parvEggCaterpillar: buildParvEggCaterpillarTexture(),
    fascLeafCluster: buildFascLeafClusterTexture(),
    fascFlowerBloom: buildFascFlowerBloomTexture(),
    fascFlowerRust: buildFascFlowerRustTexture(),
    duneGrassBlade: buildDuneGrassTexture(),
    softScrubWash: buildSoftScrubWashTexture(),
    sandShadowPuddle: buildSandShadowPuddleTexture(),
    tuftContactShadow: buildTuftContactShadowTexture(),
    grassArcScratch: buildGrassArcScratchTexture(),
  };

  return _cachedTextures;
}

// ---------------------------------------------------------------------------
// Shared Lightweight Botanical 3D Geometries (Seam-Free 3D Floret Clusters!)
// ---------------------------------------------------------------------------

let _sharedGeos = null;

function buildCuppedCardGeometry(width, height, bowZ = 0.06, cupY = 0.04, pivotBottom = true) {
  const geom = new THREE.PlaneGeometry(width, height, 3, 2);
  const pos = geom.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    let y = pos.getY(i);
    const nx = x / (width * 0.5 || 1);
    const ny = (y + height * 0.5) / (height || 1);
    const z = -Math.pow(nx, 2) * bowZ + Math.sin(ny * Math.PI) * cupY;
    if (pivotBottom) y += height * 0.5;
    pos.setXYZ(i, x, y, z);
  }
  geom.computeVertexNormals();
  return geom;
}

// Naturally tapered woody stem/branch along a CatmullRomCurve3 with smooth vertex-color blend
function buildTaperedBranchGeometry(
  curve,
  tubularSegments,
  radiusStart,
  radiusEnd,
  radialSegments,
  colorStartHex,
  colorEndHex
) {
  const geom = new THREE.TubeGeometry(curve, tubularSegments, 1.0, radialSegments, false);
  const pos = geom.getAttribute('position');
  const ringVerts = radialSegments + 1;
  const cStart = new THREE.Color(colorStartHex);
  const cEnd = new THREE.Color(colorEndHex);
  const tmpCol = new THREE.Color();
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    const center = curve.getPointAt(u);
    const organicWave = 1 + Math.sin(u * Math.PI * 3.0) * 0.05;
    const r = lerp(radiusStart, radiusEnd, Math.pow(u, 0.85)) * organicWave;
    tmpCol.copy(cStart).lerp(cEnd, u);

    for (let j = 0; j < ringVerts; j++) {
      const idx = i * ringVerts + j;
      const dx = pos.getX(idx) - center.x;
      const dy = pos.getY(idx) - center.y;
      const dz = pos.getZ(idx) - center.z;
      pos.setXYZ(idx, center.x + dx * r, center.y + dy * r, center.z + dz * r);
      colors[idx * 3] = tmpCol.r;
      colors[idx * 3 + 1] = tmpCol.g;
      colors[idx * 3 + 2] = tmpCol.b;
    }
  }

  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

// Builds one tiny outward-facing convex cupped rosette floret cluster (zero flat-card look!)
// Center sits at radial distance `placeR` along unit direction `dir`; edges curve back around core.
function buildOutwardCuppedRosette(diameter, puffHeight, backCurve, dir, placeR, twistAngle, tintHex) {
  const disc = new THREE.PlaneGeometry(diameter, diameter, 2, 2);
  const pos = disc.getAttribute('position');
  const half = diameter * 0.5 || 1;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const rNormSq = (x * x + y * y) / (half * half);
    // Gentle convex botanical floret puff hugging the sphere behind it
    const z = puffHeight - rNormSq * backCurve;
    pos.setZ(i, z);
  }
  disc.computeVertexNormals();

  // Random in-plane twist, then orient +Z outward along Fibonacci radial vector `dir`
  const qTwist = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), twistAngle);
  const qAlign = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  const mat = new THREE.Matrix4().compose(
    dir.clone().multiplyScalar(placeR),
    qAlign.multiply(qTwist),
    new THREE.Vector3(1, 1, 1)
  );
  disc.applyMatrix4(mat);

  // Blend normals softly toward outward spherical normal so the whole cluster shades as one soft 3D puff
  const norm = disc.getAttribute('normal');
  const vPos = new THREE.Vector3();
  const vNorm = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    vPos.fromBufferAttribute(pos, i).normalize();
    vNorm.fromBufferAttribute(norm, i).lerp(vPos, 0.74).normalize();
    norm.setXYZ(i, vNorm.x, vNorm.y, vNorm.z);
  }

  setGeometryVertexColor(disc, tintHex);
  return disc;
}

// ---------------------------------------------------------------------------
// REAL 3D Eriogonum parvifolium Flower Heads (Near LOD: dozens of separate
// 6-petal cupped little flowers with real shadow gaps + per-flower pink-tipped
// stamens; Far LOD: simple soft organic multi-lobe shapes for 60fps mobile!)
// ---------------------------------------------------------------------------

function generateParvFloretLayout(floretCount, seedStr, isBudOnly = false) {
  const rng = createRng(seedStr);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const florets = [];

  // 4 subtle organic sub-cluster lobes (umbellets) so the head is naturally lumpy & open, never a round ball!
  const lobes = [
    new THREE.Vector3(0.0, 0.24, 0.0),
    new THREE.Vector3(0.22, 0.04, 0.14),
    new THREE.Vector3(-0.20, 0.06, 0.16),
    new THREE.Vector3(0.02, -0.02, -0.22),
  ];

  // Ensure a clean crown cluster of 3-4 real open flowers right around the top +Y apex for butterfly perches
  for (let i = 0; i < floretCount; i++) {
    let dir;
    let baseDist;
    let floretLen;

    if (i === 0) {
      dir = new THREE.Vector3(0.04, 0.995, 0.06).normalize();
      baseDist = 0.44;
      floretLen = 0.36;
    } else if (i < 5) {
      const a = ((i - 1) / 4) * Math.PI * 2 + rng() * 0.45;
      dir = new THREE.Vector3(Math.cos(a) * 0.36, 0.92, Math.sin(a) * 0.36).normalize();
      baseDist = 0.42 + rng() * 0.08;
      floretLen = 0.34 + rng() * 0.05;
    } else {
      const f = (i - 4.5) / Math.max(1, floretCount - 4);
      const y = lerp(0.84, -0.58, f);
      const ringR = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * goldenAngle + rng() * 0.24;
      dir = new THREE.Vector3(Math.cos(theta) * ringR, y, Math.sin(theta) * ringR).normalize();

      // Pull slightly toward nearest umbellet lobe for natural bumpy coast-buckwheat compound silhouette
      let bestDot = -2;
      let bestLobe = lobes[0];
      for (let l = 0; l < lobes.length; l++) {
        const d = dir.dot(lobes[l]);
        if (d > bestDot) {
          bestDot = d;
          bestLobe = lobes[l];
        }
      }
      const lobeBoost = Math.max(0, bestDot) * 0.42;
      baseDist = 0.34 + lobeBoost + rng() * 0.12;
      floretLen = (0.31 + rng() * 0.09) * (y < -0.25 ? 0.86 : 1.0);
    }

    const isBud = isBudOnly || (i >= 5 && rng() < 0.22);
    const pinkness = rng(); // 0..1 natural variation from creamy ivory to soft shell-pink blush
    const twist = rng() * Math.PI * 2;
    const tiltAxis = new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize();
    const tiltAmt = (rng() - 0.5) * 0.24;
    const finalDir = dir.clone().applyAxisAngle(tiltAxis, tiltAmt).normalize();

    florets.push({
      dir: finalDir,
      origin: dir.clone().multiplyScalar(baseDist),
      baseDist,
      floretLen,
      isBud,
      pinkness,
      twist,
      stamenCount: isBud ? 0 : (3 + Math.floor(rng() * 3)), // 3-5 stamens emerging out of each open flower!
      stamenSeed: rng() * 1000,
    });
  }

  return florets;
}

// Fast direct-buffer builder for real 3D separate flowers (zero intermediate BufferGeometry overhead!)
function buildParvRealFloretsHeadGeometry(radius = 1.0, {
  floretCount = 62,
  mode = 'bloom', // 'bloom' | 'bud' | 'rust'
  seedStr = 'parv-real-florets-v1',
} = {}) {
  const rng = createRng(seedStr + '-geo');
  const isBudOnly = mode === 'bud';
  const isRust = mode === 'rust';
  const florets = generateParvFloretLayout(floretCount, seedStr, isBudOnly);

  const positions = [];
  const colors = [];
  const indices = [];

  const up = new THREE.Vector3(0, 1, 0);
  const altUp = new THREE.Vector3(1, 0, 0);
  const t1 = new THREE.Vector3();
  const t2 = new THREE.Vector3();
  const vTmp = new THREE.Vector3();
  const cTmp = new THREE.Color();

  // Palette colors matched directly to Eriogonum_parvifolium_3.jpg and allyni_md.jpg
  const colHubDark = new THREE.Color(isRust ? 0x4f3526 : 0x566248);
  const colPedicel = new THREE.Color(isRust ? 0x724c38 : 0x8a9776);
  const colCalyx = new THREE.Color(isRust ? 0x87553d : 0xd2d9bc);
  const colOvary = new THREE.Color(isRust ? 0x6f432e : 0x8da072);

  const colCream = new THREE.Color(isRust ? 0xc79476 : isBudOnly ? 0xe5e6d2 : 0xfbf8ef);
  const colIvory = new THREE.Color(isRust ? 0xa96a4b : isBudOnly ? 0xd9dec6 : 0xf2eee1);
  const colBlush = new THREE.Color(isRust ? 0x8c4e36 : isBudOnly ? 0xe5b7c1 : 0xebb9c4);
  const colDeepBlush = new THREE.Color(isRust ? 0x703b28 : 0xdf98aa);

  function pushVert(x, y, z, col, shade = 1.0) {
    const idx = positions.length / 3;
    positions.push(x * radius, y * radius, z * radius);
    colors.push(col.r * shade, col.g * shade, col.b * shade);
    return idx;
  }

  function pushTri(a, b, c) {
    indices.push(a, b, c);
  }

  // 1. Small recessed dark-shaded woody involucre hub deep inside (r = 0.24)
  // Leaves real open shadow pockets between the individual 3D flowers!
  const hubGeo = new THREE.IcosahedronGeometry(0.24, 1);
  const hubPos = hubGeo.getAttribute('position');
  const hubBaseIdx = positions.length / 3;
  for (let i = 0; i < hubPos.count; i++) {
    const hx = hubPos.getX(i);
    const hy = hubPos.getY(i);
    const hz = hubPos.getZ(i);
    const sh = lerp(0.75, 1.0, smoothstep(-0.24, 0.24, hy));
    pushVert(hx, hy, hz, colHubDark, sh);
  }
  const hubIdx = hubGeo.getIndex();
  if (hubIdx) {
    for (let i = 0; i < hubIdx.count; i += 3) {
      pushTri(hubBaseIdx + hubIdx.getX(i), hubBaseIdx + hubIdx.getX(i + 1), hubBaseIdx + hubIdx.getX(i + 2));
    }
  } else {
    for (let i = 0; i < hubPos.count; i += 3) {
      pushTri(hubBaseIdx + i, hubBaseIdx + i + 1, hubBaseIdx + i + 2);
    }
  }
  hubGeo.dispose();

  // Tiny botanical calyx cup underneath where the plant's flowering peduncle enters
  const cTopY = -0.22;
  const cBotY = -0.56;
  const cSegs = 5;
  const cStart = positions.length / 3;
  for (let s = 0; s < cSegs; s++) {
    const a = (s / cSegs) * Math.PI * 2;
    pushVert(Math.cos(a) * 0.22, cTopY, Math.sin(a) * 0.22, colPedicel, 0.86);
    pushVert(Math.cos(a) * 0.08, cBotY, Math.sin(a) * 0.08, colHubDark, 0.80);
  }
  for (let s = 0; s < cSegs; s++) {
    const n = (s + 1) % cSegs;
    const tA = cStart + s * 2;
    const bA = tA + 1;
    const tB = cStart + n * 2;
    const bB = tB + 1;
    pushTri(tA, bA, tB);
    pushTri(tB, bA, bB);
  }

  // 2. Build EVERY separate 3D little flower radiating outward on its own slender pedicel!
  for (let i = 0; i < florets.length; i++) {
    const fl = florets[i];
    const dir = fl.dir;
    const orig = fl.origin;
    const len = fl.floretLen;

    // Orthonormal frame (t1, t2, dir) around this individual flower's axis
    const refUp = Math.abs(dir.y) > 0.92 ? altUp : up;
    t1.crossVectors(refUp, dir).normalize();
    t2.crossVectors(dir, t1).normalize();

    // Subtle directional sun-top AO + hemisphere light modulation
    const topShade = lerp(0.76, 1.04, smoothstep(-0.6, 0.85, dir.y));

    // 2a. Slender pale-olive pedicel stem connecting hub -> flower cup base (visible in the gaps!)
    const stemBase = dir.clone().multiplyScalar(0.18);
    const stemR = 0.022;
    const sIdx = positions.length / 3;
    for (let s = 0; s < 3; s++) {
      const a = (s / 3) * Math.PI * 2 + fl.twist;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      vTmp.copy(stemBase).addScaledVector(t1, ca * stemR).addScaledVector(t2, sa * stemR);
      pushVert(vTmp.x, vTmp.y, vTmp.z, colHubDark, 0.82);
      vTmp.copy(orig).addScaledVector(t1, ca * stemR * 1.15).addScaledVector(t2, sa * stemR * 1.15);
      pushVert(vTmp.x, vTmp.y, vTmp.z, colPedicel, topShade * 0.9);
    }
    for (let s = 0; s < 3; s++) {
      const n = (s + 1) % 3;
      pushTri(sIdx + s * 2, sIdx + n * 2, sIdx + s * 2 + 1);
      pushTri(sIdx + n * 2, sIdx + n * 2 + 1, sIdx + s * 2 + 1);
    }

    if (fl.isBud) {
      // 2b. Closed plump teardrop rose-cream bud (3 pinched cupped tepals!)
      const budLen = len * (isBudOnly ? 0.92 : 0.78);
      const budMidR = budLen * 0.42;
      const tipColor = cTmp.copy(colCream).lerp(colBlush, 0.35 + fl.pinkness * 0.65).clone();
      const baseV = pushVert(orig.x, orig.y, orig.z, colCalyx, topShade * 0.86);
      const tipPt = orig.clone().addScaledVector(dir, budLen);
      const tipV = pushVert(tipPt.x, tipPt.y, tipPt.z, tipColor, topShade * 1.02);

      const ringVerts = [];
      for (let k = 0; k < 6; k++) {
        const a = fl.twist + (k / 6) * Math.PI * 2;
        const rWave = budMidR * (k % 2 === 0 ? 1.06 : 0.92);
        const pMid = orig.clone()
          .addScaledVector(dir, budLen * 0.48)
          .addScaledVector(t1, Math.cos(a) * rWave)
          .addScaledVector(t2, Math.sin(a) * rWave);
        const midCol = cTmp.copy(colIvory).lerp(tipColor, 0.45);
        ringVerts.push(pushVert(pMid.x, pMid.y, pMid.z, midCol, topShade * (0.94 + (k % 2) * 0.06)));
      }
      for (let k = 0; k < 6; k++) {
        const nk = (k + 1) % 6;
        pushTri(baseV, ringVerts[nk], ringVerts[k]);
        pushTri(ringVerts[k], ringVerts[nk], tipV);
      }
    } else {
      // 2c. REAL OPEN 6-TEPAL CUPPED LITTLE FLOWER (3 outer + 3 inner sculpted petals!)
      // Tiny hollow sage-green ovary center right inside the cup
      const throatPt = orig.clone().addScaledVector(dir, len * 0.16);
      const ovaryV = pushVert(throatPt.x, throatPt.y, throatPt.z, colOvary, topShade * 0.88);
      const cupVerts = [];
      const cupR = len * 0.18;
      for (let k = 0; k < 6; k++) {
        const a = fl.twist + (k / 6) * Math.PI * 2;
        vTmp.copy(orig)
          .addScaledVector(dir, len * 0.12)
          .addScaledVector(t1, Math.cos(a) * cupR)
          .addScaledVector(t2, Math.sin(a) * cupR);
        cupVerts.push(pushVert(vTmp.x, vTmp.y, vTmp.z, colCalyx, topShade * 0.85));
      }
      for (let k = 0; k < 6; k++) {
        pushTri(ovaryV, cupVerts[k], cupVerts[(k + 1) % 6]);
      }

      // 6 separate cupped tepals flaring outward around the little flower throat
      const petalTint = new THREE.Color().copy(colCream).lerp(colBlush, fl.pinkness * 0.72);
      const petalTipCol = new THREE.Color().copy(petalTint).lerp(colDeepBlush, fl.pinkness * 0.48);

      for (let k = 0; k < 6; k++) {
        const isOuter = k % 2 === 0;
        const a = fl.twist + (k / 6) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        // Radial direction of this petal in flower's local tangent plane + sideways width axis
        const pRadX = t1.x * ca + t2.x * sa;
        const pRadY = t1.y * ca + t2.y * sa;
        const pRadZ = t1.z * ca + t2.z * sa;
        const pSideX = -t1.x * sa + t2.x * ca;
        const pSideY = -t1.y * sa + t2.y * ca;
        const pSideZ = -t1.z * sa + t2.z * ca;

        const pLen = len * (isOuter ? 0.80 : 0.72) * (0.94 + rng() * 0.12);
        const pWidth = pLen * (isOuter ? 0.34 : 0.30);
        // Rust dries curled inward; bloom cups softly open into a rounded miniature bell!
        const flareAngle = isRust
          ? (isOuter ? 0.50 : 0.36)
          : (isOuter ? 0.86 : 0.62);
        const cosF = Math.cos(flareAngle);
        const sinF = Math.sin(flareAngle);
        const baseOff = isOuter ? 0.08 : 0.12;

        // 7 vertices forming a softly rounded, cupped oval spoon-shaped tepal (never sharp origami!)
        const bx = orig.x + dir.x * (len * baseOff) + pRadX * (cupR * 0.72);
        const by = orig.y + dir.y * (len * baseOff) + pRadY * (cupR * 0.72);
        const bz = orig.z + dir.z * (len * baseOff) + pRadZ * (cupR * 0.72);

        const midReach = pLen * 0.48;
        const cupDepth = pLen * 0.085;
        const mx = bx + (dir.x * cosF + pRadX * sinF) * midReach;
        const my = by + (dir.y * cosF + pRadY * sinF) * midReach;
        const mz = bz + (dir.z * cosF + pRadZ * sinF) * midReach;

        const edgeCurlX = (dir.x * sinF - pRadX * cosF) * cupDepth;
        const edgeCurlY = (dir.y * sinF - pRadY * cosF) * cupDepth;
        const edgeCurlZ = (dir.z * sinF - pRadZ * cosF) * cupDepth;

        const upFlare = flareAngle + (isRust ? -0.08 : 0.10);
        const ux = bx + (dir.x * Math.cos(upFlare) + pRadX * Math.sin(upFlare)) * (pLen * 0.82);
        const uy = by + (dir.y * Math.cos(upFlare) + pRadY * Math.sin(upFlare)) * (pLen * 0.82);
        const uz = bz + (dir.z * Math.cos(upFlare) + pRadZ * Math.sin(upFlare)) * (pLen * 0.82);

        const tipFlare = flareAngle + (isRust ? -0.14 : 0.14);
        const tx = bx + (dir.x * Math.cos(tipFlare) + pRadX * Math.sin(tipFlare)) * pLen;
        const ty = by + (dir.y * Math.cos(tipFlare) + pRadY * Math.sin(tipFlare)) * pLen;
        const tz = bz + (dir.z * Math.cos(tipFlare) + pRadZ * Math.sin(tipFlare)) * pLen;

        const vBase = pushVert(bx, by, bz, colCalyx, topShade * 0.82);
        const vMidC = pushVert(mx, my, mz, isOuter ? petalTint : colCream, topShade * 0.98);
        const vMidL = pushVert(
          mx - pSideX * pWidth + edgeCurlX,
          my - pSideY * pWidth + edgeCurlY,
          mz - pSideZ * pWidth + edgeCurlZ,
          colCream,
          topShade * 1.02
        );
        const vMidR = pushVert(
          mx + pSideX * pWidth + edgeCurlX,
          my + pSideY * pWidth + edgeCurlY,
          mz + pSideZ * pWidth + edgeCurlZ,
          colCream,
          topShade * 1.02
        );
        // Rounded upper shoulders create a genuine botanical oval petal tip instead of a sharp triangle!
        const shW = pWidth * 0.68;
        const vUpL = pushVert(
          ux - pSideX * shW + edgeCurlX * 0.45,
          uy - pSideY * shW + edgeCurlY * 0.45,
          uz - pSideZ * shW + edgeCurlZ * 0.45,
          isOuter ? petalTipCol : petalTint,
          topShade * 1.04
        );
        const vUpR = pushVert(
          ux + pSideX * shW + edgeCurlX * 0.45,
          uy + pSideY * shW + edgeCurlY * 0.45,
          uz + pSideZ * shW + edgeCurlZ * 0.45,
          isOuter ? petalTipCol : petalTint,
          topShade * 1.04
        );
        const vTip = pushVert(tx, ty, tz, isOuter ? petalTipCol : petalTint, topShade * 1.05);

        pushTri(vBase, vMidR, vMidC);
        pushTri(vBase, vMidC, vMidL);
        pushTri(vMidC, vMidR, vUpR);
        pushTri(vMidC, vUpL, vMidL);
        pushTri(vMidC, vUpR, vTip);
        pushTri(vMidC, vTip, vUpL);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  // Blend normals softly toward outward radial direction so tiny cupped petals shade gently in macro close-ups
  const posAttr = geom.attributes.position;
  const normAttr = geom.attributes.normal;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    const pz = posAttr.getZ(i);
    const plen = Math.hypot(px, py, pz) || 1;
    const nx = normAttr.getX(i) * 0.56 + (px / plen) * 0.44;
    const ny = normAttr.getY(i) * 0.56 + (py / plen) * 0.44;
    const nz = normAttr.getZ(i) * 0.56 + (pz / plen) * 0.44;
    const nlen = Math.hypot(nx, ny, nz) || 1;
    normAttr.setXYZ(i, nx / nlen, ny / nlen, nz / nlen);
  }
  normAttr.needsUpdate = true;
  return geom;
}

// Per-flower projecting hair-like white filaments + vivid magenta-pink/ruby oval anthers (#c4224e)
// Emerging DIRECTLY from the hollow center cup of every open individual flower!
function buildParvRealStamensGeometry(radius = 1.0, {
  floretCount = 62,
  seedStr = 'parv-real-florets-v1',
} = {}) {
  const florets = generateParvFloretLayout(floretCount, seedStr, false);
  const positions = [];
  const colors = [];
  const indices = [];

  const up = new THREE.Vector3(0, 1, 0);
  const altUp = new THREE.Vector3(1, 0, 0);
  const t1 = new THREE.Vector3();
  const t2 = new THREE.Vector3();
  const colFilBase = new THREE.Color(0xede6d8);
  const colFilTip = new THREE.Color(0xfffdf8);
  const colAntherDark = new THREE.Color(0x9a193f);
  const colAntherBright = new THREE.Color(0xd22c5c);

  function pushVert(x, y, z, col) {
    const idx = positions.length / 3;
    positions.push(x * radius, y * radius, z * radius);
    colors.push(col.r, col.g, col.b);
    return idx;
  }

  for (let i = 0; i < florets.length; i++) {
    const fl = florets[i];
    if (fl.isBud || fl.stamenCount <= 0) continue;

    // Keep the exact +Y perch crown slightly shorter so butterfly legs sit cleanly among florets
    const crownSoften = i === 0 ? 0.65 : 1.0;
    const rng = createRng(`${seedStr}-st-${i}`);
    const dir = fl.dir;
    const orig = fl.origin;
    const refUp = Math.abs(dir.y) > 0.92 ? altUp : up;
    t1.crossVectors(refUp, dir).normalize();
    t2.crossVectors(dir, t1).normalize();

    for (let s = 0; s < fl.stamenCount; s++) {
      const a = fl.twist + (s / fl.stamenCount) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rX = t1.x * ca + t2.x * sa;
      const rY = t1.y * ca + t2.y * sa;
      const rZ = t1.z * ca + t2.z * sa;
      const sX = -t1.x * sa + t2.x * ca;
      const sY = -t1.y * sa + t2.y * ca;
      const sZ = -t1.z * sa + t2.z * ca;

      const sLen = fl.floretLen * (0.86 + rng() * 0.36) * crownSoften;
      const spread = 0.22 + rng() * 0.30;
      const cosS = Math.cos(spread);
      const sinS = Math.sin(spread);

      // Base right inside this individual flower's hollow cup
      const p0x = orig.x + dir.x * (fl.floretLen * 0.14) + rX * 0.016;
      const p0y = orig.y + dir.y * (fl.floretLen * 0.14) + rY * 0.016;
      const p0z = orig.z + dir.z * (fl.floretLen * 0.14) + rZ * 0.016;

      // Tip curving delicately out just past the rounded petal tips
      const p2x = p0x + (dir.x * cosS + rX * sinS) * sLen;
      const p2y = p0y + (dir.y * cosS + rY * sinS) * sLen;
      const p2z = p0z + (dir.z * cosS + rZ * sinS) * sLen;

      // Ultra-slender hair filament (2 crossed thin ribbon quads = 4 tris, visible from every angle!)
      const w0 = 0.0036;
      const w1 = 0.0019;
      const fA = pushVert(p0x - sX * w0, p0y - sY * w0, p0z - sZ * w0, colFilBase);
      const fB = pushVert(p0x + sX * w0, p0y + sY * w0, p0z + sZ * w0, colFilBase);
      const fC = pushVert(p2x + sX * w1, p2y + sY * w1, p2z + sZ * w1, colFilTip);
      const fD = pushVert(p2x - sX * w1, p2y - sY * w1, p2z - sZ * w1, colFilTip);
      indices.push(fA, fB, fC, fA, fC, fD);

      const fE = pushVert(p0x - rX * w0, p0y - rY * w0, p0z - rZ * w0, colFilBase);
      const fF = pushVert(p0x + rX * w0, p0y + rY * w0, p0z + rZ * w0, colFilBase);
      const fG = pushVert(p2x + rX * w1, p2y + rY * w1, p2z + rZ * w1, colFilTip);
      const fH = pushVert(p2x - rX * w1, p2y - rY * w1, p2z - rZ * w1, colFilTip);
      indices.push(fE, fF, fG, fE, fG, fH);

      // Tiny ruby-magenta bi-lobed oval anther right at the filament tip
      const ar = 0.0112 + rng() * 0.0034;
      const ax = ar * 1.25;
      const ay = ar * 0.78;
      const aTop = pushVert(p2x + dir.x * ay, p2y + dir.y * ay, p2z + dir.z * ay, colAntherBright);
      const aBot = pushVert(p2x - dir.x * ay, p2y - dir.y * ay, p2z - dir.z * ay, colAntherDark);
      const a1 = pushVert(p2x + sX * ax, p2y + sY * ax, p2z + sZ * ax, colAntherBright);
      const a2 = pushVert(p2x + rX * ar, p2y + rY * ar, p2z + rZ * ar, colAntherDark);
      const a3 = pushVert(p2x - sX * ax, p2y - sY * ax, p2z - sZ * ax, colAntherBright);
      const a4 = pushVert(p2x - rX * ar, p2y - rY * ar, p2z - rZ * ar, colAntherDark);
      indices.push(
        aTop, a1, a2, aTop, a2, a3, aTop, a3, a4, aTop, a4, a1,
        aBot, a2, a1, aBot, a3, a2, aBot, a4, a3, aBot, a1, a4
      );
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// Lightweight smooth soft sculptural cloud cluster for FAR background shrubs (zero faceted poly look!)
function buildParvSoftFarHeadGeometry(radius = 1.0, {
  mode = 'bloom',
  seedStr = 'parv-far-soft-v1',
} = {}) {
  const rng = createRng(seedStr);
  const parts = [];
  const count = 15;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const cA = new THREE.Color(mode === 'rust' ? 0x9c5d42 : mode === 'bud' ? 0xd9dec7 : 0xf9f5eb);
  const cB = new THREE.Color(mode === 'rust' ? 0x7b4530 : mode === 'bud' ? 0xe4bcc6 : 0xebc0ca);
  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const f = (i + 0.5) / count;
    const y = lerp(0.84, -0.46, f);
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const th = i * goldenAngle;
    const lobeR = radius * (0.31 + rng() * 0.11);
    const puff = new THREE.SphereGeometry(lobeR, 7, 5);
    puff.translate(Math.cos(th) * rr * radius * 0.45, y * radius * 0.45, Math.sin(th) * rr * radius * 0.45);
    tmp.copy(cA).lerp(cB, rng() * 0.65);
    const shade = lerp(0.84, 1.02, smoothstep(-0.5, 0.8, y));
    tmp.multiplyScalar(shade);
    setGeometryVertexColor(puff, tmp.getHex());
    parts.push(puff);
  }
  const merged = mergeGeometries(parts);
  for (let i = 0; i < parts.length; i++) parts[i].dispose();
  return merged;
}

// Seam-free flatter wide compound dome for Eriogonum fasciculatum (clearly distinct from parvifolium!)
function buildFascDomeClusterGeometry(radius = 1.0, {
  coreBotHex = 0xa7b094,
  coreMidHex = 0xe6e0cb,
  coreTopHex = 0xf5f0df,
  rosetteTints = [0xffffff, 0xfbf6e8, 0xf2ebd6, 0xeae2cc],
  rayHex = 0x7b7860,
  seedStr = 'fasc-bloom-dome',
} = {}) {
  const rng = createRng(seedStr);
  const parts = [];

  // 1. Wide oblate compound dome core cushion
  const core = new THREE.IcosahedronGeometry(radius * 0.66, 1);
  core.scale(1.24, 0.36, 1.24);
  core.translate(0, radius * 0.14, 0);
  const cPos = core.getAttribute('position');
  const cUv = core.getAttribute('uv');
  for (let i = 0; i < cPos.count; i++) {
    const x = cPos.getX(i);
    const y = cPos.getY(i);
    const z = cPos.getZ(i);
    const wobble = 1 + Math.sin(x * 8 + z * 9) * 0.04;
    cPos.setXYZ(i, x * wobble, y, z * wobble);
    if (cUv) {
      const u = 0.5 + (cUv.getX(i) - 0.5) * 0.24;
      const vv = 0.5 + (cUv.getY(i) - 0.5) * 0.24;
      cUv.setXY(i, clamp(u, 0.38, 0.62), clamp(vv, 0.38, 0.62));
    }
  }
  core.computeVertexNormals();
  setGeometryGradientVertexColor(core, coreBotHex, coreMidHex, coreTopHex, -radius * 0.12, radius * 0.40);
  parts.push(core);

  // 2. Four delicate branching umbellet rays underneath the flat compound umbrella
  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + 0.4;
    const rayCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -radius * 0.20, 0),
      new THREE.Vector3(Math.cos(a) * radius * 0.32, -radius * 0.02, Math.sin(a) * radius * 0.32),
      new THREE.Vector3(Math.cos(a) * radius * 0.60, radius * 0.14, Math.sin(a) * radius * 0.60),
    ]);
    const ray = buildTaperedBranchGeometry(rayCurve, 3, radius * 0.036, radius * 0.020, 3, rayHex, rayHex);
    const rUv = ray.getAttribute('uv');
    if (rUv) {
      for (let k = 0; k < rUv.count; k++) rUv.setXY(k, 0.5, 0.5);
    }
    parts.push(ray);
  }

  // 3. 18 outward-facing cupped cream-white rosette floret clusters arranged across a wide flatter dome
  // Crown sits cleanly at y = +0.38 + 0.08 puff = +0.46 * radius
  const domeSpecs = [
    // Center crown
    { ringCount: 1, rXZ: 0.0, yBase: 0.38, tilt: 0.0, diam: 0.64 },
    // Inner canopy ring
    { ringCount: 5, rXZ: 0.44, yBase: 0.34, tilt: 0.28, diam: 0.62 },
    // Mid-wide flat umbrella ring
    { ringCount: 6, rXZ: 0.78, yBase: 0.25, tilt: 0.56, diam: 0.58 },
    // Outer soft rim clusters
    { ringCount: 6, rXZ: 0.96, yBase: 0.14, tilt: 0.88, diam: 0.52 },
  ];

  for (let s = 0; s < domeSpecs.length; s++) {
    const spec = domeSpecs[s];
    for (let i = 0; i < spec.ringCount; i++) {
      const a = (i / spec.ringCount) * Math.PI * 2 + s * 0.52 + (rng() - 0.5) * 0.18;
      const rXZ = spec.rXZ * radius * (0.94 + rng() * 0.12);
      const yPos = (spec.yBase + ((i % 2) - 0.5) * 0.025) * radius;
      const dir = new THREE.Vector3(
        Math.cos(a) * Math.sin(spec.tilt),
        Math.cos(spec.tilt),
        Math.sin(a) * Math.sin(spec.tilt)
      ).normalize();

      const disc = new THREE.PlaneGeometry(spec.diam * radius, spec.diam * radius, 2, 2);
      const pos = disc.getAttribute('position');
      const half = spec.diam * radius * 0.5 || 1;
      for (let k = 0; k < pos.count; k++) {
        const x = pos.getX(k);
        const y = pos.getY(k);
        const rNormSq = (x * x + y * y) / (half * half);
        pos.setZ(k, radius * 0.08 - rNormSq * radius * 0.10);
      }
      disc.computeVertexNormals();

      const qTwist = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rng() * Math.PI * 2);
      const qAlign = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      const placePos = new THREE.Vector3(Math.cos(a) * rXZ, yPos, Math.sin(a) * rXZ);
      disc.applyMatrix4(new THREE.Matrix4().compose(placePos, qAlign.multiply(qTwist), new THREE.Vector3(1, 1, 1)));

      // Soft outward dome normal blend
      const norm = disc.getAttribute('normal');
      const vN = new THREE.Vector3();
      for (let k = 0; k < pos.count; k++) {
        vN.fromBufferAttribute(norm, k).lerp(dir, 0.72).normalize();
        norm.setXYZ(k, vN.x, vN.y, vN.z);
      }

      const tint = rosetteTints[Math.floor(rng() * rosetteTints.length)];
      const colObj = new THREE.Color(tint);
      colObj.multiplyScalar(lerp(0.88, 1.0, 1 - s * 0.25));
      setGeometryVertexColor(disc, colObj.getHex());
      parts.push(disc);
    }
  }

  const merged = mergeGeometries(parts);
  for (let i = 0; i < parts.length; i++) parts[i].dispose();
  return merged;
}

// Real 3D tapered individual grass blade strip helper (4 or 5 segments tapering cleanly to a sharp apex!)
// Writes aBladeParam = (heightFrac, bladePhase, tipLagScale) for GPU vertex-shader bending.
function appendGrassBladeStrip({
  positions,
  normals,
  colors,
  bladeParams,
  indices,
  rootX,
  rootY,
  rootZ,
  azimuth,
  length,
  baseWidth,
  splay,
  archOut,
  droopEnd,
  segments = 4,
  twist = 0,
  colBase,
  colMid,
  colTip,
  bladePhase = 0,
  tipLagScale = 1.0,
  maxH = 1.0,
  tipWidthFrac = 0.0,
}) {
  const cosA = Math.cos(azimuth);
  const sinA = Math.sin(azimuth);
  const workCol = new THREE.Color();
  const baseIdx = positions.length / 3;
  const pointedTip = tipWidthFrac <= 0.001;

  for (let s = 0; s <= segments; s++) {
    const u = s / segments;
    const h = u * maxH;
    const reach = u * Math.sin(splay) * length + Math.pow(u, 1.95) * archOut * length;
    const cy = rootY + u * Math.cos(splay) * length - Math.pow(u, 2.45) * droopEnd * length;
    const cx = rootX + cosA * reach;
    const cz = rootZ + sinA * reach;

    const widthScale = s === segments
      ? tipWidthFrac
      : u < 0.25
        ? lerp(0.92, 1.0, u / 0.25)
        : lerp(1.0, tipWidthFrac, Math.pow((u - 0.25) / 0.75, 0.88));
    const halfW = baseWidth * 0.5 * widthScale;

    const sideAng = azimuth + Math.PI * 0.5 + twist * u;
    const sx = Math.cos(sideAng);
    const sz = Math.sin(sideAng);

    const nx = cosA * 0.42;
    const ny = 0.82;
    const nz = sinA * 0.42;
    const nLen = Math.hypot(nx, ny, nz) || 1;

    if (u < 0.52) {
      workCol.copy(colBase).lerp(colMid, u / 0.52);
    } else {
      workCol.copy(colMid).lerp(colTip, (u - 0.52) / 0.48);
    }
    const rootAO = lerp(0.74, 1.0, smoothstep(0.0, 0.22, u));
    const r = workCol.r * rootAO;
    const g = workCol.g * rootAO;
    const b = workCol.b * rootAO;

    if (s === segments && pointedTip) {
      positions.push(cx, cy, cz);
      normals.push(nx / nLen, ny / nLen, nz / nLen);
      colors.push(r, g, b);
      bladeParams.push(h, bladePhase, tipLagScale);
    } else {
      positions.push(cx - sx * halfW, cy, cz - sz * halfW);
      normals.push(nx / nLen, ny / nLen, nz / nLen);
      colors.push(r, g, b);
      bladeParams.push(h, bladePhase, tipLagScale);

      positions.push(cx + sx * halfW, cy, cz + sz * halfW);
      normals.push(nx / nLen, ny / nLen, nz / nLen);
      colors.push(r * 0.94, g * 0.94, b * 0.94);
      bladeParams.push(h, bladePhase, tipLagScale);
    }
  }

  const quadSegs = pointedTip ? segments - 1 : segments;
  for (let s = 0; s < quadSegs; s++) {
    const i0 = baseIdx + s * 2;
    const i1 = i0 + 1;
    const i2 = i0 + 2;
    const i3 = i0 + 3;
    indices.push(i0, i1, i3, i0, i3, i2);
  }
  if (pointedTip) {
    const lastPair = baseIdx + (segments - 1) * 2;
    const tipIdx = lastPair + 2;
    indices.push(lastPair, lastPair + 1, tipIdx);
  }

  const endReach = Math.sin(splay) * length + archOut * length;
  return {
    x: rootX + cosA * endReach,
    y: rootY + Math.cos(splay) * length - droopEnd * length,
    z: rootZ + sinA * endReach,
  };
}

// Slender layered coastal dune-grass / sea-oat seed head spike welded seamlessly at baseH=0.86..1.00!
function appendSeedHeadSpike({
  positions,
  normals,
  colors,
  bladeParams,
  indices,
  tipX,
  tipY,
  tipZ,
  azimuth,
  splay,
  archOut,
  droopEnd,
  spikeLen,
  bladePhase,
  tipLagScale,
  baseH = 0.86,
}) {
  const cosA = Math.cos(azimuth);
  const sinA = Math.sin(azimuth);
  const tanX = cosA * (Math.sin(splay) + archOut * 1.45);
  const tanY = Math.cos(splay) - droopEnd * 1.65;
  const tanZ = sinA * (Math.sin(splay) + archOut * 1.45);
  const tLen = Math.hypot(tanX, tanY, tanZ) || 1;
  const dx = tanX / tLen;
  const dy = tanY / tLen;
  const dz = tanZ / tLen;

  const sideX = -sinA;
  const sideZ = cosA;
  const perpX = dy * sideZ;
  const perpY = dz * sideX - dx * sideZ;
  const perpZ = -dy * sideX;
  const pLen = Math.hypot(perpX, perpY, perpZ) || 1;
  const px = perpX / pLen;
  const py = perpY / pLen;
  const pz = perpZ / pLen;

  const colBot = new THREE.Color(0xc5b58d);
  const colMid = new THREE.Color(0xdfd3b4);
  const colTip = new THREE.Color(0xf1e8d4);
  const tmpC = new THREE.Color();

  // Two crossed narrow tapered plumed spikes welded strictly at h = baseH (zero detachment under wind!)
  for (let plane = 0; plane < 2; plane++) {
    const ux = plane === 0 ? sideX : px;
    const uy = plane === 0 ? 0 : py;
    const uz = plane === 0 ? sideZ : pz;
    const startIdx = positions.length / 3;
    const rings = [
      { t: 0.00, w: 0.0026, h: baseH },
      { t: 0.30, w: 0.0084, h: lerp(baseH, 1.0, 0.32) },
      { t: 0.68, w: 0.0068, h: lerp(baseH, 1.0, 0.68) },
      { t: 1.00, w: 0.0, h: 1.00 },
    ];
    for (let r = 0; r < rings.length; r++) {
      const rg = rings[r];
      const cx = tipX + dx * (rg.t * spikeLen);
      const cy = tipY + dy * (rg.t * spikeLen);
      const cz = tipZ + dz * (rg.t * spikeLen);
      if (rg.t < 0.45) tmpC.copy(colBot).lerp(colMid, clamp(rg.t / 0.45, 0, 1));
      else tmpC.copy(colMid).lerp(colTip, clamp((rg.t - 0.45) / 0.55, 0, 1));
      if (r === rings.length - 1) {
        positions.push(cx, cy, cz);
        normals.push(0, 1, 0);
        colors.push(tmpC.r, tmpC.g, tmpC.b);
        bladeParams.push(rg.h, bladePhase, tipLagScale);
      } else {
        positions.push(cx - ux * rg.w, cy - uy * rg.w, cz - uz * rg.w);
        normals.push(0, 1, 0);
        colors.push(tmpC.r, tmpC.g, tmpC.b);
        bladeParams.push(rg.h, bladePhase, tipLagScale);

        positions.push(cx + ux * rg.w, cy + uy * rg.w, cz + uz * rg.w);
        normals.push(0, 1, 0);
        colors.push(tmpC.r * 0.95, tmpC.g * 0.95, tmpC.b * 0.95);
        bladeParams.push(rg.h, bladePhase, tipLagScale);
      }
    }
    indices.push(
      startIdx, startIdx + 1, startIdx + 3, startIdx, startIdx + 3, startIdx + 2,
      startIdx + 2, startIdx + 3, startIdx + 5, startIdx + 2, startIdx + 5, startIdx + 4,
      startIdx + 4, startIdx + 5, startIdx + 6
    );
  }
}

// Real-blade coastal dune grass tuft: 32-34 separate tapered 4-segment blades starting from a ~6 cm ring
// with mixed lengths, dead straw blades, and optional 4 tall slender stalks topped by seed heads!
function buildRealBladeGrassTuftGeometry({
  bladeCount = 32,
  seedStalkCount = 0,
  seedStr = 'real-blade-tuft-v1',
} = {}) {
  const rng = createRng(seedStr);
  const positions = [];
  const normals = [];
  const colors = [];
  const bladeParams = [];
  const indices = [];

  // Natural California coastal dune grass palettes (silvery-sage, olive-oat, sun-bleached straw, dead straw)
  const palettes = [
    { b: new THREE.Color(0x697458), m: new THREE.Color(0x939d7b), t: new THREE.Color(0xcbc6a6) }, // coastal sage-green
    { b: new THREE.Color(0x747b5c), m: new THREE.Color(0xa2a684), t: new THREE.Color(0xd7cfb0) }, // pale sea-oat sage
    { b: new THREE.Color(0x847e62), m: new THREE.Color(0xbdb490), t: new THREE.Color(0xe3d9be) }, // warm bleached oat
    { b: new THREE.Color(0x7c684b), m: new THREE.Color(0xb8a17a), t: new THREE.Color(0xdac8a4) }, // dead dry straw
  ];

  const goldenAngle = 2.399963229728653;

  for (let i = 0; i < bladeCount; i++) {
    const frac = (i + 0.5) / bladeCount;
    const isDeadStraw = i % 8 === 1 || i % 11 === 4;
    const isOuter = frac > 0.52;
    const az = i * goldenAngle + (rng() - 0.5) * 0.42;
    // Small base ring ~6 cm across (radius 0.006m..0.032m -> diameter ~6.4 cm), rooted cleanly below sand
    const ringR = lerp(0.006, 0.032, Math.sqrt(frac));
    const rootX = Math.cos(az) * ringR;
    const rootZ = Math.sin(az) * ringR;
    const rootY = -0.022;

    const length = isDeadStraw
      ? 0.24 + rng() * 0.26
      : isOuter
        ? 0.28 + rng() * 0.26
        : 0.44 + rng() * 0.30;
    const baseWidth = isDeadStraw
      ? 0.0082 + rng() * 0.0038
      : 0.0092 + rng() * 0.0046;
    const splay = isDeadStraw
      ? 0.46 + rng() * 0.36
      : isOuter
        ? 0.32 + rng() * 0.32
        : 0.12 + rng() * 0.22;
    const archOut = isDeadStraw
      ? 0.32 + rng() * 0.22
      : 0.18 + rng() * 0.24;
    const droopEnd = isDeadStraw
      ? 0.22 + rng() * 0.18
      : 0.09 + rng() * 0.15;

    const pal = isDeadStraw
      ? palettes[3]
      : palettes[Math.floor(rng() * 3)];

    appendGrassBladeStrip({
      positions,
      normals,
      colors,
      bladeParams,
      indices,
      rootX,
      rootY,
      rootZ,
      azimuth: az,
      length,
      baseWidth,
      splay,
      archOut,
      droopEnd,
      segments: 4,
      twist: (rng() - 0.5) * 0.9,
      colBase: pal.b,
      colMid: pal.m,
      colTip: pal.t,
      bladePhase: rng(),
      tipLagScale: 0.78 + (length / 0.74) * 0.55,
    });
  }

  // Tall slender flowering stalks (culm stays crisp up to h=0.86!) welded seamlessly into narrow seed-head spikes (h=0.86..1.00)
  const stalkBase = new THREE.Color(0x757b5b);
  const stalkMid = new THREE.Color(0xa9a683);
  const stalkTip = new THREE.Color(0xcfc5a2);
  for (let s = 0; s < seedStalkCount; s++) {
    const az = (s / seedStalkCount) * Math.PI * 2 + (rng() - 0.5) * 0.65;
    const ringR = 0.008 + rng() * 0.014;
    const length = 0.60 + rng() * 0.18;
    const splay = 0.09 + rng() * 0.14;
    const archOut = 0.14 + rng() * 0.14;
    const droopEnd = 0.06 + rng() * 0.08;
    const bPhase = rng();
    const lag = 1.24 + rng() * 0.22;

    const tip = appendGrassBladeStrip({
      positions,
      normals,
      colors,
      bladeParams,
      indices,
      rootX: Math.cos(az) * ringR,
      rootY: -0.022,
      rootZ: Math.sin(az) * ringR,
      azimuth: az,
      length,
      baseWidth: 0.0078,
      splay,
      archOut,
      droopEnd,
      segments: 5,
      twist: (rng() - 0.5) * 0.35,
      colBase: stalkBase,
      colMid: stalkMid,
      colTip: stalkTip,
      bladePhase: bPhase,
      tipLagScale: lag,
      maxH: 0.86,
      tipWidthFrac: 0.62,
    });

    appendSeedHeadSpike({
      positions,
      normals,
      colors,
      bladeParams,
      indices,
      tipX: tip.x,
      tipY: tip.y,
      tipZ: tip.z,
      azimuth: az,
      splay,
      archOut,
      droopEnd,
      spikeLen: 0.095 + rng() * 0.04,
      bladePhase: bPhase,
      tipLagScale: lag,
      baseH: 0.86,
    });
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('aBladeParam', new THREE.Float32BufferAttribute(bladeParams, 3));
  geom.setIndex(indices);
  return geom;
}

// Low gentle asymmetric windward sand hummock piled softly against each dune grass clump (24 tris)
// Softly blended upward normals + buried rim melt seamlessly into dune sand with zero pillow seam!
function buildWindwardSandMoundGeometry() {
  const segs = 8;
  const positions = [];
  const uvs = [];
  const indices = [];

  // Gentle windward drift crest (~2.8 cm) shifted subtly toward -X (windward side)
  positions.push(-0.036, 0.028, 0.0);
  uvs.push(0.5, 0.5);

  const rings = [
    { rX: 0.135, rZ: 0.115, offX: -0.018, y: 0.012 },
    { rX: 0.275, rZ: 0.235, offX: 0.018, y: -0.024 },
  ];

  for (let r = 0; r < rings.length; r++) {
    const rg = rings[r];
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const x = rg.offX + Math.cos(a) * rg.rX;
      const z = Math.sin(a) * rg.rZ;
      positions.push(x, rg.y, z);
      uvs.push(0.5 + x * 0.22, 0.5 + z * 0.22);
    }
  }

  for (let s = 0; s < segs; s++) {
    const next = (s + 1) % segs;
    indices.push(0, 1 + next, 1 + s);
  }
  for (let s = 0; s < segs; s++) {
    const next = (s + 1) % segs;
    const i0 = 1 + s;
    const i1 = 1 + next;
    const o0 = 1 + segs + s;
    const o1 = 1 + segs + next;
    indices.push(i0, i1, o1, i0, o1, o0);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  // Blend normals 58% toward straight up so the mound integrates smoothly into the sloped dune sand
  const nAttr = geom.attributes.normal;
  for (let i = 0; i < nAttr.count; i++) {
    const nx = nAttr.getX(i) * 0.42;
    const ny = nAttr.getY(i) * 0.42 + 0.58;
    const nz = nAttr.getZ(i) * 0.42;
    const l = Math.hypot(nx, ny, nz) || 1;
    nAttr.setXYZ(i, nx / l, ny / l, nz / l);
  }
  nAttr.needsUpdate = true;
  return geom;
}

function getSharedGeometries() {
  if (_sharedGeos) return _sharedGeos;

  const shadowDisc = new THREE.PlaneGeometry(1, 1, 1, 1);
  shadowDisc.rotateX(-Math.PI * 0.5);

  _sharedGeos = {
    // Near LOD: 62 real separate 3D 6-petal cupped flowers + ~185 per-flower pink-tipped stamens
    parvBloomHeadNear: buildParvRealFloretsHeadGeometry(1.0, {
      floretCount: 62,
      mode: 'bloom',
      seedStr: 'parv-real-near-v1',
    }),
    parvBloomStamensNear: buildParvRealStamensGeometry(1.0, {
      floretCount: 62,
      seedStr: 'parv-real-near-v1',
    }),
    // Mid LOD: 36 real separate 3D flowers + ~100 per-flower pink-tipped stamens (secondary heads on near shrubs)
    parvBloomHeadMid: buildParvRealFloretsHeadGeometry(1.0, {
      floretCount: 36,
      mode: 'bloom',
      seedStr: 'parv-real-mid-v1',
    }),
    parvBloomStamensMid: buildParvRealStamensGeometry(1.0, {
      floretCount: 36,
      seedStr: 'parv-real-mid-v1',
    }),
    // Far LOD: simple soft sculptural multi-puff cluster for distant shrubs (60 fps mobile!)
    parvBloomHeadFar: buildParvSoftFarHeadGeometry(1.0, {
      mode: 'bloom',
      seedStr: 'parv-far-bloom-v1',
    }),
    parvBudHeadNear: buildParvRealFloretsHeadGeometry(0.68, {
      floretCount: 28,
      mode: 'bud',
      seedStr: 'parv-real-bud-v1',
    }),
    parvBudHeadFar: buildParvSoftFarHeadGeometry(0.66, {
      mode: 'bud',
      seedStr: 'parv-far-bud-v1',
    }),
    parvRustHeadNear: buildParvRealFloretsHeadGeometry(1.0, {
      floretCount: 44,
      mode: 'rust',
      seedStr: 'parv-real-rust-v1',
    }),
    parvRustHeadFar: buildParvSoftFarHeadGeometry(1.0, {
      mode: 'rust',
      seedStr: 'parv-far-rust-v1',
    }),
    fascBloomHead: buildFascDomeClusterGeometry(1.0, {
      coreBotHex: 0xaab397,
      coreMidHex: 0xeae4d0,
      coreTopHex: 0xf8f3e3,
      rosetteTints: [0xffffff, 0xfbf7ea, 0xf3ecd8, 0xebe4ce],
      rayHex: 0x7f8268,
      seedStr: 'fasc-bloom-3d',
    }),
    fascBudHead: buildFascDomeClusterGeometry(0.58, {
      coreBotHex: 0x9ca68b,
      coreMidHex: 0xd4d9c2,
      coreTopHex: 0xe6e4cf,
      rosetteTints: [0xf2f2e4, 0xe6e8d5],
      rayHex: 0x767c63,
      seedStr: 'fasc-bud-3d',
    }),
    fascRustHead: buildFascDomeClusterGeometry(1.0, {
      coreBotHex: 0x5c3a27,
      coreMidHex: 0x7d4f34,
      coreTopHex: 0x996646,
      rosetteTints: [0xffffff, 0xf0dac8, 0xe4ccb8],
      rayHex: 0x5c4230,
      seedStr: 'fasc-rust-3d',
    }),
    eggCap: buildCuppedCardGeometry(1.16, 1.16, 0.14, 0.10, false),
    grassTuft: buildRealBladeGrassTuftGeometry({
      bladeCount: 32,
      seedStalkCount: 0,
      seedStr: 'real-blade-std-v1',
    }),
    duneStalk: buildRealBladeGrassTuftGeometry({
      bladeCount: 34,
      seedStalkCount: 4,
      seedStr: 'real-blade-seed-v1',
    }),
    windwardSandMound: buildWindwardSandMoundGeometry(),
    scrubWash: new THREE.PlaneGeometry(1, 0.52, 1, 1),
    shadowDisc,
  };

  _sharedGeos.eggCap.rotateX(-Math.PI * 0.5);
  _sharedGeos.scrubWash.translate(0, 0.24, 0);
  return _sharedGeos;
}

// ---------------------------------------------------------------------------
// Public API 2: createBuckwheatPlant({ species, seed, position, textures })
// ---------------------------------------------------------------------------

function applyPosition(obj, position) {
  if (!position) return;
  if (Array.isArray(position)) {
    obj.position.set(position[0] || 0, position[1] || 0, position[2] || 0);
  } else if (typeof position === 'object') {
    obj.position.set(position.x || 0, position.y || 0, position.z || 0);
  }
}

export function createBuckwheatPlant({
  species = 'parvifolium',
  seed = 1,
  position = null,
  textures = null,
  detail = null,
  getSandHeight = null,
} = {}) {
  const isParv = species !== 'fasciculatum';
  const tex = textures || createPlantTextures();
  const geos = getSharedGeometries();
  const rng = createRng(`${species}-${seed}`);
  const basePosX = position ? (Array.isArray(position) ? (position[0] || 0) : (position.x || 0)) : 0;
  const basePosY = position ? (Array.isArray(position) ? (position[1] || 0) : (position.y || 0)) : 0;
  const basePosZ = position ? (Array.isArray(position) ? (position[2] || 0) : (position.z || 0)) : 0;
  const isNearDetail = detail ? detail === 'near' : basePosZ > -1.10;

  function sampleRelSandY(dx, dz) {
    if (typeof getSandHeight !== 'function') return 0;
    return getSandHeight(basePosX + dx, basePosZ + dz) - basePosY;
  }

  const group = new THREE.Group();
  group.name = isParv ? 'EriogonumParvifolium' : 'EriogonumFasciculatum';
  applyPosition(group, position);

  // Terrain-conforming dark contact shadow + fallen leaf litter mesh hugging every dune slope/ripple!
  // Zero flat-plane terrain intersection edges and always darker than sand even at sunset.
  const shadowMat = new THREE.MeshBasicMaterial({
    map: tex.sandShadowPuddle || createPlantTextures().sandShadowPuddle,
    transparent: true,
    opacity: 0.88,
    fog: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const shadowGeo = new THREE.PlaneGeometry(1.56, 1.56, 14, 14);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowBaseXZ = [];
  {
    const sp = shadowGeo.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      shadowBaseXZ.push(sp.getX(i), sp.getZ(i));
    }
  }
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  const shadowBaseSize = isParv ? (1.18 + rng() * 0.16) : (0.94 + rng() * 0.14);
  const shadowRotY = rng() * Math.PI * 2;
  const cosSh = Math.cos(shadowRotY);
  const sinSh = Math.sin(shadowRotY);
  shadowMesh.renderOrder = -1;
  group.add(shadowMesh);

  let lastConformedScale = -1;
  function conformShadowToSand(scale) {
    if (Math.abs(scale - lastConformedScale) < 0.025) return;
    lastConformedScale = scale;
    const sp = shadowGeo.attributes.position;
    const sx = scale;
    const sz = scale * 0.94;
    for (let i = 0; i < sp.count; i++) {
      const bx = shadowBaseXZ[i * 2] * sx;
      const bz = shadowBaseXZ[i * 2 + 1] * sz;
      const rx = bx * cosSh - bz * sinSh;
      const rz = bx * sinSh + bz * cosSh;
      const ly = sampleRelSandY(rx, rz) + 0.005;
      sp.setXYZ(i, rx, ly, rz);
    }
    sp.needsUpdate = true;
  }
  conformShadowToSand(shadowBaseSize);

  // Real 3D curled fallen dead brown leaves scattered on the sand beneath & around the shrub skirt
  const litterMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    vertexColors: true,
    side: THREE.DoubleSide,
    emissive: 0x1a1009,
    emissiveIntensity: 0.18,
  });
  const litterPieces = [];
  const deadLeafPalette = [0x6e472d, 0x593923, 0x805537, 0x4b301d, 0x8c6240];
  const litterCount = isParv ? 26 : 14;
  for (let i = 0; i < litterCount; i++) {
    const a = (i / litterCount) * Math.PI * 2 + (rng() - 0.5) * 0.52;
    const r = (isParv ? 0.16 : 0.14) + Math.pow(rng(), 0.72) * (isParv ? 0.44 : 0.30);
    const lx = Math.cos(a) * r;
    const lz = Math.sin(a) * r;
    const ly = sampleRelSandY(lx, lz);
    const lw = 0.022 + rng() * 0.016;
    const lh = 0.014 + rng() * 0.010;
    const chip = buildCuppedCardGeometry(lw, lh, 0.007, 0.006, false);
    // Gentle organic upward curl so leaves read cleanly as dried leaves (never razor-flat edge-on)
    chip.rotateX(-Math.PI / 2 + (rng() > 0.5 ? 1 : -1) * (0.16 + rng() * 0.24));
    chip.rotateZ((rng() - 0.5) * 0.34);
    chip.rotateY(rng() * Math.PI * 2);
    // Sit right on the sand (a few edges half-buried)
    chip.translate(lx, ly + 0.004 + rng() * 0.005, lz);
    setGeometryVertexColor(chip, deadLeafPalette[i % deadLeafPalette.length], 0.08, rng);
    litterPieces.push(chip);
  }
  const mergedLitter = mergeGeometries(litterPieces);
  for (let i = 0; i < litterPieces.length; i++) litterPieces[i].dispose();
  const litterMesh = new THREE.Mesh(mergedLitter, litterMat);
  group.add(litterMesh);

  const plantRoot = new THREE.Group();
  group.add(plantRoot);

  // Per-plant matte watercolor materials (never glossy plastic, muted natural coastal palette!)
  const stemMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    vertexColors: true,
    emissive: isParv ? 0x1a1410 : 0x171410,
    emissiveIntensity: 0.22,
  });

  const leafMat = new THREE.MeshLambertMaterial({
    map: isParv ? tex.parvLeafCluster : tex.fascLeafCluster,
    alphaTest: 0.26,
    side: THREE.DoubleSide,
    vertexColors: true,
    emissive: isParv ? 0x1b2016 : 0x1b2017,
    emissiveIntensity: 0.28,
  });

  // Real 3D parvifolium flowers use pure vertex-colored matte Lambert shading (zero printed ball texture!)
  const budMat = isParv
    ? new THREE.MeshLambertMaterial({
        color: 0xffffff,
        vertexColors: true,
        side: THREE.DoubleSide,
        emissive: 0x24251d,
        emissiveIntensity: 0.22,
      })
    : new THREE.MeshLambertMaterial({
        map: tex.parvFlowerBud,
        color: 0xf0ede0,
        alphaTest: 0.22,
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
        vertexColors: true,
        emissive: 0x26261e,
        emissiveIntensity: 0.28,
      });

  const bloomMat = isParv
    ? new THREE.MeshLambertMaterial({
        color: 0xffffff,
        vertexColors: true,
        side: THREE.DoubleSide,
        emissive: 0x2e2724,
        emissiveIntensity: 0.24,
      })
    : new THREE.MeshLambertMaterial({
        map: tex.fascFlowerBloom,
        alphaTest: 0.22,
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
        vertexColors: true,
        emissive: 0x302e25,
        emissiveIntensity: 0.32,
      });

  const stamenMat = isParv
    ? new THREE.MeshLambertMaterial({
        color: 0xffffff,
        vertexColors: true,
        side: THREE.DoubleSide,
        emissive: 0x331b22,
        emissiveIntensity: 0.30,
      })
    : null;

  const rustMat = isParv
    ? new THREE.MeshLambertMaterial({
        color: 0xffffff,
        vertexColors: true,
        side: THREE.DoubleSide,
        emissive: 0x24150e,
        emissiveIntensity: 0.20,
      })
    : new THREE.MeshLambertMaterial({
        map: tex.fascFlowerRust,
        alphaTest: 0.22,
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
        vertexColors: true,
        emissive: 0x281710,
        emissiveIntensity: 0.24,
      });

  const eggMat = isParv
    ? new THREE.MeshLambertMaterial({
        map: tex.parvEggCaterpillar,
        transparent: true,
        depthWrite: false,
        opacity: 0,
        side: THREE.DoubleSide,
        emissive: 0x3b312d,
        emissiveIntensity: 0.34,
      })
    : null;

  // Weathered coastal cinnamon-gray-brown woody branch tint endpoints (#655246 -> #7a5a48 -> #8d7664)
  const stemBaseHex = isParv ? 0x655246 : 0x5f554b;
  const stemMidHex = isParv ? 0x7a5a48 : 0x6f6154;
  const stemTipHex = isParv ? 0x8d7664 : 0x827868;

  // -------------------------------------------------------------------------
  // 1. Tender Early Sprout Group (visible while growth < 0.34)
  // -------------------------------------------------------------------------
  const sproutGroup = new THREE.Group();
  {
    const sproutGeos = [];
    const count = 3;
    for (let i = 0; i < count; i++) {
      const card = buildCuppedCardGeometry(0.14, 0.15, 0.02, 0.015, true);
      card.rotateX(0.42 + rng() * 0.22);
      card.rotateY((i / count) * Math.PI * 2 + rng() * 0.4);
      card.translate(0, -0.025, 0);
      setGeometryVertexColor(card, isParv ? 0xf2f4e8 : 0xeef2e6, 0.05, rng);
      sproutGeos.push(card);
    }
    const mergedSprout = mergeGeometries(sproutGeos);
    for (let i = 0; i < sproutGeos.length; i++) sproutGeos[i].dispose();
    sproutGroup.add(new THREE.Mesh(mergedSprout, leafMat));
  }
  plantRoot.add(sproutGroup);

  // -------------------------------------------------------------------------
  // 2. Grounded Woody Root Crown + Flattened Basal Foliage Skirt Sitting Flush on Sand
  // -------------------------------------------------------------------------
  {
    // Fine weathered root crown buried firmly into dune sand
    const baseStem = new THREE.CylinderGeometry(
      isParv ? 0.0085 : 0.009,
      isParv ? 0.015 : 0.016,
      0.08,
      5,
      1
    );
    baseStem.translate(0, -0.022, 0);
    setGeometryGradientVertexColor(baseStem, 0x56463c, stemBaseHex, stemMidHex, -0.062, 0.018);
    plantRoot.add(new THREE.Mesh(baseStem, stemMat));

    // Flattened ground-hugging basal skirt cards sitting flush along the dune slope (zero basket gap!)
    const innerLeaves = [];
    const skirtCount = isParv ? 6 : 4;
    for (let i = 0; i < skirtCount; i++) {
      const a = (i / skirtCount) * Math.PI * 2 + (rng() - 0.5) * 0.38;
      const dist = isParv ? (0.10 + rng() * 0.16) : (0.07 + rng() * 0.10);
      const wx = Math.sin(a) * dist;
      const wz = Math.cos(a) * dist;
      const sy = sampleRelSandY(wx, wz);
      const w = isParv ? (0.34 + rng() * 0.08) : 0.30;
      const h = isParv ? (0.28 + rng() * 0.08) : 0.32;
      const c = buildCuppedCardGeometry(w, h, 0.032, 0.022, true);
      // Nearly flat sprawling tilt so underside hugs the sand instead of curving upward like a bowl
      c.rotateX(isParv ? (1.16 + rng() * 0.24) : (0.68 + rng() * 0.22));
      c.rotateY(a);
      c.translate(wx, sy - 0.016, wz);
      setGeometryVertexColor(c, i % 2 === 0 ? 0xc2c6b6 : 0xb4b8a6, 0.06, rng);
      innerLeaves.push(c);
    }
    const mergedInner = mergeGeometries(innerLeaves);
    for (let i = 0; i < innerLeaves.length; i++) innerLeaves[i].dispose();
    plantRoot.add(new THREE.Mesh(mergedInner, leafMat));
  }

  // -------------------------------------------------------------------------
  // 3. Sprawling Ground-Runner Branches + Low-Domed Flowering Boughs & 3D Florets
  // -------------------------------------------------------------------------
  const branchCount = isParv ? 8 : 5;
  const branches = [];
  const flowerHeads = [];

  for (let b = 0; b < branchCount; b++) {
    const isGroundRunner = isParv && b % 2 === 1;
    const yaw = (b / branchCount) * Math.PI * 2 + (rng() - 0.5) * 0.36;
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const branchPivot = new THREE.Group();
    // Anchor deep into sand so low sprawling branches emerge directly out of dune surface
    branchPivot.position.set(0, -0.016, 0);
    branchPivot.rotation.y = yaw;
    plantRoot.add(branchPivot);

    const reach = isParv
      ? (isGroundRunner ? 0.50 + rng() * 0.22 : 0.36 + rng() * 0.14)
      : 0.34 + rng() * 0.16;
    const swayLat = (rng() - 0.5) * 0.12;

    // Sample actual sloped dune sand along this branch's azimuth so sprawling runners hug the ground
    // and several lowest tips literally lie half-buried in sand!
    const sandAtMid1 = sampleRelSandY(sinY * reach * 0.34, cosY * reach * 0.34) + 0.016;
    const sandAtMid2 = sampleRelSandY(sinY * reach * 0.72, cosY * reach * 0.72) + 0.016;
    const sandAtTip = sampleRelSandY(sinY * reach, cosY * reach) + 0.016;

    let mainCurve;
    if (isGroundRunner) {
      // Sprawling coastal buckwheat ground-runner: lies flat along the sand, outer tip grazing or half-buried!
      const buryTip = (b === 1 || b === 5) ? -0.018 : 0.014;
      mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.036, 0),
        new THREE.Vector3(swayLat * 0.32, sandAtMid1 + 0.048 + rng() * 0.025, reach * 0.34),
        new THREE.Vector3(swayLat * 0.76, sandAtMid2 + 0.032 + rng() * 0.028, reach * 0.72),
        new THREE.Vector3(swayLat, sandAtTip + buryTip + rng() * 0.016, reach),
      ]);
    } else {
      const archPeak = isParv
        ? 0.17 + rng() * 0.09
        : 0.42 + rng() * 0.17;
      const tipDrop = isParv
        ? 0.06 + rng() * 0.07
        : 0.38 + rng() * 0.16;
      mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.038, 0),
        new THREE.Vector3(swayLat * 0.32, Math.max(sandAtMid1 + 0.04, archPeak * 0.56), reach * 0.34),
        new THREE.Vector3(swayLat * 0.78, Math.max(sandAtMid2 + 0.05, archPeak), reach * 0.72),
        new THREE.Vector3(swayLat, Math.max(sandAtTip + 0.02, tipDrop), reach),
      ]);
    }

    const stemPieces = [];
    // Much finer & naturally tapered (~0.42x previous thickness: 0.0052 tapering to 0.0020!)
    const mainBranch = buildTaperedBranchGeometry(
      mainCurve,
      7,
      isParv ? 0.0052 : 0.0048,
      0.0020,
      4,
      stemBaseHex,
      stemMidHex
    );
    stemPieces.push(mainBranch);

    const leafCardsForBranch = isGroundRunner ? 4 : 3;
    const leafPieces = [];

    for (let l = 0; l < leafCardsForBranch; l++) {
      const t = lerp(0.14, 0.96, l / (leafCardsForBranch - 1));
      const pt = mainCurve.getPoint(t);
      const cardW = isGroundRunner ? (0.30 + rng() * 0.10) : (isParv ? (0.31 + rng() * 0.10) : (0.30 + rng() * 0.10));
      const cardH = isGroundRunner ? (0.25 + rng() * 0.08) : (isParv ? (0.27 + rng() * 0.09) : (0.35 + rng() * 0.11));
      const card = buildCuppedCardGeometry(cardW, cardH, isGroundRunner ? 0.028 : 0.042, isGroundRunner ? 0.018 : 0.032, true);

      const pitch = isGroundRunner
        ? lerp(1.06, 1.38, t) + (rng() - 0.5) * 0.16
        : isParv
          ? lerp(0.58, 1.12, t) + (rng() - 0.5) * 0.22
          : lerp(0.28, 0.72, t) + (rng() - 0.5) * 0.20;
      const sideTwist = (l % 2 === 0 ? 1 : -1) * (0.42 + rng() * 0.44);
      const roll = (rng() - 0.5) * 0.34;

      card.rotateZ(roll);
      card.rotateX(pitch);
      card.rotateY(sideTwist);
      card.translate(pt.x, pt.y - (isGroundRunner ? 0.018 : 0.032), pt.z);

      const tintHex = isGroundRunner
        ? (t > 0.65 ? 0xe8e5d8 : 0xcfcfc2)
        : (t > 0.65 ? 0xfaf7ef : t > 0.4 ? 0xeeede3 : 0xdcdfd4);
      setGeometryVertexColor(card, tintHex, 0.06, rng);
      leafPieces.push(card);
    }

    // Flowering peduncles & seam-free 3D floret cluster heads
    // Upper boughs carry 2-3 lush heads; sprawling ground-runners send up 1-2 lower coastal heads
    const headsOnBranch = isParv
      ? (isGroundRunner ? (b === 1 || b === 5 ? 2 : 1) : (b === 0 || b === 4 ? 3 : 2))
      : 2;

    for (let h = 0; h < headsOnBranch; h++) {
      const anchorT = isGroundRunner
        ? (headsOnBranch === 2 ? [0.36, 0.66][h] : 0.54)
        : headsOnBranch === 3
          ? [0.44, 0.72, 0.95][h]
          : headsOnBranch === 2
            ? [0.48, 0.88][h]
            : 0.68;
      const basePt = mainCurve.getPoint(anchorT);

      const latSpread = (h % 2 === 0 ? 1 : -1) * (0.05 + rng() * 0.08);
      const pedHeight = isParv
        ? (isGroundRunner ? 0.12 + rng() * 0.09 : (0.14 + rng() * 0.12) * (1.12 - anchorT * 0.22))
        : (0.18 + rng() * 0.15);
      const pedOut = isParv
        ? 0.06 + rng() * 0.09
        : 0.05 + rng() * 0.08;

      const midPt = new THREE.Vector3(
        basePt.x + latSpread * 0.5,
        basePt.y + pedHeight * 0.58,
        basePt.z + pedOut * 0.45
      );
      const tipPt = new THREE.Vector3(
        basePt.x + latSpread,
        basePt.y + pedHeight,
        basePt.z + pedOut
      );

      // Delicate slender tapered flower peduncle (0.0024 tapering down to 0.0013 right into calyx!)
      const pedCurve = new THREE.CatmullRomCurve3([basePt, midPt, tipPt]);
      const pedTube = buildTaperedBranchGeometry(
        pedCurve,
        4,
        0.0024,
        0.0013,
        4,
        stemMidHex,
        stemTipHex
      );
      stemPieces.push(pedTube);

      const headPivot = new THREE.Group();
      headPivot.position.copy(tipPt);
      branchPivot.add(headPivot);

      const baseRadius = isParv
        ? 0.064 + rng() * 0.020
        : 0.082 + rng() * 0.024;

      const isPrimaryHead = h === 0 || h === headsOnBranch - 1;
      const budGeo = isParv
        ? (isNearDetail ? geos.parvBudHeadNear : geos.parvBudHeadFar)
        : geos.fascBudHead;
      const bloomGeo = isParv
        ? (isNearDetail ? (isPrimaryHead ? geos.parvBloomHeadNear : geos.parvBloomHeadMid) : geos.parvBloomHeadFar)
        : geos.fascBloomHead;
      const rustGeo = isParv
        ? (isNearDetail ? geos.parvRustHeadNear : geos.parvRustHeadFar)
        : geos.fascRustHead;

      const headRotY = rng() * Math.PI * 2;
      const budMesh = new THREE.Mesh(budGeo, budMat);
      budMesh.rotation.y = headRotY;
      headPivot.add(budMesh);

      const bloomMesh = new THREE.Mesh(bloomGeo, bloomMat);
      bloomMesh.rotation.y = headRotY;
      headPivot.add(bloomMesh);

      // Per-flower hair-like white filaments + ruby-pink anthers emerging directly out of each flower's cup!
      let stamenMesh = null;
      if (isParv && isNearDetail) {
        const stamenGeo = isPrimaryHead ? geos.parvBloomStamensNear : geos.parvBloomStamensMid;
        stamenMesh = new THREE.Mesh(stamenGeo, stamenMat);
        // Exact same rotation as bloomMesh so every stamen grows out of its own flower throat!
        stamenMesh.rotation.y = headRotY;
        headPivot.add(stamenMesh);
      }

      const rustMesh = new THREE.Mesh(rustGeo, rustMat);
      rustMesh.rotation.y = headRotY + 0.35;
      headPivot.add(rustMesh);

      let eggMesh = null;
      if (isParv && (h === 0 || (b % 2 === 0 && h === 1))) {
        eggMesh = new THREE.Mesh(geos.eggCap, eggMat);
        eggMesh.position.y = baseRadius * 0.78;
        eggMesh.rotation.y = rng() * Math.PI * 2;
        eggMesh.visible = false;
        headPivot.add(eggMesh);
      }

      flowerHeads.push({
        pivot: headPivot,
        budMesh,
        bloomMesh,
        stamenMesh,
        rustMesh,
        eggMesh,
        baseRadius,
        // Exact local +Y floret crown apex (real 3D top petals sit at ~0.82 * radius; far soft lobes ~0.72)
        crownFactor: isParv ? (isNearDetail ? 0.82 : 0.72) : 0.46,
        phase: rng() * Math.PI * 2,
        swayAmp: 0.75 + rng() * 0.45,
        bloomOffset: (rng() - 0.5) * 0.28,
        rustOffset: (rng() - 0.5) * 0.34,
        currentScale: 0,
        isBlooming: false,
      });
    }

    const mergedStems = mergeGeometries(stemPieces);
    for (let i = 0; i < stemPieces.length; i++) stemPieces[i].dispose();
    branchPivot.add(new THREE.Mesh(mergedStems, stemMat));

    const mergedLeaves = mergeGeometries(leafPieces);
    for (let i = 0; i < leafPieces.length; i++) leafPieces[i].dispose();
    branchPivot.add(new THREE.Mesh(mergedLeaves, leafMat));

    branches.push({
      pivot: branchPivot,
      baseYaw: yaw,
      phase: rng() * Math.PI * 2,
      flexibility: isGroundRunner ? (0.24 + rng() * 0.16) : (0.72 + rng() * 0.45),
      baseArch: isGroundRunner ? (0.015 + rng() * 0.02) : (isParv ? 0.05 + rng() * 0.06 : -0.04 + rng() * 0.06),
      isGroundRunner,
    });
  }

  // Reusable scratch objects (zero per-frame GC allocations!)
  const tmpWorldPos = new THREE.Vector3();
  const tmpWorldScale = new THREE.Vector3();
  const dryLeafColor = new THREE.Color(isParv ? 0xd4c8b0 : 0xd5ccb4);
  const wetLeafColor = new THREE.Color(0xffffff);
  const agedLeafColor = new THREE.Color(0xe8dac9);
  const freshBloomColor = new THREE.Color(0xffffff);
  const warmBloomColor = new THREE.Color(0xe5c8b6);
  const freshStamenColor = new THREE.Color(0xffffff);
  const agedStamenColor = new THREE.Color(0xcfa597);
  const workColor = new THREE.Color();

  // -------------------------------------------------------------------------
  // Update Loop: growth, seasonal bloom/rust, eggs, moisture, wind sway
  // -------------------------------------------------------------------------
  function update(state = {}, time = 0, wind = {}) {
    const ageMonths = state.ageMonths ?? 12;
    const growth = clamp(state.growth ?? 1, 0, 1);
    const bloom = clamp(state.bloom ?? 0.6, 0, 1);
    const rust = clamp(state.rust ?? 0, 0, 1);
    const eggs = clamp(state.eggs ?? 0, 0, 1);
    const moisture = clamp(state.moisture ?? 0.65, 0, 1);
    const maturity = clamp(state.maturity ?? 1.0, 0.35, 1.5);

    const windStrength = clamp(wind.strength ?? 0.32, 0, 2.5);
    const windDirX = wind.dirX ?? 0.85;
    const windDirZ = wind.dirZ ?? 0.45;
    const windGust = clamp(wind.gust ?? 0, 0, 2.0);
    const windAngle = Math.atan2(windDirX, windDirZ);
    const effectiveWind = windStrength + windGust * 0.75;

    if (growth <= 0.005) {
      plantRoot.visible = false;
      shadowMesh.visible = false;
      litterMesh.visible = false;
      for (let i = 0; i < flowerHeads.length; i++) flowerHeads[i].isBlooming = false;
      return;
    }
    plantRoot.visible = true;
    shadowMesh.visible = true;
    litterMesh.visible = growth > 0.24;

    const sproutFactor = growth < 0.36 ? smoothstep(0.01, 0.14, growth) * (1 - smoothstep(0.22, 0.36, growth)) : 0;
    sproutGroup.visible = sproutFactor > 0.01;
    if (sproutGroup.visible) {
      const ss = (0.35 + sproutFactor * 0.85) * Math.sqrt(maturity);
      sproutGroup.scale.setScalar(ss);
    }

    const shrubGrowth = smoothstep(0.08, 1.0, growth);
    const mainScale = lerp(0.14, 1.0, Math.pow(shrubGrowth, 0.78)) * maturity;
    const spreadXZ = isParv ? mainScale * lerp(0.76, 1.08, shrubGrowth) : mainScale;
    const heightY = mainScale * lerp(0.84, 0.96, moisture * 0.6 + 0.4);
    plantRoot.scale.set(spreadXZ, heightY, spreadXZ);

    // Terrain-conforming dark contact shadow hugs dune slopes with zero clipping edge!
    const shadowScale = Math.max(0.24, spreadXZ) * shadowBaseSize;
    conformShadowToSand(shadowScale);
    shadowMat.opacity = lerp(0.32, 0.90, smoothstep(0.05, 0.75, growth));

    workColor.copy(dryLeafColor).lerp(wetLeafColor, smoothstep(0.0, 0.85, moisture));
    const ageWarmth = smoothstep(10, 36, ageMonths) * 0.16 + rust * 0.16;
    workColor.lerp(agedLeafColor, clamp(ageWarmth, 0, 0.30));
    leafMat.color.copy(workColor);

    bloomMat.color.copy(freshBloomColor).lerp(warmBloomColor, rust * 0.45);
    if (stamenMat) {
      stamenMat.color.copy(freshStamenColor).lerp(agedStamenColor, rust * 0.65);
    }

    if (eggMat) {
      eggMat.opacity = smoothstep(0.05, 0.45, eggs) * (0.85 + 0.15 * Math.sin(time * 2.2));
    }

    // Keep base crown firmly anchored on sand while upper branches and flower heads sway freely
    const baseSway = Math.sin(time * 1.1 + basePosX * 0.5) * 0.008 * effectiveWind;
    plantRoot.rotation.z = -Math.sin(windAngle) * (0.010 * effectiveWind + baseSway);
    plantRoot.rotation.x = Math.cos(windAngle) * (0.010 * effectiveWind + baseSway);

    const dryDroop = (1 - moisture) * (isParv ? 0.045 : 0.050);
    for (let i = 0; i < branches.length; i++) {
      const br = branches[i];
      const relWind = br.baseYaw - windAngle;
      const alongWind = Math.cos(relWind);
      const crossWind = Math.sin(relWind);

      const primaryWave = Math.sin(time * (1.45 + windStrength * 0.6) + br.phase);
      const gustRipple = Math.sin(time * 2.9 + br.phase * 1.7) * (0.35 + windGust * 0.65);
      const swayAmt = (0.042 + effectiveWind * 0.09) * br.flexibility;

      br.pivot.rotation.x =
        br.baseArch +
        dryDroop +
        alongWind * effectiveWind * 0.075 * br.flexibility +
        (primaryWave * 0.72 + gustRipple * 0.28) * swayAmt;
      br.pivot.rotation.z =
        -crossWind * effectiveWind * 0.055 * br.flexibility +
        Math.cos(time * 1.85 + br.phase * 1.3) * swayAmt * 0.52;
    }

    // Per-flower-head smooth lifecycle: tight greenish-pink buds -> fluffy star blooms + ruby stamens -> warm cinnamon rust
    const flowerMaturity = smoothstep(0.32, 0.72, growth);
    for (let i = 0; i < flowerHeads.length; i++) {
      const fh = flowerHeads[i];

      const headWave = Math.sin(time * (2.3 + windStrength * 0.9) + fh.phase);
      const headFlutter = Math.cos(time * 3.4 + fh.phase * 1.4);
      const bob = (0.055 + effectiveWind * 0.13) * fh.swayAmp;
      fh.pivot.rotation.x = headWave * bob;
      fh.pivot.rotation.z = headFlutter * bob * 0.72;

      if (flowerMaturity <= 0.01) {
        fh.budMesh.visible = false;
        fh.bloomMesh.visible = false;
        if (fh.stamenMesh) fh.stamenMesh.visible = false;
        fh.rustMesh.visible = false;
        if (fh.eggMesh) fh.eggMesh.visible = false;
        fh.currentScale = 0;
        fh.isBlooming = false;
        continue;
      }

      const localBloom = clamp(bloom * 1.18 + fh.bloomOffset, 0, 1);
      const localRust = clamp(rust * 1.25 + fh.rustOffset, 0, 1);

      const budPresence =
        flowerMaturity *
        (1 - smoothstep(0.20, 0.65, localBloom)) *
        (1 - smoothstep(0.15, 0.50, localRust)) *
        smoothstep(0.02, 0.35, bloom + (1 - rust) * 0.25);

      const bloomOpen = smoothstep(0.06, 0.56, localBloom);
      const bloomFadeToRust = 1 - smoothstep(0.34, 0.86, localRust);
      const bloomPresence = flowerMaturity * bloomOpen * bloomFadeToRust;

      const rustPresence =
        flowerMaturity *
        smoothstep(0.18, 0.72, localRust) *
        (0.45 + 0.55 * Math.max(bloom, rust));

      const r = fh.baseRadius;
      if (budPresence > 0.02) {
        fh.budMesh.visible = true;
        fh.budMesh.scale.setScalar(r * lerp(0.54, 1.06, budPresence));
      } else {
        fh.budMesh.visible = false;
      }

      if (bloomPresence > 0.02) {
        fh.bloomMesh.visible = true;
        const bs = r * lerp(0.44, 1.04, bloomPresence);
        fh.bloomMesh.scale.setScalar(bs);
      } else {
        fh.bloomMesh.visible = false;
      }

      // Delicate hair-like ruby stamens unfurl as florets open and tuck away as autumn rust takes over
      if (fh.stamenMesh) {
        const stamenPresence = flowerMaturity * smoothstep(0.18, 0.66, localBloom) * (1 - smoothstep(0.26, 0.72, localRust));
        if (stamenPresence > 0.03) {
          fh.stamenMesh.visible = true;
          fh.stamenMesh.scale.setScalar(r * lerp(0.60, 1.04, stamenPresence));
        } else {
          fh.stamenMesh.visible = false;
        }
      }

      if (rustPresence > 0.02) {
        fh.rustMesh.visible = true;
        const rs = r * lerp(0.50, 1.03, rustPresence);
        fh.rustMesh.scale.setScalar(rs);
      } else {
        fh.rustMesh.visible = false;
      }

      if (fh.eggMesh) {
        const showEggs = eggs > 0.05 && (bloomPresence > 0.25 || rustPresence > 0.25);
        fh.eggMesh.visible = showEggs;
        if (showEggs) {
          const activeScale = Math.max(bloomPresence, rustPresence);
          fh.eggMesh.scale.setScalar(r * (0.64 + activeScale * 0.30));
          fh.eggMesh.position.y = r * 0.74 * lerp(0.58, 1.02, activeScale);
        }
      }

      fh.currentScale = bloomPresence > 0.02 ? lerp(0.44, 1.04, bloomPresence) : 0;
      fh.isBlooming = bloomPresence > 0.14;
    }
  }

  // -------------------------------------------------------------------------
  // Perch Points: exact clean TOP CROWN (+y apex + 0.008 above florets)
  // so perched butterfly legs rest naturally ON TOP of the fluffy blossom!
  // -------------------------------------------------------------------------
  function getPerchPoints() {
    group.updateMatrixWorld(true);
    const points = [];
    for (let i = 0; i < flowerHeads.length; i++) {
      const fh = flowerHeads[i];
      if (!fh.isBlooming) continue;

      const localTopY = fh.baseRadius * fh.crownFactor * fh.currentScale;
      tmpWorldPos.set(0, localTopY, 0);
      fh.pivot.localToWorld(tmpWorldPos);
      fh.pivot.getWorldScale(tmpWorldScale);

      // Lift cleanly +0.008m above the topmost floret crown so butterfly feet rest naturally on top
      tmpWorldPos.y += 0.008;

      const avgScale = (tmpWorldScale.x + tmpWorldScale.y + tmpWorldScale.z) / 3;
      const worldRadius = fh.baseRadius * fh.currentScale * avgScale;

      points.push({
        x: tmpWorldPos.x,
        y: tmpWorldPos.y,
        z: tmpWorldPos.z,
        radius: worldRadius,
      });
    }
    return points;
  }

  update({}, 0, {});

  return { group, update, getPerchPoints };
}

// ---------------------------------------------------------------------------
// Public API 3: createDuneFloraField(textures, getSandHeight, sandTex)
// Instanced real-blade coastal dune grass (~39,000 tris total, < 60k budget):
// - 32-34 separate tapered 4-segment blades per tuft rooted in a ~6 cm ring
// - Tall tufts with 4 slender 5-segment stalks topped by seed-head spikes
// - GPU vertex-shader wind driven by one time uniform uTime: roots never move,
//   bend grows with h^2, tips lag softly, and neighbors ripple sequentially
// - Windward sand mound + terrain-conformed dark contact shadow at every base
// - Old straw blades lying on the sand beside wind-dragged curved scratch arcs
// - Soft atmospheric fade in coastal mist + distant misty coastal scrub washes
// ---------------------------------------------------------------------------

function createWindBladeMaterial(windUniforms, emissiveHex = 0x2a271f, emissiveIntensity = 0.28) {
  const mat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    vertexColors: true,
    side: THREE.DoubleSide,
    fog: true,
    emissive: emissiveHex,
    emissiveIntensity,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime;
    shader.uniforms.uWindDir = windUniforms.uWindDir;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.uniforms.uWindGust = windUniforms.uWindGust;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      attribute vec3 aBladeParam;
      uniform float uTime;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      uniform float uWindGust;`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      {
        float h = clamp(aBladeParam.x, 0.0, 1.0);
        if (h > 0.0001) {
          #ifdef USE_INSTANCING
            vec3 worldRoot = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
            vec2 colX = vec2(instanceMatrix[0][0], instanceMatrix[0][2]);
            vec2 colZ = vec2(instanceMatrix[2][0], instanceMatrix[2][2]);
            float invSX = 1.0 / max(0.0001, length(colX));
            float invSZ = 1.0 / max(0.0001, length(colZ));
            vec2 axisX = colX * invSX;
            vec2 axisZ = colZ * invSZ;
            vec2 localWind = vec2(dot(uWindDir, axisX), dot(uWindDir, axisZ));
          #else
            vec3 worldRoot = (modelMatrix * vec4(position, 1.0)).xyz;
            vec2 localWind = uWindDir;
          #endif
          vec2 localCross = vec2(-localWind.y, localWind.x);

          // Traveling gust along wind axis so neighbors lean sequentially one after another
          float travel = dot(worldRoot.xz, uWindDir);
          // Tips lag slightly behind lower stem segments
          float tipLag = h * 0.62 * aBladeParam.z;
          float bladeJitter = aBladeParam.y * 6.2831853;

          float mainWave = sin(uTime * 1.85 - travel * 0.52 - tipLag + aBladeParam.y * 1.15);
          float gustFront = (0.5 + 0.5 * sin(uTime * 0.72 - travel * 0.22 - tipLag * 0.55)) * uWindGust;
          float tipFlutter = sin(uTime * 3.65 - travel * 0.95 - tipLag * 1.55 + bladeJitter) * 0.22;

          float push = uWindStrength * 0.26
            + gustFront * 0.30
            + (mainWave * 0.78 + tipFlutter) * (0.065 + uWindStrength * 0.145 + uWindGust * 0.12);
          float crossSway = sin(uTime * 2.15 - travel * 0.44 - tipLag * 0.85 + bladeJitter)
            * (0.018 + uWindStrength * 0.036);

          // Bend grows with square of blade height; roots (h = 0) never move
          float bend = h * h;
          vec2 dispXZ = localWind * (push * bend) + localCross * (crossSway * bend);
          transformed.xz += dispXZ;
          // Arc-length droop keeps bending tips curving naturally downward
          float horizSq = dot(dispXZ, dispXZ);
          transformed.y -= min(h * 0.24, horizSq * 0.72);
        }
      }`
    );
  };

  mat.customProgramCacheKey = () => `dune-grass-blade-wind-v1-${emissiveHex}`;
  return mat;
}

export function createDuneFloraField(textures = null, getSandHeight = null, sandTex = null) {
  const tex = textures || createPlantTextures();
  const geos = getSharedGeometries();
  const sandYAt = typeof getSandHeight === 'function' ? getSandHeight : () => 0;
  const rng = createRng('el-segundo-dune-flora-v3');

  const group = new THREE.Group();
  group.name = 'CoastalDuneFloraField';

  const windUniforms = {
    uTime: { value: 0 },
    uWindDir: { value: new THREE.Vector2(0.896, 0.444) },
    uWindStrength: { value: 0.35 },
    uWindGust: { value: 0.15 },
  };

  const grassMat = createWindBladeMaterial(windUniforms, 0x2a281f, 0.26);
  const stalkMat = createWindBladeMaterial(windUniforms, 0x2f2b21, 0.28);
  const fallenBladeMat = createWindBladeMaterial(windUniforms, 0x2d2418, 0.22);

  const driftCenters = [
    // Left flank drifts
    { x: -4.2, z: 1.6, spread: 1.6 },
    { x: -5.8, z: -0.6, spread: 2.2 },
    { x: -4.6, z: -3.4, spread: 2.0 },
    { x: -8.2, z: -2.5, spread: 2.8 },
    { x: -7.4, z: -6.2, spread: 2.8 },
    { x: -3.6, z: 3.4, spread: 1.3 },
    // Right flank drifts
    { x: 4.3, z: 1.5, spread: 1.6 },
    { x: 5.9, z: -0.9, spread: 2.2 },
    { x: 4.8, z: -3.6, spread: 2.0 },
    { x: 8.4, z: -2.8, spread: 2.8 },
    { x: 7.2, z: -6.4, spread: 2.8 },
    { x: 3.7, z: 3.4, spread: 1.3 },
    // Mid-ground sweeping dune crest behind planting beds
    { x: -1.8, z: -4.1, spread: 1.9 },
    { x: 1.9, z: -4.3, spread: 1.9 },
    { x: 0.0, z: -6.5, spread: 2.6 },
    { x: -3.2, z: -7.8, spread: 2.5 },
    { x: 3.4, z: -8.0, spread: 2.5 },
    { x: 0.2, z: -9.8, spread: 3.0 },
  ];

  function sampleDriftPoint(minClearX = 2.75, minClearZ = 2.35) {
    for (let attempt = 0; attempt < 16; attempt++) {
      const c = driftCenters[Math.floor(rng() * driftCenters.length)];
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * c.spread;
      const x = c.x + Math.cos(a) * r;
      const z = c.z + Math.sin(a) * r;
      const norm = (x / minClearX) ** 2 + (z / minClearZ) ** 2;
      if (norm > 1.0) return { x, z };
    }
    return { x: (rng() > 0.5 ? 1 : -1) * (4.0 + rng() * 4.0), z: -3.5 - rng() * 5.0 };
  }

  // Hero foreground-crest clumps framing the view right behind the planting bed on 393x760 phones
  const heroStdAnchors = [
    { x: -1.04, z: -2.52, sx: 0.92, sy: 0.90 },
    { x: 0.84, z: -2.64, sx: 0.88, sy: 0.86 },
  ];
  const heroSeedAnchors = [
    { x: -0.22, z: -3.15, sx: 1.02, sy: 1.06 },
    { x: 1.56, z: -2.35, sx: 0.96, sy: 1.00 },
  ];

  const tuftCount = 96;
  const stalkCount = 34;
  const totalTufts = tuftCount + stalkCount;

  const tuftMesh = new THREE.InstancedMesh(geos.grassTuft, grassMat, tuftCount);
  tuftMesh.frustumCulled = false;

  const stalkMesh = new THREE.InstancedMesh(geos.duneStalk, stalkMat, stalkCount);
  stalkMesh.frustumCulled = false;

  const instPalette = [
    new THREE.Color(0xf8f3e4), // sunlit bleached straw
    new THREE.Color(0xefe9d6), // warm coastal oat
    new THREE.Color(0xe5e6d7), // misty coastal sage
    new THREE.Color(0xf3ebd4), // pale parchment dune grass
    new THREE.Color(0xdde0d2), // cool sea-mist sage
  ];

  const dummyObj = new THREE.Object3D();
  const allTuftBases = [];

  for (let i = 0; i < tuftCount; i++) {
    let pt, scaleBase, scaleY;
    if (i < heroStdAnchors.length) {
      const h = heroStdAnchors[i];
      pt = { x: h.x, z: h.z };
      scaleBase = h.sx;
      scaleY = h.sy;
    } else {
      pt = sampleDriftPoint(2.75, 2.35);
      const dist = Math.hypot(pt.x, pt.z);
      scaleBase = (0.72 + rng() * 0.56) * lerp(0.84, 1.15, clamp((dist - 3) / 9, 0, 1));
      scaleY = scaleBase * (0.76 + rng() * 0.48);
    }
    const groundY = sandYAt(pt.x, pt.z);
    const rotY = rng() * Math.PI * 2;

    dummyObj.position.set(pt.x, groundY, pt.z);
    dummyObj.rotation.set(0, rotY, 0);
    dummyObj.scale.set(scaleBase, scaleY, scaleBase);
    dummyObj.updateMatrix();
    tuftMesh.setMatrixAt(i, dummyObj.matrix);
    tuftMesh.setColorAt(i, instPalette[Math.floor(rng() * instPalette.length)]);

    allTuftBases.push({ x: pt.x, y: groundY, z: pt.z, sx: scaleBase, sy: scaleY, rotY, isTall: false });
  }
  tuftMesh.instanceMatrix.needsUpdate = true;
  if (tuftMesh.instanceColor) tuftMesh.instanceColor.needsUpdate = true;
  group.add(tuftMesh);

  for (let i = 0; i < stalkCount; i++) {
    let pt, sx, sy;
    if (i < heroSeedAnchors.length) {
      const h = heroSeedAnchors[i];
      pt = { x: h.x, z: h.z };
      sx = h.sx;
      sy = h.sy;
    } else {
      pt = sampleDriftPoint(2.95, 2.55);
      sx = 0.78 + rng() * 0.48;
      sy = 0.88 + rng() * 0.52;
    }
    const groundY = sandYAt(pt.x, pt.z);
    const rotY = rng() * Math.PI * 2;

    dummyObj.position.set(pt.x, groundY, pt.z);
    dummyObj.rotation.set(0, rotY, 0);
    dummyObj.scale.set(sx, sy, sx);
    dummyObj.updateMatrix();
    stalkMesh.setMatrixAt(i, dummyObj.matrix);
    stalkMesh.setColorAt(i, instPalette[Math.floor(rng() * instPalette.length)]);

    allTuftBases.push({ x: pt.x, y: groundY, z: pt.z, sx, sy, rotY, isTall: true });
  }
  stalkMesh.instanceMatrix.needsUpdate = true;
  if (stalkMesh.instanceColor) stalkMesh.instanceColor.needsUpdate = true;
  group.add(stalkMesh);

  // -------------------------------------------------------------------------
  // 2. Windward Sand Mounds (instanced, synced to dune sand material/lighting!)
  // -------------------------------------------------------------------------
  const moundMat = new THREE.MeshLambertMaterial({
    map: sandTex || null,
    color: new THREE.Color('#f4ede0'),
    fog: true,
  });
  const moundMesh = new THREE.InstancedMesh(geos.windwardSandMound, moundMat, totalTufts);
  moundMesh.frustumCulled = false;
  // Prevailing onshore breeze azimuth (~0.46 rad: WSW -> ENE) so mound piles against windward side
  const prevailingWindYaw = -0.46;
  for (let i = 0; i < allTuftBases.length; i++) {
    const tb = allTuftBases[i];
    const mScale = tb.sx * (0.95 + rng() * 0.32);
    const mHeight = tb.sx * (0.85 + rng() * 0.35);
    dummyObj.position.set(tb.x, tb.y, tb.z);
    dummyObj.rotation.set(0, prevailingWindYaw + (rng() - 0.5) * 0.24, 0);
    dummyObj.scale.set(mScale, mHeight, mScale);
    dummyObj.updateMatrix();
    moundMesh.setMatrixAt(i, dummyObj.matrix);
  }
  moundMesh.instanceMatrix.needsUpdate = true;
  group.add(moundMesh);

  // -------------------------------------------------------------------------
  // 3. Terrain-Conformed Dark Contact Shadows Under Every Tuft (1 static mesh)
  // -------------------------------------------------------------------------
  const shadowPositions = [];
  const shadowUvs = [];
  const shadowIndices = [];
  const shSegs = 3; // 3x3 quads = 18 tris per tuft -> 2,340 tris total

  for (let i = 0; i < allTuftBases.length; i++) {
    const tb = allTuftBases[i];
    const halfSpan = 0.25 * tb.sx;
    const baseV = shadowPositions.length / 3;
    const shOffX = 0.03 * tb.sx; // slightly leeward of windward mound
    const shOffZ = 0.015 * tb.sx;

    for (let iz = 0; iz <= shSegs; iz++) {
      const v = iz / shSegs;
      for (let ix = 0; ix <= shSegs; ix++) {
        const u = ix / shSegs;
        const wx = tb.x + shOffX + (u - 0.5) * 2 * halfSpan;
        const wz = tb.z + shOffZ + (v - 0.5) * 2 * halfSpan;
        // Rise gently over the inner mound core while hugging the dune outside
        const dCenter = Math.hypot(wx - tb.x, wz - tb.z);
        const moundLift = Math.max(0, 1 - dCenter / (0.16 * tb.sx)) * 0.022 * tb.sx;
        const wy = sandYAt(wx, wz) + moundLift + 0.005;
        shadowPositions.push(wx, wy, wz);
        shadowUvs.push(u, v);
      }
    }

    const row = shSegs + 1;
    for (let iz = 0; iz < shSegs; iz++) {
      for (let ix = 0; ix < shSegs; ix++) {
        const a = baseV + iz * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        shadowIndices.push(a, c, b, b, c, d);
      }
    }
  }
  const tuftShadowGeo = new THREE.BufferGeometry();
  tuftShadowGeo.setAttribute('position', new THREE.Float32BufferAttribute(shadowPositions, 3));
  tuftShadowGeo.setAttribute('uv', new THREE.Float32BufferAttribute(shadowUvs, 2));
  tuftShadowGeo.setIndex(shadowIndices);
  const tuftShadowMat = new THREE.MeshBasicMaterial({
    map: tex.tuftContactShadow || createPlantTextures().tuftContactShadow,
    transparent: true,
    opacity: 0.84,
    fog: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const tuftShadowMesh = new THREE.Mesh(tuftShadowGeo, tuftShadowMat);
  tuftShadowMesh.renderOrder = -1;
  group.add(tuftShadowMesh);

  // -------------------------------------------------------------------------
  // 4. Wind-Dragged Curved Sand Scratch Arcs + Old Dead Straw Blades on Sand
  //    Placed on the 28 nearest visible foreground/midground grass clumps!
  // -------------------------------------------------------------------------
  const arcCandidates = allTuftBases
    .filter((tb) => tb.z > -5.8 && Math.abs(tb.x) < 4.8)
    .sort((a, b) => Math.hypot(a.x * 0.75, a.z - 0.5) - Math.hypot(b.x * 0.75, b.z - 0.5))
    .slice(0, 28);

  const arcPositions = [];
  const arcUvs = [];
  const arcIndices = [];
  const arcSegs = 4; // 4x4 quads = 32 tris per arc -> <= 896 tris total

  const fallenPos = [];
  const fallenNorm = [];
  const fallenCol = [];
  const fallenParam = [];
  const fallenIdx = [];
  const oldColBase = new THREE.Color(0x6e593d);
  const oldColMid = new THREE.Color(0xb09972);
  const oldColTip = new THREE.Color(0xd7c7a4);
  const tmpOldCol = new THREE.Color();

  for (let i = 0; i < arcCandidates.length; i++) {
    const tb = arcCandidates[i];
    // Orient arcs along the leeward/flank side where wind drags old drooping tips across open sand
    const arcYaw = 0.46 + (rng() - 0.5) * 1.15;
    const cosA = Math.cos(arcYaw);
    const sinA = Math.sin(arcYaw);
    const patchSize = (0.60 + rng() * 0.18) * clamp(tb.sx, 0.82, 1.25);

    // Anchor local (u=0.133, v=0.5) right at the tuft root so arcs sweep cleanly outward
    const baseV = arcPositions.length / 3;
    for (let iz = 0; iz <= arcSegs; iz++) {
      const v = iz / arcSegs;
      for (let ix = 0; ix <= arcSegs; ix++) {
        const u = ix / arcSegs;
        const lx = (u - 0.133) * patchSize;
        const lz = (v - 0.5) * patchSize;
        const wx = tb.x + lx * cosA - lz * sinA;
        const wz = tb.z + lx * sinA + lz * cosA;
        const wy = sandYAt(wx, wz) + 0.005;
        arcPositions.push(wx, wy, wz);
        arcUvs.push(u, v);
      }
    }
    const row = arcSegs + 1;
    for (let iz = 0; iz < arcSegs; iz++) {
      for (let ix = 0; ix < arcSegs; ix++) {
        const a = baseV + iz * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        arcIndices.push(a, c, b, b, c, d);
      }
    }

    // 2 to 3 old dead straw blades lying flat along the sand with tips resting right on the drawn arcs!
    const fallenCount = i < 12 ? 3 : 2;
    const arcRadii = [0.62 * patchSize, 0.52 * patchSize, 0.71 * patchSize];
    for (let f = 0; f < fallenCount; f++) {
      const bladeLen = arcRadii[f % arcRadii.length] * (0.94 + rng() * 0.10);
      const sweepOffset = (f === 0 ? -0.18 : f === 1 ? 0.22 : 0.02) + (rng() - 0.5) * 0.24;
      const bYaw = arcYaw + sweepOffset;
      const bCos = Math.cos(bYaw);
      const bSin = Math.sin(bYaw);
      const sideX = -bSin;
      const sideZ = bCos;
      const baseW = 0.0115 + rng() * 0.0042;
      const segs = 4;
      const bStart = fallenPos.length / 3;
      const bPhase = rng();

      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        // Slight organic bow along sand surface
        const bow = Math.sin(t * Math.PI) * 0.028 * (f % 2 === 0 ? 1 : -1);
        const dist = t * bladeLen;
        const wx = tb.x + bCos * dist + sideX * bow;
        const wz = tb.z + bSin * dist + sideZ * bow;
        // Arches gently off the root mound, then lies flush along the sand with tip grazing the arc!
        const lift = Math.sin(t * Math.PI) * 0.014 * (1 - t * 0.55) + 0.007;
        const wy = sandYAt(wx, wz) + lift;
        const wScale = s === segs ? 0.0 : Math.pow(1 - t * 0.85, 0.85);
        const hw = baseW * 0.5 * wScale;

        if (t < 0.5) tmpOldCol.copy(oldColBase).lerp(oldColMid, t * 2);
        else tmpOldCol.copy(oldColMid).lerp(oldColTip, (t - 0.5) * 2);

        // Gentle tip wiggle along the sand scratch (0 at root -> 0.24 at tip)
        const windH = t * 0.24;
        if (s === segs) {
          fallenPos.push(wx, wy, wz);
          fallenNorm.push(0, 1, 0);
          fallenCol.push(tmpOldCol.r, tmpOldCol.g, tmpOldCol.b);
          fallenParam.push(windH, bPhase, 0.9);
        } else {
          fallenPos.push(wx - sideX * hw, wy, wz - sideZ * hw);
          fallenNorm.push(0, 1, 0);
          fallenCol.push(tmpOldCol.r, tmpOldCol.g, tmpOldCol.b);
          fallenParam.push(windH, bPhase, 0.9);

          fallenPos.push(wx + sideX * hw, wy, wz + sideZ * hw);
          fallenNorm.push(0, 1, 0);
          fallenCol.push(tmpOldCol.r * 0.94, tmpOldCol.g * 0.94, tmpOldCol.b * 0.94);
          fallenParam.push(windH, bPhase, 0.9);
        }
      }

      for (let s = 0; s < segs - 1; s++) {
        const i0 = bStart + s * 2;
        fallenIdx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
      }
      const lp = bStart + (segs - 1) * 2;
      fallenIdx.push(lp, lp + 1, lp + 2);
    }
  }

  const arcGeo = new THREE.BufferGeometry();
  arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcPositions, 3));
  arcGeo.setAttribute('uv', new THREE.Float32BufferAttribute(arcUvs, 2));
  arcGeo.setIndex(arcIndices);
  const arcMat = new THREE.MeshBasicMaterial({
    map: tex.grassArcScratch || createPlantTextures().grassArcScratch,
    transparent: true,
    opacity: 0.90,
    fog: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const arcMesh = new THREE.Mesh(arcGeo, arcMat);
  arcMesh.renderOrder = -1;
  group.add(arcMesh);

  const fallenGeo = new THREE.BufferGeometry();
  fallenGeo.setAttribute('position', new THREE.Float32BufferAttribute(fallenPos, 3));
  fallenGeo.setAttribute('normal', new THREE.Float32BufferAttribute(fallenNorm, 3));
  fallenGeo.setAttribute('color', new THREE.Float32BufferAttribute(fallenCol, 3));
  fallenGeo.setAttribute('aBladeParam', new THREE.Float32BufferAttribute(fallenParam, 3));
  fallenGeo.setIndex(fallenIdx);
  const fallenMesh = new THREE.Mesh(fallenGeo, fallenBladeMat);
  group.add(fallenMesh);

  // -------------------------------------------------------------------------
  // 5. Ultra-Soft Misty Background Coastal Scrub Washes (melting into mist)
  // -------------------------------------------------------------------------
  const scrubBands = [
    { count: 14, rMin: 9.4, rMax: 15.0, angleMin: -Math.PI * 0.88, angleMax: Math.PI * 0.88, scaleMin: 2.8, scaleMax: 4.8, opacity: 0.42, tint: 0xeae7dd },
    { count: 12, rMin: 15.2, rMax: 23.5, angleMin: -Math.PI * 0.78, angleMax: Math.PI * 0.78, scaleMin: 5.0, scaleMax: 8.8, opacity: 0.24, tint: 0xe6e4dc },
  ];

  const scrubEntries = [];
  const scrubMaterials = [];

  for (let b = 0; b < scrubBands.length; b++) {
    const band = scrubBands[b];
    const mat = new THREE.MeshBasicMaterial({
      map: tex.softScrubWash,
      color: band.tint,
      transparent: true,
      opacity: band.opacity,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
    });
    scrubMaterials.push({ mat, baseColor: new THREE.Color(band.tint) });

    for (let i = 0; i < band.count; i++) {
      const frac = (i + 0.5 + (rng() - 0.5) * 0.55) / band.count;
      const angle = lerp(band.angleMin, band.angleMax, frac);
      const dist = lerp(band.rMin, band.rMax, rng());
      const x = Math.sin(angle) * dist;
      const z = -Math.cos(angle) * dist;
      const y = sandYAt(x, z) - 0.16;

      const mesh = new THREE.Mesh(geos.scrubWash, mat);
      const wScale = lerp(band.scaleMin, band.scaleMax, rng());
      const hScale = wScale * (0.76 + rng() * 0.42);
      mesh.position.set(x, y, z);
      mesh.scale.set(wScale, hScale, 1);
      mesh.lookAt(0, y + 0.8, 5.5);
      const baseRotZ = (rng() - 0.5) * 0.05;
      mesh.rotation.z = baseRotZ;
      mesh.renderOrder = b === 1 ? -2 : -1;
      group.add(mesh);

      scrubEntries.push({
        mesh,
        baseRotZ,
        phase: rng() * Math.PI * 2,
      });
    }
  }

  // Soft sun-bleached straw & misty coastal sage seasonal cycle
  const seasonColors = [
    new THREE.Color(0xdbe0d4), // Winter: misty marine sage-straw
    new THREE.Color(0xedf0df), // Spring: pale luminous coastal sage
    new THREE.Color(0xf6efe0), // Summer: sun-bleached coastal straw & sage
    new THREE.Color(0xece0c8), // Autumn: warm bleached dune oat straw
  ];
  const seasonTint = new THREE.Color();
  const scrubWarm = new THREE.Color(0xede6d9);

  const grassTriangleCount =
    (geos.grassTuft.index.count / 3) * tuftCount +
    (geos.duneStalk.index.count / 3) * stalkCount +
    (geos.windwardSandMound.index.count / 3) * totalTufts +
    tuftShadowGeo.index.count / 3 +
    arcGeo.index.count / 3 +
    fallenGeo.index.count / 3 +
    scrubEntries.length * 2;

  function update(time = 0, wind = {}, seasonMonth = 5, sandTint = null) {
    const strength = clamp(wind.strength ?? 0.35, 0, 2.5);
    const dirX = wind.dirX ?? 0.896;
    const dirZ = wind.dirZ ?? 0.444;
    const dLen = Math.hypot(dirX, dirZ) || 1;
    const gust = clamp(wind.gust ?? 0, 0, 2.0);

    // One single time uniform + wind state drives ALL GPU-instanced grass blades in O(1)!
    windUniforms.uTime.value = time;
    windUniforms.uWindDir.value.set(dirX / dLen, dirZ / dLen);
    windUniforms.uWindStrength.value = strength;
    windUniforms.uWindGust.value = gust;

    const m = (((seasonMonth ?? 5) % 12) + 12) % 12;
    const q = m / 3;
    const q0 = Math.floor(q) % 4;
    const q1 = (q0 + 1) % 4;
    const qt = q - Math.floor(q);
    seasonTint.copy(seasonColors[q0]).lerp(seasonColors[q1], qt);

    grassMat.color.copy(seasonTint);
    stalkMat.color.copy(seasonTint).lerp(seasonColors[2], 0.22);

    if (sandTint) {
      moundMat.color.copy(sandTint);
    }

    const drySeason = smoothstep(5.5, 9.5, m) * (1 - smoothstep(10.5, 12.0, m));
    for (let i = 0; i < scrubMaterials.length; i++) {
      const sm = scrubMaterials[i];
      sm.mat.color.copy(sm.baseColor).lerp(scrubWarm, drySeason * 0.24);
    }

    const scrubAmp = 0.006 + strength * 0.008;
    for (let i = 0; i < scrubEntries.length; i++) {
      const s = scrubEntries[i];
      s.mesh.rotation.z = s.baseRotZ + Math.sin(time * 0.72 + s.phase) * scrubAmp;
    }
  }

  update(0, {}, 5);

  return {
    group,
    update,
    getTriangleCount() {
      return grassTriangleCount;
    },
  };
}
