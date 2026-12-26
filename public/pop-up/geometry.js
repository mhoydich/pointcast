/**
 * Shared exact millimeter geometry & rigid-paper pop-up kinematics for all five spreads.
 * Used identically by:
 *   1. The 3D WebGL pop-up book (public/pop-up/app.js)
 *   2. The printable US Letter & A4 New Year's card PDF generator (A card for midnight)
 *   3. Automated kinematics & non-intersection verification tests
 *
 * Coordinate system (local to a single spread, in millimeters):
 *   - Spine gutter crease runs along the Z-axis (x = 0, z in [-H/2, +H/2]).
 *   - +Z is toward the bottom of the page (closer to the reader).
 *   - -Z is toward the top of the page (the sky).
 *   - Right page Pi_R lies in the +X half-plane (y = 0, x in [0, W]).
 *   - Left page Pi_L hinges around the Z-axis at dihedral opening angle theta in [0, PI]:
 *       theta = 0    -> spread completely shut flat (Pi_L lies on top of Pi_R along +X)
 *       theta = PI/2 -> half open (Pi_L stands vertically along +Y)
 *       theta = PI   -> fully open flat (Pi_L lies along -X)
 */

export const DEG = Math.PI / 180;

export const BOOK = {
  /** Single closed page width in mm (open spread is 2 * W = 180 mm) */
  pageWidthMm: 90,
  /** Page height in mm (fits 1:1 on both US Letter and A4 with room for instructions) */
  pageHeightMm: 118,
  /** Cover overhang beyond pages on top, bottom, and fore-edge (mm) */
  coverOverhangMm: 3.5,
  /** Hardcover board thickness (mm) */
  coverThicknessMm: 2.0,
  /** Heavy cotton cardstock leaf thickness (mm) */
  leafThicknessMm: 0.75,
  /** Cutout pop-up card thickness (mm) */
  cardThicknessMm: 0.55,
  /** Millimeters to Three.js world units (1 mm = 0.01 units -> 180 mm spread = 1.80 units) */
  mmToWorld: 0.01,
};

/** Spread 1: January — Hills fold up behind the same small town; a string of lights crosses the gap. */
export const SPREAD_1_SPEC = {
  id: 'january',
  title: 'January',
  subtitle: 'Hills behind the town, and a string of lights across the gap.',
  glueAngleDeg: 62,
  town: {
    id: 'jan-town',
    apexZMm: 24,
    glueAngleDeg: 62,
    halfWidthMm: 62,
    heightMm: 45.2,
    tabDepthMm: 6.5,
    curlMm: 0.7,
  },
  hills: {
    id: 'jan-hills',
    apexZMm: 5,
    glueAngleDeg: 62,
    halfWidthMm: 66,
    heightMm: 46.5,
    tabDepthMm: 6.5,
    curlMm: 0.8,
  },
  /** Catenary string of lights spanning between two gable anchors on the town V-fold */
  stringLights: {
    leftAnchorUV: [0.31, 0.56],
    rightAnchorUV: [0.68, 0.58],
    /** Physical waxed-linen cord length (mm); longer than open span so it hangs in a true catenary */
    cordLengthMm: 56,
    bulbCount: 9,
  },
};

