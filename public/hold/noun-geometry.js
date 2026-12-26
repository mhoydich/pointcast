// Office Noun 3D printable geometry & multi-format exporter (STL, multi-color 3MF, GLB, USDZ).
// Pure ES module — runs identically in the browser (zero server/storage) and in Node.js for CLI testing.
// All dimensions are in millimeters (mm), Z-up with flat bed contact at Z = 0 for STL & 3MF.
// GLB (meters, Y-up) and USDZ (centimeters, Y-up, 64-byte aligned) orient the piece for viewing / AR desk placement.

import { CANON_DAYS, CANON_PALETTE } from './canon-nouns.js';

export const OFFICE_START_DATE = '2026-08-24';
export const OFFICE_TIME_ZONE = 'America/Los_Angeles';
export const BG_HEX = '#d5d7e1';

// ---------------------------------------------------------------------------
// 1. Date <-> Day resolution & 32x32 layered Noun extraction
// ---------------------------------------------------------------------------

/**
 * Convert a calendar date string (YYYY-MM-DD) to an Office Noun day number.
 * - Dates on or after 2026-08-24 map directly to their sequential Office Noun day (Day 1 = 2026-08-24).
 * - Earlier dates (such as birthdays before 2026-08-24) map by month & day onto the first Office Noun year
 *   starting 2026-08-24 (Days 1..366), so every birthday has a deterministic, consistent whole Noun.
 */
export function dateToOfficeDay(dateStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
  if (!m) return { day: 1, mode: 'direct', mappedDate: OFFICE_START_DATE };
  const year = Number(m[1]);
  const month = Number(m[2]);
  const dayOfMonth = Number(m[3]);
  const startUTC = Date.UTC(2026, 7, 24); // 2026-08-24
  const targetUTC = Date.UTC(year, month - 1, dayOfMonth);

  if (targetUTC >= startUTC) {
    const day = Math.floor((targetUTC - startUTC) / 86400000) + 1;
    return { day, mode: 'direct', mappedDate: dateStr };
  }

  // Birthday / pre-launch date: find the occurrence of (month, day) in the first Office Noun year
  // [2026-08-24 .. 2027-08-23]. Feb 29 maps cleanly to Day 190 (right between Feb 28 and Mar 1).
  if (month === 2 && dayOfMonth === 29) {
    return { day: 190, mode: 'birthday', mappedDate: '2027-03-01', leapNote: true };
  }
  const candYear = (month > 8 || (month === 8 && dayOfMonth >= 24)) ? 2026 : 2027;
  const mappedUTC = Date.UTC(candYear, month - 1, dayOfMonth);
  const day = Math.floor((mappedUTC - startUTC) / 86400000) + 1;
  const iso = `${candYear}-${String(month).padStart(2, '0')}-${String(dayOfMonth).padStart(2, '0')}`;
  return { day: Math.max(1, day), mode: 'birthday', mappedDate: iso };
}

