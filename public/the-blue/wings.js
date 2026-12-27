/**
 * wings.js — Hand-painted field-guide watercolor/gouache wing textures and
 * natural-history specimen plate for the El Segundo blue butterfly
 * (Euphilotes battoides allyni).
 *
 * Zero external dependencies. Pure ES module using Canvas 2D.
 *
 * Coordinate convention for createWingTextures(size):
 *   - Canvas dimensions: width = Math.round(size * WING_ASPECT), height = size
 *   - Represents a single RIGHT-side combined wing pair (forewing + hindwing)
 *     on a transparent background.
 *   - Wing root / thorax hinge sits at normalized (hingeU, midV) = (0.08, 0.48)
 *     in top-down canvas UV coordinates (x = hingeU * width, y = midV * height).
 *   - maleDorsal, femaleDorsal, and ventral share the EXACT same wing silhouette
 *     and deterministic checkered fringe alpha mask, so front=dorsal and
 *     back=ventral align pixel-for-pixel on a cambered 3D wing mesh.
 */

/** Width-to-height aspect ratio of a single right-side combined wing canvas. */
export const WING_ASPECT = 0.78;

const HINGE_U = 0.08;
const MID_V = 0.48;

// ---------------------------------------------------------------------------
// Deterministic PRNG (Mulberry32) so dorsal & ventral fringes align identically
// ---------------------------------------------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// ---------------------------------------------------------------------------
// Shared Lycaenid Wing Silhouette & Venation Geometry (Right-side wing pair)
// All coordinates normalized to [0..1] in (w, h) space with aspect = 0.78.
// ---------------------------------------------------------------------------

/**
 * Trace the right forewing outline path (without fringe cilia).
 */
function traceForewing(ctx, w, h) {
  ctx.beginPath();
  ctx.moveTo(0.08 * w, 0.43 * h);
  ctx.bezierCurveTo(
    0.29 * w, 0.27 * h,
    0.61 * w, 0.115 * h,
    0.855 * w, 0.088 * h
  );
  ctx.bezierCurveTo(
    0.924 * w, 0.080 * h,
    0.946 * w, 0.126 * h,
    0.938 * w, 0.196 * h
  );
  ctx.bezierCurveTo(
    0.925 * w, 0.305 * h,
    0.875 * w, 0.415 * h,
    0.794 * w, 0.466 * h
  );
  ctx.bezierCurveTo(
    0.62 * w, 0.495 * h,
    0.34 * w, 0.502 * h,
    0.08 * w, 0.498 * h
  );
  ctx.closePath();
}

/**
 * Trace the right hindwing outline path (without fringe cilia).
 */
function traceHindwing(ctx, w, h) {
  ctx.beginPath();
  ctx.moveTo(0.08 * w, 0.482 * h);
  ctx.bezierCurveTo(
    0.33 * w, 0.462 * h,
    0.58 * w, 0.466 * h,
    0.748 * w, 0.512 * h
  );
  ctx.bezierCurveTo(
    0.822 * w, 0.556 * h,
    0.838 * w, 0.668 * h,
    0.772 * w, 0.772 * h
  );
  ctx.bezierCurveTo(
    0.700 * w, 0.878 * h,
    0.545 * w, 0.930 * h,
    0.382 * w, 0.924 * h
  );
  ctx.bezierCurveTo(
    0.268 * w, 0.918 * h,
    0.195 * w, 0.870 * h,
    0.158 * w, 0.784 * h
  );
  ctx.bezierCurveTo(
    0.122 * w, 0.700 * h,
    0.095 * w, 0.595 * h,
    0.08 * w, 0.482 * h
  );
  ctx.closePath();
}

/**
 * Sample points + outward unit normals along a cubic bezier curve.
 */
function sampleCubic(p0, p1, p2, p3, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0[0] +
      3 * mt * mt * t * p1[0] +
      3 * mt * t * t * p2[0] +
      t * t * t * p3[0];
    const y =
      mt * mt * mt * p0[1] +
      3 * mt * mt * t * p1[1] +
      3 * mt * t * t * p2[1] +
      t * t * t * p3[1];
    const dx =
      3 * mt * mt * (p1[0] - p0[0]) +
      6 * mt * t * (p2[0] - p1[0]) +
      3 * t * t * (p3[0] - p2[0]);
    const dy =
      3 * mt * mt * (p1[1] - p0[1]) +
      6 * mt * t * (p2[1] - p1[1]) +
      3 * t * t * (p3[1] - p2[1]);
    const len = Math.hypot(dx, dy) || 1;
    pts.push({ x, y, nx: dy / len, ny: -dx / len, t });
  }
  return pts;
}

/**
 * Forewing outer margin curve (apex to tornus) for fringe & marginal marks.
 */
function getForewingOuterSamples(w, h, steps = 96) {
  const s1 = sampleCubic(
    [0.855 * w, 0.088 * h],
    [0.924 * w, 0.080 * h],
    [0.946 * w, 0.126 * h],
    [0.938 * w, 0.196 * h],
    Math.round(steps * 0.32)
  );
  const s2 = sampleCubic(
    [0.938 * w, 0.196 * h],
    [0.925 * w, 0.305 * h],
    [0.875 * w, 0.415 * h],
    [0.794 * w, 0.466 * h],
    Math.round(steps * 0.68)
  );
  return s1.concat(s2.slice(1));
}

/**
 * Hindwing outer margin curve (costa apex around to anal angle) for fringe & aurora.
 */
function getHindwingOuterSamples(w, h, steps = 112) {
  const s1 = sampleCubic(
    [0.748 * w, 0.512 * h],
    [0.822 * w, 0.556 * h],
    [0.838 * w, 0.668 * h],
    [0.772 * w, 0.772 * h],
    Math.round(steps * 0.36)
  );
  const s2 = sampleCubic(
    [0.772 * w, 0.772 * h],
    [0.700 * w, 0.878 * h],
    [0.545 * w, 0.930 * h],
    [0.382 * w, 0.924 * h],
    Math.round(steps * 0.40)
  );
  const s3 = sampleCubic(
    [0.382 * w, 0.924 * h],
    [0.268 * w, 0.918 * h],
    [0.195 * w, 0.870 * h],
    [0.158 * w, 0.784 * h],
    Math.round(steps * 0.24)
  );
  return s1.concat(s2.slice(1), s3.slice(1));
}

/**
 * Radiating forewing veins (normalized coordinates) matching lycaenid venation.
 */
function getForewingVeins(w, h) {
  return [
    [[0.10 * w, 0.432 * h], [0.44 * w, 0.252 * h], [0.80 * w, 0.106 * h]],
    [[0.11 * w, 0.442 * h], [0.50 * w, 0.276 * h], [0.914 * w, 0.126 * h]],
    [[0.46 * w, 0.296 * h], [0.71 * w, 0.236 * h], [0.935 * w, 0.196 * h]],
    [[0.49 * w, 0.326 * h], [0.72 * w, 0.296 * h], [0.924 * w, 0.268 * h]],
    [[0.48 * w, 0.356 * h], [0.71 * w, 0.350 * h], [0.896 * w, 0.340 * h]],
    [[0.42 * w, 0.390 * h], [0.66 * w, 0.402 * h], [0.854 * w, 0.406 * h]],
    [[0.10 * w, 0.465 * h], [0.44 * w, 0.428 * h], [0.804 * w, 0.456 * h]],
    [[0.10 * w, 0.485 * h], [0.42 * w, 0.478 * h], [0.735 * w, 0.476 * h]],
  ];
}

/**
 * Radiating hindwing veins (normalized coordinates).
 */
function getHindwingVeins(w, h) {
  return [
    [[0.10 * w, 0.495 * h], [0.44 * w, 0.482 * h], [0.745 * w, 0.515 * h]],
    [[0.10 * w, 0.505 * h], [0.46 * w, 0.525 * h], [0.805 * w, 0.585 * h]],
    [[0.36 * w, 0.558 * h], [0.61 * w, 0.608 * h], [0.818 * w, 0.668 * h]],
    [[0.39 * w, 0.585 * h], [0.61 * w, 0.668 * h], [0.782 * w, 0.752 * h]],
    [[0.37 * w, 0.612 * h], [0.56 * w, 0.728 * h], [0.706 * w, 0.836 * h]],
    [[0.32 * w, 0.635 * h], [0.48 * w, 0.775 * h], [0.592 * w, 0.898 * h]],
    [[0.10 * w, 0.525 * h], [0.32 * w, 0.715 * h], [0.452 * w, 0.926 * h]],
    [[0.095 * w, 0.540 * h], [0.22 * w, 0.735 * h], [0.305 * w, 0.908 * h]],
    [[0.092 * w, 0.555 * h], [0.15 * w, 0.705 * h], [0.188 * w, 0.830 * h]],
  ];
}

