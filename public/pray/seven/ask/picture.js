import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
out vec4 frag;
${GLSL}
`;

const shared = `
const float TAU=6.28318530718;
const float EYE=1.45;
const float R=.62;

uniform vec2 centre;
uniform vec2 eye;
uniform float lens;
uniform float dusk;

vec3 darkness(float z) {
    return mix(vec3(.00129,.00154,.00242),
               vec3(.00061,.00079,.00149),dusk)
           *(.82+.18*exp(-.10*max(0.,z)));
}

vec3 illumination(vec3 material,float z,float upper,vec2 radial) {
    float q=max(z,0.)/R;
    float aperture=inversesqrt(1.+q*q);
    float solidAngle=aperture*aperture;
    float west=.5+.5*dot(radial,vec2(.949,-.315));
    float warmth=mix(west,1.-west,upper*.78);
    vec3 cool=vec3(.765,.813,1.075);
    vec3 rose=vec3(1.115,.916,.858);
    vec3 evening=mix(cool,rose,warmth);
    evening=mix(evening,vec3(.35,.435,.733),dusk);
    vec3 reflected=mix(vec3(.82,.685,.61),vec3(.32,.39,.61),dusk);
    float gain=1.+min(26.,.96*q+.235*q*q);
    vec3 light=evening*(.123+.021*upper)*solidAngle*aperture
              +reflected*.021*solidAngle;
    light*=gain*(1.-.48*smoothstep(6.,16.,z));
    return material*light+darkness(z)*(.46+.54*material);
}

// Store a square root in the scene buffer to retain the dark courses.
vec4 encodeLight(vec3 c) {
    return vec4(sqrt(clamp(c*.5,0.,1.)),1.);
}
`;

const mineralSource = header + `
void main() {
    // One metre of limestone, sampled in the local axes of each stone.
    vec2 p=uv;
    float cloud=n2(p*5.3+37.);
    float fault=n2(p*13.7+11.);
    float sand=n2(p*41.6-7.);
    float dust=n2(p*139.+17.);
    float tooth=n2(p*327.);
    float field=.42*cloud+.29*fault+.17*sand+.08*dust+.04*tooth;
    float pits=smoothstep(.76,.89,dust+.13*(sand-.5));
    float chip=smoothstep(.71,.86,sand+.09*(dust-.5));
    float crust=.55*n2(p*21.+43.)+.26*n2(p*46.)
               +.13*n2(p*97.)+.06*tooth;
    float ring=1.-smoothstep(.009,.041,abs(crust-.606));
    float lichen=smoothstep(.48,.66,fault)*(.63*ring
                 +.37*smoothstep(.59,.715,crust));
    float tone=.48+.52*(field-.5)+.13*(dust-.5)+.085*(tooth-.5);
    tone-=.115*pits+.052*chip;
    float relief=.52+.19*(sand-.5)+.15*(dust-.5)+.09*(tooth-.5)
                  -.21*pits-.13*chip;
    frag=vec4(clamp(tone,0.,1.),lichen,cloud,clamp(relief,0.,1.));
}
`;

const buildingVertex = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 local;
layout(location=3) in vec4 character;
uniform vec2 centre;
uniform vec2 eye;
uniform vec2 viewportSize;
uniform float lens;
out vec3 world;
out vec3 normalW;
out vec3 stoneP;
out vec4 traits;
void main() {
    float w=1.45+position.z;
    vec2 screenXY=centre*w+(position.xy-eye)*lens;
    gl_Position=vec4(screenXY*2./viewportSize-vec2(w),w-2.,w);
    world=position;
    normalW=normal;
    stoneP=local;
    traits=character;
}
`;

const buildingSource = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec3 world;
in vec3 normalW;
in vec3 stoneP;
in vec4 traits;
out vec4 frag;
${GLSL}
${shared}
uniform sampler2D mineral;
uniform vec2 rest;
uniform float held;
uniform float released;