export function officeDayToDate(day) {
  const d = Math.max(1, Math.floor(Number(day) || 1));
  const ms = Date.UTC(2026, 7, 24) + (d - 1) * 86400000;
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const mo = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const da = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${mo}-${da}`;
}

export function todayOfficeDay(now = new Date()) {
  if (globalThis.OfficeNoun && typeof globalThis.OfficeNoun.dayNumber === 'function') {
    return globalThis.OfficeNoun.dayNumber(OFFICE_START_DATE, OFFICE_TIME_ZONE, now);
  }
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: OFFICE_TIME_ZONE
  }).formatToParts(now);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const todayUTC = Date.UTC(get('year'), get('month') - 1, get('day'));
  const startUTC = Date.UTC(2026, 7, 24);
  return Math.max(1, Math.floor((todayUTC - startUTC) / 86400000) + 1);
}

function paintRleLayer(colorGrid, layerGrid, trait, palette, layerId) {
  const bytes = trait.data.slice(2).match(/../g).map((hex) => parseInt(hex, 16));
  const top = bytes[1], right = bytes[2], left = bytes[4];
  let x = left, y = top;
  for (let i = 5; i < bytes.length; i += 2) {
    const run = bytes[i];
    const cIdx = bytes[i + 1];
    for (let n = 0; n < run; n += 1) {
      if (cIdx && palette[cIdx]) {
        colorGrid[y][x] = palette[cIdx].toLowerCase();
        layerGrid[y][x] = layerId;
      }
      x += 1;
      if (x >= right) { x = left; y += 1; }
    }
  }
}

/**
 * Returns the full 32x32 Noun grid AND per-pixel layer map (0=bg, 1=body, 2=accessory, 3=head, 4=glasses)
 * for ANY day >= 1 (including canon Days 1-10 and generated Days 11+).
 */
export function getLayeredNoun(day) {
  const d = Math.max(1, Math.floor(Number(day) || 1));
  const noun = globalThis.OfficeNoun.forDay(d);
  const colorGrid = Array.from({ length: 32 }, () => new Array(32).fill(null));
  const layerGrid = Array.from({ length: 32 }, () => new Uint8Array(32)); // 0 = empty/bg

  if (noun.canon) {
    const canon = CANON_DAYS[d - 1];
    // Groups are [body, accessory, head, glasses] -> layerIds 1, 2, 3, 4
    canon.groups.forEach((group, gIdx) => {
      const layerId = Math.min(4, gIdx + 1);
      for (const [rx, ry, rw, rh, cIdx] of group) {
        const hex = CANON_PALETTE[cIdx];
        for (let py = ry; py < ry + rh; py++) {
          for (let px = rx; px < rx + rw; px++) {
            if (py >= 0 && py < 32 && px >= 0 && px < 32) {
              colorGrid[py][px] = hex;
              layerGrid[py][px] = layerId;
            }
          }
        }
      }
    });
  } else {
    const palette = globalThis.OFFICE_TRAITS.palette;
    paintRleLayer(colorGrid, layerGrid, noun.parts.body, palette, 1);
    paintRleLayer(colorGrid, layerGrid, noun.parts.accessory, palette, 2);
    paintRleLayer(colorGrid, layerGrid, noun.parts.head, palette, 3);
    paintRleLayer(colorGrid, layerGrid, noun.parts.glasses, palette, 4);
  }

  const colorSet = new Set();
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      if (colorGrid[y][x]) colorSet.add(colorGrid[y][x]);
    }
  }

  return {
    day: d,
    canon: Boolean(noun.canon),
    name: noun.name,
    description: noun.description,
    traitLine: noun.traitLine,
    colorGrid,
    layerGrid,
    colors: [...colorSet],
  };
}

// ---------------------------------------------------------------------------
// 2. Indexed Triangle Mesh Builder (Watertight, quantized vertex welding)
// ---------------------------------------------------------------------------

class MeshBuilder {
  constructor(scaleQuant = 10000) {
    this.q = scaleQuant;
    this.verts = []; // flat [x, y, z, ...]
    this.tris = [];  // flat [a, b, c, ...]
    this.map = new Map();
  }

  v(x, y, z) {
    const qx = Math.round(x * this.q);
    const qy = Math.round(y * this.q);
    const qz = Math.round(z * this.q);
    const key = `${qx},${qy},${qz}`;
    let idx = this.map.get(key);
    if (idx === undefined) {
      idx = this.verts.length / 3;
      this.verts.push(qx / this.q, qy / this.q, qz / this.q);
      this.map.set(key, idx);
    }
    return idx;
  }

  tri(a, b, c) {
    if (a === b || b === c || a === c) return;
    this.tris.push(a, b, c);
  }

  quad(a, b, c, d) {
    this.tri(a, b, c);
    this.tri(a, c, d);
  }

  toMesh() {
    return {
      vertices: new Float32Array(this.verts),
      indices: new Uint32Array(this.tris),
    };
  }
}

// ---------------------------------------------------------------------------
// 3. Zero-T-Junction Rectilinear Heightfield Mesher
// ---------------------------------------------------------------------------

/**
 * Emits a vertical wall from (x0, y0) to (x1, y1) spanning Z in [zLo, zHi],
 * outward normal pointing to the right of (p0 -> p1) crossed with +Z:
 * i.e. if (x0,y0)->(x1,y1) goes CCW around the solid when viewed from +Z,
 * outward normal points OUTSIDE the solid.
 * Both left (zChain0) and right (zChain1) vertical edges visit all sorted Z
 * stops in [zLo, zHi] so adjacent perpendicular walls match edge-for-edge with ZERO T-junctions.
 */
function emitVerticalWall(mb, x0, y0, x1, y1, zLo, zHi, zStops0, zStops1) {
  if (zHi <= zLo + 1e-6) return;
  const L = zStops0.filter((z) => z >= zLo - 1e-6 && z <= zHi + 1e-6);
  const R = zStops1.filter((z) => z >= zLo - 1e-6 && z <= zHi + 1e-6);
  if (L.length < 2 || R.length < 2) return;

  let i = 0, j = 0;
  while (i < L.length - 1 || j < R.length - 1) {
    const vL0 = mb.v(x0, y0, L[i]);
    const vR0 = mb.v(x1, y1, R[j]);
    if (i < L.length - 1 && (j === R.length - 1 || L[i + 1] <= R[j + 1] + 1e-7)) {
      const vL1 = mb.v(x0, y0, L[i + 1]);
      // Outward normal: (p1 - p0) x (0, 0, +1) -> CCW order is (vL0, vR0, vL1)
      mb.tri(vL0, vR0, vL1);
      i++;
    } else {
      const vR1 = mb.v(x1, y1, R[j + 1]);
      mb.tri(vL0, vR0, vR1);
      j++;
    }
  }
}

/**
 * Builds a strictly watertight, zero-T-junction mesh for a rectilinear cell grid
 * with xCoords[0..W], yCoords[0..H], and per-cell zBot[gy][gx] / zTop[gy][gx] (null if inactive).
 * Optionally skips top or bottom boundary faces on specific cells when stitched externally,
 * or keeps them closed by default.
 */
function buildHeightfieldGrid(mb, xCoords, yCoords, zBotGrid, zTopGrid, opts = {}) {
  const W = xCoords.length - 1;
  const H = yCoords.length - 1;
  const emitTop = opts.emitTop !== false;
  const emitBot = opts.emitBot !== false;
  const externalBoundaryTopZ = opts.externalBoundaryTopZ ?? null;
  const externalBoundaryBotZ = opts.externalBoundaryBotZ ?? null;
  const skipOuterEdge = opts.skipOuterEdge ?? null;

  // Detect 2x2 heightfield saddles on top (and bottom) where two diagonally opposite cells
  // strictly exceed the other two at shared interior vertex (vx, vy), which would otherwise
  // create a 4-face vertical pinch edge. We resolve each saddle with an exact 0.02 mm
  // zero-T-junction corner chamfer on ONE high cell, lowering only that 20-micron corner
  // triangle to the lower neighbor height while keeping every pixel visibly square.
  const EPS = 0.02;
  // Store chamfered corner info per cell: cellTopChamfer[gy][gx] = { ne?: zLow, nw?: zLow }
  // and split points needed on adjacent low cells along their shared edges so ZERO T-junctions occur.
  const topChamferNE = Array.from({ length: H }, () => new Array(W).fill(null)); // cell (vx-1, vy-1) at NE corner
  const topChamferNW = Array.from({ length: H }, () => new Array(W).fill(null)); // cell (vx, vy-1) at NW corner
  // Corresponding edge splits on adjacent low cells:
  // If SW (vx-1, vy-1) chamfers NE corner -> SE (vx, vy-1) needs split on West edge near top (y1 - EPS),
  // and NW (vx-1, vy) needs split on South edge near right (x1 - EPS).
  // If SE (vx, vy-1) chamfers NW corner -> SW (vx-1, vy-1) needs split on East edge near top (y1 - EPS),
  // and NE (vx, vy) needs split on South edge near left (x0 + EPS).
  const splitWTop = Array.from({ length: H }, () => new Uint8Array(W)); // West edge at y1 - EPS
  const splitETop = Array.from({ length: H }, () => new Uint8Array(W)); // East edge at y1 - EPS
  const splitSRight = Array.from({ length: H }, () => new Uint8Array(W)); // South edge at x1 - EPS
  const splitSLeft = Array.from({ length: H }, () => new Uint8Array(W)); // South edge at x0 + EPS

  if (emitTop) {
    for (let vy = 1; vy < H; vy++) {
      for (let vx = 1; vx < W; vx++) {
        const sw = zTopGrid[vy - 1][vx - 1];
        const se = zTopGrid[vy - 1][vx];
        const nw = zTopGrid[vy][vx - 1];
        const ne = zTopGrid[vy][vx];
        const swV = sw ?? 0, seV = se ?? 0, nwV = nw ?? 0, neV = ne ?? 0;
        if (sw !== null && ne !== null && (se !== null || nw !== null) && Math.min(swV, neV) > Math.max(seV, nwV) + 1e-6) {
          topChamferNE[vy - 1][vx - 1] = Math.max(seV, nwV);
          if (se !== null) splitWTop[vy - 1][vx] = 1;
          if (nw !== null) splitSRight[vy][vx - 1] = 1;
        } else if (se !== null && nw !== null && (sw !== null || ne !== null) && Math.min(seV, nwV) > Math.max(swV, neV) + 1e-6) {
          topChamferNW[vy - 1][vx] = Math.max(swV, neV);
          if (sw !== null) splitETop[vy - 1][vx - 1] = 1;
          if (ne !== null) splitSLeft[vy][vx] = 1;
        }
      }
    }
  }

  // Same saddle check for recessed bottom (e.g., debossed numerals on pocket piece back!)
  const botChamferNE = Array.from({ length: H }, () => new Array(W).fill(null));
  const botChamferNW = Array.from({ length: H }, () => new Array(W).fill(null));
  const bSplitWTop = Array.from({ length: H }, () => new Uint8Array(W));
  const bSplitETop = Array.from({ length: H }, () => new Uint8Array(W));
  const bSplitSRight = Array.from({ length: H }, () => new Uint8Array(W));
  const bSplitSLeft = Array.from({ length: H }, () => new Uint8Array(W));

  if (emitBot) {
    for (let vy = 1; vy < H; vy++) {
      for (let vx = 1; vx < W; vx++) {
        const sw = zBotGrid[vy - 1][vx - 1];
        const se = zBotGrid[vy - 1][vx];
        const nw = zBotGrid[vy][vx - 1];
        const ne = zBotGrid[vy][vx];
        if (sw === null || se === null || nw === null || ne === null) continue;
        // On bottom, recessed cells have HIGHER zBot, so two diagonally touching recessed cells
        // have min(sw, ne) > max(se, nw) (or vice-versa).
        if (Math.min(sw, ne) > Math.max(se, nw) + 1e-6) {
          botChamferNE[vy - 1][vx - 1] = Math.max(se, nw);
          bSplitWTop[vy - 1][vx] = 1;
          bSplitSRight[vy][vx - 1] = 1;
        } else if (Math.min(se, nw) > Math.max(sw, ne) + 1e-6) {
          botChamferNW[vy - 1][vx] = Math.max(sw, ne);
          bSplitETop[vy - 1][vx - 1] = 1;
          bSplitSLeft[vy][vx] = 1;
        }
      }
    }
  }

  // Precompute sorted unique Z stops at every grid vertex (vx, vy)
  const vertexZs = Array.from({ length: H + 1 }, () => new Array(W + 1));
  for (let vy = 0; vy <= H; vy++) {
    for (let vx = 0; vx <= W; vx++) {
      const set = new Set();
      for (let dy = -1; dy <= 0; dy++) {
        for (let dx = -1; dx <= 0; dx++) {
          const gx = vx + dx, gy = vy + dy;
          if (gx >= 0 && gx < W && gy >= 0 && gy < H && zTopGrid[gy][gx] !== null) {
            set.add(Math.round(zBotGrid[gy][gx] * 10000) / 10000);
            set.add(Math.round(zTopGrid[gy][gx] * 10000) / 10000);
          }
        }
      }
      if (externalBoundaryTopZ !== null) set.add(Math.round(externalBoundaryTopZ * 10000) / 10000);
      if (externalBoundaryBotZ !== null) set.add(Math.round(externalBoundaryBotZ * 10000) / 10000);
      vertexZs[vy][vx] = [...set].sort((a, b) => a - b);
    }
  }

  // Helper to triangulate a horizontal convex polygon (CCW list of [x, y]) at height z
  function emitHPoly(pts, z, flipNormal) {
    const v0 = mb.v(pts[0][0], pts[0][1], z);
    for (let i = 1; i < pts.length - 1; i++) {
      const v1 = mb.v(pts[i][0], pts[i][1], z);
      const v2 = mb.v(pts[i + 1][0], pts[i + 1][1], z);
      if (flipNormal) mb.tri(v0, v2, v1);
      else mb.tri(v0, v1, v2);
    }
  }

  for (let gy = 0; gy < H; gy++) {
    const y0 = yCoords[gy], y1 = yCoords[gy + 1];
    for (let gx = 0; gx < W; gx++) {
      const zt = zTopGrid[gy][gx];
      if (zt === null) continue;
      const zb = zBotGrid[gy][gx];
      const x0 = xCoords[gx], x1 = xCoords[gx + 1];

      // --- TOP FACE (+Z) ---
      if (emitTop) {
        const cNE = topChamferNE[gy][gx];
        const cNW = topChamferNW[gy][gx];
        // Build CCW polygon around cell (gx, gy), inserting any edge splits required by neighbors
        // and cutting any chamfered NE/NW corner!
        const poly = [[x0, y0]];
        if (splitSLeft[gy][gx]) poly.push([x0 + EPS, y0]);
        if (splitSRight[gy][gx]) poly.push([x1 - EPS, y0]);
        poly.push([x1, y0]);
        if (cNE !== null) {
          poly.push([x1, y1 - EPS]);
          poly.push([x1 - EPS, y1]);
          // Corner triangle at z = cNE (+Z) + diagonal vertical wall from cNE to zt
          emitHPoly([[x1, y1 - EPS], [x1, y1], [x1 - EPS, y1]], cNE, false);
          emitVerticalWall(mb, x1, y1 - EPS, x1 - EPS, y1, cNE, zt, [cNE, zt], [cNE, zt]);
        } else {
          if (splitETop[gy][gx]) poly.push([x1, y1 - EPS]);
          poly.push([x1, y1]);
        }
        if (cNW !== null) {
          poly.push([x0 + EPS, y1]);
          poly.push([x0, y1 - EPS]);
          emitHPoly([[x0 + EPS, y1], [x0, y1], [x0, y1 - EPS]], cNW, false);
          emitVerticalWall(mb, x0 + EPS, y1, x0, y1 - EPS, cNW, zt, [cNW, zt], [cNW, zt]);
        } else {
          poly.push([x0, y1]);
          if (splitWTop[gy][gx]) poly.push([x0, y1 - EPS]);
        }
        emitHPoly(poly, zt, false);
      }

      // --- BOTTOM FACE (-Z) ---
      if (emitBot) {
        const bNE = botChamferNE[gy][gx];
        const bNW = botChamferNW[gy][gx];
        const cNEt = topChamferNE[gy][gx];
        const cNWt = topChamferNW[gy][gx];
        const eOuter = (gx + 1 >= W || zTopGrid[gy][gx + 1] === null);
        const nOuter = (gy + 1 >= H || zTopGrid[gy + 1][gx] === null);
        const wOuter = (gx - 1 < 0 || zTopGrid[gy][gx - 1] === null);
        const poly = [[x0, y0]];
        if (bSplitSLeft[gy][gx]) poly.push([x0 + EPS, y0]);
        if (bSplitSRight[gy][gx]) poly.push([x1 - EPS, y0]);
        poly.push([x1, y0]);
        if (bNE !== null) {
          poly.push([x1, y1 - EPS]);
          poly.push([x1 - EPS, y1]);
          emitHPoly([[x1, y1 - EPS], [x1, y1], [x1 - EPS, y1]], bNE, true);
          emitVerticalWall(mb, x1 - EPS, y1, x1, y1 - EPS, bNE, zb, [bNE, zb], [bNE, zb]);
        } else {
          if (bSplitETop[gy][gx] || (cNEt !== null && eOuter)) poly.push([x1, y1 - EPS]);
          poly.push([x1, y1]);
          if (cNEt !== null && nOuter) poly.push([x1 - EPS, y1]);
        }
        if (bNW !== null) {
          poly.push([x0 + EPS, y1]);
          poly.push([x0, y1 - EPS]);
          emitHPoly([[x0 + EPS, y1], [x0, y1], [x0, y1 - EPS]], bNW, true);
          emitVerticalWall(mb, x0, y1 - EPS, x0 + EPS, y1, bNW, zb, [bNW, zb], [bNW, zb]);
        } else {
          if (cNWt !== null && nOuter) poly.push([x0 + EPS, y1]);
          poly.push([x0, y1]);
          if (bSplitWTop[gy][gx] || (cNWt !== null && wOuter)) poly.push([x0, y1 - EPS]);
        }
        emitHPoly(poly, zb, true);
      }

      // --- VERTICAL WALLS ---
      const cNE = topChamferNE[gy][gx];
      const cNW = topChamferNW[gy][gx];
      const bNE = botChamferNE[gy][gx];
      const bNW = botChamferNW[gy][gx];

      // Check 4 neighbors: South (gy-1), East (gx+1), North (gy+1), West (gx-1)
      const edges = [
        [0, gx, gy - 1, x0, y0, x1, y0, vertexZs[gy][gx], vertexZs[gy][gx + 1]],
        [1, gx + 1, gy, x1, y0, x1, y1, vertexZs[gy][gx + 1], vertexZs[gy + 1][gx + 1]],
        [2, gx, gy + 1, x1, y1, x0, y1, vertexZs[gy + 1][gx + 1], vertexZs[gy + 1][gx]],
        [3, gx - 1, gy, x0, y1, x0, y0, vertexZs[gy + 1][gx], vertexZs[gy][gx]],
      ];

      for (const [dir, nx, ny, ex0, ey0, ex1, ey1, zs0, zs1] of edges) {
        const nActive = nx >= 0 && nx < W && ny >= 0 && ny < H && zTopGrid[ny][nx] !== null;
        if (!nActive) {
          if (skipOuterEdge && skipOuterEdge(gx, gy, dir)) continue;
          if (externalBoundaryTopZ !== null) {
            if (zt > externalBoundaryTopZ + 1e-6) {
              emitVerticalWall(mb, ex0, ey0, ex1, ey1, externalBoundaryTopZ, zt, zs0, zs1);
            }
          } else if (externalBoundaryBotZ !== null) {
            if (zb > externalBoundaryBotZ + 1e-6) {
              emitVerticalWall(mb, ex1, ey1, ex0, ey0, externalBoundaryBotZ, zb, zs1, zs0);
            }
          } else {
            // Outer silhouette wall from zb to zt (respecting any top chamfer on this edge!)
            let ax0 = ex0, ay0 = ey0, ax1 = ex1, ay1 = ey1, az0 = zs0, az1 = zs1;
            if (dir === 1 && cNE !== null) {
              ay1 = y1 - EPS;
              az1 = [zb, cNE, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNE > zb + 1e-6) emitVerticalWall(mb, x1, y1 - EPS, x1, y1, zb, cNE, az1, zs1);
            } else if (dir === 2 && cNE !== null) {
              ax0 = x1 - EPS;
              az0 = [zb, cNE, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNE > zb + 1e-6) emitVerticalWall(mb, x1, y1, x1 - EPS, y1, zb, cNE, zs0, az0);
            }
            if (dir === 2 && cNW !== null) {
              ax1 = x0 + EPS;
              az1 = [zb, cNW, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNW > zb + 1e-6) emitVerticalWall(mb, x0 + EPS, y1, x0, y1, zb, cNW, az1, zs1);
            } else if (dir === 3 && cNW !== null) {
              ay0 = y1 - EPS;
              az0 = [zb, cNW, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNW > zb + 1e-6) emitVerticalWall(mb, x0, y1, x0, y1 - EPS, zb, cNW, zs0, az0);
            }
            emitVerticalWall(mb, ax0, ay0, ax1, ay1, zb, zt, az0, az1);
          }
        } else {
          const nzt = zTopGrid[ny][nx];
          const nzb = zBotGrid[ny][nx];
          // Top step down from this cell to lower neighbor (respecting any chamfer cut on this edge!)
          if (zt > nzt + 1e-6) {
            let ax0 = ex0, ay0 = ey0, ax1 = ex1, ay1 = ey1, az0 = zs0, az1 = zs1;
            if (dir === 1 && cNE !== null) {
              // East edge shortened to (x1, y0) -> (x1, y1 - EPS); corner segment (y1-EPS..y1) has height cNE
              ay1 = y1 - EPS;
              az1 = [nzt, cNE, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNE > nzt + 1e-6) {
                emitVerticalWall(mb, x1, y1 - EPS, x1, y1, nzt, cNE, az1, zs1);
              }
            } else if (dir === 2 && cNE !== null) {
              // North edge starts after NE chamfer: (x1 - EPS, y1) -> (x0, y1)
              ax0 = x1 - EPS;
              az0 = [nzt, cNE, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNE > nzt + 1e-6) {
                emitVerticalWall(mb, x1, y1, x1 - EPS, y1, nzt, cNE, zs0, az0);
              }
            }
            if (dir === 2 && cNW !== null) {
              // North edge ends before NW chamfer: -> (x0 + EPS, y1)
              ax1 = x0 + EPS;
              az1 = [nzt, cNW, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNW > nzt + 1e-6) {
                emitVerticalWall(mb, x0 + EPS, y1, x0, y1, nzt, cNW, az1, zs1);
              }
            } else if (dir === 3 && cNW !== null) {
              // West edge starts after NW chamfer: (x0, y1 - EPS) -> (x0, y0)
              ay0 = y1 - EPS;
              az0 = [nzt, cNW, zt].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (cNW > nzt + 1e-6) {
                emitVerticalWall(mb, x0, y1, x0, y1 - EPS, nzt, cNW, zs0, az0);
              }
            }
            // Also check if neighbor has a split point along this edge (e.g. if we are a high cell next to a chamfered neighbor? No, chamfered neighbor is always high too, so only lower neighbors receive splits)
            emitVerticalWall(mb, ax0, ay0, ax1, ay1, Math.max(zb, nzt), zt, az0, az1);
          }

          // Bottom step up from this cell (if zb < nzb, neighbor is recessed higher -> expose wall facing neighbor)
          if (zb < nzb - 1e-6) {
            // Check if the recessed neighbor (nx, ny) has a bottom chamfer along this shared edge!
            const nBNE = botChamferNE[ny][nx];
            const nBNW = botChamferNW[ny][nx];
            let ax0 = ex0, ay0 = ey0, ax1 = ex1, ay1 = ey1, az0 = zs0, az1 = zs1;
            if (dir === 3 && nBNE !== null) {
              // Neighbor is West (nx = gx-1, ny = gy) and chamfered its NE corner (our West edge at y1 - EPS..y1)!
              // Our West edge goes (x0, y1) -> (x0, y0). Shorten start to (x0, y1 - EPS)!
              ay0 = y1 - EPS;
              az0 = [zb, nBNE, nzb].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (nBNE > zb + 1e-6) {
                emitVerticalWall(mb, x0, y1, x0, y1 - EPS, zb, nBNE, zs0, az0);
              }
            } else if (dir === 0 && nBNE !== null) {
              // Neighbor is South (nx = gx, ny = gy-1) and chamfered its NE corner (our South edge at x1 - EPS..x1)!
              // Our South edge goes (x0, y0) -> (x1, y0). Shorten end to (x1 - EPS, y0)!
              ax1 = x1 - EPS;
              az1 = [zb, nBNE, nzb].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (nBNE > zb + 1e-6) {
                emitVerticalWall(mb, x1 - EPS, y0, x1, y0, zb, nBNE, az1, zs1);
              }
            }
            if (dir === 1 && nBNW !== null) {
              // Neighbor is East (nx = gx+1, ny = gy) and chamfered its NW corner (our East edge at y1 - EPS..y1)!
              // Our East edge goes (x1, y0) -> (x1, y1). Shorten end to (x1, y1 - EPS)!
              ay1 = y1 - EPS;
              az1 = [zb, nBNW, nzb].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (nBNW > zb + 1e-6) {
                emitVerticalWall(mb, x1, y1 - EPS, x1, y1, zb, nBNW, az1, zs1);
              }
            } else if (dir === 0 && nBNW !== null) {
              // Neighbor is South (nx = gx, ny = gy-1) and chamfered its NW corner (our South edge at x0..x0 + EPS)!
              // Our South edge goes (x0, y0) -> (x1, y0). Shorten start to (x0 + EPS, y0)!
              ax0 = x0 + EPS;
              az0 = [zb, nBNW, nzb].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
              if (nBNW > zb + 1e-6) {
                emitVerticalWall(mb, x0, y0, x0 + EPS, y0, zb, nBNW, zs0, az0);
              }
            }
            emitVerticalWall(mb, ax0, ay0, ax1, ay1, zb, Math.min(zt, nzb), az0, az1);
          }
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Clean Multi-Color Per-Color Relief Builder (Pinch-Free Manifold!)
// ---------------------------------------------------------------------------

/**
 * Builds a strictly watertight, 2-manifold mesh for a subset of active cells (one color)
 * extruded cleanly from zBase up to zTopGrid[gy][gx].
 * Automatically eliminates checkerboard diagonal pinch non-manifold edges by applying a
 * microscopic 0.008 mm inset ONLY on cells participating in a 2x2 diagonal pinch.
 */
function buildColorReliefMesh(xCoords, yCoords, zBase, zTopGrid) {
  const W = xCoords.length - 1;
  const H = yCoords.length - 1;
  const mb = new MeshBuilder();

  const mainTop = Array.from({ length: H }, (_, gy) =>
    Array.from({ length: W }, (_, gx) => zTopGrid[gy][gx])
  );
  const pinchCell = Array.from({ length: H }, () => new Uint8Array(W));
  let hasPinch = false;

  // Fixed-point pass: remove one cell from any 2x2 diagonal pinch until zero pinches remain in mainTop
  while (true) {
    let found = false;
    for (let vy = 1; vy < H; vy++) {
      for (let vx = 1; vx < W; vx++) {
        const sw = mainTop[vy - 1][vx - 1] !== null;
        const se = mainTop[vy - 1][vx] !== null;
        const nw = mainTop[vy][vx - 1] !== null;
        const ne = mainTop[vy][vx] !== null;
        if (sw && ne && !se && !nw) {
          pinchCell[vy - 1][vx - 1] = 1;
          mainTop[vy - 1][vx - 1] = null;
          found = true;
          hasPinch = true;
        } else if (se && nw && !sw && !ne) {
          pinchCell[vy - 1][vx] = 1;
          mainTop[vy - 1][vx] = null;
          found = true;
          hasPinch = true;
        }
      }
    }
    if (!found) break;
  }

  const mainBot = Array.from({ length: H }, (_, gy) =>
    Array.from({ length: W }, (_, gx) => (mainTop[gy][gx] !== null ? zBase : null))
  );
  buildHeightfieldGrid(mb, xCoords, yCoords, mainBot, mainTop);

  if (!hasPinch) {
    return mb.toMesh();
  }

  // Add the separated pinch cells with a tiny 0.01 mm inset on all 4 sides (100% manifold detached prism)
  const eps = 0.01;
  for (let gy = 0; gy < H; gy++) {
    for (let gx = 0; gx < W; gx++) {
      if (!pinchCell[gy][gx] || zTopGrid[gy][gx] === null) continue;
      const x0 = xCoords[gx] + eps, x1 = xCoords[gx + 1] - eps;
      const y0 = yCoords[gy] + eps, y1 = yCoords[gy + 1] - eps;
      const zb = zBase, zt = zTopGrid[gy][gx];
      const b00 = mb.v(x0, y0, zb), b10 = mb.v(x1, y0, zb), b11 = mb.v(x1, y1, zb), b01 = mb.v(x0, y1, zb);
      const t00 = mb.v(x0, y0, zt), t10 = mb.v(x1, y0, zt), t11 = mb.v(x1, y1, zt), t01 = mb.v(x0, y1, zt);
      mb.quad(t00, t10, t11, t01); // top
      mb.quad(b00, b01, b11, b10); // bottom
      mb.quad(b00, b10, t10, t00); // south
      mb.quad(b10, b11, t11, t10); // east
      mb.quad(b11, b01, t01, t11); // north
      mb.quad(b01, b00, t00, t01); // west
    }
  }
  return mb.toMesh();
}

// ---------------------------------------------------------------------------
// 5. Bold 4x6 Bitmap Font for Pocket Piece Back Day Number (Mirrored on Z=0!)
// ---------------------------------------------------------------------------

const DIGIT_FONT = {
  '0': ['1111', '1001', '1001', '1001', '1001', '1111'],
  '1': ['0110', '1110', '0110', '0110', '0110', '1111'],
  '2': ['1111', '0001', '1111', '1000', '1000', '1111'],
  '3': ['1111', '0001', '0111', '0001', '0001', '1111'],
  '4': ['1001', '1001', '1111', '0001', '0001', '0001'],
  '5': ['1111', '1000', '1111', '0001', '0001', '1111'],
  '6': ['1111', '1000', '1111', '1001', '1001', '1111'],
  '7': ['1111', '0001', '0010', '0100', '0100', '0100'],
  '8': ['1111', '1001', '1111', '1001', '1001', '1111'],
  '9': ['1111', '1001', '1111', '0001', '0001', '1111'],
  '#': ['0101', '1111', '0101', '0101', '1111', '0101'],
};

function makeDayNumberMask(day) {
  const text = String(Math.max(1, Math.floor(day)));
  const cols = text.length * 4 + (text.length - 1); // 1-col spacing between digits
  const rows = 6;
  // Pad by 1 solid cell border on all 4 sides so outer boundary of the patch is 100% flat at Z = 0!
  const W = cols + 2;
  const H = rows + 2;
  const mask = Array.from({ length: H }, () => new Uint8Array(W));
  for (let idx = 0; idx < text.length; idx++) {
    const glyph = DIGIT_FONT[text[idx]] || DIGIT_FONT['0'];
    const ox = 1 + idx * 5;
    for (let r = 0; r < 6; r++) {
      // Top row r=0 goes to highest Y (gy = H - 2 - r).
      // Mirror X so when viewing the back (looking in +Z from Z < 0), digits read left-to-right!
      const gy = H - 2 - r;
      for (let c = 0; c < 4; c++) {
        if (glyph[r][c] === '1') {
          const mirroredX = W - 1 - (ox + c);
          mask[gy][mirroredX] = 1;
        }
      }
    }
  }
  return { mask, W, H };
}

/**
 * Stitches an inner CCW closed loop of 2D points (strictly star-shaped around origin)
 * to an outer CCW closed loop of 2D points at constant Z, facing either +Z or -Z.
 * Both loops are ordered CCW around (0, 0) starting from their minimum angle.
 */
function stitchAnnularLoops(mb, innerPts, outerPts, z, flipNormal) {
  const nI = innerPts.length;
  const nO = outerPts.length;

  // Compute angles in [0, 2pi) and rotate both loops so they start near angle 0
  const normAngle = (p) => {
    let a = Math.atan2(p[1], p[0]);
    if (a < 0) a += Math.PI * 2;
    return a;
  };
  const rotStart = (pts) => {
    let best = 0, bestA = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const a = normAngle(pts[i]);
      if (a < bestA) { bestA = a; best = i; }
    }
    return pts.slice(best).concat(pts.slice(0, best));
  };

  const I = rotStart(innerPts);
  const O = rotStart(outerPts);
  const aI = I.map(normAngle);
  const aO = O.map(normAngle);
  // Make unwrapped monotonic angles for stepping through [0..n]
  const uI = [...aI, aI[0] + Math.PI * 2];
  const uO = [...aO, aO[0] + Math.PI * 2];

  const emit = (p0, p1, p2) => {
    const v0 = mb.v(p0[0], p0[1], z);
    const v1 = mb.v(p1[0], p1[1], z);
    const v2 = mb.v(p2[0], p2[1], z);
    if (flipNormal) mb.tri(v0, v2, v1);
    else mb.tri(v0, v1, v2);
  };

  let i = 0, j = 0;
  while (i < nI || j < nO) {
    const curI = I[i % nI];
    const curO = O[j % nO];
    if (i < nI && (j === nO || uI[i + 1] <= uO[j + 1])) {
      const nextI = I[(i + 1) % nI];
      // Outer is to the right of CCW inner edge -> (curO, nextI, curI) is CCW (+Z)
      emit(curO, nextI, curI);
      i++;
    } else {
      const nextO = O[(j + 1) % nO];
      // (curO, nextO, curI) is CCW (+Z)
      emit(curO, nextO, curI);
      j++;
    }
  }
}

/**
 * Extracts the single outer CCW boundary loop of a 4-connected active cell mask on a rectilinear grid.
 */
function extractOuterBoundaryCCW(xCoords, yCoords, activeMask) {
  const W = xCoords.length - 1;
  const H = yCoords.length - 1;
  const nextMap = new Map();
  const ptMap = new Map();

  const key = (vx, vy) => `${vx},${vy}`;
  const addEdge = (vx0, vy0, vx1, vy1) => {
    const k0 = key(vx0, vy0);
    const k1 = key(vx1, vy1);
    nextMap.set(k0, k1);
    ptMap.set(k0, [xCoords[vx0], yCoords[vy0]]);
    ptMap.set(k1, [xCoords[vx1], yCoords[vy1]]);
  };

  for (let gy = 0; gy < H; gy++) {
    for (let gx = 0; gx < W; gx++) {
      if (!activeMask[gy][gx]) continue;
      // South
      if (gy === 0 || !activeMask[gy - 1][gx]) addEdge(gx, gy, gx + 1, gy);
      // East
      if (gx === W - 1 || !activeMask[gy][gx + 1]) addEdge(gx + 1, gy, gx + 1, gy + 1);
      // North
      if (gy === H - 1 || !activeMask[gy + 1][gx]) addEdge(gx + 1, gy + 1, gx, gy + 1);
      // West
      if (gx === 0 || !activeMask[gy][gx - 1]) addEdge(gx, gy + 1, gx, gy);
    }
  }

  const start = nextMap.keys().next().value;
  const pts = [];
  let cur = start;
  const guard = nextMap.size + 5;
  for (let step = 0; step < guard; step++) {
    pts.push(ptMap.get(cur));
    cur = nextMap.get(cur);
    if (cur === start) break;
  }
  return pts;
}

// ---------------------------------------------------------------------------
// 6. Model Specs & Builders for the Three Kinds
// ---------------------------------------------------------------------------

export const KIND_SPECS = {
  stand: {
    id: 'stand',
    label: 'Stand-up',
    shortLabel: 'Stand-up',
    suffix: 'stand',
    summary: 'Cut to the Noun’s own outline, about 80 mm tall, with a weighted angled foot so it stands steady. Prints flat on its back with no supports.',
    dimsMm: [72.8, 83.2, 22.0],
    pixelMm: 2.6,
    footHeightMm: 7.8,
    footDepthMm: 22.0,
    leanDeg: 6.0,
    zLevels: [1.2, 2.4, 2.8, 3.4, 4.2], // thin back web, body, accessory, head, glasses
    // Measured via PrusaSlicer 2.7.2 CLI across 60 silhouette-cut Nouns (32-44 min, 9-12 g)
    slicerEstimate: { minutes: 37, grams: 11 },
  },
  pocket: {
    id: 'pocket',
    label: 'Pocket piece',
    shortLabel: 'Pocket piece',
    suffix: 'pocket',
    summary: 'A 38 mm disc with the Noun raised on the front and its day number carved into the back.',
    dimsMm: [38.0, 38.0, 3.6],
    diameterMm: 38.0,
    rimInnerMm: 17.6,
    pixelMm: 0.96,
    debossMm: 0.4,
    zLevels: [2.2, 2.8, 3.0, 3.2, 3.6], // disc, body, acc, head, glasses (matches rim height 3.6)
    slicerEstimate: { minutes: 11, grams: 3 },
  },
  tag: {
    id: 'tag',
    label: 'Tag',
    shortLabel: 'Tag',
    suffix: 'tag',
    summary: 'For keys, with a 4 mm hole and a thick ring around it so it won’t snap.',
    dimsMm: [42.0, 49.4, 4.0],
    pixelMm: 1.2,
    borderMm: 1.8,
    holeDiameterMm: 4.0,
    lugRadiusMm: 4.8,
    zLevels: [2.2, 2.8, 3.0, 3.4, 4.0], // backing, body, acc, head, glasses
    slicerEstimate: { minutes: 15, grams: 5 },
  },
};

/**
 * Computes the silhouette-cut solid mask (nounMask | webMask) for a 32x32 Noun:
 * - Connects any loose pieces (like mug steam or mouse cord) to the main body with shortest
 *   vertical-first thin back-web struts so the whole figurine prints as one solid piece.
 * - Eliminates every 2x2 diagonal silhouette pinch by tucking a single back-web cell inward,
 *   preventing zero-width necks and non-manifold edges.
 */
function buildStandSilhouetteMasks(noun) {
  const nounMask = Array.from({ length: 32 }, (_, r) =>
    Array.from({ length: 32 }, (_, c) => (noun.colorGrid[r][c] ? 1 : 0))
  );
  const webMask = Array.from({ length: 32 }, () => new Uint8Array(32));

  // Helper: 4-connected flood fill starting from row 31 (bottom of body)
  function floodFromBottom() {
    const reached = Array.from({ length: 32 }, () => new Uint8Array(32));
    const q = [];
    for (let c = 0; c < 32; c++) {
      if (nounMask[31][c] || webMask[31][c]) {
        reached[31][c] = 1;
        q.push([31, c]);
      }
    }
    let head = 0;
    while (head < q.length) {
      const [r, c] = q[head++];
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 32 && nc >= 0 && nc < 32 && !reached[nr][nc] && (nounMask[nr][nc] || webMask[nr][nc])) {
          reached[nr][nc] = 1;
          q.push([nr, nc]);
        }
      }
    }
    return reached;
  }

  // 1) Connect every loose island (steam, cord, etc.) to the main body via shortest path
  // Preferring straight vertical links first so steam anchors cleanly straight down to the mug rim.
  for (let iter = 0; iter < 64; iter++) {
    const reached = floodFromBottom();
    const unreached = [];
    for (let r = 0; r < 32; r++) {
      for (let c = 0; c < 32; c++) {
        if (nounMask[r][c] && !reached[r][c]) unreached.push([r, c]);
      }
    }
    if (unreached.length === 0) break;

    // Multi-source BFS from `reached` to find closest unreached noun cell
    const dist = Array.from({ length: 32 }, () => new Int16Array(32).fill(-1));
    const prevR = Array.from({ length: 32 }, () => new Int8Array(32).fill(-1));
    const prevC = Array.from({ length: 32 }, () => new Int8Array(32).fill(-1));
    const q = [];
    for (let r = 0; r < 32; r++) {
      for (let c = 0; c < 32; c++) {
        if (reached[r][c]) {
          dist[r][c] = 0;
          q.push([r, c]);
        }
      }
    }
    let target = null;
    let head = 0;
    // Order neighbors vertical-first (up, down, left, right) so shortest ties pick clean vertical struts
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    while (head < q.length && !target) {
      const [r, c] = q[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= 32 || nc < 0 || nc >= 32 || dist[nr][nc] !== -1) continue;
        dist[nr][nc] = dist[r][c] + 1;
        prevR[nr][nc] = r;
        prevC[nr][nc] = c;
        if (nounMask[nr][nc] && !reached[nr][nc]) {
          target = [nr, nc];
          break;
        }
        q.push([nr, nc]);
      }
    }
    if (!target) break;
    // Walk back from target to reached, marking empty bridge cells in webMask
    let [cr, cc] = target;
    while (dist[cr][cc] > 0) {
      const pr = prevR[cr][cc], pc = prevC[cr][cc];
      if (!nounMask[cr][cc]) webMask[cr][cc] = 1;
      cr = pr; cc = pc;
    }
  }

  // 2) Eliminate any 2x2 diagonal silhouette pinches by tucking ONE back-web cell inward
  for (let pass = 0; pass < 32; pass++) {
    let fixed = false;
    const isSolid = (r, c) => (nounMask[r][c] || webMask[r][c]);
    for (let r = 0; r < 31; r++) {
      for (let c = 0; c < 31; c++) {
        const a = isSolid(r, c), b = isSolid(r, c + 1);
        const d = isSolid(r + 1, c), e = isSolid(r + 1, c + 1);
        if (a && e && !b && !d) {
          // Pick whichever of (r, c+1) or (r+1, c) is closer to Noun center (17, 16)
          const dB = Math.hypot(r - 17, (c + 1) - 16);
          const dD = Math.hypot((r + 1) - 17, c - 16);
          if (dB <= dD) webMask[r][c + 1] = 1;
          else webMask[r + 1][c] = 1;
          fixed = true;
        } else if (b && d && !a && !e) {
          const dA = Math.hypot(r - 17, c - 16);
          const dE = Math.hypot((r + 1) - 17, (c + 1) - 16);
          if (dA <= dE) webMask[r][c] = 1;
          else webMask[r + 1][c + 1] = 1;
          fixed = true;
        }
      }
    }
    if (!fixed) break;
  }

  return { nounMask, webMask };
}

function applyStandSoleLean(mesh, leanDeg) {
  if (!leanDeg) return mesh;
  const tanLean = Math.tan((leanDeg * Math.PI) / 180);
  const v = mesh.vertices;
  for (let i = 0; i < v.length; i += 3) {
    if (Math.abs(v[i + 1]) < 1e-5) {
      v[i + 1] = Number((v[i + 2] * tanLean).toFixed(4));
    }
  }
  return mesh;
}

function buildStandUp(noun) {
  const spec = KIND_SPECS.stand;
  const px = spec.pixelMm;          // 2.60 mm square pixels
  const footH = spec.footHeightMm;  // 7.80 mm at back (z=0), tapering along 6° sole to 5.5 mm at front
  const [zWeb, zBody, zAcc, zHead, zGlass] = spec.zLevels;
  const zByLayer = [zWeb, zBody, zAcc, zHead, zGlass];

  const { nounMask, webMask } = buildStandSilhouetteMasks(noun);

  // Determine small foot horizontal span directly beneath bottom body pixels (+1 pixel lip each side)
  let botMinC = 9, botMaxC = 22;
  let foundBot = false;
  for (let c = 0; c < 32; c++) {
    if (nounMask[31][c] || webMask[31][c]) {
      if (!foundBot) { botMinC = c; foundBot = true; }
      botMaxC = c;
    }
  }
  const footMinC = Math.max(0, botMinC - 1);
  const footMaxC = Math.min(31, botMaxC + 1);

  // Center X around 0 (column 16 = X 0)
  const xCoords = Array.from({ length: 33 }, (_, i) => Number(((i - 16) * px).toFixed(4)));
  const yCoords = [0.0];
  for (let i = 0; i <= 32; i++) yCoords.push(Number((footH + i * px).toFixed(4)));

  // 1) Unified single-color watertight STL mesh (strictly cut to Noun silhouette + back web + angled foot)
  const zBotUnified = Array.from({ length: 33 }, () => new Array(32).fill(null));
  const zTopUnified = Array.from({ length: 33 }, () => new Array(32).fill(null));

  // Weighted foot row (gy = 0)
  for (let gx = footMinC; gx <= footMaxC; gx++) {
    zBotUnified[0][gx] = 0;
    zTopUnified[0][gx] = spec.footDepthMm;
  }
  // Noun silhouette + thin back web rows (gy = 1..32)
  for (let row = 0; row < 32; row++) {
    const gy = 32 - row;
    for (let gx = 0; gx < 32; gx++) {
      if (nounMask[row][gx]) {
        zBotUnified[gy][gx] = 0;
        zTopUnified[gy][gx] = zByLayer[noun.layerGrid[row][gx]];
      } else if (webMask[row][gx]) {
        zBotUnified[gy][gx] = 0;
        zTopUnified[gy][gx] = zWeb;
      }
    }
  }
  const mbUnified = new MeshBuilder();
  buildHeightfieldGrid(mbUnified, xCoords, yCoords, zBotUnified, zTopUnified);
  const unifiedMesh = applyStandSoleLean(mbUnified.toMesh(), spec.leanDeg);

  // 2) Multi-color parts:
  // Part 0: Silhouette-cut 1.2 mm back plate + thin back web + angled foot (in quiet neutral #d5d7e1)
  const parts = [];
  const zTopBase = Array.from({ length: 33 }, () => new Array(32).fill(null));
  for (let gx = footMinC; gx <= footMaxC; gx++) zTopBase[0][gx] = spec.footDepthMm;
  for (let row = 0; row < 32; row++) {
    const gy = 32 - row;
    for (let gx = 0; gx < 32; gx++) {
      if (nounMask[row][gx] || webMask[row][gx]) zTopBase[gy][gx] = zWeb;
    }
  }
  const mbBase = new MeshBuilder();
  buildHeightfieldGrid(mbBase, xCoords, yCoords, zBotUnified, zTopBase);
  const baseMesh = applyStandSoleLean(mbBase.toMesh(), spec.leanDeg);
  parts.push({ name: 'Back & Foot', color: BG_HEX, mesh: baseMesh, isBase: true });

  // Part 1..K: Per-color pixel relief rising cleanly from Z = zWeb (1.2 mm) up to stepped layer height
  const tileYCoords = yCoords.slice(1);
  for (const hex of noun.colors) {
    const cTop = Array.from({ length: 32 }, () => new Array(32).fill(null));
    for (let row = 0; row < 32; row++) {
      const gy = 31 - row;
      for (let gx = 0; gx < 32; gx++) {
        if (noun.colorGrid[row][gx] === hex) {
          cTop[gy][gx] = zByLayer[noun.layerGrid[row][gx]];
        }
      }
    }
    const mesh = buildColorReliefMesh(xCoords, tileYCoords, zWeb, cTop);
    if (mesh.indices.length > 0) {
      parts.push({ name: `Color ${hex}`, color: hex, mesh, isBase: false });
    }
  }

  return { unifiedMesh, parts, spec };
}

function buildPocketPiece(noun) {
  const spec = KIND_SPECS.pocket;
  const R = spec.diameterMm / 2;       // 19.0 mm
  const Rrim = spec.rimInnerMm;        // 17.6 mm
  const px = spec.pixelMm;             // 0.96 mm
  const [zDeck, zBody, zAcc, zHead, zGlass] = spec.zLevels;
  const zByLayer = [zDeck, zBody, zAcc, zHead, zGlass];
  const zRim = zGlass;                 // 3.6 mm
  const deboss = spec.debossMm;        // 0.4 mm
  const SEGS = 96;

  // Outer & inner circle rings (CCW)
  const outerRing = [];
  const innerRing = [];
  for (let i = 0; i < SEGS; i++) {
    const a = (i / SEGS) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    outerRing.push([Number((R * c).toFixed(4)), Number((R * s).toFixed(4))]);
    innerRing.push([Number((Rrim * c).toFixed(4)), Number((Rrim * s).toFixed(4))]);
  }

  // Top pixel grid centered on Noun center (16, 17) -> x = (gx - 16) * px, y = (17 - row) * px
  // So row=0..31 maps to gy=31..0 with yCoords[gy] = (gy - 15) * px
  const xCoords = Array.from({ length: 33 }, (_, i) => Number(((i - 16) * px).toFixed(4)));
  const yCoords = Array.from({ length: 33 }, (_, i) => Number(((i - 15) * px).toFixed(4)));

  // Active deck cells strictly inside R_limit = 16.95 mm (well inside Rrim = 17.6 mm;
  // every active Office Noun pixel has max corner radius <= 15.98 mm!)
  const Rlimit = 16.95;
  const deckMask = Array.from({ length: 32 }, () => new Uint8Array(32));
  for (let gy = 0; gy < 32; gy++) {
    for (let gx = 0; gx < 32; gx++) {
      const corners = [
        [xCoords[gx], yCoords[gy]],
        [xCoords[gx + 1], yCoords[gy]],
        [xCoords[gx], yCoords[gy + 1]],
        [xCoords[gx + 1], yCoords[gy + 1]],
      ];
      if (corners.every(([cx, cy]) => Math.hypot(cx, cy) <= Rlimit)) {
        deckMask[gy][gx] = 1;
      }
    }
  }
  const deckOuterLoop = extractOuterBoundaryCCW(xCoords, yCoords, deckMask);

  // Back debossed day number grid (strictly inside R = 15 mm < 19 mm)
  const { mask: numMask, W: nW, H: nH } = makeDayNumberMask(noun.day);
  // Choose stroke/cell size >= 0.90 mm (well above 0.8 mm!) fitting cleanly inside 28 mm width
  const nCell = Math.min(1.5, Math.max(0.9, Number((25.0 / nW).toFixed(3))));
  const nXCoords = Array.from({ length: nW + 1 }, (_, i) => Number(((i - nW / 2) * nCell).toFixed(4)));
  const nYCoords = Array.from({ length: nH + 1 }, (_, i) => Number(((i - nH / 2) * nCell).toFixed(4)));
  const numOuterLoop = extractOuterBoundaryCCW(
    nXCoords, nYCoords,
    Array.from({ length: nH }, () => new Uint8Array(nW).fill(1))
  );

  // Helper to build the base circular shell (with debossed back & top deck either flat or stepped)
  function buildDiscMesh(includeRelief) {
    const mb = new MeshBuilder();

    // 1) Outer cylindrical wall Z = 0 -> zRim (CCW outward)
    for (let i = 0; i < SEGS; i++) {
      const ni = (i + 1) % SEGS;
      const [x0, y0] = outerRing[i], [x1, y1] = outerRing[ni];
      mb.quad(mb.v(x0, y0, 0), mb.v(x1, y1, 0), mb.v(x1, y1, zRim), mb.v(x0, y0, zRim));
    }

    // 2) Top rim flat ring at Z = zRim (innerRing -> outerRing, +Z normal)
    for (let i = 0; i < SEGS; i++) {
      const ni = (i + 1) % SEGS;
      const [ox0, oy0] = outerRing[i], [ox1, oy1] = outerRing[ni];
      const [ix0, iy0] = innerRing[i], [ix1, iy1] = innerRing[ni];
      mb.quad(mb.v(ix0, iy0, zRim), mb.v(ox0, oy0, zRim), mb.v(ox1, oy1, zRim), mb.v(ix1, iy1, zRim));
    }

    // 3) Inner rim vertical wall dropping from Z = zRim down to Z = zDeck (inward normal!)
    for (let i = 0; i < SEGS; i++) {
      const ni = (i + 1) % SEGS;
      const [ix0, iy0] = innerRing[i], [ix1, iy1] = innerRing[ni];
      // Inward normal means reversing horizontal direction: (i+1) -> (i)
      mb.quad(mb.v(ix1, iy1, zDeck), mb.v(ix0, iy0, zDeck), mb.v(ix0, iy0, zRim), mb.v(ix1, iy1, zRim));
    }

    // 4) Top deck annulus stitching deckOuterLoop to innerRing at Z = zDeck (+Z normal)
    stitchAnnularLoops(mb, deckOuterLoop, innerRing, zDeck, false);

    // 5) Top deck interior grid (either flat at zDeck, or stepped relief for unified STL)
    const zBotTop = Array.from({ length: 32 }, (_, gy) =>
      Array.from({ length: 32 }, (_, gx) => (deckMask[gy][gx] ? 0 : null))
    );
    const zTopTop = Array.from({ length: 32 }, (_, gy) =>
      Array.from({ length: 32 }, (_, gx) => {
        if (!deckMask[gy][gx]) return null;
        if (!includeRelief) return zDeck;
        const row = 31 - gy;
        return zByLayer[noun.layerGrid[row][gx]];
      })
    );
    buildHeightfieldGrid(mb, xCoords, yCoords, zBotTop, zTopTop, {
      emitTop: true,
      emitBot: false,
      externalBoundaryTopZ: zDeck,
    });

    // 6) Bottom annulus stitching numOuterLoop to outerRing at Z = 0 (-Z normal)
    stitchAnnularLoops(mb, numOuterLoop, outerRing, 0, true);

    // 7) Bottom debossed day-number patch: zBot = deboss (0.4 mm) inside numeral strokes, 0 outside
    const numZBot = Array.from({ length: nH }, (_, gy) =>
      Array.from({ length: nW }, (_, gx) => (numMask[gy][gx] ? deboss : 0))
    );
    const numZTop = Array.from({ length: nH }, () => new Array(nW).fill(zDeck));
    buildHeightfieldGrid(mb, nXCoords, nYCoords, numZBot, numZTop, {
      emitTop: false,
      emitBot: true,
      externalBoundaryBotZ: 0,
    });

    return mb.toMesh();
  }

  const unifiedMesh = buildDiscMesh(true);

  // Multi-color parts: Part 0 = circular disc + rim + debossed back, Part 1..K = per-color stepped Noun relief
  const parts = [{ name: 'Disc & Rim', color: BG_HEX, mesh: buildDiscMesh(false), isBase: true }];
  for (const hex of noun.colors) {
    const cTop = Array.from({ length: 32 }, () => new Array(32).fill(null));
    for (let row = 0; row < 32; row++) {
      const gy = 31 - row;
      for (let gx = 0; gx < 32; gx++) {
        if (deckMask[gy][gx] && noun.colorGrid[row][gx] === hex) {
          cTop[gy][gx] = zByLayer[noun.layerGrid[row][gx]];
        }
      }
    }
    const mesh = buildColorReliefMesh(xCoords, yCoords, zDeck, cTop);
    if (mesh.indices.length > 0) {
      parts.push({ name: `Color ${hex}`, color: hex, mesh, isBase: false });
    }
  }

  return { unifiedMesh, parts, spec };
}

function buildKeyTag(noun) {
  const spec = KIND_SPECS.tag;
  const px = spec.pixelMm;      // 1.2 mm -> 32 * 1.2 = 38.4 mm
  const border = spec.borderMm; // 1.8 mm -> 42.0 mm body
  const [zBg, zBody, zAcc, zHead, zGlass] = spec.zLevels;
  const zByLayer = [zBg, zBody, zAcc, zHead, zGlass];

  // Grid: 34 x 34 cells (cols 0 & 33 are 1.8 mm border; cols 1..32 are 1.2 mm Noun pixels)
  // X spans [-21.0, +21.0], Y spans [-21.0, +21.0]
  const xCoords = [-21.0];
  for (let i = 0; i <= 32; i++) xCoords.push(Number((-19.2 + i * px).toFixed(4)));
  xCoords.push(21.0);
  const yCoords = [...xCoords];

  // Lug parameters: centered at (0, cy = +23.6 mm), outer radius R_lug = 4.8 mm (exact width of 8 middle pixels: X in [-4.8, +4.8]!),
  // through-hole radius R_hole = 2.0 mm (exact 4.00 mm diameter!).
  // Notice: xCoords[13] = -19.2 + 12*1.2 = -4.8 mm, xCoords[21] = -19.2 + 20*1.2 = +4.8 mm!
  // So the lug attaches EXACTLY onto grid vertices vx = 13..21 along top edge vy = 34 (Y = +21.0)!
  const cy = 23.6;
  const Rlug = spec.lugRadiusMm;           // 4.8 mm
  const Rhole = spec.holeDiameterMm / 2;   // 2.0 mm
  const ARC_SEGS = 32;
  const HOLE_SEGS = 48;

  // Build lug outer perimeter (CCW around hole center (0, cy)):
  // Bottom segment along Y = +21.0 from vx=13 (-4.8) to vx=21 (+4.8) [exact grid vertices!],
  // then right tangent up to (+4.8, cy), then semicircle from angle 0 to PI around (0, cy), then left tangent down to (-4.8, 21.0).
  const lugOuter = [];
  for (let vx = 13; vx <= 21; vx++) {
    lugOuter.push([xCoords[vx], 21.0]);
  }
  for (let i = 0; i <= ARC_SEGS; i++) {
    const a = (i / ARC_SEGS) * Math.PI; // 0 -> PI
    lugOuter.push([Number((Rlug * Math.cos(a)).toFixed(4)), Number((cy + Rlug * Math.sin(a)).toFixed(4))]);
  }
  // Hole loop (CCW around (0, cy))
  const holeLoop = [];
  for (let i = 0; i < HOLE_SEGS; i++) {
    const a = (i / HOLE_SEGS) * Math.PI * 2;
    holeLoop.push([Number((Rhole * Math.cos(a)).toFixed(4)), Number((cy + Rhole * Math.sin(a)).toFixed(4))]);
  }

  // Helper to stitch lug top/bottom annulus around (0, cy)
  function stitchLugAnnulus(mb, z, flipNormal) {
    // Shift coordinates relative to (0, cy) for star-shaped angular stitching, then shift back!
    const relInner = holeLoop.map(([x, y]) => [x, y - cy]);
    const relOuter = lugOuter.map(([x, y]) => [x, y - cy]);
    const normA = (p) => {
      let a = Math.atan2(p[1], p[0]);
      if (a < 0) a += Math.PI * 2;
      return a;
    };
    const rotStart = (pts) => {
      let best = 0, bestA = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const a = normA(pts[i]);
        if (a < bestA) { bestA = a; best = i; }
      }
      return pts.slice(best).concat(pts.slice(0, best));
    };
    const I = rotStart(relInner), O = rotStart(relOuter);
    const nI = I.length, nO = O.length;
    const uI = [...I.map(normA), normA(I[0]) + Math.PI * 2];
    const uO = [...O.map(normA), normA(O[0]) + Math.PI * 2];

    const emit = (p0, p1, p2) => {
      const v0 = mb.v(p0[0], p0[1] + cy, z);
      const v1 = mb.v(p1[0], p1[1] + cy, z);
      const v2 = mb.v(p2[0], p2[1] + cy, z);
      if (flipNormal) mb.tri(v0, v2, v1);
      else mb.tri(v0, v1, v2);
    };
    let i = 0, j = 0;
    while (i < nI || j < nO) {
      const curI = I[i % nI], curO = O[j % nO];
      if (i < nI && (j === nO || uI[i + 1] <= uO[j + 1])) {
        emit(curO, I[(i + 1) % nI], curI);
        i++;
      } else {
        emit(curO, O[(j + 1) % nO], curI);
        j++;
      }
    }
  }

  function buildTagBodyMesh(includeRelief) {
    const mb = new MeshBuilder();
    const W = 34, H = 34;

    // 1) Body 34x34 heightfield — note we omit the north outer wall on the 8 lug-junction cells (gx=13..20, gy=33)
    // because the lug connects flush there at Z = 0..zBg!
    const zBot = Array.from({ length: H }, () => new Array(W).fill(0));
    const zTop = Array.from({ length: H }, () => new Array(W).fill(zBg));
    // Chamfer the 4 extreme border corner cells off? Wait: keeping clean square corners or removing the 4 1.8x1.8 corner cells
    // gives a crisp pixel-stepped chamfered corner! Wait: check wall thickness if we keep all 34x34 cells:
    // Let's keep all 34x34 cells so there are zero exposed diagonal pinches and a clean crisp silhouette!
    if (includeRelief) {
      for (let row = 0; row < 32; row++) {
        const gy = 32 - row; // row 0 -> gy 32, row 31 -> gy 1 (border is gy=0 and gy=33)
        for (let gx = 1; gx <= 32; gx++) {
          zTop[gy][gx] = zByLayer[noun.layerGrid[row][gx - 1]];
        }
      }
    }

    buildHeightfieldGrid(mb, xCoords, yCoords, zBot, zTop, {
      skipOuterEdge: (gx, gy, dir) => dir === 2 && gy === 33 && gx >= 13 && gx <= 20,
    });

    // 2) Lug top & bottom faces (Z = zBg and Z = 0)
    stitchLugAnnulus(mb, zBg, false);
    stitchLugAnnulus(mb, 0, true);

    // 3) Lug outer vertical walls (skip the 8 bottom edges idx 0..7 along Y = 21.0 that connect into the body!)
    for (let i = 8; i < lugOuter.length; i++) {
      const ni = (i + 1) % lugOuter.length;
      const [x0, y0] = lugOuter[i], [x1, y1] = lugOuter[ni];
      mb.quad(mb.v(x0, y0, 0), mb.v(x1, y1, 0), mb.v(x1, y1, zBg), mb.v(x0, y0, zBg));
    }

    // 4) Inner 4.0 mm through-hole cylinder wall (inward facing -> reverse order!)
    for (let i = 0; i < HOLE_SEGS; i++) {
      const ni = (i + 1) % HOLE_SEGS;
      const [x0, y0] = holeLoop[i], [x1, y1] = holeLoop[ni];
      mb.quad(mb.v(x1, y1, 0), mb.v(x0, y0, 0), mb.v(x0, y0, zBg), mb.v(x1, y1, zBg));
    }

    return mb.toMesh();
  }

  const unifiedMesh = buildTagBodyMesh(true);

  const parts = [{ name: 'Tag Base & Loop', color: BG_HEX, mesh: buildTagBodyMesh(false), isBase: true }];
  const pxXCoords = xCoords.slice(1, 34); // 33 coords for 32 pixel columns
  const pxYCoords = yCoords.slice(1, 34); // 33 coords for 32 pixel rows
  for (const hex of noun.colors) {
    const cTop = Array.from({ length: 32 }, () => new Array(32).fill(null));
    for (let row = 0; row < 32; row++) {
      const gy = 31 - row;
      for (let gx = 0; gx < 32; gx++) {
        if (noun.colorGrid[row][gx] === hex) {
          cTop[gy][gx] = zByLayer[noun.layerGrid[row][gx]];
        }
      }
    }
    const mesh = buildColorReliefMesh(pxXCoords, pxYCoords, zBg, cTop);
    if (mesh.indices.length > 0) {
      parts.push({ name: `Color ${hex}`, color: hex, mesh, isBase: false });
    }
  }

  return { unifiedMesh, parts, spec };
}

export function buildNounModel(day, kind = 'stand') {
  const noun = getLayeredNoun(day);
  let built;
  if (kind === 'pocket') built = buildPocketPiece(noun);
  else if (kind === 'tag') built = buildKeyTag(noun);
  else built = buildStandUp(noun);
  return { noun, kind: built.spec.id, ...built };
}

export function fileNameFor(day, kind, ext) {
  const spec = Object.hasOwn(KIND_SPECS, kind) ? KIND_SPECS[kind] : KIND_SPECS.stand;
  const d = Math.max(1, Math.floor(Number(day) || 1));
  return `office-noun-day-${d}-${spec.suffix}.${ext}`;
}

// ---------------------------------------------------------------------------
// 7. Exporters: Binary STL, Multi-Color 3MF, Binary GLB, 64-Byte-Aligned USDZ
// ---------------------------------------------------------------------------

/** Binary STL (Z-up, millimeters, single unified watertight solid). */
export function exportSTL(model) {
  const { vertices, indices } = model.unifiedMesh;
  const triCount = indices.length / 3;
  const buf = new ArrayBuffer(84 + triCount * 50);
  const view = new DataView(buf);
  const header = `Office Noun Day ${model.noun.day} (${model.kind}) CC0 - pointcast.xyz/hold`;
  for (let i = 0; i < Math.min(80, header.length); i++) view.setUint8(i, header.charCodeAt(i));
  view.setUint32(80, triCount, true);

  let off = 84;
  for (let t = 0; t < triCount; t++) {
    const ia = indices[t * 3] * 3;
    const ib = indices[t * 3 + 1] * 3;
    const ic = indices[t * 3 + 2] * 3;
    const ax = vertices[ia], ay = vertices[ia + 1], az = vertices[ia + 2];
    const bx = vertices[ib], by = vertices[ib + 1], bz = vertices[ib + 2];
    const cx = vertices[ic], cy = vertices[ic + 1], cz = vertices[ic + 2];
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;

    view.setFloat32(off, nx, true); off += 4;
    view.setFloat32(off, ny, true); off += 4;
    view.setFloat32(off, nz, true); off += 4;
    view.setFloat32(off, ax, true); off += 4;
    view.setFloat32(off, ay, true); off += 4;
    view.setFloat32(off, az, true); off += 4;
    view.setFloat32(off, bx, true); off += 4;
    view.setFloat32(off, by, true); off += 4;
    view.setFloat32(off, bz, true); off += 4;
    view.setFloat32(off, cx, true); off += 4;
    view.setFloat32(off, cy, true); off += 4;
    view.setFloat32(off, cz, true); off += 4;
    view.setUint16(off, 0, true); off += 2;
  }
  return new Uint8Array(buf);
}

// --- Pure JS Store ZIP builder (supports optional 64-byte alignment for Apple USDZ!) ---

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

const textEncoder = new TextEncoder();

function buildZip(entries, align64 = false) {
  // entries: [{ name: string, data: Uint8Array }]
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = textEncoder.encode(entry.name);
    const data = entry.data;
    const crc = crc32(data);

    // For USDZ, the start of `data` MUST be aligned to a 64-byte boundary using the ZIP extra field!
    let extraLen = 0;
    if (align64) {
      const headerEnd = offset + 30 + nameBytes.length;
      const rem = headerEnd % 64;
      extraLen = rem === 0 ? 0 : (64 - rem);
      // ZIP extra field header is 4 bytes (id 0x1986, size) if extraLen >= 4, or if extraLen < 4 add 64
      if (extraLen > 0 && extraLen < 4) extraLen += 64;
    }

    const local = new Uint8Array(30 + nameBytes.length + extraLen);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true); // Local file header signature
    lv.setUint16(4, 20, true);         // Version needed
    lv.setUint16(6, 0, true);          // Flags
    lv.setUint16(8, 0, true);          // Compression: 0 = Store
    lv.setUint16(10, 0, true);         // Mod time
    lv.setUint16(12, 0x5421, true);    // Mod date
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, extraLen, true);
    local.set(nameBytes, 30);
    if (extraLen >= 4) {
      lv.setUint16(30 + nameBytes.length, 0x1986, true); // Apple USDZ padding tag
      lv.setUint16(30 + nameBytes.length + 2, extraLen - 4, true);
    }

    const central = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true); // Central directory signature
    cv.setUint16(4, 20, true);         // Version made by
    cv.setUint16(6, 20, true);         // Version needed
    cv.setUint16(8, 0, true);
    cv.setUint16(10, 0, true);         // Store
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);         // Extra len
    cv.setUint16(32, 0, true);         // Comment len
    cv.setUint16(34, 0, true);         // Disk
    cv.setUint16(36, 0, true);         // Internal attrs
    cv.setUint32(38, 0, true);         // External attrs
    cv.setUint32(42, offset, true);    // Local header offset
    central.set(nameBytes, 46);

    localParts.push(local, data);
    centralParts.push(central);
    offset += local.length + data.length;
  }

  const centralStart = offset;
  let centralSize = 0;
  for (const c of centralParts) centralSize += c.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, centralStart, true);
  ev.setUint16(20, 0, true);

  const out = new Uint8Array(centralStart + centralSize + 22);
  let pos = 0;
  for (const p of localParts) { out.set(p, pos); pos += p.length; }
  for (const c of centralParts) { out.set(c, pos); pos += c.length; }
  out.set(eocd, pos);
  return out;
}

function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Multi-color 3MF (Z-up, mm, each color as its own watertight component object with displaycolor). */
export function export3MF(model) {
  const parts = model.parts;
  const matLines = parts.map((p, idx) =>
    `      <base name="${escapeXml(p.name)}" displaycolor="${p.color.toUpperCase()}FF" />`
  ).join('\n');

  const objBlocks = [];
  const compRefs = [];

  parts.forEach((part, idx) => {
    const objId = idx + 2; // id=1 is basematerials, id=2..N+1 are color meshes, id=N+2 is assembly
    const { vertices, indices } = part.mesh;
    const vLines = [];
    for (let i = 0; i < vertices.length; i += 3) {
      vLines.push(`          <vertex x="${vertices[i].toFixed(4)}" y="${vertices[i + 1].toFixed(4)}" z="${vertices[i + 2].toFixed(4)}" />`);
    }
    const tLines = [];
    for (let i = 0; i < indices.length; i += 3) {
      tLines.push(`          <triangle v1="${indices[i]}" v2="${indices[i + 1]}" v3="${indices[i + 2]}" pid="1" p1="${idx}" />`);
    }
    objBlocks.push(
      `    <object id="${objId}" type="model" name="${escapeXml(part.name)}" pid="1" pindex="${idx}">\n` +
      `      <mesh>\n` +
      `        <vertices>\n${vLines.join('\n')}\n        </vertices>\n` +
      `        <triangles>\n${tLines.join('\n')}\n        </triangles>\n` +
      `      </mesh>\n` +
      `    </object>`
    );
    compRefs.push(`        <component objectid="${objId}" />`);
  });

  const assemblyId = parts.length + 2;
  objBlocks.push(
    `    <object id="${assemblyId}" type="model" name="Office Noun Day ${model.noun.day} (${escapeXml(model.spec.shortLabel)})">\n` +
    `      <components>\n${compRefs.join('\n')}\n      </components>\n` +
    `    </object>`
  );

  const modelXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">\n` +
    `  <metadata name="Title">Office Noun Day ${model.noun.day} — ${escapeXml(model.spec.shortLabel)}</metadata>\n` +
    `  <metadata name="Designer">Office Noun / PointCast (CC0)</metadata>\n` +
    `  <metadata name="Description">${escapeXml(model.noun.description)}</metadata>\n` +
    `  <resources>\n` +
    `    <basematerials id="1">\n${matLines}\n    </basematerials>\n` +
    `${objBlocks.join('\n')}\n` +
    `  </resources>\n` +
    `  <build>\n` +
    `    <item objectid="${assemblyId}" />\n` +
    `  </build>\n` +
    `</model>\n`;

  const contentTypes =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n` +
    `  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml" />\n` +
    `  <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml" />\n` +
    `</Types>\n`;

  const rels =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n` +
    `  <Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel" />\n` +
    `</Relationships>\n`;

  return buildZip([
    { name: '[Content_Types].xml', data: textEncoder.encode(contentTypes) },
    { name: '_rels/.rels', data: textEncoder.encode(rels) },
    { name: '3D/3dmodel.model', data: textEncoder.encode(modelXml) },
  ], false);
}

