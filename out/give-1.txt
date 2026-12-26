import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';
import { COUNT, ra, dec, mag, bv } from './stars.js';

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;

const optics = `
uniform vec2 size;
uniform vec2 css;
uniform float focal;
uniform float drop;
uniform vec2 tilt;
uniform vec2 bearing;
uniform mat3 skyTurn;

// Stereographic coordinates are in units of screen height.
// A little more of the near ground fits below the optical axis.
vec2 projectRay(vec3 d) {
    vec2 p = focal * d.xy / max(0.00001, 1.0 + d.z);
    p.y /= 1.0 + drop * max(0.0, -p.y);
    return p;
}
vec3 cameraRay(vec2 p) {
    p.y /= max(0.05, 1.0 - drop * max(0.0, -p.y));
    p /= focal;
    float r = dot(p,p);
    return vec3(2.0*p, 1.0-r) / (1.0+r);
}
vec3 localRay(vec3 d) {
    float f = tilt.x*d.z - tilt.y*d.y;
    return vec3(bearing.x*d.x + bearing.y*f,
                tilt.x*d.y + tilt.y*d.z,
                bearing.x*f - bearing.y*d.x);
}
vec3 toCamera(vec3 d) {
    float f = dot(d.xz, bearing.yx);
    return vec3(bearing.x*d.x - bearing.y*d.z,
                tilt.x*d.y - tilt.y*f,
                tilt.y*d.y + tilt.x*f);
}
vec3 sight(vec2 st) {
    return cameraRay((st-0.5)*vec2(size.x/size.y,1.0));
}
float elevation(vec3 d) {
    return tilt.x*d.y + tilt.y*d.z;
}
`;

const terrain = `
uniform sampler2D matter;
uniform vec2 shore;

vec2 terraceRay(vec3 d) {
    return vec2(dot(d.xz,vec2(shore.x,-shore.y)),
                dot(d.xz,shore.yx));
}

// The silhouette is a continuous function of compass direction.
float ridge(vec2 v) {
    vec2 a = v * inversesqrt(max(0.000001,dot(v,v)));
    float b = textureLod(matter,a*0.61+0.32,2.0).r;
    float c = textureLod(matter,a*2.27+0.81,1.0).r;
    float e = textureLod(matter,a*8.2,0.0).r;
    return 0.006 + 0.051*b*b + 0.012*c + 0.003*e;
}
float poolEdge(vec2 p) {
    vec2 q = abs(p-vec2(-1.65,25.0))-vec2(10.8,18.8);
    return max(q.x,q.y);
}
`;

const bakeSource = head + GLSL + `
in vec2 uv;
out vec4 ink;

float lattice(vec2 p, float count) {
    vec2 a = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    vec2 x = vec2(1.0,0.0);
    vec2 y = x.yx;
    return mix(mix(h21(mod(a,count)),h21(mod(a+x,count)),f.x),
               mix(h21(mod(a+y,count)),h21(mod(a+1.0,count)),f.x),f.y);
}

void main() {
    vec2 p = uv;
    float a = lattice(p*8.0,8.0);
    float b = lattice(p*16.0,16.0);
    float c = lattice(p*32.0,32.0);
    float d = lattice(p*64.0,64.0);
    float e = lattice(p*128.0,128.0);
    float f = lattice(p*256.0,256.0);
    float g = h21(floor(gl_FragCoord.xy));
    float stone = 0.36*a+0.25*b+0.17*c+0.11*d+0.07*e+0.04*f;
    float tooth = 0.17*c+0.23*d+0.26*e+0.21*f+0.13*g;
    float seam = abs(0.49*b+0.28*c+0.15*d+0.08*e-0.5);
    float pore = smoothstep(0.67,0.88,0.37*e+0.41*f+0.22*g);
    ink = vec4(stone,tooth,seam*2.0,pore);
}
`;

// Find the exposure corresponding to each dark-room print value.
// This keeps the palette independent of the shared film stock.
const stockSource = head + GLSL + `
in vec2 uv;
out vec4 ink;
void main() {
    float value = (gl_FragCoord.x-0.5)/255.0;
    float lo = -24.0;
    float hi = 5.0;
    for (int j=0;j<16;j++) {
        float middle = (lo+hi)*0.5;
        if (film(vec3(exp2(middle))).g < value) lo=middle;
        else hi=middle;
    }
    float code = (0.5*(lo+hi)+24.0)/29.0;
    vec2 pair = fract(code*vec2(1.0,255.0));
    pair.x -= pair.y/255.0;
    ink = vec4(pair,0.0,1.0);
}
`;