void main() {
    float z=world.z;
    float id=traits.x;
    float rim=traits.y;
    float moss=traits.z;
    float openness=traits.w;
    vec2 radial=world.xy/max(.001,length(world.xy));
    vec2 tangent=vec2(-radial.y,radial.x);
    vec3 n=normalW*inversesqrt(max(.00001,dot(normalW,normalW)));
    vec3 localN=vec3(dot(n.xy,tangent),-n.z,dot(n.xy,radial));
    vec3 weights=localN*localN;
    weights*=weights;
    weights/=max(.00001,weights.x+weights.y+weights.z);

    vec3 p=stoneP+vec3(id*13.7,id*6.31,id*19.9);
    vec4 a=texture(mineral,p.yz);
    vec4 b=texture(mineral,p.xz);
    vec4 c=texture(mineral,p.xy);
    vec4 texel=a*weights.x+b*weights.y+c*weights.z;
    float wear=clamp(rim*exp(-stoneP.z*stoneP.z*76.),0.,1.);
    float detail=mix(1.,.48,wear);

    // Small slopes belong to the stone, independently of its orientation.
    float h=texel.a;
    vec3 dpdx=dFdx(world);
    vec3 dpdy=dFdy(world);
    vec3 nDown=vec3(n.xy,-n.z);
    vec3 r1=cross(dpdy,nDown);
    vec3 r2=cross(nDown,dpdx);
    float determinant=dot(dpdx,r1);
    vec3 grad=(r1*dFdx(h)+r2*dFdy(h))
              *sign(determinant)/max(abs(determinant),1.e-9);
    float strength=.0026*detail*(1.-smoothstep(2.,6.,z));
    vec3 perturbed=nDown-grad*strength;
    perturbed*=inversesqrt(max(.00001,dot(perturbed,perturbed)));
    n=vec3(perturbed.xy,-perturbed.z);

    float up=max(0.,n.z);
    float direct=max(0.,dot(n,vec3(-.738,.235,.633)));
    float sky=.56+.35*n.z+.30*direct;
    float surface=clamp(sky,.115,1.22);
    float tone=.79+.39*id;
    tone*=1.+(texel.r-.48)*1.68*detail;
    vec3 rock=mix(vec3(.855,.88,.956),vec3(1.08,.994,.89),texel.b);
    rock*=tone;

    float angle=atan(radial.y,radial.x);
    float stain=n2(vec2(angle*9.+3.,z*1.92));
    float iron=smoothstep(.60,.82,stain+.16*(texel.r-.5));
    float lime=abs(sin(angle*4.+.12*sin(z*3.4)+.06*sin(angle*23.)));
    float calcite=exp(-lime*lime*32.)*smoothstep(.44,.73,texel.b);
    rock=mix(rock,rock*vec3(1.13,.81,.63),iron*.43*(1.-rim*.55));
    rock=mix(rock,vec3(1.24,1.21,1.13),calcite*.48);
    rock=mix(rock,vec3(1.19,1.22,1.10),texel.g*(.12+.54*rim));
    rock=mix(rock,vec3(.96,.979,1.015),rim*.11);

    float wet=smoothstep(.46,2.15,z)*(.37+.63*texel.b);
    float shine=pow(max(0.,up*.77+direct*.34),7.);
    float ao=openness*(.72+.28*up);
    vec3 value=rock*surface*(1.-.21*wet);
    value+=vec3(.43,.49,.57)*wet*shine;
    value+=vec3(.35,.37,.42)*up*up*(1.-rim);
    value+=vec3(.13,.14,.16)*wear*pow(direct,5.);
    value*=ao;

    if(moss>.5) {
        float tuft=texel.r*.72+texel.b*.28;
        vec3 plant=mix(vec3(.158,.184,.085),vec3(.409,.449,.232),tuft);
        float crown=.39+.68*up+.14*direct;
        value=plant*crown*(.79+.38*texel.a)*openness;
    }

    vec3 colour=illumination(value,z,rim*up,radial);
    if(z>.41 && moss<.5) {
        float bend=.009*sin(z*2.1)+.004*sin(z*7.3);
        float channel=abs(sin(angle-1.16+bend));
        float second=abs(sin(angle+1.93-.73*bend));
        float width=max(.0035,(EYE+z)/(lens*R)*.47);
        float thread=exp(-channel*channel/(width*width))
                    +.46*exp(-second*second/(width*width*1.7));
        float broken=n2(vec2(angle*13.2,z*4.4));
        float glint=thread*smoothstep(.42,1.63,z)
                   *smoothstep(.39,.75,broken+.17*value.b)
                   /(1.+.043*z*z);
        colour+=vec3(.023,.028,.037)*glint*(1.-.56*dusk);
    }

    if(rim>.5 && released<.5 && held<.22) {
        vec2 shade=(world.xy-rest)/.0271;
        float contact=exp(-dot(shade,shade)*1.45);
        vec2 offset=shade-vec2(.19,-.12);
        float penumbra=exp(-dot(offset,offset)*.67);
        colour*=1.-(.58*contact+.24*penumbra)
                    *(1.-smoothstep(.0,.22,held));
    }
    frag=encodeLight(colour);
}
`;

const backSource = header + shared + `
uniform float depth;
uniform float seconds;
uniform float splash;
uniform float power;
uniform float motion;
uniform vec4 falling;