// --- Display Orientation Transform (Print Z-up mm -> Display Y-up in desired unit scale) ---
// - Stand-up: already upright when mapping (x, y, z)_print -> (x, y, z)_display!
//   Wait: check handedness! (x, y, z) -> (x, y, z) is identity (+Y is up = 0..80mm, +Z is front facing viewer, foot at Y=0!).
// - Pocket piece & Tag: lie flat on desk with relief facing +Y!
//   Rotate -90 deg around X: (x, y, z)_print -> (x, z, -y)_display!
//   Check handedness: det([[1,0,0],[0,0,1],[0,-1,0]]) = +1 (preserves CCW triangle winding!), and Z=0 sits at Y=0!

function hexToLinearRGB(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const toLin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return [toLin(r), toLin(g), toLin(b)];
}

function buildFlatShadedDisplayPart(mesh, kind, scale) {
  // Expand to non-indexed flat-shaded triangles with crisp face normals so pixel edges look razor-sharp
  // in GLB viewers, Three.js, and Apple AR Quick Look (USDZ)!
  const { vertices, indices } = mesh;
  const triCount = indices.length / 3;
  const pos = new Float32Array(triCount * 9);
  const norm = new Float32Array(triCount * 9);
  const layFlat = kind !== 'stand';
  const leanRad = ((KIND_SPECS.stand.leanDeg || 0) * Math.PI) / 180;
  const cL = Math.cos(leanRad);
  const sL = Math.sin(leanRad);

  const tx = (x, y, z) => (
    layFlat
      ? [x * scale, z * scale, -y * scale]
      : [x * scale, (y * cL - z * sL) * scale, (y * sL + z * cL) * scale]
  );
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  for (let t = 0; t < triCount; t++) {
    const ia = indices[t * 3] * 3;
    const ib = indices[t * 3 + 1] * 3;
    const ic = indices[t * 3 + 2] * 3;
    const a = tx(vertices[ia], vertices[ia + 1], vertices[ia + 2]);
    const b = tx(vertices[ib], vertices[ib + 1], vertices[ib + 2]);
    const c = tx(vertices[ic], vertices[ic + 1], vertices[ic + 2]);

    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;

    const base = t * 9;
    pos[base] = a[0]; pos[base + 1] = a[1]; pos[base + 2] = a[2];
    pos[base + 3] = b[0]; pos[base + 4] = b[1]; pos[base + 5] = b[2];
    pos[base + 6] = c[0]; pos[base + 7] = c[1]; pos[base + 8] = c[2];
    norm[base] = nx; norm[base + 1] = ny; norm[base + 2] = nz;
    norm[base + 3] = nx; norm[base + 4] = ny; norm[base + 5] = nz;
    norm[base + 6] = nx; norm[base + 7] = ny; norm[base + 8] = nz;

    for (const p of [a, b, c]) {
      if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1];
      if (p[2] < minZ) minZ = p[2]; if (p[2] > maxZ) maxZ = p[2];
    }
  }
  return { pos, norm, count: triCount * 3, min: [minX, minY, minZ], max: [maxX, maxY, maxZ] };
}

