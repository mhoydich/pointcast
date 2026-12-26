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
uniform vec2 shore;
uniform mat3 skyTurn;

vec2 projectRay(vec3 d) {
    vec2 p = focal*d.xy/max(0.00001,1.0+d.z);
    float y = max(0.0,-p.y);
    p.y *= 1.0-drop*y/(0.15+y);
    return p;
}

vec3 sight(vec2 st) {
    vec2 p = (st-0.5)*vec2(size.x/size.y,1.0);
    if (p.y<0.0) {
        float y = -p.y;
        float b = 0.15-y;
        float a = 1.0-drop;
        p.y = -(sqrt(max(0.0,b*b+0.6*a*y))-b)/(2.0*a);
    }
    p /= focal;
    float r = dot(p,p);
    return vec3(2.0*p,1.0-r)/(1.0+r);
}

vec3 localRay(vec3 d) {
    float f = tilt.x*d.z-tilt.y*d.y;
    return vec3(bearing.x*d.x+bearing.y*f,
                tilt.x*d.y+tilt.y*d.z,
                bearing.x*f-bearing.y*d.x);
}

vec3 toCamera(vec3 d) {
    float f = dot(d.xz,bearing.yx);
    return vec3(bearing.x*d.x-bearing.y*d.z,
                tilt.x*d.y-tilt.y*f,
                tilt.y*d.y+tilt.x*f);
}

vec2 terraceRay(vec3 d) {
    return vec2(dot(d.xz,vec2(shore.x,-shore.y)),dot(d.xz,shore.yx));
}

float poolEdge(vec2 p) {
    vec2 q = abs(p-vec2(-1.15,36.0))-vec2(14.6,25.8);
    return max(q.x,q.y);
}

float fresnel(float c) {
    float t = sqrt(max(0.0,1.0-(1.0-c*c)/1.777689));
    float a = (c-1.333*t)/max(0.001,c+1.333*t);
    float b = (1.333*c-t)/max(0.001,1.333*c+t);
    return 0.5*(a*a+b*b);
}
`;

const bakeSource = head + GLSL + `
in vec2 uv;
out vec4 ink;

float lattice(vec2 p,float count) {
    vec2 a = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    vec2 x = vec2(1.0,0.0);
    return mix(mix(h21(mod(a,count)),h21(mod(a+x,count)),f.x),
               mix(h21(mod(a+x.yx,count)),h21(mod(a+1.0,count)),f.x),f.y);
}

void main() {
    float a = lattice(uv*8.0,8.0);
    float b = lattice(uv*16.0,16.0);
    float c = lattice(uv*32.0,32.0);
    float d = lattice(uv*64.0,64.0);
    float e = lattice(uv*128.0,128.0);
    float f = lattice(uv*256.0,256.0);
    float g = h21(floor(gl_FragCoord.xy));
    float body = 0.37*a+0.26*b+0.17*c+0.10*d+0.06*e+0.04*f;
    float tooth = 0.15*c+0.23*d+0.27*e+0.23*f+0.12*g;
    float seam = abs(0.48*b+0.29*c+0.15*d+0.08*e-0.5);
    float pore = smoothstep(0.66,0.86,0.37*e+0.41*f+0.22*g);
    ink = vec4(body,tooth,seam*2.0,pore);
}
`;

// Calibrate a small exposure table once, including the toe of the film curve.
const stockSource = head + GLSL + `
in vec2 uv;
out vec4 ink;
void main() {
    float v = (gl_FragCoord.x-0.5)/255.0;
    float lo = -25.0;
    float hi = 6.0;
    for (int j=0;j<17;j++) {
        float middle = (lo+hi)*0.5;
        if (film(vec3(exp2(middle))).g<v) lo=middle;
        else hi=middle;
    }
    float code = min(0.99999,(0.5*(lo+hi)+25.0)/31.0);
    vec2 pair = fract(code*vec2(1.0,255.0));
    pair.x -= pair.y/255.0;
    ink = vec4(pair,0.0,1.0);
}
`;

const light = `
uniform sampler2D stock;
uniform sampler2D matter;
uniform vec3 lunar;
uniform vec3 sunward;
uniform float phase;
uniform float moonlight;
uniform float moonAlt;
uniform float seconds;
uniform float through;

float expose(float v) {
    vec2 code = textureLod(stock,vec2((clamp(v,0.0,254.0)+0.5)/256.0,0.5),0.0).rg;
    return exp2(31.0*dot(code,vec2(1.0,1.0/255.0))-25.0);
}
vec3 printLight(vec3 v) {
    return vec3(expose(v.r),expose(v.g),expose(v.b));
}

