import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

const room = `
uniform vec3 eyePos;
uniform vec4 lens;
uniform float progress;
uniform float seconds;
uniform vec3 stir;

const float doorZ = 14.0;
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

float runOfLight() {
    float a = day();
    return 2.15 + 9.29 * a * (1.34 - 0.34 * a);
}

float slope() {
    return 1.525 / runOfLight();
}

float risen() {
    return smoothstep(0.148, 0.212, progress);
}

vec3 sunlight() {
    float a = day();
    return mix(mix(vec3(1.0, 0.177, 0.115), vec3(1.0, 0.318, 0.072),
                   smoothstep(0.0, 0.39, a)),
               vec3(1.0, 0.686, 0.345), smoothstep(0.32, 1.0, a));
}

float strength() {
    return risen() * (2.8 + 8.7 * smoothstep(0.0, 0.87, day()));
}

// Project the chipped arrises of the opening back onto the sun.
float lowerEdge(float x) {
    return 1.445 + 0.009*x + 0.004*sin(19.0*x)
         + 0.0023*sin(47.0*x + 1.7) + 0.0015*sin(83.0*x);
}
float upperEdge(float x) {
    return 1.665 - 0.014*x + 0.005*sin(14.0*x + 0.8)
         + 0.002*sin(51.0*x) + 0.0014*cos(102.0*x);
}
float disc(float x) {
    x = clamp(x, -1.0, 1.0);
    return 0.5 + x * (0.645 - 0.145*x*x);
}

float aperture(vec3 p) {
    float d = max(doorZ - p.z, 0.0);
    float m = slope();
    vec2 hit = vec2(p.x - 0.008*d, p.y + m*d);
    float r = 0.00465*d + 0.0014;
    float side = 0.55 - abs(hit.x + 0.027*(hit.y - 1.55));
    float edge = min(hit.y - lowerEdge(hit.x), upperEdge(hit.x) - hit.y);
    return disc(side / (r * sqrt(1.0 + m*m)))
         * disc(edge / (r * (1.0 + m*m)))
         * (1.0 - step(doorZ + 0.018, p.z));
}

vec3 sunDir() {
    return normalize(vec3(-0.008, slope(), 1.0));
}

vec3 draught(vec3 p) {
    float age = clamp(stir.z, 0.0, 6.0);
    vec3 q = p - vec3(stir.x * 1.12, 1.0 + stir.y * 0.83, 2.2);
    float front = length(q * vec3(1.0, 1.0, 0.43)) - 0.79*age;
    float w = exp(-front*front*3.1) * smoothstep(0.0, 0.55, age)
            * (1.0 - smoothstep(2.0, 6.0, age));
    return vec3(-q.y, q.x + 0.24, q.x * 0.35) * (0.19*w / (0.6 + length(q)));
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

// The atlas is periodic in both directions. Each flake has a steep
// broken lip and a longer, nearly plane back.
const rockFrag = `${head}
in vec2 uv;
out vec4 ink;

float field(vec2 p, float size) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0 - 2.0*f);
    vec2 j = mod(i + 1.0, size);
    i = mod(i, size);
    return mix(mix(h21(i), h21(vec2(j.x,i.y)), f.x),
               mix(h21(vec2(i.x,j.y)), h21(j), f.x), f.y);
}

void main() {
    vec2 p = uv;
    float a = field(p*5.0, 5.0);
    float b = field(p*17.0, 17.0);
    float c = field(p*43.0, 43.0);
    float d = field(p*107.0, 107.0);
    float e = field(p*239.0, 239.0);
    vec2 cell = p*64.0;
    vec2 id = floor(cell);
    vec2 centre = 0.27 + 0.46*h22(id);
    vec2 q = (fract(cell) - centre) * vec2(1.0, 1.19);
    float pit = (1.0 - smoothstep(0.065, 0.245, length(q)))
              * smoothstep(0.61, 0.87, h21(id + 113.0));
    float plane = b + 0.19*c + 0.052*d;
    float flake = smoothstep(0.554, 0.591, plane);
    float height = 0.19*b + 0.104*c + 0.047*d + 0.023*e
                 + 0.061*flake - 0.103*pit;
    vec2 g = vec2(dFdx(height), dFdy(height));
    float value = 0.5 + 0.13*(a-0.5) + 0.19*(b-0.5) + 0.21*(c-0.5)
                + 0.17*(d-0.5) + 0.19*(e-0.5) + 0.036*(flake-0.5) - 0.23*pit;
    ink = vec4(clamp(0.5 - 8.5*g, 0.0, 1.0), value, 0.45*a + 0.33*b + 0.22*d);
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
        n.xy = (1.0 - abs(n.yx)) * (step(vec2(0.0), n.xy)*2.0 - 1.0);
    return n.xy*0.5 + 0.5;
}

float thread(float distanceToLine, float width, float aa) {
    return 1.0 - smoothstep(0.0, width + aa, abs(distanceToLine));
}