/** Spread 2: Spring — A window box grows beneath the open cottage window; bees bob on elastic wires. */
export const SPREAD_2_SPEC = {
  id: 'spring',
  title: 'Spring',
  subtitle: 'A window box grows, with bees on wires.',
  glueAngleDeg: 66,
  /** Distant coastal bay & church steeple visible right through the open cottage window panes */
  horizon: {
    id: 'spring-horizon',
    apexZMm: -9,
    glueAngleDeg: 66,
    halfWidthMm: 46,
    bottomHeightMm: 10.0,
    heightMm: 44.0,
    tabDepthMm: 5.0,
    curlMm: 0.4,
  },
  windowFrame: {
    id: 'spring-window',
    apexZMm: 5,
    glueAngleDeg: 66,
    halfWidthMm: 46,
    heightMm: 61.4,
    tabDepthMm: 6.0,
    curlMm: 0.5,
  },
  /** True rigid parallel V-fold wooden planter box (back wall + front wall + parallelogram side walls) */
  windowBox: {
    glueAngleDeg: 66,
    backApexZMm: 16,
    frontApexZMm: 28,
    halfWidthMm: 35,
    heightMm: 18.5,
  },
  /** Two nested tiers of painted daffodils, tulips & forget-me-nots rising out of the box */
  flowersBack: {
    id: 'spring-flowers',
    apexZMm: 19,
    glueAngleDeg: 66,
    halfWidthMm: 35,
    bottomHeightMm: 11.0,
    heightMm: 24.4,
    tabDepthMm: 5.0,
    curlMm: 1.0,
  },
  flowersFront: {
    id: 'spring-flowers',
    apexZMm: 25,
    glueAngleDeg: 66,
    halfWidthMm: 33,
    bottomHeightMm: 10.0,
    heightMm: 23.0,
    tabDepthMm: 5.0,
    curlMm: 1.2,
  },
  /** Three painted bees on springy brass craft wires anchored inside the window box */
  bees: [
    { id: 'spring-bee-1', side: 'left',  baseS: 17, apexZMm: 21, wireHeightMm: 31, swayXMm: 4.5, sizeMm: 11.0, freq: 3.1, phase: 0.0 },
    { id: 'spring-bee-2', side: 'right', baseS: 15, apexZMm: 23, wireHeightMm: 35, swayXMm: 5.0, sizeMm: 11.5, freq: 2.6, phase: 1.7 },
    { id: 'spring-bee-1', side: 'right', baseS: 26, apexZMm: 22, wireHeightMm: 26, swayXMm: 3.8, sizeMm: 9.8,  freq: 3.7, phase: 3.2 },
  ],
};

/** Spread 3: Summer — Beach in sliding layers; pull the tab for high tide; one whole Noun in a deck chair. */
export const SPREAD_3_SPEC = {
  id: 'summer',
  title: 'Summer',
  subtitle: 'Pull the tab and the tide comes in.',
  glueAngleDeg: 64,
  /** Sunlit coastal hill with the small church steeple overlooking the cove behind the waves */
  horizon: {
    id: 'summer-horizon',
    apexZMm: -9,
    glueAngleDeg: 64,
    halfWidthMm: 62,
    heightMm: 41.5,
    tabDepthMm: 6.0,
    curlMm: 0.5,
  },
  waveFar: {
    id: 'summer-wave-1',
    apexZMm: 6,
    glueAngleDeg: 64,
    halfWidthMm: 66,
    heightMm: 24.5,
    slideForwardMm: 8.5,
    slideSideMm: -5.5,
    tabDepthMm: 6.0,
    curlMm: 0.6,
  },
  waveNear: {
    id: 'summer-wave-2',
    apexZMm: 18,
    glueAngleDeg: 64,
    halfWidthMm: 68,
    heightMm: 18.5,
    slideForwardMm: 13.5,
    slideSideMm: 6.0,
    tabDepthMm: 6.0,
    curlMm: 0.5,
  },
  /** Hand-painted striped deck chair + whole Office Noun (Day 178) on dry upper sand */
  chair: {
    id: 'summer-chair',
    apexZMm: 35,
    glueAngleDeg: 64,
    offsetAlongRayMm: 12.0,
    widthMm: 23.0,
    heightMm: 26.4,
    tabDepthMm: 5.0,
  },
  noun: {
    id: 'summer-noun',
    day: 178, // June 27 — coffee mug head, watermelon noggles, lightbulb shirt
    apexZMm: 36.8,
    glueAngleDeg: 64,
    offsetAlongRayMm: 14.5,
    bottomHeightMm: 7.4,
    sizeMm: 14.2,
    tabDepthMm: 4.0,
  },
  /** Paper pull-tab on lower-right foreground sand, cleanly grabbable on a 390px phone at both low & high tide */
  pullTab: {
    baseXMm: 24,
    zMm: 51.5,
    widthMm: 25,
    heightMm: 10.2,
    travelMm: 12,
  },
};

