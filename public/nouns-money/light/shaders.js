// Optical & material GLSL ES 3.00 shaders for "Hold it up to the light"
// Six physically differentiated materials: cotton-rag paper, raised intaglio ink,
// thin-film OVI numeral, sunrise-over-hills kinegram foil, backlit window transmittance,
// and 365nm ultraviolet fluorescence + embedded silk fibers.

export const NOTE_ASPECT = 72 / 156;

export const BACKDROP_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

out vec2 vScreenUv;

void main() {
  // Top-left (0, 0) to bottom-right (1, 1) to match DOM & lamp screen coordinates.
  vScreenUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.999, 1.0);
}
`;

export const BACKDROP_FRAG = `#version 300 es
precision highp float;

in vec2 vScreenUv;

uniform vec2  uResolution;
uniform float uWindow;
uniform float uUv;
uniform vec2  uLampScreen;
uniform vec2  uShadowCenter;
uniform vec2  uShadowHalfSize;
uniform float uShadowAngle;
uniform float uShadowSoftness;
uniform float uShadowStrength;
uniform vec2  uTilt;

out vec4 outColor;

float sq(float x) {
  return x * x;
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 srgbToLinear(vec3 c) {
  c = max(c, 0.0);
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = max(c, 0.0);
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0031308)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec2 uv = vScreenUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 texCoord = uv * vec2(aspect, 1.0);

  // ---------------------------------------------------------------------------
  // 1. Desk Mode: dark Prussian / midnight-blue leather conservator's blotter
  //    with warm north-European raking light and quiet oiled walnut outer frame
  // ---------------------------------------------------------------------------
  vec3 blotterCenter = srgbToLinear(vec3(0.0784, 0.1333, 0.2078)); // #142235
  vec3 blotterEdge   = srgbToLinear(vec3(0.0431, 0.0784, 0.1333)); // #0b1422
  vec3 blotterSun    = srgbToLinear(vec3(0.1176, 0.2000, 0.3020)); // #1e334d

  // Radial depth + upper-left raking north-European window sunlight pool
  float radDist = length((uv - vec2(0.46, 0.44)) * vec2(aspect * 0.84, 1.0));
  vec3 blotterCol = mix(blotterCenter, blotterEdge, smoothstep(0.08, 1.05, radDist));

  vec2 sunDelta = (uv - vec2(0.18, 0.15)) * vec2(aspect * 0.82, 1.0);
  float sunPool = exp(-dot(sunDelta, sunDelta) * 1.15);
  float diagRake = clamp(1.0 - dot(uv - vec2(0.12, 0.10), vec2(0.66, 0.75)), 0.0, 1.0);
  blotterCol = mix(blotterCol, blotterSun, clamp(sunPool * 0.62 + diagRake * 0.18, 0.0, 0.72));

  // Subtle matte pebble-leather & fine woven linen blotter micro-grain (zero plastic sheen)
  float pebbleCoarse = valueNoise(texCoord * 140.0);
  float pebbleFine   = valueNoise(texCoord * 310.0 + vec2(19.4, 7.2));
  float pebbleCell   = smoothstep(0.28, 0.76, pebbleCoarse * 0.62 + pebbleFine * 0.38) - 0.5;
  float warp = sin(texCoord.x * 540.0 + valueNoise(texCoord * 26.0) * 1.3);
  float weft = sin(texCoord.y * 540.0 + valueNoise(texCoord * 26.0 + 14.7) * 1.3);
  float linenWeave = (warp * 0.5 + weft * 0.5) * 0.011;
  float matteGrain = pebbleCell * 0.048 + linenWeave + (valueNoise(texCoord * 46.0) - 0.5) * 0.022;
  blotterCol *= (1.0 + matteGrain);

  // Quiet hint of dark oiled walnut wood desk frame peeking at outer edges on wider screens
  float wideFrameMask = smoothstep(1.02, 1.42, aspect);
  vec3 deskCol = blotterCol;
  if (wideFrameMask > 0.001) {
    vec2 blotterHalf = vec2(aspect * 0.456, 0.452);
    float dBlotter = sdRoundBox(centered, blotterHalf, 0.010);

    // Subtle blind-tooled recessed leather border hairline just inside the blotter edge
    float blindTool = exp(-sq((dBlotter + 0.018) / 0.0022)) * 0.14;
    deskCol *= (1.0 - blindTool * wideFrameMask);

    // Oiled walnut woodgrain (#211711 base with warm horizontal grain streaks)
    float woodWarp = valueNoise(texCoord * vec2(5.5, 24.0)) * 3.8 + valueNoise(texCoord * vec2(18.0, 62.0)) * 1.1;
    float woodRings = 0.5 + 0.5 * sin(texCoord.y * 88.0 + woodWarp);
    float woodFine  = valueNoise(texCoord * vec2(22.0, 260.0)) - 0.5;
    vec3 walnutDark = srgbToLinear(vec3(0.094, 0.063, 0.045));
    vec3 walnutBase = srgbToLinear(vec3(0.1294, 0.0902, 0.0667)); // #211711
    vec3 walnutWarm = srgbToLinear(vec3(0.172, 0.120, 0.086));
    vec3 walnutCol = mix(walnutDark, walnutBase, 0.45 + 0.55 * woodRings);
    walnutCol = mix(walnutCol, walnutWarm, clamp(sunPool * 0.45 + woodFine * 0.25, 0.0, 0.65));

    // Soft bevel seam where the leather blotter meets the walnut desk surround
    float seamShadow = 1.0 - exp(-sq(dBlotter / 0.0065)) * 0.48;
    float isWalnut = smoothstep(-0.002, 0.003, dBlotter) * wideFrameMask;
    deskCol = mix(deskCol, walnutCol, isWalnut) * mix(1.0, seamShadow, wideFrameMask);
  }

  // Gentle outer vignette for museum focus
  float deskVignette = 1.0 - smoothstep(0.50, 1.48, length(centered)) * 0.18;
  deskCol *= deskVignette;

  // Physically grounded soft cast shadow beneath the banknote (matches baseRoll in portrait & landscape)
  vec2 sp = (uv - uShadowCenter) * vec2(aspect, 1.0);
  float ca = cos(-uShadowAngle);
  float sa = sin(-uShadowAngle);
  vec2 rotSp = vec2(ca * sp.x - sa * sp.y, sa * sp.x + ca * sp.y);
  vec2 halfSizeA = vec2(uShadowHalfSize.x * aspect, uShadowHalfSize.y);

  // Penumbra cast shadow (offset toward lower-right from upper-left key light)
  float softR = max(0.012, uShadowSoftness);
  float distPenumbra = sdRoundBox(rotSp, max(halfSizeA, vec2(0.005)), 0.005);
  float penumbra = 1.0 - smoothstep(-softR * 0.45, softR * 1.75, distPenumbra);

  // Tighter ambient-occlusion contact shadow shifted in screen space back toward the note footprint
  vec2 spContact = (uv - uShadowCenter + vec2(0.008, 0.011) * (1.0 - uWindow)) * vec2(aspect, 1.0);
  vec2 rotSpContact = vec2(ca * spContact.x - sa * spContact.y, sa * spContact.x + ca * spContact.y);
  float distContact = sdRoundBox(rotSpContact, max(halfSizeA * 0.985, vec2(0.004)), 0.004);
  float contact = 1.0 - smoothstep(-0.005, softR * 0.68, distContact);

  float shadowFactor = clamp(penumbra * 0.44 + contact * 0.44, 0.0, 0.74) * uShadowStrength;
  // Deep Prussian-navy ink shadow on the dark leather blotter
  vec3 shadowTint = srgbToLinear(vec3(0.16, 0.19, 0.25));
  deskCol = mix(deskCol, deskCol * shadowTint, shadowFactor);

  // ---------------------------------------------------------------------------
  // 2. Window Mode: luminous overcast-gold north-European window + soft mullions
  // ---------------------------------------------------------------------------
  vec3 winCenter = srgbToLinear(vec3(0.9725, 0.9569, 0.9098)); // #f8f4e8
  vec3 winEdge   = srgbToLinear(vec3(0.8824, 0.8667, 0.8235)); // #e1ddd2
  vec3 winWarm   = srgbToLinear(vec3(0.992, 0.960, 0.888));

  float winRad = length((uv - vec2(0.5, 0.45)) * vec2(aspect * 0.78, 1.0));
  vec3 winCol = mix(winCenter, winEdge, smoothstep(0.08, 1.08, winRad));

  // Soft golden upper-horizon bloom behind north glass
  float horizonGlow = exp(-sq((uv.y - 0.38) * 2.5)) * exp(-sq((uv.x - 0.5) * 1.4));
  winCol = mix(winCol, winWarm, horizonGlow * 0.24);

  // Subtle out-of-focus architectural wooden sash mullions far behind glass
  vec2 mUv = uv + vec2(-uTilt.y * 0.042, uTilt.x * 0.032);
  float vStile   = 1.0 - smoothstep(0.018, 0.095, abs(mUv.x - 0.50));
  float hTransom = 1.0 - smoothstep(0.016, 0.088, abs(mUv.y - 0.34));
  float hLower   = (1.0 - smoothstep(0.012, 0.075, abs(mUv.y - 0.82))) * 0.65;
  float frameEdge = smoothstep(0.36, 0.54, abs(mUv.x - 0.5)) * 0.55
                  + smoothstep(0.40, 0.54, abs(mUv.y - 0.5)) * 0.55;
  float mullion = clamp(max(max(vStile * 0.72, hTransom * 0.85), max(hLower * 0.45, frameEdge * 0.55)), 0.0, 1.0);
  vec3 mullionTint = srgbToLinear(vec3(0.75, 0.73, 0.68));
  winCol = mix(winCol, winCol * mullionTint, mullion * 0.26);

  // Very gentle glass sky variation (never sterile pure white)
  winCol *= (1.0 + (valueNoise(texCoord * 16.0) - 0.5) * 0.012);

  // ---------------------------------------------------------------------------
  // 3. UV Lamp Mode: hushed midnight-obsidian study + 365nm deep-indigo pool
  // ---------------------------------------------------------------------------
  vec3 uvDarkEdge   = srgbToLinear(vec3(0.0392, 0.0431, 0.0706)); // #0a0b12
  vec3 uvDarkCenter = srgbToLinear(vec3(0.058, 0.062, 0.098));
  vec3 uvCol = mix(uvDarkCenter, uvDarkEdge, smoothstep(0.05, 1.15, length(centered)));

  // Whisper of leather blotter texture in the obsidian dark
  uvCol *= (1.0 + matteGrain * 0.75);

  // Atmospheric 365nm deep-indigo pool centered on uLampScreen
  vec2 lampDelta = (uv - uLampScreen) * vec2(aspect, 1.0);
  float lampD2 = dot(lampDelta, lampDelta);
  float indigoCore = exp(-lampD2 / sq(0.36));
  float indigoHalo = exp(-lampD2 / sq(0.74));
  vec3 indigoPoolCol = srgbToLinear(vec3(0.1647, 0.0941, 0.3451)); // #2a1858
  vec3 indigoHaloCol = srgbToLinear(vec3(0.095, 0.064, 0.215));
  uvCol += indigoPoolCol * (indigoCore * 0.68) + indigoHaloCol * (indigoHalo * 0.32);

  // Subtle shadow under the note inside the UV study pool
  uvCol *= (1.0 - shadowFactor * 0.55);

  // ---------------------------------------------------------------------------
  // Combine modes smoothly
  // ---------------------------------------------------------------------------
  vec3 col = mix(deskCol, winCol, clamp(uWindow, 0.0, 1.0));
  col = mix(col, uvCol, clamp(uUv, 0.0, 1.0));

  // Subtle dithering to prevent 8-bit gradient banding
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(clamp(linearToSrgb(col) + dither, 0.0, 1.0), 1.0);
}
`;

export const NOTE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;

uniform mat4  uModelMatrix;
uniform mat4  uViewProjMatrix;
uniform mat3  uNormalMatrix;
uniform float uNoteAspect;
uniform float uFlexX;
uniform float uFlexY;
uniform float uFlexVel;
uniform float uWindow;
uniform float uReducedMotion;

out vec2 vUv;
out vec3 vWorldPos;
out vec3 vNormal;
out vec3 vTangent;
out vec3 vBitangent;

void main() {
  float halfW = uNoteAspect * 0.5;
  float nx = aPos.x / halfW; // [-1, +1] across 72mm short axis
  float ny = aPos.y * 2.0;   // [-1, +1] along 156mm tall long axis

  // Zero out all flex & sheet deformation strictly under reduced-motion
  float motionScale = mix(1.0, 0.0, step(0.5, uReducedMotion));

  float nx2 = nx * nx;
  float ny2 = ny * ny;
  float ny3 = ny2 * ny;

  // 1. Crisp 100% cotton rag flexural modes along the tall 156mm axis (ny) + torsional corner curl
  float zFlexY = 0.056 * uFlexY * (ny2 - 0.35)
               + 0.026 * uFlexY * ny3 * (0.45 + 0.55 * nx);
  float zFlexX = 0.028 * uFlexX * (nx2 - 0.35)
               + 0.024 * uFlexX * nx * ny;
  float zWave  = 0.046 * uFlexVel * (ny3 - 0.58 * ny) * (1.0 - 0.16 * nx2);

  // 2. Graceful catenary arch along the tall 156mm axis when holding the note up to the window
  float zWindow = uWindow * (0.036 * (1.0 - ny2) - 0.009 * (1.0 - nx2) + 0.008 * ny2 * nx);

  // 3. Subtle resting cotton-rag corner character (crisp flat sheet when reducedMotion is active)
  float zRest = 0.0036 * nx2 * ny2;

  float zLocal = (zFlexX + zFlexY + zWave + zWindow + zRest) * motionScale;

  // Exact analytical partial derivatives dz/dnx and dz/dny
  float dz_dnx = (
      0.026 * uFlexY * ny3 * 0.55
    + 0.028 * uFlexX * (2.0 * nx)
    + 0.024 * uFlexX * ny
    + 0.046 * uFlexVel * (ny3 - 0.58 * ny) * (-0.32 * nx)
    + uWindow * (0.018 * nx + 0.008 * ny2)
    + 0.0072 * nx * ny2
  ) * motionScale;

  float dz_dny = (
      0.056 * uFlexY * (2.0 * ny)
    + 0.026 * uFlexY * (3.0 * ny2) * (0.45 + 0.55 * nx)
    + 0.024 * uFlexX * nx
    + 0.046 * uFlexVel * (3.0 * ny2 - 0.58) * (1.0 - 0.16 * nx2)
    + uWindow * (-0.072 * ny + 0.016 * ny * nx)
    + 0.0072 * nx2 * ny
  ) * motionScale;

  // Chain rule to local (x, y) units: dnx/dx = 1 / halfW, dny/dy = 2.0
  float dz_dx = dz_dnx / halfW;
  float dz_dy = dz_dny * 2.0;

  // Local tangent (along +u / +x), bitangent (along +v / -y), and surface normal (+z)
  vec3 localT = normalize(vec3(1.0, 0.0, dz_dx));
  vec3 localB = normalize(vec3(0.0, -1.0, -dz_dy));
  vec3 localN = normalize(vec3(-dz_dx, -dz_dy, 1.0));

  vec4 worldPos = uModelMatrix * vec4(aPos.x, aPos.y, zLocal, 1.0);

  vUv = aUv;
  vWorldPos = worldPos.xyz;
  vNormal = normalize(uNormalMatrix * localN);
  vTangent = normalize(uNormalMatrix * localT);
  vBitangent = normalize(uNormalMatrix * localB);

  gl_Position = uViewProjMatrix * worldPos;
}
`;