const light = `
uniform sampler2D stock;
uniform vec3 lunar;
uniform vec3 sunward;
uniform float phase;
uniform float moonlight;

float expose(float v) {
    vec2 code = texture(stock, vec2((clamp(v,0.0,254.0)+0.5)/256.0,0.5)).rg;
    return exp2(29.0*dot(code,vec2(1.0,1.0/255.0))-24.0);
}
vec3 printLight(vec3 v) {
    return vec3(expose(v.r),expose(v.g),expose(v.b));
}

// Extinction is limited at the horizon by the finite depth of air.
float airMass(float h) {
    return 1.0 / max(0.035,h+0.025/(0.12+max(0.0,h)*3.0));
}
float lunarDistance(vec3 d) {
    vec3 q = d-lunar;
    return dot(q,q);
}
float moonScatter(vec3 d) {
    float r = lunarDistance(d);
    return moonlight*(0.14 + 0.42/(1.0+4.5*r)
                    + 0.54/(1.0+62.0*r));
}
`;

const skySource = head + GLSL + optics + terrain + light + `
in vec2 uv;
out vec4 ink;

const vec3 pole = vec3(-0.8676661,-0.1980764,0.4559840);
const vec3 centre = vec3(-0.0548756,-0.8734371,-0.4838350);
const vec3 along = vec3(0.4941094,-0.4448296,0.7469822);

float cloud(vec3 eq) {
    float b = dot(eq,pole);
    float l = dot(eq,along);
    float c = dot(eq,centre);
    float core = pow(max(0.0,c),6.0);
    float width = 0.095 + 0.085*core;
    float belt = exp(-b*b/(width*width));
    float apron = exp(-b*b/(0.064+0.055*core));

    // Use the longitude circle itself so there is no seam at Sagittarius.
    vec2 p = vec2(l,c)*0.78 + vec2(0.37,0.69);
    vec2 warp = texture(matter,p+vec2(b*0.69,b*0.31)).rg-0.5;
    vec2 q = p + vec2(0.38*b,1.64*b) + 0.055*warp;
    vec4 broad = texture(matter,q);
    vec4 fine = texture(matter,q*4.37);
    float knot = 0.62*broad.r+0.25*fine.r+0.13*fine.g;
    float lane = b + 0.018 + 0.071*warp.x
               + 0.019*(fine.r-0.5) - 0.027*l;
    float rift = exp(-lane*lane/0.00065);
    float obscured = rift*(0.28+0.57*smoothstep(0.29,0.64,broad.g))
                   * smoothstep(-0.75,0.42,c);
    float body = (0.36*apron+0.88*belt)*(0.30+1.45*knot);
    return body*(1.0-obscured)*(0.32+0.32*(0.5+0.5*c)+1.38*core);
}

vec3 night(vec3 d, vec3 eq, float h) {
    float z = max(0.0,h);
    float lower = exp(-3.2*z);
    float air = exp(-13.0*z);
    vec3 top = printLight(vec3(5.0,7.0,15.0));
    vec3 low = printLight(vec3(12.0,20.0,32.0));
    vec3 edge = printLight(vec3(23.0,34.0,43.0));
    vec3 col = mix(mix(top,low,lower),edge,air);
    float veil = 1.0-0.81*air;
    float milk = cloud(eq);
    col += (printLight(vec3(12.0,16.0,23.0))-top)*milk*veil;

    // Unresolved light follows the same stellar population.
    vec2 fine = vec2(dot(eq,along),dot(eq,pole));
    vec2 dust = texture(matter,fine*7.1+eq.xy*2.4).rg;
    col *= 1.0 + (dust.x-0.5)*0.043 + (dust.y-0.5)*0.025*milk;
    col += printLight(vec3(19.0,24.0,30.0))*moonScatter(d);
    return col;
}

vec3 moon(vec3 col, vec3 d, float h) {
    const float radius = 0.00452;
    float r2 = lunarDistance(d);
    float px = 1.9/(size.y*focal);
    float r = sqrt(max(0.0,r2));
    float disc = 1.0-smoothstep(radius-px*0.55,radius+px*0.55,r);
    vec3 tangent = (d-lunar*dot(d,lunar))/radius;
    float depth = sqrt(max(0.0,1.0-dot(tangent,tangent)));
    float incidence = dot(tangent,sunward)*sqrt(max(0.0,4.0*phase*(1.0-phase)))
                    + depth*(2.0*phase-1.0);
    float terminator = smoothstep(-px/radius,px/radius,incidence);
    float attenuation = exp(-0.08*airMass(max(0.0,h)));
    vec3 face = vec3(1.0,0.942,0.82)*attenuation
              * (0.76+0.24*depth)*(1.5+0.8*max(0.0,incidence));
    vec3 earthshine = printLight(vec3(13.0,16.0,20.0))*(1.0-phase);
    return mix(col,mix(earthshine,face,terminator),disc);
}

void main() {
    vec3 d = sight(uv);
    vec3 eq = transpose(skyTurn)*d;
    float h = elevation(d);
    vec3 col = night(d,eq,h);
    col = moon(col,d,h);
    ink = vec4(dither(film(max(col,vec3(0.0))),gl_FragCoord.xy),1.0);
}
`;

