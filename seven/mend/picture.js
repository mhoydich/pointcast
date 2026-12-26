import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const precision = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;

const kiln = precision + `
in vec2 uv;
out vec4 colour;
${GLSL}

vec2 seedAt(vec2 p) {
  return .12 + .76*h22(mod(p, 24.0));
}

void main() {
  // A network of fine crazing beneath the transparent glaze.
  vec2 p = uv*24.0;
  p += .095*sin(6.2831853*uv.yx*vec2(7.,11.))
     + .027*sin(6.2831853*uv*vec2(31.,27.));
  vec2 cell = floor(p), f = fract(p);
  float a = 9., b = 9.;
  for(int j=-1;j<=1;j++) {
    for(int i=-1;i<=1;i++) {
      vec2 k = vec2(float(i),float(j));
      vec2 d = k + seedAt(cell+k) - f;
      float r = dot(d,d);
      b = min(b,max(a,r));
      a = min(a,r);
    }
  }
  float edge = sqrt(max(b,0.))-sqrt(max(a,0.));
  float line = 1.-smoothstep(.004,.045,edge);
  vec2 q = 6.2831853*uv;
  vec3 torus = vec3(cos(q.x)+.45*cos(q.y),
                    sin(q.x)+.45*cos(q.y),sin(q.y));
  float cloud = .58*n3(torus*3.1)+.28*n3(torus*8.7)
              + .14*n3(torus*21.);
  float grit = h21(gl_FragCoord.xy);
  colour = vec4(line,cloud,grit,sqrt(max(a,0.)));
}`;

const vertex = precision + `
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normalIn;
layout(location=2) in vec2 st;
layout(location=3) in vec3 detail;
uniform mat3 rotation;
uniform vec3 centre, origin, eye, rightEye, upEye, forwardEye;
uniform vec2 lens;
uniform vec2 slope;
uniform int shadowPass;
out vec3 world, localP, N, info;
out vec2 coord;

void main() {
  world = rotation*(pos-origin)+centre;
  localP = pos;
  N = rotation*normalIn;
  coord = st;
  info = detail;
  if(shadowPass==1) {
    vec2 ground = world.xz+slope*world.y;
    gl_Position = vec4((ground-vec2(1.,3.))/20.,
                       1.-(world.y+.5)/16.,1.);
  } else {
    vec3 d = world-eye;
    float z = dot(d,forwardEye);
    gl_Position = vec4(dot(d,rightEye)*lens.x,
                       dot(d,upEye)*lens.y,
                       1.002002*z-2.002002,z);
  }
}`;

const shadowFrag = precision + `
in vec3 world;
out vec4 colour;
void main() {
  float h = clamp((world.y+.5)/32.,0.,1.);
  vec2 enc = fract(h*vec2(1.,255.));
  enc.x -= enc.y/255.;
  colour = vec4(enc,0.,1.);
}`;

