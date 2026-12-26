/**
 * A pop-up book of one year — 3D paper-engineering engine (Spread 5: Midnight 2027).
 *
 * Every fold is driven strictly by the closed-form rigid-paper kinematics in ./geometry.js:
 *   - Symmetric 180-degree V-folds (psi = 90 deg) for Midnight Town, Midnight Hills, and 2027 Crest
 *   - Exact 6-panel spherical origami accordion fan (3 x 33 deg pleats per side) for Midnight Fireworks
 *   - Thick laminated cardstock (painted gouache front + rag paper back + crisp white cut-paper rim)
 *   - Dynamic alpha-tested cast shadows between layers and onto the painted snow spread
 *   - Real cloth-bound hardcover boards, stacked page edges, and flexible book spine
 */
import * as THREE from 'three';
import {
  BOOK,
  SPREAD_5_SPEC,
  DEG,
  solveVFold,
  solvePleatedFan,
  evalVFoldPoint,
  vAdd,
  vSub,
  vScale,
  vCross,
  vNorm,
} from './geometry.js';
import { PaperAudio } from './audio.js';

const S = BOOK.mmToWorld; // 1 mm -> 0.01 world units
const PAGE_W = BOOK.pageWidthMm * S;
const PAGE_H = BOOK.pageHeightMm * S;
const COVER_OVER = BOOK.coverOverhangMm * S;
const COVER_T = BOOK.coverThicknessMm * S;
const LEAF_T = BOOK.leafThicknessMm * S;
const CARD_T = BOOK.cardThicknessMm * S;

const params = new URLSearchParams(window.location.search);
const isFilm = params.get('film') === '1';
const forceNoWebGL = params.get('nowebgl') === '1';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = reducedMotionQuery.matches || params.get('reduced') === '1';
reducedMotionQuery.addEventListener?.('change', (e) => { reducedMotion = e.matches; });

if (isFilm) {
  document.body.classList.add('is-film');
}

const canvas = document.getElementById('stage');
const fallbackEl = document.getElementById('fallback');
const subtitleEl = document.getElementById('subtitle');
const foldSlider = document.getElementById('foldSlider');
const angleReadout = document.getElementById('angleReadout');
const btnClose = document.getElementById('btnClose');
const btnOpen = document.getElementById('btnOpen');
const soundToggle = document.getElementById('soundToggle');

function showFallback() {
  canvas.style.display = 'none';
  document.querySelector('.masthead').style.display = 'none';
  document.querySelector('.colophon').style.display = 'none';
  btnClose.style.display = 'none';
  btnOpen.style.display = 'none';
  fallbackEl.classList.add('is-visible');
}

function createRenderer() {
  if (forceNoWebGL) return null;
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: isFilm || params.has('angle'),
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    return renderer;
  } catch {
    return null;
  }
}

const renderer = createRenderer();
if (!renderer) {
  showFallback();
  throw new Error('WebGL unavailable; displaying still fallback.');
}

