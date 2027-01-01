/**
 * A pop-up book of one year — 5-spread honest paper-engineering 3D book engine.
 *
 * Continuous physical book position bookPos in [0, 5]:
 *   0.0 -> Closed hardcover book (A pop-up book of one year · 2027)
 *   1.0 -> Spread 1: January  (hills behind town, string of lights across the gap)
 *   2.0 -> Spread 2: Spring   (cottage window overlooking distant steeple, growing window box, bees on wires)
 *   3.0 -> Spread 3: Summer   (sliding ocean layers, pull tab for tide, whole Office Noun in deck chair)
 *   4.0 -> Spread 4: Fall     (turning paper wheel: green->gold trees + real 2027 moon phases)
 *   5.0 -> Spread 5: Midnight (town at night, standing whole Noun, 6-pleat fireworks unfolding from crease, 2027)
 *
 * Turning between any two spreads k and k+1 (bookPos = k + u, phi = u * PI):
 *   - Active turning leaf k rotates from 0 (+X) through PI/2 (+Y) to PI (-X).
 *   - Outgoing spread k closes honestly on the left side of leaf k (rotation.z = phi, opening = PI - phi).
 *   - Incoming spread k+1 opens honestly on the right side of leaf k (rotation.z = 0, opening = phi).
 *   - Leave any spread half-open and it stays half-open.
 */
import * as THREE from 'three';
import {
  BOOK,
  SPREAD_ORDER,
  DEG,
  moonPhaseFor2027,
} from './geometry.js';
import { PaperAudio } from './audio.js';
import {
  buildSpread1January,
  buildSpread2Spring,
  buildSpread3Summer,
  buildSpread4Fall,
  buildSpread5Midnight,
} from './spreads.js';

const S = BOOK.mmToWorld;
const PAGE_W = BOOK.pageWidthMm * S;
const PAGE_H = BOOK.pageHeightMm * S;
const COVER_OVER = BOOK.coverOverhangMm * S;
const COVER_T = BOOK.coverThicknessMm * S;
const LEAF_T = BOOK.leafThicknessMm * S;
const TOTAL_SPREADS = 5;

const params = new URLSearchParams(window.location.search);
const isFilm = params.get('film') === '1';
const forceNoWebGL = params.get('nowebgl') === '1';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = reducedMotionQuery.matches || params.get('reduced') === '1';
reducedMotionQuery.addEventListener?.('change', (e) => { reducedMotion = e.matches; });

if (isFilm) document.body.classList.add('is-film');

const canvas = document.getElementById('stage');
const fallbackEl = document.getElementById('fallback');
const subtitleEl = document.getElementById('subtitle');
const foldSlider = document.getElementById('foldSlider');
const angleReadout = document.getElementById('angleReadout');
const btnClose = document.getElementById('btnClose');
const btnOpen = document.getElementById('btnOpen');
const soundToggle = document.getElementById('soundToggle');
const printToggle = document.getElementById('printToggle');
const printChoices = document.getElementById('printChoices');

function showFallback() {
  canvas.style.display = 'none';
  document.querySelector('.masthead').style.display = 'none';
  document.querySelector('.colophon').style.display = 'none';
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
      preserveDrawingBuffer: isFilm || params.has('angle') || params.has('pos') || params.has('spread'),
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    return renderer;
  } catch {
    return null;
  }
}

