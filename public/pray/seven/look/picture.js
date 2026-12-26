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
const vec2 well = vec2(0.,1.44);

vec2 paving(vec2 st) {
    vec2 q=(st-aim)*frame;
    float z=max(.12,sn-cs*q.y);
    return eye*vec2(q.x,cs+sn*q.y)/z;
}

float band(float x,float w,float a) {
    return 1.-smoothstep(w,w+a,abs(x));
}

mat2 turn(float a) {
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
}
`;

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

vec4 slab(vec2 p) {
    float j=floor(p.y/.475);
    if(p.y<rowEdge(j)) j-=1.;
    if(p.y>rowEdge(j+1.)) j+=1.;
    float i=floor((p.x-.55*h11(j+14.))/.645);
    if(p.x<joint(i,j)) i-=1.;
    if(p.x>joint(i+1.,j)) i+=1.;
    float l=joint(i,j),r=joint(i+1.,j);
    float b=rowEdge(j),t=rowEdge(j+1.);
    vec2 d=min(vec2(p.x-l,p.y-b),vec2(r-p.x,t-p.y));
    float edge=min(d.x,d.y);
    edge-=.0045*max(0.,1.-max(d.x,d.y)*55.);
    float side=d.y<d.x ? (p.y-b<t-p.y ? 1. : -1.) :
                         (p.x-l<r-p.x ? .19 : -.19);
    float seam=d.y<d.x ? h11(j+step(t-p.y,p.y-b)+93.) :
                         h21(vec2(i+step(r-p.x,p.x-l),j)+61.);
    return vec4(edge,h21(vec2(i,j)+77.),side,seam);
}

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
    vec2 a=turn(.083)*(p+vec2(.186,.117));
    vec2 warp=vec2(n2(a*4.7),n2(a*4.7+17.))-.5;
    a+=.007*warp+.0018*(vec2(n2(a*41.),n2(a*41.+23.))-.5);
    vec4 tile=slab(a);

    float grain=n2(p*670.);
    float grit=n2(p*248.+6.);
    float coarse=n2(p*84.);
    float cloud=n2(p*9.2+3.);
    float bed=n2(p*vec2(8.,23.)+warp*1.7);
    float chalk=n2(p*36.+cloud*1.8);
    float chip=smoothstep(.55,.91,coarse*.62+grit*.38);
    float wetness=n2(p*5.8+41.);
    float seamWidth=.002+.005*clamp(.63*tile.w+.37*wetness,0.,1.);
    float e=tile.x-seamWidth-.0055*chip-.0012*(grain-.5);
    float openStone=smoothstep(-.0009,.0012,e);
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

    float wet=n2(p*12.+41.);
    float clump=n2(p*38.+vec2(13.,6.));
    float mossField=.39*wetness+.23*wet+.19*clump+.12*tile.w+.07*grit;
    float growth=smoothstep(.472,.638,mossField);
    float extent=.001+.005*growth+.003*clump;
    float tuft=growth*(1.-smoothstep(-.001,extent,e+.0014*(.5-grain)));
    float depth=clamp((seamWidth-tile.x)/max(.002,seamWidth),0.,1.);
    float loose=.49+.14*grit+.08*grain-.13*depth;
    vec3 dust=vec3(1.01,.945,.816)*loose;
    dust*=1.-.22*wetness;
    rock=mix(dust,rock,openStone);
    float ridge=tile.z*(.4+.6*clump)*smoothstep(-.003,.002,e);
    vec3 moss=mix(vec3(.20,.245,.105),vec3(.405,.465,.198),
                  .38*grain+.37*grit+.25*clump);
    moss*=.88+.19*ridge+.17*grain;
    rock=mix(rock,moss,tuft);

    float slope=tile.z*bevel*openStone*.66
               +.16*(grain-.5)+.13*(grit-.5)-.14*pits;
    slope+=.055*tile.z*worn;
    slope=mix(slope,-.64*ridge+.33*(grain-.5),tuft);

    float rr=r+.0014*(coarse-.5)+.00065*(grit-.5);
    float outer=1.-smoothstep(.2185,.2205,rr);
    float az=v.y/max(r,.001);
    float skirt=1.-smoothstep(.219,.232,rr);
    rock*=1.-.29*skirt;
    float lip=smoothstep(.179,.188,rr)*(1.-smoothstep(.212,.220,rr));
    float soaked=1.-smoothstep(.183,.197,rr+.004*(chalk-.5));
    float cut=band(rr-.208,.00035,.00085);
    vec3 stone=vec3(.91,.882,.815)
        *(.84+.11*cloud+.09*(coarse-.5)+.12*(grit-.5)
          +.10*(grain-.5)-.21*pits-.092*cut);
    stone*=.58+.42*lip;
    stone*=1.-.36*soaked;
    float facing=az*(smoothstep(.208,.219,rr)
                      -(1.-smoothstep(.18,.191,rr)));
    stone*=1.+.12*facing;
    rock=mix(rock,stone,outer);
    slope=mix(slope,.73*facing+.11*(grit-.5),outer);
    frag=vec4(clamp(rock*.82,0.,1.),clamp(.5+.48*slope,0.,1.));
}
`;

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
    float extent=1.005+gap.w;
    vec2 p=gap.xy+corner*extent*gap.z*vec2(1.,1.34563);
    float z=1.41271614+.46947156*p.y;
    vec2 st=aim+vec2(p.x,.88294759*p.y-.75115450)/(frame*z);
    gl_Position=vec4((2.*st-1.)*z,0.,z);
    disc=corner*extent;
    spec=vec3(gap.w,power);
}
`;

// The aperture averages the visible chord, including the intersection
// of the two limbs. No separate crescent approximation is needed.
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
    frag=vec4(flux*.125,flux*spec.z*.125,0.,0.);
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
uniform vec4 sprays[3];

vec2 treeAt(vec2 p) {
    vec2 q=p*vec2(.286,.214)+vec2(.461,.237);
    float g=sin(4.7*p.x+2.3*p.y-air.z);
    return q+air.xy*(.76+.24*g)+.002*air.w*
        vec2(sin(18.*q.y+air.z),cos(13.*q.x-air.z));
}

float leafShade(vec2 p,float a,float lengthwise,float width,float pen) {
    vec2 q=turn(a)*p;
    float t=q.x/lengthwise;
    float w=width*max(0.,1.-t*t);
    float d=max(abs(q.x)-lengthwise,abs(q.y+.002*t)-w);
    return 1.-smoothstep(-pen,pen,d);
}

// The nearest sprays interrupt both the open sky and the direct sun.
float sprayShade(vec2 p) {
    float total=0.;
    for(int i=0;i<3;i++) {
        vec4 pose=sprays[i];
        vec2 q=turn(pose.z)*(p-pose.xy);
        q.x*=.746;
        if(abs(q.x)<.27 && abs(q.y)<.173) {
            float pen=pose.w;
            float stem=abs(q.y-.085*q.x*q.x+.036*q.x);
            float twig=(1.-smoothstep(.001,.007+pen,stem))
                      *(1.-smoothstep(.205,.247,abs(q.x)));
            float blades=leafShade(q-vec2(-.165,-.033),.91,.049,.021,pen);
            blades=max(blades,leafShade(q-vec2(-.127,.037),-.88,.062,.025,pen));
            blades=max(blades,leafShade(q-vec2(-.066,-.042),.98,.059,.022,pen));
            blades=max(blades,leafShade(q-vec2(.008,.036),-.79,.052,.022,pen));
            blades=max(blades,leafShade(q-vec2(.067,-.046),1.08,.061,.026,pen));
            blades=max(blades,leafShade(q-vec2(.128,.028),-.73,.058,.024,pen));
            blades=max(blades,leafShade(q-vec2(.191,-.013),.24,.05,.019,pen));
            total=max(total,max(.74*twig,blades));
        }
    }
    return total;
}

vec3 shadeAt(vec2 p,vec2 st) {
    float sky=n2(p*1.47+7.);
    float lower=(1.-smoothstep(.05,.48,st.y))*
                (1.-smoothstep(.18,.76,st.x));
    vec3 day=vec3(.154,.196,.251)*(.88+.18*sky-.24*lower);
    float lift=1.+.34*(1.-smoothstep(.28,.73,st.y));
    vec3 night=vec3(.018,.023,.043)*(.83+.27*sky-.14*lower)*lift;
    float horizon=smoothstep(.67,1.07,st.y);
    night+=vec3(.037,.012,.003)*horizon*horizon;
    return mix(day,night,weather.y);
}

vec3 illumination(vec2 p,vec2 st,float slope) {
    vec2 q=treeAt(p);
    vec4 twig=textureLod(treeMap,q,3.22);
    vec4 crown=textureLod(treeMap,q,5.4);
    float holes=1.-twig.a;
    float transmission=crown.g*(1.-.73*twig.b);
    float veil=smoothstep(.12,.78,n2(p*2.15+air.xy*6.));
    float localShade=sprayShade(p);
    vec3 sky=shadeAt(p,st)*(.935+.105*holes);
    sky*=1.-localShade*(.218-.167*weather.y);
    vec3 green=vec3(.179,.164,.037)*transmission
        *(.21+1.02*veil)*weather.z*(1.-.78*localShade);

    vec2 energy=texture(sunMap,st).rg*8.;
    float shadow=(.74+.26*holes)*(1.-.89*localShade);
    float relief=clamp(1.+1.25*slope,.18,1.74);
    float tint=energy.y/max(.001,energy.x);
    float e=energy.x*shadow;

    // Keep the first overlaps additive. Roll off only the concentrated
    // centres of clearings, leaving their scalloped edges intact.
    float shoulder=min(e,2.12)+2.04*(1.-exp(-max(0.,e-2.12)*.49));
    vec3 sunlight=mix(vec3(.785,.604,.365),
                      vec3(.595,.627,.652),weather.w);
    vec3 beam=(sunlight+vec3(.041,.032,.005)*tint)*shoulder;
    return sky+green+beam*relief;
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
    float belt=exp(-d*(1.45+latitude*2.6))*fan;
    float brushes=exp(-d*4.6)*(.4+.6*abs(sin(31.*a+.8*strand)));
    float plumes=exp(-d*.88)*
        (exp(-19.*abs(u.y-.14*u.x-.046*sin(r*2.)))
        +.64*exp(-24.*abs(u.y+.24*u.x+.04*r)));
    return (.78*belt+.23*brushes+.31*plumes)*feathers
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
    float window=1.-smoothstep(.098,.182,length(ray*vec2(.81,1.)));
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

    float moon=2.064*(weather.x-1.);
    float scale=mix(.0077,.0405,smoothstep(.55,.985,weather.y));
    vec2 x=turn(-.108)*(ray*vec2(1.,.819))/scale;
    float sr=length(x);
    float mr=length(x-vec2(moon,0.));
    float aa=clamp(fwidth(sr)*.66,.009,.17);
    float sun=1.-smoothstep(1.-aa,1.+aa,sr);
    float occult=1.-smoothstep(1.064-aa,1.064+aa,mr);
    float clearSky=1.-cover;
    float lunar=smoothstep(.62,.98,weather.y);
    vec3 black=vec3(.0014,.0021,.0036);
    float visible=sun*(1.-occult);
    float interruption=.13+.87*smoothstep(.22,.71,
        n2(ray*209.+air.xy*22.+3.));
    float shine=visible*clearSky*mix(interruption,1.,opening);
    pool+=vec3(12.,9.6,6.7)*shine;

    if(lunar>.001) {
        float corona=coronaRay(x,sr);
        float pearl=band(mr-1.081,.012,.019+aa*.48);
        float pink=.29+.71*smoothstep(.38,.78,n2(x*17.3+4.));
        vec3 atmosphere=vec3(.54,.666,.752)*corona;
        pool+=atmosphere*lunar*clearSky*(1.-occult);
        pool=mix(pool,black,occult*lunar*clearSky);
        pool+=vec3(.79,.091,.128)*pearl*pink*lunar*clearSky*(1.-.68*occult);
        vec2 planet=(ray-vec2(-.105,.079))*vec2(1.,.89);
        float star=1.-smoothstep(.00118,.00262,length(planet));
        pool+=vec3(1.24,1.29,1.17)*star*lunar*clearSky;
    }
    float bead=smoothstep(1.029,1.033,weather.x)*
               (1.-smoothstep(1.034,1.055,weather.x));
    vec2 b=x+vec2(.984,.025);
    pool+=vec3(18.,14.,9.)*bead*exp(-dot(b,b)*146.)*clearSky;
    return pool;
}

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
const N = 720;
const BOUGHS = 6;
const STRIDE = 12;
const GRID = 64;
const CELL = .128;

function clamp(x, lo, hi) {
    return Math.max(lo, Math.min(hi, x));
}

function ease(a, b, x) {
    const u = clamp((x - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
}

function solarArea(d) {
    const r = 1.064;
    if (d <= r - 1) return 0;
    if (d >= 1 + r) return 1;
    const x = (d * d + 1 - r * r) / (2 * d);
    const y = (d - x) / r;
    const area = Math.acos(clamp(x, -1, 1)) +
        r * r * Math.acos(clamp(y, -1, 1)) -
        d * Math.sqrt(Math.max(0, 1 - x * x));
    return clamp(1 - area / Math.PI, 0, 1);
}

export default function picture(S) {
    const gl = S.gl;
    const stone = program(gl, SCREEN, stoneSource, 'Seven / limestone');
    const canopy = program(gl, canopyVertex, canopyFragment, 'Seven / beech');
    const spots = program(gl, spotVertex, spotFragment, 'Seven / apertures');
    const finish = program(gl, SCREEN, finishSource, 'Seven / courtyard');

    const gaps = new Float32Array(N * STRIDE);
    const instances = new Float32Array(N * 6);
    const arms = new Float32Array(BOUGHS * 10);
    const motion = new Float32Array(BOUGHS * 3);
    const fallen = new Float32Array(32);
    const traits = new Float32Array(32);
    const flight = new Float32Array(12);
    const sprays = new Float32Array(12);
    const sprayBase = new Float32Array(12);
    const crownData = new Float32Array(4800 * 8);
    const heads = new Int16Array(GRID * GRID);
    const next = new Int16Array(N);
    const peaks = new Float32Array(N);
    const centres = new Uint8Array(N);
    const knots = new Float32Array(BOUGHS * 6 * 7);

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
    let adaptation = 0, silver = 0;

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
        gl.blendEquation(gl.FUNC_ADD);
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

    // The gaps follow six asymmetric branches. The spaces between
    // branches are as important as the clearings beneath them.
    const portrait = [
        .108,.814, .398,.557, .922,.934,
        .858,.384, .058,.433, .727,.199
    ];
    const landscape = [
        .106,.705, .362,.876, .478,.446,
        .898,.785, .788,.215, .217,.335
    ];
    const portraitAngle = [.68,-.22,-1.05,.89,-.91,1.21];
    const landscapeAngle = [.42,-.49,.28,-.82,.59,-.31];
    const portraitLeaves = [
        .19,.755, .77,.432, .39,.314, .86,.156, .31,.894, .13,.535
    ];
    const landscapeLeaves = [
        .16,.58, .70,.36, .34,.24, .83,.72, .425,.805, .91,.115
    ];
    const portraitSprays = [
        .065,.637,-.68, .897,.532,.84, .49,.268,-.49
    ];
    const landscapeSprays = [
        .28,.62,-.59, .735,.495,.77, .528,.19,-.32
    ];

    function gridCell(x, y) {
        const a = clamp(Math.floor(x / CELL) + 32, 1, GRID - 2);
        const b = clamp(Math.floor(y / CELL) + 25, 1, GRID - 2);
        return b * GRID + a;
    }

    function insert(i, cell) {
        next[i] = heads[cell];
        heads[cell] = i;
    }

    // Only reject concentrations that would obliterate the individual
    // limbs. The rest of the distribution belongs to the branches.
    function crowding(x, y, r, cell) {
        let cover = 0;
        for (let row = -1; row <= 1; row++) {
            const start = cell + row * GRID;
            for (let col = -1; col <= 1; col++) {
                for (let i = heads[start + col]; i >= 0; i = next[i]) {
                    const k = i * STRIDE;
                    const dx = x - gaps[k];
                    const dy = (y - gaps[k + 1]) * .74315;
                    const span = r + gaps[k + 2];
                    const d = (dx * dx + dy * dy) / (span * span);
                    if (d < .018) cover += 1.65;
                    if (d < .35) cover += 1 - d * 1.53;
                }
            }
        }
        return cover;
    }

    function arrange(seed) {
        const layout = view.tall ? portrait : landscape;
        const angles = view.tall ? portraitAngle : landscapeAngle;
        const positions = view.tall ? portraitLeaves : landscapeLeaves;
        const spraysAt = view.tall ? portraitSprays : landscapeSprays;
        randomState = seed ^ 0x1dceba75;
        arms.fill(0);
        traits.fill(0);
        flight.fill(0);
        heads.fill(-1);
        held = false;
        grasp = -1;

        for (let j = 0; j < BOUGHS; j++) {
            const b = j * 10;
            const x = layout[j * 2] + .056 * bell();
            const y = layout[j * 2 + 1] + .042 * bell();
            arms[b] = groundX(x, y);
            arms[b + 1] = groundY(y);
            arms[b + 2] = 5.85 + 2.36 * random() + .64 * y;
            arms[b + 3] = random() * TAU;
            arms[b + 4] = .31 + random() * .25;
        }

        // Two openings in each bough admit most of the sun. The thinner
        // tips carry loose chains of gaps and a few solitary pinholes.
        for (let j = 0; j < BOUGHS; j++) {
            const b = j * 10;
            const a = angles[j] + .52 * bell();
            const co = Math.cos(a), si = Math.sin(a);
            const length = (view.tall ? .385 : .615) * (.88 + .24 * random());
            const bend = .16 * bell();
            const width = view.tall ? 1 : 1.43;
            const exposed = .78 + .22 * random();

            for (let c = 0; c < 6; c++) {
                const k = (j * 6 + c) * 7;
                const along = c === 0 ? -.154 :
                              c === 1 ? .202 :
                              c === 2 ? -.49 :
                              c === 3 ? .485 :
                              c === 4 ? .085 : .72;
                const t = along + .094 * bell();
                const lateral = (c === 4 ? -.197 : c === 5 ? .125 : .047 * bell())
                              + bend * t * t;
                const d = t * length;
                knots[k] = arms[b] + d * co - lateral * si;
                knots[k + 1] = arms[b + 1] + d * si + lateral * co;
                knots[k + 2] = a + .69 * bell();
                knots[k + 3] = width * (c < 2 ? .124 + .044 * random() :
                    c < 4 ? .168 + .064 * random() : .264 + .097 * random());
                knots[k + 4] = .57 + .48 * random();
                knots[k + 5] = TAU * random();
                knots[k + 6] = exposed * (c < 2 ? 1 : c < 4 ? .79 : .49);
            }
        }

        for (let i = 0; i < N; i++) {
            const j = i % BOUGHS;
            const b = j * 10;
            const n = Math.floor(i / BOUGHS);
            const c = n < 36 ? 0 : n < 68 ? 1 :
                      n < 86 ? 2 : n < 103 ? 3 : n < 113 ? 4 : 5;
            const t = (j * 6 + c) * 7;
            const k = i * STRIDE;
            const high = clamp((knots[t + 1] - .8) * .68, 0, 1);

            let h = arms[b + 2] + 1.39 * bell() + .64 * high;
            const sizeChoice = random();
            if (sizeChoice < .15) h = 3.2 + 2.5 * random() + high;
            if (sizeChoice > .89) h = 8.5 + 1.5 * random();
            h = clamp(h, 3.21, 10);
            const r = h / 214;
            const co = Math.cos(knots[t + 2]);
            const si = Math.sin(knots[t + 2]);
            const spread = knots[t + 3];
            const limit = c < 2 ? 3.45 + random() * 1.35 : 1.48 + random() * 1.33;
            let x = 0, y = 0, best = Infinity, cell = 0;

            for (let trial = 0; trial < 5; trial++) {
                const scale = spread * (1 + .117 * trial);
                const along = scale * bell();
                const across = scale * knots[t + 4] * bell();
                const xx = knots[t] + co * along - si * across;
                const yy = knots[t + 1] + 1.16 * (si * along + co * across);
                const bucket = gridCell(xx, yy);
                const density = crowding(xx, yy, r, bucket);
                if (density < best) {
                    best = density;
                    x = xx;
                    y = yy;
                    cell = bucket;
                }
                if (density <= limit) break;
            }

            // Small sharp images share the clearing with broader soft ones.
            const chance = random();
            let aperture = .104 + .137 * random();
            if (chance < .17) aperture = .065 + .052 * random();
            if (chance > .89) aperture = .25 + .19 * random();
            if (sizeChoice < .15) aperture = Math.min(aperture, .105 + .055 * random());
            if (sizeChoice > .89 && chance > .52)
                aperture = Math.max(aperture, .212 + .114 * random());

            const depth = Math.max(.2, 1.6 * SN + CS * y);
            const u = ax + x / (fx * depth);
            const v = ay + (SN * y - 1.6 * CS) / (fy * depth);
            const quiet = ease(.142, .335, v + .265 * u);
            const open = knots[t + 6];
            const crowded = 1 - .55 * ease(4.6, 7.1, best);
            const proportion = clamp((aperture - .065) / .22, 0, 1);
            const area = .19 + .81 * (.62 * proportion * proportion + .38 * random());
            const strength = (.19 + .81 * open) * (.13 + .87 * quiet) * crowded;

            gaps[k] = x;
            gaps[k + 1] = y;
            gaps[k + 2] = r;
            gaps[k + 3] = aperture;
            gaps[k + 4] = knots[t + 5] + .41 * bell();
            gaps[k + 5] = 3.12 + 1.72 * random();
            gaps[k + 6] = j;
            gaps[k + 7] = strength;
            gaps[k + 8] = area;
            gaps[k + 9] = .25 + .75 * random();
            gaps[k + 10] = bell();
            gaps[k + 11] = bell();
            if (strength > .22) insert(i, cell);
        }

        for (let j = 0; j < 3; j++) {
            const k = j * 4, t = j * 3;
            const u = spraysAt[t] + .032 * bell();
            const v = spraysAt[t + 1] + .031 * bell();
            sprayBase[k] = groundX(u, v);
            sprayBase[k + 1] = groundY(v);
            sprayBase[k + 2] = spraysAt[t + 2] + .17 * bell();
            sprayBase[k + 3] = .009 + .009 * random();
        }
        randomState = seed ^ 0x6a72cc53;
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
                    if (gaps[k + 7] < .24) continue;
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
            const dx = clamp(x - handX, -.46, .46) * tension;
            const dy = clamp(y - handY, -.46, .46) * tension;
            const spring = tension ? 49 : 24;
            const drag = tension ? 10.7 : 4.6;
            arms[b + 7] += dt * (spring * (dx - arms[b + 5]) - drag * arms[b + 7]);
            arms[b + 8] += dt * (spring * (dy - arms[b + 6]) - drag * arms[b + 8]);
            arms[b + 5] += dt * arms[b + 7];
            arms[b + 6] += dt * arms[b + 8];
            arms[b + 9] += (tension - arms[b + 9]) * Math.min(1, dt * 6.3);
        }
    }

    function countImages(separation) {
        visible = 0;
        if (separation <= .064) return;
        const thin = 1 - ease(.12, 1.22, separation);
        for (let i = 0; i < N; i++) {
            if (!centres[i]) continue;
            const o = i * 6;
            const x = instances[o], y = instances[o + 1];
            const r = instances[o + 2];
            const power = peaks[i];
            const cell = gridCell(x, y);
            let hidden = false;
            let overlap = 0;
            for (let row = -1; row <= 1 && !hidden; row++) {
                const start = cell + row * GRID;
                for (let col = -1; col <= 1 && !hidden; col++) {
                    for (let j = heads[start + col]; j >= 0; j = next[j]) {
                        if (j === i || peaks[j] < power) continue;
                        if (peaks[j] === power && j > i) continue;
                        const k = j * 6;
                        const dx = instances[k] - x;
                        const dy = (instances[k + 1] - y) * .74315;
                        const rr = instances[k + 2];
                        const d2 = dx * dx + dy * dy;
                        const limit = rr * (.91 - .32 * thin);
                        if (d2 < limit * limit &&
                            (rr > r * .77 || peaks[j] > power * 1.38)) {
                            hidden = true;
                            break;
                        }
                        const span = r + rr;
                        if (d2 < span * span * .49)
                            overlap += (1 - d2 / (span * span * .49)) * peaks[j];
                    }
                }
            }
            if (!hidden && overlap < power * (1.9 + thin)) visible++;
        }
    }

    function locate(s) {
        moon = clamp(s.moon, 0, 2);
        dark = clamp(s.dark, 0, 1);
        const separation = 2.064 * Math.abs(1 - moon);
        const area = solarArea(separation);
        const late = 1 - ease(.015, .49, area);
        const last = 1 - ease(.001, .095, area);
        const exposure = 1 + .35 * late + 1.05 * last;
        adaptation = dark * (.26 + .74 * late);
        silver = clamp(.55 * (1 - area) + .45 * adaptation, 0, 1);
        daylight = Math.pow(area, .34) * (1 - .56 * adaptation);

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

        for (let i = 0; i < 3; i++) {
            const k = i * 4;
            const j = i === 0 ? 0 : i === 1 ? 3 : 4;
            const b = j * 10, m = j * 3;
            sprays[k] = sprayBase[k] + motion[m] * .74 + arms[b + 5] * .48;
            sprays[k + 1] = sprayBase[k + 1] + motion[m + 1] + arms[b + 6] * .48;
            sprays[k + 2] = sprayBase[k + 2] + 1.23 * motion[m + 1];
            sprays[k + 3] = sprayBase[k + 3];
        }

        heads.fill(-1);
        centres.fill(0);
        for (let i = 0; i < N; i++) {
            const k = i * STRIDE, o = i * 6;
            const j = gaps[k + 6], b = j * 10, m = j * 3;
            const x0 = gaps[k], y0 = gaps[k + 1];
            const d = (x0 - handX) ** 2 + (y0 - handY) ** 2;
            const reach = .31 + .69 / (1 + d * 11);
            const rustle = Math.sin(windTime * TAU * gaps[k + 5] + gaps[k + 4]);
            const gust = motion[m + 2];
            const shake = gust * .0028 * rustle;
            const x = x0 + motion[m] + shake * gaps[k + 10] + arms[b + 5] * reach;
            const y = y0 + motion[m + 1] + shake * gaps[k + 11] + arms[b + 6] * reach;
            const z = Math.max(.2, 1.6 * SN + CS * y);
            const u = ax + x / (fx * z);
            const v = ay + (SN * y - 1.6 * CS) / (fy * z);
            const radius = gaps[k + 2];
            const px = radius * view.pw / (fx * z);
            const aperture = Math.max(.042, gaps[k + 3] *
                (1 + .23 * gust * rustle) + .112 * reach * arms[b + 9]);
            const blur = Math.sqrt(aperture * aperture + .165 / Math.max(.1, px * px));
            const change = aperture / Math.max(.042, gaps[k + 3]);
            const transmission = clamp(gaps[k + 8] * change * change, .085, 1.24);
            const strength = transmission * gaps[k + 7] * exposure * 1.23;

            instances[o] = x;
            instances[o + 1] = y;
            instances[o + 2] = radius;
            instances[o + 3] = blur;
            instances[o + 4] = strength;
            instances[o + 5] = gaps[k + 9];

            const peak = strength * Math.min(1, Math.max(0, separation - .064)
                                      / Math.max(.035, 1.39 * blur));
            peaks[i] = peak;
            const inBasin = x * x + (y - 1.44) ** 2 < .0328;
            if (peak > .168 && !inBasin && u >= 0 && u <= 1 && v >= 0 && v <= 1) {
                centres[i] = 1;
                insert(i, gridCell(x, y));
            }
        }
        countImages(separation);
    }

    function tick(dt, s) {
        prepare(s);
        elapsed += dt;
        windTime += dt;
        breeze = clamp(s.wind, 0, 1) * (S.calm ? .3333 : 1);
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
        gl.uniform4f(finish.u.weather, moon, adaptation, daylight, silver);
        gl.uniform4f(finish.u.air, windX, windY, windTime * .92, breeze);
        gl.uniform4f(finish.u.rings, ringX, ringY, ringAge, ringForce);
        gl.uniform4fv(finish.u['leaves[0]'] ?? finish.u.leaves, fallen);
        gl.uniform4fv(finish.u['traits[0]'] ?? finish.u.traits, traits);
        gl.uniform4fv(finish.u['sprays[0]'] ?? finish.u.sprays, sprays);
        quad(gl);
        gl.activeTexture(gl.TEXTURE0);
    }

    return { resize, tick, count() { return visible; }, draw };
}