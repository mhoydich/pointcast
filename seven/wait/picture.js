import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

// Metres. The positive z axis runs from the bowl towards the door.
const room = `
uniform vec3 eyePos;
uniform vec4 lens;
uniform float progress;
uniform float seconds;
uniform vec3 stir;

const float doorZ = 14.0;
const float sill = 1.445;
const float crown = 1.665;
const vec2 bowl = vec2(0.095, 2.56);

vec3 rayAt(vec2 st) {
    return vec3((st - lens.zw) / lens.xy, 1.0);
}

vec4 projectPoint(vec3 p) {
    vec3 q = p - eyePos;
    return vec4(2.0 * q.xy * lens.xy + (2.0 * lens.zw - 1.0) * q.z,
                q.z * 1.006 - 0.15, q.z);
}

float readZ(vec2 a) {
    return 20.0 * (a.x + a.y / 255.0);
}

float day() {
    return clamp((progress - 0.16) / 0.84, 0.0, 1.0);
}

// The track is measured at the centre of the footprint.
// The last part of the crossing is deliberately slow.
float runOfLight() {
    float a = day();
    return 2.15 + 9.37 * (a * (1.34 - 0.34 * a));
}

float slope() {
    return 1.555 / runOfLight();
}

float risen() {
    return smoothstep(0.148, 0.212, progress);
}

vec3 sunlight() {
    float a = day();
    vec3 rose = vec3(1.0, 0.177, 0.115);
    vec3 amber = vec3(1.0, 0.318, 0.072);
    vec3 straw = vec3(1.0, 0.686, 0.345);
    return mix(mix(rose, amber, smoothstep(0.0, 0.39, a)),
               straw, smoothstep(0.32, 1.0, a));
}

float strength() {
    return risen() * (2.8 + 8.7 * smoothstep(0.0, 0.87, day()));
}

// Integral of a circular solar disc across a straight edge.
// A cubic fit avoids four acos calls at every step in the air.
float disc(float x) {
    x = clamp(x, -1.0, 1.0);
    return 0.5 + x * (0.645 - 0.145 * x * x);
}

float aperture(vec3 p) {
    float d = max(doorZ - p.z, 0.0);
    float m = slope();
    vec2 hit = vec2(p.x + 0.012 * d, p.y + m * d);
    float r = 0.00465 * d + 0.0012;
    vec2 pen = vec2(r * sqrt(1.0 + m*m), r * (1.0 + m*m));
    vec2 edge = vec2(0.55, 0.11) - abs(hit - vec2(0.0, 1.555));
    return disc(edge.x / pen.x) * disc(edge.y / pen.y)
         * (1.0 - step(doorZ + 0.012, p.z));
}

vec3 sunDir() {
    return normalize(vec3(0.012, slope(), 1.0));
}

// A displacement carried outwards by the disturbance, then lost to drag.
vec3 draught(vec3 p) {
    float age = clamp(stir.z, 0.0, 6.0);
    vec3 o = vec3(stir.x * 1.12, 1.0 + stir.y * 0.83, 2.2);
    vec3 q = p - o;
    float radius = length(q * vec3(1.0, 1.0, 0.43));
    float front = radius - 0.79 * age;
    float envelope = exp(-front * front * 3.1)
                   * smoothstep(0.0, 0.55, age)
                   * (1.0 - smoothstep(2.0, 6.0, age));
    return vec3(-q.y, q.x + 0.24, q.x * 0.35) *
           (0.19 * envelope / (0.6 + radius));
}
`;

const stoneVert = `${head}
${room}
layout(location=0) in vec3 position;
layout(location=1) in vec3 normalIn;
layout(location=2) in vec4 character;
out vec3 world;
out vec3 baseNormal;
out vec4 stone;
void main() {
    world = position;
    baseNormal = normalIn;
    stone = character;
    gl_Position = projectPoint(position);
}
`;

