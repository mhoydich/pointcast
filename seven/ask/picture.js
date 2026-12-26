import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
out vec4 frag;
${GLSL}
`;

const geometry = `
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

// A section through the quarter-round worn into the inner shoulder.
// v follows the stone continuously from the top to the inside face.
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
    return (.013*exp(-f*f*340.)+.008*exp(-g*g*620.))
           *exp(-v*v*81.);
}
`;

const carveSource = header + geometry + `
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
    float nextId=h21(vec2(mod(j+1.,count),row));
    float slope=rim?.017:.031;
    l+=slope*v*(h21(vec2(mod(j,count),row+3.))-.5);
    r-=slope*v*(h21(vec2(mod(j+1.,count),row+3.))-.5);

    float chip=n3(p*38.+3.4)-.5;
    float grit=n3(p*133.)-.5;
    float broken=.008*chip+.0035*grit;
    float side=min(l,r)+broken;
    seam+=.008*(n3(p*29.-17.)-.5)+.003*grit;
    float d=min(side,seam);
    float packing=0.;

    if(!rim && id>.69) {
        float b=z-lo;
        float edge=.021+.009*sin(l*28.+id*17.)+.005*chip;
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
    float width=rim?.025+.014*id:.018+.017*id;
    float bevel=1.-smoothstep(-.002,width,d);
    float gap=1.-smoothstep(-.003,.006,d);
    float black=1.-smoothstep(-.005,.0015,d);

    float height=.006+.037*id*id+.010*id
                +.013*(coarse-.5)+.014*(fracture-.5)
                +.003*grit+.008*v*(id-.5);
    height+=bevel*(.013+.010*coarse)+gap*.024+black*.012;
    height+=.012*packing;

    if(rim) {
        height=.004+.012*id+.005*(coarse-.5)
              +mix(.009,.0024,wear)*(fracture-.5)
              +.0014*grit+.006*v*(nextId-.5)
              +.014*bevel+.032*gap+.013*black;
        height+=rope(a,z)+.004*exp(-pow(abs(z+.105)*12.,2.));
        float outer=z+rimEnd(a);
        height+=.022*(1.-smoothstep(-.006,.042,outer));
    }

    // Growth follows retained moisture in the beds and the upper ledges.
    float damp=rockNoise(p*8.8+36.);
    float ledge=1.-smoothstep(.002,.045,abs(z-lo-.012));
    float growth=smoothstep(.49,.68,damp+.135*bevel+.105*ledge
                  +.09*(fracture-.5)-.054);
    growth*=smoothstep(.085,.28,z)*(1.-smoothstep(.94,2.12,z));
    growth*=1.-.84*black;
    height-=growth*(.004+.008*fracture);

    float cavity=(1.-.72*gap)*(1.-.73*black);
    float tone=.69+.37*id+.31*(fracture-.5)
              +.21*(coarse-.5)+.093*grit;
    frag=vec4(clamp(height/.115,0.,1.),clamp(tone*.72,0.,1.),
              cavity,growth);
}
`;

const lightSource = header + geometry + `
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
    float sky=clamp(.57+.31*n.z+.32*direct,.14,1.19);

    float bank=0.;
    for(int i=1;i<=4;i++) {
        float j=float(i);
        float reach=.007*j*j;
        float h=stoneAt(uv-vec2(.00075*j,reach/SPAN)).r*.115;
        bank=max(bank,(m.r*.115-h-.002)/(reach+.007));
    }
    float ao=m.b*(1.-.52*clamp(bank,0.,1.));
    float broad=n3(p*6.7-21.);
    float fines=rockNoise(p*36.5);
    float dust=n3(p*184.);
    float iron=smoothstep(.55,.83,n3(p*vec3(13.,13.,2.1)+15.)
                        +.17*(fines-.5));
    float run=sin(t*5.+.21*sin(3.*z)+.073*sin(t*27.));
    float lime=smoothstep(.58,.84,n3(p*vec3(27.,27.,2.6)-3.)
                       +.17*(fines-.5))*exp(-run*run*13.);
    vec3 mineral=mix(vec3(.88,.91,.99),vec3(1.09,.985,.85),broad);
    mineral=mix(mineral,vec3(1.16,.77,.54),iron*.46);
    mineral=mix(mineral,vec3(1.29,1.25,1.16),lime*.68);
    mineral*=m.g/.72*(.935+.13*dust);

    float wet=smoothstep(.5,2.35,z)*(.36+.64*broad);
    float shine=pow(max(0.,n.z*.77+direct*.36),7.);
    vec3 value=mineral*sky*(1.-.37*wet);
    value+=vec3(.38,.46,.54)*wet*shine;
    float polish=exp(-pow(abs(z+.041)*8.,2.));
    value+=vec3(.14,.14,.16)*polish*pow(direct,5.);

    vec3 plant=mix(vec3(.25,.32,.145),vec3(.48,.57,.272),fines);
    plant*=.78+.22*sky+.12*(dust-.5);
    value=mix(value,plant,m.a*.93);
    value*=ao;

    if(z>.015 && z<2.24) {
        vec2 q=vec2(fract(a-.004),(z-.114)/2.25);
        vec2 e=vec2(.0017,.0048);
        float shade=texture(fern,q).a*.28;
        shade+=texture(fern,q+e).a*.18;
        shade+=texture(fern,q-e).a*.18;
        shade+=texture(fern,q+vec2(e.x,-e.y)).a*.18;
        shade+=texture(fern,q+vec2(-e.x,e.y)).a*.18;
        value*=1.-.65*shade;
    }

    frag=vec4(sqrt(clamp(value*.49,0.,1.)),m.r);
}
`;

const imageSource = header + geometry + `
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
    return mix(vec3(.00148,.00161,.00252),
               vec3(.00067,.00088,.00158),dusk)
           *(.82+.18*exp(-.10*max(0.,z)));
}

