/**
 * Shared exact millimeter geometry & rigid-paper pop-up kinematics.
 * Used identically by:
 *   1. The 3D WebGL pop-up book (public/pop-up/app.js)
 *   2. The printable US Letter & A4 New Year's card PDF generator
 *   3. Automated kinematics & non-intersection verification tests
 *
 * Coordinate system (local to a single open spread, in millimeters):
 *   - Spine gutter crease runs along the Z-axis (x = 0, z in [-H/2, +H/2]).
 *   - +Z is toward the bottom of the page (closer to the reader).
 *   - -Z is toward the top of the page (the sky).
 *   - Right page Pi_R lies in the +X half-plane (y = 0, x in [0, W]).
 *   - Left page Pi_L hinges around the Z-axis at dihedral opening angle theta in [0, PI]:
 *       theta = 0    -> book completely shut flat (Pi_L lies on top of Pi_R along +X)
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

/**
 * Exact millimeter layout for Spread 5 (Midnight — 2027) AND the printable New Year's card.
 * Every piece uses an honest 180-degree V-fold (psi = 90 deg) or rigid 6-pleat spherical
 * accordion fan. Every number here drives both the 3D scene and the printable PDFs.
 */
export const SPREAD_5_SPEC = {
  id: 'midnight',
  title: 'Midnight',
  year: '2027',
  /** Shared glue-line angle from +Z gutter axis (62 deg: inviting open amphitheater facing the reader at both 90° and 180°) */
  glueAngleDeg: 62,
  /** Front layer: small winter town at midnight (symmetric V-fold, psi = 90 deg, aspect 3.13) */
  town: {
    id: 'midnight-town',
    apexZMm: 25,
    glueAngleDeg: 62,
    halfWidthMm: 62,
    heightMm: 39.6,
    tabDepthMm: 6.5,
    curlMm: 0.7,
  },
  /** Midground layer: moonlit snowy hills & pines behind the town (symmetric V-fold, psi = 90 deg, aspect 2.66) */
  hills: {
    id: 'midnight-hills',
    apexZMm: 12,
    glueAngleDeg: 62,
    halfWidthMm: 62,
    heightMm: 46.6,
    tabDepthMm: 6.5,
    curlMm: 0.7,
  },
  /** Upper center medallion: 2027 scalloped paper crest on a tucked V-fold stem (aspect 1.386) */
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
  /** Back layer: 6-panel accordion-pleated fireworks fan unfolding directly from the crease */
  fireworks: {
    id: 'midnight-fireworks',
    apexZMm: -4,
    glueAngleDeg: 62,
    /** Number of equal rigid pleats on EACH side of the center crease (total panels = 2 * pleatsPerSide) */
    pleatsPerSide: 3,
    /** Flat-paper angular width of each pleat wedge (degrees). 3 * 32.5 = 97.5 deg > 90 deg -> crisp 3D pleats when open */
    pleatAngleDeg: 32.5,
    /** Outer radius of the scalloped semicircular firework fan (mm) */
    radiusMm: 56,
    /** Inner hub radius near the crease apex (mm) */
    innerRadiusMm: 2.0,
    /** Glue tab width along outer edges (mm) */
    tabWidthMm: 7.0,
    /** Sign for accordion zig: -1 pushes inner pleat back (-Z) away from crest, +1 forward */
    zigSign: -1,
  },
};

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
 * Always chooses the upward-lifting branch (vb >= 0 so v = (0, +1, 0) at theta = PI).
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
 *
 * At theta = 0 (closed): alpha = g + 3*w -> spherical span Delta(0) = 3*w exactly -> c = 0 (100% flat!).
 * For all theta in (0, PI): alpha(theta) = alphaV(theta) + (3*w - PI/2)*cos(theta/2) stays strictly
 * behind the parallel V-fold hills while maintaining exact rigid wedge angles w to machine precision!
 * At theta = PI (open): alpha = 90 deg (vertical +Y), Delta(PI) = 90 deg < 3*w -> crisp 3D accordion pleats!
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

  // Solve symmetric 3-bar spherical chain between e0 and endpoint u (either uR or uL)
  function solveHalfChain(endRay, sideSign) {
    const dotEnd = Math.max(-1, Math.min(1, vDot(e0, endRay)));
    const delta = Math.acos(dotEnd) * 0.5; // half of spherical span Delta(theta)

    // Midpoint m, tangent tVec (from e0 toward endRay), and normal nVec perpendicular to great circle
    const m = vNorm(vAdd(e0, endRay));
    const tVec = vNorm(vSub(endRay, e0));
    // Choose nVec so zigSign = -1 pushes e1 backward (-Z when open) and e2 forward (+Z when open)
    // On right side (sideSign = +1): e0=(0,1,0), endRay=(+sg,0,+cg), m~(+0.6,0.7,+0.3), tVec~(+0.7,-0.7,+0.3)
    // m x tVec = (+0.42, 0, -0.84) points toward -Z!
    // On left side (sideSign = -1): endRay=(-sg,0,+cg), m x tVec points toward +Z, so multiply by sideSign!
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

    // e1 = a*m - b*tVec + c*nVec
    // e2 = a*m + b*tVec - c*nVec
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
 * @param {number} theta - opening angle [0, PI]
 * @param {object} spec - { apexZMm, glueAngleDeg, halfWidthMm, heightMm, curlMm }
 * @param {number} u - normalized horizontal texture coord [0, 1] (0.5 is center spine)
 * @param {number} vCoord - normalized vertical texture coord [0, 1] (0 is base glue line, 1 is top edge)
 */
export function evalVFoldPoint(theta, spec, u, vCoord) {
  const { uR, uL, v, nR, nL } = solveVFold(theta, spec.glueAngleDeg);
  const isRight = u >= 0.5;
  const sNorm = isRight ? (u - 0.5) * 2 : (0.5 - u) * 2; // 0 at center spine, 1 at outer edge
  const s = sNorm * spec.halfWidthMm;
  const hBase = spec.bottomHeightMm || 0;
  const h = hBase + vCoord * spec.heightMm;

  const uDir = isRight ? uR : uL;
  const nDir = isRight ? nR : nL;
  // Subtle natural cotton-paper curl along upper edge, fading strictly to 0 when closed (sin(theta/2))
  const openEase = Math.sin(theta * 0.5);
  const curl = (spec.curlMm || 0) * openEase * openEase * vCoord * vCoord * (0.35 + 0.65 * sNorm);

  return [
    uDir[0] * s + v[0] * h - nDir[0] * curl,
    uDir[1] * s + v[1] * h - nDir[1] * curl,
    spec.apexZMm + uDir[2] * s + v[2] * h - nDir[2] * curl,
  ];
}
