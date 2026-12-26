// Nocturnal stop-motion 3D office scene for "The long way to midnight".
// Pure Three.js r185 (vendored), procedural handmade materials, 14 physically linked props,
// 5 whole Office Noun printed standing cards turning to follow the action, and filmic dolly camera.

import * as THREE from './vendor/three.module.min.js';
import { RUN_DATA } from './run-data.js';
import {
  makeWoodTexture,
  makeLinenTexture,
  makeRulerTexture,
  makeMemoTexture,
  makeCalendarCardTexture,
  makeGongTexture,
  makeNightTownTexture,
  makeNounCardTexture,
  makeWallTexture,
  makeCeramicTexture,
  makeLedgerCoverTexture,
  makeDustSpriteTexture,
  makeLightConeTexture,
  makeWindowGlowTexture,
} from './textures.js';

const L = RUN_DATA.layout;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function sampleTrack(track, t) {
  const { t0, t1, dt, n, data } = track;
  if (n === 0) return {};
  const clamped = clamp(t, t0, t1);
  const fIdx = (clamped - t0) / dt;
  const i0 = Math.min(n - 1, Math.max(0, Math.floor(fIdx)));
  const i1 = Math.min(n - 1, i0 + 1);
  const frac = fIdx - i0;
  const out = {};
  for (const k of Object.keys(data)) {
    const arr = data[k];
    const a = arr[i0];
    const b = arr[i1];
    if (Array.isArray(a)) {
      out[k] = a.map((v, j) => (v < 0 || b[j] < 0 ? (frac < 0.5 ? v : b[j]) : v + (b[j] - v) * frac));
    } else {
      out[k] = a + (b - a) * frac;
    }
  }
  return out;
}

/** Smooth Catmull-Rom interpolation across the choreographed camera keyframes */
function sampleCamera(t) {
  const keys = RUN_DATA.cameraKeys;
  if (t <= keys[0].t) return keys[0];
  if (t >= keys[keys.length - 1].t) return keys[keys.length - 1];

  let i = 0;
  while (i < keys.length - 2 && keys[i + 1].t < t) i++;
  const k0 = keys[Math.max(0, i - 1)];
  const k1 = keys[i];
  const k2 = keys[Math.min(keys.length - 1, i + 1)];
  const k3 = keys[Math.min(keys.length - 1, i + 2)];
  const u = clamp((t - k1.t) / Math.max(1e-5, k2.t - k1.t), 0, 1);
  // Smoothstepped Catmull-Rom blend for silky stop-motion camera dolly
  const s = u * u * (3 - 2 * u);
  const s2 = s * s;
  const s3 = s2 * s;

  const cr = (p0, p1, p2, p3) =>
    0.5 * ((2 * p1) + (-p0 + p2) * s + (2 * p0 - 5 * p1 + 4 * p2 - p3) * s2 + (-p0 + 3 * p1 - 3 * p2 + p3) * s3);

  return {
    pos: [0, 1, 2].map((a) => cr(k0.pos[a], k1.pos[a], k2.pos[a], k3.pos[a])),
    look: [0, 1, 2].map((a) => cr(k0.look[a], k1.look[a], k2.look[a], k3.look[a])),
    focus: [0, 1, 2].map((a) => cr(k0.focus[a], k1.focus[a], k2.focus[a], k3.focus[a])),
    fov: k1.fov + (k2.fov - k1.fov) * s,
  };
}

export class OfficeScene {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.reducedMotion = reducedMotion;
    this.t = 0;
    this.realTime = 0;

    // Interactive look-around offset (drifts smoothly back to 0 on release!)
    this.dragYaw = 0;
    this.dragPitch = 0;
    this.targetDragYaw = 0;
    this.targetDragPitch = 0;
    this.isDragging = false;
    this.cameraOverride = null; // used by film renderer for custom framing if desired

