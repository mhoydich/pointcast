// Master banknote engraving & procedural graphics engine for "Hold it up to the light"
// 2027 Nouns Money family — Tall upright European banknote (72 x 156 mm, Swiss CHF 9th Series format).
// Bold Prussian cobalt, deep botanical pine-emerald & bright vermilion-persimmon leadership,
// whole nearest-neighbor Day-14 Office Noun on the front, tall vertical steel-plate Pacific coast on the back.
// Zero dependencies. Pure ES module.

export const NOTE_MM = { width: 72, height: 156, aspect: 72 / 156 };
export const NOUN_DAY = 14;
export const MICROPRINT_TEXT =
  'thank you for looking this closely. may the rest of your day be an easy one.';

export const ZONES = {
  watermark:  { u0: 0.10,  u1: 0.61,  v0: 0.068, v1: 0.258 },
  register:   { u:  0.79,  v:  0.162, r:  0.088 },
  noun:       { u0: 0.145, u1: 0.725, v0: 0.315, v1: 0.585 },
  foil:       { u0: 0.795, u1: 0.942, v0: 0.275, v1: 0.895 },
  microprint: { u0: 0.085, u1: 0.755, v:  0.752, bandH: 0.011 },
  ovi:        { u0: 0.085, u1: 0.745, v0: 0.795, v1: 0.930 },
  threadU:    0.695,
  uvCenter:   { u:  0.48,  v:  0.48 },
};

// Bold 2-deep + 1-bright European banknote ink leadership on warm unbleached cotton rag
const PALETTE = {
  paper:          '#f6efe0', // Warm unbleached cotton rag
  paperIvory:     '#f8f2e4', // Clean warm ivory portrait window
  paperCream:     '#f2e9d6', // Subtle lower rag shade
  cobaltDeep:     '#112d4e', // Deep Ink 1 — Deep Prussian Cobalt
  cobaltField:    '#163a63', // Rich engraved architectural cobalt band
  cobaltLathe:    '#1d4b7a', // Wave lathe-work mid-cobalt
  cobaltHighlight:'#4a82b5', // Fine engraved highlight thread inside cobalt band
  pineDeep:       '#0c4c3b', // Deep Ink 2 — Deep Botanical Pine-Emerald
  pineMid:        '#146650', // Secondary botanical pine-emerald
  vermilion:      '#e64c2e', // Bright Ink 3 — Bright Vermilion-Persimmon
  vermilionSoft:  '#ee6d52', // Subtle vermilion tint for rays/rosette accents
  registerFront:  '#e64c2e', // Front interlocking sun-over-waves compass
  registerBack:   '#0d5263', // Back interlocking deep Prussian teal half
  oviEmerald:     '#0c5c46', // Botanical pine-emerald face-on OVI base
  oviCobalt:      '#1e4ed8', // Electric royal cobalt oblique OVI target
  goldAccent:     '#c79a48', // Fine architectural gold accent
  foilBase:       '#e4dfd2', // Pale silver-champagne foil base
  uvGold:         '#ffd64a', // Blazing solar-gold UV astrolabe & moons
  uvAmber:        '#ffd248', // Sweeping amber-gold lighthouse & constellation UV
  uvCyan:         '#34ffda', // Electric seafoam-cyan Pacific tide & compass UV
  uvBioCyan:      '#2cffd6', // Bioluminescent surf crests UV
  uvCoral:        '#ff6040', // Vivid coral-vermilion UV 2027 & starbursts
  fiberColors:    ['#ff5a68', '#36ffe0', '#ffe652'],
};

// Bundled local typefaces (zero Times fallback)
const FONT_SERIF = "'Fraunces', Georgia, serif";
const FONT_SANS  = "'Jost', sans-serif";
const FONT_MONO  = "'Space Mono', monospace";

// Architectural layout geometry in millimeters (72 x 156 mm)
const BAND_COBALT_Y0 = 42.90;  // v = 0.275
const BAND_COBALT_Y1 = 102.96; // v = 0.660
const REGISTER_R_MM  = 5.65;   // Fits cleanly inside r = 0.088 * 72 = 6.336 mm & clears threadU
const THREAD_W_MM    = 1.75;   // Authentic 1.75 mm embedded European security thread

// ---------------------------------------------------------------------------
// Deterministic PRNG & Math Utilities
// ---------------------------------------------------------------------------

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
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
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mixRgb(c0, c1, t) {
  const k = clamp(t, 0, 1);
  const r = Math.round(lerp(c0[0], c1[0], k));
  const g = Math.round(lerp(c0[1], c1[1], k));
  const b = Math.round(lerp(c0[2], c1[2], k));
  return `rgb(${r},${g},${b})`;
}