const stoneFrag = `${head}
${room}
in vec3 world;
in vec3 baseNormal;
in vec4 stone;
layout(location=0) out vec4 geometry;
layout(location=1) out vec4 colour;

uniform sampler2D rock;

vec2 octEncode(vec3 n) {
    n /= max(dot(abs(n), vec3(1.0)), 0.00001);
    if (n.z < 0.0)
        n.xy = (1.0 - abs(n.yx)) * (step(vec2(0.0), n.xy) * 2.0 - 1.0);
    return n.xy * 0.5 + 0.5;
}

vec4 mineral(vec2 v) {
    return texture(rock, v);
}

void main() {
    vec3 n = baseNormal / max(length(baseNormal), 0.0001);
    vec3 a = abs(n);
    bool ground = stone.w > 0.5 && stone.w < 2.5;
    bool basin = stone.w > 1.5 && stone.w < 2.5;
    vec2 st = ground || a.y > max(a.x, a.z) ? world.xz :
              (a.x > a.z ? world.zy : world.xy);
    vec2 shift = vec2(stone.y * 7.13, stone.y * 3.77);
    vec2 v = st + shift;
    vec4 coarse = mineral(v * vec2(0.37, 0.58));
    vec2 split = vec2(v.x + 0.19 * v.y, v.y - 0.28 * v.x);
    vec4 middle = mineral(split * vec2(1.08, 1.93) + coarse.rg * 0.043);
    vec4 fine = mineral(v * 5.6 + middle.rg * 0.019);
    float grain = 0.54 * coarse.b + 0.30 * middle.b + 0.16 * fine.b;
    float iron = smoothstep(0.32, 0.76, coarse.a * 0.7 + middle.a * 0.3);
    vec3 slate = mix(vec3(0.235, 0.252, 0.258),
                     vec3(0.338, 0.282, 0.219), 0.18 + 0.71 * iron);
    float wear = 0.0;
    float cut = 0.0;
    float vein = 0.0;
    vec2 b = (world.xz - bowl) / vec2(0.70, 0.58);
    float br = length(b);
    if (basin) {
        wear = 1.0 - smoothstep(0.62, 0.94, br);
        slate = mix(vec3(0.315, 0.286, 0.241),
                    vec3(0.478, 0.426, 0.352), wear);
        // Three shallow, interrupted scores on the near shoulder.
        vec2 c = world.xz - bowl;
        float line = c.y + c.x * 0.31 + 0.411;
        float width = max(fwidth(line), 0.00045);
        float dist = min(abs(line), min(abs(line - 0.014),
                         abs(line + 0.024 + c.x * 0.046)));
        cut = (1.0 - smoothstep(0.0005, 0.0016 + width, dist))
            * smoothstep(-0.34, -0.24, c.x)
            * (1.0 - smoothstep(0.10, 0.26, c.x))
            * smoothstep(0.22, 0.52, middle.a);
    } else if (ground && stone.w < 1.25) {
        slate = mix(vec3(0.196, 0.157, 0.119),
                    vec3(0.265, 0.224, 0.175), coarse.a);
    } else {
        float seam = split.y * 1.47 + coarse.b * 0.165
                   + middle.b * 0.028 + fine.a * 0.006;
        float dist = abs(fract(seam) - 0.5);
        vein = (1.0 - smoothstep(0.001, 0.006 + fwidth(seam), dist))
             * smoothstep(0.60, 0.78, coarse.a)
             * smoothstep(0.35, 0.57, middle.b);
    }

    vec2 relief = (middle.rg - 0.5) * 0.54 + (fine.rg - 0.5) * 0.32;
    relief += (coarse.rg - 0.5) * 0.19;
    relief *= mix(1.0, 0.23, wear);
    relief.y += cut * 0.19;
    vec3 tangent = ground || a.y > max(a.x, a.z) ?
                   vec3(relief.x, 0.0, relief.y) :
                   (a.x > a.z ? vec3(0.0, relief.y, relief.x)
                              : vec3(relief.x, relief.y, 0.0));
    n = normalize(n + tangent - n * dot(n, tangent));
    float damp = (1.0 - smoothstep(0.02, 0.48 + coarse.b * 0.34, world.y))
               * (ground ? 0.16 : 0.36);
    float flecks = smoothstep(0.68, 0.90, fine.b);
    vec3 albedo = slate * (0.59 + 0.82 * grain + flecks * 0.13)
                * stone.z * (1.0 - damp);
    albedo += vec3(0.21, 0.192, 0.155) * vein;
    albedo *= 1.0 - 0.27 * cut;
    float z = clamp((world.z - eyePos.z) / 20.0, 0.0, 0.99999);
    float lo = fract(z * 255.0);
    geometry = vec4(z - lo / 255.0, lo, octEncode(n));
    colour = vec4(sqrt(max(albedo, vec3(0.0))), stone.x);
}
`;

