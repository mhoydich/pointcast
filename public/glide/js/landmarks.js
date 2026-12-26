import * as THREE from '../vendor/three.module.min.js';

export const ORIGIN_LAT = 33.9192;
export const ORIGIN_LON = -118.4165;
export const M_PER_DEG_LAT = 110920.0;
export const M_PER_DEG_LON = 92380.0;

export function latLonToWorld(lat, lon) {
  return {
    x: (lon - ORIGIN_LON) * M_PER_DEG_LON,
    z: -(lat - ORIGIN_LAT) * M_PER_DEG_LAT,
  };
}

const DEG2RAD = Math.PI / 180;
const TAU = Math.PI * 2;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic PRNG for reproducible dunes, rocks, and butterfly paths
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleElev(terrain, x, z) {
  if (terrain && typeof terrain.getElevation === 'function') {
    return terrain.getElevation(x, z);
  }
  return 0;
}

/**
 * Finds exact coastal shoreline X at a given world Z by querying terrain.findShoreX
 * or scanning eastward from x = -3000 in 35m steps with binary refinement.
 */
function findShorelineX(terrain, z, tideM = 0.65) {
  if (terrain && typeof terrain.findShoreX === 'function') {
    const sx = terrain.findShoreX(z, tideM);
    if (Number.isFinite(sx)) {
      const h = sampleElev(terrain, sx, z);
      if (Math.abs(h - tideM) < 6.0) return sx;
    }
  }
  if (!terrain || typeof terrain.getElevation !== 'function') {
    return -1300;
  }
  let prevX = -3200;
  let prevH = terrain.getElevation(prevX, z);
  for (let x = -3165; x <= 1400; x += 35) {
    const h = terrain.getElevation(x, z);
    if (h >= tideM && prevH < tideM) {
      let lo = prevX;
      let hi = x;
      for (let k = 0; k < 6; k++) {
        const mid = 0.5 * (lo + hi);
        if (terrain.getElevation(mid, z) >= tideM) hi = mid;
        else lo = mid;
      }
      return 0.5 * (lo + hi);
    }
    prevX = x;
    prevH = h;
  }
  return -1300;
}

/**
 * Local geometry merger supporting indexed & non-indexed BufferGeometries
 * with position, normal, and vertex color attributes.
 */