const groundSource = head + GLSL + optics + terrain + light + `
in vec2 uv;
out vec4 ink;
uniform float through;
uniform float seconds;

float fresnel(float c) {
    float t = sqrt(max(0.0,1.0-(1.0-c*c)/1.777689));
    float a = (c-1.333*t)/max(0.001,c+1.333*t);
    float b = (1.333*c-t)/max(0.001,1.333*c+t);
    return 0.5*(a*a+b*b);
}

vec3 limestone(vec2 p, float footprint, float side) {
    vec2 uv0 = p*vec2(0.27,0.34);
    float lod = max(0.0,log2(max(0.001,footprint*140.0)));
    vec4 rock = textureLod(matter,uv0,lod);
    vec4 tooth = textureLod(matter,p*1.61,lod+2.2);
    float bed = textureLod(matter,p*vec2(0.066,0.39),lod).r;
    float vein = 1.0-smoothstep(0.007,0.034,rock.b);
    float reflectance = 0.79 + 0.27*rock.r+0.16*(tooth.g-0.5)
                      + 0.10*(bed-0.5)-0.055*vein-0.13*tooth.a;

    // Joints are recessed. Their lips catch the sky on one side only.
    float row = floor(p.y/1.12);
    vec2 slab = vec2(p.x+0.77*mod(row,2.0),p.y)/vec2(1.83,1.12);
    vec2 edge = (fract(slab+0.5)-0.5)*vec2(1.83,1.12);
    float gap = min(abs(edge.x),abs(edge.y));
    float fw = clamp(footprint,0.001,0.16);
    float joint = (1.0-smoothstep(0.002,0.006+fw,gap))
                * min(1.0,0.011/fw);
    float lip = (1.0-smoothstep(0.0,0.008+fw,abs(edge.y-0.012)))
              * min(1.0,0.009/fw);
    reflectance *= 1.0-0.62*joint+0.09*lip;
    reflectance *= 0.954+0.087*h21(floor(slab));
    vec3 base = printLight(vec3(14.0,16.0,19.0));
    vec3 lit = printLight(vec3(31.0,33.0,34.0));
    return (base+moonlight*lit)*reflectance*side;
}

vec3 water(vec3 world, vec2 p, float footprint) {
    vec3 mirror = vec3(world.x,-world.y,world.z);
    vec3 d = toCamera(mirror);
    float h = mirror.y;
    float f = fresnel(h);
    float lower = exp(-3.2*h);
    float air = exp(-13.0*h);
    vec3 top = printLight(vec3(5.0,7.0,15.0));
    vec3 low = printLight(vec3(12.0,20.0,32.0));
    vec3 edge = printLight(vec3(23.0,34.0,43.0));
    vec3 sky = mix(mix(top,low,lower),edge,air);
    vec3 eq = transpose(skyTurn)*d;
    float b = dot(eq,vec3(-0.8676661,-0.1980764,0.4559840));
    float c = dot(eq,vec3(-0.0548756,-0.8734371,-0.4838350));
    sky += (printLight(vec3(11.0,15.0,22.0))-top)
         * exp(-b*b/0.025)*(0.38+max(0.0,c));
    sky += printLight(vec3(19.0,24.0,30.0))*moonScatter(d);
    float hill = ridge(mirror.xz);
    sky = mix(printLight(vec3(3.0,4.0,10.0)),sky,
              smoothstep(hill-0.001,hill+0.001,h));
    vec2 flow = vec2(p.x*0.31,p.y*1.42);
    float slope = textureLod(matter,flow*0.13+vec2(0.0,seconds*0.009),1.5).g;
    float dx = dot(d-lunar,vec3(1.0,0.0,0.0));
    float dy = dot(d-lunar,vec3(0.0,1.0,0.0))+(slope-0.5)*0.004;
    float disc = 1.0-smoothstep(0.0031,0.0058,length(vec2(dx,dy)));
    disc *= smoothstep(0.98,0.999,dot(d,lunar));
    sky += vec3(1.0,0.92,0.77)*disc*phase*1.35;
    vec3 floorLight = limestone(p*0.83,footprint,0.29)*vec3(0.68,0.88,0.94);
    return mix(floorLight,sky,f);
}

void main() {
    vec3 world = localRay(sight(uv));
    float h = world.y;
    if (h>0.079 || through>=1.0) discard;
    float hill = ridge(world.xz);
    float aa = 1.7/(size.y*focal);
    float cover = 1.0-smoothstep(hill-aa,hill+aa,h);
    if (cover<0.001) discard;

    vec3 dark = printLight(vec3(3.0,4.0,10.0));
    vec3 col = dark;
    float distant = 0.004+0.41*hill;
    float separation = smoothstep(distant-aa,distant+aa,h);
    col += printLight(vec3(5.0,7.0,9.0))*separation*0.48;

    vec2 v = terraceRay(world);
    if (h < -0.00001) {
        float distanceToFloor = 1.6/(-h);
        vec2 p = v*distanceToFloor;
        float footprint = min(2.0,distanceToFloor*aa/max(0.028,-h));
        float shoreEdge = poolEdge(p);
        float lip = 1.0-smoothstep(0.02,0.28,abs(shoreEdge));
        float farEdge = max(abs(p.x+1.65)-15.2,p.y-46.0);

        if (farEdge<0.0) {
            col = limestone(p,footprint,1.0);
            col *= 1.0+0.14*lip;
            if (shoreEdge<0.0) {
                // The water sits seven centimetres below its coping.
                vec2 bed = p*(1.67/1.6);
                float wet = 1.0-smoothstep(-footprint,footprint,poolEdge(bed));
                vec3 recess = limestone(vec2(p.x,p.y*0.5),footprint,0.39);
                col = mix(recess,water(world,bed,footprint),wet);
            }
        }

        // One short return of the parapet, with a cut end and a broad cap.
        vec3 ray = vec3(v.x,h,v.y);
        vec3 inv = sign(ray+vec3(0.0000001))/max(abs(ray),vec3(0.000001));
        vec3 a = (vec3(9.72,-1.6,3.1))*inv;
        vec3 b = (vec3(10.24,-1.14,18.6))*inv;
        vec3 nearBox = min(a,b);
        vec3 farBox = max(a,b);
        float enter = max(nearBox.x,max(nearBox.y,nearBox.z));
        float leave = min(farBox.x,min(farBox.y,farBox.z));
        if (enter>0.0 && enter<leave && enter<distanceToFloor) {
            vec3 pos = ray*enter;
            if (nearBox.y>=max(nearBox.x,nearBox.z)) {
                col = limestone(pos.xz,enter*aa,1.24);
            } else {
                vec2 face = nearBox.x>nearBox.z ? pos.zy : pos.xy;
                col = limestone(face,enter*aa,nearBox.x>nearBox.z ? 0.45 : 0.64);
                col *= 1.0-0.32*(1.0-smoothstep(0.0,0.012,abs(pos.y+1.23)));
            }
        }
    }
    ink = vec4(dither(film(max(vec3(0.0),col)),gl_FragCoord.xy),
               cover*(1.0-through));
}
`;

