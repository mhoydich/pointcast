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

function wrapAngle(a) {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
}

/**
 * Lightweight local geometry merger preserving position, normal, and vertex color.
 */
function mergeGeometries(geoms) {
  let totalVerts = 0;
  let totalIdx = 0;
  const normalized = [];

  for (const raw of geoms) {
    const g = raw.index ? raw.toNonIndexed() : raw;
    const pos = g.getAttribute('position');
    if (!pos) continue;
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    const norm = g.getAttribute('normal');
    const col = g.getAttribute('color');
    const count = pos.count;
    normalized.push({ pos, norm, col, count });
    totalVerts += count;
    totalIdx += count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const item of normalized) {
    positions.set(item.pos.array, offset * 3);
    normals.set(item.norm.array, offset * 3);
    if (item.col) {
      colors.set(item.col.array, offset * 3);
    } else {
      for (let i = 0; i < item.count; i++) {
        colors[(offset + i) * 3] = 1;
        colors[(offset + i) * 3 + 1] = 1;
        colors[(offset + i) * 3 + 2] = 1;
      }
    }
    offset += item.count;
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return out;
}

function colorizeGeometry(geom, hexColor) {
  const c = new THREE.Color(hexColor);
  const count = geom.getAttribute('position').count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

/**
 * Builds the streamlined matte-cream body, head, golden-ochre bill, eyes,
 * tucked webbed feet, and fanned white tail of a Western Gull as 1 merged mesh.
 */
function buildGullBodyGeometry() {
  const parts = [];

  // 1. Sculpted fuselage + head via profiled cross-section rings along Z (-0.82 head -> +0.58 tail root)
  // Nose faces -Z, tail faces +Z.
  const stations = [
    // [z, yCenter, halfWidth, halfHeightTop, halfHeightBot, mantleBlend]
    [-0.78, 0.055, 0.014, 0.018, 0.015, 0.0],  // forehead / bill base
    [-0.71, 0.095, 0.088, 0.082, 0.068, 0.0],  // crown
    [-0.60, 0.088, 0.105, 0.092, 0.082, 0.0],  // back of head
    [-0.47, 0.042, 0.095, 0.075, 0.085, 0.08], // graceful neck
    [-0.30, 0.018, 0.165, 0.120, 0.145, 0.35], // chest / shoulders
    [-0.10, 0.010, 0.205, 0.140, 0.170, 0.65], // mid torso (deep breast)
    [0.14,  0.012, 0.180, 0.125, 0.140, 0.55], // aft torso
    [0.36,  0.018, 0.125, 0.088, 0.090, 0.25], // rump taper
    [0.54,  0.022, 0.072, 0.042, 0.040, 0.05], // tail root
    [0.60,  0.022, 0.028, 0.014, 0.014, 0.0],  // tail base cap
  ];

  const radialSegs = 12;
  const ringVerts = radialSegs + 1;
  const positions = [];
  const colors = [];
  const indices = [];

  const cCream = new THREE.Color('#fffdf8');
  const cPearl = new THREE.Color('#ffffff');
  const cWarmBelly = new THREE.Color('#f7f2e8');
  const cMantle = new THREE.Color('#8697a8');
  const tmpCol = new THREE.Color();

  for (let i = 0; i < stations.length; i++) {
    const [z, yc, rx, ryTop, ryBot, mantle] = stations[i];
    for (let j = 0; j <= radialSegs; j++) {
      const a = (j / radialSegs) * TAU;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = ca * rx;
      const y = yc + (sa >= 0 ? sa * ryTop : sa * ryBot);
      positions.push(x, y, z);

      // Soft gouache plumage shading: ivory breast, pearl crown, gull-grey saddle on upper back
      if (sa > 0.25 && mantle > 0.01) {
        const dorsal = smoothstep(0.25, 0.85, sa) * mantle;
        tmpCol.copy(cCream).lerp(cMantle, dorsal);
      } else if (sa < -0.2) {
        tmpCol.copy(cCream).lerp(cWarmBelly, smoothstep(-0.2, -0.9, sa) * 0.55);
      } else {
        tmpCol.copy(z < -0.45 ? cPearl : cCream);
      }
      colors.push(tmpCol.r, tmpCol.g, tmpCol.b);
    }
  }

  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * ringVerts + j;
      const b = a + 1;
      const c = (i + 1) * ringVerts + j;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const bodyGeom = new THREE.BufferGeometry();
  bodyGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  bodyGeom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  bodyGeom.setIndex(indices);
  bodyGeom.computeVertexNormals();
  parts.push(bodyGeom);

  // 2. Clean fanned white tail (slightly arched feather wedge from z=+0.48 to +1.00)
  const tailSegs = 6;
  const tailPos = [];
  const tailCol = [];
  const tailIdx = [];
  const tailBaseY = 0.025;
  const tailTipY = 0.012;
  const cTailTip = new THREE.Color('#faf6ee');

  for (let i = 0; i <= tailSegs; i++) {
    const u = i / tailSegs; // 0..1 left to right
    const s = (u - 0.5) * 2; // -1..1
    const arch = (1 - s * s) * 0.022;
    const xBase = s * 0.075;
    const xTip = s * 0.30;
    const zTip = 0.99 - s * s * 0.095;

    // Top surface pair
    tailPos.push(xBase, tailBaseY + 0.012 + arch * 0.5, 0.48);
    tailCol.push(cCream.r, cCream.g, cCream.b);
    tailPos.push(xTip, tailTipY + 0.005 + arch, zTip);
    tailCol.push(cTailTip.r, cTailTip.g, cTailTip.b);
  }
  for (let i = 0; i < tailSegs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    // Upper side
    tailIdx.push(a, b, c, b, d, c);
    // Lower side (explicit double-faced for consistent Lambert lighting)
    tailIdx.push(a, c, b, b, c, d);
  }
  const tailGeom = new THREE.BufferGeometry();
  tailGeom.setAttribute('position', new THREE.Float32BufferAttribute(tailPos, 3));
  tailGeom.setAttribute('color', new THREE.Float32BufferAttribute(tailCol, 3));
  tailGeom.setIndex(tailIdx);
  tailGeom.computeVertexNormals();
  parts.push(tailGeom);

  // 3. Golden-ochre Western Gull bill (slightly hooked) + tiny red gonys spot
  const billMain = new THREE.ConeGeometry(0.036, 0.25, 7);
  billMain.rotateX(-Math.PI / 2);
  billMain.scale(0.82, 1.05, 1.0);
  billMain.translate(0, 0.052, -0.89);
  colorizeGeometry(billMain, '#dfa036');
  parts.push(billMain);

  const gonysSpot = new THREE.SphereGeometry(0.017, 6, 5);
  gonysSpot.translate(0, 0.036, -0.945);
  colorizeGeometry(gonysSpot, '#c64636');
  parts.push(gonysSpot);

  // 4. Tiny charcoal-ink eyes
  for (const side of [-1, 1]) {
    const eye = new THREE.SphereGeometry(0.016, 6, 5);
    eye.translate(side * 0.072, 0.095, -0.705);
    colorizeGeometry(eye, '#22262c');
    parts.push(eye);
  }

  // 5. Subtle tucked ochre feet beneath tail base
  for (const side of [-1, 1]) {
    const foot = new THREE.BoxGeometry(0.028, 0.014, 0.14);
    foot.translate(side * 0.052, -0.052, 0.44);
    colorizeGeometry(foot, '#c98f46');
    parts.push(foot);
  }

  return mergeGeometries(parts);
}

/**
 * Builds one articulated deformable gull wing mesh (side = -1 left, +1 right)
 * with rest-pose parameters stored so updatePose() smoothly animates camber,
 * wrist-lag flapping, ridge-lift upward flex, speed sweep, and water folding
 * in 1 single draw call per wing.
 */
function buildGullWing(side, material) {
  const spanSegs = 11; // 0 = shoulder root, 1 = wingtip
  const chordSegs = 4; // 0 = leading edge, 1 = trailing edge

  const cols = spanSegs + 1;
  const rows = chordSegs + 1;
  const halfVerts = cols * rows;
  const totalVerts = halfVerts * 2; // top surface + bottom surface for crisp upper/lower plumage colors

  const positions = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);
  const restMeta = new Float32Array(totalVerts * 4); // [s, c, isTop (1/-1), thickness]
  const indices = [];

  const cMantle = new THREE.Color('#8a9aa9');
  const cMidCovert = new THREE.Color('#708192');
  const cPrimary = new THREE.Color('#14181f');
  const cCream = new THREE.Color('#fffdf8');
  const cUnderWing = new THREE.Color('#fbf7ee');
  const cUnderTip = new THREE.Color('#2c323c');
  const tmpCol = new THREE.Color();

  for (let face = 0; face < 2; face++) {
    const isTop = face === 0 ? 1 : -1;
    const base = face * halfVerts;

    for (let i = 0; i <= spanSegs; i++) {
      const s = i / spanSegs; // 0..1 root to tip
      for (let j = 0; j <= chordSegs; j++) {
        const c = j / chordSegs; // 0..1 leading to trailing
        const idx = base + i * rows + j;

        // Airfoil thickness profile (fuller near root & 30% chord, knife-thin at tip & trailing edge)
        const chordThick = Math.sin(Math.pow(c, 0.72) * Math.PI);
        const spanThick = (1 - s * 0.82) * 0.048;
        const thick = chordThick * spanThick;

        restMeta[idx * 4] = s;
        restMeta[idx * 4 + 1] = c;
        restMeta[idx * 4 + 2] = isTop;
        restMeta[idx * 4 + 3] = thick;

        // Crisp Western Gull plumage: clean slate-gray coverts, crisp ink-black wingtips with white mirror, bright white trailing edge
        if (isTop > 0) {
          if (s > 0.60) {
            const tipBlend = smoothstep(0.58, 0.74, s);
            tmpCol.copy(cMidCovert).lerp(cPrimary, tipBlend);
            if (s > 0.86 && s < 0.95 && c > 0.22 && c < 0.62) {
              tmpCol.lerp(cCream, 0.65);
            }
          } else {
            tmpCol.copy(cMantle).lerp(cMidCovert, s / 0.60);
          }
          // Bright white trailing edge band (classic gull contrast)
          if (c > 0.68 && s < 0.76) {
            tmpCol.lerp(cCream, smoothstep(0.68, 0.94, c) * (1 - smoothstep(0.60, 0.76, s)));
          }
        } else {
          // Bright white underwing with dark charcoal primary tips
          tmpCol.copy(cUnderWing);
          if (s > 0.64) {
            tmpCol.lerp(cUnderTip, smoothstep(0.64, 0.90, s) * (0.52 + 0.48 * (1 - c * 0.35)));
          }
        }

        colors[idx * 3] = tmpCol.r;
        colors[idx * 3 + 1] = tmpCol.g;
        colors[idx * 3 + 2] = tmpCol.b;
      }
    }

    for (let i = 0; i < spanSegs; i++) {
      for (let j = 0; j < chordSegs; j++) {
        const a = base + i * rows + j;
        const b = a + 1;
        const c = a + rows;
        const d = c + 1;
        // Ensure outward normals for both left/right and top/bottom
        const flip = (side > 0) !== (isTop > 0);
        if (!flip) {
          indices.push(a, b, c, b, d, c);
        } else {
          indices.push(a, c, b, b, c, d);
        }
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.setIndex(indices);

  const mesh = new THREE.Mesh(geom, material);
  mesh.castShadow = false;
  mesh.receiveShadow = false;

  return { mesh, geom, restMeta, totalVerts, side };
}

/**
 * Creates a graceful, sunlit hand-painted gouache Western Gull (3 meshes total:
 * body+tail+bill, left articulated wing, right articulated wing).
 */
export function createGullMesh() {
  const group = new THREE.Group();
  group.name = 'westernGull';
  group.rotation.order = 'YXZ';
  group.scale.setScalar(1.38);

  const gullUniforms = {
    uSunDir: { value: new THREE.Vector3(-0.85, 0.22, 0.45).normalize() },
    uSunLightColor: { value: new THREE.Color('#ffd9a6') },
    uSunGlowColor: { value: new THREE.Color('#ffcb88') },
    uAmbientSky: { value: new THREE.Color('#9db5cc') },
    uAmbientGround: { value: new THREE.Color('#66615d') },
    uSunIntensity: { value: 0.72 },
  };

  // Custom gouache sunlit feather shader (exact sRGB pigments catching warm sun + rim highlight!)
  const matteMat = new THREE.ShaderMaterial({
    uniforms: gullUniforms,
    vertexShader: /* glsl */ `
      attribute vec3 color;
      varying vec3 vCol;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        // Convert linear Three.js vertex colors back to bright sRGB gouache pigment space
        vCol = pow(max(color, vec3(0.0)), vec3(1.0 / 2.2));
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision mediump float;
      uniform vec3 uSunDir;
      uniform vec3 uSunLightColor;
      uniform vec3 uSunGlowColor;
      uniform vec3 uAmbientSky;
      uniform vec3 uAmbientGround;
      uniform float uSunIntensity;
      varying vec3 vCol;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vec3 n = normalize(vWorldNormal);
        vec3 v = normalize(cameraPosition - vWorldPos);
        float ndl = dot(n, uSunDir);
        float wrap = clamp((ndl + 0.42) / 1.42, 0.0, 1.0);
        float hemi = 0.5 + 0.5 * n.y;
        vec3 ambient = mix(uAmbientGround, uAmbientSky, hemi) * 0.92;
        vec3 direct = uSunLightColor * (wrap * uSunIntensity * 1.15);
        // Sunlit feather edge catch-light (especially luminous on white head, tail & wing edges!)
        float sunSide = clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
        float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4) * sunSide * clamp(uSunIntensity * 1.25, 0.0, 1.0);
        float luma = dot(vCol, vec3(0.299, 0.587, 0.114));
        vec3 lit = vCol * (ambient + direct) + uSunGlowColor * rim * (0.18 + 0.34 * luma);
        // Soft sunlit highlight shoulder so bright white gull feathers glow cleanly without clipping flat
        lit = lit / (1.0 + max(lit - vec3(0.95), vec3(0.0)) * 0.55);
        gl_FragColor = vec4(clamp(lit, 0.0, 1.0), 1.0);
      }
    `,
  });

  function setRawSRGB(col, hex) {
    const h = hex.startsWith('#') ? hex.slice(1) : hex;
    const n = parseInt(h, 16);
    col.setRGB(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, THREE.LinearSRGBColorSpace);
  }

  function updateLight({ sunDir, palette }) {
    gullUniforms.uSunDir.value.set(sunDir[0], sunDir[1], sunDir[2]).normalize();
    setRawSRGB(gullUniforms.uSunLightColor.value, palette.sunLightColor);
    setRawSRGB(gullUniforms.uSunGlowColor.value, palette.sunGlowColor);
    setRawSRGB(gullUniforms.uAmbientSky.value, palette.ambientSkyColor);
    setRawSRGB(gullUniforms.uAmbientGround.value, palette.ambientGroundColor);
    gullUniforms.uSunIntensity.value = palette.sunIntensity * 0.42;
  }

  const bodyMesh = new THREE.Mesh(buildGullBodyGeometry(), matteMat);
  bodyMesh.name = 'gullBody';
  group.add(bodyMesh);

  const leftWing = buildGullWing(-1, matteMat);
  leftWing.mesh.name = 'gullLeftWing';
  const rightWing = buildGullWing(1, matteMat);
  rightWing.mesh.name = 'gullRightWing';
  group.add(leftWing.mesh);
  group.add(rightWing.mesh);

  let smoothFold = 0;
  let smoothLift = 0;
  let smoothSweep = 0;
  let lastT = -1;

  function deformWing(wing, params) {
    const {
      t,
      flapEnv,
      flapTheta,
      liftFlex,
      speedSweep,
      fold,
      bankAsym,
    } = params;

    const pos = wing.geom.getAttribute('position');
    const arr = pos.array;
    const meta = wing.restMeta;
    const side = wing.side;
    const halfSpan = 1.56; // ~3.25m poetic wingspan with body root

    for (let k = 0; k < wing.totalVerts; k++) {
      const s = meta[k * 4];
      const c = meta[k * 4 + 1];
      const isTop = meta[k * 4 + 2];
      const thick = meta[k * 4 + 3];

      // Chord length tapers smoothly from broad root to slender primary tip
      const rootChord = 0.56;
      const chord = rootChord * (1.0 - 0.16 * s - 0.62 * Math.pow(s, 1.95));

      // Natural gull wing planform sweep: forward slightly toward wrist (s=0.42), then swept gracefully aft
      const wristForward = Math.sin(Math.min(1, s / 0.45) * Math.PI * 0.5) * -0.14;
      const outerSweep = Math.pow(Math.max(0, s - 0.36) / 0.64, 1.45) * (0.44 + speedSweep * 0.22);
      const leadingZ = -0.26 + wristForward + outerSweep;

      // Natural gull M-dihedral: inner wing rises gently to wrist, outer wing arches softly down
      const innerRise = Math.sin(Math.min(1, s / 0.45) * Math.PI * 0.5) * 0.15;
      const outerArch = -Math.pow(Math.max(0, s - 0.40) / 0.60, 1.35) * 0.14;

      // Graceful flapping wave with spanwise phase lag (wrist leads, primaries trail fluidly)
      const lagPhase = flapTheta - s * 1.18;
      const flapAmp = (0.04 + 0.56 * Math.pow(s, 1.12)) * flapEnv;
      const flapY = Math.sin(lagPhase) * flapAmp;
      // Slight inward arc foreshortening at flap extremes
      const flapSpanPull = 1.0 - Math.abs(Math.sin(lagPhase)) * 0.08 * flapEnv * s;

      // Gentle breathing micro-motion while soaring + upward aeroelastic flex in bluff ridge lift
      const breatheY = Math.sin(t * 1.9 + s * 1.2) * 0.018 * s * (1 - fold);
      const ridgeY = liftFlex * s * s * 0.30;
      const bankTrimY = bankAsym * side * s * 0.05;

      // Airfoil camber & washout twist (plus aeroelastic pitch twist during downstroke)
      const camber = Math.sin(c * Math.PI) * (0.048 * (1 - s * 0.55) + 0.025 * liftFlex);
      const flapTwist = -Math.cos(lagPhase) * 0.16 * flapEnv * s * (c - 0.3);

      // Open-wing coordinates (wing root tucked seamlessly inside mantle torso)
      const openX = side * (0.075 + s * (halfSpan + 0.065) * flapSpanPull);
      const openY = 0.055 + innerRise + outerArch + flapY + breatheY + ridgeY + bankTrimY + camber + flapTwist + isTop * thick;
      const openZ = leadingZ + c * chord;

      // Folded-on-water coordinates (wings sweep cleanly back & hug the flanks)
      const foldX = side * (0.11 + Math.sin(s * Math.PI * 0.85) * 0.085);
      const foldY = 0.065 + (1 - c) * 0.045 - s * 0.04 + isTop * thick * 0.7;
      const foldZ = -0.18 + s * 0.96 + c * 0.22 * (1 - s * 0.5);

      arr[k * 3] = lerp(openX, foldX, fold);
      arr[k * 3 + 1] = lerp(openY, foldY, fold);
      arr[k * 3 + 2] = lerp(openZ, foldZ, fold);
    }

    pos.needsUpdate = true;
    wing.geom.computeVertexNormals();
  }

  function updatePose(t = 0, state = {}) {
    const dt = lastT >= 0 ? clamp(t - lastT, 0, 0.1) : 0.016;
    lastT = t;

    const flapPhase = clamp(state.flapPhase ?? 0, 0, 1);
    const bank = state.bank ?? 0;
    const speed = state.speed ?? 68;
    const onWaterTarget = state.onWater ? 1 : 0;
    const liftTarget = clamp(state.lift ?? 0, 0, 1.4);

    const kFold = 1 - Math.exp(-dt * 6.5);
    const kLift = 1 - Math.exp(-dt * 5.0);
    smoothFold = lerp(smoothFold, onWaterTarget, kFold);
    smoothLift = lerp(smoothLift, liftTarget * (1 - smoothFold), kLift);
    smoothSweep = lerp(smoothSweep, clamp((speed - 68) / 30, -0.25, 1.0) * (1 - smoothFold), kLift);

    // 2 smooth wingbeats across flapPhase 0..1 with seamless sine envelope
    const isFlapping = flapPhase > 0.001 && flapPhase < 0.999;
    const flapEnv = isFlapping ? Math.sin(flapPhase * Math.PI) * (1 - smoothFold) : 0;
    const flapTheta = flapPhase * TAU * 2.0;

    // Gentle body counter-bob during wingbeats
    bodyMesh.position.y = isFlapping ? -Math.sin(flapTheta) * 0.045 * flapEnv : 0;

    const params = {
      t,
      flapEnv,
      flapTheta,
      liftFlex: smoothLift,
      speedSweep: smoothSweep,
      fold: smoothFold,
      bankAsym: clamp(bank, -0.8, 0.8),
    };

    deformWing(leftWing, params);
    deformWing(rightWing, params);
  }

  // Initialize geometry in rest gliding pose
  updatePose(0, { flapPhase: 0, bank: 0, pitch: 0, speed: 68, onWater: false, lift: 0 });

  return {
    group,
    updatePose,
    updateLight,
    drawCalls: 3,
  };
}

/**
 * Subtle painted coastal wind-lift wisps (1 single THREE.LineSegments = 1 draw call)
 * that appear gently along the bluff face whenever the gull catches ridge lift.
 */
function createLiftWisps() {
  const WISP_COUNT = 18;
  const SEGMENTS_PER_WISP = 4;
  const VERTEX_COUNT = WISP_COUNT * SEGMENTS_PER_WISP * 2;

  const positions = new Float32Array(VERTEX_COUNT * 3);
  const colors = new Float32Array(VERTEX_COUNT * 3);

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    fog: true,
  });

  const lines = new THREE.LineSegments(geom, mat);
  lines.name = 'ridgeLiftWisps';
  lines.frustumCulled = false;
  lines.visible = false;

  // Deterministic seed offsets around the gull
  const seeds = [];
  for (let i = 0; i < WISP_COUNT; i++) {
    const angle = (i / WISP_COUNT) * TAU + (i % 3) * 0.37;
    const radius = 16 + ((i * 19.7) % 64);
    const phase = (i * 0.6180339) % 1;
    const length = 14 + ((i * 7.3) % 16);
    const heightBias = 6 + ((i * 11.1) % 34);
    seeds.push({ angle, radius, phase, length, heightBias });
  }

  const cCream = new THREE.Color('#fbf6ea');
  const cWarm = new THREE.Color('#f4ead4');

  function update(elapsed, gullPos, terrain, lift, windToX, windToZ, windSpeedMs) {
    const strength = smoothstep(0.22, 0.85, lift);
    if (strength <= 0.01) {
      lines.visible = false;
      mat.opacity = 0;
      return;
    }

    lines.visible = true;
    mat.opacity = strength * 0.42;

    const posAttr = geom.getAttribute('position');
    const colAttr = geom.getAttribute('color');
    const pArr = posAttr.array;
    const cArr = colAttr.array;

    const flowSpeed = clamp(windSpeedMs || 5.5, 3, 14) * 0.14;
    let v = 0;

    for (let i = 0; i < WISP_COUNT; i++) {
      const s = seeds[i];
      const life = (elapsed * flowSpeed + s.phase) % 1;
      const lifeFade = Math.sin(life * Math.PI);

      // Anchor wisp gently around the gull along the bluff face
      const baseX = gullPos.x + Math.cos(s.angle) * s.radius + windToX * (life - 0.5) * 34;
      const baseZ = gullPos.z + Math.sin(s.angle) * s.radius + windToZ * (life - 0.5) * 34;
      const groundY = terrain ? terrain.getElevation(baseX, baseZ) : 0;
      const baseY = Math.max(groundY + 5, gullPos.y - 16) + s.heightBias * 0.45 + life * 18;

      const col = i % 2 === 0 ? cCream : cWarm;

      for (let seg = 0; seg < SEGMENTS_PER_WISP; seg++) {
        const u0 = seg / SEGMENTS_PER_WISP;
        const u1 = (seg + 1) / SEGMENTS_PER_WISP;

        const x0 = baseX + windToX * u0 * s.length;
        const z0 = baseZ + windToZ * u0 * s.length;
        const y0 = baseY + Math.pow(u0, 1.15) * (7.5 + lift * 6.0) + Math.sin(elapsed * 2.2 + i + u0 * 3.1) * 0.9;

        const x1 = baseX + windToX * u1 * s.length;
        const z1 = baseZ + windToZ * u1 * s.length;
        const y1 = baseY + Math.pow(u1, 1.15) * (7.5 + lift * 6.0) + Math.sin(elapsed * 2.2 + i + u1 * 3.1) * 0.9;

        const fade0 = Math.sin(u0 * Math.PI) * lifeFade;
        const fade1 = Math.sin(u1 * Math.PI) * lifeFade;

        pArr[v * 3] = x0;
        pArr[v * 3 + 1] = y0;
        pArr[v * 3 + 2] = z0;
        cArr[v * 3] = col.r * (0.65 + 0.35 * fade0);
        cArr[v * 3 + 1] = col.g * (0.65 + 0.35 * fade0);
        cArr[v * 3 + 2] = col.b * (0.65 + 0.35 * fade0);
        v++;

        pArr[v * 3] = x1;
        pArr[v * 3 + 1] = y1;
        pArr[v * 3 + 2] = z1;
        cArr[v * 3] = col.r * (0.65 + 0.35 * fade1);
        cArr[v * 3 + 1] = col.g * (0.65 + 0.35 * fade1);
        cArr[v * 3 + 2] = col.b * (0.65 + 0.35 * fade1);
        v++;
      }
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  return { mesh: lines, update };
}

/**
 * Creates the Western Gull flight controller, bluff ridge-lift physics,
 * soft ground-effect & water touchdown behavior, and third-person chase camera.
 */
export function createFlightController(terrain, scene = null) {
  const gull = createGullMesh();
  const liftWisps = createLiftWisps();

  const rootGroup = new THREE.Group();
  rootGroup.name = 'flightSystem';
  rootGroup.add(gull.group);
  rootGroup.add(liftWisps.mesh);
  if (scene) {
    scene.add(rootGroup);
  }

  // Physics constants (poetic coastal scale)
  const START_X = -1150;
  const START_Z = 1100;
  const START_Y = 85;
  const START_HEADING = 342 * DEG2RAD; // NNW framing jetty, kite, Dockweiler fire, LAX, dunes & sunset horizon

  const SPEED_MIN = 58;
  const SPEED_CRUISE = 70;
  const SPEED_MAX = 95;
  const FLAP_DURATION = 0.85;
  const SOFT_BOUNDARY_INNER = 19500;
  const SOFT_BOUNDARY_MAX = 22000;

  // Live state
  const pos = new THREE.Vector3(START_X, START_Y, START_Z);
  let heading = START_HEADING;
  let pitch = -0.02;
  let bank = 0;
  let speed = SPEED_CRUISE;
  let vy = 0;
  let lift = 0;
  let onWater = false;
  let overWater = true;
  let groundY = -6;

  // Input smoothing
  let rawTurn = 0;
  let rawPitch = 0;
  let smoothTurn = 0;
  let smoothPitch = 0;

  // Flap state
  let flapTimer = -1; // < 0 means not flapping
  let flapPhase = 0;
  let pendingFlapEvent = false;
  let pendingWaterTouchEvent = false;
  let waterTakeoffCooldown = 0;

  // Modes
  let reducedMotion = false;
  let cameraOverride = null;

  // Chase camera vectors
  const cameraPos = new THREE.Vector3();
  const cameraLookAt = new THREE.Vector3();
  const desiredCamPos = new THREE.Vector3();
  const desiredLookAt = new THREE.Vector3();
  const camUp = new THREE.Vector3(0, 1, 0);
  let cameraInitialized = false;

  function sampleElev(x, z) {
    if (terrain && typeof terrain.getElevation === 'function') {
      return terrain.getElevation(x, z);
    }
    return 0;
  }

  function sampleNormal(x, z) {
    if (terrain && typeof terrain.getNormal === 'function') {
      return terrain.getNormal(x, z);
    }
    return { x: 0, y: 1, z: 0 };
  }

  function reset() {
    groundY = sampleElev(START_X, START_Z);
    pos.set(START_X, Math.max(START_Y, groundY + 26), START_Z);
    heading = START_HEADING;
    pitch = -0.02;
    bank = 0;
    speed = SPEED_CRUISE;
    vy = 0;
    lift = 0;
    onWater = false;
    overWater = groundY < 0.2;
    rawTurn = 0;
    rawPitch = 0;
    smoothTurn = 0;
    smoothPitch = 0;
    flapTimer = -1;
    flapPhase = 0;
    pendingFlapEvent = false;
    pendingWaterTouchEvent = false;
    waterTakeoffCooldown = 0;
    cameraInitialized = false;
    gull.group.position.copy(pos);
    gull.group.rotation.set(pitch, -heading, -bank, 'YXZ');
  }

  reset();

  function setSteer(turnInput = 0, pitchInput = 0) {
    rawTurn = clamp(Number.isFinite(turnInput) ? turnInput : 0, -1, 1);
    rawPitch = clamp(Number.isFinite(pitchInput) ? pitchInput : 0, -1, 1);
  }

  function flap() {
    // Allow responsive re-flap once past ~72% of previous 2-stroke cycle
    if (flapTimer < 0 || flapTimer > FLAP_DURATION * 0.72) {
      flapTimer = 0;
      pendingFlapEvent = true;
      if (onWater) {
        onWater = false;
        waterTakeoffCooldown = 1.1;
        vy = Math.max(vy, 10.5);
        pitch = Math.max(pitch, 0.20);
        speed = Math.max(speed, 44);
      } else {
        vy += 4.2;
        speed = Math.min(SPEED_MAX, speed + 6.5);
      }
    }
  }

  function setReducedMotion(enabled) {
    reducedMotion = Boolean(enabled);
  }

  /**
   * Deterministic override for the 20-second film playback.
   * Pass null (or call clearCameraOverride) to resume free flight.
   */
  function setCameraOverride(camPosArg, camLookAtArg, gullPosArg, gullHeadingArg, gullBankArg, flapPhaseArg) {
    if (!camPosArg) {
      cameraOverride = null;
      return;
    }
    cameraOverride = {
      camPos: new THREE.Vector3(camPosArg.x, camPosArg.y, camPosArg.z),
      camLookAt: camLookAtArg
        ? new THREE.Vector3(camLookAtArg.x, camLookAtArg.y, camLookAtArg.z)
        : new THREE.Vector3(gullPosArg?.x ?? pos.x, gullPosArg?.y ?? pos.y, gullPosArg?.z ?? pos.z),
      gullPos: gullPosArg ? new THREE.Vector3(gullPosArg.x, gullPosArg.y, gullPosArg.z) : null,
      gullHeading: gullHeadingArg,
      gullBank: gullBankArg ?? 0,
      flapPhase: flapPhaseArg ?? 0,
    };
  }

  function clearCameraOverride() {
    cameraOverride = null;
  }

  function applyCamera(camera) {
    if (!camera) return;
    camera.position.copy(cameraPos);
    camera.up.copy(camUp);
    camera.lookAt(cameraLookAt);
  }

  function buildStateSnapshot(tideM, flapEvent, waterTouchEvent) {
    const surfaceRef = Math.max(groundY, tideM);
    const altitudeM = Math.max(0, pos.y - surfaceRef);
    const airspeed = onWater
      ? 0.08
      : clamp((speed - (SPEED_MIN - 8)) / (SPEED_MAX - (SPEED_MIN - 8)), 0, 1);

    return {
      pos,
      heading,
      pitch,
      bank,
      speed,
      airspeed,
      altitudeM,
      groundY,
      lift,
      onWater,
      overWater,
      flapPhase,
      waterTouchEvent,
      flapEvent,
      cameraPos,
      cameraLookAt,
    };
  }

  function update(dtRaw, elapsed = 0, env = {}, camera = null) {
    const dt = clamp(Number.isFinite(dtRaw) ? dtRaw : 0.016, 0.0005, 0.05);
    const tideM = Number.isFinite(env.tideM) ? env.tideM : 0.6;
    const windSpeedMs = Number.isFinite(env.windSpeedMs) ? env.windSpeedMs : 5.5;
    const windFromDeg = Number.isFinite(env.windFromDeg) ? env.windFromDeg : 255;

    // Wind direction vector (where wind blows TO in world XZ)
    const windToRad = ((windFromDeg + 180) % 360) * DEG2RAD;
    const windToX = Math.sin(windToRad);
    const windToZ = -Math.cos(windToRad);

    // ------------------------------------------------------------------
    // Deterministic film playback override
    // ------------------------------------------------------------------
    if (cameraOverride) {
      if (cameraOverride.gullPos) {
        pos.copy(cameraOverride.gullPos);
      }
      if (Number.isFinite(cameraOverride.gullHeading)) {
        heading = cameraOverride.gullHeading;
      }
      bank = Number.isFinite(cameraOverride.gullBank) ? cameraOverride.gullBank : 0;
      flapPhase = clamp(cameraOverride.flapPhase ?? 0, 0, 1);
      pitch = 0.01;
      speed = SPEED_CRUISE;
      groundY = sampleElev(pos.x, pos.z);
      overWater = groundY < tideM - 0.3;
      onWater = overWater && pos.y <= tideM + 1.25;
      lift = 0.35;

      gull.group.position.copy(pos);
      gull.group.rotation.set(pitch, -heading, -bank, 'YXZ');
      gull.updatePose(elapsed, { flapPhase, bank, pitch, speed, onWater, lift });

      liftWisps.update(elapsed, pos, terrain, 0, windToX, windToZ, windSpeedMs);

      cameraPos.copy(cameraOverride.camPos);
      cameraLookAt.copy(cameraOverride.camLookAt);
      camUp.set(0, 1, 0);
      cameraInitialized = true;
      if (camera) applyCamera(camera);

      const state = buildStateSnapshot(tideM, false, false);
      return state;
    }

    // ------------------------------------------------------------------
    // Normal flight / reduced-motion coastal glide
    // ------------------------------------------------------------------
    const flapEvent = pendingFlapEvent;
    pendingFlapEvent = false;
    let waterTouchEvent = pendingWaterTouchEvent;
    pendingWaterTouchEvent = false;

    if (waterTakeoffCooldown > 0) {
      waterTakeoffCooldown = Math.max(0, waterTakeoffCooldown - dt);
    }

    // Smooth steering inputs
    const steerBlend = 1 - Math.exp(-dt * (reducedMotion ? 2.8 : 6.2));
    smoothTurn = lerp(smoothTurn, rawTurn, steerBlend);
    smoothPitch = lerp(smoothPitch, rawPitch, steerBlend);

    // Advance 2-stroke wingbeat cycle
    let flapLiftBoost = 0;
    if (flapTimer >= 0) {
      flapTimer += dt;
      if (flapTimer >= FLAP_DURATION) {
        flapTimer = -1;
        flapPhase = 0;
      } else {
        flapPhase = flapTimer / FLAP_DURATION;
        // Two smooth lift pulses aligned with the two downstrokes
        const envPulse = Math.sin(flapPhase * Math.PI);
        const beat = 0.65 + 0.35 * Math.max(0, -Math.cos(flapPhase * TAU * 2.0));
        flapLiftBoost = envPulse * beat * 11.5;
      }
    } else {
      flapPhase = 0;
    }

    const fwdX = Math.sin(heading);
    const fwdZ = -Math.cos(heading);

    groundY = sampleElev(pos.x, pos.z);
    overWater = groundY < tideM - 0.3;

    // ------------------------------------------------------------------
    // Bluff Ridge-Lift computation
    // ------------------------------------------------------------------
    const aglRaw = pos.y - Math.max(groundY, tideM);
    let targetLift = 0;

    if (!onWater && aglRaw > 4 && aglRaw < 155) {
      // Sample at gull, slightly ahead, and slightly inland/downwind (so soaring just seaward of the bluff lip catches ridge lift!)
      const n0 = sampleNormal(pos.x, pos.z);
      const n1 = sampleNormal(pos.x + fwdX * 36, pos.z + fwdZ * 36);
      const n2 = sampleNormal(pos.x + windToX * 55, pos.z + windToZ * 55);
      const d0 = n0.x * windToX + n0.z * windToZ;
      const d1 = n1.x * windToX + n1.z * windToZ;
      const d2 = n2.x * windToX + n2.z * windToZ;
      // Blend local slope with strongest adjacent west-facing bluff face
      const slopeDot = Math.min(d0 * 0.6 + d1 * 0.4, d2 * 0.85 + d0 * 0.15);

      // dot(normalXZ, windToXZ) < -0.12 means slope faces into the onshore wind (west-facing bluff!)
      if (slopeDot < -0.12) {
        const slopeStrength = clamp((-slopeDot - 0.12) / 0.14, 0, 1.25);
        const lowEnv = smoothstep(4, 14, aglRaw);
        const highEnv = 1.0 - smoothstep(80, 145, aglRaw);
        const windFactor = clamp(windSpeedMs / 4.6, 0.65, 1.5);
        targetLift = clamp(slopeStrength * lowEnv * highEnv * windFactor, 0, 1.35);
      }
    }

    lift = lerp(lift, targetLift, 1 - Math.exp(-dt * 3.6));

    // ------------------------------------------------------------------
    // Soft 22 km bay boundary return arc (no wall, no message)
    // ------------------------------------------------------------------
    const distFromOrigin = Math.hypot(pos.x, pos.z);
    let boundaryTurn = 0;
    if (distFromOrigin > SOFT_BOUNDARY_INNER) {
      const toHomeAngle = Math.atan2(-pos.x, pos.z); // heading toward (0,0) since fx=sin(h), fz=-cos(h)
      const angleDiff = wrapAngle(toHomeAngle - heading);
      const tBound = smoothstep(SOFT_BOUNDARY_INNER, SOFT_BOUNDARY_MAX, distFromOrigin);
      boundaryTurn = clamp(angleDiff * 0.85, -1, 1) * tBound * 1.15;
    }

    // ------------------------------------------------------------------
    // Reduced-motion peaceful overlook mode
    // ------------------------------------------------------------------
    if (reducedMotion) {
      onWater = false;
      bank = lerp(bank, 0, 1 - Math.exp(-dt * 6));
      pitch = lerp(pitch, 0, 1 - Math.exp(-dt * 6));
      const gentleTurn = (smoothTurn * 0.28 + boundaryTurn * 0.45);
      heading = wrapAngle(heading + gentleTurn * dt);
      speed = lerp(speed, 28, 1 - Math.exp(-dt * 3));

      const fx = Math.sin(heading);
      const fz = -Math.cos(heading);
      pos.x += fx * speed * dt;
      pos.z += fz * speed * dt;

      const aheadY = Math.max(
        sampleElev(pos.x, pos.z),
        sampleElev(pos.x + fx * 65, pos.z + fz * 65),
        tideM
      );
      const targetAlt = clamp(
        pos.y + smoothPitch * 18 * dt,
        aheadY + 26,
        240
      );
      pos.y = lerp(pos.y, Math.max(targetAlt, aheadY + 28), 1 - Math.exp(-dt * 2.5));
      vy = 0;
    } else if (onWater) {
      // ------------------------------------------------------------------
      // Floating calmly on the Pacific swell
      // ------------------------------------------------------------------
      if (smoothPitch > 0.28) {
        // Pulling up launches smoothly back into flight
        flap();
      } else {
        const targetWaterSpeed = 2.6 + clamp(windSpeedMs * 0.25, 0, 2.2);
        speed = lerp(speed, targetWaterSpeed, 1 - Math.exp(-dt * 3.0));
        heading = wrapAngle(heading + (smoothTurn * 0.65 + boundaryTurn * 0.35) * dt);
        bank = lerp(bank, 0, 1 - Math.exp(-dt * 6.0));

        const fx = Math.sin(heading);
        const fz = -Math.cos(heading);
        pos.x += (fx * speed + windToX * 0.8) * dt;
        pos.z += (fz * speed + windToZ * 0.8) * dt;

        // Gentle Pacific swell bob
        const swellPhase = elapsed * 1.45 + pos.x * 0.022 + pos.z * 0.015;
        const swell = Math.sin(swellPhase) * 0.26 + Math.sin(swellPhase * 1.7 + 1.1) * 0.11;
        const targetWaterY = tideM + 0.38 + swell;
        pos.y = lerp(pos.y, targetWaterY, 1 - Math.exp(-dt * 6.5));
        pitch = lerp(pitch, Math.cos(swellPhase) * 0.055, 1 - Math.exp(-dt * 5.0));
        vy = 0;

        // If surf carries gull onto dry sand, lift gently off
        const newGround = sampleElev(pos.x, pos.z);
        if (newGround >= tideM - 0.15) {
          flap();
        }
      }
    } else {
      // ------------------------------------------------------------------
      // Free coastal gliding physics
      // ------------------------------------------------------------------
      const turnRate = (smoothTurn * 0.88 + boundaryTurn * 0.72);
      heading = wrapAngle(heading + turnRate * dt);

      const targetBank = clamp(smoothTurn * 0.58 + boundaryTurn * 0.36, -0.68, 0.68);
      bank = lerp(bank, targetBank, 1 - Math.exp(-dt * 5.2));

      // Desired pitch from player input (-0.34 dive .. +0.34 climb)
      let targetPitch = smoothPitch * 0.34;
      // Add subtle upward nose ease when riding strong bluff lift
      targetPitch += lift * 0.075;

      // Soft ground-effect terrain cushion on land (cannot crash!)
      const fx = Math.sin(heading);
      const fz = -Math.cos(heading);
      const g0 = groundY;
      const g1 = sampleElev(pos.x + fx * 48, pos.z + fz * 48);
      const g2 = sampleElev(pos.x + fx * 98, pos.z + fz * 98);
      const maxLandAhead = Math.max(g0, g1, g2);

      if (maxLandAhead >= tideM - 0.3) {
        const clearAhead = pos.y - maxLandAhead;
        if (clearAhead < 24) {
          const cushion = 1.0 - smoothstep(7.0, 24.0, clearAhead);
          targetPitch = Math.max(targetPitch, 0.04 + cushion * 0.28);
        }
      }

      // Soft altitude ceiling (~340m) so the gull stays in coastal scale
      if (pos.y > 295) {
        const highFade = smoothstep(295, 355, pos.y);
        targetPitch = Math.min(targetPitch, 0.02 - highFade * 0.22);
      }

      pitch = lerp(pitch, clamp(targetPitch, -0.38, 0.40), 1 - Math.exp(-dt * 5.0));

      // Energy-aware coastal airspeed (diving accelerates up to 95 m/s, climbing eases toward 58 m/s)
      const targetSpeed = clamp(
        SPEED_CRUISE - pitch * 46 + lift * 4.5 + (flapTimer >= 0 ? 5.5 : 0),
        SPEED_MIN,
        SPEED_MAX
      );
      speed = lerp(speed, targetSpeed, 1 - Math.exp(-dt * 1.9));

      // Horizontal motion + gentle wind drift
      const horizSpeed = speed * Math.cos(pitch);
      pos.x += (fx * horizSpeed + windToX * windSpeedMs * 0.42) * dt;
      pos.z += (fz * horizSpeed + windToZ * windSpeedMs * 0.42) * dt;

      // Vertical velocity: pitch glide + bluff ridge lift + flap lift - natural gentle sink
      const bankSink = Math.abs(bank) * 0.65;
      const naturalSink = -(1.45 + bankSink + clamp((SPEED_CRUISE - speed) * 0.035, 0, 0.55));
      const ridgeUpdraft = lift * 7.8; // effortlessly overcomes -1.6..-2.2 m/s sink!
      const pitchVy = Math.sin(pitch) * speed * 0.42;

      const targetVy = pitchVy + naturalSink + ridgeUpdraft + flapLiftBoost;
      vy = lerp(vy, targetVy, 1 - Math.exp(-dt * 4.2));
      pos.y += vy * dt;

      // Re-sample ground at updated position for floor & water touchdown
      groundY = sampleElev(pos.x, pos.z);
      overWater = groundY < tideM - 0.3;

      if (!overWater) {
        // Cannot crash: smooth ground-effect floor at groundY + 7m
        const minLandY = groundY + 7.0;
        if (pos.y < minLandY) {
          pos.y = minLandY;
          if (vy < 1.5) vy = 1.5;
          pitch = Math.max(pitch, 0.07);
        }
      } else {
        // Touch water & bob when descending smoothly onto the ocean surface
        if (waterTakeoffCooldown <= 0 && pos.y <= tideM + 1.1 && vy <= 1.2) {
          onWater = true;
          pos.y = tideM + 0.55;
          vy = 0;
          waterTouchEvent = true;
        } else if (pos.y < tideM + 0.55) {
          pos.y = tideM + 0.55;
        }
      }
    }

    // Update gull transform & wing pose
    gull.group.position.copy(pos);
    gull.group.rotation.set(pitch, -heading, -bank, 'YXZ');
    gull.updatePose(elapsed, { flapPhase, bank, pitch, speed, onWater, lift });

    // Update subtle painted ridge-lift wisps
    liftWisps.update(elapsed, pos, terrain, reducedMotion ? 0 : lift, windToX, windToZ, windSpeedMs);

    // ------------------------------------------------------------------
    // Third-person chase camera with gentle avian lag & terrain safety
    // ------------------------------------------------------------------
    const fxNow = Math.sin(heading);
    const fzNow = -Math.cos(heading);
    const rxNow = Math.cos(heading);
    const rzNow = Math.sin(heading);

    const speedFrac = clamp((speed - SPEED_MIN) / (SPEED_MAX - SPEED_MIN), 0, 1);
    const chaseDist = onWater ? 7.6 : (reducedMotion ? 10.2 : 9.4 + speedFrac * 1.9);
    const chaseHeight = onWater ? 2.05 : (reducedMotion ? 3.0 : 2.5 - pitch * 2.0 + lift * 0.42);
    const sideOffset = reducedMotion ? 0 : bank * 1.65;

    desiredCamPos.set(
      pos.x - fxNow * chaseDist + rxNow * sideOffset,
      pos.y + chaseHeight,
      pos.z - fzNow * chaseDist + rzNow * sideOffset
    );

    // Keep camera safely above bluffs & ocean surface
    const camGroundY = sampleElev(desiredCamPos.x, desiredCamPos.z);
    const camFloor = Math.max(camGroundY + 3.2, tideM + 1.8);
    if (desiredCamPos.y < camFloor) {
      desiredCamPos.y = camFloor;
    }

    const lookAheadDist = onWater ? 14 : 26;
    desiredLookAt.set(
      pos.x + fxNow * lookAheadDist,
      pos.y + (onWater ? 0.5 : 0.45 + pitch * 5.0),
      pos.z + fzNow * lookAheadDist
    );

    if (!cameraInitialized) {
      cameraPos.copy(desiredCamPos);
      cameraLookAt.copy(desiredLookAt);
      cameraInitialized = true;
    } else {
      const posK = 1 - Math.exp(-dt * (reducedMotion ? 3.5 : 5.8));
      const lookK = 1 - Math.exp(-dt * (reducedMotion ? 4.5 : 8.0));
      cameraPos.lerp(desiredCamPos, posK);
      cameraLookAt.lerp(desiredLookAt, lookK);

      // Re-clamp actual smoothed camera above terrain
      const actGround = sampleElev(cameraPos.x, cameraPos.z);
      const actFloor = Math.max(actGround + 2.8, tideM + 1.6);
      if (cameraPos.y < actFloor) {
        cameraPos.y = actFloor;
      }
    }

    // Subtle horizon roll on turns (zero in reduced motion or on water)
    const camRoll = (reducedMotion || onWater) ? 0 : -bank * 0.14;
    const desiredUpX = rxNow * Math.sin(camRoll);
    const desiredUpY = Math.cos(camRoll);
    const desiredUpZ = rzNow * Math.sin(camRoll);
    camUp.x = lerp(camUp.x, desiredUpX, 1 - Math.exp(-dt * 4.5));
    camUp.y = lerp(camUp.y, desiredUpY, 1 - Math.exp(-dt * 4.5));
    camUp.z = lerp(camUp.z, desiredUpZ, 1 - Math.exp(-dt * 4.5));
    camUp.normalize();

    if (camera) {
      applyCamera(camera);
    }

    return buildStateSnapshot(tideM, flapEvent, waterTouchEvent);
  }

  return {
    group: rootGroup,
    gullGroup: gull.group,
    liftWisps: liftWisps.mesh,
    gull,
    update,
    applyCamera,
    setSteer,
    flap,
    setReducedMotion,
    setCameraOverride,
    clearCameraOverride,
    reset,
    getState: () => buildStateSnapshot(0.6, false, false),
    getDrawStats: () => ({
      gull: gull.drawCalls,
      liftWisps: 1,
      total: gull.drawCalls + 1,
    }),
  };
}
