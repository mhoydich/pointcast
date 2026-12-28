// splash.js: the water a jump throws up, what runs off the ball, what stays on the glass of the phone, a few bubbles.
// It goes over the finished picture. Every drop is a lens: it looks at the beach (seen) from somewhere else, through the same exposure (show). Both come from picture.js.
import { WORLD, aim, level, radii } from './world.js';
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const dice = (s) => () => { s = Math.imul(s ^ s >>> 15, 0x2C1B3C6D) + 0x9E3779B1 | 0; return (s >>> 8) / 16777216; };
const HEAD = (SHOW) => WORLD + SHOW + `
out vec4 o; const vec3 SUN=vec3(1.,.90,.72);
vec2 at0(vec2 px){ return (px-vec2(cx,horizon)*res)*cm; }
vec3 there(vec2 px,vec2 by,float top){ return min(seen(clamp((px+by*eye.z/cm)/res,.004,.996)),top); } // the beach, that many radians further on
float over(vec2 px){ px=at0(px); float x=px.x*.5714, a=.03+.13*wave; return (px.y-1.75*(L+.24+a*(sin(x*.43+T*1.3)+.62*sin(x*.97-T*1.9)+.36*sin(x*2.3+T*2.7)+1.2*(n2(vec2(x*.7,T*.6))-.5))+.6*rings(abs(px.x-ring.x)).x))/cm; } // pixels above the sea's line on the phone, the same line as in glass.js
`;
// One piece of water. ia: its head, which way the tail points. ib: how big the head, how long, wide (under 0: a second bead instead) and bent the tail.
// ic: how much of the world is in it, how solid, behind the ball or not, how stretched. id: how much it sags, a bubble or not
const VS = `#version 300 es
in vec2 at; in vec4 ia,ib,ic; in vec2 id; uniform vec2 res; out vec2 q; flat out vec4 b,c; flat out vec2 dir,head,d;
void main(){ b=ib; c=ic; d=id; head=ia.xy; dir=ia.zw; float a=b.x*c.w, w=abs(b.z), side=max(b.x/sqrt(c.w),w)*1.12+abs(b.w)+2.; q=vec2(mix(-a*1.1-2.,max(b.y+w,a*1.15)+2.,at.x),mix(-side,side,at.y)); gl_Position=vec4((head+q.x*dir+q.y*vec2(-dir.y,dir.x))/res*2.-1.,0.,1.); }`;
const DROP = (SHOW) => HEAD(SHOW) + `
in vec2 q; flat in vec4 b,c; flat in vec2 dir,head,d; float size=1.; // smaller while the sea takes it back
float fat(vec2 p){ // how thick the water is here, squared. Head and tail run together the way water does
  float r=b.x*size; vec2 e=p/(r*vec2(c.w,1./sqrt(c.w))); float r2=dot(e,e), h=r*r*(1.-r2+d.x*e.x*(e.x*e.x-3.*e.y*e.y)*smoothstep(3.,1.5,r2)); if(b.y<.5||b.z==0.) return h;
  float two=step(b.z,0.), s=max(two,clamp(p.x/b.y,0.,1.)), w=abs(b.z)*size*(1.-(d.x>0.?.65:.75)*s*(1.-two)); vec2 t=p-vec2(s*b.y,b.w*s*s); float g=w*w-dot(t,t), k=r*abs(b.z)*size*(d.x>0.?.6:.9), m=max(k-abs(h-g),0.)/k; return max(h,g)+m*m*k*.25; }
vec4 drop(vec2 p){
  float h=fat(p), old=d.x>0.&&b.z>0.?smoothstep(b.x*.9,max(b.y,b.x*1.7),p.x):0.; vec2 g=vec2(fat(p+vec2(.05,0))-h,fat(p+vec2(0,.05))-h)*20.; float l=length(g)+1e-5, al=clamp(.5+h/l,0.,1.)*(1.-old)*(1.-.35*smoothstep(0.,.2,old)); if(al<=0.) return vec4(0);
  h=max(h,0.); float r=min(l/sqrt(4.*h+l*l),.9995); vec2 n=-g/l, px=gl_FragCoord.xy, a; n=n.x*dir+n.y*vec2(-dir.y,dir.x); vec3 col; // n, r: which way out from the middle, and how far, 0 to 1
  if(d.y>.5){ col=there(px,n*r*r*.03,1.4); col=mix(col,mix(col*.62,vec3(.80,.98,.94),smoothstep(-.35,.60,n.y*r+.12*n.x)),smoothstep(.45,.85,r)); a=n*r-vec2(-.22,.42); return vec4(col+.5*exp(-dot(a,a)/.03),1.)*al; } // a bubble is clear, and its rim is a mirror: the sea's bright skin on top, the deep underneath
  col=there(px,-n*tan(min(2.*(asin(r)-asin(r*.75)),1.1))*c.x,1.4)*1.08; col=mix(col,there(px,n*.12,1.4),.02+.98*pow(1.-sqrt(1.-r*r),5.)); col*=1.-.34*smoothstep(.60,.93,r)*(1.-smoothstep(.95,1.,r));
  vec3 s=sunD(); vec2 to=at0(head)/eye.z+s.xy/s.z; a=to*2./c.x; a=n*r-a*min(1.,.80/(length(a)+1e-4)); float w=max(.07,.7/b.x); col+=SUN*8.*exp(-dot(a,a)/(w*w))*min(1.,b.x*b.x/60.+.06); // the sun, very small, on the far side
  return vec4(col+SUN*1.2*pow(max(dot(n,-normalize(to)),0.),4.)*smoothstep(.76,.98,r),1.)*al; } // and along the edge that faces it
void main(){
  vec2 px=gl_FragCoord.xy; if(c.z>.5&&length(at0(px)-mid.xy)<Ro) discard; if(d.y<.5) size=sqrt(smoothstep(.2,1.4,over(head)/b.x)); if(size<.1) discard;
  vec4 s=(drop(q+vec2(-.12,-.35))+drop(q+vec2(.35,-.12))+drop(q+vec2(.12,.35))+drop(q+vec2(-.35,.12)))*.25; if(s.a<.002) discard; // written out: as a loop, Chrome on a Mac makes it four times too dark
  float al=s.a*c.y*clamp(d.y>.5?.5-over(px):.5+over(px),0.,1.); o=vec4(show(s.rgb/s.a,px/res)*al,al); }`;