const starVertex = head + optics + `
layout(location=0) in vec3 equator;
layout(location=1) in vec2 photometry;
layout(location=2) in vec2 touch;
uniform float seconds;
uniform float dim;
uniform float reflection;
uniform float through;
uniform vec3 lunar;
uniform float moonlight;
uniform float reduced;
uniform vec2 shore;

out vec3 energy;
out float sigma;
out float extent;
out float halo;
out float stretch;

void main() {
    vec3 d = skyTurn*equator;
    vec3 world = localRay(d);
    float h = world.y;
    float m = photometry.x;
    float index = clamp(photometry.y,-0.4,2.0);
    vec3 cold = vec3(0.73,0.85,1.0);
    vec3 warm = vec3(1.0,0.72,0.48);
    vec3 tint = mix(cold,vec3(1.0,0.98,0.94),smoothstep(-0.4,0.65,index));
    tint = mix(tint,warm,smoothstep(0.55,1.95,index));

    float low = 1.0-smoothstep(0.0,0.42262,h);
    float id = float(gl_VertexID);
    float wind = sin(seconds*15.7+id*18.31)*0.52
               + sin(seconds*23.1+id*2.73)*0.31
               + sin(seconds*8.7+id*43.17)*0.17;
    float scintillation = 1.0+0.095*wind*low*(1.0-reduced);
    float extinction = mix(1.0,0.36+0.64*smoothstep(0.0,0.25,h),
                           smoothstep(-0.10,0.0,h));
    float wash = moonlight/(1.0+38.0*dot(d-lunar,d-lunar));
    float brightness = exp2(-1.32877124*m);
    brightness *= scintillation*extinction;
    brightness *= 1.0-dim*(1.0-touch.x)/3.0;
    brightness *= 1.0-wash*smoothstep(0.1,5.7,m)*0.94;

    float swell = touch.y;
    float pixel = size.y/css.y;
    float core = 0.405 + 0.105*smoothstep(4.5,6.5,6.5-m);
    core += 0.10*smoothstep(5.2,7.9,6.5-m);
    core *= 1.0+0.40*swell;
    sigma = max(0.51,core*pixel);
    halo = 1.0-smoothstep(1.45,2.18,m);
    stretch = 1.0;

    bool visible = d.z > -0.85;
    if (reflection>0.5) {
        visible = visible && h>0.01 && m<3.45;
        vec2 ray = vec2(dot(world.xz,vec2(shore.x,-shore.y)),
                        dot(world.xz,shore.yx));
        vec2 p = ray*(1.67/max(0.001,h));
        vec2 edge = abs(p-vec2(-1.65,25.0))-vec2(10.8,18.8);
        visible = visible && max(edge.x,edge.y)<-0.015;
        float c = max(0.001,h);
        float t = sqrt(max(0.0,1.0-(1.0-c*c)/1.777689));
        float a = (c-1.333*t)/(c+1.333*t);
        float b = (1.333*c-t)/(1.333*c+t);
        float f = 0.5*(a*a+b*b);
        brightness *= f*(1.0-through)*(1.0-smoothstep(1.5,3.45,m))*0.72;
        float ripple = sin(2.7*seconds+p.y*3.7+p.x*0.81)
                     + 0.4*sin(4.1*seconds+p.y*7.2);
        world.y = -h+0.00038*ripple*(1.0-reduced);
        d = toCamera(world);
        stretch = 1.52+0.40*ripple*(1.0-reduced);
        halo = 0.0;
    }

    vec2 p = projectRay(d);
    extent = ceil(sigma*(halo>0.001 ? 13.0 : 4.1)*stretch);
    gl_PointSize = 2.0*extent;
    vec2 ndc = p*vec2(2.0*size.y/size.x,2.0);
    gl_Position = visible ? vec4(ndc,0.0,1.0) : vec4(4.0,4.0,0.0,1.0);
    energy = tint*brightness*(1.0+0.74*swell)*1.78
           * (0.405*0.405)/(core*core*stretch);
}
`;

