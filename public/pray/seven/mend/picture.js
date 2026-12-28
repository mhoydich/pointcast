import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;

const kiln = header + `
in vec2 uv;
out vec4 colour;
${GLSL}

vec2 site(vec2 p) {
  return .09+.82*h22(mod(p,32.));
}
void main() {
  vec2 t=uv*6.283185307;
  vec2 p=uv*32.+.12*sin(t.yx*vec2(7.,9.))
                    +.039*sin(t*vec2(23.,29.));
  vec2 cell=floor(p), f=fract(p);
  float a=9., b=9.;
  for(int j=-1;j<=1;j++) {
    for(int i=-1;i<=1;i++) {
      vec2 k=vec2(float(i),float(j));
      vec2 d=k+site(cell+k)-f;
      float r=dot(d,d);
      b=min(b,max(a,r));
      a=min(a,r);
    }
  }
  float line=1.-smoothstep(.002,.035,sqrt(max(0.,b))-sqrt(max(0.,a)));
  vec3 q=vec3((1.+.36*cos(t.y))*cos(t.x),
              (1.+.36*cos(t.y))*sin(t.x),.36*sin(t.y));
  float glass=.67*n3(q*5.1)+.24*n3(q*13.7)+.09*n3(q*32.);
  vec2 s=uv*43.;
  vec2 h=h22(mod(floor(s),43.));
  float iron=(1.-smoothstep(.018,.078,length(fract(s)-(.18+.64*h))))
            *smoothstep(.949,.989,h.x);
  colour=vec4(line,glass,h21(gl_FragCoord.xy),iron);
}`;

const vertex = header + `
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normalIn;
layout(location=2) in vec2 st;
layout(location=3) in vec3 detail;
uniform mat3 rotation;
uniform vec3 origin, centre, eye, forwardEye, upEye;
uniform vec2 lens, slope;
uniform int shadowPass;
out vec3 world, localP, N, info;
out vec2 coord;

void main() {
  world=rotation*(pos-origin)+centre;
  N=rotation*normalIn;
  localP=pos;
  coord=st;
  info=detail;
  if(shadowPass==1) {
    vec2 g=world.xz+slope*world.y;
    gl_Position=vec4((g-vec2(1.,3.))/20.,1.-(world.y+.5)/16.,1.);
  } else {
    vec3 d=world-eye;
    float z=dot(d,forwardEye);
    gl_Position=vec4(d.x*lens.x,dot(d,upEye)*lens.y,
                     1.002002*z-2.002002,z);
  }
}`;

const shadowFrag = header + `
in vec3 world;
out vec4 colour;
void main() {
  float h=clamp((world.y+.5)/32.,0.,.9999);
  vec2 v=fract(h*vec2(1.,255.));
  v.x-=v.y/255.;
  colour=vec4(v,0.,1.);
}`;

const light = `
uniform sampler2D shadeMap, ware;
uniform vec3 eye;
uniform vec2 slope;
uniform float late;

vec3 sunDir() {
  return normalize(vec3(-slope.x,1.,-slope.y));
}
vec3 sunlight() {
  return mix(vec3(1.19,.885,.575),vec3(1.25,.767,.409),late);
}
float pane(vec3 p) {
  vec2 g=p.xz+slope*p.y;
  vec2 q=vec2(g.x+.46*g.y,g.y-.32*g.x);
  float pen=.43+.014*max(0.,p.y);
  float frame=(1.-smoothstep(16.-pen,16.+pen,abs(q.x-2.)))
             *(1.-smoothstep(13.-pen,13.+pen,abs(q.y-.6)));
  float bar=smoothstep(.19,.19+pen,abs(q.x+6.7))
           *smoothstep(.16,.16+pen,abs(q.y-6.1));
  return frame*(.055+.945*bar);
}
float heightAt(vec2 u) {
  return dot(texture(shadeMap,u).rg,vec2(32.,32./255.))-.5;
}
float visibility(vec3 p,float bias) {
  vec2 u=(p.xz+slope*p.y-vec2(1.,3.))/40.+.5;
  if(any(lessThan(u,vec2(.002)))||any(greaterThan(u,vec2(.998)))) return 1.;
  float rise=max(0.,heightAt(u)-p.y);
  float radius=.044+.054*rise;
  float sum=0.;
  vec2 d=vec2(.7071);
  for(int k=0;k<12;k++) {
    float r=sqrt((float(k)+.5)/12.);
    float h=heightAt(u+d*r*radius/40.);
    sum+=smoothstep(-.035,.035,p.y+bias-h);
    d=mat2(-.737369,.67549,-.67549,-.737369)*d;
  }
  return sum/12.;
}

// The window subtends a large angle at the table. The shade below its
// sill and the pale reveal beside it are especially legible in the gold.
vec3 room(vec3 p,vec3 r,float rough) {
  vec3 l=sunDir();
  vec3 side=normalize(cross(vec3(0.,1.,0.),l));
  vec3 vertical=cross(l,side);
  float facing=dot(r,l);
  vec2 q=vec2(dot(r,side),dot(r,vertical))/max(.14,facing);
  q+=vec2(.011*p.z,.008*p.y-.04);
  float w=.028+rough*rough*1.32;
  vec2 rect=1.-smoothstep(vec2(.51,.67)-w,vec2(.51,.67)+w,abs(q));
  vec2 mullion=smoothstep(vec2(.015)-w*.35,vec2(.022)+w,
                           abs(q-vec2(-.09,.11)));
  float glass=rect.x*rect.y*mix(.12,1.,mullion.x*mullion.y)
             *smoothstep(.24,.67,facing);
  float sky=smoothstep(-.24,.39,r.y);
  vec3 e=mix(vec3(.046,.027,.014),vec3(.235,.21,.178),sky);
  e+=vec3(.19,.152,.113)*smoothstep(.15,.95,-r.z)*sky;
  e+=vec3(.19,.156,.112)*smoothstep(.38,.94,facing)*sky;
  e+=sunlight()*glass*(6.4-rough*3.1);
  return e;
}
float highlight(vec3 n,vec3 v,vec3 l,float rough) {
  vec3 h=v+l;
  h*=inversesqrt(max(dot(h,h),.0001));
  float nh=clamp(dot(n,h),0.,1.);
  float a=max(.025,rough*rough);
  float b=1.+nh*nh*(a*a-1.);
  return a*a/max(.00001,3.14159265*b*b);
}
`;