const BOX = `#version 300 es
in vec2 at; uniform vec4 box; void main(){ gl_Position=vec4(mix(box.xy,box.zw,at)*2.-1.,0.,1.); }`;
// The skin of water the ball lifts: it tears open on top, slides off the shoulders, stands there for a moment as a thin crown, and some hangs on underneath.
// jump: where, how high the ball is above the sea, any number. rim: the crown's edge: how far out, how high, how long its points, how far torn. stands: how much of the crown is left
// foot: how far out the crown starts, how much water hangs on the ball, how high up, how thick on top. coat: how much lies on the ball, where it ends, how far it has slid
const SKIN = (SHOW) => HEAD(SHOW) + `
uniform vec4 rim, foot, coat; uniform vec3 jump; uniform float age, fingers, stands; vec2 bend=vec2(0); float shine=0., dark=1., al=0., sap=0.;
vec2 crest(float a,float fl){ float u=a/6.2831853*fingers, m=0.; for(int k=-1;k<2;k++){ float j=floor(u)+float(k), i=mod(j,fingers), d=u-j-.5-.3*sin(i*2.4+jump.z); m=max(m,exp(-sqrt(d*d+.003)/.13)*(.6+.4*sin(i*4.1+jump.z*1.3))); } m*=fl;
  return vec2(rim.y*(.68+fl*(.19*sin(2.*a+jump.z)+.16*sin(3.*a+jump.z*2.3)))+rim.z*m,m); } // how high the edge is on this side, and how much of a point
float wide(float y,bool thin){ float r=Ro+foot.w, s=sqrt(max(r*r-(y-jump.y)*(y-jump.y),0.)), k=clamp(y/rim.y,0.,1.3), f=foot.y*exp(-y/foot.z); return thin?mix(s,max(s,mix(foot.x,rim.x,k*sqrt(k))),rim.w)+f*coat.w:s+f; } // how far out the crown is, or the water that hangs on
void wall(float sg,bool thin,vec2 c){ // the near or the far side: how it bends the light, how much sea is in it
  vec2 P=c-vec2(thin?jump.x:mid.x,L); float v=1.+c.x*c.x/4900., z=0., y=max(P.y,0.), w=0., t=0.; for(int k=0;k<3;k++){ w=wide(y,thin); t=sqrt(max(v*w*w-P.x*P.x,0.)); z=(P.x*c.x/70.+sg*t)/v; y=max(P.y-c.y*z/70.,0.); }
  float x=P.x-c.x*z/70., dy=(wide(y+.05,thin)-w)/.05, away=(w*sqrt(v)-abs(P.x))/sqrt(1.+dy*dy), cov=min(away/cm+.5,1.); if(cov<=0.||w<=0.) return;
  float a=atan(x,z), side=t/w; a+=a<0.?6.2831853:0.; vec3 n=normalize(vec3(x/w,-dy,z/w)); vec4 q=n3d(vec3(sin(a)*w*.9,y*.2-age*8.,cos(a)*w*.9)+jump.z); float h=q.x, gz=1.-abs(n.z);
  if(thin){ float fl=smoothstep(.2,.8,side); vec2 cr=crest(a,fl); float go=(crest(a+.03,fl).x-cr.x)/.03/max(t,.6), d=(cr.x-y)/sqrt(1.+go*go); vec2 near=max(.16-vec2(away,d),0.); if(near.x>0.) d=min(d,.16-length(near));
    cov=clamp(.5+d/cm,0.,1.)*rim.w*smoothstep(.25,.85,stands)*(.45+.55*smoothstep(0.,.45,side)); if(cov<=0.) return;
    bend-=vec2(q.y*cos(a)-q.w*sin(a),q.z*.3)*z/w*side*.034*cov; bend.x-=n.x*pow(abs(n.x),5.)*.007*cov; t=.045+.15*cr.y*cr.y+.09*h*h; float e=clamp(d/t-1.,-1.,1.), edge=step(d,2.*t)*cov*smoothstep(-.3,.6,side); bend.y+=e*.03*edge; dark*=1.-edge*.34*smoothstep(.35,1.,abs(e))-cov*(.05+.06*smoothstep(.45,.75,h));
    shine+=edge*.5*exp(-(e+.2)*(e+.2)*17.4)*(.15+1.3*pow(n3(vec3(sin(a)*9.,cos(a)*9.,age*9.+jump.z)),2.))+cov*(.05*pow(gz,2.)+.28*pow(gz,8.)); sap=1.-(1.-sap)*(1.-cov*.55*exp(-y/.45)); }
  else { float s=foot.y*exp(-y/foot.z), shut=1.-rim.w; cov*=max(shut,smoothstep(.03,.25,s)); if(cov<=0.) return; bend-=n.xy*vec2(.05,.085)*(s/(s+.35)+smoothstep(.75,1.,length(n.xy))*.8)*cov*shut; bend.x-=n.x*.03*rim.w*cov;
    float th=clamp(1.3*s/(s+.4)+(h-.5)*.9*exp(-y/.9),0.,1.)*rim.w; sap=1.-(1.-sap)*(1.-th*th*(3.-2.*th)*cov); shine+=cov*(.03*pow(gz,2.)+.16*pow(gz,8.)); }
  al=max(al,cov); }
void main(){
  vec2 px=gl_FragCoord.xy, c=at0(px), b=(c-mid.xy)/Ro; float up=over(px)*cm, y=c.y-L, bb=dot(b,b); if(up<0.) discard;
  if(bb<1.&&coat.x>.002){ vec3 n=vec3(b,sqrt(1.-bb)), m=vec3(n.x*5.,n.y*1.1+coat.z,n.z*5.)+jump.z; vec4 q=n3d(m)+n3d(m*2.3)*vec4(.4,vec3(.92));
    float low=acos(clamp(n.y,-1.,1.))-coat.y+.7*(n3(vec3(n.x*7.,3.,n.z*7.)+jump.z)-.5); al=smoothstep(0.,.35,low)*smoothstep(0.,.30,1.-bb); bend-=vec2(q.y,q.z*.5)*al*coat.x*.022; }
  if(rim.w<1.||y<foot.z*4.5){ if(bb>=1.) wall(-1.,false,c); wall(1.,false,c); } // it goes where the ball goes. The crown stays where the jump was
  if(rim.w*stands>0.&&y<(rim.y+rim.z)*1.2){ if(bb>=1.) wall(-1.,true,c); wall(1.,true,c); }
  if(al<=.003) discard; al*=smoothstep(0.,.10,up); vec3 col=there(px,bend,5.); col=mix(col,min(seen(vec2(b.x<0.?.02:.98,horizon+(L*1.75-.9-2.4*sap*sap)/cm/res.y)),2.)*mix(vec3(1.5,1.45,1.4),vec3(1.),sap),sap)*dark+vec3(.95,.97,1.)*shine; // where it's thick you see the sea in it
  o=vec4(show(col,px/res),1.)*min(al,1.); }`;

