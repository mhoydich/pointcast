/**
 * Modular 3D paper-engineering builders for all five spreads of "A pop-up book of one year":
 *   1. January  — Hills fold behind the coastal town; a true catenary string of lights spans the gap.
 *   2. Spring   — Open cottage window overlooking the distant steeple; folding 3D wooden window box; bees on brass wires.
 *   3. Summer   — Sliding gouache waves driven by an interactive pull-tab; striped deck chair + whole Office Noun (Day 178).
 *   4. Fall     — Turning paper volvelle wheel behind die-cut autumn trees shifting green -> gold + real 2027 moon phases.
 *   5. Midnight — The town at night, standing whole Office Noun (Day 31), 6-pleat fireworks fan unfolding from the crease, 2027.
 */
import * as THREE from 'three';
import {
  BOOK,
  SPREAD_1_SPEC,
  SPREAD_2_SPEC,
  SPREAD_3_SPEC,
  SPREAD_4_SPEC,
  SPREAD_5_SPEC,
  DEG,
  solveVFold,
  solvePleatedFan,
  evalVFoldPoint,
  evalHangingCatenary,
  moonPhaseFor2027,
  vAdd,
  vSub,
  vScale,
  vCross,
  vNorm,
} from './geometry.js';

const S = BOOK.mmToWorld;
const CARD_T = BOOK.cardThicknessMm * S;

/** Clean contour polygon: omit bottom glued base edge and split segments crossing center fold u = 0.5 */
function buildCreaseSplitRimSegments(contourPts, skipBottomEdge = true) {
  const segs = [];
  if (!contourPts || contourPts.length < 3) return segs;
  const n = contourPts.length;
  for (let i = 0; i < n; i++) {
    const a = contourPts[i];
    const b = contourPts[(i + 1) % n];
    if (skipBottomEdge && a[1] < 0.02 && b[1] < 0.02) continue;
    if ((a[0] < 0.5 && b[0] > 0.5) || (a[0] > 0.5 && b[0] < 0.5)) {
      const t = (0.5 - a[0]) / (b[0] - a[0]);
      const midV = a[1] + t * (b[1] - a[1]);
      const midL = [0.4999, midV];
      const midR = [0.5001, midV];
      if (a[0] < 0.5) segs.push([a, midL], [midR, b]);
      else segs.push([a, midR], [midL, b]);
    } else {
      segs.push([a, b]);
    }
  }
  return segs;
}

