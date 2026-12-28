// sky.js: the light. Night, the hour before sunrise, the sun. One number (day) runs it; the stars have their own (turned, wheel, eyes).
export const SKY = `
// You look east from 34 degrees north, so the sky turns about a point as high as that, out of view on the left. The moon is behind you, high on the right.
const vec3 POLE=vec3(-.82904,.55919,0.); const float DISC=.0068;
vec3 moonD(){ return vec3(.777,.518,.359); }
vec3 sunD(){ float u=day-.55, y=-DISC+u*(u<0.?.5:.1307); return normalize(vec3(-.0996+y*.35,y,-1.)); }
float keen(){ return mix(.12,1.,smoothstep(.2,1.,eyes))*(1.+1.6*max(eyes-1.,0.)); } // how much your eyes make of the dark
float dim(){ return keen()*(1.-smoothstep(.02,.45,day)); } // the night, until it goes
// ---- the light on things. Level ground in the open gets sunlight()*sunup(p)*n.s + skylight(). The moon is in skylight() already;
// to give it a side: (skylight()-moonlight()*moonD().y)*ao + moonlight()*max(dot(n,moonD()),0.)
vec3 moonlight(){ return vec3(.104,.143,.212)*keen()*(1.-smoothstep(.06,.52,day)); } // facing the moon
vec3 sunlight(){ return mix(vec3(1.,.57,.25),vec3(1.,.80,.55),smoothstep(.55,.95,day))*2.8*(1.-exp(-max(day-.545,0.)*14.)); } // facing the sun
vec3 skylight(){ return vec3(.178,.264,.402)*(.88*smoothstep(.3,.87,day)+.12*smoothstep(0.,.35,day))+moonlight()*moonD().y+vec3(.013,.018,.030)*dim(); } // on level ground, from everywhere but the sun
float sunup(vec3 p){ return smoothstep(-1.,1.,p.y+clamp(p.z,-12.,40.)*.07-mix(4.,-15.3,smoothstep(.575,.82,day))); } // how much of the sun has got to this point yet: it comes down from above, and over the sand away from you
// ---- stars. Orion comes up at the start, star by star where it really is: how far round, how far from the pole, how bright, how blue
const vec4 ORION[12]=vec4[12](vec4(.0254,.1289,.6606,-1.),vec4(.2027,-.1427,.8871,.7),vec4(.1565,.1106,.2207,1.),vec4(.1265,-.0052,.1282,1.),vec4(.1082,-.0210,.2108,1.),vec4(.0883,-.0339,.2013,1.),vec4(.0578,-.1680,.1499,.9),vec4(.1116,-.1030,.0779,1.),vec4(.1129,.1725,.0440,.9),vec4(.1594,-.0418,.0453,.9),vec4(.0971,-.0454,.0302,1.),vec4(-.1602,.2823,.1690,.6));
float spot(vec2 v,float cd,float px,float tail){ // a star: a point, or the short line it draws while the sky turns, brightest where it is now
  v=vec2(v.x*cd,v.y/cd)/px; if(abs(v.y)>4.2) return 0.; float back=clamp(v.x,-tail,0.); v.x-=back; float q=dot(v,v); return q>18.?0.:exp(-q*.85)*(1.+.8*back/(tail+1.)); }
vec3 gleam(float s,float bright,float blue,float tail){ return s*bright*pow(1.+tail/3.,-.34+.20*smoothstep(0.,.16,bright))*(blue<0.?mix(vec3(1),vec3(1.,.62,.34),-blue):mix(vec3(1),vec3(.70,.84,1.12),blue)); } // a faint one that moves fast leaves too little light to see
vec3 stars(vec3 d){
  vec3 bent=d-look(gl_FragCoord.xy); float packed=1.+dot(bent,bent)*800.; if(packed>7.) return vec3(0); // near the rim of the ball the glass packs the sky together, and stars get too small to see
  float px=cm/eye.z, sd=dot(d,POLE), cd=sqrt(max(1.-sd*sd,.01)), low=smoothstep(0.,.14,d.y), tail=wheel*.1*cd/px, s; vec2 h=vec2(-d.z,d.x*POLE.y-d.y*POLE.x), at=vec2(atan(h.y,h.x)-turned,sd); vec3 c=vec3(0);
  if(day<.38){
    vec2 cell=vec2(.0625,.0047), g=at/cell; float row=floor(g.y); g.x+=h21(vec2(row,3.))*9.; vec2 edge=min(vec2(.45),2.6*px/cell);
    for(int k=0;k<2;k++){ if(k==1&&wheel<.001) break; vec2 i=vec2(floor(g.x)+float(k),row), r=vec2(h21(i+17.),h21(i+41.)); s=spot((g-i-mix(edge,1.-edge,r))*cell,cd,px,tail); if(s>0.) c+=gleam(s,exp2(-1.329*max(7.5+log2(h21(i+73.)+1e-4)*.59,3.)),h21(i+97.)*1.6-.6,tail); }
    if(at.x<.32&&at.x>-.2) for(int k=0;k<12;k++){ s=spot(at-ORION[k].xy,cd,px,tail); if(s>0.) c+=gleam(s,ORION[k].z,ORION[k].w,tail); }
    if(c.r>0.){ float air=1.-low; c*=1.+air*.55*sin(T*vec3(9.,9.7,10.4)+at.x*900.+at.y*1300.)*sin(T*6.1+at.x*700.);
      c*=14.*pow(max(eyes-.3,0.)/.7,2.6)*exp(-day*9.)*smoothstep(.38,.28,day)*mix(.38,1.,low)*mix(vec3(1),vec3(1.,.82,.60),air)/packed*smoothstep(7.,3.,packed); }
    float mw=smoothstep(.95,1.25,eyes); if(mw>0.){ vec2 t=vec2(cos(turned),sin(turned)); float b=dot(vec3(h.x*t.x+h.y*t.y,h.y*t.x-h.x*t.y,sd),vec3(-.1943,-.8685,.4560)); if(abs(b)<.42){ float n=n2(at*11.)*.5+n2(at*27.+9.)*.3+n2(at*71.)*.2, rift=b-n2(at*7.+31.)*.16+.05; // the Milky Way, with the dark lane down its middle
      c+=mw*exp(-day*12.)*mix(.35,1.,low)*vec3(.0185,.0188,.0200)*max(exp(-b*b*22.)-.02,0.)*(.30+1.6*n*n)*(1.-exp(-rift*rift*700.)*n2(at*9.+3.)); } }
  }
  s=spot(at-vec2(-2.298,.1045),cd,px,tail); if(s>0.) c+=gleam(s,2.6,-.2,tail)*(1.-smoothstep(.36,.54,day))*smoothstep(.5,1.,eyes)*mix(vec3(1.,.55,.28)*.5,vec3(1),low)/packed; // the morning star comes up last, stands left of the ball when the sky has turned 2.385, and is the last to go
  return c;
}
// ---- everything up there but the sun itself. Each color fades with height at its own rate, and the air low down takes the blue first
vec3 dome(vec3 d){
  float y=max(d.y,0.); vec3 s=sunD(); vec2 f=d.xz-normalize(s.xz); float q=dot(d-s,d-s), late=smoothstep(.45,1.,day), risen=smoothstep(.35,.75,day);
  vec3 c=vec3(0);
  if(day<.45) c=(mix(vec3(.0052,.0085,.0185),vec3(.0021,.0036,.0088),smoothstep(0.,.8,y))+vec3(.0120,.0165,.0185)*exp(-y*15.)+vec3(.012,.015,.020)*max(dot(d,moonD()),0.))*dim();
  if(day>0.){ float E=.97*exp2(-5.05*pow(1.-day,2.54))*smoothstep(0.,.08,day); vec3 K=mix(vec3(9.7,5.2,2.8),vec3(10.2,6.2,2.7),late)+vec3(13.,11.,7.)*(1.-smoothstep(0.,.55,day)), X=mix(mix(vec3(.1,.4,.62),vec3(.36,.745,.935),smoothstep(0.,.25,day)),vec3(.03,.26,.55),late), A=mix(mix(vec3(1.10,1.22,1.25),vec3(1.75,1.38,1.30),smoothstep(0.,.3,day)),vec3(1.45,1.17,.98),late);
    c+=E*(A*exp(-K*y)*(1.-X*exp(-vec3(90.,34.,17.)*y))*mix(exp(-1.5*dot(f,f)),1.,.10+late*.5)*mix(vec3(1),.50+.50/(1.+q*28.)-vec3(-.03,.13,.33)/(1.+q*90.),risen)+vec3(.40,.53,.68)*smoothstep(.18,.85,y)*mix(.25,1.,risen)); }
  return c;
}
vec3 glare(vec3 d){ vec3 e=d-sunD(); float q=dot(e,e), px=cm/eye.z, up=smoothstep(.55,.95,day);
  return smoothstep(.30,.56,day)*(mix(vec3(1.,.42,.12),vec3(1.,.70,.34),up)*.72/(1.+q*300.)+mix(vec3(1.,.60,.22),vec3(1.,.88,.66),up)*6.5*pow(1.+q*9000.,-1.5))+mix(vec3(9.,3.4,1.),vec3(24.,21.,16.),up)*smoothstep(DISC+px*2.5,DISC-px*2.5,sqrt(q))*step(.5,day); }
// a few thin streaks of cloud a long way out. Dark in front of the dawn, and lit from behind once the sun is up
vec3 streaks(vec3 d,vec3 c){ if(d.y>.15||d.z>0.||day<.02) return c; float x=d.x/-d.z+turned*.10+T*.0004, v=log(d.y+.015)+x*.10;
  float n=n2(vec2(x*5.+31.,v*7.))*.55+n2(vec2(x*11.+7.,v*17.))*.30+n2(vec2(x*31.,v*41.))*.15, w=smoothstep(.56,.80,n)*smoothstep(.012,.03,d.y)*smoothstep(.15,.06,d.y)*smoothstep(.02,.14,day); vec3 e=d-sunD();
  return mix(c,c*vec3(.60,.66,.74)+vec3(1.,.80,.52)*.42*smoothstep(.5,.8,day)/(1.+dot(e,e)*50.),w*.75); }
vec3 sky(vec3 d){
  if(d.y<=0.){ float x=(d.x-sunD().x)/.045; return dome(vec3(d.x,.13,d.z))*.42+sunlight()*.22*exp(-x*x); } // the sea, as far out as you can see it
  vec3 c=dome(d); if(day<.54&&eyes>.34&&d.z<0.) c+=stars(d); c=streaks(d,c); if(day>.3) c+=glare(d);
  if(day<.45&&d.z>0.){ vec3 e=d-moonD(); float q=dot(e,e); c+=vec3(.92,.97,1.)*(12.*exp(-q*2500.)+.25*exp(-q*60.))*min(dim(),1.); } // the moon: only the glass sees it
  return c; }
// ---- first light on the ball
vec3 skyFrom(vec3 p,vec3 d){ vec3 c=sky(d); if(day>.5&&day<.85&&d.y>0.&&p.z<20.) c-=glare(d)*(1.-sunup(p))*smoothstep(.50,.59,day); return c; } // sky(d) for somebody at p, who may not see the sun yet
vec3 dew(vec3 p,vec3 n,vec3 rd){ // a night outdoors leaves a breath of dew and salt on glass. You see it only against the sun, a bright line along the rim and a trace on the rest, and by full morning it's dry
  float k=smoothstep(.57,.62,day)*(1.-smoothstep(.84,1.,day)), c=dot(n,rd); if(k<=0.) return vec3(0); vec3 e=rd-sunD();
  return sunlight()*vec3(.80,1.18,.80)*sunup(p)*k*(.0065+.0045/(.010+c*c))*(.35+.65*exp(-dot(e,e)*18.))*(.6+.8*n2(p.xy*1.9+p.z)); }
`;
