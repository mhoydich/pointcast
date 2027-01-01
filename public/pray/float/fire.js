// Premultiplied heat over the beach.
import { program, quad, target, SCREEN } from '../seven/seven.js';
import { WORLD, aim, radii } from './world.js';

const COMMON = WORLD + `
uniform vec4 lump; uniform float lean; out vec4 o; vec3 rd; // radius, upper/lower spans, center y. lean toward eye.
const vec3 LUNE=vec3(.873,.375,.312); // lower for relief
vec3 glow(float t){ return heat(max(t,520.))*2.9; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*h*k/6.; }
vec3 side(int i){ return vec3((i+3>>1)&1,i>>1&1,i&1)*2.-1.; }
float over(vec3 p){ return p.y-bed-SL*p.z; }
vec3 axes(float y){ return vec3(lump.x,y>lump.w?lump.y:lump.z,lump.x); }
float drop(vec3 p){ vec3 e=axes(p.y); p-=vec3(0,lump.w,lean); float a=length(p/e); return a*(a-1.)/max(length(p/(e*e)),1e-4); }
vec3 ball(vec3 c,vec3 e){ vec3 a=(eye-c)/e, d=rd/e; float A=dot(d,d), t=-dot(a,d)/A, m=length(a+d*t), h=sqrt(max(1.-m*m,0.)/A); return vec3(t-h,t+h,m); } // entry, exit, normalized miss
float bowl(vec2 q){ return -.38*smoothstep(4.9,1.7,length(q)+.8*(n2(q*.6+5.)-.5)); } // the dent it lies in
float cord(vec3 v){ float w=n3(v*1.3+2.); return n3(v*vec3(1.2,4.6,1.2)+w*1.7)*.62+n3(v*vec3(2.4,12,2.4)+w*3.+7.)*.38-.5; } // layering
// v in glass space, path in cm. Surface losses redden the rim.
vec3 molten(vec3 p,vec3 n,vec3 v,float t,float path,float solid,float cold,float shine){
  float c=clamp(-dot(rd,n),0.,1.), f=(.04+.96*pow(1.-c,5.))*shine, s=cord(v); if(solid>0.) s=mix(s,.5*s+.5*cord((v+rd*1.1)*.8+3.),solid);
  t*=1.-solid*(.19*pow(1.-c,1.4)+.035*max(n.y,0.))-.05*exp(-path*.75)-cold+.045*s;
  vec3 r=reflect(rd,n), e=glow(t)*(1.-exp(-path*vec3(.61,.44,.32)*(1.+.45*s))), l=p+r*min((p.y-bed)/max(-r.y,.02),90.)-lamp.xyz; e.b+=.007*e.r*e.r; float m=max(dot(r,moonD()),0.), d=dot(l,l)+1.; // Thin glass glows redder.
  return e*(1.-f)+f*(r.y>0.?skylight()*.3:heat(hot)*vec3(.46,.37,.27)*lampk*lamp.w*lamp.w/d*(lamp.y-bed)/sqrt(d))+vec3(.8,.9,1)*(.85*pow(m,3000.)+.02*pow(m,60.))*shine; }
`;