function mergeGeometries(geoms) {
  let totalVerts = 0;
  const items = [];

  for (const raw of geoms) {
    const g = raw.index ? raw.toNonIndexed() : raw;
    const pos = g.getAttribute('position');
    if (!pos) continue;
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    const norm = g.getAttribute('normal');
    const col = g.getAttribute('color');
    items.push({ pos, norm, col, count: pos.count });
    totalVerts += pos.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const it of items) {
    positions.set(it.pos.array, offset * 3);
    normals.set(it.norm.array, offset * 3);
    if (it.col) {
      colors.set(it.col.array, offset * 3);
    } else {
      for (let i = 0; i < it.count; i++) {
        colors[(offset + i) * 3] = 1;
        colors[(offset + i) * 3 + 1] = 1;
        colors[(offset + i) * 3 + 2] = 1;
      }
    }
    offset += it.count;
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return out;
}

function colorize(geom, hex, jitter = 0, rng = null) {
  const c = new THREE.Color(hex);
  const count = geom.getAttribute('position').count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const j = jitter && rng ? (rng() - 0.5) * jitter : 0;
    arr[i * 3] = clamp(c.r + j, 0, 1);
    arr[i * 3 + 1] = clamp(c.g + j, 0, 1);
    arr[i * 3 + 2] = clamp(c.b + j, 0, 1);
  }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

// ============================================================================
// PROCEDURAL SOFT GOUACHE CANVAS TEXTURES
// ============================================================================

function makeCanvasTexture(size, drawFn) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array(16).fill(255);
    const dt = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
    dt.needsUpdate = true;
    return dt;
  }
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGlowTexture() {
  return makeCanvasTexture(128, (ctx, s) => {
    const half = s * 0.5;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.18, 'rgba(255, 250, 238, 0.85)');
    grad.addColorStop(0.45, 'rgba(255, 232, 192, 0.34)');
    grad.addColorStop(0.75, 'rgba(255, 210, 150, 0.08)');
    grad.addColorStop(1.0, 'rgba(255, 200, 140, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  });
}

function createMistPuffTexture() {
  return makeCanvasTexture(128, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    const blobs = [
      [0.50, 0.50, 0.42, 0.55],
      [0.37, 0.46, 0.28, 0.42],
      [0.64, 0.53, 0.27, 0.38],
      [0.48, 0.37, 0.25, 0.36],
      [0.54, 0.63, 0.25, 0.32],
    ];
    for (const [bx, by, br, alpha] of blobs) {
      const g = ctx.createRadialGradient(bx * s, by * s, 0, bx * s, by * s, br * s);
      g.addColorStop(0.0, `rgba(255, 255, 255, ${alpha})`);
      g.addColorStop(0.55, `rgba(252, 249, 244, ${alpha * 0.48})`);
      g.addColorStop(1.0, 'rgba(250, 246, 240, 0.0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx * s, by * s, br * s, 0, TAU);
      ctx.fill();
    }
  });
}

function createRingDecalTexture() {
  return makeCanvasTexture(128, (ctx, s) => {
    const half = s * 0.5;
    // Soft organic painted radial ring + gentle inner blush (works for fire ember pool & ocean foam rings!)
    const gOuter = ctx.createRadialGradient(half, half, half * 0.15, half, half, half);
    gOuter.addColorStop(0.0, 'rgba(255, 255, 255, 0.72)');
    gOuter.addColorStop(0.45, 'rgba(255, 255, 255, 0.36)');
    gOuter.addColorStop(0.76, 'rgba(255, 255, 255, 0.24)');
    gOuter.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = gOuter;
    ctx.fillRect(0, 0, s, s);
  });
}

// ============================================================================
// GPU CAMERA-FACING INSTANCED BILLBOARD SYSTEM (1 DRAW CALL EACH)
// ============================================================================

function createBillboardBatch(maxCount, texture, { additive = false, fogFactor = 0.65 } = {}) {
  const quad = new THREE.PlaneGeometry(1, 1);
  const colorAlphaArr = new Float32Array(maxCount * 4);
  const colorAlphaAttr = new THREE.InstancedBufferAttribute(colorAlphaArr, 4);
  quad.setAttribute('aColorAlpha', colorAlphaAttr);

  const uniforms = {
    uMap: { value: texture },
    uFogColor: { value: new THREE.Color('#c9d5df') },
    uFogDensity: { value: 0.000045 },
    uFogFactor: { value: fogFactor },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      attribute vec4 aColorAlpha;
      varying vec2 vUv;
      varying vec4 vColorAlpha;
      varying float vDepth;
      void main() {
        vUv = uv;
        vColorAlpha = aColorAlpha;
        vec4 worldCenter = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec4 mvCenter = viewMatrix * worldCenter;
        mvCenter.xy += position.xy * vec2(sx, sy);
        vDepth = -mvCenter.z;
        gl_Position = projectionMatrix * mvCenter;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uFogFactor;
      varying vec2 vUv;
      varying vec4 vColorAlpha;
      varying float vDepth;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        float alpha = tex.a * vColorAlpha.a;
        if (alpha < 0.004) discard;
        float fogAmt = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth * 1.44);
        fogAmt = clamp(fogAmt * uFogFactor, 0.0, 0.96);
        vec3 col = tex.rgb * vColorAlpha.rgb;
        ${additive
          ? 'alpha *= (1.0 - fogAmt * 0.72); gl_FragColor = vec4(col * alpha, alpha);'
          : 'col = mix(col, uFogColor, fogAmt); gl_FragColor = vec4(col, alpha);'}
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });

  const mesh = new THREE.InstancedMesh(quad, mat, maxCount);
  mesh.frustumCulled = false;

  const dummyMat = new THREE.Matrix4();
  const posV = new THREE.Vector3();
  const quatV = new THREE.Quaternion();
  const scaleV = new THREE.Vector3();

  // Initialize hidden
  for (let i = 0; i < maxCount; i++) {
    scaleV.set(0.0001, 0.0001, 0.0001);
    dummyMat.compose(posV.set(0, -5000, 0), quatV, scaleV);
    mesh.setMatrixAt(i, dummyMat);
  }
  mesh.instanceMatrix.needsUpdate = true;

  function setInstance(index, x, y, z, sx, sy, r, g, b, a) {
    if (index < 0 || index >= maxCount) return;
    if (a <= 0.002 || sx <= 0.001) {
      posV.set(0, -5000, 0);
      scaleV.set(0.0001, 0.0001, 0.0001);
      dummyMat.compose(posV, quatV, scaleV);
      mesh.setMatrixAt(index, dummyMat);
      colorAlphaArr[index * 4 + 3] = 0;
      return;
    }
    posV.set(x, y, z);
    scaleV.set(sx, sy, 1);
    dummyMat.compose(posV, quatV, scaleV);
    mesh.setMatrixAt(index, dummyMat);
    colorAlphaArr[index * 4] = r;
    colorAlphaArr[index * 4 + 1] = g;
    colorAlphaArr[index * 4 + 2] = b;
    colorAlphaArr[index * 4 + 3] = a;
  }

  function flush(fogColor, fogDensity) {
    if (fogColor) uniforms.uFogColor.value.copy(fogColor);
    if (Number.isFinite(fogDensity)) uniforms.uFogDensity.value = fogDensity;
    mesh.instanceMatrix.needsUpdate = true;
    colorAlphaAttr.needsUpdate = true;
  }

  return { mesh, setInstance, flush };
}

// ============================================================================
// FLAT TERRAIN/WATER DECAL BATCH (1 DRAW CALL)
// ============================================================================

function createDecalBatch(maxCount, texture) {
  const quad = new THREE.PlaneGeometry(1, 1);
  quad.rotateX(-Math.PI / 2); // Lies flat in XZ plane

  const colorAlphaArr = new Float32Array(maxCount * 4);
  const colorAlphaAttr = new THREE.InstancedBufferAttribute(colorAlphaArr, 4);
  quad.setAttribute('aColorAlpha', colorAlphaAttr);

  const uniforms = {
    uMap: { value: texture },
    uFogColor: { value: new THREE.Color('#c9d5df') },
    uFogDensity: { value: 0.000045 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      attribute vec4 aColorAlpha;
      varying vec2 vUv;
      varying vec4 vColorAlpha;
      varying float vDepth;
      void main() {
        vUv = uv;
        vColorAlpha = aColorAlpha;
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vDepth = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying vec4 vColorAlpha;
      varying float vDepth;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        float alpha = tex.a * vColorAlpha.a;
        if (alpha < 0.005) discard;
        float fogAmt = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth * 1.44);
        vec3 col = mix(tex.rgb * vColorAlpha.rgb, uFogColor, clamp(fogAmt * 0.85, 0.0, 0.95));
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const mesh = new THREE.InstancedMesh(quad, mat, maxCount);
  mesh.frustumCulled = false;

  const dummy = new THREE.Object3D();

  function setDecal(index, x, y, z, sx, sz, rotY, r, g, b, a) {
    if (index < 0 || index >= maxCount) return;
    if (a <= 0.003 || sx <= 0.01) {
      dummy.position.set(0, -5000, 0);
      dummy.scale.set(0.001, 0.001, 0.001);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      colorAlphaArr[index * 4 + 3] = 0;
      return;
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(sx, 1, sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
    colorAlphaArr[index * 4] = r;
    colorAlphaArr[index * 4 + 1] = g;
    colorAlphaArr[index * 4 + 2] = b;
    colorAlphaArr[index * 4 + 3] = a;
  }

  function flush(fogColor, fogDensity) {
    if (fogColor) uniforms.uFogColor.value.copy(fogColor);
    if (Number.isFinite(fogDensity)) uniforms.uFogDensity.value = fogDensity;
    mesh.instanceMatrix.needsUpdate = true;
    colorAlphaAttr.needsUpdate = true;
  }

  return { mesh, setDecal, flush };
}

// ============================================================================
// STATIC COASTAL ARCHITECTURE BUILDERS (MERGED INTO 1 DRAW CALL)
// ============================================================================

function buildManhattanPierParts(terrain, parts, rng) {
  const raw = latLonToWorld(33.8840, -118.4137);
  const shoreX = findShorelineX(terrain, raw.z, 0.7);
  const startX = shoreX + 26; // Anchored cleanly onto dry Manhattan Beach sand
  const startZ = raw.z;

  // Pier runs 320m WSW perpendicular to Manhattan Beach shoreline (~252° compass)
  const pierLen = 320;
  const dirX = -0.951;
  const dirZ = 0.309;
  const perpX = -dirZ;
  const perpZ = dirX;
  const yaw = Math.atan2(dirX, dirZ); // angle around Y so local +Z aligns with pier direction
  const deckY = Math.max(9.2, sampleElev(terrain, startX, startZ) + 3.6);
  const deckW = 13.8;

  // Main timber deck slab
  const deck = new THREE.BoxGeometry(deckW, 1.05, pierLen);
  deck.translate(0, deckY, pierLen * 0.5);
  deck.rotateY(yaw);
  deck.translate(startX, 0, startZ);
  colorize(deck, '#c6ae8e', 0.03, rng);
  parts.push(deck);

  // Twin low driftwood railings along both edges
  for (const side of [-1, 1]) {
    const rail = new THREE.BoxGeometry(0.55, 1.25, pierLen - 6);
    rail.translate(side * (deckW * 0.5 - 0.4), deckY + 1.0, (pierLen - 6) * 0.5);
    rail.rotateY(yaw);
    rail.translate(startX, 0, startZ);
    colorize(rail, '#9c866d', 0.02, rng);
    parts.push(rail);
  }

  // Rows of weathered dark creosote pilings + cross-beams extending deep into the seabed
  const bentCount = 24;
  for (let i = 0; i <= bentCount; i++) {
    const d = (i / bentCount) * (pierLen - 6);
    const cx = startX + dirX * d;
    const cz = startZ + dirZ * d;
    const bedY = sampleElev(terrain, cx, cz);
    const bottomY = Math.min(bedY - 3.5, -2.5);
    const pileH = Math.max(2.5, deckY - 0.3 - bottomY);

    for (const s of [-4.9, 0, 4.9]) {
      const px = cx + perpX * s;
      const pz = cz + perpZ * s;
      const pile = new THREE.CylinderGeometry(0.42, 0.48, pileH, 6);
      pile.translate(px, bottomY + pileH * 0.5, pz);
      colorize(pile, '#3c3732', 0.03, rng);
      parts.push(pile);
    }

    // Horizontal cross-cap beneath deck
    const cap = new THREE.BoxGeometry(deckW + 0.8, 0.68, 0.78);
    cap.rotateY(yaw);
    cap.translate(cx, deckY - 0.7, cz);
    colorize(cap, '#544940', 0.02, rng);
    parts.push(cap);
  }

  // Iconic Octagonal Roundhouse Aquarium Pavilion at the seaward end of the pier!
  const endX = startX + dirX * pierLen;
  const endZ = startZ + dirZ * pierLen;
  const endBed = sampleElev(terrain, endX, endZ);

  // Widened octagonal pier platform & perimeter pilings under the Roundhouse
  const apron = new THREE.CylinderGeometry(15.6, 15.6, 1.2, 8);
  apron.translate(endX, deckY, endZ);
  colorize(apron, '#c2a989', 0.02, rng);
  parts.push(apron);

  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + Math.PI / 8;
    const px = endX + Math.cos(a) * 13.0;
    const pz = endZ + Math.sin(a) * 13.0;
    const pBot = Math.min(endBed - 4.0, -3.0);
    const pH = deckY - pBot;
    const p = new THREE.CylinderGeometry(0.46, 0.54, pH, 6);
    p.translate(px, pBot + pH * 0.5, pz);
    colorize(p, '#3a3530', 0.02, rng);
    parts.push(p);
  }

  // Roundhouse cream stucco octagonal walls
  const walls = new THREE.CylinderGeometry(10.2, 10.6, 6.6, 8);
  walls.translate(endX, deckY + 3.8, endZ);
  colorize(walls, '#f5ecdb', 0.02, rng);
  parts.push(walls);

  // Recessed coastal teal-slate window band wrapping the octagon
  const windows = new THREE.CylinderGeometry(10.55, 10.65, 2.5, 8);
  windows.translate(endX, deckY + 4.1, endZ);
  colorize(windows, '#345260', 0.02, rng);
  parts.push(windows);

  // Iconic overhanging terracotta-red octagonal hipped roof
  const roof = new THREE.ConeGeometry(14.0, 5.6, 8);
  roof.translate(endX, deckY + 9.4, endZ);
  colorize(roof, '#cc5e3a', 0.03, rng);
  parts.push(roof);

  // Small cupola turret + golden lantern housing at the peak & seaward eave
  const cupola = new THREE.CylinderGeometry(2.0, 2.3, 2.2, 8);
  cupola.translate(endX, deckY + 12.3, endZ);
  colorize(cupola, '#f6ede0', 0.02, rng);
  parts.push(cupola);

  const cupolaCap = new THREE.ConeGeometry(2.8, 1.5, 8);
  cupolaCap.translate(endX, deckY + 14.0, endZ);
  colorize(cupolaCap, '#bc5432', 0.02, rng);
  parts.push(cupolaCap);

  // Seaward lamp post projecting out at the very tip of the pier
  const lampX = endX + dirX * 14.2;
  const lampZ = endZ + dirZ * 14.2;
  const lampPost = new THREE.CylinderGeometry(0.22, 0.28, 5.6, 6);
  lampPost.translate(lampX, deckY + 3.2, lampZ);
  colorize(lampPost, '#383d42', 0.01, rng);
  parts.push(lampPost);

  const lampGlobe = new THREE.SphereGeometry(0.82, 8, 6);
  lampGlobe.translate(lampX, deckY + 6.2, lampZ);
  colorize(lampGlobe, '#ffe399', 0, rng);
  parts.push(lampGlobe);

  return {
    endPos: new THREE.Vector3(endX, deckY + 6.0, endZ),
    lampPos: new THREE.Vector3(lampX, deckY + 6.4, lampZ),
    cupolaPos: new THREE.Vector3(endX, deckY + 12.6, endZ),
  };
}

function buildDockweilerFireParts(terrain, parts, rng) {
  const raw = latLonToWorld(33.9275, -118.435);
  const shoreX = findShorelineX(terrain, raw.z, 0.7);
  const fx = shoreX + 45; // Cleanly 45m inland on dry Dockweiler beach sand
  const fz = raw.z;
  const fy = Math.max(1.4, sampleElev(terrain, fx, fz));

  // Classic Dockweiler weathered concrete beach fire ring (radius ~2.2m for coastal scale legibility)
  const ringSegs = 12;
  const ringR = 2.15;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * TAU;
    const block = new THREE.BoxGeometry(1.15, 0.92, 0.58);
    block.rotateY(-a + Math.PI * 0.5);
    block.translate(fx + Math.cos(a) * ringR, fy + 0.34, fz + Math.sin(a) * ringR);
    colorize(block, '#9d9588', 0.04, rng);
    parts.push(block);
  }

  // Charred driftwood logs & glowing coal mound inside ring
  const coals = new THREE.CylinderGeometry(1.45, 1.75, 0.42, 8);
  coals.translate(fx, fy + 0.16, fz);
  colorize(coals, '#6b2819', 0.04, rng);
  parts.push(coals);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI + 0.35;
    const log = new THREE.CylinderGeometry(0.18, 0.22, 2.5, 6);
    log.rotateZ(Math.PI * 0.44);
    log.rotateY(a);
    log.translate(fx, fy + 0.45, fz);
    colorize(log, '#3a2d26', 0.03, rng);
    parts.push(log);
  }

  return new THREE.Vector3(fx, fy, fz);
}

function buildPorchCottageParts(terrain, parts, rng) {
  const pt = latLonToWorld(33.9195, -118.4215);
  const gy = sampleElev(terrain, pt.x, pt.z);

  // Subtle El Segundo hillside coastal bungalow facing WSW toward the Pacific
  const yaw = -0.25;
  const baseH = 5.4; // Deep foundation skirt so it sits cleanly into the hillside slope
  const body = new THREE.BoxGeometry(9.2, baseH, 7.2);
  body.translate(0, 1.1, 0);
  body.rotateY(yaw);
  body.translate(pt.x, gy, pt.z);
  colorize(body, '#e3dac7', 0.025, rng);
  parts.push(body);

  // Warm terracotta-shingle hipped roof
  const roof = new THREE.ConeGeometry(7.6, 3.2, 4);
  roof.rotateY(Math.PI * 0.25 + yaw);
  roof.scale(1.12, 1.0, 0.92);
  roof.translate(pt.x, gy + 5.2, pt.z);
  colorize(roof, '#9c5a44', 0.03, rng);
  parts.push(roof);

  // Small sheltered west-facing porch roof & dark doorway recess
  const porchAwning = new THREE.BoxGeometry(2.4, 0.35, 3.8);
  porchAwning.rotateZ(0.14);
  porchAwning.translate(-5.3, 3.05, 0);
  porchAwning.rotateY(yaw);
  porchAwning.translate(pt.x, gy, pt.z);
  colorize(porchAwning, '#89513e', 0.02, rng);
  parts.push(porchAwning);

  const door = new THREE.BoxGeometry(0.35, 2.3, 1.35);
  door.translate(-4.58, 1.65, 0);
  door.rotateY(yaw);
  door.translate(pt.x, gy, pt.z);
  colorize(door, '#493c34', 0.02, rng);
  parts.push(door);

  // Compute exact porch light world position under the west-facing overhang
  const localLight = new THREE.Vector3(-5.15, 2.65, 0.65);
  localLight.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  const lightPos = new THREE.Vector3(pt.x + localLight.x, gy + localLight.y, pt.z + localLight.z);

  return {
    cottagePos: new THREE.Vector3(pt.x, gy + 2.5, pt.z),
    lightPos,
  };
}

function buildElSegundoJettyParts(terrain, parts, rng) {
  const raw = latLonToWorld(33.9112, -118.428);
  const shoreX = findShorelineX(terrain, raw.z, 0.7);
  const startX = shoreX + 18;
  const startZ = raw.z;

  // Extends ~225m WSW from the real El Segundo shoreline into the breaking surf
  const jettyLen = 225;
  const dirX = -0.946;
  const dirZ = 0.324;
  const perpX = -dirZ;
  const perpZ = dirX;

  const rockColors = ['#47433e', '#5e564b', '#3b3935', '#6a6054'];
  const rockCount = 68;

  for (let i = 0; i < rockCount; i++) {
    const frac = i / (rockCount - 1);
    const along = frac * jettyLen;
    const widthSpread = (1.0 - frac * 0.22) * 9.2;
    const sideOff = (rng() - 0.5) * 2.0 * widthSpread;

    const rx = startX + dirX * along + perpX * sideOff;
    const rz = startZ + dirZ * along + perpZ * sideOff;
    const bedY = sampleElev(terrain, rx, rz);
    const crestY = Math.max(bedY + 2.0, lerp(4.6, 3.0, frac) - Math.abs(sideOff) * 0.20);
    const radius = lerp(4.6, 3.5, frac) * (0.80 + rng() * 0.42);
    const rockH = Math.max(3.2, crestY - Math.min(bedY - 2.2, -2.8));

    const rock = new THREE.DodecahedronGeometry(radius, 0);
    rock.scale(1.15, rockH / (radius * 1.8), 0.95);
    rock.rotateX((rng() - 0.5) * 0.5);
    rock.rotateY(rng() * TAU);
    rock.translate(rx, crestY - rockH * 0.35, rz);

    const colHex = rockColors[i % rockColors.length];
    colorize(rock, colHex, 0.04, rng);
    parts.push(rock);
  }

  return {
    startPos: new THREE.Vector3(startX, sampleElev(terrain, startX, startZ), startZ),
    endPos: new THREE.Vector3(startX + dirX * jettyLen, 1.8, startZ + dirZ * jettyLen),
    dirX,
    dirZ,
    perpX,
    perpZ,
    length: jettyLen,
  };
}

// ============================================================================
// DYNAMIC LANDMARK MESHES
// ============================================================================

/**
 * 7 animated brown pelicans in 1 single dynamic THREE.Mesh (1 draw call!).
 * Each pelican alternates classic 3-stroke wingbeats with locked-wing wave-trough gliding.
 */
function createPelicanFlock(terrain) {
  const COUNT = 7;

  // Compact low-poly articulated pelican template:
  // Body wedge (6 verts, 6 tris) + Left wing 2-segment (6 verts, 4 tris) + Right wing 2-segment (6 verts, 4 tris)
  // = 18 verts, 14 tris per bird -> 126 verts total!
  const VERTS_PER_BIRD = 18;
  const TRIS_PER_BIRD = 14;
  const totalVerts = COUNT * VERTS_PER_BIRD;
  const positions = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);
  const indices = [];

  const cBody = new THREE.Color('#5a5049');
  const cNeck = new THREE.Color('#ece3ce');
  const cBill = new THREE.Color('#b4925e');
  const cWingInner = new THREE.Color('#695d54');
  const cWingTip = new THREE.Color('#322e2b');

  // Local rest vertex colors per bird
  const birdColTemplate = [
    // 0: bill tip, 1: head, 2: chest/neck, 3: back, 4: tail L, 5: tail R
    cBill, cNeck, cNeck, cBody, cBody, cBody,
    // 6..11: Left wing (rootLE, rootTE, wristLE, wristTE, tipLE, tipTE)
    cWingInner, cWingInner, cWingInner, cWingInner, cWingTip, cWingTip,
    // 12..17: Right wing (rootLE, rootTE, wristLE, wristTE, tipLE, tipTE)
    cWingInner, cWingInner, cWingInner, cWingInner, cWingTip, cWingTip,
  ];

  const triTemplate = [
    // Body + neck + bill (double-sided visual thickness)
    0, 1, 2,  1, 3, 2,  2, 3, 4,  2, 4, 5,  3, 5, 4,  1, 2, 0,
    // Left wing (inner + outer quad)
    6, 7, 8,  7, 9, 8,  8, 9, 10,  9, 11, 10,
    // Right wing (inner + outer quad)
    12, 14, 13,  13, 14, 15,  14, 16, 15,  15, 16, 17,
  ];

  for (let b = 0; b < COUNT; b++) {
    const vBase = b * VERTS_PER_BIRD;
    for (let i = 0; i < VERTS_PER_BIRD; i++) {
      const c = birdColTemplate[i];
      colors[(vBase + i) * 3] = c.r;
      colors[(vBase + i) * 3 + 1] = c.g;
      colors[(vBase + i) * 3 + 2] = c.b;
    }
    for (let t = 0; t < triTemplate.length; t++) {
      indices.push(vBase + triTemplate[t]);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.setIndex(indices);

  const mat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = 'brownPelicans';
  mesh.frustumCulled = false;

  // Pre-sample real coastal surf-trough X along z in [-2400, +2400] every 120m for fast O(1) lookup
  const Z_MIN = -2300;
  const Z_MAX = 2300;
  const STEP = 120;
  const N_SAMPLES = Math.floor((Z_MAX - Z_MIN) / STEP) + 1;
  const troughX = new Float32Array(N_SAMPLES);
  for (let i = 0; i < N_SAMPLES; i++) {
    const z = Z_MIN + i * STEP;
    troughX[i] = findShorelineX(terrain, z, 0.7) - 58; // Just seaward of breaking surf trough
  }

  function sampleTroughX(z) {
    const f = clamp((z - Z_MIN) / STEP, 0, N_SAMPLES - 1.001);
    const idx = Math.floor(f);
    const frac = f - idx;
    return lerp(troughX[idx], troughX[idx + 1], frac);
  }

  const centerPos = new THREE.Vector3(sampleTroughX(500), 6.0, 500);
  let joinBlend = 0;
  const echelonDir = new THREE.Vector2(0, -1);

  // Local template coordinates for a pelican facing -Z (scale ~2.5m wingspan)
  const localPts = new Float32Array(VERTS_PER_BIRD * 3);

  function writeBird(b, wx, wy, wz, heading, bank, wingInnerY, wingTipY) {
    const sinH = Math.sin(heading);
    const cosH = Math.cos(heading);
    const cosB = Math.cos(bank);
    const sinB = Math.sin(bank);

    // Populate local coords (nose = -Z, tail = +Z, right = +X), scaled 2.2x for clear phone-screen legibility!
    const S = 2.2;
    const pts = [
      [0,    -0.08, -1.25], // 0 bill tip
      [0,     0.12, -0.72], // 1 head
      [0,    -0.16, -0.20], // 2 chest
      [0,     0.14,  0.10], // 3 back
      [-0.22, 0.04,  0.82], // 4 tail L
      [0.22,  0.04,  0.82], // 5 tail R

      // Left wing
      [-0.14, 0.06, -0.32],
      [-0.14, 0.04,  0.34],
      [-0.78, 0.14 + wingInnerY, -0.44],
      [-0.76, 0.10 + wingInnerY,  0.22],
      [-1.58, -0.02 + wingTipY,  -0.12],
      [-1.48, -0.04 + wingTipY,   0.26],

      // Right wing
      [0.14,  0.06, -0.32],
      [0.14,  0.04,  0.34],
      [0.78,  0.14 + wingInnerY, -0.44],
      [0.76,  0.10 + wingInnerY,  0.22],
      [1.58, -0.02 + wingTipY,   -0.12],
      [1.48, -0.04 + wingTipY,    0.26],
    ];

    const vBase = b * VERTS_PER_BIRD;
    for (let i = 0; i < VERTS_PER_BIRD; i++) {
      const lx = pts[i][0] * S;
      const ly = pts[i][1] * S;
      const lz = pts[i][2] * S;

      // Bank around local Z
      const bx = lx * cosB + ly * sinB;
      const by = -lx * sinB + ly * cosB;
      const bz = lz;

      // Rotate around Y by -heading (forward -Z -> (sinH, -cosH))
      const rx = bx * cosH - bz * sinH;
      const rz = bx * sinH + bz * cosH;

      positions[(vBase + i) * 3] = wx + rx;
      positions[(vBase + i) * 3 + 1] = wy + by;
      positions[(vBase + i) * 3 + 2] = wz + rz;
    }
  }

  function update(dt, simTime, tideM, gullPos, gullHeading, filmTime = null) {
    let leadZ;
    let dzdt;
    let offshoreLoop = 0;
    if (filmTime !== null && Number.isFinite(filmTime)) {
      // Deterministic film pass: 7 pelicans glide steadily NNW right ahead & below the gull over the 4 rolling surf lines at t=11.0..13.8s!
      leadZ = 420 - (filmTime - 12.0) * 185;
      dzdt = -185;
      offshoreLoop = -28;
    } else {
      // Start right ahead of El Segundo launch (z ≈ +760 heading NNW!) on a smooth coastal patrol loop (+2200 .. -2200)
      const circuitPeriod = 190;
      const phase = ((simTime + 36.8) % circuitPeriod) / circuitPeriod; // 0..1
      const legAngle = phase * TAU;
      leadZ = Math.cos(legAngle) * 2150;
      dzdt = -Math.sin(legAngle) * 2150 * (TAU / circuitPeriod);
      offshoreLoop = -45 + (Math.sin(legAngle) > 0 ? -38 * Math.sin(legAngle) : 0);
    }
    const leadX = sampleTroughX(leadZ) + offshoreLoop;

    const leadZNext = leadZ + Math.sign(dzdt || -1) * 40;
    const dxCoast = sampleTroughX(leadZNext) - sampleTroughX(leadZ);
    const dzCoast = leadZNext - leadZ;
    let flockHeading = Math.atan2(dxCoast, -dzCoast);

    // Fly low over the outer surf line (~12..18m) so they stand out cleanly against the turquoise shallows & white foam
    const baseAlt = tideM + 13.5;
    centerPos.set(leadX, baseAlt, leadZ);

    // Welcoming echelon alignment when gull flies within 210m!
    let wantJoin = 0;
    if (gullPos) {
      const dist = Math.hypot(gullPos.x - centerPos.x, gullPos.z - centerPos.z);
      wantJoin = 1.0 - smoothstep(80, 210, dist);
    }
    joinBlend = lerp(joinBlend, wantJoin, 1 - Math.exp(-dt * 2.2));

    if (joinBlend > 0.01 && Number.isFinite(gullHeading)) {
      const diff = Math.atan2(Math.sin(gullHeading - flockHeading), Math.cos(gullHeading - flockHeading));
      flockHeading += clamp(diff, -0.45, 0.45) * joinBlend * 0.45;
    }

    const fx = Math.sin(flockHeading);
    const fz = -Math.cos(flockHeading);
    const rx = Math.cos(flockHeading);
    const rz = Math.sin(flockHeading);

    for (let b = 0; b < COUNT; b++) {
      // Crisp staggered line of 7 pelicans (generous spacing for 2.2x silhouette)
      const backStep = b * (18.0 + joinBlend * 4.5);
      const sideStep = (b * 10.5 + (b % 2 === 0 ? 0 : 1.8)) * (1.0 + joinBlend * 0.30);
      const bx = leadX - fx * backStep - rx * sideStep;
      const bz = leadZ - fz * backStep - rz * sideStep;

      const waveSkim = Math.sin(simTime * 1.15 - b * 0.55) * 1.1;
      const by = baseAlt + (b % 3) * 0.8 + waveSkim;

      // Pelican rhythm: 3 slow deep flaps, then ~6.5s locked-wing glide!
      const cycle = (simTime * 0.95 - b * 0.42 + 20) % 9.5;
      let wingInnerY = 0;
      let wingTipY = 0;
      if (cycle < 2.8) {
        const env = Math.sin((cycle / 2.8) * Math.PI);
        const theta = (cycle / 2.8) * TAU * 3.0;
        wingInnerY = Math.sin(theta) * 0.36 * env;
        wingTipY = Math.sin(theta - 0.85) * 0.72 * env;
      } else {
        wingTipY = Math.sin(simTime * 1.6 + b) * 0.05;
      }

      const bank = Math.sin(simTime * 0.5 + b * 0.3) * 0.14 + joinBlend * 0.08;
      writeBird(b, bx, by, bz, flockHeading, bank, wingInnerY, wingTipY);
    }

    geom.getAttribute('position').needsUpdate = true;
    geom.computeVertexNormals();
  }

  return { mesh, update, getCenter: () => centerPos };
}

/**
 * Offshore Gray Whale arched dark slate back (1 draw call).
 */
function createWhaleMesh() {
  const geom = new THREE.SphereGeometry(1, 14, 10);
  // Sculpt into a long graceful arched whale back with subtle caudal knuckle ridge
  const pos = geom.getAttribute('position');
  const col = new Float32Array(pos.count * 3);
  const cSlate = new THREE.Color('#344250');
  const cRidge = new THREE.Color('#475665');
  const cBarnacle = new THREE.Color('#9fa7ab');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate along Z (14m long back) and flatten underside
    z *= 7.2;
    x *= 2.45 * (1.0 - Math.abs(z / 8.0) * 0.45);
    y = y * 1.75 - 0.15 * (z * z) / 28.0;

    pos.setXYZ(i, x, y, z);

    const dorsal = smoothstep(0.1, 1.3, y);
    tmp.copy(cSlate).lerp(cRidge, dorsal);
    // Subtle pale gray-whale mottling & barnacle flecks
    const fleck = Math.sin(x * 7.3 + z * 3.1) * Math.cos(z * 5.7 - x * 4.2);
    if (fleck > 0.62 && y > 0.2) {
      tmp.lerp(cBarnacle, 0.55);
    }
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }

  geom.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geom.computeVertexNormals();

  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = 'grayWhale';
  return mesh;
}

/**
 * Hand-painted coral-vermilion & cream diamond kite with fluttering bow-tail ribbons
 * (1 dynamic vertex-colored THREE.Mesh = 1 draw call) + wind-bowed kite string (1 THREE.Line = 1 draw call).
 */
function createKite(terrain) {
  const raw = latLonToWorld(33.9155, -118.4310);
  const shoreX = findShorelineX(terrain, raw.z, 0.7);
  // Guarantee kite anchors cleanly on dry beach sand!
  const anchorX = Math.max(raw.x, shoreX + 34);
  const anchorZ = raw.z;
  const anchorY = Math.max(1.2, sampleElev(terrain, anchorX, anchorZ));
  const anchorPos = new THREE.Vector3(anchorX, anchorY, anchorZ);

  // Build kite sail (4 diamond quadrants + 5 animated tail bows) in 1 dynamic geometry
  // Sail: 4 triangles (12 verts) + 5 ribbon bows (each 2 triangles = 6 verts -> 30 verts) = 42 verts total!
  const BOW_COUNT = 5;
  const TOTAL_VERTS = 12 + BOW_COUNT * 6;
  const positions = new Float32Array(TOTAL_VERTS * 3);
  const colors = new Float32Array(TOTAL_VERTS * 3);

  const cCoral = new THREE.Color('#de523b');
  const cCream = new THREE.Color('#f7efe0');
  const cGold = new THREE.Color('#e6a944');
  const cTeal = new THREE.Color('#3f7f8a');

  // 4 diamond quadrants alternating coral-vermilion & warm cream
  const quadCols = [cCoral, cCream, cCream, cCoral];
  for (let q = 0; q < 4; q++) {
    const c = quadCols[q];
    for (let k = 0; k < 3; k++) {
      const idx = q * 3 + k;
      colors[idx * 3] = c.r;
      colors[idx * 3 + 1] = c.g;
      colors[idx * 3 + 2] = c.b;
    }
  }
  const bowCols = [cCream, cCoral, cGold, cCream, cTeal];
  for (let b = 0; b < BOW_COUNT; b++) {
    const c = bowCols[b % bowCols.length];
    const base = 12 + b * 6;
    for (let k = 0; k < 6; k++) {
      colors[(base + k) * 3] = c.r;
      colors[(base + k) * 3 + 1] = c.g;
      colors[(base + k) * 3 + 2] = c.b;
    }
  }

  const kiteGeom = new THREE.BufferGeometry();
  kiteGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  kiteGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const kiteMat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
  });

  const kiteMesh = new THREE.Mesh(kiteGeom, kiteMat);
  kiteMesh.name = 'beachKite';
  kiteMesh.frustumCulled = false;

  // Curved wind-bowed kite string (12 segments = 13 vertices)
  const STRING_SEGS = 12;
  const strPositions = new Float32Array((STRING_SEGS + 1) * 3);
  const strGeom = new THREE.BufferGeometry();
  strGeom.setAttribute('position', new THREE.BufferAttribute(strPositions, 3));
  const strMat = new THREE.LineBasicMaterial({
    color: '#e8e0cf',
    transparent: true,
    opacity: 0.20,
    fog: true,
  });
  const stringLine = new THREE.Line(strGeom, strMat);
  stringLine.name = 'kiteString';
  stringLine.frustumCulled = false;

  const kitePos = new THREE.Vector3(anchorX + 20, anchorY + 45, anchorZ);

  function update(simTime, windToX, windToZ, windSpeedMs) {
    const breeze = clamp(windSpeedMs / 5.5, 0.55, 1.6);
    const dart = Math.sin(simTime * 0.95) * 6.5 + Math.sin(simTime * 2.1) * 2.1;
    const bob = Math.cos(simTime * 1.35) * 2.6 + Math.sin(simTime * 2.8) * 0.7;

    // Cross-wind axis
    const crossX = -windToZ;
    const crossZ = windToX;

    const leashOut = 24 + breeze * 8;
    const kx = anchorX + windToX * leashOut + crossX * dart;
    const ky = anchorY + 45 + bob;
    const kz = anchorZ + windToZ * leashOut + crossZ * dart;
    kitePos.set(kx, ky, kz);

    // Kite orientation: faces into the wind (-windTo), pitched back ~36° to catch lift, rolling slightly with darting
    const roll = Math.cos(simTime * 0.95) * 0.32;
    const upX = windToX * 0.58 + crossX * Math.sin(roll) * 0.5;
    const upY = 0.82;
    const upZ = windToZ * 0.58 + crossZ * Math.sin(roll) * 0.5;

    const rightX = crossX * Math.cos(roll);
    const rightY = -Math.sin(roll) * 0.45;
    const rightZ = crossZ * Math.cos(roll);

    // Classic painted diamond kite (~8.6m tall × 6.2m wide for clear visibility on a phone!)
    const K = 2.1;
    const topX = kx + upX * (2.0 * K), topY = ky + upY * (2.0 * K), topZ = kz + upZ * (2.0 * K);
    const botX = kx - upX * (2.4 * K), botY = ky - upY * (2.4 * K), botZ = kz - upZ * (2.4 * K);
    const leftX = kx - rightX * (1.5 * K), leftY = ky - rightY * (1.5 * K), leftZ = kz - rightZ * (1.5 * K);
    const rgtX = kx + rightX * (1.5 * K), rgtY = ky + rightY * (1.5 * K), rgtZ = kz + rightZ * (1.5 * K);
    // Slight dihedral forward belly at center
    const cenX = kx - windToX * 0.45, cenY = ky, cenZ = kz - windToZ * 0.45;

    const tris = [
      [topX, topY, topZ, cenX, cenY, cenZ, rgtX, rgtY, rgtZ],
      [topX, topY, topZ, leftX, leftY, leftZ, cenX, cenY, cenZ],
      [cenX, cenY, cenZ, botX, botY, botZ, rgtX, rgtY, rgtZ],
      [cenX, cenY, cenZ, leftX, leftY, leftZ, botX, botY, botZ],
    ];

    let v = 0;
    for (let q = 0; q < 4; q++) {
      const t = tris[q];
      for (let k = 0; k < 9; k++) {
        positions[v * 3 + (k % 3)] = t[k];
        if (k % 3 === 2) v++;
      }
    }

    // Fluttering bow-tail streaming downwind below the kite's bottom tip
    for (let b = 0; b < BOW_COUNT; b++) {
      const frac = (b + 1) / (BOW_COUNT + 0.5);
      const dist = frac * 17.0;
      const wave = Math.sin(simTime * (4.8 + breeze * 1.4) - frac * 5.2) * (0.65 + frac * 1.65);
      const drop = frac * 4.8 + Math.cos(simTime * 3.1 - frac * 3.5) * 0.45;

      const bx = botX + windToX * dist + crossX * wave;
      const by = botY - drop;
      const bz = botZ + windToZ * dist + crossZ * wave;

      const bowW = 0.85;
      const bowH = 0.55;
      // Two opposing triangles forming a crisp little ribbon bow!
      const base = 12 + b * 6;
      const setV = (idx, x, y, z) => {
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
      };
      setV(base + 0, bx, by, bz);
      setV(base + 1, bx - crossX * bowW, by + bowH, bz - crossZ * bowW);
      setV(base + 2, bx - crossX * bowW, by - bowH, bz - crossZ * bowW);

      setV(base + 3, bx, by, bz);
      setV(base + 4, bx + crossX * bowW, by + bowH, bz + crossZ * bowW);
      setV(base + 5, bx + crossX * bowW, by - bowH, bz + crossZ * bowW);
    }

    kiteGeom.getAttribute('position').needsUpdate = true;
    kiteGeom.computeVertexNormals();

    // Update wind-bowed catenary string from dry beach sand up to kite bridle
    for (let i = 0; i <= STRING_SEGS; i++) {
      const u = i / STRING_SEGS;
      const sag = Math.sin(u * Math.PI) * 5.2;
      const windBow = Math.sin(u * Math.PI) * 3.6;
      strPositions[i * 3] = lerp(anchorX, cenX, u) + windToX * windBow;
      strPositions[i * 3 + 1] = lerp(anchorY + 0.6, cenY, u) - sag;
      strPositions[i * 3 + 2] = lerp(anchorZ, cenZ, u) + windToZ * windBow;
    }
    strGeom.getAttribute('position').needsUpdate = true;
  }

  return {
    kiteMesh,
    stringLine,
    update,
    getPos: () => kitePos,
    anchorPos,
  };
}