// A small seamless relief atlas. The two slopes and the mineral content
// share the same fractures, including at the lower mip levels.
const rockFrag = `${head}
in vec2 uv;
out vec4 ink;

float field(vec2 p, float size) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec2 j = mod(i + 1.0, size);
    i = mod(i, size);
    return mix(mix(h21(i), h21(vec2(j.x, i.y)), f.x),
               mix(h21(vec2(i.x, j.y)), h21(j), f.x), f.y);
}

void main() {
    vec2 p = uv;
    float a = field(p * 4.0, 4.0);
    float b = field(p * 11.0, 11.0);
    float c = field(p * 29.0, 29.0);
    float d = field(p * 73.0, 73.0);
    float e = field(p * 181.0, 181.0);
    float f = field(p * 347.0, 347.0);
    float cleavage = abs(b + 0.23 * c - 0.61);
    float v = 0.26*a + 0.24*b + 0.19*c + 0.145*d + 0.105*e + 0.06*f;
    float height = 0.42 * cleavage + 0.26*c + 0.15*d + 0.08*e + 0.047*f;
    height -= 0.096 * smoothstep(0.73, 0.91, e + 0.13 * f);
    vec2 g = vec2(dFdx(height), dFdy(height));
    ink = vec4(clamp(0.5 - 5.7 * g, 0.0, 1.0),
               clamp(0.5 + 1.47 * (v - 0.5), 0.0, 1.0),
               0.47 * a + 0.32 * b + 0.21 * d);
}
`;

const airFrag = `${head}
${room}
in vec2 uv;
out vec4 mist;
uniform sampler2D shape;

void main() {
    vec3 ray = rayAt(uv);
    float farZ = readZ(texture(shape, uv).rg);
    farZ = min(farZ, doorZ - eyePos.z);
    float m = slope();
    // Intersect the ray with the two outside planes of the penumbra.
    float k = ray.y - m;
    float intercept = eyePos.y + m * (doorZ - eyePos.z) - 1.555;
    float pad = 0.115 + 0.0049 * (doorZ - eyePos.z) * (1.0 + m*m);
    float inv = 1.0 / (abs(k) < 0.0001 ? (k < 0.0 ? -0.0001 : 0.0001) : k);
    float t0 = (-pad - intercept) * inv;
    float t1 = ( pad - intercept) * inv;
    float begin = max(0.0, min(t0, t1));
    float end = min(farZ, max(t0, t1));
    float integral = 0.0;
    if (end > begin && progress > 0.148) {
        float dz = (end - begin) / 20.0;
        float jitter = h21(gl_FragCoord.xy);
        vec3 p = eyePos + ray * (begin + jitter * dz);
        vec3 dp = ray * dz;
        for (int i = 0; i < 20; ++i) {
            float vis = aperture(p);
            vec3 q = p - draught(p);
            float density = 0.78 + 0.32 * n3(q * vec3(1.7, 3.2, 1.2)
                                 - vec3(seconds * 0.009, seconds * 0.004, 0.0));
            integral += vis * density;
            p += dp;
        }
        integral *= dz * length(ray);
    }
    float depth = farZ / 20.0;
    float lo = fract(depth * 255.0);
    mist = vec4(sqrt(clamp(integral / 14.0, 0.0, 1.0)),
                depth - lo / 255.0, lo, 1.0);
}
`;