export const NOTE_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec3 vNormal;
in vec3 vTangent;
in vec3 vBitangent;

uniform sampler2D uFrontAlbedo;
uniform sampler2D uBackAlbedo;
uniform sampler2D uFrontIntaglio;
uniform sampler2D uBackIntaglio;
uniform sampler2D uFrontMask;
uniform sampler2D uBackMask;
uniform sampler2D uFrontUv;
uniform sampler2D uBackUv;
uniform sampler2D uSubstrateMap;
uniform sampler2D uUvFibersMap;

uniform vec3  uCameraPos;
uniform vec3  uLightDir;
uniform float uNoteAspect;
uniform float uTiltX;
uniform float uTiltY;
uniform float uWindow;
uniform float uUv;
uniform float uLampU;
uniform float uLampV;
uniform vec2  uIntaglioTexelSize;
uniform vec2  uUvTexelSize;

out vec4 outColor;

const float PI = 3.14159265359;

float sq(float x) {
  return x * x;
}

// -----------------------------------------------------------------------------
// Fast deterministic hashes & procedural cotton-rag micro-grain
// -----------------------------------------------------------------------------
float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Cotton-rag paper micro-height (two octaves: rag dimple + fine cotton fiber tooth)
float cottonHeight(vec2 p) {
  float n1 = vNoise(p * 145.0);
  float n2 = vNoise(p * 390.0 + vec2(13.7, 29.1));
  float fib = vNoise(vec2(p.x * 520.0 + n1 * 2.5, p.y * 185.0));
  return n1 * 0.55 + n2 * 0.30 + fib * 0.15;
}

