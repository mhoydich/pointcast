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
    return vec4(2.0*q.xy*lens.xy + (2.0*lens.zw-1.0)*q.z,
                q.z*1.006-0.15, q.z);
}

float readZ(vec2 a) {
    return 20.0*(a.x+a.y/255.0);
}

float day() {
    return clamp((progress-0.16)/0.84,0.0,1.0);
}

float runOfLight() {
    float a = day();
    return 2.15+9.29*a*(1.34-0.34*a);
}

float slope() {
    return 1.525/runOfLight();
}

float risen() {
    return smoothstep(0.148,0.212,progress);
}

vec3 sunlight() {
    float a = day();
    return mix(mix(vec3(1.0,0.177,0.115),vec3(1.0,0.318,0.072),
                   smoothstep(0.0,0.39,a)),
               vec3(1.0,0.686,0.345),smoothstep(0.32,1.0,a));
}

float strength() {
    return risen()*(2.8+8.7*smoothstep(0.0,0.87,day()));
}

float lowerEdge(float x) {
    return 1.445+0.009*x+0.004*sin(19.0*x)
         + 0.0023*sin(47.0*x+1.7)+0.0015*sin(83.0*x);
}

float upperEdge(float x) {
    return 1.665-0.014*x+0.005*sin(14.0*x+0.8)
         + 0.002*sin(51.0*x)+0.0014*cos(102.0*x);
}

float disc(float x) {
    x = clamp(x,-1.0,1.0);
    return 0.5+x*(0.645-0.145*x*x);
}

float aperture(vec3 p) {
    float d = max(doorZ-p.z,0.0);
    float m = slope();
    vec2 hit = vec2(p.x-0.008*d,p.y+m*d);
    float r = 0.00465*d+0.0014;
    float side = 0.55-abs(hit.x+0.027*(hit.y-1.55));
    float edge = min(hit.y-lowerEdge(hit.x),upperEdge(hit.x)-hit.y);
    return disc(side/(r*sqrt(1.0+m*m)))
         * disc(edge/(r*(1.0+m*m)))
         * (1.0-step(doorZ+0.018,p.z));
}

vec3 sunDir() {
    return normalize(vec3(-0.008,slope(),1.0));
}

vec3 draught(vec3 p) {
    float age = clamp(stir.z,0.0,6.0);
    vec3 q = p-vec3(stir.x*1.12,1.0+stir.y*0.83,2.2);
    float front = length(q*vec3(1.0,1.0,0.43))-0.79*age;
    float w = exp(-front*front*3.1)*smoothstep(0.0,0.55,age)
            * (1.0-smoothstep(2.0,6.0,age));
    return vec3(-q.y,q.x+0.24,q.x*0.35)*(0.19*w/(0.6+length(q)));
}

// A slightly eccentric hollow, worn more deeply on the door side.
vec2 hollow(vec2 p) {
    vec2 q = p-bowl-vec2(-0.008,0.009);
    q.x += 0.048*q.y;
    q.y *= 1.065;
    return q;
}
`;

const stoneVert = `${head}
${room}
layout(location=0) in vec3 position;
layout(location=1) in vec3 normalIn;
layout(location=2) in vec4 character;
layout(location=3) in vec2 localIn;
out vec3 world;
out vec3 baseNormal;
out vec4 stone;
out vec2 local;
void main() {
    world = position;
    baseNormal = normalIn;
    stone = character;
    local = localIn;
    gl_Position = projectPoint(position);
}
`;

const rockFrag = `${head}
in vec2 uv;
out vec4 ink;

float field(vec2 p,float size) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    vec2 j = mod(i+1.0,size);
    i = mod(i,size);
    return mix(mix(h21(i),h21(vec2(j.x,i.y)),f.x),
               mix(h21(vec2(i.x,j.y)),h21(j),f.x),f.y);
}