const light = `
uniform sampler2D shadeMap, ware;
uniform vec2 slope;
uniform float late;
uniform vec3 eye;
const float PI = 3.14159265359;

vec3 sunDir() {
  return normalize(vec3(-slope.x,1.,-slope.y));
}
vec3 sunlight() {
  return mix(vec3(1.19,.885,.575),vec3(1.25,.767,.409),late);
}
float pane(vec3 p) {
  vec2 g = p.xz+slope*p.y;
  vec2 q = vec2(g.x+.46*g.y, g.y-.32*g.x);
  float pen = .42+.012*max(0.,p.y);
  float frame = (1.-smoothstep(16.-pen,16.+pen,abs(q.x-2.)))
              * (1.-smoothstep(13.-pen,13.+pen,abs(q.y-.6)));
  float bar = smoothstep(.19,.19+pen,abs(q.x+6.7))
            * smoothstep(.16,.16+pen,abs(q.y-6.1));
  return frame*(.055+.945*bar);
}

float heightAt(vec2 u) {
  vec2 v = texture(shadeMap,u).rg;
  return dot(v,vec2(32.,32./255.))-.5;
}
float visibility(vec3 p, float bias) {
  vec2 u = ((p.xz+slope*p.y)-vec2(1.,3.))/40.+.5;
  if(any(lessThan(u,vec2(.002))) || any(greaterThan(u,vec2(.998))))
    return 1.;
  float first = heightAt(u);
  float rise = max(0.,first-p.y);
  float radius = .043+.048*rise;
  float sum = 0.;
  vec2 d = vec2(.7071,.7071);
  for(int k=0;k<12;k++) {
    float r = sqrt((float(k)+.5)/12.);
    float h = heightAt(u+d*r*radius/40.);
    sum += smoothstep(-.035,.035,p.y+bias-h);
    d = mat2(-.737369,.67549,-.67549,-.737369)*d;
  }
  return sum/12.;
}

// The same window seen from the glaze and from the metal.
vec3 room(vec3 p, vec3 r, float rough) {
  float sky = smoothstep(-.12,.45,r.y);
  vec3 e = mix(vec3(.022,.013,.008),vec3(.155,.137,.111),sky);
  e += vec3(.105,.079,.054)*smoothstep(.3,.95,-r.z)*sky;
  vec3 l = sunDir();
  vec3 across = normalize(cross(vec3(0.,1.,0.),l));
  vec3 upright = cross(l,across);
  float facing = dot(r,l);
  vec2 q = vec2(dot(r,across),dot(r,upright))/max(.16,facing);
  q += vec2(.012*p.z,.009*p.y-.042);
  float w = .034+rough*rough*.86;
  vec2 opening = 1.-smoothstep(vec2(.42,.59)-w,vec2(.42,.59)+w,abs(q));
  vec2 bars = smoothstep(vec2(.012)-w*.32,vec2(.016)+w,
                          abs(q-vec2(-.095,.092)));
  float glass = opening.x*opening.y*mix(.16,1.,bars.x*bars.y);
  e += sunlight()*glass*smoothstep(.3,.65,facing)*(2.9-rough*1.6);
  return e;
}

float highlight(vec3 n,vec3 v,vec3 l,float rough) {
  vec3 h = v+l;
  h *= inversesqrt(max(dot(h,h),.0001));
  float nh = max(0.,dot(n,h));
  float a = max(.025,rough*rough);
  float b = 1.+nh*nh*(a*a-1.);
  return a*a/max(.0001,PI*b*b);
}
`;

const tableFrag = precision + `
in vec2 uv;
out vec4 colour;
${GLSL}
${light}
uniform vec3 rightEye, upEye, forwardEye;
uniform vec2 lens;
uniform vec3 contact[5];

void main() {
  vec2 q = (uv*2.-1.)/lens;
  vec3 ray = normalize(forwardEye+q.x*rightEye+q.y*upEye);
  float t = eye.y/max(.001,-ray.y);
  float wallT = (eye.z+19.)/max(.001,-ray.z);
  vec3 p = eye+ray*min(t,wallT);
  vec3 c;
  if(wallT<t) {
    vec2 a = p.xy;
    float plaster = .58*n2(a*.54)+.29*n2(a*2.7)+.13*n2(a*13.);
    float grazing = smoothstep(-8.,9.,p.x+.81*p.y);
    float spill = pane(p)*smoothstep(-.3,2.,p.y);
    c = vec3(.046,.034,.025)*(.76+.34*plaster+.19*grazing)
      + vec3(.103,.072,.045)*spill;
    c *= .64+.36*smoothstep(0.,2.3,p.y);
  } else {
    // Quarter-sawn boards, their long fibres nearly parallel to the sill.
    vec2 a = vec2(p.x+.15*p.z,p.z-.15*p.x);
    float board = floor((a.y+2.1)/8.8);
    float joint = abs(fract((a.y+2.1)/8.8+.5)-.5)*8.8;
    a.x += h11(board+42.)*31.;
    float broad = n2(a*vec2(.054,.27));
    float bend = .37*broad+.082*n2(a*vec2(.18,1.15));
    float y = a.y+bend;
    float rings = n2(vec2(a.x*.13,y*6.));
    float fibre = n2(vec2(a.x*.78,y*53.));
    float pores = n2(vec2(a.x*2.6,y*102.));
    float fine = 1.-smoothstep(.009,.037,fwidth(y));
    float grain = .72+.32*broad+.16*rings
                + fine*(.13*(fibre-.5)+.09*(pores-.5));
    grain *= .91+.12*h11(board+15.);
    grain *= .46+.54*smoothstep(.005,.045,joint);

    float occlusion = 1.;
    for(int i=0;i<5;i++) {
      vec3 b = contact[i];
      vec2 d = p.xz-b.xz;
      float r = i==0 ? 2.72 : 2.18;
      float h = max(0.,b.y);
      occlusion *= 1.-.49*exp(-dot(d,d)/(r*r+.8*h))
                          *exp(-.42*h);
    }
    float windowLight = pane(p);
    float direct = windowLight*visibility(p,.027);
    vec3 wood = vec3(.043,.023,.012)*grain;
    vec3 v = -ray;
    vec3 n = normalize(vec3(.008*(rings-.5),1.,
                             .035*(fibre-.5)*fine+.018*(broad-.5)));
    vec3 reflected = room(p,reflect(ray,n),.53);
    float fres = .024+.22*pow(max(0.,1.-v.y),5.);
    c = wood*(vec3(.265,.245,.225)*occlusion
             + sunlight()*.94*direct);
    c += reflected*fres*(.28+.21*rings)*occlusion;
    c += sunlight()*.004*highlight(n,v,sunDir(),.49)*direct;
    c *= .81+.19*smoothstep(-19.,-11.,p.z);
  }
  colour = vec4(dither(film(max(c,vec3(0.))),gl_FragCoord.xy),1.);
}`;

