import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const N = 1024;
const BATCH = 32;
const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

const field = `
uniform sampler2D bed;
uniform bool packedBed;
const float dx = 2.0 / 1024.0;

vec2 encodeBed(float z) {
    if (!packedBed) return vec2(z, 0.0);
    float k = floor(clamp(0.5 + z / 0.064, 0.0, 1.0) * 65535.0 + 0.5);
    return vec2(floor(k / 256.0), mod(k, 256.0)) / 255.0;
}

float decodeBed(vec2 a) {
    if (!packedBed) return a.x;
    return (dot(a, vec2(65280.0, 255.0)) / 65535.0 - 0.5) * 0.064;
}

float level(vec2 p) {
    return decodeBed(texture(bed, p * 0.5 + 0.5).rg);
}

// The board pivots well beyond the edge of the bed.
float dressed(vec2 p, float turn) {
    vec2 q = p - vec2(-1.06 + turn * 0.31, -2.85 - turn * 0.23);
    float r = length(q);
    float a = r * 78.0 + 0.65 * n2(q * 3.1 + turn);
    float b = r * 213.0 + 1.7 * n2(q * 4.0);
    float z = 0.000083 * sin(a) + 0.000029 * sin(b);
    z += 0.00022 * (n2(p * 5.2 + turn) - 0.5);
    z += 0.000042 * (n2(p * 87.0) - 0.5);
    return z;
}
`;

const prepareFS = header + field + `
in vec2 uv;
out vec4 frag;
uniform float edge;
uniform float turn;
uniform bool first;

void main() {
    vec2 p = 2.0 * uv - 1.0;
    float z = dressed(p, turn);
    if (first) {
        float r = length(p);
        z -= 0.0041 * exp(-r * r / 0.000045);
        float t = (r - 0.010) / 0.0045;
        z += 0.00079 * exp(-t * t);
    } else {
        float k = 1.0 - smoothstep(edge - 0.005, edge + 0.005, p.x);
        z = mix(level(p), z, k);
    }
    frag = vec4(encodeBed(z), 0.0, 1.0);
}
`;

const cutFS = header + field + `
in vec2 uv;
out vec4 frag;
uniform vec4 paths[32];
// Pressure, signed bend, and the direction of the last moving point.
uniform vec4 pushData[32];
uniform int count;

void main() {
    vec2 p = uv * 2.0 - 1.0;
    float old = level(p);
    float z = old;
    float nearest = 1.0;
    float bank = 0.0;
    float depth = 0.0;
    float heap = 0.0;
    float influence = 0.0;

    for (int i = 0; i < 32; ++i) {
        if (i >= count) break;
        vec4 ab = paths[i];
        vec4 data = pushData[i];
        vec2 v = ab.zw - ab.xy;
        vec2 d = p - ab.xy;
        float t = clamp(dot(d, v) / max(dot(v, v), 1e-10), 0.0, 1.0);
        vec2 e = d - t * v;
        float f = data.x;
        float width = 0.0082 + 0.0028 * f;
        float r = length(e) / width;
        if (r < nearest || (nearest >= 1.0 && r < 2.45)) {
            if (r < nearest || nearest == 1.0) {
                nearest = r;
                float side = dot(e, vec2(-data.w, data.z)) / width;
                float outside = 1.0 - 0.36 * data.y * clamp(side, -1.0, 1.0);
                float grit = n2(p * 213.0);
                float b = (r - 1.12 - 0.045 * (grit - 0.5)) / 0.405;
                bank = (0.00145 + 0.00122 * f) * outside * exp(-b * b);
                depth = (0.0031 + 0.0032 * f) *
                    max(0.0, 1.0 - sqrt(r * r + 0.025) / 1.012);
                influence = 1.0 - smoothstep(0.48, 1.30, r);
            }
        }
        if (i == count - 1) {
            vec2 front = p - ab.zw - data.zw * (width * 1.05);
            float along = dot(front, data.zw) / 0.0056;
            float across = dot(front, vec2(-data.w, data.z)) / 0.009;
            heap = 0.0018 * f * exp(-along * along - across * across);
        }
    }

    // A second pass of the point shears off the old banks. The displaced
    // sand can partially fill an earlier trench at either side of the cut.
    float floorZ = -depth + 0.00010 * (n2(p * 165.0) - 0.5);
    float shoulder = max(bank, heap);
    float raised = max(old, shoulder);
    raised = mix(old, raised, smoothstep(0.00001, 0.00065, shoulder));
    z = mix(raised, min(old * 0.24, floorZ), influence);
    z += shoulder * influence * 0.32;
    if (length(p) > 0.997) z = old;
    frag = vec4(encodeBed(z), 0.0, 1.0);
}
`;