const starSource = head + GLSL + `
in vec3 energy;
in float sigma;
in float extent;
in float halo;
in float stretch;
out vec4 ink;
void main() {
    vec2 p = (gl_PointCoord-0.5)*2.0*extent;
    p.y /= stretch;
    float r2 = dot(p,p);
    float variance = sigma*sigma+0.08333;
    float core = exp(-0.5*r2/variance)*sigma*sigma/variance;
    float wing = 0.0027*halo*exp(-0.5*r2/(sigma*sigma*10.8));
    vec3 light = energy*(core+wing);
    vec3 col = max(vec3(0.0),film(light)-film(vec3(0.0)));
    ink = vec4(col,0.0);
}
`;

const silkVertex = head + optics + `
layout(location=0) in vec3 firstStar;
layout(location=1) in vec3 lastStar;
layout(location=2) in vec3 segment;
out vec3 stitch;
out float lengthPx;

vec3 arc(vec3 a, vec3 b, float t, float angle) {
    if (angle<0.0001) return a;
    vec3 v = a*sin((1.0-t)*angle)+b*sin(t*angle);
    return v*inversesqrt(max(0.000000001,dot(v,v)));
}
void main() {
    vec3 a = skyTurn*firstStar;
    vec3 b = skyTurn*lastStar;
    float angle = acos(clamp(dot(a,b),-0.9999999,1.0));
    float total = max(0.001,angle*focal*css.y*0.5);
    float start = min(0.49,segment.x/total);
    float finish = max(start,1.0-segment.y/total);
    float k = float(gl_VertexID/2)/32.0;
    float side = float(gl_VertexID%2)*2.0-1.0;
    float t = mix(start,finish,k*segment.z);
    vec3 d = arc(a,b,t,angle);
    vec2 p = projectRay(d);
    vec2 before = projectRay(arc(a,b,t-0.0002,angle));
    vec2 after = projectRay(arc(a,b,t+0.0002,angle));
    vec2 tangent = after-before;
    vec2 normal = vec2(-tangent.y,tangent.x)
                * inversesqrt(max(0.0000000001,dot(tangent,tangent)));
    float width = 0.98+0.7*css.y/size.y;
    p += normal*side*width/css.y;
    vec2 ndc = p*vec2(2.0*size.y/size.x,2.0);
    gl_Position = vec4(ndc,0.0,d.z<-0.82 ? -1.0 : 1.0);
    stitch = vec3(side*width,t,k);
    lengthPx = total*(finish-start)*segment.z;
}
`;

