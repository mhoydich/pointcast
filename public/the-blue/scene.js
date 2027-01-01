/**
 * The Blue — Eye-Level Coastal Dune Three.js Scene & Interactive Stage
 *
 * Hand-painted field-guide watercolor aesthetic in early-morning El Segundo light.
 * - Eye level with the dune sand, everything past arm's length soft in marine mist
 * - Living things in large numbers moving in wind (buckwheat blooms, dune grass, sand grains, butterflies)
 * - Touch/click sand to plant coast buckwheat (E. parvifolium) or California buckwheat (E. fasciculatum)
 * - Swipe across the air to bring cool coastal rain
 * - Move close to a butterfly (or focus via tap/keyboard) and it stops and opens its wings
 * - Deterministic film mode (?film=1) and still/demo capture modes (?demo=1)
 */
import * as THREE from './vendor/three.module.min.js';
import { createWingTextures, renderFieldPlate, WING_ASPECT } from './wings.js';
import { createPlantTextures, createBuckwheatPlant, createDuneFloraField } from './plants.js';
import { createSimulation, MONTH_NAMES } from './sim.js';
import { createSoundscape } from './sound.js';

const params = new URLSearchParams(window.location.search);
const IS_FILM_MODE = params.get('film') === '1';
const IS_DEMO_MODE = params.get('demo') === '1';
const FORCE_NO_WEBGL = params.get('nowebgl') === '1';
const TIME_PARAM = params.get('time');
const HOUR_PARAM = params.get('hour');
const INITIAL_SUN_HOUR = HOUR_PARAM !== null && Number.isFinite(parseFloat(HOUR_PARAM))
  ? ((parseFloat(HOUR_PARAM) % 24) + 24) % 24
  : (TIME_PARAM === 'sunset' ? 19.25 : 7.35);
const REDUCED_MOTION_QUERY = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = REDUCED_MOTION_QUERY.matches || params.get('reduced') === '1';
if (REDUCED_MOTION_QUERY.addEventListener) {
  REDUCED_MOTION_QUERY.addEventListener('change', (e) => {
    reducedMotion = e.matches || params.get('reduced') === '1';
  });
}

if (IS_FILM_MODE) {
  document.body.classList.add('is-film-mode');
}

// Always paint the field guide specimen plate below the fold (works even without WebGL!)
const fieldPlateCanvas = document.getElementById('field-plate');
function paintPlateNow() {
  if (!fieldPlateCanvas) return;
  try {
    renderFieldPlate(fieldPlateCanvas);
  } catch (err) {
    console.warn('Field plate render warning:', err);
  }
}
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(paintPlateNow);
}
paintPlateNow();
let plateResizeTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(plateResizeTimer);
  plateResizeTimer = setTimeout(paintPlateNow, 180);
});

// ---------- Dune heightfield (shared with flora, planting, and camera) ----------

export function getSandHeight(x, z) {
  // Foreground hollow/crest around z = 0..2.2, rising softly into coastal dunes behind (z < -2)
  const backRise = Math.max(0, -z - 1.2) * 0.24;
  const swell1 = Math.sin(x * 0.34 + 0.5) * Math.cos(z * 0.28 - 0.3) * 0.24;
  const swell2 = Math.sin(x * 0.72 - z * 0.45) * 0.08;
  const ripple = Math.sin(x * 3.8 + z * 1.4 + Math.sin(z * 0.9) * 0.6) * 0.014;
  const frontDip = Math.max(0, z - 2.4) * -0.08;
  return backRise + swell1 + swell2 + ripple + frontDip;
}

// ---------- Hand-painted procedural watercolor textures ----------

function makeSeededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSandTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(202607);

  // Warm coastal parchment sand base
  ctx.fillStyle = '#ddd0ba';
  ctx.fillRect(0, 0, size, size);

  // Soft watercolor washes
  for (let i = 0; i < 42; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 45 + rng() * 110;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const warm = rng() > 0.45;
    g.addColorStop(0, warm ? 'rgba(202, 182, 152, 0.20)' : 'rgba(236, 228, 212, 0.22)');
    g.addColorStop(1, 'rgba(221, 208, 186, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wind-carved coastal sand ripples (tileable horizontally & vertically)
  for (let row = 0; row < 28; row++) {
    const baseY = (row / 28) * size;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const wave = Math.sin((x / size) * Math.PI * 4 + row * 0.7) * 5.5
        + Math.sin((x / size) * Math.PI * 2 - row * 0.4) * 3.5;
      if (x === 0) ctx.moveTo(x, baseY + wave);
      else ctx.lineTo(x, baseY + wave);
    }
    ctx.strokeStyle = 'rgba(155, 134, 108, 0.22)';
    ctx.lineWidth = 4.2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(248, 242, 230, 0.28)';
    ctx.lineWidth = 1.8;
    ctx.save();
    ctx.translate(0, -2.2);
    ctx.stroke();
    ctx.restore();
  }

  // Fine quartz sand grain & tiny coastal shell flecks
  for (let i = 0; i < 4200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const w = 1 + rng() * 1.6;
    const pick = rng();
    if (pick < 0.45) ctx.fillStyle = 'rgba(130, 112, 92, 0.22)';
    else if (pick < 0.85) ctx.fillStyle = 'rgba(252, 247, 238, 0.34)';
    else ctx.fillStyle = 'rgba(166, 132, 106, 0.24)';
    ctx.fillRect(x, y, w, w);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5.5, 5.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyBackdropTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(41109);

  // Full-dome equirectangular early-morning coastal sky (y=0 zenith +90°, y=0.50*h 0°; dune crest sits at +7.3° ≈ 0.459, phone top at +20.8° ≈ 0.384)
  // Carries cool pale periwinkle-silver sky seamlessly all the way past the top pixel of portrait phones!
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.00, '#b5c5d5');
  grad.addColorStop(0.33, '#c2d0dc');
  grad.addColorStop(0.385, '#cfd8e0');
  grad.addColorStop(0.425, '#dfe3e0');
  grad.addColorStop(0.458, '#efe6d6');
  grad.addColorStop(0.492, '#f2e4cc');
  grad.addColorStop(0.55, '#e5d8c2');
  grad.addColorStop(1.00, '#d8c9b0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft low morning sun glow peeking over the right-forward dune crest (u ≈ 0.66 maps to +X, -Z)
  const sunX = w * 0.66;
  const sunY = h * 0.452;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, h * 0.16);
  sunGrad.addColorStop(0, 'rgba(255, 247, 226, 0.72)');
  sunGrad.addColorStop(0.42, 'rgba(252, 234, 202, 0.34)');
  sunGrad.addColorStop(1, 'rgba(252, 234, 202, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, w, h);

  // Hand-painted watercolor marine cloud washes across the +6°..+28° coastal sky dome band
  for (let i = 0; i < 34; i++) {
    const cx = rng() * w;
    const cy = h * (0.33 + rng() * 0.13);
    const rx = 56 + rng() * 140;
    const ry = 8 + rng() * 18;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    const tint = rng() > 0.48 ? 'rgba(248, 243, 233, 0.24)' : 'rgba(182, 197, 212, 0.18)';
    g.addColorStop(0, tint);
    g.addColorStop(1, 'rgba(248, 243, 233, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSunsetSkyTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(71925);

  // Full-dome equirectangular Pacific sunset over El Segundo (dune crest at +7.3° ≈ 0.459, desktop top at +16.3° ≈ 0.409, phone top at +20.8° ≈ 0.384)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.00, '#4c5f78');
  grad.addColorStop(0.33, '#5d708a');
  grad.addColorStop(0.385, '#788095');
  grad.addColorStop(0.415, '#a99296');
  grad.addColorStop(0.440, '#db9b82');
  grad.addColorStop(0.464, '#f3b474');
  grad.addColorStop(0.495, '#eab782');
  grad.addColorStop(0.55, '#dca97e');
  grad.addColorStop(1.00, '#c89c78');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Low warm Pacific sun glow softly left-forward right above the dune crest (u ≈ 0.82 maps to -X, -Z)
  const sunX = w * 0.82;
  const sunY = h * 0.458;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, h * 0.16);
  sunGlow.addColorStop(0, 'rgba(255, 246, 214, 0.92)');
  sunGlow.addColorStop(0.24, 'rgba(255, 202, 132, 0.68)');
  sunGlow.addColorStop(0.58, 'rgba(238, 146, 98, 0.34)');
  sunGlow.addColorStop(1, 'rgba(222, 138, 96, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  // Soft watercolor evening marine cloud banks catching amber undersides
  for (let i = 0; i < 36; i++) {
    const cx = rng() * w;
    const cy = h * (0.34 + rng() * 0.12);
    const rx = 58 + rng() * 145;
    const ry = 7 + rng() * 17;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    const warmCloud = cy > h * 0.41;
    const tint = warmCloud
      ? 'rgba(252, 200, 144, 0.34)'
      : 'rgba(130, 128, 146, 0.22)';
    g.addColorStop(0, tint);
    g.addColorStop(1, 'rgba(232, 178, 132, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMistWispTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(9917);

  for (let i = 0; i < 9; i++) {
    const x = size * (0.25 + rng() * 0.5);
    const y = size * (0.35 + rng() * 0.3);
    const r = size * (0.22 + rng() * 0.24);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(246, 241, 230, 0.22)');
    g.addColorStop(0.6, 'rgba(235, 229, 217, 0.09)');
    g.addColorStop(1, 'rgba(235, 229, 217, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftBokehDotTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 249, 236, 0.95)');
  g.addColorStop(0.45, 'rgba(245, 232, 206, 0.45)');
  g.addColorStop(1, 'rgba(245, 232, 206, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createReticleTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.strokeStyle = 'rgba(58, 78, 108, 0.72)';
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(207, 110, 36, 0.65)';
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- 3D Articulated El Segundo Blue Butterfly Builder ----------

function createCamberedWingGeometry(width, height, hingeU, midV, mirrorX) {
  // Creates a softly cambered wing panel lying in the XY plane when wingAngle = 0 (folded upright along +Y!)
  // Wait — let's keep wing geometry super clean and intuitive:
  // When wingPivot.rotation.z = 0, the wing stands UPRIGHT along +Y (vertical closed resting pose!).
  // Forewing leading edge points toward +Z (butterfly forward), hindwing orange aurora toward -Z (tail).
  // Wing span runs from y = 0 (hinge at thorax) up to y = +width (wing tip along +Y!).
  // Wait: then rotating right wing by rotation.z = -wingAngle tilts it RIGHT (-X when forward=+Z)!
  // And rotating left wing by rotation.z = +wingAngle tilts it LEFT (+X when forward=+Z)!
  // Let's verify every axis:
  //   Butterfly forward = +Z, Up = +Y, Left = +X, Right = -X.
  //   At wingAngle = 0 (closed upright above thorax):
  //     Both wings extend along +Y (span) and Z (chord: +Z forewing apex, -Z hindwing aurora).
  //     Right wing sits at x = -0.002; its INWARD face (+X normal) is DORSAL, its OUTWARD face (-X normal) is VENTRAL!
  //     Left wing sits at x = +0.002; its INWARD face (-X normal) is DORSAL, its OUTWARD face (+X normal) is VENTRAL!
  //   When right wing rotates around +Z by rotation.z = +wingAngle? WAIT — check right-hand rule around +Z!
  //     Thumb along +Z: fingers curl from +X toward +Y, and from +Y toward -X!
  //     YES!! Rotating vector (0, 1, 0) around +Z by angle +theta gives (-sin(theta), cos(theta), 0)!
  //     At theta = +pi/2: (0, 1, 0) -> (-1, 0, 0) = RIGHT side!
  //     And the +X normal (inward dorsal face of right wing) rotates to (cos(theta), sin(theta), 0) -> (0, +1, 0) = UP (+Y)!!
  //     Meanwhile, for the LEFT wing, rotating around +Z by -theta:
  //     (0, 1, 0) -> (+sin(theta), cos(theta), 0) -> (+1, 0, 0) = LEFT side!
  //     And the -X normal (inward dorsal face of left wing) rotates to (-cos(theta), sin(theta), 0) -> (0, +1, 0) = UP (+Y)!!
  //   THAT MATH IS 100% AIRTIGHT!!

  const segSpan = 6;
  const segChord = 6;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= segChord; iy++) {
    const vCanvas = iy / segChord; // 0 = bottom (hindwing), 1 = top (forewing)
    const zCoord = (vCanvas - (1 - midV)) * height; // +Z = forewing top, -Z = hindwing bottom
    for (let ix = 0; ix <= segSpan; ix++) {
      const uCanvas = ix / segSpan; // 0 = left/hinge edge of wing canvas, 1 = wing tip
      const spanDist = (uCanvas - hingeU) * width;
      // Subtle organic wing camber curving slightly outward toward ventral
      const camber = Math.sin(uCanvas * Math.PI) * Math.sin(vCanvas * Math.PI) * 0.0055 * (mirrorX ? 1 : -1);
      positions.push(camber, spanDist, zCoord);
      uvs.push(uCanvas, vCanvas);
    }
  }

  for (let iy = 0; iy < segChord; iy++) {
    for (let ix = 0; ix < segSpan; ix++) {
      const a = iy * (segSpan + 1) + ix;
      const b = a + 1;
      const c = a + (segSpan + 1);
      const d = c + 1;
      if (mirrorX) {
        // Left wing: dorsal faces -X, ventral faces +X
        indices.push(a, c, b, b, c, d);
      } else {
        // Right wing: dorsal faces +X, ventral faces -X
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createWingMaterialPair(dorsalCanvas, ventralCanvas) {
  const dorsalTex = new THREE.CanvasTexture(dorsalCanvas);
  dorsalTex.colorSpace = THREE.SRGBColorSpace;
  dorsalTex.anisotropy = 4;

  const ventralTex = new THREE.CanvasTexture(ventralCanvas);
  ventralTex.colorSpace = THREE.SRGBColorSpace;
  ventralTex.anisotropy = 4;

  const dorsalMat = new THREE.MeshLambertMaterial({
    map: dorsalTex,
    transparent: true,
    alphaTest: 0.22,
    side: THREE.FrontSide,
    emissive: new THREE.Color('#1d2432'),
    emissiveIntensity: 0.14,
  });

  const ventralMat = new THREE.MeshLambertMaterial({
    map: ventralTex,
    transparent: true,
    alphaTest: 0.22,
    side: THREE.BackSide,
    emissive: new THREE.Color('#2a2620'),
    emissiveIntensity: 0.12,
  });

  return { dorsalMat, ventralMat };
}

function createAntennaTexture() {
  // TubeGeometry runs U along the length of the antenna and V around circumference!
  // So zebra rings MUST run vertically across X (U axis), with a dark club + tiny pale tip at right end (U -> 1).
  const w = 256;
  const h = 16;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const shaftEnd = 212;
  const segments = 26;
  for (let i = 0; i < segments; i++) {
    const x0 = (i / segments) * shaftEnd;
    const sw = shaftEnd / segments + 0.6;
    ctx.fillStyle = i % 2 === 0 ? '#231f1d' : '#f1ede4';
    ctx.fillRect(x0, 0, sw, h);
  }
  // Dark clubbed tip with subtle warm ivory apex
  ctx.fillStyle = '#201c1a';
  ctx.fillRect(shaftEnd, 0, 36, h);
  ctx.fillStyle = '#e8dfd0';
  ctx.fillRect(248, 0, 8, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBodyFurTexture(isMale) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(isMale ? 3011 : 4022);

  // Soft vertical dorsal-to-ventral gradient (fuzzy slate-blue/brown top, pale ash-white belly)
  const g = ctx.createLinearGradient(0, 0, 0, size);
  if (isMale) {
    g.addColorStop(0.0, '#4f688a');
    g.addColorStop(0.45, '#6880a2');
    g.addColorStop(0.72, '#9ca7b4');
    g.addColorStop(1.0, '#ddd9cf');
  } else {
    g.addColorStop(0.0, '#453b35');
    g.addColorStop(0.48, '#5c5048');
    g.addColorStop(0.74, '#9e978e');
    g.addColorStop(1.0, '#ddd8ce');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Subtle abdominal segments + silky downy hair strokes
  for (let i = 0; i < 6; i++) {
    const x = (i + 0.5) * (size / 6);
    ctx.fillStyle = 'rgba(28, 25, 24, 0.14)';
    ctx.fillRect(x, 0, 2.2, size * 0.72);
  }
  for (let i = 0; i < 480; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 4 + rng() * 10;
    ctx.strokeStyle = rng() > 0.45
      ? (isMale ? 'rgba(182, 202, 228, 0.34)' : 'rgba(176, 162, 148, 0.28)')
      : 'rgba(34, 30, 28, 0.20)';
    ctx.lineWidth = 0.8 + rng() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 3, y + len * 0.45);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createThoraxDownTexture(isMale) {
  // Translucent feathered tuft of fine silky hairs along dorsal thorax & abdomen base
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rng = makeSeededRng(isMale ? 9112 : 9223);
  for (let i = 0; i < 220; i++) {
    const x = 18 + rng() * 92;
    const y = 36 + rng() * 58;
    const angle = -Math.PI * 0.5 + (rng() - 0.5) * 1.1;
    const len = 10 + rng() * 24;
    ctx.strokeStyle = isMale
      ? (rng() > 0.35 ? 'rgba(136, 162, 198, 0.52)' : 'rgba(218, 224, 232, 0.46)')
      : (rng() > 0.35 ? 'rgba(128, 114, 102, 0.48)' : 'rgba(166, 174, 184, 0.36)');
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createButterflyRigFactory(wingData) {
  const maleMats = createWingMaterialPair(wingData.maleDorsal, wingData.ventral);
  const femaleMats = createWingMaterialPair(wingData.femaleDorsal, wingData.ventral);

  // Thumbnail-sized butterfly scaled gently for warm eye-level & macro readability
  const wingHeight = 0.088;
  const wingWidth = wingHeight * WING_ASPECT;
  const rightGeom = createCamberedWingGeometry(wingWidth, wingHeight, wingData.hingeU, wingData.midV, false);
  const leftGeom = createCamberedWingGeometry(wingWidth, wingHeight, wingData.hingeU, wingData.midV, true);

  // Natural tapered insect thorax & slender pointed abdomen via LatheGeometry
  const thoraxGeom = new THREE.SphereGeometry(0.0068, 12, 10);
  thoraxGeom.scale(0.86, 0.88, 1.85);

  const abdPts = [
    new THREE.Vector2(0.0002, 0.0),
    new THREE.Vector2(0.0022, 0.004),
    new THREE.Vector2(0.0042, 0.012),
    new THREE.Vector2(0.0048, 0.022),
    new THREE.Vector2(0.0040, 0.030),
    new THREE.Vector2(0.0020, 0.034),
  ];
  const abdomenGeom = new THREE.LatheGeometry(abdPts, 10);
  abdomenGeom.rotateX(Math.PI / 2); // tip points toward -Z? rotateX(+PI/2) maps +Y -> +Z, so y=0 (tip) is at z=0, y=0.034 (base) at +Z!
  abdomenGeom.translate(0, 0, -0.033);

  const headGeom = new THREE.SphereGeometry(0.0046, 10, 8);
  headGeom.scale(1.05, 0.92, 0.88);
  // Subtle natural compound eyes (small dark beads with a whisper-thin pale edge, NOT cartoon balls)
  const eyeGeom = new THREE.SphereGeometry(0.0021, 8, 6);
  const eyeRingGeom = new THREE.TorusGeometry(0.0020, 0.00038, 6, 14);

  // Delicate curved zebra-ringed antennae with slight teardrop club at the tip
  function buildAntennaGeom(side) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.0016, 0.0028, 0.0185),
      new THREE.Vector3(side * 0.0075, 0.0078, 0.031),
      new THREE.Vector3(side * 0.0145, 0.0128, 0.043),
      new THREE.Vector3(side * 0.0172, 0.0142, 0.047),
    ]);
    const g = new THREE.TubeGeometry(curve, 14, 0.00072, 6, false);
    // Gently thicken the terminal club at the last 20% of U
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      if (u > 0.80) {
        const cPt = curve.getPoint(Math.min(1, u));
        const swell = 1.0 + Math.sin(((u - 0.80) / 0.20) * Math.PI) * 0.95;
        pos.setXYZ(
          i,
          cPt.x + (pos.getX(i) - cPt.x) * swell,
          cPt.y + (pos.getY(i) - cPt.y) * swell,
          cPt.z + (pos.getZ(i) - cPt.z) * swell
        );
      }
    }
    g.computeVertexNormals();
    return g;
  }

  const antGeomR = buildAntennaGeom(-1);
  const antGeomL = buildAntennaGeom(1);
  const antMat = new THREE.MeshLambertMaterial({ map: createAntennaTexture() });

  const maleBodyMat = new THREE.MeshLambertMaterial({ map: createBodyFurTexture(true) });
  const femaleBodyMat = new THREE.MeshLambertMaterial({ map: createBodyFurTexture(false) });
  const maleDownMat = new THREE.MeshBasicMaterial({
    map: createThoraxDownTexture(true),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const femaleDownMat = new THREE.MeshBasicMaterial({
    map: createThoraxDownTexture(false),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const downPlaneGeom = new THREE.PlaneGeometry(0.022, 0.026);
  const eyeMat = new THREE.MeshLambertMaterial({ color: '#1a1716' });
  const eyeRingMat = new THREE.MeshLambertMaterial({ color: '#e6e2d8' });
  const legMat = new THREE.MeshLambertMaterial({ color: '#d7d3c8' });
  const legGeom = new THREE.CylinderGeometry(0.00048, 0.00032, 0.015, 4);

  return function createButterflyMesh(sex) {
    const root = new THREE.Group();
    const mats = sex === 'male' ? maleMats : femaleMats;
    const bodyMat = sex === 'male' ? maleBodyMat : femaleBodyMat;
    const downMat = sex === 'male' ? maleDownMat : femaleDownMat;

    const thorax = new THREE.Mesh(thoraxGeom, bodyMat);
    thorax.position.set(0, 0.0045, 0.004);
    root.add(thorax);

    // Silky downy hairs along dorsal thorax (authentic lycaenid fuzzy collar)
    const downA = new THREE.Mesh(downPlaneGeom, downMat);
    downA.position.set(0, 0.010, -0.002);
    downA.rotation.x = -Math.PI / 2;
    root.add(downA);

    const abdomen = new THREE.Mesh(abdomenGeom, bodyMat);
    abdomen.position.set(0, 0.0025, 0.002);
    abdomen.rotation.x = -0.10;
    root.add(abdomen);

    const head = new THREE.Mesh(headGeom, bodyMat);
    head.position.set(0, 0.0048, 0.0175);
    root.add(head);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeom, eyeMat);
      eye.position.set(side * 0.0040, 0.0052, 0.0185);
      root.add(eye);
      const ring = new THREE.Mesh(eyeRingGeom, eyeRingMat);
      ring.position.set(side * 0.0038, 0.0052, 0.0185);
      ring.rotation.y = Math.PI / 2;
      root.add(ring);
    }

    root.add(new THREE.Mesh(antGeomR, antMat));
    root.add(new THREE.Mesh(antGeomL, antMat));

    // Fine pale legs tucked gracefully beneath thorax
    for (let i = 0; i < 3; i++) {
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(legGeom, legMat);
        leg.position.set(side * 0.0042, -0.0045, 0.010 - i * 0.0062);
        leg.rotation.z = side * 0.24;
        leg.rotation.x = (1 - i) * 0.18;
        root.add(leg);
      }
    }

    // Right wing pivot (-X side)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(-0.0028, 0.0072, 0.004);
    const rightDorsal = new THREE.Mesh(rightGeom, mats.dorsalMat);
    const rightVentral = new THREE.Mesh(rightGeom, mats.ventralMat);
    rightVentral.position.x = -0.0005;
    rightPivot.add(rightDorsal, rightVentral);
    root.add(rightPivot);

    // Left wing pivot (+X side)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(0.0028, 0.0072, 0.004);
    const leftDorsal = new THREE.Mesh(leftGeom, mats.dorsalMat);
    const leftVentral = new THREE.Mesh(leftGeom, mats.ventralMat);
    leftVentral.position.x = 0.0005;
    leftPivot.add(leftDorsal, leftVentral);
    root.add(leftPivot);

    return {
      root,
      rightPivot,
      leftPivot,
      setWingAngle(angleRad) {
        rightPivot.rotation.z = angleRad;
        leftPivot.rotation.z = -angleRad;
      },
    };
  };
}

// ---------- WebGL availability check & graceful still fallback ----------

function activateFallbackStill() {
  const canvas = document.getElementById('dune-canvas');
  const fallback = document.getElementById('fallback-still');
  const controlsBar = document.querySelector('.controls-bar');
  const hint = document.getElementById('gesture-hint');
  const seasonEl = document.getElementById('season-readout');
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;
  if (controlsBar) controlsBar.hidden = true;
  if (hint) hint.hidden = true;
  if (seasonEl) seasonEl.hidden = true;
}

function testWebGLSupport(canvas) {
  if (FORCE_NO_WEBGL) return false;
  try {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })
      || canvas.getContext('webgl', { antialias: true, alpha: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

// ---------- Main scene bootstrap ----------

const canvas = document.getElementById('dune-canvas');
const stageWrap = document.getElementById('stage-wrap');
const seasonReadout = document.getElementById('season-readout');
const stageToast = document.getElementById('stage-toast');
const gestureHint = document.getElementById('gesture-hint');
const seedParvBtn = document.getElementById('seed-parv');
const seedFascBtn = document.getElementById('seed-fasc');
const rainBtn = document.getElementById('rain-btn');
const closeupBtn = document.getElementById('closeup-btn');
const pauseBtn = document.getElementById('pause-btn');
const soundBtn = document.getElementById('sound-btn');

if (!canvas || !testWebGLSupport(canvas)) {
  activateFallbackStill();
} else {
  initDuneScene();
}

function initDuneScene() {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: IS_FILM_MODE || IS_DEMO_MODE,
  });
  renderer.setPixelRatio(IS_FILM_MODE ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color('#eae3d5');
  scene.background = fogColor;
  // Soft coastal marine layer fog — everything past arm's length turns painterly & soft
  scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.088);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.03, 45);
  // Eye level with the sand: low coastal horizon looking slightly across the crest
  const baseCamPos = new THREE.Vector3(0.0, 0.56, 3.05);
  const baseCamLook = new THREE.Vector3(0.0, 0.30, -0.45);
  camera.position.copy(baseCamPos);
  camera.lookAt(baseCamLook);

  // Early-morning coastal light: warm soft key from low right-rear + pearly sky hemisphere fill
  const hemiLight = new THREE.HemisphereLight('#dfe8f0', '#cdb899', 1.18);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#fff0d4', 1.28);
  sunLight.position.set(5.5, 4.2, -3.5);
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight('#c5d7ea', 0.45);
  rimLight.position.set(-4.0, 2.5, 3.5);
  scene.add(rimLight);

  // Full closed watercolor sky dome wrapping 360° smoothly up to zenith (never stops with a top rim on phones!)
  const skyGeom = new THREE.SphereGeometry(28, 36, 24);
  const skyTex = createSkyBackdropTexture();
  const skyMat = new THREE.MeshBasicMaterial({
    map: skyTex,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const skyBackdrop = new THREE.Mesh(skyGeom, skyMat);
  skyBackdrop.position.set(0, 0, 0);
  scene.add(skyBackdrop);

  const sunsetSkyGeom = new THREE.SphereGeometry(27.5, 36, 24);
  const sunsetSkyTex = createSunsetSkyTexture();
  const sunsetSkyMat = new THREE.MeshBasicMaterial({
    map: sunsetSkyTex,
    side: THREE.BackSide,
    transparent: true,
    opacity: 0,
    fog: false,
    depthWrite: false,
  });
  const sunsetSkyBackdrop = new THREE.Mesh(sunsetSkyGeom, sunsetSkyMat);
  sunsetSkyBackdrop.position.set(0, 0, 0);
  scene.add(sunsetSkyBackdrop);

  // Sculpted eye-level coastal sand dune mesh
  const sandGeom = new THREE.PlaneGeometry(24, 22, 96, 88);
  sandGeom.rotateX(-Math.PI / 2);
  const posAttr = sandGeom.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    posAttr.setY(i, getSandHeight(x, z));
  }
  sandGeom.computeVertexNormals();
  const sandTex = createSandTexture();
  const sandMat = new THREE.MeshLambertMaterial({
    map: sandTex,
    color: new THREE.Color('#f4ede0'),
  });
  const sandMesh = new THREE.Mesh(sandGeom, sandMat);
  sandMesh.name = 'dune-sand';
  scene.add(sandMesh);

  // Foreground coastal dune details so bare sand feels genuinely alive on both 390px phone and wide desktop:
  // delicate winding lizard & shorebird tracks, a half-buried ribbed coastal shell, a tiny snail shell, and driftwood twigs
  (function buildDuneGroundDetails() {
    const detailsGroup = new THREE.Group();
    detailsGroup.name = 'dune-ground-details';

    // 1. Soft curving dune-lizard trail (tail-drag + paired tiny prints) crossing right through the portrait phone foreground
    const trackCanvas = document.createElement('canvas');
    trackCanvas.width = 512;
    trackCanvas.height = 128;
    const tctx = trackCanvas.getContext('2d');
    const trng = makeSeededRng(33918);
    // Faint sinuous tail-drag line
    tctx.beginPath();
    for (let x = 12; x <= 500; x += 6) {
      const y = 64 + Math.sin(x * 0.045) * 9;
      if (x === 12) tctx.moveTo(x, y);
      else tctx.lineTo(x, y);
    }
    tctx.strokeStyle = 'rgba(122, 102, 76, 0.32)';
    tctx.lineWidth = 3.0;
    tctx.stroke();

    // Paired tiny dune-lizard footprints on either side of the sinuous trail (sunlit rim + cool hollow)
    for (let i = 0; i < 24; i++) {
      const u = (i + 0.5) / 24;
      const fade = Math.sin(u * Math.PI);
      const x = 18 + u * 474;
      const side = i % 2 === 0 ? -1 : 1;
      const y = 64 + Math.sin(x * 0.045) * 9 + side * (16 + trng() * 5);
      // Shadow depression
      tctx.fillStyle = `rgba(104, 86, 62, ${(0.44 * fade).toFixed(3)})`;
      tctx.beginPath();
      tctx.ellipse(x, y, 5.2, 3.0, side * 0.45, 0, Math.PI * 2);
      tctx.fill();
      // Tiny toe ticks
      for (let t = -1; t <= 1; t++) {
        tctx.beginPath();
        tctx.moveTo(x, y);
        tctx.lineTo(x + 5.8, y + t * 3.2 + side * 1.5);
        tctx.strokeStyle = `rgba(100, 84, 62, ${(0.36 * fade).toFixed(3)})`;
        tctx.lineWidth = 1.4;
        tctx.stroke();
      }
      // Warm sunlit sand lip beside print
      tctx.fillStyle = `rgba(252, 246, 232, ${(0.40 * fade).toFixed(3)})`;
      tctx.beginPath();
      tctx.ellipse(x - 1.6, y - 1.5, 4.2, 2.0, side * 0.4, 0, Math.PI * 2);
      tctx.fill();
    }

    const trackTex = new THREE.CanvasTexture(trackCanvas);
    trackTex.colorSpace = THREE.SRGBColorSpace;
    const trackGeo = new THREE.PlaneGeometry(1.95, 0.42, 28, 4);
    trackGeo.rotateX(-Math.PI / 2);
    trackGeo.rotateY(-0.62);
    const tp = trackGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const wx = tp.getX(i) + 0.02;
      const wz = tp.getZ(i) + 1.26 + Math.sin(wx * 2.2) * 0.09;
      tp.setXYZ(i, wx, getSandHeight(wx, wz) + 0.004, wz);
    }
    trackGeo.computeVertexNormals();
    const trackMat = new THREE.MeshBasicMaterial({
      map: trackTex,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    detailsGroup.add(new THREE.Mesh(trackGeo, trackMat));

    // Second delicate set of three-toed shorebird tracks visible on both phone and desktop
    const birdCanvas = document.createElement('canvas');
    birdCanvas.width = 256;
    birdCanvas.height = 96;
    const bctx = birdCanvas.getContext('2d');
    for (let i = 0; i < 8; i++) {
      const u = (i + 0.5) / 8;
      const fade = Math.sin(u * Math.PI);
      const x = 18 + u * 220;
      const y = 48 + (i % 2 === 0 ? -9 : 9);
      bctx.strokeStyle = `rgba(108, 90, 66, ${(0.40 * fade).toFixed(3)})`;
      bctx.lineWidth = 2.0;
      for (const ang of [-0.48, 0, 0.48]) {
        bctx.beginPath();
        bctx.moveTo(x - 4, y);
        bctx.lineTo(x + Math.cos(ang) * 9.5, y + Math.sin(ang) * 9.5);
        bctx.stroke();
      }
    }
    const birdTex = new THREE.CanvasTexture(birdCanvas);
    birdTex.colorSpace = THREE.SRGBColorSpace;
    const birdGeo = new THREE.PlaneGeometry(1.25, 0.30, 16, 2);
    birdGeo.rotateX(-Math.PI / 2);
    birdGeo.rotateY(0.54);
    const bp = birdGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const wx = bp.getX(i) - 0.14;
      const wz = bp.getZ(i) + 1.06;
      bp.setXYZ(i, wx, getSandHeight(wx, wz) + 0.004, wz);
    }
    const birdMat = new THREE.MeshBasicMaterial({
      map: birdTex,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    detailsGroup.add(new THREE.Mesh(birdGeo, birdMat));

    // 2. Half-buried sun-bleached coastal clam shell with fine concentric growth lines following the curve
    const shellTexCanvas = document.createElement('canvas');
    shellTexCanvas.width = 256;
    shellTexCanvas.height = 256;
    const sctx = shellTexCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(128, 228, 12, 128, 136, 178);
    sg.addColorStop(0.0, '#c7b8a3');
    sg.addColorStop(0.28, '#e8dfd0');
    sg.addColorStop(0.68, '#f6f0e4');
    sg.addColorStop(0.92, '#e6dccb');
    sg.addColorStop(1.0, '#cfc1ac');
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 256, 256);

    // Fine concentric coastal growth lines following the smooth curved shell margin (no crossing net!)
    const shRng = makeSeededRng(81421);
    let r = 20;
    while (r <= 212) {
      const step = 4.2 + shRng() * 5.2;
      const major = shRng() > 0.72;
      // Subtle dark growth ridge + pale sunlit lip right beside it
      sctx.strokeStyle = major
        ? `rgba(128, 108, 86, ${(0.24 + shRng() * 0.14).toFixed(3)})`
        : `rgba(146, 128, 106, ${(0.12 + shRng() * 0.10).toFixed(3)})`;
      sctx.lineWidth = major ? 1.55 : 0.9;
      sctx.beginPath();
      sctx.ellipse(128, 232, r * 1.06, r * 0.94, 0, Math.PI * 1.05, Math.PI * 1.95);
      sctx.stroke();

      sctx.strokeStyle = `rgba(255, 251, 242, ${(major ? 0.34 : 0.18).toFixed(3)})`;
      sctx.lineWidth = major ? 1.0 : 0.65;
      sctx.beginPath();
      sctx.ellipse(128, 232, (r + 1.5) * 1.06, (r + 1.5) * 0.94, 0, Math.PI * 1.05, Math.PI * 1.95);
      sctx.stroke();

      r += step;
    }
    const shellTex = new THREE.CanvasTexture(shellTexCanvas);
    shellTex.colorSpace = THREE.SRGBColorSpace;

    // Smooth sculpted domed coastal clam half-shell with planar hinge-aligned UVs so growth rings follow the curve
    const shellGeo = new THREE.SphereGeometry(0.062, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const spAttr = shellGeo.attributes.position;
    const suvAttr = shellGeo.attributes.uv;
    for (let i = 0; i < spAttr.count; i++) {
      const x = spAttr.getX(i);
      const y = spAttr.getY(i);
      const z = spAttr.getZ(i);
      // Smooth fan-taper toward the umbo hinge (z < 0) without artificial ribbed grid distortion
      const taper = z < 0 ? 0.72 : 1.04;
      const nx = x * taper;
      const ny = y * 0.48;
      const nz = z * 1.12;
      spAttr.setXYZ(i, nx, ny, nz);
      // Planar top-down UVs mapping umbo hinge (-Z) cleanly to bottom center of texture (u=0.5, v=0.09)
      const u = Math.max(0.02, Math.min(0.98, 0.5 + nx / 0.145));
      const v = Math.max(0.02, Math.min(0.98, 0.09 + (nz + 0.066) / 0.148));
      suvAttr.setXY(i, u, v);
    }
    shellGeo.computeVertexNormals();
    const shellMat = new THREE.MeshLambertMaterial({
      map: shellTex,
      side: THREE.DoubleSide,
      emissive: 0x26201a,
      emissiveIntensity: 0.16,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    const sx = 0.19;
    const sz = 1.50;
    shellMesh.position.set(sx, getSandHeight(sx, sz) - 0.006, sz);
    shellMesh.rotation.set(0.32, -0.58, 0.14);
    detailsGroup.add(shellMesh);

    // Subtle soft sand shadow puddle tucked under the shell
    const shShadowCanvas = document.createElement('canvas');
    shShadowCanvas.width = 64;
    shShadowCanvas.height = 64;
    const ssCtx = shShadowCanvas.getContext('2d');
    const ssg = ssCtx.createRadialGradient(32, 32, 4, 32, 32, 30);
    ssg.addColorStop(0, 'rgba(92, 76, 56, 0.38)');
    ssg.addColorStop(1, 'rgba(92, 76, 56, 0)');
    ssCtx.fillStyle = ssg;
    ssCtx.fillRect(0, 0, 64, 64);
    const shShadowTex = new THREE.CanvasTexture(shShadowCanvas);
    const shShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.15),
      new THREE.MeshBasicMaterial({ map: shShadowTex, transparent: true, depthWrite: false })
    );
    shShadow.rotation.x = -Math.PI / 2;
    shShadow.position.set(sx - 0.015, getSandHeight(sx, sz) + 0.003, sz + 0.012);
    detailsGroup.add(shShadow);

    // 3. Smaller weathered moon-snail shell + sun-bleached coastal twigs & pebbles (central phone + wide desktop)
    const snailGeo = new THREE.SphereGeometry(0.026, 12, 10);
    snailGeo.scale(1.15, 0.78, 0.96);
    const snailMesh = new THREE.Mesh(snailGeo, new THREE.MeshLambertMaterial({ color: '#e4d9c6' }));
    const nx = -0.66;
    const nz = 1.62;
    snailMesh.position.set(nx, getSandHeight(nx, nz) + 0.006, nz);
    snailMesh.rotation.set(0.2, 0.9, -0.3);
    detailsGroup.add(snailMesh);

    // Sun-bleached silver-tan coastal driftwood twigs (one inside portrait phone cone, two wider for desktop)
    const twigMat = new THREE.MeshLambertMaterial({ color: '#94836e' });
    const twigDefs = [
      { x: -0.19, z: 1.56, len: 0.15, rotY: 0.52 },
      { x: 0.76, z: 1.40, len: 0.14, rotY: -0.88 },
      { x: -0.88, z: 1.18, len: 0.18, rotY: 1.15 },
    ];
    for (const tw of twigDefs) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-tw.len * 0.5, 0.003, 0),
        new THREE.Vector3(0, 0.009, 0.014),
        new THREE.Vector3(tw.len * 0.5, 0.002, -0.008),
      ]);
      const tMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 6, 0.0038, 4, false), twigMat);
      tMesh.position.set(tw.x, getSandHeight(tw.x, tw.z), tw.z);
      tMesh.rotation.y = tw.rotY;
      detailsGroup.add(tMesh);
    }

    const pebbleGeo = new THREE.IcosahedronGeometry(0.012, 1);
    const pebbleColors = ['#b7aa96', '#9d9386', '#cfc4b2', '#8f877d'];
    const pebbleCoords = [
      [-0.24, 1.38], [0.06, 1.64], [0.28, 1.34], [-0.08, 1.46], [0.56, 1.48], [-0.52, 1.52], [0.76, 1.68], [-0.82, 1.45],
    ];
    pebbleCoords.forEach(([px, pz], idx) => {
      const pm = new THREE.Mesh(
        pebbleGeo,
        new THREE.MeshLambertMaterial({ color: pebbleColors[idx % pebbleColors.length] })
      );
      pm.scale.set(0.8 + (idx % 3) * 0.35, 0.45 + (idx % 2) * 0.2, 0.75 + ((idx + 1) % 3) * 0.28);
      pm.position.set(px, getSandHeight(px, pz) + 0.002, pz);
      pm.rotation.y = idx * 1.1;
      detailsGroup.add(pm);
    });

    scene.add(detailsGroup);
  })();

  // Soft marine mist ribbons drifting slowly past arm's length
  const mistTex = createMistWispTexture();
  const mistWisps = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: mistTex,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      fog: false,
    });
    const sp = new THREE.Sprite(mat);
    const z = -4.2 - (i % 4) * 2.1;
    const x = ((i * 2.7) % 10) - 5.0;
    const y = getSandHeight(x, z) + 0.65 + (i % 3) * 0.45;
    sp.position.set(x, y, z);
    sp.scale.set(5.4 + (i % 3) * 1.8, 1.7 + (i % 2) * 0.6, 1);
    scene.add(sp);
    mistWisps.push({ sprite: sp, baseX: x, speed: 0.08 + (i % 3) * 0.03, baseOpacity: 0.28 + (i % 3) * 0.06 });
  }

  // Botanical assets & living coastal dune flora field
  const plantTextures = createPlantTextures();
  const floraField = createDuneFloraField(plantTextures, getSandHeight, sandTex);
  scene.add(floraField.group);

  // Wind-blown coastal sand grains & sunlit pollen/mist motes
  const moteCount = 220;
  const motePositions = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount * 3);
  const moteRng = makeSeededRng(7319);
  for (let i = 0; i < moteCount; i++) {
    const x = (moteRng() - 0.5) * 8.5;
    const z = -4.5 + moteRng() * 7.2;
    const hOff = 0.03 + Math.pow(moteRng(), 1.8) * 1.15;
    motePositions[i * 3] = x;
    motePositions[i * 3 + 1] = getSandHeight(x, z) + hOff;
    motePositions[i * 3 + 2] = z;
    moteSeeds[i * 3] = hOff;
    moteSeeds[i * 3 + 1] = 0.5 + moteRng() * 1.1; // drift speed factor
    moteSeeds[i * 3 + 2] = moteRng() * Math.PI * 2;
  }
  const moteGeom = new THREE.BufferGeometry();
  moteGeom.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    map: createSoftBokehDotTexture(),
    size: 0.055,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    color: '#fff6e4',
  });
  const motePoints = new THREE.Points(moteGeom, moteMat);
  scene.add(motePoints);

  // Wind-slanted coastal rain streaks
  const rainCount = 340;
  const rainPositions = new Float32Array(rainCount * 6);
  const rainDrops = [];
  const rainRng = makeSeededRng(50821);
  for (let i = 0; i < rainCount; i++) {
    rainDrops.push({
      x: (rainRng() - 0.5) * 9.0,
      y: rainRng() * 3.6,
      z: -4.5 + rainRng() * 7.5,
      speed: 4.8 + rainRng() * 2.4,
      len: 0.16 + rainRng() * 0.14,
    });
  }
  const rainGeom = new THREE.BufferGeometry();
  rainGeom.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: '#c7d5de',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeom, rainMat);
  rainLines.visible = false;
  scene.add(rainLines);

  // Tactile planting sand puffs (ephemeral ring of falling sand grains when planting)
  const sandPuffs = [];
  const puffGeom = new THREE.SphereGeometry(0.011, 5, 4);
  const puffMat = new THREE.MeshLambertMaterial({ color: '#d7c3a3', transparent: true, opacity: 0.85 });

  function spawnSandPuff(x, z) {
    const baseY = getSandHeight(x, z) + 0.02;
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(puffGeom, puffMat);
      const a = (i / 12) * Math.PI * 2 + (i % 3) * 0.2;
      const spd = 0.25 + (i % 4) * 0.12;
      m.position.set(x, baseY, z);
      scene.add(m);
      sandPuffs.push({
        mesh: m,
        vx: Math.cos(a) * spd,
        vy: 0.42 + (i % 3) * 0.18,
        vz: Math.sin(a) * spd,
        age: 0,
        life: 0.65,
      });
    }
  }

  // Keyboard planting reticle on sand
  const reticleMat = new THREE.MeshBasicMaterial({
    map: createReticleTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const reticleMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), reticleMat);
  reticleMesh.rotation.x = -Math.PI / 2;
  const reticlePos = { x: 0, z: 0.55 };
  reticleMesh.position.set(reticlePos.x, getSandHeight(reticlePos.x, reticlePos.z) + 0.015, reticlePos.z);
  scene.add(reticleMesh);
  let keyboardMode = false;

  // Hand-painted El Segundo blue wing textures & 3D rig factory
  const wingData = createWingTextures(IS_FILM_MODE ? 1024 : 512);
  const createButterflyMesh = createButterflyRigFactory(wingData);

  // Ecological simulation + coastal soundscape
  const sim = createSimulation({
    seed: 20261226,
    duneRadius: 2.35,
    minPlantSpacing: 0.56,
  });
  const sound = createSoundscape();

  // Live maps of Three.js plant & butterfly visuals synced to sim.state
  const plantVisuals = new Map();
  const butterflyVisuals = new Map();

  function syncPlants(time, wind) {
    // Add visuals for any newly planted shrubs
    const activeIds = new Set();
    for (const p of sim.state.plants) {
      activeIds.add(p.id);
      let vis = plantVisuals.get(p.id);
      if (!vis) {
        const y = getSandHeight(p.x, p.z);
        vis = createBuckwheatPlant({
          species: p.species,
          seed: p.seed,
          position: new THREE.Vector3(p.x, y, p.z),
          textures: plantTextures,
          getSandHeight,
        });
        scene.add(vis.group);
        plantVisuals.set(p.id, vis);
      }
      vis.update(p, time, wind);
    }
    for (const [id, vis] of plantVisuals) {
      if (!activeIds.has(id)) {
        scene.remove(vis.group);
        plantVisuals.delete(id);
      }
    }
  }

  function perchLookup(plantOrId, perchIdx) {
    const plantId = typeof plantOrId === 'object' && plantOrId !== null ? plantOrId.id : plantOrId;
    const vis = plantVisuals.get(plantId);
    if (!vis) return null;
    const pts = vis.getPerchPoints();
    if (!pts || !pts.length) return null;
    const pt = pts[Math.abs(perchIdx) % pts.length];
    return { x: pt.x, y: pt.y + 0.005, z: pt.z };
  }

  function syncButterflies() {
    const activeIds = new Set();
    for (const b of sim.state.butterflies) {
      activeIds.add(b.id);
      let vis = butterflyVisuals.get(b.id);
      if (!vis) {
        vis = createButterflyMesh(b.sex);
        scene.add(vis.root);
        butterflyVisuals.set(b.id, vis);
      }
      vis.root.position.set(b.x, b.y, b.z);
      vis.root.rotation.order = 'YXZ';
      vis.root.rotation.y = b.yaw;
      vis.root.rotation.x = b.pitch;
      vis.root.rotation.z = b.roll;
      vis.root.scale.setScalar(b.scale);
      vis.setWingAngle(b.wingAngle);
    }
    for (const [id, vis] of butterflyVisuals) {
      if (!activeIds.has(id)) {
        scene.remove(vis.root);
        butterflyVisuals.delete(id);
      }
    }
  }

  // ---------- Seasonal & solar-hour coastal light palette ----------

  const seasonColors = {
    winterFog: new THREE.Color('#dfe3e4'),
    springFog: new THREE.Color('#eae6dc'),
    summerFog: new THREE.Color('#efe5d3'),
    autumnFog: new THREE.Color('#ebdfd0'),
    sunsetFog: new THREE.Color('#e2b28a'),
    rainFog: new THREE.Color('#cfd7dc'),
    drySand: new THREE.Color('#f4ede0'),
    wetSand: new THREE.Color('#cbb79c'),
    sunsetSand: new THREE.Color('#f2c8a4'),
    sunWarm: new THREE.Color('#fff1d5'),
    sunCool: new THREE.Color('#dce6ee'),
    sunSunset: new THREE.Color('#ffb76b'),
    hemiSkyMorning: new THREE.Color('#dfe8f0'),
    hemiSkySunset: new THREE.Color('#979fb4'),
    hemiGroundMorning: new THREE.Color('#cdb899'),
    hemiGroundSunset: new THREE.Color('#c88e64'),
    rimMorning: new THREE.Color('#c5d7ea'),
    rimSunset: new THREE.Color('#f0ae86'),
    mistMorning: new THREE.Color('#ffffff'),
    mistSunset: new THREE.Color('#f5cba3'),
  };
  const tmpColor = new THREE.Color();
  const tmpSand = new THREE.Color();
  let sunHour = INITIAL_SUN_HOUR;

  function computeSunsetFactor(hour) {
    // Smooth coastal golden-hour sunset bell peaking around 19:15 (7:15 PM Pacific)
    const dist = Math.abs(hour - 19.25);
    const wrapped = Math.min(dist, 24 - dist);
    return Math.exp(-(wrapped * wrapped) / (2 * 1.15 * 1.15));
  }

  function updateAtmosphere(month, rainIntensity, soilMoisture, hour = sunHour) {
    // Smooth seasonal sky & fog shift across California coastal year
    let cA, cB, f;
    if (month < 3) {
      cA = seasonColors.winterFog; cB = seasonColors.springFog; f = month / 3;
    } else if (month < 6) {
      cA = seasonColors.springFog; cB = seasonColors.summerFog; f = (month - 3) / 3;
    } else if (month < 9) {
      cA = seasonColors.summerFog; cB = seasonColors.autumnFog; f = (month - 6) / 3;
    } else {
      cA = seasonColors.autumnFog; cB = seasonColors.winterFog; f = (month - 9) / 3;
    }
    const sunset = computeSunsetFactor(hour);

    tmpColor.copy(cA).lerp(cB, f);
    if (sunset > 0.005) {
      tmpColor.lerp(seasonColors.sunsetFog, sunset * 0.86);
    }
    if (rainIntensity > 0.01) {
      tmpColor.lerp(seasonColors.rainFog, rainIntensity * 0.58);
    }
    scene.fog.color.copy(tmpColor);
    scene.background.copy(tmpColor);
    scene.fog.density = 0.084 - sunset * 0.012 + rainIntensity * 0.036;

    // Crossfade morning coastal sky into golden Pacific sunset sky
    sunsetSkyMat.opacity = Math.max(0, Math.min(1, sunset * (1 - rainIntensity * 0.45)));

    // Tint marine mist wisps softly warm at sunset
    for (const w of mistWisps) {
      w.sprite.material.color.copy(seasonColors.mistMorning).lerp(seasonColors.mistSunset, sunset);
    }

    // Sand dampens subtly during rain and catches warm golden-apricot light at sunset
    const wetBlend = Math.min(1, Math.max(0, (soilMoisture - 0.24) * 1.15));
    tmpSand.copy(seasonColors.drySand).lerp(seasonColors.sunsetSand, sunset * 0.72);
    sandMat.color.copy(tmpSand).lerp(seasonColors.wetSand, wetBlend * 0.62);

    // Sun angle, color & coastal bounce light
    const summerPeak = 0.5 - 0.5 * Math.cos(((month - 0.5) / 12) * Math.PI * 2);
    const morningX = 5.2;
    const morningY = 3.3 + summerPeak * 1.9;
    const morningZ = -3.8 + summerPeak * 0.8;
    sunLight.position.set(
      THREE.MathUtils.lerp(morningX, -5.8, sunset),
      THREE.MathUtils.lerp(morningY, 1.48, sunset),
      THREE.MathUtils.lerp(morningZ, -6.2, sunset)
    );
    sunLight.color.copy(seasonColors.sunWarm)
      .lerp(seasonColors.sunSunset, sunset)
      .lerp(seasonColors.sunCool, rainIntensity * 0.6);
    sunLight.intensity = THREE.MathUtils.lerp(1.24 + summerPeak * 0.14, 1.56, sunset) - rainIntensity * 0.36;

    hemiLight.color.copy(seasonColors.hemiSkyMorning).lerp(seasonColors.hemiSkySunset, sunset);
    hemiLight.groundColor.copy(seasonColors.hemiGroundMorning).lerp(seasonColors.hemiGroundSunset, sunset);
    hemiLight.intensity = THREE.MathUtils.lerp(1.18, 0.96, sunset);

    rimLight.color.copy(seasonColors.rimMorning).lerp(seasonColors.rimSunset, sunset);
    rimLight.intensity = THREE.MathUtils.lerp(0.45, 0.64, sunset);
    rimLight.position.set(
      THREE.MathUtils.lerp(-4.0, 4.4, sunset),
      THREE.MathUtils.lerp(2.5, 1.9, sunset),
      THREE.MathUtils.lerp(3.5, 3.2, sunset)
    );
  }

  // ---------- Toast / gentle field notes feedback (never scolds) ----------

  let toastTimer = 0;
  function showToast(text, durationMs = 3600) {
    if (!stageToast || IS_FILM_MODE) return;
    stageToast.textContent = text;
    stageToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      stageToast.classList.remove('is-visible');
    }, durationMs);
  }

  // ---------- Interaction state ----------

  let selectedSpecies = 'parvifolium';
  let paused = false;
  let hasPlantedAny = false;
  let closeupButterflyId = null;
  let closeupAzimuth = 0;
  let lastCloseupAzimuthKey = '';
  let manualCloseup = false;
  let eggsToastShown = false;

  const currentCamPos = baseCamPos.clone();
  const currentCamLook = baseCamLook.clone();
  const targetCamPos = baseCamPos.clone();
  const targetCamLook = baseCamLook.clone();

  function unlockAudioIfFirstInteraction() {
    if (IS_FILM_MODE) return;
    if (!sound.isUnlocked()) {
      sound.unlock();
      updateSoundButton();
    }
  }

  function updateSoundButton() {
    if (!soundBtn) return;
    const on = sound.isUnlocked() && !sound.isMuted();
    soundBtn.textContent = on ? 'Sound on' : 'Sound off';
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function selectSpecies(sp) {
    selectedSpecies = sp;
    if (seedParvBtn) {
      const isP = sp === 'parvifolium';
      seedParvBtn.classList.toggle('is-active', isP);
      seedParvBtn.setAttribute('aria-checked', isP ? 'true' : 'false');
    }
    if (seedFascBtn) {
      const isF = sp === 'fasciculatum';
      seedFascBtn.classList.toggle('is-active', isF);
      seedFascBtn.setAttribute('aria-checked', isF ? 'true' : 'false');
    }
  }

  if (seedParvBtn) {
    seedParvBtn.addEventListener('click', () => {
      unlockAudioIfFirstInteraction();
      selectSpecies('parvifolium');
    });
  }
  if (seedFascBtn) {
    seedFascBtn.addEventListener('click', () => {
      unlockAudioIfFirstInteraction();
      selectSpecies('fasciculatum');
    });
  }
  if (rainBtn) {
    rainBtn.addEventListener('click', () => {
      unlockAudioIfFirstInteraction();
      sim.triggerRain(1.0);
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      unlockAudioIfFirstInteraction();
      paused = !paused;
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    });
  }
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      if (!sound.isUnlocked()) {
        sound.unlock();
        sound.setMuted(false);
      } else {
        sound.toggleMute();
      }
      updateSoundButton();
    });
  }
  if (closeupBtn) {
    closeupBtn.addEventListener('click', () => {
      unlockAudioIfFirstInteraction();
      cycleButterflyCloseup();
    });
  }

  function cycleButterflyCloseup() {
    const list = sim.state.butterflies;
    if (!list.length) {
      closeupButterflyId = null;
      manualCloseup = false;
      sim.clearFocus();
      return;
    }
    if (manualCloseup && closeupButterflyId != null) {
      const idx = list.findIndex((b) => b.id === closeupButterflyId);
      if (idx === list.length - 1) {
        closeupButterflyId = null;
        manualCloseup = false;
        sim.clearFocus();
        if (closeupBtn) closeupBtn.textContent = 'Look close';
        return;
      }
      closeupButterflyId = list[(idx + 1) % list.length].id;
    } else {
      // Prefer the highest, most front-facing perched butterfly for an unobstructed calm close-up
      const perchedList = list.filter((b) => b.state === 'perched' || b.state === 'basking');
      let best = perchedList[0] || list[0];
      let bestScore = -1e9;
      for (const cand of (perchedList.length ? perchedList : list)) {
        const score = cand.y * 2.2 + cand.z * 1.5 - Math.abs(cand.x) * 0.35;
        if (score > bestScore) {
          bestScore = score;
          best = cand;
        }
      }
      closeupButterflyId = best.id;
      manualCloseup = true;
    }
    sim.focusButterfly(closeupButterflyId);
    if (closeupBtn) closeupBtn.textContent = 'Step back';
  }

  // ---------- Pointer / Touch Planting, Swipe Rain & Butterfly Proximity ----------

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const tmpProj = new THREE.Vector3();

  function getNdcFromClient(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    return rect;
  }

  function findButterflyNearScreen(clientX, clientY, maxPx = 56) {
    const rect = canvas.getBoundingClientRect();
    let best = null;
    let bestDist = maxPx;
    for (const b of sim.state.butterflies) {
      tmpProj.set(b.x, b.y, b.z).project(camera);
      if (tmpProj.z > 1) continue;
      const sx = rect.left + (tmpProj.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-tmpProj.y * 0.5 + 0.5) * rect.height;
      const d = Math.hypot(clientX - sx, clientY - sy);
      if (d < bestDist) {
        bestDist = d;
        best = b;
      }
    }
    return best;
  }

  function plantAtScreenPoint(clientX, clientY) {
    getNdcFromClient(clientX, clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObject(sandMesh, false);
    if (!hits.length) return false;
    const pt = hits[0].point;
    // Keep planted shrubs within the comfortable foreground/mid-dune window
    const clampedX = Math.max(-2.35, Math.min(2.35, pt.x));
    const clampedZ = Math.max(-1.65, Math.min(1.95, pt.z));
    const planted = sim.plant(clampedX, clampedZ, selectedSpecies);
    if (planted) {
      spawnSandPuff(planted.x, planted.z);
      sound.playPlantSound();
      if (!hasPlantedAny) {
        hasPlantedAny = true;
        if (gestureHint) gestureHint.classList.add('is-faded');
      }
      return true;
    }
    return false;
  }

  let dragStart = null;
  let swipedForRain = false;

  canvas.addEventListener('pointerdown', (e) => {
    if (IS_FILM_MODE) return;
    unlockAudioIfFirstInteraction();
    keyboardMode = false;
    dragStart = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
    swipedForRain = false;
  });

  canvas.addEventListener('pointermove', (e) => {
    if (IS_FILM_MODE) return;
    if (dragStart && e.pointerId === dragStart.id) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      // Horizontal or diagonal swipe across the dune air brings coastal rain
      if (!swipedForRain && Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 0.85) {
        swipedForRain = true;
        sim.triggerRain(1.0);
        if (gestureHint && !hasPlantedAny) {
          gestureHint.textContent = 'Touch the sand to plant.';
        }
      }
      return;
    }

    // Hovering near a butterfly gently invites it to stop & open its wings
    if (e.pointerType === 'mouse' && !manualCloseup) {
      const near = findButterflyNearScreen(e.clientX, e.clientY, 72);
      if (near) {
        closeupButterflyId = near.id;
        sim.focusButterfly(near.id);
        canvas.style.cursor = 'pointer';
      } else if (closeupButterflyId != null) {
        closeupButterflyId = null;
        sim.clearFocus();
        canvas.style.cursor = 'crosshair';
      }
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (IS_FILM_MODE || !dragStart || e.pointerId !== dragStart.id) return;
    const dist = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
    const dtMs = performance.now() - dragStart.t;
    dragStart = null;

    if (swipedForRain) return;

    if (dist < 16 && dtMs < 550) {
      // Did they tap a butterfly? Get close and watch its wings open!
      const near = findButterflyNearScreen(e.clientX, e.clientY, 54);
      if (near) {
        closeupButterflyId = near.id;
        manualCloseup = true;
        sim.focusButterfly(near.id);
        if (closeupBtn) closeupBtn.textContent = 'Step back';
        return;
      }
      // If currently locked in manual close-up, tapping away steps back gently
      if (manualCloseup) {
        closeupButterflyId = null;
        manualCloseup = false;
        sim.clearFocus();
        if (closeupBtn) closeupBtn.textContent = 'Look close';
        return;
      }
      // Otherwise plant in the sand!
      plantAtScreenPoint(e.clientX, e.clientY);
    }
  });

  canvas.addEventListener('pointercancel', () => {
    dragStart = null;
    swipedForRain = false;
  });

  // ---------- Full Keyboard Accessibility ----------

  window.addEventListener('keydown', (e) => {
    if (IS_FILM_MODE) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    const isButtonFocused = tag === 'BUTTON' || tag === 'A';

    const key = e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) {
      if (document.activeElement === canvas || !isButtonFocused) {
        e.preventDefault();
        unlockAudioIfFirstInteraction();
        keyboardMode = true;
        const step = 0.24;
        if (key === 'ArrowLeft') reticlePos.x = Math.max(-2.1, reticlePos.x - step);
        if (key === 'ArrowRight') reticlePos.x = Math.min(2.1, reticlePos.x + step);
        if (key === 'ArrowUp') reticlePos.z = Math.max(-1.45, reticlePos.z - step);
        if (key === 'ArrowDown') reticlePos.z = Math.min(1.8, reticlePos.z + step);
        reticleMesh.position.set(reticlePos.x, getSandHeight(reticlePos.x, reticlePos.z) + 0.015, reticlePos.z);
      }
      return;
    }

    if ((key === 'Enter' || key === ' ') && document.activeElement === canvas) {
      e.preventDefault();
      unlockAudioIfFirstInteraction();
      keyboardMode = true;
      // If near a butterfly, inspect it; otherwise plant at reticle
      const near = sim.state.butterflies.find(
        (b) => Math.hypot(b.x - reticlePos.x, b.z - reticlePos.z) < 0.45
      );
      if (near && !manualCloseup) {
        closeupButterflyId = near.id;
        manualCloseup = true;
        sim.focusButterfly(near.id);
        if (closeupBtn) closeupBtn.textContent = 'Step back';
      } else {
        const planted = sim.plant(reticlePos.x, reticlePos.z, selectedSpecies);
        if (planted) {
          spawnSandPuff(planted.x, planted.z);
          sound.playPlantSound();
          hasPlantedAny = true;
          if (gestureHint) gestureHint.classList.add('is-faded');
        }
      }
      return;
    }

    if (key === 'r' || key === 'R') {
      unlockAudioIfFirstInteraction();
      sim.triggerRain(1.0);
    } else if (key === 'b' || key === 'B') {
      unlockAudioIfFirstInteraction();
      selectSpecies(selectedSpecies === 'parvifolium' ? 'fasciculatum' : 'parvifolium');
    } else if (key === 'c' || key === 'C') {
      unlockAudioIfFirstInteraction();
      cycleButterflyCloseup();
    } else if (key === 'Escape') {
      if (manualCloseup || closeupButterflyId != null) {
        closeupButterflyId = null;
        manualCloseup = false;
        sim.clearFocus();
        if (closeupBtn) closeupBtn.textContent = 'Look close';
      }
    } else if (key === 'p' || key === 'P') {
      paused = !paused;
      if (pauseBtn) {
        pauseBtn.textContent = paused ? 'Resume' : 'Pause';
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      }
    } else if (key === 'm' || key === 'M') {
      if (!sound.isUnlocked()) {
        sound.unlock();
        sound.setMuted(false);
      } else {
        sound.toggleMute();
      }
      updateSoundButton();
    }
  });

  // ---------- Viewport resize & tab visibility pause ----------

  function resize() {
    const w = IS_FILM_MODE ? window.innerWidth : stageWrap.clientWidth || window.innerWidth;
    const h = IS_FILM_MODE ? window.innerHeight : stageWrap.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    // Slightly wider FOV on portrait phone so the eye-level dune feels spacious
    camera.fov = camera.aspect < 0.85 ? 50 : 41;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let rafId = 0;
  let lastFrameMs = 0;
  let visualTime = 0;

  document.addEventListener('visibilitychange', () => {
    sound.setSuspended(document.hidden);
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!IS_FILM_MODE && !rafId) {
      lastFrameMs = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  });

  // ---------- Particle & Weather Animation Step ----------

  function stepVisualEffects(dt, wind, rainIntensity) {
    const motionScale = reducedMotion ? 0.12 : 1.0;

    // Drift soft marine mist ribbons
    for (const w of mistWisps) {
      w.sprite.position.x += (w.speed * (0.6 + wind.strength * 0.9)) * dt * motionScale;
      if (w.sprite.position.x > 6.5) w.sprite.position.x = -6.5;
      w.sprite.material.opacity = w.baseOpacity + rainIntensity * 0.18;
    }

    // Drift sunlit wind-blown sand grains & pollen motes
    const arr = moteGeom.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      const idx = i * 3;
      const hOff = moteSeeds[idx];
      const spd = moteSeeds[idx + 1];
      const ph = moteSeeds[idx + 2];
      let x = arr[idx] + wind.dirX * wind.strength * 0.72 * spd * dt * motionScale;
      let z = arr[idx + 2] + wind.dirZ * wind.strength * 0.55 * spd * dt * motionScale;
      if (x > 4.4) x -= 8.8;
      if (x < -4.4) x += 8.8;
      if (z > 2.8) z -= 7.4;
      if (z < -4.6) z += 7.4;
      const bob = Math.sin(visualTime * 1.4 + ph) * 0.04 * motionScale;
      arr[idx] = x;
      arr[idx + 1] = getSandHeight(x, z) + hOff + bob;
      arr[idx + 2] = z;
    }
    moteGeom.attributes.position.needsUpdate = true;

    // Wind-slanted coastal rain streaks
    if (rainIntensity > 0.01) {
      rainLines.visible = true;
      rainMat.opacity = Math.min(0.62, rainIntensity * 0.62);
      const rArr = rainGeom.attributes.position.array;
      const slantX = wind.dirX * (0.28 + wind.strength * 0.22);
      const slantZ = wind.dirZ * 0.14;
      for (let i = 0; i < rainCount; i++) {
        const d = rainDrops[i];
        const rStep = d.speed * dt * (reducedMotion ? 0.25 : 1.0);
        d.y -= rStep;
        d.x += slantX * rStep;
        d.z += slantZ * rStep;
        if (d.y < -0.2) {
          d.y = 3.2 + (i % 7) * 0.12;
          d.x = ((i * 1.73) % 9.0) - 4.5;
        }
        const o = i * 6;
        rArr[o] = d.x;
        rArr[o + 1] = d.y;
        rArr[o + 2] = d.z;
        rArr[o + 3] = d.x - slantX * d.len;
        rArr[o + 4] = d.y + d.len;
        rArr[o + 5] = d.z - slantZ * d.len;
      }
      rainGeom.attributes.position.needsUpdate = true;
    } else {
      rainLines.visible = false;
    }

    // Planting sand puffs
    for (let i = sandPuffs.length - 1; i >= 0; i--) {
      const p = sandPuffs[i];
      p.age += dt;
      if (p.age >= p.life) {
        scene.remove(p.mesh);
        sandPuffs.splice(i, 1);
      } else {
        p.vy -= 1.65 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.scale.setScalar(1 - p.age / p.life);
      }
    }

    // Keyboard reticle subtle pulse
    const targetReticleAlpha = keyboardMode ? 0.72 : 0;
    reticleMat.opacity += (targetReticleAlpha - reticleMat.opacity) * Math.min(1, dt * 8);
  }

  // ---------- Camera framing (eye-level dune + unobstructed macro close-up on butterfly) ----------

  function pickClearCloseupAzimuth(focused, dist, elev) {
    // Test candidate camera azimuths around +Z (front) and pick the clearest unobstructed line of sight
    const candidates = [0, 0.32, -0.32, 0.65, -0.65, 1.02, -1.02, 1.45, -1.45];
    // Gather nearby flower heads that could sit in front of the lens
    const obstacles = [];
    for (const p of sim.state.plants) {
      if (Math.hypot(p.x - focused.x, p.z - focused.z) > 1.75) continue;
      const vis = plantVisuals.get(p.id);
      if (!vis) continue;
      for (const pt of vis.getPerchPoints()) {
        const dOwn = Math.hypot(pt.x - focused.x, pt.y - focused.y, pt.z - focused.z);
        if (dOwn < 0.06) continue;
        obstacles.push(pt);
      }
    }

    let bestAng = 0;
    let bestCost = 1e9;
    const fx = focused.x;
    const fy = focused.y;
    const fz = focused.z;

    for (const ang of candidates) {
      const rx = Math.sin(ang) * dist;
      const ry = elev;
      const rz = Math.cos(ang) * dist;
      const rLenSq = rx * rx + ry * ry + rz * rz;
      let cost = Math.abs(ang) * 0.16;

      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i];
        const ox = o.x - fx;
        const oy = o.y - fy;
        const oz = o.z - fz;
        const u = (ox * rx + oy * ry + oz * rz) / rLenSq;
        if (u > 0.06 && u < 1.08) {
          const px = ox - rx * u;
          const py = oy - ry * u;
          const pz = oz - rz * u;
          const dPerp = Math.hypot(px, py, pz);
          const clearRad = 0.155;
          if (dPerp < clearRad) {
            cost += (clearRad - dPerp) * 18.0;
          }
        }
      }

      if (cost < bestCost) {
        bestCost = cost;
        bestAng = ang;
      }
    }
    return bestAng;
  }

  function updateCamera(dt) {
    const motionScale = reducedMotion ? 0.08 : 1.0;
    const focused = closeupButterflyId != null
      ? sim.state.butterflies.find((b) => b.id === closeupButterflyId)
      : null;

    if (focused) {
      // Lean smoothly into a clean unobstructed 3/4 macro view above & in front of the flower head.
      // Pad distance cleanly on narrow portrait phone screens so BOTH open wings always have generous margins!
      const isBasking = focused.wingAngle > 0.55;
      const portraitPad = camera.aspect < 0.85 ? (0.85 / Math.max(0.42, camera.aspect)) * 0.86 : 1.0;
      const dist = (isBasking ? 0.42 : 0.45) * portraitPad;
      const elev = (isBasking ? 0.28 : 0.16) * portraitPad;

      const azKey = `${focused.id}:${focused.state}:${focused.targetPlantId}:${focused.targetPerchIdx}`;
      if (azKey !== lastCloseupAzimuthKey) {
        closeupAzimuth = pickClearCloseupAzimuth(focused, dist, elev);
        lastCloseupAzimuthKey = azKey;
      }

      const driftAng = closeupAzimuth + Math.sin(visualTime * 0.24) * 0.045 * motionScale;
      targetCamLook.set(focused.x, focused.y - 0.016, focused.z);
      targetCamPos.set(
        focused.x + Math.sin(driftAng) * dist,
        focused.y + elev,
        focused.z + Math.cos(driftAng) * dist
      );

      // Gently present a basking butterfly's open dorsal wings symmetrically toward the lens
      if (focused.state === 'basking' && focused.hoverOpenness > 0.15) {
        const vis = butterflyVisuals.get(focused.id);
        if (vis) {
          const targetYaw = closeupAzimuth + Math.PI * 0.96;
          const blend = Math.min(1, (focused.hoverOpenness - 0.15) / 0.65);
          let diff = targetYaw - focused.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          vis.root.rotation.y = focused.yaw + diff * blend;
          vis.root.rotation.x = THREE.MathUtils.lerp(focused.pitch, -0.14, blend);
        }
      }
    } else {
      lastCloseupAzimuthKey = '';
      if (manualCloseup) {
        manualCloseup = false;
        closeupButterflyId = null;
        if (closeupBtn) closeupBtn.textContent = 'Look close';
      }
      const swayX = Math.sin(visualTime * 0.22) * 0.06 * motionScale;
      const swayY = Math.cos(visualTime * 0.17) * 0.018 * motionScale;
      targetCamPos.set(baseCamPos.x + swayX, baseCamPos.y + swayY, baseCamPos.z);
      targetCamLook.copy(baseCamLook);
    }

    const ease = 1 - Math.exp(-dt * (focused ? 3.2 : 2.6));
    currentCamPos.lerp(targetCamPos, ease);
    currentCamLook.lerp(targetCamLook, ease);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentCamLook);
  }

  // ---------- HUD & Simulation Events ----------

  let lastSeasonLabel = '';
  function updateHudAndEvents() {
    if (IS_FILM_MODE) return;
    const label = `${sim.getMonthName()} · Year ${sim.state.year}`;
    if (seasonReadout && label !== lastSeasonLabel) {
      seasonReadout.textContent = label;
      lastSeasonLabel = label;
    }

    if (closeupBtn) {
      closeupBtn.hidden = sim.state.butterflies.length === 0;
    }

    for (const ev of sim.state.events) {
      if (ev.type === 'firstArrival') {
        sound.playArrivalWhisper();
        showToast('An El Segundo blue found the coast buckwheat.', 4200);
      } else if (ev.type === 'wingOpen') {
        sound.playWingOpen();
      }
    }

    // Quietly notice eggs/caterpillars on the flower heads in early autumn (once)
    if (!eggsToastShown && sim.state.month >= 8.4 && sim.state.month <= 9.6) {
      const hasEggs = sim.state.plants.some((p) => p.species === 'parvifolium' && p.eggs > 0.35);
      if (hasEggs) {
        eggsToastShown = true;
        showToast('Tiny eggs and caterpillars rest inside the flower heads until next summer.', 4800);
      }
    }
  }

  // ---------- Demo / Still Pre-Seed (?demo=1) ----------

  if (IS_DEMO_MODE) {
    const demoPlants = [
      { x: -1.35, z: 0.25, species: 'parvifolium' },
      { x: -0.42, z: 0.78, species: 'parvifolium' },
      { x: 0.56, z: 0.62, species: 'parvifolium' },
      { x: 1.42, z: 0.18, species: 'parvifolium' },
      { x: -0.88, z: -0.72, species: 'parvifolium' },
      { x: 0.16, z: -0.84, species: 'parvifolium' },
      { x: 1.05, z: -0.96, species: 'parvifolium' },
    ];
    sim.seedDemoState({
      year: 2,
      month: 6.45, // mid-July peak bloom
      plants: demoPlants,
      butterflies: 14,
      focusFirst: params.get('closeup') === '1',
    });
    const wind0 = sim.getWind(0);
    syncPlants(0, wind0);
    // Re-snap perched butterflies onto exact real 3D flower heads
    sim.step(0.05, perchLookup);
    // Elevate a couple of demo butterflies into crisp sunlit mid-air above the blooms
    sim.state.butterflies.forEach((b, i) => {
      if (i > 0 && i % 3 === 1) {
        b.y += 0.16;
        b.wingAngle = 1.05;
      }
    });
    syncButterflies();
    hasPlantedAny = true;
    if (gestureHint) gestureHint.classList.add('is-faded');
    if (params.get('closeup') === '1' && sim.state.butterflies.length > 0) {
      const hero = sim.state.butterflies[0];
      // Pick the closest foreground coast buckwheat shrub so macro view shows real 3D separate flowers!
      const fgPlant = sim.state.plants[1] || sim.state.plants[0];
      const fgVis = fgPlant ? plantVisuals.get(fgPlant.id) : null;
      const fgPts = fgVis ? fgVis.getPerchPoints() : [];
      let bestIdx = 0;
      let bestY = -1e9;
      fgPts.forEach((p, idx) => {
        if (p.y * 2.4 + p.z * 1.4 > bestY) { bestY = p.y * 2.4 + p.z * 1.4; bestIdx = idx; }
      });
      if (fgPlant) {
        hero.targetPlantId = fgPlant.id;
        hero.targetPerchIdx = bestIdx;
      }
      const pt = perchLookup(hero.targetPlantId, hero.targetPerchIdx);
      if (pt) {
        hero.x = pt.x;
        hero.y = pt.y;
        hero.z = pt.z;
      }
      hero.sex = 'male';
      hero.yaw = Math.PI * 0.94;
      hero.pitch = -0.14;
      hero.roll = 0;
      hero.wingAngle = 1.28;
      hero.hoverOpenness = 1.0;
      hero.state = 'basking';
      closeupButterflyId = hero.id;
      manualCloseup = true;
      sim.focusButterfly(hero.id);
      if (closeupBtn) {
        closeupBtn.hidden = false;
        closeupBtn.textContent = 'Step back';
      }
      syncButterflies();
      for (let i = 0; i < 45; i++) updateCamera(0.05);
    }
  }

  let framesSeen = 0;
  let framesLate = 0;

  // ---------- Deterministic 20-Second Film Mode (?film=1) ----------

  if (IS_FILM_MODE) {
    setupFilmDirector();
  } else {
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function loop(nowMs) {
    if (document.hidden) {
      rafId = 0;
      return;
    }
    // A phone that can't keep up gets fewer pixels, not fewer frames.
    framesSeen += 1;
    if (nowMs - lastFrameMs > 25) framesLate += 1;
    if (framesSeen >= 60) {
      const ratio = renderer.getPixelRatio();
      if (framesLate > 36 && ratio > 1) renderer.setPixelRatio(Math.max(1, ratio - 0.35));
      framesSeen = 0;
      framesLate = 0;
    }
    const rawDt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    const simDt = paused ? 0 : rawDt;
    visualTime += rawDt;

    const wind = sim.getWind(sim.state.time + (paused ? visualTime * 0.4 : 0));
    syncPlants(visualTime, wind);
    if (simDt > 0) {
      sim.step(simDt, perchLookup);
    }
    syncButterflies();

    updateAtmosphere(sim.state.month, sim.state.rainIntensity, sim.state.soilMoisture, sunHour);
    floraField.update(visualTime, wind, sim.state.month, sandMat.color);
    stepVisualEffects(rawDt, wind, sim.state.rainIntensity);
    updateCamera(rawDt);
    updateHudAndEvents();

    const isBasking = sim.state.butterflies.some((b) => b.wingAngle > 0.6);
    sound.update(wind, sim.state.rainIntensity, sim.state.butterflyCount, isBasking);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(loop);
  }

  // ---------- Choreographed 20-Second Upright Film (?film=1) ----------
  // 1080 x 1920 vertical, 30 fps (600 frames), frame-by-frame deterministic!
  // Starts wide on the dunes, ends close on the butterfly opening on one flower head,
  // holding the final open-wing shot for three full seconds; <= 8 words on screen;
  // nothing important in the bottom fifth or down the right edge!

  function setupFilmDirector() {
    // Rich coastal dune patch of flowering coast buckwheat in warm early-morning July light
    const filmPlants = [
      { x: -0.08, z: 0.78, species: 'parvifolium' }, // Hero foreground shrub (left of center for right-edge safety!)
      { x: -0.92, z: 0.25, species: 'parvifolium' },
      { x: 0.85, z: 0.18, species: 'parvifolium' },
      { x: -0.48, z: -0.52, species: 'parvifolium' },
      { x: 0.34, z: -0.64, species: 'parvifolium' },
      { x: -1.35, z: -0.35, species: 'parvifolium' },
      { x: 1.25, z: -0.55, species: 'parvifolium' },
      { x: -0.15, z: -1.32, species: 'parvifolium' },
      { x: 0.78, z: -1.42, species: 'parvifolium' },
    ];

    sim.seedDemoState({
      year: 3,
      month: 6.55, // peak July bloom
      plants: filmPlants,
      butterflies: 18,
    });

    const windInit = sim.getWind(0);
    syncPlants(0, windInit);
    sim.step(0.05, perchLookup);

    // Pick the hero male butterfly and the highest, cleanest sunlit flower head on plant 0
    const heroPlant = sim.state.plants[0];
    const heroVis = plantVisuals.get(heroPlant.id);
    const heroPerches = heroVis ? heroVis.getPerchPoints() : [];
    let heroPerchIdx = 0;
    let bestScore = -1e9;
    heroPerches.forEach((pt, idx) => {
      const score = pt.y * 3.0 + pt.z * 0.9 - Math.abs(pt.x + 0.08) * 0.6;
      if (score > bestScore) {
        bestScore = score;
        heroPerchIdx = idx;
      }
    });

    const hero = sim.state.butterflies[0];
    hero.sex = 'male';
    hero.scale = 1.08;
    hero.targetPlantId = heroPlant.id;
    hero.targetPerchIdx = heroPerchIdx;

    // Quiet film typography kept cleanly in upper-left safe zone with soft parchment-mist halo for crisp legibility
    const captionEl = document.createElement('div');
    captionEl.id = 'film-caption';
    captionEl.style.cssText = [
      'position:fixed',
      'left:7.5%',
      'top:6.8%',
      'max-width:68%',
      'font-family:"Libre Caslon Text",Georgia,serif',
      'font-style:italic',
      'font-size:4.6vw',
      'line-height:1.22',
      'color:#20262a',
      'text-shadow:0 0 18px rgba(244,239,228,0.98),0 0 38px rgba(244,239,228,0.94),0 1px 4px rgba(244,239,228,0.96)',
      'pointer-events:none',
      'opacity:0',
      'z-index:20',
    ].join(';');
    document.body.appendChild(captionEl);

    const smooth = (a, b, x) => {
      const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return u * u * (3 - 2 * u);
    };

    const fixedDt = 1 / 30;

    // Pre-assign deterministic flight/perch roles for supporting butterflies so the film looks rich from frame 0
    const swarm = sim.state.butterflies.slice(1);
    const swarmSeeds = swarm.map((b, i) => ({
      b,
      cx: ((i % 5) - 2) * 0.48,
      cz: -0.95 + Math.floor(i / 5) * 0.52,
      rx: 0.28 + (i % 3) * 0.16,
      rz: 0.22 + (i % 4) * 0.11,
      baseY: 0.42 + (i % 4) * 0.14,
      speed: 0.85 + (i % 5) * 0.18,
      phase: i * 1.37,
      perched: i % 3 === 0,
      plantIdx: (i % (sim.state.plants.length - 1)) + 1,
      perchIdx: i % 7,
    }));

    function renderAt(t) {
      visualTime = t;
      const wind = sim.getWind(t * 1.15);
      wind.strength = 0.50 + 0.22 * Math.sin(t * 0.95) + 0.10 * Math.cos(t * 2.1);

      syncPlants(t, wind);
      updateAtmosphere(6.55, 0, 0.34);
      floraField.update(t, wind, 6.55, sandMat.color);
      stepVisualEffects(fixedDt, wind, 0);

      const perchPt = perchLookup(heroPlant.id, heroPerchIdx) || { x: -0.08, y: 0.44, z: 0.78 };

      for (const s of swarmSeeds) {
        if (s.perched) {
          const pl = sim.state.plants[s.plantIdx];
          const pt = pl ? perchLookup(pl.id, s.perchIdx) : null;
          if (pt) {
            s.b.x = pt.x;
            s.b.y = pt.y;
            s.b.z = pt.z;
            s.b.yaw = Math.sin(s.phase) * 1.6;
            s.b.pitch = 0.04;
            s.b.roll = wind.strength * 0.08 * Math.sin(t * 2.2 + s.phase);
            s.b.wingAngle = 0.14 + 0.08 * Math.sin(t * 2.4 + s.phase);
          }
        } else {
          const ang = t * s.speed + s.phase;
          const nx = s.cx + Math.cos(ang) * s.rx + wind.dirX * Math.sin(t * 1.3 + s.phase) * 0.12;
          const nz = s.cz + Math.sin(ang * 1.2) * s.rz;
          const ny = getSandHeight(nx, nz) + s.baseY + Math.sin(t * 4.4 + s.phase) * 0.065;
          const vx = -Math.sin(ang) * s.rx * s.speed;
          const vz = Math.cos(ang * 1.2) * s.rz * s.speed * 1.2;
          s.b.x = nx;
          s.b.y = ny;
          s.b.z = nz;
          s.b.yaw = Math.atan2(vx, vz);
          s.b.pitch = 0.10;
          s.b.roll = Math.sin(ang) * 0.18;
          s.b.wingAngle = 0.72 + 0.56 * Math.sin(t * 34 + s.phase * 3);
        }
      }

      // Hero choreography (20.0s upright film):
      // 0..5.8s: wide on the dunes (tracks, shell, wind-bent grass, swaying buckwheat, blues fluttering) -> hero glides onto foreground flower head
      // 5.8..11.8s: perched closed in crisp side profile showing square-spotted pearl-gray underside & wavy orange band over real tiny 3D flowers
      // 11.8..16.8s: settles toward morning light and slowly spreads silvery-blue dorsal wings wide open
      // 16.8..20.0s: FULL 3-SECOND HOLD on the open wings over the single flower head, with gentle coastal breeze sway!
      if (t < 5.8) {
        const u = smooth(0.0, 5.8, t);
        const arc = Math.sin(u * Math.PI);
        hero.x = perchPt.x - 0.62 * (1 - u) + Math.sin(t * 2.3) * 0.085 * (1 - u);
        hero.y = perchPt.y + 0.34 * (1 - u) + arc * 0.16 + Math.sin(t * 7.0) * 0.022 * (1 - u);
        hero.z = perchPt.z - 0.46 * (1 - u) + Math.cos(t * 2.0) * 0.055 * (1 - u);
        hero.yaw = THREE.MathUtils.lerp(0.95, -1.32, smooth(3.2, 5.8, t));
        hero.pitch = 0.12 * (1 - u);
        hero.roll = 0.14 * Math.sin(t * 3.1) * (1 - u);
        hero.wingAngle = THREE.MathUtils.lerp(0.74 + 0.56 * Math.sin(t * 38), 0.14, smooth(5.0, 5.8, t));
      } else if (t < 11.8) {
        hero.x = perchPt.x;
        hero.y = perchPt.y;
        hero.z = perchPt.z;
        hero.yaw = THREE.MathUtils.lerp(-1.32, -0.78, smooth(8.6, 11.8, t));
        hero.pitch = -0.02;
        hero.roll = Math.sin(t * 1.9) * 0.022;
        hero.wingAngle = 0.13 + 0.042 * Math.sin((t - 5.8) * 2.2) * Math.sin((t - 5.8) * 0.85);
      } else {
        hero.x = perchPt.x;
        hero.y = perchPt.y;
        hero.z = perchPt.z;
        // Symmetrical gentle dorsal presentation slightly tilted toward the morning light
        hero.yaw = THREE.MathUtils.lerp(-0.78, Math.PI * 0.94, smooth(11.8, 14.0, t));
        hero.pitch = THREE.MathUtils.lerp(-0.02, -0.14, smooth(12.0, 15.2, t));
        hero.roll = Math.sin(t * 1.0) * 0.012;
        const open1 = smooth(12.2, 14.1, t) * 0.44;
        const open2 = smooth(14.3, 16.8, t) * 0.78;
        // Gentle living breath during the 3-second final hold (16.8..20.0s)
        const microBreath = 0.020 * Math.sin((t - 16.8) * 2.1) * smooth(16.6, 17.2, t);
        hero.wingAngle = 0.13 + open1 + open2 + microBreath;
      }

      syncButterflies();

      // Camera: wide on the dunes -> close side portrait of underside -> elevated uncropped dorsal macro with generous room around both wings -> 3-second hold!
      const p1 = smooth(0.4, 6.6, t);
      const p2 = smooth(6.6, 11.8, t);
      const p3 = smooth(11.8, 16.6, t);

      // Wide on the dunes: shows tracks, half-buried shell, wind-bent dune grass, coast buckwheat shrubs, and blue butterflies!
      const cStart = new THREE.Vector3(-0.26, 0.64, 2.74);
      const lStart = new THREE.Vector3(0.02, 0.30, 0.15);

      // Mid: close side portrait of perched closed butterfly + entire multi-floret coast buckwheat head
      const cMid = new THREE.Vector3(perchPt.x + 0.21, perchPt.y + 0.09, perchPt.z + 0.50);
      const lMid = new THREE.Vector3(perchPt.x + 0.018, perchPt.y - 0.036, perchPt.z);

      // End (holds steady 16.6..20.0s!): generous left & right breathing room around BOTH open wings,
      // framed cleanly in upper-middle (well below top-left caption, well above bottom fifth, clear of right edge!)
      const cEnd = new THREE.Vector3(perchPt.x + 0.008, perchPt.y + 0.365, perchPt.z + 0.435);
      const lEnd = new THREE.Vector3(perchPt.x - 0.004, perchPt.y - 0.036, perchPt.z);

      const camPos = cStart.clone().lerp(cMid, p1).lerp(cEnd, p3);
      camPos.x -= Math.sin(p2 * Math.PI) * 0.05;
      const camLook = lStart.clone().lerp(lMid, p1).lerp(lEnd, p3);

      camera.fov = THREE.MathUtils.lerp(48, 40, p1);
      camera.updateProjectionMatrix();
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // Quiet minimal typography: 6 words total across entire 20s film, upper-left safe zone
      if (t >= 0.8 && t <= 4.6) {
        captionEl.textContent = 'Plant the right thing.';
        captionEl.style.opacity = String(smooth(0.8, 1.5, t) * (1 - smooth(3.8, 4.6, t)));
      } else if (t >= 14.2 && t <= 19.7) {
        captionEl.textContent = 'The blue.';
        captionEl.style.opacity = String(smooth(14.2, 15.2, t) * (1 - smooth(19.2, 19.7, t)));
      } else {
        captionEl.style.opacity = '0';
      }

      renderer.render(scene, camera);
    }

    renderAt(0);
    window.__THE_BLUE_FILM__ = {
      duration: 20.0,
      fps: 30,
      renderAt,
    };
  }

  // Expose light diagnostic handle for automated testing
  window.__THE_BLUE__ = {
    sim,
    sound,
    scene,
    camera,
    getSandHeight,
    selectSpecies,
    perchLookup,
    cycleButterflyCloseup,
    setSunHour(h) {
      if (Number.isFinite(h)) {
        sunHour = ((h % 24) + 24) % 24;
      }
      return sunHour;
    },
    getSunHour() {
      return sunHour;
    },
    getCounts() {
      return {
        plants: sim.state.plants.length,
        parvifolium: sim.state.plants.filter((p) => p.species === 'parvifolium').length,
        fasciculatum: sim.state.plants.filter((p) => p.species === 'fasciculatum').length,
        butterflies: sim.state.butterflies.length,
        month: sim.getMonthName(),
        year: sim.state.year,
        sunHour,
        grassTriangles: floraField.getTriangleCount ? floraField.getTriangleCount() : 0,
        rainIntensity: sim.state.rainIntensity,
        soilMoisture: sim.state.soilMoisture,
        pupaeCount: sim.state.pupaeCount,
        muted: sound.isMuted(),
        unlocked: sound.isUnlocked(),
        paused,
        closeupButterflyId,
      };
    },
  };
}