function hexToRgb(hex) {
  const s = hex.charCodeAt(0) === 35 ? hex.slice(1) : hex;
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function intaglioColor(height01, varnish01 = height01 * 0.84) {
  const r = Math.round(clamp(height01, 0, 1) * 255);
  const g = Math.round(clamp(varnish01, 0, 1) * 255);
  return `rgb(${r},${g},${r})`;
}

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function rectsOverlap(a, b) {
  return a.x0 <= b.x1 && a.x1 >= b.x0 && a.y0 <= b.y1 && a.y1 >= b.y0;
}

// ---------------------------------------------------------------------------
// Deterministic UV Security Fibers (160 crisp curved fibers across 72 x 156 mm)
// ---------------------------------------------------------------------------

const UV_FIBERS = (() => {
  const rng = mulberry32(0x20270014);
  const fibers = [];
  const count = 160;
  for (let i = 0; i < count; i++) {
    const x0 = 3.5 + rng() * (NOTE_MM.width - 7.0);
    const y0 = 3.5 + rng() * (NOTE_MM.height - 7.0);
    const len = 2.6 + rng() * 4.2; // 2.6 - 6.8 mm curved silk fibers
    const angle = rng() * Math.PI * 2;
    const bend = (rng() - 0.5) * len * 0.78;
    const bend2 = (rng() - 0.5) * len * 0.52;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const nx = -dy;
    const ny = dx;
    const x1 = x0 + dx * len;
    const y1 = y0 + dy * len;
    const cx1 = x0 + dx * len * 0.34 + nx * bend;
    const cy1 = y0 + dy * len * 0.34 + ny * bend;
    const cx2 = x0 + dx * len * 0.70 + nx * bend2;
    const cy2 = y0 + dy * len * 0.70 + ny * bend2;
    const color = PALETTE.fiberColors[i % PALETTE.fiberColors.length];
    const widthMm = 0.068 + rng() * 0.042;
    const pad = 0.8;
    fibers.push({
      x0, y0, cx1, cy1, cx2, cy2, x1, y1, color, widthMm,
      box: {
        x0: Math.min(x0, cx1, cx2, x1) - pad,
        y0: Math.min(y0, cy1, cy2, y1) - pad,
        x1: Math.max(x0, cx1, cx2, x1) + pad,
        y1: Math.max(y0, cy1, cy2, y1) + pad,
      },
    });
  }
  return fibers;
})();

// ---------------------------------------------------------------------------
// Custom Engraved European Banknote Numerals: 2, 0, 2, 7
// Closed-contour geometric-humanist paths in unit box [0..1] x [0..1]
// ---------------------------------------------------------------------------

function traceDigitPath(ctx, ch, x, y, w, h) {
  const px = (u) => x + u * w;
  const py = (v) => y + v * h;

  if (ch === '0') {
    const cx = 0.5;
    const cy = 0.5;
    const rx = 0.46;
    const ry = 0.488;
    const k = 0.60;
    ctx.moveTo(px(cx), py(cy - ry));
    ctx.bezierCurveTo(px(cx + rx * k), py(cy - ry), px(cx + rx), py(cy - ry * k), px(cx + rx), py(cy));
    ctx.bezierCurveTo(px(cx + rx), py(cy + ry * k), px(cx + rx * k), py(cy + ry), px(cx), py(cy + ry));
    ctx.bezierCurveTo(px(cx - rx * k), py(cy + ry), px(cx - rx), py(cy + ry * k), px(cx - rx), py(cy));
    ctx.bezierCurveTo(px(cx - rx), py(cy - ry * k), px(cx - rx * k), py(cy - ry), px(cx), py(cy - ry));
    ctx.closePath();

    const irx = 0.22;
    const iry = 0.305;
    const ik = 0.58;
    ctx.moveTo(px(cx), py(cy - iry));
    ctx.bezierCurveTo(px(cx - irx * ik), py(cy - iry), px(cx - irx), py(cy - iry * ik), px(cx - irx), py(cy));
    ctx.bezierCurveTo(px(cx - irx), py(cy + iry * ik), px(cx - irx * ik), py(cy + iry), px(cx), py(cy + iry));
    ctx.bezierCurveTo(px(cx + irx * ik), py(cy + iry), px(cx + irx), py(cy + iry * ik), px(cx + irx), py(cy));
    ctx.bezierCurveTo(px(cx + irx), py(cy - iry * ik), px(cx + irx * ik), py(cy - iry), px(cx), py(cy - iry));
    ctx.closePath();
    return;
  }

  if (ch === '2') {
    ctx.moveTo(px(0.07), py(0.32));
    ctx.bezierCurveTo(px(0.08), py(0.105), px(0.27), py(0.012), px(0.51), py(0.012));
    ctx.bezierCurveTo(px(0.76), py(0.012), px(0.93), py(0.12), px(0.93), py(0.305));
    ctx.bezierCurveTo(px(0.93), py(0.45), px(0.82), py(0.555), px(0.58), py(0.695));
    ctx.bezierCurveTo(px(0.45), py(0.768), px(0.39), py(0.792), px(0.35), py(0.81));
    ctx.lineTo(px(0.94), py(0.81));
    ctx.lineTo(px(0.94), py(0.985));
    ctx.lineTo(px(0.055), py(0.985));
    ctx.lineTo(px(0.055), py(0.855));
    ctx.bezierCurveTo(px(0.055), py(0.758), px(0.16), py(0.678), px(0.43), py(0.528));
    ctx.bezierCurveTo(px(0.62), py(0.422), px(0.69), py(0.372), px(0.69), py(0.292));
    ctx.bezierCurveTo(px(0.69), py(0.212), px(0.62), py(0.172), px(0.50), py(0.172));
    ctx.bezierCurveTo(px(0.37), py(0.172), px(0.292), py(0.228), px(0.282), py(0.34));
    ctx.lineTo(px(0.07), py(0.32));
    ctx.closePath();
    return;
  }

  if (ch === '7') {
    ctx.moveTo(px(0.055), py(0.022));
    ctx.lineTo(px(0.945), py(0.022));
    ctx.lineTo(px(0.945), py(0.172));
    ctx.bezierCurveTo(px(0.75), py(0.382), px(0.57), py(0.665), px(0.475), py(0.985));
    ctx.lineTo(px(0.215), py(0.985));
    ctx.bezierCurveTo(px(0.325), py(0.67), px(0.49), py(0.41), px(0.675), py(0.195));
    ctx.lineTo(px(0.055), py(0.195));
    ctx.closePath();
  }
}

function trace2027(ctx, cx, cy, totalW, h) {
  const digits = ['2', '0', '2', '7'];
  const gapRatio = 0.13;
  const dw = totalW / (digits.length + (digits.length - 1) * gapRatio);
  const gap = dw * gapRatio;
  const x0 = cx - totalW * 0.5;
  const y0 = cy - h * 0.5;
  ctx.beginPath();
  for (let i = 0; i < digits.length; i++) {
    traceDigitPath(ctx, digits[i], x0 + i * (dw + gap), y0, dw, h);
  }
}

function computeOviColor(tiltX = 0, tiltY = 0) {
  // Smooth optical shift: deep botanical pine-emerald (#0c5c46) -> teal -> electric royal cobalt (#1e4ed8)
  const shift = clamp(0.14 + Math.abs(tiltX) * 0.62 + Math.abs(tiltY) * 0.68 + tiltY * 0.25, 0, 1);
  if (shift < 0.48) {
    return mixRgb([12, 92, 70], [11, 108, 134], shift / 0.48);
  }
  return mixRgb([11, 108, 134], [30, 78, 216], (shift - 0.48) / 0.52);
}

function drawEngraved2027(ctx, cx, cy, totalW, h, opts = {}) {
  const {
    mode = 'albedo', // 'albedo' | 'intaglio' | 'mask' | 'uv' | 'loupe'
    fill = PALETTE.oviEmerald,
    outline = '#07352a',
    hatchColor = 'rgba(255, 250, 236, 0.26)',
    hatchDark = 'rgba(6, 26, 28, 0.24)',
    hatchStep = 0.36,
    lightX = -0.55,
    lightY = -0.75,
  } = opts;

  if (mode === 'mask') {
    trace2027(ctx, cx, cy, totalW, h);
    ctx.fillStyle = '#ff0000';
    ctx.fill('evenodd');
    return;
  }

  if (mode === 'intaglio') {
    ctx.save();
    trace2027(ctx, cx, cy, totalW, h);
    ctx.fillStyle = intaglioColor(0.88, 0.96);
    ctx.fill('evenodd');
    ctx.clip('evenodd');
    ctx.strokeStyle = intaglioColor(0.99, 1.0);
    ctx.lineWidth = Math.max(0.10, hatchStep * 0.32);
    const x0 = cx - totalW * 0.55;
    const y0 = cy - h * 0.55;
    const span = totalW + h;
    ctx.beginPath();
    for (let d = -h; d < span; d += hatchStep) {
      ctx.moveTo(x0 + d, y0);
      ctx.lineTo(x0 + d - h * 0.52, y0 + h * 1.12);
    }
    ctx.stroke();
    ctx.restore();

    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = intaglioColor(0.99, 0.98);
    ctx.lineWidth = Math.max(0.16, h * 0.016);
    ctx.stroke();
    return;
  }

  if (mode === 'uv') {
    ctx.save();
    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(0.28, h * 0.032);
    ctx.stroke();
    ctx.clip('evenodd');
    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(0.14, hatchStep * 0.30);
    const x0 = cx - totalW * 0.55;
    const y0 = cy - h * 0.55;
    const span = totalW + h;
    ctx.beginPath();
    for (let d = -h; d < span; d += hatchStep * 1.4) {
      ctx.moveTo(x0 + d, y0);
      ctx.lineTo(x0 + d - h * 0.50, y0 + h * 1.12);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  const isLoupe = mode === 'loupe';
  if (isLoupe) {
    ctx.save();
    ctx.translate(-lightX * 0.09, -lightY * 0.09);
    trace2027(ctx, cx, cy, totalW, h);
    ctx.fillStyle = 'rgba(10, 20, 26, 0.26)';
    ctx.fill('evenodd');
    ctx.restore();
  }

  ctx.save();
  trace2027(ctx, cx, cy, totalW, h);
  ctx.fillStyle = fill;
  ctx.fill('evenodd');
  ctx.clip('evenodd');

  const step = isLoupe ? 0.18 : hatchStep;
  const x0 = cx - totalW * 0.55;
  const y0 = cy - h * 0.55;
  const span = totalW + h;

  ctx.beginPath();
  for (let d = -h; d < span; d += step) {
    ctx.moveTo(x0 + d, y0);
    ctx.lineTo(x0 + d - h * 0.52, y0 + h * 1.12);
  }
  ctx.strokeStyle = hatchColor;
  ctx.lineWidth = step * 0.28;
  ctx.stroke();

  ctx.beginPath();
  for (let d = -h + step * 0.45; d < span; d += step) {
    ctx.moveTo(x0 + d, y0);
    ctx.lineTo(x0 + d - h * 0.52, y0 + h * 1.12);
  }
  ctx.strokeStyle = hatchDark;
  ctx.lineWidth = step * 0.22;
  ctx.stroke();

  if (isLoupe) {
    const grad = ctx.createLinearGradient(
      cx - totalW * 0.5,
      cy - h * 0.5,
      cx + totalW * 0.5,
      cy + h * 0.5
    );
    grad.addColorStop(0, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.24)');
    grad.addColorStop(0.55, 'rgba(170,245,255,0.16)');
    grad.addColorStop(1, 'rgba(0,0,0,0.08)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - totalW * 0.6, cy - h * 0.6, totalW * 1.2, h * 1.2);
  }
  ctx.restore();

  trace2027(ctx, cx, cy, totalW, h);
  ctx.strokeStyle = outline;
  ctx.lineWidth = Math.max(0.13, h * 0.015);
  ctx.stroke();

  if (isLoupe) {
    ctx.save();
    ctx.translate(lightX * 0.04, lightY * 0.04);
    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = 'rgba(255, 252, 238, 0.32)';
    ctx.lineWidth = 0.06;
    ctx.stroke();
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Mathematical Guilloché, Lathe-Work & Architectural Borders (72 x 156 mm)
// ---------------------------------------------------------------------------

function drawBorderBraid(ctx, {
  intaglio = false,
  color = PALETTE.cobaltDeep,
  accent = PALETTE.pineDeep,
  bright = PALETTE.vermilion,
  viewBox = null,
} = {}) {
  const x0 = 3.2;
  const x1 = NOTE_MM.width - 3.2;  // 68.8
  const y0 = 3.2;
  const y1 = NOTE_MM.height - 3.2; // 152.8

  ctx.lineCap = 'butt';
  ctx.lineJoin = 'miter';

  // Crisp outer architectural frame
  ctx.strokeStyle = intaglio ? intaglioColor(0.78, 0.72) : color;
  ctx.lineWidth = 0.22;
  ctx.strokeRect(x0 - 0.85, y0 - 0.85, (x1 - x0) + 1.7, (y1 - y0) + 1.7);

  // Inner companion hairline
  ctx.strokeStyle = intaglio ? intaglioColor(0.56, 0.52) : accent;
  ctx.lineWidth = 0.11;
  ctx.strokeRect(x0 + 0.85, y0 + 0.85, (x1 - x0) - 1.7, (y1 - y0) - 1.7);

  const drawStrandSegment = (ax, ay, bx, by, freqPerMm, amp) => {
    const segBox = {
      x0: Math.min(ax, bx) - amp - 1,
      y0: Math.min(ay, by) - amp - 1,
      x1: Math.max(ax, bx) + amp + 1,
      y1: Math.max(ay, by) + amp + 1,
    };
    if (viewBox && !rectsOverlap(segBox, viewBox)) return;

    const len = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / len;
    const uy = (by - ay) / len;
    const nx = -uy;
    const ny = ux;
    const stepMm = viewBox ? 0.14 : 0.38;

    let sStart = 0;
    let sEnd = len;
    if (viewBox) {
      if (Math.abs(ux) > 0.5) {
        const tA = (viewBox.x0 - 1 - ax) / ux;
        const tB = (viewBox.x1 + 1 - ax) / ux;
        sStart = clamp(Math.min(tA, tB), 0, len);
        sEnd = clamp(Math.max(tA, tB), 0, len);
      } else {
        const tA = (viewBox.y0 - 1 - ay) / uy;
        const tB = (viewBox.y1 + 1 - ay) / uy;
        sStart = clamp(Math.min(tA, tB), 0, len);
        sEnd = clamp(Math.max(tA, tB), 0, len);
      }
      if (sEnd <= sStart) return;
    }

    for (let strand = 0; strand < 3; strand++) {
      const phase = (strand * Math.PI * 2) / 3;
      ctx.beginPath();
      let first = true;
      for (let s = sStart; s <= sEnd + stepMm * 0.5; s += stepMm) {
        const sc = s > sEnd ? sEnd : s;
        const w = Math.sin(sc * freqPerMm * Math.PI * 2 + phase) * amp;
        const px = ax + ux * sc + nx * w;
        const py = ay + uy * sc + ny * w;
        if (first) {
          ctx.moveTo(px, py);
          first = false;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.strokeStyle = intaglio
        ? intaglioColor(strand === 0 ? 0.72 : 0.56, 0.62)
        : strand === 0
          ? color
          : strand === 1
            ? accent
            : bright;
      ctx.lineWidth = strand === 0 ? 0.115 : 0.085;
      ctx.stroke();
    }
  };

  const cInset = 4.2;
  drawStrandSegment(x0 + cInset, y0, x1 - cInset, y0, 0.44, 0.48);
  drawStrandSegment(x0 + cInset, y1, x1 - cInset, y1, 0.44, 0.48);
  drawStrandSegment(x0, y0 + cInset, x0, y1 - cInset, 0.44, 0.48);
  drawStrandSegment(x1, y0 + cInset, x1, y1 - cInset, 0.44, 0.48);

  // Compact European corner ruling tabs with bright vermilion diamond accents
  const sz = 4.5;
  const corners = [
    [x0 - 0.85, y0 - 0.85],
    [x1 + 0.85 - sz, y0 - 0.85],
    [x0 - 0.85, y1 + 0.85 - sz],
    [x1 + 0.85 - sz, y1 + 0.85 - sz],
  ];
  for (let i = 0; i < corners.length; i++) {
    const [cx0, cy0] = corners[i];
    if (viewBox && !rectsOverlap({ x0: cx0, y0: cy0, x1: cx0 + sz, y1: cy0 + sz }, viewBox)) continue;

    ctx.save();
    ctx.beginPath();
    ctx.rect(cx0, cy0, sz, sz);
    ctx.clip();

    if (!intaglio) {
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(cx0, cy0, sz, sz);
    }
    ctx.beginPath();
    for (let d = -sz; d <= sz * 2; d += 0.40) {
      ctx.moveTo(cx0 + d, cy0);
      ctx.lineTo(cx0 + d - sz, cy0 + sz);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.36, 0.32) : 'rgba(17, 45, 78, 0.24)';
    ctx.lineWidth = 0.07;
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = intaglio ? intaglioColor(0.76, 0.70) : color;
    ctx.lineWidth = 0.14;
    ctx.strokeRect(cx0, cy0, sz, sz);

    const mcx = cx0 + sz * 0.5;
    const mcy = cy0 + sz * 0.5;
    ctx.beginPath();
    ctx.moveTo(mcx, mcy - 1.25);
    ctx.lineTo(mcx + 1.25, mcy);
    ctx.lineTo(mcx, mcy + 1.25);
    ctx.lineTo(mcx - 1.25, mcy);
    ctx.closePath();
    ctx.fillStyle = intaglio ? intaglioColor(0.80, 0.76) : bright;
    ctx.fill();
  }
}

function drawLatheBand(ctx, x0, x1, cy, amp, {
  threads = 7,
  intaglio = false,
  color = PALETTE.cobaltLathe,
  accentColor = null,
  alpha = 0.52,
  lineWidth = 0.088,
  freq1 = 0.68,
  freq2 = 1.85,
  relief = 0.46,
  viewBox = null,
} = {}) {
  const box = { x0: x0 - 1, y0: cy - amp - 0.6, x1: x1 + 1, y1: cy + amp + 0.6 };
  if (viewBox && !rectsOverlap(box, viewBox)) return;

  const xs = viewBox ? clamp(viewBox.x0 - 0.8, x0, x1) : x0;
  const xe = viewBox ? clamp(viewBox.x1 + 0.8, x0, x1) : x1;
  if (xe <= xs) return;

  const step = viewBox ? 0.14 : 0.36;
  ctx.save();
  if (!intaglio) ctx.globalAlpha = alpha;
  ctx.lineWidth = lineWidth;

  for (let t = 0; t < threads; t++) {
    const phi = (t / threads) * Math.PI * 2;
    ctx.beginPath();
    let first = true;
    for (let x = xs; x <= xe + step * 0.5; x += step) {
      const xc = x > xe ? xe : x;
      const u = (xc - x0) / Math.max(1e-4, x1 - x0);
      const env = Math.sin(u * Math.PI);
      const wave =
        Math.sin(xc * freq1 + phi) * 0.64 +
        Math.sin(xc * freq2 - phi * 1.45) * 0.36;
      const y = cy + wave * amp * (0.38 + 0.62 * env);
      if (first) {
        ctx.moveTo(xc, y);
        first = false;
      } else {
        ctx.lineTo(xc, y);
      }
    }
    ctx.strokeStyle = intaglio
      ? intaglioColor(relief + (t % 2) * 0.08, relief * 0.92)
      : accentColor && t % 3 === 0
        ? accentColor
        : color;
    ctx.stroke();
  }
  ctx.restore();
}

function drawGuillocheRosette(ctx, cx, cy, outerR, {
  intaglio = false,
  layers = [
    { lobes: 18, rInner: 0.74, dRatio: 0.24, color: PALETTE.cobaltHighlight, alpha: 0.44, lw: 0.095, phase: 0 },
    { lobes: 24, rInner: 0.84, dRatio: 0.15, color: PALETTE.vermilion, alpha: 0.42, lw: 0.088, phase: 0.14 },
    { lobes: 12, rInner: 0.64, dRatio: 0.20, color: PALETTE.goldAccent, alpha: 0.34, lw: 0.080, phase: 0.28 },
  ],
  clearHole = null,
  viewBox = null,
} = {}) {
  const box = { x0: cx - outerR - 1, y0: cy - outerR - 1, x1: cx + outerR + 1, y1: cy + outerR + 1 };
  if (viewBox && !rectsOverlap(box, viewBox)) return;

  ctx.save();
  if (clearHole) {
    ctx.beginPath();
    ctx.rect(cx - outerR - 3, cy - outerR - 3, (outerR + 3) * 2, (outerR + 3) * 2);
    if (clearHole.type === 'rect') {
      ctx.rect(clearHole.x, clearHole.y, clearHole.w, clearHole.h);
    } else if (clearHole.type === 'circle') {
      ctx.moveTo(cx + clearHole.r, cy);
      ctx.arc(cx, cy, clearHole.r, 0, Math.PI * 2, true);
    }
    ctx.clip('evenodd');
  }

  const steps = viewBox ? 720 : 420;
  for (let i = 0; i < layers.length; i++) {
    const L = layers[i];
    const R = outerR * L.rInner;
    const k = L.lobes;
    const d = outerR * L.dRatio;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const th = (s / steps) * Math.PI * 2;
      const x = cx + R * Math.cos(th) + d * Math.cos((k - 1) * th + L.phase);
      const y = cy + R * Math.sin(th) - d * Math.sin((k - 1) * th + L.phase);
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.globalAlpha = intaglio ? 1 : L.alpha;
    ctx.strokeStyle = intaglio ? intaglioColor(0.44 + i * 0.07, 0.42) : L.color;
    ctx.lineWidth = L.lw;
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Whole Real Day-14 Office Noun (Flat, Square, Nearest-Neighbor, Uncropped, Uncovered)
// ---------------------------------------------------------------------------

function getNounFrameGeom() {
  const cx = (ZONES.noun.u0 + ZONES.noun.u1) * 0.5 * NOTE_MM.width;  // 31.32 mm
  const cy = (ZONES.noun.v0 + ZONES.noun.v1) * 0.5 * NOTE_MM.height; // 70.20 mm
  const nounMm = 34.4;   // ~34.4 mm square inside crisp 40.4 mm warm ivory chamfered window
  const frameMm = 40.4;
  return { cx, cy, nounMm, frameMm };
}

function drawOctagonalFrame(ctx, cx, cy, sizeMm, chamferMm) {
  const h = sizeMm * 0.5;
  const c = chamferMm;
  ctx.beginPath();
  ctx.moveTo(cx - h + c, cy - h);
  ctx.lineTo(cx + h - c, cy - h);
  ctx.lineTo(cx + h, cy - h + c);
  ctx.lineTo(cx + h, cy + h - c);
  ctx.lineTo(cx + h - c, cy + h);
  ctx.lineTo(cx - h + c, cy + h);
  ctx.lineTo(cx - h, cy + h - c);
  ctx.lineTo(cx - h, cy - h + c);
  ctx.closePath();
}

function drawNounPortraitFrame(ctx, { intaglio = false, viewBox = null } = {}) {
  const { cx, cy, frameMm } = getNounFrameGeom();
  const half = frameMm * 0.5;
  if (viewBox && !rectsOverlap({ x0: cx - half - 3, y0: cy - half - 3, x1: cx + half + 3, y1: cy + half + 3 }, viewBox)) {
    return;
  }

  // Crisp warm ivory portrait window (#f8f2e4) so vivid chestnut/coral/cobalt Day-14 Noun POPS off Prussian blue!
  if (!intaglio) {
    // Thin warm cotton reserve collar around frame for surgical edge separation against deep Prussian cobalt
    drawOctagonalFrame(ctx, cx, cy, frameMm + 1.5, 3.3);
    ctx.fillStyle = PALETTE.paper;
    ctx.fill();

    drawOctagonalFrame(ctx, cx, cy, frameMm - 1.25, 2.5);
    ctx.fillStyle = PALETTE.paperIvory;
    ctx.fill();
  }

  // Outer bold Prussian cobalt chamfered architectural frame
  drawOctagonalFrame(ctx, cx, cy, frameMm, 2.9);
  ctx.strokeStyle = intaglio ? intaglioColor(0.76, 0.72) : PALETTE.cobaltDeep;
  ctx.lineWidth = 0.28;
  ctx.stroke();

  // Inner bright vermilion-persimmon hairline accent frame
  drawOctagonalFrame(ctx, cx, cy, frameMm - 1.25, 2.5);
  ctx.strokeStyle = intaglio ? intaglioColor(0.56, 0.52) : PALETTE.vermilion;
  ctx.lineWidth = 0.14;
  ctx.stroke();

  // Outer cardinal engraved registration ticks in warm gold/vermilion
  const tickR = half + 1.35;
  const tickLen = 1.25;
  ctx.strokeStyle = intaglio ? intaglioColor(0.68, 0.64) : PALETTE.vermilion;
  ctx.lineWidth = 0.18;
  ctx.beginPath();
  ctx.moveTo(cx, cy - tickR); ctx.lineTo(cx, cy - tickR - tickLen);
  ctx.moveTo(cx, cy + tickR); ctx.lineTo(cx, cy + tickR + tickLen);
  ctx.moveTo(cx - tickR, cy); ctx.lineTo(cx - tickR - tickLen, cy);
  ctx.moveTo(cx + tickR, cy); ctx.lineTo(cx + tickR + tickLen, cy);
  ctx.stroke();
}

function drawNounWholeNearest(ctx, noun, {
  targetWidthPx = null,
  targetHeightPx = null,
  intaglio = false,
  loupeTransform = null, // { centerX, centerY, pxPerMm, size, lightX, lightY, baseTransform, rotationRad }
} = {}) {
  if (!noun || !noun.grid) return;
  const grid = noun.grid;
  const N = grid.length; // 32
  const { cx, cy, nounMm } = getNounFrameGeom();

  if (loupeTransform) {
    const {
      centerX,
      centerY,
      pxPerMm,
      size,
      lightX = -0.55,
      lightY = -0.75,
      baseTransform = null,
      rotationRad = 0,
    } = loupeTransform;
    const x0Mm = cx - nounMm * 0.5;
    const y0Mm = cy - nounMm * 0.5;
    const cellMm = nounMm / N;

    const halfSpan = (size * 0.72) / pxPerMm;
    if (
      x0Mm + nounMm < centerX - halfSpan ||
      x0Mm > centerX + halfSpan ||
      y0Mm + nounMm < centerY - halfSpan ||
      y0Mm > centerY + halfSpan
    ) {
      return;
    }

    // If rotated inside loupe, draw directly in millimeter space with crisp nearest-neighbor disabled smoothing
    if (Math.abs(rotationRad) > 1e-4) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const shX = -lightX * cellMm * 0.04;
      const shY = -lightY * cellMm * 0.04;
      ctx.fillStyle = 'rgba(14, 22, 34, 0.14)';
      for (let r = 0; r < N; r++) {
        const row = grid[r];
        const py = y0Mm + r * cellMm;
        for (let c = 0; c < N; ) {
          const col = row[c];
          let end = c + 1;
          while (col && end < N && row[end] === col) end++;
          if (col) {
            ctx.fillRect(x0Mm + c * cellMm + shX, py + shY, (end - c) * cellMm, cellMm);
          }
          c = end;
        }
      }
      for (let r = 0; r < N; r++) {
        const row = grid[r];
        const py = y0Mm + r * cellMm;
        for (let c = 0; c < N; ) {
          const col = row[c];
          let end = c + 1;
          while (col && end < N && row[end] === col) end++;
          if (col) {
            ctx.fillStyle = col;
            ctx.fillRect(x0Mm + c * cellMm, py, (end - c) * cellMm + 0.002, cellMm + 0.002);
          }
          c = end;
        }
      }
      ctx.restore();
      return;
    }

    // Upright 20x loupe: exact integer pixel cell snapping
    ctx.save();
    if (baseTransform) {
      ctx.setTransform(baseTransform);
    } else {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    ctx.imageSmoothingEnabled = false;
    const cellPx = Math.max(1, Math.round(cellMm * pxPerMm));
    const originX = Math.round(size * 0.5 + (x0Mm - centerX) * pxPerMm);
    const originY = Math.round(size * 0.5 + (y0Mm - centerY) * pxPerMm);

    const shX = Math.round(-lightX * Math.max(1, cellPx * 0.04));
    const shY = Math.round(-lightY * Math.max(1, cellPx * 0.04));
    ctx.fillStyle = 'rgba(14, 22, 34, 0.14)';
    for (let r = 0; r < N; r++) {
      const row = grid[r];
      const py = originY + r * cellPx;
      if (py + cellPx < -4 || py > size + 4) continue;
      for (let c = 0; c < N; c++) {
        if (!row[c]) continue;
        const px = originX + c * cellPx;
        if (px + cellPx < -4 || px > size + 4) continue;
        ctx.fillRect(px + shX, py + shY, cellPx, cellPx);
      }
    }

    for (let r = 0; r < N; r++) {
      const row = grid[r];
      const py = originY + r * cellPx;
      if (py + cellPx < 0 || py > size) continue;
      for (let c = 0; c < N; ) {
        const col = row[c];
        let end = c + 1;
        while (col && end < N && row[end] === col) end++;
        if (col) {
          const px = originX + c * cellPx;
          const rw = (end - c) * cellPx;
          if (px + rw >= 0 && px <= size) {
            ctx.fillStyle = col;
            ctx.fillRect(px, py, rw, cellPx);
          }
        }
        c = end;
      }
    }
    ctx.restore();
    return;
  }

  // Texture pass: exact whole-number integer pixel cell scaling (flat, square, nearest-neighbor)
  const scaleX = targetWidthPx / NOTE_MM.width;
  const scaleY = targetHeightPx / NOTE_MM.height;
  const cellPx = Math.max(1, Math.floor((nounMm * Math.min(scaleX, scaleY)) / N));
  const totalPx = cellPx * N;
  const startX = Math.round(cx * scaleX - totalPx * 0.5);
  const startY = Math.round(cy * scaleY - totalPx * 0.5);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = false;

  for (let r = 0; r < N; r++) {
    const row = grid[r];
    for (let c = 0; c < N; ) {
      const col = row[c];
      let end = c + 1;
      while (col && end < N && row[end] === col) end++;
      if (col) {
        ctx.fillStyle = intaglio ? intaglioColor(0.14, 0.06) : col;
        ctx.fillRect(startX + c * cellPx, startY + r * cellPx, (end - c) * cellPx, cellPx);
      }
      c = end;
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// See-Through Register Mark (Sun-over-Waves Compass — Interlocking Halves)
// Front half at (u = 0.79, v = 0.162) in bright vermilion (#e64c2e)
// Back half at (u = 0.21, v = 0.162) mirrored in local X in deep Prussian teal (#0d5263)
// ---------------------------------------------------------------------------

function drawRegisterHalf(ctx, cx, cy, rVisualMm, half, {
  mirroredX = false,
  mode = 'albedo', // 'albedo' | 'intaglio' | 'mask' | 'transmitted'
  alpha = 1,
} = {}) {
  const isFront = half === 'front';
  ctx.save();
  ctx.translate(cx, cy);
  if (mirroredX) ctx.scale(-1, 1);

  let ink = isFront ? PALETTE.registerFront : PALETTE.registerBack;
  if (mode === 'mask') ink = '#0000ff';
  else if (mode === 'intaglio') ink = intaglioColor(0.72, 0.66);

  ctx.globalAlpha = alpha;
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const R = rVisualMm;
  const sunR = R * 0.34;
  const outerRingR = R * 0.88;

  // 1. Interlocking outer diamond compass border
  ctx.lineWidth = Math.max(0.18, R * 0.050);
  ctx.beginPath();
  if (isFront) {
    ctx.moveTo(0, -R);
    ctx.lineTo(-R, 0);
    ctx.lineTo(-R * 0.56, R * 0.44);
    ctx.moveTo(0, -R);
    ctx.lineTo(R * 0.44, -R * 0.56);
  } else {
    ctx.moveTo(R * 0.44, -R * 0.56);
    ctx.lineTo(R, 0);
    ctx.lineTo(0, R);
    ctx.lineTo(-R * 0.56, R * 0.44);
  }
  ctx.stroke();

  // 2. Alternating 45-degree circular azimuth ring arcs
  ctx.lineWidth = Math.max(0.14, R * 0.038);
  for (let i = 0; i < 8; i++) {
    if ((i % 2 === 0) !== isFront) continue;
    const a0 = (i * Math.PI) / 4 + 0.05;
    const a1 = ((i + 1) * Math.PI) / 4 - 0.05;
    ctx.beginPath();
    ctx.arc(0, 0, outerRingR * 0.78, a0, a1);
    ctx.stroke();
  }

  // 3. Alternating 8 compass star rays
  for (let i = 0; i < 8; i++) {
    if ((i % 2 === 0) !== isFront) continue;
    const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
    const r0 = sunR * 1.18;
    const r1 = (i % 2 === 0 ? R * 0.82 : R * 0.74);
    const halfW = 0.115;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
    ctx.lineTo(Math.cos(ang - halfW) * r0, Math.sin(ang - halfW) * r0);
    ctx.lineTo(Math.cos(ang + halfW) * r0, Math.sin(ang + halfW) * r0);
    ctx.closePath();
    ctx.fill();
  }

  // 4. Split central sun disc (upper half front, lower half back)
  ctx.beginPath();
  if (isFront) {
    ctx.arc(0, -R * 0.04, sunR, Math.PI, 0, false);
    ctx.closePath();
  } else {
    ctx.arc(0, -R * 0.04, sunR, 0, Math.PI, false);
    ctx.closePath();
  }
  ctx.fill();

  // 5. Interlocking ocean swell arcs below the sun
  ctx.lineWidth = Math.max(0.16, R * 0.044);
  for (let row = 0; row < 2; row++) {
    const wy = R * (0.24 + row * 0.20);
    const span = R * (0.56 - row * 0.14);
    ctx.beginPath();
    if (isFront) {
      ctx.moveTo(-span, wy);
      ctx.quadraticCurveTo(-span * 0.5, wy - R * 0.10, 0, wy);
    } else {
      ctx.moveTo(0, wy);
      ctx.quadraticCurveTo(span * 0.5, wy + R * 0.10, span, wy);
    }
    ctx.stroke();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Tall Scalloped European Kinegram Foil Strip (Front — ZONES.foil)
// x = 57.24..67.82 mm, y = 42.90..139.62 mm (96.72 mm tall)
// ---------------------------------------------------------------------------

function traceFoilPath(ctx) {
  const x0 = ZONES.foil.u0 * NOTE_MM.width;  // 57.24 mm
  const x1 = ZONES.foil.u1 * NOTE_MM.width;  // 67.82 mm
  const y0 = ZONES.foil.v0 * NOTE_MM.height; // 42.90 mm
  const y1 = ZONES.foil.v1 * NOTE_MM.height; // 139.62 mm
  const teeth = 22;
  const dy = (y1 - y0) / teeth;
  const notch = 0.56;

  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y0);

  for (let i = 0; i < teeth; i++) {
    const ya = y0 + i * dy;
    const ym = ya + dy * 0.5;
    const yb = ya + dy;
    ctx.quadraticCurveTo(x1 - notch, ym, x1, yb);
  }
  ctx.lineTo(x0, y1);

  for (let i = teeth - 1; i >= 0; i--) {
    const ya = y0 + i * dy;
    const ym = ya + dy * 0.5;
    ctx.quadraticCurveTo(x0 + notch, ym, x0, ya);
  }
  ctx.closePath();
}

function drawFoilStrip(ctx, { mode = 'albedo', tiltX = 0, tiltY = 0, viewBox = null } = {}) {
  const x0 = ZONES.foil.u0 * NOTE_MM.width;
  const x1 = ZONES.foil.u1 * NOTE_MM.width;
  const y0 = ZONES.foil.v0 * NOTE_MM.height;
  const y1 = ZONES.foil.v1 * NOTE_MM.height;
  const cx = (x0 + x1) * 0.5;
  const centersY = [55.0, 79.0, 103.0, 127.0];

  if (viewBox && !rectsOverlap({ x0: x0 - 1, y0: y0 - 1, x1: x1 + 1, y1: y1 + 1 }, viewBox)) return;

  if (mode === 'mask') {
    traceFoilPath(ctx);
    ctx.fillStyle = '#00ff00';
    ctx.fill();
    return;
  }

  if (mode === 'intaglio') {
    traceFoilPath(ctx);
    ctx.strokeStyle = intaglioColor(0.76, 0.94);
    ctx.lineWidth = 0.20;
    ctx.stroke();

    ctx.save();
    traceFoilPath(ctx);
    ctx.clip();
    for (let i = 0; i < centersY.length; i++) {
      const cy = centersY[i];
      ctx.strokeStyle = intaglioColor(0.48, 0.88);
      ctx.lineWidth = 0.095;
      for (let r = 1.2; r <= 4.6; r += 0.95) {
        ctx.beginPath();
        ctx.arc(cx, cy + 1.0, r, Math.PI, 0);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(x0 + 1.0, cy + 1.2);
      ctx.quadraticCurveTo(cx - 1.8, cy - 0.5, cx + 0.3, cy + 1.2);
      ctx.quadraticCurveTo(cx + 2.4, cy + 0.0, x1 - 1.0, cy + 1.2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const isLoupe = mode === 'loupe';
  ctx.save();
  traceFoilPath(ctx);

  if (isLoupe) {
    const shift = clamp(0.5 + tiltX * 0.48 + tiltY * 0.32, 0.05, 0.95);
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, '#d8d2c6');
    grad.addColorStop(clamp(shift - 0.26, 0.02, 0.92), '#eec594');
    grad.addColorStop(clamp(shift - 0.08, 0.04, 0.95), '#faebbc');
    grad.addColorStop(clamp(shift + 0.12, 0.06, 0.97), '#94dad6');
    grad.addColorStop(clamp(shift + 0.28, 0.08, 0.99), '#b8bce6');
    grad.addColorStop(1, '#d7d1c5');
    ctx.fillStyle = grad;
  } else {
    const grad = ctx.createLinearGradient(x0, y0, x1, y0);
    grad.addColorStop(0, '#dcd6c8');
    grad.addColorStop(0.35, '#efeae0');
    grad.addColorStop(0.65, '#e2ddd0');
    grad.addColorStop(1, '#d4cec0');
    ctx.fillStyle = grad;
  }
  ctx.fill();
  ctx.clip();

  if (isLoupe) {
    const ys = clamp(viewBox ? viewBox.y0 - 0.5 : y0, y0, y1);
    const ye = clamp(viewBox ? viewBox.y1 + 0.5 : y1, y0, y1);
    ctx.lineWidth = 0.052;
    for (let y = Math.floor(ys / 0.17) * 0.17; y <= ye; y += 0.17) {
      const hue = ((y * 13 + tiltX * 150 + tiltY * 110) % 360 + 360) % 360;
      ctx.strokeStyle = `hsla(${hue.toFixed(0)}, 58%, 72%, 0.36)`;
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y + Math.sin(y * 0.42) * 0.22);
      ctx.stroke();
    }
  }

  for (let i = 0; i < centersY.length; i++) {
    const cy = centersY[i];
    if (viewBox && (cy + 10 < viewBox.y0 || cy - 10 > viewBox.y1)) continue;

    ctx.strokeStyle = isLoupe ? 'rgba(255, 246, 212, 0.78)' : 'rgba(126, 118, 98, 0.34)';
    ctx.lineWidth = isLoupe ? 0.075 : 0.10;
    for (let r = 1.1; r <= 4.6; r += 0.85) {
      ctx.beginPath();
      ctx.arc(cx, cy + 1.0, r, Math.PI, 0);
      ctx.stroke();
    }

    ctx.strokeStyle = isLoupe ? 'rgba(17, 45, 78, 0.62)' : 'rgba(66, 86, 102, 0.40)';
    ctx.lineWidth = isLoupe ? 0.11 : 0.13;
    ctx.beginPath();
    ctx.moveTo(x0 + 0.9, cy + 1.2);
    ctx.quadraticCurveTo(cx - 2.0, cy - 0.9, cx + 0.2, cy + 1.2);
    ctx.quadraticCurveTo(cx + 2.5, cy - 0.3, x1 - 0.9, cy + 1.2);
    ctx.stroke();

    ctx.fillStyle = isLoupe ? 'rgba(17, 45, 78, 0.70)' : 'rgba(72, 84, 96, 0.42)';
    ctx.font = `500 1.48px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2027', cx, cy + 3.8);
  }

  ctx.strokeStyle = isLoupe ? 'rgba(255,255,255,0.48)' : 'rgba(122, 114, 98, 0.38)';
  ctx.lineWidth = 0.095;
  ctx.beginPath();
  ctx.moveTo(x0 + 1.05, y0);
  ctx.lineTo(x0 + 1.05, y1);
  ctx.moveTo(x1 - 1.05, y0);
  ctx.lineTo(x1 - 1.05, y1);
  ctx.stroke();
  ctx.restore();

  traceFoilPath(ctx);
  ctx.strokeStyle = isLoupe ? 'rgba(84, 78, 66, 0.60)' : 'rgba(120, 114, 100, 0.48)';
  ctx.lineWidth = 0.13;
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Microprint Line (Front — ZONES.microprint)
// x = 6.12..54.36 mm, y = 117.31 mm
// At 1x: crisp double-hairline frame with fine micro-tick ink line.
// At 20x: razor-sharp Fraunces lettering spelling MICROPRINT_TEXT!
// ---------------------------------------------------------------------------

function drawMicroprintBand(ctx, { mode = 'albedo', lightX = -0.55, lightY = -0.75, viewBox = null } = {}) {
  const x0 = ZONES.microprint.u0 * NOTE_MM.width;             // 6.12 mm
  const x1 = ZONES.microprint.u1 * NOTE_MM.width;             // 54.36 mm
  const cy = ZONES.microprint.v * NOTE_MM.height;             // 117.31 mm
  const halfH = ZONES.microprint.bandH * NOTE_MM.height * 0.5; // 0.858 mm

  if (viewBox && !rectsOverlap({ x0: x0 - 1, y0: cy - 1.8, x1: x1 + 1, y1: cy + 1.8 }, viewBox)) {
    return;
  }

  const isIntaglio = mode === 'intaglio';
  const isLoupe = mode === 'loupe';

  // Crisp double-hairline guard rails in Deep Prussian Cobalt
  ctx.strokeStyle = isIntaglio ? intaglioColor(0.58, 0.54) : PALETTE.cobaltDeep;
  ctx.lineWidth = isLoupe ? 0.055 : 0.10;
  ctx.beginPath();
  ctx.moveTo(x0, cy - halfH);
  ctx.lineTo(x1, cy - halfH);
  ctx.moveTo(x0, cy + halfH);
  ctx.lineTo(x1, cy + halfH);
  ctx.stroke();

  // Tiny bright vermilion end-stops framing the hidden line
  ctx.strokeStyle = isIntaglio ? intaglioColor(0.64, 0.60) : PALETTE.vermilion;
  ctx.lineWidth = isLoupe ? 0.08 : 0.16;
  ctx.beginPath();
  ctx.moveTo(x0, cy - halfH); ctx.lineTo(x0, cy + halfH);
  ctx.moveTo(x1, cy - halfH); ctx.lineTo(x1, cy + halfH);
  ctx.stroke();

  if (isLoupe) {
    const xs = clamp(viewBox.x0 - 0.5, x0, x1);
    const xe = clamp(viewBox.x1 + 0.5, x0, x1);
    ctx.strokeStyle = 'rgba(12, 76, 59, 0.54)';
    ctx.lineWidth = 0.036;
    for (const dir of [-1, 1]) {
      const ry = cy + dir * (halfH + 0.18);
      ctx.beginPath();
      for (let x = xs; x <= xe; x += 0.05) {
        const y = ry + Math.sin(x * 11.5) * 0.068;
        if (x === xs) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, cy - halfH, x1 - x0, halfH * 2);
    ctx.clip();

    // Scale down by 1/20 so Chromium/Skia lays out crisp 11.6px Fraunces with true kerning & measureText!
    const S = 20;
    ctx.scale(1 / S, 1 / S);

    const phrase = `${MICROPRINT_TEXT}   ·   `;
    ctx.font = `400 ${(0.58 * S).toFixed(1)}px ${FONT_SERIF}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const phraseW = (ctx.measureText(phrase).width / S) || 26.0;

    const startIdx = Math.max(0, Math.floor((viewBox.x0 - x0 - 1) / phraseW));
    const endIdx = Math.ceil((x1 - x0) / phraseW);

    for (let i = startIdx; i <= endIdx; i++) {
      const tx = x0 + 0.6 + i * phraseW;
      if (tx > viewBox.x1 + 1 || tx + phraseW < viewBox.x0 - 1) continue;

      ctx.fillStyle = 'rgba(10, 22, 36, 0.22)';
      ctx.fillText(phrase, (tx - lightX * 0.026) * S, (cy + 0.02 - lightY * 0.026) * S);

      ctx.fillStyle = PALETTE.cobaltDeep;
      ctx.fillText(phrase, tx * S, (cy + 0.02) * S);

      ctx.fillStyle = 'rgba(255, 250, 236, 0.22)';
      ctx.fillText(phrase, (tx + lightX * 0.015) * S, (cy + 0.02 + lightY * 0.015) * S);
    }
    ctx.restore();
    return;
  }

  // At 1x texture resolution: fine engraved micro-tick pulse line
  ctx.save();
  ctx.strokeStyle = isIntaglio ? intaglioColor(0.66, 0.60) : PALETTE.cobaltDeep;
  ctx.lineWidth = 0.28;
  ctx.setLineDash([0.28, 0.15, 0.44, 0.14, 0.22, 0.17, 0.36, 0.14]);
  ctx.beginPath();
  ctx.moveTo(x0 + 0.5, cy);
  ctx.lineTo(x1 - 0.5, cy);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Front Artwork Assembly (Tall Upright 72 x 156 mm)
// ---------------------------------------------------------------------------

function drawFrontPaperFields(ctx, { uvDarken = 0 } = {}) {
  // 1. Warm Unbleached Cotton Rag base (#f6efe0) — kept pristine in upper watermark & lower OVI bands
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

  // 2. Subtle warm cream lower rag field beneath the Prussian cobalt portrait band
  ctx.fillStyle = PALETTE.paperCream;
  ctx.fillRect(4.2, BAND_COBALT_Y1, NOTE_MM.width - 8.4, 151.8 - BAND_COBALT_Y1);

  // 3. BOLD DEEP PRUSSIAN COBALT PORTRAIT BAND (v in [0.275, 0.660] -> y = 42.90..102.96 mm)
  const bandGrad = ctx.createLinearGradient(0, BAND_COBALT_Y0, NOTE_MM.width, BAND_COBALT_Y1);
  bandGrad.addColorStop(0.0, PALETTE.cobaltDeep);
  bandGrad.addColorStop(0.45, PALETTE.cobaltField);
  bandGrad.addColorStop(0.85, PALETTE.cobaltDeep);
  bandGrad.addColorStop(1.0, '#0d233d');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(4.2, BAND_COBALT_Y0, NOTE_MM.width - 8.4, BAND_COBALT_Y1 - BAND_COBALT_Y0);

  // Subtle architectural cobalt step panels inside the middle band
  ctx.fillStyle = 'rgba(29, 75, 122, 0.46)';
  ctx.fillRect(6.2, BAND_COBALT_Y0 + 2.2, 48.2, BAND_COBALT_Y1 - BAND_COBALT_Y0 - 4.4);

  // 4. BOLD BRIGHT VERMILION-PERSIMMON (#e64c2e) VERTICAL ARCHITECTURAL ACCENT STRIPES
  // Left architectural spine stripe (x = 4.35..5.45 mm, clear of watermark u0=7.2 & microprint u0=6.12)
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(4.35, 10.2, 1.10, 136.4);

  // Right vertical divider ribbon between Noun/OVI (u1<=54.36 mm) and Foil strip (u0=57.24 mm)
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(55.25, BAND_COBALT_Y0, 1.25, 102.8);

  // Crisp top & bottom bright vermilion architectural bars framing the Prussian cobalt band
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(4.2, BAND_COBALT_Y0 - 0.55, NOTE_MM.width - 8.4, 0.72);
  ctx.fillRect(4.2, BAND_COBALT_Y1 - 0.15, NOTE_MM.width - 8.4, 0.72);

  // Crisp top header vermilion hairline divider (above watermark v0 = 10.61 mm)
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(4.6, 9.65, NOTE_MM.width - 9.2, 0.32);

  // Subtle deep botanical pine-emerald footer bar framing serial area
  ctx.fillStyle = PALETTE.pineDeep;
  ctx.fillRect(5.6, 146.15, 50.8, 0.30);

  if (uvDarken > 0.01) {
    ctx.fillStyle = `rgba(10, 14, 30, ${(uvDarken * 0.80).toFixed(3)})`;
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }
}

function drawCobaltBandLatheWork(ctx, { intaglio = false, viewBox = null } = {}) {
  const bandBox = { x0: 4.2, y0: BAND_COBALT_Y0, x1: 67.8, y1: BAND_COBALT_Y1 };
  if (viewBox && !rectsOverlap(bandBox, viewBox)) return;

  ctx.save();
  ctx.beginPath();
  ctx.rect(4.2, BAND_COBALT_Y0 + 0.2, NOTE_MM.width - 8.4, BAND_COBALT_Y1 - BAND_COBALT_Y0 - 0.4);
  ctx.clip();

  // Rich undulating wave lathe-work sweeping horizontally through the Deep Prussian Cobalt band
  const rows = [45.6, 51.0, 56.5, 62.0, 67.5, 73.0, 78.5, 84.0, 89.5, 95.0, 99.8];
  for (let i = 0; i < rows.length; i++) {
    const ry = rows[i];
    drawLatheBand(ctx, 5.2, 67.2, ry, 2.2, {
      threads: 6,
      intaglio,
      color: i % 2 === 0 ? PALETTE.cobaltLathe : PALETTE.cobaltHighlight,
      accentColor: i === 0 || i === rows.length - 1 ? PALETTE.vermilionSoft : PALETTE.pineMid,
      alpha: i % 2 === 0 ? 0.65 : 0.34,
      lineWidth: 0.095,
      freq1: 0.46 + (i % 3) * 0.08,
      freq2: 1.35 + (i % 2) * 0.25,
      relief: 0.42,
      viewBox,
    });
  }

  // Fine diagonal architectural ruling grid inside deep Prussian cobalt band (subtle banknote security pattern)
  if (!viewBox || rectsOverlap(bandBox, viewBox)) {
    ctx.strokeStyle = intaglio ? intaglioColor(0.28, 0.26) : 'rgba(74, 130, 181, 0.16)';
    ctx.lineWidth = 0.075;
    ctx.beginPath();
    for (let x = -56; x <= 74; x += 2.2) {
      ctx.moveTo(x, BAND_COBALT_Y0);
      ctx.lineTo(x + 60, BAND_COBALT_Y1);
    }
    ctx.stroke();
  }

  // Crisp bottom lathe ribbon inside Prussian cobalt band (beneath Noun portrait frame, y = 96.8 mm)
  drawLatheBand(ctx, 7.2, 54.4, 97.2, 1.95, {
    threads: 8,
    intaglio,
    color: PALETTE.cobaltHighlight,
    accentColor: PALETTE.vermilion,
    alpha: 0.62,
    lineWidth: 0.10,
    freq1: 0.62,
    freq2: 1.92,
    relief: 0.56,
    viewBox,
  });

  ctx.restore();
}

function drawFrontTypography(ctx, { intaglio = false, loupe = false, lightX = -0.55, lightY = -0.75, viewBox = null } = {}) {
  const drawText = (text, x, y, font, color, align = 'left', relief = 0.76) => {
    if (viewBox && (y + 5 < viewBox.y0 || y - 5 > viewBox.y1)) return;
    const S = 20;
    const scaledFont = font.replace(/(\d+(?:\.\d+)?)px/, (_, n) => `${(parseFloat(n) * S).toFixed(1)}px`);
    ctx.save();
    ctx.scale(1 / S, 1 / S);
    ctx.font = scaledFont;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (intaglio) {
      ctx.fillStyle = intaglioColor(relief, relief * 0.92);
      ctx.fillText(text, x * S, y * S);
      ctx.restore();
      return;
    }
    if (loupe) {
      ctx.fillStyle = 'rgba(10, 22, 36, 0.24)';
      ctx.fillText(text, (x - lightX * 0.045) * S, (y - lightY * 0.045) * S);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x * S, y * S);
    if (loupe) {
      ctx.fillStyle = 'rgba(255, 250, 236, 0.22)';
      ctx.fillText(text, (x + lightX * 0.022) * S, (y + lightY * 0.022) * S);
    }
    ctx.restore();
  };

  // Top bar (clear of 4.5 mm corner tabs: x = 7.6..64.4)
  drawText('nouns money', 8.2, 7.0, `400 2.75px ${FONT_SERIF}`, PALETTE.cobaltDeep, 'left', 0.78);
  drawText('series 2027', 63.8, 7.1, `500 2.05px ${FONT_SANS}`, PALETTE.vermilion, 'right', 0.64);

  // Subtle quiet watermark prompt cleanly below watermark pocket (v1 = 40.25 mm) and above cobalt band (42.90 mm)
  drawText('hold to light', 25.56, 41.35, `italic 400 1.48px ${FONT_SERIF}`, 'rgba(17, 45, 78, 0.66)', 'center', 0.36);

  // Clear lower band: "art note, no cash value" (y = 109.5 mm)
  drawText('art note, no cash value', 30.24, 109.5, `400 3.05px ${FONT_SERIF}`, PALETTE.cobaltDeep, 'center', 0.84);

  // Bottom margin serial number in Space Mono bright vermilion (y = 149.2 mm)
  drawText('NM27 · 0014 · 2027', 36.0, 149.2, `400 2.30px ${FONT_MONO}`, PALETTE.vermilion, 'center', 0.74);

  // Six tactile European raised intaglio bars below the foil strip (x = 58.6..66.2, y = 141.0..145.5)
  if (!viewBox || (viewBox.x1 >= 58 && viewBox.y1 >= 140)) {
    ctx.strokeStyle = intaglio ? intaglioColor(0.95, 0.90) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.32;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ty = 141.0 + i * 0.92;
      ctx.moveTo(58.6, ty);
      ctx.lineTo(66.2, ty);
    }
    ctx.stroke();
  }
}

function drawFrontEngraving(ctx, noun, {
  intaglio = false,
  loupe = false,
  tiltX = 0,
  tiltY = 0,
  lightX = -0.55,
  lightY = -0.75,
  viewBox = null,
  targetWidthPx = null,
  targetHeightPx = null,
  loupeTransform = null,
} = {}) {
  const { cx, cy, frameMm } = getNounFrameGeom();

  // 1. Braided architectural border & vermilion-diamond corner ruling tabs
  drawBorderBraid(ctx, { intaglio, viewBox });

  // 2. Rich wave lathe-work inside the Deep Prussian Cobalt middle band
  drawCobaltBandLatheWork(ctx, { intaglio, viewBox });

  // 3. Bold hypotrochoid rosette behind the Noun frame (clipped strictly outside portrait window!)
  const wellHalf = frameMm * 0.5 + 0.55;
  drawGuillocheRosette(ctx, cx, cy, 27.6, {
    intaglio,
    layers: [
      { lobes: 18, rInner: 0.74, dRatio: 0.24, color: PALETTE.cobaltHighlight, alpha: 0.52, lw: 0.10, phase: 0.0 },
      { lobes: 24, rInner: 0.84, dRatio: 0.15, color: PALETTE.vermilion, alpha: 0.54, lw: 0.095, phase: 0.14 },
      { lobes: 12, rInner: 0.66, dRatio: 0.20, color: PALETTE.goldAccent, alpha: 0.40, lw: 0.085, phase: 0.28 },
    ],
    clearHole: { type: 'rect', x: cx - wellHalf, y: cy - wellHalf, w: wellHalf * 2, h: wellHalf * 2 },
    viewBox,
  });

  // 4. Crisp chamfered warm-ivory portrait window + Whole Day-14 Office Noun (flat, square, nearest-neighbor)
  drawNounPortraitFrame(ctx, { intaglio, viewBox });
  drawNounWholeNearest(ctx, noun, {
    targetWidthPx,
    targetHeightPx,
    intaglio,
    loupeTransform,
  });

  // 5. Lower botanical pine-emerald + vermilion architectural guilloché ribbon (between text & microprint)
  drawLatheBand(ctx, 6.4, 54.0, 113.5, 1.05, {
    threads: 7,
    intaglio,
    color: PALETTE.pineDeep,
    accentColor: PALETTE.vermilion,
    alpha: 0.52,
    lineWidth: 0.086,
    relief: 0.50,
    viewBox,
  });

  // 6. See-through register mark — Front interlocking half (bright vermilion #e64c2e)
  const regX = ZONES.register.u * NOTE_MM.width;  // 56.88 mm
  const regY = ZONES.register.v * NOTE_MM.height; // 25.27 mm
  if (!viewBox || rectsOverlap({ x0: regX - REGISTER_R_MM - 1, y0: regY - REGISTER_R_MM - 1, x1: regX + REGISTER_R_MM + 1, y1: regY + REGISTER_R_MM + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, REGISTER_R_MM, 'front', {
      mirroredX: false,
      mode: intaglio ? 'intaglio' : 'albedo',
    });
  }

  // 7. Towering Engraved European OVI "2027" in ZONES.ovi (deep emerald -> electric royal cobalt!)
  const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;  // 29.88 mm
  const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height; // 134.55 mm
  const oviW = 45.4;
  const oviH = 18.8;
  if (!viewBox || rectsOverlap({ x0: oviCx - 24, y0: oviCy - 11, x1: oviCx + 24, y1: oviCy + 11 }, viewBox)) {
    const oviFill = loupe ? computeOviColor(tiltX, tiltY) : PALETTE.oviEmerald;
    drawEngraved2027(ctx, oviCx, oviCy, oviW, oviH, {
      mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
      fill: oviFill,
      outline: loupe ? '#0a3348' : '#083a2d',
      hatchStep: 0.36,
      lightX,
      lightY,
    });
  }

  // 8. Tall scalloped holographic Kinegram foil strip (ZONES.foil)
  drawFoilStrip(ctx, {
    mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
    tiltX,
    tiltY,
    viewBox,
  });

  // 9. Hidden 20x microprint band (ZONES.microprint)
  drawMicroprintBand(ctx, {
    mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
    lightX,
    lightY,
    viewBox,
  });

  // 10. Crisp bundled-font typography & tactile edge bars
  drawFrontTypography(ctx, { intaglio, loupe, lightX, lightY, viewBox });
}

// ---------------------------------------------------------------------------
// Back Artwork — Tall Vertical Panoramic Steel-Plate Coastal Engraving (ZERO Noun / ZERO Noggles!)
// Coastal viewport: x = 6.2..65.8 mm (59.6 mm), y = 43.0..120.0 mm (77.0 mm)
// Upper-right watermark backing: x_back = 28.08..64.80 mm, y = 10.61..40.25 mm (100% calm & unprinted!)
// ---------------------------------------------------------------------------

const COAST = {
  x0: 6.2,
  x1: 65.8,
  y0: 43.0,
  y1: 120.0,
  horizonY: 82.0,
  sunX: 46.5,
  sunY: 73.2,
  sunR: 5.4,
};

function distantCapeY(x) {
  if (x < 24 || x > 50) return COAST.horizonY;
  const u = (x - 24) / 26;
  return COAST.horizonY - Math.sin(u * Math.PI) * 6.4 - Math.sin(u * Math.PI * 2.5) * 1.1;
}

function midgroundHeadlandY(x) {
  if (x > 40.5) return 84.2;
  const t = clamp((x - COAST.x0) / (40.5 - COAST.x0), 0, 1);
  const ridge = 56.8 + Math.pow(t, 1.85) * 27.2;
  const undul = Math.sin(x * 0.28) * 1.35 + Math.cos(x * 0.65) * 0.55;
  return Math.min(84.2, ridge + undul * (1 - t * 0.55));
}

function foregroundBluffY(x) {
  if (x > 27.5) return 96.5;
  const t = clamp((x - COAST.x0) / (27.5 - COAST.x0), 0, 1);
  const slope = 67.0 + Math.pow(t, 1.50) * 29.2;
  const crag = Math.sin(x * 0.45 + 0.7) * 1.05 + Math.sin(x * 1.15) * 0.42;
  return Math.min(96.5, slope + crag * (1 - t * 0.45));
}

function drawBackPaperFields(ctx, { uvDarken = 0 } = {}) {
  // Warm unbleached cotton rag across entire sheet (upper-right watermark backing stays 100% calm & unprinted!)
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

  // Subtle top bar accent hairline above watermark pocket (y = 9.65 mm < v0 = 10.61 mm)
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(4.6, 9.65, NOTE_MM.width - 9.2, 0.30);

  // Subtle vertical cobalt architectural spine along left margin below register
  ctx.fillStyle = PALETTE.cobaltDeep;
  ctx.fillRect(4.35, COAST.y0, 0.95, 103.0);
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fillRect(NOTE_MM.width - 5.30, COAST.y0, 0.95, 103.0);

  // Pale dawn sky tint inside tall coastal engraving panel
  const skyGrad = ctx.createLinearGradient(0, COAST.y0, 0, COAST.horizonY);
  skyGrad.addColorStop(0.0, '#e3ebf0');
  skyGrad.addColorStop(0.55, '#eef1eb');
  skyGrad.addColorStop(0.86, '#f9ede0');
  skyGrad.addColorStop(1.0, '#f8e6d4');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(COAST.x0, COAST.y0, COAST.x1 - COAST.x0, COAST.horizonY - COAST.y0);

  // Deep cool-mist ocean tint beneath horizon
  const seaGrad = ctx.createLinearGradient(0, COAST.horizonY, 0, COAST.y1);
  seaGrad.addColorStop(0.0, '#e6edea');
  seaGrad.addColorStop(0.5, '#dbe6ea');
  seaGrad.addColorStop(1.0, '#d0dee4');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(COAST.x0, COAST.horizonY, COAST.x1 - COAST.x0, COAST.y1 - COAST.horizonY);

  if (uvDarken > 0.01) {
    ctx.fillStyle = `rgba(10, 14, 30, ${(uvDarken * 0.80).toFixed(3)})`;
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }
}

function drawCoastalEngraving(ctx, { intaglio = false, loupe = false, viewBox = null } = {}) {
  const { x0: vx0, x1: vx1, y0: vy0, y1: vy1, horizonY, sunX, sunY, sunR } = COAST;

  if (viewBox && !rectsOverlap({ x0: vx0 - 1.5, y0: vy0 - 1.5, x1: vx1 + 1.5, y1: vy1 + 1.5 }, viewBox)) {
    return;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  ctx.clip();

  // ---- 1. Bright Vermilion Setting/Rising Coastal Sun & Concentric Sky Lathe-Work Rays ----
  if (!viewBox || viewBox.y0 <= horizonY + 1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(vx0, vy0, vx1 - vx0, horizonY - vy0);
    ctx.clip();

    // Concentric fine-line lathe-work rays filling the tall upper sky
    for (let r = sunR + 1.8; r <= 52; r += 1.55) {
      const idx = Math.round(r);
      ctx.strokeStyle = intaglio
        ? intaglioColor(idx % 3 === 0 ? 0.34 : 0.22, 0.24)
        : idx % 3 === 0
          ? 'rgba(230, 76, 46, 0.34)'
          : 'rgba(17, 45, 78, 0.24)';
      ctx.lineWidth = idx % 3 === 0 ? 0.095 : 0.070;
      ctx.beginPath();
      ctx.arc(sunX, sunY, r, Math.PI * 0.96, Math.PI * 2.04);
      ctx.stroke();
    }

    // Radial delicate sky sunbeams fanning upward into the tall sky
    ctx.strokeStyle = intaglio ? intaglioColor(0.26, 0.24) : 'rgba(230, 76, 46, 0.18)';
    ctx.lineWidth = 0.075;
    ctx.beginPath();
    for (let a = 0; a < 18; a++) {
      const ang = -Math.PI + (a / 17) * Math.PI;
      ctx.moveTo(sunX + Math.cos(ang) * (sunR + 1.2), sunY + Math.sin(ang) * (sunR + 1.2));
      ctx.lineTo(sunX + Math.cos(ang) * 44, sunY + Math.sin(ang) * 44);
    }
    ctx.stroke();

    // Vivid Bright Vermilion-Persimmon Sun Disc with subtle horizontal engraved burin slats
    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    if (!intaglio) {
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
    } else {
      ctx.fillStyle = intaglioColor(0.72, 0.76);
      ctx.fill();
    }
    ctx.clip();
    // Subtle luminous paper-slat relief inside lower half of sun
    ctx.strokeStyle = intaglio ? intaglioColor(0.32, 0.30) : 'rgba(248, 242, 228, 0.42)';
    ctx.lineWidth = 0.22;
    for (let sy = sunY + 0.4; sy <= sunY + sunR; sy += 0.95) {
      ctx.beginPath();
      ctx.moveTo(sunX - sunR, sy);
      ctx.lineTo(sunX + sunR, sy);
      ctx.stroke();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.strokeStyle = intaglio ? intaglioColor(0.82, 0.80) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.18;
    ctx.stroke();

    // Engraved cumulus marine cloud bands across the tall upper sky
    const clouds = [
      { cx: 22.5, cy: 49.5, rx: 13.5, ry: 2.8 },
      { cx: 48.0, cy: 52.8, rx: 12.2, ry: 2.3 },
      { cx: 34.0, cy: 59.8, rx: 14.0, ry: 2.1 },
      { cx: 56.0, cy: 63.4, rx: 9.2, ry: 1.7 },
    ];
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      ctx.strokeStyle = intaglio
        ? intaglioColor(0.36, 0.32)
        : i % 2 === 0
          ? 'rgba(17, 45, 78, 0.42)'
          : 'rgba(12, 76, 59, 0.34)';
      ctx.lineWidth = 0.09;
      for (let dy = -cl.ry; dy <= cl.ry; dy += 0.36) {
        const frac = 1 - (dy * dy) / (cl.ry * cl.ry);
        if (frac <= 0) continue;
        const halfW = cl.rx * Math.sqrt(frac) * (0.85 + 0.15 * Math.sin(dy * 3.1));
        ctx.beginPath();
        ctx.moveTo(cl.cx - halfW, cl.cy + dy);
        ctx.lineTo(cl.cx + halfW, cl.cy + dy);
        ctx.stroke();
      }
    }

    // 5 soaring Pacific seabirds arcing across the tall sky
    const birds = [
      [30.5, 53.6, 1.55],
      [36.2, 51.0, 1.25],
      [41.4, 55.2, 1.05],
      [25.2, 57.4, 0.95],
      [53.8, 57.6, 1.15],
    ];
    ctx.strokeStyle = intaglio ? intaglioColor(0.72, 0.68) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.19;
    ctx.lineCap = 'round';
    for (let i = 0; i < birds.length; i++) {
      const [bx, by, bs] = birds[i];
      ctx.beginPath();
      ctx.moveTo(bx - bs * 1.35, by + bs * 0.25);
      ctx.quadraticCurveTo(bx - bs * 0.55, by - bs * 0.58, bx, by);
      ctx.quadraticCurveTo(bx + bs * 0.55, by - bs * 0.58, bx + bs * 1.35, by + bs * 0.25);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- 2. Distant Coastal Cape (Prussian cobalt contour hachures) ----
  if (!viewBox || (viewBox.x0 <= 52 && viewBox.x1 >= 22 && viewBox.y0 <= 84 && viewBox.y1 >= 73)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(24, horizonY);
    for (let x = 24; x <= 50; x += 0.5) ctx.lineTo(x, distantCapeY(x));
    ctx.lineTo(50, horizonY);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#dfe8e6';
      ctx.fill();
    }
    ctx.clip();
    ctx.strokeStyle = intaglio ? intaglioColor(0.38, 0.34) : 'rgba(17, 45, 78, 0.48)';
    ctx.lineWidth = 0.09;
    ctx.beginPath();
    for (let x = 23; x <= 54; x += 0.52) {
      ctx.moveTo(x, 73);
      ctx.lineTo(x - 4.5, horizonY + 1);
    }
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    for (let x = 24; x <= 50; x += 0.5) {
      const y = distantCapeY(x);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.52, 0.48) : PALETTE.cobaltLathe;
    ctx.lineWidth = 0.15;
    ctx.stroke();
  }

  // ---- 3. Towering Midground Coastal Headland Bluff (Deep Pine-Emerald & Prussian Cobalt Cross-Hatching) ----
  if (!viewBox || (viewBox.x0 <= 42 && viewBox.y0 <= 86 && viewBox.y1 >= 52)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(vx0, 84.8);
    for (let x = vx0; x <= 40.5; x += 0.45) ctx.lineTo(x, midgroundHeadlandY(x));
    ctx.lineTo(40.5, 84.8);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#e7e2d3';
      ctx.fill();
    }
    ctx.clip();

    // Contour-following deep pine-emerald slope strokes
    ctx.strokeStyle = intaglio ? intaglioColor(0.62, 0.58) : PALETTE.pineDeep;
    ctx.lineWidth = 0.115;
    for (let offset = 0.55; offset <= 28.0; offset += 0.64) {
      ctx.beginPath();
      let first = true;
      for (let x = vx0; x <= 40.5; x += 0.7) {
        const y = midgroundHeadlandY(x) + offset + Math.sin(x * 0.38 + offset) * 0.28;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 38-degree cliff shadow cross-hatching in Deep Prussian Cobalt
    const dx38 = Math.cos((38 * Math.PI) / 180) * 28;
    const dy38 = Math.sin((38 * Math.PI) / 180) * 28;
    ctx.strokeStyle = intaglio ? intaglioColor(0.72, 0.66) : 'rgba(17, 45, 78, 0.62)';
    ctx.lineWidth = 0.10;
    ctx.beginPath();
    for (let x = vx0 - 12; x <= 34; x += 0.56) {
      if (Math.sin(x * 0.25 + 0.4) > -0.38) {
        ctx.moveTo(x, 54);
        ctx.lineTo(x + dx38, 54 + dy38);
      }
    }
    ctx.stroke();
    ctx.restore();

    // Crisp engraved headland ridge line
    ctx.beginPath();
    for (let x = vx0; x <= 40.5; x += 0.45) {
      const y = midgroundHeadlandY(x);
      if (x === vx0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.86, 0.82) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.24;
    ctx.stroke();

    // Wind-sculpted coastal cypress & Monterey pine crowns along upper bluff ridge
    ctx.strokeStyle = intaglio ? intaglioColor(0.78, 0.72) : PALETTE.pineDeep;
    ctx.lineWidth = 0.13;
    const trees = [7.8, 9.6, 11.3, 13.4, 15.2, 17.5, 19.6, 21.8];
    for (let i = 0; i < trees.length; i++) {
      const tx = trees[i];
      const ty = midgroundHeadlandY(tx);
      const th = 2.0 + (i % 3) * 0.75;
      ctx.beginPath();
      ctx.moveTo(tx, ty + 0.35);
      ctx.lineTo(tx + 0.25, ty - th);
      for (let b = 0.24; b < 0.92; b += 0.20) {
        const bw = (1 - b) * 1.15;
        ctx.moveTo(tx - bw * 0.8, ty - th * b + 0.22);
        ctx.lineTo(tx + bw * 1.1, ty - th * b - 0.05);
      }
      ctx.stroke();
    }
  }

  // ---- 4. Ocean Horizon & 52 Rolling Mathematical Pacific Ocean Swells ----
  if (!viewBox || viewBox.y1 >= horizonY - 1) {
    ctx.strokeStyle = intaglio ? intaglioColor(0.60, 0.56) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.15;
    ctx.beginPath();
    ctx.moveTo(38.0, horizonY);
    ctx.lineTo(sunX - sunR * 0.9, horizonY);
    ctx.moveTo(sunX + sunR * 0.9, horizonY);
    ctx.lineTo(vx1, horizonY);
    ctx.stroke();

    const waveCount = 52;
    const xs = viewBox ? clamp(viewBox.x0 - 1.2, vx0, vx1) : vx0;
    const xe = viewBox ? clamp(viewBox.x1 + 1.2, vx0, vx1) : vx1;
    const stepX = loupe ? 0.22 : 0.55;

    for (let i = 0; i < waveCount; i++) {
      const t = i / (waveCount - 1);
      const yBase = horizonY + 0.45 + Math.pow(t, 1.32) * (vy1 - horizonY - 0.8);
      if (viewBox && (yBase + 1.4 < viewBox.y0 || yBase - 1.4 > viewBox.y1)) continue;

      const amp = 0.12 + t * 0.58;
      const k1 = 0.25 - t * 0.08;
      const k2 = 0.62 - t * 0.18;
      const p1 = i * 0.76;
      const p2 = i * 1.41 + 0.5;
      const glintHalfW = 3.2 + t * 10.5;

      // Pass A: continuous ocean swell contour line (Prussian cobalt & deep pine-emerald)
      ctx.beginPath();
      let penDown = false;
      for (let x = xs; x <= xe + stepX * 0.5; x += stepX) {
        const xc = x > xe ? xe : x;
        const distSun = Math.abs(xc - sunX);
        const glint = Math.exp(-(distSun * distSun) / (glintHalfW * glintHalfW * 0.50));
        const shimmerBreak = glint > 0.56 && ((Math.sin(xc * 1.9 + i * 2.2) + 1) * 0.5) > 0.44;
        if (shimmerBreak) {
          penDown = false;
          continue;
        }
        const y = yBase + amp * (Math.sin(xc * k1 + p1) + 0.44 * Math.sin(xc * k2 + p2));
        if (!penDown) { ctx.moveTo(xc, y); penDown = true; }
        else ctx.lineTo(xc, y);
      }
      ctx.strokeStyle = intaglio
        ? intaglioColor(0.36 + t * 0.42, 0.34 + t * 0.40)
        : i % 3 === 0
          ? PALETTE.pineDeep
          : PALETTE.cobaltLathe;
      ctx.lineWidth = 0.09 + t * 0.12;
      ctx.stroke();

      // Pass B: deeper Prussian cobalt burin troughs where swell slopes face away from sun
      ctx.beginPath();
      penDown = false;
      for (let x = xs; x <= xe + stepX * 0.5; x += stepX) {
        const xc = x > xe ? xe : x;
        const slope = Math.cos(xc * k1 + p1) + 0.5 * Math.cos(xc * k2 + p2);
        const distSun = Math.abs(xc - sunX);
        if (slope < -0.15 && distSun > glintHalfW * 0.68) {
          const y = yBase + amp * (Math.sin(xc * k1 + p1) + 0.44 * Math.sin(xc * k2 + p2));
          if (!penDown) { ctx.moveTo(xc, y); penDown = true; }
          else ctx.lineTo(xc, y);
        } else {
          penDown = false;
        }
      }
      ctx.strokeStyle = intaglio
        ? intaglioColor(0.58 + t * 0.36, 0.56 + t * 0.34)
        : PALETTE.cobaltDeep;
      ctx.lineWidth = 0.15 + t * 0.20;
      ctx.stroke();

      // Pass C: bright vermilion sun-reflection shimmer flecks dancing on the swell crests below sun
      if (!intaglio && i % 2 === 0) {
        ctx.beginPath();
        const rHalf = glintHalfW * 0.52;
        const r0 = Math.max(xs, sunX - rHalf);
        const r1 = Math.min(xe, sunX + rHalf);
        for (let x = r0; x <= r1; x += 1.45) {
          if (Math.sin(x * 2.4 + i * 1.9) > 0.15) {
            const y = yBase + amp * (Math.sin(x * k1 + p1) + 0.44 * Math.sin(x * k2 + p2));
            ctx.moveTo(x - 0.45, y);
            ctx.lineTo(x + 0.45, y);
          }
        }
        ctx.strokeStyle = 'rgba(230, 76, 46, 0.56)';
        ctx.lineWidth = 0.12 + t * 0.11;
        ctx.stroke();
      }
    }
  }

  // ---- 5. Foreground Coastal Bluff Shoulder (Left Cove — Bold Deep Prussian Cobalt Cross-Hatching) ----
  if (!viewBox || (viewBox.x0 <= 29 && viewBox.y0 <= 98 && viewBox.y1 >= 65)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(vx0, 97.2);
    for (let x = vx0; x <= 27.5; x += 0.45) ctx.lineTo(x, foregroundBluffY(x));
    ctx.lineTo(27.5, 97.2);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#e2dac9';
      ctx.fill();
    }
    ctx.clip();

    ctx.strokeStyle = intaglio ? intaglioColor(0.74, 0.68) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.13;
    for (let off = 0.5; off <= 30; off += 0.62) {
      ctx.beginPath();
      let first = true;
      for (let x = vx0; x <= 27.5; x += 0.65) {
        const y = foregroundBluffY(x) + off + Math.cos(x * 0.48 + off) * 0.24;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.strokeStyle = intaglio ? intaglioColor(0.86, 0.80) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.12;
    ctx.beginPath();
    for (let x = vx0 - 8; x <= 27.5; x += 0.55) {
      ctx.moveTo(x, 66);
      ctx.lineTo(x + 19.0, 66 + 15.0);
    }
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    for (let x = vx0; x <= 27.5; x += 0.45) {
      const y = foregroundBluffY(x);
      if (x === vx0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.92, 0.88) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.26;
    ctx.stroke();
  }

  // ---- 6. Slender Perspective Timber Coastal Pier Reaching Into the Surf ----
  if (!viewBox || rectsOverlap({ x0: 22, y0: 82, x1: 49, y1: 98 }, viewBox)) {
    const px0 = 24.4;
    const px1 = 46.8;
    const deckY0 = 90.8;
    const deckY1 = 84.4;

    const pilingCount = 9;
    ctx.strokeStyle = intaglio ? intaglioColor(0.80, 0.76) : PALETTE.cobaltDeep;
    for (let i = 0; i < pilingCount; i++) {
      const u = i / (pilingCount - 1);
      const px = lerp(px0 + 0.8, px1 - 0.4, u);
      const pyTop = lerp(deckY0, deckY1, u);
      const hPile = lerp(4.2, 1.6, u);
      ctx.lineWidth = lerp(0.26, 0.14, u);
      ctx.beginPath();
      ctx.moveTo(px, pyTop);
      ctx.lineTo(px, pyTop + hPile);
      ctx.stroke();

      ctx.lineWidth = 0.09;
      ctx.beginPath();
      for (let r = 0; r < 3; r++) {
        const ry = pyTop + hPile + 0.4 + r * 0.36;
        const rw = lerp(1.05, 0.44, u) * (1 - r * 0.24);
        ctx.moveTo(px - rw, ry);
        ctx.lineTo(px + rw, ry);
      }
      ctx.stroke();
    }

    ctx.strokeStyle = intaglio ? intaglioColor(0.88, 0.84) : PALETTE.cobaltDeep;
    ctx.lineWidth = 0.30;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0);
    ctx.lineTo(px1, deckY1);
    ctx.stroke();

    ctx.lineWidth = 0.14;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0 - 0.60);
    ctx.lineTo(px1, deckY1 - 0.30);
    ctx.stroke();

    ctx.lineWidth = 0.10;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0 - 1.25);
    ctx.lineTo(px1, deckY1 - 0.65);
    for (let i = 0; i < pilingCount; i++) {
      const u = i / (pilingCount - 1);
      const px = lerp(px0 + 0.8, px1 - 0.4, u);
      const py = lerp(deckY0, deckY1, u);
      ctx.moveTo(px, py - 0.2);
      ctx.lineTo(px, py - lerp(1.25, 0.65, u));
    }
    ctx.stroke();
  }

  ctx.restore();

  // Crisp double-hairline architectural frame around the tall coastal steel-plate engraving
  ctx.strokeStyle = intaglio ? intaglioColor(0.76, 0.72) : PALETTE.cobaltDeep;
  ctx.lineWidth = 0.24;
  ctx.strokeRect(vx0, vy0, vx1 - vx0, vy1 - vy0);

  ctx.strokeStyle = intaglio ? intaglioColor(0.50, 0.46) : PALETTE.vermilion;
  ctx.lineWidth = 0.12;
  ctx.strokeRect(vx0 - 0.75, vy0 - 0.75, (vx1 - vx0) + 1.5, (vy1 - vy0) + 1.5);
}

function drawBackEngraving(ctx, {
  intaglio = false,
  loupe = false,
  lightX = -0.55,
  lightY = -0.75,
  viewBox = null,
} = {}) {
  // 1. Matching European braided border & vermilion-diamond corner tabs
  drawBorderBraid(ctx, {
    intaglio,
    color: PALETTE.cobaltDeep,
    accent: PALETTE.pineDeep,
    bright: PALETTE.vermilion,
    viewBox,
  });

  // 2. Dramatic tall vertical steel-plate coastal engraving (x = 6.2..65.8, y = 43.0..120.0)
  drawCoastalEngraving(ctx, { intaglio, loupe, viewBox });

  // 3. See-through register mark — Back interlocking half (deep Prussian teal #0d5263, mirrored local X!)
  // Positioned at u_back = 0.21 (15.12 mm), v = 0.162 (25.27 mm) — completely clear of right watermark reserve!
  const regX = (1 - ZONES.register.u) * NOTE_MM.width; // 15.12 mm
  const regY = ZONES.register.v * NOTE_MM.height;      // 25.27 mm
  if (!viewBox || rectsOverlap({ x0: regX - REGISTER_R_MM - 1, y0: regY - REGISTER_R_MM - 1, x1: regX + REGISTER_R_MM + 1, y1: regY + REGISTER_R_MM + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, REGISTER_R_MM, 'back', {
      mirroredX: true,
      mode: intaglio ? 'intaglio' : 'albedo',
    });
  }

  // 4. Lower band (y = 121..150 mm, backing front's opaque OVI 2027):
  // Deep Prussian cobalt + vermilion guilloché rosette framing crisp engraved 2027!
  const medCx = 36.0;
  const medCy = 136.5;
  drawLatheBand(ctx, 7.0, 65.0, medCy, 3.8, {
    threads: 6,
    intaglio,
    color: PALETTE.cobaltLathe,
    accentColor: PALETTE.pineMid,
    alpha: 0.34,
    lineWidth: 0.085,
    viewBox,
  });

  drawGuillocheRosette(ctx, medCx, medCy, 12.6, {
    intaglio,
    layers: [
      { lobes: 18, rInner: 0.78, dRatio: 0.20, color: PALETTE.cobaltDeep, alpha: 0.44, lw: 0.095, phase: 0.08 },
      { lobes: 24, rInner: 0.88, dRatio: 0.12, color: PALETTE.vermilion, alpha: 0.44, lw: 0.085, phase: 0.22 },
      { lobes: 12, rInner: 0.68, dRatio: 0.18, color: PALETTE.pineDeep, alpha: 0.34, lw: 0.080, phase: 0.35 },
    ],
    clearHole: { type: 'rect', x: medCx - 13.8, y: medCy - 5.4, w: 27.6, h: 10.8 },
    viewBox,
  });

  if (!viewBox || rectsOverlap({ x0: medCx - 15, y0: medCy - 6, x1: medCx + 15, y1: medCy + 6 }, viewBox)) {
    drawEngraved2027(ctx, medCx, medCy, 25.0, 9.2, {
      mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
      fill: PALETTE.cobaltDeep,
      outline: PALETTE.cobaltDeep,
      hatchColor: 'rgba(248, 242, 228, 0.28)',
      hatchDark: 'rgba(8, 22, 40, 0.22)',
      hatchStep: 0.28,
      lightX,
      lightY,
    });
  }

  // 5. Crisp bundled-font back typography (upper-right watermark backing x=28..65, y=10.6..40.3 stays 100% unprinted!)
  const drawText = (text, x, y, font, color, align = 'center', relief = 0.76) => {
    if (viewBox && (y + 5 < viewBox.y0 || y - 5 > viewBox.y1)) return;
    const S = 20;
    const scaledFont = font.replace(/(\d+(?:\.\d+)?)px/, (_, n) => `${(parseFloat(n) * S).toFixed(1)}px`);
    ctx.save();
    ctx.scale(1 / S, 1 / S);
    ctx.font = scaledFont;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (intaglio) {
      ctx.fillStyle = intaglioColor(relief, relief * 0.92);
      ctx.fillText(text, x * S, y * S);
      ctx.restore();
      return;
    }
    if (loupe) {
      ctx.fillStyle = 'rgba(10, 22, 36, 0.22)';
      ctx.fillText(text, (x - lightX * 0.04) * S, (y - lightY * 0.04) * S);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x * S, y * S);
    ctx.restore();
  };

  // Upper header row (cleanly above y = 10.61 mm watermark zone)
  drawText('nouns money', 8.2, 7.0, `400 2.65px ${FONT_SERIF}`, PALETTE.cobaltDeep, 'left', 0.76);
  drawText('pacific coast', 63.8, 7.0, `italic 400 2.15px ${FONT_SERIF}`, PALETTE.pineDeep, 'right', 0.56);

  // Subtle vertical coordinate tag tucked cleanly below the back register mark (x = 15.12 mm < 28.08 mm watermark!)
  drawText('37°N · 122°W', regX, 36.2, `400 1.50px ${FONT_MONO}`, 'rgba(17, 45, 78, 0.72)', 'center', 0.44);

  // Lower band typography
  drawText('art note, no cash value', 36.0, 124.4, `400 3.00px ${FONT_SERIF}`, PALETTE.cobaltDeep, 'center', 0.82);
  drawText('NM27 · 0014 · 2027', 36.0, 148.8, `400 2.30px ${FONT_MONO}`, PALETTE.vermilion, 'center', 0.72);
}

// ---------------------------------------------------------------------------
// NIGHT BAY UV FLUORESCENCE PICTURE (72 x 156 mm)
// The exact bay from the back of the note, at night:
//   1. Blazing gold & coral fireworks going up over the headland and pier (seen FIRST)
//   2. Shimmering firework light lying across the dark bay water
//   3. Three steel-plate engraved whales gliding beneath the surface (found a second later)
// Uses our same three glowing inks: solar-gold, coral-vermilion, electric seafoam-cyan.
// ---------------------------------------------------------------------------

function drawUvFirework(ctx, cx, cy, radius, {
  primary = PALETTE.uvGold,
  secondary = PALETTE.uvCoral,
  coreColor = '#fff6b8',
  rays = 32,
  droop = 3.8,
  seed = 1,
  viewBox = null,
} = {}) {
  if (viewBox && !rectsOverlap({ x0: cx - radius - 3, y0: cy - radius - 3, x1: cx + radius + 3, y1: cy + radius + droop + 3 }, viewBox)) {
    return;
  }
  const rng = mulberry32(seed);

  // Soft radiant glow center
  const coreGrad = ctx.createRadialGradient(cx, cy, 0.2, cx, cy, radius * 0.52);
  coreGrad.addColorStop(0.0, 'rgba(255, 246, 184, 0.72)');
  coreGrad.addColorStop(0.35, primary === PALETTE.uvGold ? 'rgba(255, 214, 74, 0.28)' : 'rgba(255, 96, 64, 0.28)');
  coreGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.52, 0, Math.PI * 2);
  ctx.fill();

  // Outer willow/chrysanthemum parabolic gravity-drooping engraved spark trails
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + (rng() - 0.5) * 0.08;
    const rLen = radius * (0.68 + rng() * 0.36);
    const dx = Math.cos(a) * rLen;
    const dy = Math.sin(a) * rLen;
    const drop = droop * (0.55 + 0.45 * (0.5 + 0.5 * Math.abs(Math.cos(a))));

    // Inner bright ray stem (from 12% to 88% of path)
    ctx.strokeStyle = i % 4 === 0 ? secondary : primary;
    ctx.lineWidth = i % 3 === 0 ? 0.34 : 0.22;
    ctx.beginPath();
    const steps = 10;
    for (let s = 1; s <= steps; s++) {
      const t = 0.12 + (s / steps) * 0.78;
      const px = cx + dx * t;
      const py = cy + dy * t + drop * t * t;
      if (s === 1) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Detached sparkling tip comet & ember dot beyond the drooping trail
    const tipT = 0.98;
    const tx = cx + dx * tipT;
    const ty = cy + dy * tipT + drop * tipT * tipT;
    ctx.fillStyle = i % 5 === 0 ? coreColor : (i % 4 === 0 ? secondary : primary);
    ctx.beginPath();
    ctx.arc(tx, ty, i % 3 === 0 ? 0.46 : 0.30, 0, Math.PI * 2);
    ctx.fill();

    // Occasional trailing secondary glitter spark
    if (i % 2 === 0) {
      const st = 1.07 + rng() * 0.06;
      ctx.fillStyle = i % 4 === 0 ? primary : secondary;
      ctx.beginPath();
      ctx.arc(cx + dx * st, cy + dy * st + drop * st * st + 0.4, 0.22, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Inner crisp rosette burst
  const innerRays = Math.round(rays * 0.5);
  ctx.strokeStyle = secondary;
  ctx.lineWidth = 0.24;
  ctx.beginPath();
  for (let i = 0; i < innerRays; i++) {
    const a = (i / innerRays) * Math.PI * 2 + 0.15;
    const ir = radius * (0.28 + (i % 2) * 0.10);
    ctx.moveTo(cx + Math.cos(a) * 1.1, cy + Math.sin(a) * 1.1);
    ctx.lineTo(cx + Math.cos(a) * ir, cy + Math.sin(a) * ir + droop * 0.14);
  }
  ctx.stroke();

  // Bright central flash star
  ctx.fillStyle = coreColor;
  ctx.beginPath();
  ctx.arc(cx, cy, 1.15, 0, Math.PI * 2);
  ctx.fill();
}

function drawEngravedWhale(ctx, {
  cx,
  cy,
  length = 40,
  angle = -0.16,
  flipX = false,
  alpha = 0.84,
  primary = PALETTE.uvCyan,
  rimTint = 'rgba(255, 214, 74, 0.55)',
  viewBox = null,
} = {}) {
  const half = length * 0.62;
  if (viewBox && !rectsOverlap({ x0: cx - half, y0: cy - half * 0.7, x1: cx + half, y1: cy + half * 0.7 }, viewBox)) {
    return;
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  if (flipX) ctx.scale(-1, 1);
  // Normalize whale coordinates into length=100 space (head at +50, tail fluke at -50)
  const sc = length / 100;
  ctx.scale(sc, sc);
  ctx.globalAlpha *= alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Whale body silhouette path helper (humpback whale swimming toward +X, dorsal up -Y)
  const traceBody = () => {
    ctx.beginPath();
    // Nose / rostrum tip (+48, -1)
    ctx.moveTo(48, -1.5);
    // Gently domed head & sweeping arched back
    ctx.bezierCurveTo(43, -11.5, 25, -16.5, 4, -15.0);
    // Small classic humpback dorsal fin hump at x ~ -12
    ctx.bezierCurveTo(-4, -14.4, -8, -14.8, -12.5, -18.2);
    ctx.bezierCurveTo(-15.5, -18.4, -15.8, -14.0, -21, -11.5);
    // Tapering muscular tailstock (peduncle) to fluke notch
    ctx.bezierCurveTo(-30, -8.5, -38, -5.2, -43.5, -3.5);
    // Upper fluke blade sweeping gracefully up & back
    ctx.bezierCurveTo(-48, -12.0, -54, -19.5, -58.5, -21.5);
    ctx.bezierCurveTo(-55.5, -13.0, -52.5, -6.5, -49.5, -0.5);
    // Center fluke notch & lower fluke blade
    ctx.lineTo(-51.5, 0.8);
    ctx.bezierCurveTo(-54.0, 5.5, -56.5, 11.0, -57.5, 16.5);
    ctx.bezierCurveTo(-51.5, 13.5, -46.5, 8.2, -42.5, 2.8);
    // Underside of tailstock & belly
    ctx.bezierCurveTo(-33, 5.8, -22, 10.5, -6, 13.8);
    // Deep curved pleated throat & lower jaw meeting rostrum
    ctx.bezierCurveTo(12, 17.0, 32, 14.5, 44.5, 6.2);
    ctx.bezierCurveTo(48.2, 3.8, 49.5, 0.5, 48, -1.5);
    ctx.closePath();
  };

  // 1. Far-side pectoral fin peeking gently below throat
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.45)';
  ctx.lineWidth = 0.65 / sc * 0.32;
  ctx.fillStyle = 'rgba(20, 110, 105, 0.16)';
  ctx.beginPath();
  ctx.moveTo(22, 12.5);
  ctx.bezierCurveTo(18, 22, 12, 28, 7, 30);
  ctx.bezierCurveTo(13, 25, 15, 18, 16, 13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 2. Subtle deep bioluminescent inner wash inside whale silhouette
  traceBody();
  const bodyGrad = ctx.createLinearGradient(0, -17, 0, 16);
  bodyGrad.addColorStop(0.0, 'rgba(52, 255, 218, 0.24)');
  bodyGrad.addColorStop(0.55, 'rgba(32, 195, 178, 0.14)');
  bodyGrad.addColorStop(1.0, 'rgba(18, 120, 125, 0.08)');
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // 3. Steel-plate engraved longitudinal contour lines sculpting the whale's curved back & flanks
  ctx.save();
  traceBody();
  ctx.clip();

  // Back & flank burin contour lines
  for (let i = 0; i < 7; i++) {
    const f = i / 6;
    const yOff = lerp(-13.2, 4.2, f);
    ctx.strokeStyle = i === 0 ? rimTint : `rgba(52, 255, 218, ${(0.72 - f * 0.26).toFixed(2)})`;
    ctx.lineWidth = (i === 0 ? 0.34 : 0.22) / sc;
    ctx.beginPath();
    ctx.moveTo(46, yOff * 0.25 + 0.5);
    ctx.bezierCurveTo(28, yOff - 2.4, -2, yOff - 1.0, -44, yOff * 0.22);
    ctx.stroke();
  }

  // Classic humpback ventral throat pleats (fine curved parallel belly grooves!)
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.62)';
  ctx.lineWidth = 0.20 / sc;
  for (let p = 0; p < 6; p++) {
    const py = 5.5 + p * 1.95;
    ctx.beginPath();
    ctx.moveTo(45 - p * 1.2, 2.2 + p * 0.85);
    ctx.bezierCurveTo(32, py + 2.8, 16, py + 3.2, 2 - p * 1.8, py - 0.5);
    ctx.stroke();
  }

  // Fluke radiating vein lines
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.52)';
  ctx.lineWidth = 0.18 / sc;
  for (let k = -2; k <= 2; k++) {
    ctx.beginPath();
    ctx.moveTo(-43, 0);
    ctx.quadraticCurveTo(-49, k * 3.8, -56, k * 7.2);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Crisp luminous outer engraved silhouette + subtle warm dorsal glint from fireworks overhead
  traceBody();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 0.36 / sc;
  ctx.stroke();

  // Warm firework-reflected rim highlight along upper back ridge
  ctx.strokeStyle = rimTint;
  ctx.lineWidth = 0.30 / sc;
  ctx.beginPath();
  ctx.moveTo(45, -4.5);
  ctx.bezierCurveTo(36, -12.8, 20, -16.2, -10, -15.0);
  ctx.stroke();

  // 5. Iconic sweeping humpback near-side pectoral flipper with engraved edge scallops & ribs
  const traceFlipper = () => {
    ctx.beginPath();
    ctx.moveTo(15, 6.2);
    ctx.bezierCurveTo(9, 14.5, -1, 25.5, -13.5, 31.5);
    ctx.bezierCurveTo(-15.5, 32.2, -15.8, 29.8, -12.5, 26.8);
    ctx.bezierCurveTo(-5, 20.5, 2.5, 13.0, 6.5, 6.8);
    ctx.closePath();
  };
  traceFlipper();
  ctx.fillStyle = 'rgba(18, 42, 62, 0.65)';
  ctx.fill();
  ctx.fillStyle = 'rgba(52, 255, 218, 0.22)';
  ctx.fill();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 0.32 / sc;
  ctx.stroke();

  // Fine engraved lines along flipper
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.56)';
  ctx.lineWidth = 0.18 / sc;
  ctx.beginPath();
  ctx.moveTo(11, 8.5);
  ctx.quadraticCurveTo(2, 18.5, -11, 28.5);
  ctx.moveTo(8.5, 9.2);
  ctx.quadraticCurveTo(0, 17.0, -9, 25.0);
  ctx.stroke();

  // 6. Gentle curved mouth line & luminous eye dot
  ctx.strokeStyle = primary;
  ctx.lineWidth = 0.26 / sc;
  ctx.beginPath();
  ctx.moveTo(47.2, 1.5);
  ctx.quadraticCurveTo(36, 5.2, 24.5, 4.2);
  ctx.stroke();

  ctx.fillStyle = '#d6fff7';
  ctx.beginPath();
  ctx.arc(27.5, 1.8, 0.95, 0, Math.PI * 2);
  ctx.fill();

  // 7. Delicate underwater wake ribbons trailing behind the tail fluke
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.34)';
  ctx.lineWidth = 0.18 / sc;
  for (let w = -1; w <= 1; w++) {
    ctx.beginPath();
    ctx.moveTo(-58, w * 5.2);
    ctx.bezierCurveTo(-68, w * 7.5 - 3, -78, w * 4.5 + 3, -88, w * 6.0);
    ctx.stroke();
  }

  // Tiny rising bubbles drifting upward toward the lit bay surface
  const bubbles = [[40, -14, 0.75], [34, -21, 0.55], [22, -24, 0.65], [10, -20, 0.48], [-18, -22, 0.58]];
  ctx.strokeStyle = 'rgba(52, 255, 218, 0.58)';
  ctx.lineWidth = 0.18 / sc;
  for (let b = 0; b < bubbles.length; b++) {
    const [bx, by, br] = bubbles[b];
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawNightBayUvPicture(ctx, { viewBox = null, alpha = 1, isBack = false } = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const horizonY = COAST.horizonY; // 78.0 mm — exact bay horizon from the back!
  const bayX0 = 5.6;
  const bayX1 = 66.4;

  // ---- 1. QUIET NIGHT SKY STARS (high upper sky, subtle so fireworks command first attention) ----
  if (!viewBox || viewBox.y0 <= horizonY) {
    const skyStars = [
      [11.2, 11.5, 0.38], [32.0, 9.8, 0.44], [60.8, 12.2, 0.40],
      [14.5, 27.0, 0.34], [62.2, 29.5, 0.38], [33.5, 44.0, 0.32],
      [10.5, 56.5, 0.30], [63.0, 62.0, 0.34], [38.0, 63.5, 0.30],
    ];
    for (let i = 0; i < skyStars.length; i++) {
      const [sx, sy, sr] = skyStars[i];
      if (viewBox && (sx + 2 < viewBox.x0 || sx - 2 > viewBox.x1 || sy + 2 < viewBox.y0 || sy - 2 > viewBox.y1)) continue;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(52, 255, 218, 0.55)' : 'rgba(255, 214, 74, 0.62)';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---- 2. BEAT 1 — BLAZING FIREWORKS GOING UP OVER THE BAY (y = 8..78 mm, seen FIRST!) ----
  if (!viewBox || rectsOverlap({ x0: 4, y0: 6, x1: 68, y1: 82 }, viewBox)) {
    // Graceful curving launch trails rising from the pier & headland skyward
    const trails = [
      { x0: 34.5, y0: horizonY - 0.5, cx: 38.5, cy: 52.0, x1: 44.5, y1: 28.5, col: 'rgba(255, 214, 74, 0.62)' },
      { x0: 27.0, y0: horizonY - 1.0, cx: 24.0, cy: 61.0, x1: 20.5, y1: 44.0, col: 'rgba(255, 96, 64, 0.60)' },
      { x0: 48.0, y0: horizonY - 0.5, cx: 52.5, cy: 64.0, x1: 55.2, y1: 50.5, col: 'rgba(255, 214, 74, 0.48)' },
    ];
    ctx.setLineDash([0.85, 0.95]);
    ctx.lineWidth = 0.22;
    for (let i = 0; i < trails.length; i++) {
      const tr = trails[i];
      ctx.strokeStyle = tr.col;
      ctx.beginPath();
      ctx.moveTo(tr.x0, tr.y0);
      ctx.quadraticCurveTo(tr.cx, tr.cy, tr.x1, tr.y1);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // 4 layered fireworks filling the tall night sky over the bay
    // Main hero golden chrysanthemum high over the open bay
    drawUvFirework(ctx, 44.5, 28.5, 19.2, {
      primary: PALETTE.uvGold,
      secondary: PALETTE.uvCoral,
      rays: 38,
      droop: 4.6,
      seed: 0x202701,
      viewBox,
    });

    // Vivid coral-vermilion willow burst above the coastal headland
    drawUvFirework(ctx, 20.5, 44.0, 14.8, {
      primary: PALETTE.uvCoral,
      secondary: PALETTE.uvGold,
      rays: 30,
      droop: 4.2,
      seed: 0x202702,
      viewBox,
    });

    // Crisp right-horizon gold + electric cyan starburst above the outer bay
    drawUvFirework(ctx, 55.2, 50.5, 10.6, {
      primary: PALETTE.uvGold,
      secondary: PALETTE.uvCyan,
      rays: 24,
      droop: 2.8,
      seed: 0x202703,
      viewBox,
    });

    // High upper-left delicate golden peony balancing the top sky
    drawUvFirework(ctx, 21.8, 17.2, 9.2, {
      primary: PALETTE.uvGold,
      secondary: PALETTE.uvCoral,
      rays: 22,
      droop: 2.4,
      seed: 0x202704,
      viewBox,
    });
  }

  // ---- 3. THE EXACT BAY COASTLINE & PIER AT NIGHT (rim-lit by the fireworks overhead!) ----
  if (!viewBox || rectsOverlap({ x0: 4, y0: 50, x1: 68, y1: 96 }, viewBox)) {
    // Distant coastal cape ridge (rim-lit soft coral-gold)
    ctx.strokeStyle = 'rgba(255, 196, 86, 0.42)';
    ctx.lineWidth = 0.22;
    ctx.beginPath();
    for (let x = 24; x <= 50; x += 0.6) {
      const y = distantCapeY(x);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Main coastal headland ridge + tiny glowing cypress silhouettes
    ctx.strokeStyle = 'rgba(255, 214, 74, 0.70)';
    ctx.lineWidth = 0.30;
    ctx.beginPath();
    for (let x = COAST.x0; x <= 44.0; x += 0.5) {
      const y = midgroundHeadlandY(x);
      if (x === COAST.x0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Rim-lit cypress spires on the bluff crest
    const trees = [8.2, 10.6, 13.0, 15.8, 18.6, 21.6, 24.4];
    ctx.strokeStyle = 'rgba(255, 176, 72, 0.56)';
    ctx.lineWidth = 0.22;
    for (let i = 0; i < trees.length; i++) {
      const tx = trees[i];
      const ty = midgroundHeadlandY(tx);
      const th = 2.0 + (i % 3) * 0.55;
      ctx.beginPath();
      ctx.moveTo(tx, ty + 0.2);
      ctx.lineTo(tx, ty - th);
      ctx.stroke();
    }

    // Foreground cliff silhouette edge
    ctx.strokeStyle = 'rgba(255, 96, 64, 0.52)';
    ctx.lineWidth = 0.26;
    ctx.beginPath();
    for (let x = COAST.x0; x <= 27.5; x += 0.5) {
      const y = foregroundBluffY(x);
      if (x === COAST.x0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Night coastal horizon line across the open bay
    ctx.strokeStyle = 'rgba(255, 214, 74, 0.45)';
    ctx.lineWidth = 0.20;
    ctx.beginPath();
    ctx.moveTo(COAST.x0, horizonY);
    ctx.lineTo(COAST.x1, horizonY);
    ctx.stroke();

    // Timber pier stretching out into the bay (warm firework-lit deck + pilings!)
    const px0 = 18.0;
    const px1 = 42.5;
    const py0 = 84.8;
    const py1 = 79.4;
    ctx.strokeStyle = 'rgba(255, 214, 74, 0.78)';
    ctx.lineWidth = 0.34;
    ctx.beginPath();
    ctx.moveTo(px0, py0);
    ctx.lineTo(px1, py1);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 96, 64, 0.60)';
    ctx.lineWidth = 0.22;
    for (let i = 0; i <= 11; i++) {
      const t = i / 11;
      const x = lerp(px0, px1, t);
      const yTop = lerp(py0, py1, t);
      const leg = lerp(4.6, 1.35, t);
      ctx.beginPath();
      ctx.moveTo(x, yTop);
      ctx.lineTo(x, yTop + leg);
      ctx.stroke();
    }
    // Tiny warm lantern glowing at the end of the pier!
    ctx.fillStyle = '#fff3a8';
    ctx.beginPath();
    ctx.arc(px1, py1 - 0.6, 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---- 4. FIREWORK LIGHT LYING ON THE WATER (y = 78.5 .. 103.5 mm) ----
  if (!viewBox || rectsOverlap({ x0: 5, y0: 78, x1: 67, y1: 105 }, viewBox)) {
    const rng = mulberry32(0x77a7e2);
    const columns = [
      { cx: 44.5, spread: 13.5, col1: PALETTE.uvGold, col2: PALETTE.uvCoral, weight: 1.0 },
      { cx: 21.5, spread: 9.5,  col1: PALETTE.uvCoral, col2: PALETTE.uvGold, weight: 0.78 },
      { cx: 55.2, spread: 7.2,  col1: PALETTE.uvGold, col2: PALETTE.uvCyan, weight: 0.66 },
    ];

    for (let row = 0; row < 28; row++) {
      const t = row / 27;
      const y = horizonY + 0.9 + Math.pow(t, 1.24) * 23.5;
      if (viewBox && (y + 1.5 < viewBox.y0 || y - 1.5 > viewBox.y1)) continue;

      const rowAlpha = lerp(0.92, 0.34, t);
      for (let c = 0; c < columns.length; c++) {
        const col = columns[c];
        const segs = 2 + Math.floor(rng() * 3);
        const envW = col.spread * (0.38 + t * 0.92);
        for (let s = 0; s < segs; s++) {
          const off = (rng() - 0.5) * envW * 1.4;
          const segW = (1.1 + t * 3.8) * (0.45 + rng() * 0.75);
          const xStart = clamp(col.cx + off - segW * 0.5, bayX0 + 1, bayX1 - 1);
          const xEnd = clamp(xStart + segW, bayX0 + 1, bayX1 - 1);
          if (xEnd - xStart < 0.35) continue;

          // Keep reflections clear of foreground bluff on the far left
          if (xStart < 27.0 && y < foregroundBluffY(xStart) + 0.5) continue;

          ctx.strokeStyle = (row + s) % 3 === 0 ? col.col2 : col.col1;
          ctx.globalAlpha = alpha * rowAlpha * col.weight * (0.55 + rng() * 0.45);
          ctx.lineWidth = lerp(0.24, 0.42, t);
          ctx.beginPath();
          ctx.moveTo(xStart, y);
          ctx.lineTo(xEnd, y + Math.sin(xStart * 0.5 + row) * 0.12);
          ctx.stroke();
        }
      }

      // Gentle quiet dark-water ripple lines in faint cyan spanning the bay surface
      if (row % 3 === 0) {
        ctx.strokeStyle = 'rgba(52, 255, 218, 0.24)';
        ctx.globalAlpha = alpha * lerp(0.55, 0.22, t);
        ctx.lineWidth = 0.16;
        ctx.beginPath();
        for (let x = bayX0 + 1.5; x <= bayX1 - 1.5; x += 2.2) {
          if (x < 27.0 && y < foregroundBluffY(x) + 0.5) continue;
          const wave = Math.sin(x * 0.34 + row * 0.9) * 0.25;
          if (x === bayX0 + 1.5) ctx.moveTo(x, y + wave);
          else ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = alpha;
  }

  // ---- 5. BEAT 2 — THREE ENGRAVED WHALES UNDER THE SURFACE (y = 95..149 mm, found a second later!) ----
  // Slightly softer, deeper luminous cyan than the blazing fireworks overhead so the eye
  // discovers the fireworks FIRST, follows the light onto the water, and then discovers the whales!
  if (!viewBox || rectsOverlap({ x0: 4, y0: 92, x1: 68, y1: 152 }, viewBox)) {
    // Subtle underwater depth light shafts filtering softly down from the fireworks above
    const shafts = [
      [44.5, 96, 39.5, 134],
      [23.0, 96, 26.0, 128],
      [54.0, 98, 50.0, 126],
    ];
    ctx.strokeStyle = 'rgba(52, 255, 218, 0.16)';
    ctx.lineWidth = 0.22;
    ctx.beginPath();
    for (let i = 0; i < shafts.length; i++) {
      const [x0, y0, x1, y1] = shafts[i];
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
    }
    ctx.stroke();

    // Whale 1 — Grand Mother Humpback gliding right & gently upward beneath the shimmering water
    drawEngravedWhale(ctx, {
      cx: 34.5,
      cy: 114.5,
      length: 44.0,
      angle: -0.17,
      flipX: false,
      alpha: 0.86,
      primary: PALETTE.uvCyan,
      rimTint: 'rgba(255, 214, 74, 0.58)',
      viewBox,
    });

    // Whale 2 — Young Calf swimming closely beside & slightly below her
    drawEngravedWhale(ctx, {
      cx: 48.5,
      cy: 127.8,
      length: 21.5,
      angle: -0.22,
      flipX: false,
      alpha: 0.80,
      primary: PALETTE.uvCyan,
      rimTint: 'rgba(255, 214, 74, 0.44)',
      viewBox,
    });

    // Whale 3 — Deep Whale curving gracefully leftward across the lower bay depths
    drawEngravedWhale(ctx, {
      cx: 27.0,
      cy: 139.8,
      length: 34.5,
      angle: 0.12,
      flipX: true,
      alpha: 0.72,
      primary: PALETTE.uvBioCyan,
      rimTint: 'rgba(255, 96, 64, 0.34)',
      viewBox,
    });
  }

  // Subtle quiet UV "2027" watermark stamp tucked discreetly at very top-center sky border on back
  if (isBack && (!viewBox || viewBox.y0 <= 16)) {
    ctx.fillStyle = 'rgba(255, 214, 74, 0.28)';
    const S = 20;
    ctx.save();
    ctx.scale(1 / S, 1 / S);
    ctx.font = `400 ${(1.6 * S).toFixed(1)}px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2027 · night bay', 36.0 * S, 9.2 * S);
    ctx.restore();
  }

  ctx.restore();
}

function drawFrontUvArt(ctx, opts = {}) {
  drawNightBayUvPicture(ctx, { ...opts, isBack: false });
}

function drawBackUvArt(ctx, opts = {}) {
  drawNightBayUvPicture(ctx, { ...opts, isBack: true });
}

function drawUvFibers(ctx, { mirroredX = false, viewBox = null, alpha = 1, glow = true } = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';

  for (let i = 0; i < UV_FIBERS.length; i++) {
    const f = UV_FIBERS[i];
    const x0 = mirroredX ? NOTE_MM.width - f.x0 : f.x0;
    const x1 = mirroredX ? NOTE_MM.width - f.x1 : f.x1;
    const cx1 = mirroredX ? NOTE_MM.width - f.cx1 : f.cx1;
    const cx2 = mirroredX ? NOTE_MM.width - f.cx2 : f.cx2;
    const box = mirroredX
      ? { x0: NOTE_MM.width - f.box.x1, y0: f.box.y0, x1: NOTE_MM.width - f.box.x0, y1: f.box.y1 }
      : f.box;

    if (viewBox && !rectsOverlap(box, viewBox)) continue;

    ctx.beginPath();
    ctx.moveTo(x0, f.y0);
    ctx.bezierCurveTo(cx1, f.cy1, cx2, f.cy2, x1, f.y1);

    if (glow) {
      ctx.strokeStyle = f.color;
      ctx.globalAlpha = alpha * 0.38;
      ctx.lineWidth = f.widthMm * 3.2;
      ctx.stroke();
    }

    ctx.strokeStyle = f.color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = f.widthMm;
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Cotton Paper Substrate Map (R = cylinder-mold watermark, G = thread, B = rag noise)
// ---------------------------------------------------------------------------

function boxBlurFloat(src, dst, w, h, radius) {
  const tmp = new Float32Array(w * h);
  const inv = 1 / (radius * 2 + 1);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let acc = 0;
    for (let x = -radius; x <= radius; x++) {
      acc += src[row + clamp(x, 0, w - 1)];
    }
    for (let x = 0; x < w; x++) {
      tmp[row + x] = acc * inv;
      acc += src[row + clamp(x + radius + 1, 0, w - 1)] - src[row + clamp(x - radius, 0, w - 1)];
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0;
    for (let y = -radius; y <= radius; y++) {
      acc += tmp[clamp(y, 0, h - 1) * w + x];
    }
    for (let y = 0; y < h; y++) {
      dst[y * w + x] = acc * inv;
      acc += tmp[clamp(y + radius + 1, 0, h - 1) * w + x] - tmp[clamp(y - radius, 0, h - 1) * w + x];
    }
  }
}

function buildWatermarkPatchCanvas(noun) {
  // 160 x 132 buffer closely matching ZONES.watermark (36.72 x 29.64 mm, aspect ~1.24)
  // Pure Red channel: 128 = neutral pulp, <128 thin bright translucent, >128 dense dark pulp
  const pw = 160;
  const ph = 132;
  const base = new Float32Array(pw * ph);
  base.fill(128);

  if (noun && noun.grid) {
    const grid = noun.grid;
    const N = grid.length; // 32
    const cell = 3; // 96 x 96 px square whole Day-14 Noun in upper 76% of watermark pocket
    const ox = Math.floor((pw - N * cell) * 0.5);
    const oy = 4;

    const halo = new Float32Array(pw * ph);
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!grid[r][c]) continue;
        for (let dy = 0; dy < cell; dy++) {
          for (let dx = 0; dx < cell; dx++) {
            halo[(oy + r * cell + dy) * pw + (ox + c * cell + dx)] = 1;
          }
        }
      }
    }
    const haloBlur = new Float32Array(pw * ph);
    boxBlurFloat(halo, haloBlur, pw, ph, 6);
    boxBlurFloat(haloBlur, halo, pw, ph, 5);

    for (let i = 0; i < pw * ph; i++) {
      base[i] -= halo[i] * 40;
    }

    const sharp = new Float32Array(base);
    for (let r = 0; r < N; r++) {
      const row = grid[r];
      for (let c = 0; c < N; c++) {
        const hex = row[c];
        if (!hex) continue;
        const [rr, gg, bb] = hexToRgb(hex);
        const lum = (0.299 * rr + 0.587 * gg + 0.114 * bb) / 255;
        const pulp = lum < 0.28
          ? lerp(222, 194, lum / 0.28)
          : lum > 0.76
            ? lerp(80, 42, (lum - 0.76) / 0.24)
            : lerp(186, 82, (lum - 0.28) / 0.48);

        for (let dy = 0; dy < cell; dy++) {
          const y = oy + r * cell + dy;
          for (let dx = 0; dx < cell; dx++) {
            sharp[y * pw + (ox + c * cell + dx)] = pulp;
          }
        }
      }
    }

    const soft1 = new Float32Array(pw * ph);
    const soft2 = new Float32Array(pw * ph);
    boxBlurFloat(sharp, soft1, pw, ph, 1);
    boxBlurFloat(soft1, soft2, pw, ph, 3);
    for (let i = 0; i < pw * ph; i++) {
      base[i] = soft1[i] * 0.68 + soft2[i] * 0.32;
    }
  }

  const c = createCanvas(pw, ph);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(pw, ph);
  const d = img.data;
  for (let i = 0; i < pw * ph; i++) {
    const v = Math.round(clamp(base[i], 16, 242));
    const idx = i * 4;
    d[idx] = v;
    d[idx + 1] = 0;
    d[idx + 2] = 0;
    d[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  // Translucent electrotype "2027" watermark cleanly underneath the whole Day-14 Noun
  ctx.save();
  ctx.globalAlpha = 0.90;
  trace2027(ctx, pw * 0.5, ph * 0.875, pw * 0.62, ph * 0.165);
  ctx.fillStyle = 'rgb(30, 0, 0)';
  ctx.fill('evenodd');
  ctx.restore();

  return c;
}

function buildCottonNoiseBlueCanvas() {
  // Isotropic portrait multi-octave cotton-rag paper cloudiness + laid-screen texture in B channel
  const nw = 120;
  const nh = 256;
  const rng = mulberry32(0x7027c014);

  const makeGrid = (gw, gh) => {
    const arr = new Float32Array(gw * gh);
    for (let i = 0; i < arr.length; i++) arr[i] = rng();
    return { gw, gh, arr };
  };

  const sampleBilinear = (g, u, v) => {
    const x = u * (g.gw - 1);
    const y = v * (g.gh - 1);
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const x1 = Math.min(x0 + 1, g.gw - 1);
    const y1 = Math.min(y0 + 1, g.gh - 1);
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = g.arr[y0 * g.gw + x0];
    const b = g.arr[y0 * g.gw + x1];
    const c = g.arr[y1 * g.gw + x0];
    const d = g.arr[y1 * g.gw + x1];
    return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
  };

  const g1 = makeGrid(12, 24);
  const g2 = makeGrid(30, 64);
  const g3 = makeGrid(68, 144);

  const c = createCanvas(nw, nh);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(nw, nh);
  const d = img.data;

  for (let y = 0; y < nh; y++) {
    const v = y / (nh - 1);
    const laid = Math.sin(y * 1.48) * 0.045;
    for (let x = 0; x < nw; x++) {
      const u = x / (nw - 1);
      const n =
        sampleBilinear(g1, u, v) * 0.45 +
        sampleBilinear(g2, u, v) * 0.35 +
        sampleBilinear(g3, u, v) * 0.20 +
        laid;
      const bVal = Math.round(clamp(n * 255, 24, 240));
      const idx = (y * nw + x) * 4;
      d[idx] = 0;
      d[idx + 1] = 0;
      d[idx + 2] = bVal;
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function buildSubstrateMap(noun, w, h) {
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // R channel: neutral 128 pulp + cylinder-mold whole Day-14 Noun & 2027 watermark
  const rCanvas = createCanvas(w, h);
  const rCtx = rCanvas.getContext('2d');
  rCtx.fillStyle = 'rgb(128, 0, 0)';
  rCtx.fillRect(0, 0, w, h);
  const wmPatch = buildWatermarkPatchCanvas(noun);
  const wx = ZONES.watermark.u0 * w;
  const wy = ZONES.watermark.v0 * h;
  const ww = (ZONES.watermark.u1 - ZONES.watermark.u0) * w;
  const wh = (ZONES.watermark.v1 - ZONES.watermark.v0) * h;
  rCtx.imageSmoothingEnabled = true;
  rCtx.drawImage(wmPatch, wx, wy, ww, wh);

  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(rCanvas, 0, 0);

  // G channel: full-height embedded security thread at u = ZONES.threadU (0.695)
  const gCanvas = createCanvas(w, h);
  const gCtx = gCanvas.getContext('2d');
  gCtx.fillStyle = '#000000';
  gCtx.fillRect(0, 0, w, h);

  const threadW = Math.max(4, Math.round((THREAD_W_MM / NOTE_MM.width) * w));
  const threadX = Math.round(ZONES.threadU * w - threadW * 0.5);
  gCtx.fillStyle = 'rgb(0, 230, 0)';
  gCtx.fillRect(threadX, 0, threadW, h);

  // Crisp rotated vertical reverse-out lettering punched to G = 25
  gCtx.save();
  gCtx.translate(ZONES.threadU * w, h * 0.5);
  gCtx.rotate(-Math.PI * 0.5);
  const fontSize = Math.max(8, threadW * 0.66);
  gCtx.font = `500 ${fontSize.toFixed(1)}px ${FONT_SANS}`;
  gCtx.textAlign = 'center';
  gCtx.textBaseline = 'middle';
  gCtx.fillStyle = 'rgb(0, 25, 0)';
  const threadText = '2027 · art note · '.repeat(14);
  gCtx.fillText(threadText, 0, 0.5);
  gCtx.restore();

  ctx.drawImage(gCanvas, 0, 0);

  // B channel: multi-frequency organic cotton-rag cloudiness + laid-screen texture
  const bNoise = buildCottonNoiseBlueCanvas();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(bNoise, 0, 0, w, h);

  ctx.globalCompositeOperation = 'source-over';
  return canvas;
}

// ---------------------------------------------------------------------------
// Public API #1: buildNoteTextures
// Accepts { maxDim = 2048, width = null, height = null }
// Long side = height (e.g. 945 x 2048 standard, 1418 x 3072 highres/film)
// ---------------------------------------------------------------------------

export function buildNoteTextures(noun, { maxDim = 2048, width = null, height = null } = {}) {
  const longSide = Math.max(256, Math.round(height || width || maxDim || 2048));
  const h = longSide;
  const w = Math.round(h * NOTE_MM.aspect);
  const uvH = Math.round(h * 0.75);
  const uvW = Math.round(uvH * NOTE_MM.aspect);

  const sx = w / NOTE_MM.width;
  const sy = h / NOTE_MM.height;
  const uvSx = uvW / NOTE_MM.width;
  const uvSy = uvH / NOTE_MM.height;

  // --- Front Albedo ---
  const frontAlbedo = createCanvas(w, h);
  {
    const ctx = frontAlbedo.getContext('2d');
    ctx.save();
    ctx.scale(sx, sy);
    drawFrontPaperFields(ctx);
    drawFrontEngraving(ctx, noun, {
      intaglio: false,
      targetWidthPx: w,
      targetHeightPx: h,
    });
    ctx.restore();
  }

  // --- Front Intaglio (R = height, G = satin varnish, on #000000 black) ---
  const frontIntaglio = createCanvas(w, h);
  {
    const ctx = frontIntaglio.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.scale(sx, sy);
    drawFrontEngraving(ctx, noun, {
      intaglio: true,
      targetWidthPx: w,
      targetHeightPx: h,
    });
    ctx.restore();
  }

  // --- Front Mask (R = OVI 2027, G = Foil strip, B = Register front half) ---
  const frontMask = createCanvas(w, h);
  {
    const ctx = frontMask.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.scale(sx, sy);
    ctx.globalCompositeOperation = 'lighter';

    const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;
    const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height;
    drawEngraved2027(ctx, oviCx, oviCy, 45.4, 18.8, { mode: 'mask' });

    drawFoilStrip(ctx, { mode: 'mask' });

    drawRegisterHalf(
      ctx,
      ZONES.register.u * NOTE_MM.width,
      ZONES.register.v * NOTE_MM.height,
      REGISTER_R_MM,
      'front',
      { mirroredX: false, mode: 'mask' }
    );
    ctx.restore();
  }

  // --- Back Albedo ---
  const backAlbedo = createCanvas(w, h);
  {
    const ctx = backAlbedo.getContext('2d');
    ctx.save();
    ctx.scale(sx, sy);
    drawBackPaperFields(ctx);
    drawBackEngraving(ctx, { intaglio: false });
    ctx.restore();
  }

  // --- Back Intaglio ---
  const backIntaglio = createCanvas(w, h);
  {
    const ctx = backIntaglio.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.scale(sx, sy);
    drawBackEngraving(ctx, { intaglio: true });
    ctx.restore();
  }

  // --- Back Mask (R = subtle metallic 2027 sheen, B = Register back half mirrored local X) ---
  const backMask = createCanvas(w, h);
  {
    const ctx = backMask.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.scale(sx, sy);
    ctx.globalCompositeOperation = 'lighter';

    // Subtle metallic sheen mask on lower back 2027 numeral
    drawEngraved2027(ctx, 36.0, 136.5, 25.0, 9.2, { mode: 'mask' });

    drawRegisterHalf(
      ctx,
      (1 - ZONES.register.u) * NOTE_MM.width,
      ZONES.register.v * NOTE_MM.height,
      REGISTER_R_MM,
      'back',
      { mirroredX: true, mode: 'mask' }
    );
    ctx.restore();
  }

  // --- Front UV Fluorescence ---
  const frontUv = createCanvas(uvW, uvH);
  {
    const ctx = frontUv.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, uvW, uvH);
    ctx.save();
    ctx.scale(uvSx, uvSy);
    drawFrontUvArt(ctx);
    ctx.restore();
  }

  // --- Back UV Fluorescence ---
  const backUv = createCanvas(uvW, uvH);
  {
    const ctx = backUv.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, uvW, uvH);
    ctx.save();
    ctx.scale(uvSx, uvSy);
    drawBackUvArt(ctx);
    ctx.restore();
  }

  // --- Cotton Paper Substrate Map ---
  const substrateMap = buildSubstrateMap(noun, uvW, uvH);

  // --- UV Fluorescent Silk Fibers ---
  const uvFibersMap = createCanvas(uvW, uvH);
  {
    const ctx = uvFibersMap.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, uvW, uvH);
    ctx.save();
    ctx.scale(uvSx, uvSy);
    drawUvFibers(ctx, { mirroredX: false, glow: true });
    ctx.restore();
  }

  return {
    width: w,
    height: h,
    frontAlbedo,
    backAlbedo,
    frontIntaglio,
    backIntaglio,
    frontMask,
    backMask,
    frontUv,
    backUv,
    substrateMap,
    uvFibersMap,
  };
}

// ---------------------------------------------------------------------------
// 20x Cotton-Rag Micro-Fibers & Backlit Transmission Helpers for Loupe / Fallback
// ---------------------------------------------------------------------------

function drawLoupePaperFibers(ctx, viewBox, uvLocal) {
  const cellMm = 2.5;
  const cx0 = Math.floor(viewBox.x0 / cellMm);
  const cx1 = Math.ceil(viewBox.x1 / cellMm);
  const cy0 = Math.floor(viewBox.y0 / cellMm);
  const cy1 = Math.ceil(viewBox.y1 / cellMm);

  ctx.save();
  ctx.lineCap = 'round';

  const yStart = Math.floor(viewBox.y0 / 0.55) * 0.55;
  ctx.strokeStyle = uvLocal > 0.35 ? 'rgba(90, 105, 160, 0.05)' : 'rgba(136, 122, 94, 0.075)';
  ctx.lineWidth = 0.06;
  ctx.beginPath();
  for (let y = yStart; y <= viewBox.y1; y += 0.55) {
    ctx.moveTo(viewBox.x0, y);
    ctx.lineTo(viewBox.x1, y);
  }
  ctx.stroke();

  for (let gy = cy0; gy <= cy1; gy++) {
    for (let gx = cx0; gx <= cx1; gx++) {
      const seed = (((gx * 73856093) ^ (gy * 19349663) ^ 0x2027) >>> 0);
      const rng = mulberry32(seed);
      for (let k = 0; k < 4; k++) {
        const x0 = (gx + rng()) * cellMm;
        const y0 = (gy + rng()) * cellMm;
        const len = 0.55 + rng() * 1.15;
        const ang = rng() * Math.PI * 2;
        const bend = (rng() - 0.5) * len * 0.65;
        const x1 = x0 + Math.cos(ang) * len;
        const y1 = y0 + Math.sin(ang) * len;
        const mx = (x0 + x1) * 0.5 - Math.sin(ang) * bend;
        const my = (y0 + y1) * 0.5 + Math.cos(ang) * bend;

        ctx.strokeStyle =
          k % 2 === 0
            ? uvLocal > 0.35
              ? 'rgba(130, 145, 200, 0.08)'
              : 'rgba(136, 120, 92, 0.14)'
            : uvLocal > 0.35
              ? 'rgba(200, 210, 255, 0.05)'
              : 'rgba(255, 252, 242, 0.28)';
        ctx.lineWidth = 0.025 + rng() * 0.02;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(mx, my, x1, y1);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

let cachedLoupeWmNoun = null;
let cachedLoupeWmCanvas = null;

function getLoupeWatermarkVisual(noun) {
  if (cachedLoupeWmCanvas && cachedLoupeWmNoun === noun) return cachedLoupeWmCanvas;
  const redPatch = buildWatermarkPatchCanvas(noun);
  const w = redPatch.width;
  const h = redPatch.height;
  const srcCtx = redPatch.getContext('2d');
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const out = createCanvas(w, h);
  const oCtx = out.getContext('2d');
  const img = oCtx.createImageData(w, h);
  const dst = img.data;

  for (let i = 0; i < w * h; i++) {
    const pulp = src[i * 4];
    const delta = (128 - pulp) / 128;
    const idx = i * 4;
    if (delta >= 0) {
      dst[idx] = 255;
      dst[idx + 1] = 248;
      dst[idx + 2] = 224;
      dst[idx + 3] = Math.round(clamp(delta * 1.18, 0, 1) * 238);
    } else {
      dst[idx] = 66;
      dst[idx + 1] = 60;
      dst[idx + 2] = 48;
      dst[idx + 3] = Math.round(clamp(-delta * 1.18, 0, 1) * 224);
    }
  }
  oCtx.putImageData(img, 0, 0);
  cachedLoupeWmNoun = noun;
  cachedLoupeWmCanvas = out;
  return out;
}

function drawBacklitSubstrateVector(ctx, noun, side, windowAmt, viewBox = null) {
  if (windowAmt <= 0.02) return;
  const isBack = side === 'back';

  ctx.save();
  ctx.fillStyle = `rgba(255, 247, 224, ${(windowAmt * 0.26).toFixed(3)})`;
  if (viewBox) {
    ctx.fillRect(viewBox.x0, viewBox.y0, viewBox.x1 - viewBox.x0, viewBox.y1 - viewBox.y0);
  } else {
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }

  // 1. Cylinder-mold whole Day-14 Noun + 2027 watermark
  const wx0 = (isBack ? 1 - ZONES.watermark.u1 : ZONES.watermark.u0) * NOTE_MM.width;
  const wx1 = (isBack ? 1 - ZONES.watermark.u0 : ZONES.watermark.u1) * NOTE_MM.width;
  const wy0 = ZONES.watermark.v0 * NOTE_MM.height;
  const wy1 = ZONES.watermark.v1 * NOTE_MM.height;
  if (!viewBox || rectsOverlap({ x0: wx0, y0: wy0, x1: wx1, y1: wy1 }, viewBox)) {
    const wmVis = getLoupeWatermarkVisual(noun);
    ctx.save();
    ctx.globalAlpha = clamp(windowAmt * 0.94, 0, 0.96);
    if (isBack) {
      ctx.translate(wx0 + wx1, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(wmVis, wx0, wy0, wx1 - wx0, wy1 - wy0);
    } else {
      ctx.drawImage(wmVis, wx0, wy0, wx1 - wx0, wy1 - wy0);
    }
    ctx.restore();
  }

  // 2. Full-height embedded security thread with glowing reverse-out lettering
  const threadX = (isBack ? 1 - ZONES.threadU : ZONES.threadU) * NOTE_MM.width;
  const threadW = THREAD_W_MM;
  if (!viewBox || rectsOverlap({ x0: threadX - threadW, y0: 0, x1: threadX + threadW, y1: NOTE_MM.height }, viewBox)) {
    ctx.save();
    ctx.fillStyle = `rgba(24, 30, 38, ${(windowAmt * 0.80).toFixed(3)})`;
    ctx.fillRect(threadX - threadW * 0.5, 0, threadW, NOTE_MM.height);

    ctx.translate(threadX, NOTE_MM.height * 0.5);
    if (isBack) ctx.scale(-1, 1);
    ctx.rotate(-Math.PI * 0.5);
    ctx.font = `500 ${(threadW * 0.64).toFixed(2)}px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = `rgba(255, 250, 228, ${(windowAmt * 0.94).toFixed(3)})`;
    ctx.fillText('2027 · art note · '.repeat(14), 0, 0.04);
    ctx.restore();
  }

  // 3. Opposite side's interlocking see-through register mark transmitted cleanly through paper
  const regX = (isBack ? 1 - ZONES.register.u : ZONES.register.u) * NOTE_MM.width;
  const regY = ZONES.register.v * NOTE_MM.height;
  if (!viewBox || rectsOverlap({ x0: regX - REGISTER_R_MM - 1, y0: regY - REGISTER_R_MM - 1, x1: regX + REGISTER_R_MM + 1, y1: regY + REGISTER_R_MM + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, REGISTER_R_MM, isBack ? 'front' : 'back', {
      mirroredX: isBack,
      mode: 'transmitted',
      alpha: windowAmt * 0.88,
    });
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Public API #2: renderLoupeVector — TRUE 20x LIFE-SIZE VECTOR RENDERER
// Supports optional rotationRad so microprint & engraving stay cleanly upright & readable!
// ---------------------------------------------------------------------------

export function renderLoupeVector(ctx, size, state = {}) {
  const {
    noun = null,
    side = 'front',
    u = 0.5,
    v = 0.5,
    zoom = 20,
    tiltX = 0,
    tiltY = 0,
    lightX = -0.55,
    lightY = -0.75,
    windowAmt = 0,
    uvAmt = 0,
    lampU = u,
    lampV = v,
    rotationRad = 0,
  } = state;

  const isBack = side === 'back';
  const spanMm = (9.5 * 20) / Math.max(1, zoom); // ~9.5 mm visible diameter at 20x
  const halfSpan = spanMm * 0.5;
  const cullHalf = Math.abs(rotationRad) > 1e-4 ? halfSpan * 1.45 : halfSpan;
  const pxPerMm = size / spanMm;
  const centerX = u * NOTE_MM.width;
  const centerY = v * NOTE_MM.height;
  const viewBox = {
    x0: centerX - cullHalf - 0.6,
    y0: centerY - cullHalf - 0.6,
    x1: centerX + cullHalf + 0.6,
    y1: centerY + cullHalf + 0.6,
  };

  const lampX = (lampU != null ? lampU : u) * NOTE_MM.width;
  const lampY = (lampV != null ? lampV : v) * NOTE_MM.height;
  const distLampMm = Math.hypot(centerX - lampX, centerY - lampY);
  const uvLocal = uvAmt * smoothstep(58, 8, distLampMm);

  const baseTransform = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;

  ctx.save();
  ctx.clearRect(0, 0, size, size);

  // Circular lens clip
  const rLens = size * 0.5 - 0.5;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, rLens, 0, Math.PI * 2);
  ctx.clip();

  // Transform canvas pixels directly into exact note millimeters (with optional rotationRad)
  ctx.save();
  ctx.translate(size * 0.5, size * 0.5);
  if (Math.abs(rotationRad) > 1e-4) {
    ctx.rotate(rotationRad);
  }
  ctx.scale(pxPerMm, pxPerMm);
  ctx.translate(-centerX, -centerY);

  // 1. Paper fields + UV twilight darkening
  if (isBack) {
    drawBackPaperFields(ctx, { uvDarken: uvLocal });
  } else {
    drawFrontPaperFields(ctx, { uvDarken: uvLocal });
  }

  // 2. Visible 20x cotton-rag micro-fibers & laid screen lines
  drawLoupePaperFibers(ctx, viewBox, uvLocal);

  // 3. Live backlit watermark, security thread & opposite register half
  if (windowAmt > 0.02) {
    drawBacklitSubstrateVector(ctx, noun, side, windowAmt, viewBox);
  }

  // 4. Shared mathematical vector engraving with 3-pass raised-ink intaglio lighting
  const lMag = Math.hypot(lightX, lightY);
  const lx = lMag > 1e-4 ? lightX / lMag : -0.55;
  const ly = lMag > 1e-4 ? lightY / lMag : -0.75;

  if (isBack) {
    ctx.save();
    ctx.translate(-lx * 0.042, -ly * 0.042);
    ctx.globalAlpha = 0.22;
    drawBackEngraving(ctx, { intaglio: false, loupe: false, lightX: lx, lightY: ly, viewBox });
    ctx.restore();

    drawBackEngraving(ctx, {
      intaglio: false,
      loupe: true,
      lightX: lx,
      lightY: ly,
      viewBox,
    });

    ctx.save();
    ctx.translate(lx * 0.024, ly * 0.024);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.14;
    drawBackEngraving(ctx, { intaglio: true, loupe: false, lightX: lx, lightY: ly, viewBox });
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(-lx * 0.042, -ly * 0.042);
    ctx.globalAlpha = 0.18;
    drawBorderBraid(ctx, { intaglio: false, viewBox });
    drawCobaltBandLatheWork(ctx, { intaglio: false, viewBox });
    drawNounPortraitFrame(ctx, { intaglio: false, viewBox });
    ctx.restore();

    drawFrontEngraving(ctx, noun, {
      intaglio: false,
      loupe: true,
      tiltX,
      tiltY,
      lightX: lx,
      lightY: ly,
      viewBox,
      loupeTransform: { centerX, centerY, pxPerMm, size, lightX: lx, lightY: ly, baseTransform, rotationRad },
    });

    ctx.save();
    ctx.translate(lx * 0.024, ly * 0.024);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.14;
    drawBorderBraid(ctx, { intaglio: true, viewBox });
    drawCobaltBandLatheWork(ctx, { intaglio: true, viewBox });
    drawNounPortraitFrame(ctx, { intaglio: true, viewBox });
    ctx.restore();
  }

  // 5. Full bright live UV fluorescence artwork + glowing silk fibers
  if (uvLocal > 0.03) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (isBack) {
      drawBackUvArt(ctx, { viewBox, alpha: uvLocal * 0.98 });
    } else {
      drawFrontUvArt(ctx, { viewBox, alpha: uvLocal * 0.98 });
    }
    drawUvFibers(ctx, { mirroredX: isBack, viewBox, alpha: uvLocal, glow: true });
    ctx.restore();
  }

  ctx.restore();

  // 6. Optical loupe glass vignette, highlight crescent & brass 1 mm measurement scale ticks
  const vig = ctx.createRadialGradient(
    size * 0.5, size * 0.5, rLens * 0.76,
    size * 0.5, size * 0.5, rLens
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.84, 'rgba(12, 18, 28, 0.06)');
  vig.addColorStop(1, 'rgba(8, 12, 20, 0.26)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

  const sheen = ctx.createLinearGradient(0, 0, size * 0.65, size * 0.65);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  sheen.addColorStop(0.28, 'rgba(255, 255, 255, 0.05)');
  sheen.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, rLens - 2, Math.PI * 0.95, Math.PI * 1.65);
  ctx.arc(size * 0.5 + size * 0.08, size * 0.5 + size * 0.12, rLens * 0.92, Math.PI * 1.60, Math.PI * 0.98, true);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(176, 148, 92, 0.58)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let mm = -3; mm <= 3; mm++) {
    const offset = mm * pxPerMm;
    const len = mm === 0 ? 7 : 4;
    const bx = size * 0.5 + offset;
    const dx = bx - size * 0.5;
    if (Math.abs(dx) < rLens - 10) {
      const by = size * 0.5 + Math.sqrt(Math.max(0, rLens * rLens - dx * dx)) - 2;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by - len);
    }
    const lyTick = size * 0.5 + offset;
    const dy = lyTick - size * 0.5;
    if (Math.abs(dy) < rLens - 10) {
      const lxTick = size * 0.5 - Math.sqrt(Math.max(0, rLens * rLens - dy * dy)) + 2;
      ctx.moveTo(lxTick, lyTick);
      ctx.lineTo(lxTick + len, lyTick);
    }
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(164, 138, 88, 0.48)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, rLens - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Public API #3: renderStillFallback — High-Craft 60 FPS 2D Specimen (No-WebGL2 Fallback)
// Accepts either renderStillFallback(canvas, noun, state, textures) OR
// renderStillFallback({ canvas, noun, state, textures }).
// ---------------------------------------------------------------------------

let cachedFallbackNoun = null;
let cachedFallbackTextures = null;
let cachedUvScratch = null;

function getFallbackTextures(noun, providedTextures) {
  if (providedTextures && providedTextures.frontAlbedo && providedTextures.backAlbedo) {
    return providedTextures;
  }
  if (cachedFallbackTextures && cachedFallbackNoun === noun) {
    return cachedFallbackTextures;
  }
  cachedFallbackNoun = noun;
  cachedFallbackTextures = buildNoteTextures(noun, { maxDim: 1536 });
  return cachedFallbackTextures;
}

function getUvScratchCanvas(w, h) {
  if (!cachedUvScratch) {
    cachedUvScratch = createCanvas(w, h);
  } else if (cachedUvScratch.width !== w || cachedUvScratch.height !== h) {
    cachedUvScratch.width = w;
    cachedUvScratch.height = h;
  }
  return cachedUvScratch;
}

export function renderStillFallback(canvasOrOpts, nounArg, stateArg = {}, texturesArg = null) {
  let canvas = canvasOrOpts;
  let noun = nounArg;
  let state = stateArg;
  let textures = texturesArg;

  if (canvasOrOpts && typeof canvasOrOpts === 'object' && canvasOrOpts.canvas && !canvasOrOpts.getContext) {
    canvas = canvasOrOpts.canvas;
    noun = canvasOrOpts.noun;
    state = canvasOrOpts.state || {};
    textures = canvasOrOpts.textures || null;
  } else if (!textures && state && state.textures) {
    textures = state.textures;
  }

  if (!canvas || !canvas.getContext) return;

  const {
    side = null,
    flipAngle = 0,
    windowAmt = 0,
    uvAmt = 0,
    tiltX = 0,
    tiltY = 0,
    lightX = -0.45,
    lightY = -0.65,
    lampU = ZONES.uvCenter.u,
    lampV = ZONES.uvCenter.v,
    rotationRad = null,
  } = state || {};

  const w = canvas.width || 1280;
  const h = canvas.height || 800;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  const ctx = canvas.getContext('2d');
  const tex = getFallbackTextures(noun, textures);
  const isBack = side ? side === 'back' : Math.cos(flipAngle) < 0;

  // Uniform aspect-preserving layout: rotate tall 72x156 note sideways (-90 deg) on landscape viewports
  const isLandscape = w > h;
  const rot = rotationRad !== null && rotationRad !== undefined
    ? rotationRad
    : (isLandscape ? -Math.PI * 0.5 : 0);

  const availW = w * 0.84;
  const availH = h * 0.78;
  const absCos = Math.abs(Math.cos(rot));
  const absSin = Math.abs(Math.sin(rot));

  // Compute uniform scale so rotated note bounding box fits cleanly inside availW x availH with zero distortion
  const boundWPerMm = NOTE_MM.width * absCos + NOTE_MM.height * absSin;
  const boundHPerMm = NOTE_MM.width * absSin + NOTE_MM.height * absCos;
  const mmScale = Math.min(availW / boundWPerMm, availH / boundHPerMm);
  const noteW = NOTE_MM.width * mmScale;
  const noteH = NOTE_MM.height * mmScale;
  const cx = w * 0.5 + tiltY * Math.min(w, h) * 0.015;
  const cy = h * 0.5 + tiltX * Math.min(w, h) * 0.015;

  // Map lamp (lampU, lampV) in note space -> screen space for backdrop UV torch pool
  const localLampX = (lampU - 0.5) * noteW;
  const localLampY = (lampV - 0.5) * noteH;
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const lampScreenX = cx + localLampX * cosR - localLampY * sinR;
  const lampScreenY = cy + localLampX * sinR + localLampY * cosR;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // ---- 1. Conservator's Desk / Warm North Window / Deep Twilight UV Backdrop ----
  // Base: dark midnight-blue conservator's desk blotter
  const deskGrad = ctx.createRadialGradient(w * 0.36, h * 0.34, Math.min(w, h) * 0.06, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  deskGrad.addColorStop(0.0, '#182840');
  deskGrad.addColorStop(0.55, '#101b2c');
  deskGrad.addColorStop(1.0, '#09101c');
  ctx.fillStyle = deskGrad;
  ctx.fillRect(0, 0, w, h);

  // Smooth blend toward warm overcast-gold north window glow when holding up to the window
  if (windowAmt > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(windowAmt, 0, 1);
    const winGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.05, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    winGrad.addColorStop(0.0, '#faf6ec');
    winGrad.addColorStop(0.60, '#efeae0');
    winGrad.addColorStop(1.0, '#ddd7c9');
    ctx.fillStyle = winGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft window mullions behind the note
    ctx.fillStyle = 'rgba(130, 124, 114, 0.14)';
    ctx.fillRect(w * 0.5 - w * 0.018, 0, w * 0.036, h);
    ctx.fillRect(0, h * 0.36 - h * 0.018, w, h * 0.036);
    ctx.restore();
  }

  // Smooth blend toward deep twilight study + circular 365nm violet UV torch pool
  if (uvAmt > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(uvAmt, 0, 1);
    const uvBg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.80);
    uvBg.addColorStop(0.0, '#121426');
    uvBg.addColorStop(1.0, '#070811');
    ctx.fillStyle = uvBg;
    ctx.fillRect(0, 0, w, h);

    const torchR = Math.max(noteW, noteH) * 0.58;
    const pool = ctx.createRadialGradient(lampScreenX, lampScreenY, torchR * 0.04, lampScreenX, lampScreenY, torchR);
    pool.addColorStop(0.0, 'rgba(98, 62, 214, 0.44)');
    pool.addColorStop(0.55, 'rgba(54, 34, 138, 0.20)');
    pool.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // ---- 2. Soft Grounded Drop Shadow & Aspect-Preserved Note Composite ----
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);

  // Soft drop shadow beneath the banknote (softens gently when held up to window)
  const shadowAlpha = (1 - windowAmt * 0.65) * (0.48 - uvAmt * 0.12);
  if (shadowAlpha > 0.02) {
    ctx.save();
    ctx.shadowColor = `rgba(3, 6, 14, ${clamp(shadowAlpha, 0, 0.6).toFixed(3)})`;
    ctx.shadowBlur = Math.max(18, Math.min(w, h) * 0.045);
    ctx.shadowOffsetX = -tiltY * 14 + 4;
    ctx.shadowOffsetY = -tiltX * 14 + 10;
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(-noteW * 0.5, -noteH * 0.5, noteW, noteH);
    ctx.restore();
  }

  // Clip strictly to the exact crisp cut-sheet banknote rectangle
  ctx.beginPath();
  ctx.rect(-noteW * 0.5, -noteH * 0.5, noteW, noteH);
  ctx.clip();

  // Composite high-res pre-rendered front or back albedo with zero distortion
  const albedoCanvas = isBack ? tex.backAlbedo : tex.frontAlbedo;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(albedoCanvas, -noteW * 0.5, -noteH * 0.5, noteW, noteH);

  // Live tilt OVI emerald-to-cobalt shift & iridescent foil shimmer on front
  if (!isBack && (Math.abs(tiltX) > 0.02 || Math.abs(tiltY) > 0.02)) {
    ctx.save();
    ctx.translate(-noteW * 0.5, -noteH * 0.5);
    ctx.scale(mmScale, mmScale);
    const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;
    const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height;
    drawEngraved2027(ctx, oviCx, oviCy, 45.4, 18.8, {
      mode: 'albedo',
      fill: computeOviColor(tiltX, tiltY),
      outline: '#0a3348',
      hatchStep: 0.36,
    });
    drawFoilStrip(ctx, { mode: 'loupe', tiltX, tiltY });
    ctx.restore();
  }

  // Live backlit window transmission (whole Day-14 Noun watermark, security thread & opposite register mark)
  if (windowAmt > 0.02) {
    ctx.save();
    ctx.translate(-noteW * 0.5, -noteH * 0.5);
    ctx.scale(mmScale, mmScale);
    drawBacklitSubstrateVector(ctx, noun, isBack ? 'back' : 'front', windowAmt, null);
    ctx.restore();
  }

  // ---- 3. Directional Raking Sheen (Clamped vector length >= 0.15 so gradient NEVER collapses!) ----
  {
    const rawLen = Math.hypot(lightX, lightY);
    const dirX = rawLen >= 0.15 ? lightX / rawLen : (rawLen > 1e-4 ? (lightX / rawLen) : -0.52);
    const dirY = rawLen >= 0.15 ? lightY / rawLen : (rawLen > 1e-4 ? (lightY / rawLen) : -0.78);
    const span = Math.max(0.45, Math.min(0.85, Math.max(rawLen, 0.45)));
    const gx0 = dirX * noteW * span;
    const gy0 = dirY * noteH * span;
    const sheenGrad = ctx.createLinearGradient(gx0, gy0, -gx0, -gy0);
    sheenGrad.addColorStop(0.0, 'rgba(255, 252, 240, 0.10)');
    sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.0)');
    sheenGrad.addColorStop(1.0, 'rgba(10, 16, 28, 0.10)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(-noteW * 0.5, -noteH * 0.5, noteW, noteH);
  }

  // ---- 4. UV Lamp Mode: Darken ENTIRE Note Uniformly FIRST, Then Composite Radial-Masked UV + Fibers ----
  if (uvAmt > 0.02) {
    // Step A: Uniform twilight darkening across the whole sheet BEFORE UV fluorescence
    ctx.fillStyle = `rgba(9, 12, 26, ${(clamp(uvAmt, 0, 1) * 0.84).toFixed(3)})`;
    ctx.fillRect(-noteW * 0.5, -noteH * 0.5, noteW, noteH);

    // Step B: Soft 365nm violet torch illumination pool around (lampU, lampV) in note space
    const lxNote = (lampU - 0.5) * noteW;
    const lyNote = (lampV - 0.5) * noteH;
    const coneR = noteH * 0.44;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const uvPool = ctx.createRadialGradient(lxNote, lyNote, coneR * 0.05, lxNote, lyNote, coneR);
    uvPool.addColorStop(0.0, `rgba(96, 66, 224, ${(uvAmt * 0.30).toFixed(3)})`);
    uvPool.addColorStop(0.55, `rgba(52, 34, 152, ${(uvAmt * 0.14).toFixed(3)})`);
    uvPool.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = uvPool;
    ctx.fillRect(-noteW * 0.5, -noteH * 0.5, noteW, noteH);

    // Step C: Mask pre-rendered frontUv/backUv + uvFibersMap by a soft radial gradient around (lampU, lampV)
    const uvCanvas = isBack ? tex.backUv : tex.frontUv;
    const fibersCanvas = tex.uvFibersMap;
    if (uvCanvas && fibersCanvas) {
      const sw = uvCanvas.width;
      const sh = uvCanvas.height;
      const scratch = getUvScratchCanvas(sw, sh);
      const sCtx = scratch.getContext('2d');
      sCtx.save();
      sCtx.setTransform(1, 0, 0, 1, 0, 0);
      sCtx.globalCompositeOperation = 'source-over';
      sCtx.clearRect(0, 0, sw, sh);

      // Draw UV artwork + silk fibers (mirror fibers horizontally when viewing back face)
      sCtx.drawImage(uvCanvas, 0, 0, sw, sh);
      sCtx.globalCompositeOperation = 'lighter';
      if (isBack) {
        sCtx.save();
        sCtx.translate(sw, 0);
        sCtx.scale(-1, 1);
        sCtx.drawImage(fibersCanvas, 0, 0, sw, sh);
        sCtx.restore();
      } else {
        sCtx.drawImage(fibersCanvas, 0, 0, sw, sh);
      }

      // Soft circular radial mask centered at (lampU, lampV)
      sCtx.globalCompositeOperation = 'destination-in';
      const mlX = lampU * sw;
      const mlY = lampV * sh;
      const mlR = sh * 0.44;
      const maskGrad = sCtx.createRadialGradient(mlX, mlY, mlR * 0.12, mlX, mlY, mlR);
      maskGrad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
      maskGrad.addColorStop(0.62, 'rgba(255, 255, 255, 0.84)');
      maskGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      sCtx.fillStyle = maskGrad;
      sCtx.fillRect(0, 0, sw, sh);
      sCtx.restore();

      ctx.globalAlpha = clamp(uvAmt * 0.98, 0, 1);
      ctx.drawImage(scratch, -noteW * 0.5, -noteH * 0.5, noteW, noteH);
    }
    ctx.restore();
  }

  // Crisp subtle paper cut-edge hairline
  ctx.strokeStyle = 'rgba(255, 250, 238, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(-noteW * 0.5 + 0.5, -noteH * 0.5 + 0.5, noteW - 1, noteH - 1);

  ctx.restore(); // exit note transform
  ctx.restore();
}
