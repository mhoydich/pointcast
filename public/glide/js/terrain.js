import * as THREE from '../vendor/three.module.min.js';

export const ORIGIN_LAT = 33.9192;
export const ORIGIN_LON = -118.4165;
export const M_PER_DEG_LAT = 110920.0;
export const M_PER_DEG_LON = 111320.0 * Math.cos((ORIGIN_LAT * Math.PI) / 180);

export function latLonToWorld(lat, lon) {
  return {
    x: (lon - ORIGIN_LON) * M_PER_DEG_LON,
    z: -(lat - ORIGIN_LAT) * M_PER_DEG_LAT,
  };
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function createMaskTexture(img) {
  const tex = new THREE.Texture(img);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Pack Int16 decimeter elevation into a crisp RG8 DataTexture for WebGL1/WebGL2 compatibility
 * without requiring float texture linear filtering extensions on older phones!
 * Encodes range [-600m, +1200m] into 16 bits across R (high byte) and G (low byte).
 */
function createHeightDataTexture(int16Arr, width, height) {
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const m = int16Arr[i] * 0.1;
    const norm = Math.max(0, Math.min(1, (m + 600.0) / 1800.0));
    const v16 = Math.round(norm * 65535);
    const idx = i * 4;
    data[idx] = (v16 >> 8) & 0xff;
    data[idx + 1] = v16 & 0xff;
    data[idx + 2] = 0;
    data[idx + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.NearestFilter; // Exact RG16 decoding done manually with bilinear in shader
  tex.magFilter = THREE.NearestFilter;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

class HeightTier {
  constructor(meta, int16Arr, maskImg) {
    this.meta = meta;
    this.w = meta.width;
    this.h = meta.height;
    this.xMin = meta.xMin;
    this.xMax = meta.xMax;
    this.zMin = meta.zMin;
    this.zMax = meta.zMax;
    this.invW = 1.0 / (this.xMax - this.xMin);
    this.invH = 1.0 / (this.zMax - this.zMin);
    this.data = int16Arr;
    this.maskImg = maskImg;
    this.maskTex = createMaskTexture(maskImg);
    this.heightTex = createHeightDataTexture(int16Arr, this.w, this.h);
  }

  contains(x, z, pad = 0) {
    return (
      x >= this.xMin + pad &&
      x <= this.xMax - pad &&
      z >= this.zMin + pad &&
      z <= this.zMax - pad
    );
  }

  sample(x, z) {
    const u = Math.max(0, Math.min(1, (x - this.xMin) * this.invW));
    // Row 0 is latMax (North, zMin), Row h-1 is latMin (South, zMax)
    const v = Math.max(0, Math.min(1, (z - this.zMin) * this.invH));
    const fx = u * (this.w - 1);
    const fy = v * (this.h - 1);
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const x1 = Math.min(this.w - 1, x0 + 1);
    const y1 = Math.min(this.h - 1, y0 + 1);
    const tx = fx - x0;
    const ty = fy - y0;
    const d = this.data;
    const w = this.w;
    const h00 = d[y0 * w + x0] * 0.1;
    const h10 = d[y0 * w + x1] * 0.1;
    const h01 = d[y1 * w + x0] * 0.1;
    const h11 = d[y1 * w + x1] * 0.1;
    const hx0 = h00 + (h10 - h00) * tx;
    const hx1 = h01 + (h11 - h01) * tx;
    const raw = hx0 + (hx1 - hx0) * ty;
    // Keep the wet sand & dry beach apron (<= 4.5m) at a gentle 1:1 natural beach slope so it flows smoothly
    // into the surf with zero cliff lip, then stretch bluffs, dunes, and Palos Verdes ~1.55x above 4.5m!
    if (raw > 4.5) {
      return raw + (raw - 4.5) * 0.56;
    }
    return raw;
  }
}

export async function loadTerrainData(basePath = '.') {
  const metaResp = await fetch(`${basePath}/data/meta.json`);
  if (!metaResp.ok) throw new Error('Failed to load terrain metadata');
  const meta = await metaResp.json();

  const tierNames = ['near', 'far', 'catalina'];
  const loaded = await Promise.all(
    tierNames.map(async (name) => {
      const cfg = meta.tiers[name];
      const [buf, maskImg] = await Promise.all([
        fetch(`${basePath}/${cfg.elevFile}`).then((r) => r.arrayBuffer()),
        loadImage(`${basePath}/${cfg.maskFile}`),
      ]);
      return [name, new HeightTier(cfg, new Int16Array(buf), maskImg)];
    })
  );

  const tiers = Object.fromEntries(loaded);

  function getElevation(x, z) {
    const near = tiers.near;
    const far = tiers.far;
    const cat = tiers.catalina;

    if (near.contains(x, z)) {
      const hNear = near.sample(x, z);
      // Smoothly feather outer 450m edge into far tier for zero visible seam
      const edgeDist = Math.min(
        x - near.xMin,
        near.xMax - x,
        z - near.zMin,
        near.zMax - z
      );
      if (edgeDist < 450.0) {
        const t = Math.max(0, Math.min(1, edgeDist / 450.0));
        const s = t * t * (3 - 2 * t);
        return hNear * s + far.sample(x, z) * (1 - s);
      }
      return hNear;
    }
    if (cat.contains(x, z)) {
      return cat.sample(x, z);
    }
    if (far.contains(x, z)) {
      return far.sample(x, z);
    }
    return -80.0;
  }

  function getNormal(x, z, step = 28.0) {
    const hL = getElevation(x - step, z);
    const hR = getElevation(x + step, z);
    const hD = getElevation(x, z - step);
    const hU = getElevation(x, z + step);
    const nx = hL - hR;
    const ny = 2.0 * step;
    const nz = hD - hU;
    const len = Math.hypot(nx, ny, nz) || 1.0;
    return { x: nx / len, y: ny / len, z: nz / len };
  }

  function findShoreX(z, tideM = 0.85) {
    // Walk eastward from open water toward shore in 20m increments
    let prevX = -4200;
    let prevH = getElevation(prevX, z);
    for (let x = -4180; x <= 2600; x += 20) {
      const h = getElevation(x, z);
      if (h >= tideM && prevH < tideM) {
        const frac = (tideM - prevH) / Math.max(0.001, h - prevH);
        return prevX + frac * (x - prevX);
      }
      prevX = x;
      prevH = h;
    }
    return -1300;
  }

  return {
    meta,
    tiers,
    getElevation,
    getNormal,
    findShoreX,
  };
}

// ============================================================================
// GLSL SHARED NOISE & GOUACHE ATMOSPHERE HELPERS
// ============================================================================
const GLSL_NOISE = /* glsl */ `
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm2(vec2 p) {
  float v = 0.0;
  v += 0.62 * vnoise(p);
  v += 0.38 * vnoise(p * 2.07 + vec2(13.1, 7.7));
  return v;
}

float fbm3(vec2 p) {
  float v = 0.0;
  v += 0.54 * vnoise(p);
  v += 0.30 * vnoise(p * 2.05 + vec2(11.3, 4.9));
  v += 0.16 * vnoise(p * 4.13 + vec2(3.7, 19.2));
  return v;
}

// Height-stratified California marine mist + sun-aligned Mie golden glow
vec3 applyCoastalMist(
  vec3 col,
  vec3 worldPos,
  vec3 camPos,
  vec3 sunDir,
  vec3 fogColor,
  vec3 sunGlowColor,
  float fogDensity,
  float sunVis
) {
  vec3 toPt = worldPos - camPos;
  float dist = length(toPt);
  vec3 viewDir = toPt / max(dist, 0.001);

  // Marine layer clings softly below ~160m and deepens gently with distance
  float avgY = 0.5 * (worldPos.y + camPos.y);
  float marineBand = exp(-max(avgY, 0.0) / 210.0);
  float effDensity = fogDensity * (0.48 + 0.85 * marineBand);
  float fogAmt = 1.0 - exp(-dist * effDensity * 0.000085);
  fogAmt = clamp(fogAmt, 0.0, 0.96);

  // Subtle warm sun-scatter wash into the haze toward the sun
  float sunDot = max(dot(viewDir, sunDir), 0.0);
  float mie = pow(sunDot, 4.0) * 0.55 + pow(sunDot, 16.0) * 0.45;
  vec3 hazeCol = mix(fogColor, sunGlowColor, mie * 0.62 * sunVis);

  // Gentle vertical tinting of distant silhouettes into dusty violet-rose/blue mist
  return mix(col, hazeCol, fogAmt);
}
`;

// ============================================================================
// BUILD TERRAIN MESH GEOMETRY (SEAMLESS NEAR + FAR WITH CUTOUT + CATALINA)
// ============================================================================
function buildTierGeometry(terrain, tierName, segX, segZ, options = {}) {
  const tier = terrain.tiers[tierName];
  const {
    cutoutTier = null,
    reliefBoost = 1.0,
    reliefStartDist = 7500.0,
    useBlendedElevation = false,
  } = options;

  const cols = segX + 1;
  const rows = segZ + 1;
  const positions = new Float32Array(cols * rows * 3);
  const normals = new Float32Array(cols * rows * 3);
  const uvs = new Float32Array(cols * rows * 2);

  for (let iz = 0; iz < rows; iz++) {
    const v = iz / segZ; // 0 = North (zMin), 1 = South (zMax)
    const z = tier.zMin + v * (tier.zMax - tier.zMin);
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / segX; // 0 = West (xMin), 1 = East (xMax)
      const x = tier.xMin + u * (tier.xMax - tier.xMin);

      let y = useBlendedElevation ? terrain.getElevation(x, z) : tier.sample(x, z);
      if (reliefBoost !== 1.0 && y > 0.5) {
        const dist = Math.hypot(x, z);
        const factor = Math.max(0, Math.min(1, (dist - reliefStartDist) / 6000.0));
        y *= 1.0 + (reliefBoost - 1.0) * factor;
      }

      const idx = iz * cols + ix;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      // Mask texture has flipY=true by default in Three.js, so v=0 (top of image, North) maps to uv.y = 1!
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = 1.0 - v;
    }
  }

  // Compute smooth analytical terrain normals from heightfield
  const stepX = (tier.xMax - tier.xMin) / segX;
  const stepZ = (tier.zMax - tier.zMin) / segZ;
  for (let iz = 0; iz < rows; iz++) {
    const iz0 = Math.max(0, iz - 1);
    const iz1 = Math.min(rows - 1, iz + 1);
    const dz = (iz1 - iz0) * stepZ;
    for (let ix = 0; ix < cols; ix++) {
      const ix0 = Math.max(0, ix - 1);
      const ix1 = Math.min(cols - 1, ix + 1);
      const dx = (ix1 - ix0) * stepX;

      const hL = positions[(iz * cols + ix0) * 3 + 1];
      const hR = positions[(iz * cols + ix1) * 3 + 1];
      const hN = positions[(iz0 * cols + ix) * 3 + 1];
      const hS = positions[(iz1 * cols + ix) * 3 + 1];

      const nx = -(hR - hL) / Math.max(1.0, dx);
      const ny = 1.0;
      const nz = -(hS - hN) / Math.max(1.0, dz);
      const len = Math.hypot(nx, ny, nz) || 1.0;

      const idx = iz * cols + ix;
      normals[idx * 3] = nx / len;
      normals[idx * 3 + 1] = ny / len;
      normals[idx * 3 + 2] = nz / len;
    }
  }

  const indices = [];
  // Keep a small 180m overlap margin so there is never a pinhole gap between near & far
  const pad = 260.0;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;

      if (cutoutTier) {
        const cx = 0.25 * (positions[a * 3] + positions[b * 3] + positions[c * 3] + positions[d * 3]);
        const cz = 0.25 * (positions[a * 3 + 2] + positions[b * 3 + 2] + positions[c * 3 + 2] + positions[d * 3 + 2]);
        if (cutoutTier.contains(cx, cz, pad)) {
          continue;
        }
      }
      // Skip purely deep underwater far-offshore triangles on far/catalina tiers (ocean plane draws them!)
      const maxH = Math.max(
        positions[a * 3 + 1],
        positions[b * 3 + 1],
        positions[c * 3 + 1],
        positions[d * 3 + 1]
      );
      if (maxH < -14.0) continue;

      // Counter-clockwise winding viewed from +Y (since +X right, +Z south/down)
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// ============================================================================
// CREATE PAINTED GOUACHE TERRAIN MATERIAL
// ============================================================================
function createTerrainMaterial(maskTex, sharedUniforms, isLite, isCatalina = false) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms,
      uMaskTex: { value: maskTex },
      uIsCatalina: { value: isCatalina ? 1.0 : 0.0 },
      uLite: { value: isLite ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        // Use true world normal (terrain has identity transform)
        vNormal = normalize(normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uMaskTex;
      uniform float uIsCatalina;
      uniform float uLite;
      uniform float uTime;
      uniform float uTideM;
      uniform vec3 uSunDir;
      uniform vec3 uSunLightColor;
      uniform float uSunIntensity;
      uniform vec3 uAmbientSky;
      uniform vec3 uAmbientGround;
      uniform vec3 uFogColor;
      uniform vec3 uSunGlowColor;
      uniform float uFogDensity;
      uniform float uSunVis;
      uniform float uCityLights;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vUv;

      ${GLSL_NOISE}

      void main() {
        vec3 n = normalize(vNormal);
        float elev = vWorldPos.y;
        float aboveTide = elev - uTideM;
        vec3 mask = texture2D(uMaskTex, vUv).rgb;
        float urban = mask.r;
        float veg = mask.g;
        float lights = mask.b;

        // Painterly anisotropic gouache grain (contour-aligned brushstrokes + warm paper grain)
        vec2 pBrush = vec2(vWorldPos.x * 0.0042, vWorldPos.z * 0.0042);
        float stroke = uLite > 0.5
          ? fbm2(pBrush * vec2(1.0, 1.8) + vec2(elev * 0.025, 0.0))
          : fbm3(pBrush * vec2(1.0, 1.8) + vec2(elev * 0.025, 0.0));
        float fineDab = vnoise(vWorldPos.xz * 0.028);
        float paper = vnoise(gl_FragCoord.xy * 0.35) * 0.045 - 0.022;

        float slope = 1.0 - clamp(n.y, 0.0, 1.0);

        // California coastal gouache pigments (warm, saturated even at high noon; pale, wide damp wet-sand band)
        vec3 wetSand    = vec3(0.67, 0.60, 0.50);
        vec3 drySand    = vec3(0.79, 0.71, 0.58);
        vec3 bluffOchre = vec3(0.70, 0.58, 0.44);
        vec3 duneSage   = vec3(0.50, 0.56, 0.44);
        vec3 eucOlive   = vec3(0.34, 0.44, 0.33);
        vec3 chaparral  = vec3(0.59, 0.54, 0.39);
        vec3 hillRock   = vec3(0.49, 0.44, 0.39);

        // Start with wide, soft pale wet-sand -> dry sand -> bluff ochre -> hillside scrub progression
        float sandMask = smoothstep(7.2, 0.9, aboveTide) * (1.0 - smoothstep(0.08, 0.25, urban));
        float wetMask = smoothstep(4.2, -0.4, aboveTide);
        vec3 beachCol = mix(drySand, wetSand, wetMask);

        // Natural coastal hillside & bluff pigment
        vec3 natBase = mix(bluffOchre, chaparral, smoothstep(0.2, 0.85, stroke));
        vec3 greenMix = mix(duneSage, eucOlive, smoothstep(0.25, 0.85, fineDab * 0.6 + stroke * 0.4));
        natBase = mix(natBase, greenMix, clamp(veg * 1.15, 0.0, 0.92));
        // Exposed steep sandstone bluff & Palos Verdes cliff faces
        natBase = mix(natBase, mix(bluffOchre, hillRock, stroke), smoothstep(0.06, 0.24, slope) * 0.75);

        vec3 baseCol = mix(natBase, beachCol, sandMask);

        // Soft painted town marks (terracotta, cream stucco, slate roofs, garden trees — NOT models, NO square grid)
        if (urban > 0.10 && urban < 0.84) {
          float townW = smoothstep(0.10, 0.28, urban);
          vec2 warp = vec2(fbm2(vWorldPos.xz * 0.006), fbm2(vWorldPos.xz * 0.006 + vec2(9.2, 4.1))) * 35.0;
          float rPatch = vnoise((vWorldPos.xz + warp) * 0.017);
          float rPatch2 = vnoise((vWorldPos.xz - warp * 0.7) * 0.031 + vec2(17.4, 8.2));
          vec3 roofWarm = mix(vec3(0.75, 0.61, 0.50), vec3(0.81, 0.76, 0.67), rPatch);
          vec3 roofCool = mix(vec3(0.54, 0.58, 0.60), vec3(0.70, 0.56, 0.46), rPatch2);
          vec3 roofCol = mix(roofWarm, roofCool, smoothstep(0.32, 0.72, fineDab));
          vec3 townBlock = mix(roofCol, eucOlive * 1.12, clamp(veg * 0.64, 0.0, 0.58));
          baseCol = mix(baseCol, townBlock, townW * 0.80);
        }

        // LAX flat airfield plateau (unmistakably recognizable flat concrete terrace + 4 parallel runways)
        if (urban >= 0.84) {
          float laxW = smoothstep(0.84, 0.89, urban);
          float rwyEdge = smoothstep(0.895, 0.945, urban);
          float rwyCenter = smoothstep(0.952, 0.992, urban);
          vec3 tarmac = mix(vec3(0.75, 0.72, 0.66), vec3(0.70, 0.67, 0.61), stroke * 0.65);
          vec3 rwyAsphalt = vec3(0.54, 0.53, 0.51);
          vec3 rwyStripe = vec3(0.91, 0.89, 0.84);
          vec3 laxCol = mix(tarmac, rwyAsphalt, rwyEdge * 0.88);
          laxCol = mix(laxCol, rwyStripe, rwyCenter * 0.85);
          baseCol = mix(baseCol, laxCol, laxW);
        }

        // Catalina extra warm chaparral/sandstone contrast
        if (uIsCatalina > 0.5) {
          baseCol = mix(vec3(0.58, 0.52, 0.43), vec3(0.36, 0.43, 0.35), veg * 0.85);
          baseCol *= (0.90 + 0.18 * stroke);
        }

        // Soft gouache wrap lighting (warm sunlight + dusty cool-violet/blue coastal shadows)
        float ndl = dot(n, uSunDir);
        float wrapDiff = clamp((ndl + 0.34) / 1.34, 0.0, 1.0);
        float softStep = mix(wrapDiff, smoothstep(0.05, 0.95, wrapDiff), 0.35);

        float hemi = 0.5 + 0.5 * n.y;
        vec3 ambient = mix(uAmbientGround, uAmbientSky, hemi) * 0.78;
        vec3 direct = uSunLightColor * (softStep * uSunIntensity);
        vec3 lit = baseCol * (ambient + direct);

        // Wide, pale shining wet-sand glaze where receding waves leave a thin mirror of sky & sunset light
        float wetGlaze = sandMask * smoothstep(3.8, -0.1, aboveTide) * smoothstep(-0.75, 0.05, aboveTide);
        if (wetGlaze > 0.01) {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float wetFresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.3);
          vec3 reflDir = reflect(-viewDir, n);
          float wetSun = pow(max(dot(reflDir, uSunDir), 0.0), 14.0) * uSunVis;
          vec3 skyMirror = mix(uAmbientSky * 0.98, uSunGlowColor * 1.05, 0.36 * uSunVis + wetSun * 0.62);
          lit = mix(lit, skyMirror, wetGlaze * (0.26 + 0.46 * wetFresnel));
          lit += uSunGlowColor * wetSun * wetGlaze * 0.36;
        }

        // Subtle warm rim glow on west-facing bluff edges at golden hour
        float rim = pow(1.0 - max(n.y, 0.0), 1.8) * max(ndl, 0.0) * uSunVis;
        lit += uSunGlowColor * rim * 0.09;

        // Apply subtle paper pigment modulation + soft gouache highlight shoulder (prevents noon whiteout!)
        lit *= (0.965 + 0.07 * stroke + paper);
        lit = lit / (1.0 + max(lit - vec3(0.82), vec3(0.0)) * 0.95);

        // Night & twilight street lights: delicate sparkling coastal street grid + fine amber pinpoints (not blurry stripes!)
        if (uCityLights > 0.005 && lights > 0.06) {
          // Crisp residential street grid (130m spacing) + boulevard lamps (420m spacing)
          vec2 sg = abs(fract(vWorldPos.xz / 130.0) - 0.5);
          float roadLine = smoothstep(0.11, 0.02, min(sg.x, sg.y));
          // Fine individual streetlight & porch-window pinpoints (~26m dots)
          vec2 dotCell = floor(vWorldPos.xz / 26.0);
          vec2 dotF = fract(vWorldPos.xz / 26.0) - 0.5;
          float dotRand = hash21(dotCell);
          float dotSpark = smoothstep(0.28, 0.04, length(dotF)) * step(0.42, dotRand);
          float twinkle = 0.82 + 0.18 * sin(uTime * 2.1 + dotRand * 40.0);

          vec3 sodium = vec3(1.00, 0.76, 0.42);
          vec3 ivory  = vec3(1.00, 0.92, 0.76);
          vec3 lightTint = mix(sodium, ivory, smoothstep(0.55, 0.92, dotRand));
          if (urban >= 0.86) {
            lightTint = mix(vec3(0.94, 0.95, 0.86), vec3(1.0, 0.82, 0.54), 0.30);
          }

          // Distant hills blend into soft shimmering dust of lights; closer streets resolve into crisp beads
          float dist = length(vWorldPos - cameraPosition);
          float nearCrisp = 1.0 - smoothstep(1800.0, 7500.0, dist);
          float farDust = 0.22 + 0.45 * vnoise(vWorldPos.xz * 0.018);
          float pattern = mix(farDust * lights, (roadLine * 0.48 + dotSpark * 1.15 + 0.10) * lights, nearCrisp);
          // LAX runways stay crisp and legible
          if (urban >= 0.90) {
            pattern = max(pattern, lights * (0.45 + 0.85 * dotSpark));
          }
          lit += lightTint * pattern * uCityLights * twinkle * 1.15;
        }

        // Gentle underwater tint starting smoothly below -0.4m (zero dark step at water's edge)
        if (aboveTide < -0.4) {
          float sub = clamp((-aboveTide - 0.4) / 8.5, 0.0, 1.0);
          lit = mix(lit, vec3(0.24, 0.48, 0.52) * (ambient + 0.45 * uSunLightColor * uSunIntensity), sub);
        }

        vec3 finalCol = applyCoastalMist(
          lit,
          vWorldPos,
          cameraPosition,
          uSunDir,
          uFogColor,
          uSunGlowColor,
          uFogDensity,
          uSunVis
        );

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `,
  });
}

// ============================================================================
// SOFT PAINTERLY TREE & ROOF DAB INSTANCED MARKS (1 DRAW CALL, ZERO MODELS)
// ============================================================================
function createPaintedDabLayer(terrain, sharedUniforms, isLite) {
  // Create a soft watercolor/gouache brush dab canvas texture
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  // Organic brush dab shape
  const grad = ctx.createRadialGradient(32, 34, 4, 32, 34, 27);
  grad.addColorStop(0, 'rgba(255,255,255,0.92)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.72)');
  grad.addColorStop(0.85, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(32, 35, 28, 21, -0.08, 0, Math.PI * 2);
  ctx.fill();

  const dabTex = new THREE.CanvasTexture(canvas);
  dabTex.minFilter = THREE.LinearFilter;

  // Read near mask pixels to scatter soft eucalyptus/cypress & cottage-roof brush dabs naturally
  const near = terrain.tiers.near;
  const mCanvas = document.createElement('canvas');
  mCanvas.width = near.w;
  mCanvas.height = near.h;
  const mCtx = mCanvas.getContext('2d');
  mCtx.drawImage(near.maskImg, 0, 0);
  const maskPixels = mCtx.getImageData(0, 0, near.w, near.h).data;

  const targetCount = isLite ? 320 : 760;
  const entries = [];
  // Deterministic pseudo-random generator
  let seed = 133791;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let attempts = 0;
  while (entries.length < targetCount && attempts < targetCount * 16) {
    attempts++;
    // Focus dabs around El Segundo bluff, town hills, dunes & Manhattan Beach
    const x = -2800 + rand() * 5800;
    const z = -3400 + rand() * 8200;
    if (!near.contains(x, z, 200)) continue;
    const y = terrain.getElevation(x, z);
    if (y < 7.5 || y > 95.0) continue;

    const u = (x - near.xMin) * near.invW;
    const v = (z - near.zMin) * near.invH;
    const px = Math.max(0, Math.min(near.w - 1, Math.floor(u * near.w)));
    const py = Math.max(0, Math.min(near.h - 1, Math.floor(v * near.h)));
    const idx = (py * near.w + px) * 4;
    const r = maskPixels[idx] / 255;     // urban / LAX
    const g = maskPixels[idx + 1] / 255; // veg

    // Keep LAX airfield clean and flat!
    if (r > 0.80) continue;

    const isTree = g > 0.30 && (r < 0.18 || rand() < 0.62);
    const isRoof = !isTree && r > 0.16 && r < 0.78;
    if (!isTree && !isRoof) continue;

    let col;
    let sx, sy;
    if (isTree) {
      // Soft dusty eucalyptus, coastal sage & sunlit olive watercolor washes
      const t = rand();
      col = new THREE.Color().setRGB(
        0.46 + t * 0.14,
        0.54 + t * 0.12,
        0.44 + t * 0.08,
        THREE.LinearSRGBColorSpace
      );
      sx = 24 + rand() * 28;
      sy = 9 + rand() * 9;
    } else {
      // Soft gouache coastal roof & stucco marks (warm bleached terracotta, cream, sea-slate)
      const pick = rand();
      if (pick < 0.38) col = new THREE.Color().setRGB(0.80, 0.67, 0.56, THREE.LinearSRGBColorSpace);
      else if (pick < 0.72) col = new THREE.Color().setRGB(0.87, 0.82, 0.74, THREE.LinearSRGBColorSpace);
      else col = new THREE.Color().setRGB(0.66, 0.68, 0.70, THREE.LinearSRGBColorSpace);
      sx = 20 + rand() * 20;
      sy = 6 + rand() * 5;
    }

    entries.push({ x, y: y + sy * 0.24, z, sx, sy, rot: rand() * Math.PI, col });
  }

  // Two crossed vertical soft brush cards baked into one tiny geometry = 1 draw call!
  const p1 = new THREE.PlaneGeometry(1, 1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.5);
  const geo = mergeSimpleGeos([p1, p2]);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms,
      uDabTex: { value: dabTex },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vCol;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vCol = instanceColor;
        #else
          vCol = vec3(0.54, 0.58, 0.48);
        #endif
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision mediump float;
      uniform sampler2D uDabTex;
      uniform vec3 uSunDir;
      uniform vec3 uSunLightColor;
      uniform float uSunIntensity;
      uniform vec3 uAmbientSky;
      uniform vec3 uAmbientGround;
      uniform vec3 uFogColor;
      uniform vec3 uSunGlowColor;
      uniform float uFogDensity;
      uniform float uSunVis;
      varying vec2 vUv;
      varying vec3 vCol;
      varying vec3 vWorldPos;

      ${GLSL_NOISE}

      void main() {
        float a = texture2D(uDabTex, vUv).a;
        if (a < 0.08) discard;
        // Fade gently when far away so distant terrain stays seamless
        float dist = length(vWorldPos - cameraPosition);
        float distFade = 1.0 - smoothstep(1800.0, 4200.0, dist);
        if (distFade < 0.02) discard;

        float topLight = mix(0.84, 1.08, vUv.y);
        vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.70);
        vec3 sun = uSunLightColor * (max(uSunDir.y + 0.30, 0.0) * uSunIntensity * 0.85);
        vec3 lit = vCol * topLight * (ambient + sun);

        vec3 finalCol = applyCoastalMist(
          lit, vWorldPos, cameraPosition, uSunDir, uFogColor, uSunGlowColor, uFogDensity, uSunVis
        );
        gl_FragColor = vec4(finalCol, a * 0.44 * distFade);
      }
    `,
  });

  const inst = new THREE.InstancedMesh(geo, mat, entries.length);
  const dummy = new THREE.Object3D();
  entries.forEach((e, i) => {
    dummy.position.set(e.x, e.y, e.z);
    dummy.rotation.set(0, e.rot, 0);
    dummy.scale.set(e.sx, e.sy, e.sx);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
    inst.setColorAt(i, e.col);
  });
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  inst.frustumCulled = false;
  return inst;
}

function mergeSimpleGeos(geos) {
  let totalVerts = 0;
  let totalIdx = 0;
  for (const g of geos) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index.count;
  }
  const pos = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  const idx = new Uint16Array(totalIdx);
  let vOff = 0;
  let iOff = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, vOff * 3);
    uv.set(g.attributes.uv.array, vOff * 2);
    const gi = g.index.array;
    for (let k = 0; k < gi.length; k++) idx[iOff + k] = gi[k] + vOff;
    vOff += g.attributes.position.count;
    iOff += gi.length;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

// ============================================================================
// BATHYMETRIC GOUACHE OCEAN SHADER (1 DRAW CALL!)
// ============================================================================
function createOceanMesh(terrain, sharedUniforms, isLite) {
  const seg = isLite ? 64 : 112;
  // Huge coastal ocean sheet reaching beyond Catalina & horizon
  const geo = new THREE.PlaneGeometry(180000, 180000, seg, seg);
  geo.rotateX(-Math.PI / 2);

  const near = terrain.tiers.near;
  const far = terrain.tiers.far;

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms,
      uNearHeightTex: { value: near.heightTex },
      uFarHeightTex: { value: far.heightTex },
      uNearBounds: { value: new THREE.Vector4(near.xMin, near.xMax, near.zMin, near.zMax) },
      uFarBounds: { value: new THREE.Vector4(far.xMin, far.xMax, far.zMin, far.zMax) },
      uNearSize: { value: new THREE.Vector2(near.w, near.h) },
      uFarSize: { value: new THREE.Vector2(far.w, far.h) },
      uLite: { value: isLite ? 1.0 : 0.0 },
    },
    transparent: true,
    depthWrite: true,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uTideM;
      varying vec3 vWorldPos;
      void main() {
        vec3 p = position;
        // Gentle Pacific groundswell moving ENE toward El Segundo shore
        float swell1 = sin(p.x * 0.011 + p.z * 0.004 - uTime * 0.75) * 0.34;
        float swell2 = sin(p.x * 0.023 - p.z * 0.012 - uTime * 1.05) * 0.16;
        p.y = uTideM + swell1 + swell2;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uNearHeightTex;
      uniform sampler2D uFarHeightTex;
      uniform vec4 uNearBounds;
      uniform vec4 uFarBounds;
      uniform vec2 uNearSize;
      uniform vec2 uFarSize;
      uniform float uLite;
      uniform float uTime;
      uniform float uTideM;
      uniform vec3 uSunDir;
      uniform vec3 uMoonDir;
      uniform float uMoonVis;
      uniform vec3 uSunLightColor;
      uniform float uSunIntensity;
      uniform vec3 uWaterDeep;
      uniform vec3 uWaterShallow;
      uniform vec3 uFogColor;
      uniform vec3 uSunGlowColor;
      uniform float uFogDensity;
      uniform float uSunVis;
      uniform vec3 uHorizonColor;

      varying vec3 vWorldPos;

      ${GLSL_NOISE}

      float decodeRG16(vec4 c) {
        float v16 = (c.r * 255.0) * 256.0 + (c.g * 255.0);
        return (v16 / 65535.0) * 1800.0 - 600.0;
      }

      float sampleBilinearHeight(sampler2D tex, vec2 uv, vec2 size) {
        vec2 p = clamp(uv, 0.0, 1.0) * (size - 1.0);
        vec2 f = fract(p);
        vec2 base = (floor(p) + 0.5) / size;
        vec2 stepUv = 1.0 / size;
        float h00 = decodeRG16(texture2D(tex, base));
        float h10 = decodeRG16(texture2D(tex, base + vec2(stepUv.x, 0.0)));
        float h01 = decodeRG16(texture2D(tex, base + vec2(0.0, stepUv.y)));
        float h11 = decodeRG16(texture2D(tex, base + stepUv));
        return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
      }

      float sampleSeafloor(vec2 xz) {
        vec2 uvNear = vec2(
          (xz.x - uNearBounds.x) / (uNearBounds.y - uNearBounds.x),
          (xz.y - uNearBounds.z) / (uNearBounds.w - uNearBounds.z)
        );
        if (uvNear.x > 0.01 && uvNear.x < 0.99 && uvNear.y > 0.01 && uvNear.y < 0.99) {
          return sampleBilinearHeight(uNearHeightTex, uvNear, uNearSize);
        }
        vec2 uvFar = vec2(
          (xz.x - uFarBounds.x) / (uFarBounds.y - uFarBounds.x),
          (xz.y - uFarBounds.z) / (uFarBounds.w - uFarBounds.z)
        );
        if (uvFar.x > 0.01 && uvFar.x < 0.99 && uvFar.y > 0.01 && uvFar.y < 0.99) {
          return sampleBilinearHeight(uFarHeightTex, uvFar, uFarSize);
        }
        return -120.0;
      }

      float sampleSmoothSeafloor(vec2 xz) {
        // 5-tap smooth coastal kernel eliminates any straight grid corners along the water's edge
        float r = 24.0;
        float c = sampleSeafloor(xz);
        float n1 = sampleSeafloor(xz + vec2(r, 0.0));
        float n2 = sampleSeafloor(xz - vec2(r, 0.0));
        float n3 = sampleSeafloor(xz + vec2(0.0, r));
        float n4 = sampleSeafloor(xz - vec2(0.0, r));
        return c * 0.36 + (n1 + n2 + n3 + n4) * 0.16;
      }

      void main() {
        float seafloor = sampleSmoothSeafloor(vWorldPos.xz);
        float depth = uTideM - seafloor;

        // Gentle sweeping swash wave pulsing slowly up and down the wet sand
        float swashPulse = sin(uTime * 0.85 + vWorldPos.z * 0.0055 + vnoise(vWorldPos.xz * 0.007) * 2.4) * 0.22;
        float effDepth = depth + swashPulse;

        // Soft curved watercolor feathering right onto the shining wet sand (zero hard corners or cliff edge)
        if (effDepth < -0.55) discard;
        float shoreAlpha = smoothstep(-0.48, 0.32, effDepth);

        vec3 toCam = cameraPosition - vWorldPos;
        float dist = length(toCam);
        vec3 viewDir = toCam / max(dist, 0.001);

        // Painterly horizontal wavelet brush texture
        vec2 wUv1 = vec2(vWorldPos.x * 0.013 - uTime * 0.16, vWorldPos.z * 0.0055 + uTime * 0.03);
        vec2 wUv2 = vec2(vWorldPos.x * 0.031 - uTime * 0.28, vWorldPos.z * 0.016 - uTime * 0.05);
        float wave1 = uLite > 0.5 ? vnoise(wUv1) : fbm2(wUv1);
        float wave2 = vnoise(wUv2);
        float ripple = (wave1 - 0.5) * 0.65 + (wave2 - 0.5) * 0.35;

        // Shallow turquoise/jade over real NOAA sandy shelf -> deep Pacific indigo over Santa Monica Bay
        float shallowMask = exp(-max(effDepth, 0.0) / 14.5);
        float midShelf = exp(-max(effDepth, 0.0) / 42.0);
        vec3 waterCol = mix(uWaterDeep, uWaterShallow, shallowMask * 0.85 + midShelf * 0.22);

        // Subtle painted gouache brush streaks across swells
        waterCol *= (0.91 + 0.18 * wave1);

        // Fresnel sky wash (matte-satin gouache reflection, never chrome)
        vec3 wn = normalize(vec3(ripple * 0.14, 1.0, (wave2 - 0.5) * 0.12));
        float fresnel = pow(1.0 - max(dot(wn, viewDir), 0.0), 3.4);
        waterCol = mix(waterCol, uHorizonColor * 0.92, fresnel * 0.52);

        // Broken painterly glitter path of the Sun (and Moon at night!)
        vec3 reflDir = reflect(-viewDir, wn);
        float sunSpec = pow(max(dot(reflDir, uSunDir), 0.0), 26.0);
        float sunBroad = pow(max(dot(reflDir, uSunDir), 0.0), 6.0);
        float sparkleMask = smoothstep(0.32, 0.78, wave2 * 0.65 + wave1 * 0.35);
        vec3 sunPath = uSunGlowColor * (sunSpec * 0.92 * sparkleMask + sunBroad * 0.24) * uSunVis;
        waterCol += sunPath;

        if (uMoonVis > 0.05) {
          float moonSpec = pow(max(dot(reflDir, uMoonDir), 0.0), 22.0);
          vec3 moonPath = vec3(0.76, 0.84, 0.96) * moonSpec * 0.45 * sparkleMask * uMoonVis;
          waterCol += moonPath;
        }

        // 3 to 4 crisp rolling white lines of California surf marching in one behind the other,
        // breaking organically along the curved sandbar and thinning out onto the shining wet sand!
        if (effDepth > -0.45 && effDepth < 11.5) {
          float alongBreak = vnoise(vec2(vWorldPos.z * 0.0058, vWorldPos.x * 0.0058 + uTime * 0.05));
          float fineLace = vnoise(vec2(vWorldPos.z * 0.028, vWorldPos.x * 0.028 + uTime * 0.14));
          // Non-linear depth spacing creates 3-4 distinct parallel rollers getting tighter toward the beach
          float surfCoord = sqrt(max(effDepth + 0.25, 0.0)) * 9.2 + uTime * 1.25 + alongBreak * 2.2;
          float s = fract(surfCoord / 6.2831853);
          // Crisp frothy breaking lip + delicate lacy wake trailing behind each roller
          float leadingEdge = smoothstep(0.0, 0.09, s) * smoothstep(0.32, 0.09, s);
          float lacyTrail = smoothstep(0.09, 0.22, s) * smoothstep(0.58, 0.22, s) * (0.28 + 0.72 * fineLace) * 0.34;
          float waveTrain = leadingEdge + lacyTrail;

          // Smooth envelope across 4 surf bands (0.25m .. 9.5m) with zero cutoff jump
          float innerMidEnv = smoothstep(0.15, 0.95, effDepth) * smoothstep(8.2, 2.2, effDepth);
          float outerBar = smoothstep(4.5, 6.4, effDepth) * smoothstep(10.8, 7.6, effDepth) * smoothstep(0.36, 0.76, alongBreak);
          float rollers = waveTrain * (innerMidEnv * (0.65 + 0.35 * alongBreak) + outerBar * 0.52);

          // Thinning translucent swash foam lip sliding onto the shining wet sand
          float swashEdge = smoothstep(0.85, 0.04, effDepth) * smoothstep(-0.42, 0.02, effDepth);
          float swashFoam = swashEdge * (0.62 + 0.38 * fineLace);

          float foamAmt = clamp(rollers * 0.94 + swashFoam * 0.84, 0.0, 0.95);
          vec3 foamCol = mix(vec3(0.97, 0.95, 0.91), uSunGlowColor, 0.24 * uSunVis);
          foamCol *= clamp(0.36 + uSunIntensity * 0.92, 0.36, 1.02);
          waterCol = mix(waterCol, foamCol, foamAmt);

          // Only thin water alpha right at the shallow swash edge (< 1.4m) so shining wet sand gleams underneath —
          // smoothly blending to 1.0 by depth=1.4m for zero offshore boundary seam!
          float swashThin = smoothstep(1.4, 0.15, effDepth);
          shoreAlpha = mix(shoreAlpha, clamp(shoreAlpha * (0.58 + 0.42 * foamAmt) + foamAmt * 0.38, 0.0, 1.0), swashThin);
        }

        // Subtle paper grain + gentle noon highlight rolloff
        float paper = vnoise(gl_FragCoord.xy * 0.35) * 0.03 - 0.015;
        waterCol += paper;
        waterCol = waterCol / (1.0 + max(waterCol - vec3(0.88), vec3(0.0)) * 0.75);

        // Atmospheric marine mist + seamless blend into distant horizon
        vec3 finalCol = applyCoastalMist(
          waterCol,
          vWorldPos,
          cameraPosition,
          uSunDir,
          uFogColor,
          uSunGlowColor,
          uFogDensity,
          uSunVis
        );

        float horizonFade = smoothstep(46000.0, 82000.0, dist);
        finalCol = mix(finalCol, mix(uFogColor, uSunGlowColor, pow(max(dot(-viewDir, uSunDir), 0.0), 3.0) * 0.55 * uSunVis), horizonFade);

        gl_FragColor = vec4(finalCol, shoreAlpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return mesh;
}

// ============================================================================
// BIG GOUACHE SKY DOME (SUN, PHASED MOON, CLOUDS, MARINE LAYER)
// ============================================================================
function createSkyDome(sharedUniforms, isLite) {
  const geo = new THREE.SphereGeometry(92000, isLite ? 32 : 48, isLite ? 20 : 28);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms,
      uLite: { value: isLite ? 1.0 : 0.0 },
    },
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Keep sky centered on camera so horizon never clips
        wp.xyz += cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uTime;
      uniform float uLite;
      uniform vec3 uSunDir;
      uniform vec3 uMoonDir;
      uniform float uMoonFraction;
      uniform float uMoonWaxing;
      uniform float uMoonVis;
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunGlowColor;
      uniform vec3 uFogColor;
      uniform float uCloudCover;
      uniform float uFogDensity;
      uniform float uSunVis;
      uniform vec2 uWindVec;

      varying vec3 vDir;

      ${GLSL_NOISE}

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.15, 1.0);
        float hPos = max(h, 0.0);

        // Layered California gouache sky wash
        vec3 sky = mix(uHorizonColor, uMidSkyColor, pow(hPos, 0.42));
        sky = mix(sky, uZenithColor, pow(hPos, 1.05));

        // Warm sunset/sunrise coastal belt along the horizon toward sun azimuth
        float sunDot = max(dot(d, uSunDir), 0.0);
        float azGlow = pow(sunDot, 2.6) * exp(-hPos * 4.5);
        float sunHalo = pow(sunDot, 12.0) * 0.55 + pow(sunDot, 64.0) * 0.65;
        sky += uSunGlowColor * (azGlow * 0.52 + sunHalo * 0.58) * uSunVis;

        // Soft hand-painted Sun disk (slightly larger & warmer near the horizon)
        float sunAng = acos(clamp(dot(d, uSunDir), -1.0, 1.0));
        float sunRad = mix(0.028, 0.018, clamp(uSunDir.y * 4.0, 0.0, 1.0));
        float sunDisk = smoothstep(sunRad, sunRad * 0.55, sunAng) * smoothstep(-0.025, 0.012, uSunDir.y);
        vec3 sunCore = mix(vec3(1.0, 0.86, 0.66), vec3(1.0, 0.97, 0.90), clamp(uSunDir.y * 3.5, 0.0, 1.0));
        sky = mix(sky, sunCore * 1.15, sunDisk * 0.92);

        // Real Phased Moon (rendered in true celestial coordinates!)
        if (uMoonDir.y > -0.04 && uMoonVis > 0.02) {
          float moonAng = acos(clamp(dot(d, uMoonDir), -1.0, 1.0));
          float moonRad = 0.021;
          if (moonAng < moonRad * 3.2) {
            // Soft lunar aureole
            float moonGlow = exp(-moonAng / (moonRad * 1.6)) * 0.16 * uMoonVis;
            sky += vec3(0.76, 0.82, 0.94) * moonGlow;

            if (moonAng < moonRad) {
              // Build local tangent frame on moon disk to render accurate illuminated phase!
              vec3 upRef = abs(uMoonDir.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
              vec3 mRight = normalize(cross(upRef, uMoonDir));
              vec3 mUp = cross(uMoonDir, mRight);
              vec2 mxy = vec2(dot(d, mRight), dot(d, mUp)) / moonRad;
              float r2 = dot(mxy, mxy);
              float mz = sqrt(max(0.0, 1.0 - r2));
              vec3 sphereN = normalize(vec3(mxy, mz));
              // Phase terminator from real sun-moon phase fraction & waxing sign
              float phaseAngle = acos(clamp(2.0 * uMoonFraction - 1.0, -1.0, 1.0));
              float signWax = uMoonWaxing > 0.5 ? 1.0 : -1.0;
              vec3 moonSun = normalize(vec3(sin(phaseAngle) * signWax, 0.18, cos(phaseAngle)));
              float litSide = smoothstep(-0.08, 0.14, dot(sphereN, moonSun));
              float edgeSoft = smoothstep(moonRad, moonRad * 0.84, moonAng);
              vec3 moonTex = vec3(0.94, 0.92, 0.86) * (0.90 + 0.10 * vnoise(mxy * 4.5 + 3.1));
              sky = mix(sky, moonTex, litSide * edgeSoft * uMoonVis * 0.92);
            }
          }
        }

        // Painted gouache clouds & Pacific coastal cirrus (driven by weather.gov cloudCover)
        if (hPos > 0.015) {
          vec2 cUv = d.xz / (hPos + 0.19);
          vec2 drift = uWindVec * (uTime * 0.0020);
          float c1 = uLite > 0.5 ? fbm2(cUv * vec2(0.42, 0.78) + drift) : fbm3(cUv * vec2(0.42, 0.78) + drift);
          float c2 = vnoise(cUv * vec2(1.15, 2.1) - drift * 0.5 + vec2(4.2, 9.1));
          float wisps = c1 * 0.70 + c2 * 0.30;
          // Graceful coastal cirrus streaks even on mostly clear evenings; richer banks as cloudCover rises
          float thresh = mix(0.64, 0.28, clamp(uCloudCover, 0.0, 1.0));
          float cloudAmt = smoothstep(thresh, thresh + 0.24, wisps);
          cloudAmt *= smoothstep(0.015, 0.14, hPos) * smoothstep(0.92, 0.28, hPos);

          vec3 cloudShadow = mix(uMidSkyColor * 0.86, uHorizonColor * 0.90, 0.42);
          vec3 cloudLit = mix(vec3(0.98, 0.95, 0.91), uSunGlowColor, 0.55 * uSunVis);
          float sunEdge = smoothstep(0.22, 0.84, c2) * (0.48 + 0.52 * pow(sunDot, 1.3));
          vec3 cloudCol = mix(cloudShadow, cloudLit, sunEdge * clamp(0.24 + uSunVis * 0.85, 0.24, 1.0));
          sky = mix(sky, cloudCol, cloudAmt * (0.36 + 0.50 * uCloudCover));
        }

        // Soft marine mist band kissing the sea horizon
        float mistBand = exp(-abs(h) * mix(16.0, 6.5, clamp(uFogDensity, 0.0, 1.0)));
        vec3 mistCol = mix(uFogColor, uSunGlowColor, pow(sunDot, 3.0) * 0.55 * uSunVis);
        sky = mix(sky, mistCol, mistBand * (0.55 + 0.35 * uFogDensity));

        // Subtle watercolor paper grain across big sky
        float grain = vnoise(gl_FragCoord.xy * 0.32) * 0.026 - 0.013;
        sky += grain;

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

// ============================================================================
// REAL CONSTELLATION STARFIELD (1 DRAW CALL)
// ============================================================================
function createStarField(maxStars = 200) {
  const positions = new Float32Array(maxStars * 3);
  const colors = new Float32Array(maxStars * 3);
  const sizes = new Float32Array(maxStars);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uVisibility: { value: 0.0 },
      uTime: { value: 0.0 },
      uPixelRatio: { value: 1.0 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute vec3 color;
      uniform float uPixelRatio;
      uniform float uTime;
      varying vec3 vCol;
      varying float vTwinkle;
      void main() {
        vCol = color;
        vTwinkle = 0.80 + 0.20 * sin(uTime * 1.9 + position.x * 0.013 + position.z * 0.017);
        vec4 wp = vec4(position + cameraPosition, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
        gl_PointSize = aSize * uPixelRatio;
      }
    `,
    fragmentShader: /* glsl */ `
      precision mediump float;
      uniform float uVisibility;
      varying vec3 vCol;
      varying float vTwinkle;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c) * 2.0;
        if (r > 1.0) discard;
        float a = pow(1.0 - r, 2.2) * uVisibility * vTwinkle;
        gl_FragColor = vec4(vCol, a);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = -8;

  const tmpStarColor = new THREE.Color();
  function updateStars(starList, visibility, time, pixelRatio) {
    mat.uniforms.uVisibility.value = visibility;
    mat.uniforms.uTime.value = time;
    mat.uniforms.uPixelRatio.value = pixelRatio;
    if (visibility < 0.01) {
      points.visible = false;
      return;
    }
    points.visible = true;
    const count = Math.min(maxStars, starList.length);
    const radius = 84000;
    for (let i = 0; i < count; i++) {
      const s = starList[i];
      positions[i * 3] = s.x * radius;
      positions[i * 3 + 1] = s.y * radius;
      positions[i * 3 + 2] = s.z * radius;
      if (typeof s.color === 'string') {
        tmpStarColor.set(s.color);
        colors[i * 3] = tmpStarColor.r;
        colors[i * 3 + 1] = tmpStarColor.g;
        colors[i * 3 + 2] = tmpStarColor.b;
      } else {
        colors[i * 3] = s.color[0];
        colors[i * 3 + 1] = s.color[1];
        colors[i * 3 + 2] = s.color[2];
      }
      // Brighter stars (lower magnitude) get slightly larger soft pinpoints
      sizes[i] = Math.max(2.0, Math.min(5.6, 4.6 - s.mag * 0.62));
    }
    geo.setDrawRange(0, count);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
  }

  return { points, updateStars };
}

// ============================================================================
// MAIN WORLD BUILDER
// ============================================================================
export function createCoastalWorld(scene, terrain, quality = 'full') {
  const isLite = quality === 'lite';

  const sharedUniforms = {
    uTime: { value: 0 },
    uTideM: { value: 0.85 },
    uSunDir: { value: new THREE.Vector3(-0.9, 0.14, 0.4).normalize() },
    uMoonDir: { value: new THREE.Vector3(0.4, 0.5, -0.7).normalize() },
    uMoonFraction: { value: 0.5 },
    uMoonWaxing: { value: 1.0 },
    uMoonVis: { value: 0.25 },
    uSunLightColor: { value: new THREE.Color('#ffd3a8') },
    uSunIntensity: { value: 0.72 },
    uAmbientSky: { value: new THREE.Color('#8da2bd') },
    uAmbientGround: { value: new THREE.Color('#5a514d') },
    uZenithColor: { value: new THREE.Color('#3b557c') },
    uMidSkyColor: { value: new THREE.Color('#c28a86') },
    uHorizonColor: { value: new THREE.Color('#f2b98a') },
    uSunGlowColor: { value: new THREE.Color('#ffbe78') },
    uFogColor: { value: new THREE.Color('#d8b8a8') },
    uWaterDeep: { value: new THREE.Color('#274762') },
    uWaterShallow: { value: new THREE.Color('#4f9390') },
    uFogDensity: { value: 0.35 },
    uCloudCover: { value: 0.18 },
    uSunVis: { value: 0.9 },
    uCityLights: { value: 0.2 },
    uWindVec: { value: new THREE.Vector2(1.0, 0.2) },
  };

  // 1. Sky Dome + Real Stars
  const skyDome = createSkyDome(sharedUniforms, isLite);
  scene.add(skyDome);
  const starField = createStarField(200);
  scene.add(starField.points);

  // 2. Near Terrain (high-resolution El Segundo / LAX / Dockweiler / Manhattan Beach)
  const nearSeg = isLite ? 128 : 224;
  const nearGeo = buildTierGeometry(terrain, 'near', nearSeg, nearSeg, {
    useBlendedElevation: true,
  });
  const nearMat = createTerrainMaterial(terrain.tiers.near.maskTex, sharedUniforms, isLite, false);
  const nearMesh = new THREE.Mesh(nearGeo, nearMat);
  nearMesh.frustumCulled = false;
  scene.add(nearMesh);

  // 3. Far Terrain (Palos Verdes -> Malibu & Santa Monica Mountains, with near cutout)
  const farSeg = isLite ? 96 : 156;
  const farGeo = buildTierGeometry(terrain, 'far', farSeg, farSeg, {
    cutoutTier: terrain.tiers.near,
    reliefBoost: 1.16,
    reliefStartDist: 7500.0,
  });
  const farMat = createTerrainMaterial(terrain.tiers.far.maskTex, sharedUniforms, isLite, false);
  const farMesh = new THREE.Mesh(farGeo, farMat);
  farMesh.frustumCulled = false;
  scene.add(farMesh);

  // 4. Santa Catalina Island on the southwest horizon
  const catSegX = isLite ? 56 : 88;
  const catSegZ = isLite ? 38 : 56;
  const catGeo = buildTierGeometry(terrain, 'catalina', catSegX, catSegZ, {
    reliefBoost: 1.24,
    reliefStartDist: 20000.0,
  });
  const catMat = createTerrainMaterial(terrain.tiers.catalina.maskTex, sharedUniforms, isLite, true);
  const catMesh = new THREE.Mesh(catGeo, catMat);
  catMesh.frustumCulled = false;
  scene.add(catMesh);

  // 5. Soft painterly eucalyptus & coastal roof dabs (1 draw call)
  const dabLayer = createPaintedDabLayer(terrain, sharedUniforms, isLite);
  scene.add(dabLayer);

  // 6. Bathymetric Gouache Ocean (1 draw call)
  const oceanMesh = createOceanMesh(terrain, sharedUniforms, isLite);
  scene.add(oceanMesh);

  function setRawSRGB(col, hex) {
    const h = hex.startsWith('#') ? hex.slice(1) : hex;
    const n = parseInt(h, 16);
    col.setRGB(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, THREE.LinearSRGBColorSpace);
  }

  function updateAtmosphere({
    time,
    tideM,
    sunPos,
    moonPos,
    palette,
    stars,
    cloudCover,
    fogDensity,
    windSpeedMs,
    windFromDeg,
    pixelRatio,
  }) {
    sharedUniforms.uTime.value = time;
    sharedUniforms.uTideM.value = tideM;
    sharedUniforms.uSunDir.value.set(sunPos.direction[0], sunPos.direction[1], sunPos.direction[2]).normalize();
    sharedUniforms.uMoonDir.value.set(moonPos.direction[0], moonPos.direction[1], moonPos.direction[2]).normalize();
    sharedUniforms.uMoonFraction.value = moonPos.fraction;
    sharedUniforms.uMoonWaxing.value = moonPos.waxing ? 1.0 : 0.0;

    const sunAltDeg = (sunPos.altitude * 180) / Math.PI;
    const moonAltDeg = (moonPos.altitude * 180) / Math.PI;
    const moonNightBoost = Math.max(0.24, Math.min(1.0, (14.0 - sunAltDeg) / 22.0));
    const moonAbove = Math.max(0.0, Math.min(1.0, (moonAltDeg + 2.0) / 8.0));
    sharedUniforms.uMoonVis.value = moonNightBoost * moonAbove;

    setRawSRGB(sharedUniforms.uSunLightColor.value, palette.sunLightColor);
    // Balanced gouache direct light (sRGB space: ambient ~0.4..0.6 + direct ~0.05..0.68)
    sharedUniforms.uSunIntensity.value = palette.sunIntensity * 0.34;
    setRawSRGB(sharedUniforms.uAmbientSky.value, palette.ambientSkyColor);
    setRawSRGB(sharedUniforms.uAmbientGround.value, palette.ambientGroundColor);
    setRawSRGB(sharedUniforms.uZenithColor.value, palette.zenithColor);
    setRawSRGB(sharedUniforms.uMidSkyColor.value, palette.midSkyColor);
    setRawSRGB(sharedUniforms.uHorizonColor.value, palette.horizonColor);
    setRawSRGB(sharedUniforms.uSunGlowColor.value, palette.sunGlowColor);
    setRawSRGB(sharedUniforms.uFogColor.value, palette.fogColor);
    setRawSRGB(sharedUniforms.uWaterDeep.value, palette.waterDeepColor);
    setRawSRGB(sharedUniforms.uWaterShallow.value, palette.waterShallowColor);

    sharedUniforms.uCloudCover.value = cloudCover;
    // Coastal haze density in [0.22 .. 1.65]: clear days keep Catalina softly visible at 38km; fog hides it gently
    const twilightMist = Math.exp(-Math.pow((sunAltDeg - 1.5) / 8.0, 2)) * 0.14;
    sharedUniforms.uFogDensity.value = 0.24 + fogDensity * 1.35 + twilightMist;
    sharedUniforms.uSunVis.value = Math.max(0.0, Math.min(1.0, (sunAltDeg + 8.5) / 14.0));
    sharedUniforms.uCityLights.value = palette.cityLightIntensity;

    const toRad = ((windFromDeg + 180) * Math.PI) / 180;
    sharedUniforms.uWindVec.value.set(Math.sin(toRad) * windSpeedMs, -Math.cos(toRad) * windSpeedMs);

    starField.updateStars(stars, palette.starVisibility, time, pixelRatio);
  }

  return {
    sharedUniforms,
    updateAtmosphere,
    meshes: { skyDome, nearMesh, farMesh, catMesh, dabLayer, oceanMesh },
  };
}