// A jump of strength k by a ball of radius R: how high the water is lifted before it tears, when, and then how far out and how high its edge is
const lift = (k) => .85 + 2.55 * k, torn = (k) => .0095 * lift(k) / Math.max(k, .1), rim = (t, k, R) => { t = Math.max(0, t - torn(k)); return [R * (1.52 - 1.12 * Math.exp(-t / .05)), lift(k) + 32 * k * t - 490 * t * t]; };
function made(seed, k, R) { // all the water of one jump
  const r = dice(seed), t1 = torn(k), n = Math.round(8 + 6 * k), odd = seed % 97 * .37, fast = .45 + .55 * k, few = Math.floor(k * 3 + .3), lines = [], runs = [], pane = [], one = (...v) => [...v, r() * TAU]; // which side, when, how far out, how high, how fast up, how fast out, how big
  for (let i = 0; i < n; i++) if (r() < .5 + .55 * k) { // strings of beads come off the points of the crown and part
    const a = (i + .5 + .3 * Math.sin(i * 2.4 + odd)) / n * TAU, up = (55 + 122 * (1 + r()) * (.3 + .2 * Math.sin(i * 4.1 + odd * 1.3))) * fast, out = (12 + 58 * r()) * fast, line = []; let t = t1 + .012 + .035 * r(), v = 1, size = (.08 + .38 * r() ** 2.2) * (.6 + .4 * k); const [d, y] = rim(t, k, R);
    for (let j = 0, many = (1.2 + 3 * r()) * (.5 + .5 * k); j < many; j++) { line.push(one(a + .1 * (r() - .5) * j, t, d, Math.max(.2, y * (.68 + .19 * Math.sin(2 * a + odd) + .16 * Math.sin(3 * a + odd * 2.3)) + .3), up * v, out * v, size)); v *= .96 - .22 * r(); size = Math.max(.035, size * (.3 + .6 * r())); t += .002 + .006 * r(); }
    lines.push(line);
  }
  for (let i = 0; i < 11 * k; i++) { const t = t1 + .05 * r(), [d, y] = rim(t, k, R); lines.push([one(r() * TAU, t, d + r() * .6, Math.max(.3, y * r()), (60 + 120 * r()) * fast, (20 + 90 * r()) * fast, .03 + .06 * r() ** 2)]); } // fine ones
  for (let i = 0; i < 12 * k; i++) { const u = .5 + r() ** 1.3, w = 1.1 + 1.1 * r(), H = 2 * R * Math.min(1, .2 + k), y = H * Math.sin(u) - R + R * Math.cos(w); if (y > .4) lines.push([one(r() * TAU, u * .127, R * Math.sin(w) + .1, y, H * 7.85 * Math.cos(u) * (.7 + .3 * r()) + 12 * r(), 6 + 34 * r(), .05 + .17 * r() ** 2)]); } // what the ball shakes off on its way up
  for (let i = 0; i < 4 + 17 * k; i++) { const still = i >= 2 + 5 * k, t = .2 + (still ? .2 : .8) * r() ** 1.3; runs.push({ a: (r() - .5) * 2.6, from: .3 + (still ? 1.3 : .8) * r(), t, end: still ? t + .6 + 1.3 * r() : 2.2, v: still ? 0 : .45 + .8 * r(), size: still ? .035 + .055 * r() ** 2 : .09 + .09 * r(), long: .12 + .16 * r(), wob: r() * TAU }); }
  for (let i = 0; i < few; i++) pane.push([(i + .15 + .7 * r()) / few, ((i + seed) & 1 ? .55 : 0) + .45 * r(), .17 + .16 * r(), .9 + 1.9 * r(), 1.1 + .8 * r(), .17 + .15 * r(), r() * TAU]);
  return { lines, runs, pane, n, odd, drips: [[(r() - .5) * 1.6, .95 + .2 * r()], [(r() - .5) * 1.6, 1.35 + .4 * r()]] };
}

