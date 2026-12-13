/**
 * Wellspring V2 Interactive 3D Space Engine
 *
 * Sunlit El Segundo 3D Coastal Pavilion built with Three.js (lazy ESM import),
 * populated with strolling 3D Noun Agents, 8 floating 3D Exhibition Monoliths
 * displaying live PointCast / Tezos / Tumblr artworks, and an integrated
 * ChatGPT Astra 6.2 (`gpt-6.2-astra`) Live 3D Scene Builder!
 */

const PRESET_RECIPES = {
  pavilion: {
    title: 'El Segundo Golden-Hour Pavilion',
    tagline: 'Sunlit mid-century travertine arches, citrus palms, and glowing art monoliths floating over the Pacific.',
    skyTop: '#38bdf8',
    skyHorizon: '#fde68a',
    sunColor: '#f59e0b',
    oceanColor: '#0e9aa7',
    terraceColor: '#faf3e0',
    accentColor: '#f25c3b',
    fogDensity: 0.0055,
    structures: [
      { kind: 'fountain', x: 0, y: 0, z: 0, scale: 1.35, color: '#2ec4b6', spin: true },
      { kind: 'arch', x: -13, y: 0, z: -9, scale: 1.5, color: '#f25c3b', spin: false },
      { kind: 'arch', x: 13, y: 0, z: -9, scale: 1.5, color: '#f4b942', spin: false },
      { kind: 'arch', x: 0, y: 0, z: -15, scale: 1.8, color: '#0e9aa7', spin: false },
      { kind: 'palm', x: -11, y: 0, z: 7, scale: 1.2, color: '#2a9d8f', spin: false },
      { kind: 'palm', x: 11, y: 0, z: 7, scale: 1.25, color: '#52b788', spin: false },
      { kind: 'palm', x: -16, y: 0, z: -2, scale: 1.1, color: '#2a9d8f', spin: false },
      { kind: 'palm', x: 16, y: 0, z: -2, scale: 1.15, color: '#52b788', spin: false },
      { kind: 'lantern', x: -7, y: 4.5, z: -6, scale: 0.9, color: '#ffd166', spin: true },
      { kind: 'lantern', x: 7, y: 4.5, z: -6, scale: 0.9, color: '#ff6b4a', spin: true },
      { kind: 'floating_island', x: -19, y: 6, z: -16, scale: 1.4, color: '#52b788', spin: false },
      { kind: 'floating_island', x: 19, y: 7, z: -14, scale: 1.3, color: '#f4a261', spin: false },
    ],
  },
  tezos: {
    title: 'Tezos On-Chain Sculpture Park',
    tagline: 'Cobalt crystalline obelisks, luminous torus portals, and Visit Nouns monoliths hovering above an obsidian mirror sea.',
    skyTop: '#0f172a',
    skyHorizon: '#1d4ed8',
    sunColor: '#38bdf8',
    oceanColor: '#0c4a6e',
    terraceColor: '#e2e8f0',
    accentColor: '#2563eb',
    fogDensity: 0.0065,
    structures: [
      { kind: 'torus_portal', x: 0, y: 4.2, z: 0, scale: 1.6, color: '#38bdf8', spin: true },
      { kind: 'crystal', x: -10, y: 1, z: -10, scale: 1.7, color: '#2563eb', spin: true },
      { kind: 'crystal', x: 10, y: 1, z: -10, scale: 1.7, color: '#06b6d4', spin: true },
      { kind: 'crystal', x: -12, y: 1, z: 8, scale: 1.3, color: '#60a5fa', spin: true },
      { kind: 'crystal', x: 12, y: 1, z: 8, scale: 1.3, color: '#34d399', spin: true },
      { kind: 'arch', x: 0, y: 0, z: -16, scale: 2.0, color: '#38bdf8', spin: false },
      { kind: 'pavilion', x: -15, y: 0, z: -2, scale: 1.3, color: '#1d4ed8', spin: false },
      { kind: 'pavilion', x: 15, y: 0, z: -2, scale: 1.3, color: '#0ea5e9', spin: false },
      { kind: 'lantern', x: 0, y: 9.5, z: -11, scale: 1.1, color: '#fde047', spin: true },
      { kind: 'floating_island', x: 18, y: 7.5, z: -15, scale: 1.4, color: '#2563eb', spin: false },
    ],
  },
  jazz: {
    title: 'Midnight El Segundo Jazz Loft',
    tagline: 'Velvet indigo sky, coral paper lanterns, floating brass torus halos, and glowing acoustic pavilions.',
    skyTop: '#1b1035',
    skyHorizon: '#f72585',
    sunColor: '#ffd166',
    oceanColor: '#1e1b4b',
    terraceColor: '#2b243d',
    accentColor: '#f72585',
    fogDensity: 0.007,
    structures: [
      { kind: 'fountain', x: 0, y: 0, z: 0, scale: 1.4, color: '#f72585', spin: true },
      { kind: 'pavilion', x: -12, y: 0, z: -10, scale: 1.4, color: '#7209b7', spin: false },
      { kind: 'pavilion', x: 12, y: 0, z: -10, scale: 1.4, color: '#f72585', spin: false },
      { kind: 'torus_portal', x: 0, y: 5, z: -14, scale: 2.1, color: '#ffd60a', spin: true },
      { kind: 'lantern', x: -7, y: 4.5, z: 5, scale: 1.0, color: '#ffd60a', spin: true },
      { kind: 'lantern', x: 7, y: 4.5, z: 5, scale: 1.0, color: '#4cc9f0', spin: true },
      { kind: 'lantern', x: -9, y: 5.5, z: -5, scale: 1.0, color: '#f72585', spin: true },
      { kind: 'lantern', x: 9, y: 5.5, z: -5, scale: 1.0, color: '#ffd60a', spin: true },
      { kind: 'crystal', x: -16, y: 2, z: 2, scale: 1.4, color: '#4cc9f0', spin: true },
      { kind: 'crystal', x: 16, y: 2, z: 2, scale: 1.4, color: '#f72585', spin: true },
    ],
  },
  garden: {
    title: 'Solarpunk Sky Botanical Garden',
    tagline: 'Emerald floating islands, glazed ceramic arches, coral blooms, and sunlit glass domes over turquoise swells.',
    skyTop: '#2ec4b6',
    skyHorizon: '#fef3c7',
    sunColor: '#fbbf24',
    oceanColor: '#0d9488',
    terraceColor: '#f7f3e3',
    accentColor: '#10b981',
    fogDensity: 0.005,
    structures: [
      { kind: 'fountain', x: 0, y: 0, z: 0, scale: 1.5, color: '#10b981', spin: true },
      { kind: 'floating_island', x: -14, y: 5.5, z: -10, scale: 1.6, color: '#10b981', spin: false },
      { kind: 'floating_island', x: 14, y: 6.5, z: -10, scale: 1.6, color: '#34d399', spin: false },
      { kind: 'floating_island', x: 0, y: 9.5, z: -17, scale: 1.8, color: '#f59e0b', spin: false },
      { kind: 'palm', x: -10, y: 0, z: 6, scale: 1.4, color: '#059669', spin: false },
      { kind: 'palm', x: 10, y: 0, z: 6, scale: 1.4, color: '#10b981', spin: false },
      { kind: 'palm', x: -13, y: 0, z: -4, scale: 1.3, color: '#34d399', spin: false },
      { kind: 'palm', x: 13, y: 0, z: -4, scale: 1.3, color: '#059669', spin: false },
      { kind: 'arch', x: -8, y: 0, z: -12, scale: 1.4, color: '#f97316', spin: false },
      { kind: 'arch', x: 8, y: 0, z: -12, scale: 1.4, color: '#fbbf24', spin: false },
      { kind: 'lantern', x: 0, y: 5, z: 7, scale: 1.0, color: '#fef08a', spin: true },
    ],
  },
  papertrail: {
    title: 'El Segundo Paper Trail & Flow Commons',
    tagline: 'Five sunlit neighborhood beacons linked by live golden hand-to-hand crossings for Nouns Money Season One & Commons Objects.',
    skyTop: '#0284c7',
    skyHorizon: '#fef3c7',
    sunColor: '#f59e0b',
    oceanColor: '#0e9aa7',
    terraceColor: '#f1f0e5',
    accentColor: '#f25c3b',
    fogDensity: 0.0048,
    structures: [
      { kind: 'torus_portal', x: 0, y: 4.8, z: 0, scale: 1.5, color: '#f4b942', spin: true },
      { kind: 'pavilion', x: -11, y: 0, z: -8, scale: 1.25, color: '#f25c3b', spin: false },
      { kind: 'pavilion', x: 11, y: 0, z: -8, scale: 1.25, color: '#f4b942', spin: false },
      { kind: 'pavilion', x: 13, y: 0, z: 7, scale: 1.25, color: '#0e9aa7', spin: false },
      { kind: 'pavilion', x: -13, y: 0, z: 7, scale: 1.25, color: '#2ec4b6', spin: false },
      { kind: 'pavilion', x: 0, y: 0, z: -14, scale: 1.35, color: '#7c3aed', spin: false },
      { kind: 'lantern', x: -11, y: 6.4, z: -8, scale: 0.85, color: '#f25c3b', spin: true },
      { kind: 'lantern', x: 11, y: 6.4, z: -8, scale: 0.85, color: '#f4b942', spin: true },
      { kind: 'lantern', x: 13, y: 6.4, z: 7, scale: 0.85, color: '#0e9aa7', spin: true },
      { kind: 'lantern', x: -13, y: 6.4, z: 7, scale: 0.85, color: '#2ec4b6', spin: true },
      { kind: 'lantern', x: 0, y: 6.8, z: -14, scale: 0.9, color: '#c084fc', spin: true },
    ],
  },
};

