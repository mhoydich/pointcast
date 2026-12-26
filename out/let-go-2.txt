import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const N = 1024;
const LIMIT = 32;
const SN = 0.7880107536;
const CS = 0.6156614753;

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

// A long board swung from two different positions along the near edge.
float dressing(vec2 p, float turn) {
    vec2 q = p - vec2(-0.94 + 0.39 * sin(turn), -2.68 - 0.26 * cos(turn));
    float r = length(q);
    float drift = n2(q * 2.8 + turn);
    float a = r * 49.0 + 0.53 * drift;
    float b = r * 119.0 + 1.1 * n2(q * 3.7);
    float c = r * 267.0 + 0.85 * drift;
    float z = 0.00031 * sin(a) + 0.000105 * sin(b) + 0.000035 * sin(c);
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

// A cut is an envelope of distances. Only the sides of the moving tool
// deposit banks. Its circular end never deposits a transverse ridge.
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

        // Give adjacent strips a small overlap at their mitres.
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

        // Repeated visits take the lower envelope, never a sum of depths.
        // A bank interrupted by an older trench falls into its two mouths.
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

const paletteFS = head + `
out vec4 frag;
void main() {
    int i = int(gl_FragCoord.x);
    vec3 c = vec3(250.0, 242.0, 224.0);
    if (i == 1) c = vec3(183.0, 184.0, 184.0);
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
const float sn = 0.7880107536;
const float cs = 0.6156614753;
const vec3 forwardV = vec3(0.0, cs, -sn);
const vec3 riseV = vec3(0.0, sn, cs);
const vec3 sun = vec3(-0.865759, 0.291585, 0.406737);
const float wallR = 2.31;
const float floorZ = -0.108;
const float lipR = 1.073;
const float pi = 3.14159265359;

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
    float t = (p.x + 2.12) / 0.865759;
    float y = p.y + t * sun.y;
    float z = p.z + t * sun.z;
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
    float x = clamp(z / 0.297, 0.0, 1.0);
    return texture(profile, vec2((x * 255.0 + 0.5) / 256.0, 0.5)).r * 0.070;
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
    if (h > 0.285 && dist > 0.0) {
        float wireW = max(w, pixel * 0.68);
        wire = (1.0 - smoothstep(0.00072 - wireW, 0.00072 + wireW, side))
             * min(1.0, 0.00185 / wireW);
    }

    if (h < -0.036 || h > 0.333 || side > 0.081 || dist < -0.04) return wire;

    // Project circular stations of the turned profile along the sun ray.
    // At a given station the transverse section is an ellipse.
    float best = -1.0;
    float pen = w;
    for (int i = 0; i < 11; ++i) {
        float j = float(i) - 5.0;
        float z = clamp(h + j * 0.0063, 0.0, 0.297);
        float r = silhouette(z);
        float across = (z - h) * sqrt(m) / max(0.035, abs(k));
        float gap = r - length(vec2(side, across));
        float flight = dist + (z - h) / max(0.035, k);
        if (gap > best && flight > -0.002) {
            best = gap;
            pen = max(0.52 * pixel, 0.00465 * max(0.0, flight));
        }
    }
    float body = smoothstep(-pen, pen, best);
    return max(wire, body);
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

vec3 sandColour(vec3 p, vec3 rd, vec3 axis, float footprint) {
    vec2 q = p.xy;
    float z = heightAt(q);
    vec2 e = vec2(dx, 0.0);
    float l = heightAt(q - e), r = heightAt(q + e);
    float b = heightAt(q - e.yx), t = heightAt(q + e.yx);
    vec2 slope = vec2(r - l, t - b) / (2.0 * dx);
    float cavity = clamp((l + r + b + t - 4.0 * z) * 155.0, -0.085, 0.27);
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

    // Coarser fragments of shell and fine quartz occupy different scales.
    vec2 st = q * 0.414 + 0.37;
    vec4 coarse = texture(matter, st);
    vec4 fine = texture(matter, vec2(-st.y, st.x) * 2.83 + 0.21);
    float resolve = clamp(0.0024 / max(0.0001, footprint), 0.40, 1.0);
    float cream = smoothstep(0.72, 0.96, coarse.z);
    float iron = 1.0 - smoothstep(0.035, 0.245, coarse.z);
    float grey = 1.0 - smoothstep(0.011, 0.089, coarse.w);
    float grain = (coarse.x - 0.5) * 0.155 + (fine.x - 0.5) * 0.145;
    vec3 tint = vec3(1.0) + resolve * (vec3(grain)
              + cream * vec3(0.105, 0.132, 0.175)
              - iron * vec3(0.062, 0.155, 0.245)
              - grey * vec3(0.32, 0.285, 0.21));
    tint *= 0.978 + 0.044 * n2(q * 19.0);

    float incidence = max(0.0, dot(n, sun)) / sun.z;
    float grit = 1.0 + resolve * (0.19 * (fine.y - 0.5) + 0.125 * (coarse.y - 0.5));
    float occlusion = 1.0 - 0.16 * exp(-max(0.0, inset) * 54.0);
    occlusion *= 1.0 - cavity;
    occlusion *= 1.0 - 0.25 * exp(-length(q - pointPos.xy) * 53.0)
                           * exp(-max(0.0, pointPos.z) * 53.0);
    vec3 ambient = paint(3) * occlusion * (0.80 + 0.20 * n.z);
    vec3 direct = max(vec3(0.0), paint(2) - paint(3));
    vec3 colour = tint * (ambient + direct * light * incidence * grit);

    vec3 facet = unitV(n + vec3(fine.xy - 0.5, 0.0) * 1.48);
    float spec = max(0.0, dot(facet, unitV(sun - rd)));
    float mica = smoothstep(0.90, 0.985, fine.w) * smoothstep(0.992, 0.9998, spec);
    colour += vec3(0.33, 0.29, 0.21) * mica * resolve * light;
    return colour;
}

float lipNoise(vec2 q) {
    return 0.0023 * (n2(q * 5.7) - 0.5) + 0.0011 * (n2(q * 23.0) - 0.5);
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
    float warmth = smoothstep(-0.89, 0.42, distanceToBeam(p));

    if (kind < 0.5) {
        float gap = max(0.0, radius - lipR);
        bounce -= 0.25 * exp(-gap * 30.0) + 0.08 * exp(-gap * 5.1);
        bounce -= 0.085 * exp(-max(0.0, wallR - radius) * 5.6);
        float hit = cylinderT(p, sun, lipR, -1.0);
        if (hit > 0.0 && hit < 4.0) {
            float z = p.z + hit * sun.z;
            float w = 0.0025 + hit * 0.00465;
            light *= smoothstep(0.004 - w, 0.004 + w, z);
        }
    } else if (kind > 1.5) {
        float h = max(0.0, p.z - floorZ);
        float reflected = exp(-h * 1.6);
        bounce = 0.93 + 0.105 * smoothstep(0.0, 1.4, h);
        bounce += 0.099 * reflected * warmth;
        bounce -= 0.115 * exp(-h * 8.5);
        warmth = 0.21 + 0.78 * warmth * reflected;
    } else {
        bounce = 0.86 + 0.14 * max(n.z, 0.0);
        bounce -= 0.12 * exp(-abs(radius - 1.0) * 145.0);
        ridges *= 1.25;
    }

    light *= 1.0 - weightShade(p, axis);
    float lambert = max(0.0, dot(n, sun) + ridges * 0.87) / sun.z;
    vec3 cool = vec3(0.94, 0.981, 1.057);
    vec3 warm = vec3(1.068, 1.017, 0.952);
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

    // The floor returns into the wall on a plaster quarter-round.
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

    float outer = lipR + lipNoise(plane.xy);
    float sideT = cylinderT(eye, rd, outer, -1.0);
    if (sideT > 0.0 && sideT < sceneT) {
        vec3 sideP = eye + rd * sideT;
        if (sideP.z < 0.009 && sideP.z >= floorZ) {
            p = sideP;
            sceneT = sideT;
            n = unitV(vec3(p.xy, 0.0));
            kind = 1.0;
        }
    }

    float inner = 1.0 + 0.57 * lipNoise(plane.xy * 1.43);
    bool onBed = radius < inner;
    if (radius < outer + 0.025 && radius > inner - 0.012) {
        // Intersect the crown of the rim, then correct for its relief.
        float t = (eye.z - 0.009) / down;
        vec3 v = eye + rd * t;
        float r = length(v.xy);
        float ro = lipR + lipNoise(v.xy);
        float ri = 1.0 + 0.57 * lipNoise(v.xy * 1.43);
        float roundR = 0.020;
        float a = clamp((r - ro + roundR) / roundR, 0.0, 1.0);
        float b = clamp((ri + 0.010 - r) / 0.010, 0.0, 1.0);
        float h = 0.009 + lipNoise(v.xy * 1.8) -
                  roundR * (1.0 - sqrt(max(0.0, 1.0 - a * a))) -
                  0.009 * (1.0 - sqrt(max(0.0, 1.0 - b * b)));
        t = (eye.z - h) / down;
        v = eye + rd * t;
        r = length(v.xy);
        if (r >= ri && r <= ro && t <= sceneT + 0.022) {
            sceneT = t;
            p = v;
            kind = 1.0;
            onBed = false;
            a = clamp((r - ro + roundR) / roundR, 0.0, 1.0);
            b = clamp((ri + 0.010 - r) / 0.010, 0.0, 1.0);
            float slope = a - b;
            n = unitV(vec3(v.xy / max(r, 0.001) * slope,
                           sqrt(max(0.001, 1.0 - slope * slope))));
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

    vec3 o = eye - pointPos;
    float ad = dot(axis, rd);
    float wireT = (dot(o, axis) * ad - dot(o, rd)) / max(1e-7, 1.0 - ad * ad);
    float wireZ = dot(o + rd * wireT, axis);
    if (wireZ > 0.282 && wireZ < 4.0 && wireT > 0.0 && wireT < sceneT) {
        vec3 delta = o + rd * wireT - axis * wireZ;
        float dist = length(delta);
        float w = max(0.00001, pixel * wireT / max(0.1, length(eye)));
        float radiusW = 0.00073;
        float cover = clamp((radiusW + 0.56 * w - dist) / w, 0.0, 1.0);
        cover *= min(1.0, 2.2 * radiusW / w);
        vec3 wireP = pointPos + wireZ * axis;
        vec3 wireN = unitV(-rd + axis * ad);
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
    vec3 axis = normalize(vec3(0.0, 0.0, 4.0) - pointPos);
    vec3 x = normalize(cross(vec3(0.0, 1.0, 0.0), axis));
    vec3 y = cross(axis, x);
    mat3 basis = mat3(x, y, axis);
    worldP = pointPos + basis * position;
    worldN = basis * normalV;
    localP = position;
    detail = finish;
    vec3 d = worldP - eye;
    float depth = dot(d, vec3(0.0, 0.6156614753, -0.7880107536));
    vec2 q = vec2(d.x, dot(d, vec3(0.0, 0.7880107536, 0.6156614753)));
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

vec3 reflection(vec3 p, vec3 r, float blur) {
    float t = cylinderT(p, r, wallR, 1.0);
    vec3 w = p + r * min(t, 35.0);
    float floorMix = 1.0 - smoothstep(-blur, blur, w.z - floorZ);
    float opening = smoothstep(-0.39 - blur, -0.39 + blur, w.y)
                  * (1.0 - smoothstep(1.41 - blur, 1.41 + blur, w.y))
                  * smoothstep(-0.09 - blur, -0.09 + blur, w.z)
                  * (1.0 - smoothstep(2.34 - blur, 2.34 + blur, w.z))
                  * (1.0 - smoothstep(-1.9, -1.35, w.x));
    vec3 wall = paint(1) * (0.51 + 0.65 * smoothstep(-0.1, 1.4, w.z));
    wall *= 1.0 - 0.37 * exp(-abs(w.z + 0.035) * 6.4);
    wall *= 0.81 + 0.19 * smoothstep(-1.9, 1.7, w.y);
    wall += vec3(6.2, 5.8, 5.1) * opening;

    float tf = max(0.0, -p.z / min(-0.0001, r.z));
    vec2 ground = p.xy + r.xy * tf;
    float radius = length(ground);
    vec3 floorC = paint(1) * (0.61 + 0.43 * windowLight(vec3(ground, floorZ)));
    if (radius < 1.12) {
        vec2 e = vec2(0.0037 + 0.012 * blur, 0.0);
        vec2 g = vec2(heightAt(ground + e) - heightAt(ground - e),
                      heightAt(ground + e.yx) - heightAt(ground - e.yx));
        vec3 n = unitV(vec3(-g, 2.0 * e.x));
        float light = max(0.0, dot(n, sun)) / sun.z;
        float z = heightAt(ground);
        float dark = 1.0 - 0.32 * smoothstep(0.0004, 0.0043, -z);
        vec3 sand = (paint(3) + (paint(2) - paint(3)) * light) * dark;
        floorC = mix(sand * 0.86, floorC, smoothstep(0.95, 1.065, radius));
    }
    floorC *= 1.0 - 0.44 * exp(-sq((radius - 1.055) / (0.045 + blur)));
    return mix(wall, floorC, floorMix);
}

void main() {
    vec3 rd = unitV(worldP - eye);
    vec3 axis = unitV(vec3(0.0, 0.0, 4.0) - pointPos);
    vec3 n = unitV(worldN);
    float z = localP.z;
    float a = atan(localP.y, localP.x);
    float steel = detail.x;
    float knurl = detail.y;
    float wear = smoothstep(0.093, 0.157, z) * (1.0 - smoothstep(0.194, 0.224, z));
    wear *= 0.27 + 0.73 * n2(vec2(a * 1.3 + 4.0, z * 29.0));
    float line = sin(z * 2910.0 + 1.6 * sin(z * 328.0) + 0.16 * cos(a * 3.0));
    float lathe = line * (1.0 - smoothstep(0.00052, 0.0025, pixel));
    vec3 along = unitV(axis - n * dot(axis, n));
    vec3 around = unitV(cross(axis, n));
    float teeth = sin(a * 28.0 + z * 415.0) * sin(a * 28.0 - z * 415.0);
    n = unitV(n + along * (0.012 * lathe + 0.005 * sin(z * 651.0))
                + around * (0.105 * teeth * knurl));
    vec3 r = reflect(rd, n);
    float facing = clamp(-dot(n, rd), 0.0, 1.0);
    float fresnel = pow(max(0.0, 1.0 - facing), 5.0);
    vec3 brass = vec3(0.80, 0.429, 0.116);
    vec3 f = mix(brass, vec3(0.49, 0.51, 0.53), steel);
    f = mix(f, vec3(0.985), fresnel);
    float blur = 0.043 + 0.17 * wear + 0.038 * steel + 0.045 * knurl;
    vec3 env = reflection(worldP, r, blur);
    vec3 colour = env * f * (0.89 - 0.27 * wear);
    colour += paint(3) * f * (0.065 + 0.32 * wear);
    float shine = max(0.0, dot(r, sun));
    float light = windowLight(worldP);
    colour += vec3(1.0, 0.958, 0.845) * light *
              (7.2 * pow(shine, 435.0) + 0.72 * pow(shine, 48.0)) * (1.0 - wear * 0.64);
    colour *= 1.0 + 0.017 * lathe + 0.068 * knurl * teeth;
    frag = vec4(dither(film(max(colour, vec3(0.0))), gl_FragCoord.xy), 1.0);
}
`;

// Cubic Hermite stations. The fourth coordinate selects the metal finish.
function makeWeight(gl) {
    const knots = [
        [0, .00032, .174, 1], [.033, .0061, .176, 1],
        [.044, .0083, .23, 1], [.046, .0091, .32, 0],
        [.079, .0190, .31, 0], [.124, .0341, .377, 0],
        [.157, .0486, .53, 0], [.175, .0581, .45, 0],
        [.190, .0638, .22, 0], [.199, .0647, 0, 0],
        [.207, .0638, -.25, 0], [.216, .0596, -.74, 0],
        [.225, .0499, -1.48, 0], [.232, .0373, -1.95, 0],
        [.238, .0255, -1.51, 0], [.244, .0195, -.44, 0],
        [.249, .0185, 0, 0], [.253, .0185, 0, 0],
        [.255, .0211, .30, 2], [.258, .0216, 0, 2],
        [.269, .0216, 0, 2], [.272, .0204, -.90, 2],
        [.275, .0145, -2.0, 0], [.277, .0065, -4.0, 0],
        [.278, .0001, -5.0, 0]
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
        return [z, r, slope, a[3]];
    }

    const stations = [];
    for (let i = 0; i < knots.length - 1; i++) {
        const a = knots[i][0], b = knots[i + 1][0];
        const steps = Math.max(2, Math.ceil((b - a) / .0055));
        for (let j = 0; j < steps; j++) stations.push(evaluate(a + (b - a) * j / steps));
    }
    stations.push(evaluate(.278));

    const profile = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, profile);
    const values = new Uint8Array(256);
    for (let i = 0; i < values.length; i++) {
        const z = i * .297 / 255;
        const r = z <= .278 ? evaluate(z)[1] :
            .003 + .0082 * Math.sqrt(Math.max(0, 1 - ((z - .286) / .011) ** 2));
        values[i] = Math.round(255 * r / .070);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 1, 0, gl.RED, gl.UNSIGNED_BYTE, values);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const vertices = [];
    const indices = [];
    const sides = 64;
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

    // The eye is a small upright ring turned slightly towards the opening.
    const start = vertices.length / 8;
    const rings = 32, tubes = 10;
    const ca = Math.cos(-.32), sa = Math.sin(-.32);
    for (let i = 0; i < rings; i++) {
        const a = Math.PI * 2 * i / rings;
        const x = Math.cos(a), z = Math.sin(a);
        for (let j = 0; j < tubes; j++) {
            const b = Math.PI * 2 * j / tubes;
            const c = Math.cos(b), s = Math.sin(b);
            const r = .0086 + .00225 * c;
            const px = x * r, py = .00225 * s;
            vertices.push(px*ca - py*sa, px*sa + py*ca, .286 + z*r,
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
            distance = focal / Math.min(0.468 * aspect, 0.397);
            cx = 0.5;
            cy = 0.600;
        } else {
            focal = 0.5 / Math.tan(14 * Math.PI / 180);
            distance = focal / Math.min(0.525, 0.343 * aspect);
            cx = 0.617;
            cy = 0.487;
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
        gl.uniform1f(pass.u.pixel, pixel);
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
        gl.uniform1i(room.u.matter, 1);
        gl.uniform1i(room.u.profile, 3);
        gl.uniform1f(room.u.boardX, s.u < 0 || s.u >= 1 ? -2 : 2 * s.u - 1);
        quad(gl);

        // The lathe is ordered from the point upwards. The camera always
        // sees its upper stations in front of its lower ones.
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