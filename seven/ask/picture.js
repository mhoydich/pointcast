import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
out vec4 frag;
${GLSL}
`;

const stone = `
const float PI = 3.14159265359;
const float TAU = 6.28318530718;
const float R = .62;
const float C = TAU*R;
const float ABOVE = 1.44;
const float LENGTH = 7.68;
const vec2 SIZE = vec2(1536.,2560.);

vec2 sheet(float a, float z) {
    return vec2(fract(a),clamp((z+ABOVE)/LENGTH,.0003,.9997));
}

// A circular noise domain keeps the seam out of the masonry.
vec3 field(float a, float z) {
    float t = TAU*a;
    return vec3(R*cos(t),R*sin(t),z);
}

float strata(vec3 p) {
    return .53*n3(p)+.27*n3(p*2.13+13.7)
          +.14*n3(p*4.31-8.3)+.06*n3(p*9.07);
}

float course(float a, float k) {
    float t = TAU*a;
    float seed = h11(k+37.);
    float b = .245+.169*k;
    return b+.061*(seed-.5)
        +.014*sin(t*3.+seed*26.)
        +.007*sin(t*7.+k*3.1)
        +.004*sin(t*13.+k*1.7);
}

float splitAt(float j, float count, float seed) {
    return (j+.48*(h21(vec2(mod(j,count),seed))-.5))/count;
}

// The distance to a bed and two independently displaced wedge joints.
// The same wedges continue over the arris of the coping.
vec4 block(float a, float z, vec3 p) {
    float k = floor((z-.245)/.169);
    if(z<course(a,k)) k-=1.;
    if(z>course(a,k+1.)) k+=1.;
    float lo = course(a,k);
    float hi = course(a,k+1.);
    float count = 10.+floor(7.*h11(k+4.7));
    float across = C;
    float bed = min(z-lo,hi-z);
    float v = (z-lo)/max(.045,hi-lo)-.5;

    if(z<course(a,0.)) {
        k=-7.;
        count=13.;
        across=TAU*(R+max(0.,-z));
        bed=min(course(a,0.)-z,z+.346);
        v=clamp(z,-.35,.26);
    }
    if(z<-.346) {
        float row=floor((-z-.346)/.31);
        k=-20.-row;
        count=19.+3.*row;
        across=TAU*(R-z);
        float f=fract((-z-.346)/.31);
        bed=min(f,1.-f)*.31;
        v=f-.5;
    }

    float seed = k+81.14;
    float u = fract(a+h11(seed)*.93);
    float j = floor(u*count);
    if(u<splitAt(j,count,seed)) j-=1.;
    if(u>splitAt(j+1.,count,seed)) j+=1.;
    float left=splitAt(j,count,seed);
    float right=splitAt(j+1.,count,seed);
    float id=h21(vec2(mod(j,count),seed));
    float l=(u-left)*across;
    float r=(right-u)*across;
    float slope = k==-7. ? .014 : .024;
    l+=slope*v*(h21(vec2(mod(j,count),seed+2.))-.5);
    r-=slope*v*(h21(vec2(mod(j+1.,count),seed+2.))-.5);
    float joint=min(l,r);
    float broken=.012*(n3(p*32.+9.)-.5)
                +.005*(n3(p*86.)-.5);
    joint+=broken;
    bed+=.009*(n3(p*23.-4.)-.5)+.003*(n3(p*105.)-.5);
    float d=min(joint,bed);

    // A sliver of flat stone driven into an unusually open bed.
    float pack=0.;
    if(k>=0. && id>.65) {
        float b=z-lo;
        float w=(right-left)*across;
        float e=min(l-.014,r-.021);
        float wedge=.027+.011*sin(l*22.+id*19.)
                    -.018*abs(l/max(w,.02)-.5);
        float chip=min(e,min(b+.004,wedge-b));
        if(chip>-.004 && b<wedge+.004) {
            d=chip+broken*.4;
            pack=1.;
            id=fract(id*17.39);
        }
    }
    return vec4(d,id,pack,k);
}
`;

const relief = head + stone + `
void main() {
    float a=uv.x;
    float z=uv.y*LENGTH-ABOVE;
    vec3 p=field(a,z);
    if(z<0.) p.xy*=1.-z/R;
    vec4 b=block(a,z,p);
    float id=b.y;
    float d=b.x;
    bool coping=b.w==-7.;
    bool top=z<0.;
    float rough=strata(p*13.+id*19.);
    float grit=n3(p*129.+id*5.);
    float mass=n3(p*5.3+id*27.);
    float edge=1.-smoothstep(-.003,.022+.017*id,d);
    float crack=1.-smoothstep(-.003,.005,d);
    float deep=1.-smoothstep(-.006,.001,d);
    float h=.008+.032*id+.012*(mass-.5)
            +.015*(rough-.5)+.004*(grit-.5);
    h+=edge*(.008+.012*mass)+.018*crack+.012*deep;
    h+=b.z*.013;

    if(coping) {
        float wear=1.-smoothstep(.015,.165,abs(z));
        h=.005+.009*id+.005*(mass-.5)
          +mix(.009,.002,wear)*(rough-.5)
          +.0016*(grit-.5)+edge*.009+.019*crack+.008*deep;
        if(top) {
            // A shallow trough along the old bearing surface.
            h+=.005*exp(-pow(abs(z+.085)*12.,2.));
            float rope=abs(sin(TAU*(a-.71)));
            h+=.007*exp(-rope*rope*430.)*wear;
        }
    } else if(top) {
        h=.030+.015*id+.011*(rough-.5)+.006*(mass-.5)
           +.011*edge+.014*crack;
    }

    float cavity=mix(1.,.17,crack)*mix(1.,.32,deep);
    float base=.73+.41*id+.29*(rough-.5)+.15*(grit-.5)
              +.23*(mass-.5);
    frag=vec4(clamp(h/.092,0.,1.),clamp(base*.66,0.,1.),
              cavity,clamp(.5+18.*d,0.,1.));
}
`;

const finish = head + stone + `
uniform sampler2D rock;
uniform sampler2D leaves;

