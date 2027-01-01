// Warm, print-like 2D Canvas fallback renderer for "One point" when WebGL is unavailable.
// Zero external dependencies — ES module importing pure trajectory solvers from ./trajectory.js.

import { evaluateBall, evaluateFeet, buildShotCurves } from './trajectory.js';

const PALETTE = {
  paper: '#f3ede1',
  apron: '#c9c4b3',
  apronStroke: 'rgba(54, 46, 38, 0.24)',
  court: '#4d6e78',
  kitchen: '#3d5b65',
  chalk: '#f8f5ec',
  ink: '#1f1c18',
  inkSoft: 'rgba(37, 33, 28, 0.66)',
  inkFaint: 'rgba(37, 33, 28, 0.20)',
  sepiaTrail: 'rgba(116, 92, 68, 0.34)',
  sepiaTrailElev: 'rgba(116, 92, 68, 0.26)',
  vermilion: '#c4492d',
  vermilionBandFill: 'rgba(196, 73, 45, 0.16)',
  vermilionBandFuture: 'rgba(196, 73, 45, 0.07)',
  vermilionBandStroke: 'rgba(196, 73, 45, 0.34)',
  ball: '#d8df26',
  ballHighlight: '#f7fa9e',
  elevPlate: 'rgba(249, 245, 236, 0.68)',
  elevStroke: 'rgba(54, 46, 38, 0.18)',
  shadow: 'rgba(32, 26, 20, 0.26)',
};

const SERIF_FONT = 'Georgia, "Iowan Old Style", Palatino, serif';
const MONO_FONT = 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Deterministic LCG PRNG for subtle rag-paper mineral speckles and cotton fibers.
 */
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Create a seamless tiled rag-paper background canvas (#f3ede1 with gentle grain).
 */
function makePaperTile(size = 192) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  const rand = createRng(941207);
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 11 + (rand() - 0.5) * 6;
    d[i] = clamp(Math.round(d[i] + n), 0, 255);
    d[i + 1] = clamp(Math.round(d[i + 1] + n * 0.96), 0, 255);
    d[i + 2] = clamp(Math.round(d[i + 2] + n * 0.90), 0, 255);
  }
  ctx.putImageData(img, 0, 0);

  // Subtle horizontal & vertical rag fibers
  ctx.globalAlpha = 0.032;
  for (let k = 0; k < 26; k += 1) {
    ctx.fillStyle = k % 2 === 0 ? '#ffffff' : '#4a3d30';
    if (k % 3 === 0) {
      ctx.fillRect(Math.floor(rand() * size), 0, 1, size);
    } else {
      ctx.fillRect(0, Math.floor(rand() * size), size, 1 + Math.floor(rand() * 2));
    }
  }
  return c;
}

/**
 * Create a subtle transparent paper-tooth overlay tile to print softly over court & apron.
 */