// Five slices of rising gas, hottest along the folds.
const FLAME = WORLD + `
uniform float melt; out vec4 o;
void main(){
  vec2 p=(gl_FragCoord.xy-vec2(cx,horizon)*res)*cm; p.y-=bed;
  float t=abs(flame.w), lift=flame.y, power=flame.z, H=(12.+8.*lift)*(.39+.61*power), h=clamp((p.y-3.)/H,0.,1.4);
  float wind=flame.x*(.8+5.8*smoothstep(.04,.94,h)), x=p.x-wind, up=p.y-8.*t;
  vec2 q=vec2(x*.33,up*.21);
  vec3 roll=n2d(q*.64+vec2(.24*t,8.)), c=vec3(0);
  float twist=(.55+2.75*h)*(roll.x-.5), sway=roll.z*(.32+h*.7);
  q+=vec2(.6*twist+.28*sway,-.27*roll.y);
  q+=.62*(n2d(q*1.2-vec2(.5*t,.31*t)).zy-.5);
  float fuzz=n2(q*3.7+.24*vec2(t,-t))*.7+n2(q*8.2)*.3-.5;
  for(int i=0;i<5;i++){
    float z=(float(i)-2.)*1.48;
    vec3 v=vec3(q.x,q.y,z*.55+t*.23);
    float a=n3(v), b=n3(v*2.1+vec3(a*1.6,0.,t*.3)), n=.64*a+.36*b-.5;
    float r=length(vec2(x+twist+sway+1.7*n,z)), foot=mix(4.55-.61*length(vec2(p.x,z)),3.7-.13*r*r,smoothstep(.08,.77,melt));
    float y=p.y-foot, base=smoothstep(-.7,.65,y+.5*fuzz)*(1.-smoothstep(3.7,5.55,r*(1.-.45*h)));
    float d=.73-.89*h-.163*r+(1.07+h*.52)*n+.3*fuzz;
    float gas=smoothstep(-.09,.34,d)*base, edge=exp(-abs(d-.12)*12.)*base;
    float white=clamp(.78-.84*h+.25*n+.5*fuzz,0.,1.);
    vec3 col=mix(vec3(.88,.059,.002),vec3(1.56,.49,.03),white*white);
    c+=(gas*.24+edge*.68)*col+gas*white*white*vec3(.23,.145,.049);
    c+=vec3(.02,.034,.104)*exp(-y*y*2.1)*base*smoothstep(.0,.23,d);
  }
  c*=power*(1.-smoothstep(.78,1.29,h));
  if(flame.w>0.) for(int i=0;i<2;i++){
    vec2 m=vec2(x-.68*sin(p.y*.55+t),p.y-t*(8.+float(i)*3.8))/vec2(1.65,2.9)+16.*float(i), id=floor(m);
    vec2 w=(fract(m)-.13-.74*vec2(h21(id),h21(id+72.)))*vec2(1.65,2.9);
    float lit=h21(id+13.), a=dot(w*vec2(1.,.57),w*vec2(1.,.57))/(.0014+.44*cm*cm);
    c+=vec3(4.,1.35,.24)*power*step(.79,lit)*exp(-a)*smoothstep(4.,7.,p.y)*(1.-smoothstep(8.,26.,p.y))*(1.-smoothstep(2.,8.,abs(x)))*smoothstep(p.y,p.y+5.,t*15.+4.);
  }
  o=vec4(c,.44*smoothstep(.11,2.,c.r));
}`;

// Cache height and noise.
const POUR = COMMON + `
float cone(vec2 q,float h){ return .675*sqrt(dot(q,q)+.1)-h; } // dry sand always lies at the same angle
float slide(float a,float r,float at,float w,float top,float k){ float x=abs(a-at)*r/w, y=x-1.25; return k*smoothstep(top,top+1.1,r)*(exp(-x*x)*(smoothstep(5.4,7.,r)*.3-.16*smoothstep(6.6,4.4,r))+.06*exp(-y*y*6.)*smoothstep(7.,5.,r)); } // slump
void main(){
  vec2 q=(gl_FragCoord.xy/512.-.5)*17.2, s=q+.5*vec2(n2(q*.8+7.)-.5,n2(q*.8+21.)-.5); float w=n2(q*.55+3.), h=-smin(cone(s-vec2(.45,-.1),4.92),smin(cone(s-vec2(-1.35,.35),4.12),cone(s-vec2(2.05,-.5),3.66),.2),.22); s-=vec2(.3,-.1); float r=length(s), a=atan(s.x,s.y);
  h+=slide(a,r,-.5,.4,1.7,.9)+slide(a,r,.36,.36,2.5,.6)+slide(a,r,1.12,.4,1.9,.9)+slide(a,r,-1.25,.45,2.6,.9); for(int i=0;i<7;i++){ float k=float(i); h+=slide(a,r,-1.7+.52*k+.4*h21(vec2(k,3)),.16+.22*h21(vec2(k,7)),2.4+2.6*h21(vec2(k,13)),.34); }
  h+=((n2(vec2(a*7.+w*2.,r*.5))-.5)*.12+(n2(vec2(a*19.+w*5.,r*.9))-.5)*.05)*smoothstep(.6,3.,r)+(n2(q*1.7)-.5)*.07+(n2(q*5.3)-.5)*.045; h=-smin(-h,0.,.45);
  h=max(h+(n2(q*19.)-.5)*.045*smoothstep(0.,.2,h)-.012,0.)+.1*smoothstep(.8,.95,n2(q*9.+40.))*smoothstep(8.4,7.2,length(q))*smoothstep(.12,0.,h); o=vec4(h/6.,w,0,1); }`;