float cylinder(vec2 ray,float radius) {
    float rr=max(dot(ray,ray),1.e-12);
    float b=dot(ray,eye);
    return (sqrt(max(0.,b*b+rr*(radius*radius-dot(eye,eye))))-b)/rr;
}

vec3 earth(vec2 p) {
    float broad=n2(p*6.8+9.);
    float fine=n2(p*26.4-17.);
    // Two fixed directions keep each short blade straight.
    vec2 q=mat2(.932,.362,-.362,.932)*p;
    vec2 r=mat2(.843,-.538,.538,.843)*p;
    float blade=smoothstep(.51,.84,n2(q*vec2(183.,31.)+27.));
    float straw=smoothstep(.61,.88,n2(r*vec2(216.,42.)-4.));
    float light=.78+.25*broad+.12*fine;
    float grass=.41*blade+.24*straw;
    vec3 soil=mix(vec3(.011,.010,.011),vec3(.022,.020,.018),fine);
    vec3 plant=mix(vec3(.019,.023,.014),vec3(.033,.036,.021),broad);
    float shade=.44+.56*smoothstep(.91,1.11,length(p));
    return mix(soil,plant,grass)*light*shade
           *mix(vec3(.94,.94,1.),vec3(.30,.37,.59),dusk);
}

vec3 horizon(vec2 q) {
    float b=clamp(.47-.49*q.x+.17*q.y,0.,1.);
    float west=smoothstep(.49,1.03,b);
    float band=exp(-pow(abs(q.x+.79+.17*q.y)*4.3,2.));
    vec3 grey=vec3(.112,.147,.246);
    vec3 violet=vec3(.215,.174,.336);
    vec3 sky=mix(grey,violet,smoothstep(.01,.76,b));
    sky=mix(sky,vec3(.531,.313,.302),west);
    sky+=vec3(.133,.073,.026)*band;
    float cloudLine=q.y-.16*q.x-.28+.064*n2(q*3.8+7.);
    float cloud=exp(-cloudLine*cloudLine*187.)
               *smoothstep(.16,.76,n2(q*vec2(3.6,10.)+12.));
    sky=mix(sky,vec3(.123,.135,.211),cloud*.46);
    vec3 night=mix(vec3(.012,.021,.064),vec3(.040,.059,.135),b);
    return mix(sky,night,pow(max(0.,dusk),.83));
}

vec3 water(vec2 p,float pixel) {
    vec2 q=p/R;
    float radius=length(q);
    float t=seconds*motion;
    float tremor=.008*sin(5.6*q.x+2.8*q.y+.63*t)
                +.003*sin(10.*q.y-.31*t);
    vec2 skyPoint=q+vec2(tremor,-.61*tremor);
    float crown=0.;
    float crest=0.;
    float trough=0.;
    float age=clamp(splash,0.,10.);

    if(age<9.) {
        vec2 delta=q-falling.xy/R;
        float d=max(.0001,length(delta));
        vec2 dir=delta/d;
        float force=.48+.52*power;
        float healing=1.-smoothstep(3.2,9.,age);
        float travelled=age*1.13;
        float phase=d-travelled;
        float envelope=exp(-abs(phase)*2.35/(.48+.19*age));
        envelope*=smoothstep(-.08,.06,travelled-d+.09);
        float wave=sin(27.*phase+1.3*sin(phase*4.))*envelope;
        float returning=abs(1.-mod(travelled,2.));
        float reflected=exp(-abs(d-(1.-returning))*3.7);
        wave+=.52*sin(23.*d+age*17.3)*reflected*smoothstep(.62,1.54,age);
        wave+=.24*sin(16.*d-age*9.8)*smoothstep(1.1,2.6,age);
        float churn=exp(-d*d*3.6-age*1.16);
        float slope=(wave+.75*churn*sin(20.*d-age*23.))*force*healing;
        skyPoint+=dir*slope*1.22;
        skyPoint+=churn*force*vec2(sin(27.*q.y+age*17.),
                                   cos(24.*q.x-age*19.))*.34;
        float teeth=.018*sin(atan(delta.y,delta.x+.00001)*9.+.7);
        float w=max(.024,pixel*.58);
        crown=exp(-pow(abs(d-.055-.38*age+teeth)/w,2.))
              *(1.-smoothstep(.14,.58,age))*force;
        crest=smoothstep(.08,.67,slope);
        trough=smoothstep(.02,.56,-slope);
    }

    vec3 c=horizon(skyPoint);
    float broken=smoothstep(.94,1.12,length(skyPoint));
    c=mix(c,vec3(.008,.010,.019),broken*.94);
    c*=1.-.79*trough;
    c+=vec3(.49,.445,.43)*crest;
    c+=vec3(1.52,1.37,1.24)*crown;

    for(int i=0;i<8;i++) {
        float j=float(i);
        vec2 point=(h22(vec2(j+21.7,7.9))-.5)*1.26;
        float show=smoothstep(.19+.099*j,.29+.099*j,dusk);
        float width=max(.0085,pixel*.48);
        float d=length(skyPoint-point)/width;
        c+=vec3(.73,.76,.84)*exp(-d*d)*show*.74;
    }

    float theta=atan(q.y,q.x+.000001);
    float lip=.957+.006*sin(theta*5.+.5)+.004*sin(theta*11.);
    lip-=.014*n2(q*28.);
    float aa=max(.0005,pixel*.63);
    float border=smoothstep(lip-aa,lip+aa,radius);
    vec2 grass=mat2(.82,.572,-.572,.82)*q;
    float stalk=abs(grass.x+.057+.13*(grass.y-.87));
    float head=abs(grass.x+.079-.15*(grass.y-.88));
    float tips=(1.-smoothstep(.003,.008+aa,stalk))*smoothstep(.78,.87,grass.y);
    tips+=.78*(1.-smoothstep(.004,.014+aa,head))*smoothstep(.846,.90,grass.y);
    vec3 rim=mix(vec3(.010,.012,.019),vec3(.004,.006,.012),dusk);
    return mix(c,rim,clamp(border+tips,0.,1.));
}