/** Create cotton-paper backing texture matching exact alpha silhouette of front cutout */
export function makePaperBackTexture(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const c = document.createElement('canvas');
  c.width = Math.min(512, w);
  c.height = Math.max(16, Math.round((h * c.width) / w));
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, c.width, c.height);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#efe6d5';
  ctx.fillRect(0, 0, c.width, c.height);
  const g = ctx.createLinearGradient(0, 0, 0, c.height);
  g.addColorStop(0, 'rgba(255,252,244,0.22)');
  g.addColorStop(1, 'rgba(140,120,95,0.12)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Render whole, real Office Noun from OfficeNoun.forDay(day).grid at exact 8x nearest-neighbor scale */
export function createOfficeNounTextures(day) {
  const noun = window.OfficeNoun.forDay(day);
  if (!noun || !noun.grid) throw new Error(`OfficeNoun day ${day} has no 32x32 grid`);
  const scale = 8;
  const size = 32 * scale;

  const frontC = document.createElement('canvas');
  frontC.width = size;
  frontC.height = size;
  const fctx = frontC.getContext('2d');
  fctx.imageSmoothingEnabled = false;

  const backC = document.createElement('canvas');
  backC.width = size;
  backC.height = size;
  const bctx = backC.getContext('2d');
  bctx.imageSmoothingEnabled = false;

  for (let y = 0; y < 32; y++) {
    const row = noun.grid[y];
    for (let x = 0; x < 32; x++) {
      const color = row[x];
      if (!color) continue;
      fctx.fillStyle = color;
      fctx.fillRect(x * scale, y * scale, scale, scale);
      bctx.fillStyle = '#efe6d5';
      bctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }

  const makeTex = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    return t;
  };
  return { frontTex: makeTex(frontC), backTex: makeTex(backC), description: noun.description };
}

/**
 * Shared laminated V-fold cutout builder (gouache front + cotton-rag back + white cut-paper rim + glue tabs).
 * Supports optional dynamic sliding offset (slideOffsetZMm, slideOffsetXMm) for Summer's sliding wave strips!
 */
function createVFoldCutout(parentGroup, spec, frontTex, backTex, contourPts, shared, options = {}) {
  const group = new THREE.Group();
  const colsHalf = options.colsHalf || 6;
  const rows = options.rows || 4;
  const thickness = (options.thicknessMm || BOOK.cardThicknessMm) * S;

  function buildFace(isBack) {
    const totalCols = colsHalf * 2;
    const vertCount = (totalCols + 1) * (rows + 1);
    const pos = new Float32Array(vertCount * 3);
    const uv = new Float32Array(vertCount * 2);
    const idx = [];
    for (let r = 0; r <= rows; r++) {
      const vCoord = r / rows;
      for (let c = 0; c <= totalCols; c++) {
        const uCoord = c / totalCols;
        const vi = r * (totalCols + 1) + c;
        uv[vi * 2] = uCoord;
        uv[vi * 2 + 1] = vCoord;
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < totalCols; c++) {
        const a = r * (totalCols + 1) + c;
        const b = a + 1;
        const d = a + (totalCols + 1);
        const e = d + 1;
        if (!isBack) idx.push(a, b, d, b, e, d);
        else idx.push(a, d, b, b, d, e);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);

    const mat = new THREE.MeshStandardMaterial({
      map: isBack ? backTex : frontTex,
      roughness: 0.91,
      metalness: 0.0,
      alphaTest: 0.46,
      side: THREE.FrontSide,
      bumpMap: shared.paperBump,
      bumpScale: isBack ? 0.0022 : 0.0016,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = !isBack;
    mesh.receiveShadow = true;
    if (!isBack) {
      mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking,
        map: frontTex,
        alphaTest: 0.46,
      });
    }
    return { mesh, geo, pos, mat, totalCols, rows };
  }

  const front = buildFace(false);
  const back = buildFace(true);
  group.add(front.mesh, back.mesh);

  const rimSegs = options.noRim ? [] : buildCreaseSplitRimSegments(contourPts, !spec.bottomHeightMm);
  let rim = null;
  if (rimSegs.length > 0) {
    const rimPos = new Float32Array(rimSegs.length * 4 * 3);
    const rimIdx = [];
    for (let i = 0; i < rimSegs.length; i++) {
      const base = i * 4;
      rimIdx.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    }
    const rimGeo = new THREE.BufferGeometry();
    rimGeo.setAttribute('position', new THREE.BufferAttribute(rimPos, 3));
    rimGeo.setIndex(rimIdx);
    const rimMesh = new THREE.Mesh(rimGeo, shared.whiteEdgeMat);
    rimMesh.receiveShadow = true;
    group.add(rimMesh);
    rim = { geo: rimGeo, pos: rimPos, segs: rimSegs };
  }

  let stem = null;
  if (spec.bottomHeightMm && spec.stemHalfWidthMm) {
    const stemGeo = new THREE.BufferGeometry();
    const stemPos = new Float32Array(6 * 3);
    stemGeo.setAttribute('position', new THREE.BufferAttribute(stemPos, 3));
    stemGeo.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
    const stemMesh = new THREE.Mesh(stemGeo, new THREE.MeshStandardMaterial({
      color: options.stemColor || '#25354c',
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }));
    stemMesh.castShadow = true;
    stemMesh.receiveShadow = true;
    group.add(stemMesh);
    stem = { geo: stemGeo, pos: stemPos };
  }

  let tabGeo = null, tabPos = null;
  if (!options.noTabs) {
    tabGeo = new THREE.BufferGeometry();
    tabPos = new Float32Array(8 * 3);
    tabGeo.setAttribute('position', new THREE.BufferAttribute(tabPos, 3));
    tabGeo.setIndex([0, 1, 2, 1, 3, 2, 4, 6, 5, 5, 6, 7]);
    const tabMesh = new THREE.Mesh(tabGeo, new THREE.MeshStandardMaterial({
      color: '#e8decb',
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }));
    tabMesh.receiveShadow = true;
    group.add(tabMesh);
  }

  parentGroup.add(group);

  function update(theta, extra = {}) {
    const zShift = extra.slideZMm || 0;
    const xShift = extra.slideXMm || 0;
    const activeSpec = zShift ? { ...spec, apexZMm: spec.apexZMm + zShift } : spec;
    const { uR, uL, v, nR, nL } = solveVFold(theta, activeSpec.glueAngleDeg);
    const halfT = thickness * 0.5;
    const closedStackY = (options.stackOrder || 0) * CARD_T * 1.15 * Math.pow(Math.cos(theta * 0.5), 2);
    // Lateral slide fades to 0 when closing so the piece always tucks cleanly inside the covers
    const sideShiftMm = xShift * Math.pow(Math.sin(theta * 0.5), 2);

    const updateGrid = (face, offsetSign) => {
      const { pos, totalCols, rows: rCount } = face;
      for (let r = 0; r <= rCount; r++) {
        const vCoord = r / rCount;
        for (let c = 0; c <= totalCols; c++) {
          const uCoord = c / totalCols;
          const pt = evalVFoldPoint(theta, activeSpec, uCoord, vCoord);
          const n = uCoord >= 0.5 ? nR : nL;
          const vi = (r * (totalCols + 1) + c) * 3;
          pos[vi]     = (pt[0] + sideShiftMm) * S + n[0] * halfT * offsetSign;
          pos[vi + 1] = pt[1] * S + n[1] * halfT * offsetSign + closedStackY + 0.0018;
          pos[vi + 2] = pt[2] * S + n[2] * halfT * offsetSign;
        }
      }
      face.geo.attributes.position.needsUpdate = true;
      face.geo.computeVertexNormals();
    };

    updateGrid(front, +1);
    updateGrid(back, -1);

    if (rim) {
      const { segs, pos } = rim;
      for (let i = 0; i < segs.length; i++) {
        const [pa, pb] = segs[i];
        const ptA = evalVFoldPoint(theta, activeSpec, pa[0], pa[1]);
        const ptB = evalVFoldPoint(theta, activeSpec, pb[0], pb[1]);
        const nA = pa[0] >= 0.5 ? nR : nL;
        const nB = pb[0] >= 0.5 ? nR : nL;
        const base = i * 12;
        pos[base]      = (ptA[0] + sideShiftMm) * S + nA[0] * halfT;
        pos[base + 1]  = ptA[1] * S + nA[1] * halfT + closedStackY + 0.0018;
        pos[base + 2]  = ptA[2] * S + nA[2] * halfT;
        pos[base + 3]  = (ptA[0] + sideShiftMm) * S - nA[0] * halfT;
        pos[base + 4]  = ptA[1] * S - nA[1] * halfT + closedStackY + 0.0018;
        pos[base + 5]  = ptA[2] * S - nA[2] * halfT;
        pos[base + 6]  = (ptB[0] + sideShiftMm) * S + nB[0] * halfT;
        pos[base + 7]  = ptB[1] * S + nB[1] * halfT + closedStackY + 0.0018;
        pos[base + 8]  = ptB[2] * S + nB[2] * halfT;
        pos[base + 9]  = (ptB[0] + sideShiftMm) * S - nB[0] * halfT;
        pos[base + 10] = ptB[1] * S - nB[1] * halfT + closedStackY + 0.0018;
        pos[base + 11] = ptB[2] * S - nB[2] * halfT;
      }
      rim.geo.attributes.position.needsUpdate = true;
      rim.geo.computeVertexNormals();
    }

    if (stem) {
      const sw = activeSpec.stemHalfWidthMm * 0.6;
      const sh = activeSpec.bottomHeightMm + 2.5;
      const az = activeSpec.apexZMm;
      const setV = (idx, p) => {
        stem.pos[idx * 3]     = p[0] * S;
        stem.pos[idx * 3 + 1] = p[1] * S + closedStackY + 0.0016;
        stem.pos[idx * 3 + 2] = p[2] * S;
      };
      setV(0, [uL[0] * sw, uL[1] * sw, az + uL[2] * sw]);
      setV(1, [0, 0, az]);
      setV(2, [uR[0] * sw, uR[1] * sw, az + uR[2] * sw]);
      setV(3, [uL[0] * sw + v[0] * sh, uL[1] * sw + v[1] * sh, az + uL[2] * sw + v[2] * sh]);
      setV(4, [v[0] * sh, v[1] * sh, az + v[2] * sh]);
      setV(5, [uR[0] * sw + v[0] * sh, uR[1] * sw + v[1] * sh, az + uR[2] * sw + v[2] * sh]);
      stem.geo.attributes.position.needsUpdate = true;
      stem.geo.computeVertexNormals();
    }

    if (tabGeo && tabPos) {
      const tabW = (activeSpec.stemHalfWidthMm ? activeSpec.stemHalfWidthMm * 0.8 : activeSpec.halfWidthMm * 0.68) * S;
      const tabD = (activeSpec.tabDepthMm || 5.5) * S;
      const azW = activeSpec.apexZMm * S;
      const yLift = 0.0012 + closedStackY * 0.4;
      const gRad = activeSpec.glueAngleDeg * DEG;
      const pR = [Math.cos(gRad), 0, -Math.sin(gRad)];
      const pL = [Math.cos(gRad) * Math.cos(theta), Math.cos(gRad) * Math.sin(theta), -Math.sin(gRad)];
      const nPageL = [Math.sin(theta), -Math.cos(theta), 0];

      const setT = (i, x, y, z) => { tabPos[i * 3] = x; tabPos[i * 3 + 1] = y; tabPos[i * 3 + 2] = z; };
      const r0 = [uR[0] * tabW * 0.14, yLift, azW + uR[2] * tabW * 0.14];
      const r1 = [uR[0] * tabW, yLift, azW + uR[2] * tabW];
      setT(0, r0[0], r0[1], r0[2]);
      setT(1, r1[0], r1[1], r1[2]);
      setT(2, r0[0] + pR[0] * tabD, r0[1], r0[2] + pR[2] * tabD);
      setT(3, r1[0] + pR[0] * tabD, r1[1], r1[2] + pR[2] * tabD);
      const l0 = [uL[0] * tabW * 0.14 + nPageL[0] * yLift, uL[1] * tabW * 0.14 + nPageL[1] * yLift, azW + uL[2] * tabW * 0.14];
      const l1 = [uL[0] * tabW + nPageL[0] * yLift, uL[1] * tabW + nPageL[1] * yLift, azW + uL[2] * tabW];
      setT(4, l0[0], l0[1], l0[2]);
      setT(5, l1[0], l1[1], l1[2]);
      setT(6, l0[0] + pL[0] * tabD, l0[1] + pL[1] * tabD, l0[2] + pL[2] * tabD);
      setT(7, l1[0] + pL[0] * tabD, l1[1] + pL[1] * tabD, l1[2] + pL[2] * tabD);
      tabGeo.attributes.position.needsUpdate = true;
      tabGeo.computeVertexNormals();
    }
  }

  return { group, front, back, update };
}

/** Standing flat cutout card mounted on the right wing of a mini V-fold (used for whole Office Nouns & Summer deck chair) */
function createSingleWingCard(parentGroup, spec, frontTex, backTex, options = {}) {
  const group = new THREE.Group();
  const halfT = CARD_T * 0.48;

  function makeQuad(tex, isBack) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(4 * 3);
    const uv = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(isBack ? [0, 2, 1, 1, 2, 3] : [0, 1, 2, 1, 3, 2]);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.88,
      metalness: 0.0,
      alphaTest: 0.5,
      side: THREE.FrontSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = !isBack;
    mesh.receiveShadow = true;
    if (!isBack) {
      mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking,
        map: tex,
        alphaTest: 0.5,
      });
    }
    return { mesh, geo, pos };
  }

  const front = makeQuad(frontTex, false);
  const back = makeQuad(backTex, true);
  group.add(front.mesh, back.mesh);

  // Subtle white core layer for crisp card edge
  const midGeo = new THREE.BufferGeometry();
  const midPos = new Float32Array(4 * 3);
  midGeo.setAttribute('position', new THREE.BufferAttribute(midPos, 3));
  midGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
  midGeo.setIndex([0, 1, 2, 1, 3, 2, 0, 2, 1, 1, 2, 3]);
  group.add(new THREE.Mesh(midGeo, new THREE.MeshStandardMaterial({
    map: backTex,
    color: '#ffffff',
    roughness: 0.84,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
  })));

  // Delicate folded cream-paper V-tab bridging across the crease
  let strutGeo = null, strutPos = null;
  if (!options.noHeel) {
    strutGeo = new THREE.BufferGeometry();
    strutPos = new Float32Array(10 * 3);
    strutGeo.setAttribute('position', new THREE.BufferAttribute(strutPos, 3));
    strutGeo.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4, 6, 7, 8, 7, 9, 8]);
    const strutMesh = new THREE.Mesh(strutGeo, new THREE.MeshStandardMaterial({
      color: options.tabColor || '#f5efe3',
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }));
    strutMesh.receiveShadow = true;
    group.add(strutMesh);
  }

  parentGroup.add(group);

  const wMm = spec.widthMm || spec.sizeMm;
  const hMm = spec.heightMm || spec.sizeMm;
  const hBase = spec.bottomHeightMm || 0;

  function update(theta) {
    const { uR, uL, v, nR } = solveVFold(theta, spec.glueAngleDeg);
    const s0 = spec.offsetAlongRayMm;
    const s1 = s0 + wMm;
    const az = spec.apexZMm;
    const closedY = 0.0022 + (options.stackOrder || 0) * CARD_T * Math.pow(Math.cos(theta * 0.5), 2);

    const ptAt = (sMm, yMm, nOff) => [
      (uR[0] * sMm + v[0] * yMm) * S + nR[0] * nOff,
      (uR[1] * sMm + v[1] * yMm) * S + nR[1] * nOff + closedY,
      (az + uR[2] * sMm + v[2] * yMm) * S + nR[2] * nOff,
    ];

    const writeQuad = (pos, nOff) => {
      const pts = [ptAt(s0, hBase, nOff), ptAt(s1, hBase, nOff), ptAt(s0, hBase + hMm, nOff), ptAt(s1, hBase + hMm, nOff)];
      for (let i = 0; i < 4; i++) {
        pos[i * 3] = pts[i][0];
        pos[i * 3 + 1] = pts[i][1];
        pos[i * 3 + 2] = pts[i][2];
      }
    };

    writeQuad(front.pos, +halfT);
    front.geo.attributes.position.needsUpdate = true;
    front.geo.computeVertexNormals();
    writeQuad(back.pos, -halfT);
    back.geo.attributes.position.needsUpdate = true;
    back.geo.computeVertexNormals();
    writeQuad(midPos, 0);
    midGeo.attributes.position.needsUpdate = true;
    midGeo.computeVertexNormals();

    if (strutGeo && strutPos) {
      const lw = 2.8;
      const rw = s0 + 4.0;
      const sh = 1.8;
      const backN = -halfT * 1.3;
      const setS = (idx, x, y, z) => {
        strutPos[idx * 3] = x;
        strutPos[idx * 3 + 1] = y;
        strutPos[idx * 3 + 2] = z;
      };
      const pL0 = [(uL[0] * lw) * S, (uL[1] * lw) * S + closedY, (az + uL[2] * lw) * S];
      const pC0 = [0, closedY, az * S];
      const pR0 = [(uR[0] * rw) * S + nR[0] * backN, closedY, (az + uR[2] * rw) * S + nR[2] * backN];
      setS(0, pL0[0], pL0[1], pL0[2]);
      setS(1, pC0[0], pC0[1], pC0[2]);
      setS(2, pR0[0], pR0[1], pR0[2]);
      setS(3, pL0[0] + v[0] * sh * S, pL0[1] + v[1] * sh * S, pL0[2] + v[2] * sh * S);
      setS(4, pC0[0] + v[0] * sh * S, pC0[1] + v[1] * sh * S, pC0[2] + v[2] * sh * S);
      setS(5, pR0[0] + v[0] * sh * S, pR0[1] + v[1] * sh * S, pR0[2] + v[2] * sh * S);

      const gRad = spec.glueAngleDeg * DEG;
      const pPerpR = [Math.cos(gRad), 0, -Math.sin(gRad)];
      const td = (spec.tabDepthMm || 4.0) * S;
      const f0 = [(uR[0] * (s0 + 1)) * S, 0.0014, (az + uR[2] * (s0 + 1)) * S];
      const f1 = [(uR[0] * (s1 - 1)) * S, 0.0014, (az + uR[2] * (s1 - 1)) * S];
      setS(6, f0[0], f0[1], f0[2]);
      setS(7, f1[0], f1[1], f1[2]);
      setS(8, f0[0] + pPerpR[0] * td, 0.0014, f0[2] + pPerpR[2] * td);
      setS(9, f1[0] + pPerpR[0] * td, 0.0014, f1[2] + pPerpR[2] * td);

      strutGeo.attributes.position.needsUpdate = true;
      strutGeo.computeVertexNormals();
    }
  }

  return { group, update };
}