const VENUE_COORDS = {
  'Pickleball Courts': [-11, 2.2, -8],
  'El Segundo Brewing': [11, 2.2, -8],
  'Main Street': [13, 2.2, 7],
  'The Beach': [-13, 2.2, 7],
  'Night Out': [0, 2.5, -14],
  Elsewhere: [0, 3.0, 12],
};

function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Procedural Astra architectural recipe generator (zero-key instant fallback when
 * no OpenAI/Gemini key is entered — guarantees 3D building works immediately!).
 */
export function synthesizeLocal3DRecipe(prompt) {
  const low = prompt.toLowerCase();
  if (/tezos|blockchain|crystal|blue|cyber|obelisk/.test(low)) return { ...PRESET_RECIPES.tezos, title: prompt.slice(0, 44) };
  if (/jazz|night|midnight|neon|lantern|club|disco|synth/.test(low)) return { ...PRESET_RECIPES.jazz, title: prompt.slice(0, 44) };
  if (/garden|cat|botanical|forest|plant|solar|island|sky/.test(low)) return { ...PRESET_RECIPES.garden, title: prompt.slice(0, 44) };

  const seed = hashSeed(prompt);
  const palettes = [
    { skyTop: '#38bdf8', skyHorizon: '#fde68a', sunColor: '#f59e0b', oceanColor: '#0e9aa7', terraceColor: '#faf3e0', accentColor: '#f25c3b' },
    { skyTop: '#ec4899', skyHorizon: '#fed7aa', sunColor: '#fb7185', oceanColor: '#0284c7', terraceColor: '#fff7ed', accentColor: '#f59e0b' },
    { skyTop: '#312e81', skyHorizon: '#818cf8', sunColor: '#fde047', oceanColor: '#1e3a8a', terraceColor: '#e0e7ff', accentColor: '#2dd4bf' },
    { skyTop: '#0d9488', skyHorizon: '#fef08a', sunColor: '#fb923c', oceanColor: '#0f766e', terraceColor: '#f5f5dc', accentColor: '#ef4444' },
  ];
  const pal = palettes[seed % palettes.length];
  const kinds = ['arch', 'pavilion', 'crystal', 'lantern', 'palm', 'floating_island', 'torus_portal'];
  const colors = [pal.accentColor, pal.sunColor, '#2ec4b6', '#f25c3b', '#8b5cf6', '#f4b942'];
  const structures = [
    { kind: seed % 2 === 0 ? 'fountain' : 'torus_portal', x: 0, y: seed % 2 === 0 ? 0 : 4.2, z: 0, scale: 1.5, color: pal.accentColor, spin: true },
  ];

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + ((seed % 7) * 0.1);
    const radius = 10 + ((seed + i * 17) % 10);
    const kind = kinds[(seed + i * 5) % kinds.length];
    structures.push({
      kind,
      x: Math.round(Math.cos(angle) * radius * 10) / 10,
      y: kind === 'floating_island' ? 5 + (i % 4) : kind === 'lantern' ? 4.5 + (i % 3) : 0,
      z: Math.round(Math.sin(angle) * radius * 10) / 10,
      scale: 0.95 + ((seed + i * 13) % 9) * 0.12,
      color: colors[(seed + i) % colors.length],
      spin: kind === 'crystal' || kind === 'lantern' || kind === 'torus_portal',
    });
  }

  return {
    title: prompt.length > 42 ? `${prompt.slice(0, 39)}…` : prompt,
    tagline: `Custom 3D Wellspring architectural world built for "${prompt}".`,
    ...pal,
    fogDensity: 0.0055,
    structures,
  };
}

