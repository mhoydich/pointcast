import * as THREE from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import {
  BG_HEX,
  KIND_SPECS,
  buildNounModel,
  dateToOfficeDay,
  export3MF,
  exportGLB,
  exportSTL,
  exportUSDZ,
  fileNameFor,
  officeDayToDate,
  todayOfficeDay,
} from './noun-geometry.js';

// ---------------------------------------------------------------------------
// 1. State & DOM references
// ---------------------------------------------------------------------------

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  day: todayOfficeDay(),
  dateInputValue: '',
  dateMode: 'direct',
  kind: 'stand',
  oneColor: false,
  flippedBack: false,
  soundEnabled: false,
  soundUserToggled: false,
  printing: false,
  printProgress: 0,
  printDurationSec: 9.5,
  daylightPhase: 0.0, // starts in clear warm morning sun (hard shadows off glasses), then sweeps across the day
  reducedMotion: reducedMotionQuery.matches,
  webglOk: false,
  model: null,
  usdzBlobUrl: null,
};

const els = {
  stageWrap: document.getElementById('stageWrap'),
  canvas: document.getElementById('stageCanvas'),
  fallback: document.getElementById('stageFallback'),
  heroStopBtn: document.getElementById('heroStopBtn'),
  heroPrintBtn: document.getElementById('heroPrintBtn'),
  heroNounLine: document.getElementById('heroNounLine'),
  flipBtn: document.getElementById('flipBtn'),
  finishBtn: document.getElementById('finishBtn'),
  soundBtn: document.getElementById('soundBtn'),
  layerReadout: document.getElementById('layerReadout'),
  swatch: document.getElementById('nounSwatch'),
  nounTitle: document.getElementById('nounTitle'),
  nounDesc: document.getElementById('nounDesc'),
  nounDateNote: document.getElementById('nounDateNote'),
  kindTabs: [...document.querySelectorAll('.kind-tab')],
  kindSummary: document.getElementById('kindSummary'),
  slicerLine: document.getElementById('slicerLine'),
  datePicker: document.getElementById('datePicker'),
  prevDayBtn: document.getElementById('prevDayBtn'),
  todayBtn: document.getElementById('todayBtn'),
  nextDayBtn: document.getElementById('nextDayBtn'),
  printBtn: document.getElementById('printBtn'),
  resetViewBtn: document.getElementById('resetViewBtn'),
  dlButtons: [...document.querySelectorAll('[data-format]')],
  usdzLink: document.getElementById('usdzLink'),
  dlStatus: document.getElementById('dlStatus'),
};

// ---------------------------------------------------------------------------
// 2. Quiet Small-Printer Web Audio Synthesizer (Silent until user interaction)
// ---------------------------------------------------------------------------

class PrinterAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.active = false;
    this.oscX = null;
    this.oscY = null;
    this.gainX = null;
    this.gainY = null;
    this.fanGain = null;
  }

  ensure() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0;
      this.master.connect(this.ctx.destination);

      const len = this.ctx.sampleRate * 2;
      const noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        ch[i] = (b0 + b1 + b2 + w * 0.015) * 0.45;
      }
      const noiseSrc = this.ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;
      const fanFilter = this.ctx.createBiquadFilter();
      fanFilter.type = 'bandpass';
      fanFilter.frequency.value = 420;
      fanFilter.Q.value = 1.6;
      this.fanGain = this.ctx.createGain();
      this.fanGain.gain.value = 0.045;
      noiseSrc.connect(fanFilter).connect(this.fanGain).connect(this.master);
      noiseSrc.start();

      const stepFilter = this.ctx.createBiquadFilter();
      stepFilter.type = 'lowpass';
      stepFilter.frequency.value = 1050;
      stepFilter.Q.value = 0.9;
      stepFilter.connect(this.master);

      this.oscX = this.ctx.createOscillator();
      this.oscX.type = 'triangle';
      this.oscX.frequency.value = 220;
      this.gainX = this.ctx.createGain();
      this.gainX.gain.value = 0.055;
      this.oscX.connect(this.gainX).connect(stepFilter);
      this.oscX.start();

      this.oscY = this.ctx.createOscillator();
      this.oscY.type = 'sine';
      this.oscY.frequency.value = 310;
      this.gainY = this.ctx.createGain();
      this.gainY.gain.value = 0.035;
      this.oscY.connect(this.gainY).connect(stepFilter);
      this.oscY.start();
      return true;
    } catch {
      return false;
    }
  }

  setPrinting(isPrinting, enabled) {
    if (!enabled || !isPrinting) {
      if (this.ctx && this.master) {
        const t = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(t);
        this.master.gain.setTargetAtTime(0, t, 0.06);
      }
      this.active = false;
      return;
    }
    if (!this.ensure()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(0.42, t, 0.08);
    this.active = true;
  }

  updateMotion(vx, vy, layerChanged) {
    if (!this.active || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const fx = 165 + Math.min(1, Math.abs(vx)) * 240;
    const fy = 210 + Math.min(1, Math.abs(vy)) * 195;
    this.oscX.frequency.setTargetAtTime(fx, t, 0.03);
    this.oscY.frequency.setTargetAtTime(fy, t, 0.03);
    this.gainX.gain.setTargetAtTime(0.035 + Math.min(1, Math.abs(vx)) * 0.045, t, 0.03);
    this.gainY.gain.setTargetAtTime(0.02 + Math.min(1, Math.abs(vy)) * 0.035, t, 0.03);

    if (layerChanged) {
      const tick = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      tick.type = 'sine';
      tick.frequency.setValueAtTime(520, t);
      tick.frequency.exponentialRampToValueAtTime(340, t + 0.035);
      g.gain.setValueAtTime(0.035, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      tick.connect(g).connect(this.master);
      tick.start(t);
      tick.stop(t + 0.045);
    }
  }

  playDoneChime(enabled) {
    if (!enabled || !this.ensure()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    const t = this.ctx.currentTime;
    [523.25, 659.25].forEach((freq, idx) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      const start = t + idx * 0.11;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.08, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      o.connect(g).connect(this.ctx.destination);
      o.start(start);
      o.stop(start + 0.6);
    });
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeIfNeeded() {
    if (this.active && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }
}

const printerAudio = new PrinterAudio();

// ---------------------------------------------------------------------------
// 3. Three.js Full-Screen Sunlit Windowsill + Matte FDM Layer-Line Shader
// ---------------------------------------------------------------------------

let renderer, scene, camera, controls;
let piecePivot, pieceGroup, sillEnvGroup, bedGroup, nozzleGroup;
let sunLight, hemiLight, fillLight;
let rafId = null;
let lastFrameTime = 0;
let lastLayerIndex = -1;
let userInteracting = false;
let userTurnedPiece = false;
let settleTargetY = -0.36;
let targetCameraPos = null;
let targetControlsTarget = null;
let finishHoldTimer = 0;

const sharedPrintZ = { value: 1000.0 };
const cMorning = new THREE.Color(0xfff5e4);
const cNoon = new THREE.Color(0xfffaf0);
const cGolden = new THREE.Color(0xffbe76);
const bgMorning = new THREE.Color(0xf2ece0);
const bgNoon = new THREE.Color(0xf5f0e6);
const bgGolden = new THREE.Color(0xe6d9c7);
const bgPrint = new THREE.Color(0x23201d);

function makeMattePlaMaterial(hexColor, isBase = false) {
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexColor),
    roughness: 0.90,
    metalness: 0.0,
    flatShading: true,
    polygonOffset: isBase,
    polygonOffsetFactor: isBase ? 1 : 0,
    polygonOffsetUnits: isBase ? 1 : 0,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPrintZ = sharedPrintZ;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uPrintZ;
         varying vec3 vPrintMm;
         varying vec3 vLocalNorm;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         transformed.z = min(position.z, uPrintZ);
         vPrintMm = transformed;
         vLocalNorm = normal;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vPrintMm;
         varying vec3 vLocalNorm;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         float layerPhase = sin(vPrintMm.z * 31.4159265);
         float isSide = 1.0 - smoothstep(0.55, 0.85, abs(vLocalNorm.z));
         float layerShade = 1.0 + isSide * layerPhase * 0.05;
         float hatch = sin((vPrintMm.x + vPrintMm.y) * 14.96) * 0.014;
         float microGrain = (fract(sin(dot(floor(vPrintMm.xy * 12.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.014;
         diffuseColor.rgb *= clamp(layerShade + (1.0 - isSide) * hatch + microGrain, 0.87, 1.08);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         float rLayer = sin(vPrintMm.z * 31.4159265) * 0.04;
         roughnessFactor = clamp(roughnessFactor + rLayer, 0.78, 0.96);`
      );
  };
  mat.customProgramCacheKey = () => 'matte-pla-fdm-v4';
  return mat;
}

let sharedDepthMat = null;
function getSharedDepthMat() {
  if (sharedDepthMat) return sharedDepthMat;
  const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  dm.onBeforeCompile = (shader) => {
    shader.uniforms.uPrintZ = sharedPrintZ;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uPrintZ;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed.z = min(position.z, uPrintZ);`);
  };
  dm.customProgramCacheKey = () => 'hold-depth-printz-v1';
  sharedDepthMat = dm;
  return dm;
}

function makePlasterTexture(baseHex, grainAmt = 10) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  const img = ctx.getImageData(0, 0, 512, 512);
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * grainAmt;
    img.data[i] = Math.min(255, Math.max(0, img.data[i] + n));
    img.data[i + 1] = Math.min(255, Math.max(0, img.data[i + 1] + n));
    img.data[i + 2] = Math.min(255, Math.max(0, img.data[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodSillTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e8dfd0';
  ctx.fillRect(0, 0, 512, 512);
  let seed = 4201;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < 512; y++) {
    const v = Math.sin(y * 0.14) * 3 + (rnd() - 0.5) * 4;
    ctx.fillStyle = `rgba(${130 + v}, ${115 + v}, ${96 + v}, 0.055)`;
    ctx.fillRect(0, y, 512, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildWindowsillEnv() {
  const grp = new THREE.Group();

  // Warm painted-wood windowsill shelf resting cleanly at Y = 0
  const sillMat = new THREE.MeshStandardMaterial({
    map: makeWoodSillTexture(),
    color: 0xf4eee2,
    roughness: 0.90,
    metalness: 0.0,
  });
  const sillTop = new THREE.Mesh(new THREE.BoxGeometry(560, 14, 165), sillMat);
  sillTop.position.set(0, -7, 14);
  sillTop.receiveShadow = true;
  grp.add(sillTop);

  // Subtle rear window-frame sash lip
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xeae3d6, roughness: 0.94 });
  const rearLedge = new THREE.Mesh(new THREE.BoxGeometry(560, 18, 14), frameMat);
  rearLedge.position.set(0, 9, -68);
  rearLedge.receiveShadow = true;
  rearLedge.castShadow = true;
  grp.add(rearLedge);

  // Warm limewash plaster wall behind the sill
  const plasterWall = new THREE.Mesh(
    new THREE.PlaneGeometry(780, 560),
    new THREE.MeshStandardMaterial({ map: makePlasterTexture('#efe9dc', 10), roughness: 0.97, metalness: 0.0 })
  );
  plasterWall.position.set(0, 195, -76);
  plasterWall.receiveShadow = true;
  grp.add(plasterWall);

  // Off-camera window mullion bars: clear of the Noun's glasses in the opening morning sun,
  // then drifting naturally across the sill and figurine as the day passes
  const barMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const vBarLeft = new THREE.Mesh(new THREE.BoxGeometry(10, 360, 10), barMat);
  vBarLeft.position.set(-128, 130, 108);
  vBarLeft.castShadow = true;
  const vBarRight = new THREE.Mesh(new THREE.BoxGeometry(10, 360, 10), barMat);
  vBarRight.position.set(78, 130, 108);
  vBarRight.castShadow = true;
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(420, 9, 10), barMat);
  hBar.position.set(0, 166, 108);
  hBar.castShadow = true;
  grp.add(vBarLeft, vBarRight, hBar);

  return grp;
}

function buildPrintBed() {
  const grp = new THREE.Group();
  const plateGeo = new THREE.BoxGeometry(124, 3.0, 124);
  const plateMat = new THREE.MeshStandardMaterial({
    map: makePlasterTexture('#383430', 14),
    roughness: 0.92,
    metalness: 0.06,
  });
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.y = -1.55;
  plate.receiveShadow = true;
  grp.add(plate);

  const grid = new THREE.GridHelper(116, 12, 0x6f675d, 0x4f4942);
  grid.position.y = 0.04;
  grid.material.transparent = true;
  grid.material.opacity = 0.45;
  grp.add(grid);

  grp.visible = false;
  return grp;
}

function buildNozzle() {
  const grp = new THREE.Group();
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 5.2, 18).rotateX(Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xc99c42, roughness: 0.36, metalness: 0.78 })
  );
  tip.position.y = 2.6;
  tip.castShadow = true;
  grp.add(tip);

  const block = new THREE.Mesh(
    new THREE.BoxGeometry(10.5, 6.8, 10.5),
    new THREE.MeshStandardMaterial({ color: 0x9b958e, roughness: 0.48, metalness: 0.62 })
  );
  block.position.y = 8.6;
  block.castShadow = true;
  grp.add(block);

  const shroud = new THREE.Mesh(
    new THREE.BoxGeometry(17, 20, 15),
    new THREE.MeshStandardMaterial({ color: 0x2c2926, roughness: 0.85, metalness: 0.1 })
  );
  shroud.position.set(0, 22, -1);
  shroud.castShadow = true;
  grp.add(shroud);

  const bead = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xff9d4d })
  );
  bead.position.y = 0.15;
  grp.add(bead);

  grp.visible = false;
  return grp;
}

function buildThreeBufferGeometry(rawMesh) {
  const { vertices, indices } = rawMesh;
  const triCount = indices.length / 3;
  const pos = new Float32Array(triCount * 9);
  const norm = new Float32Array(triCount * 9);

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

    const base = t * 9;
    pos[base] = ax; pos[base + 1] = ay; pos[base + 2] = az;
    pos[base + 3] = bx; pos[base + 4] = by; pos[base + 5] = bz;
    pos[base + 6] = cx; pos[base + 7] = cy; pos[base + 8] = cz;
    norm[base] = nx; norm[base + 1] = ny; norm[base + 2] = nz;
    norm[base + 3] = nx; norm[base + 4] = ny; norm[base + 5] = nz;
    norm[base + 6] = nx; norm[base + 7] = ny; norm[base + 8] = nz;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.computeBoundingBox();
  return geo;
}

function updateDaylight(phase) {
  if (!sunLight || !hemiLight || !scene) return;
  if (state.printing) {
    scene.background = bgPrint;
    sunLight.position.set(-75, 135, 90);
    sunLight.color.setHex(0xfff1d8);
    sunLight.intensity = 2.05;
    hemiLight.color.setHex(0xfff5e4);
    hemiLight.groundColor.setHex(0x3b3530);
    hemiLight.intensity = 0.95;
    return;
  }

  // Smooth sweep from clean morning sun (sNorm=0.18 -> clear on glasses!) -> noon -> late-afternoon golden hour
  const sNorm = 0.5 - 0.5 * Math.cos((phase + 0.14) * Math.PI * 2);
  const sunAngle = -0.82 + sNorm * 1.82;
  const sunElev = 76 + Math.sin(sNorm * Math.PI) * 86;
  sunLight.position.set(
    Math.sin(sunAngle) * 185,
    sunElev,
    Math.cos(sunAngle * 0.65) * 140 + 44
  );

  const sunCol = sNorm < 0.45
    ? cMorning.clone().lerp(cNoon, sNorm / 0.45)
    : cNoon.clone().lerp(cGolden, (sNorm - 0.45) / 0.55);
  sunLight.color.copy(sunCol);
  sunLight.intensity = 2.0 + Math.sin(sNorm * Math.PI) * 0.38;

  const bgCol = sNorm < 0.45
    ? bgMorning.clone().lerp(bgNoon, sNorm / 0.45)
    : bgNoon.clone().lerp(bgGolden, (sNorm - 0.45) / 0.55);
  scene.background = bgCol;
  hemiLight.color.setHex(sNorm > 0.62 ? 0xcad9ef : 0xf3f7fc);
  hemiLight.groundColor.setHex(0xd8c8b0);
  hemiLight.intensity = 1.0 - sNorm * 0.22;
}

function probeWebGL() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function initWebGL() {
  if (!probeWebGL()) return false;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: els.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'default',
    });
  } catch {
    return false;
  }
  if (!renderer || !renderer.getContext()) return false;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = bgMorning.clone();

  camera = new THREE.PerspectiveCamera(28, 1, 1, 1200);
  camera.position.set(44, 58, 206);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false; // Never hijack page scroll on wheel
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minPolarAngle = 0.25;
  controls.target.set(0, 40, -2);

  controls.addEventListener('start', () => {
    userInteracting = true;
    userTurnedPiece = true;
    targetCameraPos = null;
    targetControlsTarget = null;
  });
  controls.addEventListener('end', () => {
    userInteracting = false;
  });

  hemiLight = new THREE.HemisphereLight(0xf3f7fc, 0xd8c8b0, 0.98);
  scene.add(hemiLight);

  sunLight = new THREE.DirectionalLight(0xfff4e0, 2.15);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 480;
  const d = 140;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = 160;
  sunLight.shadow.camera.bottom = -120;
  sunLight.shadow.bias = -0.0008;
  sunLight.shadow.normalBias = 0.06;
  sunLight.shadow.radius = 5;
  scene.add(sunLight);

  fillLight = new THREE.DirectionalLight(0xd8e6f6, 0.48);
  fillLight.position.set(70, 85, 130);
  scene.add(fillLight);

  sillEnvGroup = buildWindowsillEnv();
  scene.add(sillEnvGroup);

  bedGroup = buildPrintBed();
  scene.add(bedGroup);

  nozzleGroup = buildNozzle();
  scene.add(nozzleGroup);

  piecePivot = new THREE.Group();
  pieceGroup = new THREE.Group();
  piecePivot.add(pieceGroup);
  scene.add(piecePivot);

  updateDaylight(state.daylightPhase);
  resizeStage();
  window.addEventListener('resize', () => {
    resizeStage();
    setDefaultCamera(false);
  });
  return true;
}