const tableFrag = header + `
in vec2 uv;
out vec4 colour;
${GLSL}
${light}
uniform vec3 upEye, forwardEye;
uniform vec2 lens;
uniform vec3 contact[5];

vec3 plaster(vec3 p) {
  vec2 a=p.xy;
  float dust=.65*n2(a*.42)+.26*n2(a*1.9)+.09*n2(a*6.1);
  float shaft=1.-smoothstep(3.4,7.9,abs(p.x+.79*p.y-2.));
  float height=smoothstep(-1.,6.,p.y);
  vec3 c=vec3(.042,.032,.024)*(.76+.34*dust);
  c+=vec3(.048,.033,.019)*shaft*height;
  return c*(.44+.56*smoothstep(-.7,3.6,p.y));
}
void main() {
  vec2 q=(uv*2.-1.)/lens;
  vec3 ray=normalize(forwardEye+vec3(q.x,0.,0.)+q.y*upEye);
  float t=eye.y/max(.001,-ray.y);
  vec3 p=eye+ray*t;
  float wallT=(eye.z+19.)/max(.001,-ray.z);
  vec3 wallP=eye+ray*wallT;
  float joinY=wallP.y+.055*n2(wallP.xy*.23);
  vec3 c;
  if(joinY>1.1) {
    c=plaster(wallP);
  } else {
    vec2 a=vec2(p.x+.15*p.z,p.z-.15*p.x);
    float board=floor((a.y+2.1)/8.8);
    float joint=abs(fract((a.y+2.1)/8.8+.5)-.5)*8.8;
    a.x+=h11(board+42.)*31.;
    float broad=n2(a*vec2(.054,.27));
    float bend=.37*broad+.082*n2(a*vec2(.18,1.15));
    float y=a.y+bend;
    float rings=n2(vec2(a.x*.13,y*6.));
    float fibre=n2(vec2(a.x*.78,y*53.));
    float pores=n2(vec2(a.x*2.6,y*102.));
    float fine=1.-smoothstep(.009,.037,fwidth(y));
    float grain=.72+.32*broad+.16*rings
               +fine*(.13*(fibre-.5)+.09*(pores-.5));
    grain*=.91+.12*h11(board+15.);
    grain*=.46+.54*smoothstep(.005,.045,joint);
    float occlusion=1.;
    for(int i=0;i<5;i++) {
      vec3 b=contact[i];
      vec2 d=p.xz-b.xz;
      float r=i==0?2.65:2.18;
      float h=max(0.,b.y);
      occlusion*=1.-.51*exp(-dot(d,d)/(r*r+.8*h))*exp(-.42*h);
    }
    float direct=pane(p)*visibility(p,.027);
    vec3 wood=vec3(.043,.023,.012)*grain;
    vec3 v=-ray;
    vec3 n=normalize(vec3(.008*(rings-.5),1.,
                           .035*(fibre-.5)*fine+.018*(broad-.5)));
    vec3 reflected=room(p,reflect(ray,n),.55);
    float fres=.022+.19*pow(max(0.,1.-v.y),5.);
    c=wood*(vec3(.265,.245,.225)*occlusion+sunlight()*.94*direct);
    c+=reflected*fres*(.15+.12*rings)*occlusion;
    c+=sunlight()*.004*highlight(n,v,sunDir(),.49)*direct;
    c*=.71+.29*smoothstep(-19.,-11.,p.z);
    c=mix(c,plaster(wallP),smoothstep(-.69,.89,joinY));
  }
  colour=vec4(dither(film(max(c,vec3(0.))),gl_FragCoord.xy),1.);
}`;

