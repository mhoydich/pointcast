// Zero-dependency WebGL2 banknote optical renderer for "Hold it up to the light"
// Renders dark midnight-blue conservator's desk blotter / north-window / 365nm-UV backdrop
// + subdivided 26x52 tall European cotton-rag banknote with exact 3D ray-plane UV hit testing.

import {
  NOTE_ASPECT,
  BACKDROP_VERT,
  BACKDROP_FRAG,
  NOTE_VERT,
  NOTE_FRAG,
} from './shaders.js';

export { NOTE_ASPECT };

const SEG_X = 26;
const SEG_Y = 52;
const FOV_Y_RAD = (34 * Math.PI) / 180;
const TAN_HALF_FOV_Y = Math.tan(FOV_Y_RAD * 0.5);
const NEAR_PLANE = 0.1;
const FAR_PLANE = 40.0;

// Upper-left sunlit conservator window key light (normalized)
const DEFAULT_LIGHT_DIR = normalize3([-0.42, 0.62, 0.66]);

const TEXTURE_SPECS = [
  { key: 'frontAlbedo',   uniform: 'uFrontAlbedo',   unit: 0, fallback: [244, 239, 228, 255] },
  { key: 'backAlbedo',    uniform: 'uBackAlbedo',    unit: 1, fallback: [244, 239, 228, 255] },
  { key: 'frontIntaglio', uniform: 'uFrontIntaglio', unit: 2, fallback: [0, 0, 128, 255] },
  { key: 'backIntaglio',  uniform: 'uBackIntaglio',  unit: 3, fallback: [0, 0, 128, 255] },
  { key: 'frontMask',     uniform: 'uFrontMask',     unit: 4, fallback: [0, 0, 0, 255] },
  { key: 'backMask',      uniform: 'uBackMask',      unit: 5, fallback: [0, 0, 0, 255] },
  { key: 'frontUv',       uniform: 'uFrontUv',       unit: 6, fallback: [0, 0, 0, 255] },
  { key: 'backUv',        uniform: 'uBackUv',        unit: 7, fallback: [0, 0, 0, 255] },
  { key: 'substrateMap',  uniform: 'uSubstrateMap',  unit: 8, fallback: [128, 0, 128, 255] },
  { key: 'uvFibersMap',   uniform: 'uUvFibersMap',   unit: 9, fallback: [0, 0, 0, 255] },
];

// -----------------------------------------------------------------------------
// Minimal column-major vector & matrix math (zero dependencies)
// -----------------------------------------------------------------------------
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

// Column-major 3x3 multiply: out = A * B
function mat3Mul(a, b) {
  const out = new Float32Array(9);
  for (let c = 0; c < 3; c++) {
    const b0 = b[c * 3];
    const b1 = b[c * 3 + 1];
    const b2 = b[c * 3 + 2];
    out[c * 3]     = a[0] * b0 + a[3] * b1 + a[6] * b2;
    out[c * 3 + 1] = a[1] * b0 + a[4] * b1 + a[7] * b2;
    out[c * 3 + 2] = a[2] * b0 + a[5] * b1 + a[8] * b2;
  }
  return out;
}

function mat3RotX(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([
    1,  0, 0,
    0,  c, s,
    0, -s, c,
  ]);
}

function mat3RotY(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([
    c, 0, -s,
    0, 1,  0,
    s, 0,  c,
  ]);
}

function mat3RotZ(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([
     c, s, 0,
    -s, c, 0,
     0, 0, 1,
  ]);
}

// Exact screen-intuitive rotation order:
// R = rotateY(tiltY) * rotateX(tiltX) * rotateZ(baseRoll + roll) * rotateY(flipAngle)
// 1. flipAngle turns the tall note around its own 156mm vertical paper spine
// 2. baseRoll + roll stands the note upright (0) on phones or sideways (-90 deg) on laptops
// 3. tiltX / tiltY tilt the note in screen space so dragging feels identical on both
function buildNoteRotationMat3(tiltX, tiltY, totalRoll, flipAngle) {
  const rFlip = mat3RotY(flipAngle);
  const rRoll = mat3RotZ(totalRoll);
  const rTiltX = mat3RotX(tiltX);
  const rTiltY = mat3RotY(tiltY);
  return mat3Mul(rTiltY, mat3Mul(rTiltX, mat3Mul(rRoll, rFlip)));
}