vec4 readRock(vec2 q) {
    return texture(rock,vec2(fract(q.x),clamp(q.y,.0003,.9997)));
}

void main() {
    float z=uv.y*LENGTH-ABOVE;
    float a=uv.x;
    float t=TAU*a;
    vec2 radial=vec2(cos(t),sin(t));
    vec3 p=field(a,z);
    if(z<0.) p.xy*=1.-z/R;
    vec4 m=readRock(uv);
    vec2 px=1./SIZE;
    float ds=.092*(readRock(uv+vec2(px.x,0.)).r
                  -readRock(uv-vec2(px.x,0.)).r);
    float dz=.092*(readRock(uv+vec2(0.,px.y)).r
                  -readRock(uv-vec2(0.,px.y)).r);
    ds/=2.*TAU*(R+max(-z,0.))*px.x;
    dz/=2.*LENGTH*px.y;

    vec2 tangent=vec2(-radial.y,radial.x);
    vec3 normal;
    if(z<0.) {
        normal=normalize(vec3(tangent*ds-radial*dz,1.));
    } else {
        normal=normalize(vec3(-radial+tangent*ds,-dz));
    }
    vec3 sky=normalize(vec3(-.72,.26,1.));
    float face=dot(normal,sky);
    float openSky=clamp(.67+.36*face, .20,1.12);
    float broad=n3(p*6.1+17.);
    float scale=strata(p*31.);
    float fleck=n3(p*213.);
    float iron=smoothstep(.55,.81,n3(p*vec3(13.,13.,2.4)+7.)
                        +.19*(scale-.5));
    float salt=smoothstep(.65,.83,n3(p*vec3(25.,25.,2.7)-13.)
                        +.18*(scale-.5));
    float run=sin(t*4.+.18*sin(z*4.)+.08*sin(t*21.));
    salt*=.15+.85*exp(-run*run*19.);
    vec3 mineral=mix(vec3(.93,.94,1.),vec3(1.11,1.015,.88),broad);
    mineral=mix(mineral,vec3(1.16,.79,.58),iron*.55);
    mineral=mix(mineral,vec3(1.36,1.32,1.20),salt*.76);
    mineral*=m.g/.66;
    mineral*=.92+.16*fleck;

    float mossField=strata(p*8.6+31.)+.18*(scale-.5);
    float seam=1.-smoothstep(.51,.91,m.a);
    float moss=smoothstep(.50,.665,mossField+.13*seam
                   +.065*sin(t*3.1+z*3.));
    moss*=smoothstep(-.055,.18,z)*(1.-smoothstep(.8,2.18,z));
    float liver=smoothstep(.64,.72,n3(p*63.)+.15*scale)
                *smoothstep(.38,.62,mossField);
    moss=max(moss,liver*.76*smoothstep(.03,.21,z)
                  *(1.-smoothstep(.42,1.46,z)));
    vec3 green=mix(vec3(.39,.51,.205),vec3(.69,.78,.35),
                   clamp(scale*1.4-.21,0.,1.));
    mineral=mix(mineral,green,moss*.94);

    // Broad occlusion from projecting stones, then contact in the joints.
    float bank=0.;
    for(int i=1;i<=4;i++) {
        float j=float(i);
        float stepZ=.009*j*j;
        float up=readRock(uv-vec2(.001*j,stepZ/LENGTH)).r*.092;
        bank=max(bank,(m.r*.092-up-.002)/(stepZ+.008));
    }
    float ao=(1.-.48*clamp(bank,0.,1.))*m.b;
    float wet=smoothstep(.48,2.3,z)*(.35+.65*broad);
    float sheen=pow(max(0.,normal.z*.84+face*.31),6.);
    vec3 value=mineral*openSky*ao;
    value*=1.-.33*wet;
    value+=vec3(.55,.63,.72)*wet*sheen*ao;
    if(z<0.) {
        float polish=exp(-abs(z+.078)*10.);
        value=mix(value,value*vec3(1.06,1.01,.94),.66);
        value+=vec3(.19,.20,.22)*polish*pow(max(face,0.),5.)*ao;
        if(z<-.346) value*=.49;
    }

    // Shadow of each frond falls a little down and across the wall.
    vec2 leafUV=vec2(fract(a-.003),(.0+z-.036)/2.2);
    if(z>0. && z<2.2) {
        float shadow=texture(leaves,leafUV).a*.45;
        shadow+=texture(leaves,leafUV+vec2(.0014,.004)).a*.19;
        shadow+=texture(leaves,leafUV-vec2(.0014,.004)).a*.19;
        value*=1.-shadow*.68;
    }

    frag=vec4(sqrt(clamp(value*.48,0.,1.)),m.r);
}
`;

const scene = head + stone + `
uniform sampler2D masonry;
uniform sampler2D leaves;
uniform vec2 bufferSize;
uniform vec2 centre;
uniform vec2 eye;
uniform float focal;
uniform float depth;
uniform float dusk;
uniform float seconds;
uniform float splash;
uniform float power;
uniform float held;
uniform float which;
uniform vec4 falling;
uniform float released;
uniform vec2 rest;
uniform float stillness;