const silkSource = head + GLSL + `
in vec3 stitch;
in float lengthPx;
uniform vec2 size;
uniform vec2 css;
out vec4 ink;
void main() {
    float pixel = css.y/size.y;
    float fibre = n2(vec2(stitch.y*lengthPx*0.22,17.2));
    float w = 0.57+0.064*(fibre-0.5);
    float edge = 1.0-smoothstep(w-0.52*pixel,w+0.52*pixel,abs(stitch.x));
    float endDistance = min(stitch.z,1.0-stitch.z)*lengthPx;
    edge *= smoothstep(0.0,pixel,endDistance);
    float strength = 0.70-0.13*sin(3.14159265*stitch.y);
    ink = vec4(vec3(244.0,231.0,200.0)/255.0,edge*strength);
}
`;

const ringVertex = head + `
uniform vec2 centrePx;
uniform vec2 size;
uniform float diameter;
void main() {
    gl_Position = vec4(centrePx/size*2.0-1.0,0.0,1.0);
    gl_PointSize = diameter;
}
`;

const ringSource = head + `
uniform float diameter;
uniform float ratio;
out vec4 ink;
void main() {
    float r = length(gl_PointCoord-0.5)*diameter;
    float d = abs(r-8.1*ratio);
    float a = 1.0-smoothstep(0.34*ratio-0.45,0.34*ratio+0.65,d);
    ink = vec4(0.957,0.906,0.784,0.67*a);
}
`;

