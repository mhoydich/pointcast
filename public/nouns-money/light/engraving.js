// Master banknote engraving & procedural graphics engine for "Hold it up to the light"
// 2027 Nouns Money family — quiet European architectural fields, fine mathematical guilloché,
// whole nearest-neighbor Office Noun on the front, steel-plate Pacific coast on the back.
// Zero dependencies. Pure ES module.

export const NOTE_MM = { width: 156, height: 72, aspect: 156 / 72 };
export const NOUN_DAY = 28;
export const MICROPRINT_TEXT =
  'thank you for looking this closely. may the rest of your day be an easy one.';

export const ZONES = {
  watermark: { u0: 0.055, u1: 0.275, v0: 0.125, v1: 0.625 },
  ovi: { u0: 0.055, u1: 0.278, v0: 0.705, v1: 0.915 },
  foil: { u0: 0.772, u1: 0.884, v0: 0.058, v1: 0.942 },
  noun: { u0: 0.355, u1: 0.605, v0: 0.135, v1: 0.675 },
  register: { u: 0.310, v: 0.178, r: 0.044 },
  threadU: 0.655,
  microprint: { u0: 0.292, u1: 0.742, v: 0.816, bandH: 0.016 },
  uvCenter: { u: 0.50, v: 0.45 },
};

// Quiet European palette — warm cotton rag, calm Baltic sage, alabaster, Adriatic pine & cedar
const PALETTE = {
  paper: '#f4efe2',
  paperWarm: '#f0e9d8',
  fieldSage: '#dde6df',
  fieldAlabaster: '#f6f1e6',
  fieldOchre: '#e9decb',
  fieldMist: '#e3ebea',
  fieldSand: '#f3ede0',
  inkPrimary: '#1c3840',      // Deep Adriatic slate-pine
  inkSecondary: '#a65e3e',    // Warm coastal cedar-terracotta
  inkSlate: '#426872',        // Muted sea-slate
  inkBronze: '#756744',       // Antique olive-bronze
  inkFaint: '#96a39e',        // Quiet structural hairline
  oviEmerald: '#156f58',      // Botanical emerald base for OVI 2027
  registerFront: '#b55d3b',   // Warm terracotta front register half
  registerBack: '#1d5563',    // Deep Adriatic teal back register half
  foilBase: '#e4dfd3',        // Pale silver-champagne foil base
  uvGold: '#ffc44d',          // Nocturnal UV amber-gold
  uvCyan: '#48f5cf',          // Nocturnal UV seafoam-cyan
  uvSoftGold: '#ffd980',
  fiberColors: ['#ff5e6c', '#3ef2d0', '#ffe45e'],
};

const FONT_SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';
const FONT_SANS = '"Helvetica Neue", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Consolas, monospace';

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