// ============================================================================
// SPREAD 1 — JANUARY (Hills behind town + real catenary string of lights)
// ============================================================================
export function buildSpread1January(assets, cutouts, shared) {
  const group = new THREE.Group();
  const town = createVFoldCutout(group, SPREAD_1_SPEC.town, assets.janTown, makePaperBackTexture(assets.janTown.image), cutouts['jan-town']?.contour, shared, { colsHalf: 7, rows: 4, stackOrder: 0 });
  const hills = createVFoldCutout(group, SPREAD_1_SPEC.hills, assets.janHills, makePaperBackTexture(assets.janHills.image), cutouts['jan-hills']?.contour, shared, { colsHalf: 7, rows: 4, stackOrder: 1 });

  // Hanging catenary string of lights across the winter town gap
  const cordSegs = 28;
  const cordGeo = new THREE.BufferGeometry();
  const cordPos = new Float32Array((cordSegs + 1) * 3);
  cordGeo.setAttribute('position', new THREE.BufferAttribute(cordPos, 3));
  const cordLine = new THREE.Line(cordGeo, new THREE.LineBasicMaterial({ color: '#302a25' }));
  group.add(cordLine);

  // Small painted warm-ochre & cream paper lantern bulbs hanging along the cord
  const bulbCount = SPREAD_1_SPEC.stringLights.bulbCount;
  const bulbGeo = new THREE.SphereGeometry(0.011, 8, 8);
  bulbGeo.scale(0.85, 1.25, 0.85);
  const bulbs = [];
  const palette = ['#f4c96b', '#f8e6b8', '#e59a4a', '#f5d27b', '#faecc6'];
  for (let i = 0; i < bulbCount; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: palette[i % palette.length],
      emissive: '#f5b349',
      emissiveIntensity: 0.65,
      roughness: 0.72,
    });
    const m = new THREE.Mesh(bulbGeo, mat);
    m.castShadow = true;
    group.add(m);
    bulbs.push(m);
  }

  function update(theta) {
    town.update(theta);
    hills.update(theta);

    const sl = SPREAD_1_SPEC.stringLights;
    const pA = evalVFoldPoint(theta, SPREAD_1_SPEC.town, sl.leftAnchorUV[0], sl.leftAnchorUV[1]);
    const pB = evalVFoldPoint(theta, SPREAD_1_SPEC.town, sl.rightAnchorUV[0], sl.rightAnchorUV[1]);
    // Offset slightly in front of the roofline (+Z) so the cord clears the steeple cleanly
    const zClear = 2.6 * Math.sin(theta * 0.5);
    pA[2] += zClear;
    pB[2] += zClear;

    for (let i = 0; i <= cordSegs; i++) {
      const f = i / cordSegs;
      const pt = evalHangingCatenary(pA, pB, sl.cordLengthMm, f, 2.2);
      cordPos[i * 3]     = pt[0] * S;
      cordPos[i * 3 + 1] = pt[1] * S;
      cordPos[i * 3 + 2] = pt[2] * S;
    }
    cordGeo.attributes.position.needsUpdate = true;

    const showScale = Math.min(1, Math.sin(theta * 0.5) * 1.4);
    for (let i = 0; i < bulbCount; i++) {
      const f = (i + 1) / (bulbCount + 1);
      const pt = evalHangingCatenary(pA, pB, sl.cordLengthMm, f, 2.5);
      bulbs[i].position.set(pt[0] * S, (pt[1] - 1.3 * showScale) * S, pt[2] * S);
      bulbs[i].scale.setScalar(Math.max(0.01, showScale));
    }
  }

  return { group, spec: SPREAD_1_SPEC, skyTex: assets.janSky, update };
}