float azimuth(vec2 p) {
    return atan(p.y,p.x)/TAU+.5;
}

float cylinder(vec2 ray, float radius) {
    float rr=max(dot(ray,ray),1.e-10);
    float b=dot(eye,ray);
    return (sqrt(max(0.,b*b+rr*(radius*radius-dot(eye,eye))))-b)/rr;
}

vec2 wallMap(vec2 p, float z) {
    float a=azimuth(p);
    if(z>6.10) {
        float band=floor((z-6.10)/4.72);
        z=1.31+mod(z-6.10,4.72);
        a+=.137*(band+1.);
    }
    return sheet(a,z);
}

vec4 rockAt(vec2 p,float z,float lod) {
    return textureLod(masonry,wallMap(p,z),lod);
}

float clearance(vec2 ray,float travel,float lod) {
    vec2 p=eye+travel*ray;
    float side=length(p)-R;
    float down=travel-.55;
    float z=side>down ? -side : down;
    float h=rockAt(p,z,lod).a*.092;
    // The two worn faces meet on a round, cut-back edge.
    float bevel=max(0.,.033-abs(side-down));
    float d=min(side,down)-bevel*bevel/.132;
    return d-h;
}

vec3 darkStone(float z) {
    return vec3(.00145,.00172,.00238)
          *mix(1.,.44,dusk)*(.79+.21*exp(-max(z,0.)*.13));
}