function bootBook() {
const renderer = createRenderer();
if (!renderer) {
  showFallback();
  return;
}

// --- Procedural Cold-Press Rag Paper Grain & Hardcover Textures ---
function createPaperGrainTexture(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  let seed = 20271231;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < size * size; i++) {
    const v = Math.max(0, Math.min(255, Math.round(128 + (rand() - 0.5) * 68)));
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v;
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1;
  for (let k = 0; k < 70; k++) {
    ctx.beginPath();
    const x = rand() * size, y = rand() * size, a = rand() * Math.PI * 2;
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createCoverTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2d3b47';
  ctx.fillRect(0, 0, c.width, c.height);

  let seed = 918273;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let y = 0; y < c.height; y += 3) {
    ctx.fillStyle = `rgba(255,250,240,${(0.015 + rand() * 0.025).toFixed(3)})`;
    ctx.fillRect(0, y, c.width, 1);
  }
  for (let x = 0; x < c.width; x += 3) {
    ctx.fillStyle = `rgba(18,24,30,${(0.02 + rand() * 0.03).toFixed(3)})`;
    ctx.fillRect(x, 0, 1, c.height);
  }

  const groove = ctx.createLinearGradient(0, 0, 56, 0);
  groove.addColorStop(0, 'rgba(10,14,18,0.42)');
  groove.addColorStop(0.55, 'rgba(10,14,18,0.06)');
  groove.addColorStop(0.7, 'rgba(255,248,234,0.08)');
  groove.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = groove;
  ctx.fillRect(0, 0, 56, c.height);

  ctx.strokeStyle = 'rgba(222, 193, 134, 0.52)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(72, 74, c.width - 122, c.height - 148);
  ctx.strokeStyle = 'rgba(222, 193, 134, 0.26)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(84, 86, c.width - 146, c.height - 172);

  const px = 158, py = 246, pw = 480, ph = 248;
  ctx.fillStyle = 'rgba(14,18,22,0.28)';
  ctx.fillRect(px + 3, py + 4, pw, ph);
  ctx.fillStyle = '#f3ead9';
  ctx.fillRect(px, py, pw, ph);
  ctx.strokeStyle = '#c9a66b';
  ctx.lineWidth = 2;
  ctx.strokeRect(px + 12, py + 12, pw - 24, ph - 24);

  ctx.fillStyle = '#233142';
  ctx.textAlign = 'center';
  ctx.font = '400 42px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('A pop-up book', px + pw / 2, py + 106);
  ctx.font = 'italic 400 38px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('of one year', px + pw / 2, py + 158);
  ctx.fillStyle = '#b47d34';
  ctx.fillRect(px + pw / 2 - 44, py + 186, 88, 1.8);
  ctx.fillStyle = '#233142';
  ctx.font = '400 28px "Libre Caslon Text", Georgia, serif';
  ctx.fillText('2027', px + pw / 2, py + 224);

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

function sliceSpreadTextures(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const half = Math.floor(w / 2);

  function buildHalf(isRight) {
    const c = document.createElement('canvas');
    c.width = half;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, isRight ? half : 0, 0, half, h, 0, 0, half, h);
    const grad = isRight
      ? ctx.createLinearGradient(0, 0, half * 0.14, 0)
      : ctx.createLinearGradient(half, 0, half * 0.86, 0);
    grad.addColorStop(0, 'rgba(18, 22, 32, 0.30)');
    grad.addColorStop(0.38, 'rgba(18, 22, 32, 0.09)');
    grad.addColorStop(1, 'rgba(18, 22, 32, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, half, h);
    ctx.strokeStyle = 'rgba(248, 241, 228, 0.16)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, half - 4, h - 4);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  return { left: buildHalf(false), right: buildHalf(true) };
}

/** Build an exact downward-facing (-Y) left page plane so when rotated PI around Z it sits face-up on -X */
function makeUndersidePageGeometry(yOffset) {
  const g = new THREE.BufferGeometry();
  const halfH = PAGE_H * 0.5;
  const pos = new Float32Array([
    PAGE_W, yOffset, -halfH,
    0,      yOffset, -halfH,
    PAGE_W, yOffset,  halfH,
    0,      yOffset,  halfH,
  ]);
  const nrm = new Float32Array([0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0]);
  const uv = new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex([0, 2, 1, 1, 2, 3]);
  return g;
}

// --- Scene & Seasonal Natural Window Lighting ---
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e3dacb');
scene.fog = new THREE.Fog('#e3dacb', 4.5, 10.5);

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.05, 30);

const hemiLight = new THREE.HemisphereLight('#fff8eb', '#8897a6', 0.98);
scene.add(hemiLight);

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

const rimLight = new THREE.DirectionalLight('#c8daf0', 0.60);
rimLight.position.set(1.6, 1.4, -1.6);
scene.add(rimLight);

const hearthLight = new THREE.PointLight('#ffbe66', 0, 1.15, 2.0);
hearthLight.position.set(0, 0.16, 0.34);
scene.add(hearthLight);

const paperBump = createPaperGrainTexture(256);
const whiteEdgeMat = new THREE.MeshStandardMaterial({
  color: '#fbf7ee',
  roughness: 0.82,
  metalness: 0.0,
  side: THREE.DoubleSide,
});
const sharedMaterials = { paperBump, whiteEdgeMat };

// --- Bookbinder's Woven Linen Desk Surface ---
const tableMat = new THREE.MeshStandardMaterial({ color: '#efe7d9', roughness: 0.95, metalness: 0.0 });
const tableMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), tableMat);
tableMesh.rotation.x = -Math.PI / 2;
const stackMaxT = LEAF_T * 4.5;
tableMesh.position.y = -COVER_T - stackMaxT - 0.003;
tableMesh.receiveShadow = true;
scene.add(tableMesh);

// --- Physical Multi-Leaf Hardcover Book Assembly ---
const bookGroup = new THREE.Group();
scene.add(bookGroup);

const coverW = PAGE_W + COVER_OVER;
const coverH = PAGE_H + COVER_OVER * 2;
const coverTex = createCoverTexture();
const pageEdgeTex = createPageEdgeTexture();

const clothMat = new THREE.MeshStandardMaterial({ color: '#2d3b47', roughness: 0.9, bumpMap: paperBump, bumpScale: 0.0025 });
const frontCoverFaceMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.88, bumpMap: paperBump, bumpScale: 0.002 });
const endpaperMat = new THREE.MeshStandardMaterial({ color: '#b66149', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const pageStackMat = new THREE.MeshStandardMaterial({ map: pageEdgeTex, color: '#f5eee0', roughness: 0.92 });
const creamCardMat = new THREE.MeshStandardMaterial({ color: '#f4ecdc', roughness: 0.9, bumpMap: paperBump, bumpScale: 0.002 });

// 1. Back cover & right resting page block (always rests flat on +X)
const rightBoard = new THREE.Mesh(
  new THREE.BoxGeometry(coverW, COVER_T, coverH),
  [clothMat, clothMat, endpaperMat, clothMat, clothMat, clothMat]
);
rightBoard.position.set(coverW * 0.5, -stackMaxT - COVER_T * 0.5, 0);
rightBoard.castShadow = true;
rightBoard.receiveShadow = true;
bookGroup.add(rightBoard);

const rightStackBlock = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, stackMaxT, PAGE_H),
  [pageStackMat, creamCardMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
rightStackBlock.position.set(PAGE_W * 0.5, -stackMaxT * 0.5, 0);
rightStackBlock.castShadow = true;
rightStackBlock.receiveShadow = true;
bookGroup.add(rightStackBlock);

// Active right page surface (sits on top of right stack at y = 0.0006)
const rightPageMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const rightPageMesh = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), rightPageMat);
rightPageMesh.rotation.x = -Math.PI / 2;
rightPageMesh.position.set(PAGE_W * 0.5, 0.0006, 0);
rightPageMesh.receiveShadow = true;
bookGroup.add(rightPageMesh);

// 2. Left resting cover & already-turned page block (flat on -X when bookPos >= 1)
const leftRestGroup = new THREE.Group();
bookGroup.add(leftRestGroup);

const leftRestBoard = new THREE.Mesh(
  new THREE.BoxGeometry(coverW, COVER_T, coverH),
  [clothMat, clothMat, endpaperMat, clothMat, clothMat, clothMat]
);
leftRestBoard.position.set(-coverW * 0.5, -stackMaxT - COVER_T * 0.5, 0);
leftRestBoard.castShadow = true;
leftRestBoard.receiveShadow = true;
leftRestGroup.add(leftRestBoard);

