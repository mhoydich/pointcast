import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const N = 1024;
const LIMIT = 32;
const SN = 0.8987940463;
const CS = 0.4383711468;
const SCALE = 0.01875;

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

const heights = `
uniform sampler2D bed;
uniform bool packedBed;
const float dx = 2.0 / 1024.0;

vec2 encodeBed(float z) {
    if (!packedBed) return vec2(z, 0.0);
    float k = floor(clamp(0.5 + z / 0.048, 0.0, 1.0) * 65535.0 + 0.5);
    return vec2(floor(k / 256.0), mod(k, 256.0)) / 255.0;
}

float heightAt(vec2 p) {
    vec2 a = texture(bed, p * 0.5 + 0.5).rg;
    if (!packedBed) return a.x;
    return (dot(a, vec2(65280.0, 255.0)) / 65535.0 - 0.5) * 0.048;
}

float dressing(vec2 p, float turn) {
    vec2 q = p - vec2(-0.94 + 0.39 * sin(turn), -2.68 - 0.26 * cos(turn));
    float r = length(q);
    float drift = n2(q * 2.8 + turn);
    float a = r * 49.0 + 0.53 * drift;
    float b = r * 119.0 + 1.1 * n2(q * 3.7);
    float c = r * 267.0 + 0.85 * drift;
    float z = 0.000405 * sin(a) + 0.000132 * sin(b) + 0.000038 * sin(c);
    z *= 0.57 + 0.54 * n2(q * 4.3);
    z += 0.00118 * (n2(p * 3.3 + turn) - 0.5);
    z += 0.00056 * (n2(p * 8.6 + 2.3) - 0.5);
    z += 0.00012 * (n2(p * 42.0) - 0.5);
    return z;
}
`;

const dressFS = head + heights + `
in vec2 uv;
out vec4 frag;
uniform bool first;
uniform float edge;
uniform float turn;

void main() {
    vec2 p = uv * 2.0 - 1.0;
    float z = dressing(p, turn);
    if (first) {
        float r = length(p);
        z -= 0.0040 * exp(-r * r / 0.000044);
        float k = (r - 0.009) / 0.004;
        z += 0.00086 * exp(-k * k);
    } else {
        z = mix(heightAt(p), z, 1.0 - smoothstep(edge - 0.003, edge + 0.003, p.x));
    }
    frag = vec4(encodeBed(z), 0.0, 1.0);
}
`;

// The tool cuts a single envelope. Only its sides put sand back.
const cutFS = head + heights + `
in vec2 uv;
out vec4 frag;
uniform vec4 paths[32];
uniform vec4 motion[32];
uniform int count;
uniform float turn;

void main() {
    vec2 p = uv * 2.0 - 1.0;
    float old = heightAt(p);
    float nearest = 1.0;
    float pressure = 0.0;
    float bank = 0.0;
    float bankReach = 0.0;
    float alongBank = 0.0;

    for (int i = 0; i < 32; ++i) {
        if (i >= count) break;
        vec4 ab = paths[i];
        vec4 md = motion[i];
        vec2 v = ab.zw - ab.xy;
        vec2 q = p - ab.xy;
        float len = max(0.000001, length(v));
        vec2 dir = md.zw;
        float u = dot(q, dir);
        float lateral = dot(q, vec2(-dir.y, dir.x));
        float endDist = max(-u, u - len);
        float r = length(q - dir * clamp(u, 0.0, len));
        if (r < nearest) {
            nearest = r;
            pressure = md.x;
        }

        float join = 1.0 - smoothstep(0.0003, 0.0032, endDist);
        float side = abs(lateral);
        float bend = 1.0 - 0.32 * md.y * clamp(lateral / 0.009, -1.0, 1.0);
        float b = (side - 0.0114) / 0.0044;
        float ridge = max(0.0, 1.0 - b * b);
        ridge = ridge * ridge * (0.00102 + 0.00053 * md.x) * bend;
        if (ridge * join > bank) {
            bank = ridge * join;
            bankReach = join;
            alongBank = side;
        }
    }

    float z = old;
    if (nearest < 0.019 && dot(p, p) < 0.999) {
        float base = dressing(p, turn);
        float d = sqrt(nearest * nearest + 0.00000016);
        float depth = max(0.0, 0.009 - d) * (0.435 + 0.097 * pressure);
        float trench = base - depth;
        float edgeWeight = 1.0 - smoothstep(0.0086, 0.0094, nearest);
        float loose = 0.91 + 0.18 * n2(p * 226.0);
        float raised = base + bank * loose;
        float oldDepth = max(0.0, base - old);
        float gate = smoothstep(0.00018, 0.0028, oldDepth);
        float fill = min(raised, base - oldDepth * 0.54 + bank * 0.72);
        float shoulder = mix(raised, fill, gate);
        float deposit = smoothstep(0.000012, 0.00042, bank);
        deposit *= smoothstep(0.0085, 0.0101, alongBank) * bankReach;
        float outer = mix(old, max(old, shoulder), deposit);
        float inner = min(old, trench);
        z = mix(outer, inner, edgeWeight);
        if (nearest < 0.0078) z = inner;
    }
    frag = vec4(encodeBed(z), 0.0, 1.0);
}
`;

const settleFS = head + heights + `
in vec2 uv;
out vec4 frag;

float flux(float a, float b, float limit) {
    float d = b - a;
    return sign(d) * max(0.0, abs(d) - limit);
}

void main() {
    vec2 p = uv * 2.0 - 1.0;
    vec2 x = vec2(dx, 0.0);
    vec2 y = x.yx;
    float z = heightAt(p);
    float lim = 0.649408 * dx;
    float f = flux(z, heightAt(p + x), lim) + flux(z, heightAt(p - x), lim)
            + flux(z, heightAt(p + y), lim) + flux(z, heightAt(p - y), lim);
    lim *= 1.414214;
    float g = flux(z, heightAt(p + x + y), lim) + flux(z, heightAt(p - x - y), lim)
            + flux(z, heightAt(p + x - y), lim) + flux(z, heightAt(p - x + y), lim);
    frag = vec4(encodeBed(z + 0.163 * f + 0.071 * g), 0.0, 1.0);
}
`;