const relaxFS = header + field + `
in vec2 uv;
out vec4 frag;

// Flux across an edge is equal and opposite for its two cells.
float slip(float a, float b, float limit) {
    float d = b - a;
    return sign(d) * max(0.0, abs(d) - limit);
}

void main() {
    vec2 p = uv * 2.0 - 1.0;
    vec2 x = vec2(dx, 0.0);
    vec2 y = x.yx;
    float z = level(p);
    float lim = 0.64941 * dx;
    float f = slip(z, level(p + x), lim) + slip(z, level(p - x), lim)
            + slip(z, level(p + y), lim) + slip(z, level(p - y), lim);
    lim *= 1.414214;
    float g = slip(z, level(p + x + y), lim) + slip(z, level(p - x - y), lim)
            + slip(z, level(p + x - y), lim) + slip(z, level(p - x + y), lim);
    z += 0.165 * f + 0.072 * g;
    frag = vec4(encodeBed(z), 0.0, 1.0);
}
`;

// Store the desired diffuse colours in linear light, using the room's
// actual display transform to find the exposure of each swatch.
const paletteFS = header + `
out vec4 frag;
void main() {
    int i = int(gl_FragCoord.x);
    vec3 c = vec3(251.0, 243.0, 226.0);
    if (i == 1) c = vec3(185.0, 183.0, 180.0);
    if (i == 2) c = vec3(228.0, 207.0, 166.0);
    if (i == 3) c = vec3(181.0, 159.0, 125.0);
    c /= 255.0;
    vec3 lo = vec3(0.0), hi = vec3(16.0);
    for (int j = 0; j < 15; ++j) {
        vec3 m = 0.5 * (lo + hi);
        bvec3 below = lessThan(film(m), c);
        lo = mix(lo, m, below);
        hi = mix(m, hi, below);
    }
    frag = vec4(sqrt((lo + hi) / 32.0), 1.0);
}
`;

const materialFS = header + `
in vec2 uv;
out vec4 frag;

void main() {
    vec2 p = gl_FragCoord.xy;
    vec2 cell = floor(p);
    vec2 g = h22(cell);
    float stone = h21(cell + 71.9);
    // Two sizes of aggregate. Coordinates wrap at the tile boundary.
    vec2 a = floor(p * 0.5);
    float cluster = h21(a + 23.1);
    float mica = h21(cell + 13.7);
    frag = vec4(g.x, mix(stone, cluster, 0.26), g.y, mica);
}
`;