void main() {
    vec2 p = uv;
    float a = field(p*5.0,5.0);
    float b = field(p*17.0,17.0);
    float c = field(p*43.0,43.0);
    float d = field(p*107.0,107.0);
    float e = field(p*239.0,239.0);
    vec2 cell = p*64.0;
    vec2 id = floor(cell);
    vec2 centre = 0.27+0.46*h22(id);
    vec2 q = (fract(cell)-centre)*vec2(1.0,1.19);
    float pit = (1.0-smoothstep(0.065,0.245,length(q)))
              * smoothstep(0.61,0.87,h21(id+113.0));
    float plane = b+0.19*c+0.052*d;
    float flake = smoothstep(0.554,0.591,plane);
    float height = 0.19*b+0.104*c+0.047*d+0.023*e
                 + 0.061*flake-0.103*pit;
    vec2 g = vec2(dFdx(height),dFdy(height));
    float value = 0.5+0.13*(a-0.5)+0.19*(b-0.5)+0.21*(c-0.5)
                + 0.17*(d-0.5)+0.19*(e-0.5)+0.036*(flake-0.5)-0.23*pit;
    ink = vec4(clamp(0.5-8.5*g,0.0,1.0),value,0.45*a+0.33*b+0.22*d);
}
`;

const stoneFrag = `${head}
${room}
in vec3 world;
in vec3 baseNormal;
in vec4 stone;
in vec2 local;
layout(location=0) out vec4 geometry;
layout(location=1) out vec4 colour;
uniform sampler2D rock;

vec2 octEncode(vec3 n) {
    n /= max(dot(abs(n),vec3(1.0)),0.00001);
    if (n.z < 0.0)
        n.xy = (1.0-abs(n.yx))*(step(vec2(0.0),n.xy)*2.0-1.0);
    return n.xy*0.5+0.5;
}

float thread(float d,float width,float aa) {
    return 1.0-smoothstep(0.0,width+aa,abs(d));
}

// Coverage of a narrow cut, including where it crosses a pixel obliquely.
float incision(float d,float width,float footprint) {
    float f = max(0.00015,footprint);
    return clamp((min(d+0.5*f,width)-max(d-0.5*f,-width))/f,0.0,1.0);
}

