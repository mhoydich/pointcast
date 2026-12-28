import { fit } from './fit.js';
const q = new URLSearchParams(location.search), pose = q.get('pose') || 'start';
const canvas = document.getElementById('view'), dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
const PX = W < 700 ? 6.037 : 4.4; // CSS pixels in a millimetre
const GLSL = `
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm2(vec2 p,int o){ float a=.5,s=0.; for(int i=0;i<7;i++){ if(i>=o)break; s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
vec2 wr(vec2 i,float m){ return floor(mod(i+.5,m))+.5; }
float pn(vec2 p,float m){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h21(wr(i,m)),h21(wr(i+vec2(1,0),m)),f.x),mix(h21(wr(i+vec2(0,1),m)),h21(wr(i+vec2(1,1),m)),f.x),f.y); }
float pf(vec2 p,float m,int o){ float a=.5,s=0.; for(int i=0;i<6;i++){ if(i>=o)break; s+=a*pn(p+float(i)*13.,m); p*=2.; m*=2.; a*=.5; } return s; }
vec3 film(vec3 x){ x=max(x,0.); vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14; vec3 c=clamp(a/b,0.,1.); return pow(c,vec3(1./2.2)); }
vec3 dither(vec3 c,vec2 px){ float n=fract(52.9829189*fract(dot(px,vec2(.06711056,.00583715)))); return c+(n-.5)/255.*1.6; }
// a tapered bar between two points
float bar(vec2 p,vec2 a,vec2 b,float ra,float rb){ vec2 ba=b-a,pa=p-a; float l2=dot(ba,ba),rr=ra-rb,a2=l2-rr*rr,il2=1./l2,y=dot(pa,ba),z=y-l2; vec2 xx=pa*l2-ba*y; float x2=dot(xx,xx),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;
 if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-rb; if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-ra; return (sqrt(x2*a2*il2)+y*rr)*il2-ra; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
`;
const HAND = `uniform vec4 uF[15]; uniform vec2 uFr[15]; uniform int uDigits; uniform vec4 uP[6]; uniform vec2 uPr[6]; uniform float uS; uniform float uLone;
float hand(vec2 p){ float pal=1e3; if(uLone<.5) for(int i=0;i<6;i++) pal=smin(pal,bar(p,uP[i].xy,uP[i].zw,uPr[i].x,uPr[i].y),4.*uS); float d=pal;
 for(int j=0;j<5;j++){ if(j>=uDigits)break; float f=1e3; for(int k=0;k<3;k++){ int i=j*3+k; f=smin(f,bar(p,uF[i].xy,uF[i].zw,uFr[i].x,uFr[i].y),2.2*uS); } d=min(d,smin(f,pal,(uFr[j*3].x>13.*uS?20.:10.)*uS)); } return d; }
`;
const V = `#version 300 es
in vec2 at; out vec2 uv; void main(){ uv=at*.5+.5; gl_Position=vec4(at,0.,1.); }`;
function prog(v, f, tag) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s.trimStart()); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(tag + ' ' + gl.getShaderInfoLog(o)); return o; };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'at'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(tag + ' link ' + gl.getProgramInfoLog(p));
  const u = {}; return { p, u: new Proxy(u, { get: (o, k) => (k in o ? o[k] : (o[k] = gl.getUniformLocation(p, k))) }) };
}
const vao = gl.createVertexArray(); gl.bindVertexArray(vao); { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); }
const tri = () => { gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLES, 0, 3); };
function target(w, h, { wrap = gl.CLAMP_TO_EDGE, mips = false, byte = false } = {}) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const L = mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1;
  gl.texStorage2D(gl.TEXTURE_2D, L, byte ? gl.RGBA8 : gl.RGBA16F, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  return { t, fb, w, h, bind() { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); return this; }, mip() { gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); return this; } };
}
const tex = (P, name, t, unit) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u[name], unit); };