const wareFrag = header + `
in vec3 world,localP,N,info;
in vec2 coord;
out vec4 colour;
${GLSL}
${light}
uniform vec3 source;
uniform float flow,cured,reach;
uniform int metal;

float drip(vec2 radial,vec2 axis,float y,float endY,float width) {
  float d=length(radial-axis);
  float tail=1.-smoothstep(width*.5,width*1.6,d);
  float tip=length(vec2(d*5.8,(y-endY)*.63));
  return max(tail*smoothstep(endY,endY+.72,y),
             .88*(1.-smoothstep(.09,.34,tip)));
}

void main() {
  vec3 n=N*inversesqrt(max(dot(N,N),.00001));
  vec3 v=eye-world;
  v*=inversesqrt(max(dot(v,v),.00001));
  if(dot(n,v)<0.) n=-n;
  vec3 l=sunDir(),sun=sunlight();
  float direct=pane(world)*visibility(world+n*.044,.08);
  vec3 c;
  if(metal==1) {
    if(flow<.9999&&length(localP-source)>flow*reach) discard;
    float along=coord.x;
    float edge=abs(coord.y);
    float drag=n2(vec2(along*3.1,coord.y*23.));
    float brush=n2(vec2(along*13.7,coord.y*5.1));
    float wet=1.-cured;
    float rough=.228+.095*drag+.033*brush-.032*wet;
    n=normalize(n+.022*(drag-.5)*vec3(.7,1.,-.4));
    float nv=clamp(dot(n,v),0.,1.);
    float nl=max(0.,dot(n,l));
    vec3 F=mix(vec3(1.,.77,.34),vec3(1.),pow(1.-nv,5.));
    vec3 r=reflect(-v,n);
    vec3 reflected=room(world,r,rough);
    float glint=min(9.,highlight(n,v,l,rough));
    vec3 gold=F*(reflected*(.86+.19*direct)
             +vec3(.252,.188,.083)
             +sun*direct*(.19*nl+.16*glint));
    gold*=.95+.10*brush+.14*wet;
    float lacquer=smoothstep(.875,.995,edge+.021*(drag-.5));
    c=mix(gold,vec3(.124,.035,.012)*(.72+direct),lacquer);
  } else {
    float raw=info.x,inside=info.y,lip=info.z;
    float y=localP.y;
    float radius=length(localP.xz);
    vec2 radial=localP.xz/max(.001,radius);

    // Thirty-two centimetres round the pot, four complete repeats.
    // Across the floor the glaze is sampled in the plane of the clay.
    float wall=smoothstep(2.65,4.85,radius);
    vec4 side=texture(ware,coord/8.);
    vec4 floorGlass=texture(ware,localP.xz/8.+vec2(.31,.17));
    vec4 glaze=mix(floorGlass,side,wall);
    float cloud=n3(localP*.43+vec3(8.1,3.7,1.2))-.5;
    float soft=n3(localP*1.45+vec3(5.,2.,7.))-.5;
    float grit=glaze.b-.5;
    float footLine=1.10+.15*n3(localP*.95)+.059*n3(localP*4.6);
    float bare=max(raw,(1.-inside)*(1.-smoothstep(footLine-.024,
                                                    footLine+.04,y)));
    float runs=drip(radial,vec2(-.6,.8),y,2.12,.082)
              +drip(radial,vec2(.8,.6),y,3.26,.059)
              +drip(radial,vec2(-.28,-.96),y,2.54,.105);
    float pool=.225+.27*cloud+.065*soft+.09*(glaze.g-.5);
    pool+=inside*(.16+.51*(1.-smoothstep(1.05,3.15,y)));
    pool+=(1.-inside)*(.32*runs+.26*exp(-pow(abs(y-6.94)*2.48,2.)));
    pool=clamp(pool,0.,1.);
    float iron=smoothstep(.48,.96,lip+.072*soft+.035*grit);
    vec3 body=mix(vec3(.542,.633,.518),vec3(.177,.319,.283),pool);
    body*=1.-.115*glaze.r;
    body=mix(body,vec3(.158,.067,.025)*(.96+.13*cloud),iron);
    body=mix(body,vec3(.105,.048,.017),.75*glaze.a);
    vec3 clay=mix(vec3(.363,.224,.126),vec3(.66,.475,.292),raw);
    clay*=.99+.13*soft+.21*grit;
    clay*=1.-.28*smoothstep(.84,.995,glaze.b);
    body=mix(body,clay,bare);

    vec3 dx=dFdx(world),dy=dFdy(world);
    vec3 tangent=cross(dy,n),bitangent=cross(n,dx);
    float det=dot(dx,tangent);
    float relief=.00055*glaze.g+.00012*glaze.r+.0022*soft
                +bare*(.0039*glaze.b+.0019*glaze.g);
    vec3 bump=tangent*dFdx(relief)+bitangent*dFdy(relief);
    n=normalize(n-sign(det)*bump/max(abs(det),.00001));
    float nl=max(0.,dot(n,l));
    float nv=clamp(dot(n,v),0.,1.);
    float cavity=mix(1.,.58+.42*smoothstep(1.1,7.5,y),inside);
    float floorShade=.66+.34*smoothstep(0.,1.3,world.y);
    vec3 diffuse=mix(vec3(.139,.109,.082),vec3(.39,.435,.423),
                     .5+.5*n.y)*cavity*floorShade;
    diffuse+=vec3(.085,.046,.024)*max(0.,-n.y)*floorShade;
    diffuse+=sun*direct*(.835*nl+.035);
    diffuse+=sun*lip*.115*max(0.,dot(-n,l))*direct;
    float rough=mix(.263+.042*pool+.027*glaze.g,.83,bare);
    float fres=.046+.954*pow(1.-nv,5.);
    vec3 reflected=room(world,reflect(-v,n),rough);
    vec3 spec=reflected*fres*(.67+.33*direct)*cavity;
    spec+=sun*min(4.,highlight(n,v,l,rough))*direct*nl*.025;
    c=body*diffuse+spec*(1.-.945*bare);
  }
  colour=vec4(dither(film(max(c,vec3(0.))),gl_FragCoord.xy),1.);
}`;