function resizeStage() {
  if (!renderer || !camera) return;
  const rect = els.stageWrap.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function disposePieceGroup() {
  if (!pieceGroup) return;
  while (pieceGroup.children.length > 0) {
    const child = pieceGroup.children.pop();
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
  }
}

function orientPieceForMode(resetTurn = false) {
  if (!pieceGroup || !state.model) return;
  const kind = state.kind;

  if (state.printing) {
    pieceGroup.rotation.set(-Math.PI / 2, 0, 0);
    if (kind === 'stand') {
      pieceGroup.position.set(0, 0, 42);
    } else if (kind === 'tag') {
      pieceGroup.position.set(0, 0, 4);
    } else {
      pieceGroup.position.set(0, 0, 0);
    }
    piecePivot.rotation.set(0, 0, 0);
  } else {
    if (kind === 'stand') {
      const leanRad = ((state.model.spec.leanDeg || 0) * Math.PI) / 180;
      pieceGroup.rotation.set(leanRad, 0, 0);
      pieceGroup.position.set(0, 0, -10);
    } else if (kind === 'pocket') {
      pieceGroup.rotation.set(-0.18, 0, 0);
      pieceGroup.position.set(0, 19.2, 0);
    } else {
      pieceGroup.rotation.set(-0.14, 0, 0);
      pieceGroup.position.set(0, 21.2, 0);
    }
    settleTargetY = state.flippedBack ? Math.PI - 0.30 : -0.36;
    if (resetTurn) {
      userTurnedPiece = false;
      piecePivot.rotation.set(0, state.reducedMotion ? settleTargetY : settleTargetY - 0.16, 0);
    } else if (!userTurnedPiece) {
      piecePivot.rotation.set(0, settleTargetY, 0);
    }
  }
}

function setDefaultCamera(animate = true) {
  if (!camera || !controls) return;
  const aspect = camera.aspect || 1;
  // Pull back smoothly on narrow portrait phone screens so the whole Noun fits cleanly on the sill
  const narrowScale = aspect < 0.92 ? Math.min(1.85, 0.92 / Math.max(0.42, aspect)) : 1.0;

  let pos, tgt;
  if (state.printing) {
    if (state.kind === 'stand') {
      pos = new THREE.Vector3(84 * narrowScale, 106 * narrowScale, 132 * narrowScale);
      tgt = new THREE.Vector3(0, 4, 4);
    } else {
      pos = new THREE.Vector3(56 * narrowScale, 68 * narrowScale, 78 * narrowScale);
      tgt = new THREE.Vector3(0, 2, 0);
    }
  } else if (state.flippedBack) {
    if (state.kind === 'stand') {
      pos = new THREE.Vector3(44 * narrowScale, 58, 202 * narrowScale);
      tgt = new THREE.Vector3(0, 40, -2);
    } else if (state.kind === 'pocket') {
      pos = new THREE.Vector3(30 * narrowScale, 26, 98 * narrowScale);
      tgt = new THREE.Vector3(0, 19.5, 0);
    } else {
      pos = new THREE.Vector3(30 * narrowScale, 32, 124 * narrowScale);
      tgt = new THREE.Vector3(0, 24, 0);
    }
  } else {
    if (state.kind === 'stand') {
      pos = new THREE.Vector3(44 * narrowScale, 58, 206 * narrowScale);
      tgt = new THREE.Vector3(0, 40, -2);
    } else if (state.kind === 'pocket') {
      pos = new THREE.Vector3(28 * narrowScale, 30, 104 * narrowScale);
      tgt = new THREE.Vector3(0, 19.5, 0);
    } else {
      pos = new THREE.Vector3(32 * narrowScale, 36, 128 * narrowScale);
      tgt = new THREE.Vector3(0, 24, 0);
    }
  }

  if (animate && !state.reducedMotion) {
    targetCameraPos = pos;
    targetControlsTarget = tgt;
  } else {
    targetCameraPos = null;
    targetControlsTarget = null;
    camera.position.copy(pos);
    controls.target.copy(tgt);
    controls.update();
  }
}

function rebuildSceneMesh() {
  if (!state.webglOk || !state.model) return;
  disposePieceGroup();
  const zBase = state.model.spec.zLevels[0];
  const depthMat = getSharedDepthMat();

  if (state.oneColor) {
    const geo = buildThreeBufferGeometry(state.model.unifiedMesh);
    const mat = makeMattePlaMaterial('#ebe5d8', false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.customDepthMaterial = depthMat;
    mesh.userData.minZ = 0;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    pieceGroup.add(mesh);
  } else {
    for (const part of state.model.parts) {
      const geo = buildThreeBufferGeometry(part.mesh);
      const mat = makeMattePlaMaterial(part.color, Boolean(part.isBase));
      const mesh = new THREE.Mesh(geo, mat);
      mesh.customDepthMaterial = depthMat;
      mesh.userData.minZ = part.isBase ? 0 : zBase;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pieceGroup.add(mesh);
    }
  }

  setPrintHeight(state.printing ? sharedPrintZ.value : 1000.0);
  orientPieceForMode();
}

function setPrintHeight(zMm) {
  sharedPrintZ.value = zMm;
  if (!pieceGroup) return;
  for (const child of pieceGroup.children) {
    const minZ = child.userData.minZ ?? 0;
    child.visible = zMm > minZ + 0.005;
  }
}

// ---------------------------------------------------------------------------
// 4. 2D Swatch & UI Sync
// ---------------------------------------------------------------------------

function drawSwatch(noun) {
  const ctx = els.swatch.getContext('2d');
  if (!ctx) return;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = BG_HEX;
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const c = noun.colorGrid[y][x];
      if (c) {
        ctx.fillStyle = c;
        ctx.fillRect(x * 2, y * 2, 2, 2);
      }
    }
  }
}

function formatReadableDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(dt);
}

function formatMonthDay(iso) {
  const [, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(2024, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(dt);
}

function updateUI() {
  const model = state.model;
  const noun = model.noun;
  const spec = model.spec;

  drawSwatch(noun);

  els.nounTitle.textContent = `Day ${noun.day}`;
  const desc = noun.description.charAt(0).toUpperCase() + noun.description.slice(1) + '.';
  els.nounDesc.textContent = desc;

  els.heroNounLine.textContent = state.printing
    ? `Day ${noun.day} · ${spec.shortLabel} on the bed`
    : `Day ${noun.day} · ${spec.shortLabel} · Drag to turn`;

  const iso = officeDayToDate(noun.day);
  if (state.dateMode === 'birthday' && state.dateInputValue) {
    els.nounDateNote.textContent = `Birthday match for ${formatMonthDay(state.dateInputValue)} · ${formatReadableDate(iso)}`;
  } else {
    const isToday = noun.day === todayOfficeDay();
    els.nounDateNote.textContent = isToday ? `Today · ${formatReadableDate(iso)}` : formatReadableDate(iso);
  }

  els.kindTabs.forEach((btn) => {
    const selected = btn.dataset.kind === state.kind;
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
  });

  els.kindSummary.textContent = spec.summary;
  const est = spec.slicerEstimate;
  els.slicerLine.textContent = `About ${est.minutes} minutes, ${est.grams} grams of PLA · 0.20 mm layers`;

  els.flipBtn.setAttribute('aria-pressed', state.flippedBack ? 'true' : 'false');
  els.flipBtn.textContent = state.flippedBack ? 'Front' : 'Back';

  els.finishBtn.setAttribute('aria-pressed', state.oneColor ? 'true' : 'false');
  els.finishBtn.textContent = state.oneColor ? 'Multi-color' : 'One color';

  els.soundBtn.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
  els.soundBtn.textContent = state.soundEnabled ? 'Sound on' : 'Sound off';

  const printLabel = state.printing ? 'Stop printing' : 'Watch it print';
  els.printBtn.textContent = printLabel;
  els.heroPrintBtn.textContent = printLabel;
  els.stageWrap.classList.toggle('is-printing', state.printing);

  els.prevDayBtn.disabled = noun.day <= 1;
  els.nextDayBtn.disabled = noun.day >= 99999;

  els.usdzLink.setAttribute('download', fileNameFor(noun.day, state.kind, 'usdz'));
}

function selectDay(day, { dateInputValue = null, dateMode = 'direct' } = {}) {
  const clamped = Math.max(1, Math.min(99999, Math.floor(Number(day) || 1)));
  state.day = clamped;
  state.dateMode = dateMode;
  state.dateInputValue = dateInputValue || officeDayToDate(clamped);
  els.datePicker.value = state.dateInputValue;
  els.dlStatus.textContent = '';

  if (state.printing) stopPrintPreview(false);
  state.model = buildNounModel(state.day, state.kind);
  rebuildSceneMesh();
  updateUI();
  syncUrl();
}

function selectKind(kind) {
  if (!Object.hasOwn(KIND_SPECS, kind)) return;
  if (state.printing) stopPrintPreview(false);
  state.kind = kind;
  state.flippedBack = false;
  els.dlStatus.textContent = '';
  state.model = buildNounModel(state.day, state.kind);
  rebuildSceneMesh();
  orientPieceForMode(true);
  setDefaultCamera(true);
  updateUI();
  syncUrl();
}

function syncUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('day', String(state.day));
    url.searchParams.set('kind', state.kind);
    window.history.replaceState(null, '', url.toString());
  } catch { /* ignore file:// restrictions */ }
}