vec3 illumination(vec3 material,float z,float v,vec2 radial) {
    float q=max(z,0.)/R;
    float aperture=inversesqrt(1.+q*q);
    float direct=aperture*aperture*aperture;
    float bounce=aperture*aperture;
    float west=.5+.5*dot(radial,vec2(.949,-.315));
    float upper=1.-smoothstep(-.082,.083,v);
    float warm=mix(west,1.-west,upper*.78);
    vec3 cool=vec3(.78,.79,1.045);
    vec3 rose=vec3(1.19,.911,.795);
    vec3 evening=mix(cool,rose,warm);
    evening=mix(evening,vec3(.325,.402,.711),dusk);
    vec3 reflected=mix(vec3(.76,.60,.55),vec3(.30,.35,.56),dusk);
    vec3 light=evening*(.103+.044*upper)*direct
              +reflected*.014*bounce;
    vec3 c=material*light;
    c+=bottomLight(z)*(.37+.63*material);
    return c;
}

vec3 earth(vec2 p,float a,float radius) {
    float patchy=rockNoise(vec3(p*15.,4.));
    float seed=n2(p*117.);
    vec2 tuft=p*159.;
    vec2 cell=floor(tuft);
    vec2 f=fract(tuft)-.5;
    vec2 dir=h22(cell)*2.-1.;
    dir/=max(.001,length(dir));
    float blade=1.-smoothstep(.035,.17,abs(dot(f,vec2(-dir.y,dir.x))));
    blade*=smoothstep(-.45,.25,dot(f,dir))*smoothstep(.32,.63,seed);
    float distanceFromRim=radius-R-rimEnd(a);
    float occlusion=.46+.54*smoothstep(.0,.155,distanceFromRim);
    vec3 soil=mix(vec3(.021,.016,.015),vec3(.042,.035,.028),patchy);
    vec3 grass=mix(vec3(.022,.027,.014),vec3(.047,.052,.027),seed);
    vec3 c=mix(soil,grass,clamp(.85*blade+.36*patchy,0.,1.));
    c*=occlusion*(.76+.36*seed);
    return c*mix(vec3(.92,.87,1.),vec3(.30,.37,.59),dusk);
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
        float speed=1.13;
        float travelled=age*speed;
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
    float edge=.956+.009*sin(theta*7.+.5)+.006*sin(theta*17.);
    float aa=max(.006,pixel*.53);
    float lip=smoothstep(edge-aa,edge+aa,r);
    return mix(c,bottomLight(depth)*1.45,lip);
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
    return c/(1.+q*q)+bottomLight(z)*.39;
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
    vec2 surface=vec2(0.);

    if(boundary<-.85) {
        colour=mirrorWater(floorPoint,waterPixel);
    } else {
        float wallT=cylinder(ray,R);
        float first=max(EYE,wallT);
        float lod=clamp(log2(max(1.,first*395./lens)),0.,6.);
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
            surface=ground;
        } else {
            float low=first;
            float high=first;
            bool found=false;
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
            travel=high;
            surface=eye+ray*travel;
            float a=angleOf(surface);
            float side=length(surface)-R;
            float down=travel-EYE;
            float v=section(side,down);
            vec2 radial=surface/max(.001,length(surface));
            float slope=max(1.,travel/1.14);
            float mip=clamp(lod+.52*log2(slope),0.,7.);
            vec4 texel=textureLod(masonry,wallUV(a,v),mip);
            vec3 material=texel.rgb*texel.rgb/.49;
            colour=illumination(material,down,v,radial);

            if(outside>.001) {
                vec3 soil=earth(ground,angleOf(ground),length(ground));
                colour=mix(colour,soil,outside);
            }

            if(down<2.6) {
                float plantT=cylinder(ray,R-.067);
                float plantZ=plantT-EYE;
                if(plantZ>0. && plantZ<2.25 && plantT<travel) {
                    vec2 lp=eye+ray*plantT;
                    vec2 q=vec2(fract(angleOf(lp)),plantZ/2.25);
                    vec4 leaf=textureLod(fern,q,clamp(lod,0.,4.));
                    vec3 green=illumination(leaf.rgb*vec3(.77,.87,.56),
                                            plantZ,plantZ,radial);
                    colour=mix(colour,green*1.24,leaf.a);
                }
            }
        }

        if(boundary<.85) {
            vec3 reflection=mirrorWater(floorPoint,waterPixel);
            colour=mix(reflection,colour,smoothstep(-.85,.85,boundary));
        }
    }

    float seed=h11(which+91.07);
    float lift=clamp(held,0.,1.);
    vec2 place=mix(rest,vec2(.004,-.002),lift);
    float z=mix(-.011,-1.119,lift);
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

    if(z<min(depth,8.) && distanceToEye<travel+.027) {
        vec2 delta=(pixel-position)/max(.001,size);
        float angle=-.42+.73*seed+.26*turn;
        float c=cos(angle),s=sin(angle);
        vec2 p=mat2(c,-s,s,c)*delta;
        float ratio=.713+.099*seed+.056*sin(2.*turn);
        p.y/=ratio;
        p.x*=1.+.115*p.y;
        float rr=dot(p,p);
        float softness=lift*lift*(1.-released);
        float aa=(1.46+2.8*softness)/max(1.,size);
        if(rr<1.+aa) {
            float nz=sqrt(max(0.,1.-rr));
            vec2 xy=mat2(c,s,-s,c)*vec2(p.x,p.y/ratio);
            vec3 n=normalize(vec3(xy,max(.002,nz*1.29)));
            vec3 pebble=pebbleLight(n,vec3(p,nz),seed,turn,z,
                                    .011*softness+.32/max(size,1.));
            float coverage=1.-smoothstep(1.-aa,1.+aa,rr);
            coverage*=1.-smoothstep(4.3,7.8,z);
            colour=mix(colour,pebble,coverage);
        }
    }

    frag=vec4(dither(film(max(colour,vec3(0.))),pixel),1.);
}
`;

// Each plant is drawn in surface coordinates. Its mask is used twice,
// once on the forward leaf surface and once for the shadow below it.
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
    const light = program(gl, SCREEN, lightSource, 'ask / dressing');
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
    light.use();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, raw.tex);
    gl.uniform1i(light.u.carve, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fern);
    gl.uniform1i(light.u.fern, 1);
    quad(gl);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, masonry);
    gl.generateMipmap(gl.TEXTURE_2D);
    raw.free();
    gl.deleteProgram(carve.p);
    gl.deleteProgram(light.p);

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
        focal = .5 * h / Math.tan((tall ? 25 : 23) * Math.PI / 180);
        lens = focal * zoom;

        // The resting place is fixed in metres, even as the eye moves.
        const radius = .683;
        const availableX = Math.max(.055, (w - cx) * 1.439 / focal - .073);
        const preferredX = tall ? .218 : .466;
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
            zoom = 1 + 1.4 * gaze * gaze * (3 - 2 * gaze);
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