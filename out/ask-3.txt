import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
out vec4 frag;
${GLSL}
`;

const stone = `
const float TAU=6.28318530718;
const float R=.62;
const float EYE=1.45;
const float ABOVE=.48;
const float SPAN=6.144;
const vec2 SIZE=vec2(1536.,2048.);

vec2 address(float a,float z) {
    return vec2(fract(a),clamp((z+ABOVE)/SPAN,.0004,.9996));
}

vec3 domain(float a,float z) {
    float t=TAU*a;
    float r=R+max(0.,-z);
    return vec3(r*cos(t),r*sin(t),z);
}

float rockNoise(vec3 p) {
    return .55*n3(p)+.268*n3(p*2.07+11.7)
          +.128*n3(p*4.29-8.1)+.054*n3(p*8.73);
}

float bed(float a,float k) {
    float t=TAU*a;
    float f=h11(k+83.17);
    return .233+.171*k+.054*(f-.5)
        +.015*sin(t*3.+f*21.)
        +.008*sin(t*7.+k*4.1)
        +.004*sin(t*15.+k*1.8);
}

float joint(float j,float count,float row) {
    return (j+.53*(h21(vec2(mod(j,count),row))-.5))/count;
}

float rimEnd(float a) {
    float t=a*TAU;
    return .294+.009*sin(5.*t+.6)+.006*sin(13.*t)
               +.003*sin(31.*t+1.7);
}

float shoulder(float v,float radius) {
    float d=min(abs(v),radius);
    return radius-.5*(d+sqrt(max(0.,2.*radius*radius-d*d)));
}

float rounding(float a) {
    float t=TAU*a;
    return .071+.012*sin(4.*t+.7)+.007*sin(11.*t);
}

float rope(float a,float v) {
    float x=TAU*a;
    float f=sin(x-1.91+.038*v);
    float g=sin(x+.89-.071*v);
    return (.014*exp(-f*f*340.)+.009*exp(-g*g*620.))
           *exp(-v*v*81.);
}
`;

const carveSource = header + stone + `
void main() {
    float a=uv.x;
    float z=uv.y*SPAN-ABOVE;
    vec3 p=domain(a,z);
    float k=floor((z-.233)/.171);
    if(z<bed(a,k)) k-=1.;
    if(z>bed(a,k+1.)) k+=1.;
    float lo=bed(a,k);
    float hi=bed(a,k+1.);
    float count=10.+floor(7.*h11(k+41.2));
    float v=(z-lo)/max(.06,hi-lo)-.5;
    float across=TAU*R;
    float seam=min(z-lo,hi-z);
    bool rim=z<bed(a,0.);
    if(rim) {
        k=-17.;
        count=10.;
        across=TAU*(R+max(-z,0.));
        lo=-rimEnd(a);
        hi=bed(a,0.);
        seam=min(z-lo,hi-z);
        v=z*1.6;
    }

    float row=k+74.82;
    float u=fract(a+h11(row));
    float j=floor(u*count);
    if(u<joint(j,count,row)) j-=1.;
    if(u>joint(j+1.,count,row)) j+=1.;
    float l=(u-joint(j,count,row))*across;
    float r=(joint(j+1.,count,row)-u)*across;
    float id=h21(vec2(mod(j,count),row));
    float adjacent=h21(vec2(mod(j+1.,count),row));
    float slope=rim?.017:.031;
    l+=slope*v*(h21(vec2(mod(j,count),row+3.))-.5);
    r-=slope*v*(h21(vec2(mod(j+1.,count),row+3.))-.5);

    float chip=n3(p*38.+3.4)-.5;
    float grit=n3(p*133.)-.5;
    float broken=.009*chip+.0035*grit;
    float side=min(l,r)+broken;
    seam+=.009*(n3(p*29.-17.)-.5)+.003*grit;
    float d=min(side,seam);
    float packing=0.;

    if(!rim && id>.69) {
        float b=z-lo;
        float edge=.024+.009*sin(l*28.+id*17.)+.005*chip;
        float wedge=min(min(l-.021,r-.014),min(b+.003,edge-b));
        if(wedge>-.004 && b<edge+.004) {
            d=wedge+broken*.44;
            packing=1.;
            id=fract(id*14.3);
        }
    }

    float coarse=n3(p*5.7+id*35.);
    float fracture=rockNoise(p*16.4+id*19.);
    float wear=exp(-z*z*71.);
    float width=rim?.025+.014*id:.019+.019*id;
    float bevel=1.-smoothstep(-.001,width,d);
    float gap=1.-smoothstep(-.003,.007,d);
    float black=1.-smoothstep(-.005,.0015,d);

    float height=.005+.033*id*id+.010*id
                +.013*(coarse-.5)+.014*(fracture-.5)
                +.003*grit+.009*v*(id-.5);
    height+=bevel*(.014+.009*coarse)+gap*.024+black*.012;
    height+=.012*packing;

    if(rim) {
        float pit=smoothstep(.71,.86,n3(p*117.)+.14*(fracture-.5));
        height=.004+.012*id+.005*(coarse-.5)
              +mix(.010,.0024,wear)*(fracture-.5)
              +.0014*grit+.006*v*(adjacent-.5)
              +.014*bevel+.032*gap+.013*black;
        height+=rope(a,z)+.004*exp(-pow(abs(z+.105)*12.,2.));
        height+=pit*.004*(1.-.7*wear);
        float outer=z+rimEnd(a);
        height+=.022*(1.-smoothstep(-.006,.042,outer));
    }

    float damp=rockNoise(p*8.8+36.);
    float ledge=1.-smoothstep(.003,.047,abs(z-lo-.015));
    float growth=smoothstep(.48,.67,damp+.119*bevel+.15*ledge
                  +.095*(fracture-.5)-.065);
    growth*=smoothstep(.085,.28,z)*(1.-smoothstep(.94,2.18,z));
    growth*=1.-.84*black;
    height-=growth*(.005+.010*fracture);

    float cavity=(1.-.76*gap)*(1.-.76*black);
    float tone=.65+.46*id+.31*(fracture-.5)
              +.23*(coarse-.5)+.093*grit;
    frag=vec4(clamp(height/.115,0.,1.),clamp(tone*.72,0.,1.),
              cavity,growth);
}
`;

const dressSource = header + stone + `
uniform sampler2D carve;
uniform sampler2D fern;