vec3 farWall(vec2 ray,float travel) {
    float z=travel-EYE;
    vec2 p=eye+travel*ray;
    vec2 radial=p/max(.001,length(p));
    float a=atan(radial.y,radial.x)/TAU+.5;
    float t=TAU*a;
    float course=(z-.23+.015*sin(t*5.)+.008*sin(t*13.+z))/.171;
    float k=floor(course);
    float v=fract(course);
    float count=11.+floor(6.*h11(k+4.));
    float u=fract(a*count+h11(k+7.));
    float id=h21(vec2(floor(a*count+h11(k+7.)),k));
    float footprint=travel*travel/max(.001,lens*R*.171);
    float detail=1.-smoothstep(.55,2.9,footprint);
    float bed=smoothstep(.008,.14,min(v,1.-v));
    float joint=smoothstep(.006,.068,min(u,1.-u));
    float ledge=exp(-pow(abs(v-.13)*12.,2.));
    float shade=mix(.56,.26+.52*bed*joint+.27*ledge,detail);
    vec3 material=vec3(.84,.89,.99)*shade*(.79+.35*id);
    vec3 colour=illumination(material,z,0.,radial);
    float bend=.009*sin(z*2.1)+.004*sin(z*7.3);
    float thread=abs(sin(t-1.16+bend));
    float width=max(.0035,travel/(lens*R)*.47);
    float glint=exp(-thread*thread/(width*width))
               *smoothstep(.45,.75,n2(vec2(a*83.,z*4.4)));
    return colour+vec3(.018,.023,.034)*glint/(1.+.043*z*z);
}

void main() {
    vec2 ray=(gl_FragCoord.xy-centre)/lens;
    float bottom=EYE+depth;
    vec2 floorPoint=eye+ray*bottom;
    float boundary=(length(floorPoint)-R)*lens/bottom;
    vec3 colour;

    if(boundary<-.8) {
        colour=water(floorPoint,bottom/(lens*R));
    } else {
        vec2 plan=eye+ray*EYE;
        float travel=cylinder(ray,R+.018);
        if(length(plan)>.82) {
            colour=earth(eye+ray*(EYE+.115));
        } else if(travel<EYE+7.04) {
            // Light surviving in the open joints behind the foreground mesh.
            float z=max(0.,travel-EYE);
            float fleck=n2(vec2(atan(plan.y,plan.x+.000001)*13.,z*27.));
            colour=darkness(z)*(.73+.35*fleck)
                  +vec3(.006,.0055,.0051)*exp(-z*.85);
        } else {
            colour=farWall(ray,min(travel,bottom));
        }
        if(boundary<.8) {
            vec3 reflection=water(floorPoint,bottom/(lens*R));
            colour=mix(reflection,colour,smoothstep(-.72,.72,boundary));
        }
    }
    frag=encodeLight(colour);
}
`;

const finishSource = header + shared + `
uniform sampler2D scene;
uniform vec2 rest;
uniform float depth;
uniform float which;
uniform float held;
uniform float released;
uniform vec4 falling;
uniform float heldDistance;