// Build column-major 4x4 model matrix: Translate(tx, ty, tz) * Scale(s) * R
function buildModelMat4(rot3, tx, ty, tz, scale) {
  const m = new Float32Array(16);
  m[0]  = rot3[0] * scale; m[1]  = rot3[1] * scale; m[2]  = rot3[2] * scale; m[3]  = 0;
  m[4]  = rot3[3] * scale; m[5]  = rot3[4] * scale; m[6]  = rot3[5] * scale; m[7]  = 0;
  m[8]  = rot3[6] * scale; m[9]  = rot3[7] * scale; m[10] = rot3[8] * scale; m[11] = 0;
  m[12] = tx;              m[13] = ty;              m[14] = tz;              m[15] = 1;
  return m;
}

// Build column-major 4x4 view-projection matrix for camera at (0, 0, camZ) looking down -Z
function buildViewProjMat4(aspect, camZ) {
  const f = 1 / TAN_HALF_FOV_Y;
  const nf = 1 / (NEAR_PLANE - FAR_PLANE);
  const a = (FAR_PLANE + NEAR_PLANE) * nf;
  const b = 2 * FAR_PLANE * NEAR_PLANE * nf;

  // Perspective * Translate(0, 0, -camZ)
  const m = new Float32Array(16);
  m[0]  = f / Math.max(aspect, 1e-4);
  m[5]  = f;
  m[10] = a;
  m[11] = -1;
  m[14] = b - a * camZ;
  m[15] = camZ;
  return m;
}

// Transform point (x, y, z, 1) by column-major 4x4 matrix -> [x, y, z, w]
function transformPoint4(m, x, y, z) {
  return [
    m[0] * x + m[4] * y + m[8]  * z + m[12],
    m[1] * x + m[5] * y + m[9]  * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
    m[3] * x + m[7] * y + m[11] * z + m[15],
  ];
}

// Project world point through viewProj -> screen UV (0..1 top-left origin)
function projectWorldToScreenUv(viewProj, wx, wy, wz) {
  const clip = transformPoint4(viewProj, wx, wy, wz);
  const w = Math.abs(clip[3]) > 1e-6 ? clip[3] : 1e-6;
  const ndcX = clip[0] / w;
  const ndcY = clip[1] / w;
  return [ndcX * 0.5 + 0.5, 0.5 - ndcY * 0.5];
}

// Multiply transpose of orthonormal 3x3 matrix R by vector v: out = R^T * v
function mat3TransposeMulVec(r, vx, vy, vz) {
  return [
    r[0] * vx + r[1] * vy + r[2] * vz,
    r[3] * vx + r[4] * vy + r[5] * vz,
    r[6] * vx + r[7] * vy + r[8] * vz,
  ];
}

// -----------------------------------------------------------------------------
// WebGL2 helpers
// -----------------------------------------------------------------------------
function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const label = type === gl.VERTEX_SHADER ? 'vertex' : 'fragment';
    console.error(`[note-renderer] ${label} shader compile error:`, gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vertSrc, fragSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('[note-renderer] program link error:', gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function getSourceDimensions(src) {
  if (!src) return [1, 1];
  const w = src.naturalWidth || src.width || 1;
  const h = src.naturalHeight || src.height || 1;
  return [Math.max(1, w), Math.max(1, h)];
}

function uploadTexture(gl, tex, source, fallbackRgba, anisoExt, maxAniso) {
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

  if (source) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  } else {
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array(fallbackRgba)
    );
  }

  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  if (anisoExt && maxAniso > 1) {
    gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, maxAniso));
  }
}