// Calibrate the diffuse materials against the shared film response.
const paletteFS = head + `
out vec4 frag;
void main() {
    int i = int(gl_FragCoord.x);
    vec3 c = vec3(250.0, 242.0, 224.0);
    if (i == 1) c = vec3(188.0, 185.0, 179.0);
    if (i == 2) c = vec3(228.0, 207.0, 166.0);
    if (i == 3) c = vec3(173.0, 148.0, 111.0);
    c /= 255.0;
    vec3 lo = vec3(0.0), hi = vec3(16.0);
    for (int j = 0; j < 15; ++j) {
        vec3 m = (lo + hi) * 0.5;
        bvec3 below = lessThan(film(m), c);
        lo = mix(lo, m, below);
        hi = mix(m, hi, below);
    }
    frag = vec4(sqrt((lo + hi) / 32.0), 1.0);
}
`;

const grainFS = head + `
in vec2 uv;
out vec4 frag;
void main() {
    vec2 p = floor(gl_FragCoord.xy);
    vec2 a = h22(p + 17.0);
    vec2 b = h22(p + 91.3);
    float clump = h21(floor(p * 0.5) + 47.0);
    frag = vec4(a.x, a.y, 0.79 * b.x + 0.21 * clump, b.y);
}
`;

const optics = `
uniform vec4 lens;
uniform vec3 eye;
uniform vec3 pointPos;
uniform float pixel;
uniform sampler2D swatches;
uniform sampler2D matter;
const float sn = 0.8987940463;
const float cs = 0.4383711468;
const vec3 forwardV = vec3(0.0, cs, -sn);
const vec3 riseV = vec3(0.0, sn, cs);
const vec3 sun = vec3(-0.865759, 0.291585, 0.406737);
const float wallR = 2.31;
const float floorZ = -0.108;
const float lipR = 1.073;
const float pi = 3.14159265359;
const float station = 0.01875;

vec3 unitV(vec3 v) {
    return v * inversesqrt(max(dot(v, v), 1e-18));
}

float sq(float v) { return v * v; }

vec3 paint(int i) {
    vec3 c = texelFetch(swatches, ivec2(i, 0), 0).rgb;
    return c * c * 16.0;
}

float cylinderT(vec3 o, vec3 d, float radius, float branch) {
    float a = max(1e-9, dot(d.xy, d.xy));
    float b = dot(o.xy, d.xy);
    float k = b * b - a * (dot(o.xy, o.xy) - radius * radius);
    if (k < 0.0) return 1e4;
    return (-b + branch * sqrt(max(k, 0.0))) / a;
}

float distanceToBeam(vec3 p) {
    float travel = (p.x + 2.12) / 0.865759;
    float y = p.y + travel * sun.y;
    float z = p.z + travel * sun.z;
    return min(min(y + 0.365, 1.878 - y), 1.92 - z);
}

float windowLight(vec3 p) {
    float travel = max(0.1, 4.7 + p.x / 0.865759);
    float w = 0.008 + 0.00535 * travel;
    return smoothstep(-w, w, distanceToBeam(p));
}
`;