// ---------------------------------------------------------------------------
// Cached Watercolor Pigment & Cotton-Rag Paper Grain Patterns
// ---------------------------------------------------------------------------
let _wingGrainCanvas = null;
function getWingGrainCanvas() {
  if (_wingGrainCanvas) return _wingGrainCanvas;
  const s = 180;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = mulberry32(41907);

  // Fine organic watercolor granulation / scale stipple
  for (let i = 0; i < 2400; i++) {
    const x = rand() * s;
    const y = rand() * s;
    const r = 0.45 + rand() * 1.45;
    const bright = rand() > 0.5;
    g.fillStyle = bright
      ? `rgba(255, 252, 244, ${(0.03 + rand() * 0.045).toFixed(3)})`
      : `rgba(48, 38, 30, ${(0.025 + rand() * 0.042).toFixed(3)})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  _wingGrainCanvas = c;
  return c;
}

let _paperToothCanvas = null;
function getPaperToothCanvas() {
  if (_paperToothCanvas) return _paperToothCanvas;
  const s = 256;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = mulberry32(91373);

  // Ultra-subtle cold-press cotton-rag fibers with zero obvious tiling
  for (let i = 0; i < 3200; i++) {
    const x = rand() * s;
    const y = rand() * s;
    const r = 0.4 + rand() * 1.1;
    const warm = rand() > 0.5;
    g.fillStyle = warm
      ? `rgba(255, 253, 246, ${(0.025 + rand() * 0.03).toFixed(3)})`
      : `rgba(116, 98, 76, ${(0.014 + rand() * 0.022).toFixed(3)})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.lineWidth = 0.6;
  for (let i = 0; i < 260; i++) {
    const x = rand() * s;
    const y = rand() * s;
    const ang = rand() * Math.PI * 2;
    const len = 4 + rand() * 11;
    g.strokeStyle = `rgba(128, 108, 84, ${(0.016 + rand() * 0.018).toFixed(3)})`;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }
  _paperToothCanvas = c;
  return c;
}

/**
 * Paint fine directional butterfly-scale grain radiating from the wing root.
 */
function paintScaleTexture(ctx, w, h, rx, ry, lightColor, darkColor, seed, count = 560) {
  const rand = mulberry32(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = (0.10 + rand() * 0.84) * w;
    const y = (0.09 + rand() * 0.84) * h;
    const ang = Math.atan2(y - ry, x - rx) + (rand() - 0.5) * 0.12;
    const len = (0.007 + rand() * 0.014) * h;
    const wid = (0.0018 + rand() * 0.0020) * h;
    ctx.strokeStyle = rand() > 0.45 ? lightColor : darkColor;
    ctx.lineWidth = wid;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Paint a soft watercolor pigment wash for organic hand-painted depth.
 */
function paintWatercolorWash(ctx, cx, cy, r, colorInner, colorOuter) {
  const grad = ctx.createRadialGradient(cx, cy, r * 0.06, cx, cy, r);
  grad.addColorStop(0, colorInner);
  grad.addColorStop(1, colorOuter);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw delicate tapered veins radiating smoothly across the wing.
 */
function drawVeins(ctx, veins, color, widthPx) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [p0, p1, p2] of veins) {
    // Slightly fuller root half
    ctx.lineWidth = widthPx * 1.15;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(
      0.25 * p0[0] + 0.5 * p1[0] + 0.25 * p2[0],
      0.25 * p0[1] + 0.5 * p1[1] + 0.25 * p2[1]
    );
    ctx.stroke();

    // Fine full curve
    ctx.lineWidth = widthPx * 0.85;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Paint fine silky basal hairs radiating organically from the thorax attachment.
 */
function paintBasalHairs(ctx, w, h, colorA, colorB, seed, isHind = false) {
  const rand = mulberry32(seed);
  ctx.save();
  ctx.lineCap = 'round';
  const count = isHind ? 150 : 105;
  for (let i = 0; i < count; i++) {
    const t = rand();
    const x0 = (0.08 + rand() * 0.06) * w;
    const y0 = isHind
      ? (0.48 + t * 0.30) * h
      : (0.41 + t * 0.095) * h;
    const ang = isHind
      ? 0.22 + t * 1.05 + (rand() - 0.5) * 0.24
      : -0.38 + t * 0.58 + (rand() - 0.5) * 0.22;
    const len = (0.028 + rand() * 0.056) * h * (1 - t * 0.38);
    ctx.strokeStyle = rand() > 0.44 ? colorA : colorB;
    ctx.lineWidth = (0.0016 + rand() * 0.0016) * h;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(
      x0 + Math.cos(ang - 0.07) * len * 0.55,
      y0 + Math.sin(ang - 0.07) * len * 0.55,
      x0 + Math.cos(ang) * len,
      y0 + Math.sin(ang) * len
    );
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Plush Continuous Checkered Fringe (IDENTICAL Alpha Mask on all 3 textures!)
// ---------------------------------------------------------------------------

/**
 * Build deterministic continuous fringe polygon + silky feather cilia for
 * forewing and hindwing, plus check-bar intervals at vein tips.
 */
function buildFringeGeometry(w, h) {
  const rand = mulberry32(88317);

  // Vein-tip check centers along forewing and hindwing outer margins
  const fwChecks = [0.15, 0.32, 0.49, 0.66, 0.82, 0.95];
  const hwChecks = [0.06, 0.19, 0.33, 0.47, 0.60, 0.73, 0.85];

  function buildWingFringe(samples, checkCenters, maxLenFrac, checkHalfWidth) {
    const innerPts = [];
    const outerPts = [];
    const checkFlags = [];
    const wisps = [];

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const u = i / (samples.length - 1);
      // Soft feather taper at extreme ends of the margin
      const endTaper = Math.sin(Math.min(1, Math.max(0.06, u)) * Math.PI * 0.96);
      const microWave = 1 + (rand() - 0.5) * 0.10 + Math.sin(u * 48) * 0.03;
      const len = maxLenFrac * (0.48 + 0.52 * endTaper) * microWave * h;

      let dMin = 1;
      for (const c of checkCenters) dMin = Math.min(dMin, Math.abs(u - c));
      const isDark = dMin < checkHalfWidth;

      innerPts.push([s.x - s.nx * 0.004 * h, s.y - s.ny * 0.004 * h]);
      outerPts.push([s.x + s.nx * len, s.y + s.ny * len]);
      checkFlags.push(isDark);

      // Subtle feathery edge wisps along outer boundary (tiny silky hairs)
      if (i > 1 && i < samples.length - 2) {
        const wLen = len * (1.06 + rand() * 0.14);
        wisps.push({
          x0: s.x + s.nx * len * 0.4,
          y0: s.y + s.ny * len * 0.4,
          x1: s.x + s.nx * wLen,
          y1: s.y + s.ny * wLen,
          width: (0.0026 + rand() * 0.0014) * h,
          isDark,
        });
      }
    }
    return { innerPts, outerPts, checkFlags, wisps };
  }

  return {
    fw: buildWingFringe(getForewingOuterSamples(w, h, 96), fwChecks, 0.022, 0.030),
    hw: buildWingFringe(getHindwingOuterSamples(w, h, 112), hwChecks, 0.024, 0.028),
  };
}

/**
 * Trace the smooth plush fringe band polygon.
 */
function traceFringeBand(ctx, fg) {
  ctx.beginPath();
  ctx.moveTo(fg.innerPts[0][0], fg.innerPts[0][1]);
  for (let i = 1; i < fg.innerPts.length; i++) {
    ctx.lineTo(fg.innerPts[i][0], fg.innerPts[i][1]);
  }
  for (let i = fg.outerPts.length - 1; i >= 0; i--) {
    ctx.lineTo(fg.outerPts[i][0], fg.outerPts[i][1]);
  }
  ctx.closePath();
}

/**
 * Paint the plush, silky checkered outer fringe for one wing ('fw' or 'hw').
 */
function paintFringe(ctx, fg, whiteColor, darkColor, checkOpacity = 0.92) {
  ctx.save();

  // 1. Continuous soft warm-white velvety fringe ribbon
  traceFringeBand(ctx, fg);
  ctx.fillStyle = whiteColor;
  ctx.fill();

  // 2. Checkered dark scale bars clipped cleanly inside the fringe ribbon
  ctx.save();
  traceFringeBand(ctx, fg);
  ctx.clip();
  ctx.globalAlpha = checkOpacity;
  ctx.fillStyle = darkColor;

  let runStart = -1;
  for (let i = 0; i <= fg.checkFlags.length; i++) {
    const dark = i < fg.checkFlags.length && fg.checkFlags[i];
    if (dark && runStart < 0) runStart = i;
    if (!dark && runStart >= 0) {
      const a = Math.max(0, runStart);
      const b = i - 1;
      ctx.beginPath();
      ctx.moveTo(fg.innerPts[a][0], fg.innerPts[a][1]);
      for (let k = a + 1; k <= b; k++) ctx.lineTo(fg.innerPts[k][0], fg.innerPts[k][1]);
      for (let k = b; k >= a; k--) ctx.lineTo(fg.outerPts[k][0], fg.outerPts[k][1]);
      ctx.closePath();
      ctx.fill();
      runStart = -1;
    }
  }
  ctx.restore();

  // 3. Fine feathery edge cilia extending softly along the fringe tip
  ctx.lineCap = 'round';
  for (const w of fg.wisps) {
    ctx.strokeStyle = w.isDark ? darkColor : whiteColor;
    ctx.globalAlpha = w.isDark ? checkOpacity * 0.92 : 0.94;
    ctx.lineWidth = w.width;
    ctx.beginPath();
    ctx.moveTo(w.x0, w.y0);
    ctx.lineTo(w.x1, w.y1);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Build a solid alpha silhouette canvas matching the exact union of
 * hindwing + forewing + plush fringe ribbons + feather wisps.
 * Every texture is alpha-locked directly to this master silhouette so
 * maleDorsal, femaleDorsal, and ventral match pixel-for-pixel (0 alpha diff!).
 */
function buildMasterSilhouette(w, h, fringeGeo) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';

  for (const fg of [fringeGeo.hw, fringeGeo.fw]) {
    traceFringeBand(ctx, fg);
    ctx.fill();
    for (const wp of fg.wisps) {
      ctx.lineWidth = wp.width;
      ctx.beginPath();
      ctx.moveTo(wp.x0, wp.y0);
      ctx.lineTo(wp.x1, wp.y1);
      ctx.stroke();
    }
  }
  traceHindwing(ctx, w, h);
  ctx.fill();
  traceForewing(ctx, w, h);
  ctx.fill();

  return c;
}

/**
 * Copy the exact alpha channel of masterSilhouette onto wingCanvas so dorsal
 * and ventral textures have 100% pixel-identical silhouettes with zero mismatch.
 */
function enforceExactSilhouette(wingCanvas, silhouetteCanvas) {
  const w = wingCanvas.width;
  const h = wingCanvas.height;
  const wCtx = wingCanvas.getContext('2d');
  const sCtx = silhouetteCanvas.getContext('2d');
  const wImg = wCtx.getImageData(0, 0, w, h);
  const sImg = sCtx.getImageData(0, 0, w, h);
  const wd = wImg.data;
  const sd = sImg.data;
  for (let i = 3; i < wd.length; i += 4) {
    wd[i] = sd[i];
  }
  wCtx.putImageData(wImg, 0, 0);
  return wingCanvas;
}

/**
 * Stroke a crisp dark marginal hairline along outer curves.
 */
function strokeMarginLine(ctx, samples, color, lineWidth) {
  if (!samples.length) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(samples[0].x, samples[0].y);
  for (let i = 1; i < samples.length; i++) {
    ctx.lineTo(samples[i].x, samples[i].y);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw an organic hand-painted rounded-square spot (signature Euphilotes ventral mark)
 * with a soft chalky pale halo.
 */
function paintSquareSpot(ctx, cx, cy, rx, ry, angle, haloColor, spotColor, rand) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  const traceBlob = (sx, sy) => {
    ctx.beginPath();
    const n = 16;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const signC = ca >= 0 ? 1 : -1;
      const signS = sa >= 0 ? 1 : -1;
      const wob = 1 + Math.sin(a * 3 + cx) * 0.045;
      const px = signC * Math.pow(Math.abs(ca), 0.62) * sx * wob;
      const py = signS * Math.pow(Math.abs(sa), 0.62) * sy * wob;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  if (haloColor) {
    traceBlob(rx * 1.28, ry * 1.28);
    ctx.fillStyle = haloColor;
    ctx.fill();
  }

  traceBlob(rx, ry);
  const grad = ctx.createRadialGradient(-rx * 0.16, -ry * 0.16, rx * 0.1, 0, 0, Math.max(rx, ry) * 1.15);
  grad.addColorStop(0, '#322b26');
  grad.addColorStop(0.62, spotColor);
  grad.addColorStop(1, '#1a1614');
  ctx.fillStyle = grad;
  ctx.fill();

  if (rand) {
    ctx.fillStyle = 'rgba(20, 16, 14, 0.24)';
    ctx.beginPath();
    ctx.arc((rand() - 0.5) * rx * 0.3, (rand() - 0.5) * ry * 0.3, Math.min(rx, ry) * 0.52, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 1. MALE DORSAL PAINTER (Matches allyni_md.jpg & allyni_md2.jpg)
// ---------------------------------------------------------------------------
function paintMaleDorsal(w, h, fringeGeo) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const fwOuter = getForewingOuterSamples(w, h, 96);
  const hwOuter = getHindwingOuterSamples(w, h, 112);
  const fwVeins = getForewingVeins(w, h);
  const hwVeins = getHindwingVeins(w, h);
  const grainPat = ctx.createPattern(getWingGrainCanvas(), 'repeat');

  // --- HINDWING FIRST ---
  paintFringe(ctx, fringeGeo.hw, '#f4f0e6', '#3d332d', 0.78);

  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();

  // Silvery violet-periwinkle / cerulean-slate blue ground
  const hwGrad = ctx.createRadialGradient(
    0.16 * w, 0.55 * h, 0.04 * h,
    0.45 * w, 0.70 * h, 0.50 * h
  );
  hwGrad.addColorStop(0.0, '#8ba9d6');
  hwGrad.addColorStop(0.30, '#6e8cc0');
  hwGrad.addColorStop(0.62, '#5c78a9');
  hwGrad.addColorStop(0.84, '#4e5b82');
  hwGrad.addColorStop(1.0, '#3a312c');
  ctx.fillStyle = hwGrad;
  ctx.fillRect(0, 0, w, h);

  // Luminous violet-lilac shimmer above the hindwing orange aurora (visible in allyni_md2.jpg)
  paintWatercolorWash(ctx, 0.44 * w, 0.76 * h, 0.24 * h, 'rgba(138, 134, 198, 0.34)', 'rgba(138, 134, 198, 0)');
  paintWatercolorWash(ctx, 0.26 * w, 0.61 * h, 0.20 * h, 'rgba(174, 200, 236, 0.30)', 'rgba(174, 200, 236, 0)');

  // Broad smoky charcoal-brown outer border feathered softly inward
  ctx.save();
  ctx.strokeStyle = '#3f3530';
  ctx.lineWidth = 0.115 * h;
  ctx.lineJoin = 'round';
  ctx.filter = `blur(${(0.018 * h).toFixed(1)}px)`;
  traceHindwing(ctx, w, h);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  // Smoky brown shading along costal edge under forewing overlap
  const costalShade = ctx.createLinearGradient(0.40 * w, 0.46 * h, 0.48 * w, 0.64 * h);
  costalShade.addColorStop(0, 'rgba(48, 39, 35, 0.90)');
  costalShade.addColorStop(0.55, 'rgba(60, 49, 43, 0.48)');
  costalShade.addColorStop(1, 'rgba(60, 49, 43, 0)');
  ctx.fillStyle = costalShade;
  ctx.fillRect(0.14 * w, 0.45 * h, 0.70 * w, 0.22 * h);

  // Deeper charcoal-brown outer margin core
  ctx.save();
  ctx.strokeStyle = '#362d28';
  ctx.lineWidth = 0.052 * h;
  traceHindwing(ctx, w, h);
  ctx.stroke();
  ctx.restore();

  // Signature MALE warm burnt-amber / tangerine-orange scalloped band along posterior margin
  ctx.save();
  const auroraStart = Math.floor(hwOuter.length * 0.44);
  const auroraEnd = Math.floor(hwOuter.length * 0.86);
  const bandOuter = [];
  const bandInner = [];
  for (let i = auroraStart; i <= auroraEnd; i++) {
    const p = hwOuter[i];
    const t = (i - auroraStart) / (auroraEnd - auroraStart);
    const env = Math.pow(Math.sin(t * Math.PI), 0.85);
    const scallop = 0.82 + 0.18 * Math.abs(Math.sin(t * Math.PI * 3.5));
    const innerDepth = (0.044 + 0.050 * env * scallop) * h;
    const outerDepth = 0.022 * h;
    bandOuter.push([p.x - p.nx * outerDepth, p.y - p.ny * outerDepth]);
    bandInner.push([p.x - p.nx * innerDepth, p.y - p.ny * innerDepth]);
  }

  const orangeGrad = ctx.createLinearGradient(0.68 * w, 0.78 * h, 0.24 * w, 0.90 * h);
  orangeGrad.addColorStop(0.0, 'rgba(198, 96, 28, 0.60)');
  orangeGrad.addColorStop(0.24, '#d97222');
  orangeGrad.addColorStop(0.56, '#ec923a');
  orangeGrad.addColorStop(0.84, '#e07b26');
  orangeGrad.addColorStop(1.0, 'rgba(190, 92, 26, 0.55)');

  // Soft amber watercolor feather halo on inner edge
  ctx.save();
  ctx.filter = `blur(${(0.008 * h).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.moveTo(bandOuter[0][0], bandOuter[0][1]);
  for (let i = 1; i < bandOuter.length; i++) ctx.lineTo(bandOuter[i][0], bandOuter[i][1]);
  for (let i = bandInner.length - 1; i >= 0; i--) ctx.lineTo(bandInner[i][0], bandInner[i][1]);
  ctx.closePath();
  ctx.fillStyle = 'rgba(218, 112, 34, 0.75)';
  ctx.fill();
  ctx.filter = 'none';
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(bandOuter[0][0], bandOuter[0][1]);
  for (let i = 1; i < bandOuter.length; i++) ctx.lineTo(bandOuter[i][0], bandOuter[i][1]);
  for (let i = bandInner.length - 1; i >= 0; i--) ctx.lineTo(bandInner[i][0], bandInner[i][1]);
  ctx.closePath();
  ctx.fillStyle = orangeGrad;
  ctx.fill();

  // Warm apricot center luminance
  ctx.save();
  ctx.filter = `blur(${(0.006 * h).toFixed(1)}px)`;
  ctx.strokeStyle = 'rgba(249, 178, 92, 0.62)';
  ctx.lineWidth = 0.018 * h;
  ctx.beginPath();
  for (let i = 4; i < bandInner.length - 4; i++) {
    const mx = (bandOuter[i][0] + bandInner[i][0]) * 0.5;
    const my = (bandOuter[i][1] + bandInner[i][1]) * 0.5;
    if (i === 4) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  // Subtle dark marginal dots framed along outer rim
  for (const frac of [0.48, 0.59, 0.70, 0.81]) {
    const p = hwOuter[Math.floor(hwOuter.length * frac)];
    ctx.fillStyle = 'rgba(34, 27, 23, 0.78)';
    ctx.beginPath();
    ctx.arc(p.x - p.nx * 0.017 * h, p.y - p.ny * 0.017 * h, 0.0115 * h, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle fine dark venation
  drawVeins(ctx, hwVeins, 'rgba(38, 43, 58, 0.38)', 0.0024 * h);

  // Delicate painted scale grain
  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.50 * h,
    'rgba(184, 208, 244, 0.20)',
    'rgba(46, 54, 76, 0.16)',
    1041, 480
  );

  // Silky pale-blue basal hairs near thorax
  paintBasalHairs(ctx, w, h, 'rgba(162, 192, 232, 0.44)', 'rgba(94, 120, 160, 0.34)', 1042, true);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, hwOuter, '#26201c', 0.0055 * h);
  ctx.restore();

  // --- FOREWING SECOND ---
  // Contact shadow onto hindwing overlap
  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(26, 22, 20, 0.32)';
  ctx.lineWidth = 0.015 * h;
  ctx.filter = `blur(${(0.005 * h).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.moveTo(0.10 * w, 0.498 * h);
  ctx.bezierCurveTo(0.35 * w, 0.502 * h, 0.62 * w, 0.496 * h, 0.78 * w, 0.470 * h);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  paintFringe(ctx, fringeGeo.fw, '#f5f2ea', '#3a302b', 0.80);

  ctx.save();
  traceForewing(ctx, w, h);
  ctx.clip();

  // Silvery violet-periwinkle / cerulean-slate blue ground
  const fwGrad = ctx.createRadialGradient(
    0.16 * w, 0.45 * h, 0.03 * h,
    0.56 * w, 0.32 * h, 0.66 * h
  );
  fwGrad.addColorStop(0.0, '#8baad7');
  fwGrad.addColorStop(0.28, '#7290c1');
  fwGrad.addColorStop(0.58, '#5d79aa');
  fwGrad.addColorStop(0.82, '#4a5c82');
  fwGrad.addColorStop(1.0, '#372f2c');
  ctx.fillStyle = fwGrad;
  ctx.fillRect(0, 0, w, h);

  paintWatercolorWash(ctx, 0.42 * w, 0.36 * h, 0.24 * h, 'rgba(140, 166, 216, 0.28)', 'rgba(140, 166, 216, 0)');
  paintWatercolorWash(ctx, 0.64 * w, 0.24 * h, 0.18 * h, 'rgba(116, 128, 184, 0.22)', 'rgba(116, 128, 184, 0)');

  // Broad dark smoky charcoal-brown outer border feathered inward
  ctx.save();
  ctx.filter = `blur(${(0.018 * h).toFixed(1)}px)`;
  ctx.strokeStyle = '#3d332e';
  ctx.lineWidth = 0.135 * h;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(fwOuter[0].x, fwOuter[0].y);
  for (let i = 1; i < fwOuter.length; i++) ctx.lineTo(fwOuter[i].x, fwOuter[i].y);
  ctx.stroke();

  // Narrow dark smoky costal trim
  ctx.strokeStyle = '#403630';
  ctx.lineWidth = 0.030 * h;
  ctx.beginPath();
  ctx.moveTo(0.08 * w, 0.43 * h);
  ctx.bezierCurveTo(0.29 * w, 0.27 * h, 0.61 * w, 0.115 * h, 0.855 * w, 0.088 * h);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  // Deeper charcoal-brown outer rim core
  ctx.save();
  ctx.strokeStyle = '#342c28';
  ctx.lineWidth = 0.060 * h;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(fwOuter[0].x, fwOuter[0].y);
  for (let i = 1; i < fwOuter.length; i++) ctx.lineTo(fwOuter[i].x, fwOuter[i].y);
  ctx.stroke();
  ctx.restore();

  // Faint dark discal cell-end bar
  ctx.save();
  ctx.strokeStyle = 'rgba(44, 42, 54, 0.36)';
  ctx.lineWidth = 0.0075 * h;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0.49 * w, 0.296 * h);
  ctx.lineTo(0.514 * w, 0.352 * h);
  ctx.stroke();
  ctx.restore();

  // Fine subtle dark venation
  drawVeins(ctx, fwVeins, 'rgba(38, 42, 56, 0.40)', 0.0024 * h);

  // Silvery-white costal leading-edge sheen
  ctx.save();
  ctx.strokeStyle = 'rgba(232, 238, 246, 0.42)';
  ctx.lineWidth = 0.004 * h;
  ctx.beginPath();
  ctx.moveTo(0.14 * w, 0.388 * h);
  ctx.bezierCurveTo(0.32 * w, 0.255 * h, 0.61 * w, 0.118 * h, 0.83 * w, 0.094 * h);
  ctx.stroke();
  ctx.restore();

  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.46 * h,
    'rgba(188, 212, 246, 0.20)',
    'rgba(46, 52, 72, 0.16)',
    1051, 520
  );
  paintBasalHairs(ctx, w, h, 'rgba(166, 196, 236, 0.46)', 'rgba(98, 124, 166, 0.34)', 1052, false);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, fwOuter, '#241e1b', 0.0055 * h);
  ctx.restore();

  return c;
}

// ---------------------------------------------------------------------------
// 2. FEMALE DORSAL PAINTER (Matches allyni_fd.jpg)
// ---------------------------------------------------------------------------
function paintFemaleDorsal(w, h, fringeGeo) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const fwOuter = getForewingOuterSamples(w, h, 96);
  const hwOuter = getHindwingOuterSamples(w, h, 112);
  const fwVeins = getForewingVeins(w, h);
  const hwVeins = getHindwingVeins(w, h);
  const grainPat = ctx.createPattern(getWingGrainCanvas(), 'repeat');

  // --- HINDWING FIRST ---
  paintFringe(ctx, fringeGeo.hw, '#f3efe6', '#3d332d', 0.72);

  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();

  // Velvety warm smoky brown ground
  const hwGrad = ctx.createRadialGradient(
    0.20 * w, 0.58 * h, 0.04 * h,
    0.48 * w, 0.72 * h, 0.52 * h
  );
  hwGrad.addColorStop(0.0, '#62544b');
  hwGrad.addColorStop(0.38, '#5a4b42');
  hwGrad.addColorStop(0.74, '#4b3e37');
  hwGrad.addColorStop(1.0, '#392f2a');
  ctx.fillStyle = hwGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft warm bronze sheen & dusty slate-blue basal scales near thorax
  paintWatercolorWash(ctx, 0.44 * w, 0.66 * h, 0.22 * h, 'rgba(140, 114, 88, 0.24)', 'rgba(140, 114, 88, 0)');
  paintWatercolorWash(ctx, 0.16 * w, 0.56 * h, 0.16 * h, 'rgba(104, 128, 162, 0.34)', 'rgba(104, 128, 162, 0)');

  // BOLD bright tangerine-orange crescent band across posterior margin of upper hindwing
  ctx.save();
  const auroraStart = Math.floor(hwOuter.length * 0.28);
  const auroraEnd = Math.floor(hwOuter.length * 0.90);
  const bandOuter = [];
  const bandInner = [];
  for (let i = auroraStart; i <= auroraEnd; i++) {
    const p = hwOuter[i];
    const t = (i - auroraStart) / (auroraEnd - auroraStart);
    const env = Math.pow(Math.sin(t * Math.PI), 0.72);
    const scallop = 0.87 + 0.13 * Math.abs(Math.sin(t * Math.PI * 4.5));
    const innerDepth = (0.042 + 0.094 * env * scallop) * h;
    const outerDepth = 0.022 * h;
    bandOuter.push([p.x - p.nx * outerDepth, p.y - p.ny * outerDepth]);
    bandInner.push([p.x - p.nx * innerDepth, p.y - p.ny * innerDepth]);
  }

  const fOrangeGrad = ctx.createLinearGradient(0.75 * w, 0.68 * h, 0.22 * w, 0.90 * h);
  fOrangeGrad.addColorStop(0.0, '#d67422');
  fOrangeGrad.addColorStop(0.25, '#ea8727');
  fOrangeGrad.addColorStop(0.55, '#f5a13b');
  fOrangeGrad.addColorStop(0.82, '#ee902d');
  fOrangeGrad.addColorStop(1.0, '#cf6c1e');

  // Soft watercolor feather on inner edge of orange band
  ctx.save();
  ctx.filter = `blur(${(0.010 * h).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.moveTo(bandOuter[0][0], bandOuter[0][1]);
  for (let i = 1; i < bandOuter.length; i++) ctx.lineTo(bandOuter[i][0], bandOuter[i][1]);
  for (let i = bandInner.length - 1; i >= 0; i--) ctx.lineTo(bandInner[i][0], bandInner[i][1]);
  ctx.closePath();
  ctx.fillStyle = 'rgba(232, 132, 38, 0.74)';
  ctx.fill();
  ctx.filter = 'none';
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(bandOuter[0][0], bandOuter[0][1]);
  for (let i = 1; i < bandOuter.length; i++) ctx.lineTo(bandOuter[i][0], bandOuter[i][1]);
  for (let i = bandInner.length - 1; i >= 0; i--) ctx.lineTo(bandInner[i][0], bandInner[i][1]);
  ctx.closePath();
  ctx.fillStyle = fOrangeGrad;
  ctx.fill();

  // Warm apricot inner luminance
  ctx.save();
  ctx.filter = `blur(${(0.007 * h).toFixed(1)}px)`;
  ctx.strokeStyle = 'rgba(252, 196, 98, 0.64)';
  ctx.lineWidth = 0.028 * h;
  ctx.beginPath();
  for (let i = 6; i < bandInner.length - 6; i++) {
    const mx = bandOuter[i][0] * 0.45 + bandInner[i][0] * 0.55;
    const my = bandOuter[i][1] * 0.45 + bandInner[i][1] * 0.55;
    if (i === 6) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  // Thin dark espresso rim + subtle dark marginal dots
  ctx.strokeStyle = '#312722';
  ctx.lineWidth = 0.026 * h;
  traceHindwing(ctx, w, h);
  ctx.stroke();

  for (const frac of [0.38, 0.50, 0.62, 0.74, 0.85]) {
    const p = hwOuter[Math.floor(hwOuter.length * frac)];
    ctx.fillStyle = 'rgba(34, 27, 23, 0.80)';
    ctx.beginPath();
    ctx.arc(p.x - p.nx * 0.017 * h, p.y - p.ny * 0.017 * h, 0.0115 * h, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Whisper-fine dark veins
  drawVeins(ctx, hwVeins, 'rgba(46, 36, 31, 0.34)', 0.0023 * h);

  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.50 * h,
    'rgba(168, 140, 112, 0.16)',
    'rgba(44, 34, 28, 0.16)',
    2041, 480
  );
  paintBasalHairs(ctx, w, h, 'rgba(116, 138, 168, 0.36)', 'rgba(104, 92, 82, 0.34)', 2042, true);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, hwOuter, '#261f1b', 0.0055 * h);
  ctx.restore();

  // --- FOREWING SECOND ---
  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(24, 18, 16, 0.32)';
  ctx.lineWidth = 0.015 * h;
  ctx.filter = `blur(${(0.005 * h).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.moveTo(0.10 * w, 0.498 * h);
  ctx.bezierCurveTo(0.35 * w, 0.502 * h, 0.62 * w, 0.496 * h, 0.78 * w, 0.470 * h);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  paintFringe(ctx, fringeGeo.fw, '#f3efe6', '#3d332d', 0.72);

  ctx.save();
  traceForewing(ctx, w, h);
  ctx.clip();

  // Velvety warm smoky brown with soft golden-bronze sheen
  const fwGrad = ctx.createRadialGradient(
    0.46 * w, 0.32 * h, 0.04 * h,
    0.50 * w, 0.32 * h, 0.62 * h
  );
  fwGrad.addColorStop(0.0, '#725f51');
  fwGrad.addColorStop(0.45, '#5c4c42');
  fwGrad.addColorStop(0.80, '#493c35');
  fwGrad.addColorStop(1.0, '#392f2a');
  ctx.fillStyle = fwGrad;
  ctx.fillRect(0, 0, w, h);

  paintWatercolorWash(ctx, 0.56 * w, 0.28 * h, 0.24 * h, 'rgba(158, 128, 96, 0.26)', 'rgba(158, 128, 96, 0)');
  paintWatercolorWash(ctx, 0.14 * w, 0.45 * h, 0.15 * h, 'rgba(104, 128, 162, 0.34)', 'rgba(104, 128, 162, 0)');

  // Soft smoky darker border
  ctx.save();
  ctx.filter = `blur(${(0.014 * h).toFixed(1)}px)`;
  ctx.strokeStyle = '#372e29';
  ctx.lineWidth = 0.078 * h;
  ctx.beginPath();
  ctx.moveTo(fwOuter[0].x, fwOuter[0].y);
  for (let i = 1; i < fwOuter.length; i++) ctx.lineTo(fwOuter[i].x, fwOuter[i].y);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  // Faint darker discal cell-end mark
  ctx.save();
  ctx.strokeStyle = 'rgba(42, 33, 28, 0.38)';
  ctx.lineWidth = 0.0075 * h;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0.49 * w, 0.296 * h);
  ctx.lineTo(0.514 * w, 0.352 * h);
  ctx.stroke();
  ctx.restore();

  drawVeins(ctx, fwVeins, 'rgba(48, 38, 33, 0.36)', 0.0023 * h);

  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.46 * h,
    'rgba(176, 148, 120, 0.18)',
    'rgba(44, 35, 30, 0.18)',
    2051, 520
  );
  paintBasalHairs(ctx, w, h, 'rgba(120, 142, 174, 0.38)', 'rgba(102, 88, 78, 0.34)', 2052, false);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, fwOuter, '#261f1b', 0.0055 * h);
  ctx.restore();

  return c;
}

// ---------------------------------------------------------------------------
// 3. VENTRAL UNDERSIDE PAINTER (Matches allyni_v1.jpg)
// ---------------------------------------------------------------------------
function paintVentral(w, h, fringeGeo) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const fwOuter = getForewingOuterSamples(w, h, 96);
  const hwOuter = getHindwingOuterSamples(w, h, 112);
  const fwVeins = getForewingVeins(w, h);
  const hwVeins = getHindwingVeins(w, h);
  const grainPat = ctx.createPattern(getWingGrainCanvas(), 'repeat');
  const rand = mulberry32(30911);

  const haloCol = 'rgba(249, 247, 240, 0.78)';
  const spotCol = '#241f1c';

  // --- HINDWING FIRST ---
  // Strongly checkered white-and-black outer fringe
  paintFringe(ctx, fringeGeo.hw, '#f7f5ee', '#241f1c', 0.96);

  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();

  // Chalky warm pearl-gray / pale ash-cream ground
  const hwGrad = ctx.createRadialGradient(
    0.16 * w, 0.56 * h, 0.03 * h,
    0.50 * w, 0.72 * h, 0.55 * h
  );
  hwGrad.addColorStop(0.0, '#9fa4a8');
  hwGrad.addColorStop(0.24, '#c7c3ba');
  hwGrad.addColorStop(0.55, '#dcd8cf');
  hwGrad.addColorStop(0.86, '#e6e2da');
  hwGrad.addColorStop(1.0, '#d6d1c7');
  ctx.fillStyle = hwGrad;
  ctx.fillRect(0, 0, w, h);

  paintWatercolorWash(ctx, 0.58 * w, 0.66 * h, 0.24 * h, 'rgba(246, 242, 234, 0.45)', 'rgba(246, 242, 234, 0)');
  paintWatercolorWash(ctx, 0.18 * w, 0.68 * h, 0.20 * h, 'rgba(132, 138, 144, 0.34)', 'rgba(132, 138, 144, 0)');

  drawVeins(ctx, hwVeins, 'rgba(164, 158, 148, 0.36)', 0.0020 * h);

  // --- HINDWING VIVID CONTINUOUS WAVY TANGERINE-ORANGE SUBMARGINAL AURORA ---
  ctx.save();
  const auroraStart = Math.floor(hwOuter.length * 0.26);
  const auroraEnd = Math.floor(hwOuter.length * 0.87);
  const outerPts = [];
  const innerPts = [];
  for (let i = auroraStart; i <= auroraEnd; i++) {
    const p = hwOuter[i];
    const t = (i - auroraStart) / (auroraEnd - auroraStart);
    const env = Math.pow(Math.sin(t * Math.PI), 0.55);
    const wave = Math.sin(t * Math.PI * 5);
    const outOff = (0.044 + 0.008 * Math.abs(wave)) * h;
    const inOff = (0.084 + 0.030 * env + 0.013 * Math.abs(wave)) * h;
    outerPts.push([p.x - p.nx * outOff, p.y - p.ny * outOff]);
    innerPts.push([p.x - p.nx * inOff, p.y - p.ny * inOff]);
  }

  ctx.beginPath();
  ctx.moveTo(outerPts[0][0], outerPts[0][1]);
  for (let i = 1; i < outerPts.length; i++) ctx.lineTo(outerPts[i][0], outerPts[i][1]);
  for (let i = innerPts.length - 1; i >= 0; i--) ctx.lineTo(innerPts[i][0], innerPts[i][1]);
  ctx.closePath();

  const vOrangeGrad = ctx.createLinearGradient(0.78 * w, 0.62 * h, 0.26 * w, 0.90 * h);
  vOrangeGrad.addColorStop(0.0, '#e37320');
  vOrangeGrad.addColorStop(0.35, '#ee872a');
  vOrangeGrad.addColorStop(0.65, '#f49635');
  vOrangeGrad.addColorStop(1.0, '#df6e1e');
  ctx.fillStyle = vOrangeGrad;
  ctx.fill();

  // Warm luminous apricot center along the aurora wave
  ctx.strokeStyle = 'rgba(252, 188, 98, 0.52)';
  ctx.lineWidth = 0.015 * h;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 4; i < outerPts.length - 4; i++) {
    const mx = (outerPts[i][0] + innerPts[i][0]) * 0.5;
    const my = (outerPts[i][1] + innerPts[i][1]) * 0.5;
    if (i === 4) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();

  // 5–6 neat, individual dark charcoal chevrons/lunules capping the INSIDE of the orange wave
  // + 5–6 crisp round charcoal-black marginal dots sitting OUTSIDE the orange wave!
  const hwCellFracs = [0.30, 0.42, 0.54, 0.66, 0.77, 0.87];
  for (let idx = 0; idx < hwCellFracs.length; idx++) {
    const f = hwCellFracs[idx];
    const sIdx = Math.min(hwOuter.length - 1, Math.floor(hwOuter.length * f));
    const p = hwOuter[sIdx];
    const tx = -p.ny;
    const ty = p.nx;
    const env = Math.sin(((idx + 0.5) / hwCellFracs.length) * Math.PI);

    // Individual crescent/chevron cap hugging the proximal scallop of the orange band
    const chevDist = (0.095 + 0.020 * env) * h;
    const cx = p.x - p.nx * chevDist;
    const cy = p.y - p.ny * chevDist;
    const span = (0.017 + 0.004 * env) * h;
    const tipPush = 0.014 * h;

    // Filled dainty crescent-chevron lunule (matches allyni_v1.jpg!)
    ctx.fillStyle = '#221d1a';
    ctx.beginPath();
    ctx.moveTo(cx - tx * span + p.nx * 0.006 * h, cy - ty * span + p.ny * 0.006 * h);
    ctx.quadraticCurveTo(
      cx - p.nx * (tipPush * 1.25),
      cy - p.ny * (tipPush * 1.25),
      cx + tx * span + p.nx * 0.006 * h,
      cy + ty * span + p.ny * 0.006 * h
    );
    ctx.quadraticCurveTo(
      cx - p.nx * (tipPush * 0.25),
      cy - p.ny * (tipPush * 0.25),
      cx - tx * span + p.nx * 0.006 * h,
      cy - ty * span + p.ny * 0.006 * h
    );
    ctx.closePath();
    ctx.fill();

    // Outer bold round charcoal-black marginal dot
    const dotDist = 0.028 * h;
    const dx = p.x - p.nx * dotDist;
    const dy = p.y - p.ny * dotDist;
    const dotR = (idx === 5 ? 0.0135 : 0.015 + 0.0022 * env) * h;
    paintSquareSpot(
      ctx, dx, dy,
      dotR * (idx === 5 ? 1.22 : 1.04),
      dotR * (idx === 5 ? 0.84 : 0.96),
      Math.atan2(p.ny, p.nx),
      'rgba(246, 243, 236, 0.70)',
      '#201b18',
      rand
    );
  }
  ctx.restore();

  // --- HINDWING BASAL, DISCAL & POSTMEDIAN BLACK SPOTS (clean gap above chevrons!) ---
  const hwBasalSpots = [
    [0.275, 0.538, 0.016, 0.014, 0.15],
    [0.225, 0.612, 0.017, 0.015, -0.10],
    [0.195, 0.708, 0.015, 0.014, 0.20],
  ];
  for (const [ux, uy, rx, ry, ang] of hwBasalSpots) {
    paintSquareSpot(ctx, ux * w, uy * h, rx * h, ry * h, ang, haloCol, spotCol, rand);
  }

  // Discal cell-end bar at center of hindwing
  paintSquareSpot(ctx, 0.375 * w, 0.618 * h, 0.014 * h, 0.024 * h, 0.28, haloCol, spotCol, rand);

  // Curving postmedian arc of 7 bold square/oval charcoal-black spots with clean pearl-gray
  // separation from the orange aurora chevrons (matching allyni_v1.jpg!)
  const hwPostmedian = [
    [0.525, 0.520, 0.019, 0.017, 0.15],
    [0.592, 0.568, 0.021, 0.018, 0.32],
    [0.576, 0.630, 0.020, 0.018, 0.48],
    [0.528, 0.686, 0.020, 0.018, 0.58],
    [0.456, 0.730, 0.019, 0.017, 0.40],
    [0.374, 0.758, 0.018, 0.016, 0.18],
    [0.282, 0.768, 0.016, 0.015, -0.12],
  ];
  for (const [ux, uy, rx, ry, ang] of hwPostmedian) {
    paintSquareSpot(ctx, ux * w, uy * h, rx * h, ry * h, ang, haloCol, spotCol, rand);
  }

  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.50 * h,
    'rgba(252, 250, 244, 0.22)',
    'rgba(116, 114, 110, 0.13)',
    3041, 400
  );
  paintBasalHairs(ctx, w, h, 'rgba(186, 190, 194, 0.54)', 'rgba(118, 124, 130, 0.40)', 3042, true);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, hwOuter, '#26211d', 0.0058 * h);
  ctx.restore();

  // --- FOREWING SECOND ---
  ctx.save();
  traceHindwing(ctx, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(42, 38, 34, 0.22)';
  ctx.lineWidth = 0.014 * h;
  ctx.filter = `blur(${(0.004 * h).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.moveTo(0.10 * w, 0.498 * h);
  ctx.bezierCurveTo(0.35 * w, 0.502 * h, 0.62 * w, 0.496 * h, 0.78 * w, 0.470 * h);
  ctx.stroke();
  ctx.filter = 'none';
  ctx.restore();

  paintFringe(ctx, fringeGeo.fw, '#f7f5ee', '#241f1c', 0.96);

  ctx.save();
  traceForewing(ctx, w, h);
  ctx.clip();

  // Chalky warm pearl-gray / bone-ash ground
  const fwGrad = ctx.createRadialGradient(
    0.14 * w, 0.46 * h, 0.03 * h,
    0.58 * w, 0.30 * h, 0.66 * h
  );
  fwGrad.addColorStop(0.0, '#a4a7aa');
  fwGrad.addColorStop(0.22, '#cbc6bc');
  fwGrad.addColorStop(0.54, '#e1ddd4');
  fwGrad.addColorStop(0.86, '#ebe7df');
  fwGrad.addColorStop(1.0, '#d8d3c9');
  ctx.fillStyle = fwGrad;
  ctx.fillRect(0, 0, w, h);

  paintWatercolorWash(ctx, 0.64 * w, 0.26 * h, 0.26 * h, 'rgba(248, 244, 236, 0.42)', 'rgba(248, 244, 236, 0)');

  drawVeins(ctx, fwVeins, 'rgba(166, 160, 150, 0.36)', 0.0020 * h);

  // --- FOREWING SIGNATURE SQUARE/RECTANGULAR CHARCOAL-BLACK SPOTS ---
  paintSquareSpot(ctx, 0.262 * w, 0.388 * h, 0.015 * h, 0.016 * h, -0.25, haloCol, spotCol, rand);
  paintSquareSpot(ctx, 0.382 * w, 0.352 * h, 0.020 * h, 0.020 * h, -0.22, haloCol, spotCol, rand);
  paintSquareSpot(ctx, 0.502 * w, 0.320 * h, 0.017 * h, 0.029 * h, -0.28, haloCol, spotCol, rand);

  // Curving postmedian arc of 6 bold square-ish charcoal-black spots
  const fwPostmedian = [
    [0.640, 0.195, 0.020, 0.018, -0.25],
    [0.715, 0.228, 0.025, 0.022, -0.18],
    [0.728, 0.288, 0.026, 0.023, -0.10],
    [0.692, 0.348, 0.025, 0.022, -0.05],
    [0.635, 0.402, 0.024, 0.021, 0.02],
    [0.578, 0.448, 0.021, 0.018, 0.08],
  ];
  for (const [ux, uy, rx, ry, ang] of fwPostmedian) {
    paintSquareSpot(ctx, ux * w, uy * h, rx * h, ry * h, ang, haloCol, spotCol, rand);
  }

  // Submarginal row of 6 dark crescents + marginal dark dashes
  const fwSubFracs = [0.16, 0.31, 0.46, 0.61, 0.75, 0.89];
  for (let idx = 0; idx < fwSubFracs.length; idx++) {
    const f = fwSubFracs[idx];
    const p = fwOuter[Math.min(fwOuter.length - 1, Math.floor(fwOuter.length * f))];
    const ang = Math.atan2(p.ny, p.nx);
    const subX = p.x - p.nx * 0.064 * h;
    const subY = p.y - p.ny * 0.064 * h;
    paintSquareSpot(
      ctx, subX, subY,
      0.011 * h, 0.016 * h,
      ang,
      'rgba(248, 245, 238, 0.60)',
      '#342e2a',
      rand
    );
    const marX = p.x - p.nx * 0.024 * h;
    const marY = p.y - p.ny * 0.024 * h;
    paintSquareSpot(
      ctx, marX, marY,
      0.0085 * h, 0.014 * h,
      ang,
      null,
      '#282320',
      rand
    );
  }

  // Subtle dark costal edging
  ctx.save();
  ctx.strokeStyle = 'rgba(72, 66, 62, 0.44)';
  ctx.lineWidth = 0.0065 * h;
  ctx.beginPath();
  ctx.moveTo(0.08 * w, 0.43 * h);
  ctx.bezierCurveTo(0.29 * w, 0.27 * h, 0.61 * w, 0.115 * h, 0.855 * w, 0.088 * h);
  ctx.stroke();
  ctx.restore();

  paintScaleTexture(
    ctx, w, h, 0.10 * w, 0.46 * h,
    'rgba(252, 250, 244, 0.22)',
    'rgba(116, 114, 110, 0.13)',
    3051, 420
  );
  paintBasalHairs(ctx, w, h, 'rgba(188, 192, 196, 0.56)', 'rgba(116, 122, 128, 0.40)', 3052, false);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grainPat;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  strokeMarginLine(ctx, fwOuter, '#26211d', 0.0058 * h);
  ctx.restore();

  return c;
}

/**
 * Generate the three aligned right-side wing textures for 3D rendering or 2D illustration.
 *
 * @param {number} [size=512] Vertical pixel resolution of each wing texture canvas.
 * @returns {{
 *   maleDorsal: HTMLCanvasElement,
 *   femaleDorsal: HTMLCanvasElement,
 *   ventral: HTMLCanvasElement,
 *   hingeU: number,
 *   midV: number
 * }}
 */
export function createWingTextures(size = 512) {
  const h = Math.max(64, Math.round(size));
  const w = Math.max(64, Math.round(h * WING_ASPECT));
  const fringeGeo = buildFringeGeometry(w, h);
  const masterSilhouette = buildMasterSilhouette(w, h, fringeGeo);

  const maleDorsal = enforceExactSilhouette(paintMaleDorsal(w, h, fringeGeo), masterSilhouette);
  const femaleDorsal = enforceExactSilhouette(paintFemaleDorsal(w, h, fringeGeo), masterSilhouette);
  const ventral = enforceExactSilhouette(paintVentral(w, h, fringeGeo), masterSilhouette);

  return {
    maleDorsal,
    femaleDorsal,
    ventral,
    hingeU: HINGE_U,
    midV: MID_V,
  };
}

// ---------------------------------------------------------------------------
// 4. MUSEUM FIELD-GUIDE SPECIMEN PLATE (renderFieldPlate)
// ---------------------------------------------------------------------------

/**
 * Paint a detailed dorsal butterfly body (fuzzy thorax, segmented abdomen, head,
 * pale-ringed eyes, and checkered black-and-white clubbed antennae).
 */
function paintDorsalBody(ctx, cx, cy, wingH, isMale) {
  ctx.save();
  ctx.translate(cx, cy);

  // Checkered black-and-white clubbed antennae
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    const x0 = 0.012 * wingH;
    const y0 = -0.145 * wingH;
    const cx1 = 0.068 * wingH;
    const cy1 = -0.245 * wingH;
    const x1 = 0.132 * wingH;
    const y1 = -0.345 * wingH;

    const segs = 13;
    ctx.lineCap = 'butt';
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1) / segs;
      const px0 = (1 - t0) * (1 - t0) * x0 + 2 * (1 - t0) * t0 * cx1 + t0 * t0 * x1;
      const py0 = (1 - t0) * (1 - t0) * y0 + 2 * (1 - t0) * t0 * cy1 + t0 * t0 * y1;
      const px1 = (1 - t1) * (1 - t1) * x0 + 2 * (1 - t1) * t1 * cx1 + t1 * t1 * x1;
      const py1 = (1 - t1) * (1 - t1) * y0 + 2 * (1 - t1) * t1 * cy1 + t1 * t1 * y1;
      ctx.strokeStyle = i % 2 === 0 ? '#231f1d' : '#edeae2';
      ctx.lineWidth = Math.max(1.2, 0.011 * wingH);
      ctx.beginPath();
      ctx.moveTo(px0, py0);
      ctx.lineTo(px1, py1);
      ctx.stroke();
    }

    const clubAng = Math.atan2(y1 - cy1, x1 - cx1);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(clubAng);
    ctx.fillStyle = '#201c1a';
    ctx.beginPath();
    ctx.ellipse(0.018 * wingH, 0, 0.032 * wingH, 0.0115 * wingH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8dfd0';
    ctx.beginPath();
    ctx.arc(0.044 * wingH, 0, 0.007 * wingH, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // Palpi
  ctx.fillStyle = '#332e2c';
  ctx.beginPath();
  ctx.ellipse(-0.010 * wingH, -0.158 * wingH, 0.008 * wingH, 0.022 * wingH, -0.15, 0, Math.PI * 2);
  ctx.ellipse(0.010 * wingH, -0.158 * wingH, 0.008 * wingH, 0.022 * wingH, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Abdomen
  const abGrad = ctx.createLinearGradient(-0.04 * wingH, 0.04 * wingH, 0.04 * wingH, 0.34 * wingH);
  if (isMale) {
    abGrad.addColorStop(0, '#5a6f92');
    abGrad.addColorStop(0.55, '#474e5e');
    abGrad.addColorStop(1, '#393433');
  } else {
    abGrad.addColorStop(0, '#575252');
    abGrad.addColorStop(0.55, '#4c423d');
    abGrad.addColorStop(1, '#3a322e');
  }
  ctx.fillStyle = abGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0.195 * wingH, 0.035 * wingH, 0.165 * wingH, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(235, 232, 226, 0.18)';
  ctx.lineWidth = Math.max(0.8, 0.005 * wingH);
  for (let i = 0; i < 6; i++) {
    const sy = (0.085 + i * 0.040) * wingH;
    const sw = (0.032 - Math.abs(i - 2.2) * 0.0042) * wingH;
    ctx.beginPath();
    ctx.moveTo(-sw, sy);
    ctx.quadraticCurveTo(0, sy + 0.008 * wingH, sw, sy);
    ctx.stroke();
  }

  // Thorax
  const thGrad = ctx.createRadialGradient(
    -0.012 * wingH, -0.04 * wingH, 0.008 * wingH,
    0, -0.02 * wingH, 0.095 * wingH
  );
  if (isMale) {
    thGrad.addColorStop(0, '#809ec9');
    thGrad.addColorStop(0.58, '#4e658a');
    thGrad.addColorStop(1, '#313a4a');
  } else {
    thGrad.addColorStop(0, '#6a788c');
    thGrad.addColorStop(0.55, '#4c4746');
    thGrad.addColorStop(1, '#322b28');
  }
  ctx.fillStyle = thGrad;
  ctx.beginPath();
  ctx.ellipse(0, -0.025 * wingH, 0.056 * wingH, 0.105 * wingH, 0, 0, Math.PI * 2);
  ctx.fill();

  const rand = mulberry32(isMale ? 501 : 502);
  ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const ang = rand() * Math.PI * 2;
    const r0 = 0.02 * wingH + rand() * 0.03 * wingH;
    const x0 = Math.cos(ang) * r0 * 0.72;
    const y0 = -0.02 * wingH + Math.sin(ang) * r0 * 1.45;
    const len = (0.016 + rand() * 0.020) * wingH;
    ctx.strokeStyle = isMale
      ? (rand() > 0.45 ? 'rgba(154, 184, 224, 0.50)' : 'rgba(62, 76, 102, 0.45)')
      : (rand() > 0.55 ? 'rgba(130, 148, 174, 0.42)' : 'rgba(72, 62, 56, 0.44)');
    ctx.lineWidth = Math.max(0.8, 0.0048 * wingH);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Head + white-ringed compound eyes
  ctx.fillStyle = isMale ? '#475974' : '#453e3b';
  ctx.beginPath();
  ctx.ellipse(0, -0.125 * wingH, 0.044 * wingH, 0.032 * wingH, 0, 0, Math.PI * 2);
  ctx.fill();

  for (const side of [-1, 1]) {
    ctx.fillStyle = '#ece9e0';
    ctx.beginPath();
    ctx.arc(side * 0.033 * wingH, -0.128 * wingH, 0.0175 * wingH, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1817';
    ctx.beginPath();
    ctx.arc(side * 0.034 * wingH, -0.128 * wingH, 0.0135 * wingH, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.arc(side * 0.030 * wingH, -0.133 * wingH, 0.0038 * wingH, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw a full open dorsal specimen (left + right wings + body + soft paper shadow).
 */
function paintOpenSpecimen(ctx, wingCanvas, cx, cy, wingH, isMale) {
  const wingW = wingH * WING_ASPECT;
  const hingeX = wingW * HINGE_U;
  const midY = wingH * MID_V;

  ctx.save();
  ctx.translate(cx, cy);

  // Soft watercolor shadow cast onto paper
  ctx.save();
  ctx.filter = `blur(${Math.max(2, wingH * 0.030).toFixed(1)}px)`;
  ctx.globalAlpha = 0.14;
  ctx.translate(wingH * 0.018, wingH * 0.025);
  ctx.drawImage(wingCanvas, -hingeX, -midY, wingW, wingH);
  ctx.save();
  ctx.scale(-1, 1);
  ctx.drawImage(wingCanvas, -hingeX, -midY, wingW, wingH);
  ctx.restore();
  ctx.filter = 'none';
  ctx.restore();

  // Right wing
  ctx.drawImage(wingCanvas, -hingeX, -midY, wingW, wingH);

  // Left wing
  ctx.save();
  ctx.scale(-1, 1);
  ctx.drawImage(wingCanvas, -hingeX, -midY, wingW, wingH);
  ctx.restore();

  paintDorsalBody(ctx, 0, 0, wingH, isMale);

  ctx.restore();
}

/**
 * Paint a hand-painted watercolor sprig of Coast Buckwheat (Eriogonum parvifolium)
 * with reddish woody stem, small oval sage-gray-green leaves, and blush-pink / ivory
 * pom-pom flower clusters dotted with tiny ruby-red anthers.
 */
function paintCoastBuckwheat(ctx, baseX, baseY, scale) {
  const rand = mulberry32(74123);
  ctx.save();
  ctx.translate(baseX, baseY);

  const drawLeaf = (x, y, ang, len, wid) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);

    // Delicate petiole
    ctx.strokeStyle = '#7e4838';
    ctx.lineWidth = Math.max(0.9, 0.009 * scale);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len * 0.22, 0);
    ctx.stroke();

    // Soft pale silvery-felt rolled margin (E. parvifolium revolute underside)
    ctx.fillStyle = 'rgba(196, 202, 184, 0.85)';
    ctx.beginPath();
    ctx.ellipse(len * 0.60, wid * 0.11, len * 0.45, wid * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hand-painted watercolor sage-gray-green leaf wash
    const lGrad = ctx.createLinearGradient(len * 0.16, -wid * 0.48, len * 1.02, wid * 0.48);
    lGrad.addColorStop(0, '#6a7c62');
    lGrad.addColorStop(0.50, '#85967a');
    lGrad.addColorStop(1, '#5c6e55');
    ctx.fillStyle = lGrad;
    ctx.beginPath();
    ctx.ellipse(len * 0.58, 0, len * 0.44, wid * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle light highlight & fine botanical midrib
    ctx.fillStyle = 'rgba(224, 232, 214, 0.24)';
    ctx.beginPath();
    ctx.ellipse(len * 0.50, -wid * 0.14, len * 0.26, wid * 0.15, -0.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(64, 74, 54, 0.42)';
    ctx.lineWidth = Math.max(0.65, 0.005 * scale);
    ctx.beginPath();
    ctx.moveTo(len * 0.20, 0);
    ctx.lineTo(len * 0.92, 0);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(62, 72, 54, 0.28)';
    ctx.lineWidth = Math.max(0.55, 0.0045 * scale);
    ctx.beginPath();
    ctx.ellipse(len * 0.58, 0, len * 0.44, wid * 0.45, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  };

  const drawFlowerCluster = (cx, cy, radius, floretCount) => {
    ctx.save();
    ctx.translate(cx, cy);

    const baseGrad = ctx.createRadialGradient(0, radius * 0.22, radius * 0.1, 0, 0, radius * 1.06);
    baseGrad.addColorStop(0, '#d8d7bc');
    baseGrad.addColorStop(0.6, '#ece6d8');
    baseGrad.addColorStop(1, 'rgba(232, 218, 208, 0)');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2);
    ctx.fill();

    for (let b = -2; b <= 2; b++) {
      const ba = Math.PI * 0.5 + b * 0.34;
      ctx.fillStyle = '#8b997a';
      ctx.beginPath();
      ctx.ellipse(
        Math.cos(ba) * radius * 0.72,
        Math.sin(ba) * radius * 0.62,
        radius * 0.17,
        radius * 0.085,
        ba,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    const florets = [];
    for (let i = 0; i < floretCount; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * radius * 0.86;
      florets.push({
        x: Math.cos(a) * d,
        y: Math.sin(a) * d * 0.84 - radius * 0.06,
        r: radius * (0.15 + rand() * 0.09),
        blush: rand(),
        rot: rand() * Math.PI,
      });
    }
    florets.sort((a, b) => a.y - b.y);

    for (const f of florets) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);

      ctx.fillStyle = 'rgba(136, 114, 102, 0.15)';
      ctx.beginPath();
      ctx.arc(0, f.r * 0.18, f.r * 0.94, 0, Math.PI * 2);
      ctx.fill();

      const isPinkish = f.blush > 0.44;
      for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2;
        ctx.save();
        ctx.rotate(pa);
        ctx.fillStyle = isPinkish
          ? (p % 2 === 0 ? '#f8ede8' : '#f1d2ce')
          : (p % 2 === 0 ? '#fcf9f2' : '#f2ece0');
        ctx.beginPath();
        ctx.ellipse(f.r * 0.44, 0, f.r * 0.48, f.r * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(164, 126, 118, 0.26)';
        ctx.lineWidth = Math.max(0.45, scale * 0.0028);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = '#d8dbb4';
      ctx.beginPath();
      ctx.arc(0, 0, f.r * 0.24, 0, Math.PI * 2);
      ctx.fill();

      const stamenCount = 2 + (rand() > 0.5 ? 2 : 1);
      for (let s = 0; s < stamenCount; s++) {
        const sa = rand() * Math.PI * 2;
        const slen = f.r * (0.72 + rand() * 0.65);
        const sx = Math.cos(sa) * slen;
        const sy = Math.sin(sa) * slen;
        ctx.strokeStyle = 'rgba(248, 244, 236, 0.78)';
        ctx.lineWidth = Math.max(0.55, scale * 0.0034);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = rand() > 0.35 ? '#c6283c' : '#9e1c30';
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.1, f.r * 0.145), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    ctx.restore();
  };

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft shadow of stem on paper
  ctx.save();
  ctx.strokeStyle = 'rgba(110, 92, 74, 0.11)';
  ctx.lineWidth = 0.040 * scale;
  ctx.beginPath();
  ctx.moveTo(-0.33 * scale, 0.60 * scale);
  ctx.bezierCurveTo(-0.19 * scale, 0.40 * scale, -0.06 * scale, 0.23 * scale, 0.02 * scale, 0.02 * scale);
  ctx.stroke();
  ctx.restore();

  // Main reddish-terracotta woody stem
  const stemGrad = ctx.createLinearGradient(-0.34 * scale, 0.60 * scale, 0.04 * scale, 0.0);
  stemGrad.addColorStop(0, '#6e3b2e');
  stemGrad.addColorStop(0.55, '#8c4e3c');
  stemGrad.addColorStop(1, '#7d5b49');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = Math.max(2.0, 0.029 * scale);
  ctx.beginPath();
  ctx.moveTo(-0.34 * scale, 0.59 * scale);
  ctx.bezierCurveTo(-0.20 * scale, 0.40 * scale, -0.07 * scale, 0.22 * scale, 0.01 * scale, 0.02 * scale);
  ctx.stroke();

  // Side peduncles
  ctx.strokeStyle = '#8b5240';
  ctx.lineWidth = Math.max(1.4, 0.018 * scale);
  ctx.beginPath();
  ctx.moveTo(-0.08 * scale, 0.22 * scale);
  ctx.quadraticCurveTo(0.14 * scale, 0.20 * scale, 0.30 * scale, 0.12 * scale);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-0.21 * scale, 0.40 * scale);
  ctx.quadraticCurveTo(-0.33 * scale, 0.33 * scale, -0.36 * scale, 0.20 * scale);
  ctx.stroke();

  // Tight coastal leaf clusters (slightly compact, true to E. parvifolium)
  drawLeaf(-0.25 * scale, 0.45 * scale, -2.55, 0.19 * scale, 0.092 * scale);
  drawLeaf(-0.23 * scale, 0.43 * scale, -0.38, 0.21 * scale, 0.098 * scale);
  drawLeaf(-0.19 * scale, 0.38 * scale, 0.46, 0.19 * scale, 0.090 * scale);
  drawLeaf(-0.14 * scale, 0.31 * scale, -2.30, 0.18 * scale, 0.088 * scale);
  drawLeaf(-0.11 * scale, 0.27 * scale, 0.18, 0.20 * scale, 0.094 * scale);
  drawLeaf(-0.07 * scale, 0.21 * scale, -2.65, 0.16 * scale, 0.080 * scale);
  drawLeaf(-0.28 * scale, 0.51 * scale, 0.26, 0.17 * scale, 0.082 * scale);
  drawLeaf(-0.29 * scale, 0.52 * scale, -2.75, 0.16 * scale, 0.078 * scale);
  drawLeaf(0.10 * scale, 0.19 * scale, 0.65, 0.15 * scale, 0.072 * scale);

  // Three lush pom-pom flower umbels
  drawFlowerCluster(-0.36 * scale, 0.17 * scale, 0.130 * scale, 18);
  drawFlowerCluster(0.31 * scale, 0.10 * scale, 0.180 * scale, 26);
  drawFlowerCluster(0.02 * scale, -0.02 * scale, 0.260 * scale, 42);

  ctx.restore();
}

/**
 * Paint the perched ventral underside specimen in crisp side profile (matching allyni_v1.jpg).
 */
function paintPerchedVentral(ctx, ventralCanvas, perchX, perchY, wingH) {
  const wingW = wingH * WING_ASPECT;
  const hingeX = wingW * HINGE_U;
  const midY = wingH * MID_V;

  ctx.save();
  ctx.translate(perchX, perchY);

  // Soft shadow onto buckwheat florets
  ctx.save();
  ctx.fillStyle = 'rgba(72, 58, 48, 0.16)';
  ctx.filter = `blur(${Math.max(2, wingH * 0.028).toFixed(1)}px)`;
  ctx.beginPath();
  ctx.ellipse(wingH * 0.06, wingH * 0.03, wingH * 0.25, wingH * 0.055, 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.filter = 'none';
  ctx.restore();

  // Ringed legs gripping florets
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const legs = [
    [[-0.08 * wingH, -0.02 * wingH], [-0.14 * wingH, 0.06 * wingH], [-0.13 * wingH, 0.14 * wingH]],
    [[-0.02 * wingH, -0.01 * wingH], [-0.04 * wingH, 0.09 * wingH], [-0.01 * wingH, 0.17 * wingH]],
    [[0.04 * wingH, -0.01 * wingH], [0.06 * wingH, 0.09 * wingH], [0.10 * wingH, 0.15 * wingH]],
  ];
  for (const [p0, p1, p2] of legs) {
    ctx.strokeStyle = '#383432';
    ctx.lineWidth = Math.max(1.2, 0.012 * wingH);
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(244, 241, 234, 0.85)';
    ctx.lineWidth = Math.max(0.7, 0.006 * wingH);
    ctx.setLineDash([Math.max(1.5, 0.016 * wingH), Math.max(1.5, 0.016 * wingH)]);
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  // Far-side folded wing edge peeking subtly behind near wing
  ctx.save();
  ctx.translate(-0.04 * wingH, -0.045 * wingH);
  ctx.rotate(-0.46);
  ctx.globalAlpha = 0.52;
  ctx.drawImage(ventralCanvas, -hingeX, -midY, wingW * 0.96, wingH * 0.96);
  ctx.restore();

  // Primary upright folded ventral wing
  ctx.save();
  ctx.translate(-0.02 * wingH, -0.03 * wingH);
  ctx.rotate(-0.34);
  ctx.drawImage(ventralCanvas, -hingeX, -midY, wingW, wingH);
  ctx.restore();

  // Fuzzy silvery-ash thorax & abdomen
  const bodyGrad = ctx.createRadialGradient(
    -0.06 * wingH, -0.04 * wingH, 0.01 * wingH,
    0.02 * wingH, 0.01 * wingH, 0.16 * wingH
  );
  bodyGrad.addColorStop(0, '#dedbd4');
  bodyGrad.addColorStop(0.55, '#aeb2b5');
  bodyGrad.addColorStop(1, '#787c80');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(-0.02 * wingH, -0.01 * wingH, 0.10 * wingH, 0.052 * wingH, 0.16, 0, Math.PI * 2);
  ctx.fill();

  const rand = mulberry32(612);
  ctx.lineCap = 'round';
  for (let i = 0; i < 38; i++) {
    const x0 = (-0.11 + rand() * 0.22) * wingH;
    const y0 = (-0.05 + rand() * 0.08) * wingH;
    const ang = 0.7 + rand() * 1.3;
    const len = (0.024 + rand() * 0.032) * wingH;
    ctx.strokeStyle = rand() > 0.35 ? 'rgba(232, 230, 224, 0.70)' : 'rgba(136, 140, 145, 0.52)';
    ctx.lineWidth = Math.max(0.7, 0.005 * wingH);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Head, palpus, white-ringed eye
  const headX = -0.125 * wingH;
  const headY = -0.055 * wingH;
  ctx.fillStyle = '#c9c7c0';
  ctx.beginPath();
  ctx.arc(headX, headY, 0.038 * wingH, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e5e2da';
  ctx.beginPath();
  ctx.ellipse(headX - 0.032 * wingH, headY - 0.008 * wingH, 0.024 * wingH, 0.011 * wingH, 0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f4f2ec';
  ctx.beginPath();
  ctx.arc(headX - 0.004 * wingH, headY - 0.002 * wingH, 0.024 * wingH, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1817';
  ctx.beginPath();
  ctx.arc(headX - 0.005 * wingH, headY - 0.002 * wingH, 0.018 * wingH, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
  ctx.beginPath();
  ctx.arc(headX - 0.010 * wingH, headY - 0.008 * wingH, 0.005 * wingH, 0, Math.PI * 2);
  ctx.fill();

  // Forward-reaching checkered clubbed antenna
  const ax0 = headX - 0.010 * wingH;
  const ay0 = headY - 0.024 * wingH;
  const acx = headX - 0.140 * wingH;
  const acy = headY - 0.072 * wingH;
  const ax1 = headX - 0.275 * wingH;
  const ay1 = headY - 0.052 * wingH;

  const segs = 14;
  ctx.lineCap = 'butt';
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const px0 = (1 - t0) * (1 - t0) * ax0 + 2 * (1 - t0) * t0 * acx + t0 * t0 * ax1;
    const py0 = (1 - t0) * (1 - t0) * ay0 + 2 * (1 - t0) * t0 * acy + t0 * t0 * ay1;
    const px1 = (1 - t1) * (1 - t1) * ax0 + 2 * (1 - t1) * t1 * acx + t1 * t1 * ax1;
    const py1 = (1 - t1) * (1 - t1) * ay0 + 2 * (1 - t1) * t1 * acy + t1 * t1 * ay1;
    ctx.strokeStyle = i % 2 === 0 ? '#221e1c' : '#f1eee7';
    ctx.lineWidth = Math.max(1.2, 0.0105 * wingH);
    ctx.beginPath();
    ctx.moveTo(px0, py0);
    ctx.lineTo(px1, py1);
    ctx.stroke();
  }
  const clubAng = Math.atan2(ay1 - acy, ax1 - acx);
  ctx.save();
  ctx.translate(ax1, ay1);
  ctx.rotate(clubAng);
  ctx.fillStyle = '#201c1a';
  ctx.beginPath();
  ctx.ellipse(0.018 * wingH, 0, 0.032 * wingH, 0.011 * wingH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2ece0';
  ctx.beginPath();
  ctx.arc(0.044 * wingH, 0, 0.007 * wingH, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/**
 * Paint warm antique field-guide cotton-rag paper background & engraved plate border.
 */
function paintFieldPaper(ctx, W, H) {
  const bg = ctx.createRadialGradient(W * 0.48, H * 0.44, Math.min(W, H) * 0.10, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
  bg.addColorStop(0.0, '#f9f5ea');
  bg.addColorStop(0.68, '#f4eddd');
  bg.addColorStop(1.0, '#eae0cb');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle seamless cold-press cotton-rag fiber grain
  ctx.save();
  ctx.globalAlpha = 0.65;
  ctx.fillStyle = ctx.createPattern(getPaperToothCanvas(), 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Delicate double-hairline botanical plate frame
  const pad = Math.max(12, Math.min(W, H) * 0.034);
  const innerPad = pad + Math.max(4, Math.min(W, H) * 0.010);

  ctx.strokeStyle = 'rgba(104, 86, 66, 0.34)';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad + 0.5, pad + 0.5, W - pad * 2 - 1, H - pad * 2 - 1);

  ctx.strokeStyle = 'rgba(104, 86, 66, 0.16)';
  ctx.lineWidth = 0.75;
  ctx.strokeRect(innerPad + 0.5, innerPad + 0.5, W - innerPad * 2 - 1, H - innerPad * 2 - 1);

  return { pad, innerPad };
}

/**
 * Render a warm-ink & watercolor natural-history field-guide specimen plate
 * for the El Segundo blue butterfly (Euphilotes battoides allyni) onto `canvas`.
 *
 * Crisp on Retina / HiDPI screens and responsive to any canvas width/aspect.
 *
 * @param {HTMLCanvasElement} canvas
 */
export function renderFieldPlate(canvas) {
  if (!canvas) return;
  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2.5) : 1;
  const cssW = canvas.clientWidth || canvas.width || 880;
  const cssH = canvas.clientHeight || canvas.height || Math.round(cssW * 0.62);

  const targetW = Math.max(1, Math.round(cssW * dpr));
  const targetH = Math.max(1, Math.round(cssH * dpr));
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const W = cssW;
  const H = cssH;
  const { innerPad } = paintFieldPaper(ctx, W, H);

  const texRes = Math.min(1024, Math.max(512, Math.round(Math.max(W, H) * dpr * 0.65)));
  const { maleDorsal, femaleDorsal, ventral } = createWingTextures(texRes);

  const serifFont = '"Libre Caslon Text", Georgia, "Times New Roman", serif';
  const inkPrimary = '#3d3126';
  const inkMuted = '#6d5b49';
  const inkRule = 'rgba(108, 88, 66, 0.42)';

  const isCompact = W / H < 1.15;
  const headerSize = Math.max(9.5, Math.min(12.5, W * 0.015));
  const captionSize = Math.max(11.5, Math.min(15.5, W * 0.019));
  const subSize = Math.max(9.5, Math.min(12.5, W * 0.0145));

  // Vintage plate header
  ctx.save();
  ctx.fillStyle = inkMuted;
  ctx.font = `400 ${headerSize.toFixed(1)}px ${serifFont}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('Plate I  ·  El Segundo blue', innerPad + 14, innerPad + 10);

  ctx.textAlign = 'right';
  ctx.font = `italic 400 ${headerSize.toFixed(1)}px ${serifFont}`;
  ctx.fillText('Euphilotes battoides allyni', W - innerPad - 14, innerPad + 10);

  ctx.strokeStyle = 'rgba(108, 88, 66, 0.16)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(innerPad + 12, innerPad + 14 + headerSize + 4);
  ctx.lineTo(W - innerPad - 12, innerPad + 14 + headerSize + 4);
  ctx.stroke();
  ctx.restore();

  const contentTop = innerPad + 22 + headerSize;
  const contentBottom = H - innerPad - 34;
  const contentH = Math.max(120, contentBottom - contentTop);
  const contentW = W - innerPad * 2;

  if (!isCompact) {
    // --- LANDSCAPE MUSEUM COMPOSITION ---
    const wingH = Math.min(contentH * 0.415, contentW * 0.245);

    const maleX = innerPad + contentW * 0.255;
    const maleY = contentTop + contentH * 0.265;

    const femaleX = innerPad + contentW * 0.255;
    const femaleY = contentTop + contentH * 0.750;

    // Subtle botanical vertical divider rule
    ctx.save();
    ctx.strokeStyle = 'rgba(108, 88, 66, 0.14)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(innerPad + contentW * 0.515, contentTop + contentH * 0.07);
    ctx.lineTo(innerPad + contentW * 0.515, contentBottom - contentH * 0.05);
    ctx.stroke();
    ctx.restore();

    // 1. Male, upper
    paintOpenSpecimen(ctx, maleDorsal, maleX, maleY, wingH, true);
    ctx.fillStyle = inkPrimary;
    ctx.font = `italic 400 ${captionSize.toFixed(1)}px ${serifFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Male, upper', maleX, maleY + wingH * 0.495);

    // 2. Female, upper
    paintOpenSpecimen(ctx, femaleDorsal, femaleX, femaleY, wingH, false);
    ctx.fillText('Female, upper', femaleX, femaleY + wingH * 0.495);

    // 3. Underside perched on Coast Buckwheat
    const bushX = innerPad + contentW * 0.755;
    const bushY = contentTop + contentH * 0.535;
    const bushScale = Math.min(contentH * 0.52, contentW * 0.29);
    const perchedWingH = Math.min(contentH * 0.50, contentW * 0.28);

    paintCoastBuckwheat(ctx, bushX, bushY, bushScale);
    paintPerchedVentral(
      ctx,
      ventral,
      bushX + bushScale * 0.05,
      bushY - bushScale * 0.25,
      perchedWingH
    );

    ctx.fillStyle = inkPrimary;
    ctx.font = `italic 400 ${captionSize.toFixed(1)}px ${serifFont}`;
    ctx.textAlign = 'center';
    ctx.fillText('Underside', innerPad + contentW * 0.76, contentBottom - subSize - 12);

    ctx.fillStyle = inkMuted;
    ctx.font = `italic 400 ${subSize.toFixed(1)}px ${serifFont}`;
    ctx.fillText(
      'on coast buckwheat (Eriogonum parvifolium)',
      innerPad + contentW * 0.76,
      contentBottom - subSize + 6
    );
  } else {
    // --- PORTRAIT / COMPACT COMPOSITION (390px phone-first) ---
    const pHeaderSize = Math.max(9.5, Math.min(12.5, W * 0.031));
    const pCaptionSize = Math.max(12.5, Math.min(15.5, W * 0.037));
    const pSubSize = Math.max(10.5, Math.min(12.5, W * 0.030));

    const wingH = Math.min(contentH * 0.225, contentW * 0.285);

    const maleX = innerPad + contentW * 0.265;
    const maleY = contentTop + contentH * 0.165;
    const femaleX = innerPad + contentW * 0.735;
    const femaleY = contentTop + contentH * 0.165;

    paintOpenSpecimen(ctx, maleDorsal, maleX, maleY, wingH, true);
    paintOpenSpecimen(ctx, femaleDorsal, femaleX, femaleY, wingH, false);

    ctx.fillStyle = inkPrimary;
    ctx.font = `italic 400 ${pCaptionSize.toFixed(1)}px ${serifFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Male, upper', maleX, maleY + wingH * 0.50);
    ctx.fillText('Female, upper', femaleX, femaleY + wingH * 0.50);

    // Delicate horizontal divider rule between upper wings and perched underside
    const divY = maleY + wingH * 0.50 + pCaptionSize + 14;
    ctx.save();
    ctx.strokeStyle = 'rgba(108, 88, 66, 0.16)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(innerPad + contentW * 0.12, divY);
    ctx.lineTo(innerPad + contentW * 0.88, divY);
    ctx.stroke();
    ctx.restore();

    const lowerTop = divY + 10;
    const lowerBottom = contentBottom - (pCaptionSize + pSubSize + 20);
    const lowerH = Math.max(90, lowerBottom - lowerTop);

    const bushX = innerPad + contentW * 0.50;
    const bushY = lowerTop + lowerH * 0.58;
    const bushScale = Math.min(lowerH * 0.56, contentW * 0.34);
    const perchedWingH = Math.min(lowerH * 0.55, contentW * 0.33);

    paintCoastBuckwheat(ctx, bushX, bushY, bushScale);
    paintPerchedVentral(
      ctx,
      ventral,
      bushX + bushScale * 0.05,
      bushY - bushScale * 0.24,
      perchedWingH
    );

    const capY = lowerBottom + 4;
    ctx.fillStyle = inkPrimary;
    ctx.font = `italic 400 ${pCaptionSize.toFixed(1)}px ${serifFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Underside', innerPad + contentW * 0.50, capY);

    ctx.fillStyle = inkMuted;
    ctx.font = `italic 400 ${pSubSize.toFixed(1)}px ${serifFont}`;
    ctx.fillText(
      'on coast buckwheat (Eriogonum parvifolium)',
      innerPad + contentW * 0.50,
      capY + pCaptionSize + 4
    );
    void pHeaderSize;
  }

  // Footer scale note: Wingspan ¾–1¼ in.
  const footY = H - innerPad - 14;
  const footFontSize = isCompact ? Math.max(9.5, Math.min(11.0, W * 0.028)) : subSize;
  ctx.save();
  ctx.fillStyle = inkMuted;
  ctx.font = `italic 400 ${footFontSize.toFixed(1)}px ${serifFont}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Wingspan ¾–1¼ in.', innerPad + 12, footY);

  const labelW = ctx.measureText('Wingspan ¾–1¼ in.').width;
  const barX0 = innerPad + 18 + labelW;
  const barLen = isCompact
    ? Math.max(24, Math.min(44, W * 0.10))
    : Math.max(36, Math.min(72, W * 0.085));
  ctx.strokeStyle = inkRule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(barX0, footY);
  ctx.lineTo(barX0 + barLen, footY);
  ctx.moveTo(barX0, footY - 3.5);
  ctx.lineTo(barX0, footY + 3.5);
  ctx.moveTo(barX0 + barLen * 0.5, footY - 2);
  ctx.lineTo(barX0 + barLen * 0.5, footY + 2);
  ctx.moveTo(barX0 + barLen, footY - 3.5);
  ctx.lineTo(barX0 + barLen, footY + 3.5);
  ctx.stroke();

  ctx.textAlign = 'right';
  ctx.fillText('El Segundo Dunes, California', W - innerPad - 12, footY);
  ctx.restore();

  ctx.restore();
}