// ============================================================================
// SPREAD 2 — SPRING (Open cottage window + distant steeple bay + 3D window box + bees)
// ============================================================================
export function buildSpread2Spring(assets, cutouts, shared) {
  const group = new THREE.Group();

  // Distant coastal bay & church steeple backdrop visible right through the open cottage window panes!
  const horizonBack = new THREE.CanvasTexture(document.createElement('canvas'));
  {
    const c = horizonBack.image; c.width = 16; c.height = 16;
    const x = c.getContext('2d'); x.fillStyle = '#efe6d5'; x.fillRect(0, 0, 16, 16);
    horizonBack.colorSpace = THREE.SRGBColorSpace;
  }
  const horizon = createVFoldCutout(group, SPREAD_2_SPEC.horizon, assets.springHorizon, horizonBack, null, shared, { colsHalf: 6, rows: 3, stackOrder: 4, noRim: true, noTabs: true });

  // Open cottage window wall revealing distant church steeple by the sea
  const winFrame = createVFoldCutout(group, SPREAD_2_SPEC.windowFrame, assets.springWindow, makePaperBackTexture(assets.springWindow.image), cutouts['spring-window']?.contour, shared, { colsHalf: 6, rows: 4, stackOrder: 3 });

  // Nested growing flower clusters rising out of the window box
  const flBack = createVFoldCutout(group, SPREAD_2_SPEC.flowersBack, assets.springFlowers, makePaperBackTexture(assets.springFlowers.image), cutouts['spring-flowers']?.contour, shared, { colsHalf: 6, rows: 3, stackOrder: 2, noTabs: true, noRim: true });
  const flFront = createVFoldCutout(group, SPREAD_2_SPEC.flowersFront, assets.springFlowers, makePaperBackTexture(assets.springFlowers.image), cutouts['spring-flowers']?.contour, shared, { colsHalf: 6, rows: 3, stackOrder: 1, noTabs: true, noRim: true });

  // Honest 3D rigid parallel V-fold wooden Window Box (front V-wall + back V-wall + 2 parallelogram side walls)
  const boxMat = new THREE.MeshStandardMaterial({
    map: assets.springBox,
    roughness: 0.9,
    metalness: 0.0,
    side: THREE.DoubleSide,
    bumpMap: shared.paperBump,
    bumpScale: 0.002,
  });
  const boxGeo = new THREE.BufferGeometry();
  const boxPos = new Float32Array(24 * 3);
  const boxUV = new Float32Array([
    0,0, 0.5,0, 0,1, 0.5,1,
    0.5,0, 1,0, 0.5,1, 1,1,
    0,0, 0.5,0, 0,1, 0.5,1,
    0.5,0, 1,0, 0.5,1, 1,1,
    0,0, 0.3,0, 0,1, 0.3,1,
    0,0, 0.3,0, 0,1, 0.3,1,
  ]);
  const boxIdx = [];
  for (let q = 0; q < 6; q++) {
    const b = q * 4;
    boxIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  }
  boxGeo.setAttribute('position', new THREE.BufferAttribute(boxPos, 3));
  boxGeo.setAttribute('uv', new THREE.BufferAttribute(boxUV, 2));
  boxGeo.setIndex(boxIdx);
  const boxMesh = new THREE.Mesh(boxGeo, boxMat);
  boxMesh.castShadow = true;
  boxMesh.receiveShadow = true;
  group.add(boxMesh);

  // Dark potting soil bed inside the open window box
  const soilGeo = new THREE.BufferGeometry();
  const soilPos = new Float32Array(6 * 3);
  soilGeo.setAttribute('position', new THREE.BufferAttribute(soilPos, 3));
  soilGeo.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
  const soilMesh = new THREE.Mesh(soilGeo, new THREE.MeshStandardMaterial({
    color: '#46372b',
    roughness: 0.98,
    side: THREE.DoubleSide,
  }));
  soilMesh.receiveShadow = true;
  group.add(soilMesh);

  // 3 painted honeybees on springy brass wires anchored inside the window box
  const wireSegs = 14;
  const beeNodes = SPREAD_2_SPEC.bees.map((b) => {
    const wGeo = new THREE.BufferGeometry();
    const wPos = new Float32Array((wireSegs + 1) * 3);
    wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
    const wLine = new THREE.Line(wGeo, new THREE.LineBasicMaterial({ color: '#9a7a3e' }));
    group.add(wLine);

    const tex = b.id === 'spring-bee-1' ? assets.springBee1 : assets.springBee2;
    const bGeo = new THREE.PlaneGeometry(b.sizeMm * S, (b.sizeMm * (b.id === 'spring-bee-1' ? 1.0 : 0.56)) * S);
    const bMat = new THREE.MeshStandardMaterial({
      map: tex,
      alphaTest: 0.45,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const bMesh = new THREE.Mesh(bGeo, bMat);
    bMesh.castShadow = true;
    bMesh.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.45,
    });
    group.add(bMesh);
    return { spec: b, wGeo, wPos, bMesh, sway: 0, swayVel: 0 };
  });

  function update(theta, state = {}) {
    horizon.update(theta);
    winFrame.update(theta);
    flBack.update(theta);
    flFront.update(theta);

    const wb = SPREAD_2_SPEC.windowBox;
    const { uR, uL, v } = solveVFold(theta, wb.glueAngleDeg);
    const hw = wb.halfWidthMm;
    const h = wb.heightMm;
    const zF = wb.frontApexZMm;
    const zB = wb.backApexZMm;
    const y0 = 0.0020;

    const pt = (uDir, sMm, hMm, az) => [
      (uDir[0] * sMm + v[0] * hMm) * S,
      (uDir[1] * sMm + v[1] * hMm) * S + y0,
      (az + uDir[2] * sMm + v[2] * hMm) * S,
    ];
    const writeQ = (qIdx, p0, p1, p2, p3) => {
      const base = qIdx * 12;
      const arr = [p0, p1, p2, p3];
      for (let i = 0; i < 4; i++) {
        boxPos[base + i * 3]     = arr[i][0];
        boxPos[base + i * 3 + 1] = arr[i][1];
        boxPos[base + i * 3 + 2] = arr[i][2];
      }
    };

    const fL0 = pt(uL, hw, 0, zF), fC0 = pt(uR, 0, 0, zF), fR0 = pt(uR, hw, 0, zF);
    const fL1 = pt(uL, hw, h, zF), fC1 = pt(uR, 0, h, zF), fR1 = pt(uR, hw, h, zF);
    const bL0 = pt(uL, hw, 0, zB), bC0 = pt(uR, 0, 0, zB), bR0 = pt(uR, hw, 0, zB);
    const bL1 = pt(uL, hw, h, zB), bC1 = pt(uR, 0, h, zB), bR1 = pt(uR, hw, h, zB);

    writeQ(0, fL0, fC0, fL1, fC1);
    writeQ(1, fC0, fR0, fC1, fR1);
    writeQ(2, bL0, bC0, bL1, bC1);
    writeQ(3, bC0, bR0, bC1, bR1);
    writeQ(4, bL0, fL0, bL1, fL1);
    writeQ(5, fR0, bR0, fR1, bR1);
    boxGeo.attributes.position.needsUpdate = true;
    boxGeo.computeVertexNormals();

    const hs = h * 0.72;
    const sPts = [
      pt(uL, hw * 0.96, hs, zB + 0.5), pt(uR, 0, hs, zB + 0.5), pt(uR, hw * 0.96, hs, zB + 0.5),
      pt(uL, hw * 0.96, hs, zF - 0.5), pt(uR, 0, hs, zF - 0.5), pt(uR, hw * 0.96, hs, zF - 0.5),
    ];
    for (let i = 0; i < 6; i++) {
      soilPos[i * 3] = sPts[i][0];
      soilPos[i * 3 + 1] = sPts[i][1];
      soilPos[i * 3 + 2] = sPts[i][2];
    }
    soilGeo.attributes.position.needsUpdate = true;
    soilGeo.computeVertexNormals();

    const timeSec = state.timeSec || 0;
    const reduced = !!state.reducedMotion;
    const openSin = Math.sin(theta * 0.5);
    const velImpulse = state.angularVel || 0;

    for (const node of beeNodes) {
      const b = node.spec;
      if (!reduced) {
        node.swayVel += (-26 * node.sway - 3.6 * node.swayVel + velImpulse * 1.6) * (state.dt || 0.016);
        node.sway = Math.max(-1.4, Math.min(1.4, node.sway + node.swayVel * (state.dt || 0.016)));
      } else {
        node.sway = 0;
      }
      const idleWave = reduced ? 0 : Math.sin(timeSec * b.freq + b.phase) * 0.35;
      const lateralMm = (node.sway * 5.0 + idleWave * b.swayXMm) * openSin * openSin;
      const uDir = b.side === 'left' ? uL : uR;

      const root = [
        uDir[0] * b.baseS + v[0] * 14,
        uDir[1] * b.baseS + v[1] * 14,
        b.apexZMm + uDir[2] * b.baseS + v[2] * 14,
      ];
      const tip = [
        root[0] + v[0] * b.wireHeightMm + lateralMm,
        root[1] + v[1] * b.wireHeightMm + Math.sin(timeSec * b.freq * 1.4 + b.phase) * (reduced ? 0 : 1.2 * openSin),
        root[2] + v[2] * b.wireHeightMm + 3.0 * openSin,
      ];

      for (let i = 0; i <= wireSegs; i++) {
        const f = i / wireSegs;
        const bend = Math.sin(f * Math.PI) * (b.side === 'left' ? -3.2 : 3.2) * openSin;
        const wx = root[0] + (tip[0] - root[0]) * f + bend;
        const wy = root[1] + (tip[1] - root[1]) * f;
        const wz = root[2] + (tip[2] - root[2]) * f + Math.sin(f * Math.PI) * 1.5 * openSin;
        node.wPos[i * 3]     = wx * S;
        node.wPos[i * 3 + 1] = wy * S + y0;
        node.wPos[i * 3 + 2] = wz * S;
      }
      node.wGeo.attributes.position.needsUpdate = true;

      node.bMesh.position.set(tip[0] * S, tip[1] * S + y0, tip[2] * S);
      node.bMesh.rotation.set(0, 0, (lateralMm * 0.025) * openSin);
      node.bMesh.scale.setScalar(Math.max(0.01, Math.min(1, openSin * 1.35)));
    }
  }

  return { group, spec: SPREAD_2_SPEC, skyTex: assets.springSky, update };
}