const PI=Math.PI, TAU=2*PI;
const {sin,cos,exp}=Math;
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,s)=>a.map(v=>v*s);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],
  a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>mul(a,1/Math.max(1e-9,Math.hypot(...a)));
const mix=(a,b,t)=>a+(b-a)*t;
const point=a=>({x:a[0],y:a[1],z:a[2]});

function random(seed) {
  let x=2166136261;
  for(const c of String(seed)) x=Math.imul(x^c.charCodeAt(0),16777619);
  return ()=>{
    x^=x<<13; x^=x>>>17; x^=x<<5;
    return (x>>>0)/4294967296;
  };
}

function matrix(m,y,x,z) {
  const a=cos(y),b=sin(y),c=cos(x),d=sin(x),e=cos(z),f=sin(z);
  m[0]=a*e+b*d*f; m[1]=c*f; m[2]=-b*e+a*d*f;
  m[3]=-a*f+b*d*e; m[4]=c*e; m[5]=b*f+a*d*e;
  m[6]=b*c; m[7]=-d; m[8]=a*c;
}

function multiply(out,a,b) {
  for(let j=0;j<9;j+=3) {
    const x=b[j],y=b[j+1],z=b[j+2];
    out[j]=a[0]*x+a[3]*y+a[6]*z;
    out[j+1]=a[1]*x+a[4]*y+a[7]*z;
    out[j+2]=a[2]*x+a[5]*y+a[8]*z;
  }
}

function mesh(gl) {
  const vertices=[],indices=[];
  const vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();
  return {
    vertex(p,n,u,v,r=0,i=0,l=0) {
      const k=vertices.length/11;
      vertices.push(...p,...n,u,v,r,i,l);
      return k;
    },
    face(a,b,c,d) { indices.push(a,b,c,a,c,d); },
    finish() {
      this.data=new Float32Array(vertices);
      this.ids=new Uint32Array(indices);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER,vb);
      gl.bufferData(gl.ARRAY_BUFFER,this.data,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,this.ids,gl.STATIC_DRAW);
      for(let i=0;i<4;i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,44,[0,12,24,32][i]);
      }
      gl.bindVertexArray(null);
      vertices.length=indices.length=0;
    },
    draw() {
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES,this.ids.length,gl.UNSIGNED_INT,0);
    },
    free() {
      gl.deleteBuffer(vb);gl.deleteBuffer(ib);gl.deleteVertexArray(vao);
    }
  };
}

// A crack changes direction only a few times. Each span has its own
// curvature. The small displacement at a chip is shared by both faces.
function fracture(rnd,n,amplitude,chip) {
  const spans=3+Math.floor(rnd()*3), knots=[0],values=[],bows=[];
  for(let k=1;k<spans;k++) knots.push((k+(rnd()-.5)*.4)/spans);
  knots.push(1);
  for(let k=0;k<=spans;k++) {
    values.push((rnd()-.5)*amplitude);
    bows.push((rnd()-.5)*amplitude*.53);
  }
  const out=[],at=.18+.64*rnd(),sign=rnd()<.5?-1:1;
  let k=0,small=0;
  for(let j=0;j<=n;j++) {
    const t=j/n;
    while(k<spans-1&&t>knots[k+1]) k++;
    const f=(t-knots[k])/(knots[k+1]-knots[k]);
    small=.68*small+.012*(rnd()-.5);
    const nick=chip?sign*.067*Math.max(0,1-Math.abs(t-at)*25):0;
    out.push(mix(values[k],values[k+1],f)+4*f*(1-f)*bows[k]+small+nick);
  }
  return out;
}