/** Spread 4: Fall — Turn the paper wheel; trees go from green to gold and the moon shows real 2027 phases. */
export const SPREAD_4_SPEC = {
  id: 'fall',
  title: 'Fall',
  subtitle: 'Turn the wheel for autumn leaves and the 2027 moons.',
  glueAngleDeg: 64,
  trees: {
    id: 'fall-trees',
    apexZMm: 14,
    glueAngleDeg: 64,
    halfWidthMm: 58,
    heightMm: 60.0,
    tabDepthMm: 6.0,
    curlMm: 0.6,
  },
  /** Paper volvelle wheel mounted directly behind the right wing of the autumn grove on a brass brad */
  wheel: {
    apexZMm: 12.6,
    glueAngleDeg: 64,
    centerSMm: 38,
    centerHMm: 34,
    radiusMm: 27,
    /** Exact measured circular moon cutout center in fall-trees.webp UV coordinates */
    moonWindowUV: [0.7954, 0.8547],
  },
};

/**
 * Exact millimeter layout for Spread 5 (Midnight — 2027) AND the printable New Year's card ("A card for midnight").
 * Every piece uses an honest 180-degree V-fold (psi = 90 deg) or rigid 6-pleat spherical
 * accordion fan. Every number here drives both the 3D scene and the printable PDFs.
 */
export const SPREAD_5_SPEC = {
  id: 'midnight',
  title: 'Midnight',
  subtitle: '2027. Open the page slowly and the fireworks unfold from the crease.',
  year: '2027',
  glueAngleDeg: 62,
  town: {
    id: 'midnight-town',
    apexZMm: 25,
    glueAngleDeg: 62,
    halfWidthMm: 62,
    heightMm: 39.6,
    tabDepthMm: 6.5,
    curlMm: 0.7,
  },
  hills: {
    id: 'midnight-hills',
    apexZMm: 12,
    glueAngleDeg: 62,
    halfWidthMm: 62,
    heightMm: 46.6,
    tabDepthMm: 6.5,
    curlMm: 0.7,
  },
  crest: {
    id: 'crest-2027',
    apexZMm: 5,
    glueAngleDeg: 62,
    halfWidthMm: 15.0,
    bottomHeightMm: 35.5,
    heightMm: 21.6,
    stemHalfWidthMm: 2.8,
    tabDepthMm: 5.5,
  },
  fireworks: {
    id: 'midnight-fireworks',
    apexZMm: -4,
    glueAngleDeg: 62,
    pleatsPerSide: 3,
    pleatAngleDeg: 32.5,
    radiusMm: 56,
    innerRadiusMm: 2.0,
    tabWidthMm: 7.0,
    zigSign: -1,
  },
  /** Small whole Office Noun (Day 31: calendar head) standing on its own V-fold tab in the snow in front of the church */
  noun: {
    id: 'midnight-noun',
    day: 31,
    apexZMm: 34,
    glueAngleDeg: 62,
    side: 'right',
    offsetAlongRayMm: 3.2,
    sizeMm: 13.5,
    tabDepthMm: 4.0,
  },
};

export const SPREAD_ORDER = [
  SPREAD_1_SPEC,
  SPREAD_2_SPEC,
  SPREAD_3_SPEC,
  SPREAD_4_SPEC,
  SPREAD_5_SPEC,
];

// --- Real 2027 Astronomical Lunar Phase Ephemeris ---
// Reference astronomical New Moon: 2027-01-07 20:24 UTC (Jean Meeus / USNO 2027 lunar ephemeris)
const NEW_MOON_2027_UTC_MS = Date.UTC(2027, 0, 7, 20, 24, 0);
const SYNODIC_MONTH_DAYS = 29.530588853;
const YEAR_2027_START_MS = Date.UTC(2027, 0, 1, 12, 0, 0);
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Given wheelTurn in [0, 1] across 2027 (Jan 1 -> Dec 31, 2027), return exact date,
 * normalized lunar phase in [0, 1) (0 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter),
 * illuminated fraction [0, 1], and plain English phase name.
 */