vec4 stoneAt(vec2 q) {
    return texture(carve,vec2(fract(q.x),clamp(q.y,.0004,.9996)));
}

void main() {
    float a=uv.x;
    float z=uv.y*SPAN-ABOVE;
    float t=TAU*a;
    vec2 radial=vec2(cos(t),sin(t));
    vec2 tangent=vec2(-radial.y,radial.x);
    vec3 p=domain(a,z);
    vec2 px=1./SIZE;
    vec4 m=stoneAt(uv);

    float ds=.115*(stoneAt(uv+vec2(px.x,0.)).r
                  -stoneAt(uv-vec2(px.x,0.)).r);
    float dz=.115*(stoneAt(uv+vec2(0.,px.y)).r
                  -stoneAt(uv-vec2(0.,px.y)).r);
    ds/=2.*TAU*(R+max(0.,-z))*px.x;
    dz/=2.*SPAN*px.y;

    float radius=rounding(a);
    float v=clamp(z,-radius,radius);
    float root=sqrt(max(.00001,2.*radius*radius-v*v));
    float inward=.5*(1.+v/root);
    float up=1.-inward;
    vec3 base=normalize(vec3(-radial*inward,up));
    vec3 along=vec3(-radial*base.z,-length(base.xy));
    vec3 n=normalize(base+vec3(tangent*clamp(ds,-2.,2.),0.)
                     +along*clamp(dz,-1.8,1.8));

    vec3 west=normalize(vec3(-.91,.29,.78));
    float direct=max(0.,dot(n,west));
    float sky=clamp(.59+.35*n.z+.32*direct,.14,1.23);

    // The edge of the next block interrupts the solid angle of sky.
    float bank=0.;
    for(int i=1;i<=4;i++) {
        float j=float(i);
        float reach=.007*j*j;
        float h=stoneAt(uv-vec2(.00075*j,reach/SPAN)).r*.115;
        bank=max(bank,(m.r*.115-h-.002)/(reach+.007));
    }
    float ao=m.b*(1.-.51*clamp(bank,0.,1.));
    float broad=n3(p*6.7-21.);
    float fines=rockNoise(p*36.5);
    float dust=n3(p*184.);
    float iron=smoothstep(.55,.83,n3(p*vec3(13.,13.,2.1)+15.)
                        +.17*(fines-.5));
    float run=sin(t*5.+.21*sin(3.*z)+.073*sin(t*27.));
    float lime=smoothstep(.58,.84,n3(p*vec3(27.,27.,2.6)-3.)
                       +.17*(fines-.5))*exp(-run*run*13.);
    vec3 mineral=mix(vec3(.87,.91,.99),vec3(1.07,.996,.885),broad);
    mineral=mix(mineral,vec3(1.12,.79,.58),iron*.39);
    mineral=mix(mineral,vec3(1.34,1.31,1.20),lime*.76);
    mineral*=m.g/.72*(.929+.142*dust);

    if(z<.15) {
        float crust=rockNoise(p*19.+67.)+.085*(dust-.5);
        float ring=1.-smoothstep(.012,.047,abs(crust-.603));
        float colony=smoothstep(.47,.68,n3(p*9.7+13.));
        float polish=clamp(rope(a,z)*77.,0.,1.);
        float lichen=colony*(ring*.43+smoothstep(.59,.71,crust)*.29);
        mineral=mix(mineral,vec3(1.19,1.215,1.065),
                    lichen*(1.-polish));
        float pits=smoothstep(.73,.9,n3(p*117.)+.11*(fines-.5));
        mineral*=1.-.33*pits*(1.-polish);
        mineral=mix(mineral,vec3(.98,.987,1.01),.092);
    }

    float wet=smoothstep(.42,2.15,z)*(.35+.65*broad);
    float ledge=pow(max(0.,n.z),2.);
    float shine=pow(max(0.,n.z*.79+direct*.33),7.);
    vec3 value=mineral*sky*(1.-.21*wet);
    value+=vec3(.42,.49,.58)*wet*shine;
    value+=vec3(.47,.48,.51)*ledge*smoothstep(.13,.47,z);
    float polish=exp(-pow(abs(z+.041)*8.,2.));
    value+=vec3(.125,.137,.16)*polish*pow(direct,5.);

    vec3 plant=mix(vec3(.193,.257,.108),vec3(.396,.472,.225),fines);
    plant*=.77+.23*sky+.14*(dust-.5);
    value=mix(value,plant,m.a*.96);
    value*=ao;

    if(z>.015 && z<2.5) {
        vec2 q=vec2(fract(a-.005),(z-.193)/2.25);
        vec2 e=vec2(.0021,.0056);
        float shade=texture(fern,q).a*.28;
        shade+=texture(fern,q+e).a*.18;
        shade+=texture(fern,q-e).a*.18;
        shade+=texture(fern,q+vec2(e.x,-e.y)).a*.18;
        shade+=texture(fern,q+vec2(-e.x,e.y)).a*.18;
        value*=1.-.65*shade;
    }

    frag=vec4(sqrt(clamp(value*.46,0.,1.)),m.r);
}
`;

const imageSource = header + stone + `
uniform sampler2D masonry;
uniform sampler2D fern;
uniform vec2 centre;
uniform vec2 eye;
uniform vec2 rest;
uniform float lens;
uniform float seconds;
uniform float depth;
uniform float dusk;
uniform float which;
uniform float held;
uniform float released;
uniform vec4 falling;
uniform float splash;
uniform float power;
uniform float motion;

