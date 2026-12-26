// Three.js r185 sunlit rag-paper & ink 3D pickleball court for One point.
// Whole Office Nouns rendered as flat, square, nearest-neighbor standing printed cards.

import * as THREE from './vendor/three.module.min.js';
import { evaluateBall, evaluateFeet, buildShotCurves } from './trajectory.js';

// Coordinate mapping:
// point.json uses: x in [-10, +10] (left->right), y in [-22, +22] (near->far), z >= 0 (up)
// Three.js uses:   X = x, Y = z (up), Z = -y (so near baseline is +22, far baseline is -22, camera looks toward -Z!)
function toThree(pos, target = new THREE.Vector3()) {
  return target.set(pos[0], pos[2] ?? 0, -pos[1]);
}

function makePaperGrainTexture(size = 256, baseHex = '#4d6e78', contrast = 10) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  // Deterministic soft mineral/watercolor paper speckles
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

  // Subtle horizontal & vertical watercolor wash fibers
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

function makeNetMeshTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(30, 32, 34, 0.72)';
  ctx.lineWidth = 3;
  const step = 16;
  for (let x = 0; x <= 128; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }
  for (let y = 0; y <= 128; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(34, 4.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Render a WHOLE 32x32 Office Noun onto a crisp nearest-neighbor letterpress stand-up card texture.
 * Scaled by exact integer factor (8x -> 256x256 pixel art inside a 320x380 warm paper card).
 */
function makeNounCardTexture(player) {
  const W = 320;
  const H = 376;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // Warm cotton-rag card face
  ctx.fillStyle = player.card_tint || '#f7efe0';
  ctx.fillRect(0, 0, W, H);

  // Subtle paper tooth
  ctx.fillStyle = 'rgba(72, 54, 38, 0.025)';
  for (let y = 0; y < H; y += 4) {
    if ((y / 4) % 2 === 0) ctx.fillRect(0, y, W, 1);
  }

  // Crisp letterpress double border
  const accent = player.border_color || '#b85032';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.strokeStyle = 'rgba(31, 28, 24, 0.20)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, W - 40, H - 40);

  // Paint the WHOLE 32x32 Office Noun grid with exact integer 8x8 pixel cells (nearest neighbor!)
  const noun = window.OfficeNoun ? window.OfficeNoun.forDay(player.noun_day) : null;
  const cell = 8; // exact whole integer scale! 32 * 8 = 256px square
  const ox = Math.floor((W - 32 * cell) / 2); // 32
  const oy = 32;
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

  // Small, quiet letterpress name at bottom of card (never covering the Noun!)
  ctx.fillStyle = '#25211c';
  ctx.font = '600 26px Georgia, "Iowan Old Style", Palatino, serif';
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

function makeCardBackTexture(player) {
  const W = 256;
  const H = 300;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = player.card_tint || '#f4ece0';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = player.border_color || '#b85032';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  // Subtle cross-hatched print back with player initial & role
  ctx.strokeStyle = 'rgba(37, 33, 28, 0.08)';
  ctx.lineWidth = 1.5;
  for (let i = -H; i < W + H; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 24);
    ctx.lineTo(i + H, H - 24);
    ctx.stroke();
  }
  ctx.fillStyle = '#25211c';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(player.name, W / 2, H / 2 - 12);
  ctx.fillStyle = 'rgba(37, 33, 28, 0.62)';
  ctx.font = '16px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(player.role || '', W / 2, H / 2 + 18);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CourtScene3D {
  constructor(container, point, options = {}) {
    this.container = container;
    this.point = point;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.curves = buildShotCurves(point, 44);
    this.viewMode = 'baseline'; // 'baseline' | 'above' | 'ball'
    this.lastT = 0;

    // Orbit camera spherical state around target (for baseline / free exploration)
    this.orbit = {
      yaw: 0.115,      // matches real calibrated camera slightly right of center (+3.65 ft)
      pitch: 0.255,    // quiet elevated view showing both kitchens cleanly
      distance: 37.5,  // frames full 44 ft court cleanly
      target: new THREE.Vector3(0, 1.4, -1.5),
    };
    this.userOrbiting = false;
    this.camPosCur = new THREE.Vector3(3.65, 9.8, 33.5);
    this.camTargetCur = new THREE.Vector3(0, 1.4, -1.5);
    this.camInitialized = false;
    this.overrideCamera = null; // used for deterministic film capture

    this._initRenderer();
    this._initScene();
    this._buildCourt();
    this._buildNet();
    this._buildPlayers();
    this._buildTrailsAndBall();
    this._bindPointerOrbit();
    this.resize();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true, // enables clean frame capture
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#f2ece0');
    this.scene.fog = new THREE.FogExp2('#f2ece0', 0.0085);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.25, 220);

    // Warm sunlit late-afternoon atmosphere (matching the real outdoor shadows!)
    const hemi = new THREE.HemisphereLight('#fffbf0', '#b7a994', 1.12);
    this.scene.add(hemi);

    // Late-afternoon directional sun coming from left-front (-X, +Y, +Z), casting soft diagonal shadows rightward
    const sun = new THREE.DirectionalLight('#fff2da', 1.75);
    sun.position.set(-28, 32, 18);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 6;
    sun.shadow.camera.far = 100;
    const d = 32;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 2.6;
    this.scene.add(sun);

    // Quiet warm fill from opposite sky so shadows stay airy and painterly
    const fill = new THREE.DirectionalLight('#dfe9ee', 0.42);
    fill.position.set(22, 16, -20);
    this.scene.add(fill);
  }

  _buildCourt() {
    const group = new THREE.Group();

    // Infinite warm paper ground plane underneath
    const paperTex = makePaperGrainTexture(256, '#eee6d6', 7);
    paperTex.repeat.set(16, 16);
    const groundMat = new THREE.MeshStandardMaterial({
      map: paperTex,
      roughness: 0.96,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    group.add(ground);

    // Sun-warmed sage-stone apron around the court (34 x 62 ft)
    const apronTex = makePaperGrainTexture(256, '#c1beac', 8);
    apronTex.repeat.set(4, 7);
    const apronMat = new THREE.MeshStandardMaterial({
      map: apronTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(34, 62), apronMat);
    apron.rotation.x = -Math.PI / 2;
    apron.position.y = -0.015;
    apron.receiveShadow = true;
    group.add(apron);

    // Subtle hairline ink border around the apron (architectural monograph touch)
    const apronEdge = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-17, 0.004, -31),
        new THREE.Vector3(17, 0.004, -31),
        new THREE.Vector3(17, 0.004, 31),
        new THREE.Vector3(-17, 0.004, 31),
      ]),
      new THREE.LineBasicMaterial({ color: '#8a8272', transparent: true, opacity: 0.45 })
    );
    group.add(apronEdge);

    // Main court surface: 20 x 44 ft muted mineral slate-teal
    const courtTex = makePaperGrainTexture(256, '#4d6f79', 9);
    courtTex.repeat.set(3, 6);
    const courtMat = new THREE.MeshStandardMaterial({
      map: courtTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const court = new THREE.Mesh(new THREE.PlaneGeometry(20, 44), courtMat);
    court.rotation.x = -Math.PI / 2;
    court.position.y = 0;
    court.receiveShadow = true;
    group.add(court);

    // Non-volley zone (the 7-ft kitchen on each side, total 20 x 14 ft) slightly deeper slate
    const kitchenTex = makePaperGrainTexture(256, '#3d5c66', 9);
    kitchenTex.repeat.set(3, 2);
    const kitchenMat = new THREE.MeshStandardMaterial({
      map: kitchenTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const kitchen = new THREE.Mesh(new THREE.PlaneGeometry(20, 14), kitchenMat);
    kitchen.rotation.x = -Math.PI / 2;
    kitchen.position.y = 0.004;
    kitchen.receiveShadow = true;
    group.add(kitchen);

    // Crisp chalk-white 2-inch court lines (0.167 ft wide)
    const lw = 0.17;
    const lineMat = new THREE.MeshBasicMaterial({ color: '#f8f5ec' });
    const addLine = (w, len, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.011, z);
      group.add(m);
    };
    // Baselines (y = ±22) & Kitchen lines (y = ±7)
    addLine(20 + lw, lw, 0, 22);
    addLine(20 + lw, lw, 0, -22);
    addLine(20 + lw, lw, 0, 7);
    addLine(20 + lw, lw, 0, -7);
    // Sidelines (x = ±10)
    addLine(lw, 44 + lw, -10, 0);
    addLine(lw, 44 + lw, 10, 0);
    // Center service lines (between baseline and kitchen line on each side, 15 ft long)
    addLine(lw, 15, 0, 14.5);
    addLine(lw, 15, 0, -14.5);

    // Quiet scale tick marks etched outside the left sideline (0 ft net, 7 ft kitchen, 22 ft baseline)
    const tickMat = new THREE.LineBasicMaterial({ color: '#6b6456', transparent: true, opacity: 0.55 });
    for (const zMark of [-22, -7, 0, 7, 22]) {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-10.8, 0.012, zMark),
        new THREE.Vector3(-12.0, 0.012, zMark),
      ]);
      group.add(new THREE.Line(g, tickMat));
    }

    // Subtle wooden bench / fence posts far off-court so the horizon feels grounded, not floating in emptiness
    const postMat = new THREE.MeshStandardMaterial({ color: '#9c9382', roughness: 0.85 });
    for (const zPost of [-28, -14, 0, 14, 28]) {
      for (const xSide of [-17.4, 17.4]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.0, 8), postMat);
        p.position.set(xSide, 2.0, zPost);
        p.castShadow = true;
        group.add(p);
      }
    }
    // Delicate top rail along both far side fences
    const railMat = new THREE.MeshStandardMaterial({ color: '#a89f8e', roughness: 0.8 });
    for (const xSide of [-17.4, 17.4]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 56, 6), railMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(xSide, 3.95, 0);
      group.add(rail);
    }

    // Soft distant watercolor hillside silhouettes (echoing the real hills behind the court in mist)
    const hillConfigs = [
      { pts: [[-110, 0], [-75, 18], [-42, 22], [-8, 11], [28, 7], [68, 14], [115, 0]], z: -92, color: '#ddd7c7', op: 0.62 },
      { pts: [[-105, 0], [-60, 10], [-25, 13], [14, 5], [52, 9], [95, 0]], z: -74, color: '#cfc9b7', op: 0.48 },
    ];
    for (const hc of hillConfigs) {
      const shape = new THREE.Shape();
      shape.moveTo(hc.pts[0][0], hc.pts[0][1]);
      for (let i = 1; i < hc.pts.length - 1; i += 1) {
        const cur = hc.pts[i];
        const nxt = hc.pts[i + 1];
        shape.quadraticCurveTo(cur[0], cur[1], (cur[0] + nxt[0]) * 0.5, (cur[1] + nxt[1]) * 0.5);
      }
      const last = hc.pts[hc.pts.length - 1];
      shape.lineTo(last[0], last[1]);
      shape.closePath();
      const hill = new THREE.Mesh(
        new THREE.ShapeGeometry(shape, 24),
        new THREE.MeshBasicMaterial({ color: hc.color, transparent: true, opacity: hc.op, side: THREE.DoubleSide })
      );
      hill.position.set(0, -0.02, hc.z);
      group.add(hill);
    }

    this.scene.add(group);
  }

  _buildNet() {
    const netGroup = new THREE.Group();
    const postX = this.point.court?.net_post_x_ft ?? 11;
    const hPost = this.point.court?.net_post_height_ft ?? 3.0;
    const hCenter = this.point.court?.net_center_height_ft ?? 2.833;

    // Steel net posts
    const postMat = new THREE.MeshStandardMaterial({ color: '#2b3030', roughness: 0.55, metalness: 0.35 });
    for (const sx of [-postX, postX]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, hPost + 0.15, 12), postMat);
      post.position.set(sx, (hPost + 0.15) / 2, 0);
      post.castShadow = true;
      netGroup.add(post);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 12), postMat);
      cap.position.set(sx, hPost + 0.18, 0);
      netGroup.add(cap);
    }

    // Net mesh with authentic sag from 36 in at posts to 34 in at center!
    const segsX = 32;
    const meshGeo = new THREE.PlaneGeometry(postX * 2, hPost, segsX, 2);
    const pos = meshGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const yOrig = pos.getY(i); // in [-hPost/2, +hPost/2]
      const frac = (yOrig + hPost / 2) / hPost; // 0 at bottom, 1 at top
      const u = Math.abs(x) / postX; // 0 at center, 1 at post
      const topH = hCenter + (hPost - hCenter) * u * u;
      pos.setY(i, 0.12 + frac * (topH - 0.12));
    }
    meshGeo.computeVertexNormals();

    const netTex = makeNetMeshTexture();
    const netMat = new THREE.MeshStandardMaterial({
      map: netTex,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });
    const netMesh = new THREE.Mesh(meshGeo, netMat);
    netMesh.castShadow = true;
    netGroup.add(netMesh);

    // Crisp white vinyl net tape following the exact 36" -> 34" -> 36" catenary!
    const tapePts = [];
    for (let i = 0; i <= segsX; i += 1) {
      const x = -postX + (2 * postX * i) / segsX;
      const u = Math.abs(x) / postX;
      const y = hCenter + (hPost - hCenter) * u * u;
      tapePts.push(new THREE.Vector3(x, y, 0));
    }
    const tapeCurve = new THREE.CatmullRomCurve3(tapePts);
    const tapeGeo = new THREE.TubeGeometry(tapeCurve, 40, 0.065, 8, false);
    const tapeMat = new THREE.MeshStandardMaterial({ color: '#faf7f0', roughness: 0.65 });
    const tapeMesh = new THREE.Mesh(tapeGeo, tapeMat);
    tapeMesh.castShadow = true;
    netGroup.add(tapeMesh);

    // Center tension strap
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, hCenter, 0.08),
      new THREE.MeshStandardMaterial({ color: '#f3efe4', roughness: 0.7 })
    );
    strap.position.set(0, hCenter / 2, 0);
    netGroup.add(strap);

    // Subtle pulse ring when Shot 14 clips the tape
    this.netClipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.12, 0.24, 24),
      new THREE.MeshBasicMaterial({ color: '#c84b31', side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    this.netClipRing.position.set(-0.8, 2.84, 0.08);
    netGroup.add(this.netClipRing);

    this.scene.add(netGroup);
  }

  _buildPlayers() {
    this.playerCards = new Map();
    const cardW = 3.2;  // flat square-ish standing card proportions (320x376 -> 3.2 x 3.76 ft)
    const cardH = 3.76;
    const cardD = 0.09; // real letterpress card board thickness!

    const edgeMat = new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.9 });
    const standMat = new THREE.MeshStandardMaterial({ color: '#3b3228', roughness: 0.72 });

    for (const player of this.point.players) {
      const group = new THREE.Group();

      const frontTex = makeNounCardTexture(player);
      const backTex = makeCardBackTexture(player);
      const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.82, metalness: 0.0 });
      const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.88, metalness: 0.0 });

      // BoxGeometry materials order: +x, -x, +y, -y, +z (front), -z (back)
      const cardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(cardW, cardH, cardD),
        [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
      );
      cardMesh.position.y = cardH / 2 + 0.16;
      cardMesh.castShadow = true;
      cardMesh.receiveShadow = true;
      group.add(cardMesh);

      // Small slotted walnut stand base resting on the player's real foot point
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.62), standMat);
      base.position.y = 0.08;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      // Subtle chalk foot-marker ring directly underneath on the court
      const footRing = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.56, 24),
        new THREE.MeshBasicMaterial({
          color: player.border_color || '#b85032',
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
        })
      );
      footRing.rotation.x = -Math.PI / 2;
      footRing.position.y = 0.016;
      group.add(footRing);

      // Near players face toward the camera slightly turned toward net; wait:
      // Let BOTH teams show their crisp Office Noun face clearly!
      // Far players face +Z (toward camera & near side).
      // Near players: turn their card face slightly angled (or double-sided!) so from behind the baseline
      // you STILL see the crisp whole Office Noun clearly! Actually putting the Noun front on BOTH faces
      // of the standing card (with flipped UVs on back? No, same orientation!) guarantees you ALWAYS see
      // the whole real Office Noun from ANY angle you orbit!
      cardMesh.material[5] = frontMat;

      this.scene.add(group);
      this.playerCards.set(player.id, { group, cardMesh, footRing, player });
    }
  }

  _buildTrailsAndBall() {
    this.trailGroup = new THREE.Group();
    this.scene.add(this.trailGroup);

    // Pre-build static thin sepia archive tubes for every shot (shown once a shot has completed)
    this.shotArchiveMeshes = [];
    this.bounceRings = [];

    const archiveMatBase = {
      color: '#7a5f49',
      transparent: true,
      opacity: 0.28,
      roughness: 0.9,
    };

    for (const c of this.curves) {
      const vecs = c.points.map((p) => toThree(p.pos));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const geo = new THREE.TubeGeometry(curve, 44, 0.045, 6, false);
      const mat = new THREE.MeshBasicMaterial({
        color: c.shot.turning_point ? '#b84b31' : archiveMatBase.color,
        transparent: true,
        opacity: 0.0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      this.trailGroup.add(mesh);
      this.shotArchiveMeshes.push({ mesh, mat, shot: c.shot });

      // Bounce chalk ring on the court surface
      if (c.shot.bounce) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.18, 0.34, 24),
          new THREE.MeshBasicMaterial({
            color: c.shot.turning_point ? '#c84b31' : '#f8f5ec',
            transparent: true,
            opacity: 0.0,
            side: THREE.DoubleSide,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(c.shot.bounce.pos[0], 0.018, -c.shot.bounce.pos[1]);
        this.trailGroup.add(ring);
        this.bounceRings.push({ ring, tBounce: c.shot.bounce.t, shotIndex: c.index });
      }
    }

    // Active shot dynamic vermilion ink ribbon (updated smoothly up to current time t)
    this.activeTrailMaxPts = 56;
    const activeGeo = new THREE.BufferGeometry();
    activeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.activeTrailMaxPts * 3), 3));
    this.activeTrailLine = new THREE.Line(
      activeGeo,
      new THREE.LineBasicMaterial({ color: '#c84b31', linewidth: 2 })
    );
    this.trailGroup.add(this.activeTrailLine);

    // Thicker active shot ink tube (rebuilt only on active shot change & trimmed via drawRange!)
    this.activeTubeMesh = null;
    this.activeTubeShotIdx = -1;
    this.activeTubeSegs = 64;
    this.activeTubeRadial = 8;

    // Optic chartreuse-yellow pickleball (slightly larger than 1.45" radius -> 0.24 ft so it reads clearly from above!)
    this.ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 20, 16),
      new THREE.MeshStandardMaterial({
        color: '#dde52a',
        emissive: '#3e4206',
        emissiveIntensity: 0.25,
        roughness: 0.55,
        metalness: 0.0,
      })
    );
    this.ball.castShadow = true;
    this.scene.add(this.ball);

    // Direct vertical ground shadow disc beneath the ball (instant height cue!)
    this.ballGroundDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.28, 20),
      new THREE.MeshBasicMaterial({ color: '#1b2226', transparent: true, opacity: 0.34 })
    );
    this.ballGroundDot.rotation.x = -Math.PI / 2;
    this.ballGroundDot.position.y = 0.019;
    this.scene.add(this.ballGroundDot);

    // Subtle vertical height drop-line + ±height_error_ft uncertainty bracket (visible when paused or inspecting)
    const dropGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1, 0),
    ]);
    this.heightDropLine = new THREE.Line(
      dropGeo,
      new THREE.LineBasicMaterial({ color: '#2b241d', transparent: true, opacity: 0.35 })
    );
    this.scene.add(this.heightDropLine);

    const errGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -0.3, 0),
      new THREE.Vector3(0, 0.3, 0),
    ]);
    this.heightErrBar = new THREE.Line(
      errGeo,
      new THREE.LineBasicMaterial({ color: '#c84b31', transparent: true, opacity: 0.85 })
    );
    this.scene.add(this.heightErrBar);
  }

  _ensureActiveTube(shotIndex) {
    if (this.activeTubeShotIdx === shotIndex) return;
    if (this.activeTubeMesh) {
      this.trailGroup.remove(this.activeTubeMesh);
      this.activeTubeMesh.geometry.dispose();
      this.activeTubeMesh.material.dispose();
    }
    const c = this.curves[shotIndex];
    const vecs = c.points.map((p) => toThree(p.pos));
    const curve = new THREE.CatmullRomCurve3(vecs);
    const geo = new THREE.TubeGeometry(curve, this.activeTubeSegs, 0.088, this.activeTubeRadial, false);
    const mat = new THREE.MeshStandardMaterial({
      color: '#c84b31',
      emissive: '#6e1f0e',
      emissiveIntensity: 0.2,
      roughness: 0.6,
    });
    this.activeTubeMesh = new THREE.Mesh(geo, mat);
    this.trailGroup.add(this.activeTubeMesh);
    this.activeTubeShotIdx = shotIndex;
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
        if (this.viewMode !== 'baseline') this.viewMode = 'baseline';
        this.orbit.yaw -= dx * 0.0065;
        this.orbit.pitch = Math.max(0.08, Math.min(1.48, this.orbit.pitch + dy * 0.0055));
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (prevPinchDist != null) {
          this.orbit.distance = Math.max(16, Math.min(68, this.orbit.distance * (prevPinchDist / Math.max(10, dist))));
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
      if (this.viewMode !== 'baseline') this.viewMode = 'baseline';
      this.orbit.distance = Math.max(16, Math.min(68, this.orbit.distance * (1 + e.deltaY * 0.0009)));
    }, { passive: false });
  }

  resetOrbit() {
    const aspect = this.camera.aspect || 1;
    this.orbit.yaw = 0.115;
    this.orbit.pitch = aspect < 0.8 ? 0.29 : 0.25;
    this.orbit.distance = aspect < 0.8 ? 44.0 : 37.0;
    this.orbit.target.set(0, 1.4, -1.5);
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
    // Slightly wider vertical FOV on narrow phones so both sidelines breathe cleanly!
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

    // 1. Update ball & ground shadow
    this.ball.position.copy(b3);
    this.ballGroundDot.position.set(b3.x, 0.019, b3.z);
    const heightScale = Math.max(0.52, 1.0 - b3.y * 0.045);
    this.ballGroundDot.scale.setScalar(heightScale);
    this.ballGroundDot.material.opacity = Math.max(0.14, 0.38 - b3.y * 0.025);

    // 2. Height drop-line & single-camera ±error uncertainty bracket
    const dropPos = this.heightDropLine.geometry.attributes.position;
    dropPos.setXYZ(0, b3.x, 0.02, b3.z);
    dropPos.setXYZ(1, b3.x, b3.y, b3.z);
    dropPos.needsUpdate = true;
    this.heightDropLine.material.opacity = paused ? 0.45 : 0.20;

    const errFt = ballState.shot.height_error_ft || 0.3;
    const errPos = this.heightErrBar.geometry.attributes.position;
    errPos.setXYZ(0, b3.x + 0.42, Math.max(0.05, b3.y - errFt), b3.z);
    errPos.setXYZ(1, b3.x + 0.42, b3.y + errFt, b3.z);
    errPos.needsUpdate = true;
    this.heightErrBar.visible = paused || this.viewMode !== 'above';
    this.heightErrBar.material.opacity = paused ? 0.85 : 0.32;

    // 3. Update standing Office Noun cards at their exact calibrated foot positions
    const activeShot = ballState.shot;
    const dtSinceHit = t - activeShot.t_hit;
    const aspectNow = this.camera.aspect || 1;
    const isAbove = this.viewMode === 'above';
    for (const [id, entry] of this.playerCards.entries()) {
      const f = feet[id];
      if (!f) continue;
      entry.group.position.set(f[0], 0, -f[1]);

      // Gentle alive strike lean when this Noun just hit the ball!
      let leanX = 0;
      let bobY = 0;
      if (id === activeShot.hitter && dtSinceHit >= 0 && dtSinceHit < 0.35) {
        const pulse = Math.sin((dtSinceHit / 0.35) * Math.PI);
        leanX = (entry.player.side === 'near' ? -0.14 : 0.14) * pulse;
        bobY = 0.14 * pulse;
      }

      if (isAbove) {
        // Lay cards at a gentle readable print-card easel angle facing the overhead camera
        // so the whole, flat, square Office Nouns stay legible and right-side-up from straight above!
        if (aspectNow >= 1.15 && !this.overrideCamera) {
          entry.cardMesh.rotation.set(0, Math.PI / 2, 0);
          entry.cardMesh.rotateX(-1.18);
          entry.cardMesh.position.y = 0.68 + bobY * 0.5;
        } else {
          entry.cardMesh.rotation.set(-1.18, 0, 0);
          entry.cardMesh.position.y = 0.68 + bobY * 0.5;
        }
      } else {
        entry.cardMesh.rotation.set(leanX, 0, 0);
        entry.cardMesh.position.y = 3.76 / 2 + 0.16 + bobY;
      }

      // Highlight the hitter's subtle ground ring
      entry.footRing.material.opacity = id === activeShot.hitter ? 0.86 : 0.32;
      entry.footRing.scale.setScalar(id === activeShot.hitter ? 1.2 : 1.0);
    }

    // 4. Update completed shot archive arcs & active vermilion ink ribbon
    this._ensureActiveTube(ballState.shotIndex);
    const shotSpan = Math.max(0.001, activeShot.t_end - activeShot.t_hit);
    const shotFrac = Math.max(0.01, Math.min(1, (t - activeShot.t_hit) / shotSpan));
    const idxPerSeg = this.activeTubeRadial * 6;
    const segsToDraw = Math.max(1, Math.floor(shotFrac * this.activeTubeSegs));
    this.activeTubeMesh.geometry.setDrawRange(0, segsToDraw * idxPerSeg);

    // Keep earlier shots visible as delicate sepia ink memory; keep Ball view extra clean
    const isBallView = this.viewMode === 'ball';
    for (let i = 0; i < this.shotArchiveMeshes.length; i += 1) {
      const item = this.shotArchiveMeshes[i];
      if (i < ballState.shotIndex) {
        const age = ballState.shotIndex - i;
        const baseOp = isBallView ? 0.13 : 0.36;
        item.mat.opacity = Math.max(isBallView ? 0.04 : 0.11, baseOp - age * (isBallView ? 0.012 : 0.024));
        item.mesh.visible = true;
      } else {
        item.mesh.visible = false;
      }
    }

    // Chalk bounce rings appear at the exact moment of each bounce!
    for (const br of this.bounceRings) {
      if (t >= br.tBounce) {
        const dtB = t - br.tBounce;
        const pop = dtB < 0.35 ? 1 + 0.55 * Math.sin((dtB / 0.35) * Math.PI) : 1.0;
        br.ring.visible = true;
        br.ring.scale.setScalar(pop);
        br.ring.material.opacity = br.shotIndex === ballState.shotIndex ? 0.88 : 0.35;
      } else {
        br.ring.visible = false;
      }
    }

    // Net-clip ripple on Shot 14 (t = 14.28s)
    const shot14 = this.point.shots[this.point.shots.length - 1];
    if (shot14 && shot14.net_hit && t >= shot14.net_hit.t) {
      const dtN = t - shot14.net_hit.t;
      const fade = Math.max(0, 1 - dtN / 0.8);
      this.netClipRing.material.opacity = fade * 0.9;
      this.netClipRing.scale.setScalar(1 + dtN * 3.4);
      this.netClipRing.visible = fade > 0.01;
    } else {
      this.netClipRing.visible = false;
    }

    // 5. Compute desired camera pose for the active view mode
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
      // Straight overhead architectural plan view!
      // Frame the whole 20x44 ft court cleanly for both portrait phones & landscape desktops
      const distY = aspect < 0.75 ? 64.0 : 54.0;
      desiredPos.set(0, distY, 0.01);
      desiredTarget.set(0, 0, 0);
    } else if (this.viewMode === 'ball') {
      // Ride just behind and slightly above the ball looking toward its landing side!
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
      const back = 7.4;
      const sideOffset = (dirX >= 0 ? -1.4 : 1.4);
      desiredPos.set(
        b3.x - dirX * back + sideOffset,
        Math.max(2.3, b3.y + 2.2),
        b3.z - dirZ * back
      );
      desiredTarget.set(
        b3.x + dirX * 9.5,
        Math.max(1.2, b3.y * 0.65),
        b3.z + dirZ * 9.5
      );
    } else {
      // 'baseline' (calibrated behind-baseline perspective + free orbit from any side!)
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

    // Keep clean top-down orientation for 'above' view (horizontal court on wide screens, vertical on portrait!)
    if (this.viewMode === 'above' && !this.overrideCamera) {
      if (aspect >= 1.15) {
        // Rotate camera up so the 44-ft court runs left-to-right across wide desktops!
        this.camera.up.set(-1, 0, 0);
      } else {
        this.camera.up.set(0, 0, -1);
      }
    } else {
      this.camera.up.set(0, 1, 0);
    }

    this.camera.position.copy(this.camPosCur);
    this.camera.lookAt(this.camTargetCur);

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