const wareFrag = precision + `
in vec3 world, localP, N, info;
in vec2 coord;
out vec4 colour;
${GLSL}
${light}
uniform vec3 source;
uniform float flow, cured, reach;
uniform int metal;

void main() {
  vec3 n = N*inversesqrt(max(dot(N,N),.00001));
  vec3 v = eye-world;
  v *= inversesqrt(max(dot(v,v),.00001));
  if(dot(n,v)<0.) n = -n;
  vec3 l = sunDir();
  float direct = pane(world)*visibility(world+n*.035,.075);
  vec3 sun = sunlight();
  vec3 c;
  if(metal==1) {
    float travel = length(localP-source);
    float head = flow*reach;
    if(flow<.9999 && travel>head) discard;
    float stroke = coord.x;
    float side = abs(coord.y);
    float drag = n2(vec2(stroke*3.7,coord.y*17.));
    float tooth = n2(vec2(stroke*22.,coord.y*4.));
    n = normalize(n+.025*(drag-.5)*vec3(1.,.6,-.7));
    float wet = 1.-cured;
    float rough = .226+.115*drag+.035*tooth-.045*wet;
    float nv = clamp(dot(n,v),0.,1.);
    vec3 F = mix(vec3(1.,.78,.34),vec3(1.),pow(1.-nv,5.));
    vec3 reflected = room(world,reflect(-v,n),rough);
    float nl = max(0.,dot(n,l));
    float shine = min(5.,highlight(n,v,l,rough));
    vec3 gold = F*(reflected*(.83+.17*direct)
                + sun*direct*(.13*nl+.105*shine)
                + vec3(.092,.078,.048));
    gold *= .93+.14*tooth+.13*wet;
    float border = smoothstep(.77,.96,side+.045*(drag-.5));
    c = mix(gold,vec3(.087,.025,.011)*(.53+direct),border);
  } else {
    float raw = info.x;
    float inner = info.y;
    float lip = info.z;
    vec2 a = coord;
    vec4 glaze = texture(ware,a/8.);
    vec4 small = texture(ware,a/3.13+vec2(.32,.71));
    float clay = smoothstep(.94,1.02,raw);
    float cloud = glaze.g-.5;
    float grain = small.b-.5;
    float line = glaze.r*(.38+.62*small.g);
    float thrown = sin(localP.y*25.+cloud*3.+a.x*.16);
    float footLine = 1.02+.19*n2(vec2(a.x*1.4,3.))
                   + .08*n2(vec2(a.x*5.2,1.));
    float bare = max(clay,(1.-inner)*(1.-smoothstep(footLine-.018,
                       footLine+.042,localP.y)));
    float run = smoothstep(.63,.83,n2(vec2(a.x*1.77,localP.y*.29)));
    float pool = clamp(.36+cloud*1.22+.22*inner+.18*run
                      +.15*inner*(1.-smoothstep(1.,3.,localP.y))
                      +.027*thrown,0.,1.);
    float iron = smoothstep(.57,.98,lip+.15*cloud+.047*grain);
    vec3 body = mix(vec3(.535,.613,.482),vec3(.237,.346,.284),pool);
    body *= 1.-.21*line-.042*small.r;
    body = mix(body,vec3(.164,.071,.026)*(.85+.33*glaze.g),iron);
    vec3 biscuit = mix(vec3(.375,.246,.139),vec3(.67,.486,.302),clay);
    biscuit *= .84+.32*glaze.g+.19*grain;
    biscuit *= 1.-.27*smoothstep(.87,.98,small.b);
    body = mix(body,biscuit,bare);
    vec3 dx = dFdx(world), dy = dFdy(world);
    vec3 tangent = cross(dy,n), bitangent = cross(n,dx);
    float det = dot(dx,tangent);
    float relief = (.0016*glaze.g+.00048*glaze.a+.00022*thrown)
                 + bare*(.0034*small.b+.0021*glaze.a);
    vec3 bump = tangent*dFdx(relief)+bitangent*dFdy(relief);
    n = normalize(n-sign(det)*bump/max(abs(det),.00001));
    float nl = max(0.,dot(n,l));
    float nv = clamp(dot(n,v),0.,1.);
    float cavity = mix(1.,.53+.47*smoothstep(1.1,7.5,localP.y),inner);
    float floorShade = .64+.36*smoothstep(0.,1.22,world.y);
    vec3 diffuse = mix(vec3(.143,.111,.083),vec3(.42,.447,.427),
                       .5+.5*n.y)*cavity*floorShade;
    diffuse += vec3(.089,.048,.025)*max(0.,-n.y)*floorShade;
    diffuse += sun*direct*(.89*nl+.042);
    diffuse += sun*lip*.11*max(0.,dot(-n,l))*direct;
    float rough = mix(.215+.14*pool+.055*small.g,.79,bare);
    float fres = .043+.957*pow(1.-nv,5.);
    vec3 reflected = room(world,reflect(-v,n),rough);
    vec3 spec = reflected*fres*(.65+.35*direct)*cavity;
    spec += sun*min(4.,highlight(n,v,l,rough))*direct*nl*.035;
    c = body*diffuse+spec*(1.-.92*bare);
  }
  colour = vec4(dither(film(max(c,vec3(0.))),gl_FragCoord.xy),1.);
}`;