const vec3 pole = vec3(-0.8676661,-0.1980764,0.4559840);
const vec3 centre = vec3(-0.0548756,-0.8734371,-0.4838350);
const vec3 along = vec3(0.4941094,-0.4448296,0.7469822);

float galaxy(vec3 eq) {
    float b = dot(eq,pole);
    float l = dot(eq,along);
    float c = dot(eq,centre);
    float core = pow(max(0.0,c),5.0);
    vec2 circle = vec2(l,c);
    vec2 p = circle*0.72+vec2(0.37,0.69);
    vec2 warp = textureLod(matter,p+vec2(b*0.58,b*0.32),0.5).rg-0.5;
    vec2 q = p+vec2(0.62*b,1.88*b)+0.096*warp;
    vec4 a = textureLod(matter,q,0.0);
    vec4 f = textureLod(matter,q*3.73+0.13,0.0);
    vec4 g = textureLod(matter,q*10.21,0.0);
    float width = 0.106+0.085*core+0.043*warp.x;
    float lat = b+0.021*warp.y;
    float belt = exp(-lat*lat/max(0.002,width*width));
    float apron = exp(-b*b/(0.052+0.052*core));
    float knots = 0.49*a.r+0.26*f.r+0.14*f.g+0.11*g.r;
    knots = smoothstep(0.17,0.81,knots);
    float lane = b+0.013+0.087*warp.x+0.026*(f.r-0.5)-0.021*l;
    float split = lane-0.058-0.027*(a.g-0.5);
    float rift = exp(-lane*lane/0.00052)+0.48*exp(-split*split/0.00024);
    float opacity = min(0.89,rift*(0.42+0.57*f.g)*(0.68+0.32*max(0.0,c)));
    float body = 0.24*apron+belt*(0.40+1.31*knots);
    return body*(1.0-opacity)*(0.72+0.23*c+1.18*core);
}

vec2 ridges(vec2 v) {
    vec2 a = v*inversesqrt(max(0.000001,dot(v,v)));
    float broad = textureLod(matter,a*0.47+0.37,1.0).r;
    float medium = textureLod(matter,a*1.47+0.81,0.5).r;
    float fine = textureLod(matter,a*5.37,0.0).r;
    float tooth = textureLod(matter,a*17.2,0.0).g;
    float back = 0.009+0.076*broad*broad+0.024*medium
               + 0.008*fine+0.0028*tooth;
    float front = 0.003+0.040*textureLod(matter,a*0.79+0.16,1.0).r
                + 0.009*textureLod(matter,a*3.1+0.72,0.0).r
                + 0.002*fine;
    return vec2(back,front);
}

vec3 hillLight(float h,vec2 heights,float aa) {
    vec3 farHill = printLight(vec3(13.0,19.0,26.0));
    vec3 nearHill = printLight(vec3(5.0,8.0,15.0));
    float farSide = smoothstep(heights.y-aa,heights.y+aa,h);
    return mix(nearHill,farHill,farSide)*(1.0+0.19*moonlight);
}

vec3 atmosphere(vec3 d,float h) {
    float z = max(0.0,h);
    float middle = exp(-2.44*z);
    float air = exp(-11.4*z);
    float dust = exp(-26.0*z);
    vec3 zenith = printLight(vec3(10.0,16.0,34.0));
    vec3 lower = printLight(vec3(19.0,30.0,48.0));
    vec3 green = printLight(vec3(38.0,55.0,63.0));
    vec3 warm = printLight(vec3(48.0,60.0,65.0));
    vec3 col = mix(zenith,lower,middle);
    col = mix(col,green,air);
    col = mix(col,warm,dust*0.79);

    vec3 eq = transpose(skyTurn)*d;
    float milk = galaxy(eq);
    vec3 river = printLight(vec3(22.0,29.0,42.0))-zenith;
    col += river*milk*(0.90-0.61*air);

    float r2 = dot(d-lunar,d-lunar);
    float scatter = 0.10+0.59/(1.0+6.4*r2)+0.85/(1.0+91.0*r2);
    col += printLight(vec3(31.0,37.0,46.0))*moonlight*scatter;
    return col;
}