function bringStageIntoView() {
  els.stageWrap.scrollIntoView({
    behavior: state.reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

// ---------------------------------------------------------------------------
// 5. "Watch it print" Layer-by-Layer Animation
// ---------------------------------------------------------------------------

function getMaxPrintZ() {
  if (!state.model) return 4;
  return state.model.spec.dimsMm[2];
}

function describeLayerStage(zMm) {
  const levels = state.model.spec.zLevels;
  if (zMm <= levels[0] + 0.05) return state.kind === 'pocket' ? 'Disc and back number' : 'Back and web';
  if (zMm <= levels[1] + 0.05) return 'Body';
  if (zMm <= levels[2] + 0.05) return 'Accessory';
  if (zMm <= levels[3] + 0.05) return 'Head';
  if (zMm <= levels[4] + 0.05) return 'Glasses';
  return 'Foot';
}

function startPrintPreview({ scrollIntoView = true } = {}) {
  if (scrollIntoView) bringStageIntoView();

  if (!state.webglOk) {
    els.dlStatus.textContent = 'The print animation needs WebGL, which is off here.';
    return;
  }
  state.printing = true;
  state.flippedBack = false;
  state.printProgress = 0;
  finishHoldTimer = 0;
  lastLayerIndex = -1;

  if (!state.soundUserToggled) {
    state.soundEnabled = true;
  }

  orientPieceForMode();
  setPrintHeight(0.2);

  sillEnvGroup.visible = false;
  bedGroup.visible = true;
  nozzleGroup.visible = true;
  updateDaylight(state.daylightPhase);

  els.layerReadout.classList.add('is-active');
  setDefaultCamera(true);
  printerAudio.setPrinting(true, state.soundEnabled);
  updateUI();
}

function stopPrintPreview(animateBack = true) {
  state.printing = false;
  finishHoldTimer = 0;
  printerAudio.setPrinting(false, false);

  if (state.webglOk) {
    setPrintHeight(1000.0);
    sillEnvGroup.visible = true;
    bedGroup.visible = false;
    nozzleGroup.visible = false;
    updateDaylight(state.daylightPhase);
    orientPieceForMode();
    setDefaultCamera(animateBack);
  }
  els.layerReadout.classList.remove('is-active');
  els.layerReadout.textContent = '';
  updateUI();
}

// ---------------------------------------------------------------------------
// 6. Browser File Downloads (STL, 3MF, GLB, USDZ)
// ---------------------------------------------------------------------------

function triggerDownload(bytes, filename, mime) {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function handleExport(format, event) {
  if (!state.model) return;
  const filename = fileNameFor(state.day, state.kind, format);
  els.dlStatus.textContent = `Making ${filename}…`;

  const t0 = performance.now();
  try {
    let bytes, mime;
    if (format === 'stl') {
      bytes = exportSTL(state.model);
      mime = 'model/stl';
    } else if (format === '3mf') {
      bytes = export3MF(state.model);
      mime = 'model/3mf';
    } else if (format === 'glb') {
      bytes = exportGLB(state.model);
      mime = 'model/gltf-binary';
    } else if (format === 'usdz') {
      bytes = exportUSDZ(state.model);
      mime = 'model/vnd.usdz+zip';
      if (state.usdzBlobUrl) URL.revokeObjectURL(state.usdzBlobUrl);
      const blob = new Blob([bytes], { type: mime });
      state.usdzBlobUrl = URL.createObjectURL(blob);
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOS && event) {
        els.usdzLink.href = state.usdzBlobUrl;
        els.usdzLink.download = filename;
        const kb = Math.round(bytes.byteLength / 1024);
        els.dlStatus.textContent = `Ready for iPhone desk view: ${filename} (${kb} KB).`;
        return;
      }
      if (event) event.preventDefault();
    } else {
      return;
    }

    triggerDownload(bytes, filename, mime);
    const ms = Math.max(1, Math.round(performance.now() - t0));
    const kb = Math.round(bytes.byteLength / 1024);
    els.dlStatus.textContent = `Saved ${filename} (${kb} KB · ${ms}\u00a0ms).`;
  } catch (err) {
    els.dlStatus.textContent = `Could not make ${filename}: ${err.message}`;
  }
}

// ---------------------------------------------------------------------------
// 7. Animation Loop (60fps, pauses when tab is hidden, honors reduced motion)
// ---------------------------------------------------------------------------

function tick(now) {
  if (document.hidden) {
    rafId = null;
    return;
  }
  rafId = requestAnimationFrame(tick);

  const dt = Math.min(0.05, lastFrameTime ? (now - lastFrameTime) / 1000 : 0.016);
  lastFrameTime = now;

  if (targetCameraPos && targetControlsTarget) {
    const alpha = 1 - Math.exp(-dt * 7.5);
    camera.position.lerp(targetCameraPos, alpha);
    controls.target.lerp(targetControlsTarget, alpha);
    if (camera.position.distanceTo(targetCameraPos) < 0.25) {
      camera.position.copy(targetCameraPos);
      controls.target.copy(targetControlsTarget);
      targetCameraPos = null;
      targetControlsTarget = null;
    }
  }

  if (state.printing && state.model) {
    const zMax = getMaxPrintZ();
    const totalLayers = Math.max(1, Math.round(zMax / 0.2));
    const reliefMax = state.model.spec.zLevels[4];
    const hasTallFoot = zMax > reliefMax + 1;

    if (state.printProgress < 1) {
      const speed = state.reducedMotion ? 1 / 4.0 : 1 / state.printDurationSec;
      state.printProgress = Math.min(1, state.printProgress + dt * speed);

      let zCurrent;
      if (hasTallFoot) {
        if (state.printProgress < 0.72) {
          zCurrent = (state.printProgress / 0.72) * reliefMax;
        } else {
          const fp = (state.printProgress - 0.72) / 0.28;
          zCurrent = reliefMax + fp * (zMax - reliefMax);
        }
      } else {
        zCurrent = state.printProgress * zMax;
      }

      const layerIdx = Math.max(1, Math.min(totalLayers, Math.ceil(zCurrent / 0.2)));
      const snappedZ = Math.min(zMax, layerIdx * 0.2);
      setPrintHeight(snappedZ);

      const layerChanged = layerIdx !== lastLayerIndex;
      lastLayerIndex = layerIdx;

      const t = now * 0.001;
      let nx, ny;
      if (hasTallFoot && snappedZ > reliefMax + 0.05) {
        // Printing the small foot along the bottom edge (width ~42 mm -> X in [-20..+20])
        nx = Math.sin(t * 15.0) * 19;
        ny = 38 + Math.cos(t * 28.0) * 1.4;
      } else if (state.kind === 'pocket') {
        const rad = 16.5 * (0.45 + 0.55 * Math.abs(Math.sin(t * 3.1)));
        nx = Math.cos(t * 14.0) * rad;
        ny = Math.sin(t * 14.0) * rad;
      } else if (state.kind === 'tag') {
        nx = Math.sin(t * 15.5) * 18;
        ny = Math.sin(t * 5.2) * 18;
      } else {
        nx = Math.sin(t * 14.0) * 26;
        ny = Math.sin(t * 4.3) * 28;
      }
      nozzleGroup.position.set(nx, snappedZ, ny);

      const vx = Math.cos(t * 14.0);
      const vy = Math.cos(t * 5.2);
      printerAudio.updateMotion(vx, vy, layerChanged);

      els.layerReadout.textContent = `Layer ${layerIdx} / ${totalLayers} · ${snappedZ.toFixed(1)} mm · ${describeLayerStage(snappedZ)}`;
    } else {
      if (finishHoldTimer === 0) {
        setPrintHeight(1000.0);
        nozzleGroup.visible = false;
        printerAudio.setPrinting(false, false);
        printerAudio.playDoneChime(state.soundEnabled);
        els.layerReadout.textContent = `Done · ${totalLayers} layers · ready to lift off the bed`;
      }
      finishHoldTimer += dt;
      if (finishHoldTimer > 1.35) {
        stopPrintPreview(true);
      }
    }
  } else if (!state.reducedMotion) {
    // Gently sweep daylight across the windowsill (~42-second cycle)
    state.daylightPhase = (state.daylightPhase + dt / 42.0) % 1.0;
    updateDaylight(state.daylightPhase);
    // Gently settle into the slight 3/4 side angle so he stands still like a real piece with sides
    if (!userInteracting && !userTurnedPiece) {
      const diff = settleTargetY - piecePivot.rotation.y;
      if (Math.abs(diff) > 0.001) {
        piecePivot.rotation.y += diff * (1 - Math.exp(-dt * 2.6));
      } else {
        piecePivot.rotation.y = settleTargetY;
      }
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

function startLoop() {
  if (!state.webglOk || rafId !== null || document.hidden) return;
  lastFrameTime = 0;
  rafId = requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// 8. Wire Events & Boot
// ---------------------------------------------------------------------------

function bindEvents() {
  els.kindTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectKind(tab.dataset.kind));
  });

  els.datePicker.addEventListener('change', () => {
    const val = els.datePicker.value;
    if (!val) return;
    const mapped = dateToOfficeDay(val);
    selectDay(mapped.day, { dateInputValue: val, dateMode: mapped.mode });
  });

  els.prevDayBtn.addEventListener('click', () => {
    if (state.day > 1) selectDay(state.day - 1);
  });

  els.nextDayBtn.addEventListener('click', () => {
    selectDay(state.day + 1);
  });

  els.todayBtn.addEventListener('click', () => {
    selectDay(todayOfficeDay());
  });

  const togglePrint = () => {
    if (state.printing) stopPrintPreview(true);
    else startPrintPreview({ scrollIntoView: true });
  };

  els.printBtn.addEventListener('click', togglePrint);
  els.heroPrintBtn.addEventListener('click', togglePrint);
  els.heroStopBtn.addEventListener('click', () => stopPrintPreview(true));

  els.resetViewBtn.addEventListener('click', () => {
    if (state.printing) stopPrintPreview(false);
    state.flippedBack = false;
    orientPieceForMode(true);
    setDefaultCamera(true);
    updateUI();
    bringStageIntoView();
  });

  els.flipBtn.addEventListener('click', () => {
    if (state.printing) stopPrintPreview(false);
    state.flippedBack = !state.flippedBack;
    userTurnedPiece = false;
    settleTargetY = state.flippedBack ? Math.PI - 0.30 : -0.36;
    if (state.reducedMotion) piecePivot.rotation.y = settleTargetY;
    setDefaultCamera(true);
    updateUI();
  });

  els.finishBtn.addEventListener('click', () => {
    state.oneColor = !state.oneColor;
    rebuildSceneMesh();
    updateUI();
  });

  els.soundBtn.addEventListener('click', () => {
    state.soundUserToggled = true;
    state.soundEnabled = !state.soundEnabled;
    if (state.soundEnabled) {
      printerAudio.ensure();
      if (state.printing) printerAudio.setPrinting(true, true);
    } else {
      printerAudio.setPrinting(false, false);
    }
    updateUI();
  });

  els.dlButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => handleExport(btn.dataset.format, e));
  });

  els.canvas.addEventListener('keydown', (e) => {
    if (!state.webglOk) return;
    const step = 0.22;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      userTurnedPiece = true;
      piecePivot.rotation.y -= step;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      userTurnedPiece = true;
      piecePivot.rotation.y += step;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      userTurnedPiece = true;
      piecePivot.rotation.x = Math.max(-0.9, piecePivot.rotation.x - step * 0.7);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      userTurnedPiece = true;
      piecePivot.rotation.x = Math.min(0.9, piecePivot.rotation.x + step * 0.7);
    } else if (e.key === ' ' || e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      togglePrint();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      els.flipBtn.click();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      els.resetViewBtn.click();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      printerAudio.suspend();
    } else {
      printerAudio.resumeIfNeeded();
      startLoop();
    }
  });

  reducedMotionQuery.addEventListener('change', (e) => {
    state.reducedMotion = e.matches;
  });
}

function boot() {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawDay = params.get('day');
    if (rawDay !== null && rawDay.trim() !== '') {
      const d = Number(rawDay);
      if (Number.isFinite(d)) {
        state.day = Math.max(1, Math.min(99999, Math.floor(d)));
      }
    }
    const k = params.get('kind');
    if (k && Object.hasOwn(KIND_SPECS, k)) state.kind = k;
  } catch { /* ignore */ }

  state.webglOk = initWebGL();
  if (!state.webglOk) {
    els.canvas.style.display = 'none';
    els.fallback.classList.add('is-visible');
    els.fallback.setAttribute('aria-hidden', 'false');
    els.flipBtn.style.display = 'none';
    els.finishBtn.style.display = 'none';
    els.soundBtn.style.display = 'none';
    els.heroPrintBtn.style.display = 'none';
  }

  bindEvents();
  selectDay(state.day);
  orientPieceForMode(true);
  setDefaultCamera(false);
  startLoop();
}

boot();