void main() {
    vec3 n = baseNormal / max(length(baseNormal), 0.0001);
    bool soil = stone.w > 0.5 && stone.w < 1.2;
    bool flag = stone.w > 1.2 && stone.w < 1.8;
    bool basin = stone.w > 1.8 && stone.w < 2.5;
    bool wall = stone.w < 0.5;
    bool side = wall && abs(n.x) > abs(n.z);
    bool horizontal = soil || flag || basin || stone.w > 2.5;
    vec2 st = horizontal ? world.xz : (side ? world.zy : world.xy);
    vec2 v = st + vec2(stone.y*3.13, stone.y*1.77);
    float tilt = 0.28*(fract(stone.y*3.7) - 0.5);
    vec2 bed = vec2(v.x + 0.09*v.y, v.y + tilt*v.x);
    vec4 a = texture(rock, bed*vec2(0.83, 1.32));
    vec4 b = texture(rock, bed*vec2(1.42, 4.75) + a.rg*0.005);
    vec4 c = texture(rock, v*3.65);
    float nearFace = smoothstep(0.8, 3.7, world.z - eyePos.z);
    float iron = clamp(0.31 + 0.37*fract(stone.y*7.7) + 0.33*(a.a-0.5), 0.0, 1.0);
    vec3 slate = mix(vec3(0.229,0.249,0.259), vec3(0.343,0.289,0.226), iron);
    float wear = 0.0;
    float cut = 0.0;
    float fracture = 0.0;
    float vein = 0.0;
    float lip = 0.0;
    float aa = max(0.00035, length(fwidth(st))*0.48);

    if (basin) {
        vec2 q = world.xz - bowl;
        float radius = length(q*vec2(1.0,1.06));
        wear = (1.0 - smoothstep(0.184,0.239,radius)) * smoothstep(0.55,0.95,n.y);
        slate = mix(vec3(0.355,0.321,0.272), vec3(0.565,0.509,0.414), wear);
        float line = q.y + 0.26*q.x + 0.266;
        float dist = min(abs(line), min(abs(line - 0.011),
                         abs(line + 0.019 + 0.046*q.x)));
        cut = thread(dist,0.0012,aa) * smoothstep(-0.19,-0.13,q.x)
            * (1.0 - smoothstep(0.045,0.13,q.x)) * smoothstep(0.21,0.47,c.a);
    } else if (soil) {
        slate = mix(vec3(0.179,0.145,0.108),vec3(0.258,0.219,0.174),a.a);
    } else {
        float plane = bed.y*15.0 + 0.21*a.a + 0.071*b.a;
        float seam = fract(plane) - 0.5;
        float keep = smoothstep(0.41,0.68,a.a);
        lip = thread(seam,0.036,aa*15.0)*keep;
        vein = thread(fract(bed.y*1.83 + 0.068*a.a + 0.017*b.a)-0.5,
                      0.0036,aa*1.83) * smoothstep(0.58,0.74,a.a);
        if (wall) {
            float along = world.y;
            float crack = st.x + 0.082*along + 0.032*abs(along-1.33)
                        + 0.012*abs(along-0.62) + 0.004*(b.a-0.5)
                        + 0.002*(c.a-0.5);
            float distanceToCrack = fract(crack*0.81 + stone.y*0.71)-0.5;
            fracture = thread(distanceToCrack,0.0017,aa*0.81)
                     * smoothstep(0.29,0.57,fract(stone.y*1.7));
            float score = fract((st.y + st.x*0.49)*3.85 + stone.y)-0.5;
            cut = thread(score,0.004,aa*3.85) * smoothstep(0.55,0.76,b.a)
                * smoothstep(0.40,0.59,a.a);
        }
        if (flag && fract(stone.y*2.3) > 0.51) {
            float line = st.x + st.y*0.56 + 0.049*abs(st.y-6.6)
                       + 0.009*(a.a-0.5) + 0.003*(c.a-0.5);
            fracture = thread(fract(line*1.12 + stone.y)-0.5,0.0023,aa);
        }
    }

    vec2 broad = (a.rg-0.5)*0.22 + (b.rg-0.5)*0.16;
    vec2 fine = (c.rg-0.5)*0.13;
    broad.y += 0.049*lip + 0.093*cut;
    float grazing = smoothstep(0.025,0.32,abs(dot(n,normalize(vec3(-0.008,0.134,1.0)))));
    float gentle = horizontal ? mix(0.29,0.77,grazing) : 1.0;
    vec2 relief = (broad*gentle + fine*gentle*(0.29 + 0.71*nearFace))
                * mix(1.0,0.068,wear);
    if (basin) relief *= 0.49;
    vec3 tangent = horizontal ? vec3(relief.x,0.0,relief.y) :
                   (side ? vec3(0.0,relief.y,relief.x) : vec3(relief.x,relief.y,0.0));
    n = normalize(n + tangent - n*dot(n,tangent));
    float damp = (1.0 - smoothstep(0.02,0.43 + a.a*0.24,world.y))
               * (horizontal ? 0.10 : 0.34);
    float grain = 0.46*a.b + 0.33*b.b + 0.21*c.b;
    vec3 albedo = slate * (1.0 + (grain-0.5)*mix(1.22,0.31,wear))
                * stone.z * (1.0-damp);
    albedo += vec3(0.17,0.159,0.136)*vein;
    albedo *= 1.0 - 0.43*fracture - 0.18*cut - 0.095*lip;
    float z = clamp((world.z-eyePos.z)/20.0,0.0,0.99999);
    float lo = fract(z*255.0);
    geometry = vec4(z-lo/255.0,lo,octEncode(n));
    colour = vec4(sqrt(max(albedo,vec3(0.0))),stone.x);
}
`;

const airFrag = `${head}
${room}
in vec2 uv;
out vec4 mist;
uniform sampler2D shape;