const roomFS = head + heights + optics + `
in vec2 uv;
out vec4 frag;
uniform sampler2D profile;
uniform float boardX;

float silhouette(float z) {
    float x = clamp(z / (station * 12.7), 0.0, 1.0);
    return texture(profile, vec2((x * 255.0 + 0.5) / 256.0, 0.5)).r * 0.090;
}

float weightShade(vec3 p, vec3 axis) {
    vec3 v = pointPos - p;
    float k = dot(axis, sun);
    float m = max(0.001, 1.0 - k * k);
    float h = (dot(v, sun) * k - dot(v, axis)) / m;
    float dist = dot(v + h * axis, sun);
    vec3 d = v + h * axis - dist * sun;
    float side = length(d);
    float w = max(0.52 * pixel, 0.00465 * max(0.0, dist));
    float wire = 0.0;

    if (h > station * 12.1 && dist > 0.0) {
        float wireW = max(w, pixel * 0.68);
        wire = (1.0 - smoothstep(0.00072 - wireW, 0.00072 + wireW, side))
             * min(1.0, 0.00185 / wireW);
    }

    if (h < -0.065 || h > station * 12.7 + 0.035 ||
        side > 0.098 || dist < -0.065) return wire;

    float best = -1.0;
    float pen = w;
    float ratio = abs(k) / sqrt(m);
    float reach = 0.089 * ratio;
    for (int i = 0; i < 13; ++i) {
        float j = (float(i) - 6.0) / 6.0;
        float z = clamp(h + j * reach, 0.0, station * 12.7);
        float r = silhouette(z);
        float across = (z - h) / max(0.0001, ratio);
        float gap = r - length(vec2(side, across));
        float flight = dist + (z - h) / max(0.035, k);
        if (gap > best && flight > -0.002) {
            best = gap;
            pen = max(0.54 * pixel, 0.00465 * max(0.0, flight));
        }
    }
    return max(wire, smoothstep(-pen, pen, best));
}

float horizonLight(vec2 p, float z) {
    vec2 dir = sun.xy / 0.913545;
    float slope = -1.0;
    for (int i = 1; i <= 12; ++i) {
        float j = float(i);
        float d = dx * (0.72 * j + 0.056 * j * j);
        float h = heightAt(p + dir * d);
        slope = max(slope, (h - z - 0.000075) / d);
    }
    return 1.0 - smoothstep(0.409, 0.476, slope);
}

// Opposed samples cancel the slope of an open plane. A trench loses
// diffuse sky even when its two banks run parallel to the sun.
float visibleSky(vec2 p, float z) {
    vec2 a = vec2(0.0076, 0.0);
    vec2 b = vec2(0.0069, 0.0069);
    float h0 = heightAt(p + a) + heightAt(p - a) - 2.0 * z;
    float h1 = heightAt(p + a.yx) + heightAt(p - a.yx) - 2.0 * z;
    float h2 = heightAt(p + b) + heightAt(p - b) - 2.0 * z;
    b.x = -b.x;
    float h3 = heightAt(p + b) + heightAt(p - b) - 2.0 * z;
    float hollow = max(0.0, h0) + max(0.0, h1) +
                   max(0.0, h2) + max(0.0, h3);
    return 1.0 - min(0.39, hollow * 19.5);
}

vec3 sandColour(vec3 p, vec3 rd, vec3 axis, float footprint) {
    vec2 q = p.xy;
    float z = heightAt(q);
    vec2 e = vec2(dx, 0.0);
    float l = heightAt(q - e), r = heightAt(q + e);
    float b = heightAt(q - e.yx), t = heightAt(q + e.yx);
    vec2 slope = vec2(r - l, t - b) / (2.0 * dx);
    float cavity = clamp((l + r + b + t - 4.0 * z) * 107.0, -0.065, 0.18);
    vec3 n = unitV(vec3(-slope, 1.0));
    vec3 pos = vec3(q, z);
    float radius = length(q);
    vec2 outward = q / max(radius, 0.0001);
    float facing = max(0.0, dot(outward, sun.xy / 0.913545));
    float inset = 1.0 - radius;
    float rimHeight = 0.0094 + 0.0019 * n2(q * 14.0);
    float rimReach = rimHeight * facing / 0.44523;
    float rimShadow = smoothstep(rimReach - 0.005, rimReach + 0.006, inset);
    rimShadow = mix(1.0, rimShadow, smoothstep(0.0, 0.19, facing));
    float light = windowLight(pos) * horizonLight(q, z) * rimShadow;
    light *= 1.0 - weightShade(pos, axis);

    vec2 st = q * 0.346 + 0.37;
    vec4 coarse = texture(matter, st);
    vec4 fine = texture(matter, vec2(-st.y, st.x) * 2.67 + 0.21);
    float resolve = clamp(0.0029 / max(0.0001, footprint), 0.52, 1.0);
    float cream = smoothstep(0.695, 0.95, coarse.z);
    float iron = 1.0 - smoothstep(0.04, 0.258, coarse.z);
    float grey = 1.0 - smoothstep(0.018, 0.108, coarse.w);
    float grain = (coarse.x - 0.5) * 0.212 + (fine.x - 0.5) * 0.181;
    vec3 tint = vec3(1.0) + resolve * (vec3(grain)
              + cream * vec3(0.13, 0.167, 0.204)
              - iron * vec3(0.072, 0.178, 0.272)
              - grey * vec3(0.35, 0.307, 0.238));
    tint *= 0.976 + 0.048 * n2(q * 19.0);

    float incidence = max(0.0, dot(n, sun)) / sun.z;
    float grit = 1.0 + resolve * (0.226 * (fine.y - 0.5) + 0.153 * (coarse.y - 0.5));
    float occlusion = 1.0 - 0.16 * exp(-max(0.0, inset) * 54.0);
    occlusion *= (1.0 - cavity) * visibleSky(q, z);
    occlusion *= 1.0 - 0.25 * exp(-length(q - pointPos.xy) * 53.0)
                           * exp(-max(0.0, pointPos.z) * 53.0);
    vec3 ambient = paint(3) * occlusion * (0.80 + 0.20 * n.z);
    vec3 direct = max(vec3(0.0), paint(2) - paint(3));
    vec3 colour = tint * (ambient + direct * light * incidence * grit);

    vec3 facet = unitV(n + vec3(fine.xy - 0.5, 0.0) * 1.48);
    float spec = max(0.0, dot(facet, unitV(sun - rd)));
    float mica = smoothstep(0.91, 0.985, fine.w) * smoothstep(0.993, 0.9998, spec);
    colour += vec3(0.31, 0.27, 0.19) * mica * resolve * light;
    return colour;
}

float lipNoise(vec2 q) {
    return 0.0023 * (n2(q * 5.7) - 0.5) + 0.0011 * (n2(q * 23.0) - 0.5);
}

// A single rounded annular section includes the crown, outer wall and
// foot. The return at the foot extends below the floor.
float rimDistance(vec3 p, vec2 edges, float crown) {
    float r = length(p.xy);
    float mid = (edges.x + edges.y) * 0.5;
    float corner = r < mid ? 0.010 : 0.019;
    float low = floorZ - 0.024;
    vec2 d = abs(vec2(r - mid, p.z - 0.5 * (low + crown)))
           - vec2(0.5 * (edges.y - edges.x), 0.5 * (crown - low))
           + corner;
    return min(0.0, max(d.x, d.y)) + length(max(d, vec2(0.0))) - corner;
}

vec3 rimNormal(vec3 p, vec2 edges, float crown) {
    float r = length(p.xy);
    float mid = (edges.x + edges.y) * 0.5;
    float corner = r < mid ? 0.010 : 0.019;
    float radial = r - clamp(r, edges.x + corner, edges.y - corner);
    float vertical = max(0.0, p.z - crown + corner);
    vec3 g = vec3(p.xy * (radial / max(0.001, r)), vertical);
    if (dot(g, g) < 1e-12) return vec3(0.0, 0.0, 1.0);
    return unitV(g);
}

vec3 plaster(vec3 p, vec3 n, vec3 axis, float kind) {
    float radius = length(p.xy);
    vec2 q = kind > 1.5 ? vec2(atan(p.y, p.x) * wallR, p.z) : p.xy;
    vec2 u = vec2(q.x + 0.38 * q.y, q.y - 0.19 * q.x);
    float drift = n2(u * 1.7 + 4.1);
    float skim = n2(u * vec2(3.1, 6.8) + drift);
    float blade = n2(u * vec2(8.7, 32.0) + 1.51 * skim);
    vec4 pore = texture(matter, q * 0.525);
    float ridges = 0.043 * (skim - 0.5) + 0.024 * (blade - 0.5)
                 + 0.032 * (pore.x - 0.5);
    float wave = n2(u * vec2(1.1, 2.6) + 0.6 * skim);
    float hair = abs(fract(0.231 * u.y + 0.083 * u.x +
                    0.043 * drift + 0.008 * n2(u * 5.9) + 0.422) - 0.5);
    float fissure = (1.0 - smoothstep(0.00012, 0.00083, hair))
                  * smoothstep(0.48, 0.73, skim);
    float light = windowLight(p);
    float bounce = 1.0;
    float gapToLight = max(0.0, -distanceToBeam(vec3(p.xy, floorZ)));
    float warmth = exp(-gapToLight * 1.57);

    if (kind < 0.5) {
        float gap = max(0.0, radius - lipR);
        bounce -= 0.25 * exp(-gap * 30.0) + 0.08 * exp(-gap * 5.1);
        bounce -= 0.085 * exp(-max(0.0, wallR - radius) * 5.6);
        bounce += 0.055 * warmth;
        float hit = cylinderT(p, sun, lipR, -1.0);
        if (hit > 0.0 && hit < 4.0) {
            float z = p.z + hit * sun.z;
            float w = 0.0035 + hit * 0.00465;
            light *= smoothstep(0.002 - w, 0.002 + w, z);
        }
    } else if (kind > 1.5) {
        float h = max(0.0, p.z - floorZ);
        float reflected = exp(-h * 1.26);
        bounce = 0.94 + 0.105 * smoothstep(0.0, 1.4, h);
        bounce += 0.135 * reflected * warmth;
        bounce -= 0.098 * exp(-h * 8.5);
        warmth = 0.12 + 0.87 * warmth * reflected;
    } else {
        bounce = 0.85 + 0.15 * max(n.z, 0.0);
        bounce -= 0.12 * exp(-abs(radius - 1.0) * 145.0);
        warmth = 0.42 + 0.58 * warmth;
        ridges *= 1.25;
    }

    light *= 1.0 - weightShade(p, axis);
    float lambert = max(0.0, dot(n, sun) + ridges * 0.87) / sun.z;
    vec3 cool = vec3(0.932, 0.972, 1.047);
    vec3 warm = vec3(1.105, 1.033, 0.926);
    vec3 tint = mix(cool, warm, warmth);
    tint *= 1.0 + vec3(0.069, 0.055, 0.037) * (drift - 0.5);
    vec3 shade = paint(1) * bounce * tint;
    vec3 direct = max(vec3(0.0), paint(0) - paint(1));
    float finish = 1.0 + ridges + 0.046 * (wave - 0.5) - 0.083 * fissure;
    return (shade + direct * light * lambert) * finish;
}

void main() {
    vec2 filmPos = (uv - lens.xy) * vec2(lens.z, 1.0) / lens.w;
    vec3 rd = unitV(forwardV + vec3(filmPos.x, 0.0, 0.0) + riseV * filmPos.y);
    vec3 axis = unitV(vec3(0.0, 0.0, 4.0) - pointPos);
    float down = max(0.00001, -rd.z);
    float planeT = eye.z / down;
    vec3 plane = eye + rd * planeT;
    float radius = length(plane.xy);
    float footprint = pixel * planeT / max(0.1, length(eye));
    float sceneT = (eye.z - floorZ) / down;
    vec3 p = eye + rd * sceneT;
    vec3 n = vec3(0.0, 0.0, 1.0);
    float kind = 0.0;
    float wallT = cylinderT(eye, rd, wallR, 1.0);
    if (wallT > 0.0 && wallT < sceneT) {
        sceneT = wallT;
        p = eye + rd * sceneT;
        n = unitV(vec3(-p.xy, 0.0));
        kind = 2.0;
    }

    const float cove = 0.195;
    if (length(p.xy) > wallR - cove && p.z < floorZ + cove) {
        float t = sceneT;
        for (int i = 0; i < 4; ++i) {
            vec3 v = eye + rd * t;
            float r = length(v.xy);
            vec2 a = max(vec2(r - wallR + cove, floorZ + cove - v.z), vec2(0.0));
            float len = max(0.00001, length(a));
            vec3 grad = vec3(v.xy / max(0.0001, r) * a.x, -a.y) / len;
            t -= (len - cove) / max(0.11, dot(grad, rd));
        }
        sceneT = t;
        p = eye + rd * t;
        float r = max(0.0001, length(p.xy));
        n = unitV(vec3(-p.xy / r * max(0.0, r - wallR + cove),
                       max(0.0, floorZ + cove - p.z)));
        kind = 2.0;
    }

    bool onBed = radius < 1.0;
    float rimCover = 0.0;
    vec3 rimP = p;
    vec3 rimN = n;
    float rimT = sceneT;
    if (radius > 0.965 && radius < 1.245) {
        vec2 az = plane.xy / max(0.001, radius);
        vec2 edges = vec2(1.0 + 0.57 * lipNoise(az * 1.43),
                          lipR + lipNoise(az));
        float crown = 0.0094 + lipNoise(az * 1.8);
        onBed = radius < edges.x;
        float stopT = onBed ? planeT : sceneT;
        float travel = (eye.z - crown - 0.001) / down;
        float closest = 1.0;
        float bestT = travel;
        float aa = max(0.00016, footprint * 0.57);
        for (int i = 0; i < 14; ++i) {
            vec3 v = eye + rd * travel;
            float d = rimDistance(v, edges, crown);
            if (d < closest) {
                closest = d;
                bestT = travel;
            }
            if (d < 0.000018 || travel >= stopT) break;
            travel = min(stopT, travel + max(0.00002, d));
        }
        if (closest < aa) {
            rimT = bestT;
            rimP = eye + rd * rimT;
            rimN = rimNormal(rimP, edges, crown);
            float incidence = max(0.0, -dot(rd, rimN));
            rimCover = 1.0 - smoothstep(0.0, aa, max(0.0, closest));
            if (closest < 0.00003 && incidence > 0.06) rimCover = 1.0;
        }
    }

    vec3 colour;
    if (onBed) {
        float z = heightAt(plane.xy);
        vec3 sandP = plane - rd * (z / down);
        colour = sandColour(sandP, rd, axis, footprint);
        sceneT = planeT - z / down;
    } else {
        colour = plaster(p, n, axis, kind);
    }

    if (boardX > -1.1 && onBed) {
        float x = plane.x - boardX;
        float w = max(footprint, 0.0003);
        float thrown = smoothstep(-w, w, x) * (1.0 - smoothstep(0.024, 0.031, x));
        colour *= 1.0 - 0.26 * thrown * windowLight(plane);
        float blade = smoothstep(-0.018 - w, -0.018 + w, x)
                    * (1.0 - smoothstep(-w, w, x));
        vec3 wood = mix(paint(3), paint(2), 0.39) * 0.78;
        wood *= 0.94 + 0.12 * n2(vec2(plane.y * 7.0, x * 460.0));
        wood += vec3(0.26, 0.22, 0.16) * smoothstep(-0.004, 0.0, x);
        colour = mix(colour, wood, blade);
    }

    if (rimCover > 0.0) {
        colour = mix(colour, plaster(rimP, rimN, axis, 1.0), rimCover);
        sceneT = min(sceneT, rimT);
    }

    vec3 o = eye - pointPos;
    float ad = dot(axis, rd);
    float wireT = (dot(o, axis) * ad - dot(o, rd)) / max(1e-7, 1.0 - ad * ad);
    float wireZ = dot(o + rd * wireT, axis);
    if (wireZ > station * 12.15 && wireZ < 4.0 && wireT > 0.0 && wireT < sceneT) {
        vec3 delta = o + rd * wireT - axis * wireZ;
        float dist = length(delta);
        float w = max(0.00001, pixel * wireT / max(0.1, length(eye)));
        float radiusW = 0.00073;
        float cover = clamp((radiusW + 0.56 * w - dist) / w, 0.0, 1.0);
        cover *= min(1.0, 2.2 * radiusW / w);
        vec3 wireP = pointPos + wireZ * axis;
        vec3 halfV = unitV(sun - rd);
        float streak = pow(max(0.0, 1.0 - abs(dot(axis, halfV))), 48.0);
        float side = dot(delta, unitV(cross(rd, axis))) / w;
        float glint = exp(-sq((side + 0.19) * 4.7)) * (0.24 + 1.8 * streak);
        vec3 wireC = vec3(0.048, 0.044, 0.037) +
                     vec3(0.89, 0.80, 0.63) * glint * windowLight(wireP);
        colour = mix(colour, wireC, cover);
    }
    frag = vec4(dither(film(max(colour, vec3(0.0))), gl_FragCoord.xy), 1.0);
}
`;