const leftRestBlock = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, stackMaxT, PAGE_H),
  [creamCardMat, pageStackMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
leftRestBlock.position.set(-PAGE_W * 0.5, -stackMaxT * 0.5, 0);
leftRestBlock.castShadow = true;
leftRestBlock.receiveShadow = true;
leftRestGroup.add(leftRestBlock);

const leftRestPageMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const leftRestPageMesh = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), leftRestPageMat);
leftRestPageMesh.rotation.x = -Math.PI / 2;
leftRestPageMesh.position.set(-PAGE_W * 0.5, 0.0006, 0);
leftRestPageMesh.receiveShadow = true;
leftRestGroup.add(leftRestPageMesh);

// 3. Hinged Front Cover (used when turning bookPos in [0, 1])
const frontCoverHinge = new THREE.Group();
bookGroup.add(frontCoverHinge);

const frontCoverBoard = new THREE.Mesh(
  new THREE.BoxGeometry(coverW, COVER_T, coverH),
  [clothMat, clothMat, frontCoverFaceMat, endpaperMat, clothMat, clothMat]
);
frontCoverBoard.position.set(coverW * 0.5, LEAF_T + COVER_T * 0.5, 0);
frontCoverBoard.castShadow = true;
frontCoverBoard.receiveShadow = true;
frontCoverHinge.add(frontCoverBoard);

const frontCoverLeaf = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, LEAF_T, PAGE_H),
  [pageStackMat, creamCardMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
frontCoverLeaf.position.set(PAGE_W * 0.5, LEAF_T * 0.5, 0);
frontCoverLeaf.castShadow = true;
frontCoverLeaf.receiveShadow = true;
frontCoverHinge.add(frontCoverLeaf);

const frontCoverInnerMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const frontCoverInnerMesh = new THREE.Mesh(makeUndersidePageGeometry(-0.0006), frontCoverInnerMat);
frontCoverInnerMesh.receiveShadow = true;
frontCoverHinge.add(frontCoverInnerMesh);

// 4. Hinged Inner Signature Turning Leaf (used when turning bookPos in [1, 5])
const turnLeafHinge = new THREE.Group();
bookGroup.add(turnLeafHinge);

const turnLeafCore = new THREE.Mesh(
  new THREE.BoxGeometry(PAGE_W, LEAF_T * 0.9, PAGE_H),
  [pageStackMat, creamCardMat, creamCardMat, creamCardMat, pageStackMat, pageStackMat]
);
turnLeafCore.position.set(PAGE_W * 0.5, 0, 0);
turnLeafCore.castShadow = true;
turnLeafCore.receiveShadow = true;
turnLeafHinge.add(turnLeafCore);

// Top (+Y) face of turning leaf = outgoing spread's RIGHT page!
const turnLeafFrontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const turnLeafFrontMesh = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), turnLeafFrontMat);
turnLeafFrontMesh.rotation.x = -Math.PI / 2;
turnLeafFrontMesh.position.set(PAGE_W * 0.5, LEAF_T * 0.46 + 0.0004, 0);
turnLeafFrontMesh.receiveShadow = true;
turnLeafHinge.add(turnLeafFrontMesh);

// Bottom (-Y) face of turning leaf = incoming spread's LEFT page!
const turnLeafBackMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, bumpMap: paperBump, bumpScale: 0.0018 });
const turnLeafBackMesh = new THREE.Mesh(makeUndersidePageGeometry(-(LEAF_T * 0.46 + 0.0004)), turnLeafBackMat);
turnLeafBackMesh.receiveShadow = true;
turnLeafHinge.add(turnLeafBackMesh);

// 5. Rounded Flexible Bookcloth Spine (rolls strictly underneath the open gutter!)
const spineRadius = (stackMaxT * 0.65 + COVER_T) * 0.85;
const spineGeo = new THREE.CylinderGeometry(spineRadius, spineRadius, coverH, 16);
spineGeo.rotateX(Math.PI / 2);
const spineMesh = new THREE.Mesh(spineGeo, clothMat);
spineMesh.castShadow = true;
spineMesh.receiveShadow = true;
bookGroup.add(spineMesh);

// Container for all 5 3D pop-up spread assemblies
const spreadsRoot = new THREE.Group();
bookGroup.add(spreadsRoot);

// --- Seasonal Atmosphere Profiles (indexed 1..5 for January..Midnight) ---
const SEASON_LIGHT = [
  { bg: '#e3dacb', key: '#fff2dc', keyInt: 1.42, hemiSky: '#fff8eb', hemiGnd: '#8897a6', hearth: 0.0 }, // 0 cover
  { bg: '#e3e0d8', key: '#fff6e8', keyInt: 1.50, hemiSky: '#eef5fc', hemiGnd: '#9aa8b4', hearth: 0.14 }, // 1 January
  { bg: '#e6dfd1', key: '#fff5da', keyInt: 1.56, hemiSky: '#fff9ea', hemiGnd: '#96a58d', hearth: 0.0 }, // 2 Spring
  { bg: '#e9e0ce', key: '#fff4d2', keyInt: 1.62, hemiSky: '#f4f9ff', hemiGnd: '#b5a485', hearth: 0.0 }, // 3 Summer
  { bg: '#e5dac8', key: '#ffe6c2', keyInt: 1.52, hemiSky: '#fff0d8', hemiGnd: '#8c7e6c', hearth: 0.0 }, // 4 Fall
  { bg: '#e3dacb', key: '#fff2dc', keyInt: 1.46, hemiSky: '#fff8eb', hemiGnd: '#8493a6', hearth: 0.62 }, // 5 Midnight
];
const tmpColorA = new THREE.Color();
const tmpColorB = new THREE.Color();