export class Wellspring3DSpace {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.cb = callbacks;
    this.THREE = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.active = false;
    this.raf = null;
    this.clock = null;

    this.structuresGroup = null;
    this.monolithsGroup = null;
    this.agentsGroup = null;
    this.trailsGroup = null;
    this.trailRunners = [];
    this.oceanMesh = null;
    this.terraceMesh = null;
    this.sunMesh = null;
    this.sunLight = null;
    this.hemiLight = null;

    this.spinners = [];
    this.agentActors = [];
    this.monolithMeshes = [];
    this.keysDown = new Set();
    this.raycaster = null;
    this.pointer = null;
    this.currentArtworks = [];
    this.currentRecipe = PRESET_RECIPES.pavilion;
  }

  async init(agents = [], artworks = []) {
    if (this.scene) return;
    this.cb.onStatus?.('Loading Three.js 3D Engine…');

    const [THREE, controlsMod] = await Promise.all([
      import('https://esm.sh/three@0.170.0'),
      import('https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js'),
    ]);

    this.THREE = THREE;
    const { OrbitControls } = controlsMod;

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#87ceeb');
    scene.fog = new THREE.FogExp2('#fde68a', 0.0055);
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(56, w / h, 0.2, 400);
    camera.position.set(0, 11.5, 25);
    this.camera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    this.container.innerHTML = '';
    this.container.appendChild(renderer.domElement);
    this.renderer = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minDistance = 5;
    controls.maxDistance = 68;
    controls.target.set(0, 2.4, 0);
    this.controls = controls;

    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    // Lighting
    this.hemiLight = new THREE.HemisphereLight('#fffbeb', '#0e9aa7', 1.1);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff3c4', 1.85);
    this.sunLight.position.set(22, 30, -28);
    scene.add(this.sunLight);

    // Sun Orb
    const sunGeo = new THREE.SphereGeometry(5.5, 24, 24);
    const sunMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.sunMesh.position.set(36, 36, -95);
    scene.add(this.sunMesh);

    // Animated Pacific Ocean
    const oceanGeo = new THREE.PlaneGeometry(360, 360, 48, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: '#0e9aa7',
      roughness: 0.22,
      metalness: 0.35,
      flatShading: true,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    this.oceanMesh.position.y = -0.6;
    scene.add(this.oceanMesh);

    // Sunlit El Segundo Circular Travertine Terrace
    const terraceGeo = new THREE.CylinderGeometry(20, 21.8, 1.4, 48);
    const terraceMat = new THREE.MeshStandardMaterial({
      color: '#faf3e0',
      roughness: 0.72,
      metalness: 0.06,
    });
    this.terraceMesh = new THREE.Mesh(terraceGeo, terraceMat);
    this.terraceMesh.position.y = -0.65;
    scene.add(this.terraceMesh);

    // Decorative terrace ring inlay
    const ringGeo = new THREE.RingGeometry(17.5, 18.2, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: '#f4b942', side: THREE.DoubleSide });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.07;
    scene.add(ringMesh);

    // Dynamic groups
    this.structuresGroup = new THREE.Group();
    this.monolithsGroup = new THREE.Group();
    this.agentsGroup = new THREE.Group();
    this.trailsGroup = new THREE.Group();
    scene.add(this.structuresGroup, this.monolithsGroup, this.agentsGroup, this.trailsGroup);

    this._populateAgents(agents.slice(0, 60));
    this.applySceneRecipe(PRESET_RECIPES.pavilion);
    this.setGalleryArtworks(artworks);

    // Interaction listeners
    window.addEventListener('resize', () => this.resize());
    renderer.domElement.addEventListener('pointerdown', (e) => { this._downPos = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener('pointerup', (e) => {
      if (!this._downPos) return;
      const dist = Math.hypot(e.clientX - this._downPos[0], e.clientY - this._downPos[1]);
      if (dist < 6) this._handleClick(e);
    });
    window.addEventListener('keydown', (e) => {
      if (!this.active || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      this.keysDown.add(e.key.toLowerCase());
    });
    window.addEventListener('keyup', (e) => this.keysDown.delete(e.key.toLowerCase()));

    this.cb.onStatus?.('Ready · Drag to orbit · WASD to stroll · Click any Noun or 3D Art Monolith');
  }

  _populateAgents(agents) {
    const THREE = this.THREE;
    this.agentActors = [];
    this.agentsGroup.clear();

    agents.forEach((ag, idx) => {
      const group = new THREE.Group();
      const angle = (idx / Math.max(1, agents.length)) * Math.PI * 2;
      const radius = 3.8 + (idx % 7) * 1.95;

      // Colorful Noun pedestal body + halo
      const color = (ag.palette && ag.palette[0]) || '#f25c3b';
      const bodyGeo = new THREE.CapsuleGeometry(0.32, 0.55, 6, 12);
      const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1 });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 0.65;
      body.userData = { agent: ag };
      group.add(body);

      // Noun head sprite / badge canvas
      const headCanvas = document.createElement('canvas');
      headCanvas.width = 128;
      headCanvas.height = 128;
      const hctx = headCanvas.getContext('2d');
      hctx.fillStyle = '#fffdf8';
      hctx.beginPath();
      hctx.roundRect(6, 6, 116, 116, 26);
      hctx.fill();
      hctx.strokeStyle = color;
      hctx.lineWidth = 8;
      hctx.stroke();
      // Iconic Noun glasses motif as crisp instant texture (and upgrade with SVG img when loaded)
      hctx.fillStyle = '#102a24';
      hctx.fillRect(24, 44, 34, 30);
      hctx.fillRect(70, 44, 34, 30);
      hctx.fillRect(58, 54, 12, 8);
      hctx.fillStyle = '#ffffff';
      hctx.fillRect(30, 50, 12, 18);
      hctx.fillRect(76, 50, 12, 18);
      hctx.fillStyle = color;
      hctx.font = 'bold 20px sans-serif';
      hctx.textAlign = 'center';
      hctx.fillText(`#${ag.nounId}`, 64, 105);

      const tex = new THREE.CanvasTexture(headCanvas);
      const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.y = 1.65;
      sprite.scale.set(1.15, 1.15, 1);
      sprite.userData = { agent: ag };
      group.add(sprite);

      // Load real Noun SVG asynchronously onto the canvas for crisp 3D fidelity
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          hctx.clearRect(0, 0, 128, 128);
          hctx.save();
          hctx.beginPath();
          hctx.roundRect(4, 4, 120, 120, 24);
          hctx.clip();
          hctx.drawImage(img, 4, 4, 120, 120);
          hctx.restore();
          hctx.strokeStyle = color;
          hctx.lineWidth = 7;
          hctx.beginPath();
          hctx.roundRect(4, 4, 120, 120, 24);
          hctx.stroke();
          tex.needsUpdate = true;
        } catch {}
      };
      img.src = `https://noun.pics/${ag.nounId}.svg`;

      group.position.set(Math.cos(angle) * radius, 0.06, Math.sin(angle) * radius);
      this.agentsGroup.add(group);
      this.agentActors.push({
        group,
        agent: ag,
        angle,
        radius,
        speed: (idx % 2 === 0 ? 1 : -1) * (0.045 + (idx % 5) * 0.015),
        bobPhase: idx * 0.7,
      });
    });
  }

  _buildStructure(item) {
    const THREE = this.THREE;
    const g = new THREE.Group();
    const s = Math.max(0.5, Math.min(3.2, Number(item.scale) || 1));
    const col = item.color || '#f25c3b';
    const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0.18 });
    const glassMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.42 });

    if (item.kind === 'arch') {
      const archGeo = new THREE.TorusGeometry(2.6, 0.42, 12, 32, Math.PI);
      const arch = new THREE.Mesh(archGeo, mat);
      arch.position.y = 0.2;
      g.add(arch);
    } else if (item.kind === 'fountain') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.6, 28), new THREE.MeshStandardMaterial({ color: '#faf3e0', roughness: 0.5 }));
      base.position.y = 0.3;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.15, 24), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 }));
      water.position.y = 0.62;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 1), new THREE.MeshStandardMaterial({ color: '#f4b942', emissive: '#f4b942', emissiveIntensity: 0.3, roughness: 0.2, metalness: 0.6 }));
      orb.position.y = 2.4;
      g.add(base, water, orb);
    } else if (item.kind === 'torus_portal') {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.26, 14, 40), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.4, metalness: 0.5, roughness: 0.2 }));
      g.add(torus);
    } else if (item.kind === 'crystal') {
      const crys = new THREE.Mesh(new THREE.OctahedronGeometry(1.4, 0), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.28, roughness: 0.18, metalness: 0.45 }));
      crys.scale.set(0.85, 2.1, 0.85);
      crys.position.y = 2.2;
      g.add(crys);
    } else if (item.kind === 'lantern') {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 16), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.75 }));
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 8, 24), glassMat);
      halo.rotation.x = Math.PI / 2;
      g.add(orb, halo);
    } else if (item.kind === 'palm') {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 4.4, 8), new THREE.MeshStandardMaterial({ color: '#9c6644', roughness: 0.85 }));
      trunk.position.y = 2.2;
      g.add(trunk);
      for (let i = 0; i < 6; i++) {
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.5, 5), mat);
        frond.position.y = 4.4;
        frond.rotation.z = Math.PI * 0.42;
        frond.rotation.y = (i / 6) * Math.PI * 2;
        frond.translateY(1.0);
        g.add(frond);
      }
    } else if (item.kind === 'floating_island') {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.4, 0.65, 16), mat);
      const rock = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.8, 12), new THREE.MeshStandardMaterial({ color: '#b08968', roughness: 0.85 }));
      rock.rotation.x = Math.PI;
      rock.position.y = -1.7;
      g.add(top, rock);
    } else if (item.kind === 'pavilion') {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.4, 6), mat);
      roof.position.y = 4.2;
      g.add(roof);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const colMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.6, 8), new THREE.MeshStandardMaterial({ color: '#faf3e0' }));
        colMesh.position.set(Math.cos(a) * 2.0, 1.8, Math.sin(a) * 2.0);
        g.add(colMesh);
      }
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.8, 0.6), mat);
      box.position.y = 1.9;
      g.add(box);
    }

    g.position.set(Number(item.x) || 0, Number(item.y) || 0, Number(item.z) || 0);
    g.scale.setScalar(s);
    if (item.spin) this.spinners.push(g);
    return g;
  }

  applySceneRecipe(recipe) {
    if (!this.scene || !recipe) return;
    const THREE = this.THREE;
    this.currentRecipe = recipe;

    this.scene.background = new THREE.Color(recipe.skyTop || '#38bdf8');
    this.scene.fog = new THREE.FogExp2(recipe.skyHorizon || '#fde68a', Number(recipe.fogDensity) || 0.0055);
    if (this.sunMesh) this.sunMesh.material.color.set(recipe.sunColor || '#f59e0b');
    if (this.oceanMesh) this.oceanMesh.material.color.set(recipe.oceanColor || '#0e9aa7');
    if (this.terraceMesh) this.terraceMesh.material.color.set(recipe.terraceColor || '#faf3e0');

    this.structuresGroup.clear();
    this.spinners = [];
    for (const item of recipe.structures || []) {
      this.structuresGroup.add(this._buildStructure(item));
    }
    this.cb.onRecipeApplied?.(recipe);
  }

  applyPreset(key) {
    const rec = PRESET_RECIPES[key] || PRESET_RECIPES.pavilion;
    this.applySceneRecipe(rec);
  }

  renderPaperTrailArcs(notes = []) {
    if (!this.scene || !this.trailsGroup) return;
    const THREE = this.THREE;
    this.trailsGroup.clear();
    this.trailRunners = [];

    // Draw crisp venue label sprites above the 5 El Segundo beacons
    for (const [label, pos] of Object.entries(VENUE_COORDS)) {
      if (label === 'Elsewhere') continue;
      const cvs = document.createElement('canvas');
      cvs.width = 320;
      cvs.height = 72;
      const ctx = cvs.getContext('2d');
      ctx.fillStyle = 'rgba(16,42,36,0.88)';
      ctx.beginPath();
      ctx.roundRect(6, 10, 308, 52, 26);
      ctx.fill();
      ctx.strokeStyle = '#f4b942';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fffdf8';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, 160, 44);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cvs), transparent: true }));
      sp.position.set(pos[0], 8.2, pos[2]);
      sp.scale.set(5.4, 1.25, 1);
      this.trailsGroup.add(sp);
    }

    // Draw glowing golden crossing arcs for every venue-to-venue handoff!
    let arcIndex = 0;
    for (const note of notes) {
      const hist = note.history || [];
      for (let i = 1; i < hist.length; i++) {
        const fromV = VENUE_COORDS[hist[i - 1].venue] || VENUE_COORDS['Main Street'];
        const toV = VENUE_COORDS[hist[i].venue] || VENUE_COORDS['El Segundo Brewing'];
        if (fromV === toV) continue;
        const start = new THREE.Vector3(fromV[0], fromV[1] + 2.5, fromV[2]);
        const end = new THREE.Vector3(toV[0], toV[1] + 2.5, toV[2]);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        mid.y += 5.5 + (arcIndex % 4) * 1.4;

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const pts = curve.getPoints(32);
        const color = note.denomination === 100 ? '#f4b942' : note.denomination === 10 ? '#2ec4b6' : '#f25c3b';
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 })
        );
        this.trailsGroup.add(line);

        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(note.denomination === 100 ? 0.42 : 0.28, 12, 12),
          new THREE.MeshBasicMaterial({ color })
        );
        this.trailsGroup.add(orb);
        this.trailRunners.push({ orb, curve, speed: 0.22 + (arcIndex % 3) * 0.08, phase: (arcIndex * 0.37) % 1 });
        arcIndex++;
      }
    }
  }

  setGalleryArtworks(items = []) {
    if (!this.scene) {
      this.currentArtworks = items;
      return;
    }
    const THREE = this.THREE;
    this.currentArtworks = items.slice(0, 8);
    this.monolithsGroup.clear();
    this.monolithMeshes = [];

    const count = Math.max(1, this.currentArtworks.length);
    const radius = 14.5;

    this.currentArtworks.forEach((art, idx) => {
      const angle = (idx / count) * Math.PI * 2 + Math.PI / 8;
      const group = new THREE.Group();

      // Draw crisp placard texture (instant fallback + upgrade when external image loads)
      const cvs = document.createElement('canvas');
      cvs.width = 512;
      cvs.height = 384;
      const ctx = cvs.getContext('2d');
      const paintFallback = () => {
        const grad = ctx.createLinearGradient(0, 0, 512, 384);
        const cols = art.colors || (art.source === 'tezos' ? ['#1d4ed8', '#06b6d4'] : art.source === 'tumblr' ? ['#7c3aed', '#f43f5e'] : ['#f25c3b', '#f4b942']);
        grad.addColorStop(0, cols[0] || '#0e9aa7');
        grad.addColorStop(1, cols[1] || '#f4b942');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 384);
        ctx.fillStyle = 'rgba(255,253,248,0.16)';
        ctx.beginPath();
        ctx.arc(380, 120, 120, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fffdf8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText((art.source || 'WELLSPRING').toUpperCase(), 28, 44);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText((art.title || 'Artwork').slice(0, 28), 28, 290);
        ctx.font = '18px sans-serif';
        ctx.fillStyle = 'rgba(255,253,248,0.88)';
        ctx.fillText((art.creatorHandle || art.artist || art.communityName || '').slice(0, 38), 28, 330);
      };
      paintFallback();

      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;

      if (art.imageUrl) {
        const candidates = [art.imageUrl, ...(Array.isArray(art.imageFallbacks) ? art.imageFallbacks : [])].filter(Boolean);
        let cIdx = 0;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.referrerPolicy = 'no-referrer';
        img.onload = () => {
          try {
            ctx.drawImage(img, 0, 0, 512, 320);
            ctx.fillStyle = 'rgba(16,42,36,0.92)';
            ctx.fillRect(0, 316, 512, 68);
            ctx.fillStyle = '#fffdf8';
            ctx.font = 'bold 21px sans-serif';
            ctx.fillText((art.title || 'Artwork').slice(0, 34), 18, 346);
            ctx.fillStyle = '#f4b942';
            ctx.font = '15px sans-serif';
            ctx.fillText(`${(art.source || 'PointCast').toUpperCase()} · ${(art.creatorHandle || art.artist || art.communityName || '').slice(0, 32)}`, 18, 370);
            tex.needsUpdate = true;
          } catch {}
        };
        img.onerror = () => {
          cIdx += 1;
          if (cIdx < candidates.length) {
            img.src = candidates[cIdx];
          }
        };
        img.src = candidates[0];
      }

      // Frame + glowing screen
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 3.45, 0.24),
        new THREE.MeshStandardMaterial({ color: '#102a24', roughness: 0.4, metalness: 0.35 })
      );
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 3.15),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      face.position.z = 0.14;
      face.userData = { artwork: art };
      frame.userData = { artwork: art };

      // Pedestal pillar
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.22, 2.2, 10),
        new THREE.MeshStandardMaterial({ color: '#f4b942', metalness: 0.4, roughness: 0.3 })
      );
      post.position.y = -2.6;

      group.add(frame, face, post);
      group.position.set(Math.cos(angle) * radius, 3.6, Math.sin(angle) * radius);
      group.lookAt(0, 3.4, 0);
      this.monolithsGroup.add(group);
      this.monolithMeshes.push(face, frame);
    });
  }

  _handleClick(e) {
    if (!this.renderer || !this.camera) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const artHits = this.raycaster.intersectObjects(this.monolithMeshes, false);
    if (artHits.length && artHits[0].object.userData?.artwork) {
      this.cb.onArtworkClick?.(artHits[0].object.userData.artwork);
      return;
    }

    const agentHits = this.raycaster.intersectObjects(this.agentsGroup.children, true);
    if (agentHits.length && agentHits[0].object.userData?.agent) {
      this.cb.onAgentClick?.(agentHits[0].object.userData.agent);
    }
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.resize();
    const tick = () => {
      if (!this.active) return;
      this.raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, this.clock.getDelta());
      const t = this.clock.elapsedTime;

      // Gentle WASD / arrow walk
      if (this.keysDown.size) {
        const speed = 14 * dt;
        const forward = new this.THREE.Vector3();
        this.camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        const right = new this.THREE.Vector3().crossVectors(forward, this.THREE.Object3D.DEFAULT_UP).normalize();
        const move = new this.THREE.Vector3();
        if (this.keysDown.has('w') || this.keysDown.has('arrowup')) move.add(forward);
        if (this.keysDown.has('s') || this.keysDown.has('arrowdown')) move.sub(forward);
        if (this.keysDown.has('d') || this.keysDown.has('arrowright')) move.add(right);
        if (this.keysDown.has('a') || this.keysDown.has('arrowleft')) move.sub(right);
        if (move.lengthSq() > 0) {
          move.normalize().multiplyScalar(speed);
          this.camera.position.add(move);
          this.controls.target.add(move);
        }
      }

      // Spin kinetic Astra structures
      for (const sp of this.spinners) {
        sp.rotation.y += dt * 0.45;
      }

      // Animate glowing hand-to-hand Paper Trail orbs arcing across El Segundo venues
      for (const tr of this.trailRunners) {
        const u = (t * tr.speed + tr.phase) % 1;
        tr.orb.position.copy(tr.curve.getPoint(u));
      }

      // Stroll 3D Noun agents gently around the pavilion
      for (const act of this.agentActors) {
        act.angle += act.speed * dt;
        act.group.position.x = Math.cos(act.angle) * act.radius;
        act.group.position.z = Math.sin(act.angle) * act.radius;
        act.group.position.y = 0.06 + Math.abs(Math.sin(t * 2.4 + act.bobPhase)) * 0.24;
      }

      // Subtle ocean wave shimmer
      if (this.oceanMesh) {
        this.oceanMesh.position.y = -0.62 + Math.sin(t * 0.9) * 0.14;
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  stop() {
    this.active = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }
}