void main() {
    vec3 ray = rayAt(uv);
    float farZ = min(readZ(texture(shape,uv).rg),doorZ-eyePos.z);
    float m = slope();
    float k = ray.y - m;
    float intercept = eyePos.y + m*(doorZ-eyePos.z) - 1.555;
    float pad = 0.134 + 0.005*(doorZ-eyePos.z)*(1.0+m*m);
    float inv = 1.0 / (abs(k)<0.0001 ? (k<0.0 ? -0.0001 : 0.0001) : k);
    float t0 = (-pad-intercept)*inv;
    float t1 = ( pad-intercept)*inv;
    float begin = max(0.0,min(t0,t1));
    float end = min(farZ,max(t0,t1));
    float integral = 0.0;
    if (end > begin && progress > 0.148) {
        float dz = (end-begin)/20.0;
        vec3 p = eyePos + ray*(begin + h21(gl_FragCoord.xy)*dz);
        vec3 dp = ray*dz;
        vec3 drift = vec3(seconds*0.009,seconds*0.003,seconds*0.004);
        for (int i=0; i<20; ++i) {
            vec3 q = p - draught(p) - drift;
            float w = n3(q*vec3(1.24,2.63,0.81));
            float density = 0.47 + 1.03*smoothstep(0.17,0.83,w);
            float distanceWeight = 0.23 + 0.89*smoothstep(1.8,13.9,p.z);
            integral += aperture(p)*density*distanceWeight;
            p += dp;
        }
        integral *= dz*length(ray);
    }
    float depth = farZ/20.0;
    float lo = fract(depth*255.0);
    mist = vec4(sqrt(clamp(integral/14.0,0.0,1.0)),depth-lo/255.0,lo,1.0);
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
    vec2 f = e*2.0-1.0;
    vec3 n = vec3(f,1.0-abs(f.x)-abs(f.y));
    n.xy += (step(vec2(0.0),-n.xy)*2.0-1.0)*max(-n.z,0.0);
    return normalize(n);
}

float atmosphere(float z) {
    vec2 size = vec2(textureSize(air,0));
    vec2 at = uv*size-0.5;
    vec2 f = fract(at);
    vec2 origin = floor(at)+0.5;
    float weight = 0.0;
    float sum = 0.0;
    for (int i=0; i<4; ++i) {
        vec2 offset = vec2(float(i&1),float(i>>1));
        vec3 tap = texture(air,(origin+offset)/size).rgb;
        vec2 w = mix(1.0-f,f,offset);
        float delta = abs(readZ(tap.gb)-z);
        float k = w.x*w.y / (1.0+18.0*delta*delta);
        sum += tap.r*tap.r*k;
        weight += k;
    }
    return 14.0*sum/max(weight,0.000001);
}

float floorLamp(vec3 p,vec3 n,vec3 centre,float radius) {
    vec3 d = centre-p;
    float r2 = dot(d,d)+radius*radius;
    float inv = inversesqrt(r2);
    float receive = max(0.0,dot(n,d)*inv + 0.17*radius*inv);
    float emit = max(0.0,(p.y+0.13)*inv);
    return receive*emit/r2;
}

vec3 horizon(vec3 ray) {
    vec2 q = eyePos.xy + ray.xy*(doorZ-eyePos.z);
    float y = clamp((q.y-1.445)/0.22,0.0,1.0);
    float a = day();
    vec3 night = vec3(0.267,0.337,0.416)*(1.16-0.29*y);
    vec3 dawn = mix(vec3(0.77,0.337,0.29),vec3(0.952,0.565,0.287),
                    smoothstep(0.0,0.43,a));
    dawn = mix(dawn,vec3(1.0,0.875,0.674),smoothstep(0.31,1.0,a));
    dawn *= vec3(1.065,1.10,1.12)-vec3(0.115,0.183,0.215)*y;
    vec3 sky = mix(night*(0.93+0.07*adapted),dawn,smoothstep(0.085,0.20,progress));
    vec2 sun = vec2(-0.115+0.106*a,1.381+0.222*smoothstep(0.13,0.94,progress));
    float r = length(q-sun);
    float discLight = 1.0-smoothstep(0.041,0.087,r);
    float bright = smoothstep(0.143,0.191,progress);
    sky = mix(sky,vec3(1.0,0.989,0.916),discLight*bright);
    return sky;
}