function buildNoteMeshData() {
  const cols = SEG_X + 1;
  const rows = SEG_Y + 1;
  const positions = new Float32Array(cols * rows * 2);
  const uvs = new Float32Array(cols * rows * 2);

  let ptr = 0;
  for (let iy = 0; iy < rows; iy++) {
    const v = iy / SEG_Y; // 0 top -> 1 bottom
    const y = 0.5 - v;    // +0.5 top -> -0.5 bottom
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / SEG_X; // 0 left -> 1 right
      const x = (u - 0.5) * NOTE_ASPECT;
      positions[ptr] = x;
      positions[ptr + 1] = y;
      uvs[ptr] = u;
      uvs[ptr + 1] = v;
      ptr += 2;
    }
  }

  const indices = new Uint16Array(SEG_X * SEG_Y * 6);
  let idx = 0;
  for (let iy = 0; iy < SEG_Y; iy++) {
    for (let ix = 0; ix < SEG_X; ix++) {
      const tl = iy * cols + ix;
      const tr = tl + 1;
      const bl = tl + cols;
      const br = bl + 1;
      // CCW winding when viewed from +Z -> gl_FrontFacing === true on front face
      indices[idx++] = bl;
      indices[idx++] = br;
      indices[idx++] = tr;

      indices[idx++] = bl;
      indices[idx++] = tr;
      indices[idx++] = tl;
    }
  }

  return { positions, uvs, indices };
}