const lightFrag = `${head}
${room}
in vec2 uv;
out vec4 result;
uniform sampler2D shape;
uniform sampler2D surface;
uniform sampler2D air;
uniform float adapted;

vec3 octDecode(vec2 e) {
    vec2 f = e * 2.0 - 1.0;
    vec3 n = vec3(f, 1.0 - abs(f.x) - abs(f.y));
    n.xy += (step(vec2(0.0), -n.xy) * 2.0 - 1.0) * max(-n.z, 0.0);
    return normalize(n);
}

float atmosphere(float z) {
    vec2 size = vec2(textureSize(air, 0));
    vec2 at = uv * size - 0.5;
    vec2 f = fract(at);
    vec2 origin = floor(at) + 0.5;
    float weight = 0.0;
    float sum = 0.0;
    for (int i = 0; i < 4; ++i) {
        vec2 offset = vec2(float(i & 1), float(i >> 1));
        vec3 tap = texture(air, (origin + offset) / size).rgb;
        vec2 w = mix(1.0 - f, f, offset);
        float delta = abs(readZ(tap.gb) - z);
        float k = w.x * w.y / (1.0 + 18.0 * delta * delta);
        sum += tap.r * tap.r * k;
        weight += k;
    }
    return 14.0 * sum / max(weight, 0.000001);
}

// A finite diffuse emitter resting on the floor. Integrating two lobes
// keeps the long late footprint from turning into a point on the walls.
float floorLamp(vec3 p, vec3 n, vec3 centre, float radius) {
    vec3 d = centre - p;
    float r2 = dot(d, d) + radius * radius;
    float inv = inversesqrt(r2);
    float receive = max(0.0, dot(n, d) * inv + 0.19 * radius * inv);
    float emit = max(0.0, (p.y + 0.17) * inv);
    return receive * emit / r2;
}

void main() {
    vec4 g = texture(shape, uv);
    vec4 mat = texture(surface, uv);
    float z = readZ(g.rg);
    vec3 ray = rayAt(uv);
    vec3 p = eyePos + z * ray;
    vec3 n = octDecode(g.ba);
    vec3 v = -normalize(ray);
    vec3 albedo = mat.rgb * mat.rgb;
    float ao = mat.a;
    float a = day();
    float sun = strength();
    vec3 tint = sunlight();
    vec3 l = sunDir();
    float visibility = aperture(p);
    float direct = visibility * max(0.0, dot(n, l));
    float incidence = max(0.0, dot(n, v));
    float grazing = 1.0 - incidence;
    float height = max(p.y, 0.0);
    float distanceToDoor = max(0.0, doorZ - p.z);
    vec3 opening = vec3(0.0, 1.555, doorZ) - p;
    float skyD2 = dot(opening, opening) + 0.16;
    vec3 skyL = opening * inversesqrt(skyD2);
    float skyFace = max(dot(n, skyL), 0.0);
    float skyWindow = (0.15 + skyFace) *
                      (0.15 + max(0.0, skyL.z)) / (0.7 + skyD2);
    float skySheen = pow(max(0.0, dot(reflect(-skyL, n), v)), 18.0);
    float floorFacing = smoothstep(0.48, 0.94, n.y);
    float skyReach = 1.0 / (1.0 + 0.105 * distanceToDoor);
    vec3 cold = vec3(0.62, 0.77, 0.95);
    vec3 dawn = mix(cold, vec3(1.0, 0.75, 0.52), 0.68 * risen());
    float ambient = (0.033 + 0.018 * skyReach + 0.009 * n.y)
                  * (0.71 + 0.29 * ao);
    vec3 light = vec3(0.96, 0.93, 0.91) * ambient;
    light += dawn * (0.36 * skyWindow + 0.027 * skyFace * skyReach);
    vec3 spec = dawn * (0.0075 + 0.014 * skyReach)
              * skySheen * floorFacing * (0.35 + 0.65 * ao);

    float run = runOfLight();
    float centreZ = doorZ - run;
    float extent = 0.11 / slope();
    vec3 centre = vec3(-0.012 * run, 0.025, centreZ);
    vec3 offset = vec3(0.0, 0.0, extent * 0.54);
    float lamps = floorLamp(p, n, centre + offset, 0.59)
                + floorLamp(p, n, centre - offset, 0.59);
    float arrival = smoothstep(0.80, 1.0, a);
    float reflected = sun * l.y * extent * (0.123 + 0.088 * arrival);
    vec3 earth = tint * vec3(1.0, 0.765, 0.54);
    light += earth * lamps * reflected;
    // The opposing rocks return a much larger, dimmer source.
    vec3 fromPatch = p - centre;
    float returnLight = 1.0 / (1.0 + 0.155 * dot(fromPatch, fromPatch));
    light += earth * reflected * (0.29 + 0.16 * arrival)
           * returnLight * (0.68 + 0.32 * max(0.0, n.y));
    light += earth * sun * (0.0018 + 0.0041 * arrival)
           * (0.45 + 0.55 * skyReach);
    light *= mix(0.23, 1.0, ao);
    light += tint * sun * direct * (0.63 + 0.37 * ao);

    vec2 b = (p.xz - bowl) / vec2(0.70, 0.58);
    float polished = (1.0 - smoothstep(0.62, 0.95, length(b))) * floorFacing;
    vec3 hv = l + v;
    hv /= max(length(hv), 0.0001);
    float micro = pow(max(0.0, dot(n, hv)), mix(24.0, 80.0, polished));
    spec += tint * sun * visibility * micro * (0.017 + 0.039 * polished)
          * (0.3 + 0.7 * grazing) * smoothstep(0.0, 0.095, dot(n, l));
    vec3 radiance = albedo * light + spec;
    float airLength = atmosphere(min(z, doorZ - eyePos.z));
    float forward = max(0.0, dot(l, -v));
    radiance += tint * sun * airLength * (0.0035 + 0.0055 * forward * forward);
    float exposure = mix(0.79, 1.33, adapted) * (1.0 - 0.22 * a);
    vec3 display = film(max(radiance * exposure, vec3(0.0)));

    // Beyond the stone there is only the small piece of horizon.
    if (z > 16.0) {
        float y = eyePos.y + ray.y * (doorZ - eyePos.z);
        float sky = clamp((y - sill) / (crown - sill), 0.0, 1.0);
        vec3 night = vec3(0.267, 0.337, 0.416) * (1.06 - 0.12 * sky);
        vec3 horizon = mix(vec3(0.77, 0.337, 0.29),
                           vec3(0.952, 0.565, 0.287), smoothstep(0.0, 0.43, a));
        horizon = mix(horizon, vec3(1.0, 0.875, 0.674), smoothstep(0.31, 1.0, a));
        display = mix(night * (0.93 + 0.07 * adapted),
                      horizon * (1.025 - 0.055 * sky),
                      smoothstep(0.085, 0.20, progress));
    }
    result = vec4(dither(clamp(display, 0.0, 1.0), gl_FragCoord.xy), 1.0);
}
`;