/**
 * 3 staggered LAX departing jets in 1 single InstancedMesh (1 draw call!).
 */
function createLaxPlanes(terrain) {
  const parts = [];

  // Clean low-poly swept-wing airliner silhouette (facing -Z, wings along +/-X, scale ~1.0 = ~36m airliner)
  const fuse = new THREE.CylinderGeometry(1.45, 1.25, 29, 8);
  fuse.rotateX(Math.PI * 0.5);
  colorize(fuse, '#ece8df');
  parts.push(fuse);

  const nose = new THREE.ConeGeometry(1.45, 5.5, 8);
  nose.rotateX(-Math.PI * 0.5);
  nose.translate(0, -0.1, -17.2);
  colorize(nose, '#f2eee6');
  parts.push(nose);

  const tailCone = new THREE.ConeGeometry(1.25, 6.2, 8);
  tailCone.rotateX(Math.PI * 0.5);
  tailCone.translate(0, 0.35, 17.5);
  colorize(tailCone, '#e6e1d7');
  parts.push(tailCone);

  // Swept main wings (left & right)
  for (const side of [-1, 1]) {
    const wing = new THREE.BoxGeometry(17.5, 0.52, 4.6);
    wing.rotateY(side * -0.44);
    wing.rotateZ(side * 0.08);
    wing.translate(side * 8.4, -0.2, 1.5);
    colorize(wing, '#ded9cf');
    parts.push(wing);

    // Underwing turbofan nacelle
    const eng = new THREE.CylinderGeometry(0.92, 0.82, 3.8, 7);
    eng.rotateX(Math.PI * 0.5);
    eng.translate(side * 5.6, -1.35, -1.0);
    colorize(eng, '#7a838e');
    parts.push(eng);

    // Swept horizontal tailplane
    const stab = new THREE.BoxGeometry(6.2, 0.32, 2.3);
    stab.rotateY(side * -0.46);
    stab.translate(side * 3.1, 0.6, 15.8);
    colorize(stab, '#dad4ca');
    parts.push(stab);
  }

  // Tall muted coastal-navy vertical stabilizer
  const fin = new THREE.BoxGeometry(0.45, 6.2, 4.6);
  fin.rotateX(-0.34);
  fin.translate(0, 3.3, 15.6);
  colorize(fin, '#31445c');
  parts.push(fin);

  const planeGeom = mergeGeometries(parts);
  const planeMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const COUNT = 3;
  const mesh = new THREE.InstancedMesh(planeGeom, planeMat, COUNT);
  mesh.name = 'laxDepartures';
  mesh.frustumCulled = false;

  // Real LAX departure runways: 24L (33.948, -118.408) & 25R (33.937, -118.404)
  const r24L = latLonToWorld(33.948, -118.408);
  const r25R = latLonToWorld(33.937, -118.404);
  const runways = [
    { x: r24L.x, z: r24L.z, y: Math.max(30, sampleElev(terrain, r24L.x, r24L.z) + 5) },
    { x: r25R.x, z: r25R.z, y: Math.max(30, sampleElev(terrain, r25R.x, r25R.z) + 5) },
    { x: r24L.x, z: r24L.z, y: Math.max(30, sampleElev(terrain, r24L.x, r24L.z) + 5) },
  ];

  // Staggered phases so one aircraft is always actively crossing over Dockweiler Beach / Santa Monica Bay
  const cycleSec = 108;
  const phaseOffsets = [0.22, 0.56, 0.89];

  const planeStates = Array.from({ length: COUNT }, () => ({
    pos: new THREE.Vector3(),
    heading: 262 * DEG2RAD,
    pitch: 6 * DEG2RAD,
    bank: 0,
    fwd: new THREE.Vector3(-1, 0, 0),
    right: new THREE.Vector3(0, 0, -1),
    life: 0,
  }));

  const dummy = new THREE.Object3D();
  dummy.rotation.order = 'YXZ';

  function update(simTime) {
    for (let i = 0; i < COUNT; i++) {
      const rw = runways[i];
      const u = ((simTime / cycleSec) + phaseOffsets[i]) % 1.0; // 0..1 along departure corridor
      const tFlight = u * cycleSec;

      // Ground speed ramps cleanly from 82 m/s at liftoff to 132 m/s climbing out over the bay
      const distTotal = 84 * tFlight + 0.24 * tFlight * tFlight; // ~0 .. 11,900m

      // Base LAX departure heading ~262° WSW; once ~4km offshore (~6.5km from runway), gentle left bank southward over ocean!
      const baseHdg = 262 * DEG2RAD;
      const turnStart = 6400;
      const turnProgress = clamp((distTotal - turnStart) / 4800, 0, 1);
      const smoothTurn = turnProgress * turnProgress * (3 - 2 * turnProgress);
      const heading = baseHdg - smoothTurn * (38 * DEG2RAD); // curves gently toward ~224° SW oceanic airway

      // Integrate curved path analytically (exact smooth curve!)
      const straightD = Math.min(distTotal, turnStart);
      const curvedD = Math.max(0, distTotal - turnStart);
      const midHdg = baseHdg - smoothTurn * 0.5 * (38 * DEG2RAD);

      const px = rw.x + Math.sin(baseHdg) * straightD + Math.sin(midHdg) * curvedD;
      const pz = rw.z - Math.cos(baseHdg) * straightD - Math.cos(midHdg) * curvedD;

      // ~6° realistic climb angle over Dockweiler Beach & Santa Monica Bay
      const climbAngle = (5.8 + 0.7 * (1 - u)) * DEG2RAD;
      const py = rw.y + Math.tan(climbAngle) * distTotal;

      // Left (port) bank during southward oceanic turn
      const bank = -Math.sin(turnProgress * Math.PI) * 0.24;

      dummy.position.set(px, py, pz);
      dummy.rotation.set(climbAngle, -heading, -bank, 'YXZ');
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const st = planeStates[i];
      st.pos.set(px, py, pz);
      st.heading = heading;
      st.pitch = climbAngle;
      st.bank = bank;
      st.life = u;
      st.fwd.set(Math.sin(heading) * Math.cos(climbAngle), Math.sin(climbAngle), -Math.cos(heading) * Math.cos(climbAngle));
      st.right.set(Math.cos(heading), 0, Math.sin(heading));
    }

    mesh.instanceMatrix.needsUpdate = true;
  }

  return { mesh, update, states: planeStates };
}