const PI = Math.PI, TAU = 2*PI;
const sin = Math.sin, cos = Math.cos;
const add = (a,b) => a.map((x,i)=>x+b[i]);
const sub = (a,b) => a.map((x,i)=>x-b[i]);
const mul = (a,s) => a.map(x=>x*s);
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a,b) => [
  a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]
];
const unit = a => mul(a,1/Math.max(1e-9,Math.hypot(...a)));
const point = a => ({x:a[0],y:a[1],z:a[2]});
const mix = (a,b,t) => a+(b-a)*t;

function random(seed) {
  let x = 2166136261;
  for (const c of String(seed)) x = Math.imul(x^c.charCodeAt(0),16777619);
  return () => {
    x ^= x<<13; x ^= x>>>17; x ^= x<<5;
    return (x>>>0)/4294967296;
  };
}

function matrix(m,y,x,z) {
  const a=cos(y), b=sin(y), c=cos(x), d=sin(x), e=cos(z), f=sin(z);
  m[0]=a*e+b*d*f; m[1]=c*f; m[2]=-b*e+a*d*f;
  m[3]=-a*f+b*d*e; m[4]=c*e; m[5]=b*f+a*d*e;
  m[6]=b*c; m[7]=-d; m[8]=a*c;
}

function transform(m,a) {
  return [m[0]*a[0]+m[3]*a[1]+m[6]*a[2],
          m[1]*a[0]+m[4]*a[1]+m[7]*a[2],
          m[2]*a[0]+m[5]*a[1]+m[8]*a[2]];
}