const dustVert = `${head}
${room}
uniform float pixelScale;
out float mote;
out float moteZ;

void main() {
    float id = float(gl_VertexID) + 19.0;
    vec3 seed = vec3(h11(id * 1.73), h11(id * 3.91), h11(id * 7.17));
    float t = seconds * (0.76 + 0.47 * h11(id * 2.11));
    vec3 p = vec3((seed.x - 0.5) * 1.68, seed.y * 1.86, 0.65 + seed.z * 13.3);
    p.x += 0.108 * sin(t * 0.073 + id);
    p.y += 0.071 * sin(t * 0.081 + id * 0.58) - 0.003 * mod(t, 600.0);
    p.y = mod(p.y, 1.86);
    p.z += 0.076 * cos(t * 0.063 + id);
    p += draught(p);
    gl_Position = projectPoint(p);
    moteZ = p.z - eyePos.z;
    float size = h11(id * 5.23);
    gl_PointSize = clamp(pixelScale * (0.62 + size * size * 1.22)
                      * (0.75 + 1.1 / max(moteZ, 0.5)), 1.0, 5.0);
    mote = aperture(p) * risen() * (0.025 + size * size * 0.134)
         * smoothstep(0.06, 0.29, p.y);
}
`;

const dustFrag = `${head}
in float mote;
in float moteZ;
uniform sampler2D shape;
uniform vec2 inverseSize;
uniform vec3 dustColour;
out vec4 result;
void main() {
    vec2 z = texture(shape, gl_FragCoord.xy * inverseSize).rg;
    if (moteZ > 20.0 * (z.x + z.y / 255.0)) discard;
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float w = max(0.0, 1.0 - dot(q, q));
    result = vec4(dustColour * mote * w * w, 0.0);
}
`;