// -----------------------------------------------------------------------------
// Exact NaN-proof sRGB transfer & PBR Neutral filmic tone mapping
// -----------------------------------------------------------------------------
vec3 srgbToLinear(vec3 c) {
  c = max(c, 0.0);
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = max(c, 0.0);
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0031308)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// Khronos PBR Neutral filmic curve: preserves exact paper & ink hues in [0..0.76]
// while rolling off bright foil glints, window glow, and UV emission softly.
vec3 filmicToneMap(vec3 color) {
  color = max(color, 0.0);
  const float startCompression = 0.76;
  const float desaturation = 0.15;

  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color = max(color - offset, 0.0);

  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;

  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - (d * d) / (peak + d - startCompression);
  color *= newPeak / max(peak, 1e-5);

  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}

// -----------------------------------------------------------------------------
// Physically based BRDFs
// -----------------------------------------------------------------------------
// Oren-Nayar matte diffuse for 100% cotton rag paper
float orenNayarDiffuse(vec3 N, vec3 V, vec3 L, float roughness) {
  float NdotL = clamp(dot(N, L), 0.0, 1.0);
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  if (NdotL <= 0.0) return 0.0;

  float s2 = roughness * roughness;
  float A = 1.0 - 0.5 * (s2 / (s2 + 0.33));
  float B = 0.45 * (s2 / (s2 + 0.09));

  vec3 lPerp = L - N * NdotL;
  vec3 vPerp = V - N * NdotV;
  float lLen = length(lPerp);
  float vLen = length(vPerp);
  float cosPhi = (lLen > 1e-4 && vLen > 1e-4)
    ? max(0.0, dot(lPerp, vPerp) / (lLen * vLen))
    : 0.0;

  float minDot = min(NdotL, NdotV);
  float maxDot = max(NdotL, NdotV);
  float sinAlpha = sqrt(max(0.0, 1.0 - minDot * minDot));
  float tanBeta  = sqrt(max(0.0, 1.0 - maxDot * maxDot)) / max(maxDot, 0.08);
  return NdotL * (A + B * cosPhi * sinAlpha * min(tanBeta, 1.6));
}

