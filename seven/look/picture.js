import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const head = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

const ground = `
uniform vec2 frame;
uniform vec2 aim;

const float eye = 1.6;
const float sn = .88294759;
const float cs = .46947156;
const float focal = .53170943;
const vec2 well = vec2(0.,1.44);

vec2 paving(vec2 st) {
    vec2 q = (st-aim)*frame;
    float z = max(.12,sn-cs*q.y);
    return eye*vec2(q.x,cs+sn*q.y)/z;
}

vec2 projectFloor(vec2 p) {
    float z = max(.1,eye*sn+cs*p.y);
    return aim+vec2(p.x,sn*p.y-eye*cs)/(z*frame);
}

float band(float x,float w,float a) {
    return 1.-smoothstep(w,w+a,abs(x));
}

mat2 turn(float a) {
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
}
`;

// Store reflectance and the signed slope towards the sun separately.
// The same fissure can consequently disappear into shade or catch light.
const stoneSource = head + ground + `
in vec2 uv;
out vec4 frag;

float rowEdge(float j) {
    return j*.475+.105*(h11(j+82.)-.5);
}

float joint(float i,float j) {
    return i*.645+.26*(h21(vec2(i,j)+31.)-.5)
          +.55*h11(j+14.);
}

vec3 slab(vec2 p) {
    float j=floor(p.y/.475);
    if(p.y<rowEdge(j)) j-=1.;
    if(p.y>rowEdge(j+1.)) j+=1.;
    float i=floor((p.x-.55*h11(j+14.))/.645);
    if(p.x<joint(i,j)) i-=1.;
    if(p.x>joint(i+1.,j)) i+=1.;
    float l=joint(i,j),r=joint(i+1.,j);
    float b=rowEdge(j),t=rowEdge(j+1.);
    vec2 d=min(vec2(p.x-l,p.y-b),vec2(r-p.x,t-p.y));
    float k=h21(vec2(i,j)+77.);
    float edge=min(d.x,d.y);
    edge-=.0045*max(0.,1.-max(d.x,d.y)*55.);
    float side=d.y<d.x ? (p.y-b<t-p.y ? 1. : -1.) : .14;
    return vec3(edge,k,side);
}

// Shell sections have a thick outer wall and fine, interrupted septa.
float shell(vec2 p) {
    vec2 cell=floor(p/.27);
    vec2 f=fract(p/.27)-.5;
    vec2 rnd=h22(cell+21.);
    f-=(rnd-.5)*.59;
    if(rnd.x<.76 || dot(f,f)>.022) return 0.;
    f=turn(rnd.y*6.28)*f;
    f.y*=1.48;
    float a=atan(f.y,f.x+.000001);
    float r=length(f);
    float q=r-.071-.006*a;
    float wall=band(q,.002,.005)+.57*band(q+.038,.001,.004);
    float ribs=band(sin(8.*a+5.*r),.055,.14)
              *smoothstep(.019,.045,r)*(1.-smoothstep(.065,.083,r));
    return (wall+.62*ribs)*smoothstep(.25,.7,n2(p*320.));
}

void main() {
    vec2 p=paving(uv);
    vec2 v=p-well;
    float r=length(v);
    vec2 a=p+vec2(.186,.117);
    a=turn(.083)*a;
    vec2 warp=vec2(n2(a*4.7),n2(a*4.7+17.))-.5;
    a+=.007*warp+.0018*(vec2(n2(a*41.),n2(a*41.+23.))-.5);
    vec3 tile=slab(a);

    float grain=n2(p*670.);
    float grit=n2(p*248.+6.);
    float coarse=n2(p*84.);
    float cloud=n2(p*9.2+3.);
    float bed=n2(p*vec2(8.,23.)+warp*1.7);
    float chalk=n2(p*36.+cloud*1.8);
    float chip=smoothstep(.52,.91,coarse*.62+grit*.38);
    float e=tile.x-.0022-.009*chip-.0015*(grain-.5);
    float openStone=smoothstep(-.0008,.0013,e);
    float bevel=1.-smoothstep(.0007,.010,e);
    float worn=1.-smoothstep(.008,.086,e);
    float pits=smoothstep(.754,.925,.62*grain+.38*grit);
    float veins=1.-smoothstep(.006,.042,abs(bed+.12*chalk-.558));

    float value=.83+.19*tile.y+.085*(cloud-.5)+.077*(bed-.5)
        +.059*(chalk-.5)+.074*(coarse-.5)+.088*(grit-.5)
        +.091*(grain-.5)-.23*pits-.029*veins-.073*shell(p);
    value+=.022*worn-.085*bevel;
    vec3 rock=vec3(1.045,1.012,.944)*value;
    rock+=vec3(.046,.014,-.044)*(tile.y-.5+bed-.5);
    float damp=n2(p*12.+41.);
    float turf=smoothstep(.465,.69,damp*.64+grit*.24+grain*.12)
             *(1.-smoothstep(.001,.008,e));
    vec3 dust=vec3(.38,.351,.293)*(.71+.55*grit);
    dust=mix(dust,vec3(.32,.385,.156)*(.64+.62*grain),turf);
    rock=mix(dust,rock,openStone);
    rock=mix(rock,vec3(.35,.423,.19),turf*.52);
    float slope=tile.z*bevel*openStone*.68
               +.16*(grain-.5)+.13*(grit-.5)-.14*pits;
    slope+=.055*tile.z*worn;

    // A single turned block, worn on the inside by the water.
    float rr=r+.0014*(coarse-.5)+.00065*(grit-.5);
    float outer=1.-smoothstep(.2185,.2205,rr);
    float az=v.y/max(r,.001);
    float skirt=1.-smoothstep(.219,.232,rr);
    rock*=1.-.29*skirt;
    float lip=smoothstep(.179,.188,rr)*(1.-smoothstep(.212,.220,rr));
    float wet=1.-smoothstep(.183,.197,rr+.004*(chalk-.5));
    float cut=band(rr-.208,.00035,.00085);
    vec3 stone=vec3(.91,.882,.815)
        *(.84+.11*cloud+.09*(coarse-.5)+.12*(grit-.5)
          +.10*(grain-.5)-.21*pits-.092*cut);
    stone*=.58+.42*lip;
    stone*=1.-.36*wet;
    float facing=az*(smoothstep(.208,.219,rr)
                      -(1.-smoothstep(.18,.191,rr)));
    stone*=1.+.12*facing;
    rock=mix(rock,stone,outer);
    slope=mix(slope,.73*facing+.11*(grit-.5),outer);
    frag=vec4(clamp(rock*.82,0.,1.),clamp(.5+.48*slope,0.,1.));
}
`;