// ============================================================================
// SPREAD 3 — SUMMER (Hilltop steeple + sliding wave layers + pull tab + Noun in chair)
// ============================================================================
export function buildSpread3Summer(assets, cutouts, shared) {
  const group = new THREE.Group();

  const horizonBack = new THREE.CanvasTexture(document.createElement('canvas'));
  {
    const c = horizonBack.image; c.width = 16; c.height = 16;
    const x = c.getContext('2d'); x.fillStyle = '#efe6d5'; x.fillRect(0, 0, 16, 16);
    horizonBack.colorSpace = THREE.SRGBColorSpace;
  }
  const horizon = createVFoldCutout(group, SPREAD_3_SPEC.horizon, assets.summerHorizon, horizonBack, null, shared, { colsHalf: 6, rows: 3, stackOrder: 3, noRim: true });

  const waveFar = createVFoldCutout(group, SPREAD_3_SPEC.waveFar, assets.summerWave1, makePaperBackTexture(assets.summerWave1.image), null, shared, { colsHalf: 6, rows: 3, stackOrder: 2, noRim: true });
  const waveNear = createVFoldCutout(group, SPREAD_3_SPEC.waveNear, assets.summerWave2, makePaperBackTexture(assets.summerWave2.image), null, shared, { colsHalf: 6, rows: 3, stackOrder: 1, noRim: true });

  const chair = createSingleWingCard(group, SPREAD_3_SPEC.chair, assets.summerChair, makePaperBackTexture(assets.summerChair.image), { stackOrder: 0, tabColor: '#efe4cf' });
  const { frontTex: nounFront, backTex: nounBack } = createOfficeNounTextures(SPREAD_3_SPEC.noun.day);
  const summerNoun = createSingleWingCard(group, SPREAD_3_SPEC.noun, nounFront, nounBack, { stackOrder: 0, noHeel: true });

  // Interactive cream cotton-paper pull tab sitting cleanly in the lower-right foreground sand
  const ptSpec = SPREAD_3_SPEC.pullTab;
  const tabCanvas = document.createElement('canvas');
  tabCanvas.width = 256;
  tabCanvas.height = 112;
  const tctx = tabCanvas.getContext('2d');
  tctx.fillStyle = '#f5ecd9';
  tctx.fillRect(0, 0, 256, 112);
  tctx.strokeStyle = '#bfa989';
  tctx.lineWidth = 4;
  tctx.strokeRect(4, 4, 248, 104);
  tctx.fillStyle = '#24364e';
  tctx.font = 'italic 400 42px "Libre Caslon Text", Georgia, serif';
  tctx.textAlign = 'center';
  tctx.textBaseline = 'middle';
  tctx.fillText('pull →', 132, 58);
  const tabTex = new THREE.CanvasTexture(tabCanvas);
  tabTex.colorSpace = THREE.SRGBColorSpace;

  const pullTabMesh = new THREE.Mesh(
    new THREE.BoxGeometry(ptSpec.widthMm * S, CARD_T * 1.45, ptSpec.heightMm * S),
    [shared.whiteEdgeMat, shared.whiteEdgeMat, new THREE.MeshStandardMaterial({ map: tabTex, roughness: 0.9 }), shared.whiteEdgeMat, shared.whiteEdgeMat, shared.whiteEdgeMat]
  );
  pullTabMesh.castShadow = true;
  pullTabMesh.receiveShadow = true;
  pullTabMesh.userData.interactive = 'pullTab';
  group.add(pullTabMesh);

  // Subtle cut paper slot crease on the sandy beach
  const slotMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9 * S, (ptSpec.heightMm + 1.4) * S),
    new THREE.MeshBasicMaterial({ color: '#9c8669' })
  );
  slotMesh.rotation.x = -Math.PI / 2;
  slotMesh.position.set((ptSpec.baseXMm - ptSpec.widthMm * 0.52) * S, 0.0019, ptSpec.zMm * S);
  group.add(slotMesh);

  function update(theta, state = {}) {
    const tide = Math.max(0, Math.min(1, state.tide ?? 0.2));
    const openSin = Math.sin(theta * 0.5);
    const activeTide = tide * openSin * openSin;

    horizon.update(theta);
    waveFar.update(theta, {
      slideZMm: activeTide * SPREAD_3_SPEC.waveFar.slideForwardMm,
      slideXMm: activeTide * SPREAD_3_SPEC.waveFar.slideSideMm,
    });
    waveNear.update(theta, {
      slideZMm: activeTide * SPREAD_3_SPEC.waveNear.slideForwardMm,
      slideXMm: activeTide * SPREAD_3_SPEC.waveNear.slideSideMm,
    });
    chair.update(theta);
    summerNoun.update(theta);

    const slideX = tide * ptSpec.travelMm * openSin;
    pullTabMesh.position.set((ptSpec.baseXMm + slideX) * S, 0.0025, ptSpec.zMm * S);
    pullTabMesh.visible = openSin > 0.14;
    slotMesh.visible = openSin > 0.14;
  }

  return { group, spec: SPREAD_3_SPEC, skyTex: assets.summerSky, interactiveMeshes: [pullTabMesh], update };
}