float angleOf(vec2 p) {
    return atan(p.y,p.x)/TAU+.5;
}

float cylinder(vec2 ray,float radius) {
    float rr=max(dot(ray,ray),1.e-12);
    float b=dot(ray,eye);
    return (sqrt(max(0.,b*b+rr*(radius*radius-dot(eye,eye))))-b)/rr;
}

vec2 wallUV(float a,float z) {
    if(z>5.53) {
        float layer=floor((z-5.53)/4.16);
        a+=.193*(layer+1.);
        z=1.12+mod(z-5.53,4.16);
    }
    return address(a,z);
}

float section(float side,float down) {
    float v=down-side;
    return mix(v,down,smoothstep(.096,.196,v));
}

float distanceAt(vec2 ray,float travel,float lod) {
    vec2 p=eye+travel*ray;
    float a=angleOf(p);
    float side=length(p)-R;
    float down=travel-EYE;
    float z=section(side,down);
    float h=textureLod(masonry,wallUV(a,z),lod).a*.115;
    return min(side,down)-h-shoulder(down-side,rounding(a));
}

vec3 bottomLight(float z) {
    return mix(vec3(.00129,.00154,.00242),
               vec3(.00061,.00079,.00149),dusk)
           *(.82+.18*exp(-.10*max(0.,z)));
}