function lerpLightProfile(pos) {
  const clamped = Math.max(0, Math.min(TOTAL_SPREADS, pos));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(TOTAL_SPREADS, i0 + 1);
  const f = clamped - i0;
  const a = SEASON_LIGHT[i0], b = SEASON_LIGHT[i1];

  tmpColorA.set(a.bg).lerp(tmpColorB.set(b.bg), f);
  scene.background.copy(tmpColorA);
  scene.fog.color.copy(tmpColorA);

  keyLight.color.set(a.key).lerp(tmpColorB.set(b.key), f);
  keyLight.intensity = a.keyInt + (b.keyInt - a.keyInt) * f;
  hemiLight.color.set(a.hemiSky).lerp(tmpColorB.set(b.hemiSky), f);
  hemiLight.groundColor.set(a.hemiGnd).lerp(tmpColorB.set(b.hemiGnd), f);

  // Midnight hearth glow blooms when on Spread 5 (bookPos in (4, 5])
  const midOpen = clamped > 4 ? Math.sin(((clamped - 4) * Math.PI) * 0.5) : 0;
  hearthLight.intensity = 0.62 * Math.pow(midOpen, 2.5);
}

// --- Book State & Query Parameters ---
function parseInitialBookPos() {
  if (params.has('pos')) {
    return Math.max(0, Math.min(TOTAL_SPREADS, Number(params.get('pos')) || 0));
  }
  const sp = (params.get('spread') || '').toLowerCase();
  const map = { cover: 0, '0': 0, january: 1, jan: 1, '1': 1, spring: 2, '2': 2, summer: 3, '3': 3, fall: 4, autumn: 4, '4': 4, midnight: 5, '5': 5 };
  let baseSpread = (sp in map) ? map[sp] : null;

  if (params.has('angle')) {
    const angFrac = Math.max(0, Math.min(180, Number(params.get('angle')) || 0)) / 180;
    if (baseSpread !== null && baseSpread >= 1) {
      return (baseSpread - 1) + angFrac;
    }
    // Preserve backward compatibility with ?angle=90 / ?angle=180 inspecting Spread 5 (Midnight)!
    return 4 + angFrac;
  }
  if (baseSpread !== null) return baseSpread;
  // Default: arrive at the closed navy cloth cover; a one-time gentle cover lift invites opening
  return 0.0;
}

function parseFiniteParam(name, fallback) {
  if (!params.has(name)) return fallback;
  const raw = params.get(name);
  if (raw === null || raw.trim() === '') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
}

const explicitStart = params.has('pos') || params.has('angle') || params.has('spread');
let bookPos = parseInitialBookPos();
let targetPos = bookPos;
let velocity = 0;
let isDragging = false;
let dragMode = 'page'; // 'page' | 'pullTab' | 'fallWheel'
let coverPeek = !explicitStart && !isFilm && !reducedMotion;
let coverPeekElapsed = 0;
let hasInteracted = false;

// Interactive spread states
let summerTide = parseFiniteParam('tide', 0.18);
let fallWheel = parseFiniteParam('wheel', 0.78);
let fallWheelInteracted = params.has('wheel') && Number.isFinite(Number(params.get('wheel')));
let timeSec = 0;
let lastBookPosForVel = bookPos;

let spreads = []; // array of 5 built spreads
let spreadPageTextures = []; // array of 5 { left, right }
let ready = false;
let needsRender = true;

const audio = new PaperAudio();

function updateCameraForViewport(pos) {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const isPhonePortrait = aspect < 0.78;

  // How closed is the book overall? (0 at cover closed pos=0, 1 when any spread open)
  const coverOpenFrac = Math.min(1, pos);
  // How half-turned is the active turning leaf? Peaks at pos = k + 0.5!
  const leafFrac = pos - Math.floor(pos);
  const halfTurnEmphasis = pos >= TOTAL_SPREADS ? 0 : Math.sin(leafFrac * Math.PI);

  const centerX = (1 - coverOpenFrac) * (PAGE_W * 0.46);
  const targetY = isPhonePortrait
    ? (0.08 + Math.sin(coverOpenFrac * Math.PI * 0.5) * 0.22)
    : (0.04 + Math.sin(coverOpenFrac * Math.PI * 0.5) * 0.17);
  const targetZ = 0.06;

  // Close, lower phone framing so open pop-up layers fill the phone side-to-side and stand up tall!
  // Gently pulls back slightly during a mid-turn (90 deg) so the rising vertical leaf fits cleanly.
  const baseDist = isPhonePortrait
    ? (2.52 / Math.max(0.44, aspect * 1.15)) * (0.86 + 0.17 * halfTurnEmphasis)
    : (aspect < 1.15 ? 2.55 + 0.35 * halfTurnEmphasis : 2.38 + 0.58 * halfTurnEmphasis);

  const azimuth = 0.30 * halfTurnEmphasis + 0.03 * coverOpenFrac;
  const elevation = isPhonePortrait
    ? (0.31 - 0.04 * halfTurnEmphasis + 0.12 * (1 - coverOpenFrac))
    : (0.33 - 0.05 * halfTurnEmphasis + 0.10 * (1 - coverOpenFrac));

  const horiz = baseDist * Math.cos(elevation);
  camera.position.set(
    centerX + Math.sin(azimuth) * horiz,
    targetY + Math.sin(elevation) * baseDist,
    targetZ + Math.cos(azimuth) * horiz
  );
  camera.lookAt(centerX, targetY, targetZ);
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  scene.fog.near = baseDist + 1.8;
  scene.fog.far = baseDist + 6.5;
}

function updateSubtitleForPos(pos) {
  if (!subtitleEl) return;
  if (pos < 0.15) {
    subtitleEl.textContent = 'Drag the cover open slowly.';
    return;
  }
  const idx = Math.max(0, Math.min(TOTAL_SPREADS - 1, Math.round(pos) - 1));
  const sp = SPREAD_ORDER[idx];
  if (idx === 3) {
    if (fallWheelInteracted) {
      const info = moonPhaseFor2027(fallWheel);
      subtitleEl.textContent = `${sp.title}. ${info.dateLabel}. ${info.name}.`;
    } else {
      subtitleEl.textContent = `${sp.title}. ${sp.subtitle}`;
    }
  } else if (idx === 2 && summerTide > 0.55) {
    subtitleEl.textContent = `${sp.title}. High tide.`;
  } else {
    subtitleEl.textContent = `${sp.title}. ${sp.subtitle}`;
  }
}