// ============================================================================
// SPREAD 4 — FALL (Turning paper volvelle wheel: green->gold trees + real 2027 moons)
// ============================================================================
export function buildSpread4Fall(assets, cutouts, shared) {
  const group = new THREE.Group();

  const gImg = assets.fallTreesGreen.image;
  const aImg = assets.fallTrees.image;
  const groveCanvas = document.createElement('canvas');
  groveCanvas.width = aImg.naturalWidth || aImg.width;
  groveCanvas.height = aImg.naturalHeight || aImg.height;
  const gctx = groveCanvas.getContext('2d');
  const groveTex = new THREE.CanvasTexture(groveCanvas);
  groveTex.colorSpace = THREE.SRGBColorSpace;
  groveTex.anisotropy = 4;

  let lastDrawnGold = -1;
  function redrawGrove(goldT) {
    const q = Math.round(goldT * 40) / 40;
    if (q === lastDrawnGold) return;
    lastDrawnGold = q;
    gctx.clearRect(0, 0, groveCanvas.width, groveCanvas.height);
    gctx.globalAlpha = 1;
    gctx.drawImage(gImg, 0, 0);
    if (q > 0.001) {
      gctx.globalAlpha = q;
      gctx.drawImage(aImg, 0, 0);
      gctx.globalAlpha = 1;
    }
    groveTex.needsUpdate = true;
  }
  redrawGrove(0.5);

  const trees = createVFoldCutout(group, SPREAD_4_SPEC.trees, groveTex, makePaperBackTexture(aImg), cutouts['fall-trees']?.contour, shared, { colsHalf: 6, rows: 4, stackOrder: 1 });

  // Painted circular paper volvelle wheel with smooth gouache green -> gold sweep & cream scalloped rim
  const wheelCanvas = document.createElement('canvas');
  wheelCanvas.width = 512;
  wheelCanvas.height = 512;
  const wctx = wheelCanvas.getContext('2d');
  const wheelTex = new THREE.CanvasTexture(wheelCanvas);
  wheelTex.colorSpace = THREE.SRGBColorSpace;
  wheelTex.anisotropy = 4;

  let lastWheelQ = -1;
  function redrawWheel(turn01, goldT) {
    const q = Math.round(turn01 * 120) / 120;
    if (q === lastWheelQ) return;
    lastWheelQ = q;
    const cx = 256, cy = 256, r = 256;
    wctx.fillStyle = '#e6d8be';
    wctx.fillRect(0, 0, 512, 512);

    // Smooth seasonal gouache disc: synchronized so the upper-left quadrant (directly behind the tree canopies)
    // is ALWAYS lush green at goldT=0 and warm burnished gold/amber at goldT=1!
    wctx.save();
    wctx.translate(cx, cy);
    // Interpolated gouache base wash matching current season + subtle rotating spokes
    const rCol = Math.round(82 + (208 - 82) * goldT);
    const gCol = Math.round(126 + (136 - 126) * goldT);
    const bCol = Math.round(84 + (48 - 84) * goldT);
    const grad = wctx.createRadialGradient(0, 0, 18, 0, 0, r);
    grad.addColorStop(0, `rgb(${Math.max(0, rCol - 18)}, ${Math.max(0, gCol - 12)}, ${Math.max(0, bCol - 10)})`);
    grad.addColorStop(0.75, `rgb(${rCol}, ${gCol}, ${bCol})`);
    grad.addColorStop(0.90, '#efe4ce');
    grad.addColorStop(1, '#e6d8be');
    wctx.fillStyle = grad;
    wctx.beginPath();
    wctx.arc(0, 0, r, 0, Math.PI * 2);
    wctx.fill();

    // Subtle rotating seasonal wheel spokes & cream thumb-notches (NO harsh black outline!)
    wctx.rotate(-turn01 * Math.PI * 2);
    wctx.strokeStyle = 'rgba(246, 238, 220, 0.32)';
    wctx.lineWidth = 2.5;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      wctx.beginPath();
      wctx.moveTo(Math.cos(a) * 32, Math.sin(a) * 32);
      wctx.lineTo(Math.cos(a) * (r - 26), Math.sin(a) * (r - 26));
      wctx.stroke();
    }
    // Delicate warm sepia edge ticks along the cream outer rim
    wctx.strokeStyle = '#9a8462';
    wctx.lineWidth = 3;
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI * 2) / 36;
      wctx.beginPath();
      wctx.moveTo(Math.cos(a) * (r - 22), Math.sin(a) * (r - 22));
      wctx.lineTo(Math.cos(a) * (r - 6), Math.sin(a) * (r - 6));
      wctx.stroke();
    }
    wctx.strokeStyle = '#bda680';
    wctx.lineWidth = 3;
    wctx.beginPath();
    wctx.arc(0, 0, r - 3, 0, Math.PI * 2);
    wctx.stroke();
    wctx.restore();
    wheelTex.needsUpdate = true;
  }
  redrawWheel(0.78, 0.85);

  // Real astronomical 2027 Moon Phase aperture card centered cleanly behind the circular window
  const moonCanvas = document.createElement('canvas');
  moonCanvas.width = 256;
  moonCanvas.height = 256;
  const mctx = moonCanvas.getContext('2d');
  const moonTex = new THREE.CanvasTexture(moonCanvas);
  moonTex.colorSpace = THREE.SRGBColorSpace;

  let lastMoonPhaseQ = -1;
  function redrawMoon(turn01) {
    const info = moonPhaseFor2027(turn01);
    const q = Math.round(info.phase * 120);
    if (q === lastMoonPhaseQ) return info;
    lastMoonPhaseQ = q;

    const cx = 128, cy = 128, mr = 80;
    mctx.fillStyle = '#203048';
    mctx.fillRect(0, 0, 256, 256);

    // Subtle dark-side earthshine disc
    mctx.fillStyle = '#2d3f5b';
    mctx.beginPath(); mctx.arc(cx, cy, mr, 0, Math.PI * 2); mctx.fill();

    const ph = info.phase;
    const cosP = Math.cos(ph * Math.PI * 2);
    mctx.save();
    mctx.beginPath(); mctx.arc(cx, cy, mr, 0, Math.PI * 2); mctx.clip();
    mctx.fillStyle = '#f6ecd2';
    if (ph < 0.5) {
      mctx.beginPath();
      mctx.arc(cx, cy, mr, -Math.PI / 2, Math.PI / 2, false);
      mctx.ellipse(cx, cy, Math.abs(cosP) * mr, mr, 0, Math.PI / 2, -Math.PI / 2, cosP > 0);
      mctx.closePath();
      mctx.fill();
    } else {
      mctx.beginPath();
      mctx.arc(cx, cy, mr, Math.PI / 2, -Math.PI / 2, false);
      mctx.ellipse(cx, cy, Math.abs(cosP) * mr, mr, 0, -Math.PI / 2, Math.PI / 2, cosP > 0);
      mctx.closePath();
      mctx.fill();
    }
    mctx.fillStyle = 'rgba(155, 146, 128, 0.22)';
    mctx.beginPath(); mctx.arc(cx - 20, cy - 12, 22, 0, Math.PI * 2); mctx.fill();
    mctx.beginPath(); mctx.arc(cx + 18, cy + 14, 17, 0, Math.PI * 2); mctx.fill();
    mctx.restore();

    moonTex.needsUpdate = true;
    return info;
  }
  redrawMoon(0.78);

  const wSpec = SPREAD_4_SPEC.wheel;
  const wheelMesh = new THREE.Mesh(
    new THREE.CircleGeometry(wSpec.radiusMm * S, 64),
    new THREE.MeshStandardMaterial({ map: wheelTex, roughness: 0.9, side: THREE.DoubleSide })
  );
  group.add(wheelMesh);

  // Hit-test only the exposed right crescent of the wheel (not the hidden half behind the trees)
  // so horizontal page-turn swipes over the trees turn smoothly to Midnight!
  const wheelHitMesh = new THREE.Mesh(
    new THREE.RingGeometry(wSpec.radiusMm * 0.42 * S, (wSpec.radiusMm + 3.5) * S, 24, 1, -Math.PI * 0.44, Math.PI * 0.88),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  wheelHitMesh.userData.interactive = 'fallWheel';
  group.add(wheelHitMesh);

  const bradMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.8 * S, 1.8 * S, 1.2 * S, 16),
    new THREE.MeshStandardMaterial({ color: '#c49a45', roughness: 0.35, metalness: 0.65 })
  );
  group.add(bradMesh);

  const moonMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(10.0 * S, 10.0 * S),
    new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.88, side: THREE.DoubleSide })
  );
  group.add(moonMesh);

  // Phone-visible cream paper slip on the right foreground path displaying 2027 date, moon phase, and turn cue
  const dateCanvas = document.createElement('canvas');
  dateCanvas.width = 448;
  dateCanvas.height = 104;
  const dctx = dateCanvas.getContext('2d');
  const dateTex = new THREE.CanvasTexture(dateCanvas);
  dateTex.colorSpace = THREE.SRGBColorSpace;
  let lastDateStr = '';
  function redrawDateSlip(info) {
    const label = `${info.dateLabel}. ${info.name} ↻`;
    if (label === lastDateStr) return;
    lastDateStr = label;
    dctx.fillStyle = '#f5ecd9';
    dctx.fillRect(0, 0, 448, 104);
    dctx.strokeStyle = '#c4b192';
    dctx.lineWidth = 4;
    dctx.strokeRect(4, 4, 440, 96);
    dctx.fillStyle = '#26201b';
    dctx.font = '400 28px "Libre Caslon Text", Georgia, serif';
    dctx.textAlign = 'center';
    dctx.textBaseline = 'middle';
    dctx.fillText(label, 224, 54);
    dateTex.needsUpdate = true;
  }
  const dateSlipMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(42 * S, 9.8 * S),
    new THREE.MeshStandardMaterial({ map: dateTex, roughness: 0.92 })
  );
  dateSlipMesh.rotation.x = -Math.PI / 2;
  dateSlipMesh.position.set(27 * S, 0.0024, 49 * S);
  dateSlipMesh.userData.interactive = 'fallWheel';
  group.add(dateSlipMesh);

  const m4 = new THREE.Matrix4();
  const xV = new THREE.Vector3(), yV = new THREE.Vector3(), zV = new THREE.Vector3();

  function update(theta, state = {}) {
    const turn01 = Math.max(0, Math.min(1, state.wheelTurn ?? 0.78));
    const goldT = Math.max(0, Math.min(1, (turn01 - 0.15) / 0.70));
    redrawGrove(goldT);
    redrawWheel(turn01, goldT);
    const moonInfo = redrawMoon(turn01);
    redrawDateSlip(moonInfo);

    trees.update(theta);

    const { uR, v, nR } = solveVFold(theta, SPREAD_4_SPEC.trees.glueAngleDeg);
    xV.set(uR[0], uR[1], uR[2]);
    yV.set(v[0], v[1], v[2]);
    zV.set(nR[0], nR[1], nR[2]);
    m4.makeBasis(xV, yV, zV);
    const q = new THREE.Quaternion().setFromRotationMatrix(m4);

    const az = SPREAD_4_SPEC.trees.apexZMm;
    const backOff = -2.2 * S;
    const wcX = (uR[0] * wSpec.centerSMm + v[0] * wSpec.centerHMm) * S + nR[0] * backOff;
    const wcY = (uR[1] * wSpec.centerSMm + v[1] * wSpec.centerHMm) * S + nR[1] * backOff + 0.002;
    const wcZ = (az + uR[2] * wSpec.centerSMm + v[2] * wSpec.centerHMm) * S + nR[2] * backOff;
    wheelMesh.position.set(wcX, wcY, wcZ);
    wheelMesh.quaternion.copy(q);
    wheelHitMesh.position.set(wcX, wcY, wcZ);
    wheelHitMesh.quaternion.copy(q);

    bradMesh.position.set(wcX + nR[0] * 3.0 * S, wcY + nR[1] * 3.0 * S, wcZ + nR[2] * 3.0 * S);
    bradMesh.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)));

    // Position real 2027 Moon Phase aperture tightly behind the circular upper-right cutout window (minimal parallax!)
    const [mu, mv] = wSpec.moonWindowUV;
    const mPt = evalVFoldPoint(theta, SPREAD_4_SPEC.trees, mu, mv);
    const mBack = -0.42 * S;
    moonMesh.position.set(mPt[0] * S + nR[0] * mBack, mPt[1] * S + nR[1] * mBack + 0.002, mPt[2] * S + nR[2] * mBack);
    moonMesh.quaternion.copy(q);

    const openSin = Math.sin(theta * 0.5);
    dateSlipMesh.visible = openSin > 0.25;
  }

  return { group, spec: SPREAD_4_SPEC, skyTex: assets.fallSky, interactiveMeshes: [wheelHitMesh, dateSlipMesh], update };
}