// GGX microfacet specular for oil-based intaglio ink, OVI, and metallic foil
vec3 ggxSpecular(vec3 N, vec3 V, vec3 L, float roughness, vec3 F0) {
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  if (NdotL <= 0.0) return vec3(0.0);

  vec3 H = normalize(V + L);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = max(dot(V, H), 0.0);

  float a = max(roughness * roughness, 0.015);
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * denom * denom);

  float k = sq(roughness + 1.0) * 0.125;
  float gV = NdotV / (NdotV * (1.0 - k) + k);
  float gL = NdotL / (NdotL * (1.0 - k) + k);
  float G = gV * gL;

  float fresTerm = pow(max(1.0 - VdotH, 1e-5), 5.0);
  vec3 F = F0 + (1.0 - F0) * fresTerm;
  return (D * G * F) / (4.0 * NdotV * NdotL + 0.001) * NdotL;
}

// -----------------------------------------------------------------------------
// Face-aware intaglio relief sampler
// -----------------------------------------------------------------------------
float sampleFaceIntaglioH(bool isBack, vec2 uv) {
  vec4 t = isBack ? texture(uBackIntaglio, uv) : texture(uFrontIntaglio, uv);
  return t.r + (t.b - 0.5) * 0.14;
}

vec3 sampleFaceUvLinear(bool isBack, vec2 uv) {
  vec3 c = isBack ? texture(uBackUv, uv).rgb : texture(uFrontUv, uv).rgb;
  return srgbToLinear(c);
}

// -----------------------------------------------------------------------------
// Refined European diffraction-grating metallic palette (zero neon rainbow)
// -----------------------------------------------------------------------------
vec3 europeanFoilPalette(float t) {
  float p = fract(t) * 4.0;
  vec3 gold    = srgbToLinear(vec3(0.89, 0.79, 0.57)); // warm champagne gold
  vec3 copper  = srgbToLinear(vec3(0.85, 0.67, 0.61)); // antique rose-copper
  vec3 celadon = srgbToLinear(vec3(0.66, 0.81, 0.75)); // celadon sea-green
  vec3 silver  = srgbToLinear(vec3(0.86, 0.90, 0.94)); // pale ice-silver

  if (p < 1.0) return mix(gold, copper, smoothstep(0.0, 1.0, p));
  if (p < 2.0) return mix(copper, celadon, smoothstep(0.0, 1.0, p - 1.0));
  if (p < 3.0) return mix(celadon, silver, smoothstep(0.0, 1.0, p - 2.0));
  return mix(silver, gold, smoothstep(0.0, 1.0, p - 3.0));
}