/**
 * El Segundo Dunes coastal buckwheat shrubs (1 InstancedMesh = 1 draw call)
 * + shimmering cobalt-blue El Segundo blue butterflies (1 dynamic THREE.Mesh = 1 draw call).
 */
function createDunesEcosystem(terrain, quality, rng) {
  const center = latLonToWorld(33.9415, -118.4385);
  const centerY = sampleElev(terrain, center.x, center.z);
  const centerPos = new THREE.Vector3(center.x, centerY + 4.0, center.z);

  const isLite = quality === 'lite';
  const shrubCount = isLite ? 44 : 88;
  const butterflyCount = isLite ? 22 : 48;

  // 1. Coastal buckwheat shrubs (soft mounded multi-lobe tuft geometry)
  const shrubParts = [];
  const mainMound = new THREE.DodecahedronGeometry(1.45, 0);
  mainMound.scale(1.35, 0.42, 1.2);
  mainMound.translate(0, 0.28, 0);
  colorize(mainMound, '#ffffff');
  shrubParts.push(mainMound);

  const sideMound = new THREE.DodecahedronGeometry(1.05, 0);
  sideMound.scale(1.2, 0.38, 1.05);
  sideMound.translate(0.95, 0.22, 0.55);
  colorize(sideMound, '#ece8de');
  shrubParts.push(sideMound);

  const shrubGeom = mergeGeometries(shrubParts);
  const shrubMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const buckwheatMesh = new THREE.InstancedMesh(shrubGeom, shrubMat, shrubCount);
  buckwheatMesh.name = 'coastalBuckwheat';

  const palette = [
    new THREE.Color('#8a987e'), // silvery coastal sage
    new THREE.Color('#77876f'), // dusty dune sage
    new THREE.Color('#b69e94'), // pale dusty heather buckwheat bloom
    new THREE.Color('#9e957d'), // dry coastal grass-ochre
    new THREE.Color('#c2ada0'), // sun-bleached buckwheat umbel
  ];

  const dummy = new THREE.Object3D();
  const shrubCoords = [];

  for (let i = 0; i < shrubCount; i++) {
    // Organic elliptical scatter along the dune crest (NW-SE aligned with coast)
    const angle = rng() * TAU;
    const rad = Math.pow(rng(), 0.62) * 165;
    const lx = Math.cos(angle) * rad * 0.72;
    const lz = Math.sin(angle) * rad * 1.25;
    const rot = -0.32;
    const sx = center.x + lx * Math.cos(rot) - lz * Math.sin(rot);
    const sz = center.z + lx * Math.sin(rot) + lz * Math.cos(rot);
    const sy = sampleElev(terrain, sx, sz);

    const sc = 0.8 + rng() * 1.15;
    dummy.position.set(sx, sy - 0.12, sz);
    dummy.rotation.set(0, rng() * TAU, 0);
    dummy.scale.set(sc, sc * (0.65 + rng() * 0.35), sc);
    dummy.updateMatrix();
    buckwheatMesh.setMatrixAt(i, dummy.matrix);
    buckwheatMesh.setColorAt(i, palette[i % palette.length]);

    shrubCoords.push({ x: sx, y: sy, z: sz });
  }
  buckwheatMesh.instanceMatrix.needsUpdate = true;
  if (buckwheatMesh.instanceColor) buckwheatMesh.instanceColor.needsUpdate = true;

  // 2. El Segundo Blue Butterflies (48 Full / 22 Lite) in 1 single dynamic fluttering mesh!
  // Each butterfly = 4 triangles (2 forewings + 2 hindwings = 12 verts)
  const VERTS_PER_BF = 12;
  const bfPos = new Float32Array(butterflyCount * VERTS_PER_BF * 3);
  const bfCol = new Float32Array(butterflyCount * VERTS_PER_BF * 3);

  const cCobalt = new THREE.Color('#2a72f6');
  const cSkyBlue = new THREE.Color('#5ca4ff');
  const cRim = new THREE.Color('#f4efe2');

  const bfMeta = [];
  for (let i = 0; i < butterflyCount; i++) {
    const home = shrubCoords[i % shrubCoords.length];
    bfMeta.push({
      hx: home.x + (rng() - 0.5) * 18,
      hy: home.y,
      hz: home.z + (rng() - 0.5) * 18,
      rx: 6.5 + rng() * 14.0,
      rz: 6.5 + rng() * 14.0,
      altBase: 1.5 + rng() * 7.8,
      altAmp: 0.9 + rng() * 2.2,
      speed: 0.34 + rng() * 0.32,
      phase: rng() * TAU,
      flapHz: 6.8 + rng() * 3.0,
      scale: 0.42 + rng() * 0.24, // Poetic slightly-larger-than-life shimmer so visible from gull flight!
    });

    const base = i * VERTS_PER_BF;
    // Left forewing (0,1,2), Left hindwing (3,4,5), Right forewing (6,7,8), Right hindwing (9,10,11)
    const vCols = [
      cCobalt, cSkyBlue, cRim,
      cCobalt, cRim, cSkyBlue,
      cCobalt, cSkyBlue, cRim,
      cCobalt, cRim, cSkyBlue,
    ];
    for (let k = 0; k < VERTS_PER_BF; k++) {
      bfCol[(base + k) * 3] = vCols[k].r;
      bfCol[(base + k) * 3 + 1] = vCols[k].g;
      bfCol[(base + k) * 3 + 2] = vCols[k].b;
    }
  }

  const bfGeom = new THREE.BufferGeometry();
  bfGeom.setAttribute('position', new THREE.BufferAttribute(bfPos, 3));
  bfGeom.setAttribute('color', new THREE.BufferAttribute(bfCol, 3));

  const bfMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    fog: true,
  });

  const butterflyMesh = new THREE.Mesh(bfGeom, bfMat);
  butterflyMesh.name = 'elSegundoBlueButterflies';
  butterflyMesh.frustumCulled = false;

  function update(simTime) {
    for (let i = 0; i < butterflyCount; i++) {
      const m = bfMeta[i];
      const a = simTime * m.speed + m.phase;

      // Graceful figure-8 Lissajous current above the buckwheat dunes
      const bx = m.hx + Math.sin(a) * m.rx;
      const bz = m.hz + Math.sin(a * 2.0) * m.rz * 0.55;
      const dx = Math.cos(a) * m.rx * m.speed;
      const dz = Math.cos(a * 2.0) * m.rz * 1.1 * m.speed;
      const hdg = Math.atan2(dx, -dz);

      const ground = sampleElev(terrain, bx, bz);
      const by = ground + m.altBase + Math.sin(a * 1.7 + i) * m.altAmp;

      // Rapid shimmering wing flutter
      const flapAngle = Math.sin(simTime * m.flapHz * TAU + m.phase) * 1.05 + 0.15;
      const cF = Math.cos(flapAngle) * m.scale;
      const sF = Math.sin(flapAngle) * m.scale;

      const sinH = Math.sin(hdg);
      const cosH = Math.cos(hdg);

      const base = i * VERTS_PER_BF;
      const put = (slot, lx, ly, lz) => {
        const idx = base + slot;
        bfPos[idx * 3] = bx + lx * cosH - lz * sinH;
        bfPos[idx * 3 + 1] = by + ly;
        bfPos[idx * 3 + 2] = bz + lx * sinH + lz * cosH;
      };

      const sc = m.scale;
      // Left forewing
      put(0, 0, 0, -0.1 * sc);
      put(1, -1.15 * cF, 1.15 * sF, -0.65 * sc);
      put(2, -0.95 * cF, 0.95 * sF, 0.12 * sc);
      // Left hindwing
      put(3, 0, 0, 0.08 * sc);
      put(4, -0.85 * cF, 0.85 * sF, 0.15 * sc);
      put(5, -0.55 * cF, 0.55 * sF, 0.72 * sc);
      // Right forewing
      put(6, 0, 0, -0.1 * sc);
      put(7, 1.15 * cF, 1.15 * sF, -0.65 * sc);
      put(8, 0.95 * cF, 0.95 * sF, 0.12 * sc);
      // Right hindwing
      put(9, 0, 0, 0.08 * sc);
      put(10, 0.85 * cF, 0.85 * sF, 0.15 * sc);
      put(11, 0.55 * cF, 0.55 * sF, 0.72 * sc);
    }

    bfGeom.getAttribute('position').needsUpdate = true;
  }

  return {
    buckwheatMesh,
    butterflyMesh,
    update,
    centerPos,
  };
}