export default function picture(S) {
    const gl = S.gl;
    const sky = program(gl, SCREEN, skySource, 'give / atmosphere');
    const land = program(gl, SCREEN, groundSource, 'give / terrace');
    const stars = program(gl, starVertex, starSource, 'give / catalogue');
    const silk = program(gl, silkVertex, silkSource, 'give / silk');
    const ring = program(gl, ringVertex, ringSource, 'give / focus');
    const bake = program(gl, SCREEN, bakeSource, 'give / limestone');
    const stockPass = program(gl, SCREEN, stockSource, 'give / stock');

    const matter = target(gl, 512, 512, {
        type: 'byte', channels: 4, filter: gl.LINEAR, wrap: gl.REPEAT
    });
    const stock = target(gl, 256, 1, {
        type: 'byte', channels: 4, filter: gl.LINEAR, wrap: gl.CLAMP_TO_EDGE
    });

    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    matter.bind();
    bake.use();
    quad(gl);
    gl.bindTexture(gl.TEXTURE_2D, matter.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    stock.bind();
    stockPass.use();
    quad(gl);

    const catalogue = new Float32Array(COUNT * 5);
    const states = new Float32Array(COUNT * 2);
    const joins = new Float32Array(COUNT * 9);
    const matrix = new Float32Array(9);

    for (let i = 0; i < COUNT; i++) {
        const c = Math.cos(dec[i]);
        const k = i * 5;
        catalogue[k] = c * Math.cos(ra[i]);
        catalogue[k + 1] = c * Math.sin(ra[i]);
        catalogue[k + 2] = Math.sin(dec[i]);
        catalogue[k + 3] = mag[i];
        catalogue[k + 4] = Number.isFinite(bv[i]) ? bv[i] : 0.62;
    }

    function attribute(location, count, stride, offset, divisor) {
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, count, gl.FLOAT, false, stride, offset);
        gl.vertexAttribDivisor(location, divisor);
    }

    const starVAO = gl.createVertexArray();
    gl.bindVertexArray(starVAO);
    const catalogueBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, catalogueBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, catalogue, gl.STATIC_DRAW);
    attribute(0, 3, 20, 0, 0);
    attribute(1, 2, 20, 12, 0);

    const stateBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, stateBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, states.byteLength, gl.DYNAMIC_DRAW);
    attribute(2, 2, 8, 0, 0);

    const silkVAO = gl.createVertexArray();
    gl.bindVertexArray(silkVAO);
    const joinBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, joinBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, joins.byteLength, gl.DYNAMIC_DRAW);
    attribute(0, 3, 36, 0, 1);
    attribute(1, 3, 36, 12, 1);
    attribute(2, 3, 36, 24, 1);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);

    let view = S.view;
    let focal = 1.8;
    let drop = 0;
    let ca = 1, sa = 0, ct = 1, st = 0;
    let shoreX = 1, shoreY = 0;
    let situated = false;
    let mx = 0, my = 1, mz = 0;
    let sx = 1, sy = 0, sz = 0;
    let phase = 0, moonlight = 0;
    let through = 0;
    let lastCount = -1;
    let lastTouched = false;
    let lastThread = -1;
    let lastPick = -1;
    let zoom = 1;
    let lookAlt = 0.42;
    let lookAz = 0;

    function lens() {
        const angle = (view.tall ? 62 : 50) * Math.PI / 180;
        focal = 0.5 / Math.tan(angle * 0.25) * zoom;
        const horizon = view.tall ? 0.34 : 0.30;
        const normal = 0.5 / Math.tan(angle * 0.25) * Math.tan(0.21);
        drop = Math.max(0, 1 / horizon - 1 / normal) / zoom;
    }

    function resize(v) {
        view = v;
        lens();
    }

    function orient(s) {
        lookAlt = s.look.alt;
        lookAz = s.look.az;
        zoom = s.zoom;
        lens();
        ca = Math.cos(lookAz);
        sa = Math.sin(lookAz);
        ct = Math.cos(lookAlt);
        st = Math.sin(lookAlt);

        if (!situated) {
            shoreX = Math.cos(lookAz + (view.tall ? 0.065 : 0.115));
            shoreY = Math.sin(lookAz + (view.tall ? 0.065 : 0.115));
            situated = true;
        }

        const c = Math.cos(s.turn), t = Math.sin(s.turn);
        const l = Math.cos(s.lat), v = Math.sin(s.lat);
        for (let j = 0; j < 3; j++) {
            const east = j === 0 ? -t : j === 1 ? c : 0;
            const north = j === 0 ? -v*c : j === 1 ? -v*t : l;
            const up = j === 0 ? l*c : j === 1 ? l*t : v;
            const forward = sa*east + ca*north;
            matrix[j*3] = ca*east - sa*north;
            matrix[j*3+1] = ct*up - st*forward;
            matrix[j*3+2] = st*up + ct*forward;
        }

        const m = s.moon;
        const cm = Math.cos(m.alt);
        const forward = cm * Math.cos(m.az-lookAz);
        mx = cm * Math.sin(m.az-lookAz);
        my = ct*Math.sin(m.alt) - st*forward;
        mz = st*Math.sin(m.alt) + ct*forward;
        phase = Math.max(0, Math.min(1, m.lit));
        moonlight = Math.pow(phase, 1.55)
                  * Math.sqrt(Math.max(0, Math.sin(m.alt)));

        // The Sun lies along the local ecliptic tangent toward conjunction.
        const py = -0.39777716, pz = 0.91748206;
        const ex = matrix[3]*py + matrix[6]*pz;
        const ey = matrix[4]*py + matrix[7]*pz;
        const ez = matrix[5]*py + matrix[8]*pz;
        const dir = m.waxing ? -1 : 1;
        sx = dir*(ey*mz-ez*my);
        sy = dir*(ez*mx-ex*mz);
        sz = dir*(ex*my-ey*mx);
        const inv = 1 / Math.max(1e-8, Math.hypot(sx,sy,sz));
        sx *= inv;
        sy *= inv;
        sz *= inv;
    }

    function camera(pass) {
        const u = pass.u;
        if (u.size != null) gl.uniform2f(u.size, view.pw, view.ph);
        if (u.css != null) gl.uniform2f(u.css, view.w, view.h);
        if (u.focal != null) gl.uniform1f(u.focal, focal);
        if (u.drop != null) gl.uniform1f(u.drop, drop);
        if (u.tilt != null) gl.uniform2f(u.tilt, ct, st);
        if (u.bearing != null) gl.uniform2f(u.bearing, ca, sa);
        if (u.shore != null) gl.uniform2f(u.shore, shoreX, shoreY);
        if (u.skyTurn != null) gl.uniformMatrix3fv(u.skyTurn, false, matrix);
        if (u.lunar != null) gl.uniform3f(u.lunar, mx,my,mz);
        if (u.sunward != null) gl.uniform3f(u.sunward, sx,sy,sz);
        if (u.phase != null) gl.uniform1f(u.phase, phase);
        if (u.moonlight != null) gl.uniform1f(u.moonlight, moonlight);
        if (u.matter != null) gl.uniform1i(u.matter, 0);
        if (u.stock != null) gl.uniform1i(u.stock, 1);
        if (u.through != null) gl.uniform1f(u.through, through);
    }

    function at(x,y) {
        let px = (x-view.w*0.5)/view.h;
        let py = 0.5-y/view.h;
        py /= Math.max(0.05,1-drop*Math.max(0,-py));
        px /= focal;
        py /= focal;
        const r = px*px+py*py;
        const k = 1/(1+r);
        const right = 2*px*k;
        const up = 2*py*k;
        const front = (1-r)*k;
        const forward = ct*front-st*up;
        let az = lookAz+Math.atan2(right,forward);
        az = ((az%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
        return {
            az,
            alt: Math.asin(Math.max(-1,Math.min(1,ct*up+st*front)))
        };
    }

    const focus = { x: 0, y: 0, seen: false };

    function locate(i,out) {
        const k = i*5;
        const a = catalogue[k], b = catalogue[k+1], c = catalogue[k+2];
        const x = matrix[0]*a+matrix[3]*b+matrix[6]*c;
        const y = matrix[1]*a+matrix[4]*b+matrix[7]*c;
        const z = matrix[2]*a+matrix[5]*b+matrix[8]*c;
        const scale = focal/Math.max(0.00001,1+z);
        const py = y*scale;
        out.x = view.w*0.5+x*scale*view.h;
        out.y = view.h*(0.5-py/(1+drop*Math.max(0,-py)));
        out.seen = z > -0.85 && out.x >= 0 && out.x <= view.w
                && out.y >= 0 && out.y <= view.h
                && (through > 0.01 || ct*y+st*z > 0.021);
        return out;
    }

    function where(i) {
        return locate(i,{ x: 0, y: 0, seen: false });
    }

    function updateSelection(s) {
        const count = s.picked.length;
        const end = count ? s.picked[count-1] : -1;
        let changed = count !== lastCount || end !== lastPick;
        if (!changed) {
            for (let j = 0; j < count; j++) {
                if (!states[s.picked[j]*2]) {
                    changed = true;
                    break;
                }
            }
        }

        if (changed || lastTouched || s.lit.length) {
            states.fill(0);
            for (let j = 0; j < count; j++) states[2*s.picked[j]] = 1;
            for (let j = 0; j < s.lit.length; j++) {
                const event = s.lit[j];
                const age = Math.max(0,event.age);
                const envelope = Math.min(1,age*9)*Math.exp(-age*2.65);
                states[event.i*2+1] = S.calm ? 0 : envelope;
            }
            gl.bindBuffer(gl.ARRAY_BUFFER,stateBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER,0,states);
        }
        lastTouched = s.lit.length > 0;

        if (count > 1 && (changed || lastThread !== s.thread)) {
            for (let j = 1; j < count; j++) {
                const a = s.picked[j-1], b = s.picked[j];
                const offset = (j-1)*9;
                for (let k = 0; k < 3; k++) {
                    joins[offset+k] = catalogue[a*5+k];
                    joins[offset+3+k] = catalogue[b*5+k];
                }
                joins[offset+6] = 2.45+Math.max(0,3-mag[a])*0.34;
                joins[offset+7] = 2.45+Math.max(0,3-mag[b])*0.34;
                joins[offset+8] = j === count-1 ? s.thread : 1;
            }
            gl.bindBuffer(gl.ARRAY_BUFFER,joinBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER,0,joins,0,(count-1)*9);
        }
        lastThread = s.thread;
        lastCount = count;
        lastPick = end;
    }

    function drawStars(s, reflected) {
        stars.use();
        camera(stars);
        gl.uniform1f(stars.u.seconds,s.t);
        gl.uniform1f(stars.u.dim,s.dim);
        gl.uniform1f(stars.u.reflection,reflected);
        gl.uniform1f(stars.u.reduced,S.calm ? 1 : 0);
        gl.bindVertexArray(starVAO);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ZERO,gl.ONE);
        gl.drawArrays(gl.POINTS,0,COUNT);
        gl.bindVertexArray(null);
    }

    function draw(s) {
        orient(s);
        through = s.through;
        updateSelection(s);
        screen(gl,view);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D,stock.tex);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D,matter.tex);

        sky.use();
        camera(sky);
        quad(gl);

        drawStars(s,0);

        if (s.picked.length > 1) {
            silk.use();
            camera(silk);
            gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
            gl.bindVertexArray(silkVAO);
            gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,66,s.picked.length-1);
            gl.bindVertexArray(null);
        }

        if (through < 1) {
            land.use();
            camera(land);
            gl.uniform1f(land.u.seconds,S.calm ? 0 : s.t);
            gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
            quad(gl);
            drawStars(s,1);
        }

        if (s.ring >= 0 && s.ring < COUNT) {
            locate(s.ring,focus);
            if (focus.seen) {
                const ratio = view.ph/view.h;
                ring.use();
                gl.uniform2f(ring.u.size,view.pw,view.ph);
                gl.uniform2f(ring.u.centrePx,focus.x*view.pw/view.w,
                             view.ph-focus.y*ratio);
                gl.uniform1f(ring.u.diameter,Math.ceil(20*ratio));
                gl.uniform1f(ring.u.ratio,ratio);
                gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
                gl.bindVertexArray(null);
                gl.drawArrays(gl.POINTS,0,1);
            }
        }

        gl.disable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER,null);
    }

    resize(view);
    return { resize, at, where, draw };
}