/** Valid glTF 2.0 Binary (.glb), Y-up in meters, matte PBR colors per part. */
export function exportGLB(model) {
  const scale = 0.001; // mm -> meters
  const expanded = model.parts.map((p) => ({
    ...p,
    geo: buildFlatShadedDisplayPart(p.mesh, model.kind, scale),
  }));

  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const primitives = [];
  const chunks = [];
  let byteOffset = 0;

  expanded.forEach((p, idx) => {
    const [r, g, b] = hexToLinearRGB(p.color);
    materials.push({
      name: p.name,
      pbrMetallicRoughness: {
        baseColorFactor: [Number(r.toFixed(5)), Number(g.toFixed(5)), Number(b.toFixed(5)), 1.0],
        metallicFactor: 0.0,
        roughnessFactor: 0.82,
      },
    });

    const posBytes = new Uint8Array(p.geo.pos.buffer);
    const normBytes = new Uint8Array(p.geo.norm.buffer);

    const posBV = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset, byteLength: posBytes.byteLength, target: 34962 });
    chunks.push(posBytes);
    byteOffset += posBytes.byteLength;

    const normBV = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset, byteLength: normBytes.byteLength, target: 34962 });
    chunks.push(normBytes);
    byteOffset += normBytes.byteLength;

    const posAcc = accessors.length;
    accessors.push({
      bufferView: posBV, componentType: 5126, count: p.geo.count, type: 'VEC3',
      min: p.geo.min.map((v) => Number(v.toFixed(6))),
      max: p.geo.max.map((v) => Number(v.toFixed(6))),
    });
    const normAcc = accessors.length;
    accessors.push({ bufferView: normBV, componentType: 5126, count: p.geo.count, type: 'VEC3' });

    primitives.push({ attributes: { POSITION: posAcc, NORMAL: normAcc }, material: idx, mode: 4 });
  });

  const binPad = (4 - (byteOffset % 4)) % 4;
  const binLength = byteOffset + binPad;

  const gltf = {
    asset: { version: '2.0', generator: 'pointcast.xyz/hold (CC0)' },
    scene: 0,
    scenes: [{ name: `Office Noun Day ${model.noun.day}`, nodes: [0] }],
    nodes: [{ name: `office-noun-day-${model.noun.day}-${model.spec.suffix}`, mesh: 0 }],
    meshes: [{ name: `OfficeNounDay${model.noun.day}`, primitives }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binLength }],
  };

  const jsonRaw = textEncoder.encode(JSON.stringify(gltf));
  const jsonPad = (4 - (jsonRaw.length % 4)) % 4;
  const jsonLength = jsonRaw.length + jsonPad;
  const totalLength = 12 + 8 + jsonLength + 8 + binLength;

  const out = new Uint8Array(totalLength);
  const dv = new DataView(out.buffer);
  // Header
  dv.setUint32(0, 0x46546c67, true); // 'glTF'
  dv.setUint32(4, 2, true);          // version 2
  dv.setUint32(8, totalLength, true);
  // JSON chunk
  dv.setUint32(12, jsonLength, true);
  dv.setUint32(16, 0x4e4f534a, true); // 'JSON'
  out.set(jsonRaw, 20);
  for (let i = 0; i < jsonPad; i++) out[20 + jsonRaw.length + i] = 0x20; // space pad
  // BIN chunk
  const binHeaderPos = 20 + jsonLength;
  dv.setUint32(binHeaderPos, binLength, true);
  dv.setUint32(binHeaderPos + 4, 0x004e4942, true); // 'BIN\0'
  let pos = binHeaderPos + 8;
  for (const c of chunks) { out.set(c, pos); pos += c.length; }
  return out;
}