/* ---------- the wall, once ---------- */
const BIG = 3200, TILE = 200, BOX = 360; // millimetres
const hMacro = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float uSize; ${GLSL}
float ridge(float n){ return 1.-abs(2.*n-1.); }
void main(){ vec2 p=(uv-.5)*uSize; vec2 w=vec2(fbm2(p/260.+3.1,3),fbm2(p/260.+9.7,3))-.45, q=p+w*130.; float h=0.;
 h+=62.*(fbm2(q/680.+1.7,3)-.45); h+=11.*(fbm2(q/190.+4.2,3)-.45); h+=1.5*(fbm2(q/52.+8.8,3)-.45);
 float a=fbm2(vec2(q.x/700.,q.y/210.)+31.,4); h+=5.*smoothstep(.74,.99,ridge(a));                       // ledges, more across than up
 float dr=smoothstep(.50,.66,fbm2(p/430.+11.,3)); h+=dr*.5*sin(q.x/6.8+7.*fbm2(vec2(q.x/80.,q.y/520.),3)); // where water has run
 float cr=abs(fbm2(vec2(q.x*.75+q.y*.5,q.y*.35-q.x*.18)/330.+21.,4)-.47); float crack=exp(-cr*cr*160000.)*smoothstep(.52,.66,fbm2(p/420.+51.,2)); h-=1.6*crack;
 float stain=fbm2(q/210.+61.,5); o=vec4(h,stain,dr,crack); }`, 'macro');
const hDetail = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; ${GLSL}
void main(){ vec2 p=uv; float h=0.; h+=.85*(pf(p*7.,7.,3)-.45); h+=.30*(pf(p*29.,29.,3)-.45); h+=.21*(pf(p*97.,97.,3)-.45);
 float pit=0.; for(int s=0;s<2;s++){ float N=s==0?17.:41.; vec2 g=p*N,i=floor(g); float d=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=wr(i+vec2(x,y),N)-.5; vec2 r=h22(c+float(s)*71.); if(h21(c+9.+float(s)*13.)<(s==0?.90:.80))continue; vec2 e=(i+vec2(x,y)+r-g); e.x*=1.+.6*r.y; d=min(d,length(e)/(.30+.70*r.x)); } pit+=smoothstep(.42,.05,d)*(s==0?.55:.34); }
 h-=pit; float g=pf(p*230.,230.,2); h+=.13*(g-.45); o=vec4(h,g,pit,1.); }`, 'detail');
const slope = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uT; uniform float uMm; uniform int uKeep;
void main(){ ivec2 s=textureSize(uT,0),i=ivec2(gl_FragCoord.xy); 
 #define T(dx,dy) texelFetch(uT,ivec2((i.x+dx+s.x)%s.x,(i.y+dy+s.y)%s.y),0)
 vec4 c=T(0,0); float gx=(T(1,0).x-T(-1,0).x)/(2.*uMm),gy=(T(0,1).x-T(0,-1).x)/(2.*uMm); o=vec4(gx,gy,c.x,c.y); }`, 'slope');
const t0 = performance.now();
const macroH = target(1024, 1024, { mips: true }), macro = target(1024, 1024, { mips: true }), detH = target(1024, 1024, { wrap: gl.REPEAT }), det = target(1024, 1024, { wrap: gl.REPEAT, mips: true });
gl.disable(gl.BLEND); gl.useProgram(hMacro.p); macroH.bind(); gl.uniform1f(hMacro.u.uSize, BIG); tri(); macroH.mip();
gl.useProgram(hDetail.p); detH.bind(); tri();
gl.useProgram(slope.p); macro.bind(); tex(slope, 'uT', macroH.t, 0); gl.uniform1f(slope.u.uMm, BIG / 1024); tri(); macro.mip();
det.bind(); tex(slope, 'uT', detH.t, 0); gl.uniform1f(slope.u.uMm, TILE / 1024); tri(); det.mip();

/* ---------- a hand, as a distance field ---------- */
const fieldP = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float uBox; ${GLSL}${HAND}
void main(){ vec2 p=(uv-.5)*uBox; o=vec4(hand(p),0.,0.,1.); }`, 'field');
function setHand(P, h, dx = 0, dy = 0) {
  const F = new Float32Array(60), R = new Float32Array(30), A = new Float32Array(24), B = new Float32Array(12);
  h.digits.forEach((g, j) => { for (let k = 0; k < 3; k++) { const i = j * 3 + k; F.set([g.pts[k][0] + dx, g.pts[k][1] + dy, g.pts[k + 1][0] + dx, g.pts[k + 1][1] + dy], i * 4); R.set([g.rad[k], g.rad[k + 1]], i * 2); } });
  h.palm.forEach((b, i) => { A.set([b.a[0] + dx, b.a[1] + dy, b.b[0] + dx, b.b[1] + dy], i * 4); B.set([b.ra, b.rb], i * 2); });
  gl.uniform4fv(P.u.uF, F); gl.uniform2fv(P.u.uFr, R); gl.uniform4fv(P.u.uP, A); gl.uniform2fv(P.u.uPr, B); gl.uniform1i(P.u.uDigits, h.digits.length); gl.uniform1f(P.u.uS, h.s); gl.uniform1f(P.u.uLone, h.lone ? 1 : 0);
}
function field(h) { const f = target(720, 720); gl.disable(gl.BLEND); gl.useProgram(fieldP.p); f.bind(); gl.uniform1f(fieldP.u.uBox, BOX); setHand(fieldP, h); tri(); return f; }