void main() {
    vec4 g = texture(shape,uv);
    vec4 mat = texture(surface,uv);
    float z = readZ(g.rg);
    vec3 ray = rayAt(uv);
    if (z > 16.0) {
        result = vec4(dither(clamp(horizon(ray),0.0,1.0),gl_FragCoord.xy),1.0);
        return;
    }
    vec3 p = eyePos + z*ray;
    vec3 n = octDecode(g.ba);
    vec3 v = -normalize(ray);
    vec3 albedo = mat.rgb*mat.rgb;
    float ao = mat.a;
    float a = day();
    float sun = strength();
    vec3 tint = sunlight();
    vec3 l = sunDir();
    float visibility = aperture(p);
    float incidence = max(0.0,dot(n,v));
    float height = max(0.0,p.y);
    float distanceToDoor = max(0.0,doorZ-p.z);
    vec3 opening = vec3(0.0,1.555,doorZ)-p;
    float skyD2 = dot(opening,opening)+0.16;
    vec3 skyL = opening*inversesqrt(skyD2);
    float skyFace = max(dot(n,skyL),0.0);
    float skyWindow = (0.15+skyFace)*(0.15+max(0.0,skyL.z))/(0.7+skyD2);
    float skySheen = pow(max(0.0,dot(reflect(-skyL,n),v)),18.0);
    float floorFacing = smoothstep(0.48,0.94,n.y);
    float skyReach = 1.0/(1.0+0.105*distanceToDoor);
    vec3 cold = vec3(0.62,0.77,0.95);
    vec3 dawn = mix(cold,vec3(1.0,0.75,0.52),0.68*risen());
    float ambient = (0.035+0.018*skyReach+0.009*n.y)*(0.73+0.27*ao);
    vec3 light = vec3(0.96,0.93,0.91)*ambient;
    light += dawn*(0.36*skyWindow+0.030*skyFace*skyReach);
    vec2 b = (p.xz-bowl)*vec2(1.0,1.06);
    float radius = length(b);
    float block = (1.0-smoothstep(0.30,0.39,radius))*floorFacing;
    float polished = (1.0-smoothstep(0.185,0.226,radius))*floorFacing;
    float edge = (1.0-incidence)*smoothstep(0.04,0.49,skyFace);
    light += cold*(1.0-risen())*(0.010+0.029*edge+0.021*block)
           * (0.49+0.51*ao);
    vec3 spec = dawn*(0.0075+0.014*skyReach)*skySheen*floorFacing*(0.35+0.65*ao);

    float run = runOfLight();
    float extent = 0.11/slope();
    vec3 centre = vec3(0.008*run,0.029,doorZ-run);
    vec3 offset = vec3(0.0,0.0,extent*0.54);
    float lamps = floorLamp(p,n,centre+offset,0.59)
                + floorLamp(p,n,centre-offset,0.59);
    float arrival = smoothstep(0.78,1.0,a);
    float reflected = sun*l.y*extent*(0.123+0.088*arrival);
    vec3 earth = tint*vec3(1.0,0.765,0.54);
    light += earth*lamps*reflected;
    vec3 fromPatch = p-centre;
    float returnLight = 1.0/(1.0+0.155*dot(fromPatch,fromPatch));
    light += earth*reflected*(0.29+0.16*arrival)*returnLight
           * (0.68+0.32*max(0.0,n.y));
    light += earth*sun*(0.0018+0.0041*arrival)*(0.45+0.55*skyReach);

    // The pale hollow returns more light vertically than the earth.
    vec3 pool = vec3(bowl.x,0.052,bowl.y);
    vec3 toPool = pool-p;
    float fall = 1.0/(0.72+dot(toPool,toPool));
    float under = max(0.0,dot(n,toPool)*sqrt(fall));
    float poolPower = arrival*aperture(pool)*sun;
    vec3 gold = tint*vec3(1.0,0.87,0.67);
    light += gold*poolPower*(0.135*floorLamp(p,n,pool,0.48)
           + 0.048*fall*(0.25+under)*smoothstep(0.06,0.53,height));
    light *= mix(0.23,1.0,ao);

    float cosine = max(0.0,dot(n,l));
    float direct = cosine;
    // The worn bottom sees the far lip as a broad secondary source.
    // At this scale the lip subtends most of the lower hemisphere.
    float curve = clamp(1.0-radius*radius/0.053,0.0,1.0);
    direct = mix(direct,0.155+0.115*curve+0.068*cosine,polished);
    light += tint*sun*visibility*direct*(0.63+0.37*ao);
    light += gold*sun*visibility*polished*(0.065+0.098*curve);

    vec3 hv = l+v;
    hv /= max(length(hv),0.0001);
    float micro = pow(max(0.0,dot(n,hv)),mix(24.0,68.0,polished));
    spec += tint*sun*visibility*micro*(0.012+0.043*polished)
          * (0.3+0.7*(1.0-incidence))*smoothstep(0.0,0.095,cosine);
    vec3 radiance = albedo*light+spec;
    float airLength = atmosphere(min(z,doorZ-eyePos.z));
    float forward = max(0.0,dot(l,-v));
    radiance += tint*sun*airLength*(0.0017+0.0053*forward*forward*forward);
    float exposure = mix(0.79,1.33,adapted)*(1.0-0.22*a);
    vec3 display = film(max(radiance*exposure,vec3(0.0)));
    result = vec4(dither(clamp(display,0.0,1.0),gl_FragCoord.xy),1.0);
}
`;

const dustVert = `${head}
${room}
uniform float pixelScale;
out float mote;
out float moteZ;
out float softness;