vec3 wallLight(vec3 material,float z,vec2 radial) {
    float q=max(z,0.)/R;
    // Solid angle of the opening, times grazing incidence.
    float cone=inversesqrt(1.+q*q);
    float direct=cone*cone*cone;
    float bounce=.088*cone*cone;
    float side=dot(radial,vec2(.92,-.39));
    vec3 sky=mix(vec3(1.,.955,.91),vec3(.36,.45,.68),dusk);
    vec3 last=vec3(.10,.037,.021)*(1.-dusk)*max(0.,side);
    vec3 lit=material*(sky+last)*(.125*direct+.091*bounce);
    return lit+darkStone(z)*(.46+.54*material);
}

vec3 skyColour(vec2 p) {
    float pale=clamp(.46-.43*p.x+.19*p.y,0.,1.);
    float band=exp(-pow(abs(p.x+.68+.16*p.y)*3.2,2.));
    vec3 violet=vec3(.278,.254,.504);
    vec3 rose=vec3(.833,.574,.514);
    vec3 early=mix(violet,rose,smoothstep(.06,1.08,pale));
    early+=vec3(.094,.052,.024)*band;
    vec3 late=mix(vec3(.020,.030,.090),vec3(.051,.073,.166),pale);
    return mix(early,late,pow(max(dusk,0.),.79));
}

vec3 water(vec2 p, float pixel) {
    vec2 q=p/R;
    float radius=length(q);
    float time=seconds*stillness;
    float tremble=.0045*sin(7.*q.x+3.*q.y+time*.78)
                 +.0035*sin(11.*q.y-time*.47);
    vec2 mirror=q+vec2(tremble,-tremble*.68);
    float age=clamp(splash,0.,10.);
    float crown=0.;
    float foam=0.;
    if(age<9.) {
        vec2 origin=falling.xy/R;
        vec2 delta=q-origin;
        float r=max(length(delta),.0001);
        vec2 dir=delta/r;
        float amp=(.42+.58*power)*(1.-smoothstep(3.7,9.,age));
        float front=age*1.27;
        float phase=r-front;
        float spread=.113+.082*age;
        float train=exp(-abs(phase)*2.8/max(.15,spread+.25));
        train*=smoothstep(-.04,.06,front-r+.08);
        float ripple=sin(32.*phase+2.2*sin(phase*5.))*train;
        float back=abs(1.-mod(front,2.));
        float wake=exp(-abs(r-(1.-back))*4.1);
        ripple+=.28*sin(r*24.-age*16.)*wake*smoothstep(.55,1.7,age);
        float churn=exp(-r*r*4.2-age*1.22);
        mirror+=dir*amp*(ripple*.76+churn*sin(19.*r-age*24.)*.73);
        mirror+=amp*churn*vec2(sin(q.y*29.+age*17.),
                                cos(q.x*31.-age*21.))*.29;
        float teeth=.018*sin(atan(delta.y,delta.x)*9.+.8);
        crown=exp(-pow(abs(r-.055-.34*age+teeth)*24.,2.))
             *(1.-smoothstep(.12,.54,age))*amp;
        foam=churn*.14*amp;
    }
    vec3 c=skyColour(mirror);
    float rim=smoothstep(.88,1.01,length(mirror));
    c=mix(c,vec3(.009,.011,.018),rim*.89);
    for(int i=0;i<8;i++) {
        float j=float(i);
        vec2 star=(h22(vec2(j+7.2,41.8))-.5)*1.33;
        float show=smoothstep(.18+.098*j,.29+.098*j,dusk);
        float d=length(mirror-star)/max(.009,pixel*.49);
        c+=vec3(.61,.65,.77)*exp(-d*d)*show*.72;
    }
    c+=vec3(1.35,1.26,1.15)*crown+vec3(.43,.47,.55)*foam;
    float lip=smoothstep(.955-pixel*.65,1.+pixel*.25,radius);
    return mix(c,darkStone(depth)*1.1,lip);
}