function applyBookState(pos, dt = 0.016) {
  const p = Math.max(0, Math.min(TOTAL_SPREADS, pos));
  const angularVel = ((p - lastBookPosForVel) * Math.PI) / Math.max(0.008, dt);
  lastBookPosForVel = p;

  // Hide all spreads first; show only active incoming/outgoing spread(s)
  for (let i = 0; i < spreads.length; i++) {
    spreads[i].group.visible = false;
    spreads[i].group.rotation.z = 0;
  }

  const statePayload = { tide: summerTide, wheelTurn: fallWheel, timeSec, dt, angularVel, reducedMotion };

  // Dynamic stack thickness shifts honestly from right stack to left stack as you read through the year!
  const turnedFrac = Math.min(1, Math.max(0, (p - 0.5) / 4.5));
  const leftThick = Math.max(LEAF_T * 0.5, stackMaxT * (0.15 + 0.85 * turnedFrac));
  const rightThick = Math.max(LEAF_T * 0.5, stackMaxT * (1.0 - 0.78 * turnedFrac));
  leftRestBlock.scale.y = leftThick / stackMaxT;
  leftRestBlock.position.y = -leftThick * 0.5;
  leftRestBoard.position.y = -leftThick - COVER_T * 0.5;
  rightStackBlock.scale.y = rightThick / stackMaxT;
  rightStackBlock.position.y = -rightThick * 0.5;
  rightBoard.position.y = -rightThick - COVER_T * 0.5;

  if (p <= 1.0) {
    // Opening front cover into Spread 1 (January)
    const theta1 = p * Math.PI;
    frontCoverHinge.visible = true;
    turnLeafHinge.visible = false;
    leftRestGroup.visible = false;

    frontCoverHinge.rotation.z = theta1;
    frontCoverInnerMat.map = spreadPageTextures[0].left;
    frontCoverInnerMat.needsUpdate = true;
    rightPageMat.map = spreadPageTextures[0].right;
    rightPageMat.needsUpdate = true;

    spreads[0].group.visible = p > 0.002;
    spreads[0].update(theta1, statePayload);
  } else {
    // Turning between spread k (1-indexed) and spread k+1
    frontCoverHinge.visible = false;
    leftRestGroup.visible = true;

    const k = Math.min(TOTAL_SPREADS - 1, Math.floor(p)); // 1..4
    const u = p - k; // 0..1
    const phi = u * Math.PI;
    const outIdx = k - 1; // 0..3
    const inIdx = k;      // 1..4

    // Static left resting page = outgoing spread's LEFT page (or incoming when u == 1)
    if (u >= 0.999) {
      turnLeafHinge.visible = false;
      leftRestPageMat.map = spreadPageTextures[inIdx].left;
      leftRestPageMat.needsUpdate = true;
      rightPageMat.map = spreadPageTextures[inIdx].right;
      rightPageMat.needsUpdate = true;

      spreads[inIdx].group.visible = true;
      spreads[inIdx].group.rotation.z = 0;
      spreads[inIdx].update(Math.PI, statePayload);
    } else if (u <= 0.001) {
      turnLeafHinge.visible = false;
      leftRestPageMat.map = spreadPageTextures[outIdx].left;
      leftRestPageMat.needsUpdate = true;
      rightPageMat.map = spreadPageTextures[outIdx].right;
      rightPageMat.needsUpdate = true;

      spreads[outIdx].group.visible = true;
      spreads[outIdx].group.rotation.z = 0;
      spreads[outIdx].update(Math.PI, statePayload);
    } else {
      // Mid-turn: leaf k rotates from 0 (+X) -> PI (-X)
      // Outgoing spread folds shut honestly on the LEFT side of the turning leaf!
      // Incoming spread unfolds honestly on the RIGHT side of the turning leaf!
      turnLeafHinge.visible = true;
      turnLeafHinge.rotation.z = phi;

      leftRestPageMat.map = spreadPageTextures[outIdx].left;
      leftRestPageMat.needsUpdate = true;
      turnLeafFrontMat.map = spreadPageTextures[outIdx].right;
      turnLeafFrontMat.needsUpdate = true;
      turnLeafBackMat.map = spreadPageTextures[inIdx].left;
      turnLeafBackMat.needsUpdate = true;
      rightPageMat.map = spreadPageTextures[inIdx].right;
      rightPageMat.needsUpdate = true;

      spreads[outIdx].group.visible = true;
      spreads[outIdx].group.rotation.z = phi;
      spreads[outIdx].update(Math.PI - phi, statePayload);

      spreads[inIdx].group.visible = true;
      spreads[inIdx].group.rotation.z = 0;
      spreads[inIdx].update(phi, statePayload);
    }
  }

  // Cloth spine rolls strictly UNDERNEATH the open gutter
  const coverSin = Math.sin(Math.min(1, p) * Math.PI * 0.5);
  const coverCos = Math.cos(Math.min(1, p) * Math.PI * 0.5);
  spineMesh.position.set(
    -spineRadius * 0.72 * coverCos,
    -(stackMaxT * 0.7 + COVER_T * 0.85) * coverSin,
    0
  );
  spineMesh.scale.set(1 + 0.35 * coverSin, 1 - 0.58 * coverSin, 1);

  lerpLightProfile(p);
  updateCameraForViewport(p);
  updateSubtitleForPos(p);

  // Sync hidden accessible controls
  const spreadBase = p > 0 ? Math.ceil(p) - 1 : 0;
  const localDeg = Math.round((p - spreadBase) * 180);
  if (foldSlider) {
    foldSlider.max = String(TOTAL_SPREADS * 180);
    foldSlider.value = String(Math.round(p * 180));
  }
  if (angleReadout) angleReadout.textContent = `${localDeg}°`;
  if (btnClose) btnClose.disabled = p <= 0.01;
  if (btnOpen) btnOpen.disabled = p >= TOTAL_SPREADS - 0.01;
}