function breakBowl(gl,seed) {
  const rnd=random(seed),parts=[],joins=[];
  const count=224,rows=40,width=32,start=48,stop=start+4*width;
  const phase=(rnd()-.5)*.32;
  const angle=i=>(i-count/2)*TAU/count+phase;
  const drift=[],low=[],corners=[];
  for(let i=0;i<5;i++) {
    parts.push({mesh:mesh(gl),near:new Set(),sum:[0,0,0],n:0,
      m:new Float32Array(9),p:new Float32Array(3)});
    const line=fracture(rnd,rows,.74,i===1||i===4);
    const lean=(rnd()-.5)*1.45,offset=(rnd()-.5)*.48;
    drift.push(line.map((v,j)=>(v+lean*(j/rows-.5)+offset)/5.9));
    corners.push(2.93+.33*cos(i*1.74+.4)+(rnd()-.5)*.44);
  }
  for(let k=0;k<4;k++) {
    const line=fracture(rnd,width,.47,k===2);
    for(let j=0;j<=width;j++) {
      const f=j/width;
      low[start+k*width+j]=mix(corners[k],corners[k+1],f)
        +line[j]-mix(line[0],line[width],f);
    }
  }
  for(let i=0;i<=count;i++) {
    if(i<start) low[i]=mix(2.94,corners[0],i/start);
    if(i>stop) low[i]=mix(corners[4],2.94,(i-stop)/(count-stop));
  }

  function theta(i,j) {
    if(i<start) return angle(i)+drift[0][j]*i/start;
    if(i>=stop) return angle(i)+drift[4][j]*(count-i)/(count-stop);
    const k=Math.floor((i-start)/width),f=(i-start)/width-k;
    return angle(i)+mix(drift[k][j],drift[k+1][j],f);
  }

  function radius(y) {
    const u=Math.max(0,y-1.5);
    return 5.948-1.276*exp(-1.43*u)-.105*exp(-.67*(y-4.88)**2)
      +.268*exp(-2.31*(7.56-y)**2);
  }
  function thickness(t,y) {
    return .473+.024*sin(3*t+.47*y)+.016*cos(2.2*y+t);
  }
  function rim(t) {
    return 7.6+.131*sin(2*t+.56)+.061*cos(5*t-.7)+.025*sin(9*t);
  }
  function form(t,y,r) {
    const f=Math.min(1,Math.max(0,(y-.42)/2.75));
    const w=f*(.073*sin(3*t+.42)+.037*cos(5*t+y*.39)
             +.032*sin(2*t-y*.2)+.009*sin(11*t+y));
    return [(r+w)*sin(t)+.045*f*sin(y*.51),y,
            (r+w)*cos(t)+.032*f*cos(y*.7)];
  }
  function surface(t,y,inside) {
    return form(t,y,radius(y)-(inside?thickness(t,y):0));
  }
  function make(i,j,inside) {
    const t=theta(i,j),y=mix(low[i],rim(t)-.174,j/rows);
    const p=surface(t,y,inside);
    const du=sub(surface(t+.002,y,inside),surface(t-.002,y,inside));
    const dv=sub(surface(t,y+.008,inside),surface(t,y-.008,inside));
    const n=unit(cross(du,dv));
    return {p,n:inside?mul(n,-1):n,u:t*32/TAU,v:y,i:inside,
      l:j===rows?.64:j===rows-1?.23:0};
  }

  const grid=[],lips=[];
  for(let i=0;i<=count;i++) {
    const col=[];
    for(let j=0;j<=rows;j++) col.push([make(i,j,0),make(i,j,1)]);
    grid.push(col);
    const pair=col[rows],t=theta(i,rows),lip=[];
    for(let j=0;j<=10;j++) {
      const k=PI*j/10,f=(1-cos(k))*.5;
      const p=add(mul(pair[0].p,1-f),mul(pair[1].p,f));
      p[1]+=.174*sin(k);
      const n=unit([sin(t)*cos(k),1.36*sin(k),cos(t)*cos(k)]);
      lip.push({p,n:j===0?pair[0].n:j===10?pair[1].n:n,
        u:t*32/TAU,v:p[1],i:f,l:.64+.36*sin(k)});
    }
    lips.push(lip);
  }

  const outer=[
    [0,.32],[1.45,.32],[1.87,.29],[1.99,.225],[2.035,.064],
    [2.085,0],[2.34,0],[2.405,.054],[2.433,.37],[2.48,.514],
    [2.63,.605],[2.94,.65],[3.28,.709],[3.6,.796],[3.92,.919],
    [4.195,1.071],[4.426,1.242],[4.59,1.407],[4.672,1.5]
  ];
  const inner=[
    [0,.889],[1.16,.884],[1.93,.89],[2.48,.931],[2.93,1.005],
    [3.26,1.095],[3.59,1.21],[3.88,1.344],[4.19,1.5]
  ];
  function base(i,inside) {
    const t=theta(i,0),a=(inside?inner:outer).slice();
    for(let k=1;k<=12;k++) {
      const y=mix(1.5,low[i],k/12);
      a.push([radius(y)-(inside?thickness(t,y):0),y]);
    }
    const list=[];
    for(let k=0;k<a.length-1;k++) {
      const [r,y]=a[k],before=a[Math.max(0,k-1)],after=a[k+1];
      const dy=after[1]-before[1],dr=after[0]-before[0];
      let n=unit([dy*sin(t),-dr,dy*cos(t)]);
      if(inside) n=mul(n,-1);
      let p=form(t,y,r);
      if(k===0) { p=[0,y,0]; n=[0,inside?1:-1,0]; }
      list.push({p,n,u:t*32/TAU,v:y,i:inside,l:0});
    }
    list.push(grid[i][0][inside]);
    return list;
  }
  function put(m,a) { return m.vertex(a.p,a.n,a.u,a.v,0,a.i,a.l); }
  function strip(m,a,b) {
    let prev;
    for(let j=0;j<a.length;j++) {
      const x=put(m,a[j]),y=put(m,b[j]);
      if(j) m.face(prev,prev+1,y,x);
      prev=x;
    }
  }

  let bottom0=base(0,0),bottom1=base(0,1);
  for(let i=0;i<count;i++) {
    const id=i>=start&&i<stop?1+Math.floor((i-start)/width):0;
    const p=parts[id],m=p.mesh;
    for(let side=0;side<2;side++) {
      strip(m,grid[i].map(a=>a[side]),grid[i+1].map(a=>a[side]));
    }
    const b0=base(i+1,0),b1=base(i+1,1);
    strip(parts[0].mesh,bottom0,b0);
    strip(parts[0].mesh,bottom1,b1);
    bottom0=b0;bottom1=b1;
    strip(m,lips[i],lips[i+1]);
    for(let j=0;j<=rows;j++) {
      p.sum=add(p.sum,add(grid[i][j][0].p,grid[i][j][1].p));
      p.n+=2;
    }
  }

  function bead(m,path,offset) {
    let length=offset;
    for(let k=0;k<path.length;k++) {
      const here=path[k],n=here.n;
      const before=path[Math.max(0,k-1)].p;
      const after=path[Math.min(path.length-1,k+1)].p;
      const tangent=unit(sub(after,before));
      const across=unit(cross(n,tangent));
      if(k) length+=Math.hypot(...sub(here.p,before));
      const w=.131+.009*sin(length*3.2)+.005*sin(length*7.1+.3);
      const tilt=.058*sin(length*4.1)+.032*sin(length*9.3);
      for(let j=0;j<=12;j++) {
        const f=j/6-1,arc=f*1.49;
        const p=add(here.p,add(mul(across,w*sin(arc)),
                                mul(n,.009+.091*cos(arc))));
        const normal=unit(add(mul(n,cos(arc+tilt)),
                              mul(across,.82*sin(arc+tilt))));
        const ix=m.vertex(p,normal,length,f);
        if(k&&j) m.face(ix-14,ix-13,ix,ix-1);
      }
    }
    return length;
  }

  function seam(a,b,path,lip) {
    parts[a].near.add(b);parts[b].near.add(a);
    const gold=mesh(gl);
    let length=0;
    for(let k=0;k<path.length;k++) {
      const pair=path[k],prev=path[Math.max(0,k-1)],next=path[Math.min(path.length-1,k+1)];
      const direction=unit(sub(next[0].p,prev[0].p));
      const across=unit(sub(pair[1].p,pair[0].p));
      const normal=unit(cross(direction,across));
      if(k) length+=Math.hypot(...sub(pair[0].p,prev[0].p));
      const ridge=mul(normal,.008*sin(length*3.3)+.003*(rnd()-.5));
      for(const id of [a,b]) {
        const m=parts[id].mesh,n=mul(normal,id===a?1:-1);
        for(let j=0;j<5;j++) {
          const f=[0,.075,.5,.925,1][j];
          const edge=j===0||j===4;
          const p=add(add(mul(pair[0].p,1-f),mul(pair[1].p,f)),
                      mul(ridge,4*f*(1-f)));
          const nn=edge?unit(add(n,mul(pair[j===0?0:1].n,.59))):n;
          const ix=m.vertex(p,nn,length,f*.48,1);
          if(k&&j) m.face(ix-6,ix-5,ix,ix-1);
        }
      }
    }
    if(lip) {
      const last=path[path.length-1];
      const face=unit(cross(sub(last[0].p,path[path.length-2][0].p),
                            sub(last[1].p,last[0].p)));
      for(const id of [a,b]) {
        const m=parts[id].mesh,n=mul(face,id===a?1:-1);
        for(let k=0;k<=10;k++) {
          const f=(1-cos(PI*k/10))*.5;
          const p=add(mul(last[0].p,1-f),mul(last[1].p,f));
          const ix=m.vertex(p,n,length,f*.48,1);
          m.vertex(lip[k].p,n,length+.174*sin(PI*k/10),f*.48,1);
          if(k) m.face(ix-2,ix-1,ix+1,ix);
        }
      }
      const run=path.map(q=>q[0]).concat(lip.slice(1,10),
                                        path.map(q=>q[1]).reverse());
      bead(gold,run,0);
    } else {
      bead(gold,path.map(q=>q[0]),0);
      bead(gold,path.map(q=>q[1]),0);
    }
    gold.finish();
    joins.push({a,b,mesh:gold,path});
  }
  for(let k=0;k<=4;k++) {
    const i=start+k*width;
    seam(k,k===4?0:k+1,grid[i],lips[i]);
  }
  for(let k=0;k<4;k++) {
    const path=[];
    for(let i=start+k*width;i<=start+(k+1)*width;i++) path.push(grid[i][0]);
    seam(0,k+1,path,null);
  }
  for(let i=0;i<5;i++) {
    const p=parts[i];
    p.mesh.finish();
    p.projected=new Float32Array(p.mesh.data.length/11*3);
    p.home=i?mul(p.sum,1/p.n):[0,3.31,0];
    if(i) {
      p.az=Math.atan2(p.home[0],p.home[2]);
      p.fall=(i===2||i===4?1:-1)*(PI*.5+(rnd()-.5)*.12);
      p.yaw=[0,-.53,.32,-.31,.68][i]+(rnd()-.5)*.27;
      p.jitter=[(rnd()-.5)*.32,(rnd()-.5)*.29];
    }
  }
  return {parts,joins};
}