const roomFS = header + field + `
in vec2 uv;
out vec4 frag;
uniform sampler2D matter;
uniform sampler2D swatches;
uniform vec4 lens;
uniform vec3 eye;
uniform vec3 pointPos;
uniform float boardX;
uniform float pixel;

const float sn = 0.78801075;
const float cs = 0.61566148;
const vec3 forwardV = vec3(0.0, cs, -sn);
const vec3 riseV = vec3(0.0, sn, cs);
const vec3 sun = vec3(-0.86575, 0.29161, 0.406737);
const float wallR = 2.38;
const float dropZ = 0.092;
const float lipR = 1.074;
const float pi = 3.14159265;

vec3 safeUnit(vec3 v) {
    return v * inversesqrt(max(1e-16, dot(v, v)));
}

vec3 paint(int i) {
    vec3 a = texelFetch(swatches, ivec2(i, 0), 0).rgb;
    return a * a * 16.0;
}

float sq(float x) { return x * x; }

float windowLight(vec3 p) {
    // Intersect the sun ray with the jamb plane. The sill is below
    // floor level. An off-axis reveal clips the near end of the beam.
    float t = max(0.0, (p.x + 2.12) / 0.86575);
    float y = p.y + t * sun.y;
    float z = p.z + t * sun.z;
    float w = 0.004 + t * 0.00465;
    float a = smoothstep(-0.355 - w, -0.355 + w, y);
    float b = 1.0 - smoothstep(1.874 - w, 1.874 + w, y);
    float c = 1.0 - smoothstep(1.91 - w, 1.91 + w, z);
    return a * b * c;
}

float cylinderT(vec3 ro, vec3 rd, float radius, float branch) {
    float a = max(dot(rd.xy, rd.xy), 1e-9);
    float b = dot(ro.xy, rd.xy);
    float d = b * b - a * (dot(ro.xy, ro.xy) - radius * radius);
    if (d < 0.0) return 1e4;
    return (-b + branch * sqrt(max(d, 0.0))) / a;
}

// A silhouette measured in the plane perpendicular to the incoming ray.
// The penumbra is the angular diameter of the sun times the separation.
float castPart(vec3 p, vec3 axis, float a, float b, float ra, float rb) {
    vec3 q = pointPos + axis * a - p;
    vec3 v = axis * (b - a);
    vec3 d = q - sun * dot(q, sun);
    vec3 e = v - sun * dot(v, sun);
    float t = clamp(-dot(d, e) / max(1e-9, dot(e, e)), 0.0, 1.0);
    float dist = dot(q + t * v, sun);
    float w = max(pixel * 0.60, 0.00465 * max(0.0, dist));
    float r = mix(ra, rb, t);
    float x = length(d + e * t);
    float cover = 1.0 - smoothstep(r - w, r + w, x);
    return cover * min(1.0, 1.32 * r / w) * smoothstep(-w, w, dist);
}

float weightShade(vec3 p, vec3 axis) {
    float a = castPart(p, axis, 0.0, 0.039, 0.0006, 0.008);
    float b = castPart(p, axis, 0.036, 0.151, 0.007, 0.0528);
    float c = castPart(p, axis, 0.149, 0.181, 0.0528, 0.043);
    float d = castPart(p, axis, 0.177, 0.213, 0.040, 0.013);
    float wire = castPart(p, axis, 0.21, 4.0, 0.00057, 0.00057);
    return max(max(a, b), max(max(c, d), wire));
}

float sandSun(vec2 p, float z) {
    vec2 dir = sun.xy / 0.913545;
    float horizon = -1.0;
    // Dense samples at the foot of a bank, wider ones across a trench.
    for (int i = 1; i <= 12; ++i) {
        float j = float(i);
        float t = dx * (0.68 * j + 0.062 * j * j);
        float h = level(p + dir * t);
        horizon = max(horizon, (h - z - 0.000095) / t);
    }
    return 1.0 - smoothstep(0.409, 0.477, horizon);
}

vec3 sandColour(vec3 p, vec3 rd, vec3 axis, float footprint) {
    vec2 q = p.xy;
    float z = level(q);
    vec2 e = vec2(dx, 0.0);
    float l = level(q - e), r = level(q + e);
    float b = level(q - e.yx), t = level(q + e.yx);
    vec2 slope = vec2(r - l, t - b) / (2.0 * dx);
    float cavity = clamp((l + r + b + t - 4.0 * z) * 190.0, -0.12, 0.26);
    vec3 n = safeUnit(vec3(-slope, 1.0));
    vec3 pos = vec3(q, z);
    float sunlit = windowLight(pos) * sandSun(q, z);
    sunlit *= 1.0 - weightShade(pos, axis);
    float incidence = max(0.0, dot(n, sun)) / sun.z;

    vec2 tex = q * 1.372 + 0.27;
    vec4 grain = texture(matter, tex);
    vec4 fine = texture(matter, vec2(tex.y, -tex.x) * 1.977 + 0.43);
    float scale = clamp(0.0017 / max(footprint, 0.0001), 0.32, 1.0);
    float fleck = (grain.x - 0.5) * 0.105 + (fine.y - 0.5) * 0.075;
    float grey = smoothstep(0.77, 0.965, grain.y);
    float ochre = 1.0 - smoothstep(0.025, 0.17, grain.y);
    vec3 tint = vec3(1.0) + scale * (vec3(fleck)
        - grey * vec3(0.135, 0.108, 0.065)
        - ochre * vec3(0.012, 0.066, 0.124));
    tint *= 0.989 + 0.022 * n2(q * 29.0);
    float edge = 1.0 - smoothstep(0.974, 1.001, length(q));
    float ao = (1.0 - cavity) * (0.88 + 0.12 * edge);
    ao *= 1.0 - 0.21 * exp(-length(q - pointPos.xy) * 58.0)
                       * exp(-max(pointPos.z, 0.0) * 59.0);
    vec3 ambient = paint(3) * ao * (0.78 + 0.22 * n.z);
    vec3 direct = max(vec3(0.0), paint(2) - paint(3));
    float rough = 1.0 + scale * 0.095 * (grain.z - fine.x);
    vec3 col = tint * (ambient + direct * sunlit * incidence * rough);
    vec3 facet = safeUnit(n + vec3(grain.xz - 0.5, 0.0) * 1.38);
    float spec = max(0.0, dot(facet, safeUnit(sun - rd)));
    float mica = smoothstep(0.925, 0.995, grain.w) *
                 smoothstep(0.993, 0.9997, spec);
    col += vec3(0.38, 0.32, 0.21) * mica * scale * sunlit;
    return col;
}

vec3 plaster(vec3 p, vec3 n, vec3 axis, float kind) {
    vec2 q = kind > 1.5 ? vec2(atan(p.y, p.x) * wallR, p.z) : p.xy;
    vec2 skew = vec2(q.x + 0.33 * q.y, q.y - 0.12 * q.x);
    float skim = n2(skew * vec2(3.2, 8.7));
    float blade = n2(skew * vec2(11.0, 41.0) + skim * 2.2);
    vec4 pore = texture(matter, q * 0.73);
    float relief = 0.014 * (skim - 0.5) + 0.010 * (blade - 0.5)
                 + 0.019 * (pore.x - 0.5);
    float radius = length(p.xy);
    float light = windowLight(p);
    float bounce = 1.0;
    if (kind < 0.5) {
        float gap = max(0.0, radius - lipR);
        bounce -= 0.25 * exp(-gap * 29.0) + 0.065 * exp(-gap * 5.8);
        bounce -= 0.13 * exp(-max(0.0, wallR - radius) * 8.0);
        float hit = cylinderT(p, sun, lipR, -1.0);
        if (hit > 0.0 && hit < 5.0) {
            float h = p.z + hit * sun.z;
            light *= smoothstep(-0.004, 0.005, h);
        }
    } else if (kind > 1.5) {
        bounce = 0.95 + 0.14 * smoothstep(0.0, 1.4, p.z);
        bounce -= 0.16 * exp(-max(0.0, p.z + dropZ) * 8.0);
    } else {
        bounce = 0.90 + 0.10 * max(n.z, 0.0);
        bounce -= 0.105 * exp(-abs(radius - 1.0) * 160.0);
    }
    light *= 1.0 - weightShade(p, axis);
    float lambert = max(0.0, dot(sun, n) + relief * 0.7) / sun.z;
    vec3 shade = paint(1) * bounce;
    vec3 warm = max(vec3(0.0), paint(0) - paint(1));
    return (shade + warm * light * lambert) * (1.0 + relief);
}

// Intersect a finite turned section in coordinates along the suspension.
// Keeping the actual silhouette also gives the steel tip its correct length.
void section(vec3 o, vec3 d, vec3 axis, float za, float zb,
             float ra, float rb, float metal, inout float nearest,
             inout vec3 normalV, inout vec2 finish) {
    float oz = dot(o, axis), dz = dot(d, axis);
    vec3 u = o - axis * oz, v = d - axis * dz;
    float k = (rb - ra) / (zb - za);
    float s = ra + k * (oz - za);
    float a = dot(v, v) - sq(k * dz);
    float b = dot(u, v) - s * k * dz;
    float c = dot(u, u) - s * s;
    float disc = b * b - a * c;
    if (disc < 0.0 || abs(a) < 1e-8) return;
    float root = sqrt(max(0.0, disc));
    float t0 = (-b - root) / a;
    float t1 = (-b + root) / a;
    for (int j = 0; j < 2; ++j) {
        float t = j == 0 ? min(t0, t1) : max(t0, t1);
        float z = oz + dz * t;
        if (t > 0.0 && t < nearest && z >= za && z <= zb) {
            nearest = t;
            normalV = safeUnit(u + v * t - axis * k * (ra + k * (z - za)));
            finish = vec2(z, metal);
        }
    }
}

vec3 reflectedRoom(vec3 p, vec3 r, float blur) {
    float t = cylinderT(p, r, wallR, 1.0);
    vec3 w = p + r * min(t, 30.0);
    float floorMix = 1.0 - smoothstep(-blur, blur, w.z + dropZ);
    float sill = smoothstep(-0.13 - blur, -0.13 + blur, w.z);
    float head = 1.0 - smoothstep(2.24 - blur, 2.24 + blur, w.z);
    float jamb = smoothstep(-0.48 - blur, -0.48 + blur, w.y)
               * (1.0 - smoothstep(1.75 - blur, 1.75 + blur, w.y));
    float opening = jamb * sill * head * (1.0 - smoothstep(-1.7, -1.2, w.x));
    vec3 wall = paint(1) * (0.64 + 0.55 * smoothstep(-0.1, 1.3, w.z));
    wall *= 1.0 - 0.38 * exp(-abs(w.z + 0.06) * 7.0);
    wall += vec3(5.8, 5.35, 4.65) * opening;
    float tf = max(0.0, -p.z / min(-0.0001, r.z));
    vec2 ground = p.xy + r.xy * tf;
    float radius = length(ground);
    vec3 floorC = mix(paint(2) * 0.83, paint(1) * 0.71,
                      smoothstep(0.94 - blur, 1.10 + blur, radius));
    floorC *= 1.0 - 0.35 * exp(-sq((radius - 1.06) / (0.055 + blur)));
    return mix(wall, floorC, floorMix);
}

vec3 turned(vec3 p, vec3 rd, vec3 n, vec3 axis, vec2 finish) {
    float z = finish.x;
    float steel = finish.y;
    vec3 radial = safeUnit(p - pointPos - axis * z);
    float angle = atan(radial.y, radial.x);
    float wear = smoothstep(0.072, 0.137, z) * (1.0 - smoothstep(0.157, 0.18, z));
    wear *= 0.33 + 0.67 * n2(vec2(angle * 1.4, z * 31.0));
    float lines = sin(z * 3080.0 + 1.4 * sin(z * 371.0) + 0.13 * sin(angle * 3.0));
    float lathe = lines * (1.0 - smoothstep(0.00055, 0.0026, pixel));
    vec3 tangent = safeUnit(axis - n * dot(axis, n));
    n = safeUnit(n + tangent * (0.009 * lathe + 0.004 * sin(z * 677.0)));
    vec3 r = reflect(rd, n);
    float facing = clamp(-dot(n, rd), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, 5.0);
    vec3 brass = vec3(0.81, 0.455, 0.126);
    vec3 f = mix(brass, vec3(0.51, 0.545, 0.57), steel);
    f = mix(f, vec3(0.97), fresnel);
    float blur = 0.048 + wear * 0.19 + steel * 0.032;
    vec3 env = reflectedRoom(p, r, blur);
    vec3 col = env * f * (0.88 - 0.18 * wear);
    col += paint(3) * f * (0.10 + 0.27 * wear);
    float nd = max(0.0, dot(n, sun));
    float shine = max(0.0, dot(r, sun));
    col += f * nd * 0.12;
    col += vec3(1.0, 0.94, 0.79) * (6.0 * pow(shine, 510.0)
           + 0.56 * pow(shine, 46.0)) * (1.0 - 0.63 * wear);
    return col * (1.0 + 0.018 * lathe);
}

void main() {
    vec2 filmPos = (uv - lens.xy) * vec2(lens.z, 1.0) / lens.w;
    vec3 rd = safeUnit(forwardV + vec3(filmPos.x, 0.0, 0.0) + riseV * filmPos.y);
    vec3 axis = safeUnit(vec3(0.0, 0.0, 4.0) - pointPos);
    float down = max(0.00001, -rd.z);
    float planeT = eye.z / down;
    vec3 plane = eye + rd * planeT;
    float radius = length(plane.xy);
    float footprint = max(pixel, pixel * planeT / max(0.1, length(eye)));
    float sceneT = (eye.z + dropZ) / down;
    vec3 p = eye + rd * sceneT;
    vec3 n = vec3(0.0, 0.0, 1.0);
    float kind = 0.0;
    float wallT = cylinderT(eye, rd, wallR, 1.0);
    if (wallT > 0.0 && wallT < sceneT) {
        sceneT = wallT;
        p = eye + rd * sceneT;
        n = safeUnit(vec3(-p.xy, 0.0));
        kind = 2.0;
    }
    float sideT = cylinderT(eye, rd, lipR, -1.0);
    if (sideT > 0.0 && sideT < sceneT) {
        vec3 sideP = eye + rd * sideT;
        if (sideP.z <= 0.0 && sideP.z >= -dropZ) {
            p = sideP;
            sceneT = sideT;
            n = safeUnit(vec3(p.xy, 0.0));
            n = safeUnit(mix(n, vec3(0.0, 0.0, 1.0),
                             0.45 * smoothstep(-0.012, 0.0, p.z)));
            kind = 1.0;
        }
    }
    bool onBed = radius < 1.0 && planeT < sceneT;
    if (radius <= lipR && planeT <= sceneT) {
        sceneT = planeT;
        p = plane;
        kind = 1.0;
        float bevel = smoothstep(lipR - 0.012, lipR, radius);
        n = safeUnit(vec3(plane.xy * bevel * 0.83, 1.0));
    }

    vec3 col;
    if (onBed) {
        // One correction for the relief viewed obliquely.
        float z = level(plane.xy);
        vec3 sandP = plane - rd * (z / down);
        col = sandColour(sandP, rd, axis, footprint);
        float seam = smoothstep(1.0 - 1.5 * footprint, 1.0, radius);
        col *= 1.0 - 0.105 * seam;
        sceneT -= z / down;
    } else {
        col = plaster(p, n, axis, kind);
    }

    // Only the leading edge of the levelling board enters the circle.
    if (boardX > -1.1 && onBed) {
        float x = plane.x - boardX;
        float w = max(footprint, 0.0003);
        float thrown = smoothstep(-w, w, x) * (1.0 - smoothstep(0.025, 0.030, x));
        col *= 1.0 - 0.24 * thrown * windowLight(plane);
        float blade = smoothstep(-0.018 - w, -0.018 + w, x)
                    * (1.0 - smoothstep(-w, w, x));
        vec3 wood = mix(paint(3), paint(2), 0.35) * 0.78;
        wood *= 0.96 + 0.08 * n2(vec2(plane.y * 8.0, x * 430.0));
        wood += vec3(0.27, 0.23, 0.17) * smoothstep(-0.004, 0.0, x);
        col = mix(col, wood, blade);
    }

    vec3 o = eye - pointPos;
    float nearest = sceneT;
    vec3 normalV = vec3(0.0);
    vec2 finish = vec2(0.0);
    vec3 mid = pointPos + axis * 0.108 - eye;
    vec3 miss = mid - rd * dot(mid, rd);
    if (dot(miss, miss) < 0.0169) {
        section(o, rd, axis, 0.0, 0.037, 0.00038, 0.0074, 1.0, nearest, normalV, finish);
        section(o, rd, axis, 0.037, 0.042, 0.0074, 0.0105, 1.0, nearest, normalV, finish);
        section(o, rd, axis, 0.042, 0.148, 0.0105, 0.0515, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.148, 0.154, 0.0515, 0.05294, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.154, 0.169, 0.05294, 0.05294, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.169, 0.174, 0.05294, 0.0508, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.174, 0.188, 0.0508, 0.035, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.188, 0.194, 0.035, 0.015, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.194, 0.208, 0.015, 0.015, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.208, 0.213, 0.015, 0.0115, 0.0, nearest, normalV, finish);
        section(o, rd, axis, 0.213, 0.216, 0.0115, 0.00055, 0.0, nearest, normalV, finish);
        if (nearest < sceneT) {
            col = turned(eye + rd * nearest, rd, normalV, axis, finish);
        }
    }

    // Closest approach of a camera ray to the taut wire.
    float ad = dot(axis, rd);
    float wireT = (dot(o, axis) * ad - dot(o, rd)) / max(1e-7, 1.0 - ad * ad);
    float wireZ = dot(o + rd * wireT, axis);
    if (wireZ >= 0.214 && wireZ < 4.0 && wireT > 0.0 && wireT < nearest) {
        vec3 delta = o + rd * wireT - axis * wireZ;
        float dist = length(delta);
        float w = max(0.00001, pixel * wireT / max(0.1, length(eye)));
        float crossW = 0.00057;
        float cover = (1.0 - smoothstep(crossW - 0.64 * w, crossW + 0.64 * w, dist))
                    * min(1.0, 1.7 * crossW / w);
        vec3 wireN = safeUnit(-rd + axis * ad);
        vec3 wireR = reflect(rd, wireN);
        float gleam = pow(max(0.0, dot(wireR, sun)), 34.0);
        float band = 1.0 - smoothstep(0.0, 0.18, abs(dot(axis, safeUnit(sun - rd))));
        vec3 wireC = vec3(0.095, 0.079, 0.055) +
                     vec3(0.72, 0.62, 0.44) * (gleam + 0.48 * band);
        col = mix(col, wireC, cover);
    }
    frag = vec4(dither(film(max(col, vec3(0.0))), gl_FragCoord.xy), 1.0);
}
`;