function makeToothOverlayTile(size = 160) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const rand = createRng(314159);
  for (let i = 0; i < d.length; i += 4) {
    const v = rand();
    if (v > 0.52) {
      d[i] = 252;
      d[i + 1] = 247;
      d[i + 2] = 236;
      d[i + 3] = Math.floor((v - 0.52) * 32);
    } else {
      d[i] = 28;
      d[i + 1] = 24;
      d[i + 2] = 20;
      d[i + 3] = Math.floor((0.52 - v) * 26);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/**
 * Fetch the 32x32 Office Noun pixel grid for a player, if window.OfficeNoun is loaded.
 */
function resolveNounGrid(nounDay) {
  if (typeof window === 'undefined' || !window.OfficeNoun || typeof window.OfficeNoun.forDay !== 'function') {
    return null;
  }
  const noun = window.OfficeNoun.forDay(nounDay);
  if (noun && Array.isArray(noun.grid)) return noun.grid;
  // Fallback if a swapped-in point references a canon day (1..10) without an inline grid
  const alt = window.OfficeNoun.forDay((nounDay || 1) + 10);
  return alt && Array.isArray(alt.grid) ? alt.grid : null;
}

/**
 * Paint a 32x32 Office Noun grid onto an exact integer-scaled nearest-neighbor offscreen canvas.
 */
function renderNounSpriteAtScale(grid, intScale) {
  const s = Math.max(1, Math.floor(intScale));
  const c = document.createElement('canvas');
  c.width = 32 * s;
  c.height = 32 * s;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  for (let row = 0; row < 32; row += 1) {
    const line = grid[row];
    if (!line) continue;
    for (let col = 0; col < 32; col += 1) {
      const color = line[col];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(col * s, row * s, s, s);
      }
    }
  }
  return c;
}

export class FallbackCourt2D {
  constructor(container, point, options = {}) {
    this.container = container;
    this.point = point;
    this.reducedMotion = Boolean(options.reducedMotion);

    this.court = {
      width: point.court?.width_ft ?? 20,
      length: point.court?.length_ft ?? 44,
      kitchen: point.court?.kitchen_ft ?? 7,
      netPostX: point.court?.net_post_x_ft ?? 11,
      netCenterH: point.court?.net_center_height_ft ?? 2.833,
      netPostH: point.court?.net_post_height_ft ?? 3.0,
    };

    // Pre-sample shot trajectories (40 segments per shot)
    this.curves = buildShotCurves(point, 40);

    // Dynamic elevation ceiling to handle any swapped-in point.json cleanly
    let maxApex = 8.8;
    for (const s of point.shots || []) {
      const peak = (s.apex_ft || 4) + (s.height_error_ft || 0.3);
      if (peak > maxApex) maxApex = peak;
    }
    this.maxElevFt = Math.max(10.0, Math.ceil(maxApex + 1.1));

    // View mode & smooth animation state
    this.viewMode = 'baseline'; // 'baseline' | 'above' | 'ball'
    this.camInitialized = false;
    this.zoomCur = 1.0;
    this.focusXCur = 0.0;
    this.focusYCur = 0.0;
    this.elevRatioCur = 0.33;

    this.width = 640;
    this.height = 420;
    this.dpr = 1;
    this.lastT = 0;
    this.lastOpts = {};
    this.hasRendered = false;

    // Create canvas filling container
    this.canvas = document.createElement('canvas');
    this.canvas.style.display = 'block';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.setAttribute('role', 'img');
    this.canvas.setAttribute('aria-label', `${point.title || 'One point'} — 2D court diagram and side-elevation height profile`);
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    // Pre-build paper texture patterns
    this.paperTile = makePaperTile(192);
    this.toothTile = makeToothOverlayTile(160);
    this.paperPattern = this.ctx.createPattern(this.paperTile, 'repeat');
    this.toothPattern = this.ctx.createPattern(this.toothTile, 'repeat');

    // Pre-render integer-scaled nearest-neighbor offscreen canvases for every player's Office Noun
    this.nounCache = new Map();
    this._prepareNounSprites();

    this.resize();
  }

  _prepareNounSprites() {
    for (const player of this.point.players || []) {
      const grid = resolveNounGrid(player.noun_day);
      const entry = { player, grid, scales: new Map() };
      if (grid) {
        // Pre-bake common integer scales (1x=32px, 2x=64px, 3x=96px, 4x=128px)
        for (const s of [1, 2, 3, 4]) {
          entry.scales.set(s, renderNounSpriteAtScale(grid, s));
        }
      }
      this.nounCache.set(player.id, entry);
    }
  }

  _getNounCanvas(player, intScale) {
    let entry = this.nounCache.get(player.id);
    if (!entry) {
      entry = { player, grid: null, scales: new Map() };
      this.nounCache.set(player.id, entry);
    }
    if (!entry.grid) {
      entry.grid = resolveNounGrid(player.noun_day);
    }
    if (!entry.grid) return null;

    const s = Math.max(1, Math.floor(intScale));
    let sprite = entry.scales.get(s);
    if (!sprite) {
      sprite = renderNounSpriteAtScale(entry.grid, s);
      entry.scales.set(s, sprite);
    }
    return sprite;
  }

  resize() {
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width || this.container.clientWidth || 640));
    const h = Math.max(1, Math.floor(rect.height || this.container.clientHeight || 420));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = w;
    this.height = h;
    this.dpr = dpr;

    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));

    // Rebind patterns if context was reset on resize
    this.paperPattern = this.ctx.createPattern(this.paperTile, 'repeat');
    this.toothPattern = this.ctx.createPattern(this.toothTile, 'repeat');

    if (this.hasRendered) {
      this.update(this.lastT, { ...this.lastOpts, snapCamera: true });
    }
  }

  setView(mode) {
    const valid = mode === 'baseline' || mode === 'above' || mode === 'ball';
    this.viewMode = valid ? mode : 'baseline';
    if (this.hasRendered && this.lastOpts.paused) {
      this.update(this.lastT, { ...this.lastOpts, snapCamera: true });
    }
  }

  /**
   * Compute responsive layout geometry for both portrait (vertical court) and landscape (horizontal court).
   */
  _computeLayout(elevRatio) {
    const w = this.width;
    const h = this.height;
    const isPortrait = w < h;
    const padX = Math.round(clamp(w * 0.036, 12, 28));
    const padY = Math.round(clamp(h * 0.036, 12, 26));
    const gap = Math.round(clamp(h * 0.028, 10, 20));

    const innerW = Math.max(120, w - padX * 2);
    const innerH = Math.max(140, h - padY * 2);

    const elevH = Math.round(clamp(innerH * elevRatio, 78, innerH * 0.44));
    const planH = Math.max(100, innerH - elevH - gap);

    const planBox = { x: padX, y: padY, w: innerW, h: planH };
    const elevBox = { x: padX, y: padY + planH + gap, w: innerW, h: elevH };

    // Apron bounds in feet (court is 20 x 44, apron adds breathing room for baseline players & posts)
    const halfW = this.court.width / 2;   // 10
    const halfL = this.court.length / 2;  // 22
    const apronHalfW = halfW + 5.8;       // 15.8 (total 31.6 ft)
    const apronHalfL = halfL + 6.8;       // 28.8 (total 57.6 ft)

    // Base (unzoomed) scale in CSS px per foot
    const baseScale = isPortrait
      ? Math.min(planBox.w / (apronHalfW * 2), planBox.h / (apronHalfL * 2))
      : Math.min(planBox.w / (apronHalfL * 2), planBox.h / (apronHalfW * 2));

    const planCx = planBox.x + planBox.w / 2;
    const planCy = planBox.y + planBox.h / 2;

    // Elevation strip horizontal axis maps y in [-elevHalfY, +elevHalfY]
    // In landscape, align horizontally with the unzoomed court plan so baselines, kitchen, & net align vertically!
    const elevHalfY = halfL + 4.4; // -26.4 .. +26.4 ft
    let elevLeft;
    let elevRight;
    if (!isPortrait) {
      elevLeft = planCx - elevHalfY * baseScale;
      elevRight = planCx + elevHalfY * baseScale;
      // Ensure label margin inside elevBox
      const minLeft = elevBox.x + 34;
      const maxRight = elevBox.x + elevBox.w - 16;
      if (elevLeft < minLeft || elevRight > maxRight) {
        elevLeft = minLeft;
        elevRight = maxRight;
      }
    } else {
      elevLeft = elevBox.x + 34;
      elevRight = elevBox.x + elevBox.w - 16;
    }

    const elevTop = elevBox.y + 22;
    const elevBottom = elevBox.y + elevBox.h - 20;
    const elevSpanX = Math.max(40, elevRight - elevLeft);
    const elevSpanZ = Math.max(32, elevBottom - elevTop);

    return {
      isPortrait,
      planBox,
      elevBox,
      planCx,
      planCy,
      baseScale,
      halfW,
      halfL,
      apronHalfW,
      apronHalfL,
      elevHalfY,
      elevLeft,
      elevRight,
      elevTop,
      elevBottom,
      elevSpanX,
      elevSpanZ,
    };
  }

  _projectPlan(xFt, yFt, layout, scale, focusX, focusY) {
    if (layout.isPortrait) {
      // Portrait: near baseline (y = -22) at bottom, far baseline (y = +22) at top
      return {
        x: layout.planCx + (xFt - focusX) * scale,
        y: layout.planCy - (yFt - focusY) * scale,
      };
    }
    // Landscape: near baseline (y = -22) on left, far baseline (y = +22) on right;
    // left sideline (x = -10) at top, right sideline (x = +10) at bottom
    return {
      x: layout.planCx + (yFt - focusY) * scale,
      y: layout.planCy + (xFt - focusX) * scale,
    };
  }

  _projectElev(yFt, zFt, layout) {
    const u = (yFt + layout.elevHalfY) / (layout.elevHalfY * 2);
    const x = layout.elevLeft + u * layout.elevSpanX;
    const zClamped = Math.max(0, zFt);
    const y = layout.elevBottom - (zClamped / this.maxElevFt) * layout.elevSpanZ;
    return { x, y };
  }

  update(t, opts = {}) {
    const clampedT = clamp(Number.isFinite(t) ? t : 0, 0, this.point.duration_sec || 15);
    this.lastT = clampedT;
    this.lastOpts = opts || {};
    this.hasRendered = true;

    const { paused = false, snapCamera = false } = this.lastOpts;

    const ballState = evaluateBall(this.point, clampedT);
    const feet = evaluateFeet(this.point, clampedT);
    const activeShot = ballState.shot;
    const activeShotIndex = ballState.shotIndex;

    const isPortrait = this.width < this.height;

    // Target view emphasis parameters
    let targetZoom = 1.0;
    let targetFocusX = 0.0;
    let targetFocusY = 0.0;
    let targetElevRatio = isPortrait ? 0.27 : 0.35;

    if (this.viewMode === 'above') {
      targetZoom = 1.0;
      targetElevRatio = isPortrait ? 0.19 : 0.21;
    } else if (this.viewMode === 'ball') {
      targetZoom = isPortrait ? 1.56 : 1.62;
      targetFocusX = clamp(ballState.pos[0] * 0.68, -6.5, 6.5);
      targetFocusY = clamp(ballState.pos[1] * 0.72, -13.5, 13.5);
      targetElevRatio = isPortrait ? 0.24 : 0.28;
    } else {
      // 'baseline': emphasize elevation height profile strip cleanly
      targetZoom = 1.0;
      targetElevRatio = isPortrait ? 0.28 : 0.36;
    }

    const instant = !this.camInitialized || snapCamera || this.reducedMotion;
    const smooth = instant ? 1 : 0.14;
    this.zoomCur = lerp(this.zoomCur, targetZoom, smooth);
    this.focusXCur = lerp(this.focusXCur, targetFocusX, smooth);
    this.focusYCur = lerp(this.focusYCur, targetFocusY, smooth);
    this.elevRatioCur = lerp(this.elevRatioCur, targetElevRatio, smooth);
    this.camInitialized = true;

    const layout = this._computeLayout(this.elevRatioCur);
    const scale = layout.baseScale * this.zoomCur;
    const ctx = this.ctx;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Warm cream rag paper background with subtle grain texture
    this._drawPaperBackground(ctx);

    // 2. Top plate: Court plan view (apron, court, kitchen, lines, net, trails, bounces, Office Nouns, ball)
    this._drawCourtPlan(ctx, layout, scale, clampedT, ballState, feet, activeShot, activeShotIndex);

    // 3. Bottom plate: Side-elevation height profile strip (34" net, arcs, ±height_error_ft band & bracket)
    this._drawElevationStrip(ctx, layout, clampedT, ballState, feet, activeShot, activeShotIndex, paused);

    ctx.restore();
  }

  _drawPaperBackground(ctx) {
    if (this.paperPattern) {
      ctx.fillStyle = this.paperPattern;
    } else {
      ctx.fillStyle = PALETTE.paper;
    }
    ctx.fillRect(0, 0, this.width, this.height);

    // Very gentle warm edge vignette like hand-pressed cotton rag
    const cx = this.width / 2;
    const cy = this.height / 2;
    const r = Math.hypot(cx, cy);
    const grad = ctx.createRadialGradient(cx, cy, r * 0.55, cx, cy, r * 1.04);
    grad.addColorStop(0, 'rgba(255, 252, 244, 0.0)');
    grad.addColorStop(1, 'rgba(132, 110, 84, 0.075)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  _drawCourtPlan(ctx, layout, scale, t, ballState, feet, activeShot, activeShotIndex) {
    const { planBox, halfW, halfL, apronHalfW, apronHalfL } = layout;
    const proj = (x, y) => this._projectPlan(x, y, layout, scale, this.focusXCur, this.focusYCur);

    ctx.save();

    // Clip to plan plate when zoomed in ('ball' view) so zoomed court stays neatly framed on the paper
    if (this.zoomCur > 1.02) {
      ctx.beginPath();
      ctx.rect(planBox.x, planBox.y, planBox.w, planBox.h);
      ctx.clip();
    }

    // --- Pale sage-stone apron ---
    const apTL = proj(-apronHalfW, layout.isPortrait ? apronHalfL : -apronHalfL);
    const apBR = proj(apronHalfW, layout.isPortrait ? -apronHalfL : apronHalfL);
    const apX = Math.min(apTL.x, apBR.x);
    const apY = Math.min(apTL.y, apBR.y);
    const apW = Math.abs(apBR.x - apTL.x);
    const apH = Math.abs(apBR.y - apTL.y);

    // Soft printed plate shadow behind apron
    ctx.save();
    ctx.shadowColor = 'rgba(42, 34, 24, 0.13)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = PALETTE.apron;
    ctx.fillRect(apX, apY, apW, apH);
    ctx.restore();

    // Apron hairline border
    ctx.strokeStyle = PALETTE.apronStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(apX + 0.5, apY + 0.5, apW - 1, apH - 1);

    // --- Muted mineral slate-teal court ---
    const cTL = proj(-halfW, layout.isPortrait ? halfL : -halfL);
    const cBR = proj(halfW, layout.isPortrait ? -halfL : halfL);
    const cX = Math.min(cTL.x, cBR.x);
    const cY = Math.min(cTL.y, cBR.y);
    const cW = Math.abs(cBR.x - cTL.x);
    const cH = Math.abs(cBR.y - cTL.y);

    ctx.fillStyle = PALETTE.court;
    ctx.fillRect(cX, cY, cW, cH);

    // --- Deeper kitchen zone (y in [-7, +7]) ---
    const k = this.court.kitchen;
    const kTL = proj(-halfW, layout.isPortrait ? k : -k);
    const kBR = proj(halfW, layout.isPortrait ? -k : k);
    ctx.fillStyle = PALETTE.kitchen;
    ctx.fillRect(
      Math.min(kTL.x, kBR.x),
      Math.min(kTL.y, kBR.y),
      Math.abs(kBR.x - kTL.x),
      Math.abs(kBR.y - kTL.y)
    );

    // Subtle paper tooth wash over the apron & court
    if (this.toothPattern) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = this.toothPattern;
      ctx.fillRect(apX, apY, apW, apH);
      ctx.restore();
    }

    // --- Crisp chalk-white court lines (#f8f5ec) ---
    const lineW = clamp(scale * 0.16, 1.4, 2.5);
    ctx.strokeStyle = PALETTE.chalk;
    ctx.lineWidth = lineW;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';

    // Outer perimeter
    ctx.strokeRect(cX, cY, cW, cH);

    // Kitchen lines at y = -7 and y = +7
    const drawCourtSegment = (x1, y1, x2, y2) => {
      const a = proj(x1, y1);
      const b = proj(x2, y2);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };
    drawCourtSegment(-halfW, -k, halfW, -k);
    drawCourtSegment(-halfW, k, halfW, k);

    // Center service lines (baseline to kitchen line only)
    drawCourtSegment(0, -halfL, 0, -k);
    drawCourtSegment(0, k, 0, halfL);

    // --- Dashed net line across y = 0 ---
    const postA = proj(-this.court.netPostX, 0);
    const postB = proj(this.court.netPostX, 0);

    // Subtle ground shadow under the net
    ctx.save();
    ctx.strokeStyle = 'rgba(20, 24, 26, 0.24)';
    ctx.lineWidth = Math.max(2.5, lineW * 1.4);
    ctx.beginPath();
    ctx.moveTo(postA.x + 1.5, postA.y + 1.5);
    ctx.lineTo(postB.x + 1.5, postB.y + 1.5);
    ctx.stroke();

    // Dashed chalk net tape
    ctx.strokeStyle = PALETTE.chalk;
    ctx.lineWidth = Math.max(1.8, lineW * 1.05);
    ctx.setLineDash([6, 4]);
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(postA.x, postA.y);
    ctx.lineTo(postB.x, postB.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Net posts at x = ±netPostX
    const postR = clamp(scale * 0.28, 2.5, 4.2);
    for (const pt of [postA, postB]) {
      ctx.fillStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, postR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.chalk;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Center strap tick at (0, 0)
    const centerNet = proj(0, 0);
    ctx.fillStyle = PALETTE.chalk;
    ctx.fillRect(centerNet.x - 1.5, centerNet.y - 1.5, 3, 3);
    ctx.restore();

    // --- Earlier shot trails in soft sepia ink ---
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < activeShotIndex; i += 1) {
      const curve = this.curves[i];
      if (!curve || curve.points.length < 2) continue;
      const age = activeShotIndex - i;
      const alpha = clamp(0.34 - (age - 1) * 0.015, 0.16, 0.34);
      ctx.strokeStyle = `rgba(116, 92, 68, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      for (let j = 0; j < curve.points.length; j += 1) {
        const p = proj(curve.points[j].pos[0], curve.points[j].pos[1]);
        if (j === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.restore();

    // --- Chalk bounce rings on the court ---
    ctx.save();
    for (let i = 0; i <= activeShotIndex; i += 1) {
      const shot = this.point.shots[i];
      if (!shot || !shot.bounce || t < shot.bounce.t) continue;
      const dtB = t - shot.bounce.t;
      const isCurrent = i === activeShotIndex;
      const pop = dtB < 0.35 ? 1 + 0.55 * Math.sin((dtB / 0.35) * Math.PI) : 1.0;
      const bp = proj(shot.bounce.pos[0], shot.bounce.pos[1]);
      const baseR = clamp(scale * 0.52, 4.2, 8.5);
      const r = baseR * pop;

      ctx.strokeStyle = PALETTE.chalk;
      ctx.globalAlpha = isCurrent ? 0.92 : 0.44;
      ctx.lineWidth = isCurrent ? 1.8 : 1.25;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, r, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle inner chalk speck
      ctx.fillStyle = PALETTE.chalk;
      ctx.globalAlpha = isCurrent ? 0.65 : 0.25;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, Math.max(1.2, baseR * 0.22), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // --- Active shot trail in rich vermilion ink (#c4492d) ---
    const activeCurve = this.curves[activeShotIndex];
    if (activeCurve && activeCurve.points.length >= 2) {
      ctx.save();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = clamp(scale * 0.19, 2.0, 3.0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      let started = false;
      for (let j = 0; j < activeCurve.points.length; j += 1) {
        const pt = activeCurve.points[j];
        if (pt.t > t) break;
        const p = proj(pt.pos[0], pt.pos[1]);
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      const ballGround = proj(ballState.pos[0], ballState.pos[1]);
      if (!started) ctx.moveTo(ballGround.x, ballGround.y);
      else ctx.lineTo(ballGround.x, ballGround.y);
      ctx.stroke();

      // Small vermilion contact dot where the active shot began
      const hitP = proj(activeShot.hit_pos[0], activeShot.hit_pos[1]);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(hitP.x, hitP.y, clamp(scale * 0.22, 2.2, 3.4), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- Net-clip ripple (e.g. Shot 14 clipping the center tape) ---
    if (activeShot && activeShot.net_hit && t >= activeShot.net_hit.t) {
      const dtN = t - activeShot.net_hit.t;
      const np = proj(activeShot.net_hit.pos[0], activeShot.net_hit.pos[1]);
      const fade = clamp(1 - dtN / 0.85, 0, 1);
      if (fade > 0.01) {
        ctx.save();
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.globalAlpha = fade * 0.9;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(np.x, np.y, clamp(scale * 0.45, 4, 7) * (1 + dtN * 3.0), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      // Quiet net-clip ink tick mark
      ctx.save();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 1.8;
      const tick = 3.5;
      ctx.beginPath();
      ctx.moveTo(np.x - tick, np.y - tick);
      ctx.lineTo(np.x + tick, np.y + tick);
      ctx.moveTo(np.x + tick, np.y - tick);
      ctx.lineTo(np.x - tick, np.y + tick);
      ctx.stroke();
      ctx.restore();
    }

    // --- 4 Players as WHOLE, REAL Office Nouns on standing cream cards ---
    this._drawPlayerCards(ctx, layout, scale, t, feet, activeShot);

    // --- Optic-yellow ball (#d8df26) with dark ink outline + ground shadow ---
    this._drawPlanBall(ctx, layout, scale, ballState);

    // Subtle hairline border framing the zoomed viewport when in 'ball' view
    if (this.zoomCur > 1.02) {
      ctx.strokeStyle = 'rgba(54, 46, 38, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(planBox.x + 0.5, planBox.y + 0.5, planBox.w - 1, planBox.h - 1);
    }

    ctx.restore();
  }

  _drawPlayerCards(ctx, layout, scale, t, feet, activeShot) {
    const proj = (x, y) => this._projectPlan(x, y, layout, scale, this.focusXCur, this.focusYCur);
    const dtSinceHit = activeShot ? t - activeShot.t_hit : 99;

    // Sort players top-to-bottom by screen Y so foreground cards naturally layer cleanly
    const entries = (this.point.players || [])
      .map((player) => {
        const f = feet[player.id];
        if (!f) return null;
        const p = proj(f[0], f[1]);
        return { player, footFt: f, screen: p };
      })
      .filter(Boolean)
      .sort((a, b) => a.screen.y - b.screen.y);

    // Target sprite size in CSS px, snapped to an EXACT whole-integer device-pixel scale!
    const targetSpriteCss = clamp(scale * 2.95, 28, 52);
    const intScale = Math.max(1, Math.floor((targetSpriteCss * this.dpr) / 32));
    const spriteDevPx = 32 * intScale;
    const spriteCssPx = spriteDevPx / this.dpr;
    const cardPad = clamp(Math.round(spriteCssPx * 0.11), 3, 5);
    const cardW = spriteCssPx + cardPad * 2;
    const cardH = spriteCssPx + cardPad * 2;

    for (const { player, screen } of entries) {
      const isHitter = Boolean(activeShot && activeShot.hitter === player.id);
      const strikePulse = isHitter && dtSinceHit >= 0 && dtSinceHit < 0.35
        ? Math.sin((dtSinceHit / 0.35) * Math.PI)
        : 0;

      // 1. Subtle ground foot ring right at calibrated foot coordinate
      const ringR = clamp(scale * 0.65, 5, 10) * (isHitter ? 1.18 : 1.0);
      ctx.save();
      ctx.strokeStyle = player.border_color || PALETTE.ink;
      ctx.globalAlpha = isHitter ? 0.85 : 0.36;
      ctx.lineWidth = isHitter ? 1.8 : 1.2;
      ctx.beginPath();
      ctx.ellipse(screen.x, screen.y, ringR, ringR * 0.62, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = player.border_color || PALETTE.ink;
      ctx.globalAlpha = isHitter ? 0.6 : 0.24;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, 2.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Standing cream card anchored directly above the foot point
      const liftY = strikePulse * 3.5;
      const cardBottomY = screen.y - 3 - liftY;
      const cardLeft = Math.round((screen.x - cardW / 2) * this.dpr) / this.dpr;
      const cardTop = Math.round((cardBottomY - cardH) * this.dpr) / this.dpr;

      // Soft late-afternoon paper drop shadow
      ctx.save();
      ctx.shadowColor = 'rgba(28, 22, 16, 0.28)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle = player.card_tint || '#f7efe0';
      ctx.fillRect(cardLeft, cardTop, cardW, cardH);
      ctx.restore();

      // Crisp cream card face + thin colored border (player.border_color)
      ctx.fillStyle = player.card_tint || '#f7efe0';
      ctx.fillRect(cardLeft, cardTop, cardW, cardH);

      ctx.strokeStyle = player.border_color || '#b85032';
      ctx.lineWidth = isHitter ? 2.0 : 1.4;
      ctx.strokeRect(cardLeft + 0.5, cardTop + 0.5, cardW - 1, cardH - 1);

      // Hairline inner letterpress frame
      ctx.strokeStyle = 'rgba(31, 28, 24, 0.14)';
      ctx.lineWidth = 0.75;
      ctx.strokeRect(cardLeft + 2.5, cardTop + 2.5, cardW - 5, cardH - 5);

      // 3. Draw WHOLE 32x32 Office Noun with exact integer device-pixel scaling & nearest-neighbor!
      const sprite = this._getNounCanvas(player, intScale);
      const spriteLeftDev = Math.round((cardLeft + cardPad) * this.dpr);
      const spriteTopDev = Math.round((cardTop + cardPad) * this.dpr);
      if (sprite) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(sprite, spriteLeftDev, spriteTopDev, spriteDevPx, spriteDevPx);
        ctx.restore();
      } else {
        // Graceful fallback if OfficeNoun script isn't mounted
        ctx.save();
        ctx.fillStyle = player.border_color || PALETTE.ink;
        ctx.font = `600 ${Math.max(11, Math.round(spriteCssPx * 0.42))}px ${SERIF_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((player.name || '?').slice(0, 2), cardLeft + cardW / 2, cardTop + cardH / 2);
        ctx.restore();
      }

      // 4. Tiny plain label beneath the standing card (readable over slate court & sage apron alike)
      const label = player.name || player.id;
      const fontSize = clamp(Math.round(spriteCssPx * 0.25), 9, 11);
      ctx.save();
      ctx.font = `500 ${fontSize}px ${SERIF_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const tw = ctx.measureText(label).width;
      const labelY = cardBottomY + 4;
      const pillPadX = 4;
      const pillH = fontSize + 4;

      // Quiet translucent cream paper backing so dark ink label reads cleanly over dark court teal
      ctx.fillStyle = 'rgba(243, 237, 225, 0.88)';
      ctx.fillRect(screen.x - tw / 2 - pillPadX, labelY - 1, tw + pillPadX * 2, pillH);

      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(label, screen.x, labelY + 1);
      ctx.restore();
    }
  }

  _drawPlanBall(ctx, layout, scale, ballState) {
    const [bx, by, bz] = ballState.pos;
    const g = this._projectPlan(bx, by, layout, scale, this.focusXCur, this.focusYCur);

    // Subtle visual lift upward in screen space proportional to height z so arcs feel dimensional
    const liftPx = clamp(bz * clamp(scale * 0.14, 0.8, 1.8), 0, 18);
    const ballX = g.x;
    const ballY = g.y - liftPx;

    // 1. Ground shadow on the court right at (bx, by)
    const baseR = clamp(scale * 0.40, 4.4, 7.2);
    const shadowScale = clamp(1.0 - bz * 0.042, 0.54, 1.0);
    const shadowAlpha = clamp(0.36 - bz * 0.022, 0.13, 0.36);

    ctx.save();
    ctx.fillStyle = `rgba(28, 22, 16, ${shadowAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(g.x + bz * 0.45, g.y + bz * 0.25, baseR * shadowScale * 1.1, baseR * shadowScale * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Whisper-faint vertical plumb line connecting shadow to airborne ball
    if (liftPx > 2.2) {
      ctx.strokeStyle = 'rgba(31, 28, 24, 0.22)';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(ballX, ballY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 2. Optic-yellow ball (#d8df26) with crisp dark ink outline
    const r = baseR * (1 + clamp(bz * 0.032, 0, 0.30));
    ctx.fillStyle = PALETTE.ball;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ballX, ballY, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tiny pale specular dot
    ctx.fillStyle = PALETTE.ballHighlight;
    ctx.beginPath();
    ctx.arc(ballX - r * 0.28, ballY - r * 0.28, Math.max(1.1, r * 0.24), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawElevationStrip(ctx, layout, t, ballState, feet, activeShot, activeShotIndex, paused) {
    const { elevBox, elevLeft, elevRight, elevTop, elevBottom, halfL } = layout;
    const pElev = (yFt, zFt) => this._projectElev(yFt, zFt, layout);

    ctx.save();

    // --- Architectural section plate ---
    ctx.fillStyle = PALETTE.elevPlate;
    ctx.fillRect(elevBox.x, elevBox.y, elevBox.w, elevBox.h);
    ctx.strokeStyle = PALETTE.elevStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(elevBox.x + 0.5, elevBox.y + 0.5, elevBox.w - 1, elevBox.h - 1);

    // Subtle section title (top-left) & current altitude readout (top-right)
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 9px ${MONO_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Side elevation', elevBox.x + 10, elevBox.y + 6);

    const errFt = activeShot?.height_error_ft ?? 0.3;
    const zCur = ballState.pos[2] ?? 0;
    ctx.textAlign = 'right';
    ctx.fillText(
      `z ${zCur.toFixed(1)} ft  (±${errFt.toFixed(2)} ft)`,
      elevBox.x + elevBox.w - 10,
      elevBox.y + 6
    );

    // --- Horizontal reference lines (34" net height & 6' mark) ---
    const netH = this.court.netCenterH; // 2.833 ft = 34"
    const netLineY = pElev(0, netH).y;

    ctx.strokeStyle = 'rgba(37, 33, 28, 0.13)';
    ctx.lineWidth = 0.85;
    ctx.setLineDash([3, 4]);

    // Net height guide across strip
    ctx.beginPath();
    ctx.moveTo(elevLeft, netLineY);
    ctx.lineTo(elevRight, netLineY);
    ctx.stroke();

    // 6 ft height guide (and 9 ft if space allows)
    const refHeights = layout.elevSpanZ > 72 ? [6, 9] : [6];
    for (const hFt of refHeights) {
      if (hFt >= this.maxElevFt - 0.5) continue;
      const gy = pElev(0, hFt).y;
      ctx.beginPath();
      ctx.moveTo(elevLeft, gy);
      ctx.lineTo(elevRight, gy);
      ctx.stroke();

      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `500 8.5px ${MONO_FONT}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${hFt}'`, elevLeft - 5, gy);
    }
    ctx.setLineDash([]);

    // 34" axis label on left margin
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `500 8.5px ${MONO_FONT}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('34"', elevLeft - 5, netLineY);
    ctx.fillText("0'", elevLeft - 5, elevBottom);

    // --- Vertical court landmark guides (baselines ±22', kitchen lines ±7') ---
    const k = this.court.kitchen;
    ctx.strokeStyle = 'rgba(37, 33, 28, 0.11)';
    ctx.lineWidth = 0.85;
    ctx.setLineDash([2, 3]);
    for (const yMark of [-halfL, -k, k, halfL]) {
      const gx = pElev(yMark, 0).x;
      ctx.beginPath();
      ctx.moveTo(gx, elevTop);
      ctx.lineTo(gx, elevBottom);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // --- Ground court slice bar along z = 0 ---
    const nearBase = pElev(-halfL, 0).x;
    const farBase = pElev(halfL, 0).x;
    const nearKit = pElev(-k, 0).x;
    const farKit = pElev(k, 0).x;

    // Apron hairline baseline
    ctx.strokeStyle = 'rgba(54, 46, 38, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(elevLeft, elevBottom + 0.5);
    ctx.lineTo(elevRight, elevBottom + 0.5);
    ctx.stroke();

    // Slate court strip + deeper kitchen strip
    ctx.fillStyle = PALETTE.court;
    ctx.fillRect(nearBase, elevBottom - 1.5, farBase - nearBase, 3);
    ctx.fillStyle = PALETTE.kitchen;
    ctx.fillRect(nearKit, elevBottom - 1.5, farKit - nearKit, 3);

    // Quiet ground labels below the axis
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `500 8.5px ${MONO_FONT}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.fillText('Near', nearBase, elevBottom + 5);
    ctx.fillText('Far', farBase, elevBottom + 5);
    ctx.fillText('Net', pElev(0, 0).x, elevBottom + 5);

    // --- Tiny player foot position markers along ground bar ---
    for (const player of this.point.players || []) {
      const f = feet[player.id];
      if (!f) continue;
      const px = pElev(f[1], 0).x;
      const isHitter = Boolean(activeShot && activeShot.hitter === player.id);
      ctx.fillStyle = player.border_color || PALETTE.ink;
      ctx.globalAlpha = isHitter ? 0.95 : 0.52;
      ctx.beginPath();
      ctx.moveTo(px, elevBottom - 2);
      ctx.lineTo(px - 3, elevBottom - 6.5);
      ctx.lineTo(px + 3, elevBottom - 6.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // --- 34" Net at y = 0 ---
    const netBase = pElev(0, 0);
    const netTop = pElev(0, netH);

    // Net post & subtle vertical mesh ticks
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(netBase.x, netBase.y);
    ctx.lineTo(netTop.x, netTop.y);
    ctx.stroke();

    // Chalk-white 34" net tape cap
    ctx.fillStyle = PALETTE.chalk;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1;
    ctx.fillRect(netTop.x - 3.5, netTop.y - 2, 7, 4);
    ctx.strokeRect(netTop.x - 3.5, netTop.y - 2, 7, 4);

    // --- Earlier shot elevation trails in soft sepia ink ---
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < activeShotIndex; i += 1) {
      const curve = this.curves[i];
      if (!curve || curve.points.length < 2) continue;
      const age = activeShotIndex - i;
      const alpha = clamp(0.28 - (age - 1) * 0.014, 0.10, 0.28);
      ctx.strokeStyle = `rgba(116, 92, 68, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let j = 0; j < curve.points.length; j += 1) {
        const pt = pElev(curve.points[j].pos[1], curve.points[j].pos[2]);
        if (j === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    }
    ctx.restore();

    // --- Active shot ±height_error_ft uncertainty band ---
    const activeCurve = this.curves[activeShotIndex];
    if (activeCurve && activeCurve.points.length >= 2) {
      const pts = activeCurve.points;

      // Helper to fill an uncertainty ribbon along a slice of points
      const drawBandPolygon = (slicePts, fillStyle, strokeEdges) => {
        if (slicePts.length < 2) return;
        ctx.save();
        ctx.beginPath();
        for (let j = 0; j < slicePts.length; j += 1) {
          const p = pElev(slicePts[j].pos[1], slicePts[j].pos[2] + errFt);
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        for (let j = slicePts.length - 1; j >= 0; j -= 1) {
          const p = pElev(slicePts[j].pos[1], Math.max(0, slicePts[j].pos[2] - errFt));
          ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fillStyle = fillStyle;
        ctx.fill();

        if (strokeEdges) {
          ctx.strokeStyle = PALETTE.vermilionBandStroke;
          ctx.lineWidth = 0.85;
          ctx.setLineDash([3, 3]);
          // Upper bound
          ctx.beginPath();
          for (let j = 0; j < slicePts.length; j += 1) {
            const p = pElev(slicePts[j].pos[1], slicePts[j].pos[2] + errFt);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
          // Lower bound
          ctx.beginPath();
          for (let j = 0; j < slicePts.length; j += 1) {
            const p = pElev(slicePts[j].pos[1], Math.max(0, slicePts[j].pos[2] - errFt));
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      };

      // Faint full-shot uncertainty ghost band
      drawBandPolygon(pts, PALETTE.vermilionBandFuture, false);

      // Richer uncertainty band up to current time t
      const elapsedPts = [];
      for (let j = 0; j < pts.length; j += 1) {
        if (pts[j].t > t) break;
        elapsedPts.push(pts[j]);
      }
      elapsedPts.push({ t, pos: ballState.pos });
      drawBandPolygon(elapsedPts, PALETTE.vermilionBandFill, paused || this.viewMode === 'baseline');

      // --- Active shot vertical arc in crisp vermilion ink (#c4492d) ---
      ctx.save();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let j = 0; j < elapsedPts.length; j += 1) {
        const p = pElev(elapsedPts[j].pos[1], elapsedPts[j].pos[2]);
        if (j === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Bounce chalk dot on ground axis for active shot
    if (activeShot && activeShot.bounce && t >= activeShot.bounce.t) {
      const bp = pElev(activeShot.bounce.pos[1], 0);
      ctx.fillStyle = PALETTE.chalk;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Net-clip flash on 34" tape
    if (activeShot && activeShot.net_hit && t >= activeShot.net_hit.t) {
      const dtN = t - activeShot.net_hit.t;
      const fade = clamp(1 - dtN / 0.85, 0, 1);
      if (fade > 0.01) {
        const nh = pElev(activeShot.net_hit.pos[1], activeShot.net_hit.pos[2]);
        ctx.save();
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.globalAlpha = fade * 0.9;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(nh.x, nh.y, 4 + dtN * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // --- Ball & vertical ±height_error_ft bracket on elevation strip ---
    const bElev = pElev(ballState.pos[1], zCur);
    const bGround = pElev(ballState.pos[1], 0);

    // Subtle plumb line & ground shadow dot
    ctx.save();
    ctx.strokeStyle = 'rgba(31, 28, 24, 0.20)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(bElev.x, bElev.y);
    ctx.lineTo(bGround.x, bGround.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(31, 28, 24, 0.30)';
    ctx.beginPath();
    ctx.ellipse(bGround.x, bGround.y, 4.2, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vertical ±height_error_ft architectural bracket (subtle while playing, crisp & labeled when paused!)
    const zLo = Math.max(0, zCur - errFt);
    const zHi = zCur + errFt;
    const pLo = pElev(ballState.pos[1], zLo);
    const pHi = pElev(ballState.pos[1], zHi);
    const showDetailedBracket = paused;
    const bracketOffset = bElev.x > (elevLeft + elevRight) * 0.78 ? -12 : 12;
    const bx = bElev.x + bracketOffset;

    ctx.save();
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.globalAlpha = showDetailedBracket ? 0.92 : 0.38;
    ctx.lineWidth = showDetailedBracket ? 1.4 : 1.0;

    // Vertical stem
    ctx.beginPath();
    ctx.moveTo(bx, pHi.y);
    ctx.lineTo(bx, pLo.y);
    // Horizontal end caps
    const capW = showDetailedBracket ? 4.5 : 3.0;
    ctx.moveTo(bx - capW, pHi.y);
    ctx.lineTo(bx + capW, pHi.y);
    ctx.moveTo(bx - capW, pLo.y);
    ctx.lineTo(bx + capW, pLo.y);
    ctx.stroke();

    if (showDetailedBracket) {
      // Crisp callout label next to the bracket
      const txt = `±${errFt.toFixed(2)}'`;
      ctx.font = `600 9.5px ${MONO_FONT}`;
      const onLeft = bracketOffset < 0;
      ctx.textAlign = onLeft ? 'right' : 'left';
      ctx.textBaseline = 'middle';
      const tx = bx + (onLeft ? -7 : 7);
      const ty = clamp((pHi.y + pLo.y) / 2, elevTop + 6, elevBottom - 6);
      const tw = ctx.measureText(txt).width;

      // Soft paper backing behind bracket label
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(onLeft ? tx - tw - 3 : tx - 3, ty - 6, tw + 6, 12);

      ctx.globalAlpha = 1;
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillText(txt, tx, ty);
    }
    ctx.restore();

    // Optic-yellow ball on elevation strip (#d8df26 + dark ink outline)
    ctx.save();
    ctx.fillStyle = PALETTE.ball;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(bElev.x, bElev.y, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.ballHighlight;
    ctx.beginPath();
    ctx.arc(bElev.x - 1.3, bElev.y - 1.3, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  destroy() {
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
    this.nounCache.clear();
    this.paperPattern = null;
    this.toothPattern = null;
    this.paperTile = null;
    this.toothTile = null;
    this.canvas = null;
    this.ctx = null;
  }
}