// --- Procedural cold-press cotton rag paper grain bump & back texture ---
function createPaperGrainTexture(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  // Deterministic PRNG for warm cotton-paper tooth
  let seed = 20271231;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < size * size; i++) {
    const n = 128 + (rand() - 0.5) * 68;
    const v = Math.max(0, Math.min(255, Math.round(n)));
    d[i * 4] = v;
    d[i * 4 + 1] = v;
    d[i * 4 + 2] = v;
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // Subtle cross-laid cotton fibers
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1;
  for (let k = 0; k < 70; k++) {
    ctx.beginPath();
    const x = rand() * size;
    const y = rand() * size;
    const a = rand() * Math.PI * 2;
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/** Paint a subtle cloth hardcover texture with blind-debossed gold title for the closed front cover */
function createCoverTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Deep muted twilight-spruce bookcloth
  ctx.fillStyle = '#2d3b47';
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle woven linen crosshatch
  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < c.height; y += 3) {
    ctx.fillStyle = `rgba(255,250,240,${(0.015 + rand() * 0.025).toFixed(3)})`;
    ctx.fillRect(0, y, c.width, 1);
  }
  for (let x = 0; x < c.width; x += 3) {
    ctx.fillStyle = `rgba(18,24,30,${(0.02 + rand() * 0.03).toFixed(3)})`;
    ctx.fillRect(x, 0, 1, c.height);
  }

  // Spine hinge groove along the left side of the front cover
  const groove = ctx.createLinearGradient(0, 0, 56, 0);
  groove.addColorStop(0, 'rgba(10,14,18,0.42)');
  groove.addColorStop(0.55, 'rgba(10,14,18,0.06)');
  groove.addColorStop(0.7, 'rgba(255,248,234,0.08)');
  groove.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = groove;
  ctx.fillRect(0, 0, 56, c.height);

  // Fine-press blind-debossed border frame
  ctx.strokeStyle = 'rgba(222, 193, 134, 0.52)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(72, 74, c.width - 122, c.height - 148);
  ctx.strokeStyle = 'rgba(222, 193, 134, 0.26)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(84, 86, c.width - 146, c.height - 172);

  // Cream tipped-in paper title plate in upper center
  const px = 158, py = 246, pw = 480, ph = 248;
  ctx.fillStyle = 'rgba(14,18,22,0.28)';
  ctx.fillRect(px + 3, py + 4, pw, ph);
  ctx.fillStyle = '#f3ead9';
  ctx.fillRect(px, py, pw, ph);
  ctx.strokeStyle = '#c9a66b';
  ctx.lineWidth = 2;
  ctx.strokeRect(px + 12, py + 12, pw - 24, ph - 24);

  // Literary serif lettering on the tipped-in cotton label
  ctx.fillStyle = '#233142';
  ctx.textAlign = 'center';
  ctx.font = '400 42px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('A pop-up book', px + pw / 2, py + 106);
  ctx.font = 'italic 400 38px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('of one year', px + pw / 2, py + 158);

  // Small gilded ornament rule & year
  ctx.fillStyle = '#b47d34';
  ctx.fillRect(px + pw / 2 - 44, py + 186, 88, 1.8);
  ctx.fillStyle = '#233142';
  ctx.font = '400 28px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('2027', px + pw / 2, py + 224);

  // Quiet small star mark lower down in muted gold foil
  ctx.save();
  ctx.translate(px + pw / 2, 720);
  ctx.strokeStyle = 'rgba(224, 192, 130, 0.72)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 34 : 18;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Paint a subtle lined-edge stacked page block texture for the fore-edge of the book */
function createPageEdgeTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2eadb';
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 5) {
    ctx.fillStyle = y % 10 === 0 ? 'rgba(95,78,56,0.16)' : 'rgba(95,78,56,0.08)';
    ctx.fillRect(0, y, 64, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Slice a double-page spread painting into crisp left and right page textures with soft spine fold shading */
function makeSpreadPageTextures(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const half = Math.floor(w / 2);

  function buildHalf(isRight) {
    const c = document.createElement('canvas');
    c.width = half;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, isRight ? half : 0, 0, half, h, 0, 0, half, h);

    // Subtle natural gutter crease darkening right next to the spine
    const grad = isRight
      ? ctx.createLinearGradient(0, 0, half * 0.14, 0)
      : ctx.createLinearGradient(half, 0, half * 0.86, 0);
    grad.addColorStop(0, 'rgba(18, 22, 32, 0.34)');
    grad.addColorStop(0.38, 'rgba(18, 22, 32, 0.11)');
    grad.addColorStop(1, 'rgba(18, 22, 32, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, half, h);

    // Subtle warm cream cut-paper perimeter micro-vignette
    ctx.strokeStyle = 'rgba(248, 241, 228, 0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, half - 4, h - 4);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  return { left: buildHalf(false), right: buildHalf(true) };
}

/** Create a matching warm cotton-paper backing texture (keeps exact alpha silhouette of the front cutout) */
function makePaperBackTexture(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const c = document.createElement('canvas');
  c.width = Math.min(512, w);
  c.height = Math.max(16, Math.round((h * c.width) / w));
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, c.width, c.height);
  // Keep alpha, replace RGB with warm unbleached cotton cardstock + slight faint pigment shadow
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#efe6d5';
  ctx.fillRect(0, 0, c.width, c.height);
  // Subtle laid-paper warmth gradient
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

// --- Scene & Quiet Daylight / Candlelight Studio Lighting ---
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e3dacb');
scene.fog = new THREE.Fog('#e3dacb', 3.6, 8.6);

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.05, 30);

const hemiLight = new THREE.HemisphereLight('#fff8eb', '#8897a6', 0.96);
scene.add(hemiLight);

// Soft warm window light from upper-left casting layered paper shadows across the spread
const keyLight = new THREE.DirectionalLight('#fff2dc', 1.48);
keyLight.position.set(-1.55, 2.75, 1.55);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 0.6;
keyLight.shadow.camera.far = 7.5;
const sd = 1.45;
keyLight.shadow.camera.left = -sd;
keyLight.shadow.camera.right = sd;
keyLight.shadow.camera.top = sd;
keyLight.shadow.camera.bottom = -sd;
keyLight.shadow.bias = -0.00045;
keyLight.shadow.normalBias = 0.006;
keyLight.shadow.radius = 2.6;
scene.add(keyLight);

// Subtle cool midnight-sky fill from back-right so white cut edges & pleated folds catch rim light
const rimLight = new THREE.DirectionalLight('#c8daf0', 0.62);
rimLight.position.set(1.6, 1.4, -1.6);
scene.add(rimLight);

// Tiny gentle warm candlelight bounce right in front of the midnight cottages (strictly 0 when closed)
const hearthLight = new THREE.PointLight('#ffbe66', 0, 1.15, 2.0);
hearthLight.position.set(0, 0.16, 0.34);
scene.add(hearthLight);

const paperBump = createPaperGrainTexture(256);

// --- Tactile Bookbinder's Woven Linen Desk Surface ---
const tableGeo = new THREE.PlaneGeometry(24, 24);
const tableMat = new THREE.MeshStandardMaterial({
  color: '#efe7d9',
  roughness: 0.95,
  metalness: 0.0,
});
const tableMesh = new THREE.Mesh(tableGeo, tableMat);
tableMesh.rotation.x = -Math.PI / 2;
tableMesh.position.y = -COVER_T - LEAF_T * 2.5 - 0.003;
tableMesh.receiveShadow = true;
scene.add(tableMesh);

// --- Book Root Assembly ---
const bookGroup = new THREE.Group();
scene.add(bookGroup);

// Right resting cover & page stack (stays flat on the table along +X)
const rightAssembly = new THREE.Group();
bookGroup.add(rightAssembly);

// Left hinged cover & page (rotates around spine Z-axis by angle theta in [0, PI])
const leftHinge = new THREE.Group();
bookGroup.add(leftHinge);

const coverTex = createCoverTexture();
const pageEdgeTex = createPageEdgeTexture();

const clothMat = new THREE.MeshStandardMaterial({
  color: '#2d3b47',
  roughness: 0.9,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.0025,
});

const frontCoverFaceMat = new THREE.MeshStandardMaterial({
  map: coverTex,
  roughness: 0.88,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.002,
});

const endpaperMat = new THREE.MeshStandardMaterial({
  color: '#b66149', // warm terracotta endpaper
  roughness: 0.92,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.0018,
});

const pageStackMat = new THREE.MeshStandardMaterial({
  map: pageEdgeTex,
  color: '#f5eee0',
  roughness: 0.92,
  metalness: 0.0,
});

const creamCardMat = new THREE.MeshStandardMaterial({
  color: '#f4ecdc',
  roughness: 0.9,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.002,
});

const whiteEdgeMat = new THREE.MeshStandardMaterial({
  color: '#fbf7ee',
  roughness: 0.82,
  metalness: 0.0,
  side: THREE.DoubleSide,
});

// Build right hardcover board + stacked lower pages + right painted Midnight page
const coverW = PAGE_W + COVER_OVER;
const coverH = PAGE_H + COVER_OVER * 2;
const rightStackThickness = LEAF_T * 2.5;

const rightCoverBoard = new THREE.Mesh(
  new THREE.BoxGeometry(coverW, COVER_T, coverH),
  [clothMat, clothMat, endpaperMat, clothMat, clothMat, clothMat]
);
rightCoverBoard.position.set(coverW * 0.5, -rightStackThickness - COVER_T * 0.5, 0);
rightCoverBoard.castShadow = true;
rightCoverBoard.receiveShadow = true;
rightAssembly.add(rightCoverBoard);

// Right page block (thick lower card leaves beneath the active Midnight spread)
const rightPageBlock = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, rightStackThickness, PAGE_H),
  [pageStackMat, creamCardMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
rightPageBlock.position.set(PAGE_W * 0.5, -rightStackThickness * 0.5, 0);
rightPageBlock.castShadow = true;
rightPageBlock.receiveShadow = true;
rightAssembly.add(rightPageBlock);

// Active right page surface (y = 0)
const rightPageMat = new THREE.MeshStandardMaterial({
  color: '#ffffff',
  roughness: 0.92,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.0018,
});
const rightPageMesh = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), rightPageMat);
rightPageMesh.rotation.x = -Math.PI / 2;
rightPageMesh.position.set(PAGE_W * 0.5, 0.0006, 0);
rightPageMesh.receiveShadow = true;
rightAssembly.add(rightPageMesh);