// ============================================================================
// SPREAD 5 — MIDNIGHT (2027: Town + Hills + 2027 Crest + 6-Pleat Fireworks + Standing Noun)
// ============================================================================
function createPleatedFireworksFan(parentGroup, spec, frontTex, backTex, shared) {
  const group = new THREE.Group();
  const panels = spec.pleatsPerSide * 2;
  const arcSegsPerPanel = 6;
  const radSegs = 4;
  const R = spec.radiusMm * S;
  const rInner = spec.innerRadiusMm * S;
  const az = spec.apexZMm * S;
  const halfT = CARD_T * 0.52;

  function buildPleatedSide(isBack) {
    const triCount = panels * arcSegsPerPanel * radSegs * 2;
    const pos = new Float32Array(triCount * 3 * 3);
    const uv = new Float32Array(triCount * 3 * 2);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const mat = new THREE.MeshStandardMaterial({
      map: isBack ? backTex : frontTex,
      roughness: 0.88,
      metalness: 0.0,
      alphaTest: 0.45,
      side: THREE.FrontSide,
      bumpMap: shared.paperBump,
      bumpScale: 0.0018,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = !isBack;
    mesh.receiveShadow = true;
    if (!isBack) {
      mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking,
        map: frontTex,
        alphaTest: 0.45,
      });
    }
    return { mesh, geo, pos, uv };
  }

  const front = buildPleatedSide(false);
  const back = buildPleatedSide(true);
  group.add(front.mesh, back.mesh);

  const rimSegs = panels * arcSegsPerPanel;
  const rimPos = new Float32Array((rimSegs + 1) * 2 * 3);
  const rimIdx = [];
  for (let i = 0; i < rimSegs; i++) {
    const a = i * 2, b = i * 2 + 1, c = (i + 1) * 2, d = (i + 1) * 2 + 1;
    rimIdx.push(a, b, c, c, b, d);
  }
  const rimGeo = new THREE.BufferGeometry();
  rimGeo.setAttribute('position', new THREE.BufferAttribute(rimPos, 3));
  rimGeo.setIndex(rimIdx);
  group.add(new THREE.Mesh(rimGeo, shared.whiteEdgeMat));
  parentGroup.add(group);

  function fanUV(phi, rNorm) {
    const u = 0.5 - 0.5 * rNorm * Math.cos(phi);
    const v = rNorm * Math.sin(phi);
    return [Math.max(0.002, Math.min(0.998, u)), Math.max(0.002, Math.min(0.998, v))];
  }

  function update(theta) {
    const { rays } = solvePleatedFan(theta, spec.glueAngleDeg, spec.pleatAngleDeg, spec.zigSign);
    const closedStackY = 3 * CARD_T * 1.15 * Math.pow(Math.cos(theta * 0.5), 2) + 0.0018;

    const fillSide = (side, offsetSign) => {
      const isBack = offsetSign < 0;
      const { pos, uv } = side;
      let ptr = 0, uvPtr = 0;
      for (let p = 0; p < panels; p++) {
        const rayA = rays[p], rayB = rays[p + 1];
        const dotAB = Math.max(-1, Math.min(1, rayA[0]*rayB[0] + rayA[1]*rayB[1] + rayA[2]*rayB[2]));
        const wAng = Math.acos(dotAB);
        const orthoB = vNorm(vSub(rayB, vScale(rayA, dotAB)));
        const nPanel = vNorm(vCross(rayB, rayA));
        const off = vScale(nPanel, halfT * offsetSign);
        const phiStart = (p / panels) * Math.PI;
        const phiEnd = ((p + 1) / panels) * Math.PI;

        const ptAt = (aFrac, rFrac) => {
          const ang = aFrac * wAng;
          const dir = vAdd(vScale(rayA, Math.cos(ang)), vScale(orthoB, Math.sin(ang)));
          const rad = rInner + rFrac * (R - rInner);
          return [dir[0] * rad + off[0], dir[1] * rad + off[1] + closedStackY, az + dir[2] * rad + off[2]];
        };

        for (let ai = 0; ai < arcSegsPerPanel; ai++) {
          const a0 = ai / arcSegsPerPanel, a1 = (ai + 1) / arcSegsPerPanel;
          const ph0 = phiStart + a0 * (phiEnd - phiStart), ph1 = phiStart + a1 * (phiEnd - phiStart);
          for (let ri = 0; ri < radSegs; ri++) {
            const r0 = ri / radSegs, r1 = (ri + 1) / radSegs;
            const p00 = ptAt(a0, r0), p10 = ptAt(a1, r0), p01 = ptAt(a0, r1), p11 = ptAt(a1, r1);
            const uv00 = fanUV(ph0, r0), uv10 = fanUV(ph1, r0), uv01 = fanUV(ph0, r1), uv11 = fanUV(ph1, r1);
            const emit = (pt, uvv) => { pos[ptr++] = pt[0]; pos[ptr++] = pt[1]; pos[ptr++] = pt[2]; uv[uvPtr++] = uvv[0]; uv[uvPtr++] = uvv[1]; };
            if (!isBack) {
              emit(p00, uv00); emit(p10, uv10); emit(p01, uv01);
              emit(p10, uv10); emit(p11, uv11); emit(p01, uv01);
            } else {
              emit(p00, uv00); emit(p01, uv01); emit(p10, uv10);
              emit(p10, uv10); emit(p01, uv01); emit(p11, uv11);
            }
          }
        }
      }
      side.geo.attributes.position.needsUpdate = true;
      side.geo.attributes.uv.needsUpdate = true;
      side.geo.computeVertexNormals();
    };

    fillSide(front, +1);
    fillSide(back, -1);

    let rIdx = 0;
    const rimRadius = R * 0.952;
    for (let p = 0; p < panels; p++) {
      const rayA = rays[p], rayB = rays[p + 1];
      const dotAB = Math.max(-1, Math.min(1, rayA[0]*rayB[0] + rayA[1]*rayB[1] + rayA[2]*rayB[2]));
      const wAng = Math.acos(dotAB);
      const orthoB = vNorm(vSub(rayB, vScale(rayA, dotAB)));
      const nPanel = vNorm(vCross(rayB, rayA));
      const steps = p === panels - 1 ? arcSegsPerPanel + 1 : arcSegsPerPanel;
      for (let ai = 0; ai < steps; ai++) {
        const aFrac = ai / arcSegsPerPanel;
        const ang = aFrac * wAng;
        const dir = vAdd(vScale(rayA, Math.cos(ang)), vScale(orthoB, Math.sin(ang)));
        const globalT = (p + aFrac) / panels;
        const scallop = 0.945 + 0.035 * Math.abs(Math.sin(globalT * Math.PI * 15));
        const rad = rimRadius * scallop;
        const cx = dir[0] * rad, cy = dir[1] * rad + closedStackY, cz = az + dir[2] * rad;
        rimPos[rIdx++] = cx + nPanel[0] * halfT; rimPos[rIdx++] = cy + nPanel[1] * halfT; rimPos[rIdx++] = cz + nPanel[2] * halfT;
        rimPos[rIdx++] = cx - nPanel[0] * halfT; rimPos[rIdx++] = cy - nPanel[1] * halfT; rimPos[rIdx++] = cz - nPanel[2] * halfT;
      }
    }
    rimGeo.attributes.position.needsUpdate = true;
    rimGeo.computeVertexNormals();
  }

  return { group, update };
}