    // Renderer
    const isFilm = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('film') === '1';
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: isFilm,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0e17);
    this.scene.fog = new THREE.FogExp2(0x0c111b, 0.115);

    // Camera
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.05, 24);
    this._camForward = new THREE.Vector3();
    this._camUp = new THREE.Vector3();

    // Shared materials
    this.mats = this._createMaterials();

    // Build world & props
    this._buildRoomAndFurniture();
    this._buildLighting();
    this._buildDustMotes();
    this._buildProps();
    this._buildNounCards();

    // Raycaster for touching the marble directly in 3D
    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2();

    this.resize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight);
    this.applyTime(0);
  }

  _createMaterials() {
    const walnutTex = makeWoodTexture(101, '#4c3221', '#26170d', '#6e4a31', 3, 2);
    const oakTex = makeWoodTexture(202, '#69492e', '#3a2414', '#8b6440', 3, 2);
    const floorTex = makeWoodTexture(303, '#251b14', '#130d09', '#38291f', 5, 4);
    const wallTex = makeWallTexture();
    const ceramicTex = makeCeramicTexture();

    return {
      walnut: new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.54, metalness: 0.04 }),
      oak: new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.46, metalness: 0.04 }),
      darkWood: new THREE.MeshStandardMaterial({ color: 0x26180f, roughness: 0.62, metalness: 0.05 }),
      floor: new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72, metalness: 0.03 }),
      wall: new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92, metalness: 0.0 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xd1a44a, roughness: 0.28, metalness: 0.86 }),
      agedBrass: new THREE.MeshStandardMaterial({ color: 0x9b7634, roughness: 0.44, metalness: 0.76 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.22, metalness: 0.88 }),
      enamelGreen: new THREE.MeshStandardMaterial({ color: 0x1e4434, roughness: 0.36, metalness: 0.24 }),
      emeraldGlass: new THREE.MeshStandardMaterial({
        color: 0x1b6b47,
        emissive: 0x0b3822,
        emissiveIntensity: 0.65,
        roughness: 0.22,
        metalness: 0.1,
      }),
      paper: new THREE.MeshStandardMaterial({ color: 0xf1e7d2, roughness: 0.88, metalness: 0.0 }),
      kraft: new THREE.MeshStandardMaterial({ color: 0xc2aa86, roughness: 0.9, metalness: 0.0 }),
      rubberPink: new THREE.MeshStandardMaterial({ color: 0xd47d7a, roughness: 0.82, metalness: 0.0 }),
      rubberBlue: new THREE.MeshStandardMaterial({ color: 0x4b6e8c, roughness: 0.82, metalness: 0.0 }),
      ceramic: new THREE.MeshStandardMaterial({ map: ceramicTex, roughness: 0.44, metalness: 0.02 }),
      creamEnamel: new THREE.MeshStandardMaterial({ color: 0xded5c4, roughness: 0.38, metalness: 0.08 }),
      darkInk: new THREE.MeshStandardMaterial({ color: 0x1e1c1a, roughness: 0.65, metalness: 0.15 }),
      crimsonSilk: new THREE.MeshStandardMaterial({ color: 0x942c28, roughness: 0.72, metalness: 0.05 }),
      cork: new THREE.MeshStandardMaterial({ color: 0xb68652, roughness: 0.92, metalness: 0.0 }),
      redWax: new THREE.MeshStandardMaterial({ color: 0xb8382a, roughness: 0.42, metalness: 0.06 }),
      coffee: new THREE.MeshStandardMaterial({ color: 0x1e110a, roughness: 0.14, metalness: 0.08 }),
      aquaGlass: new THREE.MeshPhysicalMaterial({
        color: 0x89c9dc,
        transparent: true,
        opacity: 0.34,
        roughness: 0.12,
        metalness: 0.05,
        transmission: 0.25,
        depthWrite: false,
      }),
      clearGlass: new THREE.MeshPhysicalMaterial({
        color: 0xdceef5,
        transparent: true,
        opacity: 0.24,
        roughness: 0.08,
        metalness: 0.05,
        depthWrite: false,
      }),
      waterFill: new THREE.MeshStandardMaterial({
        color: 0x67b4ce,
        emissive: 0x113646,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.62,
        roughness: 0.14,
      }),
      twine: new THREE.MeshStandardMaterial({ color: 0xd9cbb0, roughness: 0.94, metalness: 0.0 }),
    };
  }

  _buildRoomAndFurniture() {
    const floorY = -0.84;

    // Floor planks
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), this.mats.floor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.2, floorY, 0);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Back wall with tall industrial window opening
    const wallZ = -1.28;
    const lowerWall = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.02, 0.12), this.mats.wall);
    lowerWall.position.set(0.2, floorY + 0.51, wallZ);
    lowerWall.receiveShadow = true;
    this.scene.add(lowerWall);

    // Side wall piers framing the wide night window (window x in [-2.35, 2.75], y in [0.18, 2.15])
    for (const px of [-3.65, 4.05]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.4, 0.12), this.mats.wall);
      pier.position.set(px, 0.85, wallZ);
      pier.receiveShadow = true;
      this.scene.add(pier);
    }
    const upperWall = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.9, 0.12), this.mats.wall);
    upperWall.position.set(0.2, 2.55, wallZ);
    this.scene.add(upperWall);

    // Deep walnut window sill & dark painted steel mullions
    const sill = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.055, 0.24), this.mats.darkWood);
    sill.position.set(0.2, 0.17, wallZ + 0.05);
    sill.receiveShadow = true;
    this.scene.add(sill);

    const mullionMat = new THREE.MeshStandardMaterial({ color: 0x141821, roughness: 0.55, metalness: 0.35 });
    for (let i = 0; i <= 6; i++) {
      const mx = -2.35 + (i / 6) * 5.1;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 2.02, 0.04), mullionMat);
      bar.position.set(mx, 1.18, wallZ + 0.01);
      this.scene.add(bar);
    }
    for (const my of [0.19, 0.86, 1.52, 2.16]) {
      const hbar = new THREE.Mesh(new THREE.BoxGeometry(5.14, 0.032, 0.04), mullionMat);
      hbar.position.set(0.2, my, wallZ + 0.01);
      this.scene.add(hbar);
    }

    // Soft painterly night-town backdrop outside the window + individual building lights
    // behind the gong that switch off one by one after midnight as if the building is going home!
    const { texture: townTex, closingWindows } = makeNightTownTexture();
    const townMat = new THREE.MeshBasicMaterial({ map: townTex, fog: false });
    const townPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 5.2), townMat);
    townPlane.position.set(0.2, 1.05, -3.55);
    this.scene.add(townPlane);

    const warmWinTex = makeWindowGlowTexture(true);
    const coolWinTex = makeWindowGlowTexture(false);
    this.closingWindowMeshes = [];
    const totalWin = Math.max(1, closingWindows.length);
    closingWindows.forEach((w, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        map: w.warm ? warmWinTex : coolWinTex,
        transparent: true,
        opacity: 1.0,
        fog: false,
        depthWrite: false,
      });
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), mat);
      quad.position.set(w.worldX, w.worldY, -3.52);
      this.scene.add(quad);
      // Stagger switch-off times cleanly between t = 88.6s and t = 91.6s (right as "happy new year" fades in!)
      const offAt = 88.6 + (idx / totalWin) * 2.9;
      this.closingWindowMeshes.push({ mesh: quad, mat, offAt });
    });

    // Subtle mist veil drifting softly between window and town
    const mistMat = new THREE.MeshBasicMaterial({
      color: 0x1d2940,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    this.mistPlane = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 2.6), mistMat);
    this.mistPlane.position.set(0.2, 0.6, -2.4);
    this.scene.add(this.mistPlane);

    // Cozy window sill props (tiny ceramic planter + stacked almanacs)
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.042, 0.085, 16), this.mats.ceramic);
    pot.position.set(-1.35, 0.24, wallZ + 0.06);
    this.scene.add(pot);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f533b, roughness: 0.72 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), leafMat);
      leaf.scale.set(0.65, 1.45, 0.5);
      leaf.position.set(-1.35 + Math.cos(a) * 0.026, 0.30, wallZ + 0.06 + Math.sin(a) * 0.026);
      leaf.rotation.z = -Math.cos(a) * 0.55;
      leaf.rotation.x = Math.sin(a) * 0.55;
      this.scene.add(leaf);
    }

    // --- WALNUT DESK (Left half: x in [-2.35, 0.25], top surface at y = 0.00) ---
    const deskW = 2.60;
    const deskD = 1.44;
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.052, deskD), this.mats.walnut);
    deskTop.position.set(-1.05, -0.026, -0.04);
    deskTop.receiveShadow = true;
    deskTop.castShadow = true;
    this.scene.add(deskTop);

    // Subtle leather blotter pad on left desk
    const blotterMat = new THREE.MeshStandardMaterial({ color: 0x24332a, roughness: 0.78, metalness: 0.02 });
    const blotter = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.003, 0.68), blotterMat);
    blotter.position.set(-1.44, 0.0015, 0.14);
    blotter.receiveShadow = true;
    this.scene.add(blotter);

    // Desk apron + tapered legs
    const deskApron = new THREE.Mesh(new THREE.BoxGeometry(deskW - 0.14, 0.11, deskD - 0.14), this.mats.darkWood);
    deskApron.position.set(-1.05, -0.105, -0.04);
    this.scene.add(deskApron);
    for (const lx of [-2.26, 0.16]) {
      for (const lz of [-0.66, 0.58]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.018, 0.78, 10), this.mats.darkWood);
        leg.position.set(lx, -0.45, lz);
        this.scene.add(leg);
      }
    }

    // --- STEPPED OAK MEETING TABLE (Right half: x in [0.25, 2.86], top surface at y = -0.14) ---
    const tableW = 2.61;
    const tableD = 1.52;
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(tableW, 0.052, tableD), this.mats.oak);
    tableTop.position.set(1.555, L.tableY - 0.026, -0.04);
    tableTop.receiveShadow = true;
    tableTop.castShadow = true;
    this.scene.add(tableTop);

    const tableApron = new THREE.Mesh(new THREE.BoxGeometry(tableW - 0.16, 0.09, tableD - 0.18), this.mats.darkWood);
    tableApron.position.set(1.555, L.tableY - 0.095, -0.04);
    this.scene.add(tableApron);
    for (const lx of [0.36, 2.74]) {
      for (const lz of [-0.68, 0.60]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.64, 10), this.mats.darkWood);
        leg.position.set(lx, L.tableY - 0.38, lz);
        this.scene.add(leg);
      }
    }

    // Quiet background desk set dressing (pencil cup & stacked notebooks far left-back, never blocking)
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.095, 16), this.mats.agedBrass);
    cup.position.set(-2.12, 0.048, -0.34);
    cup.castShadow = true;
    this.scene.add(cup);
    const extraColors = [0xd6a63b, 0x8e3b2e, 0x3b5870];
    extraColors.forEach((col, i) => {
      const p = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 })
      );
      p.position.set(-2.12 + (i - 1) * 0.012, 0.09, -0.34 + (i % 2) * 0.01);
      p.rotation.z = (i - 1) * 0.14;
      this.scene.add(p);
    });
  }

  _buildLighting() {
    // Rich warm nocturnal wooden-room bounce so dark walnut, leather & linen never crush to black
    const hemi = new THREE.HemisphereLight(0x6e8bbd, 0x523824, 1.08);
    this.scene.add(hemi);

    // Cool moonlight slanting softly through the tall window from behind
    const moon = new THREE.DirectionalLight(0x88acd8, 0.65);
    moon.position.set(-0.8, 2.8, -3.2);
    moon.target.position.set(0.3, -0.1, 0.2);
    this.scene.add(moon);
    this.scene.add(moon.target);

    // Primary warm golden pool lighting the active desk/table zone (sole shadow caster -> 60fps on phones!)
    this.keyLight = new THREE.SpotLight(0xffc070, 7.2, 5.8, Math.PI * 0.44, 0.76, 1.15);
    this.keyLight.position.set(-1.72, 1.32, 0.56);
    this.keyLight.target.position.set(-1.78, 0.06, 0.12);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.radius = 3.0;
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    // Roving warm accent PointLight: rides inside the glowing marble (0-13s), warms the desk/mug (13-84s),
    // and blooms warmly on the brass gong at midnight (84-96s)!
    this.accentLight = new THREE.PointLight(0xffbd54, 2.6, 2.2, 1.5);
    this.accentLight.position.set(L.marbleStartX, L.ledgerTopY + 0.05, L.marbleZ + 0.04);
    this.scene.add(this.accentLight);
  }

  _buildDustMotes() {
    const count = 135;
    const positions = new Float32Array(count * 3);
    this._dustSeeds = new Float32Array(count * 3);
    let s = 552026;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < count; i++) {
      const x = -2.2 + rnd() * 5.0;
      const y = -0.1 + rnd() * 1.15;
      const z = -0.65 + rnd() * 1.25;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this._dustSeeds[i * 3] = rnd() * Math.PI * 2;
      this._dustSeeds[i * 3 + 1] = 0.08 + rnd() * 0.18;
      this._dustSeeds[i * 3 + 2] = 0.008 + rnd() * 0.016;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffdfaa,
      map: makeDustSpriteTexture(),
      size: 0.024,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dustPoints = new THREE.Points(geo, mat);
    this.scene.add(this.dustPoints);
  }

  _buildProps() {
    // -------------------------------------------------------------------------
    // 1. DOUBLE LEATHER LEDGERS & AMBER GLASS MARBLE
    // -------------------------------------------------------------------------
    const ledgerMat1 = new THREE.MeshStandardMaterial({ color: 0x4b2421, roughness: 0.64 });
    const ledgerMat2 = new THREE.MeshStandardMaterial({ color: 0x25313e, roughness: 0.62 });
    const ledgerTopMat = new THREE.MeshStandardMaterial({ map: makeLedgerCoverTexture(), roughness: 0.56 });
    const ledger1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.072, 0.28), ledgerMat1);
    ledger1.position.set(-1.98, 0.036, L.marbleZ);
    ledger1.castShadow = true;
    ledger1.receiveShadow = true;
    this.scene.add(ledger1);

    const ledger2Group = new THREE.Group();
    ledger2Group.position.set(-1.98, 0.108, L.marbleZ);
    ledger2Group.rotation.z = -0.008;
    const ledger2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.39, 0.072, 0.25),
      [this.mats.paper, ledgerMat1, ledgerTopMat, ledgerMat2, this.mats.paper, ledgerMat2]
    );
    ledger2.castShadow = true;
    ledger2.receiveShadow = true;
    ledger2Group.add(ledger2);
    // Cream pages inset
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.378, 0.056, 0.238), this.mats.paper);
    pages.position.x = 0.004;
    ledger2Group.add(pages);
    this.scene.add(ledger2Group);

    // Luminous honey-amber glass marble — the brightest thing in the frame until its part is over!
    const marbleGroup = new THREE.Group();
    this.marbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffd26a,
      emissive: 0xff9a24,
      emissiveIntensity: 1.45,
      roughness: 0.06,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    this.marbleMesh = new THREE.Mesh(new THREE.SphereGeometry(L.marbleRadius, 28, 24), this.marbleMat);
    this.marbleMesh.castShadow = true;
    marbleGroup.add(this.marbleMesh);

    // Bright internal cat's-eye swirl band inside marble so rolling spin is unmistakably visible!
    const swirl = new THREE.Mesh(
      new THREE.TorusGeometry(L.marbleRadius * 0.58, 0.0042, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xfff0c2 })
    );
    swirl.rotation.x = Math.PI * 0.35;
    this.marbleMesh.add(swirl);

    // Soft pulsing idle beacon ring beneath marble (fades out once rolling!)
    this.marbleHalo = new THREE.Mesh(
      new THREE.RingGeometry(L.marbleRadius * 1.15, L.marbleRadius * 1.75, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd27d, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    this.marbleHalo.rotation.x = -Math.PI / 2;
    this.marbleHalo.position.set(L.marbleStartX, L.ledgerTopY + 0.003, L.marbleZ);
    this.scene.add(this.marbleHalo);

    this.marbleGroup = marbleGroup;
    this.scene.add(marbleGroup);

    // -------------------------------------------------------------------------
    // 2. MAPLE 12-INCH RULER RAMP ON STAMP BLOCK & RUBBER ERASER
    // -------------------------------------------------------------------------
    const rStart = new THREE.Vector3(...L.rulerStart);
    const rEnd = new THREE.Vector3(...L.rulerEnd);
    const rLen = rStart.distanceTo(rEnd);
    const rMid = rStart.clone().add(rEnd).multiplyScalar(0.5);
    const rAngle = Math.atan2(rEnd.y - rStart.y, rEnd.x - rStart.x);

    const rulerTex = makeRulerTexture();
    const rulerMat = new THREE.MeshStandardMaterial({ map: rulerTex, roughness: 0.48, metalness: 0.08 });
    const rulerMesh = new THREE.Mesh(new THREE.BoxGeometry(rLen + 0.04, 0.012, 0.064), rulerMat);
    rulerMesh.position.copy(rMid);
    rulerMesh.rotation.z = rAngle;
    rulerMesh.castShadow = true;
    rulerMesh.receiveShadow = true;
    this.scene.add(rulerMesh);

    // Support 1: Wooden rubber-stamp block on left
    const stampBlock = new THREE.Mesh(new THREE.BoxGeometry(0.08, rStart.y - 0.004, 0.085), this.mats.walnut);
    stampBlock.position.set(rStart.x + 0.02, (rStart.y - 0.004) * 0.5, L.marbleZ);
    stampBlock.castShadow = true;
    stampBlock.receiveShadow = true;
    this.scene.add(stampBlock);

    // Support 2: Classic two-tone pink & blue office rubber eraser on right
    const erPink = new THREE.Mesh(new THREE.BoxGeometry(0.048, rEnd.y - 0.004, 0.072), this.mats.rubberPink);
    erPink.position.set(rEnd.x - 0.025, (rEnd.y - 0.004) * 0.5, L.marbleZ);
    erPink.castShadow = true;
    const erBlue = new THREE.Mesh(new THREE.BoxGeometry(0.024, rEnd.y - 0.004, 0.072), this.mats.rubberBlue);
    erBlue.position.set(rEnd.x + 0.011, (rEnd.y - 0.004) * 0.5, L.marbleZ);
    this.scene.add(erPink, erBlue);

    // -------------------------------------------------------------------------
    // 3. YELLOW #2 PENCIL SEESAW & TURNED BRASS PAPERWEIGHT CYLINDER
    // -------------------------------------------------------------------------
    // Black steel binder-clip fulcrum
    const fulcrum = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.028, 3), this.mats.darkInk);
    fulcrum.position.set(L.seesawPivot[0], 0.014, L.seesawPivot[2]);
    fulcrum.rotation.y = Math.PI / 2;
    fulcrum.castShadow = true;
    this.scene.add(fulcrum);

    this.seesawPivot = new THREE.Group();
    this.seesawPivot.position.set(...L.seesawPivot);
    const pencilBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, L.seesawLen - 0.045, 6),
      new THREE.MeshStandardMaterial({ color: 0xe3b136, roughness: 0.45 })
    );
    pencilBody.rotation.z = Math.PI / 2;
    pencilBody.castShadow = true;
    this.seesawPivot.add(pencilBody);

    // Brass ferrule + pink eraser on right end
    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.018, 12), this.mats.brass);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.x = L.seesawLen * 0.5 - 0.02;
    const pEraser = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 12), this.mats.rubberPink);
    pEraser.rotation.z = Math.PI / 2;
    pEraser.position.x = L.seesawLen * 0.5 - 0.004;
    // Shaved cedar cone + graphite tip on left
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.009, 0.028, 6),
      new THREE.MeshStandardMaterial({ color: 0xdab88c, roughness: 0.72 })
    );
    cone.rotation.z = Math.PI / 2;
    cone.position.x = -(L.seesawLen * 0.5 - 0.012);
    // Small brass catch pad on left side of pencil so marble hits cleanly
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.005, 0.042), this.mats.agedBrass);
    pad.position.set(-0.10, 0.01, 0);
    this.seesawPivot.add(ferrule, pEraser, cone, pad);
    this.scene.add(this.seesawPivot);

    // Heavy turned brass paperweight cylinder kicked by pencil seesaw
    this.brassCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.062, 20), this.mats.brass);
    this.brassCyl.rotation.x = Math.PI / 2;
    this.brassCyl.castShadow = true;
    this.scene.add(this.brassCyl);

    // -------------------------------------------------------------------------
    // 4. NINE LINEN ARCHIVAL OFFICE BINDERS (DOMINO CASCADE)
    // -------------------------------------------------------------------------
    const binderPalette = [
      ['#6b2824', 'Q1'],
      ['#26384d', 'Q2'],
      ['#254434', 'Q3'],
      ['#986d28', 'Q4'],
      ['#363942', 'LEDGER'],
      ['#7d4327', 'TAX'],
      ['#203832', 'NOTES'],
      ['#562f42', 'MAIL'],
      ['#2b4156', 'DEC'],
    ];
    this.binderPivots = [];
    for (let i = 0; i < L.binderCount; i++) {
      const [hex, label] = binderPalette[i % binderPalette.length];
      const bx = L.binderBaseX + i * L.binderSpacing;
      const pivot = new THREE.Group();
      // Pivot at bottom-right corner edge so rigid-body tipping never clips desk!
      pivot.position.set(bx + L.binderThick * 0.5, 0.0, L.binderZ);

      const linenTex = makeLinenTexture(hex, label, 500 + i * 19);
      const spineMat = new THREE.MeshStandardMaterial({ map: linenTex, roughness: 0.84 });
      const coverMat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.86 });
      const pageMat = this.mats.paper;
      const materials = [coverMat, coverMat, pageMat, coverMat, spineMat, spineMat];

      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(L.binderThick, L.binderHeight, 0.21),
        materials
      );
      mesh.position.set(-L.binderThick * 0.5, L.binderHeight * 0.5, 0);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pivot.add(mesh);

      this.scene.add(pivot);
      this.binderPivots.push(pivot);
    }

    // -------------------------------------------------------------------------
    // 5. CAST-IRON TWO-HOLE PUNCH & 32 PAPER CONFETTI DOTS
    // -------------------------------------------------------------------------
    const punchGroup = new THREE.Group();
    punchGroup.position.set(...L.punchPos);
    const pBase = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.13), this.mats.enamelGreen);
    pBase.position.y = 0.013;
    pBase.castShadow = true;
    pBase.receiveShadow = true;
    punchGroup.add(pBase);

    // Chrome throat & paper guides
    const pGuide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.032, 0.10), this.mats.chrome);
    pGuide.position.set(0.01, 0.032, 0);
    punchGroup.add(pGuide);

    // Hinged cast-iron lever arm
    this.punchLeverPivot = new THREE.Group();
    this.punchLeverPivot.position.set(0.038, 0.042, 0);
    const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.018, 0.095), this.mats.enamelGreen);
    leverArm.position.set(-0.048, 0.008, 0);
    leverArm.castShadow = true;
    this.punchLeverPivot.add(leverArm);
    // Extended brass striker finger that reaches back to press the fan power toggle!
    const striker = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, 0.28), this.mats.brass);
    striker.position.set(0.006, 0.006, -0.16);
    this.punchLeverPivot.add(striker);
    punchGroup.add(this.punchLeverPivot);
    this.scene.add(punchGroup);

    // 32 crisp white paper hole-punch dots (chads)
    const dotGeo = new THREE.CircleGeometry(0.0065, 10);
    const dotMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.9, side: THREE.DoubleSide });
    this.confettiMeshes = [];
    for (let i = 0; i < RUN_DATA.tracks.confetti.length; i++) {
      const m = new THREE.Mesh(dotGeo, dotMat);
      m.visible = false;
      this.scene.add(m);
      this.confettiMeshes.push(m);
    }

    // -------------------------------------------------------------------------
    // 6. VINTAGE DARK-GREEN & BRASS-CAGED DESK FAN + PAPER WIND SAIL
    // -------------------------------------------------------------------------
    const fanGroup = new THREE.Group();
    fanGroup.position.set(...L.fanPos);
    // Aim slightly right-forward toward the memo stack!
    fanGroup.rotation.y = 0.56;

    const fBase = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.072, 0.028, 20), this.mats.enamelGreen);
    fBase.position.y = 0.014;
    fBase.castShadow = true;
    fanGroup.add(fBase);

    // Ivory toggle button on fan base
    this.fanButtonMesh = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.022), this.mats.paper);
    this.fanButtonMesh.position.set(0.02, 0.032, 0.045);
    fanGroup.add(this.fanButtonMesh);

    const fNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.14, 12), this.mats.enamelGreen);
    fNeck.position.y = 0.095;
    fanGroup.add(fNeck);

    const fMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.095, 18), this.mats.enamelGreen);
    fMotor.rotation.z = Math.PI / 2;
    fMotor.position.set(-0.02, 0.175, 0);
    fMotor.castShadow = true;
    fanGroup.add(fMotor);

    // Brass wire guard rings
    const cageOuter = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.004, 8, 28), this.mats.brass);
    cageOuter.rotation.y = Math.PI / 2;
    cageOuter.position.set(0.045, 0.175, 0);
    const cageInner = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.003, 8, 20), this.mats.brass);
    cageInner.rotation.y = Math.PI / 2;
    cageInner.position.set(0.055, 0.175, 0);
    fanGroup.add(cageOuter, cageInner);

    // 4 sculpted brass fan blades
    this.fanBladesPivot = new THREE.Group();
    this.fanBladesPivot.position.set(0.042, 0.175, 0);
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), this.mats.brass);
    this.fanBladesPivot.add(hub);
    for (let b = 0; b < 4; b++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.x = (b / 4) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.088, 0.036), this.mats.brass);
      blade.position.y = 0.052;
      blade.rotation.y = 0.34;
      bladeWrap.add(blade);
      this.fanBladesPivot.add(bladeWrap);
    }
    fanGroup.add(this.fanBladesPivot);
    this.scene.add(fanGroup);

    // Folded-paper wind vane/sail at edge of desk right in front of Memo #1
    this.vanePivot = new THREE.Group();
    this.vanePivot.position.set(L.memoStartX - 0.06, 0.0, 0.12);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.14, 0.11), this.mats.paper);
    sail.position.y = 0.07;
    sail.castShadow = true;
    this.vanePivot.add(sail);
    this.scene.add(this.vanePivot);

    // -------------------------------------------------------------------------
    // 7. STEPPED WOOD EASEL, TEN RULED OFFICE MEMOS & BRASS CLIP LATCH
    // -------------------------------------------------------------------------
    // Stepped wooden ramp bridging desk (x=0.25, y=0) down to meeting table (x=0.92, y=-0.14)
    const stepBridge = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.016, 0.18), this.mats.walnut);
    stepBridge.position.set(0.57, -0.068, 0.12);
    stepBridge.rotation.z = Math.atan2(-0.14, 0.68);
    stepBridge.receiveShadow = true;
    this.scene.add(stepBridge);

    this.memoPivots = [];
    for (let i = 0; i < L.memoCount; i++) {
      const mx = L.memoStartX + i * L.memoSpacing;
      const u = i / Math.max(1, L.memoCount - 1);
      const my = -0.14 * u;
      const pivot = new THREE.Group();
      pivot.position.set(mx, my, 0.12);

      // Tiny brass rail hinge clip at base
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.13), this.mats.agedBrass);
      pivot.add(hinge);

      const memoTex = makeMemoTexture(i);
      const memoFace = new THREE.MeshStandardMaterial({ map: memoTex, roughness: 0.88 });
      const memoMats = [memoFace, memoFace, this.mats.paper, this.mats.paper, this.mats.paper, this.mats.paper];
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.145, 0.115), memoMats);
      card.position.y = 0.074;
      card.castShadow = true;
      card.receiveShadow = true;
      pivot.add(card);
      this.scene.add(pivot);
      this.memoPivots.push(pivot);
    }

    // Brass clip latch holding back the coffee mug
    this.latchPivot = new THREE.Group();
    this.latchPivot.position.set(0.91, L.tableY + 0.025, 0.12);
    const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.012, 0.028), this.mats.brass);
    latchBar.position.x = 0.02;
    this.latchPivot.add(latchBar);
    this.scene.add(this.latchPivot);

    // -------------------------------------------------------------------------
    // 8. WAXED OAK TRACK, TABLE SEAM + PAPERCLIP & SPECKLED COFFEE MUG (NEAR-FAIL!)
    // -------------------------------------------------------------------------
    const mugTrackLen = L.mugEndX - L.mugStartX + 0.12;
    const mugTrackAngle = Math.atan2(-0.024, L.mugEndX - L.mugStartX);
    const mugTrack = new THREE.Mesh(new THREE.BoxGeometry(mugTrackLen, 0.012, 0.16), this.mats.walnut);
    mugTrack.position.set((L.mugStartX + L.mugEndX) * 0.5, L.tableY + 0.008, L.mugZ);
    mugTrack.rotation.z = mugTrackAngle;
    mugTrack.receiveShadow = true;
    this.scene.add(mugTrack);

    // The fateful seam groove + tiny silver paperclip right at x = L.mugSeamX!
    const seamStrip = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.162), this.mats.darkWood);
    seamStrip.position.set(L.mugSeamX, L.tableY + 0.014, L.mugZ);
    this.scene.add(seamStrip);
    const paperclip = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0016, 6, 16), this.mats.chrome);
    paperclip.rotation.x = Math.PI / 2;
    paperclip.scale.set(1.6, 0.7, 1);
    paperclip.position.set(L.mugSeamX + 0.005, L.tableY + 0.016, L.mugZ + 0.048);
    this.scene.add(paperclip);

    // Speckled ceramic coffee mug on cork coaster sled + live sloshing coffee!
    this.mugGroup = new THREE.Group();
    const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.008, 22), this.mats.cork);
    coaster.position.y = 0.004;
    coaster.castShadow = true;
    this.mugGroup.add(coaster);

    const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.036, 0.092, 24), this.mats.ceramic);
    mugBody.position.y = 0.054;
    mugBody.castShadow = true;
    mugBody.receiveShadow = true;
    this.mugGroup.add(mugBody);

    // Dark hollow rim inside top
    const mugInner = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.033, 0.025, 20), this.mats.darkInk);
    mugInner.position.y = 0.089;
    this.mugGroup.add(mugInner);

    // Sculpted C-handle
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0065, 10, 18, Math.PI * 1.15), this.mats.ceramic);
    handle.position.set(-0.040, 0.055, 0);
    handle.rotation.z = Math.PI * 0.42;
    handle.castShadow = true;
    this.mugGroup.add(handle);

    // Live coffee meniscus inside mug (tilts with slosh & shimmers with concentric ripples during near-fail!)
    this.coffeeDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.006, 20), this.mats.coffee);
    this.coffeeDisc.position.y = 0.082;
    const makeRipple = () => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(0.008, 0.0115, 24),
        new THREE.MeshBasicMaterial({
          color: 0xd9a86c,
          transparent: true,
          opacity: 0.0,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.0038;
      return m;
    };
    this.coffeeRipple1 = makeRipple();
    this.coffeeRipple2 = makeRipple();
    this.coffeeDisc.add(this.coffeeRipple1, this.coffeeRipple2);
    this.mugGroup.add(this.coffeeDisc);
    this.scene.add(this.mugGroup);

    // -------------------------------------------------------------------------
    // 9. WATER COOLER, 5-GALLON AQUA JUG, STREAM, BUBBLES & CLEAR FLOAT TUBE + CORK
    // -------------------------------------------------------------------------
    const coolerGroup = new THREE.Group();
    coolerGroup.position.set(...L.coolerPos);

    // Enamel tabletop base housing
    const cBody = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.20), this.mats.creamEnamel);
    cBody.position.y = 0.14;
    cBody.castShadow = true;
    cBody.receiveShadow = true;
    coolerGroup.add(cBody);

    // Recessed alcove & drip grate
    const alcove = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.11), this.mats.darkInk);
    alcove.position.set(-0.088, 0.095, 0.04);
    coolerGroup.add(alcove);

    // Blue spigot lever (pivots when pressed by mug!)
    this.coolerPaddlePivot = new THREE.Group();
    this.coolerPaddlePivot.position.set(-0.098, 0.165, 0.065);
    const paddleMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.062, 0.032),
      new THREE.MeshStandardMaterial({ color: 0x2c6f9c, roughness: 0.35 })
    );
    paddleMesh.position.y = -0.025;
    this.coolerPaddlePivot.add(paddleMesh);
    coolerGroup.add(this.coolerPaddlePivot);

    // Sparkling pouring water stream
    this.waterStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.006, 0.10, 10),
      new THREE.MeshStandardMaterial({ color: 0xa9e0f2, emissive: 0x3b86a3, emissiveIntensity: 0.45, transparent: true, opacity: 0.78 })
    );
    this.waterStream.position.set(-0.125, 0.105, 0.068);
    this.waterStream.visible = false;
    coolerGroup.add(this.waterStream);

    // Inverted 5-gallon aqua jug
    const jugOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.34, 24), this.mats.aquaGlass);
    jugOuter.position.y = 0.46;
    coolerGroup.add(jugOuter);
    const jugDome = new THREE.Mesh(new THREE.SphereGeometry(0.105, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), this.mats.aquaGlass);
    jugDome.position.y = 0.63;
    coolerGroup.add(jugDome);

    // Internal water volume (height scales down as water drains!)
    this.jugWater = new THREE.Mesh(new THREE.CylinderGeometry(0.097, 0.097, 0.28, 22), this.mats.waterFill);
    this.jugWater.position.y = 0.43;
    coolerGroup.add(this.jugWater);

    // 5 luminous rising glug bubbles inside the jug
    this.bubbleMeshes = [];
    const bubMat = new THREE.MeshStandardMaterial({
      color: 0xe6f8ff,
      emissive: 0x8ad4ef,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.85,
      roughness: 0.05,
    });
    for (let i = 0; i < 5; i++) {
      const bm = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 12), bubMat);
      bm.visible = false;
      coolerGroup.add(bm);
      this.bubbleMeshes.push(bm);
    }
    this.scene.add(coolerGroup);

    // Clear glass siphon float tube behind cooler + buoyant red-topped cork!
    const tubeGroup = new THREE.Group();
    tubeGroup.position.set(...L.corkTubePos);
    const tubeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.02, 18), this.mats.agedBrass);
    tubeBase.position.y = 0.01;
    const tubeGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.60, 20, 1, true), this.mats.clearGlass);
    tubeGlass.position.y = 0.31;
    this.tubeWater = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.50, 16), this.mats.waterFill);
    this.tubeWater.position.y = 0.06;
    tubeGroup.add(tubeBase, tubeGlass, this.tubeWater);

    this.corkGroup = new THREE.Group();
    const corkCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.046, 16), this.mats.cork);
    const corkCap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.023, 0.014, 16), this.mats.redWax);
    corkCap.position.y = 0.026;
    const corkEye = new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.002, 6, 12), this.mats.brass);
    corkEye.position.y = 0.038;
    this.corkGroup.add(corkCyl, corkCap, corkEye);
    tubeGroup.add(this.corkGroup);
    this.scene.add(tubeGroup);

    // -------------------------------------------------------------------------
    // 10. WALNUT & BRASS PULLEY GANTRY, DYNAMIC TWINE & SWINGING PLUMB-WEIGHT
    // -------------------------------------------------------------------------
    // Two slender walnut posts standing on the meeting table supporting the overhead brass rail
    const gantryH = L.pulley1Pos[1] - L.tableY + 0.04;
    for (const gx of [1.62, 2.12]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, gantryH, 10), this.mats.darkWood);
      post.position.set(gx, L.tableY + gantryH * 0.5, -0.26);
      post.castShadow = true;
      this.scene.add(post);
    }
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.032), this.mats.walnut);
    crossBeam.position.set(1.87, L.pulley1Pos[1] + 0.032, -0.26);
    this.scene.add(crossBeam);

    // Brass brackets extending forward to hold Pulley 1, Pulley 2, and Plumb pivot
    const makePulley = (pos) => {
      const g = new THREE.Group();
      g.position.set(...pos);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.010, 20), this.mats.brass);
      wheel.rotation.x = Math.PI / 2;
      g.add(wheel);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, pos[2] - (-0.26)), this.mats.agedBrass);
      bracket.position.set(0, 0.028, -(pos[2] - (-0.26)) * 0.5);
      g.add(bracket);
      this.scene.add(g);
      return wheel;
    };
    this.pulley1Wheel = makePulley(L.pulley1Pos);
    this.pulley2Wheel = makePulley(L.pulley2Pos);

    // Dynamic 3D linen twine line from cork -> pulley1 -> pulley2 -> cotter pin
    const twineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(),
    ]);
    this.twineLine = new THREE.Line(
      twineGeo,
      new THREE.LineBasicMaterial({ color: 0xe6d6b5 })
    );
    this.scene.add(this.twineLine);

    // Brass cotter pin near pulley 2
    this.cotterPin = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.055, 8), this.mats.brass);
    this.cotterPin.rotation.z = Math.PI / 2;
    this.cotterPin.position.set(L.pulley2Pos[0] - 0.02, L.pulley2Pos[1] - 0.045, L.pulley2Pos[2]);
    this.scene.add(this.cotterPin);

    // Suspended brass plumb-weight pendulum
    this.plumbPivot = new THREE.Group();
    this.plumbPivot.position.set(...L.plumbPivot);
    const pRod = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, L.plumbLen, 8), this.mats.agedBrass);
    pRod.position.y = -L.plumbLen * 0.5;
    const pWeight = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.020, 0.064, 18), this.mats.brass);
    pWeight.position.y = -L.plumbLen;
    pWeight.castShadow = true;
    const pTip = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.026, 18), this.mats.brass);
    pTip.rotation.x = Math.PI;
    pTip.position.y = -L.plumbLen - 0.045;
    this.plumbPivot.add(pRod, pWeight, pTip);
    this.scene.add(this.plumbPivot);

    // -------------------------------------------------------------------------
    // 11. ARTICULATED SWINGING BRASS & EMERALD BANKER'S DESK LAMP (REAL SPOTLIGHT!)
    // -------------------------------------------------------------------------
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.026, 20), this.mats.brass);
    lampBase.position.set(L.lampBasePos[0], L.lampBasePos[1] + 0.013, L.lampBasePos[2]);
    lampBase.castShadow = true;
    this.scene.add(lampBase);

    const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.38, 12), this.mats.brass);
    lampPost.position.set(L.lampBasePos[0], L.lampBasePos[1] + 0.20, L.lampBasePos[2]);
    this.scene.add(lampPost);

    // Swiveling upper boom carrying emerald glass shade + real sweeping SpotLight!
    this.lampBoomPivot = new THREE.Group();
    this.lampBoomPivot.position.set(L.lampBasePos[0], L.lampBasePos[1] + 0.39, L.lampBasePos[2]);

    const boomArm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.54, 10), this.mats.brass);
    boomArm.rotation.x = Math.PI / 2;
    boomArm.position.set(0, 0.03, 0.24);
    this.lampBoomPivot.add(boomArm);

    // Emerald glass banker's shade
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.095, 0.105, 20, 1, true),
      this.mats.emeraldGlass
    );
    shade.position.set(0, -0.02, 0.48);
    shade.castShadow = true;
    const shadeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.018, 20), this.mats.brass);
    shadeCap.position.set(0, 0.035, 0.48);
    // Warm glowing bulb filament visible inside
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffe4aa })
    );
    bulb.position.set(0, -0.025, 0.48);

    // Hanging brass pull-tab below rim that physically nudges the calendar latch!
    const pullTab = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.006, 0.14, 8), this.mats.brass);
    pullTab.position.set(0.06, -0.11, 0.48);

    // Volumetric soft dust-light cone attached to the lamp shade (feathered alpha gradient!)
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffd288,
      map: makeLightConeTexture(),
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const lightCone = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.56, 28, 1, true), coneMat);
    lightCone.position.set(0, -0.31, 0.48);

    // Real dynamic SpotLight sweeping with the lamp (shadow handled by primary keyLight for 60fps mobile speed!)
    this.lampSpot = new THREE.SpotLight(0xffb960, 5.2, 3.6, Math.PI * 0.36, 0.65, 1.4);
    this.lampSpot.position.set(0, -0.02, 0.48);
    this.lampSpotTarget = new THREE.Object3D();
    this.lampSpotTarget.position.set(0, -0.62, 0.52);
    this.lampSpot.target = this.lampSpotTarget;
    this.lampSpot.castShadow = false;

    this.lampBoomPivot.add(shade, shadeCap, bulb, pullTab, lightCone, this.lampSpot, this.lampSpotTarget);
    this.scene.add(this.lampBoomPivot);

    // -------------------------------------------------------------------------
    // 12. MID-CENTURY FLIP CALENDAR (DEC 31 · 2026 -> JAN 1 · 2027)
    // -------------------------------------------------------------------------
    const calGroup = new THREE.Group();
    calGroup.position.set(...L.calendarPos);
    calGroup.rotation.y = -0.18; // angled warmly toward the camera!

    const calBase = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.022, 0.12), this.mats.walnut);
    calBase.position.y = 0.011;
    calBase.castShadow = true;
    calBase.receiveShadow = true;
    calGroup.add(calBase);

    const calBack = new THREE.Mesh(new THREE.BoxGeometry(0.132, 0.16, 0.012), this.mats.darkWood);
    calBack.position.set(0, 0.095, -0.018);
    calBack.rotation.x = -0.16;
    calBack.castShadow = true;
    calGroup.add(calBack);

    // Stationary bottom card: JAN 1 · 2027!
    const tex2027 = makeCalendarCardTexture(true);
    const mat2027 = new THREE.MeshStandardMaterial({ map: tex2027, roughness: 0.78 });
    const card2027 = new THREE.Mesh(new THREE.PlaneGeometry(0.124, 0.146), mat2027);
    card2027.position.set(0, 0.095, -0.010);
    card2027.rotation.x = -0.16;
    calGroup.add(card2027);

    // Twin polished brass binding rings at top
    for (const rx of [-0.036, 0.036]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.003, 8, 18), this.mats.brass);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(rx, 0.172, -0.022);
      calGroup.add(ring);
    }

    // Hinged flipping front card: DEC 31 · 2026!
    this.calFlipPivot = new THREE.Group();
    this.calFlipPivot.position.set(0, 0.168, -0.020);
    const tex2026 = makeCalendarCardTexture(false);
    const mat2026Front = new THREE.MeshStandardMaterial({ map: tex2026, roughness: 0.80 });
    const mat2026Back = this.mats.paper;
    const card2026 = new THREE.Mesh(
      new THREE.BoxGeometry(0.124, 0.146, 0.004),
      [this.mats.paper, this.mats.paper, this.mats.paper, this.mats.paper, mat2026Front, mat2026Back]
    );
    card2026.position.set(0, -0.073, 0.015);
    card2026.rotation.x = -0.16;
    card2026.castShadow = true;
    this.calFlipPivot.add(card2026);
    calGroup.add(this.calFlipPivot);
    this.scene.add(calGroup);

    // -------------------------------------------------------------------------
    // 13. TWIN-RAIL BRASS CHIME TRACK, BRASS BALL & SUSPENDED GONG MALLET
    // -------------------------------------------------------------------------
    const cStart = new THREE.Vector3(...L.chimeTrackStart);
    const cEnd = new THREE.Vector3(...L.chimeTrackEnd);
    const cLen = cStart.distanceTo(cEnd);
    const cMid = cStart.clone().add(cEnd).multiplyScalar(0.5);
    const cAngle = Math.atan2(cEnd.y - cStart.y, cEnd.x - cStart.x);

    for (const dz of [-0.012, 0.012]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, cLen + 0.02, 8), this.mats.brass);
      rail.position.set(cMid.x, cMid.y, cMid.z + dz);
      rail.rotation.z = Math.PI / 2 + cAngle;
      this.scene.add(rail);
    }
    // Two tiny walnut rail trestles
    for (const pt of [cStart, cEnd]) {
      const h = pt.y - L.tableY;
      const trestle = new THREE.Mesh(new THREE.BoxGeometry(0.016, h, 0.044), this.mats.darkWood);
      trestle.position.set(pt.x, L.tableY + h * 0.5, pt.z);
      this.scene.add(trestle);
    }

    this.ball2Mesh = new THREE.Mesh(new THREE.SphereGeometry(0.015, 18, 16), this.mats.brass);
    this.ball2Mesh.castShadow = true;
    this.scene.add(this.ball2Mesh);

    // Suspended walnut & cream-felt gong mallet
    this.malletPivot = new THREE.Group();
    this.malletPivot.position.set(...L.malletPivot);
    const mShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0045, L.malletLen, 10), this.mats.walnut);
    mShaft.position.y = -L.malletLen * 0.5;
    mShaft.castShadow = true;
    const mHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.056, 16),
      new THREE.MeshStandardMaterial({ color: 0xe9dec8, roughness: 0.92 })
    );
    mHead.rotation.z = Math.PI / 2;
    mHead.position.y = -L.malletLen;
    mHead.castShadow = true;
    this.malletPivot.add(mShaft, mHead);
    this.scene.add(this.malletPivot);

    // -------------------------------------------------------------------------
    // 14. HAND-HAMMERED BRASS DESK GONG IN ARCHED WALNUT STAND (MIDNIGHT!)
    // -------------------------------------------------------------------------
    const gongStand = new THREE.Group();
    gongStand.position.set(L.gongPos[0], L.tableY, L.gongPos[2]);
    // Angled warmly toward viewer so the hammered brass face gleams cleanly without pillar obstruction!
    gongStand.rotation.y = 0.34;

    // Heavy carved walnut plinth & wide upright pillars + curved top crossbar
    const gBase = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.028, 0.44), this.mats.darkWood);
    gBase.position.y = 0.014;
    gBase.castShadow = true;
    gBase.receiveShadow = true;
    gongStand.add(gBase);

    for (const gz of [-0.195, 0.195]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.42, 12), this.mats.walnut);
      pillar.position.set(0, 0.22, gz);
      pillar.castShadow = true;
      gongStand.add(pillar);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.48), this.mats.walnut);
    topBar.position.set(0, 0.43, 0);
    topBar.castShadow = true;
    gongStand.add(topBar);
    for (const gz of [-0.245, 0.245]) {
      const fin = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 10), this.mats.brass);
      fin.position.set(0, 0.43, gz);
      gongStand.add(fin);
    }
    const malletArm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.016, 0.024), this.mats.walnut);
    malletArm.position.set(-0.04, 0.42, 0);
    gongStand.add(malletArm);
    this.scene.add(gongStand);

    // Hanging gong assembly (pivots at top crossbar on crimson silk cords!)
    this.gongPivot = new THREE.Group();
    this.gongPivot.position.set(L.gongPos[0], L.tableY + 0.42, L.gongPos[2]);
    this.gongPivot.rotation.y = 0.34;

    for (const gz of [-0.055, 0.055]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.14, 8), this.mats.crimsonSilk);
      cord.position.set(0, -0.07, gz);
      this.gongPivot.add(cord);
    }

    const gongTex = makeGongTexture();
    this.gongMat = new THREE.MeshStandardMaterial({
      map: gongTex,
      roughness: 0.26,
      metalness: 0.88,
      emissive: 0x6b430e,
      emissiveIntensity: 0.08,
    });
    this.gongDisc = new THREE.Mesh(new THREE.CylinderGeometry(L.gongRadius, L.gongRadius, 0.014, 40), this.gongMat);
    this.gongDisc.rotation.z = Math.PI / 2;
    this.gongDisc.position.set(0, -0.24, 0);
    this.gongDisc.castShadow = true;
    this.gongPivot.add(this.gongDisc);

    // Raised hammered center boss dome
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), this.mats.brass);
    boss.rotation.z = Math.PI / 2;
    boss.position.set(-0.005, -0.24, 0);
    this.gongPivot.add(boss);

    this.scene.add(this.gongPivot);
  }

  /**
   * Five whole Office Nouns standing about the office as flat, square, nearest-neighbor printed cards
   * in tiny slotted walnut stands — gently pivoting to watch the marble and moving chain!
   * During the mug near-fail pause, Noun #3 and Noun #4 turn to look at each other!
   */
  _buildNounCards() {
    const specs = [
      { day: 19, pos: [-1.52, 0.0, -0.34], riser: 0 },        // #0 Pencil head watching marble, ruler & seesaw
      { day: 13, pos: [-0.42, 0.0, -0.44], riser: 0.05 },     // #1 Stapler head watching 9 binders & hole punch
      { day: 14, pos: [1.14, L.tableY, -0.32], riser: 0.03 }, // #2 Coffee bean head flanking left of stalled mug!
      { day: 28, pos: [1.52, L.tableY, -0.32], riser: 0.03 }, // #3 Coffee mug head flanking right of stalled mug!
      { day: 31, pos: [2.46, L.tableY, -0.34], riser: 0 },    // #4 Calendar head (Day 31!) between Jan 1 & gong!
    ];

    this.nounCards = [];
    const cardSize = 0.145;

    for (const spec of specs) {
      if (spec.riser > 0) {
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.14, spec.riser, 0.09), this.mats.darkWood);
        block.position.set(spec.pos[0], spec.pos[1] + spec.riser * 0.5, spec.pos[2]);
        block.castShadow = true;
        block.receiveShadow = true;
        this.scene.add(block);
      }

      const { texture, noun } = makeNounCardTexture(spec.day);
      const standGroup = new THREE.Group();
      standGroup.position.set(spec.pos[0], spec.pos[1] + spec.riser, spec.pos[2]);

      // Slotted walnut tabletop card holder
      const holder = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.016, 0.036), this.mats.walnut);
      holder.position.y = 0.008;
      holder.castShadow = true;
      holder.receiveShadow = true;
      standGroup.add(holder);

      // Flat, square, thick cream cardstock printed Noun card (uncropped, nearest-neighbor!)
      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.78,
        metalness: 0.0,
      });
      const sideMat = this.mats.paper;
      const backMat = this.mats.kraft;
      const cardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(cardSize, cardSize, 0.004),
        [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]
      );
      cardMesh.position.y = 0.015 + cardSize * 0.5;
      cardMesh.castShadow = true;
      cardMesh.receiveShadow = true;
      standGroup.add(cardMesh);

      this.scene.add(standGroup);
      this.nounCards.push({
        group: standGroup,
        pos: new THREE.Vector3(spec.pos[0], spec.pos[1] + spec.riser, spec.pos[2]),
        currentYaw: 0,
        noun,
      });
    }
  }

  /** Apply the deterministic physics state at exact run timestamp t (seconds) */
  applyTime(t) {
    this.t = clamp(t, 0, RUN_DATA.totalTime);
    const T = RUN_DATA.tracks;

    // 1 & 2. Marble — brightest jewel in the room until its part is over (~12.8s)!
    const m = sampleTrack(T.marble, this.t);
    this.marbleGroup.position.set(m.x, m.y, m.z);
    this.marbleMesh.rotation.z = m.rz;
    const marbleActive = 1 - clamp((this.t - 11.6) / 2.2, 0, 1);
    this.marbleMat.emissiveIntensity = 0.22 + marbleActive * 0.96;

    const idleFade = clamp(1 - this.t / 0.6, 0, 1);
    this.marbleHalo.visible = idleFade > 0.01;
    if (this.marbleHalo.visible) {
      const pulse = this.reducedMotion ? 1.0 : 0.92 + Math.sin(this.realTime * 2.6) * 0.1;
      this.marbleHalo.scale.setScalar(pulse);
      this.marbleHalo.material.opacity = 0.52 * idleFade;
    }

    // 3. Pencil seesaw & brass rolling cylinder
    const ss = sampleTrack(T.seesaw, this.t);
    this.seesawPivot.rotation.z = ss.angle;
    const bc = sampleTrack(T.brassCyl, this.t);
    this.brassCyl.position.set(bc.x, bc.y, L.marbleZ);
    this.brassCyl.rotation.y = bc.rz;

    // 4. Nine linen binders
    for (let i = 0; i < this.binderPivots.length; i++) {
      const b = sampleTrack(T.binders[i], this.t);
      this.binderPivots[i].rotation.z = -b.angle;
    }

    // 5. Hole punch lever & 32 paper confetti dots
    const p = sampleTrack(T.punch, this.t);
    this.punchLeverPivot.rotation.z = (1 - p.lever) * 0.42;

    const showConfetti = this.t >= RUN_DATA.milestones.punchHit + 0.08;
    for (let i = 0; i < this.confettiMeshes.length; i++) {
      const cm = this.confettiMeshes[i];
      cm.visible = showConfetti;
      if (showConfetti) {
        const c = sampleTrack(T.confetti[i], this.t);
        cm.position.set(c.x, c.y, c.z);
        cm.rotation.set(c.rx, c.ry, 0);
      }
    }

    // 6. Desk fan toggle, spinning brass blades & wind vane
    const fn = sampleTrack(T.fan, this.t);
    this.fanButtonMesh.position.y = 0.032 - fn.button * 0.008;
    this.fanBladesPivot.rotation.x = fn.blade;
    const vn = sampleTrack(T.vane, this.t);
    this.vanePivot.rotation.z = -vn.angle;

    // 7. Ten ruled office memos & brass latch
    for (let i = 0; i < this.memoPivots.length; i++) {
      const mm = sampleTrack(T.memos[i], this.t);
      this.memoPivots[i].rotation.z = -mm.angle;
    }
    const lt = sampleTrack(T.latch, this.t);
    this.latchPivot.rotation.z = lt.angle;

    // 8. Coffee mug (THE NEAR-FAIL!) + trembling coffee ripples & hairline creep!
    const mg = sampleTrack(T.mug, this.t);
    const tremble = mg.tremble || 0;
    const microQuiver = tremble > 0.45 ? Math.sin(this.t * 42) * 0.0028 * tremble : 0;
    this.mugGroup.position.set(mg.x, mg.y, L.mugZ);
    this.mugGroup.rotation.z = mg.tilt + microQuiver;

    // 9. Water cooler, pouring stream, bubbles, mug fill & buoyant rising cork!
    const cl = sampleTrack(T.cooler, this.t);
    this.coolerPaddlePivot.rotation.z = -cl.paddle * 0.36;
    this.waterStream.visible = cl.stream > 0.05;
    if (this.waterStream.visible) {
      this.waterStream.scale.set(cl.stream, 1, cl.stream);
    }
    // Coffee meniscus tilts visibly with slosh + golden concentric ripples expand when trembling!
    this.coffeeDisc.position.y = 0.072 + cl.mugFill * 0.018;
    this.coffeeDisc.rotation.z = clamp(mg.slosh * 0.95 + microQuiver * 3.0, -0.24, 0.24);
    this.coffeeDisc.rotation.x = tremble > 0.45 ? Math.cos(this.t * 28) * 0.05 * tremble : 0;
    if (tremble > 0.35 && this.t >= RUN_DATA.milestones.mugStall - 0.3 && this.t <= RUN_DATA.milestones.coolerHit) {
      const p1 = (this.t * 1.45) % 1.0;
      const p2 = (this.t * 1.45 + 0.5) % 1.0;
      this.coffeeRipple1.scale.setScalar(0.75 + p1 * 2.1);
      this.coffeeRipple1.material.opacity = (1 - p1) * 0.62 * clamp(tremble, 0, 1);
      this.coffeeRipple2.scale.setScalar(0.75 + p2 * 2.1);
      this.coffeeRipple2.material.opacity = (1 - p2) * 0.55 * clamp(tremble, 0, 1);
    } else {
      this.coffeeRipple1.material.opacity = 0;
      this.coffeeRipple2.material.opacity = 0;
    }

    // Inverted jug water column drops smoothly
    this.jugWater.scale.y = clamp(cl.waterLevel, 0.2, 1.0);
    this.jugWater.position.y = 0.30 + 0.13 * cl.waterLevel;

    // 5 rising glug bubbles
    for (let i = 0; i < this.bubbleMeshes.length; i++) {
      const bProg = cl.bubbles[i];
      const bm = this.bubbleMeshes[i];
      if (bProg >= 0 && bProg <= 1) {
        bm.visible = true;
        const wobble = Math.sin(bProg * Math.PI * 3 + i) * 0.015;
        bm.position.set(wobble, 0.32 + bProg * 0.25, Math.cos(bProg * 5 + i) * 0.012);
        const sc = 0.65 + Math.sin(bProg * Math.PI) * 0.55;
        bm.scale.setScalar(sc);
      } else {
        bm.visible = false;
      }
    }

    // Buoyant red-topped cork & clear tube water column
    this.corkGroup.position.y = cl.corkY;
    this.tubeWater.scale.y = clamp(cl.corkY / 0.50, 0.14, 1.0);
    this.tubeWater.position.y = 0.02 + cl.corkY * 0.48;

    // 10. Brass pulleys, dynamic taut linen twine & swinging plumb-weight
    const pl = sampleTrack(T.plumb, this.t);
    this.pulley1Wheel.rotation.z = -cl.corkY * 18;
    this.pulley2Wheel.rotation.z = -cl.corkY * 18;
    this.cotterPin.position.x = L.pulley2Pos[0] - 0.02 - pl.pinPull * 0.036;
    this.plumbPivot.rotation.z = pl.angle;

    // Update live 3D twine vertices: cork top -> pulley 1 -> pulley 2 -> cotter pin
    const posAttr = this.twineLine.geometry.attributes.position;
    posAttr.setXYZ(0, L.corkTubePos[0], L.tableY + cl.corkY + 0.038, L.corkTubePos[2]);
    posAttr.setXYZ(1, L.pulley1Pos[0], L.pulley1Pos[1] + 0.022, L.pulley1Pos[2]);
    posAttr.setXYZ(2, L.pulley2Pos[0], L.pulley2Pos[1] + 0.022, L.pulley2Pos[2]);
    posAttr.setXYZ(3, this.cotterPin.position.x, this.cotterPin.position.y, this.cotterPin.position.z);
    posAttr.needsUpdate = true;

    // 11. Swinging banker's desk lamp (real light cone & shadow sweep!)
    const lp = sampleTrack(T.lamp, this.t);
    this.lampBoomPivot.rotation.y = lp.yaw;

    // 12. Flip calendar (DEC 31 · 2026 -> JAN 1 · 2027, flips over rings onto back rest!)
    const ca = sampleTrack(T.calendar, this.t);
    this.calFlipPivot.rotation.x = -ca.angle * 1.56;

    // 13. Miniature brass chime ball & suspended gong mallet
    const b2 = sampleTrack(T.ball2, this.t);
    const bx2 = L.chimeTrackStart[0] + (L.chimeTrackEnd[0] - L.chimeTrackStart[0]) * b2.u;
    const by2 = L.chimeTrackStart[1] + (L.chimeTrackEnd[1] - L.chimeTrackStart[1]) * b2.u + 0.015;
    this.ball2Mesh.position.set(bx2, by2, L.chimeTrackStart[2]);

    const ml = sampleTrack(T.mallet, this.t);
    this.malletPivot.rotation.z = ml.angle;

    // 14. Hand-hammered brass desk gong swing + golden shimmer pulse at midnight!
    const gn = sampleTrack(T.gong, this.t);
    this.gongPivot.rotation.z = gn.swing;
    const shimmer = gn.vib * (0.5 + 0.5 * Math.sin(this.t * 44));
    this.gongMat.emissiveIntensity = 0.08 + gn.vib * 0.54 + shimmer * 0.16;
    const vibScale = 1 + gn.vib * 0.008 * Math.sin(this.t * 68);
    this.gongDisc.scale.set(1, vibScale, vibScale);

    // Switch off the building windows behind "happy new year" one at a time after midnight!
    for (let i = 0; i < this.closingWindowMeshes.length; i++) {
      const cw = this.closingWindowMeshes[i];
      if (this.t < cw.offAt) {
        cw.mat.opacity = 1.0;
        cw.mesh.visible = true;
      } else {
        const fade = clamp(1 - (this.t - cw.offAt) / 0.14, 0, 1);
        cw.mat.opacity = fade;
        cw.mesh.visible = fade > 0.01;
      }
    }

    // Update camera dolly, warm bounce key light, roving accent light, and all 5 watching Office Noun cards!
    this._updateCameraAndNouns(this.t, m, gn.vib);
  }

  _updateCameraAndNouns(t, marblePos, gongVib = 0) {
    const camState = sampleCamera(t);
    const focus = new THREE.Vector3(...camState.focus);

    // Warm golden desk-pool key light tracks smoothly along the active mechanism
    this.keyLight.position.set(focus.x - 0.10, 1.32, 0.56);
    this.keyLight.target.position.set(focus.x, focus.y, focus.z);
    this.keyLight.target.updateMatrixWorld();

    // Roving warm accent PointLight:
    // 0-13s: rides right inside the amber marble (brightest warm jewel on the first desk!)
    // 13-83s: warm close tabletop fill over binders, fan, memos, mug & watching Nouns
    // 83-96s: glows warmly on the hand-hammered brass gong and blooms on strike!
    if (t < 13.5 && marblePos) {
      const f = 1 - clamp((t - 11.4) / 2.1, 0, 1);
      this.accentLight.position.set(
        marblePos.x * f + focus.x * (1 - f),
        (marblePos.y + 0.06) * f + 0.42 * (1 - f),
        (marblePos.z + 0.08) * f + 0.46 * (1 - f)
      );
      this.accentLight.intensity = 2.0 + 1.1 * f;
      this.accentLight.distance = 2.0 + 1.4 * (1 - f);
    } else if (t < 83.0) {
      this.accentLight.position.set(focus.x, 0.44, 0.48);
      this.accentLight.intensity = 2.0;
      this.accentLight.distance = 3.2;
    } else {
      this.accentLight.position.set(L.gongPos[0] - 0.14, 0.28, 0.48);
      this.accentLight.intensity = 1.4 + gongVib * 2.6;
      this.accentLight.distance = 2.4;
    }

    // Compute comedic double-take weight when the coffee mug nearly stops!
    // Noun #2 (Coffee Bean, left of mug) & Noun #3 (Coffee Mug, right of mug) turn to look straight at each other!
    const tStall = RUN_DATA.milestones.mugStall || 47.75;
    const smoothstep = (e0, e1, x) => {
      const u = clamp((x - e0) / Math.max(1e-5, e1 - e0), 0, 1);
      return u * u * (3 - 2 * u);
    };
    const gazeIn = smoothstep(tStall + 1.4, tStall + 2.25, t);
    const gazeOut = 1 - smoothstep(tStall + 3.45, tStall + 4.25, t);
    const mutualGaze = gazeIn * gazeOut;

    // Turn all 5 standing printed Office Noun cards smoothly to follow the marble / active link!
    for (let idx = 0; idx < this.nounCards.length; idx++) {
      const nc = this.nounCards[idx];
      const dx = focus.x - nc.pos.x;
      const dz = focus.z - nc.pos.z;
      let desiredYaw = clamp(Math.atan2(dx, dz), -0.92, 0.92);
      let tiltZ = 0;

      if (mutualGaze > 0.001 && idx === 2) {
        // Left Noun turns right to stare straight at Right Noun!
        desiredYaw = desiredYaw * (1 - mutualGaze) + 1.18 * mutualGaze;
        tiltZ = -0.055 * mutualGaze;
      } else if (mutualGaze > 0.001 && idx === 3) {
        // Right Noun turns left to stare straight back at Left Noun!
        desiredYaw = desiredYaw * (1 - mutualGaze) + (-1.18) * mutualGaze;
        tiltZ = 0.055 * mutualGaze;
      }

      nc.group.rotation.y = desiredYaw;
      nc.group.rotation.z = tiltZ;
    }

    if (this.cameraOverride) {
      const ov = this.cameraOverride;
      this.camera.position.set(...ov.pos);
      this.camera.fov = ov.fov || 38;
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(...ov.look);
      return;
    }

    const basePos = new THREE.Vector3(...camState.pos);
    const baseLook = new THREE.Vector3(...camState.look);
    const aspect = this.camera.aspect || 1;

    // Portrait phone adaptations (390x844):
    // 1. From 83.5s -> 96s, put the GONG squarely in the center of the phone screen with JAN 1 2027 beside it!
    // 2. During the mug pause (47-54s), frame BOTH flanking Nouns + mug cleanly!
    let extraPull = 1.0;
    if (aspect < 0.85) {
      const portraitAmt = clamp((0.85 - aspect) / 0.40, 0, 1);
      const idleMarbleBlend = 1 - smoothstep(0.0, 3.2, t);
      if (idleMarbleBlend > 0.001) {
        baseLook.x -= 0.065 * idleMarbleBlend * portraitAmt;
        basePos.x -= 0.045 * idleMarbleBlend * portraitAmt;
      }
      const gongEndBlend = smoothstep(82.0, 84.2, t);
      if (gongEndBlend > 0.001) {
        // Center the gong cleanly in the middle of a 390x844 phone with JAN 1 2027 fully inside on the left!
        const targetLookX = 2.50;
        const targetPosX = 2.50;
        baseLook.x = baseLook.x + (targetLookX - baseLook.x) * gongEndBlend * portraitAmt;
        basePos.x = basePos.x + (targetPosX - basePos.x) * gongEndBlend * portraitAmt;
        baseLook.y = baseLook.y + (0.04 - baseLook.y) * gongEndBlend * portraitAmt;
        extraPull += 0.32 * gongEndBlend * portraitAmt;
      }
      const mugPauseBlend = smoothstep(tStall - 0.8, tStall + 0.5, t) * (1 - smoothstep(tStall + 6.2, tStall + 7.2, t));
      if (mugPauseBlend > 0.001) {
        baseLook.x = baseLook.x + (1.33 - baseLook.x) * mugPauseBlend * portraitAmt;
        extraPull += 0.14 * mugPauseBlend * portraitAmt;
      }
    }

    const offset = basePos.clone().sub(baseLook);

    // Slightly widen FOV and pull back on narrow portrait phones so mechanisms & Nouns breathe cleanly!
    const portraitBoost = aspect < 0.85 ? (0.85 - aspect) * 28 : 0;
    const targetFov = camState.fov + portraitBoost;
    if (Math.abs(this.camera.fov - targetFov) > 0.02) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    if (aspect < 0.85) {
      offset.multiplyScalar((1 + (0.85 - aspect) * 0.46) * extraPull);
    }

    // Rotate orbit offset by dragYaw / dragPitch
    if (Math.abs(this.dragYaw) > 0.0005 || Math.abs(this.dragPitch) > 0.0005) {
      const spherical = new THREE.Spherical().setFromVector3(offset);
      spherical.theta += this.dragYaw;
      spherical.phi = clamp(spherical.phi - this.dragPitch, 0.42, 1.48);
      offset.setFromSpherical(spherical);
    }

    this.camera.position.copy(baseLook).add(offset);
    this.camera.lookAt(baseLook);
  }

  /** Called every animation frame for dust motes, mist drift, and smooth drag-return */
  tickVisuals(dtReal) {
    this.realTime += dtReal;

    // Drift look-around smoothly back to center when not dragging
    if (!this.isDragging) {
      this.targetDragYaw *= Math.exp(-dtReal * 3.2);
      this.targetDragPitch *= Math.exp(-dtReal * 3.2);
    }
    const follow = 1 - Math.exp(-dtReal * 10);
    this.dragYaw += (this.targetDragYaw - this.dragYaw) * follow;
    this.dragPitch += (this.targetDragPitch - this.dragPitch) * follow;

    // Gentle floating dust motes & window mist (paused if reducedMotion)
    if (!this.reducedMotion) {
      const posAttr = this.dustPoints.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length / 3; i++) {
        const ph = this._dustSeeds[i * 3];
        const spd = this._dustSeeds[i * 3 + 1];
        const amp = this._dustSeeds[i * 3 + 2];
        arr[i * 3 + 1] += Math.sin(this.realTime * spd + ph) * amp * dtReal;
      }
      posAttr.needsUpdate = true;
      this.mistPlane.position.x = 0.2 + Math.sin(this.realTime * 0.06) * 0.35;
    }
  }

  nudgeLook(dyaw, dpitch) {
    this.targetDragYaw = clamp(this.targetDragYaw + dyaw, -0.78, 0.78);
    this.targetDragPitch = clamp(this.targetDragPitch + dpitch, -0.35, 0.38);
  }

  getListenerPose() {
    this.camera.getWorldDirection(this._camForward);
    this._camUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    return {
      pos: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
      forward: [this._camForward.x, this._camForward.y, this._camForward.z],
      up: [this._camUp.x, this._camUp.y, this._camUp.z],
    };
  }

  /** Raycast pointer (clientX, clientY) against the starting marble with generous mobile touch radius */
  hitTestMarble(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    // Generous touch sphere around the marble for comfortable one-thumb phone tapping!
    const sphere = new THREE.Sphere(this.marbleGroup.position.clone(), 0.11);
    return this.raycaster.ray.intersectsSphere(sphere);
  }

  resize(width, height) {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
  }
}