void main() {
    float id = float(gl_VertexID)+19.0;
    vec3 seed = vec3(h11(id*1.73),h11(id*3.91),h11(id*7.17));
    float t = seconds*(0.76+0.47*h11(id*2.11));
    bool nearMote = gl_VertexID < 12;
    vec3 p = vec3((seed.x-0.5)*1.68,seed.y*1.86,0.65+seed.z*13.3);
    if (nearMote) p = vec3((seed.x-0.5)*0.97,0.045+seed.y*0.37,2.18+1.87*seed.z);
    p.x += 0.108*sin(t*0.073+id);
    p.y += 0.071*sin(t*0.081+id*0.58);
    if (!nearMote) p.y = mod(p.y-0.003*t,1.86);
    p.z += 0.076*cos(t*0.063+id);
    p += draught(p);
    gl_Position = projectPoint(p);
    moteZ = p.z-eyePos.z;
    float size = h11(id*5.23);
    softness = nearMote ? 1.0 : 0.0;
    gl_PointSize = nearMote ? pixelScale*(3.7+3.2*size) :
        clamp(pixelScale*(0.62+size*size*1.22)*(0.75+1.1/max(moteZ,0.5)),1.0,5.0);
    mote = aperture(p)*risen()*(nearMote ? 0.092 : 0.025+size*size*0.134)
         * smoothstep(0.01,0.18,p.y);
}
`;

const dustFrag = `${head}
in float mote;
in float moteZ;
in float softness;
uniform sampler2D shape;
uniform vec2 inverseSize;
uniform vec3 dustColour;
out vec4 result;
void main() {
    vec2 z = texture(shape,gl_FragCoord.xy*inverseSize).rg;
    if (moteZ > 20.0*(z.x+z.y/255.0)) discard;
    vec2 q = gl_PointCoord*2.0-1.0;
    float w = max(0.0,1.0-dot(q,q));
    result = vec4(dustColour*mote*w*w*mix(1.0,w,softness),0.0);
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
        return (hash(i,j)*(1-u) + hash(i+1,j)*u)*(1-v)
             + (hash(i,j+1)*(1-u) + hash(i+1,j+1)*u)*v - 0.5;
    }
    function ramp(a, b, x) {
        const t = Math.max(0, Math.min(1, (x-a)/(b-a)));
        return t*t*(3-2*t);
    }

    function face(nx, ny, direction, salt, value, kind, point, closed = false) {
        const first = vertices.length / 10;
        const stride = nx + 1;
        for (let j = 0; j <= ny; ++j) {
            for (let i = 0; i <= nx; ++i) {
                const p = point(i/nx, j/ny, i, j);
                vertices.push(p[0], p[1], p[2], 0, 0, 0,
                              p[3], salt, value*(p[4] ?? 1), kind);
                const k = first + j*stride + i;
                if (i && j) indices.push(k-stride-1,k-stride,k,k-stride-1,k,k-1);
            }
        }
        for (let j = 0; j <= ny; ++j) {
            for (let i = 0; i <= nx; ++i) {
                const k = 10*(first+j*stride+i);
                const left = i ? k-10 : closed ? k+10*(nx-1) : k;
                const right = i < nx ? k+10 : closed ? k-10*(nx-1) : k;
                const down = j ? k-10*stride : k;
                const up = j < ny ? k+10*stride : k;
                const ax = vertices[right]-vertices[left];
                const ay = vertices[right+1]-vertices[left+1];
                const az = vertices[right+2]-vertices[left+2];
                const bx = vertices[up]-vertices[down];
                const by = vertices[up+1]-vertices[down+1];
                const bz = vertices[up+2]-vertices[down+2];
                const x = ay*bz-az*by, y = az*bx-ax*bz, z = ax*by-ay*bx;
                const length = Math.hypot(x,y,z);
                const scale = direction/Math.max(1e-9,length);
                vertices[k+3] = x*scale;
                vertices[k+4] = length < 1e-9 ? 1 : y*scale;
                vertices[k+5] = z*scale;
            }
        }
    }

    function width(z) {
        return 0.86 + 0.38*(1-ramp(3,14,z)) + 0.68*(1-ramp(-1,5.8,z));
    }
    function roof(z) {
        return 2.24 + 0.39*(1-ramp(2,13,z)) + 0.075*Math.sin(z*1.39);
    }

    for (const side of [-1,1]) {
        face(108,20,side,0.31,0.54,0,(u,v) => {
            const z = -2+16.4*u, y = v*3.3-0.15;
            return [side*(width(z)+0.21+0.14*rough(z*4,y*3)),y,z,0.39];
        });
        let start = -1.95;
        while (start < 14.08) {
            const end = Math.min(14.35,start+0.51+random()*0.39);
            const lean = 0.066+random()*0.255;
            const offset = random()*0.138-0.069;
            const yaw = (random()-0.5)*0.31;
            const rake = (random()-0.5)*0.158;
            const salt = random()*41;
            const tone = 0.79+0.37*random();
            const split = 0.24+0.53*random();
            face(19,43,side,salt,tone,0,(u,v) => {
                const y = -0.13+v*3.13;
                const z = start+(end-start)*u+rake*(v-0.45)
                        + 0.023*rough(v*8,salt+u*4);
                const edge = Math.min(u,1-u)*(end-start);
                const chip = 1-ramp(0,0.048+0.037*rough(y*9,salt),edge);
                const plane = Math.abs(u-split+0.047*(v-0.5));
                const fracture = 0.052*rough(z*2.1+salt,y*1.5)
                               + 0.021*rough(z*5.1,y*4.9+salt)
                               + 0.009*rough(z*15+salt,y*14)
                               + 0.042*plane;
                const x = width(z)+offset-lean*v+yaw*(u-0.5)*(end-start)+fracture
                        + chip*(0.082+0.065*rough(y*10,salt));
                const foot = ramp(-0.04,0.26,y);
                const top = 1-ramp(roof(z)-0.24,roof(z)+0.04,y);
                return [side*x,y,z,(0.61+0.39*foot)*(0.55+0.45*top)*(1-0.45*chip)];
            });
            start = end+0.004;
        }
    }

    // Broken packing behind the joints, with shallow pockets of earth.
    face(55,158,1,0.42,0.63,3,(u,v) => {
        const x = (u-0.5)*4.7, z = -2+16.4*v;
        const rubble = rough(x*4.4,z*5.3)+0.42*rough(x*13,z*16);
        const y = roof(z)+0.19+0.13*rubble;
        return [x,y,z,0.39-0.19*rubble];
    });
    let start = -2;
    while (start < 14) {
        const end = Math.min(14.38,start+1.04+random()*1.58);
        const salt = random()*26;
        const lift = random()*0.108-0.054;
        const rake = (random()-0.5)*0.15;
        face(38,23,1,salt,0.79+random()*0.33,3,(u,v) => {
            const x = (u-0.5)*4.52;
            const z = start+(end-start)*v+x*rake*0.36;
            const chip = 1-ramp(0,0.074,Math.min(v,1-v)*(end-start));
            const y = roof((start+end)*0.5)+lift+x*0.035
                    + 0.081*rough(x*1.6+salt,z*1.8)
                    + 0.022*rough(x*7,z*6+salt)+chip*0.066;
            return [x,y,z,(1-chip*0.41)*(1-0.41*ramp(width(z)-0.43,width(z),Math.abs(x)))];
        });
        start = end+0.009;
    }

    function lower(x) {
        return 1.445+0.009*x+0.004*Math.sin(19*x)
             + 0.0023*Math.sin(47*x+1.7)+0.0015*Math.sin(83*x);
    }
    function upper(x) {
        return 1.665-0.014*x+0.005*Math.sin(14*x+0.8)
             + 0.002*Math.sin(51*x)+0.0014*Math.cos(102*x);
    }
    function closure(x0,x1,y0,y1,z0,salt,edgeType) {
        face(108,24,-1,salt,0.97,0,(u,v) => {
            let x = x0+u*(x1-x0), y = y0+v*(y1-y0);
            if (edgeType === 1) y += (lower(x)-1.445)*v;
            if (edgeType === 2) y += (upper(x)-1.665)*(1-v);
            if (edgeType === 3) x += (-0.027*(y-1.55)+0.003*Math.sin(64*y))*u;
            if (edgeType === 4) x += (-0.027*(y-1.55)+0.002*Math.sin(47*y))*(1-u);
            const edge = Math.min(u*(x1-x0),(1-u)*(x1-x0),v*(y1-y0),(1-v)*(y1-y0));
            const chip = 1-ramp(0,0.034,edge);
            const z = z0+0.061*rough(x*2.1+salt,y*2.6)
                    + 0.013*rough(x*11,y*9+salt)+chip*0.024;
            return [x,y,z,0.69+0.29*ramp(0,0.23,edge)];
        });
    }
    closure(-1.65,1.65,-0.25,1.445,13.96,8.89,1);
    closure(-1.65,1.65,1.665,3.24,13.99,12.45,2);
    closure(-1.65,-0.55,1.40,1.72,14.01,1.43,3);
    closure(0.55,1.65,1.40,1.72,14.01,3.67,4);

    // The earth runs continuously under the flags. A low bank closes
    // the joint around each stone without sharing its upper silhouette.
    const flags = [
        [-0.48,4.07,0.54,0.31,0.32,0.019,6,3.71],
        [0.61,5.14,0.38,0.59,-0.47,0.027,5,1.62],
        [-0.29,6.43,0.69,0.37,0.16,0.014,7,2.94],
        [-0.73,7.94,0.34,0.58,-0.19,0.029,6,8.11],
        [0.29,9.39,0.63,0.42,0.34,0.018,8,4.37],
        [-0.23,11.43,0.48,0.68,-0.25,0.023,5,7.33],
        [0.49,12.69,0.31,0.26,0.77,0.012,6,9.22]
    ];

    function earth(x,z) {
        return -0.007+0.017*rough(x*2.3,z*1.9)+0.006*rough(x*8,z*8);
    }

    face(123,244,-1,0.73,1,1,(u,v) => {
        const x = (u-0.5)*4.65, z = -1.9+v*16.3;
        let ao = 1-0.51*ramp(width(z)-0.38,width(z),Math.abs(x));
        const r = Math.hypot((x-0.095)/0.38,(z-2.56)/0.34);
        ao *= 0.62+0.38*ramp(0.85,1.27,r);
        return [x,earth(x,z),z,ao];
    });

    // Intersect a radial line with a worn polygon. Closely spaced rings
    // turn its outer corner down into the earth without a stair-step.
    function outline(points, count) {
        const radii = [];
        for (let i=0; i<count; ++i) {
            const angle = i*Math.PI*2/count;
            const x = Math.cos(angle), z = Math.sin(angle);
            let r = 10;
            for (let j=0; j<points.length; ++j) {
                const a = points[j], b = points[(j+1)%points.length];
                const dx = b[0]-a[0], dz = b[1]-a[1];
                const den = x*dz-z*dx;
                if (Math.abs(den)<1e-8) continue;
                const t = (a[0]*dz-a[1]*dx)/den;
                const f = (a[0]*z-a[1]*x)/den;
                if (t>0 && f>=-1e-6 && f<=1.000001) r = Math.min(r,t);
            }
            radii.push(r);
        }
        return radii.map((r,i) => 0.5*r+0.25*(radii[(i+1)%count]+radii[(i+count-1)%count]));
    }

    for (const f of flags) {
        const [cx,cz,rx,rz,angle,h,sides,salt] = f;
        const corners = [];
        const ca = Math.cos(angle), sa = Math.sin(angle);
        for (let j=0; j<sides; ++j) {
            const t = 2*Math.PI*(j+0.36*random())/sides;
            const x = rx*Math.cos(t)*(0.84+0.32*random());
            const z = rz*Math.sin(t)*(0.84+0.32*random());
            corners.push([ca*x-sa*z,sa*x+ca*z]);
        }
        const radii = outline(corners,72);
        const levels = [0,0.18,0.36,0.54,0.71,0.84,0.92,0.965,0.99,1,1.014];
        const tilt = (random()-0.5)*0.014;
        face(72,levels.length-1,1,salt,0.94+random()*0.19,1.5,(u,v,i,j) => {
            const r = radii[i%72]*levels[j];
            const t = u*Math.PI*2;
            const x = cx+r*Math.cos(t), z = cz+r*Math.sin(t);
            const broken = rough(x*15+salt,z*14);
            const drop = ramp(0.927,1.018,levels[j]);
            const y = h+tilt*(x-cx)+0.004*rough(x*5,z*5)
                    + 0.002*broken-drop*(h+0.021+0.008*broken);
            return [x,y,z,1-0.43*drop];
        },true);
        face(72,4,1,salt,0.89,1,(u,v,i) => {
            const t = u*Math.PI*2;
            const r = radii[i%72]*(0.976+v*0.17);
            const x = cx+r*Math.cos(t), z = cz+r*Math.sin(t);
            const y = earth(x,z)+(0.011+0.007*rough(x*13,z*12))*(1-v)-0.002*v;
            return [x,y,z,0.56+0.44*v];
        },true);
    }

    const contour = [
        [0.359,0.046],[0.310,0.212],[0.167,0.306],[-0.114,0.324],
        [-0.292,0.239],[-0.369,0.073],[-0.352,-0.167],[-0.245,-0.286],
        [-0.044,-0.329],[0.213,-0.297],[0.338,-0.193]
    ];
    const radii = outline(contour,160);
    const levels = [
        0,0.014,0.028,0.042,0.056,0.070,0.084,0.098,0.112,0.126,
        0.140,0.154,0.166,0.178,0.188,0.198,0.207,0.215,0.222,
        0.23,0.245,0.265,0.285,0.305,0.323,0.337,0.346,0.352,0.357,0.36
    ];
    face(160,levels.length-1,1,5.77,1.04,2,(u,v,i,j) => {
        const t = u*Math.PI*2;
        const r = levels[j];
        const co = Math.cos(t), si = Math.sin(t);
        const outside = radii[i%160];
        const mix = ramp(0.218,0.36,r);
        const edge = r/0.36;
        const radius = r*(1-mix)+outside*edge*mix;
        const x = 0.095+radius*co;
        const z = 2.56+radius*si*(0.943+0.057*mix);
        const tool = rough(x*19,z*19);
        const wear = ramp(0.155,0.239,r);
        const curve = Math.min(1,r/0.222);
        const dish = 0.027+0.031*curve*curve*(2-curve*curve);
        const drop = ramp(0.337,0.36,r);
        const y = dish+wear*(0.004*rough(x*6,z*7)+0.0016*tool+0.003*(x-0.095))
                - drop*(0.078+0.006*tool);
        return [x,y,z,0.96+0.04*wear-0.43*drop];
    },true);

    face(160,5,1,0.73,0.93,1,(u,v,i) => {
        const t = u*Math.PI*2;
        const r = radii[i%160]*(0.978+0.21*v);
        const x = 0.095+r*Math.cos(t), z = 2.56+r*Math.sin(t);
        return [x,earth(x,z)+(0.014+0.006*rough(x*17,z*15))*(1-v)-0.003*v,
                z,0.54+0.46*v];
    },true);

    return { data:new Float32Array(vertices), elements:new Uint32Array(indices) };
}