function wakeLoop() {
  needsRender = true;
  if (ready && !isFilm && !tabHidden && !rafId) {
    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }
}

// --- Raycasting for Summer Pull-Tab & Fall Paper Wheel + Tactile Page Dragging ---
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let dragStartX = 0;
let dragStartY = 0;
let dragStartPos = 0;
let dragStartInteractive = 0;
let lastPointerX = 0;
let lastPointerTime = 0;
let pointerVelPos = 0;
let movedDuringDrag = false;

function hitTestInteractive(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  // Summer pull-tab (when on Spread 3, bookPos ~ 3)
  if (Math.abs(bookPos - 3) < 0.25 && spreads[2]?.interactiveMeshes) {
    const hits = raycaster.intersectObjects(spreads[2].interactiveMeshes, false);
    if (hits.length > 0) return 'pullTab';
  }
  // Fall paper wheel (when on Spread 4, bookPos ~ 4)
  if (Math.abs(bookPos - 4) < 0.25 && spreads[3]?.interactiveMeshes) {
    const hits = raycaster.intersectObjects(spreads[3].interactiveMeshes, false);
    if (hits.length > 0) return 'fallWheel';
  }
  return 'page';
}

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
  coverPeek = false;
  isDragging = true;
  movedDuringDrag = false;
  velocity = 0;
  pointerVelPos = 0;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  dragStartPos = bookPos;
  lastPointerX = e.clientX;
  lastPointerTime = performance.now();

  dragMode = hitTestInteractive(e.clientX, e.clientY);
  if (dragMode === 'pullTab') dragStartInteractive = summerTide;
  else if (dragMode === 'fallWheel') dragStartInteractive = fallWheel;

  canvas.classList.add('is-dragging');
  canvas.setPointerCapture?.(e.pointerId);
  wakeLoop();
});

canvas.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const now = performance.now();
  const dxTotal = e.clientX - dragStartX;
  const dyTotal = e.clientY - dragStartY;
  if (Math.hypot(dxTotal, dyTotal) > 6) movedDuringDrag = true;
  const dxStep = e.clientX - lastPointerX;
  const dtStep = Math.max(4, now - lastPointerTime) / 1000;

  if (dragMode === 'pullTab') {
    const span = Math.max(90, window.innerWidth * 0.25);
    const nextTide = Math.max(0, Math.min(1, dragStartInteractive + dxTotal / span));
    const speed01 = Math.min(1, Math.abs(nextTide - summerTide) / Math.max(0.01, dtStep));
    summerTide = nextTide;
    audio.playTabSlide(speed01);
  } else if (dragMode === 'fallWheel') {
    const span = Math.max(140, window.innerHeight * 0.35);
    // Dragging down or right turns the paper wheel forward through 2027
    const delta = (dyTotal + dxTotal * 0.4) / span;
    fallWheel = Math.max(0, Math.min(1, dragStartInteractive + delta));
    fallWheelInteracted = true;
    audio.playWheelTick(Math.floor(fallWheel * 24));
  } else {
    // Dragging LEFT turns the page forward (bookPos increases 0 -> 5); dragging RIGHT turns backward (5 -> 0)
    const dragSpan = Math.max(200, Math.min(500, window.innerWidth * 0.56));
    const nextPos = Math.max(0, Math.min(TOTAL_SPREADS, dragStartPos - dxTotal / dragSpan));
    pointerVelPos = -(dxStep / dragSpan) / dtStep;
    bookPos = nextPos;
    targetPos = bookPos;
  }

  lastPointerX = e.clientX;
  lastPointerTime = now;
  wakeLoop();
});

function finishDrag(e) {
  if (!isDragging) return;
  const mode = dragMode;
  isDragging = false;
  dragMode = 'page';
  canvas.classList.remove('is-dragging');

  if (mode === 'pullTab') {
    if (!movedDuringDrag) {
      // Tap on pull-tab toggles smoothly between low tide and high tide!
      summerTide = summerTide < 0.5 ? 0.95 : 0.1;
      audio.playTabSlide(0.5);
    }
    wakeLoop();
    return;
  }
  if (mode === 'fallWheel') {
    if (!movedDuringDrag) {
      // Tap on wheel steps forward by one lunar month (~1/12 of 2027)
      fallWheel = (fallWheel + 1 / 12) % 1;
      fallWheelInteracted = true;
      audio.playWheelTick(Math.floor(fallWheel * 24));
    }
    wakeLoop();
    return;
  }

  if (!movedDuringDrag && e && typeof e.clientX === 'number') {
    // Gentle tap on far right or left corner turns smoothly to the next / previous spread
    const fracX = e.clientX / Math.max(1, window.innerWidth);
    if (fracX > 0.72) {
      targetPos = Math.min(TOTAL_SPREADS, Math.floor(bookPos + 0.05) + 1);
      if (reducedMotion) bookPos = targetPos;
    } else if (fracX < 0.28) {
      targetPos = Math.max(0, Math.ceil(bookPos - 0.05) - 1);
      if (reducedMotion) bookPos = targetPos;
    }
  } else if (!reducedMotion && Math.abs(pointerVelPos) > 0.55) {
    velocity = Math.max(-2.2, Math.min(2.2, pointerVelPos * 0.30));
    targetPos = bookPos;
  } else {
    // Honest paper: release gently at ANY angle and it stays right where you left it!
    velocity = 0;
    targetPos = bookPos;
  }
  wakeLoop();
}

canvas.addEventListener('pointerup', finishDrag);
canvas.addEventListener('pointercancel', finishDrag);

// Hidden accessible controls (keyboard & screen-reader support)
btnOpen?.addEventListener('click', () => {
  onFirstGesture();
  coverPeek = false;
  velocity = 0;
  targetPos = Math.min(TOTAL_SPREADS, Math.floor(bookPos + 0.05) + 1);
  if (reducedMotion) bookPos = targetPos;
  wakeLoop();
});