vec3 illumination(vec3 material,float z,float v,vec2 radial) {
    float q=max(z,0.)/R;
    float aperture=inversesqrt(1.+q*q);
    float solidAngle=aperture*aperture;
    float incidence=aperture;
    float west=.5+.5*dot(radial,vec2(.949,-.315));
    float upper=1.-smoothstep(-.082,.083,v);
    float warm=mix(west,1.-west,upper*.78);
    vec3 cool=vec3(.765,.813,1.075);
    vec3 rose=vec3(1.115,.916,.858);
    vec3 evening=mix(cool,rose,warm);
    evening=mix(evening,vec3(.35,.435,.733),dusk);
    vec3 reflected=mix(vec3(.82,.685,.61),vec3(.32,.39,.61),dusk);

    // The eye adapts as the sky occupies less of the field.
    // Cap the gain so the bottom remains in darkness.
    float adaptation=1.+min(26.,.96*q+.235*q*q);
    float direct=solidAngle*incidence;
    vec3 light=evening*(.123+.021*upper)*direct
              +reflected*.021*solidAngle;
    light*=adaptation;
    light*=1.-.48*smoothstep(6.,16.,z);
    vec3 c=material*light;
    c+=bottomLight(z)*(.46+.54*material);
    return c;
}

// Long, narrow marks follow the local lay of the grass.
vec3 earth(vec2 p,float a,float radius) {
    float broad=n2(p*7.3+3.1);
    float ground=n2(p*23.1-11.8);
    float sway=n2(p*5.2+19.3);
    float angle=1.34+2.1*(sway-.5)+.38*(ground-.5);
    vec2 dir=vec2(cos(angle),sin(angle));
    vec2 across=vec2(-dir.y,dir.x);
    vec2 f=vec2(dot(p,across),dot(p,dir));
    float bend=n2(p*32.7+9.);
    float blade=n2(vec2(f.x*183.+bend*2.3,f.y*31.));
    float fine=n2(vec2(f.x*311.-bend*3.,f.y*53.));
    float grass=smoothstep(.34,.72,blade*.71+fine*.29);
    float edge=radius-R-rimEnd(a);
    float shade=.38+.62*smoothstep(.0,.175,edge);
    vec3 soil=mix(vec3(.017,.015,.016),vec3(.033,.029,.025),ground);
    vec3 straw=mix(vec3(.024,.029,.017),vec3(.043,.047,.028),broad);
    vec3 c=mix(soil,straw,grass*.64+.16*broad);
    c*=shade*(.84+.19*fine+.10*broad);
    return c*mix(vec3(.91,.91,1.),vec3(.30,.37,.59),dusk);
}

vec3 horizon(vec2 q) {
    float b=clamp(.47-.49*q.x+.17*q.y,0.,1.);
    float band=exp(-pow(abs(q.x+.66+.21*q.y)*3.8,2.));
    vec3 sky=mix(vec3(.228,.204,.419),vec3(.819,.524,.489),
                 smoothstep(.02,1.02,b));
    sky+=vec3(.132,.066,.036)*band;
    vec3 night=mix(vec3(.013,.022,.072),vec3(.045,.066,.158),b);
    return mix(sky,night,pow(max(0.,dusk),.83));
}