// A second, much nearer layer of the tree. Its silhouettes are also
// used by the water, where the eye sees the undersides of the leaves.
const canopyVertex = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec4 shape;
layout(location=1) in vec4 detail;
out vec2 local;
flat out vec4 info;
void main() {
    vec2 c=vec2((gl_VertexID==1 || gl_VertexID==2) ? 1. : -1.,
                gl_VertexID>=2 ? 1. : -1.);
    float co=cos(detail.x),si=sin(detail.x);
    vec2 p=shape.xy+mat2(co,si,-si,co)*(c*shape.zw);
    gl_Position=vec4(p,0.,1.);
    local=c;
    info=detail;
}
`;

const canopyFragment = head + `
in vec2 local;
flat in vec4 info;
out vec4 frag;
void main() {
    vec2 q=local;
    float w=1.-q.x*q.x;
    float y=q.y+.19*w*info.w;
    float leaf=w*(.97+.17*q.x)+.022*sin(37.*q.x);
    float branch=.78-.21*q.x;
    float edge=mix(leaf,branch,info.y)-abs(y);
    float coverage=smoothstep(-.04,.04,edge);
    float vein=(1.-smoothstep(.018,.064,abs(y)))*(1.-info.y);
    float tint=info.z*(.88+.12*q.x)+.12*vein;
    frag=vec4(vec3(.075+.21*tint,tint,info.y)*coverage,coverage);
}
`;

const spotVertex = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec4 gap;
layout(location=1) in vec2 power;
uniform vec2 frame;
uniform vec2 aim;
out vec2 disc;
flat out vec3 spec;
void main() {
    vec2 corner=vec2((gl_VertexID==1 || gl_VertexID==2) ? 1. : -1.,
                     gl_VertexID>=2 ? 1. : -1.);
    float extent=1.05+gap.w;
    vec2 p=gap.xy+corner*extent*gap.z*vec2(1.,1.34563);
    float z=1.41271614+.46947156*p.y;
    vec2 st=aim+vec2(p.x,.88294759*p.y-.75115450)/(frame*z);
    gl_Position=vec4((2.*st-1.)*z,0.,z);
    disc=corner*extent;
    spec=vec3(gap.w,power);
}
`;

// Integrate the visible chord of the sun across a circular aperture.
// Subtracting the intersection before averaging preserves thin crescents.
const spotFragment = head + `
in vec2 disc;
flat in vec3 spec;
uniform float crossing;
out vec4 frag;
void main() {
    float radius=spec.x;
    float m=2.064*(1.-crossing);
    float low=max(-1.,disc.y-radius);
    float high=min(1.,disc.y+radius);
    float amount=0.;
    if(high>low && abs(m)>.064) {
        float dy=(high-low)/12.;
        for(int i=0;i<12;i++) {
            float y=low+(float(i)+.5)*dy;
            float a=sqrt(max(0.,radius*radius-(y-disc.y)*(y-disc.y)));
            float b=sqrt(max(0.,1.-y*y));
            float c=sqrt(max(0.,1.132096-y*y));
            float l=max(-b,disc.x-a);
            float r=min(b,disc.x+a);
            float blocked=max(0.,min(r,m+c)-max(l,m-c));
            amount+=max(0.,r-l-blocked);
        }
        amount*=dy/max(.00001,3.14159265*radius*radius);
    }
    float flux=amount*spec.y;
    frag=vec4(flux*.19,flux*spec.z*.19,0.,0.);
}
`;