export function moonPhaseFor2027(turn01) {
  const t = Math.max(0, Math.min(1, turn01));
  const dayOfYear = Math.round(t * 364); // 0..364
  const ms = YEAR_2027_START_MS + dayOfYear * 86400000;
  const d = new Date(ms);
  const daysSinceNew = (ms - NEW_MOON_2027_UTC_MS) / 86400000;
  let phase = (daysSinceNew / SYNODIC_MONTH_DAYS) % 1;
  if (phase < 0) phase += 1;
  const illumination = 0.5 * (1 - Math.cos(phase * Math.PI * 2));

  let name = 'New moon';
  if (phase < 0.04 || phase >= 0.96) name = 'New moon';
  else if (phase < 0.21) name = 'Waxing crescent';
  else if (phase < 0.29) name = 'First quarter';
  else if (phase < 0.46) name = 'Waxing gibbous';
  else if (phase < 0.54) name = 'Full moon';
  else if (phase < 0.71) name = 'Waning gibbous';
  else if (phase < 0.79) name = 'Last quarter';
  else name = 'Waning crescent';

  return {
    dateLabel: `${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}, 2027`,
    phase,
    illumination,
    name,
  };
}

// --- Small 3D vector helpers (plain arrays [x, y, z] so this runs anywhere) ---

export function vAdd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
export function vSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
export function vScale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
export function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
export function vCross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}
export function vLen(a) { return Math.hypot(a[0], a[1], a[2]); }
export function vNorm(a) {
  const l = vLen(a);
  return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0];
}

/**
 * Exact closed-form rigid-body kinematics for a symmetric 180-degree V-fold (psi = 90 deg).
 * Supports both backward-folding (glueAngleDeg < 90) and forward-folding (glueAngleDeg > 90).
 */
export function solveVFold(theta, glueAngleDeg) {
  const t = Math.max(0, Math.min(Math.PI, theta));
  const g = glueAngleDeg * DEG;
  const sg = Math.sin(g);
  const cg = Math.cos(g);
  const ht = t * 0.5;
  const cht = Math.cos(ht);
  const sht = Math.sin(ht);

  const uR = [sg, 0, cg];
  const uL = [sg * Math.cos(t), sg * Math.sin(t), cg];
  const b = [cht, sht, 0];

  const denom = Math.hypot(cg, sg * cht);
  const sign = cg >= 0 ? 1 : -1;
  const vb = (sign * cg) / denom;
  const vz = (-sign * sg * cht) / denom;
  const v = [vb * b[0], vb * b[1], vz];

  const nR = vNorm(vCross(uR, v));
  const nL = vNorm(vCross(v, uL));

  return { uR, uL, v, nR, nL, b };
}

/**
 * Exact closed-form spherical origami kinematics for a symmetric 6-panel (3 pleats per side)
 * radial accordion fan hinged at O = (0, 0, apexZ).
 */