btnClose?.addEventListener('click', () => {
  onFirstGesture();
  coverPeek = false;
  velocity = 0;
  targetPos = Math.max(0, Math.ceil(bookPos - 0.05) - 1);
  if (reducedMotion) bookPos = targetPos;
  wakeLoop();
});

foldSlider?.addEventListener('input', () => {
  onFirstGesture();
  coverPeek = false;
  velocity = 0;
  bookPos = (Number(foldSlider.value) || 0) / 180;
  targetPos = bookPos;
  wakeLoop();
});

// "Print a real one" reveals inline Letter / A4 choice
printToggle?.addEventListener('click', () => {
  const expanded = printToggle.getAttribute('aria-expanded') === 'true';
  printToggle.setAttribute('aria-expanded', String(!expanded));
  if (printChoices) printChoices.hidden = expanded;
});

soundToggle?.addEventListener('click', () => {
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

// Full keyboard navigation:
//   ArrowRight / ArrowLeft: turn page by 18 deg (Shift = 5 deg fine fold)
//   ArrowUp / ArrowDown: operate Summer pull-tab or Fall paper wheel!
//   Keys 1..5: jump directly to January / Spring / Summer / Fall / Midnight
//   Home / End: close front cover / open Midnight 2027
//   M: mute / unmute sound
window.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    velocity = 0;
    const step = (e.shiftKey ? 5 : 18) / 180;
    targetPos = Math.min(TOTAL_SPREADS, targetPos + step);
    if (reducedMotion) bookPos = targetPos;
    wakeLoop();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    velocity = 0;
    const step = (e.shiftKey ? 5 : 18) / 180;
    targetPos = Math.max(0, targetPos - step);
    if (reducedMotion) bookPos = targetPos;
    wakeLoop();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    const dir = e.key === 'ArrowUp' ? 1 : -1;
    if (Math.abs(bookPos - 3) < 0.35) {
      summerTide = Math.max(0, Math.min(1, summerTide + dir * 0.12));
      audio.playTabSlide(0.45);
      wakeLoop();
    } else if (Math.abs(bookPos - 4) < 0.35) {
      fallWheel = (fallWheel + dir * (1 / 24) + 1) % 1;
      fallWheelInteracted = true;
      audio.playWheelTick(Math.floor(fallWheel * 24));
      wakeLoop();
    } else {
      velocity = 0;
      targetPos = Math.max(0, Math.min(TOTAL_SPREADS, targetPos + dir * 0.1));
      if (reducedMotion) bookPos = targetPos;
      wakeLoop();
    }
  } else if (e.key >= '1' && e.key <= '5') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    velocity = 0;
    targetPos = Number(e.key);
    if (reducedMotion) bookPos = targetPos;
    wakeLoop();
  } else if (e.key === 'Home') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    velocity = 0;
    targetPos = 0;
    if (reducedMotion) bookPos = 0;
    wakeLoop();
  } else if (e.key === 'End') {
    e.preventDefault();
    onFirstGesture();
    coverPeek = false;
    velocity = 0;
    targetPos = TOTAL_SPREADS;
    if (reducedMotion) bookPos = TOTAL_SPREADS;
    wakeLoop();
  } else if (e.key === 'm' || e.key === 'M') {
    soundToggle?.click();
  }
});

window.addEventListener('resize', () => {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  updateCameraForViewport(bookPos);
  wakeLoop();
});

let tabHidden = document.hidden;
let rafId = 0;
let lastFrameTime = performance.now();

document.addEventListener('visibilitychange', () => {
  tabHidden = document.hidden;
  if (tabHidden) {
    audio.suspend();
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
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
  timeSec += dt;

  const prevPos = bookPos;
  let stillMoving = false;
  if (!isDragging) {
    if (coverPeek) {
      // One-time gentle cover lift by a finger's width (~20 deg) and settle back so visitors know it opens
      coverPeekElapsed += dt;
      const delay = 0.30;
      const dur = 1.35;
      if (coverPeekElapsed < delay) {
        bookPos = 0;
        targetPos = 0;
        stillMoving = true;
      } else if (coverPeekElapsed < delay + dur) {
        const u = (coverPeekElapsed - delay) / dur;
        // Smooth asymmetric lift & soft settle back down
        const lift = Math.pow(Math.sin(u * Math.PI), 1.3) * 0.11;
        bookPos = lift;
        targetPos = lift;
        stillMoving = true;
      } else {
        bookPos = 0;
        targetPos = 0;
        coverPeek = false;
      }
    } else if (Math.abs(velocity) > 0.001) {
      bookPos = Math.max(0, Math.min(TOTAL_SPREADS, bookPos + velocity * dt));
      velocity *= Math.exp(-5.5 * dt);
      if (bookPos <= 0 || bookPos >= TOTAL_SPREADS) velocity = 0;
      targetPos = bookPos;
      stillMoving = Math.abs(velocity) > 0.001;
    } else if (Math.abs(targetPos - bookPos) > 0.0008) {
      const alpha = 1 - Math.exp(-8.0 * dt);
      bookPos += (targetPos - bookPos) * alpha;
      if (Math.abs(targetPos - bookPos) < 0.001) bookPos = targetPos;
      else stillMoving = true;
    }
  } else {
    stillMoving = true;
  }

  // Always render & sync DOM on the final settling frame whenever bookPos changed!
  if (bookPos !== prevPos) needsRender = true;

  // Keep gentle bee-wire animation alive only when viewing Spring (and reducedMotion is off)
  const beesActive = !reducedMotion && !isFilm && bookPos > 1.2 && bookPos < 2.8;
  audio.update(bookPos, dt);

  if (needsRender || stillMoving || beesActive) {
    applyBookState(bookPos, dt);
    renderer.render(scene, camera);
    needsRender = false;
  }

  if (!isFilm && (stillMoving || beesActive)) {
    rafId = requestAnimationFrame(tick);
  }
}

// Deterministic external hook for frame-by-frame film rendering & testing
window.__POPUP__ = {
  setPos(pos) {
    coverPeek = false;
    velocity = 0;
    const n = Number(pos);
    bookPos = Math.max(0, Math.min(TOTAL_SPREADS, Number.isFinite(n) ? n : 0));
    targetPos = bookPos;
    if (ready) { applyBookState(bookPos, 1 / 30); renderer.render(scene, camera); }
  },
  setAngleDeg(deg) {
    const spreadBase = Math.max(0, Math.min(TOTAL_SPREADS - 1, Math.floor(Math.min(bookPos, 4.9999))));
    const d = Number(deg);
    this.setPos(spreadBase + Math.max(0, Math.min(180, Number.isFinite(d) ? d : 0)) / 180);
  },
  setTide(v) {
    const n = Number(v);
    summerTide = Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0.18));
    if (ready) { applyBookState(bookPos, 1 / 30); renderer.render(scene, camera); }
  },
  setWheel(v) {
    const n = Number(v);
    fallWheel = Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0.78));
    fallWheelInteracted = true;
    if (ready) { applyBookState(bookPos, 1 / 30); renderer.render(scene, camera); }
  },
  setTime(sec) {
    const n = Number(sec);
    timeSec = Number.isFinite(n) ? n : 0;
    if (ready) { applyBookState(bookPos, 1 / 30); renderer.render(scene, camera); }
  },
  setFrame(pos, tide, wheel, sec) {
    coverPeek = false;
    velocity = 0;
    const np = Number(pos);
    const nt = Number(tide);
    const nw = Number(wheel);
    const ns = Number(sec);
    bookPos = Math.max(0, Math.min(TOTAL_SPREADS, Number.isFinite(np) ? np : 0));
    targetPos = bookPos;
    summerTide = Math.max(0, Math.min(1, Number.isFinite(nt) ? nt : 0.18));
    fallWheel = Math.max(0, Math.min(1, Number.isFinite(nw) ? nw : 0.78));
    timeSec = Number.isFinite(ns) ? ns : 0;
    if (ready) { applyBookState(bookPos, 1 / 30); renderer.render(scene, camera); }
  },
  getPos() { return bookPos; },
  getAngleDeg() {
    const base = bookPos > 0 ? Math.ceil(bookPos) - 1 : 0;
    return (bookPos - base) * 180;
  },
  getTide() { return summerTide; },
  getWheel() { return fallWheel; },
  isReady() { return ready; },
};