function mesh(gl) {
  const vertices=[], indices=[];
  const vao=gl.createVertexArray(), vb=gl.createBuffer(), ib=gl.createBuffer();
  let data, ids;
  return {
    vertex(p,n,a,b,r=0,i=0,l=0) {
      const k=vertices.length/11;
      vertices.push(...p,...n,a,b,r,i,l);
      return k;
    },
    face(a,b,c,d) { indices.push(a,b,c,a,c,d); },
    finish() {
      data=new Float32Array(vertices);
      ids=new Uint32Array(indices);
      this.data=data; this.ids=ids;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER,vb);
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ids,gl.STATIC_DRAW);
      for(let i=0;i<4;i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,44,[0,12,24,32][i]);
      }
      gl.bindVertexArray(null);
      vertices.length=indices.length=0;
    },
    draw() {
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES,ids.length,gl.UNSIGNED_INT,0);
    },
    free() {
      gl.deleteBuffer(vb); gl.deleteBuffer(ib); gl.deleteVertexArray(vao);
    }
  };
}

// A common grid on both sides of the clay. The five boundaries wander
// together through it, so even the smallest tooth has a matching hollow.
function breakBowl(gl,seed) {
  const rnd=random(seed), parts=[], joins=[];
  const count=192, rows=33, width=28, start=40;
  const stop=start+4*width;
  const phase=(rnd()-.5)*.41;
  const angle=i=>(i-96)*TAU/count+phase;
  const low=[], drift=[], offsets=[];
  const profiles=[
    [.001,.29],[1.44,.29],[1.86,.26],[1.99,.18],[2.04,.035],
    [2.08,0],[2.39,0],[2.46,.055],[2.48,.34],[2.55,.47],
    [2.83,.56],[3.12,.69],[3.42,.86],[3.69,1.06],[3.94,1.31]
  ];
  for(let i=0;i<5;i++) {
    parts.push({mesh:mesh(gl),near:new Set(),sum:[0,0,0],n:0,
      m:new Float32Array(9),p:new Float32Array(3),fall:0,yaw:0});
    offsets.push((rnd()-.5)*.14);
  }
  let walk=0;
  for(let i=0;i<count;i++) {
    walk=.76*walk+(rnd()-.5)*.28;
    const t=(i-start)/(stop-start);
    low.push(2.61+.48*cos(t*TAU+.4)+.34*sin(t*TAU*2.3+phase)
             +walk+.14*(rnd()-.5));
  }
  low.push(low[0]);
  for(let k=0;k<5;k++) {
    const a=[];
    let v=0;
    for(let j=0;j<=rows;j++) {
      v=v*.79+(rnd()-.5)*.044;
      a.push(offsets[k]+v+.034*sin(j*.29+k*1.7)
             +.014*(rnd()-.5));
    }
    drift.push(a);
  }
  function theta(i,j) {
    if(i<start) return angle(i)+drift[0][j]*i/start;
    if(i>=stop) return angle(i)+drift[4][j]*(count-i)/(count-stop);
    const k=Math.floor((i-start)/width), f=(i-start)/width-k;
    return angle(i)+mix(drift[k][j],drift[k+1][j],f);
  }
  function radius(y) {
    return 6.255-2.33*Math.exp(-.53*(y-1.31))+.038*sin(y*1.86);
  }
  function form(t,y,r) {
    const m=Math.min(1,y/3);
    const w=m*(.068*sin(3*t+.42)+.036*cos(5*t+y*.39)
              +.028*sin(2*t-y*.2)+.012*sin(11*t+y));
    return [(r+w)*sin(t)+.047*m*sin(y*.51),y,
            (r+w)*cos(t)+.032*m*cos(y*.7)];
  }
  function rim(t) {
    return 7.6+.118*sin(2*t+.56)+.063*cos(5*t-.7)+.025*sin(9*t);
  }
  function make(i,j,inside) {
    const t=theta(i,j);
    const y=mix(low[i],rim(t)-.17,j/rows);
    const thick=.474+.037*sin(3*t+y*.47)+.024*cos(y*2.3);
    const r=radius(y)-(inside?thick:0);
    const slope=(radius(y+.01)-radius(y-.01))*50;
    const n=unit([sin(t),-slope,cos(t)]);
    return {p:form(t,y,r),n:inside?mul(n,-1):n,
            u:t*5.93,v:y,i:inside?1:0,l:j===rows?.68:j===rows-1?.21:0};
  }
  const grid=[];
  for(let i=0;i<=count;i++) {
    const col=[];
    for(let j=0;j<=rows;j++) col.push([make(i,j,0),make(i,j,1)]);
    grid.push(col);
  }
  function put(m,a) { return m.vertex(a.p,a.n,a.u,a.v,0,a.i,a.l); }
  function strip(m,a,b) {
    let prev;
    for(let j=0;j<a.length;j++) {
      const x=put(m,a[j]), y=put(m,b[j]);
      if(j) m.face(prev,prev+1,y,x);
      prev=x;
    }
  }
  function lip(i) {
    const pair=grid[i][rows], t=theta(i,rows), out=[];
    for(let j=0;j<=8;j++) {
      const k=PI*j/8, f=(1-cos(k))*.5;
      const p=add(mul(pair[0].p,1-f),mul(pair[1].p,f));
      p[1]+=.17*sin(k);
      out.push({p,n:unit([sin(t)*cos(k),1.35*sin(k),cos(t)*cos(k)]),
                u:t*5.93,v:p[1]+.2*f,i:f,l:.68+.32*sin(k)});
    }
    return out;
  }
  function base(i,inside) {
    const t=theta(i,0), end=grid[i][0][inside];
    const path=inside?
      [[.001,.83],[1.32,.835],[2.17,.88],[2.69,.99],[3.05,1.15],
       [3.31,1.34],[3.51,1.56]]:profiles;
    const a=path.slice();
    const last=a[a.length-1];
    for(let k=1;k<8;k++) {
      const y=mix(last[1],low[i],k/8);
      const r=radius(y)-(inside?.474:0);
      a.push([mix(last[0],r,Math.min(1,k/3)),y]);
    }
    a.push([radius(low[i])-(inside?.474:0),low[i]]);
    const list=[];
    for(let k=0;k<a.length-1;k++) {
      const [r,y]=a[k], before=a[Math.max(0,k-1)], after=a[k+1];
      const dy=after[1]-before[1], dr=after[0]-before[0];
      let n=unit([dy*sin(t),-dr,dy*cos(t)]);
      if(inside) n=mul(n,-1);
      const p=form(t,y,r);
      if(k===0) { p[0]=0;p[2]=0; }
      list.push({p,n,u:t*5.93,v:y,i:inside,l:0});
    }
    list.push(end);
    return list;
  }

  for(let i=0;i<count;i++) {
    const id=i>=start&&i<stop?1+Math.floor((i-start)/width):0;
    const part=parts[id], m=part.mesh;
    for(let side=0;side<2;side++) {
      strip(m,grid[i].map(a=>a[side]),grid[i+1].map(a=>a[side]));
      strip(parts[0].mesh,base(i,side),base(i+1,side));
    }
    strip(m,lip(i),lip(i+1));
    for(let j=0;j<=rows;j++) {
      part.sum=add(part.sum,grid[i][j][0].p);
      part.sum=add(part.sum,grid[i][j][1].p);
      part.n+=2;
    }
  }

  function seam(a,b,path) {
    parts[a].near.add(b); parts[b].near.add(a);
    const gold=mesh(gl);
    let length=0;
    for(let k=0;k<path.length;k++) {
      const pair=path[k];
      const prev=path[Math.max(0,k-1)], next=path[Math.min(path.length-1,k+1)];
      const direction=unit(sub(next[0].p,prev[0].p));
      const across=unit(sub(pair[1].p,pair[0].p));
      const normal=unit(cross(direction,across));
      if(k) length+=Math.hypot(...sub(pair[0].p,prev[0].p));
      const ridge=mul(normal,(rnd()-.5)*.052);
      for(const id of [a,b]) {
        const m=parts[id].mesh;
        const n=mul(normal,id===a?1:-1);
        const mid=add(mul(add(pair[0].p,pair[1].p),.5),ridge);
        const f=m.vertex(pair[0].p,n,length,0,1);
        m.vertex(mid,unit(add(n,mul(across,(rnd()-.5)*.35))),length,.24,1);
        m.vertex(pair[1].p,n,length,.48,1);
        if(k) {
          // Each preceding row of this strip is contiguous in its own mesh.
          m.face(f-3,f-2,f+1,f);
          m.face(f-2,f-1,f+2,f+1);
        }
      }
    }
    for(let side=0;side<2;side++) {
      length=0;
      for(let k=0;k<path.length;k++) {
        const here=path[k][side], n=here.n;
        const before=path[Math.max(0,k-1)][side].p;
        const after=path[Math.min(path.length-1,k+1)][side].p;
        const tangent=unit(sub(after,before));
        const across=unit(cross(n,tangent));
        if(k) length+=Math.hypot(...sub(here.p,before));
        const w=.106+.011*sin(length*3.3)+.009*(rnd()-.5);
        for(let j=0;j<=8;j++) {
          const f=j/4-1, arc=f*1.38;
          const p=add(here.p,add(mul(across,w*sin(arc)),
                                     mul(n,.012+.055*cos(arc))));
          const normal=unit(add(mul(n,cos(arc)),mul(across,.71*sin(arc))));
          const ix=gold.vertex(p,normal,length,f);
          if(k&&j) gold.face(ix-10,ix-9,ix,ix-1);
        }
      }
    }
    gold.finish();
    joins.push({a,b,mesh:gold,path});
  }
  for(let k=0;k<=4;k++) {
    const i=start+k*width;
    seam(k,k===4?0:k+1,grid[i]);
  }
  for(let k=0;k<4;k++) {
    const path=[];
    for(let i=start+k*width;i<=start+(k+1)*width;i++) path.push(grid[i][0]);
    seam(0,k+1,path);
  }
  for(let i=0;i<5;i++) {
    const p=parts[i];
    p.mesh.finish();
    p.home=i?mul(p.sum,1/p.n):[0,3.31,0];
    if(i) {
      const t=Math.atan2(p.home[0],p.home[2]);
      p.az=t;
      p.fall=(i===2||i===4?1:-1)*(PI*.5+(rnd()-.5)*.21);
      p.yaw=(rnd()-.5)*1.32+(i%2?.28:-.22);
      p.jitter=[(rnd()-.5)*.56,(rnd()-.5)*.53];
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
  tile.bind(); bake.use(); quad(gl);

  let view=S.view, parts=[], joins=[], drawn=false;
  let eye, forward, up, right=[1,0,0], lensX, lensY;
  const contacts=new Float32Array(15);
  const baseRotation=new Float32Array(9);
  const temp=new Float32Array(9);
  const spinMatrix=new Float32Array(9);
  const contactLocation=gl.getUniformLocation(table.p,'contact[0]');
  const sources=new Float32Array(3);
  const fixed=[0,0,0];

  function multiply(out,a,b) {
    for(let j=0;j<9;j+=3) {
      const x=b[j],y=b[j+1],z=b[j+2];
      out[j]=a[0]*x+a[3]*y+a[6]*z;
      out[j+1]=a[1]*x+a[4]*y+a[7]*z;
      out[j+2]=a[2]*x+a[5]*y+a[8]*z;
    }
  }

  function orientation(p,t,spin,rock) {
    if(!p.az && p.az!==0) {
      matrix(p.m,spin,rock,0);
      return;
    }
    const f=1-t;
    matrix(baseRotation,-p.az*f,0,0);
    matrix(temp,p.yaw*f,p.fall*f,0);
    multiply(p.m,temp,baseRotation);
    if(spin||rock) {
      matrix(spinMatrix,spin,rock,0);
      temp.set(p.m);
      multiply(p.m,spinMatrix,temp);
    }
  }

  function layOut() {
    if(!parts.length) return;
    const tall=view.tall;
    const places=tall?
      [[-5.85,5.85],[4.98,10.75],[-2.37,11.67],[6.05,4.49]]:
      [[-9.26,1.38],[-8.14,8.15],[-1.88,10.41],[5.46,8.52]];
    parts[0].rest=parts[0].home.slice();
    for(let i=1;i<5;i++) {
      const p=parts[i], a=places[i-1];
      orientation(p,0,0,0);
      let min=Infinity;
      const d=p.mesh.data, m=p.m, o=p.home;
      for(let k=0;k<d.length;k+=11) {
        min=Math.min(min,m[1]*(d[k]-o[0])+m[4]*(d[k+1]-o[1])
                     +m[7]*(d[k+2]-o[2]));
      }
      p.rest=[a[0]+p.jitter[0],.012-min,a[1]+p.jitter[1]];
    }
  }

  function resize(v) {
    view=v;
    const aspect=v.w/Math.max(1,v.h), tall=v.tall;
    const pitch=(tall?35.5:33.5)*PI/180;
    forward=[0,-sin(pitch),-cos(pitch)];
    up=[0,cos(pitch),-sin(pitch)];
    lensY=1/Math.tan(13*PI/180);
    lensX=lensY/aspect;
    const distance=tall?Math.max(40.5,20.1*lensX*.5):
      Math.max(44.2,27*lensX*.5);
    const focus=tall?[0,1.16,3.68]:[-3.22,1.75,3.33];
    eye=sub(focus,mul(forward,distance));
    layOut();
    drawn=false;
  }

  function cut(seed) {
    for(const p of parts) p.mesh.free();
    for(const j of joins) j.mesh.free();
    const bowl=breakBowl(gl,seed);
    parts=bowl.parts; joins=bowl.joins;
    layOut();
    drawn=false;
    return {near:parts.map(p=>Array.from(p.near).sort((a,b)=>a-b))};
  }

  function hand(x,y) {
    const u=(2*x/view.w-1)/lensX, v=(1-2*y/view.h)/lensY;
    const dy=forward[1]+v*up[1], dz=forward[2]+v*up[2];
    const t=-eye[2]/Math.min(-.0001,dz);
    return {x:eye[0]+u*t,y:eye[1]+dy*t,z:0};
  }

  function camera(pass,sx,sy) {
    const u=pass.u;
    pass.use();
    gl.uniform3fv(u.eye,eye);
    gl.uniform3fv(u.rightEye,right);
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
    const late=s.late||0, spin=s.spin||0, rock=s.rock||0;
    const sx=1.13+.27*late, sy=-.47-.085*late;
    matrix(spinMatrix,spin,rock,0);
    for(let i=0;i<5;i++) {
      const p=parts[i], b=s.pieces[i];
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
      const a=s.pieces[j.a], b=s.pieces[j.b];
      const owner=j.a===0?b:j.b===0?a:
        a.gold<b.gold?a:b.gold<a.gold?b:a.set<b.set?a:b;
      if(!(owner.gold>0)) continue;
      const from=owner.from;
      if(from) {
        sources[0]=from.x; sources[1]=from.y; sources[2]=from.z;
      } else sources.set(j.path[0][0].p);
      let reach=.001;
      for(let i=0;i<j.path.length;i++) {
        const v=j.path[i][0].p;
        const dx=v[0]-sources[0],dy=v[1]-sources[1],dz=v[2]-sources[2];
        reach=Math.max(reach,dx*dx+dy*dy+dz*dz);
      }
      gl.uniform3fv(pot.u.source,sources);
      gl.uniform1f(pot.u.reach,Math.sqrt(reach)+.52);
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
    let best=-1, bestDepth=Infinity, bestDistance=Infinity;
    // Test the actual projected triangles. The margin follows the fracture,
    // including the open space between the foot and a loose shard.
    for(let i=0;i<5;i++) {
      const p=parts[i], m=p.m, o=p.home, d=p.mesh.data, ids=p.mesh.ids;
      const screenPoints=p.projected||(p.projected=new Float32Array(d.length/11*3));
      for(let k=0,j=0;k<d.length;k+=11,j+=3) {
        const a=d[k]-o[0],b=d[k+1]-o[1],c=d[k+2]-o[2];
        const X=m[0]*a+m[3]*b+m[6]*c+p.p[0]-eye[0];
        const Y=m[1]*a+m[4]*b+m[7]*c+p.p[1]-eye[1];
        const Z=m[2]*a+m[5]*b+m[8]*c+p.p[2]-eye[2];
        const z=Math.max(.01,Y*forward[1]+Z*forward[2]);
        screenPoints[j]=(1+X*lensX/z)*view.w*.5-x;
        screenPoints[j+1]=(1-(Y*up[1]+Z*up[2])*lensY/z)*view.h*.5-y;
        screenPoints[j+2]=z;
      }
      const q=screenPoints;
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
          dist=Infinity; z=Infinity;
          for(let e=0;e<3;e++) {
            const h=e===0?a:e===1?b:c, j=e===0?b:e===1?c:a;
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
          best=i; bestDepth=z; bestDistance=dist;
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