// -----------------------------------------------------------------------------
// Public renderer factory
// -----------------------------------------------------------------------------
export function createNoteRenderer(canvas, textures = {}) {
  if (!canvas) return null;

  const gl = canvas.getContext('webgl2', {
    antialias: true,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });

  if (!gl) return null;

  const backdropProg = createProgram(gl, BACKDROP_VERT, BACKDROP_FRAG);
  const noteProg = createProgram(gl, NOTE_VERT, NOTE_FRAG);
  if (!backdropProg || !noteProg) {
    if (backdropProg) gl.deleteProgram(backdropProg);
    if (noteProg) gl.deleteProgram(noteProg);
    return null;
  }

  // Anisotropic filtering extension (up to 8x for crisp oblique intaglio/text)
  const anisoExt =
    gl.getExtension('EXT_texture_filter_anisotropic') ||
    gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
    gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
  const maxAniso = anisoExt
    ? gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1
    : 1;

  // Full-screen triangle VAO for backdrop
  const backdropVao = gl.createVertexArray();
  const backdropVbo = gl.createBuffer();
  gl.bindVertexArray(backdropVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, backdropVbo);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // Subdivided 26x52 tall European banknote mesh VAO
  const mesh = buildNoteMeshData();
  const noteVao = gl.createVertexArray();
  const posVbo = gl.createBuffer();
  const uvVbo = gl.createBuffer();
  const noteIbo = gl.createBuffer();

  gl.bindVertexArray(noteVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, posVbo);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, uvVbo);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.uvs, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, noteIbo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

  gl.bindVertexArray(null);

  // Cache uniform locations
  const bgLoc = {
    uResolution:     gl.getUniformLocation(backdropProg, 'uResolution'),
    uWindow:         gl.getUniformLocation(backdropProg, 'uWindow'),
    uUv:             gl.getUniformLocation(backdropProg, 'uUv'),
    uLampScreen:     gl.getUniformLocation(backdropProg, 'uLampScreen'),
    uShadowCenter:   gl.getUniformLocation(backdropProg, 'uShadowCenter'),
    uShadowHalfSize: gl.getUniformLocation(backdropProg, 'uShadowHalfSize'),
    uShadowAngle:    gl.getUniformLocation(backdropProg, 'uShadowAngle'),
    uShadowSoftness: gl.getUniformLocation(backdropProg, 'uShadowSoftness'),
    uShadowStrength: gl.getUniformLocation(backdropProg, 'uShadowStrength'),
    uTilt:           gl.getUniformLocation(backdropProg, 'uTilt'),
  };

  const noteLoc = {
    uModelMatrix:       gl.getUniformLocation(noteProg, 'uModelMatrix'),
    uViewProjMatrix:    gl.getUniformLocation(noteProg, 'uViewProjMatrix'),
    uNormalMatrix:      gl.getUniformLocation(noteProg, 'uNormalMatrix'),
    uNoteAspect:        gl.getUniformLocation(noteProg, 'uNoteAspect'),
    uFlexX:             gl.getUniformLocation(noteProg, 'uFlexX'),
    uFlexY:             gl.getUniformLocation(noteProg, 'uFlexY'),
    uFlexVel:           gl.getUniformLocation(noteProg, 'uFlexVel'),
    uWindow:            gl.getUniformLocation(noteProg, 'uWindow'),
    uReducedMotion:     gl.getUniformLocation(noteProg, 'uReducedMotion'),
    uCameraPos:         gl.getUniformLocation(noteProg, 'uCameraPos'),
    uLightDir:          gl.getUniformLocation(noteProg, 'uLightDir'),
    uTiltX:             gl.getUniformLocation(noteProg, 'uTiltX'),
    uTiltY:             gl.getUniformLocation(noteProg, 'uTiltY'),
    uUv:                gl.getUniformLocation(noteProg, 'uUv'),
    uLampU:             gl.getUniformLocation(noteProg, 'uLampU'),
    uLampV:             gl.getUniformLocation(noteProg, 'uLampV'),
    uIntaglioTexelSize: gl.getUniformLocation(noteProg, 'uIntaglioTexelSize'),
    uUvTexelSize:       gl.getUniformLocation(noteProg, 'uUvTexelSize'),
  };

  // Upload all 10 optical material textures
  const glTextures = new Map();
  let intaglioSize = [720, 1560];
  let uvSize = [720, 1560];

  gl.useProgram(noteProg);
  for (const spec of TEXTURE_SPECS) {
    const tex = gl.createTexture();
    const src = textures[spec.key] || null;
    gl.activeTexture(gl.TEXTURE0 + spec.unit);
    uploadTexture(gl, tex, src, spec.fallback, anisoExt, maxAniso);
    glTextures.set(spec.key, tex);

    const loc = gl.getUniformLocation(noteProg, spec.uniform);
    if (loc !== null) {
      gl.uniform1i(loc, spec.unit);
    }

    if (spec.key === 'frontIntaglio' && src) {
      intaglioSize = getSourceDimensions(src);
    } else if (spec.key === 'frontUv' && src) {
      uvSize = getSourceDimensions(src);
    }
  }

  // Viewport sizing state
  let cssWidth = Math.max(1, canvas.clientWidth || canvas.width || 1280);
  let cssHeight = Math.max(1, canvas.clientHeight || canvas.height || 720);
  let fbWidth = Math.max(1, canvas.width || cssWidth);
  let fbHeight = Math.max(1, canvas.height || cssHeight);
  let disposed = false;

  // Shared camera & model transform used identically by render(), screenToNoteUV(), and getLayoutInfo()
  function computeCameraAndTransform(state = {}) {
    const aspect = cssWidth / Math.max(cssHeight, 1);

    // Automatic orientation: upright tall note on portrait phone/tall/film,
    // rotated -90 deg sideways across the blotter on landscape laptop/share card
    const isLandscape = state.orientation === 'landscape'
      ? true
      : state.orientation === 'portrait'
        ? false
        : aspect >= 1.0;

    const baseRoll = isLandscape ? -Math.PI * 0.5 : 0.0;

    // Effective screen-space note spans (local height = 1.0, local width = NOTE_ASPECT = 72/156)
    const effW = isLandscape ? 1.0 : NOTE_ASPECT;
    const effH = isLandscape ? NOTE_ASPECT : 1.0;
    const fillW = isLandscape ? 0.72 : 0.80;
    const fillH = isLandscape ? 0.58 : 0.69;

    const camZForWidth = (effW / fillW) / (2 * TAN_HALF_FOV_Y * Math.max(aspect, 0.2));
    const camZForHeight = (effH / fillH) / (2 * TAN_HALF_FOV_Y);
    const camZ = Math.max(camZForWidth, camZForHeight, 1.15);

    const visH = 2 * camZ * TAN_HALF_FOV_Y;
    // Gentle upward framing nudge on portrait viewports so note sits cleanly between title & controls
    const portraitNudgeY = !isLandscape ? visH * 0.015 : 0.0;

    const tiltX = state.tiltX ?? 0;
    const tiltY = state.tiltY ?? 0;
    const roll = state.roll ?? 0;
    const totalRoll = baseRoll + roll;
    const flipAngle = state.flipAngle ?? 0;
    const zoomScale = Math.max(0.15, state.zoomScale ?? 1);
    const tx = state.noteOffsetX ?? 0;
    const ty = (state.noteOffsetY ?? 0) + portraitNudgeY;
    const tz = 0;

    const rot3 = buildNoteRotationMat3(tiltX, tiltY, totalRoll, flipAngle);
    const modelMat = buildModelMat4(rot3, tx, ty, tz, zoomScale);
    const viewProjMat = buildViewProjMat4(aspect, camZ);

    return {
      aspect,
      isLandscape,
      baseRoll,
      totalRoll,
      camZ,
      visH,
      tiltX,
      tiltY,
      roll,
      flipAngle,
      zoomScale,
      tx,
      ty,
      tz,
      rot3,
      modelMat,
      viewProjMat,
    };
  }

  function getLayoutInfo(state = {}) {
    const xf = computeCameraAndTransform(state);
    return {
      isLandscape: xf.isLandscape,
      isSideways: xf.isLandscape,
      orientation: xf.isLandscape ? 'landscape' : 'portrait',
      baseRoll: xf.baseRoll,
      aspect: xf.aspect,
      noteAspect: NOTE_ASPECT,
      camZ: xf.camZ,
      cssWidth,
      cssHeight,
    };
  }

  function isSideways(state = {}) {
    return computeCameraAndTransform(state).isLandscape;
  }

  function resize(nextCssWidth, nextCssHeight, dpr = 1) {
    if (disposed) return;
    const safeDpr = clamp(Number.isFinite(dpr) ? dpr : 1, 1, 2);
    cssWidth = Math.max(1, Math.round(nextCssWidth || canvas.clientWidth || 1));
    cssHeight = Math.max(1, Math.round(nextCssHeight || canvas.clientHeight || 1));
    fbWidth = Math.max(1, Math.round(cssWidth * safeDpr));
    fbHeight = Math.max(1, Math.round(cssHeight * safeDpr));

    if (canvas.width !== fbWidth || canvas.height !== fbHeight) {
      canvas.width = fbWidth;
      canvas.height = fbHeight;
    }
    gl.viewport(0, 0, fbWidth, fbHeight);
  }

  function render(state = {}) {
    if (disposed) return;

    const xf = computeCameraAndTransform(state);
    const windowMix = clamp(state.windowAmt ?? state.window ?? state.windowMix ?? 0, 0, 1);
    const uvMix = clamp(state.uvAmt ?? state.uv ?? state.uvMix ?? 0, 0, 1);
    const flexX = state.flexX ?? 0;
    const flexY = state.flexY ?? 0;
    const flexVel = state.flexVel ?? 0;
    const reducedMotion = state.reducedMotion ? 1.0 : 0.0;
    const lampU = clamp(state.lampU ?? 0.5, 0, 1);
    const lampV = clamp(state.lampV ?? 0.5, 0, 1);
    let lightDir;
    if (Array.isArray(state.lightDir) && state.lightDir.length === 3) {
      lightDir = normalize3(state.lightDir);
    } else if (typeof state.lightX === 'number' && typeof state.lightY === 'number') {
      lightDir = normalize3([state.lightX * 0.95, state.lightY * 0.95, 0.72]);
    } else {
      lightDir = DEFAULT_LIGHT_DIR;
    }

    // Resolve UV lamp screen position (use explicit state.lampScreen or auto-project lampU/V)
    let lampScreenX;
    let lampScreenY;
    if (Array.isArray(state.lampScreen) && state.lampScreen.length >= 2) {
      lampScreenX = state.lampScreen[0];
      lampScreenY = state.lampScreen[1];
    } else if (typeof state.lampScreenX === 'number' && typeof state.lampScreenY === 'number') {
      lampScreenX = state.lampScreenX;
      lampScreenY = state.lampScreenY;
    } else {
      // Exact world-space front/back visibility check valid for both portrait and sideways orientations
      const viewDotN = xf.rot3[6] * -xf.tx + xf.rot3[7] * -xf.ty + xf.rot3[8] * (xf.camZ - xf.tz);
      const isBackVisible = viewDotN < 0;
      const subU = isBackVisible ? 1 - lampU : lampU;
      const lx = (subU - 0.5) * NOTE_ASPECT;
      const ly = 0.5 - lampV;
      const wp = transformPoint4(xf.modelMat, lx, ly, 0);
      const sp = projectWorldToScreenUv(xf.viewProjMat, wp[0], wp[1], wp[2]);
      lampScreenX = sp[0];
      lampScreenY = sp[1];
    }

    // Dynamic cast shadow footprint projected along upper-left key light onto desk plane
    const tiltMag = Math.hypot(xf.tiltX, xf.tiltY);
    const liftHeight = 0.068 + tiltMag * 0.125 + windowMix * 0.30;
    const lightInvZ = 1 / Math.max(lightDir[2], 0.25);
    const shWorldX = xf.tx - lightDir[0] * lightInvZ * liftHeight;
    const shWorldY = xf.ty - lightDir[1] * lightInvZ * liftHeight;
    const shWorldZ = xf.tz - liftHeight;

    const shadowCenter = projectWorldToScreenUv(xf.viewProjMat, shWorldX, shWorldY, shWorldZ);

    // Project note local half-axes onto the desk plane so shadow matches upright AND sideways + tilt + flip
    const halfW = NOTE_ASPECT * 0.5 * xf.zoomScale;
    const halfH = 0.5 * xf.zoomScale;
    const exX = xf.rot3[0] * halfW;
    const exY = xf.rot3[1] * halfW;
    const exZ = xf.rot3[2] * halfW;
    const eyX = xf.rot3[3] * halfH;
    const eyY = xf.rot3[4] * halfH;
    const eyZ = xf.rot3[5] * halfH;

    const shExX = exX - exZ * lightDir[0] * lightInvZ;
    const shExY = exY - exZ * lightDir[1] * lightInvZ;
    const shEyX = eyX - eyZ * lightDir[0] * lightInvZ;
    const shEyY = eyY - eyZ * lightDir[1] * lightInvZ;

    const shHalfLenX = Math.max(0.022 * xf.zoomScale, Math.hypot(shExX, shExY));
    const shHalfLenY = Math.max(0.022 * xf.zoomScale, Math.hypot(shEyX, shEyY));

    // Align shadow box with tall note axis (+Y_local -> -Y_screen); never degenerates mid-flip
    const shadowAngle = Math.atan2(-shEyY, shEyX) + Math.PI * 0.5;
    const visHAtDesk = 2 * (xf.camZ - shWorldZ) * TAN_HALF_FOV_Y;
    const visWAtDesk = visHAtDesk * xf.aspect;
    const shadowHalfW = shHalfLenX / visWAtDesk;
    const shadowHalfH = shHalfLenY / visHAtDesk;

    const faceCos = Math.max(0.10, Math.abs(xf.rot3[8]));
    const shadowSoftness = mix(0.018, 0.064, clamp(tiltMag * 0.85 + windowMix * 0.90, 0, 1));
    const shadowStrength =
      (1 - smoothstep(0.05, 0.82, windowMix)) *
      (0.55 + 0.45 * faceCos) *
      clamp(1.0 - Math.max(0, xf.zoomScale - 1.4) * 0.25, 0.4, 1.0);

    gl.viewport(0, 0, fbWidth, fbHeight);
    gl.disable(gl.CULL_FACE);

    // -------------------------------------------------------------------------
    // Pass 1: Full-screen dark blue desk blotter / north window / UV study backdrop
    // -------------------------------------------------------------------------
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);

    gl.useProgram(backdropProg);
    gl.bindVertexArray(backdropVao);
    gl.uniform2f(bgLoc.uResolution, cssWidth, cssHeight);
    gl.uniform1f(bgLoc.uWindow, windowMix);
    gl.uniform1f(bgLoc.uUv, uvMix);
    gl.uniform2f(bgLoc.uLampScreen, lampScreenX, lampScreenY);
    gl.uniform2f(bgLoc.uShadowCenter, shadowCenter[0], shadowCenter[1]);
    gl.uniform2f(bgLoc.uShadowHalfSize, shadowHalfW, shadowHalfH);
    gl.uniform1f(bgLoc.uShadowAngle, shadowAngle);
    gl.uniform1f(bgLoc.uShadowSoftness, shadowSoftness);
    gl.uniform1f(bgLoc.uShadowStrength, shadowStrength);
    gl.uniform2f(bgLoc.uTilt, xf.tiltX, xf.tiltY);

    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // -------------------------------------------------------------------------
    // Pass 2: 3D Flexing Banknote (front & back via gl_FrontFacing, no culling)
    // -------------------------------------------------------------------------
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    gl.useProgram(noteProg);
    gl.bindVertexArray(noteVao);

    for (const spec of TEXTURE_SPECS) {
      gl.activeTexture(gl.TEXTURE0 + spec.unit);
      gl.bindTexture(gl.TEXTURE_2D, glTextures.get(spec.key));
    }

    // Align screen-space drag flex cleanly with the note's long 156mm axis in both orientations
    const noteFlexX = xf.isLandscape ? -flexY : flexX;
    const noteFlexY = xf.isLandscape ? flexX : flexY;

    gl.uniformMatrix4fv(noteLoc.uModelMatrix, false, xf.modelMat);
    gl.uniformMatrix4fv(noteLoc.uViewProjMatrix, false, xf.viewProjMat);
    gl.uniformMatrix3fv(noteLoc.uNormalMatrix, false, xf.rot3);
    gl.uniform1f(noteLoc.uNoteAspect, NOTE_ASPECT);
    gl.uniform1f(noteLoc.uFlexX, noteFlexX);
    gl.uniform1f(noteLoc.uFlexY, noteFlexY);
    gl.uniform1f(noteLoc.uFlexVel, flexVel);
    gl.uniform1f(noteLoc.uWindow, windowMix);
    gl.uniform1f(noteLoc.uReducedMotion, reducedMotion);

    gl.uniform3f(noteLoc.uCameraPos, 0, 0, xf.camZ);
    gl.uniform3f(noteLoc.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
    gl.uniform1f(noteLoc.uTiltX, xf.tiltX);
    gl.uniform1f(noteLoc.uTiltY, xf.tiltY);
    gl.uniform1f(noteLoc.uUv, uvMix);
    gl.uniform1f(noteLoc.uLampU, lampU);
    gl.uniform1f(noteLoc.uLampV, lampV);
    gl.uniform2f(noteLoc.uIntaglioTexelSize, 1 / intaglioSize[0], 1 / intaglioSize[1]);
    gl.uniform2f(noteLoc.uUvTexelSize, 1 / uvSize[0], 1 / uvSize[1]);

    gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    gl.bindVertexArray(null);
  }

  // Exact analytical 3D ray-plane intersection matching render() transform identically
  function screenToNoteUV(clientX, clientY, state = {}) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 1);
    const h = Math.max(rect.height, 1);

    const nx = (clientX - rect.left) / w;
    const ny = (clientY - rect.top) / h;
    const ndcX = nx * 2 - 1;
    const ndcY = 1 - ny * 2;

    const xf = computeCameraAndTransform(state);

    // Camera ray in world space from (0, 0, camZ)
    const rayDirWorld = normalize3([
      ndcX * TAN_HALF_FOV_Y * xf.aspect,
      ndcY * TAN_HALF_FOV_Y,
      -1,
    ]);

    // Transform ray origin & direction into note local space:
    // model = Translate(T) * Scale(zoom) * R  =>  inv(p) = R^T * ((p - T) / zoom)
    const invZoom = 1 / xf.zoomScale;
    const origRelX = (0 - xf.tx) * invZoom;
    const origRelY = (0 - xf.ty) * invZoom;
    const origRelZ = (xf.camZ - xf.tz) * invZoom;

    const localOrigin = mat3TransposeMulVec(xf.rot3, origRelX, origRelY, origRelZ);
    const localDir = mat3TransposeMulVec(xf.rot3, rayDirWorld[0], rayDirWorld[1], rayDirWorld[2]);

    const side = localDir[2] <= 0 ? 'front' : 'back';

    if (Math.abs(localDir[2]) < 1e-6) {
      return {
        hit: false,
        u: 0.5,
        v: 0.5,
        side,
        clampedU: 0.5,
        clampedV: 0.5,
        isLandscape: xf.isLandscape,
        isSideways: xf.isLandscape,
      };
    }

    const t = -localOrigin[2] / localDir[2];
    if (t <= 0) {
      return {
        hit: false,
        u: 0.5,
        v: 0.5,
        side,
        clampedU: 0.5,
        clampedV: 0.5,
        isLandscape: xf.isLandscape,
        isSideways: xf.isLandscape,
      };
    }

    const lx = localOrigin[0] + t * localDir[0];
    const ly = localOrigin[1] + t * localDir[1];

    const subU = lx / NOTE_ASPECT + 0.5;
    const subV = 0.5 - ly;

    // Face-aligned UV (readable left-to-right on whichever side faces the camera)
    const u = side === 'back' ? 1 - subU : subU;
    const v = subV;
    const hit = u >= 0 && u <= 1 && v >= 0 && v <= 1;

    return {
      hit,
      u,
      v,
      side,
      clampedU: clamp(u, 0, 1),
      clampedV: clamp(v, 0, 1),
      isLandscape: xf.isLandscape,
      isSideways: xf.isLandscape,
    };
  }

  function updateTextures(partialTextures = {}) {
    if (disposed) return;
    for (const spec of TEXTURE_SPECS) {
      if (!(spec.key in partialTextures)) continue;
      const src = partialTextures[spec.key];
      const tex = glTextures.get(spec.key);
      if (!tex) continue;
      gl.activeTexture(gl.TEXTURE0 + spec.unit);
      uploadTexture(gl, tex, src, spec.fallback, anisoExt, maxAniso);
      if (spec.key === 'frontIntaglio' && src) {
        intaglioSize = getSourceDimensions(src);
      } else if (spec.key === 'frontUv' && src) {
        uvSize = getSourceDimensions(src);
      }
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;

    for (const tex of glTextures.values()) {
      gl.deleteTexture(tex);
    }
    glTextures.clear();

    gl.deleteBuffer(backdropVbo);
    gl.deleteVertexArray(backdropVao);
    gl.deleteBuffer(posVbo);
    gl.deleteBuffer(uvVbo);
    gl.deleteBuffer(noteIbo);
    gl.deleteVertexArray(noteVao);
    gl.deleteProgram(backdropProg);
    gl.deleteProgram(noteProg);
  }

  return {
    resize,
    render,
    screenToNoteUV,
    getLayoutInfo,
    isSideways,
    updateTextures,
    dispose,
  };
}