export function buildSpread5Midnight(assets, cutouts, shared) {
  const group = new THREE.Group();
  const { frontTex: nounFront, backTex: nounBack } = createOfficeNounTextures(SPREAD_5_SPEC.noun.day);
  const noun = createSingleWingCard(group, SPREAD_5_SPEC.noun, nounFront, nounBack, { stackOrder: 0, tabColor: '#f5efe3' });
  const town = createVFoldCutout(group, SPREAD_5_SPEC.town, assets.midnightTown, makePaperBackTexture(assets.midnightTown.image), cutouts['midnight-town']?.contour, shared, { colsHalf: 7, rows: 4, stackOrder: 0 });
  const hills = createVFoldCutout(group, SPREAD_5_SPEC.hills, assets.midnightHills, makePaperBackTexture(assets.midnightHills.image), cutouts['midnight-hills']?.contour, shared, { colsHalf: 7, rows: 4, stackOrder: 1 });
  const crest = createVFoldCutout(group, SPREAD_5_SPEC.crest, assets.crest2027, makePaperBackTexture(assets.crest2027.image), cutouts['crest-2027']?.contour, shared, { colsHalf: 5, rows: 4, stackOrder: 2 });
  const fireworks = createPleatedFireworksFan(group, SPREAD_5_SPEC.fireworks, assets.midnightFireworks, makePaperBackTexture(assets.midnightFireworks.image), shared);

  function update(theta) {
    noun.update(theta);
    town.update(theta);
    hills.update(theta);
    crest.update(theta);
    fireworks.update(theta);
  }

  return { group, spec: SPREAD_5_SPEC, skyTex: assets.midnightSky, update };
}