vec3 pebbleColour(vec3 n,vec3 p,float seed,float turn,float z) {
    float cs=cos(turn),sn=sin(turn);
    vec3 body=vec3(p.x,p.y*cs-p.z*sn,p.z*cs+p.y*sn);
    float grain=n3(body*34.+seed*50.);
    float cloud=strata(body*3.3+seed*33.);
    float vein=body.y+.23*body.x-.17*body.z+.11*(cloud-.5)
               +.022*(grain-.5)+.26*(seed-.5);
    float width=.028+.023*cloud;
    float line=1.-smoothstep(width,width+.024,abs(vein));
    float thread=1.-smoothstep(.005,.018,abs(vein-.094-.021*body.x));
    vec3 basalt=mix(vec3(.050,.051,.049),vec3(.093,.084,.072),seed);
    basalt*=.71+.45*cloud+.13*grain;
    basalt=mix(basalt,vec3(.30,.285,.243),line*.82+thread*.19);
    vec3 light=normalize(vec3(-.63,.51,.78));
    float facing=max(dot(n,light),0.);
    float upper=smoothstep(-.62,.93,n.y*.53+n.z*.77);
    vec3 c=basalt*(.18+.68*facing+.37*upper);
    vec3 halfway=normalize(light+vec3(0.,0.,1.));
    c+=vec3(.048,.051,.060)*pow(max(dot(n,halfway),0.),13.);
    c*=mix(vec3(1.,.97,.94),vec3(.37,.44,.66),dusk);
    float q=max(z,0.)/R;
    return c/(1.+q*q)+darkStone(z)*.38;
}