float cloudAt(vec3 p) {
    return .55*n3(p)+.27*n3(p*2.07+11.7)
          +.13*n3(p*4.29-8.1)+.05*n3(p*8.73);
}

vec3 pebbleLight(vec3 n,vec3 p,float seed,float turn,float z,float blur) {
    float cs=cos(turn),sn=sin(turn);
    vec3 body=vec3(p.x,p.y*cs-p.z*sn,p.z*cs+p.y*sn);
    float cloud=cloudAt(body*3.1+seed*21.);
    float grit=n3(body*39.+seed*42.);
    float line=body.y+.24*body.x-.24*body.z+.12*(cloud-.5)
              +.015*(grit-.5)+.24*(seed-.5);
    float width=.023+.022*cloud;
    float vein=1.-smoothstep(width,width+.023+blur,abs(line));
    float hair=1.-smoothstep(.004,.014+blur,abs(line-.082-.024*body.x));
    vec3 basalt=mix(vec3(.033,.034,.037),vec3(.072,.058,.049),seed);
    basalt*=.76+.40*cloud+.068*grit;
    basalt=mix(basalt,vec3(.293,.257,.219),.78*vein+.14*hair);
    vec3 light=normalize(vec3(-.64,.58,.74));
    float facing=max(dot(n,light),0.);
    float openSky=smoothstep(-.51,.82,n.y*.67+n.z*.67);
    vec3 c=basalt*(.15+.59*facing+.45*openSky);
    vec3 halfway=normalize(light+vec3(0.,0.,1.));
    float satin=pow(max(0.,dot(n,halfway)),10.);
    c+=vec3(.050,.048,.058)*satin;
    c+=vec3(.012,.010,.014)*pow(max(0.,1.-n.z),3.)*openSky;
    c*=mix(vec3(1.,.925,.98),vec3(.37,.44,.70),dusk);
    float q=max(z,0.)/R;
    return c/(1.+q*q)+darkness(z)*.21;
}