/**
 * Weathered sea-red offshore iron bell buoy (1 draw call).
 */
function createBellBuoyMesh() {
  const parts = [];

  // Sea-red floating drum base
  const hull = new THREE.CylinderGeometry(1.9, 1.55, 1.9, 10);
  hull.translate(0, 0.45, 0);
  colorize(hull, '#b43e32');
  parts.push(hull);

  // Dark weathered iron skirt
  const skirt = new THREE.CylinderGeometry(2.05, 1.9, 0.35, 10);
  skirt.translate(0, 1.45, 0);
  colorize(skirt, '#3d3f44');
  parts.push(skirt);

  // 4 tapered iron lattice tower legs
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * TAU + Math.PI * 0.25;
    const leg = new THREE.CylinderGeometry(0.11, 0.14, 4.4, 5);
    leg.rotateZ(0.17);
    leg.rotateY(a);
    leg.translate(Math.cos(a) * 0.88, 3.55, Math.sin(a) * 0.88);
    colorize(leg, '#a3382d');
    parts.push(leg);
  }

  // Brass maritime bell suspended inside tower
  const bell = new THREE.ConeGeometry(0.55, 0.85, 8);
  bell.translate(0, 3.2, 0);
  colorize(bell, '#c99b44');
  parts.push(bell);

  // Top lantern platform & beacon lens
  const topRing = new THREE.CylinderGeometry(0.68, 0.76, 0.38, 8);
  topRing.translate(0, 5.75, 0);
  colorize(topRing, '#3a3d42');
  parts.push(topRing);

  const lens = new THREE.CylinderGeometry(0.28, 0.28, 0.55, 8);
  lens.translate(0, 6.2, 0);
  colorize(lens, '#49c48a');
  parts.push(lens);

  const geom = mergeGeometries(parts);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = 'offshoreBellBuoy';
  return mesh;
}

