// glass.js: the ball, the sea it floats in, and everything seen through both.
import { program, quad, target, SCREEN } from '../seven/seven.js';
import { WORLD, SHORE, GRIT, aim, level, net, radii, temper } from './world.js';
const FS = WORLD + SHORE + `
uniform float made; uniform vec4 knack; uniform vec3 grain, lop; out vec4 o;
float ng, depth=-9.; vec3 hc, cap, skinned; // how much this glass bends light, the middle of the hollow, and where the button is
float fr(float c,float a,float b){ float s2=a*a/(b*b)*(1.-c*c); if(s2>=1.) return 1.; float ct=sqrt(1.-s2), r1=(a*c-b*ct)/(a*c+b*ct), r2=(a*ct-b*c)/(a*ct+b*c); return .5*(r1*r1+r2*r2); }
vec3 about(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
vec3 own(vec3 v){ return about(vec4(-rot.xyz,rot.w),v); } // into the glass's own frame, where the button is at +y
// ---- the beach and the sea without the ball, along one ray. w: it starts under water. plain: only roughly, for what the glass mirrors
vec3 beyond(vec3 ro,vec3 rd,bool w,bool plain,float fine){
  vec3 u=rd, d=rd, p=ro, q=ro, k1=vec3(1), k2=vec3(1), b1=body(rd), b2=b1, S=vec3(0), G=vec3(0), shine=vec3(0); float f=w||rd.y<0.?0.:1., D=L-bed, t, den=rd.y-SL*rd.z, foam=0., up=0., air=0.; bool top=w&&rd.y>.0005, un=w;
  if(plain&&!w&&rd.y<0.&&fine>0.){ q=ro+rd*min((bed+SL*ro.z-ro.y)/min(den,-.0015),1e4); D=L-bed-SL*q.z; vec3 s=mix(vec3(.45,.38,.29),vec3(.24,.20,.15),smoothstep(-2.,-.1,D))*(skylight()*(1.-.6*exp(-.3*length(q-mid)+.3*Ro))+sunlight()*sunup(q)*.14); return D>0.?mix(mix(s,b1,1.-exp(-.25*D)),dome(vec3(rd.x,-rd.y,rd.z)),.02+.98*pow(max(1.+rd.y,0.),5.)):s; }
  if(!w&&rd.y<0.){ t=den<-.0015?(bed+SL*ro.z-ro.y)/den:1e4; q=ro+rd*t; D=depth>-8.?depth:t<1e4?deep(q.xz):99.; top=D>0.; }
  if(w&&!plain&&L-bed>4.){ float a=atan(.935*rd.x+.355*rd.z,.299*rd.x+.541*rd.y-.786*rd.z); b2=b1*=1.+.5*smoothstep(4.,10.,L-bed)*(n2(vec2(a*7.+3.,T*.13))*.6+n2(vec2(a*17.-T*.05,T*.21+5.))*.4-.5)*smoothstep(-.75,-.05,rd.y); } // faint shafts of light, leaning the way the sun comes down
  if(top){ // the skin of the sea
    p=ro+rd*min((L-ro.y)/rd.y,1e4); if(!w&&t<1e4&&dot(p-ro,p-ro)>t*t) p=q; float far=length(p-(w?ro:eye)), pz=w?.45+.03*far/rd.y:far*far*fine/max(eye.y-p.y,.5); vec3 n=depth>0.?skinned:skin(p.xz,w?3.2+2.*wave:(.35+.65*smoothstep(0.,3.,D))*(.7+wave),plain?max(pz,7.):pz);
    if(w){ // from below. The hollow in the ball shows it like a mirror: this is the silver
      far=min(far,600.); k1=exp(-EXT*far); float c=dot(rd,n), e=(c-.36)/.64; f=smoothstep(.36,.47,c)*exp(-far*.006); up=smoothstep(-.5,1.05,(L-mid.y)/Ro); up=(1.+2.6*up*up);
      u=normalize(vec3(rd.x-n.x*.5,.04+max(e,0.)*1.1,rd.z-n.z*.5)); shine=vec3(exp(4.2*(n.x*.35+n.z*.94))*(1.+.9*smoothstep(.30,.0,abs(e-.13)))); d=reflect(rd,-n); d.y=-max(abs(d.y),.03); d=normalize(d); }
    else { f=.02+.98*pow(1.-clamp(-dot(rd,n),0.,1.),5.); air=smoothstep(-1.5*fine,0.,rd.y); float lost=smoothstep(.3,7.,pz)*(1.-air); f=mix(f,1.,air); u=reflect(rd,n); u.y=abs(u.y); if(lost>0.&&!plain) u.y+=lost*(.06+.05*n2(vec2(p.x/far*31.+T*.05,log(far)*9.))+.04*n2(vec2(p.x/far*70.-T*.07,log(far)*23.))*cm/(eye.z*fine)); f*=1.-.42*lost; d=refract(rd,n,1./NW);
      if(!plain){ vec3 s=sunD(), m=normalize(s-rd); vec2 sl=m.xz/max(m.y,.05)-n.xz*(1.-.5*lost); float gl=n2(vec2(p.x/far*34.+T*.2,log(far)*24.+T*.15)); sl.x+=lost*.16*(n2(vec2(p.x/far*13.+5.,log(far)*31.-T*.1))-.5); shine=sunlight()*exp(-dot(sl,sl)/(.004+.016*lost))*.9*mix(1.,1.75*smoothstep(.34,.74,gl),lost); foam=froth(p.xz,D,pz); } un=true; } // the sun's path on the water, where the skin leans just right
    b2=body(d); den=d.y-SL*d.z; t=den<-.0015?(bed+SL*p.z-p.y)/den:1e4; q=p+d*t; k2=exp(-EXT*max(t,0.)); }
  else if(w){ t=den<-.0015?(bed+SL*ro.z-ro.y)/den:1e4; q=ro+rd*t; k2=exp(-EXT*max(t,0.)); }
  else if(f<1.&&D>-.5){ vec3 a=n2d(q.xz*.12); u=normalize(vec3(rd.x-.02*a.y,-rd.y+.01,rd.z)); f=(.02+.98*pow(1.-clamp(-rd.y,0.,1.),5.))*smoothstep(-.40,-.03,D)*.85; } // wet sand is a mirror too
  if(f>.003){ S=w||rd.y<0.?dome(u):skyFrom(ro,u); if(up>0.) S=mix(vec3(dot(S,vec3(.35,.5,.15))),S,.30)*vec3(1.03,1.,.96)*(.12+shine)*up; else { if(rd.y<0.) S=mix(S/(1.+.45*S),S,air)+shine; if(!w){ float z=.0045/fine; z*=z; S*=min(1.,(1.2+3.*z*z)/max(S.r,.1)); } } } // where the rim packs a lot of sky into one pixel, the sun is only a small part of it
  if(f<.997&&k2.g>.008){ if(w) D=deep(q.xz); G=beach(q,D,un,plain||w&&top,fine); }
  depth=-9.; vec3 c=mix(G*k2+b2*(1.-k2),S,f); if(foam>0.) c=mix(c,suds(),foam);
  return c*k1+b1*(1.-k1); }
// ---- the glass
vec4 hand(vec3 n,float seed){ // blown by a person: how much it leans away from a perfect ball here, and how thick it is
  vec3 v=own(n); float l=dot(v,grain); vec4 a=n3d(v*1.9+knack.w+seed), b=n3d((v-grain*l)*1.1+grain*(l*7.5+.9*a.x)+knack.w*1.7+seed);
  vec3 g=a.yzw*.013*knack.z+(b.yzw*1.1+grain*dot(b.yzw,grain)*6.4)*.0018*knack.y; float s=1.-abs(2.*b.x-1.); s*=s; s*=s; return vec4(about(rot,g-v*dot(g,v)),1.+(.8*(b.x-.5)+1.5*s*knack.y)*knack.y+.9*(a.x-.5)*knack.z+2.*smoothstep(.90,.985,v.y)); } // and thicker around the button
float seeds(vec3 n){ // tiny bubbles in the glass: dark along their edge, bright in the middle
  vec3 v=own(n), a=abs(v); vec2 u=a.x>a.y&&a.x>a.z?v.yz/a.x+vec2(v.x>0.?0.:9.,3.):a.y>a.z?v.xz/a.y+vec2(v.y>0.?20.:31.,5.):v.xy/a.z+vec2(v.z>0.?44.:57.,1.), r=vec2(0);
  for(int i=0;i<2;i++){ vec2 q=u*(i==0?3.6:8.7)+knack.w, c=floor(q); float h=h21(c+float(i)*17.), z=fract(h*1531.7), R=(i==0?.030:.026)+(i==0?.055:.06)*z*z; float d=length((q-c-.5-(vec2(fract(h*91.7),fract(h*417.3))-.5)*.62)*vec2(1.,1.3))/R, on=step(1.-(i==0?.55:.42)*(.12+.88*knack.x),h);
    r=max(r,on*vec2(smoothstep(1.2,.9,d)*smoothstep(.3,.95,d),smoothstep(.5,.2,d))); } return mix(1.,(1.-.45*r.x)*(1.+.25*r.y),made); }
float knob(vec3 n){ // the button, where the hole was: how far it stands out of the ball in direction n. A thick little cap, a bit dished, with the mark of the twist
  float x=Ro*length(n-cap*dot(n,cap))/1.5; if(x>1.18) return 0.; vec3 v=own(n);
  return .37*(1.-smoothstep(.28,1.18,x))*(.90+.10*smoothstep(0.,.5,x))+.035*sin(atan(v.x,v.z+1e-5)-6.*x)*smoothstep(0.,.3,x)*(1.-smoothstep(.5,1.,x)); }
vec3 lean(vec3 n,inout float h){ if(dot(n,cap)<1.-1.7/(Ro*Ro)) return n; h=knob(n); vec3 a=normalize(cross(n,about(rot,vec3(1,0,0)))), b=cross(n,a); const float e=.012; return normalize(n-(a*(knob(normalize(n+a*e))-h)+b*(knob(normalize(n+b*e))-h))/(e*Ro)); }
vec3 thick(float h){ return mix(vec3(1),vec3(.27,.63,.46),smoothstep(0.,.24,h)*made); } // the button swallows more light than the wall, and lets green through
bool meets(vec3 ro,vec3 rd,float R){ vec3 a=ro-mid; float b=dot(a,rd); return b<0.&&b*b-dot(a,a)+R*R>0.; }
bool sunk(vec3 p){ return p.y<L&&L>bed; }
struct Ray { vec3 o,d,k; float path,thick,px,wide; int at,ball; bool w; }; // light, followed backward. k: what's left of it, path: how much glass it saw, wide: how much of the world the glass has packed into it, px: how wide it is (0: it only shows in ripples, so roughly will do), at: 0 outside, 1 in the hollow, 2 in the glass on its way out, ball: 0 it's behind us, 1 without the button, 2 all of it (on its way out: 1 into the sea, 2 into the air), w: under water
float hit(Ray r,out float part){ // how far it is to the glass, and how much of the ray it takes. Under zero: that's the edge of the button
  vec3 a=r.o-mid; float b=dot(a,r.d), aa=dot(a,a), im=sqrt(max(aa-b*b,0.)), t=1e6, px=max(r.px,1e-4); part=1.;
  if(b<0.&&im<Ro+.5*px){ part=clamp((Ro-im)/px+.5,0.,1.); im=min(im,Ro-.5*px*part); t=-b-sqrt(max(Ro*Ro-im*im,0.)); }
  if(r.ball>1){ bool full=t<1e5&&part>=1.; vec3 k=cap*Ro-a; float s=dot(k,r.d), q=2.9-dot(k,k)+s*s, e=b*b-aa+(Ro+.45)*(Ro+.45), near=1.; if(q>0.&&s>0.&&e>0.){ q=sqrt(q); float n=max(s-q,-b-sqrt(e)), m=n, n0=n, h0=1.; float end=full?min(s+q,t):s+q; if(n<end) for(int i=0;i<18;i++){ vec3 p=a+r.d*n; float l=length(p), u=knob(p/l), h=l-Ro-u; if(h<.012){ if(u<.004&&full) return t; part=1.; return n+clamp(h*(n-n0)/max(h0-h,1e-4),-.03,.03); } if((u>.01||!full)&&h/px<near){ near=h/px; m=n; } n0=n; h0=h; n+=max(h*.85,.03); if(n>end) break; } if(near<1.){ part=near-1.; return m; } } }
  return t; }
vec3 trace(Ray r,Ray s){ // s: if there are two things in one pixel, the other one
  vec3 col=vec3(0); bool two=s.k.g>0.; float least=.003;
  for(int i=0;i<11;i++){
    vec3 eo=r.o, ed=r.d, ek=vec3(0); bool ew=r.w, end=false;
    if(r.at==1){ // across the hollow, to its far wall
      vec3 b=r.o-2.*dot(r.o-hc,r.d)*r.d, n=(b-hc)/Ri; vec4 h=hand(n,9.); float z=seeds(n); n=normalize(n+h.xyz*.7); float f=fr(max(dot(r.d,n),0.),1.,ng); f=r.w?f*.7:2.*f/(1.+f);
      ed=reflect(r.d,-n); eo=b-2.*dot(b-hc,ed)*ed; ew=sunk(eo); ek=r.k*f*tint(r.path*2.); r.k*=(1.-f)*z; r.o=b; r.d=refract(r.d,-n,1./ng); r.thick=h.w; r.at=2; }
    else if(r.at==2){ // and out of the ball
      vec3 a=r.o-mid; float b=dot(a,r.d), t=-b+sqrt(max(b*b-dot(a,a)+Ro*Ro,0.)), h=0., y=r.o.y+r.d.y*t, k=L>bed?clamp((L-y)/(cm*r.wide)+.5,0.,1.):0.; if(r.ball==0){ if(k>0.&&k<1.&&!two){ s=r; s.ball=1; s.k*=k; r.ball=2; r.k*=1.-k; two=true; } else r.ball=k>.5?1:2; }
      r.path+=t*r.thick; r.o+=r.d*t; vec3 n=normalize(r.o-mid); bool was=r.w; r.w=r.ball==1; r.ball=0; n=lean(n,h); r.k*=thick(h);
      r.o+=normalize(r.o-mid)*h; vec3 g=refract(r.d,-n,ng/(r.w?NW:1.)); if(was&&!r.w&&dot(g,g)<.5){ r.w=true; r.o.y=min(r.o.y,L-.02); g=refract(r.d,-n,ng/NW); } r.d=dot(g,g)>.5?g:normalize(r.d-n*dot(r.d,n)); ek=r.k*tint(r.path); eo=r.o+r.d*.002; ed=r.d; ew=r.w; end=true; }
    else { float part=1., ts=r.ball>0?hit(r,part):1e6, tw=1e6; if(L>bed-3.&&abs(r.d.y)>.0005&&r.w==(r.d.y>0.)) tw=max((L-r.o.y)/r.d.y,0.);
      if(ts<1e5&&ts<=tw){ // the glass
        if(abs(part)<1.&&!two){ s=r; s.k*=1.-abs(part); s.ball=part<0.?1:0; s.px=1e-4; r.k*=abs(part); two=true; }
        vec3 p=r.o+r.d*ts, n=normalize(p-mid); if(r.px==0.){ // in ripples a thin shell will do: straight through, and bent a little near its edge
          float c=clamp(-dot(n,r.d),.001,.99999), x=1.-c*c, y=Ro*Ro*x/(ng*ng), rim=smoothstep(.90,1.,x); eo=p+2.*Ro*c*r.d; ed=normalize(r.d+(n+r.d*c)*min(.065*(1./c-.75),.4)*(1.-rim)); ew=sunk(eo); ek=r.k*mix(tint(2.*(sqrt(Ro*Ro-y)-sqrt(Ri*Ri-y)))*mix(vec3(.86),vec3(.42,.50,.42),smoothstep(.80,.95,x)),vec3(1),rim); end=true; }
        else { if(r.w){ vec3 k=exp(-EXT*ts); col+=r.k*body(r.d)*(1.-k); r.k*=k; } bool w=sunk(p); float n1=w?NW:1., h1=0.; vec4 h=hand(n,0.); float z=seeds(n);
        vec3 nf=normalize(lean(n,h1)+h.xyz); nf=normalize(nf-r.d*max(dot(nf,r.d)+.03,0.)); float f=fr(max(-dot(r.d,nf),.0001),n1,ng); vec3 g=refract(r.d,nf,n1/ng), a=p-hc; float gb=dot(a,g), dd=gb*gb-dot(a,a)+Ri*Ri;
        if(!w){ col+=r.k*dew(p,nf,r.d); eo=p; ed=reflect(r.d,nf); ew=false; ek=r.k*f; } r.k*=(1.-f)*z*thick(h1); r.path=0.; r.thick=h.w; r.wide=2.; r.w=w; r.ball=0; r.px=min(r.px,1e-4); r.at=2; r.o=p; r.d=g; // what the outside mirrors, and what goes in
        if(dd>0.){ float t=-gb-sqrt(dd); vec3 b=p+g*t, na=normalize((b-hc)/Ri+h.xyz*(w?1.4:.45)); float sn=ng*length(cross(g,na)), f2=1., lens; lens=1.+900.*h1; r.wide=(w?1.+4.5*inversesqrt(max(1.-sn*sn*.5625,.02)):40.)*lens; r.o=b; r.d=reflect(g,na); r.path+=t*h.w;
          if(sn<1.){ f2=mix(1.,fr(max(-dot(g,na),0.),ng,1.),smoothstep(0.,.010+.3*h1+.08*smoothstep(1.8,1.3,(1.-dot(n,cap))*Ro*Ro),1.-sn)); float m=f2*smoothstep(.045,.16,f2); if(m>0.&&!two){ s=r; s.k*=m; if(w){ s.path*=.4; s.thick*=.4; } two=true; } else if(!w) ek+=r.k*f2*tint(r.path*2.); r.k*=1.-f2; r.d=refract(g,na,ng); r.at=1; r.wide=min((1.+.33*pow(max(1.-sn*sn,.01),-2.5))*lens,60.+800.*h1); } }
        if(w&&r.at==2){ r.path*=.4; r.thick*=.4; } } } // turned back by the hollow, all of it
      else { bool over=false; if(r.ball>0&&tw<400.){ // the sea first. Its skin splits the light, and either half may meet the ball
          vec3 p=r.o+r.d*tw, m=vec3(r.d.x,-r.d.y,r.d.z); if(r.w?ts<1e5:meets(p,m,Ro+1.5)||meets(p,refract(r.d,vec3(0,1,0),1./NW),Ro+1.5)){ float D=9., den=r.d.y-SL*r.d.z; if(!r.w) depth=D=den<-.0015?deep((r.o+r.d*((bed+SL*r.o.z-r.o.y)/den)).xz):99.; if(D>0.){ float far=length(p-eye); vec3 n=skin(p.xz,r.w?1.:(.35+.65*smoothstep(0.,3.,D))*(.7+wave),r.w?.1:far*far*cm/(eye.z*max(eye.y-p.y,.5))); if(!r.w) skinned=n;
            if(r.w){ float f=fr(max(dot(r.d,n),0.),NW,1.); vec3 k=exp(-EXT*tw); col+=r.k*body(r.d)*(1.-k); r.k*=k; if(f<1.){ r.k*=1.-f; r.o=p; r.d=refract(r.d,-n,NW); r.w=false; r.px=1e-4; over=true; least=.05; } }
            else { m=reflect(r.d,n); m.y=sqrt(m.y*m.y+.004); vec3 g=refract(r.d,n,1./NW); if(meets(p,m,Ro)||meets(p,g,Ro)){ float f=.02+.98*pow(1.-clamp(-dot(r.d,n),0.,1.),5.), z=froth(p.xz,D,.1); col+=r.k*z*suds(); r.k*=1.-z; r.px=1e-4; if(!two){ s=r; s.o=p; s.d=m; s.k*=f; s.px=0.; two=true; r.k*=1.-f; } r.o=p+g*.001; r.d=g; r.w=true; over=true; least=.05; depth=-9.; } } } } }
        if(!over){ ek=r.k; end=true; } } }
    bool plain=!end||r.px==0.;
    if(max(ek.r,ek.g)>(end?.003:least)){ vec3 c=beyond(eo,ed,ew,plain,cm/eye.z*(end?r.wide:i>0?max(r.wide,3.):3.)); if(r.px==0.) c/=1.+.45*c; col+=ek*c; }
    if(end||max(r.k.r,r.k.g)<.004){ if(!two) break; two=false; r=s; } }
  return col; }
float line(float x){ // where the water stands on the glass of the phone
  float a=.03+.13*wave; return a*(sin(x*.43+T*1.3)+.62*sin(x*.97-T*1.9)+.36*sin(x*2.3+T*2.7)+1.2*(n2(vec2(x*.7,T*.6))-.5))+rings(abs(x*eye.z/(eye.z-ZF)-ring.x)).x*.6; }
void main(){
  ng=mix(1.,NG,smoothstep(0.,1.,made)); hc=mid+about(rot,lop); cap=about(rot,vec3(0,1,0));
  vec3 rd=look(gl_FragCoord.xy), f=eye-rd*(eye.z-ZF)/rd.z; float D=f.y<L+1.2?deep(vec2(f.x,ZF)):0., full=smoothstep(0.,.5,D), climb=.24*full, l=D>0.?line(f.x):0., cg=cm*(eye.z-ZF)/eye.z, lf=mix(-horizon*res.y*cg-.2,L+l+climb,full), k=D>0.?clamp((lf-f.y)/cg+.5,0.,1.):0.; // water that has just come rises from the bottom of the screen
  int ball=made>0.?2:0; Ray r=Ray(eye,rd,vec3(1),0.,1.,cm,1.,0,ball,false), s=r; s.k=vec3(0); if(full>=1.&&f.y<L+.04) r.o=vec3(f.x,L+.04,ZF);
  if(k>0.){ float h=clamp((f.y-lf+climb)/max(climb,.001),0.,1.); s=Ray(vec3(f.x,min(f.y-l*exp(-3.*max(lf-f.y-climb,0.)),L-.02),ZF),normalize(vec3(rd.x,min(rd.y-1.5*h*h,-.004),rd.z)),vec3(k),0.,1.,cm,1.+50.*h,0,ball,true); if(k<1.) r.k=vec3(1.-k); else { float q=smoothstep(0.,.8,h); r=s; r.ball=0; r.k*=q; s.k*=1.-q; s.d=normalize(vec3(rd.x,min(rd.y,-.004),rd.z)); s.wide=1.; if(q<=0.){ r=s; s.k=vec3(0); } } } // the water climbs the glass, and its curved edge turns your eye down into the sea
  vec3 col=trace(r,s);
  if(D>0.&&abs(lf-f.y)<.14){ float d=(lf-f.y)/.028, e=(line(f.x+.15)-l)*6.6, z=.55+.45*n2(vec2(f.x*1.7,T*.8)); col+=(skylight()*1.5+sunlight()*.10)*z*exp(-(d-1.2)*(d-1.2))*(1.+1.2*e)*min(full*3.,1.); col*=1.-.30*exp(-(d+1.)*(d+1.))*min(full*3.,1.); }
  o=vec4(max(col,0.)*(1.-.46*smoothstep(0.,.8,day)*smoothstep(.36,.04,gl_FragCoord.y/res.y)),1.); }`; // the foreground is held back a little, like the edge of a print, so the words can be read