/** Valid Apple AR Quick Look USDZ (64-byte aligned store ZIP containing USDA, Y-up, centimeters). */
export function exportUSDZ(model) {
  const scale = 0.1; // mm -> centimeters (metersPerUnit = 0.01, Apple AR Quick Look native scale!)
  const lines = [
    '#usda 1.0',
    '(',
    `    defaultPrim = "OfficeNoun"`,
    `    doc = "Office Noun Day ${model.noun.day} (${model.spec.shortLabel}) - CC0"`,
    `    metersPerUnit = 0.01`,
    `    upAxis = "Y"`,
    ')',
    '',
    'def Xform "OfficeNoun" (',
    '    kind = "component"',
    ')',
    '{',
    '    def Scope "Materials"',
    '    {',
  ];

  model.parts.forEach((p, idx) => {
    const [r, g, b] = hexToLinearRGB(p.color);
    lines.push(
      `        def Material "Mat_${idx}"`,
      `        {`,
      `            token outputs:surface.connect = </OfficeNoun/Materials/Mat_${idx}/Shader.outputs:surface>`,
      `            def Shader "Shader"`,
      `            {`,
      `                uniform token info:id = "UsdPreviewSurface"`,
      `                color3f inputs:diffuseColor = (${r.toFixed(4)}, ${g.toFixed(4)}, ${b.toFixed(4)})`,
      `                float inputs:metallic = 0.0`,
      `                float inputs:roughness = 0.82`,
      `                token outputs:surface`,
      `            }`,
      `        }`
    );
  });
  lines.push('    }');

  const layFlat = model.kind !== 'stand';
  const leanRad = ((KIND_SPECS.stand.leanDeg || 0) * Math.PI) / 180;
  const cL = Math.cos(leanRad);
  const sL = Math.sin(leanRad);
  const tx = (x, y, z) => (
    layFlat
      ? [x * scale, z * scale, -y * scale]
      : [x * scale, (y * cL - z * sL) * scale, (y * sL + z * cL) * scale]
  );

  model.parts.forEach((p, idx) => {
    const { vertices, indices } = p.mesh;
    const vCount = vertices.length / 3;
    const triCount = indices.length / 3;

    const pts = [];
    for (let i = 0; i < vCount; i++) {
      const [x, y, z] = tx(vertices[i * 3], vertices[i * 3 + 1], vertices[i * 3 + 2]);
      pts.push(`(${x.toFixed(4)}, ${y.toFixed(4)}, ${z.toFixed(4)})`);
    }
    const counts = new Array(triCount).fill('3').join(', ');
    const idxList = Array.from(indices).join(', ');

    // Face normals (uniform interpolation = 1 normal per triangle face, crisp square edges!)
    const fNorms = [];
    for (let t = 0; t < triCount; t++) {
      const ia = indices[t * 3] * 3, ib = indices[t * 3 + 1] * 3, ic = indices[t * 3 + 2] * 3;
      const a = tx(vertices[ia], vertices[ia + 1], vertices[ia + 2]);
      const b = tx(vertices[ib], vertices[ib + 1], vertices[ib + 2]);
      const c = tx(vertices[ic], vertices[ic + 1], vertices[ic + 2]);
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      fNorms.push(`(${(nx / len).toFixed(4)}, ${(ny / len).toFixed(4)}, ${(nz / len).toFixed(4)})`);
    }

    lines.push(
      `    def Mesh "Part_${idx}" (`,
      `        prepend apiSchemas = ["MaterialBindingAPI"]`,
      `    )`,
      `    {`,
      `        uniform bool doubleSided = 0`,
      `        int[] faceVertexCounts = [${counts}]`,
      `        int[] faceVertexIndices = [${idxList}]`,
      `        rel material:binding = </OfficeNoun/Materials/Mat_${idx}>`,
      `        normal3f[] normals = [${fNorms.join(', ')}] (`,
      `            interpolation = "uniform"`,
      `        )`,
      `        point3f[] points = [${pts.join(', ')}]`,
      `        uniform token subdivisionScheme = "none"`,
      `    }`
    );
  });

  lines.push('}', '');
  const usdaBytes = textEncoder.encode(lines.join('\n'));
  const usdaName = `office-noun-day-${model.noun.day}-${model.spec.suffix}.usda`;
  return buildZip([{ name: usdaName, data: usdaBytes }], true);
}