// Evaluate the limb in the tangent plane of the Moon.
vec3 moonDisc(vec3 col,vec3 d,float ripple) {
    const float radius = 0.00765;
    if (dot(d,lunar)<0.99965) return col;
    vec3 up = vec3(0.0,tilt.x,tilt.y);
    vec3 vertical = up-lunar*dot(up,lunar);
    vertical *= inversesqrt(max(0.0000001,dot(vertical,vertical)));
    vec3 across = cross(vertical,lunar);
    vec3 delta = d-lunar;
    float low = 1.0-smoothstep(0.0,0.26,moonAlt);
    float x = dot(delta,across)/radius;
    float y = (dot(delta,vertical)+ripple)/radius;
    y /= 1.0-0.095*low;
    vec2 p = vec2(x,y);
    float r = length(p);
    float aa = clamp(1.8/(size.y*focal*radius),0.018,0.36);
    float disc = 1.0-smoothstep(1.0-aa*0.58,1.0+aa*0.58,r);
    float depth = sqrt(max(0.0,1.0-dot(p,p)));
    vec3 normal = across*x+vertical*y;
    float incidence = dot(normal,sunward)*sqrt(max(0.0,4.0*phase*(1.0-phase)))
                    +depth*(2.0*phase-1.0);
    float lit = smoothstep(-aa*0.65,aa*0.65,incidence);
    float maria = textureLod(matter,p*0.105+vec2(0.37,0.56),1.2).r;
    float mineral = 0.92+0.12*smoothstep(0.29,0.66,maria);
    vec3 tint = mix(vec3(1.0,0.952,0.84),vec3(1.0,0.71,0.42),low);
    vec3 face = tint*mineral*(1.48+0.72*depth)*(1.0-0.39*low);
    vec3 dark = printLight(vec3(20.0,24.0,31.0))*(1.0-phase);
    return mix(col,mix(dark,face,lit),disc);
}
`;

const skySource = head + GLSL + optics + light + `
in vec2 uv;
out vec4 ink;
void main() {
    vec3 d = sight(uv);
    float h = dot(d.yz,tilt);
    vec3 col = atmosphere(d,h);
    col = moonDisc(col,d,0.0);
    ink = vec4(dither(film(max(col,vec3(0.0))),gl_FragCoord.xy),1.0);
}
`;

const groundSource = head + GLSL + optics + light + `
in vec2 uv;
out vec4 ink;

vec3 stone(vec2 p,float footprint,float side) {
    float lod = clamp(log2(max(0.001,footprint*118.0)),0.0,8.0);
    vec4 rock = textureLod(matter,p*vec2(0.19,0.26),lod);
    vec4 tooth = textureLod(matter,p*1.34,lod+2.0);
    float bed = textureLod(matter,p*vec2(0.061,0.31),lod).r;
    float vein = 1.0-smoothstep(0.008,0.041,rock.b);
    float albedo = 0.83+0.29*rock.r+0.23*(tooth.g-0.5)
                 +0.15*(bed-0.5)-0.085*vein-0.16*tooth.a;

    float row = floor((p.y-10.2)/2.35);
    vec2 slab = vec2(p.x+0.91*mod(row,2.0)+0.34,p.y-10.2)/vec2(3.87,2.35);
    vec2 edge = (fract(slab+0.5)-0.5)*vec2(3.87,2.35);
    float gap = min(abs(edge.x),abs(edge.y));
    float fw = clamp(footprint,0.001,0.21);
    float joint = (1.0-smoothstep(0.004,0.014+fw,gap))*min(1.0,0.026/fw);
    float lip = (1.0-smoothstep(0.0,0.018+fw,abs(edge.y-0.025)))
              *min(1.0,0.018/fw);
    albedo *= 1.0-0.69*joint+0.14*lip;
    albedo *= 0.927+0.14*h21(floor(slab));
    vec3 base = printLight(vec3(30.0,34.0,40.0));
    vec3 lit = printLight(vec3(44.0,46.0,46.0));
    return (base+moonlight*lit)*albedo*side;
}

vec3 water(vec3 world,vec2 p,float footprint) {
    vec3 mirror = vec3(world.x,-world.y,world.z);
    float slope = textureLod(matter,p*vec2(0.041,0.17)
                            +vec2(0.0,seconds*0.006),1.0).g-0.5;
    float drift = textureLod(matter,p*vec2(0.019,0.071)
                            -vec2(0.0,seconds*0.004),1.0).r-0.5;
    float ripple = slope*0.0019+drift*0.0012;
    mirror.y += ripple;
    mirror *= inversesqrt(max(0.00001,dot(mirror,mirror)));
    vec3 d = toCamera(mirror);
    float h = mirror.y;
    vec3 sky = atmosphere(d,h);
    sky = moonDisc(sky,d,ripple*1.9);
    vec2 hills = ridges(mirror.xz);
    float aa = 0.0013+0.001*abs(slope);
    float skyline = max(hills.x,hills.y);
    sky = mix(hillLight(h,hills,aa),sky,
              smoothstep(skyline-aa,skyline+aa,h));

    float f = fresnel(max(0.0,h));
    vec3 bed = printLight(vec3(14.0,22.0,29.0));
    bed *= 0.90+0.19*textureLod(matter,p*0.13,3.0).r;
    vec3 col = mix(bed,sky,f);
    float distanceToMoon = dot(d-lunar,d-lunar);
    float track = exp(-distanceToMoon*560.0);
    col += printLight(vec3(31.0,32.0,30.0))*moonlight*track
          *(0.40+0.65*slope)*f;
    return col;
}