const AIR = WORLD + 'out vec4 o; void main(){ o=vec4(sky(look(gl_FragCoord.xy)),1.); }';
export default function glass(gl, noise) {
  const P = program(gl, SCREEN, FS, 'glass'), A = program(gl, SCREEN, AIR, 'air'), B = program(gl, SCREEN, GRIT, 'grit'), sand = target(gl, 1024, 1024, { wrap: gl.REPEAT }), sea = gl.createTexture();
  sand.bind(); B.use(); quad(gl); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteProgram(B.p);
  gl.bindTexture(gl.TEXTURE_2D, sea); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, net());
  for (const t of [sea, sand.tex]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
  const hold = (unit, tex, u) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u, unit); };
  return { sand: sand.tex, draw(s, f, fire) {
    const [a, b] = radii(s.V), k = temper(s.glass, b - a), W = f.pw, H = f.ph, hy = f.horizon * H, fit = (v, m) => Math.min(m, Math.max(0, Math.round(v))), edge = (v, way) => f.far * Math.tan(Math.atan2(v, f.far) + way * Math.asin((b + .7) / Math.hypot(v, f.far))) / f.cm;
    const low = fit(hy + 2 + Math.max(0, level(s) + 1.6) * f.far / (f.far - 30) / f.cm, H), [x0, x1, top] = s.made > 0 ? [fit(f.cx * W + edge(s.x, -1), W), fit(f.cx * W + edge(s.x, 1), W), Math.max(low, fit(hy + edge(s.y, 1), H))] : [0, 0, low], part = (x, y, X, Y) => { if (X > x && Y > y) { gl.scissor(x, y, X - x, Y - y); quad(gl); } };
    gl.enable(gl.SCISSOR_TEST); A.use(); aim(gl, A, s, f, noise); part(0, top, W, H); part(0, low, x0, top); part(x1, low, W, top); // where there's nothing but sky a small program is three times as fast
    P.use(); hold(1, sand.tex, P.u.G); hold(2, sea, P.u.C); aim(gl, P, s, f, noise, fire?.lamp?.(s)); gl.uniform1f(P.u.made, s.made); gl.uniform3f(P.u.dye, ...k.dye.map((v) => v * s.made)); gl.uniform4f(P.u.knack, ...k.knack); gl.uniform3f(P.u.grain, ...k.grain); gl.uniform3f(P.u.lop, ...k.lop);
    part(0, 0, W, low); part(x0, low, x1, top); gl.disable(gl.SCISSOR_TEST);
  } };
}