const metalVS = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normalV;
layout(location=2) in vec2 finish;
uniform vec4 lens;
uniform vec3 eye;
uniform vec3 pointPos;
out vec3 worldP;
out vec3 worldN;
out vec2 detail;
out vec3 localP;

void main() {
    vec3 v = vec3(0.0, 0.0, 4.0) - pointPos;
    vec3 axis = v * inversesqrt(max(1e-12, dot(v, v)));
    vec3 rightV = cross(vec3(0.0, 1.0, 0.0), axis);
    vec3 x = rightV * inversesqrt(max(1e-12, dot(rightV, rightV)));
    vec3 y = cross(axis, x);
    mat3 basis = mat3(x, y, axis);
    worldP = pointPos + basis * position;
    worldN = basis * normalV;
    localP = position;
    detail = finish;
    vec3 d = worldP - eye;
    float depth = dot(d, vec3(0.0, 0.4383711468, -0.8987940463));
    vec2 q = vec2(d.x, dot(d, vec3(0.0, 0.8987940463, 0.4383711468)));
    vec2 clip = (lens.xy * 2.0 - 1.0) * depth +
                2.0 * lens.w * q / vec2(lens.z, 1.0);
    gl_Position = vec4(clip, 0.0, depth);
}
`;

const metalFS = head + heights + optics + `
in vec3 worldP;
in vec3 worldN;
in vec3 localP;
in vec2 detail;
out vec4 frag;