export default function picture(S) {
  const gl=S.gl;
  const bake=program(gl,SCREEN,kiln,'mend / kiln');
  const table=program(gl,SCREEN,tableFrag,'mend / oak');
  const pot=program(gl,vertex,wareFrag,'mend / celadon');
  const depth=program(gl,vertex,shadowFrag,'mend / window');
  const tile=target(gl,768,768,{type:'byte',filter:gl.LINEAR,
    wrap:gl.REPEAT,channels:4,depth:false});
  const shadow=target(gl,1024,1024,{type:'byte',filter:gl.NEAREST,
    wrap:gl.CLAMP_TO_EDGE,channels:4,depth:true});
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);
  tile.bind();bake.use();quad(gl);

  let view=S.view,parts=[],joins=[],drawn=false;
  let eye,forward,up,lensX,lensY;
  const contacts=new Float32Array(15);
  const baseRotation=new Float32Array(9);
  const temp=new Float32Array(9);
  const spinMatrix=new Float32Array(9);
  const sources=new Float32Array(3);
  const contactLocation=gl.getUniformLocation(table.p,'contact[0]');

  function orientation(p,t,spin,rock) {
    if(p.az===undefined) {
      matrix(p.m,spin,rock,0);
      return;
    }
    const f=1-t;
    matrix(baseRotation,-p.az*f,0,0);
    matrix(temp,p.yaw*f,p.fall*f,0);
    multiply(p.m,temp,baseRotation);
    if(spin||rock) {
      temp.set(p.m);
      multiply(p.m,spinMatrix,temp);
    }
  }

  function layOut() {
    if(!parts.length) return;
    const places=view.tall?
      [[-5.71,5.38],[3.67,12.53],[-3.68,12.97],[5.83,4.94]]:
      [[-11.37,.28],[-10.02,8.36],[-2.11,11.07],[6.48,8.83]];
    parts[0].rest=parts[0].home.slice();
    for(let i=1;i<5;i++) {
      const p=parts[i],a=places[i-1];
      orientation(p,0,0,0);
      let min=Infinity;
      const d=p.mesh.data,m=p.m,o=p.home;
      for(let k=0;k<d.length;k+=11) {
        min=Math.min(min,m[1]*(d[k]-o[0])+m[4]*(d[k+1]-o[1])
                         +m[7]*(d[k+2]-o[2]));
      }
      p.rest=[a[0]+p.jitter[0],.012-min,a[1]+p.jitter[1]];
    }
  }

  function resize(v) {
    view=v;
    const aspect=v.w/Math.max(1,v.h),tall=v.tall;
    const pitch=(tall?35.5:33.5)*PI/180;
    forward=[0,-sin(pitch),-cos(pitch)];
    up=[0,cos(pitch),-sin(pitch)];
    lensY=1/Math.tan(13*PI/180);
    lensX=lensY/aspect;
    const distance=tall?Math.max(41,20.35*lensX*.5):
      Math.max(51.8,30.8*lensX*.5);
    const focus=tall?[0,1.24,4.04]:[-3.92,2.22,3.01];
    eye=sub(focus,mul(forward,distance));
    layOut();
    drawn=false;
  }

  function cut(seed) {
    for(const p of parts) p.mesh.free();
    for(const j of joins) j.mesh.free();
    const bowl=breakBowl(gl,seed);
    parts=bowl.parts;joins=bowl.joins;
    layOut();
    drawn=false;
    return {near:parts.map(p=>Array.from(p.near).sort((a,b)=>a-b))};
  }

  // Where a finger is in the room: as far back as z, or on something as high as low, whichever it meets first.
  // So a piece stays under the finger all the way: along the table, then up to where it belongs.
  function hand(x,y,z,low=-Infinity) {
    const u=(2*x/view.w-1)/lensX,v=(1-2*y/view.h)/lensY;
    const dy=forward[1]+v*up[1],dz=forward[2]+v*up[2];
    let t=(z-eye[2])/Math.min(-.0001,dz);
    if(eye[1]+dy*t<low) t=(low-eye[1])/Math.min(-.0001,dy);
    return {x:eye[0]+u*t,y:eye[1]+dy*t,z:eye[2]+dz*t};
  }

  function camera(pass,sx,sy) {
    const u=pass.u;
    pass.use();
    gl.uniform3fv(u.eye,eye);
    gl.uniform3fv(u.upEye,up);
    gl.uniform3fv(u.forwardEye,forward);
    gl.uniform2f(u.lens,lensX,lensY);
    gl.uniform2f(u.slope,sx,sy);
  }
  function object(pass,p) {
    gl.uniformMatrix3fv(pass.u.rotation,false,p.m);
    gl.uniform3fv(pass.u.centre,p.p);
    gl.uniform3fv(pass.u.origin,p.home);
  }
  function lighting(pass,late) {
    gl.uniform1i(pass.u.shadeMap,0);
    gl.uniform1i(pass.u.ware,1);
    gl.uniform1f(pass.u.late,late);
  }

  function draw(s) {
    if(!parts.length) cut(1);
    const late=s.late||0,spin=s.spin||0,rock=s.rock||0;
    const sx=1.13+.27*late,sy=-.47-.085*late;
    matrix(spinMatrix,spin,rock,0);
    for(let i=0;i<5;i++) {
      const p=parts[i],b=s.pieces[i];
      orientation(p,i?b.turn:1,spin,rock);
      const x=b.x,y=b.y,z=b.z;
      p.p[0]=spinMatrix[0]*x+spinMatrix[3]*y+spinMatrix[6]*z;
      p.p[1]=spinMatrix[1]*x+spinMatrix[4]*y+spinMatrix[7]*z
            +(s.lift===i?.15:0);
      p.p[2]=spinMatrix[2]*x+spinMatrix[5]*y+spinMatrix[8]*z;
      contacts[i*3]=p.p[0];
      contacts[i*3+1]=Math.max(0,p.p[1]-p.rest[1]);
      contacts[i*3+2]=p.p[2];
      p.fitted=i===0||(b.turn>.998&&Math.abs(x-p.home[0])<.045
        &&Math.abs(y-p.home[1])<.045&&Math.abs(z-p.home[2])<.045);
    }

    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    gl.depthMask(true);
    shadow.bind();
    gl.clearColor(0,0,0,1);
    gl.clearDepth(1);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    camera(depth,sx,sy);
    gl.uniform1i(depth.u.shadowPass,1);
    for(let i=0;i<5;i++) {
      object(depth,parts[i]);
      parts[i].mesh.draw();
    }

    screen(gl,view);
    gl.bindVertexArray(null);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,shadow.tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,tile.tex);
    camera(table,sx,sy);
    lighting(table,late);
    gl.uniform3fv(contactLocation,contacts);
    quad(gl);

    gl.enable(gl.DEPTH_TEST);
    camera(pot,sx,sy);
    lighting(pot,late);
    gl.uniform1i(pot.u.shadowPass,0);
    gl.uniform1i(pot.u.metal,0);
    for(let i=0;i<5;i++) {
      object(pot,parts[i]);
      parts[i].mesh.draw();
    }
    gl.uniform1i(pot.u.metal,1);
    object(pot,parts[0]);
    for(let k=0;k<joins.length;k++) {
      const j=joins[k];
      if(!parts[j.a].fitted||!parts[j.b].fitted) continue;
      const a=s.pieces[j.a],b=s.pieces[j.b];
      const owner=j.a===0?b:j.b===0?a:
        a.gold<b.gold?a:b.gold<a.gold?b:a.set<b.set?a:b;
      if(!(owner.gold>0)) continue;
      const from=owner.from;
      if(from) {
        sources[0]=from.x;sources[1]=from.y;sources[2]=from.z;
      } else sources.set(j.path[0][0].p);
      let reach=.001;
      for(let i=0;i<j.path.length;i++) {
        const v=j.path[i][0].p;
        const dx=v[0]-sources[0],dy=v[1]-sources[1],dz=v[2]-sources[2];
        reach=Math.max(reach,dx*dx+dy*dy+dz*dz);
      }
      gl.uniform3fv(pot.u.source,sources);
      gl.uniform1f(pot.u.reach,Math.sqrt(reach)+.56);
      gl.uniform1f(pot.u.flow,owner.gold);
      gl.uniform1f(pot.u.cured,owner.set);
      j.mesh.draw();
    }
    gl.bindVertexArray(null);
    gl.activeTexture(gl.TEXTURE0);
    gl.disable(gl.DEPTH_TEST);
    drawn=true;
  }

  function pick(x,y) {
    if(!drawn) return -1;
    let best=-1,bestDepth=Infinity,bestDistance=Infinity;
    for(let i=0;i<5;i++) {
      const p=parts[i],m=p.m,o=p.home,d=p.mesh.data,ids=p.mesh.ids;
      const q=p.projected;
      for(let k=0,j=0;k<d.length;k+=11,j+=3) {
        const a=d[k]-o[0],b=d[k+1]-o[1],c=d[k+2]-o[2];
        const X=m[0]*a+m[3]*b+m[6]*c+p.p[0]-eye[0];
        const Y=m[1]*a+m[4]*b+m[7]*c+p.p[1]-eye[1];
        const Z=m[2]*a+m[5]*b+m[8]*c+p.p[2]-eye[2];
        const z=Math.max(.01,Y*forward[1]+Z*forward[2]);
        q[j]=(1+X*lensX/z)*view.w*.5-x;
        q[j+1]=(1-(Y*up[1]+Z*up[2])*lensY/z)*view.h*.5-y;
        q[j+2]=z;
      }
      for(let k=0;k<ids.length;k+=3) {
        const a=ids[k]*3,b=ids[k+1]*3,c=ids[k+2]*3;
        const ax=q[a],ay=q[a+1],bx=q[b],by=q[b+1],cx=q[c],cy=q[c+1];
        if(Math.min(ax,bx,cx)>14||Math.max(ax,bx,cx)<-14||
           Math.min(ay,by,cy)>14||Math.max(ay,by,cy)<-14) continue;
        const u=bx*cy-by*cx,v=cx*ay-cy*ax,w=ax*by-ay*bx;
        const area=u+v+w;
        let dist=0,z;
        if(Math.abs(area)>.00001&&
           ((u>=0&&v>=0&&w>=0)||(u<=0&&v<=0&&w<=0))) {
          z=(u*q[a+2]+v*q[b+2]+w*q[c+2])/area;
        } else {
          dist=Infinity;z=Infinity;
          for(let e=0;e<3;e++) {
            const h=e===0?a:e===1?b:c,j=e===0?b:e===1?c:a;
            const dx=q[j]-q[h],dy=q[j+1]-q[h+1];
            const f=Math.max(0,Math.min(1,-(q[h]*dx+q[h+1]*dy)/
              Math.max(.00001,dx*dx+dy*dy)));
            const xx=q[h]+f*dx,yy=q[h+1]+f*dy;
            const r=xx*xx+yy*yy;
            if(r<dist) { dist=r;z=mix(q[h+2],q[j+2],f); }
          }
        }
        if(dist>196) continue;
        if((dist===0&&bestDistance>0)||
           ((dist===0)===(bestDistance===0)&&
             (z<bestDepth-.025||(Math.abs(z-bestDepth)<=.025&&dist<bestDistance)))) {
          best=i;bestDepth=z;bestDistance=dist;
        }
      }
    }
    return best;
  }

  resize(view);
  return {
    resize,cut,
    rest(i) { return point(parts[i].rest); },
    home(i) { return point(parts[i].home); },
    hand,pick,draw
  };
}