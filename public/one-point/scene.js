// Three.js r185 late-afternoon coastal outdoor pickleball court for One point.
// Warm golden light, long shadows, chain-link fence, coastal palms, Pacific horizon mist,
// whole Office Nouns on compact printed standing cards, and a time-locked red-to-nothing ball trail.

import * as THREE from './vendor/three.module.min.js';
import { evaluateBall, evaluateFeet } from './trajectory.js';

// point.json: x in [-10, +10] (left->right), y in [-22, +22] (near->far), z >= 0 (up)
// Three.js:   X = x, Y = z (up), Z = -y (near baseline +22, far baseline -22)
function toThree(pos, target = new THREE.Vector3()) {
  return target.set(pos[0], pos[2] ?? 0, -pos[1]);
}

function makePaperGrainTexture(size = 256, baseHex = '#4d6f79', contrast = 10) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  let seed = 133791;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * contrast * 2 + (rand() - 0.5) * contrast;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n * 0.96));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.92));
  }
  ctx.putImageData(img, 0, 0);

  ctx.globalAlpha = 0.035;
  for (let k = 0; k < 28; k += 1) {
    ctx.fillStyle = k % 2 === 0 ? '#fffaf0' : '#1b262c';
    ctx.fillRect(0, Math.floor(rand() * size), size, 1 + Math.floor(rand() * 3));
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  // Late-afternoon coastal California watercolor sky: golden horizon mist -> pale coastal blue zenith
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.00, '#9eb9c9');
  grad.addColorStop(0.26, '#c5d4d8');
  grad.addColorStop(0.44, '#e9dfd0');
  grad.addColorStop(0.51, '#f4d9b5'); // golden afternoon coastal mist at horizon
  grad.addColorStop(0.56, '#e7d5bc');
  grad.addColorStop(1.00, '#dfd4c1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Soft warm afternoon sun glow on left-west horizon
  const sunGlow = ctx.createRadialGradient(135, 118, 6, 135, 118, 128);
  sunGlow.addColorStop(0.0, 'rgba(255, 245, 214, 0.85)');
  sunGlow.addColorStop(0.35, 'rgba(252, 220, 170, 0.36)');
  sunGlow.addColorStop(1.0, 'rgba(252, 220, 170, 0.0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 256);

  // Delicate coastal mist cirrus streaks
  ctx.fillStyle = 'rgba(255, 250, 240, 0.24)';
  for (let i = 0; i < 12; i += 1) {
    const cx = (i * 47 + 30) % 512;
    const cy = 62 + (i % 4) * 14;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 48 + (i % 3) * 26, 3.5 + (i % 2) * 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeChainLinkTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(54, 60, 56, 0.44)';
  ctx.lineWidth = 2.0;
  // Crisp diamond chain-link pattern
  ctx.beginPath();
  ctx.moveTo(0, 32); ctx.lineTo(32, 0); ctx.lineTo(64, 32); ctx.lineTo(32, 64); ctx.closePath();
  ctx.moveTo(0, 0); ctx.lineTo(64, 64);
  ctx.moveTo(64, 0); ctx.lineTo(0, 64);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNetMeshTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(28, 31, 33, 0.74)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 128; x += 16) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke();
  }
  for (let y = 0; y <= 128; y += 16) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(34, 4.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNounCardTexture(player) {
  const W = 320;
  const H = 376;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  ctx.fillStyle = player.card_tint || '#f7efe0';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(72, 54, 38, 0.025)';
  for (let y = 0; y < H; y += 4) {
    if ((y / 4) % 2 === 0) ctx.fillRect(0, y, W, 1);
  }

  const accent = player.border_color || '#b85032';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 7;
  ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.strokeStyle = 'rgba(31, 28, 24, 0.20)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, W - 40, H - 40);

  // WHOLE 32x32 Office Noun grid, exact whole-number 8x8 pixel cells, nearest neighbor!
  const noun = window.OfficeNoun ? window.OfficeNoun.forDay(player.noun_day) : null;
  const cell = 8;
  const ox = Math.floor((W - 32 * cell) / 2);
  const oy = 30;
  ctx.imageSmoothingEnabled = false;
  if (noun && noun.grid) {
    for (let row = 0; row < 32; row += 1) {
      const line = noun.grid[row];
      for (let col = 0; col < 32; col += 1) {
        const color = line[col];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(ox + col * cell, oy + row * cell, cell, cell);
        }
      }
    }
  }

  ctx.fillStyle = '#24201a';
  ctx.font = '700 30px "Libre Caslon Text", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(player.name, W / 2, H - 44);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

/**
 * Create one painterly late-afternoon California palm tree (curved trunk + arching fan/frond blades)
 * that casts genuine long afternoon shadows across the coastal apron and court edges.
 */
function buildPalmTree({ height = 24, leanX = 1.6, leanZ = -0.8, seed = 1 }) {
  const palm = new THREE.Group();

  // Gently curving trunk via CatmullRomCurve3
  const curvePts = [];
  for (let i = 0; i <= 5; i += 1) {
    const u = i / 5;
    const bend = u * u;
    curvePts.push(new THREE.Vector3(leanX * bend, height * u, leanZ * bend));
  }
  const trunkCurve = new THREE.CatmullRomCurve3(curvePts);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 14, 0.42, 7, false);
  // Taper trunk smoothly from base (0.48) to crown (0.24)
  const pos = trunkGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i);
    const u = Math.max(0, Math.min(1, y / height));
    const center = trunkCurve.getPoint(u);
    const scale = 1.15 - 0.56 * u;
    pos.setX(i, center.x + (pos.getX(i) - center.x) * scale);
    pos.setZ(i, center.z + (pos.getZ(i) - center.z) * scale);
  }
  trunkGeo.computeVertexNormals();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#8f7d69',
    roughness: 0.94,
    metalness: 0.0,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  palm.add(trunk);

  // Palm crown perched at top of trunk
  const top = trunkCurve.getPoint(1);
  const crown = new THREE.Group();
  crown.position.copy(top);

  // Small shaggy warm-brown husk collar under fronds
  const collar = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 8, 6),
    new THREE.MeshStandardMaterial({ color: '#78624c', roughness: 0.95 })
  );
  collar.scale.set(1, 1.35, 1);
  collar.position.y = -0.35;
  collar.castShadow = true;
  crown.add(collar);

  // 11 arching watercolor sage-olive palm fronds
  const frondMat1 = new THREE.MeshStandardMaterial({
    color: '#5a7357',
    roughness: 0.86,
    side: THREE.DoubleSide,
  });
  const frondMat2 = new THREE.MeshStandardMaterial({
    color: '#6b8262',
    roughness: 0.86,
    side: THREE.DoubleSide,
  });

  // Reusable gracefully arched tapered frond geometry
  const makeFrondGeo = (len, width, droop) => {
    const segs = 8;
    const verts = [];
    const indices = [];
    for (let i = 0; i <= segs; i += 1) {
      const u = i / segs;
      const x = len * u;
      const y = Math.sin(u * Math.PI * 0.72) * (len * 0.24) - u * u * droop;
      // Leaf profile: narrows at stem, broadens mid-frond, tapers to feather tip
      const w = width * Math.sin(Math.pow(u, 0.75) * Math.PI);
      const ridge = 0.14 * Math.sin(u * Math.PI);
      verts.push(x, y + ridge, 0);
      verts.push(x, y - 0.12 * w, -w);
      verts.push(x, y - 0.12 * w, w);
      if (i < segs) {
        const b = i * 3;
        const n = (i + 1) * 3;
        indices.push(b, b + 1, n, b + 1, n + 1, n);
        indices.push(b, n, b + 2, b + 2, n, n + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  };

  const geoLong = makeFrondGeo(6.8, 1.05, 3.1);
  const geoHigh = makeFrondGeo(5.6, 0.92, 1.5);

  const count = 11;
  for (let i = 0; i < count; i += 1) {
    const ang = (i / count) * Math.PI * 2 + seed * 0.73;
    const isUpper = i % 3 === 0;
    const frond = new THREE.Mesh(isUpper ? geoHigh : geoLong, i % 2 === 0 ? frondMat1 : frondMat2);
    frond.rotation.y = ang;
    frond.rotation.z = isUpper ? 0.32 : -0.06;
    frond.castShadow = true;
    crown.add(frond);
  }

  palm.add(crown);
  return palm;
}

export class CourtScene3D {
  constructor(container, point, options = {}) {
    this.container = container;
    this.point = point;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.onViewChange = typeof options.onViewChange === 'function' ? options.onViewChange : null;
    this.viewMode = 'baseline';
    this.lastT = 0;

    // Lifted behind-baseline camera so the nearest Noun cards never block the kitchen or net!
    this.orbit = {
      yaw: 0.11,
      pitch: 0.34,
      distance: 39.5,
      target: new THREE.Vector3(0, 1.0, -0.5),
    };
    this.userOrbiting = false;
    this.camPosCur = new THREE.Vector3(4.2, 14.2, 36.2);
    this.camTargetCur = new THREE.Vector3(0, 1.0, -0.5);
    this.camInitialized = false;
    this.overrideCamera = null;

    this._initRenderer();
    this._initScene();
    this._buildCoastalSetting();
    this._buildCourt();
    this._buildFenceAndPalms();
    this._buildNet();
    this._buildPlayers();
    this._buildFadingTrailAndBall();
    this._bindPointerOrbit();
    this.resize();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap; // Three.js r185 non-deprecated crisp soft shadows
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#efe4d0');
    this.scene.fog = new THREE.FogExp2('#efe0c8', 0.0058);

    this.camera = new THREE.PerspectiveCamera(41, 1, 0.25, 280);

    // Late-afternoon coastal sky & warm sand bounce light
    const hemi = new THREE.HemisphereLight('#fff5e0', '#b8a282', 0.96);
    this.scene.add(hemi);

    // Low late-afternoon golden sun from the west-left (-X, low Y, +Z) -> LONG dramatic shadows across the court!
    const sun = new THREE.DirectionalLight('#ffdfae', 2.15);
    sun.position.set(-42, 19, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 8;
    sun.shadow.camera.far = 135;
    const d = 44;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 2.4;
    this.scene.add(sun);

    // Cool coastal ocean fill from the opposite side so shadow edges read like watercolor
    const oceanFill = new THREE.DirectionalLight('#cde0eb', 0.45);
    oceanFill.position.set(28, 16, -26);
    this.scene.add(oceanFill);
  }

  _buildCoastalSetting() {
    const env = new THREE.Group();

    // Watercolor coastal sky dome
    const skyTex = makeSkyTexture();
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(210, 32, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    env.add(sky);

    // Sun-warmed coastal sand / park ground extending outward
    const sandTex = makePaperGrainTexture(256, '#dfd2bc', 9);
    sandTex.repeat.set(22, 22);
    const sandGround = new THREE.Mesh(
      new THREE.PlaneGeometry(360, 360),
      new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.96, metalness: 0.0 })
    );
    sandGround.rotation.x = -Math.PI / 2;
    sandGround.position.y = -0.09;
    sandGround.receiveShadow = true;
    env.add(sandGround);

    // Calm hazy Pacific Ocean strip beyond the beach dunes (far horizon behind the court!)
    const oceanTex = makePaperGrainTexture(256, '#84a5b3', 6);
    oceanTex.repeat.set(14, 4);
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(420, 140),
      new THREE.MeshStandardMaterial({
        map: oceanTex,
        roughness: 0.48,
        metalness: 0.08,
      })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, -0.05, -138);
    env.add(ocean);

    // Warm golden late-afternoon sun shimmer path on the distant ocean
    const shimmer = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 95),
      new THREE.MeshBasicMaterial({ color: '#f5d9ad', transparent: true, opacity: 0.22 })
    );
    shimmer.rotation.x = -Math.PI / 2;
    shimmer.position.set(-42, -0.03, -132);
    env.add(shimmer);

    // Soft coastal sand-dune berm separating the beach court terrace from the water
    const bermMat = new THREE.MeshStandardMaterial({ color: '#d4c3a4', roughness: 0.95 });
    const berm = new THREE.Mesh(new THREE.BoxGeometry(240, 1.4, 24), bermMat);
    berm.position.set(0, 0.35, -62);
    berm.receiveShadow = true;
    env.add(berm);

    // Low plastered seawall / terrace curb along the far side of the court deck
    const curbMat = new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.88 });
    const curb = new THREE.Mesh(new THREE.BoxGeometry(46, 0.55, 0.9), curbMat);
    curb.position.set(0, 0.25, -33.6);
    curb.castShadow = true;
    curb.receiveShadow = true;
    env.add(curb);

    // Distant hazy coastal headland / bluff silhouette on the far left horizon
    const bluffShape = new THREE.Shape();
    bluffShape.moveTo(-180, 0);
    bluffShape.quadraticCurveTo(-135, 22, -88, 16);
    bluffShape.quadraticCurveTo(-45, 9, -8, 0);
    bluffShape.closePath();
    const bluff = new THREE.Mesh(
      new THREE.ShapeGeometry(bluffShape, 24),
      new THREE.MeshBasicMaterial({ color: '#c8c4b8', transparent: true, opacity: 0.52, side: THREE.DoubleSide })
    );
    bluff.position.set(-10, -0.1, -155);
    env.add(bluff);

    // Low warm cedar park benches outside the left sideline
    const benchWood = new THREE.MeshStandardMaterial({ color: '#9c7856', roughness: 0.85 });
    const benchLeg = new THREE.MeshStandardMaterial({ color: '#3b403c', roughness: 0.7 });
    for (const bz of [-11, 11]) {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 6.4), benchWood);
      seat.position.set(0, 1.45, 0);
      seat.castShadow = true;
      seat.receiveShadow = true;
      bench.add(seat);
      for (const lz of [-2.4, 2.4]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 0.22), benchLeg);
        leg.position.set(0, 0.7, lz);
        leg.castShadow = true;
        bench.add(leg);
      }
      bench.position.set(-19.6, 0, bz);
      env.add(bench);
    }

    this.scene.add(env);
  }

  _buildCourt() {
    const group = new THREE.Group();

    // Sun-warmed coastal sandstone/terracotta apron surrounding the court (34 x 62 ft)
    const apronTex = makePaperGrainTexture(256, '#cfc3ac', 8);
    apronTex.repeat.set(5, 8);
    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 62),
      new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.92, metalness: 0.0 })
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.y = -0.015;
    apron.receiveShadow = true;
    group.add(apron);

    // Crisp hairline terrace border
    const apronEdge = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-17, 0.004, -31),
        new THREE.Vector3(17, 0.004, -31),
        new THREE.Vector3(17, 0.004, 31),
        new THREE.Vector3(-17, 0.004, 31),
      ]),
      new THREE.LineBasicMaterial({ color: '#8f8470', transparent: true, opacity: 0.45 })
    );
    group.add(apronEdge);

    // Main court: 20 x 44 ft muted coastal slate-teal
    const courtTex = makePaperGrainTexture(256, '#486c77', 9);
    courtTex.repeat.set(3, 6);
    const court = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 44),
      new THREE.MeshStandardMaterial({ map: courtTex, roughness: 0.87, metalness: 0.0 })
    );
    court.rotation.x = -Math.PI / 2;
    court.position.y = 0;
    court.receiveShadow = true;
    group.add(court);

    // 7-ft kitchen on each side (20 x 14 ft total) slightly deeper teal
    const kitchenTex = makePaperGrainTexture(256, '#395863', 9);
    kitchenTex.repeat.set(3, 2);
    const kitchen = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 14),
      new THREE.MeshStandardMaterial({ map: kitchenTex, roughness: 0.87, metalness: 0.0 })
    );
    kitchen.rotation.x = -Math.PI / 2;
    kitchen.position.y = 0.004;
    kitchen.receiveShadow = true;
    group.add(kitchen);

    // Crisp chalk-white 2-inch court lines
    const lw = 0.17;
    const lineMat = new THREE.MeshBasicMaterial({ color: '#faf6ed' });
    const addLine = (w, len, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.011, z);
      group.add(m);
    };
    addLine(20 + lw, lw, 0, 22);
    addLine(20 + lw, lw, 0, -22);
    addLine(20 + lw, lw, 0, 7);
    addLine(20 + lw, lw, 0, -7);
    addLine(lw, 44 + lw, -10, 0);
    addLine(lw, 44 + lw, 10, 0);
    addLine(lw, 15, 0, 14.5);
    addLine(lw, 15, 0, -14.5);

    this.scene.add(group);
  }

  _buildFenceAndPalms() {
    const group = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: '#4c544e', roughness: 0.65, metalness: 0.35 });
    const railMat = new THREE.MeshStandardMaterial({ color: '#5d655f', roughness: 0.6, metalness: 0.35 });
    const chainTexBase = makeChainLinkTexture();

    const addFenceSpan = (x1, z1, x2, z2, height, withWindscreen = false) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const ang = Math.atan2(dx, dz); // rotation around Y so local Z runs from p1 -> p2
      const mx = (x1 + x2) * 0.5;
      const mz = (z1 + z2) * 0.5;

      // Posts every ~11 ft
      const segs = Math.max(2, Math.round(len / 11));
      for (let i = 0; i <= segs; i += 1) {
        const u = i / segs;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.11, height, 8), postMat);
        p.position.set(x1 + dx * u, height * 0.5, z1 + dz * u);
        p.castShadow = true;
        group.add(p);
      }

      // Top & bottom rails
      for (const ry of [height - 0.08, 0.22]) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, len, 6), railMat);
        rail.rotation.x = Math.PI / 2;
        rail.rotation.z = -ang;
        rail.position.set(mx, ry, mz);
        rail.castShadow = true;
        group.add(rail);
      }

      // Chain-link mesh plane
      const meshTex = chainTexBase.clone();
      meshTex.needsUpdate = true;
      meshTex.repeat.set(Math.max(4, len * 1.15), Math.max(2, height * 1.15));
      const meshPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(len, height - 0.25),
        new THREE.MeshBasicMaterial({
          map: meshTex,
          transparent: true,
          alphaTest: 0.05,
          side: THREE.DoubleSide,
          opacity: 0.72,
        })
      );
      meshPlane.position.set(mx, height * 0.5, mz);
      meshPlane.rotation.y = ang + Math.PI / 2;
      group.add(meshPlane);

      // Optional weathered olive-sage coastal windscreen along far back fence!
      if (withWindscreen) {
        const screenH = Math.min(5.6, height - 1.4);
        const screenTex = makePaperGrainTexture(128, '#53685b', 8);
        screenTex.repeat.set(5, 1);
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(len - 0.8, screenH),
          new THREE.MeshStandardMaterial({
            map: screenTex,
            roughness: 0.92,
            transparent: true,
            opacity: 0.90,
            side: THREE.DoubleSide,
          })
        );
        screen.position.set(mx, 0.9 + screenH * 0.5, mz + 0.08);
        screen.rotation.y = ang + Math.PI / 2;
        screen.castShadow = true;
        screen.receiveShadow = true;
        group.add(screen);
      }
    };

    // Far baseline fence (tall 8.5 ft with olive coastal windscreen)
    addFenceSpan(-17.4, -31.4, 17.4, -31.4, 8.5, true);
    // Side fences (4.4 ft low seaside park fence so court stays breezy and never blocks side views!)
    addFenceSpan(-17.4, -31.4, -17.4, 31.4, 4.4, false);
    addFenceSpan(17.4, -31.4, 17.4, 31.4, 4.4, false);

    // Coastal California palms rising gracefully outside the perimeter fence ->
    // crowns visible against the golden ocean horizon AND casting long afternoon shadows!
    const palmSpecs = [
      { x: -19.8, z: -34.0, height: 14.2, leanX: 1.8, leanZ: 0.9, seed: 1 },
      { x: -24.5, z: -26.0, height: 17.8, leanX: 2.3, leanZ: 0.5, seed: 2 },
      { x: -21.8, z:  -5.5, height: 16.5, leanX: 2.6, leanZ: -0.7, seed: 3 },
      { x: -22.0, z:  15.5, height: 15.0, leanX: 2.2, leanZ: -0.9, seed: 4 },
      { x:  19.2, z: -34.5, height: 13.6, leanX: -1.7, leanZ: 1.0, seed: 5 },
      { x:  23.8, z: -24.0, height: 17.2, leanX: -2.2, leanZ: 0.5, seed: 6 },
    ];
    for (const spec of palmSpecs) {
      const tree = buildPalmTree(spec);
      tree.position.set(spec.x, -0.05, spec.z);
      group.add(tree);
    }

    this.scene.add(group);
  }

  _buildNet() {
    const netGroup = new THREE.Group();
    const postX = this.point.court?.net_post_x_ft ?? 11;
    const hPost = this.point.court?.net_post_height_ft ?? 3.0;
    const hCenter = this.point.court?.net_center_height_ft ?? 2.833;

    const postMat = new THREE.MeshStandardMaterial({ color: '#272c2b', roughness: 0.55, metalness: 0.35 });
    for (const sx of [-postX, postX]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, hPost + 0.15, 12), postMat);
      post.position.set(sx, (hPost + 0.15) / 2, 0);
      post.castShadow = true;
      netGroup.add(post);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 12), postMat);
      cap.position.set(sx, hPost + 0.18, 0);
      netGroup.add(cap);
    }

    const segsX = 32;
    const meshGeo = new THREE.PlaneGeometry(postX * 2, hPost, segsX, 2);
    const pos = meshGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const frac = (pos.getY(i) + hPost / 2) / hPost;
      const u = Math.abs(x) / postX;
      const topH = hCenter + (hPost - hCenter) * u * u;
      pos.setY(i, 0.12 + frac * (topH - 0.12));
    }
    meshGeo.computeVertexNormals();

    const netMesh = new THREE.Mesh(
      meshGeo,
      new THREE.MeshStandardMaterial({
        map: makeNetMeshTexture(),
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide,
        roughness: 0.9,
      })
    );
    netMesh.castShadow = true;
    netGroup.add(netMesh);

    const tapePts = [];
    for (let i = 0; i <= segsX; i += 1) {
      const x = -postX + (2 * postX * i) / segsX;
      const u = Math.abs(x) / postX;
      tapePts.push(new THREE.Vector3(x, hCenter + (hPost - hCenter) * u * u, 0));
    }
    const tapeMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tapePts), 40, 0.068, 8, false),
      new THREE.MeshStandardMaterial({ color: '#fbf8f0', roughness: 0.62 })
    );
    tapeMesh.castShadow = true;
    netGroup.add(tapeMesh);

    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, hCenter, 0.08),
      new THREE.MeshStandardMaterial({ color: '#f4efe3', roughness: 0.7 })
    );
    strap.position.set(0, hCenter / 2, 0);
    netGroup.add(strap);

    this.netClipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.16, 0.34, 24),
      new THREE.MeshBasicMaterial({ color: '#cf3e24', side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    this.netClipRing.position.set(-0.8, 2.84, 0.09);
    netGroup.add(this.netClipRing);

    this.scene.add(netGroup);
  }

  _buildPlayers() {
    this.playerCards = new Map();
    // ~2/3 compact letterpress card scale (2.15 x 2.52 ft) so nearest cards NEVER block the middle of the court!
    const cardW = 2.15;
    const cardH = 2.52;
    const cardD = 0.07;
    this.cardH = cardH;

    const edgeMat = new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.9 });
    const standMat = new THREE.MeshStandardMaterial({ color: '#3b3228', roughness: 0.72 });

    for (const player of this.point.players) {
      const group = new THREE.Group();
      const frontTex = makeNounCardTexture(player);
      const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.80, metalness: 0.0 });

      const cardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(cardW, cardH, cardD),
        [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, frontMat]
      );
      cardMesh.position.y = cardH / 2 + 0.12;
      cardMesh.castShadow = true;
      cardMesh.receiveShadow = true;
      group.add(cardMesh);

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 0.44), standMat);
      base.position.y = 0.06;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      const footRing = new THREE.Mesh(
        new THREE.RingGeometry(0.36, 0.48, 24),
        new THREE.MeshBasicMaterial({
          color: player.border_color || '#b85032',
          transparent: true,
          opacity: 0.44,
          side: THREE.DoubleSide,
        })
      );
      footRing.rotation.x = -Math.PI / 2;
      footRing.position.y = 0.016;
      group.add(footRing);

      this.scene.add(group);
      this.playerCards.set(player.id, { group, cardMesh, footRing, player });
    }
  }

  _buildFadingTrailAndBall() {
    this.trailGroup = new THREE.Group();
    this.scene.add(this.trailGroup);

    // Bounce chalk rings that appear when the ball touches down and fade softly over time
    this.bounceRings = [];
    for (let idx = 0; idx < this.point.shots.length; idx += 1) {
      const shot = this.point.shots[idx];
      if (!shot.bounce) continue;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.40, 24),
        new THREE.MeshBasicMaterial({
          color: shot.turning_point ? '#cf3e24' : '#faf6ed',
          transparent: true,
          opacity: 0.0,
          side: THREE.DoubleSide,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(shot.bounce.pos[0], 0.020, -shot.bounce.pos[1]);
      this.trailGroup.add(ring);
      this.bounceRings.push({ ring, tBounce: shot.bounce.t, shotIndex: idx });
    }

    // Time-synced, camera-facing fading ribbon trail (bright vermilion-red at ball -> fades cleanly to nothing!)
    this.ribbonSamples = 84;
    const vertCount = this.ribbonSamples * 2;
    const positions = new Float32Array(vertCount * 3);
    const alphas = new Float32Array(vertCount);
    const colors = new Float32Array(vertCount * 3);
    const indices = [];
    for (let i = 0; i < this.ribbonSamples - 1; i += 1) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }

    const ribbonGeo = new THREE.BufferGeometry();
    ribbonGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ribbonGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    ribbonGeo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    ribbonGeo.setIndex(indices);

    const ribbonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
        attribute vec3 color;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.005) discard;
          gl_FragColor = vec4(vColor, vAlpha);
        }
      `,
    });

    this.trailRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    this.trailRibbon.frustumCulled = false;
    this.trailGroup.add(this.trailRibbon);

    // Larger, high-contrast optic-yellow pickleball (radius 0.36 ft so it reads clearly on a 390px phone!)
    this.ballGroup = new THREE.Group();
    this.ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 24, 18),
      new THREE.MeshStandardMaterial({
        color: '#e5ee26',
        emissive: '#585c08',
        emissiveIntensity: 0.32,
        roughness: 0.45,
        metalness: 0.0,
      })
    );
    this.ball.castShadow = true;
    this.ballGroup.add(this.ball);

    // Subtle crisp dark ink rim shell (BackSide) so the yellow ball pops against pale bright sky on a phone!
    const ballOutline = new THREE.Mesh(
      new THREE.SphereGeometry(0.405, 20, 14),
      new THREE.MeshBasicMaterial({ color: '#2b261c', side: THREE.BackSide, transparent: true, opacity: 0.55 })
    );
    this.ballGroup.add(ballOutline);
    this.scene.add(this.ballGroup);

    // Clear, grounded vertical court shadow directly beneath the ball (penumbra + crisp core!)
    this.ballShadowGroup = new THREE.Group();
    this.ballShadowOuter = new THREE.Mesh(
      new THREE.CircleGeometry(0.56, 24),
      new THREE.MeshBasicMaterial({ color: '#1a2429', transparent: true, opacity: 0.24, depthWrite: false })
    );
    this.ballShadowOuter.rotation.x = -Math.PI / 2;
    this.ballShadowOuter.position.y = 0.020;
    this.ballShadowGroup.add(this.ballShadowOuter);

    this.ballShadowCore = new THREE.Mesh(
      new THREE.CircleGeometry(0.33, 24),
      new THREE.MeshBasicMaterial({ color: '#12191d', transparent: true, opacity: 0.52, depthWrite: false })
    );
    this.ballShadowCore.rotation.x = -Math.PI / 2;
    this.ballShadowCore.position.y = 0.022;
    this.ballShadowGroup.add(this.ballShadowCore);
    this.scene.add(this.ballShadowGroup);

    // Subtle vertical height drop-line + ±height_error_ft bracket (shown cleanly when paused/scrubbed)
    this.heightDropLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)]),
      new THREE.LineBasicMaterial({ color: '#2b241d', transparent: true, opacity: 0.38 })
    );
    this.scene.add(this.heightDropLine);

    this.heightErrBar = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0, 0.3, 0)]),
      new THREE.LineBasicMaterial({ color: '#cf3e24', transparent: true, opacity: 0.88 })
    );
    this.scene.add(this.heightErrBar);
  }

  _updateFadingRibbon(t) {
    const N = this.ribbonSamples;
    const trailWindow = 2.65; // 2.65 seconds of crisp red-to-nothing tail!
    const posAttr = this.trailRibbon.geometry.attributes.position;
    const colAttr = this.trailRibbon.geometry.attributes.color;
    const alphaAttr = this.trailRibbon.geometry.attributes.aAlpha;

    const camPos = this.camera.position;
    const pts = [];
    for (let i = 0; i < N; i += 1) {
      const frac = i / (N - 1); // 0 = right at the ball, 1 = tail end
      const ts = Math.max(0, t - frac * trailWindow);
      const st = evaluateBall(this.point, ts);
      pts.push({ p: toThree(st.pos), frac, valid: t - frac * trailWindow >= 0 });
    }

    const tangent = new THREE.Vector3();
    const toCam = new THREE.Vector3();
    const side = new THREE.Vector3();
    const isBallView = this.viewMode === 'ball';
    const baseHalfW = isBallView ? 0.11 : (this.viewMode === 'above' ? 0.24 : 0.19);

    for (let i = 0; i < N; i += 1) {
      const cur = pts[i];
      const prev = pts[Math.max(0, i - 1)].p;
      const next = pts[Math.min(N - 1, i + 1)].p;
      tangent.subVectors(prev, next);
      if (tangent.lengthSq() < 1e-6) tangent.set(0, 0, -1);
      else tangent.normalize();

      toCam.subVectors(camPos, cur.p).normalize();
      side.crossVectors(tangent, toCam);
      if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
      else side.normalize();

      // Smooth width taper and exponential fade from bright vermilion-red to pure transparency!
      const u = cur.frac;
      const life = cur.valid ? Math.pow(1 - u, 1.85) : 0.0;
      const hw = baseHalfW * (0.22 + 0.78 * Math.pow(1 - u, 0.7));

      const lx = cur.p.x - side.x * hw;
      const ly = cur.p.y - side.y * hw;
      const lz = cur.p.z - side.z * hw;
      const rx = cur.p.x + side.x * hw;
      const ry = cur.p.y + side.y * hw;
      const rz = cur.p.z + side.z * hw;

      const v0 = i * 2;
      const v1 = v0 + 1;
      posAttr.setXYZ(v0, lx, ly, lz);
      posAttr.setXYZ(v1, rx, ry, rz);

      // Rich vermilion-red (#d13b22) near the ball warming gently toward pale terracotta as it vanishes
      const r = 0.82 - 0.10 * u;
      const g = 0.23 + 0.16 * u;
      const b = 0.13 + 0.12 * u;
      colAttr.setXYZ(v0, r, g, b);
      colAttr.setXYZ(v1, r, g, b);

      const alpha = life * 0.94;
      alphaAttr.setX(v0, alpha);
      alphaAttr.setX(v1, alpha);
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    alphaAttr.needsUpdate = true;
  }

  _bindPointerOrbit() {
    const dom = this.renderer.domElement;
    const pointers = new Map();
    let prevPinchDist = null;

    dom.addEventListener('pointerdown', (e) => {
      dom.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) this.userOrbiting = true;
      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        prevPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    dom.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId);
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1) {
        if (this.viewMode !== 'baseline') {
          this.viewMode = 'baseline';
          this.onViewChange?.('baseline');
        }
        this.orbit.yaw -= dx * 0.0065;
        this.orbit.pitch = Math.max(0.08, Math.min(1.48, this.orbit.pitch + dy * 0.0055));
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (prevPinchDist != null) {
          this.orbit.distance = Math.max(16, Math.min(72, this.orbit.distance * (prevPinchDist / Math.max(10, dist))));
        }
        prevPinchDist = dist;
      }
    });

    const release = (e) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) prevPinchDist = null;
      if (pointers.size === 0) this.userOrbiting = false;
    };
    dom.addEventListener('pointerup', release);
    dom.addEventListener('pointercancel', release);

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.viewMode !== 'baseline') {
        this.viewMode = 'baseline';
        this.onViewChange?.('baseline');
      }
      this.orbit.distance = Math.max(16, Math.min(72, this.orbit.distance * (1 + e.deltaY * 0.0009)));
    }, { passive: false });
  }

  resetOrbit() {
    const aspect = this.camera.aspect || 1;
    this.orbit.yaw = 0.11;
    this.orbit.pitch = aspect < 0.8 ? 0.38 : 0.34;
    this.orbit.distance = aspect < 0.8 ? 46.5 : 39.5;
    this.orbit.target.set(0, 1.0, -0.5);
  }

  setView(mode) {
    this.viewMode = mode;
    this.overrideCamera = null;
    if (mode === 'baseline') this.resetOrbit();
  }

  setCameraOverride(pos, target, fov = null) {
    this.overrideCamera = {
      pos: new THREE.Vector3(pos[0], pos[1], pos[2]),
      target: new THREE.Vector3(target[0], target[1], target[2]),
      fov,
    };
  }

  clearCameraOverride() {
    this.overrideCamera = null;
  }

  resize() {
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 0.75 ? 48 : 40;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (!this.camInitialized) this.resetOrbit();
  }

  update(t, opts = {}) {
    this.lastT = t;
    const { paused = false, snapCamera = false } = opts;

    const ballState = evaluateBall(this.point, t);
    const feet = evaluateFeet(this.point, t);
    const b3 = toThree(ballState.pos);

    // 1. Update ball & grounded court shadow directly beneath it
    this.ballGroup.position.copy(b3);
    this.ballShadowGroup.position.set(b3.x, 0, b3.z);
    const hFactor = Math.max(0.48, 1.0 - b3.y * 0.055);
    this.ballShadowCore.scale.setScalar(hFactor);
    this.ballShadowOuter.scale.setScalar(0.85 + b3.y * 0.06);
    this.ballShadowCore.material.opacity = Math.max(0.22, 0.56 - b3.y * 0.04);
    this.ballShadowOuter.material.opacity = Math.max(0.10, 0.26 - b3.y * 0.018);

    // 2. Vertical height indicator & ±error bracket (quiet when playing, crisp when paused)
    const dropPos = this.heightDropLine.geometry.attributes.position;
    dropPos.setXYZ(0, b3.x, 0.02, b3.z);
    dropPos.setXYZ(1, b3.x, b3.y, b3.z);
    dropPos.needsUpdate = true;
    this.heightDropLine.visible = paused;

    const errFt = ballState.shot.height_error_ft || 0.3;
    const errPos = this.heightErrBar.geometry.attributes.position;
    errPos.setXYZ(0, b3.x + 0.54, Math.max(0.05, b3.y - errFt), b3.z);
    errPos.setXYZ(1, b3.x + 0.54, b3.y + errFt, b3.z);
    errPos.needsUpdate = true;
    this.heightErrBar.visible = paused && this.viewMode !== 'above';

    // 3. Standing Office Noun cards (~2/3 compact height, unobstructed court!)
    const activeShot = ballState.shot;
    const dtSinceHit = t - activeShot.t_hit;
    const aspectNow = this.camera.aspect || 1;
    const isAbove = this.viewMode === 'above';

    for (const [id, entry] of this.playerCards.entries()) {
      const f = feet[id];
      if (!f) continue;
      entry.group.position.set(f[0], 0, -f[1]);

      let leanX = 0;
      let bobY = 0;
      if (id === activeShot.hitter && dtSinceHit >= 0 && dtSinceHit < 0.35) {
        const pulse = Math.sin((dtSinceHit / 0.35) * Math.PI);
        leanX = (entry.player.side === 'near' ? -0.14 : 0.14) * pulse;
        bobY = 0.11 * pulse;
      }

      if (isAbove) {
        if (aspectNow >= 1.15 && !this.overrideCamera) {
          entry.cardMesh.rotation.set(0, Math.PI / 2, 0);
          entry.cardMesh.rotateX(-1.18);
          entry.cardMesh.position.y = 0.54 + bobY * 0.4;
        } else {
          entry.cardMesh.rotation.set(-1.18, 0, 0);
          entry.cardMesh.position.y = 0.54 + bobY * 0.4;
        }
      } else {
        entry.cardMesh.rotation.set(leanX, 0, 0);
        entry.cardMesh.position.y = this.cardH / 2 + 0.12 + bobY;
      }

      entry.footRing.material.opacity = id === activeShot.hitter ? 0.88 : 0.34;
      entry.footRing.scale.setScalar(id === activeShot.hitter ? 1.2 : 1.0);
    }

    // 4. Bounce chalk rings (appear on bounce, fade softly over 5.5s so court stays clean!)
    for (const br of this.bounceRings) {
      if (t >= br.tBounce) {
        const dtB = t - br.tBounce;
        const fade = Math.max(0.14, 1.0 - dtB / 6.0);
        const pop = dtB < 0.32 ? 1 + 0.65 * Math.sin((dtB / 0.32) * Math.PI) : 1.0;
        br.ring.visible = true;
        br.ring.scale.setScalar(pop);
        br.ring.material.opacity = (br.shotIndex === ballState.shotIndex ? 0.92 : 0.45) * fade;
      } else {
        br.ring.visible = false;
      }
    }

    // Net-clip ripple on Shot 14 (t = 14.28s)
    const shot14 = this.point.shots[this.point.shots.length - 1];
    if (shot14 && shot14.net_hit && t >= shot14.net_hit.t) {
      const dtN = t - shot14.net_hit.t;
      const fade = Math.max(0, 1 - dtN / 1.1);
      this.netClipRing.material.opacity = fade * 0.95;
      this.netClipRing.scale.setScalar(1 + dtN * 3.0);
      this.netClipRing.visible = fade > 0.01;
    } else {
      this.netClipRing.visible = false;
    }

    // 5. Update camera BEFORE building camera-facing ribbon so ribbon always faces exact camera!
    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();
    const aspect = this.camera.aspect || 1;

    if (this.overrideCamera) {
      desiredPos.copy(this.overrideCamera.pos);
      desiredTarget.copy(this.overrideCamera.target);
      if (this.overrideCamera.fov && this.camera.fov !== this.overrideCamera.fov) {
        this.camera.fov = this.overrideCamera.fov;
        this.camera.updateProjectionMatrix();
      }
    } else if (this.viewMode === 'above') {
      const distY = aspect < 0.75 ? 64.0 : 54.0;
      desiredPos.set(0, distY, 0.01);
      desiredTarget.set(0, 0, 0);
    } else if (this.viewMode === 'ball') {
      const vel = ballState.vel;
      const horizSpeed = Math.hypot(vel[0], vel[1]);
      let dirX = 0;
      let dirZ = -1;
      if (horizSpeed > 0.8) {
        dirX = vel[0] / horizSpeed;
        dirZ = -vel[1] / horizSpeed;
      } else {
        dirZ = b3.z >= 0 ? -1 : 1;
      }
      const back = 8.4;
      const sideOffset = (dirX >= 0 ? -1.5 : 1.5);
      desiredPos.set(
        b3.x - dirX * back + sideOffset,
        Math.max(2.6, b3.y + 2.4),
        b3.z - dirZ * back
      );
      desiredTarget.set(
        b3.x + dirX * 9.5,
        Math.max(1.2, b3.y * 0.65),
        b3.z + dirZ * 9.5
      );
    } else {
      const r = this.orbit.distance;
      const cp = Math.cos(this.orbit.pitch);
      desiredTarget.copy(this.orbit.target);
      desiredPos.set(
        desiredTarget.x + r * cp * Math.sin(this.orbit.yaw),
        desiredTarget.y + r * Math.sin(this.orbit.pitch),
        desiredTarget.z + r * cp * Math.cos(this.orbit.yaw)
      );
    }

    const instant = !this.camInitialized || this.reducedMotion || snapCamera || this.userOrbiting || Boolean(this.overrideCamera);
    if (instant) {
      this.camPosCur.copy(desiredPos);
      this.camTargetCur.copy(desiredTarget);
      this.camInitialized = true;
    } else {
      const alpha = this.viewMode === 'ball' ? 0.11 : 0.14;
      this.camPosCur.lerp(desiredPos, alpha);
      this.camTargetCur.lerp(desiredTarget, alpha);
    }

    if (this.viewMode === 'above') {
      if (aspect >= 1.15 && !this.overrideCamera) {
        this.camera.up.set(-1, 0, 0);
      } else {
        this.camera.up.set(0, 0, -1);
      }
    } else {
      this.camera.up.set(0, 1, 0);
    }

    this.camera.position.copy(this.camPosCur);
    this.camera.lookAt(this.camTargetCur);

    // 6. Now build the time-locked red-to-nothing fading ribbon facing this exact camera!
    this._updateFadingRibbon(t);

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