const HEAP = COMMON + `
uniform float melt, core, print, fade, press; uniform vec4 poke; uniform sampler2D M, G; // melt: over 1 when only the dent is left
vec2 old(vec2 q){ return textureLod(M,q/17.2+.5,0.).xy*vec2(6,1); }
// poke.xy origin, z slip, w strength
float loose(vec2 q){ vec2 k=normalize(poke.xy+1e-3), d=q-poke.xy; float s=dot(d,k), v=(d.x*k.y-d.y*k.x)/(.24+.16*max(s,0.)), f=s-poke.z; return poke.w*exp(-v*v)*((.06+.34*n2((q-k*poke.z)*7.)*n2(q*11.))*exp(-f*f*(f>0.?22.:3.5))-.1*smoothstep(-.25,.15,s)*smoothstep(.1,-.7,f)); }
float left(vec2 q){ vec2 m=old(q); if(poke.w>0.) m.x+=loose(q)*smoothstep(0.,.3,m.x); if(melt<=0.) return m.x; float r=length(q), k=mix(.2,.6,r/7.6+.3*(m.y-.5)); return max(smin(m.x,press-.055*r*r,.9),0.)*(1.-smoothstep(k,k+.32,melt)*smoothstep(2.,4.5,r))*smoothstep(.96,.6,melt); } // Ridge collapses first.
float sand(vec3 p){ return (over(p)-(melt<1.?left(p.xz):0.)-smoothstep(.62,1.,melt)*bowl(p.xz))*.8; }
float skin(vec3 p){ float d=drop(p); if(d>1.||melt>=1.) return melt>1.?9.:d-.32*(1.-melt); p-=vec3(0,lump.w,lean); return d-((n3(p*1.1+7.)-.5)*.5+(n3(p*2.9+3.)-.5)*.14)*(1.-melt); }
vec2 both; float land(vec3 p){ both=vec2(sand(p),melt>0.?skin(p):9.); return smin(both.x,both.y,.01+.6*(1.-melt)*(1.-melt)); }
float shade(vec3 p){ float k=1., t=.15, h; for(int i=0;i<12;i++){ vec3 x=p+LUNE*t; h=over(x)-left(x.xz); k=min(k,.5+h*5./(t+.4)); t+=clamp(h*1.2,.2,1.6); if(k<0.||x.y>bed+5.2) break; } return smoothstep(0.,1.,k); }
void main(){
  rd=look(gl_FragCoord.xy); vec3 p, n=vec3(0); float den=rd.y-SL*rd.z; if(den>-.01) discard; float tg=(bed+SL*eye.z)/den, px=cm*1.1, t=tg-3., te=tg+4., dm=1e3, tm=0., was=1e3, al=1., d, go=0., ditch=0., sh=1.; bool hit=false, may=melt>1.;
  if(!may){ float Y=mix(5.7,7.4,smoothstep(.45,.9,melt))+bed, a=.4556*dot(rd.xz,rd.xz)-rd.y*rd.y, b=.4556*eye.z*rd.z+Y*rd.y, k=b*b-a*(.4556*eye.z*eye.z-Y*Y); if(k>0.){ k=sqrt(k); t=(-b-k)/a; te=min((-b+k)/a,tg+3.); may=t<tg&&rd.y*t<Y; } } // nothing is outside this cone
  if(may) for(int i=0;i<34;i++){ p=eye+rd*t; d=land(p); if(d>was&&was<dm){ dm=was; tm=t-go; } was=d; if(d<.006){ hit=true; t+=min(d,0.)*1.2; break; } go=max(min(d*(melt>0.&&melt<=1.?1.+1.4*smoothstep(.6,.95,melt):1.4),both.y),.015); t+=go; if(t>te) break; }
  if(may&&t<te&&d<.3) hit=true; p=eye+rd*(hit?t:tg); if(dm<px&&(!hit||t>tm+.6&&over(p)<.06)){ al=1.-dm/px; p=eye+rd*tm; } // the skyline takes half a pixel
  land(p); float r=length(p.xz), h=over(p), sg=both.x, sb=both.y, in_=sg-sb, grit=textureLod(G,vec2(p.x,mix(old(p.xz).x,h,smoothstep(.25,.6,melt))+13.*log(eye.z-p.z))*R1/16.,log2(max(length(p-eye)*cm/eye.z*64.,1.))).b*2.-1., gap=smoothstep(.34,-.42,grit); // grain in heap coordinates
  float gn=n3(p*7.)*.55+n3(p*16.)*.25+.2+.28*grit-.3-in_*mix(.45,in_>0.?1.6:5.,melt)-.8*smoothstep(.5,.85,melt)*smoothstep(0.,.1,in_), glass=mix(smoothstep(.07,-.07,gn),step(sb,max(sg*.6,.02)),smoothstep(.75,.9,melt)); // gn under 0: a grain it has swallowed already
  if(melt<.6){ sh=mix(shade(p+vec3(0,.02,0)),1.,smoothstep(.3,.6,melt)); ditch=-left(p.xz); }
  float solid=al*fade*max(glass,mix(1.,smoothstep(.42,.85,melt)*smoothstep(8.6,5.4,r),smoothstep(.16,.02,h))), dark=(1.-sh)*.78*smoothstep(13.,9.,r); if(solid<.004){ o=vec4(0,0,0,dark); return; }
  for(int i=0;i<4;i++){ vec3 k=side(i); n+=k*land(p+k*.04); if(melt<.6) ditch+=left(p.xz+k.xy*.39)*.25; } n=normalize(n);
  // Moonlight, reflected heat and emission.
  vec3 l=lamp.xyz-p; float d2=dot(l,l), near=max(melt>1.?drop(p):sb,0.), own=max(290.+(core*.88-290.)*exp(-near/.55)-600.*clamp(gn,0.,.4),print*(1.-.04*r*r)*(1.+.1*grit));
  vec3 s=vec3(.5,.425,.325)*(1.+.75*grit)*(1.-.42*smoothstep(.55,1.,melt)*smoothstep(5.2,2.4,r+(n2(p.xz*.9)-.5)*1.8))*((skylight()*(.8*max(dot(n,LUNE),0.)/LUNE.y*sh+(.1+.1*n.y)*(1.-clamp(ditch*2.,0.,.5)))+vec3(.0008,.001,.0016))*(1.-.85*smoothstep(650.,950.,own))
    +heat(hot)*smoothstep(760.,900.,hot)*lampk*(max(dot(n,l)/sqrt(d2),0.)*min(lamp.w*lamp.w/d2,1.3)+.8*exp(-near*2.6)*smoothstep(.5,.9,melt)));
  s+=firelight(p,n)*vec3(.5,.425,.325)*(1.+.75*grit);
  s+=glow(own)*.8*smoothstep(600.,760.,own)+glow(core*(1.-.05*min(near,3.)))*exp(-near*1.9)*(.12+1.7*gap*gap)*smoothstep(0.,.04,melt)*smoothstep(.9,.45,melt)*smoothstep(.5,.1,in_);
  if(glass>0.){ vec3 e=axes(p.y), c=vec3(0,lump.w,lean), O=ball(c,e+.36*(1.-melt)); float thru=O.y-O.x, late=smoothstep(.55,1.,melt);
    s=mix(s,molten(p,n,(p-c)/e,core,max(thru,.35*(1.-late)),.3+.7*late,.1*exp(-max(h+.3,0.)*2.4)*late+.05*(1.-melt)*smoothstep(-.35,0.,gn),late),glass); solid*=mix(1.,1.-exp(-thru*1.6),glass*smoothstep(.6,.85,melt)); }
  o=vec4(max(s,0.)*solid,1.-(1.-solid)*(1.-dark)); }`;