void main() {
  bool isBack = !gl_FrontFacing;

  // Front-aligned physical sheet coordinates (automatically mirrors u on back face)
  vec2 subUv  = vUv;
  // Face-aligned readable artwork coordinates
  vec2 faceUv = isBack ? vec2(1.0 - vUv.x, vUv.y) : vUv;
  // Opposite face coordinates at the exact same physical millimeter of paper
  vec2 oppUv  = isBack ? vUv : vec2(1.0 - vUv.x, vUv.y);

  // Tangent frame oriented cleanly for the visible side
  vec3 N_geom = normalize(vNormal);
  vec3 T_geom = normalize(vTangent);
  vec3 B_geom = normalize(vBitangent);
  if (isBack) {
    N_geom = -N_geom;
    T_geom = -T_geom;
  }
  T_geom = normalize(T_geom - N_geom * dot(N_geom, T_geom));
  B_geom = normalize(B_geom - N_geom * dot(N_geom, B_geom));

  vec3 V = normalize(uCameraPos - vWorldPos);
  vec3 L_key  = normalize(uLightDir);
  vec3 L_fill = normalize(vec3(0.42, -0.34, 0.78));
  vec3 L_sky  = normalize(vec3(0.06, 0.44, 0.89));
  vec3 H_key  = normalize(V + L_key);

  // ---------------------------------------------------------------------------
  // Core texture reads (8 taps in desk mode)
  // ---------------------------------------------------------------------------
  vec3 albedoSrgb = isBack ? texture(uBackAlbedo, faceUv).rgb : texture(uFrontAlbedo, faceUv).rgb;
  vec3 albedoLin  = srgbToLinear(albedoSrgb);

  vec3 intaglio   = isBack ? texture(uBackIntaglio, faceUv).rgb : texture(uFrontIntaglio, faceUv).rgb;
  vec3 faceMask   = isBack ? texture(uBackMask, faceUv).rgb : texture(uFrontMask, faceUv).rgb;
  vec3 substrate  = texture(uSubstrateMap, subUv).rgb;

  float inkHeight  = intaglio.r;
  float inkGloss   = intaglio.g;
  float wmPulp     = substrate.r; // 0.5 neutral, <0.5 thin/bright, >0.5 thick/dark
  float threadMask = substrate.g; // 0 clear paper, ~0.9 opaque thread, ~0.1 reverse-out text
  float ragCloud   = substrate.b; // 0..1 organic cotton rag formation

  float oviMask    = isBack ? 0.0 : faceMask.r;
  float foilMask   = isBack ? 0.0 : faceMask.g;
  float backMetal  = isBack ? faceMask.r : 0.0;
  float faceReg    = faceMask.b;

  // ---------------------------------------------------------------------------
  // A. Cotton-Rag Paper Substrate (matte Oren-Nayar + procedural rag tooth)
  // ---------------------------------------------------------------------------
  vec2 sheetCoord = subUv * vec2(uNoteAspect, 1.0);
  float epsRag = 0.0011;
  float c0 = cottonHeight(sheetCoord);
  float cX = cottonHeight(sheetCoord + vec2(epsRag, 0.0));
  float cY = cottonHeight(sheetCoord + vec2(0.0, epsRag));
  vec2 ragGrad = vec2(cX - c0, cY - c0) * 1.45;

  float paperExpose = clamp(1.0 - max(inkHeight * 0.65, foilMask), 0.15, 1.0);
  vec3 N_paper = normalize(N_geom - (ragGrad.x * paperExpose) * T_geom - (ragGrad.y * paperExpose) * B_geom);

  // Subtle daylight cotton cloudiness + ~2.5% cylinder-mold watermark ghost whisper
  float wmThickness = (wmPulp - 0.5) * 2.0; // [-1, +1]
  float ragTintMod = 1.0 + (ragCloud - 0.5) * 0.045 - wmThickness * 0.025 * (1.0 - uWindow);
  vec3 paperAlbedo = albedoLin * ragTintMod;

  // ---------------------------------------------------------------------------
  // B. Raised Steel-Plate Intaglio Ink (4-neighbor relief gradient + GGX gloss)
  // ---------------------------------------------------------------------------
  vec2 ts = uIntaglioTexelSize;
  float hL = sampleFaceIntaglioH(isBack, faceUv - vec2(ts.x, 0.0));
  float hR = sampleFaceIntaglioH(isBack, faceUv + vec2(ts.x, 0.0));
  float hU = sampleFaceIntaglioH(isBack, faceUv - vec2(0.0, ts.y));
  float hD = sampleFaceIntaglioH(isBack, faceUv + vec2(0.0, ts.y));

  float dhdx = (hR - hL) * 0.5;
  float dhdy = (hD - hU) * 0.5;
  float ridgeSlope = length(vec2(dhdx, dhdy));

  // Perturb normal crisply on raised intaglio ridges
  float bumpStrength = 3.25;
  vec3 N_ink = normalize(N_paper - (dhdx * bumpStrength) * T_geom - (dhdy * bumpStrength) * B_geom);

  // Calibrated conservator desk lighting (crisp rag sheet against dark Prussian-blue blotter)
  float deskLightScale = mix(1.0, 0.34, uWindow) * (1.0 - uUv * 0.96);

  // Directional micro-shadow on lee side of raised ink ridges + subtle valley AO
  vec2 lightTan = vec2(dot(L_key, T_geom), dot(L_key, B_geom));
  float leeShadow = clamp(1.0 - max(0.0, -dot(vec2(dhdx, dhdy), lightTan)) * 1.65, 0.62, 1.0);
  float litRidge  = max(0.0, dot(vec2(dhdx, dhdy), lightTan)) * inkHeight * deskLightScale;
  float microAO   = 1.0 - clamp(ridgeSlope * 0.28, 0.0, 0.20);

  vec3 keyColor  = srgbToLinear(vec3(1.00, 0.978, 0.942)) * (1.30 * deskLightScale);
  vec3 fillColor = srgbToLinear(vec3(0.95, 0.920, 0.865)) * (0.38 * deskLightScale);
  vec3 ambColor  = mix(
    srgbToLinear(vec3(0.95, 0.925, 0.880)) * 0.32,
    srgbToLinear(vec3(0.78, 0.82, 0.86)) * 0.22,
    uWindow
  ) * (1.0 - uUv * 0.96);

  // Matte Oren-Nayar cotton diffuse vs subtly smoother intaglio oil-ink diffuse
  float diffKeyPaper = orenNayarDiffuse(N_ink, V, L_key, mix(0.84, 0.42, inkHeight));
  float diffFill     = max(dot(N_ink, L_fill), 0.0) * 0.85 + 0.15;
  vec3 baseLit = paperAlbedo * (ambColor + keyColor * diffKeyPaper * leeShadow + fillColor * diffFill) * microAO;

  // Delicate velvety cotton edge scatter (zero glossy plastic specular on bare paper)
  float NdotV_paper = clamp(dot(N_paper, V), 0.0, 1.0);
  float cottonVelvet = pow(max(1.0 - NdotV_paper, 1e-5), 3.2) * 0.032 * paperExpose * deskLightScale;
  baseLit += paperAlbedo * cottonVelvet;

  // Crisp GGX oil-ink microfacet specular + grazing Fresnel sheen on raised intaglio
  float NdotV_ink = clamp(dot(N_ink, V), 0.0, 1.0);
  float inkRough  = mix(0.32, 0.18, inkGloss);
  float inkSpecWeight = clamp(inkGloss * 0.92 + inkHeight * 0.35, 0.0, 1.0);
  vec3 oilF0 = vec3(0.058);
  vec3 intaglioSpec = (
      ggxSpecular(N_ink, V, L_key, inkRough, oilF0) * keyColor * 1.85
    + ggxSpecular(N_ink, V, L_sky, inkRough + 0.09, oilF0) * (fillColor * 0.95)
  ) * inkSpecWeight;

  // Grazing oil-ink Fresnel rim highlight & raking micro-bevel glint along raised strokes
  float inkFresnel = pow(max(1.0 - NdotV_ink, 1e-5), 3.1) * inkGloss * (0.20 + ridgeSlope * 0.65) * deskLightScale;
  intaglioSpec += srgbToLinear(vec3(0.99, 0.96, 0.90)) * (inkFresnel + litRidge * 0.24);

  // Subtle metallic slate/bronze ink accent on back face (backMask.r)
  if (backMetal > 0.01) {
    vec3 metalTint = mix(albedoLin * 1.4, srgbToLinear(vec3(0.62, 0.56, 0.45)), 0.45);
    vec3 backSpec = ggxSpecular(N_ink, V, L_key, 0.26, metalTint) * keyColor * 0.85;
    intaglioSpec = mix(intaglioSpec, intaglioSpec + backSpec, backMetal);
  }

  // Subtle daylight metallic hint of the embedded security thread beneath the cotton fibers
  if (threadMask > 0.05 && uWindow < 0.95) {
    float threadGlint = pow(max(dot(N_paper, H_key), 1e-5), 18.0) * 0.055 * (1.0 - uWindow) * deskLightScale;
    baseLit += srgbToLinear(vec3(0.72, 0.74, 0.78)) * (threadMask * threadGlint);
  }

  vec3 surfaceCol = baseLit + intaglioSpec;

  // ---------------------------------------------------------------------------
  // C. Optical-Variable Ink (2027 numeral, frontMask.r on front)
  // ---------------------------------------------------------------------------
  if (oviMask > 0.005) {
    float NdotH_ink = clamp(dot(N_ink, H_key), 0.0, 1.0);
    float tiltMag = length(vec2(uTiltY * 1.75, uTiltX * 1.35));
    float oviShift = clamp(
      (1.0 - NdotV_ink) * 1.95 + tiltMag * 1.25 + (1.0 - NdotH_ink) * 0.28 - 0.16,
      0.0,
      1.0
    );

    // 3-stop European OVI color shift: botanical emerald -> peacock teal -> royal cobalt-sapphire
    vec3 oviEmerald  = srgbToLinear(vec3(0.05, 0.47, 0.34));
    vec3 oviTeal     = srgbToLinear(vec3(0.06, 0.43, 0.58));
    vec3 oviSapphire = srgbToLinear(vec3(0.10, 0.24, 0.78));

    vec3 oviBase = oviShift < 0.48
      ? mix(oviEmerald, oviTeal, smoothstep(0.0, 1.0, oviShift / 0.48))
      : mix(oviTeal, oviSapphire, smoothstep(0.0, 1.0, (oviShift - 0.48) / 0.52));

    // Fine metallic pigment flake micro-sparkle (isotropic for 72x156mm tall note)
    vec2 flakeCell = floor(faceUv * vec2(204.0, 440.0));
    vec2 flakeRand = hash22(flakeCell) * 2.0 - 1.0;
    vec3 N_flake = normalize(N_ink + flakeRand.x * 0.22 * T_geom + flakeRand.y * 0.22 * B_geom);
    float flakeSparkle = pow(max(dot(N_flake, H_key), 1e-5), 30.0) * 0.68;

    // Metallic satin OVI shading + raised intaglio rim highlight
    vec3 oviF0 = mix(vec3(0.26), oviBase * 1.85, 0.78);
    float oviDiff = max(dot(N_ink, L_key), 0.0) * 0.62 + 0.24;
    vec3 oviSpec = ggxSpecular(N_ink, V, L_key, 0.21, oviF0) * keyColor * 1.85
                 + ggxSpecular(N_ink, V, L_sky, 0.32, oviF0) * fillColor * 1.15;
    vec3 oviRim  = oviBase * (2.05 * pow(max(1.0 - NdotV_ink, 1e-5), 2.4) * (0.30 + ridgeSlope * 0.95)) * deskLightScale;
    vec3 oviLit  = oviBase * (ambColor * 0.95 + keyColor * oviDiff * 0.62 + fillColor * 0.45)
                 + oviSpec
                 + oviRim
                 + (oviBase * 1.55 + vec3(0.14)) * flakeSparkle * deskLightScale;

    surfaceCol = mix(surfaceCol, oviLit, oviMask);
  }

  // ---------------------------------------------------------------------------
  // D. Holographic Sunrise-over-Hills Foil (frontMask.g on front)
  // ---------------------------------------------------------------------------
  if (foilMask > 0.005) {
    // Strip bounds matching tall-note ZONES.foil: u in [0.795, 0.942], v in [0.275, 0.895]
    vec2 foilUv = clamp(
      (faceUv - vec2(0.795, 0.275)) / vec2(0.942 - 0.795, 0.895 - 0.275),
      0.0,
      1.0
    );
    float fx = foilUv.x;
    float fy = 1.0 - foilUv.y; // 0 = foreground bay, 1 = upper sky
    float stripAspect = ((0.942 - 0.795) * uNoteAspect) / (0.895 - 0.275);

    float NdotV_foil = clamp(dot(N_geom, V), 0.0, 1.0);
    float NdotH_foil = clamp(dot(N_geom, H_key), 0.0, 1.0);

    // Responsive parallax sunrise lift in BOTH upright (phone) and sideways (laptop) tilts
    float tiltMagFoil = length(vec2(uTiltY, uTiltX));
    float sunLift = clamp(
      0.20 + uTiltY * 0.90 - uTiltX * 0.85 + tiltMagFoil * 0.32 + (1.0 - NdotV_foil) * 0.45,
      0.0,
      1.0
    );
    float hillParallax = uTiltY * 0.78 - uTiltX * 0.58;

    // Three layered sinusoidal engraved coastal hills with differential depth parallax
    float h3 = 0.48 + 0.056 * sin(fx * 5.1 + 0.65 + hillParallax * 0.34) + 0.020 * cos(fx * 10.6 - 0.35);
    float h2 = 0.37 + 0.050 * sin(fx * 4.5 + 2.35 + hillParallax * 0.64) + 0.016 * sin(fx * 9.4 + 1.15);
    float h1 = 0.27 + 0.040 * sin(fx * 5.7 + 4.10 + hillParallax * 0.96) + 0.012 * cos(fx * 12.8);

    float inH3 = smoothstep(h3 + 0.004, h3 - 0.004, fy);
    float inH2 = smoothstep(h2 + 0.004, h2 - 0.004, fy);
    float inH1 = smoothstep(h1 + 0.004, h1 - 0.004, fy);

    // Engraved ridge crest highlights
    float crest3 = exp(-sq((fy - h3) / 0.0072));
    float crest2 = exp(-sq((fy - h2) / 0.0068)) * (1.0 - inH1 * 0.85);
    float crest1 = exp(-sq((fy - h1) / 0.0062));
    float hillCrests = clamp(crest3 * (1.0 - inH2) + crest2 + crest1, 0.0, 1.0);

    // Topographic engraved contour lines inside each hill layer
    float contour3 = (0.5 + 0.5 * sin((fy - h3) * 195.0)) * inH3 * (1.0 - inH2);
    float contour2 = (0.5 + 0.5 * sin((fy - h2) * 180.0)) * inH2 * (1.0 - inH1);
    float contour1 = (0.5 + 0.5 * sin((fy - h1) * 215.0)) * inH1;
    float hillEngrave = contour3 * 0.55 + contour2 * 0.72 + contour1 * 0.45;

    // Rising engraved sun disc (perfect aspect-corrected circle scaled cleanly to strip width)
    float sunX = 0.50 + clamp(uTiltY * 0.11 + uTiltX * 0.07, -0.13, 0.13);
    float sunY = mix(0.465, 0.765, sunLift);
    vec2 dSun  = vec2((fx - sunX) * stripAspect, fy - sunY);
    float rSun = length(dSun);

    float sunR = 0.34 * stripAspect; // crisp circle ~68% of foil strip width
    float aboveHills = 1.0 - inH3;
    float sunDisc    = smoothstep(sunR * 1.12, sunR * 0.90, rSun) * aboveHills;
    float sunRing    = exp(-sq((rSun - sunR * 1.04) / (sunR * 0.085))) * aboveHills;
    float sunRings   = (0.5 + 0.5 * sin((rSun / max(sunR, 0.01)) * 18.5)) * smoothstep(sunR * 1.0, sunR * 0.20, rSun) * aboveHills;
    float sunHalo    = exp(-rSun / max(sunR * 2.35, 0.02)) * aboveHills * (0.45 + 0.55 * sunLift);

    // Fine radial engraved sunbeams fanning from the rising sun
    float sunAngle = atan(dSun.y, dSun.x);
    float rayBase  = max(0.5 + 0.5 * cos(sunAngle * 18.0 + hillParallax * 1.4), 1e-5);
    float rayWave  = pow(rayBase, 3.2);
    float sunBeams = rayWave * exp(-rSun / max(sunR * 4.8, 0.04)) * smoothstep(sunR * 0.70, sunR * 1.40, rSun) * aboveHills * (0.35 + 0.65 * sunLift);

    // Shimmering horizontal water-reflection lines in the foreground coastal bay
    float inBay = smoothstep(h1 + 0.002, h1 - 0.008, fy) * smoothstep(0.015, 0.045, fy);
    float waveBase  = max(0.5 + 0.5 * sin(fy * 285.0 + sin(fx * 11.0 + hillParallax * 2.2) * 1.15), 1e-5);
    float waveLines = pow(waveBase, 2.4);
    float sunPathWidth = 0.14 + max(h1 - fy, 0.0) * 0.85;
    float waterSunTrack = exp(-sq((fx - sunX) / max(sunPathWidth, 0.08))) * (0.35 + 0.65 * sunLift);
    float waterShimmer = inBay * waveLines * (0.28 + 0.92 * waterSunTrack);

    // Subtle double-hairline engraved foil strip border
    float borderX = smoothstep(0.045, 0.015, min(fx, 1.0 - fx));
    float borderY = smoothstep(0.014, 0.004, min(fy, 1.0 - fy));
    float foilBorder = max(borderX, borderY) * 0.35;

    // Refined European diffraction-grating sheen (plane-differentiated grating angles)
    float planeOffset = inH1 * 0.18 + (inH2 * (1.0 - inH1)) * 0.36 + (inH3 * (1.0 - inH2)) * 0.54;
    float phase = dot(foilUv, vec2(8.0, 4.2)) + uTiltY * 3.8 + uTiltX * 3.0 + NdotH_foil * 2.2 + planeOffset * 2.4;
    vec3 gratingCol = europeanFoilPalette(phase * 0.20);
    vec3 warmGold   = srgbToLinear(vec3(0.95, 0.84, 0.60));
    vec3 silverBase = srgbToLinear(vec3(0.76, 0.78, 0.80));

    // Perturb foil micro-normal along engraved features so specular glints sweep crisply
    float engraveBump = (hillEngrave - 0.5) * 0.20 + sunBeams * 0.18 + waterShimmer * 0.22;
    vec3 N_foil = normalize(N_geom + engraveBump * 0.35 * T_geom + (hillCrests * 0.25 - waterShimmer * 0.20) * B_geom);

    // Base metallic foil reflectance (brushed silver + refined diffraction sheen)
    vec3 foilF0 = mix(silverBase, gratingCol, 0.52);
    foilF0 = mix(foilF0, warmGold, clamp(sunDisc * 0.88 + sunHalo * 0.44 + sunBeams * 0.45 + waterShimmer * 0.35, 0.0, 0.90));
    float hillShade = mix(1.0, 0.64, inH3 * (1.0 - inH2))
                    * mix(1.0, 0.76, inH2 * (1.0 - inH1))
                    * mix(1.0, 0.84, inH1);
    foilF0 *= (hillShade + hillEngrave * 0.24);

    // Sharp metallic specular + broad brushed metallic sheen
    vec3 foilSpec = ggxSpecular(N_foil, V, L_key, 0.17, foilF0) * keyColor * 1.90
                  + ggxSpecular(N_foil, V, L_sky, 0.32, foilF0) * fillColor * 1.40;
    float foilFresnel = pow(max(1.0 - NdotV_foil, 1e-5), 2.8);
    vec3 foilDiffuse = foilF0 * (ambColor * 0.85 + keyColor * (0.28 + 0.35 * max(dot(N_foil, L_key), 0.0)));

    // Luminous engraved highlights along sun disc, sunbeams, hill crests, and water reflection
    float motifGlint = sunDisc * (0.76 + 0.25 * sunRings)
                     + sunRing * 0.68
                     + sunBeams * 0.46
                     + hillCrests * 0.58
                     + waterShimmer * 0.52
                     + foilBorder * 0.30;
    float glintCatch = 0.42 + 0.58 * pow(max(dot(N_foil, H_key), 1e-5), 6.0);
    vec3 motifCol = mix(gratingCol, warmGold, clamp(sunDisc + sunBeams * 0.6 + waterSunTrack * 0.5, 0.0, 1.0));

    vec3 foilLit = foilDiffuse
                 + foilSpec
                 + foilF0 * (foilFresnel * 0.34 * deskLightScale)
                 + motifCol * (motifGlint * glintCatch * 0.84 * deskLightScale);

    // In dark UV room, foil catches a dim cool lavender metallic reflection (does not fluoresce)
    foilLit += srgbToLinear(vec3(0.30, 0.20, 0.52)) * (ggxSpecular(N_foil, V, L_key, 0.24, vec3(0.7)).r * uUv * 0.20);

    surfaceCol = mix(surfaceCol, foilLit, foilMask);
  }

  // ---------------------------------------------------------------------------
  // E. Backlit Window Transmittance (Watermark + Thread + See-Through Register)
  // ---------------------------------------------------------------------------
  if (uWindow > 0.001) {
    vec3 oppAlbedoLin = srgbToLinear(
      isBack ? texture(uFrontAlbedo, oppUv).rgb : texture(uBackAlbedo, oppUv).rgb
    );
    vec3 oppMask = isBack ? texture(uFrontMask, oppUv).rgb : texture(uBackMask, oppUv).rgb;
    float oppInk = isBack ? texture(uFrontIntaglio, oppUv).r : texture(uBackIntaglio, oppUv).r;
    float oppReg = oppMask.b;

    // Hot-stamped foil blocks transmitted light from BOTH front and back views
    float anyFoil = isBack ? texture(uFrontMask, subUv).g : foilMask;

    // 1. Cotton-rag cloudiness & cylinder-mold watermark optical depth
    float ragFormation = 0.84 + 0.30 * ragCloud;
    float opticalDepth = clamp(0.56 + wmThickness * 0.62 - (ragCloud - 0.5) * 0.18, 0.06, 1.55);

    // Beer-Lambert wavelength-dependent paper transmission (thicker pulp shifts warm sepia)
    vec3 paperAbsorption = vec3(0.88, 1.12, 1.46);
    vec3 pulpTrans = exp(-paperAbsorption * opticalDepth * 1.38) * ragFormation;

    // Boost electrotype / thin-pulp watermark highlights cleanly
    float thinHighlight = smoothstep(0.0, -0.85, wmThickness);
    pulpTrans *= (1.0 + thinHighlight * 0.50);

    // 2. Embedded security thread blocks backlight strongly, leaving reverse-out text glowing
    float threadBlock = mix(1.0, 0.08, smoothstep(0.06, 0.90, threadMask));
    pulpTrans *= threadBlock;

    // 3. Hot-stamped foil strip is opaque metallic aluminum
    pulpTrans *= mix(1.0, 0.05, anyFoil);

    // 4. Ink absorption from both sides + subtle artistic bleed-through of opposite face
    float oppInkAtten  = mix(1.0, 0.38, oppInk);
    float faceInkAtten = mix(1.0, 0.58, inkHeight);
    vec3 facePigment   = mix(vec3(1.0), mix(vec3(0.82), albedoLin * 1.18, 0.85), clamp(inkHeight * 0.75 + faceReg * 0.85, 0.0, 1.0));
    vec3 oppPigment    = mix(vec3(1.0), mix(vec3(0.75), oppAlbedoLin * 1.15, 0.55), oppInk * 0.55);

    // 5. See-through register: opposite face's register mark transmits cleanly in true color
    // so front and back lock into one glowing compass mark
    vec3 regTransmit = mix(vec3(1.0), oppAlbedoLin * 1.24, clamp(oppReg * 0.94, 0.0, 1.0));
    float regBoost = 1.0 + max(faceReg, oppReg) * 0.24;

    // 6. Soft warm north-European window illumination + gentle thin-edge glow bleed
    vec3 windowLight = srgbToLinear(vec3(1.00, 0.968, 0.895)) * 1.50;
    float edgeDist = min(min(subUv.x, 1.0 - subUv.x) * uNoteAspect, min(subUv.y, 1.0 - subUv.y));
    float edgeBleed = 1.0 + exp(-edgeDist * 42.0) * 0.16;
    float centerSoft = 1.0 - 0.10 * dot(subUv - 0.5, subUv - 0.5);

    vec3 transmitted = windowLight
      * pulpTrans
      * oppInkAtten
      * faceInkAtten
      * facePigment
      * oppPigment
      * regTransmit
      * (regBoost * edgeBleed * centerSoft);

    // Keep front-face register ink crisp and saturated against the glowing paper
    transmitted = mix(transmitted, transmitted * (albedoLin * 1.12), faceReg * 0.55);

    // Fade transmitted window light smoothly in UV dark-room mode
    surfaceCol += transmitted * uWindow * (1.0 - uUv * 0.94);
  }

  // ---------------------------------------------------------------------------
  // F. 365nm Ultraviolet Lamp (Full-Note Dramatic Fluorescence + Silk Fibers)
  // ---------------------------------------------------------------------------
  if (uUv > 0.001) {
    // Aspect-corrected distance from UV inspection torch beam center
    vec2 lampDelta = (faceUv - vec2(uLampU, uLampV)) * vec2(uNoteAspect, 1.0);
    float lampDist = length(lampDelta);

    // Broad, dramatic full-note 365nm torch cone + subtle ambient UV floor (0.18)
    float beamCore = smoothstep(0.76, 0.14, lampDist);
    float beamHalo = exp(-sq(lampDist) / sq(0.56));
    float uvBeam   = mix(0.18, 1.0, clamp(beamCore * 0.72 + beamHalo * 0.62, 0.0, 1.0));

    // Subtle incidence attenuation as the note tilts steeply away from the lamp
    float uvIncidence = clamp(0.38 + 0.62 * max(dot(N_paper, normalize(vec3(0.0, 0.08, 1.0))), 0.0), 0.30, 1.0);
    float uvPower = uUv * uvBeam * uvIncidence;

    // 1. Unbrightened 100% cotton rag goes hushed deep violet-black for dramatic fluorescence contrast
    vec3 ragUvBase = srgbToLinear(vec3(0.06, 0.05, 0.13)) * (0.86 + 0.28 * ragCloud);
    // Regular daylight ink absorbs UV (appears dark charcoal-violet)
    float daylightInkAbsorb = mix(1.0, 0.20, clamp(inkHeight * 0.90 + (1.0 - dot(albedoSrgb, vec3(0.333))) * 0.45, 0.0, 1.0));
    vec3 uvReflected = ragUvBase * daylightInkAbsorb * (1.0 - foilMask * 0.78);

    // Subtle violet specular edge along raised intaglio ink under the UV torch
    vec3 L_lamp = normalize(vec3((uLampU - faceUv.x) * 1.4, (faceUv.y - uLampV) * 1.4, 0.85));
    float uvInkGlint = ggxSpecular(N_ink, V, L_lamp, 0.26, vec3(0.05)).r * inkGloss * 0.42;
    uvReflected += srgbToLinear(vec3(0.30, 0.18, 0.64)) * uvInkGlint;

    // 2. Hidden Stokes-shift fluorescent UV drawing + 8-tap soft optical bloom halo
    vec2 uvt1 = uUvTexelSize * 2.0;
    vec2 uvt2 = uUvTexelSize * 3.6;
    vec3 uvDrawLin = sampleFaceUvLinear(isBack, faceUv);
    vec3 uvBloomLin = (
        sampleFaceUvLinear(isBack, faceUv + vec2( uvt1.x, 0.0))
      + sampleFaceUvLinear(isBack, faceUv + vec2(-uvt1.x, 0.0))
      + sampleFaceUvLinear(isBack, faceUv + vec2(0.0,  uvt1.y))
      + sampleFaceUvLinear(isBack, faceUv + vec2(0.0, -uvt1.y))
      + sampleFaceUvLinear(isBack, faceUv + vec2( uvt2.x,  uvt2.y))
      + sampleFaceUvLinear(isBack, faceUv + vec2(-uvt2.x,  uvt2.y))
      + sampleFaceUvLinear(isBack, faceUv + vec2( uvt2.x, -uvt2.y))
      + sampleFaceUvLinear(isBack, faceUv + vec2(-uvt2.x, -uvt2.y))
    ) * 0.125;

    vec3 uvDrawingEmission = uvDrawLin * 3.9 + uvBloomLin * 1.45;

    // 3. Embedded fluorescent silk fibers (mirrored automatically on back via subUv)
    vec3 uvFibersSrgb = texture(uUvFibersMap, subUv).rgb;
    vec3 uvFibersLin  = srgbToLinear(uvFibersSrgb);
    vec3 uvFiberEmission = uvFibersLin * 3.8;

    surfaceCol += (uvReflected + uvDrawingEmission + uvFiberEmission) * uvPower;
  }

  // Subtle uniform physical cut-sheet paper edge darkening along all four edges
  float cutEdgeDist = min(min(subUv.x, 1.0 - subUv.x) * uNoteAspect, min(subUv.y, 1.0 - subUv.y));
  float cutEdge = smoothstep(0.0, 0.0025, cutEdgeDist);
  surfaceCol *= mix(0.90, 1.0, cutEdge);

  // Filmic tone-mapping & sRGB output
  vec3 mapped = filmicToneMap(surfaceCol);
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(clamp(linearToSrgb(mapped) + dither, 0.0, 1.0), 1.0);
}
`;