function intaglioColor(height01, varnish01 = height01 * 0.82) {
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
// Deterministic UV Security Fibers (shared between uvFibersMap & 20x loupe)
// ---------------------------------------------------------------------------

const UV_FIBERS = (() => {
  const rng = mulberry32(0x20270028);
  const fibers = [];
  const count = 95;
  for (let i = 0; i < count; i++) {
    const x0 = 5 + rng() * (NOTE_MM.width - 10);
    const y0 = 4.5 + rng() * (NOTE_MM.height - 9);
    const len = 2.5 + rng() * 3.5; // 2.5 - 6.0 mm
    const angle = rng() * Math.PI * 2;
    const bend = (rng() - 0.5) * len * 0.72;
    const bend2 = (rng() - 0.5) * len * 0.45;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const nx = -dy;
    const ny = dx;
    const x1 = x0 + dx * len;
    const y1 = y0 + dy * len;
    const cx1 = x0 + dx * len * 0.35 + nx * bend;
    const cy1 = y0 + dy * len * 0.35 + ny * bend;
    const cx2 = x0 + dx * len * 0.72 + nx * bend2;
    const cy2 = y0 + dy * len * 0.72 + ny * bend2;
    const color = PALETTE.fiberColors[i % PALETTE.fiberColors.length];
    const widthMm = 0.055 + rng() * 0.032;
    const pad = 0.6;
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
    // Taut architectural super-oval with optical stroke modulation (evenodd counter)
    const cx = 0.5;
    const cy = 0.5;
    const rx = 0.46;
    const ry = 0.485;
    const k = 0.60;
    ctx.moveTo(px(cx), py(cy - ry));
    ctx.bezierCurveTo(px(cx + rx * k), py(cy - ry), px(cx + rx), py(cy - ry * k), px(cx + rx), py(cy));
    ctx.bezierCurveTo(px(cx + rx), py(cy + ry * k), px(cx + rx * k), py(cy + ry), px(cx), py(cy + ry));
    ctx.bezierCurveTo(px(cx - rx * k), py(cy + ry), px(cx - rx), py(cy + ry * k), px(cx - rx), py(cy));
    ctx.bezierCurveTo(px(cx - rx), py(cy - ry * k), px(cx - rx * k), py(cy - ry), px(cx), py(cy - ry));
    ctx.closePath();

    // Inner counter (counter-clockwise for nonzero & evenodd compatibility)
    const irx = 0.225;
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
    ctx.moveTo(px(0.08), py(0.32));
    ctx.bezierCurveTo(px(0.09), py(0.11), px(0.27), py(0.015), px(0.51), py(0.015));
    ctx.bezierCurveTo(px(0.76), py(0.015), px(0.92), py(0.125), px(0.92), py(0.305));
    ctx.bezierCurveTo(px(0.92), py(0.45), px(0.82), py(0.55), px(0.58), py(0.69));
    ctx.bezierCurveTo(px(0.45), py(0.765), px(0.39), py(0.79), px(0.35), py(0.81));
    ctx.lineTo(px(0.93), py(0.81));
    ctx.lineTo(px(0.93), py(0.98));
    ctx.lineTo(px(0.06), py(0.98));
    ctx.lineTo(px(0.06), py(0.855));
    ctx.bezierCurveTo(px(0.06), py(0.76), px(0.16), py(0.68), px(0.43), py(0.53));
    ctx.bezierCurveTo(px(0.62), py(0.425), px(0.69), py(0.375), px(0.69), py(0.295));
    ctx.bezierCurveTo(px(0.69), py(0.215), px(0.62), py(0.175), px(0.50), py(0.175));
    ctx.bezierCurveTo(px(0.37), py(0.175), px(0.295), py(0.23), px(0.285), py(0.34));
    ctx.lineTo(px(0.08), py(0.32));
    ctx.closePath();
    return;
  }

  if (ch === '7') {
    ctx.moveTo(px(0.06), py(0.025));
    ctx.lineTo(px(0.94), py(0.025));
    ctx.lineTo(px(0.94), py(0.17));
    ctx.bezierCurveTo(px(0.75), py(0.38), px(0.57), py(0.66), px(0.47), py(0.98));
    ctx.lineTo(px(0.22), py(0.98));
    ctx.bezierCurveTo(px(0.33), py(0.67), px(0.49), py(0.41), px(0.68), py(0.195));
    ctx.lineTo(px(0.06), py(0.195));
    ctx.closePath();
  }
}

function trace2027(ctx, cx, cy, totalW, h) {
  const digits = ['2', '0', '2', '7'];
  const gapRatio = 0.14;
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
  // Smooth optical shift from botanical emerald (#156f58) -> deep marine teal -> cobalt sapphire (#1d4ca6)
  const shift = clamp(0.18 + tiltX * 0.58 + Math.abs(tiltY) * 0.42, 0, 1);
  if (shift < 0.5) {
    return mixRgb([21, 111, 88], [14, 108, 126], shift * 2);
  }
  return mixRgb([14, 108, 126], [30, 76, 166], (shift - 0.5) * 2);
}

function drawEngraved2027(ctx, cx, cy, totalW, h, opts = {}) {
  const {
    mode = 'albedo', // 'albedo' | 'intaglio' | 'mask' | 'uv' | 'loupe'
    fill = PALETTE.oviEmerald,
    outline = '#0f4a3c',
    hatchColor = 'rgba(255, 252, 240, 0.24)',
    hatchDark = 'rgba(10, 32, 34, 0.22)',
    hatchStep = 0.28,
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
    // High-relief body + carved fine interior grooves + crisp raised edge
    ctx.save();
    trace2027(ctx, cx, cy, totalW, h);
    ctx.fillStyle = intaglioColor(0.86, 0.94);
    ctx.fill('evenodd');
    ctx.clip('evenodd');
    ctx.strokeStyle = intaglioColor(0.99, 1.0);
    ctx.lineWidth = Math.max(0.08, hatchStep * 0.34);
    const x0 = cx - totalW * 0.55;
    const y0 = cy - h * 0.55;
    const span = totalW + h;
    ctx.beginPath();
    for (let d = -h; d < span; d += hatchStep) {
      ctx.moveTo(x0 + d, y0);
      ctx.lineTo(x0 + d - h * 0.55, y0 + h * 1.12);
    }
    ctx.stroke();
    ctx.restore();

    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = intaglioColor(0.98, 0.96);
    ctx.lineWidth = Math.max(0.14, h * 0.018);
    ctx.stroke();
    return;
  }

  if (mode === 'uv') {
    ctx.save();
    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(0.16, h * 0.032);
    ctx.stroke();
    ctx.clip('evenodd');
    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(0.09, hatchStep * 0.28);
    const x0 = cx - totalW * 0.55;
    const y0 = cy - h * 0.55;
    const span = totalW + h;
    ctx.beginPath();
    for (let d = -h; d < span; d += hatchStep * 1.35) {
      ctx.moveTo(x0 + d, y0);
      ctx.lineTo(x0 + d - h * 0.5, y0 + h * 1.12);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 'albedo' or 'loupe'
  const isLoupe = mode === 'loupe';
  if (isLoupe) {
    // Tactile cast micro-shadow beneath raised OVI ink
    ctx.save();
    ctx.translate(-lightX * 0.09, -lightY * 0.09);
    trace2027(ctx, cx, cy, totalW, h);
    ctx.fillStyle = 'rgba(12, 22, 24, 0.24)';
    ctx.fill('evenodd');
    ctx.restore();
  }

  ctx.save();
  trace2027(ctx, cx, cy, totalW, h);
  ctx.fillStyle = fill;
  ctx.fill('evenodd');
  ctx.clip('evenodd');

  // Fine engraved parallel burin lines inside the numeral body
  const step = isLoupe ? 0.16 : hatchStep;
  const x0 = cx - totalW * 0.55;
  const y0 = cy - h * 0.55;
  const span = totalW + h;

  ctx.beginPath();
  for (let d = -h; d < span; d += step) {
    ctx.moveTo(x0 + d, y0);
    ctx.lineTo(x0 + d - h * 0.55, y0 + h * 1.12);
  }
  ctx.strokeStyle = hatchColor;
  ctx.lineWidth = step * 0.30;
  ctx.stroke();

  // Secondary subtle counter-ridge shadow line
  ctx.beginPath();
  for (let d = -h + step * 0.45; d < span; d += step) {
    ctx.moveTo(x0 + d, y0);
    ctx.lineTo(x0 + d - h * 0.55, y0 + h * 1.12);
  }
  ctx.strokeStyle = hatchDark;
  ctx.lineWidth = step * 0.22;
  ctx.stroke();

  // Subtle metallic satin sheen band when tilted in loupe
  if (isLoupe) {
    const grad = ctx.createLinearGradient(
      cx - totalW * 0.5,
      cy - h * 0.5,
      cx + totalW * 0.5,
      cy + h * 0.5
    );
    grad.addColorStop(0, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.55, 'rgba(180,255,245,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0.08)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - totalW * 0.6, cy - h * 0.6, totalW * 1.2, h * 1.2);
  }
  ctx.restore();

  // Crisp outer burin outline
  trace2027(ctx, cx, cy, totalW, h);
  ctx.strokeStyle = outline;
  ctx.lineWidth = Math.max(0.11, h * 0.015);
  ctx.stroke();

  if (isLoupe) {
    ctx.save();
    ctx.translate(lightX * 0.04, lightY * 0.04);
    trace2027(ctx, cx, cy, totalW, h);
    ctx.strokeStyle = 'rgba(255, 252, 238, 0.30)';
    ctx.lineWidth = 0.06;
    ctx.stroke();
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Mathematical Guilloché, Lathe-Work & Architectural Borders
// ---------------------------------------------------------------------------

function drawBorderBraid(ctx, { intaglio = false, color = PALETTE.inkPrimary, accent = PALETTE.inkSlate, viewBox = null } = {}) {
  const x0 = 4.6;
  const x1 = NOTE_MM.width - 4.6;
  const y0 = 4.6;
  const y1 = NOTE_MM.height - 4.6;

  // Outer & inner crisp guard hairlines
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'miter';
  ctx.strokeStyle = intaglio ? intaglioColor(0.74, 0.68) : color;
  ctx.lineWidth = 0.18;
  ctx.strokeRect(x0 - 0.95, y0 - 0.95, (x1 - x0) + 1.9, (y1 - y0) + 1.9);

  ctx.strokeStyle = intaglio ? intaglioColor(0.52, 0.48) : accent;
  ctx.lineWidth = 0.11;
  ctx.strokeRect(x0 + 0.95, y0 + 0.95, (x1 - x0) - 1.9, (y1 - y0) - 1.9);

  // 3 interwoven sinusoidal strands along a straight segment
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
    const stepMm = viewBox ? 0.14 : 0.36;

    // Clip loop range to visible viewBox if magnifying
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
        ? intaglioColor(strand === 0 ? 0.68 : 0.54, 0.58)
        : strand === 0
          ? color
          : strand === 1
            ? accent
            : PALETTE.inkBronze;
      ctx.lineWidth = strand === 0 ? 0.115 : 0.088;
      ctx.stroke();
    }
  };

  const cInset = 5.6;
  drawStrandSegment(x0 + cInset, y0, x1 - cInset, y0, 0.42, 0.56);
  drawStrandSegment(x0 + cInset, y1, x1 - cInset, y1, 0.42, 0.56);
  drawStrandSegment(x0, y0 + cInset, x0, y1 - cInset, 0.42, 0.56);
  drawStrandSegment(x1, y0 + cInset, x1, y1 - cInset, 0.42, 0.56);

  // Corner tabs with fine diagonal anti-counterfeit ruling tint
  const corners = [
    [x0 - 0.95, y0 - 0.95],
    [x1 + 0.95 - 6.2, y0 - 0.95],
    [x0 - 0.95, y1 + 0.95 - 6.2],
    [x1 + 0.95 - 6.2, y1 + 0.95 - 6.2],
  ];
  for (let i = 0; i < corners.length; i++) {
    const [cx0, cy0] = corners[i];
    const sz = 6.2;
    if (viewBox && !rectsOverlap({ x0: cx0, y0: cy0, x1: cx0 + sz, y1: cy0 + sz }, viewBox)) continue;

    ctx.save();
    ctx.beginPath();
    ctx.rect(cx0, cy0, sz, sz);
    ctx.clip();

    ctx.beginPath();
    const step = 0.42;
    for (let d = -sz; d <= sz * 2; d += step) {
      ctx.moveTo(cx0 + d, cy0);
      ctx.lineTo(cx0 + d - sz, cy0 + sz);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.32, 0.30) : 'rgba(66, 104, 114, 0.28)';
    ctx.lineWidth = 0.075;
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = intaglio ? intaglioColor(0.70, 0.65) : color;
    ctx.lineWidth = 0.14;
    ctx.strokeRect(cx0, cy0, sz, sz);

    // Small crisp geometric diamond inside each corner tab
    const mcx = cx0 + sz * 0.5;
    const mcy = cy0 + sz * 0.5;
    ctx.beginPath();
    ctx.moveTo(mcx, mcy - 1.65);
    ctx.lineTo(mcx + 1.65, mcy);
    ctx.lineTo(mcx, mcy + 1.65);
    ctx.lineTo(mcx - 1.65, mcy);
    ctx.closePath();
    ctx.strokeStyle = intaglio ? intaglioColor(0.75, 0.72) : accent;
    ctx.lineWidth = 0.13;
    ctx.stroke();
  }
}

function drawLatheBand(ctx, x0, x1, cy, amp, { threads = 7, intaglio = false, color = PALETTE.inkSlate, alpha = 0.44, viewBox = null } = {}) {
  const box = { x0: x0 - 1, y0: cy - amp - 0.5, x1: x1 + 1, y1: cy + amp + 0.5 };
  if (viewBox && !rectsOverlap(box, viewBox)) return;

  const xs = viewBox ? clamp(viewBox.x0 - 0.8, x0, x1) : x0;
  const xe = viewBox ? clamp(viewBox.x1 + 0.8, x0, x1) : x1;
  if (xe <= xs) return;

  const step = viewBox ? 0.16 : 0.42;
  ctx.save();
  if (!intaglio) ctx.globalAlpha = alpha;
  ctx.strokeStyle = intaglio ? intaglioColor(0.42, 0.38) : color;
  ctx.lineWidth = 0.082;

  for (let t = 0; t < threads; t++) {
    const phi = (t / threads) * Math.PI * 2;
    ctx.beginPath();
    let first = true;
    for (let x = xs; x <= xe + step * 0.5; x += step) {
      const xc = x > xe ? xe : x;
      const u = (xc - x0) / (x1 - x0);
      const env = Math.sin(u * Math.PI);
      const wave =
        Math.sin(xc * 0.72 + phi) * 0.62 +
        Math.sin(xc * 1.95 - phi * 1.5) * 0.38;
      const y = cy + wave * amp * (0.35 + 0.65 * env);
      if (first) {
        ctx.moveTo(xc, y);
        first = false;
      } else {
        ctx.lineTo(xc, y);
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawGuillocheRosette(ctx, cx, cy, outerR, {
  intaglio = false,
  layers = [
    { lobes: 18, rInner: 0.72, dRatio: 0.25, color: PALETTE.inkSlate, alpha: 0.36, lw: 0.085, phase: 0 },
    { lobes: 24, rInner: 0.82, dRatio: 0.16, color: PALETTE.inkBronze, alpha: 0.30, lw: 0.075, phase: 0.14 },
    { lobes: 12, rInner: 0.62, dRatio: 0.20, color: PALETTE.inkPrimary, alpha: 0.22, lw: 0.075, phase: 0.28 },
  ],
  clearHole = null, // optional { type: 'rect', x, y, w, h } or { type: 'circle', r }
  viewBox = null,
} = {}) {
  const box = { x0: cx - outerR - 1, y0: cy - outerR - 1, x1: cx + outerR + 1, y1: cy + outerR + 1 };
  if (viewBox && !rectsOverlap(box, viewBox)) return;

  ctx.save();
  if (clearHole) {
    // Even-odd clip outside the inner clear hole so Noun or numeral stays 100% uncluttered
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
    ctx.strokeStyle = intaglio ? intaglioColor(0.36 + i * 0.06, 0.34) : L.color;
    ctx.lineWidth = L.lw;
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Whole Real Office Noun (Flat, Square, Nearest-Neighbor, Uncropped, Uncovered)
// ---------------------------------------------------------------------------

function getNounFrameGeom() {
  const cx = (ZONES.noun.u0 + ZONES.noun.u1) * 0.5 * NOTE_MM.width;  // 74.88 mm
  const cy = (ZONES.noun.v0 + ZONES.noun.v1) * 0.5 * NOTE_MM.height; // 29.16 mm
  const nounMm = 31.68; // ~32 mm square -> 0.99 mm per pixel, leaves 2.8 mm quiet margin inside frame
  const frameMm = 37.2;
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
  if (viewBox && !rectsOverlap({ x0: cx - half - 2, y0: cy - half - 2, x1: cx + half + 2, y1: cy + half + 2 }, viewBox)) {
    return;
  }

  // Calm Baltic sea-mist portrait field behind the whole Office Noun (never obscures pixels, gives crisp contrast)
  if (!intaglio) {
    drawOctagonalFrame(ctx, cx, cy, frameMm - 1.35, 2.2);
    ctx.fillStyle = '#dde5e2';
    ctx.fill();
  }

  // Outer understated double-hairline chamfered European portrait frame
  drawOctagonalFrame(ctx, cx, cy, frameMm, 2.6);
  ctx.strokeStyle = intaglio ? intaglioColor(0.68, 0.64) : PALETTE.inkPrimary;
  ctx.lineWidth = 0.22;
  ctx.stroke();

  drawOctagonalFrame(ctx, cx, cy, frameMm - 1.35, 2.2);
  ctx.strokeStyle = intaglio ? intaglioColor(0.48, 0.45) : PALETTE.inkSlate;
  ctx.lineWidth = 0.11;
  ctx.stroke();

  // Tiny engraved corner registration ticks outside the frame
  const tickR = half + 0.9;
  const tickLen = 1.1;
  ctx.strokeStyle = intaglio ? intaglioColor(0.60, 0.55) : PALETTE.inkBronze;
  ctx.lineWidth = 0.14;
  ctx.beginPath();
  // Top, bottom, left, right mid-ticks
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
  loupeTransform = null, // { centerX, centerY, pxPerMm, size, lightX, lightY }
} = {}) {
  if (!noun || !noun.grid) return;
  const grid = noun.grid;
  const N = grid.length; // 32
  const { cx, cy, nounMm } = getNounFrameGeom();

  if (loupeTransform) {
    // Direct nearest-neighbor square drawing in 20x loupe
    const { centerX, centerY, pxPerMm, size, lightX = -0.55, lightY = -0.75, baseTransform = null } = loupeTransform;
    const x0Mm = cx - nounMm * 0.5;
    const y0Mm = cy - nounMm * 0.5;
    const cellMm = nounMm / N;

    const halfSpan = (size * 0.5) / pxPerMm;
    if (
      x0Mm + nounMm < centerX - halfSpan ||
      x0Mm > centerX + halfSpan ||
      y0Mm + nounMm < centerY - halfSpan ||
      y0Mm > centerY + halfSpan
    ) {
      return;
    }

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

    // Subtle silkscreen relief shadow under non-null pixel cells
    const shX = Math.round(-lightX * Math.max(1, cellPx * 0.04));
    const shY = Math.round(-lightY * Math.max(1, cellPx * 0.04));
    ctx.fillStyle = 'rgba(20, 26, 28, 0.14)';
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

    // Crisp flat square nearest-neighbor Noun pixels (run-length merged per row for zero seams)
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

  // Texture / fallback pass: exact whole-number integer pixel cell scaling!
  const scaleX = targetWidthPx / NOTE_MM.width;
  const scaleY = targetHeightPx / NOTE_MM.height;
  const cellPx = Math.max(1, Math.floor((nounMm * scaleX) / N));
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
        if (intaglio) {
          // Flat matte lithographic ink presence so crisp square Noun pixels never sparkle obliquely
          ctx.fillStyle = intaglioColor(0.14, 0.06);
        } else {
          ctx.fillStyle = col;
        }
        ctx.fillRect(startX + c * cellPx, startY + r * cellPx, (end - c) * cellPx, cellPx);
      }
      c = end;
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// See-Through Register Mark (Sun-over-Waves Compass — Interlocking Halves)
// Front half at (ZONES.register.u, ZONES.register.v)
// Back half at (1 - ZONES.register.u, ZONES.register.v) with local X mirrored (-1, 1)
// so when viewed in transmitted light (u_back = 1 - u_front) both halves snap into ONE emblem!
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
  else if (mode === 'intaglio') ink = intaglioColor(0.68, 0.62);

  ctx.globalAlpha = alpha;
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const R = rVisualMm;
  const sunR = R * 0.34;
  const outerRingR = R * 0.88;

  // 1. Outer diamond border segments (upper-left on front, lower-right on back)
  ctx.lineWidth = Math.max(0.16, R * 0.048);
  ctx.beginPath();
  if (isFront) {
    // Top-left & upper-right-top segments + left apex
    ctx.moveTo(0, -R);
    ctx.lineTo(-R, 0);
    ctx.lineTo(-R * 0.56, R * 0.44);
    ctx.moveTo(0, -R);
    ctx.lineTo(R * 0.44, -R * 0.56);
  } else {
    // Bottom-right & lower-left-bottom segments + right apex
    ctx.moveTo(R * 0.44, -R * 0.56);
    ctx.lineTo(R, 0);
    ctx.lineTo(0, R);
    ctx.lineTo(-R * 0.56, R * 0.44);
  }
  ctx.stroke();

  // 2. Interlocking circular compass ring (alternating 45-degree arcs)
  ctx.lineWidth = Math.max(0.12, R * 0.036);
  for (let i = 0; i < 8; i++) {
    if ((i % 2 === 0) !== isFront) continue;
    const a0 = (i * Math.PI) / 4 + 0.05;
    const a1 = ((i + 1) * Math.PI) / 4 - 0.05;
    ctx.beginPath();
    ctx.arc(0, 0, outerRingR * 0.78, a0, a1);
    ctx.stroke();
  }

  // 3. Alternating 8 compass rays (front = 0,2,4,6; back = 1,3,5,7)
  for (let i = 0; i < 8; i++) {
    if ((i % 2 === 0) !== isFront) continue;
    const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
    const r0 = sunR * 1.18;
    const r1 = (i % 2 === 0 ? R * 0.80 : R * 0.72);
    const halfW = 0.11;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
    ctx.lineTo(Math.cos(ang - halfW) * r0, Math.sin(ang - halfW) * r0);
    ctx.lineTo(Math.cos(ang + halfW) * r0, Math.sin(ang + halfW) * r0);
    ctx.closePath();
    ctx.fill();
  }

  // 4. Central sun disk split into upper sun arc (front) & lower sun arc (back)
  ctx.beginPath();
  if (isFront) {
    ctx.arc(0, -R * 0.04, sunR, Math.PI, 0, false);
    ctx.closePath();
  } else {
    ctx.arc(0, -R * 0.04, sunR, 0, Math.PI, false);
    ctx.closePath();
  }
  ctx.fill();

  // 5. Ocean swell arcs below the sun (left-hand swells on front, right-hand swells on back)
  ctx.lineWidth = Math.max(0.14, R * 0.042);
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
// Foil Strip Silhouette & Holographic Sunrise-Over-Hills Micro-Grooves (Front)
// ---------------------------------------------------------------------------

function traceFoilPath(ctx) {
  const x0 = ZONES.foil.u0 * NOTE_MM.width;  // 120.43 mm
  const x1 = ZONES.foil.u1 * NOTE_MM.width;  // 137.90 mm
  const y0 = ZONES.foil.v0 * NOTE_MM.height; // 4.18 mm
  const y1 = ZONES.foil.v1 * NOTE_MM.height; // 67.82 mm
  const teeth = 16;
  const dy = (y1 - y0) / teeth;
  const notch = 0.68;

  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y0);

  // Right scalloped/notched edge
  for (let i = 0; i < teeth; i++) {
    const ya = y0 + i * dy;
    const ym = ya + dy * 0.5;
    const yb = ya + dy;
    ctx.quadraticCurveTo(x1 - notch, ym, x1, yb);
  }
  ctx.lineTo(x0, y1);

  // Left scalloped/notched edge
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
  const w = x1 - x0;

  if (viewBox && !rectsOverlap({ x0: x0 - 1, y0: y0 - 1, x1: x1 + 1, y1: y1 + 1 }, viewBox)) return;

  if (mode === 'mask') {
    traceFoilPath(ctx);
    ctx.fillStyle = '#00ff00';
    ctx.fill();
    return;
  }

  if (mode === 'intaglio') {
    // Crisp hot-stamped guilloché edge teeth + sunrise diffraction micro-rings
    traceFoilPath(ctx);
    ctx.strokeStyle = intaglioColor(0.72, 0.92);
    ctx.lineWidth = 0.22;
    ctx.stroke();

    ctx.save();
    traceFoilPath(ctx);
    ctx.clip();
    // Subtle embossed sunrise medallions down the foil ribbon
    const centersY = [17, 36, 55];
    for (let i = 0; i < centersY.length; i++) {
      const cy = centersY[i];
      ctx.strokeStyle = intaglioColor(0.46, 0.85);
      ctx.lineWidth = 0.10;
      for (let r = 1.6; r <= 6.4; r += 1.2) {
        ctx.beginPath();
        ctx.arc(cx, cy + 1.2, r, Math.PI, 0);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(x0 + 1.5, cy + 1.4);
      ctx.quadraticCurveTo(cx - 2.6, cy - 0.6, cx + 0.5, cy + 1.4);
      ctx.quadraticCurveTo(cx + 3.8, cy + 0.0, x1 - 1.5, cy + 1.4);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // 'albedo' or 'loupe'
  const isLoupe = mode === 'loupe';
  ctx.save();
  traceFoilPath(ctx);

  if (isLoupe) {
    // Live iridescent sunrise-over-hills holographic shimmer driven by tiltX, tiltY
    const shift = clamp(0.5 + tiltX * 0.45 + tiltY * 0.25, 0.05, 0.95);
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, '#d8d2c6');
    grad.addColorStop(clamp(shift - 0.28, 0.02, 0.94), '#e8c49a');
    grad.addColorStop(clamp(shift - 0.08, 0.04, 0.96), '#f8e6b8');
    grad.addColorStop(clamp(shift + 0.12, 0.06, 0.98), '#9cd7d6');
    grad.addColorStop(clamp(shift + 0.30, 0.08, 0.99), '#c2b9df');
    grad.addColorStop(1, '#d7d1c5');
    ctx.fillStyle = grad;
  } else {
    // Subtle pale metallic base tint on frontAlbedo (shader adds holographic iridescence via mask.G)
    const grad = ctx.createLinearGradient(x0, y0, x1, y0);
    grad.addColorStop(0, '#ddd7ca');
    grad.addColorStop(0.35, '#ede8dc');
    grad.addColorStop(0.65, '#e2ddd0');
    grad.addColorStop(1, '#d6d0c3');
    ctx.fillStyle = grad;
  }
  ctx.fill();

  ctx.clip();

  // Holographic diffraction micro-grooves + sunrise-over-hills etched ribbons
  if (isLoupe) {
    const ys = clamp(viewBox ? viewBox.y0 - 0.5 : y0, y0, y1);
    const ye = clamp(viewBox ? viewBox.y1 + 0.5 : y1, y0, y1);
    ctx.lineWidth = 0.055;
    for (let y = Math.floor(ys / 0.18) * 0.18; y <= ye; y += 0.18) {
      const hue = ((y * 14 + tiltX * 140 + tiltY * 90) % 360 + 360) % 360;
      ctx.strokeStyle = `hsla(${hue.toFixed(0)}, 55%, 72%, 0.34)`;
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y + Math.sin(y * 0.4) * 0.25);
      ctx.stroke();
    }
  }

  // Three repeated sunrise-over-coastal-hills holographic motifs along the vertical ribbon
  const centersY = [17, 36, 55];
  for (let i = 0; i < centersY.length; i++) {
    const cy = centersY[i];
    if (viewBox && (cy + 9 < viewBox.y0 || cy - 9 > viewBox.y1)) continue;

    // Fine concentric sunrise arcs
    ctx.strokeStyle = isLoupe ? 'rgba(255, 246, 212, 0.72)' : 'rgba(130, 122, 104, 0.30)';
    ctx.lineWidth = isLoupe ? 0.08 : 0.11;
    for (let r = 1.5; r <= 6.3; r += 0.95) {
      ctx.beginPath();
      ctx.arc(cx, cy + 1.2, r, Math.PI, 0);
      ctx.stroke();
    }

    // Coastal hills silhouette line
    ctx.strokeStyle = isLoupe ? 'rgba(42, 74, 84, 0.58)' : 'rgba(92, 102, 98, 0.36)';
    ctx.lineWidth = isLoupe ? 0.12 : 0.14;
    ctx.beginPath();
    ctx.moveTo(x0 + 1.2, cy + 1.4);
    ctx.quadraticCurveTo(cx - 2.8, cy - 1.1, cx + 0.4, cy + 1.4);
    ctx.quadraticCurveTo(cx + 3.8, cy - 0.4, x1 - 1.2, cy + 1.4);
    ctx.stroke();

    // Subtle 2027 micro-stamp inside each foil repeat
    ctx.fillStyle = isLoupe ? 'rgba(38, 66, 74, 0.65)' : 'rgba(96, 102, 96, 0.36)';
    ctx.font = `500 1.65px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2027', cx, cy + 4.3);
  }

  // Fine vertical foil security borders
  ctx.strokeStyle = isLoupe ? 'rgba(255,255,255,0.45)' : 'rgba(128, 120, 104, 0.34)';
  ctx.lineWidth = 0.10;
  ctx.beginPath();
  ctx.moveTo(x0 + 1.35, y0);
  ctx.lineTo(x0 + 1.35, y1);
  ctx.moveTo(x1 - 1.35, y0);
  ctx.lineTo(x1 - 1.35, y1);
  ctx.stroke();
  ctx.restore();

  // Crisp outer edge stroke
  traceFoilPath(ctx);
  ctx.strokeStyle = isLoupe ? 'rgba(96, 88, 72, 0.55)' : 'rgba(130, 122, 106, 0.45)';
  ctx.lineWidth = 0.14;
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Microprint Line (Front — ZONES.microprint)
// At 1x: crisp double-hairline frame with fine micro-tick ink line.
// At 20x: razor-sharp engraved lettering spelling MICROPRINT_TEXT with guilloché rails!
// ---------------------------------------------------------------------------

function drawMicroprintBand(ctx, { mode = 'albedo', lightX = -0.55, lightY = -0.75, viewBox = null } = {}) {
  const x0 = ZONES.microprint.u0 * NOTE_MM.width;  // 45.55 mm
  const x1 = ZONES.microprint.u1 * NOTE_MM.width;  // 115.75 mm
  const cy = ZONES.microprint.v * NOTE_MM.height;  // 58.75 mm
  const halfH = ZONES.microprint.bandH * NOTE_MM.height * 0.5; // 0.576 mm

  if (viewBox && !rectsOverlap({ x0: x0 - 1, y0: cy - 1.4, x1: x1 + 1, y1: cy + 1.4 }, viewBox)) {
    return;
  }

  const isIntaglio = mode === 'intaglio';
  const isLoupe = mode === 'loupe';

  // Crisp double-hairline guard rails above and below
  ctx.strokeStyle = isIntaglio ? intaglioColor(0.54, 0.50) : PALETTE.inkPrimary;
  ctx.lineWidth = isLoupe ? 0.055 : 0.095;
  ctx.beginPath();
  ctx.moveTo(x0, cy - halfH);
  ctx.lineTo(x1, cy - halfH);
  ctx.moveTo(x0, cy + halfH);
  ctx.lineTo(x1, cy + halfH);
  ctx.stroke();

  if (isLoupe) {
    // Delicate sinusoidal security micro-waves outside the guard rails (visible at 20x!)
    const xs = clamp(viewBox.x0 - 0.5, x0, x1);
    const xe = clamp(viewBox.x1 + 0.5, x0, x1);
    ctx.strokeStyle = 'rgba(66, 104, 114, 0.52)';
    ctx.lineWidth = 0.036;
    for (const dir of [-1, 1]) {
      const ry = cy + dir * (halfH + 0.16);
      ctx.beginPath();
      for (let x = xs; x <= xe; x += 0.05) {
        const y = ry + Math.sin(x * 11.5) * 0.065;
        if (x === xs) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Razor-sharp engraved MICROPRINT_TEXT repeated cleanly along the band!
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, cy - halfH, x1 - x0, halfH * 2);
    ctx.clip();

    const phrase = `${MICROPRINT_TEXT}   ·   `;
    ctx.font = `500 0.54px ${FONT_SERIF}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const phraseW = ctx.measureText(phrase).width || 22.0;

    // Find start repeat visible in viewBox
    const startIdx = Math.max(0, Math.floor((viewBox.x0 - x0 - 1) / phraseW));
    const endIdx = Math.ceil((x1 - x0) / phraseW);

    for (let i = startIdx; i <= endIdx; i++) {
      const tx = x0 + 0.6 + i * phraseW;
      if (tx > viewBox.x1 + 1 || tx + phraseW < viewBox.x0 - 1) continue;

      // Raised-ink micro-shadow
      ctx.fillStyle = 'rgba(12, 22, 24, 0.22)';
      ctx.fillText(phrase, tx - lightX * 0.025, cy + 0.02 - lightY * 0.025);

      // Crisp Adriatic slate-pine engraved lettering
      ctx.fillStyle = PALETTE.inkPrimary;
      ctx.fillText(phrase, tx, cy + 0.02);

      // Subtle raking-light ridge glint
      ctx.fillStyle = 'rgba(255, 250, 236, 0.20)';
      ctx.fillText(phrase, tx + lightX * 0.014, cy + 0.02 + lightY * 0.014);
    }
    ctx.restore();
    return;
  }

  // At 1x texture resolution: fine micro-tick engraved texture representing the hidden text line
  ctx.save();
  ctx.strokeStyle = isIntaglio ? intaglioColor(0.62, 0.56) : PALETTE.inkPrimary;
  ctx.lineWidth = 0.26;
  ctx.setLineDash([0.28, 0.16, 0.44, 0.14, 0.22, 0.18, 0.36, 0.15]);
  ctx.beginPath();
  ctx.moveTo(x0 + 0.5, cy);
  ctx.lineTo(x1 - 0.5, cy);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Front Artwork Assembly (shared between buildNoteTextures & renderLoupeVector)
// ---------------------------------------------------------------------------

function drawFrontPaperFields(ctx, { uvDarken = 0 } = {}) {
  // Base warm cotton rag paper
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

  // Calm Baltic celadon-sage architectural field on the left (watermark + OVI zone)
  ctx.fillStyle = PALETTE.fieldSage;
  ctx.fillRect(5.6, 5.6, 37.9, NOTE_MM.height - 11.2);

  // Calm alabaster-sand center field
  ctx.fillStyle = PALETTE.fieldAlabaster;
  ctx.fillRect(43.5, 5.6, 76.9, NOTE_MM.height - 11.2);

  // Quiet pale ochre-stone side trim on the far right (u > 0.89)
  ctx.fillStyle = PALETTE.fieldOchre;
  ctx.fillRect(138.84, 5.6, 12.56, NOTE_MM.height - 11.2);

  // Hairline architectural field dividers
  ctx.strokeStyle = 'rgba(66, 104, 114, 0.34)';
  ctx.lineWidth = 0.12;
  ctx.beginPath();
  ctx.moveTo(43.5, 5.6);
  ctx.lineTo(43.5, NOTE_MM.height - 5.6);
  ctx.moveTo(138.84, 5.6);
  ctx.lineTo(138.84, NOTE_MM.height - 5.6);
  ctx.stroke();

  if (uvDarken > 0.01) {
    ctx.fillStyle = `rgba(14, 18, 34, ${(uvDarken * 0.72).toFixed(3)})`;
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }
}

function drawFrontTypography(ctx, { intaglio = false, loupe = false, lightX = -0.55, lightY = -0.75, viewBox = null } = {}) {
  const drawText = (text, x, y, font, color, align = 'left', relief = 0.72) => {
    if (viewBox && (y + 5 < viewBox.y0 || y - 5 > viewBox.y1)) return;
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (intaglio) {
      ctx.fillStyle = intaglioColor(relief, relief * 0.9);
      ctx.fillText(text, x, y);
      return;
    }
    if (loupe) {
      ctx.fillStyle = 'rgba(12, 22, 24, 0.22)';
      ctx.fillText(text, x - lightX * 0.045, y - lightY * 0.045);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    if (loupe) {
      ctx.fillStyle = 'rgba(255, 250, 236, 0.20)';
      ctx.fillText(text, x + lightX * 0.022, y + lightY * 0.022);
    }
  };

  // Top bar: quiet refined lowercase European lettering (clear of corner diamond box)
  drawText('nouns money', 12.6, 8.7, `500 2.50px ${FONT_SERIF}`, PALETTE.inkPrimary, 'left', 0.74);
  drawText('series 2027', 115.6, 8.7, `400 2.05px ${FONT_SANS}`, PALETTE.inkSlate, 'right', 0.56);

  // Subtle quiet caption beneath the watermark zone
  drawText('hold to light', 25.8, 47.4, `italic 1.65px ${FONT_SERIF}`, 'rgba(66, 104, 114, 0.72)', 'center', 0.32);

  // Clear lower band: "art note, no cash value" — crisp, calm, unmistakably readable!
  drawText('art note, no cash value', 75.0, 53.5, `500 2.95px ${FONT_SERIF}`, PALETTE.inkPrimary, 'center', 0.80);

  // Small refined 2027 in upper-right ochre margin (clear of corner box)
  drawEngraved2027(ctx, 143.6, 13.8, 7.6, 3.2, {
    mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
    fill: PALETTE.inkPrimary,
    outline: PALETTE.inkPrimary,
    hatchColor: 'rgba(255, 250, 236, 0.22)',
    hatchDark: 'rgba(15, 28, 32, 0.18)',
    hatchStep: 0.22,
    lightX,
    lightY,
  });

  // Vertical serial number NM27 · 0028 · 2027 down the right architectural margin
  if (!viewBox || (viewBox.x1 >= 140 && viewBox.x0 <= 151)) {
    ctx.save();
    ctx.translate(145.4, 38.5);
    ctx.rotate(-Math.PI * 0.5);
    ctx.font = `500 2.15px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const serial = 'NM27 · 0028 · 2027';
    if (intaglio) {
      ctx.fillStyle = intaglioColor(0.68, 0.65);
      ctx.fillText(serial, 0, 0);
    } else {
      if (loupe) {
        ctx.fillStyle = 'rgba(12, 22, 24, 0.20)';
        ctx.fillText(serial, -lightX * 0.035, -lightY * 0.035);
      }
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.fillText(serial, 0, 0);
    }
    ctx.restore();
  }

  // Quiet European tactile edge bars along the far right margin (subtle intaglio feature)
  if (!viewBox || viewBox.x1 >= 148) {
    ctx.strokeStyle = intaglio ? intaglioColor(0.92, 0.86) : 'rgba(28, 56, 64, 0.45)';
    ctx.lineWidth = 0.28;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ty = 55.2 + i * 1.45;
      ctx.moveTo(148.6, ty);
      ctx.lineTo(150.6, ty);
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

  // 1. Braided architectural border & corner ruling tabs
  drawBorderBraid(ctx, { intaglio, viewBox });

  // 2. Top & bottom horizontal lathe-work guilloché bands
  drawLatheBand(ctx, 45.0, 118.2, 6.75, 0.95, { threads: 6, intaglio, color: PALETTE.inkSlate, alpha: 0.36, viewBox });
  drawLatheBand(ctx, 45.0, 118.2, 63.6, 1.35, { threads: 8, intaglio, color: PALETTE.inkSlate, alpha: 0.44, viewBox });
  drawLatheBand(ctx, 8.0, 41.2, 6.75, 0.72, { threads: 5, intaglio, color: PALETTE.inkBronze, alpha: 0.34, viewBox });

  // 3. Delicate hypotrochoid spirograph rosette behind the Noun frame (strictly outside portrait well!)
  const wellHalf = frameMm * 0.5 - 0.3;
  drawGuillocheRosette(ctx, cx, cy, 24.4, {
    intaglio,
    clearHole: { type: 'rect', x: cx - wellHalf, y: cy - wellHalf, w: wellHalf * 2, h: wellHalf * 2 },
    viewBox,
  });

  // 4. Portrait double-hairline chamfered frame + whole nearest-neighbor Office Noun
  drawNounPortraitFrame(ctx, { intaglio, viewBox });
  drawNounWholeNearest(ctx, noun, {
    targetWidthPx,
    targetHeightPx,
    intaglio,
    loupeTransform,
  });

  // 5. See-through register mark — Front interlocking half (warm terracotta)
  const regX = ZONES.register.u * NOTE_MM.width;
  const regY = ZONES.register.v * NOTE_MM.height;
  const regR = 4.65;
  if (!viewBox || rectsOverlap({ x0: regX - regR - 1, y0: regY - regR - 1, x1: regX + regR + 1, y1: regY + regR + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, regR, 'front', {
      mirroredX: false,
      mode: intaglio ? 'intaglio' : 'albedo',
    });
  }

  // 6. Bold engraved European OVI "2027" in ZONES.ovi
  const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;  // 25.97 mm
  const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height; // 58.32 mm
  const oviW = 30.2;
  const oviH = 11.4;
  if (!viewBox || rectsOverlap({ x0: oviCx - 17, y0: oviCy - 8, x1: oviCx + 17, y1: oviCy + 8 }, viewBox)) {
    const oviFill = loupe ? computeOviColor(tiltX, tiltY) : PALETTE.oviEmerald;
    drawEngraved2027(ctx, oviCx, oviCy, oviW, oviH, {
      mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
      fill: oviFill,
      outline: loupe ? '#0d3e4a' : '#0f4c3d',
      hatchStep: 0.30,
      lightX,
      lightY,
    });
  }

  // 7. Scalloped holographic foil strip (ZONES.foil)
  drawFoilStrip(ctx, {
    mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
    tiltX,
    tiltY,
    viewBox,
  });

  // 8. Microprint band (ZONES.microprint)
  drawMicroprintBand(ctx, {
    mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
    lightX,
    lightY,
    viewBox,
  });

  // 9. Clear typography & right-margin architectural details
  drawFrontTypography(ctx, { intaglio, loupe, lightX, lightY, viewBox });
}

// ---------------------------------------------------------------------------
// Back Artwork — Pure Steel-Plate Coastal Line Engraving (ZERO Noun / ZERO Noggles!)
// ---------------------------------------------------------------------------

// Analytical headland profile functions so coastal shading, pier & UV beacon share exact geometry
function distantCapeY(x) {
  if (x < 36 || x > 74) return 33.8;
  const u = (x - 36) / 38;
  return 33.8 - Math.sin(u * Math.PI) * 5.2 - Math.sin(u * Math.PI * 2.5) * 0.85;
}

function midgroundHeadlandY(x) {
  if (x > 55) return 35.6;
  const t = clamp((x - 8.5) / 46.5, 0, 1);
  const ridge = 20.6 + t * t * 14.8;
  const undul = Math.sin(x * 0.24) * 1.15 + Math.cos(x * 0.58) * 0.45;
  return Math.min(35.6, ridge + undul * (1 - t * 0.6));
}

function foregroundBluffY(x) {
  if (x > 34) return 44.0;
  const t = clamp((x - 8.5) / 25.5, 0, 1);
  const slope = 25.4 + Math.pow(t, 1.55) * 18.2;
  const crag = Math.sin(x * 0.42 + 0.8) * 0.9 + Math.sin(x * 1.05) * 0.35;
  return Math.min(44.0, slope + crag * (1 - t * 0.5));
}

function drawBackPaperFields(ctx, { uvDarken = 0 } = {}) {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

  // Pale coastal mist sky field behind panoramic engraving (left-to-center)
  const skyGrad = ctx.createLinearGradient(0, 9.2, 0, 35.0);
  skyGrad.addColorStop(0, PALETTE.fieldMist);
  skyGrad.addColorStop(0.75, '#edf1ec');
  skyGrad.addColorStop(1, '#f4efe2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(8.5, 9.8, 92.3, 24.4);

  // Subtle pale coastal bay tint beneath horizon
  const seaGrad = ctx.createLinearGradient(0, 33.8, 0, 56.0);
  seaGrad.addColorStop(0, '#eef1eb');
  seaGrad.addColorStop(1, '#e7ece8');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(8.5, 33.8, 92.3, 22.2);

  // Calm right-hand sand-linen architectural field (u > 0.73 -> x > 113.8 mm)
  ctx.fillStyle = PALETTE.fieldSand;
  ctx.fillRect(113.8, 5.6, 36.6, NOTE_MM.height - 11.2);

  // Subtle architectural hairline divider (cleanly right of back register mark)
  ctx.strokeStyle = 'rgba(66, 104, 114, 0.32)';
  ctx.lineWidth = 0.12;
  ctx.beginPath();
  ctx.moveTo(113.8, 5.6);
  ctx.lineTo(113.8, NOTE_MM.height - 5.6);
  ctx.stroke();

  if (uvDarken > 0.01) {
    ctx.fillStyle = `rgba(14, 18, 34, ${(uvDarken * 0.74).toFixed(3)})`;
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }
}

function drawCoastalEngraving(ctx, { intaglio = false, loupe = false, viewBox = null } = {}) {
  const vx0 = 8.5;
  const vx1 = 100.8;
  const vy0 = 9.8;
  const vy1 = 56.0;
  const horizonY = 33.8;
  const sunX = 74.5;
  const sunY = 31.6;

  if (viewBox && !rectsOverlap({ x0: vx0 - 1, y0: vy0 - 1, x1: vx1 + 1, y1: vy1 + 1 }, viewBox)) {
    return;
  }

  ctx.save();
  // Clip coastal engraving cleanly to its architectural panoramic frame
  ctx.beginPath();
  ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  ctx.clip();

  // ---- 1. Low Horizon Sun & Concentric Lathe-Work Sky Rings ----
  if (!viewBox || viewBox.y0 <= horizonY + 1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(vx0, vy0, vx1 - vx0, horizonY - vy0);
    ctx.clip();

    // Sun disc outline
    ctx.beginPath();
    ctx.arc(sunX, sunY, 3.15, 0, Math.PI * 2);
    ctx.strokeStyle = intaglio ? intaglioColor(0.56, 0.52) : PALETTE.inkSecondary;
    ctx.lineWidth = 0.16;
    ctx.stroke();

    // Concentric fine circular lathe-work light rings radiating through the mist sky
    ctx.strokeStyle = intaglio ? intaglioColor(0.24, 0.22) : 'rgba(66, 104, 114, 0.26)';
    ctx.lineWidth = 0.072;
    for (let r = 4.6; r <= 42; r += 1.55) {
      ctx.beginPath();
      ctx.arc(sunX, sunY, r, Math.PI * 1.03, Math.PI * 1.97);
      ctx.stroke();
    }

    // Engraved cumulus marine cloud bands (horizontal fine burin strokes)
    const clouds = [
      { cx: 46, cy: 14.5, rx: 14.5, ry: 2.3 },
      { cx: 88, cy: 17.8, rx: 12.0, ry: 2.0 },
      { cx: 61, cy: 23.2, rx: 10.5, ry: 1.5 },
    ];
    ctx.strokeStyle = intaglio ? intaglioColor(0.30, 0.26) : 'rgba(66, 104, 114, 0.34)';
    ctx.lineWidth = 0.082;
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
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

    // 3 small graceful seabirds in flight
    const birds = [
      [62.5, 19.6, 1.35],
      [67.8, 17.8, 1.05],
      [71.6, 21.2, 0.92],
    ];
    ctx.strokeStyle = intaglio ? intaglioColor(0.64, 0.60) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.16;
    ctx.lineCap = 'round';
    for (let i = 0; i < birds.length; i++) {
      const [bx, by, bs] = birds[i];
      ctx.beginPath();
      ctx.moveTo(bx - bs * 1.3, by + bs * 0.25);
      ctx.quadraticCurveTo(bx - bs * 0.55, by - bs * 0.55, bx, by);
      ctx.quadraticCurveTo(bx + bs * 0.55, by - bs * 0.55, bx + bs * 1.3, by + bs * 0.25);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- 2. Distant Cape (pale sea-slate contour hachures) ----
  if (!viewBox || (viewBox.x0 <= 75 && viewBox.x1 >= 35 && viewBox.y0 <= 36 && viewBox.y1 >= 27)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(36, horizonY);
    for (let x = 36; x <= 74; x += 0.6) ctx.lineTo(x, distantCapeY(x));
    ctx.lineTo(74, horizonY);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#e7ece8';
      ctx.fill();
    }
    ctx.clip();
    // Fine angled distance hachures
    ctx.strokeStyle = intaglio ? intaglioColor(0.32, 0.28) : 'rgba(66, 104, 114, 0.44)';
    ctx.lineWidth = 0.085;
    ctx.beginPath();
    for (let x = 35; x <= 78; x += 0.55) {
      ctx.moveTo(x, 27);
      ctx.lineTo(x - 4.5, horizonY + 1);
    }
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    for (let x = 36; x <= 74; x += 0.6) {
      const y = distantCapeY(x);
      if (x === 36) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.45, 0.42) : PALETTE.inkSlate;
    ctx.lineWidth = 0.13;
    ctx.stroke();
  }

  // ---- 3. Midground Coastal Headland (contour strokes + 38° cliff cross-hatching) ----
  if (!viewBox || (viewBox.x0 <= 56 && viewBox.y0 <= 38 && viewBox.y1 >= 18)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(vx0, 36.2);
    for (let x = vx0; x <= 55; x += 0.5) ctx.lineTo(x, midgroundHeadlandY(x));
    ctx.lineTo(55, 36.2);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#ede7da';
      ctx.fill();
    }
    ctx.clip();

    // Contour-following burin slope strokes
    ctx.strokeStyle = intaglio ? intaglioColor(0.56, 0.52) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.105;
    for (let offset = 0.6; offset <= 15.5; offset += 0.62) {
      ctx.beginPath();
      let first = true;
      for (let x = vx0; x <= 55; x += 0.8) {
        const y = midgroundHeadlandY(x) + offset + Math.sin(x * 0.35 + offset) * 0.25;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 38° cross-hatching on shaded leeward cliff facets
    const dx38 = Math.cos((38 * Math.PI) / 180) * 18;
    const dy38 = Math.sin((38 * Math.PI) / 180) * 18;
    ctx.strokeStyle = intaglio ? intaglioColor(0.66, 0.60) : 'rgba(28, 56, 64, 0.58)';
    ctx.lineWidth = 0.095;
    ctx.beginPath();
    for (let x = vx0 - 8; x <= 46; x += 0.58) {
      // Cluster denser shading on steeper western & central facets
      const shadeMask = Math.sin(x * 0.22 + 0.5);
      if (shadeMask > -0.35) {
        ctx.moveTo(x, 19);
        ctx.lineTo(x + dx38, 19 + dy38);
      }
    }
    ctx.stroke();
    ctx.restore();

    // Crisp engraved headland ridge line
    ctx.beginPath();
    for (let x = vx0; x <= 55; x += 0.45) {
      const y = midgroundHeadlandY(x);
      if (x === vx0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.82, 0.78) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.20;
    ctx.stroke();

    // Subtle engraved coastal cypress / pine crowns along upper bluff ridge
    ctx.strokeStyle = intaglio ? intaglioColor(0.74, 0.68) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.11;
    const trees = [11.2, 13.0, 14.6, 17.2, 18.8, 21.4, 24.0];
    for (let i = 0; i < trees.length; i++) {
      const tx = trees[i];
      const ty = midgroundHeadlandY(tx);
      const th = 1.6 + (i % 3) * 0.55;
      ctx.beginPath();
      ctx.moveTo(tx, ty + 0.3);
      ctx.lineTo(tx, ty - th);
      for (let b = 0.25; b < 0.9; b += 0.22) {
        const bw = (1 - b) * 0.85;
        ctx.moveTo(tx - bw, ty - th * b + 0.2);
        ctx.lineTo(tx + bw, ty - th * b);
      }
      ctx.stroke();
    }
  }

  // ---- 4. Ocean Horizon Line & 42 Rolling Mathematical Ocean Swell Lines ----
  if (!viewBox || viewBox.y1 >= horizonY - 1) {
    // Crisp horizon line (broken gently at the sun reflection)
    ctx.strokeStyle = intaglio ? intaglioColor(0.55, 0.50) : PALETTE.inkSlate;
    ctx.lineWidth = 0.13;
    ctx.beginPath();
    ctx.moveTo(52.0, horizonY);
    ctx.lineTo(sunX - 3.6, horizonY);
    ctx.moveTo(sunX + 3.6, horizonY);
    ctx.lineTo(vx1, horizonY);
    ctx.stroke();

    // 42 perspective-spaced wave contour lines with analytical swell lighting & sun-glint channel
    const waveCount = 42;
    const xs = viewBox ? clamp(viewBox.x0 - 1.2, vx0, vx1) : vx0;
    const xe = viewBox ? clamp(viewBox.x1 + 1.2, vx0, vx1) : vx1;
    const stepX = loupe ? 0.24 : 0.62;

    for (let i = 0; i < waveCount; i++) {
      const t = i / (waveCount - 1); // 0 = horizon, 1 = foreground
      const yBase = horizonY + 0.35 + Math.pow(t, 1.38) * (vy1 - horizonY - 0.6);
      if (viewBox && (yBase + 1.2 < viewBox.y0 || yBase - 1.2 > viewBox.y1)) continue;

      const amp = 0.10 + t * 0.44;
      const k1 = 0.22 - t * 0.08;
      const k2 = 0.56 - t * 0.16;
      const p1 = i * 0.78;
      const p2 = i * 1.43 + 0.6;
      const glintHalfW = 2.8 + t * 9.5;

      // Pass A: fine continuous wave contour line (breaks cleanly through bright sun-glint core)
      ctx.beginPath();
      let penDown = false;
      for (let x = xs; x <= xe + stepX * 0.5; x += stepX) {
        const xc = x > xe ? xe : x;
        const distSun = Math.abs(xc - sunX);
        const glint = Math.exp(-(distSun * distSun) / (glintHalfW * glintHalfW * 0.55));
        const shimmerBreak = glint > 0.58 && ((Math.sin(xc * 1.7 + i * 2.1) + 1) * 0.5) > 0.42;
        if (shimmerBreak) {
          penDown = false;
          continue;
        }
        const y = yBase + amp * (Math.sin(xc * k1 + p1) + 0.42 * Math.sin(xc * k2 + p2));
        if (!penDown) {
          ctx.moveTo(xc, y);
          penDown = true;
        } else {
          ctx.lineTo(xc, y);
        }
      }
      ctx.strokeStyle = intaglio
        ? intaglioColor(0.32 + t * 0.38, 0.30 + t * 0.36)
        : i % 4 === 0
          ? PALETTE.inkPrimary
          : PALETTE.inkSlate;
      ctx.lineWidth = 0.085 + t * 0.105;
      ctx.stroke();

      // Pass B: deeper burin trough strokes where wave slope faces away from the sun
      ctx.beginPath();
      penDown = false;
      for (let x = xs; x <= xe + stepX * 0.5; x += stepX) {
        const xc = x > xe ? xe : x;
        const slope = Math.cos(xc * k1 + p1) + 0.5 * Math.cos(xc * k2 + p2);
        const distSun = Math.abs(xc - sunX);
        const outsideGlint = distSun > glintHalfW * 0.72;
        if (slope < -0.18 && outsideGlint) {
          const y = yBase + amp * (Math.sin(xc * k1 + p1) + 0.42 * Math.sin(xc * k2 + p2));
          if (!penDown) {
            ctx.moveTo(xc, y);
            penDown = true;
          } else {
            ctx.lineTo(xc, y);
          }
        } else {
          penDown = false;
        }
      }
      ctx.strokeStyle = intaglio
        ? intaglioColor(0.55 + t * 0.36, 0.52 + t * 0.35)
        : PALETTE.inkPrimary;
      ctx.lineWidth = 0.14 + t * 0.17;
      ctx.stroke();
    }
  }

  // ---- 5. Foreground Coastal Bluff Shoulder (Left Cove — Bold Deep Burin Cross-Hatching) ----
  if (!viewBox || (viewBox.x0 <= 36 && viewBox.y0 <= 46 && viewBox.y1 >= 24)) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(vx0, 44.6);
    for (let x = vx0; x <= 34; x += 0.45) ctx.lineTo(x, foregroundBluffY(x));
    ctx.lineTo(34, 44.6);
    ctx.lineTo(vx0, 44.6);
    ctx.closePath();
    if (!intaglio) {
      ctx.fillStyle = '#e7dfd0';
      ctx.fill();
    }
    ctx.clip();

    // Contour strokes
    ctx.strokeStyle = intaglio ? intaglioColor(0.70, 0.65) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.125;
    for (let off = 0.5; off <= 17; off += 0.58) {
      ctx.beginPath();
      let first = true;
      for (let x = vx0; x <= 34; x += 0.7) {
        const y = foregroundBluffY(x) + off + Math.cos(x * 0.45 + off) * 0.22;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 38° deep shadow cross-hatching
    ctx.strokeStyle = intaglio ? intaglioColor(0.84, 0.78) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.115;
    ctx.beginPath();
    for (let x = vx0 - 6; x <= 34; x += 0.52) {
      ctx.moveTo(x, 24);
      ctx.lineTo(x + 15.8, 24 + 12.3);
    }
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    for (let x = vx0; x <= 34; x += 0.45) {
      const y = foregroundBluffY(x);
      if (x === vx0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = intaglio ? intaglioColor(0.90, 0.86) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.24;
    ctx.stroke();
  }

  // ---- 6. Slender Perspective Timber Coastal Pier Reaching Into the Surf ----
  if (!viewBox || rectsOverlap({ x0: 31, y0: 33, x1: 64, y1: 44 }, viewBox)) {
    const px0 = 33.2;
    const px1 = 61.6;
    const deckY0 = 38.6;
    const deckY1 = 35.15;

    // Pilings descending into the bay + tiny water reflection ripple ticks
    const pilingCount = 9;
    ctx.strokeStyle = intaglio ? intaglioColor(0.76, 0.72) : PALETTE.inkPrimary;
    for (let i = 0; i < pilingCount; i++) {
      const u = i / (pilingCount - 1);
      const px = lerp(px0 + 1.2, px1 - 0.5, u);
      const pyTop = lerp(deckY0, deckY1, u);
      const hPile = lerp(3.4, 1.35, u);
      ctx.lineWidth = lerp(0.24, 0.13, u);
      ctx.beginPath();
      ctx.moveTo(px, pyTop);
      ctx.lineTo(px, pyTop + hPile);
      ctx.stroke();

      // Tiny horizontal reflection ticks beneath each piling
      ctx.lineWidth = 0.085;
      ctx.beginPath();
      for (let r = 0; r < 3; r++) {
        const ry = pyTop + hPile + 0.35 + r * 0.32;
        const rw = lerp(0.95, 0.42, u) * (1 - r * 0.24);
        ctx.moveTo(px - rw, ry);
        ctx.lineTo(px + rw, ry);
      }
      ctx.stroke();
    }

    // Pier deck beam & subtle handrail
    ctx.strokeStyle = intaglio ? intaglioColor(0.84, 0.80) : PALETTE.inkPrimary;
    ctx.lineWidth = 0.28;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0);
    ctx.lineTo(px1, deckY1);
    ctx.stroke();

    ctx.lineWidth = 0.14;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0 - 0.55);
    ctx.lineTo(px1, deckY1 - 0.28);
    ctx.stroke();

    // Handrail posts & slender top wire
    ctx.lineWidth = 0.10;
    ctx.beginPath();
    ctx.moveTo(px0, deckY0 - 1.15);
    ctx.lineTo(px1, deckY1 - 0.62);
    for (let i = 0; i < pilingCount; i++) {
      const u = i / (pilingCount - 1);
      const px = lerp(px0 + 1.2, px1 - 0.5, u);
      const py = lerp(deckY0, deckY1, u);
      ctx.moveTo(px, py - 0.2);
      ctx.lineTo(px, py - lerp(1.15, 0.62, u));
    }
    ctx.stroke();
  }

  ctx.restore();

  // Crisp double-hairline frame around the panoramic coastal vignette
  ctx.strokeStyle = intaglio ? intaglioColor(0.68, 0.64) : PALETTE.inkPrimary;
  ctx.lineWidth = 0.20;
  ctx.strokeRect(vx0, vy0, vx1 - vx0, vy1 - vy0);

  ctx.strokeStyle = intaglio ? intaglioColor(0.44, 0.40) : PALETTE.inkSlate;
  ctx.lineWidth = 0.10;
  ctx.strokeRect(vx0 - 0.85, vy0 - 0.85, (vx1 - vx0) + 1.7, (vy1 - vy0) + 1.7);
}

function drawBackEngraving(ctx, {
  intaglio = false,
  loupe = false,
  lightX = -0.55,
  lightY = -0.75,
  viewBox = null,
} = {}) {
  // 1. Matching European braided border & lathe-work bands
  drawBorderBraid(ctx, { intaglio, color: PALETTE.inkPrimary, accent: PALETTE.inkSlate, viewBox });
  drawLatheBand(ctx, 11.0, 99.8, 6.95, 0.78, { threads: 6, intaglio, color: PALETTE.inkSlate, alpha: 0.36, viewBox });
  drawLatheBand(ctx, 11.0, 145.0, 64.0, 1.15, { threads: 7, intaglio, color: PALETTE.inkSlate, alpha: 0.42, viewBox });

  // 2. Panoramic steel-plate coastal line engraving
  drawCoastalEngraving(ctx, { intaglio, loupe, viewBox });

  // 3. See-through register mark — Back interlocking half (deep Adriatic teal, mirrored local X!)
  const regX = (1 - ZONES.register.u) * NOTE_MM.width; // 107.64 mm
  const regY = ZONES.register.v * NOTE_MM.height;      // 12.82 mm
  const regR = 4.65;
  if (!viewBox || rectsOverlap({ x0: regX - regR - 1, y0: regY - regR - 1, x1: regX + regR + 1, y1: regY + regR + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, regR, 'back', {
      mirroredX: true,
      mode: intaglio ? 'intaglio' : 'albedo',
    });
  }

  // 4. Right-hand lower field (backing the front OVI 2027): guilloché medallion framing clean 2027
  // Upper-right stays calm & unprinted like real European banknotes so the whole-Noun watermark
  // glows unobstructed when held up to the window!
  const medCx = 132.1;
  const medCy = 52.8;
  drawGuillocheRosette(ctx, medCx, medCy, 10.6, {
    intaglio,
    layers: [
      { lobes: 16, rInner: 0.78, dRatio: 0.20, color: PALETTE.inkSlate, alpha: 0.40, lw: 0.085, phase: 0.1 },
      { lobes: 24, rInner: 0.88, dRatio: 0.12, color: PALETTE.inkBronze, alpha: 0.32, lw: 0.075, phase: 0.25 },
    ],
    clearHole: { type: 'circle', r: 6.4 },
    viewBox,
  });

  if (!viewBox || rectsOverlap({ x0: medCx - 9, y0: medCy - 4, x1: medCx + 9, y1: medCy + 4 }, viewBox)) {
    drawEngraved2027(ctx, medCx, medCy, 13.6, 5.4, {
      mode: intaglio ? 'intaglio' : loupe ? 'loupe' : 'albedo',
      fill: PALETTE.inkPrimary,
      outline: PALETTE.inkPrimary,
      hatchColor: 'rgba(255, 250, 236, 0.26)',
      hatchDark: 'rgba(12, 26, 30, 0.20)',
      hatchStep: 0.24,
      lightX,
      lightY,
    });
  }

  // 5. Quiet right-hand metadata (clear of watermark pocket) & clear "art note, no cash value" on bottom band
  const drawText = (text, x, y, font, color, align = 'center', relief = 0.72) => {
    if (viewBox && (y + 5 < viewBox.y0 || y - 5 > viewBox.y1)) return;
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (intaglio) {
      ctx.fillStyle = intaglioColor(relief, relief * 0.9);
      ctx.fillText(text, x, y);
      return;
    }
    if (loupe) {
      ctx.fillStyle = 'rgba(12, 22, 24, 0.22)';
      ctx.fillText(text, x - lightX * 0.04, y - lightY * 0.04);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  };

  drawText('nouns money', 132.1, 8.7, `500 2.35px ${FONT_SERIF}`, PALETTE.inkPrimary, 'center', 0.70);
  drawText('pacific coast', 132.1, 41.2, `italic 1.75px ${FONT_SERIF}`, 'rgba(66, 104, 114, 0.70)', 'center', 0.34);
  drawText('NM27 · 0028 · 2027', 132.1, 61.2, `500 1.85px ${FONT_MONO}`, PALETTE.inkSecondary, 'center', 0.62);
  drawText('art note, no cash value', 54.6, 59.8, `500 2.95px ${FONT_SERIF}`, PALETTE.inkPrimary, 'center', 0.80);
}

// ---------------------------------------------------------------------------
// UV Fluorescence Drawings (Front & Back — shared between textures & 20x loupe)
// ---------------------------------------------------------------------------

function drawFrontUvArt(ctx, { viewBox = null, alpha = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const { cx, cy } = getNounFrameGeom(); // 74.88, 29.16

  // 1. Glowing amber-gold lunar phase arc curving cleanly above the Noun portrait
  const arcCx = cx;
  const arcCy = cy + 8.5;
  const arcR = 30.5;
  if (!viewBox || rectsOverlap({ x0: arcCx - 34, y0: 4, x1: arcCx + 34, y1: 28 }, viewBox)) {
    // Delicate dotted orbital arc
    ctx.strokeStyle = 'rgba(255, 196, 77, 0.55)';
    ctx.lineWidth = 0.14;
    ctx.setLineDash([0.7, 0.7]);
    ctx.beginPath();
    ctx.arc(arcCx, arcCy, arcR, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
    ctx.setLineDash([]);

    // 7 lunar phases along the upper arc (waxing crescent -> full -> waning crescent)
    const phases = [-0.75, -0.45, -0.18, 0.0, 0.18, 0.45, 0.75];
    for (let i = 0; i < phases.length; i++) {
      const t = i / (phases.length - 1);
      const ang = lerp(Math.PI * 1.21, Math.PI * 1.79, t);
      const mx = arcCx + Math.cos(ang) * arcR;
      const my = arcCy + Math.sin(ang) * arcR;
      const mr = i === 3 ? 2.5 : 1.75;

      // Outer lunar ring
      ctx.strokeStyle = PALETTE.uvGold;
      ctx.lineWidth = 0.16;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.stroke();

      // Illuminated lunar phase crescent / gibbous fill
      const ph = phases[i];
      ctx.fillStyle = i === 3 ? 'rgba(255, 206, 98, 0.85)' : 'rgba(255, 196, 77, 0.72)';
      ctx.beginPath();
      if (Math.abs(ph) < 0.05) {
        ctx.arc(mx, my, mr * 0.88, 0, Math.PI * 2);
      } else {
        const rightLit = ph < 0;
        ctx.arc(mx, my, mr * 0.90, -Math.PI * 0.5, Math.PI * 0.5, !rightLit);
        ctx.ellipse(mx, my, Math.abs(ph) * mr * 0.92, mr * 0.90, 0, Math.PI * 0.5, -Math.PI * 0.5, rightLit);
        ctx.closePath();
      }
      ctx.fill();
    }
  }

  // 2. Glowing seafoam-cyan coastal tide-chart & compass rose weaving across lower field
  if (!viewBox || rectsOverlap({ x0: 14, y0: 44, x1: 140, y1: 68 }, viewBox)) {
    // Harmonic tide-curve chart spanning the lower field
    const tx0 = 26.0;
    const tx1 = 128.0;
    const tBaseY = 56.5;

    // Subtle tide chart baseline & vertical hour ticks
    ctx.strokeStyle = 'rgba(72, 245, 207, 0.34)';
    ctx.lineWidth = 0.11;
    ctx.beginPath();
    ctx.moveTo(tx0, tBaseY);
    ctx.lineTo(tx1, tBaseY);
    for (let x = tx0; x <= tx1; x += 4.25) {
      ctx.moveTo(x, tBaseY - 0.7);
      ctx.lineTo(x, tBaseY + 0.7);
    }
    ctx.stroke();

    // Primary & secondary sinusoidal tide envelopes
    for (let pass = 0; pass < 3; pass++) {
      ctx.beginPath();
      for (let x = tx0; x <= tx1; x += 0.65) {
        const u = (x - tx0) / (tx1 - tx0);
        const y =
          tBaseY +
          Math.sin(u * Math.PI * 4.0 + pass * 0.42) * (4.4 - pass * 0.9) +
          Math.cos(u * Math.PI * 7.5 - pass * 0.5) * 1.1;
        if (x === tx0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = pass === 0 ? PALETTE.uvCyan : 'rgba(72, 245, 207, 0.45)';
      ctx.lineWidth = pass === 0 ? 0.24 : 0.11;
      ctx.stroke();
    }

    // Glowing compass rose at (107.5, 42.5)
    const crx = 107.5;
    const cry = 42.5;
    const crr = 8.4;
    ctx.strokeStyle = PALETTE.uvCyan;
    ctx.lineWidth = 0.16;
    ctx.beginPath();
    ctx.arc(crx, cry, crr, 0, Math.PI * 2);
    ctx.arc(crx, cry, crr * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? crr * 1.18 : crr * 0.76;
      ctx.beginPath();
      ctx.moveTo(crx + Math.cos(ang) * len, cry + Math.sin(ang) * len);
      ctx.lineTo(crx + Math.cos(ang + 0.22) * 1.4, cry + Math.sin(ang + 0.22) * 1.4);
      ctx.lineTo(crx, cry);
      ctx.lineTo(crx + Math.cos(ang - 0.22) * 1.4, cry + Math.sin(ang - 0.22) * 1.4);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? 'rgba(72, 245, 207, 0.78)' : 'rgba(255, 196, 77, 0.65)';
      ctx.fill();
    }
  }

  // 3. Delicate constellation lines & fine star points
  const stars = [
    [18.5, 18.0, 0.65], [24.2, 14.5, 0.48], [30.8, 19.6, 0.72], [26.4, 27.2, 0.55],
    [19.6, 31.8, 0.50], [34.5, 34.0, 0.60],
    [101.2, 16.5, 0.62], [108.6, 13.8, 0.76], [114.2, 20.6, 0.52], [106.0, 26.2, 0.48],
    [143.0, 21.5, 0.58], [146.5, 29.0, 0.45],
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [6, 7], [7, 8], [8, 9], [9, 6], [10, 11]];
  ctx.strokeStyle = 'rgba(255, 217, 128, 0.46)';
  ctx.lineWidth = 0.11;
  ctx.beginPath();
  for (let i = 0; i < links.length; i++) {
    const a = stars[links[i][0]];
    const b = stars[links[i][1]];
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
  }
  ctx.stroke();

  for (let i = 0; i < stars.length; i++) {
    const [sx, sy, sr] = stars[i];
    if (viewBox && (sx + 2 < viewBox.x0 || sx - 2 > viewBox.x1 || sy + 2 < viewBox.y0 || sy - 2 > viewBox.y1)) continue;
    ctx.fillStyle = i % 2 === 0 ? PALETTE.uvGold : PALETTE.uvCyan;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
    // 4-point star sparkle cross
    ctx.strokeStyle = i % 2 === 0 ? PALETTE.uvGold : PALETTE.uvCyan;
    ctx.lineWidth = 0.10;
    ctx.beginPath();
    ctx.moveTo(sx - sr * 2.4, sy); ctx.lineTo(sx + sr * 2.4, sy);
    ctx.moveTo(sx, sy - sr * 2.4); ctx.lineTo(sx, sy + sr * 2.4);
    ctx.stroke();
  }

  // 4. Glowing engraved 2027 UV seal in the quiet watermark pocket
  if (!viewBox || rectsOverlap({ x0: 14, y0: 36, x1: 38, y1: 48 }, viewBox)) {
    drawEngraved2027(ctx, 25.8, 42.0, 17.5, 6.6, {
      mode: 'uv',
      fill: PALETTE.uvGold,
      hatchStep: 0.34,
    });
  }

  ctx.restore();
}

function drawBackUvArt(ctx, { viewBox = null, alpha = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Glowing amber-gold lighthouse beacon arcs sweeping across the engraved coast from the headland
  const lx = 22.8;
  const ly = midgroundHeadlandY(22.8) - 1.2; // atop coastal promontory
  if (!viewBox || rectsOverlap({ x0: 14, y0: 8, x1: 112, y1: 42 }, viewBox)) {
    // Beacon lamp core
    ctx.fillStyle = PALETTE.uvGold;
    ctx.beginPath();
    ctx.arc(lx, ly, 1.05, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping golden light beams
    const beamGrad = ctx.createRadialGradient(lx, ly, 0.8, lx, ly, 78);
    beamGrad.addColorStop(0, 'rgba(255, 196, 77, 0.62)');
    beamGrad.addColorStop(0.5, 'rgba(255, 196, 77, 0.18)');
    beamGrad.addColorStop(1, 'rgba(255, 196, 77, 0.0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.arc(lx, ly, 78, -0.22, 0.14);
    ctx.closePath();
    ctx.fill();

    // Crisp concentric engraved lighthouse signal arcs
    ctx.strokeStyle = PALETTE.uvGold;
    for (let r = 6; r <= 76; r += 6.5) {
      ctx.lineWidth = r < 30 ? 0.22 : 0.15;
      ctx.globalAlpha = alpha * clamp(1.05 - r / 88, 0.22, 0.92);
      ctx.beginPath();
      ctx.arc(lx, ly, r, -0.28, 0.18);
      ctx.stroke();
    }
    ctx.globalAlpha = alpha;
  }

  // 2. Luminous seafoam-cyan bioluminescent wave crests tracing the foreground swells
  if (!viewBox || rectsOverlap({ x0: 8, y0: 38, x1: 101, y1: 57 }, viewBox)) {
    const horizonY = 33.8;
    const vy1 = 56.0;
    const waveCount = 42;
    for (let i = 16; i < waveCount; i += 2) {
      const t = i / (waveCount - 1);
      const yBase = horizonY + 0.35 + Math.pow(t, 1.38) * (vy1 - horizonY - 0.6);
      if (viewBox && (yBase + 1.2 < viewBox.y0 || yBase - 1.2 > viewBox.y1)) continue;

      const amp = 0.10 + t * 0.44;
      const k1 = 0.22 - t * 0.08;
      const k2 = 0.56 - t * 0.16;
      const p1 = i * 0.78;
      const p2 = i * 1.43 + 0.6;

      ctx.beginPath();
      let penDown = false;
      for (let x = 14; x <= 99.5; x += 0.75) {
        const crest = Math.sin(x * k1 + p1) + 0.42 * Math.sin(x * k2 + p2);
        if (crest > 0.48) {
          const y = yBase + amp * crest;
          if (!penDown) { ctx.moveTo(x, y); penDown = true; }
          else ctx.lineTo(x, y);
        } else {
          penDown = false;
        }
      }
      ctx.strokeStyle = PALETTE.uvCyan;
      ctx.lineWidth = 0.18 + t * 0.24;
      ctx.stroke();
    }
  }

  // 3. Glowing coastal navigation stars in the engraved sky + subtle UV 2027 halo
  const navStars = [
    [40.2, 13.5, 0.68], [52.8, 11.8, 0.52], [64.0, 15.2, 0.78], [82.5, 13.0, 0.62],
    [94.0, 16.5, 0.55], [48.0, 20.4, 0.45], [88.2, 23.4, 0.50],
  ];
  ctx.strokeStyle = 'rgba(72, 245, 207, 0.38)';
  ctx.lineWidth = 0.10;
  ctx.beginPath();
  ctx.moveTo(40.2, 13.5); ctx.lineTo(52.8, 11.8); ctx.lineTo(64.0, 15.2); ctx.lineTo(82.5, 13.0); ctx.lineTo(94.0, 16.5);
  ctx.stroke();

  for (let i = 0; i < navStars.length; i++) {
    const [sx, sy, sr] = navStars[i];
    ctx.fillStyle = i % 2 === 0 ? PALETTE.uvGold : PALETTE.uvCyan;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 0.11;
    ctx.beginPath();
    ctx.moveTo(sx - sr * 2.5, sy); ctx.lineTo(sx + sr * 2.5, sy);
    ctx.moveTo(sx, sy - sr * 2.5); ctx.lineTo(sx, sy + sr * 2.5);
    ctx.stroke();
  }

  // Glowing navigation rose ring around right-hand medallion
  ctx.strokeStyle = 'rgba(255, 196, 77, 0.75)';
  ctx.lineWidth = 0.18;
  ctx.setLineDash([1.1, 0.8]);
  ctx.beginPath();
  ctx.arc(132.1, 31.8, 12.6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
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
      ctx.globalAlpha = alpha * 0.34;
      ctx.lineWidth = f.widthMm * 3.1;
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
  // Horizontal pass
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
  // Vertical pass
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
  // Compact 144 x 152 buffer representing ZONES.watermark in pure Red channel (128 = neutral pulp)
  const pw = 144;
  const ph = 152;
  const base = new Float32Array(pw * ph);
  base.fill(128);

  if (noun && noun.grid) {
    const grid = noun.grid;
    const N = grid.length; // 32
    // Place crisp square Noun in upper 76% of watermark zone (leaving bottom for electrotype 2027)
    const cell = 3; // 32 * 3 = 96 px square
    const ox = Math.floor((pw - N * cell) * 0.5);
    const oy = 12;

    // Soft bright halo (thin translucent pulp ~92) behind Noun silhouette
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
      base[i] -= halo[i] * 36; // bright translucent halo around figure
    }

    // Per-pixel luminance -> cylinder-mold pulp thickness
    const sharp = new Float32Array(base);
    for (let r = 0; r < N; r++) {
      const row = grid[r];
      for (let c = 0; c < N; c++) {
        const hex = row[c];
        if (!hex) continue;
        const [rr, gg, bb] = hexToRgb(hex);
        const lum = (0.299 * rr + 0.587 * gg + 0.114 * bb) / 255;
        // Dark ink features (noggles, outline) -> dense thick pulp (~216)
        // Bright highlights -> thin translucent pulp (~46)
        const pulp = lum < 0.25
          ? lerp(218, 192, lum / 0.25)
          : lum > 0.78
            ? lerp(82, 46, (lum - 0.78) / 0.22)
            : lerp(182, 86, (lum - 0.25) / 0.53);

        for (let dy = 0; dy < cell; dy++) {
          const y = oy + r * cell + dy;
          for (let dx = 0; dx < cell; dx++) {
            sharp[y * pw + (ox + c * cell + dx)] = pulp;
          }
        }
      }
    }

    // Soft mold bevels while retaining unmistakable whole-Noun crispness
    const soft1 = new Float32Array(pw * ph);
    const soft2 = new Float32Array(pw * ph);
    boxBlurFloat(sharp, soft1, pw, ph, 1);
    boxBlurFloat(soft1, soft2, pw, ph, 3);
    for (let i = 0; i < pw * ph; i++) {
      base[i] = soft1[i] * 0.66 + soft2[i] * 0.34;
    }
  }

  const c = createCanvas(pw, ph);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(pw, ph);
  const d = img.data;
  for (let i = 0; i < pw * ph; i++) {
    const v = Math.round(clamp(base[i], 18, 240));
    const idx = i * 4;
    d[idx] = v;
    d[idx + 1] = 0;
    d[idx + 2] = 0;
    d[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  // Electrotype luminous "2027" watermark underneath the Noun (thin translucent pulp = ~32)
  ctx.save();
  ctx.globalAlpha = 0.88;
  trace2027(ctx, pw * 0.5, ph * 0.84, pw * 0.66, ph * 0.17);
  ctx.fillStyle = 'rgb(34, 0, 0)';
  ctx.fill('evenodd');
  ctx.restore();

  return c;
}

function buildCottonNoiseBlueCanvas() {
  // Fast deterministic multi-octave cotton-rag paper cloudiness + subtle laid-screen texture in B channel
  const nw = 256;
  const nh = 118;
  const rng = mulberry32(0x7027c077);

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

  const g1 = makeGrid(24, 12);
  const g2 = makeGrid(64, 30);
  const g3 = makeGrid(144, 68);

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

  // 1. Start opaque black (#000000 -> A=255 everywhere)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // 2. R channel: neutral 128 cotton pulp + cylinder-mold whole-Noun & 2027 watermark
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

  // 3. G channel: embedded security thread at u = ZONES.threadU with reverse-out text
  const gCanvas = createCanvas(w, h);
  const gCtx = gCanvas.getContext('2d');
  gCtx.fillStyle = '#000000';
  gCtx.fillRect(0, 0, w, h);

  const threadW = Math.max(4, Math.round(0.014 * w));
  const threadX = Math.round(ZONES.threadU * w - threadW * 0.5);
  gCtx.fillStyle = 'rgb(0, 230, 0)';
  gCtx.fillRect(threadX, 0, threadW, h);

  // Crisp rotated vertical reverse-out text punched out to G = 25
  gCtx.save();
  gCtx.translate(ZONES.threadU * w, h * 0.5);
  gCtx.rotate(-Math.PI * 0.5);
  const fontSize = Math.max(8, threadW * 0.64);
  gCtx.font = `700 ${fontSize.toFixed(1)}px ${FONT_SANS}`;
  gCtx.textAlign = 'center';
  gCtx.textBaseline = 'middle';
  gCtx.fillStyle = 'rgb(0, 25, 0)';
  const threadText = '2027 · art note · 2027 · art note · 2027 · art note · 2027 · art note · ';
  gCtx.fillText(threadText, 0, 0.5);
  gCtx.restore();

  ctx.drawImage(gCanvas, 0, 0);

  // 4. B channel: multi-frequency organic cotton-rag cloudiness + laid-screen texture
  const bNoise = buildCottonNoiseBlueCanvas();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(bNoise, 0, 0, w, h);

  ctx.globalCompositeOperation = 'source-over';
  return canvas;
}

// ---------------------------------------------------------------------------
// Public API #1: buildNoteTextures
// ---------------------------------------------------------------------------

export function buildNoteTextures(noun, { width = 2048 } = {}) {
  const height = Math.round(width / NOTE_MM.aspect);
  const uvW = Math.round(width * 0.75);
  const uvH = Math.round(uvW / NOTE_MM.aspect);

  const sx = width / NOTE_MM.width;
  const sy = height / NOTE_MM.height;
  const uvSx = uvW / NOTE_MM.width;
  const uvSy = uvH / NOTE_MM.height;

  // --- Front Albedo ---
  const frontAlbedo = createCanvas(width, height);
  {
    const ctx = frontAlbedo.getContext('2d');
    ctx.save();
    ctx.scale(sx, sy);
    drawFrontPaperFields(ctx);
    drawFrontEngraving(ctx, noun, {
      intaglio: false,
      targetWidthPx: width,
      targetHeightPx: height,
    });
    ctx.restore();
  }

  // --- Front Intaglio (R = height, G = satin varnish, on #000000 black) ---
  const frontIntaglio = createCanvas(width, height);
  {
    const ctx = frontIntaglio.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.scale(sx, sy);
    drawFrontEngraving(ctx, noun, {
      intaglio: true,
      targetWidthPx: width,
      targetHeightPx: height,
    });
    ctx.restore();
  }

  // --- Front Mask (R = OVI 2027, G = Foil strip, B = Register front half) ---
  const frontMask = createCanvas(width, height);
  {
    const ctx = frontMask.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.scale(sx, sy);
    ctx.globalCompositeOperation = 'lighter';

    const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;
    const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height;
    drawEngraved2027(ctx, oviCx, oviCy, 30.2, 11.4, { mode: 'mask' });

    drawFoilStrip(ctx, { mode: 'mask' });

    drawRegisterHalf(
      ctx,
      ZONES.register.u * NOTE_MM.width,
      ZONES.register.v * NOTE_MM.height,
      4.65,
      'front',
      { mirroredX: false, mode: 'mask' }
    );
    ctx.restore();
  }

  // --- Back Albedo ---
  const backAlbedo = createCanvas(width, height);
  {
    const ctx = backAlbedo.getContext('2d');
    ctx.save();
    ctx.scale(sx, sy);
    drawBackPaperFields(ctx);
    drawBackEngraving(ctx, { intaglio: false });
    ctx.restore();
  }

  // --- Back Intaglio ---
  const backIntaglio = createCanvas(width, height);
  {
    const ctx = backIntaglio.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.scale(sx, sy);
    drawBackEngraving(ctx, { intaglio: true });
    ctx.restore();
  }

  // --- Back Mask (B = Register back half, mirrored local X for transmitted lock) ---
  const backMask = createCanvas(width, height);
  {
    const ctx = backMask.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.scale(sx, sy);
    drawRegisterHalf(
      ctx,
      (1 - ZONES.register.u) * NOTE_MM.width,
      ZONES.register.v * NOTE_MM.height,
      4.65,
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
    width,
    height,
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
// 20x Cotton-Rag Micro-Fibers & Backlit Transmission Helpers for Loupe
// ---------------------------------------------------------------------------

function drawLoupePaperFibers(ctx, viewBox, uvLocal) {
  // Spatial cell hash (2.5mm cells) so 20x cotton fibers stay rock-solid & 100% deterministic as you pan!
  const cellMm = 2.5;
  const cx0 = Math.floor(viewBox.x0 / cellMm);
  const cx1 = Math.ceil(viewBox.x1 / cellMm);
  const cy0 = Math.floor(viewBox.y0 / cellMm);
  const cy1 = Math.ceil(viewBox.y1 / cellMm);

  ctx.save();
  ctx.lineCap = 'round';

  // Subtle laid-paper horizontal cotton screen lines
  const yStart = Math.floor(viewBox.y0 / 0.55) * 0.55;
  ctx.strokeStyle = uvLocal > 0.35 ? 'rgba(90, 105, 160, 0.05)' : 'rgba(140, 126, 98, 0.075)';
  ctx.lineWidth = 0.06;
  ctx.beginPath();
  for (let y = yStart; y <= viewBox.y1; y += 0.55) {
    ctx.moveTo(viewBox.x0, y);
    ctx.lineTo(viewBox.x1, y);
  }
  ctx.stroke();

  // Organic curly cotton-rag micro-fibers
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
    const pulp = src[i * 4]; // <128 bright translucent, >128 dense dark pulp
    const delta = (128 - pulp) / 128; // positive = bright glow, negative = dark shadow
    const idx = i * 4;
    if (delta >= 0) {
      dst[idx] = 255;
      dst[idx + 1] = 248;
      dst[idx + 2] = 224;
      dst[idx + 3] = Math.round(clamp(delta * 1.15, 0, 1) * 235);
    } else {
      dst[idx] = 68;
      dst[idx + 1] = 64;
      dst[idx + 2] = 52;
      dst[idx + 3] = Math.round(clamp(-delta * 1.15, 0, 1) * 220);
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

  // Warm sunlit transmission glow across cotton paper
  ctx.save();
  ctx.fillStyle = `rgba(255, 247, 224, ${(windowAmt * 0.24).toFixed(3)})`;
  if (viewBox) {
    ctx.fillRect(viewBox.x0, viewBox.y0, viewBox.x1 - viewBox.x0, viewBox.y1 - viewBox.y0);
  } else {
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);
  }

  // 1. Cylinder-mold whole-Noun + 2027 watermark
  const wx0 = (isBack ? 1 - ZONES.watermark.u1 : ZONES.watermark.u0) * NOTE_MM.width;
  const wx1 = (isBack ? 1 - ZONES.watermark.u0 : ZONES.watermark.u1) * NOTE_MM.width;
  const wy0 = ZONES.watermark.v0 * NOTE_MM.height;
  const wy1 = ZONES.watermark.v1 * NOTE_MM.height;
  if (!viewBox || rectsOverlap({ x0: wx0, y0: wy0, x1: wx1, y1: wy1 }, viewBox)) {
    const wmVis = getLoupeWatermarkVisual(noun);
    ctx.save();
    ctx.globalAlpha = clamp(windowAmt * 0.92, 0, 0.95);
    if (isBack) {
      ctx.translate(wx0 + wx1, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(wmVis, wx0, wy0, wx1 - wx0, wy1 - wy0);
    } else {
      ctx.drawImage(wmVis, wx0, wy0, wx1 - wx0, wy1 - wy0);
    }
    ctx.restore();
  }

  // 2. Embedded vertical security thread with glowing backlit reverse-out lettering!
  const threadX = (isBack ? 1 - ZONES.threadU : ZONES.threadU) * NOTE_MM.width;
  const threadW = 0.014 * NOTE_MM.width; // 2.184 mm
  if (!viewBox || rectsOverlap({ x0: threadX - threadW, y0: 0, x1: threadX + threadW, y1: NOTE_MM.height }, viewBox)) {
    ctx.save();
    ctx.fillStyle = `rgba(28, 34, 38, ${(windowAmt * 0.78).toFixed(3)})`;
    ctx.fillRect(threadX - threadW * 0.5, 0, threadW, NOTE_MM.height);

    // Reverse-out glowing sunlit lettering inside the thread
    ctx.translate(threadX, NOTE_MM.height * 0.5);
    if (isBack) ctx.scale(-1, 1);
    ctx.rotate(-Math.PI * 0.5);
    ctx.font = `700 ${(threadW * 0.62).toFixed(2)}px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = `rgba(255, 250, 228, ${(windowAmt * 0.92).toFixed(3)})`;
    ctx.fillText('2027 · art note · 2027 · art note · 2027 · art note · 2027 · art note · ', 0, 0.05);
    ctx.restore();
  }

  // 3. Opposite side's interlocking see-through register mark transmitted through the paper!
  const regX = (isBack ? 1 - ZONES.register.u : ZONES.register.u) * NOTE_MM.width;
  const regY = ZONES.register.v * NOTE_MM.height;
  const regR = 4.65;
  if (!viewBox || rectsOverlap({ x0: regX - regR - 1, y0: regY - regR - 1, x1: regX + regR + 1, y1: regY + regR + 1 }, viewBox)) {
    drawRegisterHalf(ctx, regX, regY, regR, isBack ? 'front' : 'back', {
      mirroredX: isBack, // when viewing back, front's half is mirrored relative to back!
      mode: 'transmitted',
      alpha: windowAmt * 0.85,
    });
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Public API #2: renderLoupeVector — TRUE 20x LIFE-SIZE VECTOR RENDERER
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
  } = state;

  const isBack = side === 'back';
  const spanMm = (10.5 * 20) / Math.max(1, zoom); // 10.5 mm across lens at 20x
  const halfSpan = spanMm * 0.5;
  const pxPerMm = size / spanMm;
  const centerX = u * NOTE_MM.width;
  const centerY = v * NOTE_MM.height;
  const viewBox = {
    x0: centerX - halfSpan - 0.5,
    y0: centerY - halfSpan - 0.5,
    x1: centerX + halfSpan + 0.5,
    y1: centerY + halfSpan + 0.5,
  };

  // UV lamp local intensity at loupe center
  const lampX = (lampU != null ? lampU : u) * NOTE_MM.width;
  const lampY = (lampV != null ? lampV : v) * NOTE_MM.height;
  const distLampMm = Math.hypot(centerX - lampX, centerY - lampY);
  const uvLocal = uvAmt * smoothstep(52, 8, distLampMm);

  // Preserve incoming transform (e.g. devicePixelRatio scaling) for crisp nearest-neighbor Noun rendering
  const baseTransform = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;

  ctx.save();
  ctx.clearRect(0, 0, size, size);

  // Circular lens clip
  const rLens = size * 0.5 - 0.5;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, rLens, 0, Math.PI * 2);
  ctx.clip();

  // Transform canvas pixels directly into exact note millimeters!
  ctx.save();
  ctx.translate(size * 0.5, size * 0.5);
  ctx.scale(pxPerMm, pxPerMm);
  ctx.translate(-centerX, -centerY);

  // 1. Paper fields + subtle UV twilight dimming
  if (isBack) {
    drawBackPaperFields(ctx, { uvDarken: uvLocal });
  } else {
    drawFrontPaperFields(ctx, { uvDarken: uvLocal });
  }

  // 2. Visible 20x cotton-rag paper fibers & laid screen lines
  drawLoupePaperFibers(ctx, viewBox, uvLocal);

  // 3. Live backlit watermark, security thread & opposite register half
  if (windowAmt > 0.02) {
    drawBacklitSubstrateVector(ctx, noun, side, windowAmt, viewBox);
  }

  // 4. Shared mathematical vector engraving with per-stroke raised-ink intaglio lighting!
  const lMag = Math.hypot(lightX, lightY) || 1;
  const lx = lightX / lMag;
  const ly = lightY / lMag;

  if (isBack) {
    // Subtle raised-ink cast micro-shadow pass
    ctx.save();
    ctx.translate(-lx * 0.042, -ly * 0.042);
    ctx.globalAlpha = 0.22;
    drawBackEngraving(ctx, { intaglio: false, loupe: false, lightX: lx, lightY: ly, viewBox });
    ctx.restore();

    // Primary crisp engraved steel-plate pass
    drawBackEngraving(ctx, {
      intaglio: false,
      loupe: true,
      lightX: lx,
      lightY: ly,
      viewBox,
    });

    // Subtle raking-light raised ridge glint pass
    ctx.save();
    ctx.translate(lx * 0.024, ly * 0.024);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.14;
    drawBackEngraving(ctx, { intaglio: true, loupe: false, lightX: lx, lightY: ly, viewBox });
    ctx.restore();
  } else {
    // Subtle raised-ink cast micro-shadow pass for guilloché & borders (excluding Noun/foil)
    ctx.save();
    ctx.translate(-lx * 0.042, -ly * 0.042);
    ctx.globalAlpha = 0.18;
    drawBorderBraid(ctx, { intaglio: false, viewBox });
    drawLatheBand(ctx, 45.0, 118.2, 6.75, 0.95, { threads: 6, intaglio: false, color: PALETTE.inkPrimary, alpha: 0.45, viewBox });
    drawLatheBand(ctx, 45.0, 118.2, 63.6, 1.35, { threads: 8, intaglio: false, color: PALETTE.inkPrimary, alpha: 0.50, viewBox });
    drawNounPortraitFrame(ctx, { intaglio: false, viewBox });
    ctx.restore();

    // Primary crisp vector front engraving
    drawFrontEngraving(ctx, noun, {
      intaglio: false,
      loupe: true,
      tiltX,
      tiltY,
      lightX: lx,
      lightY: ly,
      viewBox,
      loupeTransform: { centerX, centerY, pxPerMm, size, lightX: lx, lightY: ly, baseTransform },
    });

    // Subtle raking-light ridge glint on raised intaglio strokes
    ctx.save();
    ctx.translate(lx * 0.024, ly * 0.024);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.14;
    drawBorderBraid(ctx, { intaglio: true, viewBox });
    drawLatheBand(ctx, 45.0, 118.2, 63.6, 1.35, { threads: 8, intaglio: true, viewBox });
    drawNounPortraitFrame(ctx, { intaglio: true, viewBox });
    ctx.restore();
  }

  // 5. Live UV fluorescence artwork + razor-sharp glowing silk fibers
  if (uvLocal > 0.03) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (isBack) {
      drawBackUvArt(ctx, { viewBox, alpha: uvLocal * 0.96 });
    } else {
      drawFrontUvArt(ctx, { viewBox, alpha: uvLocal * 0.96 });
    }
    drawUvFibers(ctx, { mirroredX: isBack, viewBox, alpha: uvLocal, glow: true });
    ctx.restore();
  }

  ctx.restore(); // exit millimeter space back to lens pixel space

  // 6. Optical loupe glass barrel sheen, gentle edge vignette & hairline brass 1mm scale ticks
  const vig = ctx.createRadialGradient(
    size * 0.5, size * 0.5, rLens * 0.76,
    size * 0.5, size * 0.5, rLens
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.84, 'rgba(18, 22, 24, 0.06)');
  vig.addColorStop(1, 'rgba(12, 16, 18, 0.24)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

  // Subtle curved optical glass highlight crescent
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

  // Fine hairline brass measurement scale ticks at cardinal edges (1 mm spacing!)
  ctx.strokeStyle = 'rgba(156, 134, 88, 0.56)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let mm = -3; mm <= 3; mm++) {
    const offset = mm * pxPerMm;
    const len = mm === 0 ? 7 : 4;
    // Bottom edge horizontal mm scale
    const bx = size * 0.5 + offset;
    const dx = bx - size * 0.5;
    if (Math.abs(dx) < rLens - 10) {
      const by = size * 0.5 + Math.sqrt(Math.max(0, rLens * rLens - dx * dx)) - 2;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by - len);
    }
    // Left edge vertical mm scale
    const ly = size * 0.5 + offset;
    const dy = ly - size * 0.5;
    if (Math.abs(dy) < rLens - 10) {
      const lx = size * 0.5 - Math.sqrt(Math.max(0, rLens * rLens - dy * dy)) + 2;
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + len, ly);
    }
  }
  ctx.stroke();

  // Crisp inner brass bezel hairline
  ctx.strokeStyle = 'rgba(148, 128, 86, 0.45)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, rLens - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Public API #3: renderStillFallback — High-Craft 2D Specimen (No-WebGL2 Fallback)
// ---------------------------------------------------------------------------

export function renderStillFallback(canvas, noun, state = {}) {
  const {
    side = 'front',
    windowAmt = 0,
    uvAmt = 0,
    tiltX = 0,
    tiltY = 0,
    lightX = -0.55,
    lightY = -0.75,
    lampU = ZONES.uvCenter.u,
    lampV = ZONES.uvCenter.v,
  } = state;

  const w = canvas.width || 1248;
  const h = canvas.height || Math.round(w / NOTE_MM.aspect);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  const ctx = canvas.getContext('2d');
  const sx = w / NOTE_MM.width;
  const sy = h / NOTE_MM.height;
  const isBack = side === 'back';

  ctx.save();
  ctx.clearRect(0, 0, w, h);
  ctx.scale(sx, sy);

  // 1. Paper fields
  if (isBack) {
    drawBackPaperFields(ctx, { uvDarken: uvAmt * 0.85 });
  } else {
    drawFrontPaperFields(ctx, { uvDarken: uvAmt * 0.85 });
  }

  // 2. Backlit substrate transmission (watermark, thread, opposite register half)
  if (windowAmt > 0.02) {
    drawBacklitSubstrateVector(ctx, noun, side, windowAmt, null);
  }

  // 3. Full engraved artwork with live tilt OVI & foil shimmer
  if (isBack) {
    drawBackEngraving(ctx, {
      intaglio: false,
      loupe: false,
      lightX,
      lightY,
    });
  } else {
    drawFrontEngraving(ctx, noun, {
      intaglio: false,
      loupe: false,
      tiltX,
      tiltY,
      lightX,
      lightY,
      targetWidthPx: w,
      targetHeightPx: h,
    });

    // Live OVI emerald-to-sapphire shift & foil shimmer response to tilt in 2D fallback
    if (Math.abs(tiltX) > 0.02 || Math.abs(tiltY) > 0.02) {
      const oviCx = (ZONES.ovi.u0 + ZONES.ovi.u1) * 0.5 * NOTE_MM.width;
      const oviCy = (ZONES.ovi.v0 + ZONES.ovi.v1) * 0.5 * NOTE_MM.height;
      drawEngraved2027(ctx, oviCx, oviCy, 30.2, 11.4, {
        mode: 'albedo',
        fill: computeOviColor(tiltX, tiltY),
        outline: '#0d3e4a',
        hatchStep: 0.30,
      });
      drawFoilStrip(ctx, { mode: 'loupe', tiltX, tiltY });
    }
  }

  // 4. Subtle directional raking sheen across the sheet
  const sheenGrad = ctx.createLinearGradient(
    NOTE_MM.width * (0.5 + lightX * 0.5),
    NOTE_MM.height * (0.5 + lightY * 0.5),
    NOTE_MM.width * (0.5 - lightX * 0.5),
    NOTE_MM.height * (0.5 - lightY * 0.5)
  );
  sheenGrad.addColorStop(0, 'rgba(255, 252, 240, 0.09)');
  sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
  sheenGrad.addColorStop(1, 'rgba(18, 24, 28, 0.08)');
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

  // 5. UV lamp cone + nocturnal fluorescence drawing + glowing silk fibers
  if (uvAmt > 0.02) {
    const lx = lampU * NOTE_MM.width;
    const ly = lampV * NOTE_MM.height;
    const coneR = 64;

    ctx.save();
    // Clip/feather UV effect around lamp cone
    const uvGlow = ctx.createRadialGradient(lx, ly, 4, lx, ly, coneR);
    uvGlow.addColorStop(0, `rgba(90, 68, 220, ${(uvAmt * 0.24).toFixed(3)})`);
    uvGlow.addColorStop(0.6, `rgba(48, 34, 150, ${(uvAmt * 0.12).toFixed(3)})`);
    uvGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = uvGlow;
    ctx.fillRect(0, 0, NOTE_MM.width, NOTE_MM.height);

    if (isBack) {
      drawBackUvArt(ctx, { alpha: uvAmt * 0.94 });
    } else {
      drawFrontUvArt(ctx, { alpha: uvAmt * 0.94 });
    }
    drawUvFibers(ctx, { mirroredX: isBack, alpha: uvAmt * 0.95, glow: true });
    ctx.restore();
  }

  ctx.restore();
}