// Build left hinged hardcover board + stacked previous pages + active left Midnight page
const leftStackThickness = LEAF_T * 2.5;

const leftCoverBoard = new THREE.Mesh(
  new THREE.BoxGeometry(coverW, COVER_T, coverH),
  [clothMat, clothMat, frontCoverFaceMat, endpaperMat, clothMat, clothMat]
);
leftCoverBoard.position.set(coverW * 0.5, leftStackThickness + COVER_T * 0.5, 0);
leftCoverBoard.castShadow = true;
leftCoverBoard.receiveShadow = true;
leftHinge.add(leftCoverBoard);

const leftPageBlock = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, leftStackThickness, PAGE_H),
  [pageStackMat, creamCardMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
leftPageBlock.position.set(PAGE_W * 0.5, leftStackThickness * 0.5, 0);
leftPageBlock.castShadow = true;
leftPageBlock.receiveShadow = true;
leftHinge.add(leftPageBlock);

const leftPageMat = new THREE.MeshStandardMaterial({
  color: '#ffffff',
  roughness: 0.92,
  metalness: 0.0,
  bumpMap: paperBump,
  bumpScale: 0.0018,
});
const leftPageMesh = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), leftPageMat);
{
  const g = new THREE.BufferGeometry();
  const y = -0.0006;
  const halfH = PAGE_H * 0.5;
  const pos = new Float32Array([
    PAGE_W, y, -halfH,
    0,      y, -halfH,
    PAGE_W, y,  halfH,
    0,      y,  halfH,
  ]);
  const nrm = new Float32Array([
    0, -1, 0,
    0, -1, 0,
    0, -1, 0,
    0, -1, 0,
  ]);
  const uv = new Float32Array([
    0, 1,
    1, 1,
    0, 0,
    1, 0,
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex([0, 2, 1, 1, 2, 3]);
  leftPageMesh.geometry.dispose();
  leftPageMesh.geometry = g;
}
leftPageMesh.receiveShadow = true;
leftHinge.add(leftPageMesh);

// Rounded flexible bookcloth spine running cleanly ALONG the Z-axis (x = 0)
const spineRadius = (rightStackThickness + COVER_T) * 0.85;
const spineGeo = new THREE.CylinderGeometry(spineRadius, spineRadius, coverH, 16);
spineGeo.rotateX(Math.PI / 2); // align cylinder axis strictly along Z!
const spineMesh = new THREE.Mesh(spineGeo, clothMat);
spineMesh.position.set(-spineRadius * 0.35, 0, 0);
spineMesh.castShadow = true;
spineMesh.receiveShadow = true;
bookGroup.add(spineMesh);

// --- Dynamic Laminated Cut-Paper Pop-Up Builders ---

const popUpGroup = new THREE.Group();
bookGroup.add(popUpGroup);

/**
 * Clean a contour polygon so that:
 * 1. Segments along the glued base edge (v < 0.015) are omitted (no stray cord across the gutter)
 * 2. Any segment crossing the central fold u = 0.5 is split cleanly at u = 0.5 so the white rim
 *    bends honestly around the V-fold crease instead of bridging across empty space!
 */
function buildCreaseSplitRimSegments(contourPts, skipBottomEdge = true) {
  const segs = [];
  if (!contourPts || contourPts.length < 3) return segs;
  const n = contourPts.length;
  for (let i = 0; i < n; i++) {
    const a = contourPts[i];
    const b = contourPts[(i + 1) % n];
    if (skipBottomEdge && a[1] < 0.02 && b[1] < 0.02) continue;
    // Check if segment crosses the center crease u = 0.5
    if ((a[0] < 0.5 && b[0] > 0.5) || (a[0] > 0.5 && b[0] < 0.5)) {
      const t = (0.5 - a[0]) / (b[0] - a[0]);
      const midV = a[1] + t * (b[1] - a[1]);
      const midL = [0.4999, midV];
      const midR = [0.5001, midV];
      if (a[0] < 0.5) {
        segs.push([a, midL], [midR, b]);
      } else {
        segs.push([a, midR], [midL, b]);
      }
    } else {
      segs.push([a, b]);
    }
  }
  return segs;
}

/**
 * Create a thick laminated V-fold cut-paper piece (painted gouache front + rag paper back +
 * continuous white cut-paper rim following the V-fold crease + folded glue tabs).
 */
function createVFoldCutout(spec, frontTex, backTex, contourPts, options = {}) {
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
        if (!isBack) {
          idx.push(a, b, d, b, e, d);
        } else {
          idx.push(a, d, b, b, d, e);
        }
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
      bumpMap: paperBump,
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
    return { mesh, geo, pos, totalCols, rows };
  }

  const front = buildFace(false);
  const back = buildFace(true);
  group.add(front.mesh, back.mesh);

  // Crease-split white cut-paper rim along outer silhouette (never bridges across empty space!)
  const rimSegs = buildCreaseSplitRimSegments(contourPts, !spec.bottomHeightMm);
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
    const rimMesh = new THREE.Mesh(rimGeo, whiteEdgeMat);
    rimMesh.receiveShadow = true;
    group.add(rimMesh);
    rim = { geo: rimGeo, pos: rimPos, segs: rimSegs };
  }

  // Subtle folded V-stem for floating 2027 crest
  let stem = null;
  if (spec.bottomHeightMm && spec.stemHalfWidthMm) {
    const stemGeo = new THREE.BufferGeometry();
    const stemPos = new Float32Array(6 * 3);
    stemGeo.setAttribute('position', new THREE.BufferAttribute(stemPos, 3));
    stemGeo.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
    const stemMesh = new THREE.Mesh(stemGeo, new THREE.MeshStandardMaterial({
      color: '#25354c',
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }));
    stemMesh.castShadow = true;
    stemMesh.receiveShadow = true;
    group.add(stemMesh);
    stem = { geo: stemGeo, pos: stemPos };
  }

  // Visible cream-paper glue tabs folded flat along both page glue lines
  const tabGeo = new THREE.BufferGeometry();
  const tabPos = new Float32Array(8 * 3);
  tabGeo.setAttribute('position', new THREE.BufferAttribute(tabPos, 3));
  tabGeo.setIndex([0, 1, 2, 1, 3, 2, 4, 6, 5, 5, 6, 7]);
  const tabMat = new THREE.MeshStandardMaterial({
    color: '#e8decb',
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const tabMesh = new THREE.Mesh(tabGeo, tabMat);
  tabMesh.receiveShadow = true;
  group.add(tabMesh);

  popUpGroup.add(group);

  function update(theta) {
    const { uR, uL, v, nR, nL } = solveVFold(theta, spec.glueAngleDeg);
    const halfT = thickness * 0.5;
    const closedStackY = (options.stackOrder || 0) * CARD_T * 1.15 * Math.pow(Math.cos(theta * 0.5), 2);

    const updateGrid = (face, offsetSign) => {
      const { pos, totalCols, rows: rCount } = face;
      for (let r = 0; r <= rCount; r++) {
        const vCoord = r / rCount;
        for (let c = 0; c <= totalCols; c++) {
          const uCoord = c / totalCols;
          const pt = evalVFoldPoint(theta, spec, uCoord, vCoord);
          const n = uCoord >= 0.5 ? nR : nL;
          const vi = (r * (totalCols + 1) + c) * 3;
          pos[vi]     = pt[0] * S + n[0] * halfT * offsetSign;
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
        const ptA = evalVFoldPoint(theta, spec, pa[0], pa[1]);
        const ptB = evalVFoldPoint(theta, spec, pb[0], pb[1]);
        const nA = pa[0] >= 0.5 ? nR : nL;
        const nB = pb[0] >= 0.5 ? nR : nL;
        const base = i * 12;
        // Front A, Back A, Front B, Back B
        pos[base]      = ptA[0] * S + nA[0] * halfT;
        pos[base + 1]  = ptA[1] * S + nA[1] * halfT + closedStackY + 0.0018;
        pos[base + 2]  = ptA[2] * S + nA[2] * halfT;
        pos[base + 3]  = ptA[0] * S - nA[0] * halfT;
        pos[base + 4]  = ptA[1] * S - nA[1] * halfT + closedStackY + 0.0018;
        pos[base + 5]  = ptA[2] * S - nA[2] * halfT;
        pos[base + 6]  = ptB[0] * S + nB[0] * halfT;
        pos[base + 7]  = ptB[1] * S + nB[1] * halfT + closedStackY + 0.0018;
        pos[base + 8]  = ptB[2] * S + nB[2] * halfT;
        pos[base + 9]  = ptB[0] * S - nB[0] * halfT;
        pos[base + 10] = ptB[1] * S - nB[1] * halfT + closedStackY + 0.0018;
        pos[base + 11] = ptB[2] * S - nB[2] * halfT;
      }
      rim.geo.attributes.position.needsUpdate = true;
      rim.geo.computeVertexNormals();
    }

    if (stem) {
      const sw = spec.stemHalfWidthMm * 0.6;
      const sh = spec.bottomHeightMm + 2.5;
      const az = spec.apexZMm;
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

    const tabW = (spec.stemHalfWidthMm ? spec.stemHalfWidthMm * 0.8 : spec.halfWidthMm * 0.68) * S;
    const tabD = (spec.tabDepthMm || 5.5) * S;
    const azW = spec.apexZMm * S;
    const yLift = 0.0012 + closedStackY * 0.4;
    const gRad = spec.glueAngleDeg * DEG;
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

  return { group, update };
}

/**
 * Create the exact 6-panel spherical origami pleated Fireworks Fan unfolding directly from the crease.
 * Front painted side faces the reader (+Z when open); back cotton-paper side faces away (-Z).
 */
function createPleatedFireworksFan(spec, frontTex, backTex) {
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
      bumpMap: paperBump,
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

  // Scalloped white cut-paper rim along outer semicircular perimeter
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
  const rimMesh = new THREE.Mesh(rimGeo, whiteEdgeMat);
  group.add(rimMesh);

  popUpGroup.add(group);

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
      let ptr = 0;
      let uvPtr = 0;

      for (let p = 0; p < panels; p++) {
        const rayA = rays[p];     // left crease of this panel
        const rayB = rays[p + 1]; // right crease of this panel
        const dotAB = Math.max(-1, Math.min(1, rayA[0]*rayB[0] + rayA[1]*rayB[1] + rayA[2]*rayB[2]));
        const wAng = Math.acos(dotAB);
        const orthoB = vNorm(vSub(rayB, vScale(rayA, dotAB)));
        // Check forward normal: rayA goes left/up, rayB goes right/up -> rayB x rayA points forward (+Z)!
        // For quad (p00 at r0,a0; p10 at r0,a1; p01 at r1,a0):
        //   (p10 - p00) is along +orthoB (from rayA -> rayB)
        //   (p01 - p00) is along +rayA (radially outward)
        //   (p10 - p00) x (p01 - p00) = orthoB x rayA = +nPanel (pointing forward +Z!)
        const nPanel = vNorm(vCross(rayB, rayA));
        const off = vScale(nPanel, halfT * offsetSign);

        const phiStart = (p / panels) * Math.PI;
        const phiEnd = ((p + 1) / panels) * Math.PI;

        const ptAt = (aFrac, rFrac) => {
          const ang = aFrac * wAng;
          const dir = vAdd(vScale(rayA, Math.cos(ang)), vScale(orthoB, Math.sin(ang)));
          const rad = rInner + rFrac * (R - rInner);
          return [
            dir[0] * rad + off[0],
            dir[1] * rad + off[1] + closedStackY,
            az + dir[2] * rad + off[2],
          ];
        };

        for (let ai = 0; ai < arcSegsPerPanel; ai++) {
          const a0 = ai / arcSegsPerPanel;
          const a1 = (ai + 1) / arcSegsPerPanel;
          const ph0 = phiStart + a0 * (phiEnd - phiStart);
          const ph1 = phiStart + a1 * (phiEnd - phiStart);

          for (let ri = 0; ri < radSegs; ri++) {
            const r0 = ri / radSegs;
            const r1 = (ri + 1) / radSegs;

            const p00 = ptAt(a0, r0);
            const p10 = ptAt(a1, r0);
            const p01 = ptAt(a0, r1);
            const p11 = ptAt(a1, r1);

            const uv00 = fanUV(ph0, r0);
            const uv10 = fanUV(ph1, r0);
            const uv01 = fanUV(ph0, r1);
            const uv11 = fanUV(ph1, r1);

            const emit = (pt, uvv) => {
              pos[ptr++] = pt[0]; pos[ptr++] = pt[1]; pos[ptr++] = pt[2];
              uv[uvPtr++] = uvv[0]; uv[uvPtr++] = uvv[1];
            };

            if (!isBack) {
              // Counter-clockwise when viewed from +nPanel (reader's side!)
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
      const rayA = rays[p];
      const rayB = rays[p + 1];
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
        const cx = dir[0] * rad;
        const cy = dir[1] * rad + closedStackY;
        const cz = az + dir[2] * rad;
        rimPos[rIdx++] = cx + nPanel[0] * halfT;
        rimPos[rIdx++] = cy + nPanel[1] * halfT;
        rimPos[rIdx++] = cz + nPanel[2] * halfT;
        rimPos[rIdx++] = cx - nPanel[0] * halfT;
        rimPos[rIdx++] = cy - nPanel[1] * halfT;
        rimPos[rIdx++] = cz - nPanel[2] * halfT;
      }
    }
    rimGeo.attributes.position.needsUpdate = true;
    rimGeo.computeVertexNormals();
  }

  return { group, update };
}

// --- Load Painted Gouache Assets & Assemble Spread 5 ---
const loader = new THREE.TextureLoader();
const loadTex = (url) => new Promise((resolve, reject) => {
  loader.load(url, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    resolve(t);
  }, undefined, reject);
});

let pieces = [];
let ready = false;
let needsRender = true;

let theta = params.has('angle')
  ? Math.max(0, Math.min(180, Number(params.get('angle')))) * DEG
  : (reducedMotion ? Math.PI : 18 * DEG);
let targetTheta = params.has('angle') ? theta : Math.PI;
let velocity = 0;
let isDragging = false;
let autoOpening = !params.has('angle') && !isFilm && !reducedMotion;
let hasInteracted = false;

const audio = new PaperAudio();

function updateCameraForViewport(currentTheta) {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const isPhonePortrait = aspect < 0.78;
  const openFrac = currentTheta / Math.PI;

  const centerX = (1 - openFrac) * (PAGE_W * 0.46);
  const liftSin = Math.sin(currentTheta * 0.5);
  const targetY = 0.09 + liftSin * 0.16;
  const targetZ = 0.02;

  const halfOpenEmphasis = Math.sin(currentTheta);

  // Frame book cleanly inside margins on both 390x844 phone and 1440x900 desktop
  const baseDist = isPhonePortrait
    ? (3.52 / Math.max(0.42, aspect * 1.15)) * (0.88 + 0.14 * openFrac)
    : (aspect < 1.15 ? 2.85 + 0.35 * halfOpenEmphasis : 2.52 + 0.62 * halfOpenEmphasis);

  const azimuth = 0.28 * halfOpenEmphasis + 0.04 * openFrac;
  const elevation = isPhonePortrait
    ? (0.50 - 0.09 * halfOpenEmphasis)
    : (0.43 - 0.06 * halfOpenEmphasis);

  const horiz = baseDist * Math.cos(elevation);
  camera.position.set(
    centerX + Math.sin(azimuth) * horiz,
    targetY + Math.sin(elevation) * baseDist,
    targetZ + Math.cos(azimuth) * horiz
  );
  camera.lookAt(centerX, targetY, targetZ);
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  // Keep fog well behind the book at all distances so gouache pigments stay deep and rich
  scene.fog.near = baseDist + 1.9;
  scene.fog.far = baseDist + 6.8;
}

function applyBookAngle(currentTheta) {
  const t = Math.max(0, Math.min(Math.PI, currentTheta));
  leftHinge.rotation.z = t;

  // Cloth spine rolls strictly UNDERNEATH the open gutter as the book opens (never pokes through the pages!)
  const openSin = Math.sin(t * 0.5);
  const closedCos = Math.cos(t * 0.5);
  spineMesh.position.set(
    -spineRadius * 0.72 * closedCos,
    -(rightStackThickness + COVER_T * 0.85) * openSin,
    0
  );
  spineMesh.scale.set(1 + 0.35 * openSin, 1 - 0.58 * openSin, 1);

  // Warm cottage window candlelight blooms ONLY as the spread opens (strictly 0 when shut!)
  hearthLight.intensity = 0.62 * Math.pow(openSin, 2.5);

  for (const p of pieces) {
    p.update(t);
  }

  updateCameraForViewport(t);

  const deg = Math.round((t * 180) / Math.PI);
  if (Math.abs(Number(foldSlider.value) - deg) >= 0.5) {
    foldSlider.value = String((t * 180) / Math.PI);
  }
  angleReadout.textContent = `${deg}°`;
  btnClose.disabled = deg <= 1;
  btnOpen.disabled = deg >= 179;
}

function wakeLoop() {
  needsRender = true;
  if (ready && !isFilm && !tabHidden && !rafId) {
    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }
}

// --- Tactile Pointer Dragging ---
let dragStartX = 0;
let dragStartTheta = 0;
let lastPointerX = 0;
let lastPointerTime = 0;
let pointerVelRad = 0;

function onFirstGesture() {
  if (!hasInteracted) {
    hasInteracted = true;
    subtitleEl.classList.add('is-quiet');
    audio.unlock();
    if (!audio.muted && audio.started) {
      soundToggle.setAttribute('aria-pressed', 'true');
      soundToggle.textContent = 'Sound on';
    }
  } else {
    audio.unlock();
  }
}

canvas.addEventListener('pointerdown', (e) => {
  onFirstGesture();
  autoOpening = false;
  isDragging = true;
  velocity = 0;
  pointerVelRad = 0;
  dragStartX = e.clientX;
  dragStartTheta = theta;
  lastPointerX = e.clientX;
  lastPointerTime = performance.now();
  canvas.classList.add('is-dragging');
  canvas.setPointerCapture?.(e.pointerId);
  wakeLoop();
});

canvas.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const now = performance.now();
  const dxTotal = e.clientX - dragStartX;
  const dxStep = e.clientX - lastPointerX;
  const dtStep = Math.max(4, now - lastPointerTime) / 1000;

  const dragSpan = Math.max(210, Math.min(540, window.innerWidth * 0.58));
  const nextTheta = Math.max(0, Math.min(Math.PI, dragStartTheta - (dxTotal / dragSpan) * Math.PI));
  pointerVelRad = -(dxStep / dragSpan) * Math.PI / dtStep;

  theta = nextTheta;
  targetTheta = theta;
  lastPointerX = e.clientX;
  lastPointerTime = now;
  wakeLoop();
});

function finishDrag() {
  if (!isDragging) return;
  isDragging = false;
  canvas.classList.remove('is-dragging');
  if (!reducedMotion && Math.abs(pointerVelRad) > 1.3) {
    velocity = Math.max(-5.0, Math.min(5.0, pointerVelRad * 0.35));
  } else {
    velocity = 0;
  }
  targetTheta = theta;
  wakeLoop();
}

canvas.addEventListener('pointerup', finishDrag);
canvas.addEventListener('pointercancel', finishDrag);

btnOpen.addEventListener('click', () => {
  onFirstGesture();
  autoOpening = false;
  velocity = 0;
  targetTheta = Math.PI;
  if (reducedMotion) theta = targetTheta;
  wakeLoop();
});

btnClose.addEventListener('click', () => {
  onFirstGesture();
  autoOpening = false;
  velocity = 0;
  targetTheta = 0;
  if (reducedMotion) theta = targetTheta;
  wakeLoop();
});

foldSlider.addEventListener('input', () => {
  onFirstGesture();
  autoOpening = false;
  velocity = 0;
  theta = (Number(foldSlider.value) || 0) * DEG;
  targetTheta = theta;
  wakeLoop();
});

soundToggle.addEventListener('click', () => {
  if (!audio.started) {
    audio.unlock();
    audio.setMuted(false);
    soundToggle.setAttribute('aria-pressed', 'true');
    soundToggle.textContent = 'Sound on';
    return;
  }
  const nextMuted = !audio.muted;
  audio.setMuted(nextMuted);
  soundToggle.setAttribute('aria-pressed', String(!nextMuted));
  soundToggle.textContent = nextMuted ? 'Sound off' : 'Sound on';
});

window.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
    e.preventDefault();
    onFirstGesture();
    autoOpening = false;
    velocity = 0;
    const step = (e.shiftKey ? 5 : 18) * DEG;
    targetTheta = Math.min(Math.PI, targetTheta + step);
    if (reducedMotion) theta = targetTheta;
    wakeLoop();
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
    e.preventDefault();
    onFirstGesture();
    autoOpening = false;
    velocity = 0;
    const step = (e.shiftKey ? 5 : 18) * DEG;
    targetTheta = Math.max(0, targetTheta - step);
    if (reducedMotion) theta = targetTheta;
    wakeLoop();
  } else if (e.key === 'Home') {
    e.preventDefault();
    onFirstGesture();
    autoOpening = false;
    velocity = 0;
    targetTheta = 0;
    if (reducedMotion) theta = 0;
    wakeLoop();
  } else if (e.key === 'End') {
    e.preventDefault();
    onFirstGesture();
    autoOpening = false;
    velocity = 0;
    targetTheta = Math.PI;
    if (reducedMotion) theta = Math.PI;
    wakeLoop();
  } else if (e.key === 'm' || e.key === 'M') {
    soundToggle.click();
  }
});