const finishSource = head + ground + `
in vec2 uv;
out vec4 frag;
uniform sampler2D rockMap;
uniform sampler2D sunMap;
uniform sampler2D treeMap;
uniform vec4 weather;
uniform vec4 air;
uniform vec4 rings;
uniform vec4 leaves[8];
uniform vec4 traits[8];

vec2 treeAt(vec2 p) {
    vec2 q=p*vec2(.286,.214)+vec2(.461,.237);
    float g=sin(4.7*p.x+2.3*p.y-air.z);
    return q+air.xy*(.76+.24*g)+.002*air.w*
        vec2(sin(18.*q.y+air.z),cos(13.*q.x-air.z));
}

vec3 shadeAt(vec2 p,vec2 st) {
    float sky=n2(p*1.47+7.);
    float lower=(1.-smoothstep(.05,.48,st.y))*
                (1.-smoothstep(.18,.76,st.x));
    vec3 day=vec3(.185,.226,.268)*(.88+.18*sky-.24*lower);
    vec3 night=vec3(.018,.023,.043)*(.83+.27*sky-.14*lower);
    float horizon=smoothstep(.67,1.07,st.y);
    night+=vec3(.037,.012,.003)*horizon*horizon;
    return mix(day,night,weather.y);
}

vec3 illumination(vec2 p,vec2 st,float slope) {
    vec2 q=treeAt(p);
    vec4 twig=textureLod(treeMap,q,3.08);
    vec4 crown=textureLod(treeMap,q,5.4);
    float holes=1.-twig.a;
    float transmission=crown.g*(1.-.73*twig.b);
    float veil=smoothstep(.12,.78,n2(p*2.15+air.xy*6.));
    float daylight=weather.z;
    vec3 sky=shadeAt(p,st)*(.94+.10*holes);
    vec3 green=vec3(.177,.158,.036)*transmission
        *(.28+.97*veil)*daylight;
    vec2 energy=texture(sunMap,st).rg*5.263158;
    float shadow=.19+.81*holes;
    float relief=clamp(1.+1.32*slope,.12,1.85);
    vec3 sunlight=mix(vec3(2.72,2.13,1.32),
                      vec3(1.65,1.77,1.84),weather.y);
    vec3 beam=sunlight*energy.x+vec3(.22,.175,.029)*energy.y;
    return sky+green+beam*shadow*relief*(1.-.67*weather.y);
}

float coronaRay(vec2 x,float r) {
    vec2 u=x/max(r,.0001);
    float a=atan(u.y,u.x+.000001);
    float latitude=abs(u.y);
    float fan=.22+.78*pow(max(0.,1.-latitude),1.7);
    float strand=n2(u*vec2(13.,41.)+vec2(.8*log(max(1.,r)),4.));
    float fine=n2(u*94.+strand*1.7);
    float feathers=.56+.65*strand+.21*fine;
    float d=max(0.,r-1.);
    float belt=exp(-d*(1.58+latitude*2.5))*fan;
    float brushes=exp(-d*4.6)*(.4+.6*abs(sin(31.*a+.8*strand)));
    float plumes=exp(-d*1.14)*
        (exp(-19.*abs(u.y-.14*u.x-.046*sin(r*2.)))
        +.64*exp(-24.*abs(u.y+.24*u.x+.04*r)));
    return (.78*belt+.23*brushes+.29*plumes)*feathers
           +.59*exp(-d*9.);
}

vec3 reflection(vec2 p,vec3 floorLight) {
    vec2 v=p-well;
    float r=length(v);
    float age=rings.z;
    vec2 radial=v-rings.xy;
    float dist=length(radial);
    float travel=dist-.116*age;
    float ripple=sin(travel*248.)*exp(-abs(travel)*37.)
        *smoothstep(0.,.19,age)*(1.-smoothstep(1.1,3.3,age))*rings.w;
    vec2 normal=radial/max(dist,.001)*ripple*.012;
    normal+=air.w*.00055*vec2(
        sin(82.*p.x+47.*p.y-air.z*2.),
        sin(63.*p.y-24.*p.x-air.z*1.7));
    float rim=smoothstep(.169,.183,r);
    normal+=rim*.016*v/max(r,.001);
    vec2 ray=v+normal*1.6;
    vec2 q=vec2(.508,.517)+ray*vec2(1.79,1.36)+air.xy*1.8;
    q+=.0025*air.w*vec2(sin(q.y*31.+air.z),cos(q.x*27.-air.z));
    vec4 tree=textureLod(treeMap,q,.45);
    vec4 farTree=textureLod(treeMap,q*.76+vec2(.19,.075)-air.xy,1.5);
    float opening=smoothstep(.56,.99,weather.y);
    float window=1.-smoothstep(.083,.179,length(ray*vec2(.87,1.)));
    float cover=max(tree.a,farTree.a*.76)*(1.-opening*window);
    vec3 leafSky=vec3(.041,.073,.039)*(.58+tree.g);
    vec3 blue=mix(vec3(.9,1.33,1.76),vec3(.039,.056,.098),weather.y);
    vec3 reflected=mix(blue,leafSky*(1.-.73*weather.y),cover);
    float fresnel=.021+.979*pow(max(0.,1.-eye/
        sqrt(eye*eye+dot(p,p))),5.);
    fresnel+=rim*.058;
    float bottom=n2(p*44.)*.17+n2(p*123.)*.08+.68;
    vec3 pool=floorLight*vec3(.36,.46,.41)*bottom*(1.-.56*rim);
    pool+=reflected*(fresnel*4.9+.065);
    pool*=1.-.43*smoothstep(.158,.183,r);

    // In reflection, the moon travels opposite the images on the floor.
    float moon=2.064*(weather.x-1.);
    float scale=mix(.0077,.0405,smoothstep(.55,.985,weather.y));
    vec2 x=turn(-.108)*(ray*vec2(1.,.819))/scale;
    float sr=length(x);
    float mr=length(x-vec2(moon,0.));
    float aa=clamp(fwidth(sr)*.66,.009,.17);
    float sun=1.-smoothstep(1.-aa,1.+aa,sr);
    float occult=1.-smoothstep(1.064-aa,1.064+aa,mr);
    float clearSky=(1.-cover);
    float lunar=smoothstep(.62,.98,weather.y);
    vec3 black=vec3(.0014,.0021,.0036);
    float visible=sun*(1.-occult);
    float interruption=.13+.87*smoothstep(.22,.71,
        n2(ray*209.+air.xy*22.+3.));
    float shine=visible*clearSky*mix(interruption,1.,opening);
    pool+=vec3(12.,9.6,6.7)*shine;

    if(lunar>.001) {
        float corona=coronaRay(x,sr);
        float pearl=band(sr-1.058,.009,.024);
        float pink=smoothstep(.47,.83,n2(x*17.3+4.));
        vec3 atmosphere=vec3(.54,.666,.752)*corona
            +vec3(.79,.172,.18)*pearl*pink;
        pool+=atmosphere*lunar*clearSky*(1.-occult);
        pool=mix(pool,black,occult*lunar*clearSky);
        vec2 planet=(ray-vec2(-.105,.079))*vec2(1.,.89);
        float star=1.-smoothstep(.00065,.00191,length(planet));
        pool+=vec3(.74,.77,.72)*star*lunar*clearSky;
    }
    float bead=smoothstep(1.029,1.033,weather.x)*
               (1.-smoothstep(1.034,1.055,weather.x));
    vec2 b=x+vec2(.984,.025);
    pool+=vec3(18.,14.,9.)*bead*exp(-dot(b,b)*146.)*clearSky;
    return pool;
}

// A folded beech leaf, with the midrib raised above the two blades.
float blade(vec2 q,float bend) {
    float u=q.x;
    float w=max(0.,1.-u*u);
    float y=q.y-bend*w;
    float width=pow(w,.78)*(.92-.17*u);
    width*=1.+.026*sin(34.*u+sign(y)*.84);
    return max(abs(y)-width,abs(u)-1.);
}

vec3 litter(vec3 color,vec2 p,vec3 light) {
    for(int i=0;i<8;i++) {
        vec4 pose=leaves[i];
        vec4 shape=traits[i];
        vec2 dp=p-pose.xy;
        if(shape.x>.0 && dot(dp,dp)<.0144) {
            mat2 rot=turn(-pose.z);
            vec2 size=vec2(shape.x,shape.x*shape.y);
            vec2 q=rot*dp/size;
            float bend=shape.z;
            float fall=pose.w;
            float curl=.0026+.003*abs(q.x);
            vec2 thrown=rot*(dp+vec2(.0006,curl+fall*.72))/size;
            float pen=.085+.8*fall/max(.001,shape.x);
            float shadow=1.-smoothstep(-pen,pen,blade(thrown,bend));
            color*=1.-.42*shadow*exp(-fall*13.);
            float edge=blade(q,bend);
            float aa=max(.012,fwidth(q.y)*.59);
            float stem=length(vec2(max(abs(q.x+1.13)-.15,0.),
                                   q.y+.13*(q.x+1.)));
            float mask=max(1.-smoothstep(-aa,aa,edge),
                           1.-smoothstep(.023,.023+aa,stem));
            float y=q.y-bend*(1.-q.x*q.x);
            float ribs=abs(fract((q.x-.39*abs(y))*5.7+.5)-.5);
            float veins=band(y,.017,.036)+.38*band(ribs,.012,.045)
                       *(1.-smoothstep(.28,.88,abs(y)));
            float fleck=n2(q*15.+shape.w*10.);
            vec3 ochre=mix(vec3(.64,.268,.066),vec3(.94,.697,.187),shape.w);
            ochre=mix(ochre,vec3(.34,.392,.093),smoothstep(.76,1.,shape.w));
            float fold=.79+.19*sign(y)*sin(pose.z+.7)+.11*fleck;
            ochre*=fold*(.82+.23*n2(q*3.8)-.28*smoothstep(.71,.87,fleck));
            ochre+=vec3(.19,.128,.04)*veins;
            ochre*=.78+.22*smoothstep(-.09,-.012,-edge);
            color=mix(color,ochre*light,mask);
        }
    }
    return color;
}

void main() {
    vec2 p=paving(uv);
    vec4 rock=texture(rockMap,uv);
    vec3 light=illumination(p,uv,(rock.a-.5)/.48);
    vec3 color=rock.rgb*(1./.82)*light;
    float r=length(p-well);
    float water=1.-smoothstep(.1805,.1825,r);
    if(r<.184) color=mix(color,reflection(p,shadeAt(p,uv)),water);
    color=litter(color,p,light);
    frag=vec4(dither(film(max(color,vec3(0.))),gl_FragCoord.xy),1.);
}
`;