// ============================================================================
// MAIN EXPORT: createLandmarks(scene, terrain, quality = 'full')
// ============================================================================

export function createLandmarks(scene, terrain, quality = 'full') {
  const rng = mulberry32(20260418);
  const root = new THREE.Group();
  root.name = 'coastalLandmarks';

  // ------------------------------------------------------------------
  // 1. Merged Static Painted Coastal Architecture (1 draw call)
  //    Pier + Roundhouse + Dockweiler Fire Ring + Cottage + El Segundo Jetty
  // ------------------------------------------------------------------
  const staticParts = [];
  const pierInfo = buildManhattanPierParts(terrain, staticParts, rng);
  const firePos = buildDockweilerFireParts(terrain, staticParts, rng);
  const porchInfo = buildPorchCottageParts(terrain, staticParts, rng);
  const jettyInfo = buildElSegundoJettyParts(terrain, staticParts, rng);

  const staticMesh = new THREE.Mesh(
    mergeGeometries(staticParts),
    new THREE.MeshLambertMaterial({ vertexColors: true })
  );
  staticMesh.name = 'staticCoastalLandmarks';
  root.add(staticMesh);

  // ------------------------------------------------------------------
  // 2. Shared Glow & Lantern Billboard Batch (1 draw call)
  //    Slots:
  //      0..1: Manhattan Beach Pier golden lamp core + soft dusk halo
  //      2..3: Always-on Porch Light honey-gold bulb + steady halo
  //      4..6: Dockweiler Fire flickering amber-coral heart + lick + halo
  //      7:    Offshore Bell Buoy emerald maritime dusk lantern
  //      8..19: 3 LAX jets × 4 lights (landing light, port red, stbd green, white strobe)
  // ------------------------------------------------------------------
  const glowTex = createGlowTexture();
  const glowBatch = createBillboardBatch(20, glowTex, { additive: true, fogFactor: 0.42 });
  glowBatch.mesh.name = 'landmarkGlows';
  root.add(glowBatch.mesh);

  // ------------------------------------------------------------------
  // 3. Shared Ground/Ocean Painted Decals (1 draw call)
  //    Slot 0: Dockweiler Fire glowing sand ember pool
  //    Slot 1: Offshore Whale expanding white foam ring
  //    Slots 2..5: El Segundo Jetty surf foam kisses
  // ------------------------------------------------------------------
  const ringTex = createRingDecalTexture();
  const decalBatch = createDecalBatch(6, ringTex);
  decalBatch.mesh.name = 'landmarkDecals';
  root.add(decalBatch.mesh);

  // ------------------------------------------------------------------
  // 4. Shared Soft Painted Mist & Smoke Puffs (1 draw call)
  //    Slots 0..17:  Dockweiler woodsmoke leaning inland with wind (18 puffs)
  //    Slots 18..31: Offshore gray whale feathery mist spout (14 puffs)
  //    Slots 32..49: Faint LAX jet sunlit/twilight vapor wisps (18 puffs)
  // ------------------------------------------------------------------
  const mistTex = createMistPuffTexture();
  const mistBatch = createBillboardBatch(50, mistTex, { additive: false, fogFactor: 0.78 });
  mistBatch.mesh.name = 'landmarkMistAndSmoke';
  root.add(mistBatch.mesh);

  // ------------------------------------------------------------------
  // 5..12. Dynamic Landmark Meshes (8 draw calls total)
  // ------------------------------------------------------------------
  const pelicans = createPelicanFlock(terrain);
  root.add(pelicans.mesh); // Draw call 5

  const whaleRaw = latLonToWorld(33.896, -118.462);
  const whalePos = new THREE.Vector3(whaleRaw.x, 0, whaleRaw.z);
  const whaleMesh = createWhaleMesh();
  whaleMesh.position.copy(whalePos);
  whaleMesh.rotation.y = 0.25;
  root.add(whaleMesh); // Draw call 6

  const kite = createKite(terrain);
  root.add(kite.kiteMesh);   // Draw call 7
  root.add(kite.stringLine); // Draw call 8

  const planes = createLaxPlanes(terrain);
  root.add(planes.mesh); // Draw call 9

  const dunes = createDunesEcosystem(terrain, quality, rng);
  root.add(dunes.buckwheatMesh); // Draw call 10
  root.add(dunes.butterflyMesh); // Draw call 11

  const buoyRaw = latLonToWorld(33.910, -118.445);
  const buoyPos = new THREE.Vector3(buoyRaw.x, 0, buoyRaw.z);
  const buoyMesh = createBellBuoyMesh();
  buoyMesh.position.copy(buoyPos);
  root.add(buoyMesh); // Draw call 12

  if (scene) {
    scene.add(root);
  }

  // Exact draw call count verification (12 <= 16!)
  const DRAW_STATS = {
    staticArchitecture: 1,
    glowsAndLanterns: 1,
    groundAndSurfDecals: 1,
    smokeSpoutAndVapor: 1,
    pelicans: 1,
    grayWhale: 1,
    kiteAndRibbon: 1,
    kiteString: 1,
    laxPlanes: 1,
    coastalBuckwheat: 1,
    blueButterflies: 1,
    bellBuoy: 1,
    total: 12,
  };

  // State shared between update() and audio/cue queries
  let whaleSpoutStrength = 0;

  // ------------------------------------------------------------------
  // Quiet Single-Line Cue System (strictly <= 1 line, cooldown, 5.5s fade)
  // ------------------------------------------------------------------
  const CUE_DURATION = 5.5;
  const CUE_COOLDOWN = 44.0;
  let activeCue = null; // { id, text, startedAt, duration }
  const lastCueTime = new Map();

  function getCueCandidates() {
    return [
      {
        id: 'pier',
        text: 'Manhattan Beach Pier. The lamp at the end is on.',
        pos: pierInfo.lampPos,
        radius: 380,
      },
      {
        id: 'pelicans',
        text: 'Pelicans, low over the water. You could join them.',
        pos: pelicans.getCenter(),
        radius: 320,
      },
      {
        id: 'whale',
        text: 'A spout, far out past the shelf.',
        pos: whalePos,
        radius: 500 + whaleSpoutStrength * 140,
      },
      {
        id: 'kite',
        text: 'A kite, tugging hard on the sea breeze.',
        pos: kite.getPos(),
        radius: 270,
      },
      {
        id: 'planes',
        text: 'Out of the airport, climbing west over the bay.',
        pos: null, // Computed dynamically from nearest jet
        radius: 560,
      },
      {
        id: 'fire',
        text: 'Woodsmoke from a fire on Dockweiler Beach.',
        pos: firePos,
        radius: 300,
      },
      {
        id: 'dunes',
        text: 'The dunes where the blue butterflies live.',
        pos: dunes.centerPos,
        radius: 350,
      },
      {
        id: 'porch',
        text: 'One porch light on the hill, always left on.',
        pos: porchInfo.lightPos,
        radius: 300,
      },
    ];
  }

  const visibleSince = new Map();
  const projTmp = new THREE.Vector3();

  function isVisibleInCamera(worldPt, camera) {
    if (!camera || !worldPt) return true;
    projTmp.copy(worldPt).project(camera);
    // Must be in front of camera (ndc.z in [0, 1]) and comfortably inside the visible frame (not clipped at edge)
    return (
      projTmp.z > 0.0 &&
      projTmp.z < 1.0 &&
      Math.abs(projTmp.x) <= 0.68 &&
      projTmp.y >= -0.64 &&
      projTmp.y <= 0.64
    );
  }

  function getActiveCue(gullPos, elapsed = 0, camera = null) {
    // Handle elapsed reset (e.g., film playback restart)
    if (activeCue && elapsed < activeCue.startedAt) {
      activeCue = null;
      lastCueTime.clear();
      visibleSince.clear();
    }

    // If a cue is currently visible, maintain its smooth fade envelope
    if (activeCue) {
      const age = elapsed - activeCue.startedAt;
      if (age < activeCue.duration) {
        const fadeIn = smoothstep(0, 0.65, age);
        const fadeOut = 1.0 - smoothstep(activeCue.duration - 0.9, activeCue.duration, age);
        return {
          id: activeCue.id,
          text: activeCue.text,
          opacity: clamp(fadeIn * fadeOut, 0, 1),
          age,
          duration: activeCue.duration,
        };
      }
      activeCue = null;
    }

    if (!gullPos) return null;

    // Never name anything until it is clearly in front of you inside the visible frame!
    const candidates = getCueCandidates();
    let best = null;
    let bestScore = Infinity;

    for (const c of candidates) {
      const prev = lastCueTime.get(c.id);
      if (prev !== undefined && elapsed - prev < CUE_COOLDOWN) {
        visibleSince.delete(c.id);
        continue;
      }

      // For whale spout, only show the line when the spout is actually rising into view!
      if (c.id === 'whale' && whaleSpoutStrength < 0.25) {
        visibleSince.delete(c.id);
        continue;
      }

      let d = Infinity;
      let targetPt = c.pos;
      if (c.id === 'planes') {
        targetPt = null;
        for (const st of planes.states) {
          if (camera && !isVisibleInCamera(st.pos, camera)) continue;
          const pd = Math.hypot(gullPos.x - st.pos.x, gullPos.y - st.pos.y, gullPos.z - st.pos.z);
          if (pd < d) {
            d = pd;
            targetPt = st.pos;
          }
        }
      } else if (c.pos) {
        d = Math.hypot(gullPos.x - c.pos.x, (gullPos.y - c.pos.y) * 0.65, gullPos.z - c.pos.z);
      }

      const inFrame = targetPt && d <= c.radius && isVisibleInCamera(targetPt, camera);
      if (!inFrame) {
        visibleSince.delete(c.id);
        continue;
      }

      // Require the landmark to remain clearly visible on screen for at least 0.35s before speaking
      if (!visibleSince.has(c.id)) {
        visibleSince.set(c.id, elapsed);
        continue;
      }
      if (elapsed - visibleSince.get(c.id) < 0.35) continue;

      const normDist = d / c.radius;
      if (normDist < bestScore) {
        bestScore = normDist;
        best = c;
      }
    }

    if (best) {
      activeCue = {
        id: best.id,
        text: best.text,
        startedAt: elapsed,
        duration: CUE_DURATION,
      };
      lastCueTime.set(best.id, elapsed);
      visibleSince.delete(best.id);
      return {
        id: activeCue.id,
        text: activeCue.text,
        opacity: 0.02,
        age: 0,
        duration: CUE_DURATION,
      };
    }

    return null;
  }

  // ------------------------------------------------------------------
  // Audio Proximity Hints
  // ------------------------------------------------------------------
  function getAudioHints(gullPos) {
    if (!gullPos) {
      return {
        planeDist: Infinity,
        fireDist: Infinity,
        buoyDist: Infinity,
        whaleDist: Infinity,
        whaleSpouting: whaleSpoutStrength,
        pelicanDist: Infinity,
        pierDist: Infinity,
        kiteDist: Infinity,
        dunesDist: Infinity,
        porchDist: Infinity,
      };
    }

    let planeDist = Infinity;
    for (const st of planes.states) {
      const d = Math.hypot(gullPos.x - st.pos.x, gullPos.y - st.pos.y, gullPos.z - st.pos.z);
      if (d < planeDist) planeDist = d;
    }

    const dist3 = (p) => Math.hypot(gullPos.x - p.x, gullPos.y - p.y, gullPos.z - p.z);

    return {
      planeDist,
      fireDist: dist3(firePos),
      buoyDist: dist3(buoyPos),
      whaleDist: dist3(whalePos),
      whaleSpouting: whaleSpoutStrength,
      pelicanDist: dist3(pelicans.getCenter()),
      pierDist: dist3(pierInfo.lampPos),
      kiteDist: dist3(kite.getPos()),
      dunesDist: dist3(dunes.centerPos),
      porchDist: dist3(porchInfo.lightPos),
    };
  }

  // ------------------------------------------------------------------
  // Per-Frame Update
  // ------------------------------------------------------------------
  const tmpFogColor = new THREE.Color('#c9d5df');

  function update(dtRaw, elapsed = 0, ctx = {}) {
    const dt = clamp(Number.isFinite(dtRaw) ? dtRaw : 0.016, 0.0005, 0.05);
    const simTime = ctx.filmTime != null && Number.isFinite(ctx.filmTime) ? ctx.filmTime : elapsed;

    const tideM = Number.isFinite(ctx.tideM) ? ctx.tideM : 0.65;
    const windSpeedMs = Number.isFinite(ctx.windSpeedMs) ? ctx.windSpeedMs : 5.5;
    const windFromDeg = Number.isFinite(ctx.windFromDeg) ? ctx.windFromDeg : 255;
    const sunAltDeg = Number.isFinite(ctx.sunAltDeg) ? ctx.sunAltDeg : 12;
    const duskGlow = Number.isFinite(ctx.cityLightIntensity)
      ? clamp(ctx.cityLightIntensity, 0, 1.2)
      : smoothstep(14, -4, sunAltDeg);

    if (ctx.fogColor) {
      if (ctx.fogColor.isColor) tmpFogColor.copy(ctx.fogColor);
      else tmpFogColor.set(ctx.fogColor);
    }
    const fogDensity = Number.isFinite(ctx.fogDensity) ? ctx.fogDensity : 0.000045;

    // Wind vector (direction wind blows TO in world XZ)
    const windToRad = ((windFromDeg + 180) % 360) * DEG2RAD;
    const windToX = Math.sin(windToRad);
    const windToZ = -Math.cos(windToRad);

    // Warm sunset/daylight tint for mist & smoke
    const warmLight = smoothstep(-6, 12, sunAltDeg) * (1.0 - smoothstep(12, 35, sunAltDeg));
    const dayLight = smoothstep(-8, 10, sunAltDeg);

    // ----------------------------------------------------------------
    // 1. Manhattan Beach Pier Golden Lamp (glow slots 0..1)
    // ----------------------------------------------------------------
    const pierIntensity = lerp(0.45, 1.15, duskGlow);
    const pierFlicker = 0.96 + Math.sin(simTime * 2.1) * 0.04;
    const lp = pierInfo.lampPos;
    glowBatch.setInstance(0, lp.x, lp.y, lp.z, 3.4 * pierIntensity, 3.4 * pierIntensity, 1.0, 0.92, 0.68, 0.95 * pierIntensity * pierFlicker);
    glowBatch.setInstance(1, lp.x, lp.y, lp.z, 13.5 * (0.65 + duskGlow * 0.7), 13.5 * (0.65 + duskGlow * 0.7), 0.98, 0.72, 0.34, 0.58 * pierIntensity * pierFlicker);

    // ----------------------------------------------------------------
    // 2. One Porch Light That's Always On (glow slots 2..3)
    //    Visible softly even in bright afternoon; rich honey-gold at twilight/night!
    // ----------------------------------------------------------------
    const porchStrength = lerp(0.62, 1.18, duskGlow);
    const pp = porchInfo.lightPos;
    glowBatch.setInstance(2, pp.x, pp.y, pp.z, 2.3 * porchStrength, 2.3 * porchStrength, 1.0, 0.91, 0.64, 0.95 * porchStrength);
    glowBatch.setInstance(3, pp.x, pp.y, pp.z, 9.2 * (0.72 + duskGlow * 0.58), 9.2 * (0.72 + duskGlow * 0.58), 0.98, 0.76, 0.36, 0.56 * porchStrength);

    // ----------------------------------------------------------------
    // 3. Dockweiler Beach Fire: Flame (glow slots 4..6), Ember Pool (decal 0), Woodsmoke (mist 0..17)
    // ----------------------------------------------------------------
    const f1 = Math.sin(simTime * 7.3) * 0.12 + Math.sin(simTime * 13.1) * 0.08;
    const f2 = Math.cos(simTime * 9.7) * 0.14;
    const fireGlowBoost = lerp(0.82, 1.25, duskGlow);
    glowBatch.setInstance(
      4,
      firePos.x + f2 * 0.35,
      firePos.y + 1.35 + f1 * 0.4,
      firePos.z,
      3.4 + f1 * 1.1,
      4.4 + f1 * 1.6,
      1.0, 0.62, 0.24, 0.92 * fireGlowBoost
    );
    glowBatch.setInstance(
      5,
      firePos.x + windToX * 0.35 + f1 * 0.4,
      firePos.y + 2.45 + f2 * 0.45,
      firePos.z + windToZ * 0.35,
      2.3,
      3.1 + f2 * 0.9,
      0.98, 0.42, 0.22, 0.72 * fireGlowBoost
    );
    glowBatch.setInstance(
      6,
      firePos.x,
      firePos.y + 1.6,
      firePos.z,
      11.5 * fireGlowBoost,
      11.5 * fireGlowBoost,
      0.95, 0.48, 0.20, 0.44 * fireGlowBoost
    );

    // Glowing ember pool painted onto dry Dockweiler sand around the fire ring
    const emberScale = 12.5 + f1 * 2.2;
    decalBatch.setDecal(
      0,
      firePos.x,
      firePos.y + 0.12,
      firePos.z,
      emberScale,
      emberScale,
      simTime * 0.08,
      0.96, 0.46, 0.18,
      lerp(0.28, 0.62, duskGlow) * (0.9 + f1 * 0.5)
    );

    // Soft rising ribbon of pale woodsmoke leaning inland with the onshore wind (mist slots 0..17)
    const smokeDrift = clamp(windSpeedMs, 2.5, 12.0) * 2.2;
    const smokeR = lerp(0.68, 0.90, dayLight) + warmLight * 0.08;
    const smokeG = lerp(0.66, 0.87, dayLight) + warmLight * 0.02;
    const smokeB = lerp(0.70, 0.86, dayLight) - warmLight * 0.04;
    for (let i = 0; i < 18; i++) {
      const life = ((simTime * 0.11) + i / 18) % 1.0;
      const sway = Math.sin(simTime * 1.4 + i * 1.7) * (0.6 + life * 3.8);
      const sx = firePos.x + windToX * Math.pow(life, 1.12) * smokeDrift * 3.2 - windToZ * sway;
      const sy = firePos.y + 1.6 + life * 38.0;
      const sz = firePos.z + windToZ * Math.pow(life, 1.12) * smokeDrift * 3.2 + windToX * sway;
      const puffSize = 2.6 + life * 12.5;
      const puffAlpha = Math.sin(life * Math.PI) * (1.0 - life * 0.42) * 0.36;
      mistBatch.setInstance(i, sx, sy, sz, puffSize, puffSize * 0.92, smokeR, smokeG, smokeB, puffAlpha);
    }

    // ----------------------------------------------------------------
    // 4. Offshore Gray Whale & Feathery Spout (whaleMesh, decal 1, mist 18..31)
    //    Deterministic ~13s cycle synced smoothly with filmTime!
    // ----------------------------------------------------------------
    const WHALE_PERIOD = 13.0;
    const whaleCycle = (simTime + 2.4) % WHALE_PERIOD;
    // Surfaces during 0..5.2s, spouts strongly during 0.5..4.4s
    const surfaceEnv = whaleCycle < 5.2 ? Math.sin((whaleCycle / 5.2) * Math.PI) : 0;
    const whaleSwell = Math.sin(simTime * 1.1 + 0.8) * 0.35;
    whalePos.y = tideM - 1.55 + surfaceEnv * 2.75 + whaleSwell;
    whaleMesh.position.copy(whalePos);
    whaleMesh.rotation.x = whaleCycle < 5.2 ? ((whaleCycle / 5.2) - 0.5) * 0.36 : 0;
    whaleMesh.visible = surfaceEnv > 0.01;

    // Expanding white foam ring on ocean surface around whale (decal slot 1)
    if (whaleCycle < 7.2) {
      const ringT = whaleCycle / 7.2;
      const ringSize = 10 + ringT * 34;
      const ringAlpha = Math.sin(ringT * Math.PI) * (1.0 - ringT * 0.35) * 0.52;
      decalBatch.setDecal(1, whalePos.x, tideM + 0.14, whalePos.z, ringSize, ringSize, ringT * 0.5, 0.96, 0.97, 0.98, ringAlpha);
    } else {
      decalBatch.setDecal(1, 0, -5000, 0, 0, 0, 0, 1, 1, 1, 0);
    }

    // Tall feathery mist spout rising 12m into the light & drifting downwind (mist slots 18..31)
    whaleSpoutStrength = (whaleCycle > 0.4 && whaleCycle < 4.6)
      ? Math.sin(((whaleCycle - 0.4) / 4.2) * Math.PI)
      : 0;

    const spoutR = lerp(0.75, 0.98, dayLight) + warmLight * 0.05;
    const spoutG = lerp(0.78, 0.97, dayLight) + warmLight * 0.01;
    const spoutB = lerp(0.84, 0.97, dayLight) - warmLight * 0.05;
    for (let i = 0; i < 14; i++) {
      const slot = 18 + i;
      const puffStart = 0.45 + (i / 14) * 1.65;
      const age = whaleCycle - puffStart;
      const lifeDur = 2.9;
      if (age > 0 && age < lifeDur) {
        const u = age / lifeDur;
        const sideV = (i % 2 === 0 ? 1 : -1) * u * 2.1; // Delicate heart/V-shaped gray whale blow
        const height = Math.pow(u, 0.65) * 13.5;
        const drift = Math.pow(u, 1.3) * clamp(windSpeedMs, 2.5, 11) * 1.9;
        const wx = whalePos.x + 0.5 + windToX * drift - windToZ * sideV;
        const wy = tideM + 1.4 + height;
        const wz = whalePos.z - 2.6 + windToZ * drift + windToX * sideV;
        const pSize = 1.8 + u * 6.8;
        const pAlpha = Math.sin(u * Math.PI) * 0.54;
        mistBatch.setInstance(slot, wx, wy, wz, pSize, pSize * 1.15, spoutR, spoutG, spoutB, pAlpha);
      } else {
        mistBatch.setInstance(slot, 0, -5000, 0, 0, 0, 1, 1, 1, 0);
      }
    }

    // ----------------------------------------------------------------
    // 5. El Segundo Jetty Surf Foam Kisses (decal slots 2..5)
    // ----------------------------------------------------------------
    for (let j = 0; j < 4; j++) {
      const frac = 0.25 + j * 0.22;
      const pulse = 0.5 + 0.5 * Math.sin(simTime * 1.25 - j * 1.35);
      const side = j % 2 === 0 ? 1 : -1;
      const fx = jettyInfo.startPos.x + jettyInfo.dirX * jettyInfo.length * frac + jettyInfo.perpX * side * 7.5;
      const fz = jettyInfo.startPos.z + jettyInfo.dirZ * jettyInfo.length * frac + jettyInfo.perpZ * side * 7.5;
      const fSize = 15 + pulse * 8.5;
      decalBatch.setDecal(2 + j, fx, tideM + 0.12, fz, fSize, fSize * 1.35, 0.35 + j * 0.4, 0.96, 0.96, 0.95, 0.24 + pulse * 0.24);
    }

    // ----------------------------------------------------------------
    // 6. Offshore Bell Buoy Rocking in Swell + Green Dusk Lantern (glow slot 7)
    // ----------------------------------------------------------------
    const buoyWave = Math.sin(simTime * 1.32 + 0.4);
    const buoyWave2 = Math.cos(simTime * 1.05 - 0.6);
    buoyPos.y = tideM + buoyWave * 0.38;
    buoyMesh.position.copy(buoyPos);
    buoyMesh.rotation.z = buoyWave * 0.14;
    buoyMesh.rotation.x = buoyWave2 * 0.10;

    // Gentle 4.2s coastal green flash brightening warmly at dusk
    const blinkCycle = (simTime % 4.2) / 4.2;
    const blinkOn = blinkCycle < 0.22 ? Math.sin((blinkCycle / 0.22) * Math.PI) : 0.12;
    const buoyLightStrength = lerp(0.18, 1.05, duskGlow) * (0.28 + 0.72 * blinkOn);
    const blX = buoyPos.x - Math.sin(buoyMesh.rotation.z) * 6.2;
    const blY = buoyPos.y + 6.2;
    const blZ = buoyPos.z + Math.sin(buoyMesh.rotation.x) * 6.2;
    glowBatch.setInstance(7, blX, blY, blZ, 4.8 * (0.6 + duskGlow * 0.5), 4.8 * (0.6 + duskGlow * 0.5), 0.34, 0.96, 0.64, 0.78 * buoyLightStrength);

    // ----------------------------------------------------------------
    // 7. Departing LAX Aircraft + Lights (glow slots 8..19) + Faint Vapor (mist 32..49)
    // ----------------------------------------------------------------
    planes.update(simTime);
    const navBoost = lerp(0.62, 1.25, duskGlow);
    const vaporR = lerp(0.74, 0.97, dayLight) + warmLight * 0.08;
    const vaporG = lerp(0.74, 0.95, dayLight) + warmLight * 0.01;
    const vaporB = lerp(0.80, 0.96, dayLight) - warmLight * 0.07;

    for (let i = 0; i < planes.states.length; i++) {
      const st = planes.states[i];
      const baseGlow = 8 + i * 4;

      // Forward warm landing lights shining over Santa Monica Bay
      const landX = st.pos.x + st.fwd.x * 16;
      const landY = st.pos.y + st.fwd.y * 16 - 1.0;
      const landZ = st.pos.z + st.fwd.z * 16;
      glowBatch.setInstance(baseGlow + 0, landX, landY, landZ, 18 * navBoost, 18 * navBoost, 1.0, 0.93, 0.76, 0.82 * navBoost);

      // Port red wingtip light
      const portX = st.pos.x - st.right.x * 16.5;
      const portY = st.pos.y + 0.4;
      const portZ = st.pos.z - st.right.z * 16.5;
      glowBatch.setInstance(baseGlow + 1, portX, portY, portZ, 8.0 * navBoost, 8.0 * navBoost, 1.0, 0.24, 0.18, 0.78 * navBoost);

      // Starboard green wingtip light
      const stbdX = st.pos.x + st.right.x * 16.5;
      const stbdY = st.pos.y + 0.4;
      const stbdZ = st.pos.z + st.right.z * 16.5;
      glowBatch.setInstance(baseGlow + 2, stbdX, stbdY, stbdZ, 8.0 * navBoost, 8.0 * navBoost, 0.24, 1.0, 0.56, 0.78 * navBoost);

      // Soft periodic white wingtip strobe every 1.45s
      const strobePhase = (simTime + i * 0.51) % 1.45;
      const strobeOn = strobePhase < 0.14 ? Math.sin((strobePhase / 0.14) * Math.PI) : 0;
      glowBatch.setInstance(
        baseGlow + 3,
        stbdX, stbdY + 0.4, stbdZ,
        14 * strobeOn, 14 * strobeOn,
        0.98, 0.99, 1.0, 0.85 * strobeOn
      );

      // Subtle trailing condensation/vapor ribbon (6 wisps per aircraft -> mist slots 32..49)
      const baseMist = 32 + i * 6;
      for (let w = 0; w < 6; w++) {
        const backDist = 34 + w * 46;
        const vx = st.pos.x - st.fwd.x * backDist;
        const vy = st.pos.y - st.fwd.y * backDist;
        const vz = st.pos.z - st.fwd.z * backDist;
        const wFade = (1.0 - w / 6) * smoothstep(0.05, 0.18, st.life) * (1.0 - smoothstep(0.88, 1.0, st.life));
        const wSize = 9.0 + w * 4.5;
        mistBatch.setInstance(baseMist + w, vx, vy, vz, wSize, wSize * 0.72, vaporR, vaporG, vaporB, wFade * 0.16);
      }
    }

    // ----------------------------------------------------------------
    // 8. Pelicans, Kite & El Segundo Blue Butterflies
    // ----------------------------------------------------------------
    pelicans.update(dt, simTime, tideM, ctx.gullPos, ctx.gullHeading, ctx.filmTime ?? null);
    kite.update(simTime, windToX, windToZ, windSpeedMs);
    dunes.update(simTime);

    // Flush instanced GPU buffers
    glowBatch.flush(tmpFogColor, fogDensity);
    decalBatch.flush(tmpFogColor, fogDensity);
    mistBatch.flush(tmpFogColor, fogDensity);
  }

  // Prime initial pose so positions & cues are immediately valid on frame 0
  update(0.016, 0, {});

  return {
    group: root,
    update,
    getActiveCue,
    getAudioHints,
    getDrawStats: () => ({ ...DRAW_STATS }),
    positions: {
      pierEnd: pierInfo.endPos,
      pierLamp: pierInfo.lampPos,
      fire: firePos,
      porchLight: porchInfo.lightPos,
      whale: whalePos,
      kiteAnchor: kite.anchorPos,
      dunes: dunes.centerPos,
      jettyEnd: jettyInfo.endPos,
      buoy: buoyPos,
    },
  };
}