// The reflected ground is deliberately low-pass. The brass resolves the
// drawing as compressed bands without reproducing individual sand grains.
vec3 reflectedGround(vec3 p, vec3 r, float blur) {
    float tf = max(0.0, -p.z / min(-0.0001, r.z));
    vec2 q = p.xy + r.xy * tf;
    float radius = length(q);
    float light = windowLight(vec3(q, floorZ));
    vec3 floorC = paint(1) * (0.33 + 0.66 * light);
    if (radius < 1.10) {
        float span = 0.006 + 0.022 * blur;
        vec2 e = vec2(span, 0.0);
        float x0 = heightAt(q - e), x1 = heightAt(q + e);
        float y0 = heightAt(q - e.yx), y1 = heightAt(q + e.yx);
        float z = heightAt(q);
        vec3 n = unitV(vec3(x0 - x1, y0 - y1, 2.0 * span));
        float illumination = clamp(dot(n, sun) / sun.z, 0.0, 1.65);
        float trough = smoothstep(0.0003, 0.0037, -0.5 * z - 0.125 * (x0+x1+y0+y1));
        vec3 sand = mix(paint(3) * 0.28, paint(2) * 0.53,
                        clamp(illumination * light, 0.0, 1.0));
        sand *= 1.0 - 0.33 * trough;
        sand *= 0.62 + 0.38 * smoothstep(0.05, 0.54, radius);
        floorC = mix(sand, floorC, smoothstep(0.968, 1.058, radius));
    }
    floorC *= 1.0 - 0.54 * exp(-sq((radius - 1.045) / (0.05 + blur)));
    return floorC;
}