const TAU = Math.PI * 2;
const SN = .88294759;
const CS = .46947156;
const FOV = 1.06341886;
const N = 768;
const BOUGHS = 6;
const STRIDE = 12;

export default function picture(S) {
    const gl = S.gl;
    const stone = program(gl, SCREEN, stoneSource, 'Seven / limestone');
    const canopy = program(gl, canopyVertex, canopyFragment, 'Seven / beech');
    const spots = program(gl, spotVertex, spotFragment, 'Seven / apertures');
    const finish = program(gl, SCREEN, finishSource, 'Seven / courtyard');

    const gaps = new Float32Array(N * STRIDE);
    const instances = new Float32Array(N * 6);
    const arms = new Float32Array(BOUGHS * 10);
    const fallen = new Float32Array(32);
    const traits = new Float32Array(32);
    const flight = new Float32Array(12);
    const crownData = new Float32Array(4800 * 8);

    function geometry(bytes, stride, second, usage) {
        const vao = gl.createVertexArray();
        const buffer = gl.createBuffer();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, bytes, usage);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 4, gl.FLOAT, false, stride * 4, 0);
        gl.vertexAttribDivisor(0, 1);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, second, gl.FLOAT, false, stride * 4, 16);
        gl.vertexAttribDivisor(1, 1);
        gl.bindVertexArray(null);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        return { vao, buffer };
    }

    const holes = geometry(instances.byteLength, 6, 2, gl.DYNAMIC_DRAW);
    const twigs = geometry(crownData.byteLength, 8, 4, gl.STATIC_DRAW);
    const tree = target(gl, 1024, 1024, {
        type: 'byte', filter: gl.LINEAR, wrap: gl.REPEAT,
        channels: 4, depth: false
    });

    let floor = null, light = null, view = S.view;
    let fx = FOV, fy = FOV, ax = .5, ay = .5;
    let day, started = false, rebuild = true, treeDirty = true;
    let randomState = 1, crownCount = 0, visible = 0;
    let windTime = 0, breeze = 0, windX = 0, windY = 0;
    let handX = 0, handY = 0, held = false, grasp = -1;
    let nextLeaf = 0, nextSeed = 17, ringAge = 10;
    let ringX = 0, ringY = 0, ringForce = 0;
    let elapsed = 0, moon = 0, dark = 0, daylight = 1;

    function random() {
        randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
        return randomState / 4294967296;
    }

    function seedOf(value) {
        const key = String(value);
        let h = 2166136261;
        for (let i = 0; i < key.length; i++)
            h = Math.imul(h ^ key.charCodeAt(i), 16777619);
        return h >>> 0;
    }

    function bell() {
        return random() + random() + random() - 1.5;
    }

    function groundY(y) {
        const q = (y - ay) * fy;
        return 1.6 * (CS + SN * q) / (SN - CS * q);
    }

    function groundX(x, y) {
        return 1.6 * (x - ax) * fx / (SN - CS * (y - ay) * fy);
    }

    function camera(pass) {
        gl.uniform2f(pass.u.frame, fx, fy);
        gl.uniform2f(pass.u.aim, ax, ay);
    }

    function resize(v) {
        const changed = !floor || floor.w !== v.pw || floor.h !== v.ph;
        const aspect = v.w / Math.max(1, v.h);
        const nextFy = v.tall ? FOV * 1.035 : FOV * .955;
        const nextAx = v.tall ? .674 : .614;
        const nextAy = (v.tall ? .714 : .663)
            - (SN * 1.44 - 1.6 * CS) / ((1.6 * SN + CS * 1.44) * nextFy);
        const moved = fx !== nextFy * aspect || fy !== nextFy ||
                      ax !== nextAx || ay !== nextAy;
        view = v;
        fy = nextFy;
        fx = fy * aspect;
        ax = nextAx;
        ay = nextAy;
        if (changed) {
            if (floor) floor.free();
            if (light) light.free();
            floor = target(gl, v.pw, v.ph, {
                type: 'byte', filter: gl.LINEAR, wrap: gl.CLAMP_TO_EDGE,
                channels: 4, depth: false
            });
            light = target(gl, v.pw, v.ph, {
                type: 'byte', filter: gl.LINEAR, wrap: gl.CLAMP_TO_EDGE,
                channels: 4, depth: false
            });
        }
        if (moved || changed) {
            gl.disable(gl.BLEND);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.CULL_FACE);
            floor.bind();
            stone.use();
            camera(stone);
            quad(gl);
            screen(gl, v);
        }
        if (moved) rebuild = true;
    }

    function silhouette(x, y, a, l, w, branch, tint, bend) {
        if (crownCount >= 4800) return;
        const k = crownCount++ * 8;
        crownData[k] = x;
        crownData[k + 1] = y;
        crownData[k + 2] = l;
        crownData[k + 3] = w;
        crownData[k + 4] = a;
        crownData[k + 5] = branch;
        crownData[k + 6] = tint;
        crownData[k + 7] = bend;
    }

    function grow(x, y, angle, length, width, order) {
        const dx = Math.cos(angle) * length;
        const dy = Math.sin(angle) * length;
        silhouette(x + dx * .5, y + dy * .5, angle,
                   length * .515, width, 1, .09, 0);
        if (order > 0) {
            const fork = .31 + .43 * random();
            grow(x + dx, y + dy, angle + bell() * .34,
                 length * (.68 + random() * .16), width * .65, order - 1);
            grow(x + dx * .71, y + dy * .71,
                 angle + fork * (random() > .5 ? 1 : -1),
                 length * (.57 + random() * .22), width * .52, order - 1);
        } else {
            for (let i = 0; i < 9; i++) {
                const u = .12 + i * .115;
                const a = angle + (i % 2 ? 1 : -1) * (.54 + random() * .91);
                const l = .017 + .035 * random();
                silhouette(x + dx * u + Math.cos(a) * l,
                           y + dy * u + Math.sin(a) * l,
                           a, l, l * (.36 + random() * .29),
                           0, .23 + random() * .67, bell());
            }
        }
    }

    function makeTree(seed) {
        randomState = seed ^ 0x51bb2987;
        crownCount = 0;
        for (let j = 0; j < 11; j++) {
            const a = TAU * (j + random() * .63) / 11;
            grow(1.18 * Math.cos(a), 1.18 * Math.sin(a),
                 a + Math.PI + bell() * .79, .29 + random() * .20,
                 .006 + random() * .013, 5);
        }
        // One twig passes in front of the reflected morning sun.
        grow(-.47, .133, -.215, .258, .0065, 2);
        silhouette(.011, .047, .83, .043, .016, 0, .44, -.6);
        silhouette(.039, .018, -.53, .032, .014, 0, .67, .3);
        treeDirty = true;
    }

    function bakeTree() {
        tree.bind();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        canopy.use();
        gl.bindVertexArray(twigs.vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, twigs.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, crownData, 0, crownCount * 8);
        gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, 4, crownCount);
        gl.bindVertexArray(null);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.disable(gl.BLEND);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tree.tex);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER,
                         gl.LINEAR_MIPMAP_LINEAR);
        gl.bindTexture(gl.TEXTURE_2D, null);
        treeDirty = false;
    }

    function placeLeaf(i, x, y, angle, length, tint) {
        const k = i * 4;
        fallen[k] = x;
        fallen[k + 1] = y;
        fallen[k + 2] = angle;
        fallen[k + 3] = 0;
        traits[k] = length;
        traits[k + 1] = .39 + .19 * random();
        traits[k + 2] = bell() * .28;
        traits[k + 3] = tint;
    }

    // Branch positions are composed in the view, then hung in world space.
    const portrait = [
        .11,.84, .46,.59, .91,.91, .83,.36, .13,.43, .70,.085
    ];
    const landscape = [
        .12,.72, .38,.88, .48,.43, .89,.77, .77,.23, .23,.33
    ];
    const portraitLeaves = [
        .19,.755, .77,.432, .39,.314, .86,.156, .31,.894, .13,.535
    ];
    const landscapeLeaves = [
        .16,.58, .70,.36, .34,.24, .83,.72, .425,.805, .91,.115
    ];

    function arrange(seed) {
        const layout = view.tall ? portrait : landscape;
        const positions = view.tall ? portraitLeaves : landscapeLeaves;
        randomState = seed ^ 0x1dceba75;
        arms.fill(0);
        traits.fill(0);
        flight.fill(0);
        held = false;
        grasp = -1;
        let index = 0;
        for (let j = 0; j < BOUGHS; j++) {
            const b = j * 10;
            const x = layout[j * 2] + .056 * bell();
            const y = layout[j * 2 + 1] + .047 * bell();
            const height = 2.95 + j * 1.17 + .95 * random();
            arms[b] = groundX(x, y);
            arms[b + 1] = groundY(y);
            arms[b + 2] = height;
            arms[b + 3] = random() * TAU;
            arms[b + 4] = .31 + random() * .25;
            const a = random() * TAU;
            for (let cluster = 0; cluster < 8; cluster++) {
                const along = (cluster - 3.5) * .051;
                const across = .084 * bell();
                const u = x + along * Math.cos(a) + across * Math.sin(a);
                const v = y + along * Math.sin(a) - across * Math.cos(a);
                const cx = groundX(u, v), cy = groundY(v);
                const spread = (.052 + random() * .145) * (view.tall ? .74 : 1);
                const phase = random() * TAU;
                for (let n = 0; n < 16; n++) {
                    const k = index++ * STRIDE;
                    const h = Math.min(10, Math.max(2.5, height + .93 * bell()));
                    const aperture = .105 + .96 * Math.pow(random(), 2.55);
                    gaps[k] = cx + spread * bell();
                    gaps[k + 1] = cy + spread * bell();
                    gaps[k + 2] = h / 214;
                    gaps[k + 3] = aperture;
                    gaps[k + 4] = phase + .57 * bell();
                    gaps[k + 5] = 3.12 + 1.72 * random();
                    gaps[k + 6] = j;
                    gaps[k + 7] = random();
                    gaps[k + 8] = .7 + random() * .52;
                    gaps[k + 9] = .25 + .75 * random();
                    gaps[k + 10] = bell();
                    gaps[k + 11] = bell();
                }
            }
        }
        for (let i = 0; i < 6; i++) {
            const x = positions[i * 2] + bell() * .044;
            const y = positions[i * 2 + 1] + bell() * .043;
            placeLeaf(i, groundX(x, y), groundY(y), random() * TAU,
                      .027 + .022 * random(), random());
        }
        rebuild = false;
    }

    function prepare(s) {
        if (!floor) resize(S.view);
        if (!started || day !== s.seed) {
            day = s.seed;
            started = true;
            const seed = seedOf(day);
            makeTree(seed);
            windTime = (seed % 3097) * .017;
            elapsed = 0;
            ringAge = 10;
            nextSeed = 14 + random() * 27;
            rebuild = true;
        }
        if (rebuild) arrange(seedOf(day));
    }

    function releaseLeaf(x, y) {
        const i = 6 + nextLeaf;
        nextLeaf = 1 - nextLeaf;
        const f = (i - 6) * 6;
        placeLeaf(i, x, y, random() * TAU, .023 + random() * .014, random());
        fallen[i * 4 + 3] = .47 + .23 * random();
        flight[f] = .09 * bell();
        flight[f + 1] = .053 * bell();
        flight[f + 2] = -.12;
        flight[f + 3] = random() * TAU;
        flight[f + 4] = 2.4 + random() * 1.5;
        flight[f + 5] = 1;
    }

    function ring(x, y, strength) {
        ringAge = 0;
        ringX = x;
        ringY = y;
        ringForce = strength;
    }

    function updateLeaves(dt) {
        ringAge += dt;
        if (!S.calm && elapsed > nextSeed && dark < .75) {
            nextSeed = elapsed + 24 + random() * 53;
            ring(.103 * bell(), .103 * bell(), .59);
        }
        for (let j = 0; j < 2; j++) {
            const f = j * 6, k = (j + 6) * 4;
            if (!flight[f + 5]) continue;
            flight[f + 3] += dt * flight[f + 4];
            const phase = flight[f + 3];
            flight[f + 2] += dt * (-1.68 - 4.7 * flight[f + 2]);
            flight[f] += dt * (.36 * Math.cos(phase) - 1.7 * flight[f]);
            fallen[k] += dt * (flight[f] + .048 * breeze);
            fallen[k + 1] += dt * (flight[f + 1] + .044 * Math.sin(phase));
            fallen[k + 2] += dt * (1.13 + 2.48 * Math.sin(phase));
            fallen[k + 3] += dt * flight[f + 2];
            if (fallen[k + 3] <= 0) {
                fallen[k + 3] = 0;
                flight[f + 5] = 0;
                const x = fallen[k], y = fallen[k + 1] - 1.44;
                if (x * x + y * y < .0305) ring(x, y, 1);
            }
        }
    }

    function moveBranches(dt, s) {
        const hand = s.hand;
        const down = hand && hand.on > .025;
        let x = 0, y = 0;
        if (down) {
            const u = hand.x / Math.max(1, view.w);
            const v = 1 - hand.y / Math.max(1, view.h);
            x = groundX(u, v);
            y = groundY(v);
            if (!held) {
                handX = x;
                handY = y;
                let nearest = Infinity;
                for (let i = 0; i < N; i++) {
                    const k = i * STRIDE;
                    const dx = gaps[k] - x;
                    const dy = gaps[k + 1] - y;
                    const d = dx * dx + dy * dy;
                    if (d < nearest) {
                        nearest = d;
                        grasp = gaps[k + 6];
                    }
                }
            }
        } else if (held && !S.calm && grasp >= 0) {
            const b = grasp * 10;
            releaseLeaf(handX + arms[b + 5], handY + arms[b + 6]);
            if (random() > .62)
                releaseLeaf(handX + arms[b + 5] + .072,
                            handY + arms[b + 6] - .042);
        }
        held = !!down;
        for (let j = 0; j < BOUGHS; j++) {
            const b = j * 10;
            const tension = down && j === grasp ? hand.on : 0;
            const dx = Math.max(-.46, Math.min(.46, x - handX)) * tension;
            const dy = Math.max(-.46, Math.min(.46, y - handY)) * tension;
            const spring = tension ? 49 : 24;
            const drag = tension ? 10.7 : 4.6;
            arms[b + 7] += dt * (spring * (dx - arms[b + 5]) - drag * arms[b + 7]);
            arms[b + 8] += dt * (spring * (dy - arms[b + 6]) - drag * arms[b + 8]);
            arms[b + 5] += dt * arms[b + 7];
            arms[b + 6] += dt * arms[b + 8];
            arms[b + 9] += (tension - arms[b + 9]) * Math.min(1, dt * 6.3);
        }
    }

    const motion = new Float32Array(BOUGHS * 3);

    function locate(s) {
        moon = Math.max(0, Math.min(2, s.moon));
        dark = Math.max(0, Math.min(1, s.dark));
        const separation = 2.064 * Math.abs(1 - moon);
        const arc = Math.min(1, Math.max(0, (separation - .064) / 2));
        daylight = Math.sqrt(arc) * (1 - .65 * dark);
        visible = 0;
        for (let j = 0; j < BOUGHS; j++) {
            const b = j * 10, m = j * 3;
            const t = windTime - arms[b] * .76 - arms[b + 1] * .34;
            const front = .5 + .5 * Math.sin(t * .69 + .64 * Math.sin(t * .29));
            const gust = breeze * (.075 + .925 * front * front);
            const phase = TAU * arms[b + 4] * t + arms[b + 3];
            const sway = (.009 + .0043 * arms[b + 2]) * gust;
            motion[m] = sway * (.58 + Math.sin(phase));
            motion[m + 1] = sway * (.48 * Math.cos(phase * .91) + .19);
            motion[m + 2] = gust;
        }
        windX = motion[6] * .23;
        windY = motion[7] * .23;

        for (let i = 0; i < N; i++) {
            const k = i * STRIDE, o = i * 6;
            const j = gaps[k + 6], b = j * 10, m = j * 3;
            const x0 = gaps[k], y0 = gaps[k + 1];
            const d = (x0 - handX) ** 2 + (y0 - handY) ** 2;
            const reach = .31 + .69 / (1 + d * 11);
            const rustle = Math.sin(windTime * TAU * gaps[k + 5] + gaps[k + 4]);
            const gust = motion[m + 2];
            const shake = gust * .0033 * rustle;
            const x = x0 + motion[m] + shake * gaps[k + 10] + arms[b + 5] * reach;
            const y = y0 + motion[m + 1] + shake * gaps[k + 11] + arms[b + 6] * reach;
            const z = 1.6 * SN + CS * y;
            const u = ax + x / (fx * z);
            const v = ay + (SN * y - 1.6 * CS) / (fy * z);
            const radius = gaps[k + 2];
            const px = radius * view.pw / (fx * z);
            const aperture = Math.max(.036, gaps[k + 3] *
                (1 + .32 * gust * rustle) + .28 * reach * arms[b + 9]);
            const blur = Math.sqrt(aperture * aperture + .28 / Math.max(.1, px * px));
            const quiet = Math.max(0, Math.min(1, (v + .34 * u - .152) * 5.4));
            const strength = Math.min(1.12, .058 + 2.54 * aperture * aperture)
                           * gaps[k + 8] * quiet;
            instances[o] = x;
            instances[o + 1] = y;
            instances[o + 2] = radius;
            instances[o + 3] = blur;
            instances[o + 4] = strength;
            instances[o + 5] = gaps[k + 9];
            const reachX = radius / (fx * z);
            const reachY = radius * 2.15 / (fy * z * z);
            const inBasin = x * x + (y - 1.44) ** 2 < .0328;
            const peak = strength * Math.min(1, Math.max(0, separation - .064)
                                      / Math.max(.035, 1.45 * blur));
            if (peak > .071 && !inBasin && u > -reachX && u < 1 + reachX &&
                v > -reachY && v < 1 + reachY) visible++;
        }
    }

    function tick(dt, s) {
        prepare(s);
        elapsed += dt;
        windTime += dt;
        breeze = Math.max(0, Math.min(1, s.wind)) * (S.calm ? .3333 : 1);
        moveBranches(dt, s);
        updateLeaves(dt);
        locate(s);
    }

    function bindMap(unit, tex, location) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(location, unit);
    }

    function draw(s) {
        const pending = !started || rebuild || day !== s.seed;
        prepare(s);
        if (pending || moon !== s.moon || dark !== s.dark) locate(s);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);
        if (treeDirty) bakeTree();

        light.bind();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        if (Math.abs(moon - 1) * 2.064 > .064) {
            gl.enable(gl.BLEND);
            gl.blendEquation(gl.FUNC_ADD);
            gl.blendFunc(gl.ONE, gl.ONE);
            spots.use();
            camera(spots);
            gl.uniform1f(spots.u.crossing, moon);
            gl.bindVertexArray(holes.vao);
            gl.bindBuffer(gl.ARRAY_BUFFER, holes.buffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
            gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, 4, N);
            gl.bindVertexArray(null);
            gl.bindBuffer(gl.ARRAY_BUFFER, null);
            gl.disable(gl.BLEND);
        }

        screen(gl, view);
        finish.use();
        camera(finish);
        bindMap(0, floor.tex, finish.u.rockMap);
        bindMap(1, light.tex, finish.u.sunMap);
        bindMap(2, tree.tex, finish.u.treeMap);
        gl.uniform4f(finish.u.weather, moon, dark, daylight, 0);
        gl.uniform4f(finish.u.air, windX, windY, windTime * .92, breeze);
        gl.uniform4f(finish.u.rings, ringX, ringY, ringAge, ringForce);
        gl.uniform4fv(finish.u['leaves[0]'] ?? finish.u.leaves, fallen);
        gl.uniform4fv(finish.u['traits[0]'] ?? finish.u.traits, traits);
        quad(gl);
        gl.activeTexture(gl.TEXTURE0);
    }

    return { resize, tick, count() { return visible; }, draw };
}