const HOT = COMMON + `
uniform float made, join, air, tall, yaw, twist, whole, coat; uniform vec4 iron, stem, tail, tip; // pipe height, wet length, tip heat, bulge
vec3 spin(vec3 v,float k){ vec3 q=rot.xyz*k; return v+2.*cross(q,cross(q,v)+rot.w*v); } // 1: out of the glass's own frame, -1: into it
float flare(float l){ return 1.9-1.9*exp(-pow(max(l,0.),2.1)/1.9); }
// stem holds neck radius, ball top and two flare lengths.
float necked(vec3 p){ float q=length(p.xz), at=clamp(p.y,whole>0.?stem.y-1.6:iron.x-stem.w,iron.x+iron.y+.16*dot(p.xz/(q+1e-4),vec2(cos(yaw),sin(yaw)))), u=clamp(1.-(iron.x-at)/stem.w,0.,1.);
  return (length(vec2(q,p.y-at))-stem.x-(1.36-stem.x)*((whole>0.?flare(1.-(at-stem.y)/stem.z):0.)+pow(u*u*(3.-2.*u),1.-.65*tip.w))-coat*smoothstep(iron.w,.9+.2*iron.w,at-iron.x))*.8; }
// Match glass.js seal. tip holds end and foot radii, size and progress.
float cap(vec3 v){ float l=length(v), q=length(v.xz), x=Ro*q/l/1.5, d=l-Ro, y=v.y-Ro+.05+.4*tip.w, at=clamp(y,-1.,stem.z); if(v.y>0.&&x<1.18) d-=tip.z*(.37*smoothstep(1.18,.28,x)*(.9+.1*smoothstep(0.,.5,x))+.035*sin(atan(v.x,v.z+1e-5)-6.*x)*smoothstep(0.,.3,x)*smoothstep(1.,.5,x)); return smin(d,(length(vec2(q,y-at))-tip.x-(tip.y-tip.x)*flare(1.-at/stem.z))*.8,join); }
float drip(vec3 p){ float at=clamp(p.y,tail.y,tail.z); return length(vec3(p.x,p.y-at,p.z))-tail.x-tail.w*exp(-(at-tail.y)*2.6); } // the thread it draws out of the sand
float shape(vec3 p){ float d=drop(p); if(stem.w>0.) d=whole>0.?smin(d,necked(p),join):min(cap(spin(p-mid,-1.)),necked(p)); return tail.x>0.?smin(d,drip(p),1.6):d; }
float kept(vec3 v){ return .11*made*smoothstep(640.,800.,hot)*smoothstep(1.9,1.,length(v.xz)*lump.x)*step(0.,v.y); } // thick seal cools last
vec3 pipe(vec3 p,vec3 n){ float h=p.y-iron.x, a=yaw+twist; vec2 c=n.xz*mat2(cos(a),-sin(a),sin(a),cos(a)); float pit=n3(vec3(c*6.+20.,h*5.))*.6+.4*n3(vec3(c*14.+40.,h*13.)), wear=.5*n3(vec3(c*1.6+9.+h*.21,h*.43+c.x*.7))+.5*n3(vec3(c*3.7+h*.6+3.,h*1.1-c.y*1.3)); // iron that's been in a lot of fires
  vec3 base=mix(vec3(.05,.04,.034),vec3(.17,.155,.14),smoothstep(.45,.8,wear)*(.5+.5*pit))*(.75+.5*pit)*(1.-.10*smoothstep(.45,.95,n2(vec2(h*3.1,3))));
  float s=min(lump.x/max(p.y-lump.w,lump.x),1.), dry=smoothstep(-.6,.5,h-iron.y), edge=pow(clamp(1.+dot(rd,n),0.,1.),2.5)*dry, t=290.+(iron.z-290.)*exp(-max(h,0.)/2.1);
  return glow(hot*.96)*(asin(s)-s*sqrt(max(1.-s*s,0.)))*(base*.75+vec3(.15,.135,.12)*edge)+vec3(.01,.013,.021)*base*2.+glow(t)*.75*smoothstep(600.,800.,t)*(.7+.6*pit*wear)
    +vec3(.16,.196,.26)*(base*max(dot(n,LUNE),0.)*1.6+.45*pow(max(dot(normalize(LUNE-rd),n),0.),30.)*(.35+.65*pit)+.1*edge*step(0.,n.x))*mix(.4,1.,eyes)*dry; }
vec4 rod(vec3 a,vec3 d,float w,out float t){ // w softens end
  float A=dot(d.xz,d.xz)+1e-9, b=abs(a.x*d.z-a.z*d.x)/sqrt(A), al=clamp((1.3-b)/cm+.5,0.,1.); t=-dot(a.xz,d.xz)/A-sqrt(max(1.69-b*b,0.)/A); vec3 p=a+d*t, n=normalize(vec3(p.x,0,p.z)); float h=clamp((p.y-iron.x)/w,0.,1.);
  if(h<1.&&w<.1&&d.y>0.){ t=(iron.x-a.y)/d.y; p=a+d*t; n=vec3(0,-1,0); h=step(length(p.xz),1.3); }
  al*=h; if(al<=0.){ t=1e3; return vec4(0); } return vec4(pipe(p,n),1)*al; }
void main(){
  rd=look(gl_FragCoord.xy); vec3 p, n=vec3(0); float px=cm*1.05, ta=-dot(eye.xz,rd.xz)/dot(rd.xz,rd.xz), tp; vec4 c=rod(eye,rd,.001,tp), k=c;
  // Only march near the neck or seal.
  vec3 knot=vec3(0,rd.y*ta,0), e3=axes(knot.y), c3=vec3(0,lump.w,0), O=ball(c3,e3); bool top=whole<=0.&&knot.y>iron.x-stem.w-1.5; float t=O.x, ga=1., far=min(2.9+join*1.25,lump.x+1.2); if(whole<=0.&&!top){ knot=c3+Ro*spin(vec3(0,1,0),1.); far=mix(far,1.85,tip.w); }
  float tk=dot(knot-eye,rd), off=length(eye+rd*tk-knot), miss=(O.z-1.)*lump.x; p=eye+rd*t;
  bool hit=miss<px, bare=!top&&(stem.w<=0.||(whole>0.?necked(p)>join:off>far))&&(tail.x<=0.||drip(p)>1.6);
  if(bare){ if(O.z>1.) ga=1.-miss/px; n=normalize((p-c3)/(e3*e3)); }
  else { hit=false; if(off<far){ float dm=1e3, tm=0., d; t=O.z>1.?tk-far:min(t,tk-far); for(int i=0;i<40;i++){ d=shape(eye+rd*t); if(d<dm){ dm=d; tm=t; } if(d<.006){ hit=true; break; } t+=max(d*.92,.012); if(t>tk+far) break; }
    if(!hit&&dm<px){ hit=true; t=tm; ga=1.-dm/px; } p=eye+rd*t; } if(hit) for(int i=0;i<4;i++){ vec3 k=side(i); n+=k*shape(p+k*.04); } n=normalize(n+1e-6); }
  if(whole>0.&&over(p)<bowl(p.xz)*step(lump.x,4.2)) hit=false;
  if(hit&&t<tp){ // front and back thickness
    if(!bare){ k=rod(p,refract(rd,n,.66),1.3,tp); c=mix(c,k,ga); tp+=t; } // rod magnification
    vec3 I=ball(c3+vec3(0,tall,0),max(air,.01)*e3/lump.x), v=spin((p-c3)/e3,-1.); float x=O.y, f1, f2=0.; if(!bare&&(O.z>1.||x<tk+far)){ x=tk+far; for(int i=0;i<24;i++){ float d=shape(eye+rd*x); if(d<.01||x<t) break; x-=max(d*.95,.02); } }
    if(tp>900.&&I.z<1.){ f1=I.x-t; f2=max(x-I.y,0.); } else f1=mix(min(tp,x),x,pow(1.-k.a,3.))-t; f1=max(f1,0.);
    float solid=smoothstep(.9,.2,air/Ro), thick=mix(.45,1.6,solid), seen=1.-made, rough=.012+.028*exp(-air*air*air/90.), a=(1.-exp(-(f1+f2)*thick))*(tp<900.?1.:seen)*ga;
    vec3 e=molten(p,normalize(n+spin(n3d(v*2.3+9.).yzw*rough,1.)),v,hot,f1+.12*smoothstep(.3,.02,f1)*seen,solid,.1*(exp(-max(iron.x-p.y,0.)/1.3)*smoothstep(-1.,1.6,iron.y)+exp(-max(p.y-bed+.3,0.)*2.4)*step(lump.w-lump.z,bed)*step(air,.3))-kept(v),seen);
    e+=vein(v)*smoothstep(.05,1.,air)*glow(hot)*vec3(1.54,2.4,4.3);
    if(f2>0.){ n=(eye+rd*O.y-c3)/e3; v=spin(n,-1.); e+=molten(p,-normalize(n/e3+n3d(v*2.3+9.).yzw*rough),v,hot,f2,0.,-kept(v),seen*.5)*exp(-f1*thick); }
    float w=max(e.r*25.-.03,0.); a+=(1.-a)*2.*w/(1.+w)/(1.+w)*ga; c=c*(1.-a)+vec4(e*ga*ga,a); } // attenuate sky behind red
  o=max(c,0.); }`;