vec3 reflection(vec3 p, vec3 r, float blur) {
    float t = cylinderT(p, r, wallR, 1.0);
    vec3 w = p + r * min(t, 35.0);
    float floorMix = 1.0 - smoothstep(-blur, blur, w.z - floorZ);
    float jamb = smoothstep(-0.42 - blur, -0.42 + blur, w.y)
               * (1.0 - smoothstep(1.37 - blur, 1.37 + blur, w.y));
    float opening = jamb * smoothstep(-0.095 - blur, -0.095 + blur, w.z)
                  * (1.0 - smoothstep(2.52 - blur, 2.52 + blur, w.z))
                  * (1.0 - smoothstep(-1.9, -1.35, w.x));
    float high = smoothstep(0.0, 1.85, w.z);
    vec3 wall = paint(1) * (0.28 + 0.69 * high);
    wall *= 0.75 + 0.25 * smoothstep(-1.9, 1.7, w.y);
    wall *= 1.0 - 0.51 * exp(-abs(w.z + 0.035) * 5.4);
    wall *= 1.0 - 0.33 * smoothstep(2.7, 5.2, w.z);
    wall += vec3(8.9, 8.2, 7.2) * opening;
    if (floorMix > 0.0) {
        wall = mix(wall, reflectedGround(p, r, blur), floorMix);
    }
    return wall;
}