window.addEventListener('resize', () => {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  updateCameraForViewport(theta);
  wakeLoop();
});

let tabHidden = document.hidden;
let rafId = 0;
let lastFrameTime = performance.now();

document.addEventListener('visibilitychange', () => {
  tabHidden = document.hidden;
  if (tabHidden) {
    audio.suspend();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  } else {
    audio.resume();
    wakeLoop();
  }
});

function tick(now) {
  rafId = 0;
  if (tabHidden) return;
  const dt = Math.min(0.14, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  let stillMoving = false;
  if (!isDragging) {
    if (autoOpening) {
      const diff = targetTheta - theta;
      theta += diff * Math.min(1, dt * 2.4);
      if (Math.abs(diff) < 0.002) {
        theta = targetTheta;
        autoOpening = false;
      } else {
        stillMoving = true;
      }
    } else if (Math.abs(velocity) > 0.002) {
      theta = Math.max(0, Math.min(Math.PI, theta + velocity * dt));
      velocity *= Math.exp(-5.5 * dt);
      if (theta <= 0 || theta >= Math.PI) velocity = 0;
      targetTheta = theta;
      stillMoving = Math.abs(velocity) > 0.002;
    } else if (Math.abs(targetTheta - theta) > 0.001) {
      theta += (targetTheta - theta) * Math.min(1, dt * 8.5);
      if (Math.abs(targetTheta - theta) < 0.0012) {
        theta = targetTheta;
      } else {
        stillMoving = true;
      }
    }
  } else {
    stillMoving = true;
  }

  audio.update(theta, dt);

  if (needsRender || stillMoving) {
    applyBookAngle(theta);
    renderer.render(scene, camera);
    needsRender = false;
  }

  if (!isFilm && stillMoving) {
    rafId = requestAnimationFrame(tick);
  }
}

window.__POPUP__ = {
  setAngleDeg(deg) {
    autoOpening = false;
    velocity = 0;
    theta = Math.max(0, Math.min(180, deg)) * DEG;
    targetTheta = theta;
    if (ready) {
      applyBookAngle(theta);
      renderer.render(scene, camera);
    }
  },
  getAngleDeg() {
    return (theta * 180) / Math.PI;
  },
  isReady() {
    return ready;
  },
};

// --- Bootstrap Assets ---
async function init() {
  try {
    const [cutoutsRes, deskTex, skyTex, townTex, hillsTex, fwTex, crestTex] = await Promise.all([
      fetch('./assets/cutouts.json').then((r) => r.json()),
      loadTex('./assets/desk-linen.webp'),
      loadTex('./assets/midnight-sky.webp'),
      loadTex('./assets/midnight-town.webp'),
      loadTex('./assets/midnight-hills.webp'),
      loadTex('./assets/midnight-fireworks.webp'),
      loadTex('./assets/crest-2027.webp'),
    ]);

    // MirroredRepeatWrapping makes the bookbinder's linen tabletop 100% seamless!
    deskTex.wrapS = deskTex.wrapT = THREE.MirroredRepeatWrapping;
    deskTex.repeat.set(5.5, 5.5);
    tableMat.map = deskTex;
    tableMat.needsUpdate = true;

    const { left, right } = makeSpreadPageTextures(skyTex.image);
    leftPageMat.map = left;
    leftPageMat.needsUpdate = true;
    rightPageMat.map = right;
    rightPageMat.needsUpdate = true;

    const townBack = makePaperBackTexture(townTex.image);
    const hillsBack = makePaperBackTexture(hillsTex.image);
    const fwBack = makePaperBackTexture(fwTex.image);
    const crestBack = makePaperBackTexture(crestTex.image);

    const town = createVFoldCutout(SPREAD_5_SPEC.town, townTex, townBack, cutoutsRes['midnight-town']?.contour, {
      colsHalf: 7, rows: 4, stackOrder: 0,
    });
    const hills = createVFoldCutout(SPREAD_5_SPEC.hills, hillsTex, hillsBack, cutoutsRes['midnight-hills']?.contour, {
      colsHalf: 7, rows: 4, stackOrder: 1,
    });
    const crest = createVFoldCutout(SPREAD_5_SPEC.crest, crestTex, crestBack, cutoutsRes['crest-2027']?.contour, {
      colsHalf: 5, rows: 4, stackOrder: 2,
    });
    const fireworks = createPleatedFireworksFan(SPREAD_5_SPEC.fireworks, fwTex, fwBack);

    pieces = [town, hills, crest, fireworks];
    ready = true;
    applyBookAngle(theta);
    renderer.render(scene, camera);

    if (!isFilm && !tabHidden && autoOpening) {
      wakeLoop();
    }
  } catch (err) {
    console.error('Pop-up book failed to load:', err);
    showFallback();
  }
}

init();