function masonry() {
    const vertices = [];
    const indices = [];
    let seed = 71431;
    function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    }
    function hash(x, y) {
        let k = Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801);
        k = Math.imul(k ^ (k >>> 16), 2246822507);
        return ((k ^ (k >>> 13)) >>> 0) / 4294967296;
    }
    function rough(x, y) {
        const i = Math.floor(x), j = Math.floor(y);
        let u = x - i, v = y - j;
        u *= u * (3 - 2 * u);
        v *= v * (3 - 2 * v);
        return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v)
             + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v - 0.5;
    }
    function ramp(a, b, x) {
        const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
    }

    // Each face has its own tessellation. Average adjacent slopes before
    // adding the finer, fractured normal in the material pass.
    function face(nx, ny, direction, salt, value, kind, point) {
        const first = vertices.length / 10;
        const stride = nx + 1;
        for (let j = 0; j <= ny; ++j) {
            for (let i = 0; i <= nx; ++i) {
                const p = point(i / nx, j / ny);
                vertices.push(p[0], p[1], p[2], 0, 0, 0,
                              p[3], salt, value * (p[4] ?? 1), p[5] ?? kind);
                const k = first + j * stride + i;
                if (i && j) {
                    indices.push(k - stride - 1, k - stride, k,
                                 k - stride - 1, k, k - 1);
                }
            }
        }
        for (let j = 0; j <= ny; ++j) {
            for (let i = 0; i <= nx; ++i) {
                const k = 10 * (first + j * stride + i);
                const left = i ? k - 10 : k;
                const right = i < nx ? k + 10 : k;
                const down = j ? k - 10 * stride : k;
                const up = j < ny ? k + 10 * stride : k;
                const ax = vertices[right] - vertices[left];
                const ay = vertices[right + 1] - vertices[left + 1];
                const az = vertices[right + 2] - vertices[left + 2];
                const bx = vertices[up] - vertices[down];
                const by = vertices[up + 1] - vertices[down + 1];
                const bz = vertices[up + 2] - vertices[down + 2];
                const x = ay * bz - az * by;
                const y = az * bx - ax * bz;
                const z = ax * by - ay * bx;
                const scale = direction / Math.max(1e-8, Math.hypot(x, y, z));
                vertices[k + 3] = x * scale;
                vertices[k + 4] = y * scale;
                vertices[k + 5] = z * scale;
            }
        }
    }

    function width(z) {
        return 0.86 + 0.38 * (1 - ramp(3, 14, z))
             + 0.68 * (1 - ramp(-1, 5.8, z));
    }
    function roof(z) {
        return 2.24 + 0.39 * (1 - ramp(2, 13, z)) + 0.075 * Math.sin(z * 1.39);
    }

    for (const side of [-1, 1]) {
        face(32, 3, side, 0.31, 0.39, 0, (u, v) => {
            const z = -2 + 16.4 * u;
            return [side * (width(z) + 0.32), v * 3.3 - 0.15, z, 0.18];
        });
        let start = -1.95;
        while (start < 14.08) {
            const length = 1.18 + random() * 1.89;
            const end = Math.min(14.35, start + length);
            const lean = 0.09 + random() * 0.24;
            const offset = random() * 0.17 - 0.09;
            const rake = (random() - 0.5) * 0.27;
            const salt = random() * 41;
            const tone = 0.76 + 0.42 * random();
            face(30, 37, side, salt, tone, 0, (u, v) => {
                const y = -0.13 + v * 3.13;
                const z = start + (end - start) * u + rake * (v - 0.45)
                        + 0.041 * rough(v * 7, salt + u * 4);
                const edge = Math.min(u, 1 - u) * (end - start);
                const chip = 1 - ramp(0, 0.106 + 0.068 * rough(y * 7, salt), edge);
                const fracture = 0.119 * rough(z * 1.6 + salt, y * 1.28)
                               + 0.051 * rough(z * 4.1, y * 3.9 + salt)
                               + 0.018 * rough(z * 11 + salt, y * 12);
                const x = width(z) + offset - lean * v + fracture
                        + chip * (0.135 + 0.102 * rough(y * 8, salt));
                const foot = ramp(-0.04, 0.29, y);
                const top = 1 - ramp(roof(z) - 0.27, roof(z) + 0.04, y);
                return [side * x, y, z, (0.57 + 0.43 * foot) *
                        (0.51 + 0.49 * top) * (1 - 0.59 * chip)];
            });
            start = end + 0.009;
        }
    }

    face(4, 12, 1, 0.42, 0.38, 0, (u, v) =>
        [(u - 0.5) * 5, 3.02, -2 + 16.4 * v, 0.21]);
    let start = -2;
    while (start < 14) {
        const end = Math.min(14.38, start + 1.04 + random() * 1.58);
        const salt = random() * 26;
        const lift = random() * 0.126 - 0.06;
        const rake = (random() - 0.5) * 0.21;
        face(34, 23, 1, salt, 0.79 + random() * 0.33, 0, (u, v) => {
            const x = (u - 0.5) * 4.52;
            const z = start + (end - start) * v + x * rake * 0.36;
            const chip = 1 - ramp(0, 0.088, Math.min(v, 1 - v) * (end - start));
            const y = roof((start + end) * 0.5) + lift + x * 0.035
                    + 0.115 * rough(x * 1.6 + salt, z * 1.8)
                    + 0.029 * rough(x * 7, z * 6 + salt) + chip * 0.084;
            return [x, y, z, (1 - chip * 0.56) *
                    (1 - 0.45 * ramp(width(z) - 0.43, width(z), Math.abs(x)))];
        });
        start = end + 0.014;
    }

    // The closing stone, its lintel and the two deep jambs.
    function closure(x0, x1, y0, y1, z0, salt) {
        face(34, 24, -1, salt, 0.97, 0, (u, v) => {
            const x = x0 + u * (x1 - x0), y = y0 + v * (y1 - y0);
            const edge = Math.min(u * (x1 - x0), (1 - u) * (x1 - x0),
                                  v * (y1 - y0), (1 - v) * (y1 - y0));
            const chip = 1 - ramp(0, 0.04, edge);
            const z = z0 + 0.085 * rough(x * 2.1 + salt, y * 2.6)
                    + 0.018 * rough(x * 11, y * 9 + salt) + chip * 0.032;
            return [x, y, z, 0.67 + 0.31 * ramp(0, 0.23, edge)];
        });
    }
    closure(-1.65, 1.65, -0.25, 1.445, 13.96, 8.89);
    closure(-1.65, 1.65, 1.665, 3.24, 13.99, 12.45);
    closure(-1.65, -0.55, 1.40, 1.72, 14.01, 1.43);
    closure(0.55, 1.65, 1.40, 1.72, 14.01, 3.67);

    const flags = [
        [-0.55, 4.13, 0.58, 0.39, 0.38, 0.052],
        [0.49, 5.34, 0.53, 0.71, -0.32, 0.039],
        [-0.26, 6.76, 0.74, 0.44, 0.15, 0.046],
        [-0.71, 8.36, 0.48, 0.68, -0.18, 0.064],
        [0.19, 9.49, 0.69, 0.49, 0.34, 0.043],
        [-0.14, 11.55, 0.57, 0.77, -0.25, 0.037]
    ];
    for (const f of flags) {
        f.push(Math.cos(f[4]), Math.sin(f[4]));
    }
    function floorPoint(x, z) {
        const r = Math.hypot((x - 0.095) / 0.70, (z - 2.56) / 0.58);
        const grit = rough(x * 8, z * 8);
        let y = 0.022 * rough(x * 2.3, z * 1.9) + 0.009 * grit;
        let tone = 1, kind = 1, ao = 1;
        if (r < 1.21) {
            const outer = r + 0.038 * rough(x * 9, z * 9);
            const rim = ramp(0.09, 0.86, r);
            const h = -0.057 + 0.102 * rim + 0.012 * grit * rim
                    + 0.009 * rough(x * 4, z * 5) * rim;
            const w = 1 - ramp(0.95, 1.105, outer);
            y += (h - y) * w;
            if (w > 0.18) kind = 2;
            ao = 0.81 + 0.19 * rim - 0.29 * (1 - ramp(0, 0.105, Math.abs(outer - 1.07)));
        } else {
            for (const f of flags) {
                const dx = x - f[0], dz = z - f[1];
                if (Math.abs(dz) > 1.1 || Math.abs(dx) > 1.1) continue;
                const a = (dx * f[6] + dz * f[7]) / f[2];
                const b = (dz * f[6] - dx * f[7]) / f[3];
                const edge = Math.sqrt(a * a + b * b) + 0.14 * rough(x * 5, z * 5);
                const w = 1 - ramp(0.85, 1.04, edge);
                y += w * (f[5] + 0.013 * a + 0.009 * grit - y);
                if (w > 0.39) {
                    kind = 1.48;
                    tone = 1.06;
                }
                ao *= 0.72 + 0.28 * ramp(0, 0.12, Math.abs(edge - 1.035));
            }
        }
        ao *= 1 - 0.54 * ramp(width(z) - 0.38, width(z), Math.abs(x));
        return [x, y, z, ao, tone, kind];
    }
    face(148, 146, -1, 0.73, 1, 1, (u, v) =>
        floorPoint((u - 0.5) * 4.6, -1.9 + v * 5.65));
    face(148, 192, -1, 0.73, 1, 1, (u, v) =>
        floorPoint((u - 0.5) * 4.6, 3.75 + v * 10.61));

    return { data: new Float32Array(vertices), elements: new Uint32Array(indices) };
}