void main() {
    vec3 stored=texture(scene,uv).rgb;
    vec3 colour=stored*stored*2.;
    float seed=h11(which+91.07);
    float lift=clamp(held,0.,1.);
    vec2 place=mix(rest,vec2(.004,-.002),lift);
    float z=mix(-.011,heldDistance-EYE,lift);
    float turn=.23+.48*seed+.28*lift;
    if(released>.5) {
        place=falling.xy;
        z=falling.z;
        turn=falling.w;
    }

    float distanceToEye=max(.045,EYE+z);
    vec2 position=centre+lens*(place-eye)/distanceToEye;
    float size=.0271*lens/distanceToEye;
    if(released>.5) {
        size*=mix(1.,.0225/.0271,smoothstep(-1.1,.0,z));
    }

    if(z<=depth+.001) {
        float realSize=max(.001,size);
        float drawSize=max(.66,realSize);
        vec2 delta=(gl_FragCoord.xy-position)/drawSize;
        float angle=-.42+.73*seed+.29*turn;
        float c=cos(angle),s=sin(angle);
        vec2 p=mat2(c,-s,s,c)*delta;
        float ratio=.713+.099*seed+.056*sin(2.*turn);
        p.y/=ratio;
        p.x*=1.+.115*p.y;
        float rr=dot(p,p);
        float softness=lift*lift*(1.-released);
        float aa=(.68+1.34*softness)/drawSize;
        float d=sqrt(max(0.,rr));
        if(d<1.+aa) {
            float nz=sqrt(max(0.,1.-rr));
            vec2 xy=mat2(c,s,-s,c)*vec2(p.x,p.y/ratio);
            vec3 n=normalize(vec3(xy,max(.002,nz*1.29)));
            vec3 pebble=pebbleLight(n,vec3(p,nz),seed,turn,z,
                                    .011*softness+.32/max(drawSize,1.));
            float coverage=1.-smoothstep(1.-aa,1.+aa,d);
            coverage*=min(1.,realSize*realSize/(drawSize*drawSize));
            colour=mix(colour,pebble,coverage);
        }
    }
    frag=vec4(dither(film(max(colour,vec3(0.))),gl_FragCoord.xy),1.);
}
`;

// All courses share their bed boundaries. Each block has its own
// bearing, section, taper, inclination and small errors of dressing.
function makeWall(gl) {
    const vertices = [];
    const indices = [];
    const tau = Math.PI * 2;
    const R = .62;
    let state = 841673;

    function random() {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    }

    const beds = [];
    for (let i = 0; i <= 43; i++) {
        beds.push({
            z: .233 + .171 * i + (random() - .5) * .044,
            phase: random() * tau,
            phase2: random() * tau
        });
    }

    function bed(k, a) {
        const b = beds[k];
        return b.z + .012 * Math.sin(3 * a + b.phase)
                   + .006 * Math.sin(7 * a + b.phase2)
                   + .003 * Math.sin(13 * a + b.phase);
    }

    function vertex(x, y, z, nx, ny, nz, u, v, w, id, rim, moss, ao) {
        vertices.push(x, y, z, nx, ny, nz, u, v, w, id, rim, moss, ao);
    }

    function grid(start, columns, rows) {
        const stride = columns + 1;
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < columns; x++) {
                const i = start + y * stride + x;
                indices.push(i, i + 1, i + stride,
                             i + stride, i + 1, i + stride + 1);
            }
        }
    }

    function cushion(a, radius, z, width, height, thickness, id) {
        const start = vertices.length / 13;
        const phase = random() * tau;
        const columns = 12, rows = 6;
        for (let j = 0; j <= rows; j++) {
            const lat = Math.PI * (j / rows - .5);
            const sl = Math.sin(lat), cl = Math.cos(lat);
            for (let i = 0; i <= columns; i++) {
                const lon = tau * i / columns;
                const x = Math.cos(lon) * cl;
                const y = sl;
                const d = Math.sin(lon) * cl;
                const bump = 1 + .09 * Math.sin(lon * 3 + phase) * cl
                               + .055 * Math.sin(lon * 5 - phase) * cl;
                const angle = a + x * width * bump / R;
                const r = radius + d * thickness * bump;
                const ca = Math.cos(angle), sa = Math.sin(angle);
                const nx = x / width, ny = y / height, nd = d / thickness;
                const inv = 1 / Math.max(.001, Math.hypot(nx, ny, nd));
                vertex(ca * r, sa * r, z + y * height * bump,
                       (ca * nd - sa * nx) * inv,
                       (sa * nd + ca * nx) * inv, -ny * inv,
                       x * width, y * height, d * thickness,
                       id, 0, 1, .69 + .28 * (1 - y) * .5);
            }
        }
        grid(start, columns, rows);
    }

    function block(k, left, right) {
        const rim = k < 0;
        const mid = .5 * (left + right);
        const width = (right - left) * R;
        const top = rim ? -.002 + random() * .010 : bed(k, mid);
        const bottom = bed(k + 1, mid);
        const id = random();
        const proud = rim ? -.007 + random() * .013 : -.014 + random() * .043;
        const thickness = rim ? .289 + random() * .021 : .116 + random() * .071;
        const tilt = (random() - .5) * (rim ? .008 : .018);
        const taper = (random() - .5) * .014;
        const slope = (random() - .5) * (rim ? .009 : .024);
        const bevel = rim ? .038 + random() * .018 : .013 + random() * .014;
        const gap = rim ? .0021 : .0026 + random() * .0026;
        const halfW = width * .5 - gap;
        const halfH = (bottom - top) * .5 - gap;
        const halfD = thickness * .5;
        const phase = random() * tau;
        const radius = Math.min(bevel, halfH * .65, halfW * .56, halfD * .76);
        const coreX = halfW - radius;
        const coreY = halfH - radius;
        const coreZ = halfD - radius;

        // A rounded box is bent through its own arc. The same construction
        // on adjoining faces gives coincident vertices along the bevel.
        function place(x, y, d) {
            const cx = Math.max(-coreX, Math.min(coreX, x));
            const cy = Math.max(-coreY, Math.min(coreY, y));
            const cz = Math.max(-coreZ, Math.min(coreZ, d));
            let sx = x - cx, sy = y - cy, sd = d - cz;
            const inv = 1 / Math.max(.000001, Math.hypot(sx, sy, sd));
            sx *= inv;
            sy *= inv;
            sd *= inv;

            const u = cx + sx * radius;
            const v = cy + sy * radius;
            const w = cz + sd * radius;
            const fu = u / halfW;
            const fv = v / halfH;
            const fd = (w + halfD) / thickness;
            const a = mid + (u + taper * fv * .45) / R;
            const ca = Math.cos(a), sa = Math.sin(a);
            const upper = rim ? top : bed(k, a);
            const lower = bed(k + 1, a);
            const ripple = Math.sin(fu * 3.1 + phase) * Math.sin(fv * 2.7 + phase);
            const chip = .0025 * Math.sin(fu * 6.7 + phase)
                       * Math.sin(fv * 5.1 - phase);
            let r = R + proud + w + halfD + tilt * fu + slope * fv * .46;
            r += (1 - fd) * (ripple * .0036 + chip);
            let z = upper + gap + (lower - upper - 2 * gap) * (fv + 1) * .5;
            z += .0024 * Math.sin(fu * 4.7 + phase) * (rim ? .55 : 1);

            if (rim) {
                const groove = Math.sin(a - 1.91);
                const second = Math.sin(a + .89);
                const worn = .013 * Math.exp(-groove * groove * 340)
                           + .008 * Math.exp(-second * second * 620);
                z += worn * Math.exp(-fd * fd * 4.7) * (1 - fv) * .5;
                z += .004 * Math.exp(-Math.pow((fd - .34) * 4, 2)) * (1 - fv) * .5;
                r += fd * (.006 * Math.sin(a * 13) + .003 * Math.sin(a * 31));
            }

            const nx = ca * sd - sa * sx;
            const ny = sa * sd + ca * sx;
            const contact = Math.max(0, Math.min(1, (fd - .02) * 2.8));
            const underside = Math.max(0, sy);
            const side = Math.abs(sx);
            let ao = 1 - .51 * contact - .33 * underside - .13 * side;
            if (rim) ao = 1 - .27 * underside - .18 * side - .08 * contact;
            vertex(ca * r, sa * r, z, nx, ny, -sy,
                   u, v, w + halfD, id, rim ? 1 : 0, 0, Math.max(.12, ao));
        }

        function axis(extent, core, subdivisions) {
            const arr = [-extent, -(extent + core) * .5];
            for (let i = 0; i <= subdivisions; i++) {
                arr.push(-core + 2 * core * i / subdivisions);
            }
            arr.push((extent + core) * .5, extent);
            return arr;
        }

        const xs = axis(halfW, coreX, rim ? 9 : 3);
        const ys = axis(halfH, coreY, rim ? 3 : 2);
        const ds = axis(halfD, coreZ, rim ? 5 : 1);

        function face(first, second, emit) {
            const start = vertices.length / 13;
            for (let j = 0; j < second.length; j++) {
                for (let i = 0; i < first.length; i++) {
                    emit(first[i], second[j]);
                }
            }
            grid(start, first.length - 1, second.length - 1);
        }

        face(xs, ys, (x, y) => place(x, y, -halfD));
        face(xs, ds, (x, d) => place(x, -halfH, d));
        face(xs, ds, (x, d) => place(x, halfH, d));
        face(ds, ys, (d, y) => place(-halfW, y, d));
        face(ds, ys, (d, y) => place(halfW, y, d));
        if (rim) face(xs, ys, (x, y) => place(x, y, halfD));

        if (!rim && top < 1.94 && random() < .42 * (1 - top * .31)) {
            const bearing = mid + (random() - .5) * width * .57 / R;
            const count = 2 + Math.floor(random() * 3);
            const mossId = random();
            for (let i = 0; i < count; i++) {
                const a = bearing + (i - count * .5) * .032 / R;
                cushion(a, R + proud - .003,
                        bed(k, a) + .014 + random() * .008,
                        .026 + random() * .039,
                        .012 + random() * .016,
                        .012 + random() * .018,
                        mossId + i * .013);
            }
        }
    }

    for (let k = -1; k <= 41; k++) {
        const count = k < 0 ? 10 : 11 + Math.floor(random() * 6);
        const offset = k < 0 ? .012 : random() * tau;
        const ends = [];
        for (let i = 0; i < count; i++) {
            ends.push(offset + tau * (i + (random() - .5) * .44) / count);
        }
        ends.push(ends[0] + tau);
        for (let j = 0; j < count; j++) block(k, ends[j], ends[j + 1]);
    }

    const vao = gl.createVertexArray();
    const vertexBuffer = gl.createBuffer();
    const indexBuffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW);
    for (let i = 0; i < 4; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, i === 3 ? 4 : 3, gl.FLOAT, false, 52, i * 12);
    }
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    return { vao, count: indices.length };
}

export default function picture(S) {
    const gl = S.gl;
    const bake = program(gl, SCREEN, mineralSource, 'ask / limestone');
    const back = program(gl, SCREEN, backSource, 'ask / reflection');
    const building = program(gl, buildingVertex, buildingSource, 'ask / courses');
    const finish = program(gl, SCREEN, finishSource, 'ask / stone');

    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.activeTexture(gl.TEXTURE0);

    const mineral = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, mineral);
    gl.texStorage2D(gl.TEXTURE_2D, 11, gl.RGBA8, 1024, 1024);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0,
                            gl.TEXTURE_2D, mineral, 0);
    gl.viewport(0, 0, 1024, 1024);
    bake.use();
    quad(gl);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.bindTexture(gl.TEXTURE_2D, mineral);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteProgram(bake.p);

    const wall = makeWall(gl);
    let scene = null;
    let view = S.view;
    let cx = 0, cy = 0, focal = 1, lens = 1, zoom = 1;
    let eyeX = 0, eyeY = 0, restX = 0, restY = 0;
    let heldDistance = .28;
    const resting = { x: 0, y: 0, r: 0 };

    function locate() {
        resting.x = (cx + lens * (restX - eyeX) / 1.439)
                  * view.w / view.pw;
        resting.y = view.h - (cy + lens * (restY - eyeY) / 1.439)
                  * view.h / view.ph;
        resting.r = .0271 * lens / 1.439 * view.w / view.pw;
    }

    function resize(next) {
        view = next;
        const w = view.pw, h = view.ph;
        if (!scene || scene.w !== w || scene.h !== h) {
            if (scene) scene.free();
            scene = target(gl, w, h, {
                type: 'byte', filter: gl.LINEAR,
                wrap: gl.CLAMP_TO_EDGE, channels: 4, depth: true
            });
        }
        const tall = view.tall;
        cx = w * (tall ? .505 : .62);
        cy = h * (tall ? .56 : .535);
        focal = .5 * h / Math.tan((tall ? 33 : 23) * Math.PI / 180);
        lens = focal * zoom;
        heldDistance = .0542 * focal * view.w / (150 * w);
        const radius = tall ? .732 : .683;
        const available = Math.max(.055, (w - cx) * 1.439 / focal - .073);
        restX = Math.min(tall ? .302 : .466, available, radius * .95);
        restY = -Math.sqrt(Math.max(0, radius * radius - restX * restX));
        locate();
    }

    function camera(u, s) {
        gl.uniform2f(u.centre, cx, cy);
        gl.uniform2f(u.eye, eyeX, eyeY);
        gl.uniform1f(u.lens, lens);
        gl.uniform1f(u.dusk, s.dusk);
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
            const gaze = Math.max(0, Math.min(1, s.gaze ?? 0));
            zoom = 1 + (view.tall ? 2.05 : 1.4) * gaze * gaze * (3 - 2 * gaze);
            lens = focal * zoom;
            locate();

            scene.bind();
            gl.disable(gl.CULL_FACE);
            gl.disable(gl.BLEND);
            gl.disable(gl.DEPTH_TEST);
            gl.depthMask(true);
            gl.clearDepth(1);
            gl.clear(gl.DEPTH_BUFFER_BIT);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, mineral);

            back.use();
            camera(back.u, s);
            gl.uniform1f(back.u.depth, s.depth);
            gl.uniform1f(back.u.seconds, s.t);
            gl.uniform1f(back.u.splash, s.splash);
            gl.uniform1f(back.u.power, s.power);
            gl.uniform1f(back.u.motion, S.calm ? 0 : 1);
            gl.uniform4f(back.u.falling, s.stone.x, s.stone.y,
                         s.stone.z, s.stone.turn);
            quad(gl);

            gl.enable(gl.DEPTH_TEST);
            gl.depthFunc(gl.LESS);
            building.use();
            camera(building.u, s);
            gl.uniform2f(building.u.viewportSize, view.pw, view.ph);
            gl.uniform2f(building.u.rest, restX, restY);
            gl.uniform1f(building.u.held, s.held);
            gl.uniform1f(building.u.released, s.stone.on ? 1 : 0);
            gl.uniform1i(building.u.mineral, 0);
            gl.bindVertexArray(wall.vao);
            gl.drawElements(gl.TRIANGLES, wall.count, gl.UNSIGNED_INT, 0);
            gl.bindVertexArray(null);
            gl.disable(gl.DEPTH_TEST);

            screen(gl, view);
            finish.use();
            camera(finish.u, s);
            gl.bindTexture(gl.TEXTURE_2D, scene.tex);
            gl.uniform1i(finish.u.scene, 0);
            gl.uniform2f(finish.u.rest, restX, restY);
            gl.uniform1f(finish.u.depth, s.depth);
            gl.uniform1f(finish.u.which, s.which);
            gl.uniform1f(finish.u.held, s.held);
            gl.uniform1f(finish.u.heldDistance, heldDistance);
            gl.uniform1f(finish.u.released, s.stone.on ? 1 : 0);
            gl.uniform4f(finish.u.falling, s.stone.x, s.stone.y,
                         s.stone.z, s.stone.turn);
            quad(gl);
        }
    };
}