const { min, max, exp } = Math, mix = (a, b, k) => a + (b - a) * k, ease = (k) => { k = min(1, max(0, k)); return k * k * (3 - 2 * k); };
export default function fire(gl, noise, sand) {
  const make = (text, name) => program(gl, SCREEN, text, name), hold = (unit, tex, u) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u, unit); };
  const plume = make(FLAME, 'flame'), A = make(HEAP, 'heap'), B = make(HOT, 'hot'), C = make(POUR, 'pour'), poured = target(gl, 512, 512, { type: 'half', channels: 2 });
  poured.bind(); C.use(); hold(0, noise, C.u.N); quad(gl);
  { const t = target(gl, 4, 4, { type: 'half' }); t.bind(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); for (const P of [A, B, plume]) { P.use(); hold(0, noise, P.u.N); quad(gl); } gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); t.free(); } // warm programs before first tap
  const box = (f, l, b, r, t) => { const at = (v, n, k) => min(n, max(0, Math.round(k * n + v / f.cm))); l = at(l, f.pw, f.cx); b = at(b, f.ph, f.horizon); gl.scissor(l, b, at(r, f.pw, f.cx) - l, at(t, f.ph, f.horizon) - b); };
  const give = (u, all) => { for (const k in all) { const v = [].concat(all[k]); gl['uniform' + v.length + 'f'](u[k], ...v); } };
  function body(s) { // molten core
    const m = s.melt, k = ease((m - .52) / .48), c = mix(.7, 1.85, k); return [mix(mix(1.3, 5.2, ease((m - .03) / .5)), 3.95, k), mix(mix(1.7, 3.45, ease(m / .36)), 5.05, ease((m - .55) / .45)) - c, mix(1.2, 2.3, k), s.bed + c];
  }
  function shape(s, roof) { // where everything is once the pipe comes
    const { V, neck, bed, gather: g } = s, [Ri, Ro] = radii(V), sand = bed + 5.05, up = ease((g - .6) / .4), pull = Math.sin(Math.PI * up) ** 2, sag = (.085 * exp(-V / 380) + .022 * exp(-(((V - 750) / 420) ** 2))) * neck;
    const b = [Ro * (1 - sag * .55), Ro * (1 + sag), Ro * (1 + sag * 1.15), s.y].map((v, i) => mix([3.95, 3.2, 2.3, bed + 1.85][i], v, i < 3 ? ease((g - .55) / .4) : up)); b[0] *= 1 - .1 * pull; b[2] *= 1 + .16 * pull;
    const end = s.pipe + (g < .35 ? mix(roof + 1.5, sand - .1, 1 - (1 - g / .35) ** 2.2) : g < .6 ? sand - .1 - .8 * ease((g - .35) / .25) : mix(sand - .9, s.y + Ro + mix(1.55, .85, ease(V / 1500)), up)), yt = b[3] + b[1];
    // back tracks the parted ends of the seal
    const half = min(max(end - yt, .5) * .6, 2.1), back = neck > 0 ? 0 : min(1, 1.01 - 1.01 * exp((3.4 - s.pipe) / 22)), round = ease(back * 1.7);
    return { up, lump: b, iron: [end, mix(-1.3, 1.75, ease((g - .37) / .23)), mix(290, 1180, ease((g - .36) / .3)) - V * .08, mix(-4, -.6, ease(V / 800))], stem: [neck > 0 ? 1.36 * neck ** 1.25 - .02 * (1 - neck) : .55 * round, yt - .05, max(.05, mix(half, 0, back)), g < .35 ? 0 : mix(half, .8, back)], tip: [.36 * round, mix(1.36, 1, back), round, back],
      whole: +(neck > 0), twist: 3.2 * (1 - neck) + s.pipe * .05, coat: mix(.2, mix(.42, .22, ease(V / 900)), up), join: g < .6 ? .02 + 2.48 * ease((g - .35) / .17) : mix(1.9, mix(mix(2.5, 4.4, up), 1.9, ease(V / 1300)), neck) * mix(1, .2, back),
      air: Ri, tall: (Ro - Ri) * mix(.5, .2, ease(V / 700)) * neck, tail: [up > 0 && up < 1 ? max(0, 1.5 * exp(-up * 6.5) - .012) : 0, bed - .35, b[3] - b[2] * .6, .5 * (1 - up)] };
  }
  function lamp(s) { // where the light on the sand comes from
    const m = s.melt, S = m < 1 ? { lump: body(s), up: 0 } : shape(s, 17), b = S.lump; return { x: m < 1 ? 0 : s.x, y: b[3] + (1 - S.up) * b[1] * .35, r: (b[0] + b[1]) / 2, power: m < 1 ? ease((m - .2) / .45) : 1 - .3 * ease(s.V / 1800) };
  }
  function reach(s) { // finger and sand slip
    const [x, y, age] = s.touch, X = x * .95, r = max(.3, (4.6 + s.bed - y * .95) / .675); return age > 6 || s.melt > .5 ? [0, 0, 0, 0] : [X, Math.sqrt(max(.04, r * r - X * X)), 4.4 - 4.4 * exp(-1.5 * age * age), ease(age / .15) * (1 - ease((s.melt - .2) / .3))];
  }
  return {
    on: (s) => s.hot > 640 || s.melt < 1, lamp,
    draw(s, f) {
      gl.enable(gl.SCISSOR_TEST); const m = s.melt, still = s.gather <= 0, roof = (1 - f.horizon) * f.ph * f.cm, { up, ...S } = m < 1 ? { lump: body(s) } : shape(s, roof), b = S.lump, light = lamp(s), here = { ...s, x: 0 }, fade = 1 - ease((s.V - 150) / 700);
      if (fade > 0 && s.made <= 0) {
        A.use(); aim(gl, A, here, f, noise, light); hold(2, sand, A.u.G); hold(1, poured.tex, A.u.M); gl.activeTexture(gl.TEXTURE0); box(f, -13, s.bed - 2.2, 9, s.bed + (still ? 5.6 : 1.6));
        give(A.u, { melt: still ? m : 2, fade, core: max(s.hot, 290 + 740 * min(1, m / .12) ** .13 * (m > 0) + 160 * ease((m - .12) / .3)), lean: 2.5 * (1 - ease((m - .03) / .5)), lump: b, print: still ? 290 : mix(1150, 290, ease((s.gather - .6) / .9 + s.V / 500)), press: mix(7, b[1] + b[3] - s.bed + mix(.55, -.35, ease((m - .16) / .26)), ease(m / .34)), poke: reach(s) }); quad(gl);
      }
      if (s.flame[2] > 0) {
        plume.use(); aim(gl, plume, s, f, noise); gl.uniform1f(plume.u.melt, m);
        box(f, -16, s.bed, 16, s.bed + 29); quad(gl);
      }
      if (!still) { // pipe-centered coordinates
        const w = max(b[0], 2) + .9; B.use(); aim(gl, B, here, f, noise, { ...light, x: 0 }); gl.uniform3f(B.u.eye, -s.x, 0, f.far); box(f, s.x - w, S.tail[0] > 0 ? s.bed - 1 : max(s.bed - .8, b[3] - b[2] - .8), s.x + w, roof + 1);
        give(B.u, { ...S, lean: 0, made: s.made, yaw: 2 * Math.atan2(s.q[1], s.q[3]) }); quad(gl);
      }
      gl.disable(gl.SCISSOR_TEST);
    },
  };
}