export default function picture(S) {
    const gl = S.gl;
    const make = (source, name) => program(gl, SCREEN, source, 'let-go / ' + name);
    const prep = make(prepareFS, 'dress');
    const plough = make(cutFS, 'plough');
    const settle = make(relaxFS, 'repose');
    const palette = make(paletteFS, 'exposure');
    const grains = make(materialFS, 'aggregate');
    const room = make(roomFS, 'room');

    const opts = {
        type: 'half', channels: 2, filter: gl.LINEAR,
        wrap: gl.CLAMP_TO_EDGE, depth: false
    };
    let a = target(gl, N, N, opts);
    let b = target(gl, N, N, opts);
    const packed = !a.half;
    const swatches = target(gl, 4, 1, {
        type: 'byte', channels: 4, filter: gl.NEAREST,
        wrap: gl.CLAMP_TO_EDGE, depth: false
    });
    const matter = target(gl, 1024, 1024, {
        type: 'byte', channels: 4, filter: gl.LINEAR,
        wrap: gl.REPEAT, depth: false
    });

    const paths = new Float32Array(BATCH * 4);
    const data = new Float32Array(BATCH * 4);
    const pathLoc = gl.getUniformLocation(plough.p, 'paths[0]');
    const dataLoc = gl.getUniformLocation(plough.p, 'pushData[0]');
    let count = 0;
    let minX = 1, minY = 1, maxX = -1, maxY = -1;
    let lastX = 10, lastY = 10, dirX = 0, dirY = 1;
    let previousSweep = -1, turn = 0;
    let view = S.view;
    let cx, cy, aspect, focal, distance, pixel;
    const sn = 0.78801075, cs = 0.61566148;

    function bindTex(unit, tex) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
    }

    function bedPass(pass, dst, src) {
        dst.bind();
        pass.use();
        bindTex(0, src.tex);
        gl.uniform1i(pass.u.bed, 0);
        gl.uniform1i(pass.u.packedBed, packed ? 1 : 0);
    }

    function swap() {
        const tmp = a;
        a = b;
        b = tmp;
    }

    function state() {
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.DITHER);
    }

    state();
    swatches.bind();
    palette.use();
    quad(gl);
    matter.bind();
    grains.use();
    quad(gl);

    bedPass(prep, a, b);
    gl.uniform1i(prep.u.first, 1);
    gl.uniform1f(prep.u.turn, 0);
    gl.uniform1f(prep.u.edge, 1.01);
    quad(gl);

    function resize(v) {
        view = v;
        aspect = v.w / Math.max(1, v.h);
        if (v.tall) {
            distance = 3.72;
            cx = 0.5;
            cy = 0.602;
            focal = distance * Math.min(0.453 * aspect, 0.397);
        } else {
            distance = 3.58;
            cx = 0.617;
            cy = 0.491;
            focal = distance * Math.min(0.535, 0.343 * aspect);
        }
        pixel = distance / Math.max(1, focal * v.ph);
    }

    function at(x, y) {
        const u = (x / view.w - cx) * aspect / focal;
        const v = (1 - y / view.h - cy) / focal;
        const t = distance * sn / Math.max(1e-7, sn - v * cs);
        return { x: u * t, y: -distance * cs + (cs + v * sn) * t };
    }

    function cut(x0, y0, x1, y1, force) {
        if (count === BATCH) work();
        const i = count * 4;
        const vx = x1 - x0, vy = y1 - y0;
        const len = Math.hypot(vx, vy);
        const x = len > 1e-7 ? vx / len : dirX;
        const y = len > 1e-7 ? vy / len : dirY;
        const connected = Math.abs(x0 - lastX) + Math.abs(y0 - lastY) < 0.006;
        const bend = connected ? (dirX * y - dirY * x) * 4.5 : 0;
        paths[i] = x0;
        paths[i + 1] = y0;
        paths[i + 2] = x1;
        paths[i + 3] = y1;
        data[i] = Math.min(1, Math.max(0, force));
        data[i + 1] = Math.min(1, Math.max(-1, bend));
        data[i + 2] = x;
        data[i + 3] = y;
        dirX = x;
        dirY = y;
        lastX = x1;
        lastY = y1;
        minX = Math.min(minX, x0, x1);
        minY = Math.min(minY, y0, y1);
        maxX = Math.max(maxX, x0, x1);
        maxY = Math.max(maxY, y0, y1);
        count++;
    }

    function work() {
        if (!count) return;
        const x0 = Math.max(0, Math.floor((minX + 1) * N * 0.5) - 17);
        const y0 = Math.max(0, Math.floor((minY + 1) * N * 0.5) - 17);
        const x1 = Math.min(N, Math.ceil((maxX + 1) * N * 0.5) + 17);
        const y1 = Math.min(N, Math.ceil((maxY + 1) * N * 0.5) + 17);
        if (x1 > x0 && y1 > y0) {
            state();
            gl.enable(gl.SCISSOR_TEST);
            // The spare field only needs a one-cell apron for the flux pass.
            bedPass(plough, b, a);
            gl.scissor(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
            gl.uniform4fv(pathLoc, paths);
            gl.uniform4fv(dataLoc, data);
            gl.uniform1i(plough.u.count, count);
            quad(gl);
            bedPass(settle, a, b);
            gl.scissor(x0, y0, x1 - x0, y1 - y0);
            quad(gl);
            gl.disable(gl.SCISSOR_TEST);
        }
        count = 0;
        minX = minY = 1;
        maxX = maxY = -1;
    }

    function sweep(u) {
        work();
        u = Math.max(0, Math.min(1, u));
        if (u === previousSweep) return;
        if (previousSweep < 0 || u < previousSweep) turn += 0.731;
        previousSweep = u;
        lastX = lastY = 10;
        state();
        bedPass(prep, b, a);
        gl.uniform1i(prep.u.first, 0);
        gl.uniform1f(prep.u.turn, turn);
        gl.uniform1f(prep.u.edge, u * 2.012 - 1.006);
        quad(gl);
        swap();
    }

    function draw(s) {
        work();
        state();
        screen(gl, view);
        room.use();
        bindTex(0, a.tex);
        bindTex(1, matter.tex);
        bindTex(2, swatches.tex);
        gl.uniform1i(room.u.bed, 0);
        gl.uniform1i(room.u.matter, 1);
        gl.uniform1i(room.u.swatches, 2);
        gl.uniform1i(room.u.packedBed, packed ? 1 : 0);
        gl.uniform4f(room.u.lens, cx, cy, aspect, focal);
        gl.uniform3f(room.u.eye, 0, -distance * cs, distance * sn);
        gl.uniform3f(room.u.pointPos, s.bob.x, s.bob.y, s.bob.up);
        gl.uniform1f(room.u.pixel, pixel);
        gl.uniform1f(room.u.boardX, s.u < 0 || s.u >= 1 ? -2 : 2 * s.u - 1);
        quad(gl);
        gl.activeTexture(gl.TEXTURE0);
    }

    resize(view);
    screen(gl, view);
    return { resize, at, cut, sweep, work, draw };
}