void main() {
    vec3 world = localRay(sight(uv));
    float h = world.y;
    if (h>0.125 || through>=1.0) discard;
    vec2 hills = ridges(world.xz);
    float aa = 1.65/(size.y*focal);
    float skyline = max(hills.x,hills.y);
    float cover = 1.0-smoothstep(skyline-aa,skyline+aa,h);
    if (cover<0.001) discard;
    vec3 col = hillLight(h,hills,aa);
    vec2 v = terraceRay(world);

    if (h < -0.00001) {
        float distanceToFloor = 1.6/(-h);
        vec2 p = v*distanceToFloor;
        float footprint = min(1.8,distanceToFloor*aa/max(0.035,-h));
        float edge = poolEdge(p);
        float farEdge = max(abs(p.x+1.15)-18.2,p.y-63.0);
        if (farEdge<0.0) {
            col = stone(p,footprint,1.0);
            float worn = textureLod(matter,p*0.43,1.0).r-0.5;
            float coping = 1.0-smoothstep(0.018,0.24,abs(edge+0.031*worn));
            col *= 1.0+0.24*coping;
            if (edge<0.0) {
                vec2 bed = p*(1.665/1.6);
                float wet = 1.0-smoothstep(-footprint,footprint,poolEdge(bed));
                vec3 recess = stone(vec2(p.x,p.y*0.46),footprint,0.42);
                col = mix(recess,water(world,bed,footprint),wet);
            }
        }

        // A low return to the right, its end cut across the bedding.
        vec3 ray = vec3(v.x,h,v.y);
        vec3 inv = mix(vec3(-1.0),vec3(1.0),step(vec3(0.0),ray))
                 / max(abs(ray),vec3(0.000001));
        vec3 a = vec3(5.92,-1.6,5.15)*inv;
        vec3 b = vec3(6.52,-1.13,10.16)*inv;
        vec3 nearBox = min(a,b);
        vec3 farBox = max(a,b);
        float enter = max(nearBox.x,max(nearBox.y,nearBox.z));
        float leave = min(farBox.x,min(farBox.y,farBox.z));
        if (enter>0.0 && enter<leave && enter<distanceToFloor) {
            vec3 pos = ray*enter;
            if (nearBox.y>=max(nearBox.x,nearBox.z)) {
                col = stone(pos.xz,enter*aa,1.34);
            } else {
                vec2 face = nearBox.x>nearBox.z ? pos.zy : pos.xy;
                col = stone(face,enter*aa,nearBox.x>nearBox.z ? 0.47 : 0.67);
                col *= 1.0-0.42*(1.0-smoothstep(0.0,0.014,abs(pos.y+1.24)));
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
uniform float dustPass;

out vec3 peak;
out float sigma;
out float extent;
out float skirt;
out float stretch;
out float wingWidth;

void main() {
    vec3 d = skyTurn*equator;
    vec3 world = localRay(d);
    float h = world.y;
    float m = photometry.x;
    float index = clamp(photometry.y,-0.4,2.0);
    float picked = touch.x;
    float swell = touch.y;
    float pixel = size.y/css.y;
    float id = float(gl_VertexID);
    float low = 1.0-smoothstep(0.0,0.42262,h);
    float wind = 0.52*sin(seconds*15.7+id*18.31)
               + 0.31*sin(seconds*23.1+id*2.73)
               + 0.17*sin(seconds*8.7+id*43.17);
    float scintillation = 1.0+0.082*wind*low*(1.0-reduced);
    float extinction = mix(1.0,0.50+0.50*smoothstep(0.0,0.24,h),
                           smoothstep(-0.10,0.0,h));
    float wash = moonlight/(1.0+36.0*dot(d-lunar,d-lunar));

    vec3 cold = vec3(0.65,0.80,1.0);
    vec3 warm = vec3(1.0,0.665,0.375);
    vec3 tint = mix(cold,vec3(1.0,0.97,0.91),smoothstep(-0.4,0.61,index));
    tint = mix(tint,warm,smoothstep(0.61,1.91,index));
    tint = mix(vec3(0.91,0.94,1.0),tint,0.50+0.50*(1.0-smoothstep(1.5,5.8,m)));
    tint = mix(tint,vec3(1.0,0.902,0.711),picked*0.62);

    // The eye compresses the catalogue's energy before it resolves the core.
    float flux = exp2(-1.32877124*m);
    float response = pow(max(0.0,flux),0.45);
    float brightness = 1.0-exp(-7.0*response);
    brightness *= mix(1.0,0.685,smoothstep(4.0,5.5,m));
    brightness = max(brightness,0.245);
    float width = 2.60-0.365*clamp(m,0.0,2.0)
                -0.285*clamp(m-2.0,0.0,2.0)
                -0.20*clamp(m-4.0,0.0,1.5);
    width += 0.21*max(0.0,-m);
    width *= 1.0+0.29*picked+0.40*swell;
    brightness = mix(brightness,1.0,picked*0.76);
    brightness *= 1.0+0.26*swell;
    brightness *= scintillation*extinction;
    brightness *= 1.0-dim*(1.0-picked)/3.0;
    brightness *= 1.0-wash*smoothstep(0.2,5.7,m)*0.94;
    skirt = 0.15*(1.0-smoothstep(0.0,3.4,m))+0.042*picked;
    wingWidth = (2.10+0.19*max(0.0,-m))*pixel;
    stretch = 1.0;
    bool visible = d.z>-0.85;
    float separation = dot(d-lunar,d-lunar);
    if (separation<0.0000585) visible = false;

    if (dustPass>0.5) {
        width = 0.60+0.30*index;
        brightness = (0.044+0.089*(m-7.0))*extinction;
        brightness *= (1.0-0.85*wash)*(1.0-0.28*dim);
        tint = vec3(0.79,0.87,1.0);
        skirt = 0.0;
    }

    if (reflection>0.5) {
        visible = visible && h>0.01;
        vec2 p = terraceRay(world)*(1.665/max(0.001,h));
        visible = visible && poolEdge(p)<-0.035;
        float ripple = sin(2.7*seconds+p.y*3.7+p.x*0.81)
                     +0.40*sin(4.1*seconds+p.y*7.2);
        float f = fresnel(max(0.001,h));
        brightness *= (0.23+0.57*f)*(1.0-through);
        world.y = -h+0.00054*ripple*(1.0-reduced);
        d = toCamera(world);
        width = 1.16+0.21*max(0.0,2.0-m);
        stretch = 2.12+0.34*ripple*(1.0-reduced);
        skirt = 0.018;
        wingWidth = 1.19*pixel;
    }

    sigma = max(0.28,width*pixel/2.35482);
    extent = ceil(max(3.65*sigma,skirt>0.001 ? 3.4*wingWidth : 0.0)*stretch);
    gl_PointSize = 2.0*extent;
    vec2 ndc = projectRay(d)*vec2(2.0*size.y/size.x,2.0);
    gl_Position = visible ? vec4(ndc,0.0,1.0) : vec4(4.0,4.0,0.0,1.0);
    peak = tint*brightness;
}
`;

const starSource = head + `
in vec3 peak;
in float sigma;
in float extent;
in float skirt;
in float stretch;
in float wingWidth;
out vec4 ink;
void main() {
    vec2 p = (gl_PointCoord-0.5)*2.0*extent;
    p.y /= stretch;
    float r2 = dot(p,p);
    float variance = sigma*sigma+0.08333;
    float core = exp(-0.5*r2/variance);
    float wing = skirt*exp(-0.5*r2/max(0.01,wingWidth*wingWidth));
    float coverage = min(1.0,0.88+0.12*sigma);
    ink = vec4(clamp(peak*(core*coverage+wing),0.0,1.0),0.0);
}
`;

const silkVertex = head + optics + `
layout(location=0) in vec3 firstStar;
layout(location=1) in vec3 lastStar;
layout(location=2) in vec3 segment;
out vec3 stitch;
out float lengthPx;

vec3 arc(vec3 a,vec3 b,float t,float angle) {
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
    float width = 1.65+0.65*css.y/size.y;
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
    float glint = exp(-endDistance*0.21);
    float hair = exp(-1.15*stitch.x*stitch.x)*glint;
    float strength = 0.70-0.13*sin(3.14159265*stitch.y);
    float alpha = (edge*strength+0.15*hair)*smoothstep(0.0,pixel,endDistance);
    ink = vec4(vec3(244.0,231.0,200.0)/255.0,alpha);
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
    float d = (r-8.1*ratio)/max(0.01,ratio);
    float variance = 0.095+0.08333/(ratio*ratio);
    float a = exp(-0.5*d*d/variance);
    ink = vec4(0.957,0.906,0.784,0.60*a);
}
`;

export default function picture(S) {
    const gl = S.gl;
    const sky = program(gl,SCREEN,skySource,'give / atmosphere');
    const land = program(gl,SCREEN,groundSource,'give / limestone and water');
    const stars = program(gl,starVertex,starSource,'give / catalogue');
    const silk = program(gl,silkVertex,silkSource,'give / silk');
    const ring = program(gl,ringVertex,ringSource,'give / focus');
    const bake = program(gl,SCREEN,bakeSource,'give / matter');
    const stockPass = program(gl,SCREEN,stockSource,'give / stock');

    const matter = target(gl,512,512,{
        type:'byte',channels:4,filter:gl.LINEAR,wrap:gl.REPEAT
    });
    const stock = target(gl,256,1,{
        type:'byte',channels:4,filter:gl.LINEAR,wrap:gl.CLAMP_TO_EDGE
    });

    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    matter.bind();
    bake.use();
    quad(gl);
    gl.bindTexture(gl.TEXTURE_2D,matter.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    stock.bind();
    stockPass.use();
    quad(gl);

    const catalogue = new Float32Array(COUNT*5);
    const states = new Float32Array(COUNT*2);
    const joins = new Float32Array(COUNT*9);
    const matrix = new Float32Array(9);
    const dustCount = 8600;
    const dust = new Float32Array(dustCount*5);

    for (let i=0;i<COUNT;i++) {
        const c = Math.cos(dec[i]);
        const k = i*5;
        catalogue[k] = c*Math.cos(ra[i]);
        catalogue[k+1] = c*Math.sin(ra[i]);
        catalogue[k+2] = Math.sin(dec[i]);
        catalogue[k+3] = mag[i];
        catalogue[k+4] = Number.isFinite(bv[i]) ? bv[i] : 0.62;
    }

    // The unresolved population belongs to the celestial sphere too.
    let seed = 7381349;
    function random() {
        seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
        return (seed+0.5)/4294967296;
    }

    for (let i=0;i<dustCount;i++) {
        const longitude = random()*Math.PI*2;
        let latitude;
        if (random()<0.79) {
            const spread = 0.096+0.068*Math.max(0,Math.cos(longitude));
            latitude = Math.sqrt(-2*Math.log(random()))*Math.cos(random()*Math.PI*2)*spread;
        } else {
            latitude = Math.asin(2*random()-1);
        }
        const x = Math.cos(latitude)*Math.cos(longitude);
        const y = Math.cos(latitude)*Math.sin(longitude);
        const z = Math.sin(latitude);
        const k = i*5;
        dust[k] = -0.0548756*x+0.4941094*y-0.8676661*z;
        dust[k+1] = -0.8734371*x-0.4448296*y-0.1980764*z;
        dust[k+2] = -0.4838350*x+0.7469822*y+0.4559840*z;
        dust[k+3] = 7+random();
        dust[k+4] = random();
    }

    function attribute(location,count,stride,offset,divisor) {
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location,count,gl.FLOAT,false,stride,offset);
        gl.vertexAttribDivisor(location,divisor);
    }

    function population(data) {
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
        attribute(0,3,20,0,0);
        attribute(1,2,20,12,0);
        return vao;
    }

    const dustVAO = population(dust);
    gl.disableVertexAttribArray(2);
    gl.vertexAttrib2f(2,0,0);
    const starVAO = population(catalogue);
    const stateBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,stateBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,states.byteLength,gl.DYNAMIC_DRAW);
    attribute(2,2,8,0,0);

    const silkVAO = gl.createVertexArray();
    gl.bindVertexArray(silkVAO);
    const joinBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,joinBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,joins.byteLength,gl.DYNAMIC_DRAW);
    attribute(0,3,36,0,1);
    attribute(1,3,36,12,1);
    attribute(2,3,36,24,1);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER,null);

    let view = S.view;
    let focal = 1.8, drop = 0, zoom = 1;
    let ca = 1, sa = 0, ct = 1, st = 0;
    let shoreX = 1, shoreY = 0;
    let situated = false;
    let mx = 0, my = 1, mz = 0;
    let sx = 1, sy = 0, sz = 0;
    let phase = 0, moonlight = 0, moonAlt = 0;
    let through = 0, lookAz = 0;
    let lastCount = -1, lastTouched = false;
    let lastThread = -1, lastPick = -1;
    let lastOrder = 0;

    function lens() {
        const angle = (view.tall ? 62 : 50)*Math.PI/180;
        const base = 0.5/Math.tan(angle*0.25);
        focal = base*zoom;
        const horizon = view.tall ? 0.352 : 0.313;
        const normal = base*Math.tan(0.21);
        drop = Math.max(0,Math.min(0.62,(1-horizon/normal)*(0.15+normal)/normal));
    }

    function resize(v) {
        view = v;
        lens();
    }

    function orient(s) {
        lookAz = s.look.az;
        zoom = s.zoom;
        lens();
        ca = Math.cos(lookAz);
        sa = Math.sin(lookAz);
        ct = Math.cos(s.look.alt);
        st = Math.sin(s.look.alt);

        if (!situated) {
            const axis = lookAz+(view.tall ? 0.042 : 0.076);
            shoreX = Math.cos(axis);
            shoreY = Math.sin(axis);
            situated = true;
        }

        const c = Math.cos(s.turn), t = Math.sin(s.turn);
        const l = Math.cos(s.lat), v = Math.sin(s.lat);
        for (let j=0;j<3;j++) {
            const east = j===0 ? -t : j===1 ? c : 0;
            const north = j===0 ? -v*c : j===1 ? -v*t : l;
            const up = j===0 ? l*c : j===1 ? l*t : v;
            const forward = sa*east+ca*north;
            matrix[j*3] = ca*east-sa*north;
            matrix[j*3+1] = ct*up-st*forward;
            matrix[j*3+2] = st*up+ct*forward;
        }

        const m = s.moon;
        moonAlt = m.alt;
        const cm = Math.cos(m.alt);
        const forward = cm*Math.cos(m.az-lookAz);
        mx = cm*Math.sin(m.az-lookAz);
        my = ct*Math.sin(m.alt)-st*forward;
        mz = st*Math.sin(m.alt)+ct*forward;
        phase = Math.max(0,Math.min(1,m.lit));
        const rise = Math.max(0,Math.min(1,(m.alt+0.057)/0.10));
        moonlight = Math.pow(phase,1.45)*rise
                  * (0.33+0.67*Math.sqrt(Math.max(0,Math.sin(m.alt))));

        // Project the ecliptic tangent toward conjunction.
        const py = -0.39777716, pz = 0.91748206;
        const ex = matrix[3]*py+matrix[6]*pz;
        const ey = matrix[4]*py+matrix[7]*pz;
        const ez = matrix[5]*py+matrix[8]*pz;
        const dir = m.waxing ? -1 : 1;
        sx = dir*(ey*mz-ez*my);
        sy = dir*(ez*mx-ex*mz);
        sz = dir*(ex*my-ey*mx);
        const inv = 1/Math.max(1e-8,Math.hypot(sx,sy,sz));
        sx *= inv;
        sy *= inv;
        sz *= inv;
    }

    function camera(pass) {
        const u = pass.u;
        if (u.size!=null) gl.uniform2f(u.size,view.pw,view.ph);
        if (u.css!=null) gl.uniform2f(u.css,view.w,view.h);
        if (u.focal!=null) gl.uniform1f(u.focal,focal);
        if (u.drop!=null) gl.uniform1f(u.drop,drop);
        if (u.tilt!=null) gl.uniform2f(u.tilt,ct,st);
        if (u.bearing!=null) gl.uniform2f(u.bearing,ca,sa);
        if (u.shore!=null) gl.uniform2f(u.shore,shoreX,shoreY);
        if (u.skyTurn!=null) gl.uniformMatrix3fv(u.skyTurn,false,matrix);
        if (u.lunar!=null) gl.uniform3f(u.lunar,mx,my,mz);
        if (u.sunward!=null) gl.uniform3f(u.sunward,sx,sy,sz);
        if (u.phase!=null) gl.uniform1f(u.phase,phase);
        if (u.moonAlt!=null) gl.uniform1f(u.moonAlt,moonAlt);
        if (u.moonlight!=null) gl.uniform1f(u.moonlight,moonlight);
        if (u.matter!=null) gl.uniform1i(u.matter,0);
        if (u.stock!=null) gl.uniform1i(u.stock,1);
        if (u.through!=null) gl.uniform1f(u.through,through);
    }

    function at(x,y) {
        let px = (x-view.w*0.5)/view.h;
        let py = 0.5-y/view.h;
        if (py<0) {
            const v = -py;
            const b = 0.15-v;
            const a = 1-drop;
            py = -(Math.sqrt(Math.max(0,b*b+0.6*a*v))-b)/(2*a);
        }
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
            alt:Math.asin(Math.max(-1,Math.min(1,ct*up+st*front)))
        };
    }

    const focus = {x:0,y:0,seen:false};

    function locate(i,out) {
        const k = i*5;
        const a = catalogue[k], b = catalogue[k+1], c = catalogue[k+2];
        const x = matrix[0]*a+matrix[3]*b+matrix[6]*c;
        const y = matrix[1]*a+matrix[4]*b+matrix[7]*c;
        const z = matrix[2]*a+matrix[5]*b+matrix[8]*c;
        const scale = focal/Math.max(0.00001,1+z);
        let py = y*scale;
        const v = Math.max(0,-py);
        py *= 1-drop*v/(0.15+v);
        out.x = view.w*0.5+x*scale*view.h;
        out.y = view.h*(0.5-py);
        out.seen = z>-0.85 && out.x>=0 && out.x<=view.w
                && out.y>=0 && out.y<=view.h
                && (through>0.01 || ct*y+st*z>0.036);
        return out;
    }

    function where(i) {
        return locate(i,{x:0,y:0,seen:false});
    }

    function updateSelection(s) {
        const count = s.picked.length;
        const end = count ? s.picked[count-1] : -1;
        let order = 0;
        for (let j=0;j<count;j++) order = (Math.imul(order,31)+s.picked[j]+1)|0;
        const changed = count!==lastCount || end!==lastPick || order!==lastOrder;

        if (changed || lastTouched || s.lit.length) {
            states.fill(0);
            for (let j=0;j<count;j++) states[2*s.picked[j]] = 1;
            for (let j=0;j<s.lit.length;j++) {
                const event = s.lit[j];
                const age = Math.max(0,event.age);
                const envelope = Math.min(1,age*9)*Math.exp(-age*2.65);
                states[event.i*2+1] = S.calm ? 0 : envelope;
            }
            gl.bindBuffer(gl.ARRAY_BUFFER,stateBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER,0,states);
        }
        lastTouched = s.lit.length>0;

        if (count>1 && (changed || lastThread!==s.thread)) {
            for (let j=1;j<count;j++) {
                const a = s.picked[j-1], b = s.picked[j];
                const offset = (j-1)*9;
                for (let k=0;k<3;k++) {
                    joins[offset+k] = catalogue[a*5+k];
                    joins[offset+3+k] = catalogue[b*5+k];
                }
                joins[offset+6] = 2.17+Math.max(0,3-mag[a])*0.35;
                joins[offset+7] = 2.17+Math.max(0,3-mag[b])*0.35;
                joins[offset+8] = j===count-1 ? s.thread : 1;
            }
            gl.bindBuffer(gl.ARRAY_BUFFER,joinBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER,0,joins,0,(count-1)*9);
        }
        lastThread = s.thread;
        lastCount = count;
        lastPick = end;
        lastOrder = order;
    }

    function drawStars(s,reflected) {
        stars.use();
        camera(stars);
        gl.uniform1f(stars.u.seconds,s.t);
        gl.uniform1f(stars.u.dim,s.dim);
        gl.uniform1f(stars.u.reflection,reflected);
        gl.uniform1f(stars.u.reduced,S.calm ? 1 : 0);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ZERO,gl.ONE);

        if (!reflected) {
            gl.uniform1f(stars.u.dustPass,1);
            gl.bindVertexArray(dustVAO);
            gl.vertexAttrib2f(2,0,0);
            gl.drawArrays(gl.POINTS,0,dustCount);
        }

        gl.uniform1f(stars.u.dustPass,0);
        gl.bindVertexArray(starVAO);
        gl.drawArrays(gl.POINTS,0,reflected ? Math.min(40,COUNT) : COUNT);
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

        if (s.picked.length>1) {
            silk.use();
            camera(silk);
            gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
            gl.bindVertexArray(silkVAO);
            gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,66,s.picked.length-1);
            gl.bindVertexArray(null);
        }

        if (through<1) {
            land.use();
            camera(land);
            gl.uniform1f(land.u.seconds,S.calm ? 0 : s.t);
            gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
            quad(gl);
            drawStars(s,1);
        }

        if (s.ring>=0 && s.ring<COUNT) {
            locate(s.ring,focus);
            if (focus.seen) {
                const ratio = view.ph/view.h;
                ring.use();
                gl.uniform2f(ring.u.size,view.pw,view.ph);
                gl.uniform2f(ring.u.centrePx,focus.x*view.pw/view.w,
                             view.ph-focus.y*ratio);
                gl.uniform1f(ring.u.diameter,Math.ceil(21*ratio));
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
    return {resize,at,where,draw};
}