export default function splash(gl, noise, SHOW) {
  if (!SHOW) return { on: () => false, draw() {} };
  const most = 240, EACH = 14, data = new Float32Array(most * EACH), corners = gl.createBuffer(), buf = gl.createBuffer(); let n = 0, key = '', J = null, calls = 0, fine;
  gl.bindBuffer(gl.ARRAY_BUFFER, corners); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  const build = (vs, fs, ...more) => { // nobody waits for it
    const p = gl.createProgram(), v = gl.createVertexArray(); for (const [kind, text] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(kind); gl.shaderSource(o, text); gl.compileShader(o); gl.attachShader(p, o); }
    gl.bindVertexArray(v); ['at', ...more].forEach((name, i) => { gl.bindAttribLocation(p, i, name); gl.bindBuffer(gl.ARRAY_BUFFER, i ? buf : corners); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, i % 4 ? 4 : 2, gl.FLOAT, false, i && EACH * 4, i && i * 16 - 16); gl.vertexAttribDivisor(i, i && 1); }); gl.bindVertexArray(null); gl.linkProgram(p);
    return { p, u: new Proxy({}, { get: (o, k) => (k in o ? o[k] : (o[k] = gl.getUniformLocation(p, k))) }), use() { gl.useProgram(p); gl.bindVertexArray(v); } };
  };
  const P = build(VS, DROP(SHOW), 'ia', 'ib', 'ic', 'id'), Q = build(BOX, SKIN(SHOW)), ok = () => (fine = fine ?? [P, Q].every(({ p }) => gl.getProgramParameter(p, gl.LINK_STATUS) || console.error('splash: ' + gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map((o) => gl.getShaderInfoLog(o)))));
  const add = (x, y, dx, dy, head, { long = 0, wide = 0, side = 0, eye = .22, solid = 1, behind = 0, tall = 1, sag = 0, bubble = 0 } = {}) => { if (n < most && solid > .004 && head > .2) data.set([x, y, dx, dy, head, long, wide, side, eye, solid, behind, tall, sag, bubble], EACH * n++); };
  let u, X, Y, L, R; // this frame: pixels in a centimeter, the middle, the horizon, the sea, the ball

  function thrown(s, f) { // 1. what flies
    const [x0, age] = s.splash, list = [], see = (a, d, h) => { const z = Math.cos(a) * d, m = u * f.far / (f.far - z); return [X + (x0 + Math.sin(a) * d) * m, Y + (L + h) * m, m, z]; };
    if (age < .8) for (const line of J.lines) { let under = null; for (let j = line.length - 1; j >= 0; j--) {
      const [a, t0, d, y0, up, out, size, wob] = line[j], t = age - t0, h = y0 + up * t - 490.5 * t * t; if (t < 0 || h < -.3) { under = null; continue; }
      const p = see(a, d + out * t, h), [x, y, m, z] = p, q = see(a, d + out * (t - .004), h - (up - 981 * t) * .004), r = size * Math.min(1, .6 + t / .03), tie = under ? (1 - ease(.012, .034 + .1 * r, t)) * ease(16 * r, 8 * r, Math.hypot(under[0] - x, under[1] - y) / m) : 0; // each hangs on the one below until the thread between them breaks
      const [tx, ty] = tie > 0 ? under : q, l = Math.hypot(tx - x, ty - y) || 1, v = Math.hypot(x - q[0], y - q[1]) / m; list.push([z, x, y, (tx - x) / l, (ty - y) / l, r * m, { long: tie > 0 ? l * tie : r * m * 1.6 * (1 - ease(.02, .07, t)), wide: r * m * (.25 + .35 * tie), behind: z < 0 ? 1 : 0, tall: 1 + Math.min(.5, .25 * v / (r + .05)) + .15 * Math.exp(-t / .12) * Math.cos(t * 28 / (r + .15) + wob) }]); under = p;
    } }
    list.sort((a, b) => a[0] - b[0]); for (const l of list) add(...l.slice(1));
  }
  function runs(s) { // 2. what runs off the ball
    const age = s.splash[1], end = Math.acos(clamp((L - s.y) / R, -1, 1)), at = (a, w) => [X + (s.x + R * Math.sin(w) * Math.sin(a)) * u, Y + (s.y + R * Math.cos(w)) * u, Math.sin(w) * Math.cos(a)], eye = .1; if (age > 2.4) return;
    for (const d of J.runs) {
      const t = age - d.t, way = (w) => d.a + .05 * Math.sin(w * 6 + d.wob) + .02 * Math.sin(w * 17 + d.wob * 2), w = d.from + d.v * t * (.7 + 1.1 * t) * Math.sin(Math.min(d.from + .35, 1.57)), w0 = Math.max(d.from, w - d.long * (1 + .6 * t)), left = 1 - ease(end, end + .1, w), solid = ease(0, .12, t) * ease(d.end, d.end - .4, age); if (t < 0 || w0 > end || solid <= 0) continue;
      const v = Math.min(w, end + .02), [x, y, nz] = at(way(v), v), p = at(way(v - .02), v - .02), q = at(way(w0), w0), l = Math.hypot(p[0] - x, p[1] - y), tx = (p[0] - x) / l, ty = (p[1] - y) / l, ex = q[0] - x, ey = q[1] - y, see = solid * ease(.12, .5, nz);
      for (let j = 1; j < 5 && d.v; j++) { const b = d.from + j * .13 + .05 * Math.sin(j * 7 + d.wob), late = (w0 - b) / d.v; if (late > 0 && late < .7 && b < end) { const [x, y] = at(way(b), b); add(x, y, 0, 1, (.028 + .02 * Math.sin(j * 5 + d.wob) ** 2) * u, { eye, solid: see * ease(.7, .3, late) }); } } // what it leaves behind
      add(x, y, tx, ty, d.size * Math.max(left, .3) * u * Math.sqrt(Math.max(nz, .3)), { long: Math.max(0, ex * tx + ey * ty), wide: d.size * .74 * u * Math.max(nz, .3), side: ey * tx - ex * ty, eye, solid: see * left, tall: d.v ? 1.3 : 1.05, sag: .08 });
    }
    for (const [a, when] of J.drips) { const t = age - when, w = Math.min(1.75, end - .1), late = Math.max(0, t - .3), hang = ease(0, .3, t), [x, y] = at(a, w); if (t > 0 && t < .5 && end > 1.7) add(x, y - (.05 + .12 * hang + 490.5 * late * late) * u, 0, 1, (.05 + .08 * hang) * u, { long: .25 * u * hang * (1 - ease(0, .02, late)), wide: .05 * u, eye: .14, solid: ease(0, .08, t), tall: 1.15, sag: .1 }); }
  }
  // 3. On the glass of the phone, where a centimeter looks like 1.75. A drop hangs, lets go, leaves a trail and a few beads, and the sea takes it back
  function hang(x, y0, t, stay, run, size, wob, more, lean = 0) {
    const g = u * 1.75, all = y0 - L + .3, go = clamp((t - stay) / (run + all * .12)), y = y0 - all * go * go * (1.35 - .35 * go) - .1 * ease(0, stay, t) * Math.min(1, all), long = Math.min(y0 - y, size * (1.5 + 5 * go)), r = size * (1 - .25 * go), way = (v) => X + (x + .06 * Math.sin(v * 2.6 + wob) + .03 * Math.sin(v * 7 + wob)) * g; if (t < 0 || go >= 1) return;
    for (let j = 1; j < 6; j++) { const b = y0 - j * .62 - .2 * Math.sin(j * 4 + wob), late = b - y - long; if (late > 0 && size > .15) add(way(b), Y + b * g, 0, 1, (.03 + .035 * Math.sin(j * 3 + wob) ** 2) * g, { solid: ease(2.2, .9, late), sag: .06 }); }
    add(way(y), Y + y * g, Math.sin(lean), Math.cos(lean), r * g, { long: long * g, wide: r * .6 * ease(r * .6, r * 2.4, y0 - y) * g, side: way(y) - way(y + long), eye: .27, tall: 1.04 + .16 * go + .22 * Math.exp(-t / .13) * Math.cos(69 * t), sag: .015 + .025 * ease(0, .4, t), ...more });
  }
  const lively = (s) => (s.L > -11 && s.made > 0 ? clamp((s.wave - .31) / .21) : 0); // how much the waves leave
  function glass(s, f) {
    const g = u * 1.75, wide = f.pw / g, from = -f.cx * wide, top = (f.ph - 96 * f.css / f.cm - Y) / g, low = (.27 * f.ph - Y) / g, much = lively(s), m = Math.round(clamp(wide * .62, 5, 18)), age = s.splash[1]; // clear of the words and the bar
    if (much > 0) for (let i = 0; i < m; i++) { // beads just above the water come with the waves, find each other and slide back in
      let r = dice(i * 131 + 7); const every = 4.4 + 3.6 * r(), at = s.t / every + r(), t = at % 1 * every; r = dice(i * 131 + Math.floor(at) * 977); // another place every time
      const thr = (i * .618 + .3) % 1 * .75, on = ease(thr, thr + .2, much), x = from + (i + .15 + .7 * r()) / m * wide, base = r() * 1.25, y0 = base + Math.ceil((L + .16 - base) / 1.25) * 1.25, high = y0 - L, stay = 1.1 + 1.8 * r(), size = (.075 + .13 * r() ** 2) * ease(-.1, .35, t) * ease(0, .05, on) * ease(1.25, 1.15, high) * ease(0, .2, age - .1 - .5 * thr), near = 1 - ease(stay * .35, stay * .8, t), a = r() * TAU;
      if (y0 > low && y0 < top) hang(x, y0, Math.max(t, on < 1 ? stay + (1 - on) * (.5 + .5 * high) : 0), stay, .4 + .4 * high, size * (1.1 - .1 * near), a, near > 0 && a > 3.4 ? { long: size * (1.2 + 1.1 * near) * g, wide: -size * (.25 + .4 * near) * g * ease(0, .1, near), side: 0, sag: 0 } : {}, near > 0 && a > 3.4 ? a - 4.8 : 0);
    }
    if (J && s.splash[2] > .02 && age < 6) for (const [x, h, t, stay, run, size, wob] of J.pane) { const y = Math.max(s.L + 1, low), y0 = y + h * (top - y); if (y0 < top) hang(from + (.06 + .88 * x) * wide, y0, age - t, stay, run, size * ease(-.01, .02, age - t), wob); } // two or three that land higher up after a big jump
  }
  function breath(s) { // 4. the air that goes down with the ball and comes up along it
    const r = dice(s.glass * 13 + 5), deep = L - s.y, some = ease(.5, .75, s.press) * ease(0, 1.5, deep); if (some > 0) for (let i = 0; i < 34; i++) {
      const t = s.touch[2] - .2 - .75 * r() ** .8, a = (r() - .5) * 2.9 + .1 * Math.sin(t * 13 + i), size = .026 + .085 * r() ** 2.4, w = 1.25 + .9 * r() - (15 + 13 * r()) * t / R, w1 = Math.max(w, .22), off = (w1 - w) * R, nz = Math.sin(w1) * Math.cos(a), q = R + size; if (t < 0 || (off > 0 && off * 1.15 > deep - R + .15)) continue;
      add(X + (s.x + Math.sin(w1) * Math.sin(a) * q + .12 * Math.sin(t * 17 + i) * ease(0, .4, off)) * u, Y + (s.y + Math.cos(w1) * q + off * 1.15) * u, 0, 1, size * u, { solid: some * ease(0, .08, t) * ease(-.2, .25, nz + .2), tall: .96, bubble: 1 });
    }
  }
  return {
    on(s) {
      if (++calls === 3 && ok()) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); Q.use(); gl.uniform4f(Q.u.box, 0, 0, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); P.use(); gl.uniform2f(P.u.res, 1e6, 1e6); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1); gl.bindVertexArray(null); gl.disable(gl.BLEND); } // both once, on no pixels, before anything moves. Otherwise the first jump would stutter
      return (s.splash[2] > .02 && s.splash[1] < 6) || lively(s) > 0 || (s.press > .5 && s.y < s.L && s.touch[2] > .2 && s.touch[2] < 1.7);
    },
    draw(s, f, through) {
      if (!ok()) return;
      const [x0, age, k] = s.splash, wet = k > .02 && age < 6, ready = (P) => { P.use(); aim(gl, P, s, f, noise); through(P); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, noise); gl.uniform1i(P.u.N, 2); };
      u = 1 / f.cm; X = f.cx * f.pw; Y = f.horizon * f.ph; L = level(s); R = radii(s.V)[1]; n = 0;
      if (wet) { const id = [x0, k, s.glass, s.V].join(); if (id !== key) { key = id; J = made(Math.abs(Math.round(x0 * 997) * 31 + Math.round(k * 9973) * 17 + s.glass * 7), k, R); } }
      if (wet && age < .75) {
        const [r1, y1] = rim(age, k, R), a = age - torn(k), w = Math.max(R, r1) * 1.25 + 3, set = (name, ...v) => gl['uniform' + v.length + 'f'](Q.u[name], ...v); ready(Q); set('age', age); set('fingers', J.n); set('jump', x0, s.y - L, J.odd); set('stands', y1 > 0 ? y1 / lift(k) * ease(.25, .6, k) : 0);
        set('rim', r1, Math.max(y1, .02), 1.5 * k * ease(0, .05, a) * ease(0, 1.4, y1), ease(0, .022, a)); set('foot', R * (.97 + 1.5 * Math.max(0, age - .05)), (.4 + 1.2 * k) * ease(0, .03, age) * ease(.6, .2, age), .28 + .55 * k * ease(.02, .14, age), .1 + .4 * k * Math.exp(-age / .018));
        set('coat', (.35 + .65 * k) * Math.exp(-age / .22), Math.max(-.6, a * 4.4 - .5), 1.6 * (1 - Math.exp(-age / .16)), ease(.14, .08, age)); set('box', (X + (Math.min(x0, s.x) - w) * u) / f.pw, (Y + (L * 1.75 - .7) * u) / f.ph, (X + (Math.max(x0, s.x) + w) * u) / f.pw, (Y + (Math.max(s.y + R + .6, L + y1 * 1.4 + 3) + .3) * u) / f.ph); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (wet) { runs(s); thrown(s, f); } breath(s); L += .24; glass(s, f);
      if (n) { ready(P); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * EACH); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); } gl.bindVertexArray(null);
    },
  };
}