// --- Bootstrap All Five Spreads ---
const loader = new THREE.TextureLoader();
const loadTex = (url) => new Promise((resolve, reject) => {
  loader.load(url, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    resolve(t);
  }, undefined, reject);
});

async function init() {
  try {
    const [
      cutouts,
      deskTex,
      janSky, janTown, janHills,
      springSky, springHorizon, springWindow, springBox, springFlowers, springBee1, springBee2,
      summerSky, summerHorizon, summerWave1, summerWave2, summerChair,
      fallSky, fallTrees, fallTreesGreen,
      midnightSky, midnightTown, midnightHills, midnightFireworks, crest2027,
    ] = await Promise.all([
      fetch('./assets/cutouts.json').then((r) => r.json()),
      loadTex('./assets/desk-linen.webp'),
      loadTex('./assets/jan-sky.webp'),
      loadTex('./assets/jan-town.webp'),
      loadTex('./assets/jan-hills.webp'),
      loadTex('./assets/spring-sky.webp'),
      loadTex('./assets/spring-horizon.webp'),
      loadTex('./assets/spring-window.webp'),
      loadTex('./assets/spring-box.webp'),
      loadTex('./assets/spring-flowers.webp'),
      loadTex('./assets/spring-bee-1.webp'),
      loadTex('./assets/spring-bee-2.webp'),
      loadTex('./assets/summer-sky.webp'),
      loadTex('./assets/summer-horizon.webp'),
      loadTex('./assets/summer-wave-1.webp'),
      loadTex('./assets/summer-wave-2.webp'),
      loadTex('./assets/summer-chair.webp'),
      loadTex('./assets/fall-sky.webp'),
      loadTex('./assets/fall-trees.webp'),
      loadTex('./assets/fall-trees-green.webp'),
      loadTex('./assets/midnight-sky.webp'),
      loadTex('./assets/midnight-town.webp'),
      loadTex('./assets/midnight-hills.webp'),
      loadTex('./assets/midnight-fireworks.webp'),
      loadTex('./assets/crest-2027.webp'),
    ]);

    deskTex.wrapS = deskTex.wrapT = THREE.MirroredRepeatWrapping;
    deskTex.repeat.set(5.5, 5.5);
    tableMat.map = deskTex;
    tableMat.needsUpdate = true;

    const assets = {
      janSky, janTown, janHills,
      springSky, springHorizon, springWindow, springBox, springFlowers, springBee1, springBee2,
      summerSky, summerHorizon, summerWave1, summerWave2, summerChair,
      fallSky, fallTrees, fallTreesGreen,
      midnightSky, midnightTown, midnightHills, midnightFireworks, crest2027,
    };

    spreads = [
      buildSpread1January(assets, cutouts, sharedMaterials),
      buildSpread2Spring(assets, cutouts, sharedMaterials),
      buildSpread3Summer(assets, cutouts, sharedMaterials),
      buildSpread4Fall(assets, cutouts, sharedMaterials),
      buildSpread5Midnight(assets, cutouts, sharedMaterials),
    ];

    spreadPageTextures = spreads.map((sp) => sliceSpreadTextures(sp.skyTex.image));
    for (const sp of spreads) {
      spreadsRoot.add(sp.group);
    }

    ready = true;
    applyBookState(bookPos, 0.016);
    renderer.render(scene, camera);

    if (!isFilm && !tabHidden && (coverPeek || (bookPos > 1.2 && bookPos < 2.8 && !reducedMotion))) {
      wakeLoop();
    }
  } catch (err) {
    console.error('Pop-up book failed to load:', err);
    showFallback();
  }
}

init();
}

bootBook();