export function solvePleatedFan(theta, glueAngleDeg, pleatAngleDeg, zigSign = -1) {
  const t = Math.max(0, Math.min(Math.PI, theta));
  const g = glueAngleDeg * DEG;
  const w = pleatAngleDeg * DEG;
  const sg = Math.sin(g);
  const cg = Math.cos(g);
  const ht = t * 0.5;
  const cht = Math.cos(ht);
  const sht = Math.sin(ht);

  const uR = [sg, 0, cg];
  const uL = [sg * Math.cos(t), sg * Math.sin(t), cg];
  const b = [cht, sht, 0];

  const denom = Math.hypot(cg, sg * cht);
  const alphaV = Math.acos(Math.max(-1, Math.min(1, -(sg * cht) / denom)));
  const extra = (3 * w - Math.PI * 0.5) * cht;
  const alpha = alphaV + extra;
  const e0 = [Math.sin(alpha) * b[0], Math.sin(alpha) * b[1], Math.cos(alpha)];

  function solveHalfChain(endRay, sideSign) {
    const dotEnd = Math.max(-1, Math.min(1, vDot(e0, endRay)));
    const delta = Math.acos(dotEnd) * 0.5;

    const m = vNorm(vAdd(e0, endRay));
    const tVec = vNorm(vSub(endRay, e0));
    let nVec = vCross(m, tVec);
    if (vLen(nVec) < 1e-9) {
      nVec = [0, 0, -1];
    } else {
      nVec = vScale(vNorm(nVec), sideSign * (-zigSign));
    }

    const cw = Math.cos(w);
    const chw = Math.cos(w * 0.5);
    const shw = Math.sin(w * 0.5);
    const sinD = Math.max(1e-9, Math.sin(delta));
    const cosD = Math.cos(delta);

    const a = chw;
    const rawB = (cw - chw * cosD) / sinD;
    const bCoeff = Math.max(-shw, Math.min(shw, rawB));
    const cCoeff = Math.sqrt(Math.max(0, shw * shw - bCoeff * bCoeff));

    const e1 = vNorm(vAdd(vSub(vScale(m, a), vScale(tVec, bCoeff)), vScale(nVec, cCoeff)));
    const e2 = vNorm(vSub(vAdd(vScale(m, a), vScale(tVec, bCoeff)), vScale(nVec, cCoeff)));
    return [e1, e2];
  }

  const [eR1, eR2] = solveHalfChain(uR, +1);
  const [eL1, eL2] = solveHalfChain(uL, -1);

  return {
    rays: [uL, eL2, eL1, e0, eR1, eR2, uR],
    e0,
    uL,
    uR,
  };
}

/**
 * Evaluate a 3D point on a symmetric V-fold piece (in mm, local spread coordinates).
 */
export function evalVFoldPoint(theta, spec, u, vCoord) {
  const { uR, uL, v, nR, nL } = solveVFold(theta, spec.glueAngleDeg);
  const isRight = u >= 0.5;
  const sNorm = isRight ? (u - 0.5) * 2 : (0.5 - u) * 2;
  const s = sNorm * spec.halfWidthMm;
  const hBase = spec.bottomHeightMm || 0;
  const h = hBase + vCoord * spec.heightMm;

  const uDir = isRight ? uR : uL;
  const nDir = isRight ? nR : nL;
  const openEase = Math.sin(theta * 0.5);
  const curl = (spec.curlMm || 0) * openEase * openEase * vCoord * vCoord * (0.35 + 0.65 * sNorm);

  return [
    uDir[0] * s + v[0] * h - nDir[0] * curl,
    uDir[1] * s + v[1] * h - nDir[1] * curl,
    spec.apexZMm + uDir[2] * s + v[2] * h - nDir[2] * curl,
  ];
}

/**
 * Solve constant-arc-length hanging catenary sag between two 3D anchor points pA, pB (in mm)
 * for a flexible cord of physical length cordLenMm, drooping downward along -Y (clamped above page).
 */
export function evalHangingCatenary(pA, pB, cordLenMm, tFrac, minYMm = 2.0) {
  const dist = vLen(vSub(pB, pA));
  // Parabolic/catenary arc-length relation: L ≈ dist * (1 + (8/3)*(sag/dist)^2) -> sag ≈ sqrt(max(0, L^2 - dist^2)) * 0.42
  const excess = Math.max(0, cordLenMm * cordLenMm - dist * dist);
  const sag = Math.sqrt(excess) * 0.40;
  // Blend linearly between anchors and drop vertically along -Y by parabolic catenary profile 4*t*(1-t)
  const x = pA[0] + (pB[0] - pA[0]) * tFrac;
  const yLin = pA[1] + (pB[1] - pA[1]) * tFrac;
  const z = pA[2] + (pB[2] - pA[2]) * tFrac;
  const drop = 4 * tFrac * (1 - tFrac) * sag;
  const y = Math.max(minYMm, yLin - drop);
  return [x, y, z];
}