vec3 mirrorWater(vec2 p,float pixel) {
    vec2 q=p/R;
    float r=length(q);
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

    // The aperture is analytic. Only the reflected masonry inside it
    // disturbs the circumference of the sky.
    float theta=atan(q.y,q.x+.000001);
    float lip=.957+.0038*sin(theta*5.+.5)+.0028*sin(theta*9.);
    float aa=max(.0005,pixel*.63);
    float border=smoothstep(lip-aa,lip+aa,r);
    vec3 rim=mix(vec3(.011,.012,.019),vec3(.004,.006,.012),dusk);
    return mix(c,rim,border);
}

vec3 pebbleLight(vec3 n,vec3 p,float seed,float turn,float z,float blur) {
    float cs=cos(turn),sn=sin(turn);
    vec3 body=vec3(p.x,p.y*cs-p.z*sn,p.z*cs+p.y*sn);
    float cloud=rockNoise(body*3.1+seed*21.);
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
    return c/(1.+q*q)+bottomLight(z)*.21;
}

void main() {
    vec2 pixel=gl_FragCoord.xy;
    vec2 ray=(pixel-centre)/lens;
    float floorT=EYE+depth;
    vec2 floorPoint=eye+ray*floorT;
    float waterPixel=floorT/(lens*R);
    float boundary=(length(floorPoint)-R)*lens/floorT;
    vec3 colour;
    float travel=floorT;

    if(boundary<-.85) {
        colour=mirrorWater(floorPoint,waterPixel);
    } else {
        float wallT=cylinder(ray,R);
        float first=max(EYE,wallT);
        float lod=clamp(log2(max(1.,first*375./lens)),0.,6.);
        vec2 plan=eye+ray*EYE;
        float bearing=angleOf(plan);
        float edge=length(plan)-R-rimEnd(bearing);
        float groundT=EYE+.107;
        vec2 ground=eye+ray*groundT;
        float ragged=.005*(n2(plan*95.)-.5)+.003*(n2(plan*243.)-.5);
        float edgeAA=max(.0011,EYE/lens);
        float outside=smoothstep(-.018-edgeAA,-.018+edgeAA,edge+ragged);

        if(outside>.999) {
            colour=earth(ground,angleOf(ground),length(ground));
            travel=groundT;
        } else {
            float low=first;
            float high=first;
            bool found=false;
            float farWall=smoothstep(5.5,10.5,wallT-EYE);

            if(farWall<1.) {
                for(int i=1;i<=11;i++) {
                    if(!found) {
                        float h=.0118*float(i);
                        float test=max(EYE+h,cylinder(ray,R+h));
                        high=test;
                        if(distanceAt(ray,test,lod)>=0.) found=true;
                        else low=test;
                    }
                }
                for(int i=0;i<4;i++) {
                    float test=.5*(low+high);
                    if(distanceAt(ray,test,lod)<0.) low=test;
                    else high=test;
                }
            }

            // Far below, the projected height of a joint is subpixel.
            // Keep the broad faces while averaging their fine relief.
            travel=mix(high,cylinder(ray,R+.018),farWall);
            travel=min(travel,floorT);
            vec2 surface=eye+ray*travel;
            float a=angleOf(surface);
            float side=length(surface)-R;
            float down=travel-EYE;
            float v=section(side,down);
            vec2 radial=surface/max(.001,length(surface));
            float footprint=travel*travel/max(.001,lens*R);
            float axial=log2(max(1.,footprint*333.));
            float mip=clamp(mix(lod,axial,.42),0.,6.5);
            vec2 q=wallUV(a,v);
            vec4 texel=textureLod(masonry,q,mip);
            vec3 material=texel.rgb*texel.rgb/.46;

            if(down>1.1) {
                float reach=min(.065,.31*footprint);
                vec2 dz=vec2(0.,reach/SPAN);
                vec3 above=textureLod(masonry,q-dz,mip).rgb;
                vec3 below=textureLod(masonry,q+dz,mip).rgb;
                vec3 average=(above*above+below*below)/.92;
                material=mix(material,average,.43*smoothstep(1.1,3.2,down));
            }

            colour=illumination(material,down,v,radial);

            if(down>.42) {
                float t=TAU*a;
                float bend=.009*sin(down*2.1)+.004*sin(down*7.3);
                float channel=abs(sin(t-1.16+bend));
                float second=abs(sin(t+1.93-.73*bend));
                float width=max(.0035,travel/(lens*R)*.47);
                float thread=exp(-channel*channel/(width*width))
                            +.46*exp(-second*second/(width*width*1.7));
                float broken=n2(vec2(a*83.,down*4.4));
                float wet=smoothstep(.42,1.63,down);
                float shine=smoothstep(.39,.75,broken+.17*material.b);
                float attenuation=1./(1.+.043*down*down);
                float glint=thread*shine*wet*attenuation;
                colour+=vec3(.023,.028,.037)*glint*(1.-.56*dusk);
            }

            if(outside>.001) {
                vec3 soil=earth(ground,angleOf(ground),length(ground));
                colour=mix(colour,soil,outside);
            }

            if(down<2.6) {
                float plantT=cylinder(ray,R-.067);
                float plantZ=plantT-EYE;
                if(plantZ>0. && plantZ<2.25 && plantT<travel) {
                    vec2 lp=eye+ray*plantT;
                    vec2 leafUV=vec2(fract(angleOf(lp)),plantZ/2.25);
                    vec4 leaf=textureLod(fern,leafUV,clamp(lod,0.,4.));
                    vec3 green=illumination(leaf.rgb*vec3(.75,.88,.55),
                                            plantZ,plantZ,radial);
                    colour=mix(colour,green*1.22,leaf.a);
                }
            }
        }

        if(boundary<.85) {
            vec3 reflection=mirrorWater(floorPoint,waterPixel);
            colour=mix(reflection,colour,smoothstep(-.72,.72,boundary));
        }
    }

    float seed=h11(which+91.07);
    float lift=clamp(held,0.,1.);
    vec2 place=mix(rest,vec2(.004,-.002),lift);
    float z=mix(-.011,EYE*(-1.)+.00036*lens,lift);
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

    if(released<.5 && lift<.22 && travel<EYE+.092) {
        vec2 onTop=eye+ray*(EYE-.011);
        vec2 shade=(onTop-rest)/.0271;
        float contact=exp(-dot(shade,shade)*1.45);
        vec2 offset=shade-vec2(.19,-.12);
        float penumbra=exp(-dot(offset,offset)*.67);
        float shadow=(.58*contact+.24*penumbra)
                     *(1.-smoothstep(.0,.22,lift));
        colour*=1.-shadow;
    }

    // The falling stone continues to occlude the reflected sky even
    // when there is too little light left to see its own surface.
    if(z<=depth+.001 && distanceToEye<=travel+.028) {
        float realSize=max(.001,size);
        float drawSize=max(.66,realSize);
        vec2 delta=(pixel-position)/drawSize;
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

    frag=vec4(dither(film(max(colour,vec3(0.))),pixel),1.);
}
`;

function makeFerns(gl) {
    const canvas = document.createElement('canvas');
    canvas.width = 1536;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    let state = 7319;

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
            const bow = bend * t * t;
            return [x + length * (dx * t + nx * bow),
                    y + length * (dy * t + ny * bow)];
        }

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + dx * length * .5,
                             y + dy * length * .5,
                             ...point(1));
        ctx.strokeStyle = `rgb(${tone + 16},${tone + 29},${tone - 8})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();

        const pairs = Math.floor(length / 4.5);
        for (let i = 2; i < pairs; i++) {
            for (let sign = -1; sign <= 1; sign += 2) {
                const t = (i + (sign > 0 ? .39 : 0)) / pairs;
                const [px, py] = point(t);
                const a = angle + Math.atan(2 * bend * t)
                        + sign * (1.03 + .13 * random() - .36 * t);
                const long = length * (.131 + .027 * random())
                           * Math.pow(Math.sin(Math.PI * t), .68);
                const wide = Math.min(2.65, long * .24);
                const vx = Math.cos(a);
                const vy = Math.sin(a);
                const shade = Math.floor(tone + random() * 17 + sign * 7);

                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.quadraticCurveTo(px + vx * long * .47 - vy * wide,
                                     py + vy * long * .47 + vx * wide,
                                     px + vx * long, py + vy * long);
                ctx.quadraticCurveTo(px + vx * long * .58 + vy * wide,
                                     py + vy * long * .58 - vx * wide,
                                     px, py);
                ctx.fillStyle = `rgb(${shade},${shade + 29},${shade - 19})`;
                ctx.fill();
            }
        }
    }

    function plant(a, z, scale, direction) {
        const x = a * canvas.width;
        const y = z / 2.25 * canvas.height;
        for (let i = 0; i < 7; i++) {
            const angle = direction + (i - 3) * .37 + random() * .16;
            frond(x + random() * 3, y + random() * 3,
                  angle, scale * (51 + random() * 44),
                  (random() - .5) * .89, Math.floor(68 + random() * 29));
        }
    }

    plant(.775, .345, 1.10, 1.22);
    plant(.283, .525, .92, 1.89);
    plant(.907, 1.12, .94, 1.03);
    plant(.432, 1.54, .75, 2.08);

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
    const carve = program(gl, SCREEN, carveSource, 'ask / dry stone');
    const dress = program(gl, SCREEN, dressSource, 'ask / weathering');
    const pass = program(gl, SCREEN, imageSource, 'ask / evening');
    const u = pass.u;
    const width = 1536;
    const height = 2048;

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0);
    const fern = makeFerns(gl);

    const raw = target(gl, width, height, {
        type: 'byte', filter: gl.LINEAR, wrap: gl.REPEAT, channels: 4
    });
    raw.bind();
    carve.use();
    quad(gl);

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
    gl.uniform1i(dress.u.carve, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fern);
    gl.uniform1i(dress.u.fern, 1);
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
    let cx = 0;
    let cy = 0;
    let focal = 1;
    let lens = 1;
    let eyeX = 0;
    let eyeY = 0;
    let restX = 0;
    let restY = 0;
    let zoom = 1;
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
        const w = view.pw;
        const h = view.ph;
        const tall = view.tall;
        cx = w * (tall ? .505 : .62);
        cy = h * (tall ? .56 : .535);
        focal = .5 * h / Math.tan((tall ? 33 : 23) * Math.PI / 180);
        lens = focal * zoom;

        const radius = tall ? .732 : .683;
        const availableX = Math.max(.055, (w - cx) * 1.439 / focal - .073);
        const preferredX = tall ? .302 : .466;
        restX = Math.min(preferredX, availableX, radius * .95);
        restY = -Math.sqrt(Math.max(0, radius * radius - restX * restX));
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
            const gaze = Math.max(0, Math.min(1, s.gaze ?? 0));
            const easing = gaze * gaze * (3 - 2 * gaze);
            zoom = 1 + (view.tall ? 2.05 : 1.4) * easing;
            lens = focal * zoom;
            locate();

            screen(gl, view);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.BLEND);
            pass.use();
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, masonry);
            gl.uniform1i(u.masonry, 0);
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, fern);
            gl.uniform1i(u.fern, 1);
            gl.activeTexture(gl.TEXTURE0);
            gl.uniform2f(u.centre, cx, cy);
            gl.uniform2f(u.eye, eyeX, eyeY);
            gl.uniform2f(u.rest, restX, restY);
            gl.uniform1f(u.lens, lens);
            gl.uniform1f(u.seconds, s.t);
            gl.uniform1f(u.depth, s.depth);
            gl.uniform1f(u.dusk, s.dusk);
            gl.uniform1f(u.which, s.which);
            gl.uniform1f(u.held, s.held);
            gl.uniform1f(u.released, s.stone.on ? 1 : 0);
            gl.uniform4f(u.falling, s.stone.x, s.stone.y,
                         s.stone.z, s.stone.turn);
            gl.uniform1f(u.splash, s.splash);
            gl.uniform1f(u.power, s.power);
            gl.uniform1f(u.motion, S.calm ? 0 : 1);
            quad(gl);
        }
    };
}