void main() {
    vec2 pixel=gl_FragCoord.xy;
    vec2 ray=(pixel-centre)/focal;
    float wallT=cylinder(ray,R);
    float floorT=.55+depth;
    float footprint=max(.0001,wallT/focal);
    float lod=clamp(log2(max(1.,footprint*390.)),0.,5.8);
    vec3 colour;
    vec2 surface=vec2(0.);
    float travel=floorT;
    float waterPixel=floorT/(focal*R);
    float boundary=(length(eye+ray*floorT)-R)*focal/floorT;

    if(boundary<-.8) {
        colour=water(eye+ray*floorT,waterPixel);
    } else {
        // Step in physical relief, not in image space. At each step both
        // the top plane and the cylinder must have been crossed.
        float first=max(.55,wallT);
        float low=first;
        float high=first;
        bool hit=false;
        for(int i=1;i<=10;i++) {
            float offset=.0093*float(i);
            float t=max(.55+offset,cylinder(ray,R+offset));
            if(!hit) {
                high=t;
                if(clearance(ray,t,lod)>=0.) hit=true;
                else low=t;
            }
        }
        for(int i=0;i<4;i++) {
            float mid=(low+high)*.5;
            if(clearance(ray,mid,lod)<0.) low=mid;
            else high=mid;
        }
        travel=high;
        surface=eye+ray*travel;
        float side=length(surface)-R;
        float down=travel-.55;
        float z=side>down ? -side : down;
        vec2 radial=surface/max(length(surface),.001);
        float slope=max(1.,travel/.62);
        float detailLod=clamp(lod+.55*log2(slope),0.,7.);
        vec4 stoneTex=rockAt(surface,z,detailLod);
        vec3 material=stoneTex.rgb*stoneTex.rgb/.48;
        colour=wallLight(material,down,radial);

        if(side>down || abs(side-down)<.030) {
            vec3 top=material*vec3(.188,.176,.159);
            top*=mix(vec3(1.),vec3(.32,.40,.60),dusk);
            top*=.91+.09*dot(radial,vec2(-.90,.435));
            float roundness=smoothstep(-.023,.023,side-down);
            colour=mix(colour,top,roundness);
        }

        if(down<2.35) {
            // The plants stand forward of the rock, with their own parallax.
            float leafT=cylinder(ray,R-.045);
            float leafZ=leafT-.55;
            if(leafZ>0. && leafZ<2.2 && leafT<travel) {
                vec2 lp=eye+ray*leafT;
                vec2 luv=vec2(fract(azimuth(lp)),leafZ/2.2);
                vec4 leaf=textureLod(leaves,luv,clamp(lod,0.,4.));
                vec3 green=wallLight(leaf.rgb*vec3(.85,1.04,.62),
                                     leafZ,radial)*1.24;
                colour=mix(colour,green,leaf.a);
            }
        }
        if(boundary<.8) {
            vec3 reflection=water(eye+ray*floorT,waterPixel);
            colour=mix(reflection,colour,smoothstep(-.8,.8,boundary));
        }
    }

    float seed=h11(which+91.07);
    float lift=clamp(held,0.,1.);
    vec2 place=mix(rest,vec2(.009,-.003),lift);
    float z=-.012-.294*lift;
    float turn=.19+.52*seed+lift*.33;
    if(released>.5) {
        place=falling.xy;
        z=falling.z;
        turn=falling.w;
    }

    float distanceToEye=max(.045,.55+z);
    vec2 position=centre+focal*(place-eye)/distanceToEye;
    float size=.0225*focal/distanceToEye;
    if(released<.5 && lift<.31) {
        vec2 shade=(surface-rest-vec2(.004,-.003))/.023;
        float contact=exp(-dot(shade,shade)*.91);
        float thrown=exp(-dot(shade-vec2(.29,-.17),
                            shade-vec2(.29,-.17))*.53);
        float shadow=(.55*contact+.22*thrown)*(1.-smoothstep(.0,.31,lift));
        if(travel<.64) colour*=1.-shadow;
    }

    if(z<min(depth,8.) && distanceToEye<travel+.018) {
        vec2 delta=(pixel-position)/max(size,.001);
        float angle=-.48+.83*seed+.29*turn;
        float c=cos(angle),s=sin(angle);
        vec2 p=mat2(c,-s,s,c)*delta;
        float ratio=.73+.13*seed+.065*sin(turn*2.);
        p.y/=ratio;
        p.x*=1.+.105*p.y;
        float rr=dot(p,p);
        float aa=1.23/max(size,1.);
        if(rr<1.+aa) {
            float nz=sqrt(max(0.,1.-rr));
            vec3 n=normalize(vec3(mat2(c,s,-s,c)*vec2(p.x,p.y/ratio),
                                  max(.001,nz*1.24)));
            vec3 pebble=pebbleColour(n,vec3(p,nz),seed,turn,z);
            float coverage=1.-smoothstep(1.-aa,1.+aa,rr);
            coverage*=1.-smoothstep(4.4,7.9,z);
            colour=mix(colour,pebble,coverage);
        }
    }
    frag=vec4(dither(film(max(colour,vec3(0.))),pixel),1.);
}
`;

// A small botanical plate. Each pinna is attached to a bowed rachis.
// Its alpha is also the mask used to print the shadow on the stone.
function makeFerns(gl) {
    const canvas = document.createElement('canvas');
    canvas.width = 1536;
    canvas.height = 896;
    const ctx = canvas.getContext('2d');
    let state = 27619;
    function random() {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    }
    function frond(x, y, angle, length, bend, tone) {
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        const nx = -dy;
        const ny = dx;
        function point(t) {
            const curve = bend * t * t;
            return [x + length * (dx * t + nx * curve),
                    y + length * (dy * t + ny * curve)];
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + dx * length * .5,
                             y + dy * length * .5,
                             ...point(1));
        ctx.strokeStyle = `rgb(${tone + 14},${tone + 29},${tone - 11})`;
        ctx.lineWidth = 1.12;
        ctx.stroke();

        const pairs = Math.floor(length / 4.8);
        for (let i = 2; i < pairs; i++) {
            for (let sign = -1; sign <= 1; sign += 2) {
                const t = (i + (sign > 0 ? .36 : 0)) / pairs;
                const [px, py] = point(t);
                const a = angle + Math.atan(2 * bend * t)
                        + sign * (.94 + .15 * random() - .31 * t);
                const long = length * (.115 + random() * .042)
                           * Math.pow(Math.sin(Math.PI * t), .63);
                const wide = Math.min(2.1, long * .23);
                const vx = Math.cos(a), vy = Math.sin(a);
                const shade = Math.floor(tone + 19 * random() + sign * 6);
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.quadraticCurveTo(px + vx * long * .44 - vy * wide,
                                     py + vy * long * .44 + vx * wide,
                                     px + vx * long, py + vy * long);
                ctx.quadraticCurveTo(px + vx * long * .63 + vy * wide,
                                     py + vy * long * .63 - vx * wide,
                                     px, py);
                ctx.fillStyle = `rgb(${shade},${shade + 31},${shade - 17})`;
                ctx.fill();
            }
        }
    }
    function plant(a, z, scale, direction) {
        const x = a * canvas.width;
        const y = z / 2.2 * canvas.height;
        for (let i = 0; i < 7; i++) {
            const angle = direction + (i - 3) * .39 + random() * .19;
            frond(x + random() * 3, y + random() * 3,
                  angle, scale * (41 + random() * 43),
                  (random() - .5) * .74, Math.floor(74 + random() * 34));
        }
    }
    plant(.874, .44, .91, 1.11);
    plant(.365, .69, 1.13, 1.96);
    plant(.122, 1.08, .73, .94);
    plant(.692, 1.43, .81, 2.35);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA,
                  gl.UNSIGNED_BYTE, canvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER,
                     gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    canvas.width = canvas.height = 1;
    return tex;
}

export default function picture(S) {
    const gl = S.gl;
    const carve = program(gl, SCREEN, relief, 'ask / carving');
    const dress = program(gl, SCREEN, finish, 'ask / mineral and light');
    const pass = program(gl, SCREEN, scene, 'ask / down');
    const u = pass.u;
    const width = 1536;
    const height = 2560;

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0);
    const leaves = makeFerns(gl);
    const raw = target(gl, width, height, {
        type: 'byte', filter: gl.LINEAR, wrap: gl.REPEAT, channels: 4
    });
    raw.bind();
    carve.use();
    quad(gl);

    // Keep the relief in alpha all the way down the mip chain.
    const masonry = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, masonry);
    gl.texStorage2D(gl.TEXTURE_2D, 12, gl.RGBA8, width, height);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER,
                     gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0,
                            gl.TEXTURE_2D, masonry, 0);
    gl.viewport(0, 0, width, height);
    dress.use();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, raw.tex);
    gl.uniform1i(dress.u.rock, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, leaves);
    gl.uniform1i(dress.u.leaves, 1);
    quad(gl);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, masonry);
    gl.generateMipmap(gl.TEXTURE_2D);
    raw.free();
    gl.deleteProgram(carve.p);
    gl.deleteProgram(dress.p);

    let view = S.view;
    let cx = 0, cy = 0, focal = 1;
    let restX = 0, restY = 0;
    let eyeX = 0, eyeY = 0;
    const resting = { x: 0, y: 0, r: 0 };

    function locate() {
        resting.x = (cx + focal * (restX - eyeX) / .538)
                  * view.w / view.pw;
        resting.y = view.h - (cy + focal * (restY - eyeY) / .538)
                  * view.h / view.ph;
        resting.r = .0225 * focal / .538 * view.w / view.pw;
    }

    function resize(next) {
        view = next;
        const w = view.pw, h = view.ph;
        const tall = view.tall;
        cx = w * (tall ? .505 : .62);
        cy = h * (tall ? .56 : .535);
        const radius = tall
            ? Math.min(w * .675, h * .382)
            : Math.min(h * .475, w * .367);
        focal = radius * .55 / .62;

        // Choose a bearing on the coping that remains inside the frame.
        const bearing = tall ? -1.105 : -.819;
        const restingRadius = tall ? .706 : .707;
        restX = Math.cos(bearing) * restingRadius;
        restY = Math.sin(bearing) * restingRadius;
        locate();
    }

    resize(view);

    return {
        resize,
        pebble() {
            return resting;
        },
        draw(s) {
            eyeX = s.lean.x;
            eyeY = s.lean.y;
            locate();
            screen(gl, view);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.BLEND);
            pass.use();
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, masonry);
            gl.uniform1i(u.masonry, 0);
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, leaves);
            gl.uniform1i(u.leaves, 1);
            gl.activeTexture(gl.TEXTURE0);
            gl.uniform2f(u.bufferSize, view.pw, view.ph);
            gl.uniform2f(u.centre, cx, cy);
            gl.uniform2f(u.eye, eyeX, eyeY);
            gl.uniform1f(u.focal, focal);
            gl.uniform1f(u.depth, s.depth);
            gl.uniform1f(u.dusk, s.dusk);
            gl.uniform1f(u.seconds, s.t);
            gl.uniform1f(u.splash, s.splash);
            gl.uniform1f(u.power, s.power);
            gl.uniform1f(u.held, s.held);
            gl.uniform1f(u.which, s.which);
            gl.uniform4f(u.falling, s.stone.x, s.stone.y,
                         s.stone.z, s.stone.turn);
            gl.uniform1f(u.released, s.stone.on ? 1 : 0);
            gl.uniform2f(u.rest, restX, restY);
            gl.uniform1f(u.stillness, S.calm ? 0 : 1);
            quad(gl);
        }
    };
}