void main() {
    vec3 n = baseNormal/max(length(baseNormal),0.0001);
    bool wall = stone.w < 0.5;
    bool soil = stone.w > 0.5 && stone.w < 1.2;
    bool flag = stone.w > 1.2 && stone.w < 1.8;
    bool basin = stone.w > 1.8 && stone.w < 2.5;
    bool ceiling = stone.w > 2.5 && stone.w < 3.5;
    bool pebble = stone.w > 4.5;
    bool horizontal = soil || flag || basin || ceiling || pebble;

    // A fixed chart for the whole slab keeps strata continuous round a chip.
    vec2 st = horizontal ? world.xz : (wall ? world.zy : world.xy);
    vec2 v = st+vec2(stone.y*3.13,stone.y*1.77);
    float tilt = 0.28*(fract(stone.y*3.7)-0.5);
    vec2 bed = vec2(v.x+0.09*v.y,v.y+tilt*v.x);
    vec4 a = texture(rock,bed*vec2(0.83,1.32));
    vec4 b = texture(rock,bed*vec2(1.42,4.75)+a.rg*0.005);
    vec4 c = texture(rock,v*3.65);
    float nearFace = smoothstep(0.8,3.7,world.z-eyePos.z);
    float iron = clamp(0.31+0.37*fract(stone.y*7.7)+0.33*(a.a-0.5),0.0,1.0);
    vec3 slate = mix(vec3(0.229,0.249,0.259),vec3(0.343,0.289,0.226),iron);
    float wear = 0.0;
    float cut = 0.0;
    float fracture = 0.0;
    float fractureLip = 0.0;
    float vein = 0.0;
    float lip = 0.0;
    float chips = 0.0;
    float aa = max(0.00035,length(fwidth(st))*0.48);
    vec2 grit = vec2(0.0);
    float gritValue = 0.0;

    if (basin) {
        vec2 q = hollow(world.xz);
        float radius = length(q);
        wear = (1.0-smoothstep(0.163,0.244,radius))*smoothstep(0.53,0.94,n.y);
        slate = mix(vec3(0.329,0.302,0.257),vec3(0.469,0.416,0.337),wear);
        float line = q.y+0.26*q.x+0.253;
        float dist = min(abs(line),min(abs(line-0.011),abs(line+0.019+0.046*q.x)));
        cut = thread(dist,0.0012,aa)*smoothstep(-0.19,-0.13,q.x)
            * (1.0-smoothstep(0.045,0.13,q.x))*smoothstep(0.21,0.47,c.a);
        slate *= 0.87+0.13*smoothstep(0.003,0.054,world.y);
    } else if (soil) {
        vec4 earth = texture(rock,world.xz*vec2(0.47,0.72)+0.29);
        slate = mix(vec3(0.154,0.122,0.091),vec3(0.267,0.224,0.172),
                    clamp(0.22+0.55*earth.a+0.21*a.a,0.0,1.0));
        vec2 p = world.xz*49.0;
        vec2 id = floor(p);
        vec2 f = fract(p)-(0.24+0.52*h22(id));
        float pick = h21(id+13.7);
        vec2 ellipse = f*vec2(1.0,1.0+0.64*h21(id+3.2));
        float size = 0.087+0.143*h21(id+71.0);
        float r = length(ellipse)/size;
        float keep = smoothstep(0.45,0.84,pick)*(1.0-smoothstep(0.003,0.018,aa));
        float particle = (1.0-smoothstep(0.53,1.0,r))*keep;
        grit = ellipse*particle*1.18;
        gritValue = particle*(0.12+0.36*h21(id+8.0))
                  - 0.083*keep*thread(r-1.04,0.22,0.13);
        slate *= 0.86+0.28*earth.b+gritValue;
    } else if (pebble) {
        slate = mix(vec3(0.173,0.149,0.118),vec3(0.347,0.304,0.252),
                    fract(stone.y*4.77));
    } else {
        float plane = bed.y*15.0+0.21*a.a+0.071*b.a;
        float seam = fract(plane)-0.5;
        lip = thread(seam,0.036,aa*15.0)*smoothstep(0.41,0.68,a.a);
        vein = thread(fract(bed.y*1.83+0.068*a.a+0.017*b.a)-0.5,
                      0.0036,aa*1.83)*smoothstep(0.58,0.74,a.a);
        if (wall) {
            float y = world.y;
            float seed = fract(stone.y*2.136);
            float x = local.x;
            float path = 0.39+0.22*fract(stone.y*7.1)
                       + 0.039*(y-1.3)+0.024*abs(y-1.37)
                       - 0.054*abs(y-0.72)+0.011*sin(6.4*y+stone.y)
                       + 0.0031*sin(18.3*y+stone.y*2.1)
                       + 0.0012*sin(41.8*y);
            float d = (x-path)*local.y;
            float fw = max(0.0003,fwidth(d));
            float width = 0.00073+0.00043*sin(5.3*y+1.7)
                        + 0.00032*sin(9.1*y+stone.y)+0.00048;
            float lengthMask = smoothstep(0.04,0.28,y)
                             * (1.0-smoothstep(2.04,2.44,y))
                             * smoothstep(0.78,0.83,seed);
            fracture = incision(d,width,fw)*lengthMask;
            fractureLip = incision(d-1.73*width,0.59*width,fw)*lengthMask;
            float edge = min(x,1.0-x)*local.y;
            chips = (1.0-smoothstep(0.008,0.041,edge))
                  * smoothstep(0.48,0.78,b.a+0.21*(c.b-0.5));
            float score = fract((st.y+st.x*0.49)*3.85+stone.y)-0.5;
            cut = thread(score,0.004,aa*3.85)*smoothstep(0.55,0.76,b.a)
                * smoothstep(0.40,0.59,a.a);
        }
        if (flag && fract(stone.y*2.3)>0.51) {
            float line = st.x+st.y*0.56+0.049*abs(st.y-6.6)
                       + 0.004*sin(11.0*st.y)+0.0014*sin(33.0*st.y);
            float d = fract(line*1.12+stone.y)-0.5;
            fracture = incision(d,0.0017,max(0.00025,fwidth(line)*1.12));
        }
    }

    vec2 broad = (a.rg-0.5)*0.22+(b.rg-0.5)*0.16;
    vec2 fine = (c.rg-0.5)*0.13;
    broad.y += 0.049*lip+0.093*cut;
    broad.x += 0.16*fractureLip-0.105*fracture;
    float grazing = smoothstep(0.025,0.32,abs(dot(n,normalize(vec3(-0.008,0.134,1.0)))));
    float gentle = horizontal ? mix(0.29,0.77,grazing) : 1.0;
    vec2 relief = (broad*gentle+fine*gentle*(0.29+0.71*nearFace))
                * mix(1.0,0.041,wear);
    relief += chips*(b.rg-0.5)*0.47;
    if (basin) relief *= 0.52;
    if (soil) relief = broad*0.61+fine*0.36+grit;
    vec3 tangent = horizontal ? vec3(relief.x,0.0,relief.y) :
                   (wall ? vec3(0.0,relief.y,relief.x) : vec3(relief.x,relief.y,0.0));
    n = normalize(n+tangent-n*dot(n,tangent));
    float damp = (1.0-smoothstep(0.02,0.43+a.a*0.24,world.y))
               * (horizontal ? 0.10 : 0.34);
    float grain = 0.46*a.b+0.33*b.b+0.21*c.b;
    vec3 albedo = slate*(1.0+(grain-0.5)*mix(1.22,0.31,wear))
                * stone.z*(1.0-damp);
    albedo += vec3(0.17,0.159,0.136)*vein;
    albedo *= 1.0-0.57*fracture+0.16*fractureLip-0.18*cut-0.095*lip-0.12*chips;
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
    float k = ray.y-m;
    float intercept = eyePos.y+m*(doorZ-eyePos.z)-1.555;
    float pad = 0.134+0.005*(doorZ-eyePos.z)*(1.0+m*m);
    float inv = 1.0/(abs(k)<0.0001 ? (k<0.0 ? -0.0001 : 0.0001) : k);
    float t0 = (-pad-intercept)*inv;
    float t1 = (pad-intercept)*inv;
    float begin = max(0.0,min(t0,t1));
    float end = min(farZ,max(t0,t1));
    float integral = 0.0;
    if (end>begin && progress>0.148) {
        float dz = (end-begin)/20.0;
        vec3 p = eyePos+ray*(begin+h21(gl_FragCoord.xy)*dz);
        vec3 dp = ray*dz;
        vec3 drift = vec3(seconds*0.009,seconds*0.003,seconds*0.004);
        for (int i=0; i<20; ++i) {
            vec3 q = p-draught(p)-drift;
            float w = n3(q*vec3(1.24,2.63,0.81));
            float density = 0.47+1.03*smoothstep(0.17,0.83,w);
            float distanceWeight = 0.23+0.89*smoothstep(1.8,13.9,p.z);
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
        float k = w.x*w.y/(1.0+18.0*delta*delta);
        sum += tap.r*tap.r*k;
        weight += k;
    }
    return 14.0*sum/max(weight,0.000001);
}

float floorLamp(vec3 p,vec3 n,vec3 centre,float radius) {
    vec3 d = centre-p;
    float r2 = dot(d,d)+radius*radius;
    float inv = inversesqrt(r2);
    float receive = max(0.0,dot(n,d)*inv+0.13*radius*inv);
    float emit = max(0.0,(p.y+0.13)*inv);
    return receive*emit/r2;
}

vec3 horizon(vec3 ray) {
    vec2 q = eyePos.xy+ray.xy*(doorZ-eyePos.z);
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
    return mix(sky,vec3(1.0,0.989,0.916),discLight*bright);
}

void main() {
    vec4 g = texture(shape,uv);
    vec4 mat = texture(surface,uv);
    float z = readZ(g.rg);
    vec3 ray = rayAt(uv);
    if (z>16.0) {
        result = vec4(dither(clamp(horizon(ray),0.0,1.0),gl_FragCoord.xy),1.0);
        return;
    }
    vec3 p = eyePos+z*ray;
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

    vec2 b = hollow(p.xz);
    float radius = length(b);
    float block = (1.0-smoothstep(0.293,0.365,radius))*floorFacing;
    float polished = (1.0-smoothstep(0.176,0.238,radius))*floorFacing;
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
    vec3 fromPatch = p-centre;
    float r2 = dot(fromPatch,fromPatch);
    float returnLight = 1.0/(1.0+0.184*r2);
    float upright = 1.0-smoothstep(0.35,0.83,abs(n.y));
    float highWall = upright*smoothstep(0.72,2.48,height);
    float reach = 1.0/(1.0+0.077*r2+0.18*height*height);
    float facing = max(0.0,dot(n,-fromPatch)*inversesqrt(0.19+r2));
    float wallFall = mix(1.0,(0.53+0.56*facing)*(1.0-0.53*highWall),upright);
    light += earth*lamps*reflected*wallFall;
    light += earth*reflected*(0.29+0.16*arrival)*returnLight
           * (0.68+0.32*max(0.0,n.y))
           * mix(1.0,reach*(0.44+0.72*facing),upright);
    light += earth*sun*(0.0018+0.0031*arrival)*(0.45+0.55*skyReach)
           * (1.0-0.42*highWall);

    vec3 pool = vec3(bowl.x,0.052,bowl.y);
    vec3 toPool = pool-p;
    float fall = 1.0/(0.72+dot(toPool,toPool));
    float under = max(0.0,dot(n,toPool)*sqrt(fall));
    float poolPower = arrival*aperture(pool)*sun;
    vec3 gold = tint*vec3(1.0,0.87,0.67);
    float returnAngle = mix(1.0,(0.44+0.68*under)*(1.0-0.61*highWall),upright);
    light += gold*poolPower*(0.135*floorLamp(p,n,pool,0.48)
           + 0.048*fall*(0.25+under)*smoothstep(0.06,0.53,height))*returnAngle;
    light *= mix(0.23,1.0,ao);

    float cosine = max(0.0,dot(n,l));
    float direct = cosine;
    float curve = clamp(1.0-radius*radius/0.052,0.0,1.0);
    float across = clamp(b.y/0.219,-1.0,1.0);
    float chord = sqrt(max(0.0,0.222*0.222-b.x*b.x));
    float lipDistance = max(0.0,(chord-b.y)/1.065);
    float clearance = p.y+lipDistance*slope()-0.065;
    float openSky = smoothstep(-0.012,0.013,clearance);
    float farWall = smoothstep(-0.11,0.19,b.y);
    float turned = clamp(0.5-1.9*n.z,0.0,1.0);
    float rimShade = 1.0-0.49*smoothstep(0.128,0.215,radius)
                   * (1.0-smoothstep(-0.17,0.032,b.y));
    float hollowLight = (0.041+0.061*curve+0.116*farWall
                       + 0.058*turned+0.058*openSky)*rimShade;
    direct = mix(direct,hollowLight,polished);

    // A short shadow thrown onto the trodden earth by the shoulder.
    vec2 foot = p.xz-bowl;
    float crossRadius = sqrt(max(0.0,0.355*0.355-foot.x*foot.x))*0.90;
    float shadowZ = -crossRadius-foot.y;
    float footprint = (1.0-smoothstep(0.322,0.372,abs(foot.x)))
                    * smoothstep(-0.018,0.035,shadowZ)
                    * (1.0-smoothstep(0.038,0.082,p.y+shadowZ*slope()))
                    * (1.0-smoothstep(0.006,0.028,p.y));
    direct *= 1.0-0.93*footprint;

    light += tint*sun*visibility*direct*(0.63+0.37*ao);
    light += gold*sun*visibility*polished*(0.032+0.037*curve+0.029*farWall)
           * (0.76+0.24*rimShade);

    vec3 hv = l+v;
    hv /= max(length(hv),0.0001);
    float micro = pow(max(0.0,dot(n,hv)),mix(24.0,57.0,polished));
    spec += tint*sun*visibility*micro*(0.012+0.024*polished)
          * (0.3+0.7*(1.0-incidence))*smoothstep(0.0,0.095,cosine)
          * (1.0-footprint);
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
    bool nearMote = gl_VertexID<12;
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
    if (moteZ>20.0*(z.x+z.y/255.0)) discard;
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
        seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
        return seed/4294967296;
    }

    function hash(x,y) {
        let k = Math.imul(x,1597334677)^Math.imul(y,3812015801);
        k = Math.imul(k^(k>>>16),2246822507);
        return ((k^(k>>>13))>>>0)/4294967296;
    }

    function rough(x,y) {
        const i = Math.floor(x), j = Math.floor(y);
        let u = x-i, v = y-j;
        u *= u*(3-2*u);
        v *= v*(3-2*v);
        return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)
             + (hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v-0.5;
    }

    function ramp(a,b,x) {
        const t = Math.max(0,Math.min(1,(x-a)/(b-a)));
        return t*t*(3-2*t);
    }

    function face(nx,ny,direction,salt,value,kind,point,closed=false) {
        const first = vertices.length/12;
        const stride = nx+1;
        for (let j=0; j<=ny; ++j) {
            for (let i=0; i<=nx; ++i) {
                const p = point(i/nx,j/ny,i,j);
                vertices.push(p[0],p[1],p[2],0,0,0,
                              p[3],salt,value*(p[4]??1),kind,p[5]??i/nx,p[6]??1);
                const k = first+j*stride+i;
                if (i && j) indices.push(k-stride-1,k-stride,k,k-stride-1,k,k-1);
            }
        }
        for (let j=0; j<=ny; ++j) {
            for (let i=0; i<=nx; ++i) {
                const k = 12*(first+j*stride+i);
                const left = i ? k-12 : closed ? k+12*(nx-1) : k;
                const right = i<nx ? k+12 : closed ? k-12*(nx-1) : k;
                const down = j ? k-12*stride : k;
                const up = j<ny ? k+12*stride : k;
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
                vertices[k+4] = length<1e-9 ? 1 : y*scale;
                vertices[k+5] = z*scale;
            }
        }
    }

    function width(z) {
        return 0.86+0.38*(1-ramp(3,14,z))+0.68*(1-ramp(-1,5.8,z));
    }

    function roof(z) {
        return 2.24+0.39*(1-ramp(2,13,z))+0.075*Math.sin(z*1.39);
    }

    for (const side of [-1,1]) {
        face(108,26,side,0.31,0.54,0,(u,v) => {
            const z = -2+16.4*u, y = v*3.3-0.15;
            return [side*(width(z)+0.21+0.09*rough(z*3,y*2)),y,z,0.39,1,0,1];
        });

        let start = -1.95;
        while (start<14.08) {
            const end = Math.min(14.35,start+0.51+random()*0.39);
            const lean = 0.066+random()*0.255;
            const offset = random()*0.138-0.069;
            const yaw = (random()-0.5)*0.31;
            const rake = (random()-0.5)*0.158;
            const salt = random()*41;
            const tone = 0.79+random()*0.37;
            const split = 0.24+0.53*random();
            const span = end-start;
            const near = start<6.2;
            const nx = near ? 28 : 17;
            const ny = near ? 72 : 39;
            const phase = salt*2.17;
            const chipY = 0.32+1.92*hash(Math.floor(salt*37),9);
            const chipSide = hash(Math.floor(salt*31),12)>0.5 ? 1 : 0;

            // Rounded returns have their own narrow strips of geometry.
            // The edge follows the long split independently of face texture.
            face(nx,ny,side,salt,tone,0,(u,v) => {
                const y = -0.13+v*3.13;
                const s = 0.5-0.5*Math.cos(Math.PI*u);
                const wander = 0.013*Math.sin(y*2.25+phase)
                             + 0.005*Math.sin(y*5.8+phase*0.41);
                const trailing = 0.011*Math.sin(y*2.8+phase*1.62)
                               + 0.004*Math.sin(y*6.2+phase);
                const chip = Math.max(0,1-Math.abs(y-chipY)/0.087);
                const notch = 0.014*chip*chip*(chipSide ? s : 1-s);
                const z = start+span*s+rake*(v-0.45)
                        + wander*(1-s)+trailing*s+(chipSide ? -notch : notch);
                const edge = Math.min(s,1-s)*span;
                const turn = 1-ramp(0,0.056,edge);
                const plane = Math.abs(s-split+0.047*(v-0.5));
                const surface = 0.047*rough(z*2.1+salt,y*1.45)
                              + 0.014*rough(z*4.8,y*3.6+salt)
                              + 0.042*plane;
                const roll = 0.079+0.011*Math.sin(2.7*y+phase)
                           + 0.005*Math.sin(4.8*y+phase*0.6);
                const x = width(z)+offset-lean*v+yaw*(s-0.5)*span
                        + surface*(1-0.76*turn)+turn*roll+notch*turn;
                const foot = ramp(-0.04,0.26,y);
                const top = 1-ramp(roof(z)-0.24,roof(z)+0.04,y);
                return [side*x,y,z,(0.61+0.39*foot)*(0.55+0.45*top)*(1-0.42*turn),
                        1,s,span];
            });
            start = end+0.004;
        }
    }

    face(55,158,1,0.42,0.63,3,(u,v) => {
        const x = (u-0.5)*4.7, z = -2+16.4*v;
        const rubble = rough(x*4.4,z*5.3)+0.42*rough(x*13,z*16);
        return [x,roof(z)+0.19+0.13*rubble,z,0.39-0.19*rubble];
    });

    let start = -2;
    while (start<14) {
        const end = Math.min(14.38,start+1.04+random()*1.58);
        const salt = random()*26;
        const lift = random()*0.108-0.054;
        const rake = (random()-0.5)*0.15;
        face(44,27,1,salt,0.79+random()*0.33,3,(u,v) => {
            const x = (u-0.5)*4.52;
            const z = start+(end-start)*v+x*rake*0.36;
            const chip = 1-ramp(0,0.074,Math.min(v,1-v)*(end-start));
            const y = roof((start+end)*0.5)+lift+x*0.035
                    + 0.081*rough(x*1.6+salt,z*1.8)
                    + 0.022*rough(x*7,z*6+salt)*(1-chip)+chip*0.066;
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
        face(108,24,-1,salt,0.97,4,(u,v) => {
            let x = x0+u*(x1-x0), y = y0+v*(y1-y0);
            if (edgeType===1) y += (lower(x)-1.445)*v;
            if (edgeType===2) y += (upper(x)-1.665)*(1-v);
            if (edgeType===3) x += (-0.027*(y-1.55)+0.003*Math.sin(64*y))*u;
            if (edgeType===4) x += (-0.027*(y-1.55)+0.002*Math.sin(47*y))*(1-u);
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

    const flags = [
        [-0.48,4.07,0.54,0.31,0.32,0.019,6,3.71],
        [0.61,5.14,0.38,0.59,-0.47,0.027,5,1.62],
        [-0.29,6.43,0.69,0.37,0.16,0.014,7,2.94],
        [-0.73,7.94,0.34,0.58,-0.19,0.029,6,8.11],
        [0.29,9.39,0.63,0.42,0.34,0.018,8,4.37],
        [-0.23,11.43,0.48,0.68,-0.25,0.023,5,7.33],
        [0.49,12.69,0.31,0.26,0.77,0.012,6,9.22]
    ];

    function boulderRadius(t) {
        return 0.356+0.013*Math.cos(2*t+0.6)+0.012*Math.sin(3*t-0.7)
             + 0.006*Math.cos(5*t+1.2)+0.003*Math.sin(7*t+0.2);
    }

    function earth(x,z) {
        const broad = rough(x*2.3,z*1.9);
        const tread = rough(x*4.1+0.3,z*3.7);
        const fine = rough(x*12.2,z*10.3);
        const path = 1-ramp(0.24,1.03,Math.abs(x+0.091*Math.sin(z*1.66)));
        let y = -0.006+0.020*broad+0.009*tread+0.004*fine
              - 0.007*path*ramp(0.07,0.46,-tread);
        const dx = x-0.095, dz = (z-2.56)/0.916;
        if (Math.abs(dx)<0.57 && Math.abs(dz)<0.57) {
            const t = Math.atan2(dz,dx);
            const d = Math.hypot(dx,dz)-boulderRadius(t);
            const bank = 1-ramp(-0.026,0.112,d);
            y += bank*(0.009+0.010*rough(x*8.4,z*9.7)
                      + 0.005*Math.sin(4*t+0.8));
        }
        return y;
    }

    function ground(u,z) {
        const x = (u-0.5)*4.65;
        const y = earth(x,z);
        let ao = 1-0.51*ramp(width(z)-0.38,width(z),Math.abs(x));
        const dx = x-0.095, dz = (z-2.56)/0.916;
        const d = Math.hypot(dx,dz)-boulderRadius(Math.atan2(dz,dx));
        ao *= 0.60+0.40*ramp(-0.022,0.091,d);
        const hollows = rough(x*4.1+0.3,z*3.7);
        return [x,y,z,ao,0.98+0.11*hollows+0.055*rough(x*9,z*9)];
    }

    face(148,143,-1,0.73,1,1,(u,v) => ground(u,-1.9+v*6.7));
    face(148,151,-1,0.73,1,1,(u,v) => ground(u,4.8+v*9.6));

    function outline(points,count) {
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
                    + 0.002*broken-drop*(h+0.025+0.008*broken);
            return [x,y,z,1-0.43*drop];
        },true);
        face(72,4,1,salt,0.89,1,(u,v,i) => {
            const t = u*Math.PI*2;
            const r = radii[i%72]*(0.976+v*0.17);
            const x = cx+r*Math.cos(t), z = cz+r*Math.sin(t);
            const y = earth(x,z)+(0.009+0.007*rough(x*13,z*12))*(1-v)-0.003*v;
            return [x,y,z,0.61+0.39*v];
        },true);
    }

    // The dish, shoulder and buried flank share a continuous meridian.
    // Only the outside follows the original shape of the fieldstone.
    const profile = [
        [0.000,0.0250],[0.015,0.0251],[0.030,0.0254],[0.045,0.0260],
        [0.060,0.0270],[0.075,0.0284],[0.090,0.0303],[0.105,0.0328],
        [0.120,0.0359],[0.135,0.0395],[0.150,0.0437],[0.165,0.0487],
        [0.178,0.0535],[0.190,0.0585],[0.202,0.0627],[0.213,0.0658],
        [0.224,0.0679],[0.235,0.0691],[0.247,0.0696],[0.259,0.0694],
        [0.272,0.0685],[0.284,0.0667],[0.296,0.0639],[0.307,0.0602],
        [0.317,0.0558],[0.326,0.0505],[0.334,0.0443],[0.341,0.0371],
        [0.347,0.0290],[0.352,0.0197],[0.356,0.0092],[0.359,-0.002],
        [0.360,-0.014],[0.359,-0.029]
    ];

    face(192,profile.length-1,1,5.77,1.04,2,(u,v,i,j) => {
        const t = u*Math.PI*2;
        const [r,h] = profile[j];
        const co = Math.cos(t), si = Math.sin(t);
        const outside = boulderRadius(t);
        const transition = ramp(0.182,0.351,r);
        const radius = r*(1+transition*(outside/0.356-1));
        const inner = 1-transition;
        const x = 0.095+radius*co-0.008*inner-0.045*radius*si*inner;
        const z = 2.56+radius*si*(0.916+0.023*inner)+0.009*inner;
        const shoulder = ramp(0.154,0.26,r);
        const broken = 0.0034*Math.sin(2*t+0.3)+0.0021*Math.cos(3*t-0.9)
                     + 0.0013*Math.sin(5*t+0.72);
        const y = h+shoulder*(broken+0.0028*rough(x*8,z*7)
                + 0.0012*rough(x*17,z*19))+0.0024*r*si;
        const foot = ramp(-0.008,0.045,y);
        return [x,y,z,(0.61+0.39*foot)*(0.93+0.07*shoulder)];
    },true);

    // Small inclusions embedded at different depths. Most of the
    // aggregate is below the surface of the beaten path.
    for (let i=0; i<390; ++i) {
        const z = 1.2+random()*11.9;
        const x = (random()*2-1)*(width(z)-0.12);
        const size = 0.004+0.019*Math.pow(random(),2.7);
        if (Math.hypot(x-0.095,z-2.56)<0.39) continue;
        if (Math.abs(x)<0.38 && random()<0.48) continue;
        let covered = false;
        for (const f of flags) {
            const dx = (x-f[0])/f[2], dz = (z-f[1])/f[3];
            if (dx*dx+dz*dz<0.94) {
                covered = true;
                break;
            }
        }
        if (covered) continue;
        const y = earth(x,z);
        const salt = random()*23;
        const stretch = 0.49+random()*0.63;
        const angle = random()*Math.PI;
        const ca = Math.cos(angle), sa = Math.sin(angle);
        const height = size*(0.28+0.42*random());
        face(7,3,1,salt,0.87+random()*0.26,5,(u,v,i,j) => {
            const t = u*Math.PI*2;
            const r = size*(j===0 ? 0 : j===1 ? 0.61 : j===2 ? 0.94 : 1.04)
                    * (1+0.12*Math.cos(3*t+salt));
            const dx = r*Math.cos(t), dz = r*Math.sin(t)*stretch;
            const h = j===0 ? height : j===1 ? height*0.78 : j===2 ? height*0.19 : -0.005;
            return [x+dx*ca-dz*sa,y+h,z+dx*sa+dz*ca,0.98-0.28*v];
        },true);
    }

    return { data:new Float32Array(vertices),elements:new Uint32Array(indices) };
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
    for (let i=0; i<4; ++i) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,i===3 ? 2 : i===2 ? 4 : 3,gl.FLOAT,false,48,
                               i===3 ? 40 : i*12);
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