export default function picture(S) {
    const gl = S.gl;
    const bake = program(gl,stoneVert,stoneFrag,'wait / split stone');
    const relief = program(gl,SCREEN,rockFrag,'wait / greywacke');
    const haze = program(gl,SCREEN,airFrag,'wait / air');
    const light = program(gl,SCREEN,lightFrag,'wait / reflected light');
    const dust = program(gl,dustVert,dustFrag,'wait / suspended dust');

    const atlas = target(gl,512,512,{
        type:'byte',filter:gl.LINEAR,wrap:gl.REPEAT,channels:4,depth:false
    });
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    atlas.bind();
    relief.use();
    quad(gl);
    gl.bindTexture(gl.TEXTURE_2D,atlas.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);

    const mesh = masonry();
    const vao = gl.createVertexArray();
    const points = gl.createVertexArray();
    const buffer = gl.createBuffer();
    const index = gl.createBuffer();
    const count = mesh.elements.length;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,mesh.data,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.elements,gl.STATIC_DRAW);
    for (let i=0; i<3; ++i) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,i===2 ? 4 : 3,gl.FLOAT,false,40,i*12);
    }
    gl.bindVertexArray(null);

    let shape,surface,air,view;
    let ex,ey,ez,fx,fy,cx,cy;
    const blank = new Float32Array([1,0,0.5,0.5]);
    const black = new Float32Array([0,0,0,0]);
    const attachments = [gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1];

    function bindTexture(pass,name,unit,tex) {
        gl.activeTexture(gl.TEXTURE0+unit);
        gl.bindTexture(gl.TEXTURE_2D,tex);
        gl.uniform1i(pass.u[name],unit);
    }

    function camera(pass) {
        gl.uniform3f(pass.u.eyePos,ex,ey,ez);
        gl.uniform4f(pass.u.lens,fx,fy,cx,cy);
    }

    function state(pass,s) {
        pass.use();
        camera(pass);
        gl.uniform1f(pass.u.progress,s.p);
        gl.uniform1f(pass.u.seconds,S.calm ? 0 : s.t);
        gl.uniform3f(pass.u.stir,s.stir.x,s.stir.y,S.calm ? 1e9 : s.stir.age);
    }

    function resize(next) {
        if (view && shape.w===next.pw && shape.h===next.ph &&
            view.tall===next.tall && view.w===next.w && view.h===next.h) {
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
        const aspect = view.w/Math.max(1,view.h);
        ex = view.tall ? -0.038 : -0.105;
        ey = view.tall ? 1.0 : 0.61;
        ez = view.tall ? -0.08 : 0.83;
        fy = view.tall ? Math.min(1.105,0.83+0.53*aspect) : 1.055;
        fx = fy/aspect;
        cx = view.tall ? 0.60-fx*(0.095-ex)/(2.56-ez) : 0.538;
        cy = (view.tall ? 0.603 : 0.565)-fy*(1.555-ey)/(14-ez);

        shape = target(gl,w,h,{
            type:'byte',filter:gl.NEAREST,wrap:gl.CLAMP_TO_EDGE,channels:4,depth:true
        });
        surface = target(gl,w,h,{
            type:'byte',filter:gl.NEAREST,wrap:gl.CLAMP_TO_EDGE,channels:4,depth:false
        });
        air = target(gl,Math.max(1,Math.ceil(w/2)),Math.max(1,Math.ceil(h/2)),{
            type:'byte',filter:gl.NEAREST,wrap:gl.CLAMP_TO_EDGE,channels:4,depth:false
        });

        shape.bind();
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,surface.tex,0);
        gl.drawBuffers(attachments);
        gl.disable(gl.BLEND);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.DITHER);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.depthFunc(gl.LESS);
        gl.clearDepth(1);
        gl.clearBufferfv(gl.COLOR,0,blank);
        gl.clearBufferfv(gl.COLOR,1,black);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        bake.use();
        camera(bake);
        bindTexture(bake,'rock',0,atlas.tex);
        gl.bindVertexArray(vao);
        gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
        gl.bindVertexArray(null);
        gl.disable(gl.DEPTH_TEST);
        screen(gl,view);
    }

    function draw(s) {
        if (!shape) resize(S.view);
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.DITHER);

        air.bind();
        state(haze,s);
        bindTexture(haze,'shape',0,shape.tex);
        quad(gl);

        screen(gl,view);
        state(light,s);
        gl.uniform1f(light.u.adapted,s.eye);
        bindTexture(light,'shape',0,shape.tex);
        bindTexture(light,'surface',1,surface.tex);
        bindTexture(light,'air',2,air.tex);
        quad(gl);

        if (s.p>0.148) {
            state(dust,s);
            bindTexture(dust,'shape',0,shape.tex);
            gl.uniform2f(dust.u.inverseSize,1/view.pw,1/view.ph);
            gl.uniform1f(dust.u.pixelScale,Math.min(2.5,view.ph/view.h));
            const a = Math.max(0,Math.min(1,(s.p-0.16)/0.84));
            gl.uniform3f(dust.u.dustColour,1,0.46+0.37*a,0.29+0.27*a);
            gl.enable(gl.BLEND);
            gl.blendEquation(gl.FUNC_ADD);
            gl.blendFunc(gl.ONE,gl.ONE);
            gl.bindVertexArray(points);
            gl.drawArrays(gl.POINTS,0,4608);
            gl.bindVertexArray(null);
            gl.disable(gl.BLEND);
            gl.blendFunc(gl.ONE,gl.ZERO);
        }
        gl.activeTexture(gl.TEXTURE0);
    }

    return { resize,draw };
}