void main() {
    vec3 rd = unitV(worldP - eye);
    vec3 axis = unitV(vec3(0.0, 0.0, 4.0) - pointPos);
    vec3 n = unitV(worldN);
    float z = localP.z / station;
    float a = atan(localP.y, localP.x);
    float steel = detail.x;
    float knurl = detail.y;
    float wear = smoothstep(3.2, 5.6, z) * (1.0 - smoothstep(7.9, 9.1, z));
    wear *= 0.46 + 0.54 * n2(vec2(a * 0.82 + 4.0, z * 0.39));
    vec3 around = unitV(cross(axis, n));
    vec3 along = unitV(axis - n * dot(axis, n));

    float toothWidth = max(0.0001, fwidth(a) * 24.0);
    float teeth = sin(a * 24.0 + z * 8.5) * sin(a * 24.0 - z * 8.5);
    float cutFinish = knurl * (1.0 - smoothstep(1.5, 4.8, toothWidth));
    n = unitV(n + around * (0.071 * teeth * cutFinish));

    // The two cuts in the waist have rounded shoulders.
    float grooveW = max(0.027, 0.46 * fwidth(z));
    float g0 = (z - 6.94) / grooveW;
    float g1 = (z - 7.31) / grooveW;
    float groove = exp(-g0*g0) + exp(-g1*g1);
    float shoulder = g0 * exp(-g0*g0) + g1 * exp(-g1*g1);
    n = unitV(n + along * shoulder * 0.17);

    vec3 r = reflect(rd, n);
    float facing = clamp(-dot(n, rd), 0.0, 1.0);
    float fresnel = pow(max(0.0, 1.0 - facing), 5.0);
    vec3 brass = vec3(0.735, 0.393, 0.105);
    vec3 f = mix(brass, vec3(0.49, 0.525, 0.55), steel);
    f = mix(f, vec3(0.985), fresnel);
    float blur = 0.061 + 0.15 * wear + 0.035 * steel + 0.043 * knurl;

    // Turning stretches the room reflection along the circumference.
    float stretch = 0.012 + 0.025 * wear + 0.015 * knurl;
    vec3 env = reflection(worldP, r, blur) * 0.56;
    env += reflection(worldP, unitV(r + around * stretch), blur) * 0.22;
    env += reflection(worldP, unitV(r - around * stretch), blur) * 0.22;
    vec3 colour = env * f * (0.91 - 0.17 * wear);
    colour += vec3(0.021, 0.0102, 0.0035) * (0.65 + wear);
    float shine = max(0.0, dot(r, sun));
    float light = windowLight(worldP);
    colour += vec3(1.0, 0.958, 0.845) * light *
              (7.4 * pow(shine, 415.0) + 0.49 * pow(shine, 46.0)) * (1.0 - wear * 0.54);
    colour *= 1.0 - 0.29 * groove + 0.041 * cutFinish * teeth;
    frag = vec4(dither(film(max(colour, vec3(0.0))), gl_FragCoord.xy), 1.0);
}
`;

// Radius and derivative with respect to height. All dimensions in this
// table share the same scale, including the eye and the steel insert.
function makeWeight(gl) {
    const knots = [
        [0, .008, .542, 1],
        [1.0, .55, .59, 1],
        [1.6, 1.0, .77, 0],
        [2.8, 1.9, .764, 0],
        [4.2, 3.0, .812, 0],
        [5.8, 4.2, .58, 0],
        [7.2, 4.6, 0, 0],
        [8.6, 3.2, -1.78, 0],
        [9.28, 1.64, -2.28, 0],
        [9.62, .956, -1.40, 0],
        [9.8, .8, 0, 0],
        [10.02, .8, 0, 0],
        [10.12, .973, 1.85, 0],
        [10.2, 1.1, 0, 2],
        [11.4, 1.1, 0, 2],
        [11.51, 1.013, -1.58, 0],
        [11.60, .70, -4.4, 0],
        [11.66, .05, -8.0, 0]
    ];

    function evaluate(z) {
        let i = 0;
        while (i < knots.length - 2 && knots[i + 1][0] < z) i++;
        const a = knots[i], b = knots[i + 1];
        const h = b[0] - a[0];
        const t = Math.max(0, Math.min(1, (z - a[0]) / h));
        const t2 = t * t, t3 = t2 * t;
        const r = (2*t3 - 3*t2 + 1) * a[1] + (t3 - 2*t2 + t) * h * a[2]
                + (-2*t3 + 3*t2) * b[1] + (t3 - t2) * h * b[2];
        const slope = ((6*t2 - 6*t) * a[1] + (3*t2 - 4*t + 1) * h * a[2]
                    + (-6*t2 + 6*t) * b[1] + (3*t2 - 2*t) * h * b[2]) / h;
        return [z * SCALE, r * SCALE, slope, a[3]];
    }

    const stations = [];
    for (let i = 0; i < knots.length - 1; i++) {
        const a = knots[i][0], b = knots[i + 1][0];
        const steps = Math.max(3, Math.ceil((b - a) / .145));
        for (let j = 0; j < steps; j++) stations.push(evaluate(a + (b - a) * j / steps));
    }
    stations.push(evaluate(11.66));

    const profile = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, profile);
    const values = new Uint8Array(256);
    for (let i = 0; i < values.length; i++) {
        const z = i * 12.7 / 255;
        const r = z <= 11.66 ? evaluate(z)[1] :
            SCALE * (.125 + .48 * Math.sqrt(Math.max(0, 1 - ((z - 12.10) / .60) ** 2)));
        values[i] = Math.round(255 * r / .090);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 1, 0, gl.RED, gl.UNSIGNED_BYTE, values);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const vertices = [];
    const indices = [];
    const sides = 96;
    for (let i = 0; i < stations.length; i++) {
        const [z, r, slope, finish] = stations[i];
        const inv = 1 / Math.hypot(1, slope);
        for (let j = 0; j < sides; j++) {
            const a = j * Math.PI * 2 / sides;
            const x = Math.cos(a), y = Math.sin(a);
            vertices.push(r*x, r*y, z, x*inv, y*inv, -slope*inv,
                          finish === 1 ? 1 : 0, finish === 2 ? 1 : 0);
            if (i) {
                const k = (i - 1) * sides + j;
                const l = (i - 1) * sides + (j + 1) % sides;
                indices.push(k, l, k + sides, l, l + sides, k + sides);
            }
        }
    }

    const start = vertices.length / 8;
    const rings = 40, tubes = 12;
    const ca = Math.cos(-.35), sa = Math.sin(-.35);
    for (let i = 0; i < rings; i++) {
        const a = Math.PI * 2 * i / rings;
        const x = Math.cos(a), z = Math.sin(a);
        for (let j = 0; j < tubes; j++) {
            const b = Math.PI * 2 * j / tubes;
            const c = Math.cos(b), s = Math.sin(b);
            const r = SCALE * (.475 + .125 * c);
            const px = x * r, py = SCALE * .125 * s;
            vertices.push(px*ca - py*sa, px*sa + py*ca, SCALE*12.10 + z*r,
                          x*c*ca - s*sa, x*c*sa + s*ca, z*c, 0, 0);
            const k = start + i * tubes + j;
            const l = start + i * tubes + (j + 1) % tubes;
            const m = start + ((i + 1) % rings) * tubes + j;
            const n = start + ((i + 1) % rings) * tubes + (j + 1) % tubes;
            indices.push(k, l, m, l, n, m);
        }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    for (let i = 0; i < 3; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, i === 2 ? 2 : 3, gl.FLOAT, false, 32, i * 12);
    }
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    return { vao, profile, count: indices.length };
}

export default function picture(S) {
    const gl = S.gl;
    const make = (fs, label) => program(gl, SCREEN, fs, 'let-go / ' + label);
    const dress = make(dressFS, 'board');
    const plough = make(cutFS, 'continuous cut');
    const settle = make(settleFS, 'repose');
    const palette = make(paletteFS, 'exposure');
    const grain = make(grainFS, 'sand');
    const room = make(roomFS, 'room');
    const metal = program(gl, metalVS, metalFS, 'let-go / turned brass');

    const options = {
        type: 'half', channels: 2, filter: gl.LINEAR,
        wrap: gl.CLAMP_TO_EDGE, depth: false
    };
    let a = target(gl, N, N, options);
    let b = target(gl, N, N, options);
    const packed = !a.half;
    const swatches = target(gl, 4, 1, {
        type: 'byte', channels: 4, filter: gl.NEAREST,
        wrap: gl.CLAMP_TO_EDGE, depth: false
    });
    const matter = target(gl, 1024, 1024, {
        type: 'byte', channels: 4, filter: gl.LINEAR,
        wrap: gl.REPEAT, depth: false
    });
    const weight = makeWeight(gl);
    const paths = new Float32Array(LIMIT * 4);
    const motion = new Float32Array(LIMIT * 4);
    const pathLoc = gl.getUniformLocation(plough.p, 'paths[0]');
    const motionLoc = gl.getUniformLocation(plough.p, 'motion[0]');
    let count = 0;
    let minX = 1, minY = 1, maxX = -1, maxY = -1;
    let lastX = 10, lastY = 10, dirX = 0, dirY = 1;
    let previousSweep = -1, turn = 0;
    let view = S.view;
    let cx, cy, aspect, focal, distance, pixel;

    function bindTex(unit, tex) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
    }

    function state() {
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.DITHER);
    }

    function bedPass(pass, dst, src) {
        dst.bind();
        pass.use();
        bindTex(0, src.tex);
        gl.uniform1i(pass.u.bed, 0);
        gl.uniform1i(pass.u.packedBed, packed ? 1 : 0);
    }

    state();
    swatches.bind();
    palette.use();
    quad(gl);
    matter.bind();
    grain.use();
    quad(gl);
    bedPass(dress, a, b);
    gl.uniform1i(dress.u.first, 1);
    gl.uniform1f(dress.u.edge, 1.01);
    gl.uniform1f(dress.u.turn, 0);
    quad(gl);

    function resize(v) {
        view = v;
        aspect = v.w / Math.max(1, v.h);
        if (v.tall) {
            focal = 0.5 / Math.tan(17 * Math.PI / 180);
            const extent = Math.min(0.475 * aspect, 0.408);
            distance = Math.hypot(focal / extent, CS);
            cx = 0.5;
            cy = 0.61 + focal * SN * CS / (distance * distance - CS * CS);
        } else {
            focal = 0.5 / Math.tan(14 * Math.PI / 180);
            const extent = Math.min(0.42, 0.322 * aspect);
            const k = focal * SN / extent;
            distance = 0.5 * (k + Math.sqrt(k * k + 4 * CS * CS));
            cx = 0.62;
            cy = 0.50 + focal * SN * CS / (distance * distance - CS * CS);
        }
        pixel = distance / Math.max(1, focal * v.ph);
    }

    function at(x, y) {
        const u = (x / view.w - cx) * aspect / focal;
        const v = (1 - y / view.h - cy) / focal;
        const t = distance * SN / Math.max(1e-7, SN - v * CS);
        return { x: u * t, y: -distance * CS + (CS + v * SN) * t };
    }

    function cut(x0, y0, x1, y1, force) {
        if (count === LIMIT) work();
        const vx = x1 - x0, vy = y1 - y0;
        const len = Math.hypot(vx, vy);
        const x = len > 1e-7 ? vx / len : dirX;
        const y = len > 1e-7 ? vy / len : dirY;
        const connected = Math.abs(x0 - lastX) + Math.abs(y0 - lastY) < 0.005;
        const bend = connected ? (dirX * y - dirY * x) * 4.5 : 0;
        const i = count * 4;
        paths[i] = x0;
        paths[i + 1] = y0;
        paths[i + 2] = x1;
        paths[i + 3] = y1;
        motion[i] = Math.min(1, Math.max(0, force));
        motion[i + 1] = Math.min(1, Math.max(-1, bend));
        motion[i + 2] = x;
        motion[i + 3] = y;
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
        const x0 = Math.max(0, Math.floor((minX + 1) * N * 0.5) - 12);
        const y0 = Math.max(0, Math.floor((minY + 1) * N * 0.5) - 12);
        const x1 = Math.min(N, Math.ceil((maxX + 1) * N * 0.5) + 12);
        const y1 = Math.min(N, Math.ceil((maxY + 1) * N * 0.5) + 12);
        if (x1 > x0 && y1 > y0) {
            state();
            gl.enable(gl.SCISSOR_TEST);
            bedPass(plough, b, a);
            gl.scissor(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
            gl.uniform4fv(pathLoc, paths);
            gl.uniform4fv(motionLoc, motion);
            gl.uniform1i(plough.u.count, count);
            gl.uniform1f(plough.u.turn, turn);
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
        bedPass(dress, b, a);
        gl.uniform1i(dress.u.first, 0);
        gl.uniform1f(dress.u.turn, turn);
        gl.uniform1f(dress.u.edge, u * 2.012 - 1.006);
        quad(gl);
        const tmp = a;
        a = b;
        b = tmp;
    }

    function camera(pass, bob) {
        pass.use();
        gl.uniform1i(pass.u.bed, 0);
        gl.uniform1i(pass.u.packedBed, packed ? 1 : 0);
        gl.uniform1i(pass.u.swatches, 2);
        gl.uniform4f(pass.u.lens, cx, cy, aspect, focal);
        gl.uniform3f(pass.u.eye, 0, -distance * CS, distance * SN);
        gl.uniform3f(pass.u.pointPos, bob.x, bob.y, bob.up);
    }

    function draw(s) {
        work();
        state();
        screen(gl, view);
        bindTex(0, a.tex);
        bindTex(1, matter.tex);
        bindTex(2, swatches.tex);
        bindTex(3, weight.profile);

        camera(room, s.bob);
        gl.uniform1f(room.u.pixel, pixel);
        gl.uniform1i(room.u.matter, 1);
        gl.uniform1i(room.u.profile, 3);
        gl.uniform1f(room.u.boardX, s.u < 0 || s.u >= 1 ? -2 : 2 * s.u - 1);
        quad(gl);

        camera(metal, s.bob);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);
        gl.frontFace(gl.CCW);
        gl.bindVertexArray(weight.vao);
        gl.drawElements(gl.TRIANGLES, weight.count, gl.UNSIGNED_SHORT, 0);
        gl.bindVertexArray(null);
        gl.disable(gl.CULL_FACE);
        gl.activeTexture(gl.TEXTURE0);
    }

    resize(view);
    screen(gl, view);
    return { resize, at, cut, sweep, work, draw };
}