/* ---------- a breath: mist, and drops, held back by the hand ---------- */
const mistP = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uField,uDet; uniform float uBox,uSeed,uFlow; uniform vec2 uAim,uMouth; uniform vec3 uPig; ${GLSL}
void main(){ vec2 p=(uv-.5)*uBox; vec2 sh=(p-uMouth)*.036; float d=texture(uField,(p-sh)/uBox+.5).x; float m=smoothstep(-.5,1.5,d);
 float r=length((p-uAim)*vec2(1.,.92)); float g=exp(-r*r/(2.*44.*44.))+.10*exp(-r*r/(2.*88.*88.)); float n=.55+.9*fbm2(p/19.+uSeed,3);
 float a=clamp(uFlow*g*n*m,0.,1.); o=vec4(uPig*a,a); }`, 'mist');
const dropV = `#version 300 es
precision highp float; uniform sampler2D uField; uniform float uBox,uSeed,uPx,uRun; uniform vec2 uAim,uMouth; uniform vec3 uPig; out vec4 vC; out float vR;
${GLSL}
void main(){ float i=float(gl_VertexID)+uSeed*977.; vec2 a=h22(vec2(i,uSeed)),b=h22(vec2(uSeed+3.,i)); float r=sqrt(-2.*log(max(a.x,1e-4)))*(46.+30.*step(.86,b.y)),t=6.28318*a.y; vec2 p=uAim+r*vec2(cos(t),sin(t)); vec2 sh=(p-uMouth)*.036; float d=texture(uField,(p-sh)/uBox+.5).x;
 float s=mix(.16,.62,b.x*b.x*b.x)+1.5*step(.993,b.x)*b.y; float on=step(s*.6,d); vR=s; gl_PointSize=max(1.5,on*2.6*s*uPx); gl_Position=on>.5?vec4(p/uBox*2.,0.,1.):vec4(9.); vC=vec4(uPig*(.82+.3*b.y),.42+.4*b.x); }`;
const dropP = prog(dropV, `#version 300 es
precision highp float; in vec4 vC; in float vR; out vec4 o; void main(){ vec2 e=gl_PointCoord*2.-1.; float a=smoothstep(1.,.62,length(e))*vC.a; o=vec4(vC.rgb*a,a); }`, 'drop');
const empty = gl.createVertexArray();
const RED = [.43, .088, .036], YEL = [.62, .34, .085], BLK = [.036, .030, .030];
// The mouth goes round the hand: three breaths, a third of the way each.
function breathe(paint, f, h, pig, from = 0, to = 3, seed = 1, amt = 1) {
  const c = h.centre, s = h.s, steps = 90; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); paint.bind();
  for (let b = from; b < to; b++) for (let i = 0; i < steps; i++) {
    const k = i / steps, a = (232 - (b + k) * 95) * Math.PI / 180 - h.g * -1, swell = Math.sin(Math.PI * Math.min(1, k * 1.15)) ** .6, aim = [c[0] + Math.cos(a) * 74 * s, c[1] + Math.sin(a) * 98 * s], mouth = [c[0] + Math.cos(a) * 46 * s, c[1] + Math.sin(a) * 60 * s];
    gl.useProgram(mistP.p); tex(mistP, 'uField', f.t, 0); gl.uniform1f(mistP.u.uBox, BOX); gl.uniform1f(mistP.u.uSeed, seed + b * 7 + Math.floor(i / 6) * .31); gl.uniform1f(mistP.u.uFlow, .046 * swell * amt); gl.uniform2f(mistP.u.uAim, ...aim); gl.uniform2f(mistP.u.uMouth, ...mouth); gl.uniform3f(mistP.u.uPig, ...pig); tri();
    gl.useProgram(dropP.p); gl.bindVertexArray(empty); tex(dropP, 'uField', f.t, 0); gl.uniform1f(dropP.u.uBox, BOX); gl.uniform1f(dropP.u.uPx, paint.w / BOX); gl.uniform1f(dropP.u.uSeed, seed + b * 90 + i + .5); gl.uniform2f(dropP.u.uAim, ...aim); gl.uniform2f(dropP.u.uMouth, ...mouth); gl.uniform3f(dropP.u.uPig, ...pig); gl.drawArrays(gl.POINTS, 0, Math.round(230 * swell * amt));
  }
  gl.disable(gl.BLEND);
}

/* ---------- everybody else ---------- */
const crowdP = prog(`#version 300 es
in vec2 at; out vec2 p; uniform vec2 uAt; uniform float uHalf,uBig; void main(){ vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; p=c*uHalf; gl_Position=vec4((uAt+p)/uBig*2.,0.,1.); }`, `#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform vec3 uPig; uniform float uSeed,uFade; uniform vec2 uC; ${GLSL}${HAND}
void main(){ float d=hand(p); vec2 q=(p-uC)/uS; float m=smoothstep(-.8,2.2,d); float n=fbm2(p/26.+uSeed,4),r=length(q*vec2(1.,.80)); float g=smoothstep(128.+52.*(n-.45),52.,r); g*=.62+.75*fbm2(p/70.+uSeed*1.7,3); float sp=step(.70,h21(floor(p/1.7)+uSeed))*.35; float a=clamp(g*(.95+sp),0.,1.)*m*uFade; a*=.72+.5*n; o=vec4(uPig*(.85+.3*n)*clamp(a,0.,.97),clamp(a,0.,.97)); }`, 'crowd');
let made = 0;
function crowd(count = 170) {
  const t = target(2048, 2048, { mips: true, byte: true }); t.bind(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(crowdP.p); gl.bindVertexArray(empty);
  let s = 4021; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, spots = []; let guard = 0;
  while (spots.length < count && guard++ < 9000) { const x = (rnd() - .5) * 2700, y = (rnd() - .5) * 2300, kid = rnd() < .24, size = kid ? .5 + rnd() * .2 : .82 + rnd() * .22; if (Math.hypot(x, (y + 10) * .8) < 178 + size * 70) continue; if (spots.some((o) => Math.hypot(o.x - x, o.y - y) < 92 * (o.size + size) * (.62 + .5 * rnd()))) continue; spots.push({ x, y, size }); }
  for (const { x, y, size } of spots) {
    const spread = .9 + rnd() * .35, lean = (rnd() - .5) * 1.0, left = rnd() < .72 ? -1 : 1, T = [[-74, 92], [-34, 172], [-8, 185], [17, 176], [44, 145]].map(([a, b], i) => { const cx = (a - 2) * spread * (.94 + rnd() * .12) + 2, cy = b * (.96 + rnd() * .07); return [left * cx * size, (cy - 100) * size]; }).map(([a, b]) => [a * Math.cos(lean) - b * Math.sin(lean), a * Math.sin(lean) + b * Math.cos(lean)]);
    const h = fit(T, { lean: lean * left, size }), k = rnd(), pig = k < .62 ? [.40, .085, .034] : k < .80 ? [.25, .062, .034] : k < .89 ? YEL : BLK, tone = .8 + rnd() * .4;
    gl.uniform2f(crowdP.u.uAt, x, y); gl.uniform1f(crowdP.u.uHalf, 215 * size); gl.uniform1f(crowdP.u.uBig, BIG); setHand(crowdP, h); gl.uniform3f(crowdP.u.uPig, ...pig.map((v) => v * tone)); gl.uniform1f(crowdP.u.uSeed, rnd() * 90); gl.uniform1f(crowdP.u.uFade, .55 + .44 * Math.pow(rnd(), .55)); gl.uniform2f(crowdP.u.uC, h.centre[0], h.centre[1] - 6); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); made++;
  }
  gl.disable(gl.BLEND); t.mip(); return t;
}

/* ---------- light ---------- */
const lookP = prog(V, `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D uMacro,uMacroH,uDet,uPaint,uCrowd,uField; uniform vec2 uC,uRes,uPaintAt; uniform float uMm,uBig,uTile,uBox,uCrowdOn,uAge,uPress; uniform vec3 uFire; uniform float uFireI; uniform vec4 uLed; uniform float uLedI,uTime; ${GLSL}
float mh(vec2 p,float l){ return textureLod(uMacro,p/uBig+.5,l).z; }
void main(){ vec2 px=gl_FragCoord.xy; vec2 p=uC+(px-.5*uRes)*uMm; vec4 A=texture(uMacro,p/uBig+.5),B=texture(uMacroH,p/uBig+.5); mat2 tw=mat2(.8,.6,-.6,.8);
 vec4 D=texture(uDet,p/uTile),E=texture(uDet,tw*p/(uTile*3.37)+.31); float near=smoothstep(1.4,.35,uMm);
 float dr=B.z,crack=B.w,stain=A.w; float glaze=uAge*smoothstep(.34,.62,stain*.55+dr*.45+.22*E.z);
 vec2 g=A.xy+(D.xy*.85)*(1.-.62*glaze)+transpose(tw)*E.xy*.42*(1.-.4*glaze); vec3 N=normalize(vec3(-g,1.));
 float h0=A.z+D.z*.7; 
 // bare limestone
 vec3 stone=mix(vec3(.60,.535,.43),vec3(.74,.685,.575),smoothstep(.28,.64,stain)); stone=mix(stone,vec3(.50,.385,.25),.55*smoothstep(.55,.74,stain)); stone*=.88+.26*D.w+.10*E.w; stone*=1.-.55*crack; stone*=1.-.25*clamp(-D.z*.6,0.,1.); stone=mix(stone,vec3(.70,.67,.60),dr*.25);
 // paint sits on it, thinner in the pits
 float grip=clamp(1.02+D.z*.20-crack*.5,.35,1.12); vec4 C=texture(uCrowd,p/uBig+.5)*uCrowdOn; vec2 q=(p-uPaintAt)/uBox+.5; vec4 P=all(greaterThan(q,vec2(.002)))&&all(lessThan(q,vec2(.998)))?texture(uPaint,q):vec4(0.);
 float ca=clamp(C.a*grip,0.,1.); vec3 al=stone*(1.-ca)+C.rgb*grip; float ed=smoothstep(.5,.40,max(abs(q.x-.5),abs(q.y-.5))); P*=ed*mix(1.,.95,uAge); float pa=clamp(P.a*grip,0.,1.); al=al*(1.-pa)+P.rgb*grip; al=max(al,0.);
 al=mix(al,al*.8+vec3(.115,.105,.085),glaze*.55); if(uAge>0.) al=mix(al,pow(al,vec3(1.32,1.38,1.46))*1.02,uAge*.75); float occ=clamp(1.-.055*max(0.,mh(p,4.)-A.z),.45,1.);
 // the hand that's there now: it blocks the light and sits close
 float hs=0.; if(uPress>0.){ vec2 fp=(p-uPaintAt); vec2 away=normalize(fp-uFire.xy+1e-3); float d1=texture(uField,(fp-away*9.)/uBox+.5).x,d0=texture(uField,fp/uBox+.5).x; hs=uPress*max(smoothstep(7.,-5.,d1)*.93,smoothstep(9.,-1.,d0)); if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))hs=0.; }
 vec3 c=vec3(0.); float j=fract(52.9829189*fract(dot(px,vec2(.06711056,.00583715))));
 if(uFireI>0.){ vec3 L=uFire-vec3(p,h0); float r=length(L); vec3 l=L/r; float nl=max(dot(N,l),0.); float reach=min(length(L.xy),mix(46.,120.,smoothstep(.2,1.2,uMm))),sl=l.z/max(length(l.xy),.05),s=0.; vec2 dir=normalize(L.xy); for(int i=0;i<10;i++){ float t=reach*(float(i)+j)/10.; t=t*t/reach+.6; float hh=mh(p+dir*t,uMm>.5?1.:0.)+texture(uDet,(p+dir*t)/uTile).z*.7*near; s=max(s,(hh-(h0+sl*t))/(1.2+.09*t)); } float shd=1.-clamp(s,0.,1.);
  float fall=uFireI/(r*r+2600.); vec3 warm=vec3(1.,.545,.215); vec3 H=normalize(l+vec3(0.,0.,1.)); float sp=pow(max(dot(N,H),0.),mix(18.,60.,glaze))*(.05+.35*glaze); c+=(al*nl*shd+sp*shd)*warm*fall*(1.-hs)*occ; c+=al*warm*fall*.075*occ*(1.-.6*hs); }
 if(uLedI>0.){ vec2 b=p-uLed.xy; float R=uLed.z; float e=length(b*vec2(1.,1.05))/R; float spot=exp(-pow(e,3.6))*.92+.10*exp(-e*e*.55)+.35*exp(-e*e*5.); vec3 L=vec3(uLed.xy+vec2(-.42,.55)*uLed.w,uLed.w)-vec3(p,h0); vec3 l=normalize(L); float nl=max(dot(N,l),0.); float sl=l.z/max(length(l.xy),.05),s=0.; vec2 dir=normalize(L.xy); for(int i=0;i<8;i++){ float t=70.*(float(i)+j)/8.+1.; s=max(s,(mh(p+dir*t,1.)-(A.z+sl*t))/(1.+.05*t)); } float shd=1.-clamp(s,0.,1.); vec3 H=normalize(l+vec3(0.,0.,1.)); float sp=pow(max(dot(N,H),0.),mix(24.,90.,glaze))*(.012+.16*glaze); c+=(al*nl*mix(.35,1.,shd)+sp*shd)*vec3(.96,.985,1.02)*spot*uLedI*occ; }
 o=vec4(dither(film(c),px),1.); }`, 'look');
const blank = target(4, 4);
let paintAt = [0, 0];
function look(v) {
  const P = lookP; gl.bindFramebuffer(gl.FRAMEBUFFER, v.fb || null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(P.p); gl.disable(gl.BLEND);
  tex(P, 'uMacro', macro.t, 0); tex(P, 'uMacroH', macroH.t, 1); tex(P, 'uDet', det.t, 2); tex(P, 'uPaint', (v.paint || blank).t, 3); tex(P, 'uCrowd', (v.crowd || blank).t, 4); tex(P, 'uField', (v.field || blank).t, 5);
  const u = P.u; gl.uniform2f(u.uC, ...(v.at || [0, 0])); gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform2f(u.uPaintAt, ...paintAt); gl.uniform1f(u.uMm, (v.zoom || 1) / PX / dpr); gl.uniform1f(u.uBig, BIG); gl.uniform1f(u.uTile, TILE); gl.uniform1f(u.uBox, BOX); gl.uniform1f(u.uCrowdOn, v.crowd ? 1 : 0); gl.uniform1f(u.uAge, v.age || 0); gl.uniform1f(u.uPress, v.press || 0);
  gl.uniform3f(u.uFire, ...(v.fire || [0, 0, 1])); gl.uniform1f(u.uFireI, v.fireI || 0); gl.uniform4f(u.uLed, ...(v.led || [0, 0, 1, 1])); gl.uniform1f(u.uLedI, v.ledI || 0); gl.uniform1f(u.uTime, 0); tri();
}
const say = (t, acts = []) => { document.getElementById('line').textContent = t; document.getElementById('acts').innerHTML = acts.map((a) => `<span>${a}</span>`).join(''); };

/* ---------- the visitors: fingertips in mm from the middle of the screen ---------- */
const HALF = [W / PX / 2, H / PX / 2], RAW = [[-74, 92], [-34, 170], [-8, 182], [17, 174], [44, 143]];
const lay = (turn, size, spread, [x, y], which, wob = 1.6) => which.map((d) => { const [a, b] = RAW[d], px = ((a - 2) * spread + 2) * size, py = b * size, c = Math.cos(turn), z = Math.sin(turn), n = Math.sin(d * 7.3 + x) * wob, m = Math.cos(d * 5.1 + y) * wob; return [px * c - py * z + x + n, px * z + py * c + y + m]; });
const WHO = {
  adult: lay(.50, .97, .92, [79, -102], [0, 1, 2, 3]), adult2: lay(.44, .92, .95, [70, -104], [0, 1, 2, 3]),
  child: lay(.30, .56, 1, [36, -72], [0, 1, 2, 3, 4], 1), over: lay(.42, .55, 1, [46, -76], [0, 1, 2, 3, 4], 1),
  fingers: lay(.52, 1, .8, [84, -118], [1, 2, 3]), one: [[4, 20]], 
};
const guess = (T) => { let m = 0; for (const a of T) for (const b of T) m = Math.max(m, Math.hypot(a[0] - b[0], a[1] - b[1])); const full = { 5: 93, 4: 64, 3: 40 }[Math.min(5, T.length)]; return full ? Math.min(1.02, Math.max(.5, m / full)) : .95; }; // how far apart they are is the best guess at how big the hand is
const who = q.get('who') || 'adult', h = fit(WHO[who], { size: guess(WHO[who]), glass: HALF }); const f = field(h);
console.log('fit', who, 'side', h.side > 0 ? 'right' : 'left', 'size', h.s.toFixed(2), 'turn', (h.g * 57.3).toFixed(0), 'err mm', h.err.toFixed(1), 'spread', h.spread, 'order', h.set.join());
const paint = target(1152, 1152, { mips: true }), LAMP = [96, -96, 78], LI = 25500;
const bare = { zoom: 1, at: [0, 0], fire: LAMP, fireI: LI };
if (pose === 'ember') { look({ ...bare, fire: [58, -88, 26], fireI: 900 }); say('It’s dark in here. Tap for a light.'); }
if (pose === 'start') { look(bare); say('Put your hand on the wall.'); }
if (pose === 'press') { look({ ...bare, field: f, press: 1 }); document.body.classList.add('handed'); say('Keep it there, and breathe out.'); }
if (pose === 'breath') { breathe(paint, f, h, RED, 0, 1); breathe(paint, f, h, RED, 1, 2, 4); paint.mip(); look({ ...bare, field: f, press: 1, paint }); document.body.classList.add('handed'); say('That’s red earth, water and a breath.'); }
if (pose === 'lifted') { breathe(paint, f, h, RED); paint.mip(); look({ ...bare, paint }); say('There you are.'); }
if (pose === 'whole') { breathe(paint, f, h, RED); paint.mip(); look({ zoom: 1.75, at: [h.centre[0] * .6, h.centre[1] + 4], fire: [165, -150, 128], fireI: LI * 3.0, paint }); say('And a flame, so you could see it.'); }
if (pose === 'dark') { look({}); say('Now it’s dark for 67,800 years.'); }
if (['company', 'found', 'end', 'wide', 'all', 'card'].includes(pose)) {
  breathe(paint, f, h, RED); paint.mip(); const cr = crowd(); const c0 = h.centre;
  if (pose === 'wide') { look({ zoom: 12, at: [0, 40], led: [0, 60, 1500, 1500], ledI: .66, paint, crowd: cr, age: 1 }); say(''); }
  if (pose === 'all') { look({ zoom: 10.5, at: [c0[0] + 30, c0[1] - 130], led: [c0[0] + 10, c0[1] + 30, 760, 1100], ledI: .74, paint, crowd: cr, age: 1 }); say('Nobody knows why you did it.', ['Send it to somebody', 'Again']); }
  if (pose === 'card') { look({ zoom: +(q.get('zoom') || 1.2), at: [c0[0] + 30, c0[1]], fire: [190, -150, 135], fireI: LI * 3.4, paint }); say(q.get('say') || ''); }
  if (pose === 'company') { look({ zoom: 5.2, at: [-250, 130], led: [-300, 215, 215, 520], ledI: .74, paint, crowd: cr, age: 1 }); say('You’ve had company.'); }
  if (pose === 'found') { look({ zoom: 3.6, at: [c0[0] + 10, c0[1] - 40], led: [c0[0] + 6, c0[1] + 6, 165, 460], ledI: .80, paint, crowd: cr, age: 1 }); say('There you are.'); }
  if (pose === 'end') { look({ zoom: 2.5, at: [c0[0] - 12, c0[1] - 30], led: [c0[0] - 6, c0[1] + 4, 165, 440], ledI: .80, paint, crowd: cr, age: 1 }); say('Nobody knows why you did it.', ['Send it to somebody', 'Again']); }
}
if (pose === 'lent') { breathe(paint, f, h, RED); paint.mip(); look({ ...bare, paint }); say('Put yours on it.'); }
if (pose === 'both' || pose === 'nest') {
  const a = fit(WHO.adult, { size: guess(WHO.adult), glass: HALF }), b = fit(WHO[pose === 'nest' ? 'over' : 'adult2'], { size: guess(WHO[pose === 'nest' ? 'over' : 'adult2']), glass: HALF }), fa = field(a), fb = field(b), second = q.get('ink') === 'yellow' ? YEL : q.get('ink') === 'red' ? [.27, .062, .036] : BLK;
  breathe(paint, fa, a, RED); breathe(paint, fb, b, second, 0, 3, 50, +(q.get('amt') || .3)); paint.mip(); look({ zoom: +(q.get('zoom') || 1.75), at: [a.centre[0] * .6, a.centre[1] + 4], fire: [165, -150, 128], fireI: LI * 3.0, paint }); say('The bare part is both of you.', ['Send it back', 'Keep a picture']);
}
gl.finish(); console.log('built in', (performance.now() - t0).toFixed(0), 'ms, crowd', made);
if (q.has('bench')) { // two targets in turn, or Apple's GPU skips what the next draw hides
  breathe(paint, f, h, RED); paint.mip(); const cr = crowd(), two = [target(canvas.width, canvas.height, { byte: true }), target(canvas.width, canvas.height, { byte: true })], px = new Uint8Array(4), c0 = h.centre;
  const views = { fire: { ...bare, paint, field: f, press: 1 }, led: { zoom: 3.6, at: [c0[0], c0[1]], led: [0, 0, 165, 460], ledI: .74, paint, crowd: cr, age: 1 } };
  for (const [k, v] of Object.entries(views)) { const run = (n) => { const a = performance.now(); for (let i = 0; i < n; i++) look({ ...v, fb: two[i & 1].fb }); gl.bindFramebuffer(gl.FRAMEBUFFER, two[0].fb); gl.readPixels(5, 5, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, two[1].fb); gl.readPixels(5, 5, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - a; }; run(20); const a = run(60), b = run(180); console.log('bench', k, ((b - a) / 120).toFixed(2), 'ms a frame at', canvas.width + 'x' + canvas.height); }
  const a0 = performance.now(); for (let i = 0; i < 3; i++) { breathe(paint, f, h, RED, 0, 1, 9 + i); } gl.bindFramebuffer(gl.FRAMEBUFFER, paint.fb); const fl = new Float32Array(4); gl.readPixels(5, 5, 1, 1, gl.RGBA, gl.FLOAT, fl); console.log('bench breath', ((performance.now() - a0) / 270).toFixed(2), 'ms a step');
}
document.body.dataset.ready = 'yes';