export default function picture(S) {
    const gl = S.gl;
    const bake = program(gl, stoneVert, stoneFrag, 'wait / split stone');
    const relief = program(gl, SCREEN, rockFrag, 'wait / greywacke');
    const haze = program(gl, SCREEN, airFrag, 'wait / air');
    const light = program(gl, SCREEN, lightFrag, 'wait / reflected light');
    const dust = program(gl, dustVert, dustFrag, 'wait / suspended dust');

    const atlas = target(gl, 512, 512, {
        type: 'byte', filter: gl.LINEAR, wrap: gl.REPEAT, channels: 4, depth: false
    });
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    atlas.bind();
    relief.use();
    quad(gl);
    gl.bindTexture(gl.TEXTURE_2D, atlas.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

    const mesh = masonry();
    const vao = gl.createVertexArray();
    const points = gl.createVertexArray();
    const buffer = gl.createBuffer();
    const index = gl.createBuffer();
    const count = mesh.elements.length;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.elements, gl.STATIC_DRAW);
    for (let i = 0; i < 3; ++i) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, i === 2 ? 4 : 3, gl.FLOAT, false, 40, i * 12);
    }
    gl.bindVertexArray(null);

    let shape, surface, air, view;
    let ex, ez, fx, fy, cx, cy;
    const blank = new Float32Array([1, 0, 0.5, 0.5]);
    const black = new Float32Array([0, 0, 0, 0]);
    const attachments = [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1];

    function bindTexture(pass, name, unit, tex) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(pass.u[name], unit);
    }

    function camera(pass) {
        gl.uniform3f(pass.u.eyePos, ex, 1, ez);
        gl.uniform4f(pass.u.lens, fx, fy, cx, cy);
    }

    function state(pass, s) {
        pass.use();
        camera(pass);
        gl.uniform1f(pass.u.progress, s.p);
        gl.uniform1f(pass.u.seconds, S.calm ? 0 : s.t);
        gl.uniform3f(pass.u.stir, s.stir.x, s.stir.y, S.calm ? 1e9 : s.stir.age);
    }

    function resize(next) {
        if (view && shape.w === next.pw && shape.h === next.ph &&
            view.tall === next.tall && view.w === next.w && view.h === next.h) {
            view = next;
            return;
        }
        view = next;
        if (shape) {
            shape.free();
            surface.free();
            air.free();
        }
        const w = view.pw, h = view.ph;
        const aspect = view.w / Math.max(1, view.h);
        ex = view.tall ? 0.038 : -0.21;
        ez = view.tall ? -0.08 : -0.76;
        fy = view.tall ? Math.min(1.105, 0.83 + 0.53 * aspect) : 1.055;
        fx = fy / aspect;
        cx = view.tall ? 0.493 : 0.541;
        cy = (view.tall ? 0.603 : 0.565) - fy * 0.555 / (14 - ez);

        shape = target(gl, w, h, {
            type: 'byte', filter: gl.NEAREST, wrap: gl.CLAMP_TO_EDGE,
            channels: 4, depth: true
        });
        surface = target(gl, w, h, {
            type: 'byte', filter: gl.NEAREST, wrap: gl.CLAMP_TO_EDGE,
            channels: 4, depth: false
        });
        air = target(gl, Math.max(1, Math.ceil(w / 2)), Math.max(1, Math.ceil(h / 2)), {
            type: 'byte', filter: gl.NEAREST, wrap: gl.CLAMP_TO_EDGE,
            channels: 4, depth: false
        });

        shape.bind();
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1,
                                gl.TEXTURE_2D, surface.tex, 0);
        gl.drawBuffers(attachments);
        gl.disable(gl.BLEND);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.DITHER);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.depthFunc(gl.LESS);
        gl.clearDepth(1);
        gl.clearBufferfv(gl.COLOR, 0, blank);
        gl.clearBufferfv(gl.COLOR, 1, black);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        bake.use();
        camera(bake);
        bindTexture(bake, 'rock', 0, atlas.tex);
        gl.bindVertexArray(vao);
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
        gl.bindVertexArray(null);
        gl.disable(gl.DEPTH_TEST);
        screen(gl, view);
    }

    function draw(s) {
        if (!shape) resize(S.view);
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.DITHER);

        air.bind();
        state(haze, s);
        bindTexture(haze, 'shape', 0, shape.tex);
        quad(gl);

        screen(gl, view);
        state(light, s);
        gl.uniform1f(light.u.adapted, s.eye);
        bindTexture(light, 'shape', 0, shape.tex);
        bindTexture(light, 'surface', 1, surface.tex);
        bindTexture(light, 'air', 2, air.tex);
        quad(gl);

        if (s.p > 0.148) {
            state(dust, s);
            bindTexture(dust, 'shape', 0, shape.tex);
            gl.uniform2f(dust.u.inverseSize, 1 / view.pw, 1 / view.ph);
            gl.uniform1f(dust.u.pixelScale, Math.min(2.5, view.ph / view.h));
            const a = Math.max(0, Math.min(1, (s.p - 0.16) / 0.84));
            gl.uniform3f(dust.u.dustColour, 1, 0.46 + 0.37 * a, 0.29 + 0.27 * a);
            gl.enable(gl.BLEND);
            gl.blendEquation(gl.FUNC_ADD);
            gl.blendFunc(gl.ONE, gl.ONE);
            gl.bindVertexArray(points);
            gl.drawArrays(gl.POINTS, 0, 4608);
            gl.bindVertexArray(null);
            gl.disable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ZERO);
        }
        gl.activeTexture(gl.TEXTURE0);
    }

    return { resize, draw };
}