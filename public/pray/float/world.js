// world.js: what is always there. The sky, the sand, the water, and where you're standing. Lengths are centimeters, light is linear.
import { SKY } from './sky.js';
export const GLASS = 453.6 / 2.5; // a pound of glass, in cubic centimeters
const ball = 3 / (4 * Math.PI);
export const radii = (V) => [Math.cbrt(V * ball), Math.cbrt((V + GLASS) * ball)]; // inside and outside, for V ml of air
export const WORLD = `#version 300 es
precision highp float; precision highp int;
uniform vec2 res; uniform float cm, horizon, cx; uniform vec3 eye; // the screen, and where you stand
uniform float T, day, eyes, turned, wheel, bed, L, wave;            // time, light, the stars, the sand, the sea
uniform float Ri, Ro, hot; uniform vec3 mid, ring, dye; uniform vec4 rot, lamp; uniform float lampk; // the ball, the rings it left, what its glass swallows, and the hot thing that lights the sand
uniform sampler2D N;
const float ZF=30., NW=1.333, NG=1.52, SL=.02;                      // the glass of the phone stands ZF in front of the ball. The beach drops SL for every centimeter toward the sea
vec3 look(vec2 px){ return normalize(vec3((px-vec2(cx,horizon)*res)*cm,-eye.z)); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
// N holds the four corners of every square, so one look is one square and the slope comes exact. d: x is the value, the rest is the slope
float n2(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); vec4 c=texelFetch(N,ivec2(i)&255,0); return mix(mix(c.r,c.g,f.x),mix(c.b,c.a,f.x),f.y); }
vec3 n2d(vec2 p){ vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.); vec4 c=texelFetch(N,ivec2(i)&255,0); vec3 k=vec3(c.g-c.r,c.b-c.r,c.r-c.g-c.b+c.a); return vec3(c.r+k.x*u.x+k.y*u.y+k.z*u.x*u.y,d*(k.xy+k.z*u.yx)); }
vec4 n3d(vec3 p){ vec3 i=floor(p),f=p-i,u=f*f*(3.-2.*f),d=6.*f*(1.-f); ivec2 j=ivec2(i.xy)+ivec2(37,17)*int(i.z); vec4 a=texelFetch(N,j&255,0), e=texelFetch(N,(j+ivec2(37,17))&255,0)-a, m=a+e*u.z;
  return vec4(mix(mix(m.r,m.g,u.x),mix(m.b,m.a,u.x),u.y),d*vec3(mix(m.g-m.r,m.a-m.b,u.y),mix(m.b-m.r,m.a-m.g,u.x),mix(mix(e.r,e.g,u.x),mix(e.b,e.a,u.x),u.y))); }
float n3(vec3 p){ return n3d(p).x; }
${SKY}vec3 heat(float t){ // color of a glowing solid at t kelvin, linear, brightness eased so the eye can follow it down
  vec3 w=exp(-14388./(vec3(.61,.55,.465)*t))*vec3(1.,1.678,3.885); float k=exp(-14388./(.61*t)), r=exp(-14388./(.61*1400.));
  return w/k*pow(k/r,.42); }
const mat2 R1=mat2(.8,.6,-.6,.8), R2=mat2(.28,.96,-.96,.28), R3=mat2(.98,.2,-.2,.98);
vec3 tint(float path){ return exp(-path*dye); }
vec2 rings(float r){ // where the ball came through: how high the water stands r centimeters from there, and how steep. One ring in front, and a train of them behind it
  float a=ring.y, x=r-1.5-15.*a, p=1.3*(r-1.5-11.*a); return ring.z*exp(min(x,0.)*.07-a*.8)*smoothstep(3.,-1.,x)*smoothstep(0.,.15,a)*vec2(.62*cos(p),-.72*sin(p)); }
`;
// The sea and the sand. Only the glass part draws them.
export const SHORE = `
uniform sampler2D G, C; // the sand close up, and what waves do to light. Both meet themselves at their edges
const vec3 EXT=vec3(.0160,.0068,.0092);
vec3 body(vec3 d){ vec3 b=mix(vec3(.010,.050,.040),vec3(.052,.172,.132),smoothstep(-.55,.04,d.y)); return mix(b,vec3(.30,.52,.45),smoothstep(.02,.75,d.y))*day; } // the water itself, looking that way
float deep(vec2 q){ // how much water stands over the sand at q. Below zero: how far that sand is out of it. The edge comes in tongues, and runs up and back
  float h=L-bed-SL*q.y; if(abs(h)>3.) return h;
  return h+exp(-h*h*.8)*(.50*(n2(vec2(q.x*.024+7.,T*.09))-.5)+.17*(n2(vec2(q.x*.09,T*.16+3.))-.5)+.16*sin(T*.83+2.5*n2(vec2(q.x*.012,2.)))*smoothstep(-13.6,-15.,L)); }
vec3 skin(vec2 p,float a,float px){ // which way the water leans at p. a: how lively, px: centimeters under one pixel; what's finer than that can't be seen
  vec3 A=n2d(p*vec2(.060,.10)+vec2(T*.10,T*.19)); float e=px*px; vec2 g=A.yz*vec2(.06,.11)/(1.+e*.06);
  if(px<6.){ vec3 B=n2d(p*R3*vec2(.24,.33)+vec2(-T*.21,T*.33)+.6*A.x); g+=R3*(B.yz*vec2(.10,.13))*smoothstep(6.,3.5,px)/(1.+e*.35); if(px<2.) g+=R1*n2d(p*R1*.86+vec2(T*.47,-T*.38)+.8*B.x).yz*.09*smoothstep(2.,1.2,px)/(1.+e*3.); }
  g*=a; float hb=L-mid.y; if(abs(hb)<Ro){ vec2 d=p-mid.xz; float r=length(d)+.01; g-=d/r*.8*exp(-max(r-sqrt(Ro*Ro-hb*hb),0.)*3.6); }
  if(ring.z>.01&&ring.y<4.){ vec2 d=p-vec2(ring.x,0.); float r=length(d)+.01; g+=d/r*rings(r).y*exp(-.25*e); }
  return normalize(vec3(-g.x,1.,-g.y)); }
float froth(vec2 p,float D,float px){ // foam: a thin line of bubbles where the sheet ends, and a little lace behind it
  if(D>.75) return 0.; float w=clamp(px*SL*1.5,.022,.35), l=log2(max(px*18.,1.)), a=textureLod(C,p*R1/14.+.06*n2(p*.3),l).r, b=.55*textureLod(C,p*R2/4.3,l+1.7).r+.55*textureLod(C,p*R1/7.1+.3,l+1.).r, here=smoothstep(.40,.66,n2(p*vec2(.09,.15)+vec2(T*.03,9.))), some=mix(.30+.70*smoothstep(.30,.66,n2(vec2(p.x*.055,T*.22))),.85*smoothstep(.42,.80,n2(vec2(p.x*.085+3.,T*.22))*.65+n2(vec2(p.x*.31,T*.4+7.))*.35),smoothstep(.4,2.,px)), e=abs(D+.20*(n2(p*vec2(.17,.09)+3.)-.5)+.05*(n2(p*.8)-.5)-.26);
  return (.45+.55*smoothstep(.08,.34,b))*some*smoothstep(0.,w*.4,D)*(1.-smoothstep(w*.7,w*2.4,D))+.75*(.35+.65*smoothstep(.08,.34,b))*(1.-smoothstep(w*.2,w*.8,e))*(1.-some)*smoothstep(.3,.6,here+.3)+.30*here*smoothstep(.30,.80,a+.4*b)*(.25+.75*smoothstep(.06,.30,b))*smoothstep(0.,.05,D)*(1.-smoothstep(.10,.66,D))*(1.-smoothstep(.3,1.5,px)); }
vec3 suds(){ return mix(vec3(.76,.80,.80),vec3(.62,.58,.50),1.-smoothstep(.02,.45,day))*(skylight()*1.35+sunlight()*.17); }
float web(vec2 p,float d,float px){ // the light that waves gather on a floor d centimeters down. Two layers going different ways, and it's bright where both are
  float l=max(log2(px*12.),0.)+4.*exp(-d*.12); return min(textureLod(C,p/24.+vec2(.010,.017)*T,l).r,textureLod(C,p*R1/19.+vec2(-.014,.008)*T+.37,l).r)*mix(7.4,5.1,smoothstep(.5,4.5,l)); }
// ---- the sand. D: the water over it, or under zero how far it is out of the water. plain: only its color, for what the glass mirrors
vec3 beach(vec3 p,float D,bool under,bool plain,float fine){
  vec2 q=p.xz; float dist=length(p-eye), px=dist*fine, up=max(eye.y-p.y,1.), pz=px*dist/up, grain=0., crust=0.; // centimeters under one pixel: across, and away from you
  vec3 a=vec3(.5,0,0), b=a; if(!plain){ a=n2d(q*vec2(.045,.10)+3.); b=n2d(q*R1*vec2(.17,.23)); } float wet=smoothstep(-2.6+1.6*b.x,-.10,D); vec2 g=a.yz*vec2(.045,.10)*.7/(1.+pz*pz*.03)+(R1*b.yz)*.028/(1.+pz*pz*.25); vec3 al=mix(vec3(.50,.425,.325),vec3(.245,.198,.148),wet)*(.88+.24*b.x);
  if(!plain){ vec4 t=textureLod(G,q*R2/32.,max(mix(log2(px),log2(pz),.68)+5.,0.));
    crust=smoothstep(.55,.60,a.x*.62+t.a*.38+.10*(b.x-.5))*(1.-wet); // where it was damp yesterday it dried into a thin plate
    g+=R2*(t.rg-.5)*mix(.62,.40,max(wet,crust)); al*=(.80+.40*t.a)*(1.+.10*crust-.45*crust*(1.-crust));
    grain=textureLod(G,vec2(q.x,13.*log(max(eye.z-q.y,4.)))*R1/16.,log2(max(px*64.,1.))).b*2.-1.; al*=1.+grain*mix(.75,.55,wet); } // a grain stands up, so it's round on the screen whatever the distance
  vec3 n=normalize(vec3(-g.x,1.,-g.y)), rel=p-mid, lit=vec3(0); float foot=length(q-mid.xz), ao=1.-.80*exp(-max(foot-1.2,0.)*.42)*smoothstep(Ro+3.,Ro-.4,mid.y-bed)*(1.-smoothstep(700.,900.,hot));
  if(hot>760.){ vec3 l=lamp.xyz-p; float d2=dot(l,l); l*=inversesqrt(d2); lit+=heat(hot)*max(dot(n,l)+.12*grain*sqrt(max(1.-l.y*l.y,0.)),0.)*lamp.w*lamp.w/d2*lampk*smoothstep(760.,900.,hot); }
  vec3 moon=moonlight(), sk=skylight()-moon*moonD().y, sun=sunlight()*sunup(vec3(p.x,max(p.y,-13.),p.z)); float dd=max(D,0.), sea=under||D>0.?1.-exp(-dd*.22):0.;
  if(!plain&&day<.52){ vec3 md=moonD(); float ma=dot(-rel,md), ms=.06+.006*max(ma,0.); vec3 off=rel+md*ma; float mw=length(off)/Ro, here=smoothstep(Ro+3.,Ro-.4,mid.y-bed)*(1.-smoothstep(700.,900.,hot)); if(ma>0.) moon*=mix(vec3(1),mix(vec3(1),tint(.55)*.30,1.-smoothstep(1.-ms,1.+ms,mw))+1.4*tint(.3)*exp(-mw*mw*14.),here); } lit+=moon*max(dot(n,moonD()),0.)*ao+sk*mix(vec3(1),vec3(1.75,1.28,.95),smoothstep(.12,.5,day)*(1.-smoothstep(.74,1.,day)))*(1.+.8*smoothstep(.12,.36,day)*(1.-smoothstep(.40,.66,day)))*ao*(1.+.35*g.y+.10*grain)*(1.-sea);
  if(day>.5&&sea<1.){ vec3 s=sunD(); s=normalize(vec3(s.x*1.4,max(s.y,0.)+.10,s.z)); // the sun is lifted a little, or every grain would lie in the shadow of the one before it
    float along=dot(-rel,s), w=length(rel+s*along)/Ro, soft=.05+.006*max(along,0.); vec3 through=vec3(1); if(along>0.&&!plain) through=mix(vec3(1),tint(.55)*.80,1.-smoothstep(1.-soft,1.+soft,w))*(1.-.62*exp(-pow((w-.94)/(.05+soft),2.)))+.22*exp(-pow((w-1.13-soft)/(.05+soft),2.)); // what the ball does to the light on its way
    lit+=.86*sun*through*mix(1.,ao,.6)*max(dot(n,s)+.06*grain,0.)*(1.-sea); }
  if(sea>0.){ vec3 s=normalize(vec3(-.22,1.,.58)); float along=dot(-rel,s), w=length(rel+s*along)/Ro, soft=.12+.008*max(along,0.), rl=ring.z>.01&&ring.y<4.?1.+clamp(1.7*rings(length(q-vec2(ring.x,0.))).x,-.5,1.5):1., sh=along>0.&&!plain?1.-.80*(1.-smoothstep(1.-soft*1.6,1.+soft*.7,w))+.55*exp(-pow((w-1.20)/.17,2.)):1.; // under water the light comes down steeply, bent and gathered by the waves
    lit+=sea*(mix(vec3(.84,.80,.68),vec3(.58,.82,.64),1.-exp(-dd*.07))*rl*dot(sun,vec3(.35,.5,.15))*(plain?1.:mix(1.,web(q+rel.y*.3,dd,sqrt(px*pz)),.85))*(.80+.9*g.y+.06*grain)+sk*mix(vec3(.85,.92,.85),vec3(.52,.82,.64),1.-exp(-dd*.07)))*mix(1.,sh,.9)*(.40+.60*exp(-dd*.045)); }
  return al*(lit+vec3(.0008,.001,.0016)*(1.-day)); }
`;
// The sand close up, drawn once when the room opens. rg: how it leans. b: grains, every one its own color, darker around its foot and paler toward the light. a: how pale it is
export const GRIT = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
vec4 h42(vec2 p){ vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx); }
vec3 bumps(vec2 p,float per){ vec2 i=floor(p); vec3 s=vec3(0); for(int k=0;k<9;k++){ vec2 c=i+vec2(k%3,k/3)-1.; vec4 h=h42(mod(c,per)+per*7.); vec2 d=p-c-h.xy; float w=max(1.-dot(d,d),0.); s+=(h.z*2.-1.)*vec3(w*w*w,-6.*w*w*d); } return s; }
void main(){
  vec3 s=vec3(0), b; float k=9., v=.30, w=.020, g=0., best=9.; for(int i=0;i<6;i++){ b=bumps(uv*k,k); s+=vec3(b.x*v,b.yz*w); k=floor(k*2.1); v*=.8; w=min(w*1.4,.07); }
  for(int l=0;l<2;l++){ float per=l==0?400.:230.; vec2 q=uv*per, i=floor(q); for(int k=0;k<9;k++){ vec2 c=i+vec2(k%3,k/3)-1.; vec4 h=h42(mod(c,per)+float(l)*211.+9.); if(l==1&&h.w>.34) continue; vec2 d=q-c-.5-(h.xy-.5)*(l==0?.8:.5); float r=length(d*mix(vec2(1.),vec2(.8,1.25),h.z))/(l==0?.80:.62);
    if(l==0&&r<best||l==1&&r<1.){ if(l==0) best=r; float a=fract(h.w*37.3); a=a<.035?-1.4:a>.985?1.5:(a-.5)*.9; g=(a+.9*d.y*(1.-.3*r))*(1.-.6*r*r)-(l==0?.95:.55)*smoothstep(.5,1.,r); } } }
  o=vec4(.5+.5*clamp(s.yz/.35,-1.,1.),.5+.5*clamp(g*.62+.21,-1.,1.),.5+.5*clamp(s.x,-1.,1.)); }`;
// What waves do to light: rays through a patch of sea, down to a floor. Where they bunch up there are bright lines.
export function net(n = 256, m = 512) {
  const a = new Float32Array(n * n), out = new Uint8Array(n * n), S = Float32Array.from({ length: 1024 }, (_, i) => Math.sin(i * Math.PI / 512)), W = [[3, 2, 90, .9], [-2, 4, 400, .9], [5, -1, 700, .5], [1, -5, 200, .5], [-6, -3, 900, .30], [4, 6, 330, .28], [7, 3, 610, .20], [-3, 8, 50, .17], [9, -4, 820, .11], [-8, -7, 470, .09]], q = 1024 / m, z = n / m;
  for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { let u = x * z, v = y * z; for (const [i, j, p, k] of W) { const c = S[((i * x + j * y) * q + p) & 1023] * k; u += i * c; v += j * c; }
    const X = Math.floor(u), Y = Math.floor(v), f = u - X, g = v - Y, l = X & (n - 1), r = (X + 1) & (n - 1), b = (Y & (n - 1)) * n, t = ((Y + 1) & (n - 1)) * n; a[b + l] += (1 - f) * (1 - g); a[b + r] += f * (1 - g); a[t + l] += (1 - f) * g; a[t + r] += f * g; }
  for (let i = 0; i < n * n; i++) out[i] = Math.min(255, a[i] * 50 * z * z); return out; // 50 is as bright as without any waves
}
// 0 to 1, the same for the same piece of glass on every phone
const chance = (glass, k) => { let x = Math.imul((glass | 0) + 1, 0x9E3779B1) ^ Math.imul(k + 1, 0x85EBCA6B); x ^= x >>> 15; x = Math.imul(x, 0x2C1B3C6D); x ^= x >>> 12; x = Math.imul(x, 0x297A2D39); x ^= x >>> 15; return (x >>> 0) / 4294967296; };
// how this piece turned out: seeds, streaks, how uneven, its number again; which way the streaks run; where the hollow sits off the middle; what its color swallows
export function temper(glass, wall) {
  const r = (k) => chance(glass, k), t = r(4) * 1.7 - .7, deep = .58 + .56 * r(10), a = r(5) * 6.283, b = .15 + r(6) * 1.2, c = r(7) * 6.283, y = r(8) * 2 - 1.2, h = Math.sqrt(Math.max(0, 1 - y * y)), d = wall * (.10 + .38 * r(9)), blue = [1.02, .24, .25], sea = [.92, .19, .42], olive = [.66, .19, .84], to = t < 0 ? blue : olive;
  return { knack: [r(0) ** 1.6, .25 + .75 * r(1), .6 + .6 * r(2), r(3) * 50], grain: [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], lop: [Math.cos(c) * h * d, Math.max(-1, y) * d, Math.sin(c) * h * d], dye: sea.map((v, i) => (v + (to[i] - v) * Math.abs(t) ** 1.5) * deep) };
}
// the sea bobs a little, exactly as much as the ball does in scene.js
export const level = (s) => s.level ?? s.L + s.wave * (.5 * Math.sin(s.t * 1.7) + .3 * Math.sin(s.t * 2.9 + 1)) * Math.min(1, Math.max(0, (s.L - s.bed + .5) / 3));
// sets everything WORLD asks for. f is the frame from picture.js, light what fire.js says about the light it throws.
export function aim(gl, P, s, f, noise, light) {
  const u = P.u, [a, b] = radii(s.V), c = light || { x: s.x, y: s.melt < 1 || s.gather < 1 ? s.bed + 1.6 + s.gather * 13.4 : s.y, z: 0, r: b, power: 1 }; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, noise); gl.uniform1i(u.N, 0);
  gl.uniform2f(u.res, f.pw, f.ph); gl.uniform3f(u.eye, 0, 0, f.far); gl.uniform3f(u.mid, s.x, s.y, 0); gl.uniform4f(u.rot, ...s.q); gl.uniform3f(u.ring, ...s.ring); gl.uniform4f(u.lamp, c.x, c.y, c.z || 0, c.r); gl.uniform1f(u.lampk, 2.6 * (c.power ?? 1));
  for (const [k, v] of [['cm', f.cm], ['horizon', f.horizon], ['cx', f.cx], ['T', s.t], ['day', s.day], ['eyes', s.eyes], ['turned', s.turn], ['wheel', s.wheel], ['bed', s.bed], ['L', level(s)], ['wave', s.wave], ['Ri', s.V < 5 ? .1 : a - .07], ['Ro', b], ['hot', s.hot]]) gl.uniform1f(u[k], v);
}
// 256 x 256 of noise, the same on every phone: at every point its own value and the ones to the right, above, and both.
export function noise(gl) {
  const n = 256, a = new Uint8Array(n * n * 4), base = new Uint8Array(n * n), t = gl.createTexture(); let r = 20261228;
  for (let i = 0; i < n * n; i++) { r = (r * 16807) % 2147483647; base[i] = (r & 65535) >> 8; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let k = 0; k < 4; k++) a[4 * (y * n + x) + k] = base[((y + (k >> 1)) % n) * n + (x + (k & 1)) % n];
  gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, a); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
}
