/* Say it to the moon. Ten lines to say out loud, and a moon that only comes up while you're saying them.
   It listens for how loud you are and nothing else. No microphone, no problem: hold it up with a finger. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s);},stage=$('#stage'),cv=$('#c'),calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var SAY=[
 [['I am not late.'],['the pond has never once','checked the time.'],6.4],
 [['I don’t have to','hold it all together.'],['it was together','before I picked it up.'],8.6],
 [['I can let this','breath go.'],['another one has','already set out.'],8.4],
 [['I’ve looked everywhere','for myself.'],['that was me, looking.'],7.4],
 [['I am allowed','to be pointless.'],['so is music.','so is the moon on the water.'],11.4],
 [['I am','the right size.'],['so is the frog.'],6.6],
 [['nothing is wrong','with this minute.'],['there’s only the one.','have a look.'],8.8],
 [['I don’t have to','believe any of this.'],['the frog doesn’t.'],7.6],
 [['I am not','in the way.'],['I am some of the way.'],7.4],
 [['I can stop','improving now.'],['two minutes.','then carry on if you must.'],8.2]];
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function mix(a,b,t){return a+(b-a)*t;}
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function mix3(a,b,t){return a.map(function(v,i){return mix(v,b[i],t);});}

/* ---------- what's going on ----------
   ph: '' before you start, 'say' while a line is waiting for you, 'ans' while the pond answers, then 'bye' and 'end'. */
var M={mode:'',ph:'',i:-1,u:0,p:0,quiet:0,held:false,skip:false,t:0,up:0,glow:0,who:'sit',next:'',sw:-1,open:0,bk:-1,puff:-1,still:0,drift:0,drops:[],did:{},pass:9,bob:0};

/* ---------- your voice ----------
   How loud, about thirty times a second, against how loud the room is when you're not talking. That's all it ever knows. */
var E={st:null,floor:-46,db:-90,on:false,hang:0,age:0};
function ears(){
  var m=navigator.mediaDevices;if(!A||!m||!m.getUserMedia)return Promise.reject();if(E.st)return Promise.resolve();
  try{if(navigator.audioSession){E.was=navigator.audioSession.type;navigator.audioSession.type='play-and-record';}}catch(e){}
  return m.getUserMedia({audio:{echoCancellation:true,noiseSuppression:false,autoGainControl:false}}).then(function(s){
    var c=A.c,hp=c.createBiquadFilter(),lp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=150;lp.type='lowpass';lp.frequency.value=4200;
    E.st=s;E.src=c.createMediaStreamSource(s);E.an=c.createAnalyser();E.an.fftSize=2048;E.src.connect(hp);hp.connect(lp);lp.connect(E.an);E.b=new Float32Array(2048);E.floor=-46;E.age=0;E.on=false;E.hang=0;
    s.getTracks().forEach(function(k){k.onended=function(){if(E.st===s)noears('the microphone went off, so hold it up while you say it.');};});});}
function deaf(){if(E.st)E.st.getTracks().forEach(function(k){k.onended=null;k.stop();});if(E.src)E.src.disconnect();E.st=E.src=E.an=null;E.on=false;try{if(E.was)navigator.audioSession.type=E.was;}catch(e){}E.was='';$('#ear').hidden=true;}
function listen(dt){
  if(!E.an)return;E.an.getFloatTimeDomainData(E.b);for(var s=0,m=0,i=0;i<2048;i++)m+=E.b[i];m/=2048;for(i=0;i<2048;i++)s+=(E.b[i]-m)*(E.b[i]-m);E.db=10*Math.log(s/2048+1e-10)/Math.LN10;E.age+=dt;
  if(E.age<.3){E.on=false;return;}                                              // microphones click when they open
  if(E.db<E.floor)E.floor+=(E.db-E.floor)*Math.min(1,dt*9);else E.floor+=dt*(E.on?.5:2.6);E.floor=Math.max(-78,E.floor);
  var over=E.db-E.floor;if(E.age>.7&&over>(E.on?4.5:8)&&E.db>-64)E.hang=.24;else E.hang-=dt;E.on=E.hang>0;}

/* ---------- sound ---------- */
var A=null,OCT=[0,2,4,7,9],K=[3,4,5,6,7,5,4,6,8,5];
function ladder(i){return 130.81*Math.pow(2,Math.floor(i/5)+OCT[(i%5+5)%5]/12);}
var BELL=[[1,1,5.2],[2,.42,3.6],[2.76,.26,2],[4.07,.13,1.2],[5.4,.07,.7]],BOWL=[[1,.9,4.6],[2.71,.2,2.2],[5.15,.07,1.1]];
var CH={C:[65.4,130.8,196,261.6,392],A:[110,164.8,220,261.6,329.6],F:[87.3,130.8,174.6,261.6,440],G:[98,146.8,196,293.7,392]},CHS=['C','C','C','A','F','C','C','A','G','C'];
function audio(){
  if(A){if(A.c.state!=='running'&&window.PrayQuiet.active)A.c.resume();return A;}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;var c=new C(),o={c:c,on:true,pl:{},ch:{}},i,k;
  o.out=c.createGain();o.out.gain.value=0;var hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=58;var lim=c.createDynamicsCompressor();lim.threshold.value=-11;lim.ratio.value=10;lim.attack.value=.004;lim.release.value=.2;
  o.out.connect(hp);hp.connect(lim);lim.connect(c.destination);o.lim=lim;o.out.gain.setTargetAtTime(1.4,c.currentTime,.8);
  o.dry=c.createGain();o.dry.connect(o.out);o.send=c.createGain();o.send.gain.value=.42;
  var n=Math.floor(c.sampleRate*4.4),ir=c.createBuffer(2,n,c.sampleRate);for(k=0;k<2;k++){var d=ir.getChannelData(k),lp=0;for(i=0;i<n;i++){lp+=((Math.random()*2-1)-lp)*mix(.42,.12,i/n);d[i]=lp*Math.exp(-i/n*5.6)*Math.min(1,i/1300);}}
  var rv=c.createConvolver();rv.buffer=ir;var rl=c.createBiquadFilter();rl.type='highpass';rl.frequency.value=170;o.send.connect(rv);rv.connect(rl);rl.connect(o.out);
  o.wh=c.createBuffer(1,c.sampleRate*3,c.sampleRate);var w=o.wh.getChannelData(0);for(i=0;i<w.length;i++)w[i]=Math.random()*2-1;
  // the pond: water, four crickets on their own clocks, and a chord underneath
  o.bed=c.createGain();o.bed.gain.value=1;o.bed.connect(o.out);var b=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();b.buffer=o.wh;b.loop=true;f.type='bandpass';f.frequency.value=480;f.Q.value=.7;g.gain.value=.016;b.connect(f);f.connect(g);g.connect(o.bed);b.start();
  var r=c.sampleRate,L=Math.floor(9.2*r),cr=c.createBuffer(2,L,r),a0=cr.getChannelData(0),a1=cr.getChannelData(1);
  [[9.2/8,4120,.16,0],[9.2/7,4390,.82,.3],[9.2/10,3870,.42,.6],[9.2/6,4560,.95,.9]].forEach(function(q,j){var pl=Math.cos(q[2]*1.5708),pr=Math.sin(q[2]*1.5708);for(var i=0;i<L;i++){var s=i/r,h=(s+q[3])%q[0];if(h>.4)continue;var z=Math.max(0,Math.sin(6.28319*(15.5+j)*h));z=z*z*Math.sin(Math.PI*h/.4)*Math.sin(6.28319*q[1]*s)*.0046;a0[i]+=z*pl;a1[i]+=z*pr;}});
  b=c.createBufferSource();b.buffer=cr;b.loop=true;b.connect(o.bed);b.start();
  Object.keys(CH).forEach(function(q){var g=c.createGain();g.gain.value=q==='C'?1:0;g.connect(o.bed);o.ch[q]=g;CH[q].forEach(function(f,m){[-1,1].forEach(function(z){var s=c.createOscillator(),y=c.createGain(),p=pan(c,z*.6),l=c.createOscillator(),lg=c.createGain(),v=[.5,.62,.34,.3,.13][m]*.040;s.frequency.value=f*(1+z*.0008*(1+.3*m));y.gain.value=v;l.frequency.value=.09+.017*m;lg.gain.value=v*.26;l.connect(lg);lg.connect(y.gain);s.connect(y);y.connect(p);p.connect(g);s.start();l.start();});});});
  o.sg=c.createGain();o.sg.gain.value=0;o.sw=c.createOscillator();o.s2=c.createOscillator();o.sw.connect(o.sg);o.s2.connect(o.sg);o.sg.connect(o.dry);o.sg.connect(o.send);o.sw.start();o.s2.start();
  A=o;return o;}
function pan(c,x){if(c.createStereoPanner){var p=c.createStereoPanner();p.pan.value=x;return p;}return c.createGain();}
function loud(x,s){if(A)A.out.gain.setTargetAtTime(A.on?x*1.4:0,A.c.currentTime,s||.15);}
function bed(x,s){if(A)A.bed.gain.setTargetAtTime(x,A.c.currentTime,s);}
function chord(q){if(A)Object.keys(A.ch).forEach(function(k){A.ch[k].gain.setTargetAtTime(k===q?1:0,A.c.currentTime,1.6);});}
function strike(f,parts,g,at){if(!A)return;var c=A.c,t=c.currentTime+(at||0),b=c.createGain();b.gain.value=g;b.connect(A.dry);b.connect(A.send);parts.forEach(function(p){var o=c.createOscillator(),e=c.createGain();o.frequency.value=f*p[0];e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(p[1],t+.006);e.gain.setTargetAtTime(0,t+.006,p[2]/2.6);o.connect(e);e.connect(b);o.start(t);o.stop(t+p[2]*3);});}
function string(n){                                                             // a plucked string is a bit of noise going round and round, losing its edges
  if(A.pl[n])return A.pl[n];var c=A.c,r=c.sampleRate,f=ladder(n),D=r/f-.5,N=Math.floor(D),w=D-N,L=Math.floor(r*3.4),b=c.createBuffer(1,L,r),y=b.getChannelData(0),g=Math.pow(10,-3/(f*2.9)),lp=0,px=0,i,m=0;
  for(i=0;i<=N;i++){lp+=((Math.random()*2-1)-lp)*.36;y[i]=lp;m+=lp;}m/=N+1;for(i=0;i<=N;i++)y[i]=(y[i]-m)*1.6;for(;i<L;i++){var x=(1-w)*y[i-N]+w*(i>N?y[i-N-1]:0);y[i]=g*(.5*x+.5*px);px=x;}for(i=0;i<2000;i++)y[L-1-i]*=i/2000;
  return A.pl[n]=b;}
function pluck(n,g,at,x){if(!A)return;var c=A.c,s=c.createBufferSource(),e=c.createGain(),p=pan(c,x||0);s.buffer=string(n);e.gain.value=g;s.connect(e);e.connect(p);p.connect(A.dry);p.connect(A.send);s.start(c.currentTime+(at||0));}
function plip(f,g,at,x){if(!A)return;var c=A.c,t=c.currentTime+(at||0),o=c.createOscillator(),e=c.createGain(),p=pan(c,x||0);o.frequency.setValueAtTime(f*.8,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.08);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.004);e.gain.setTargetAtTime(0,t+.004,.045);o.connect(e);e.connect(p);p.connect(A.dry);p.connect(A.send);o.start(t);o.stop(t+.5);}
function hiss(lo,hi,g,at,D,x0,x1,hard){if(!A)return;var c=A.c,t=c.currentTime+at,s=c.createBufferSource(),f=c.createBiquadFilter(),h=c.createBiquadFilter(),e=c.createGain(),p=pan(c,x0);s.buffer=A.wh;s.loop=true;f.type='highpass';f.frequency.value=lo;h.type='lowpass';h.frequency.value=hi;e.gain.setValueAtTime(0,t);if(hard){e.gain.linearRampToValueAtTime(g,t+.004);e.gain.setTargetAtTime(0,t+.004,.09);}else{e.gain.linearRampToValueAtTime(g,t+D*.3);e.gain.linearRampToValueAtTime(0,t+D);}if(p.pan)p.pan.linearRampToValueAtTime(x1,t+D);s.connect(f);f.connect(h);h.connect(e);e.connect(p);p.connect(A.dry);p.connect(A.send);s.start(t);s.stop(t+D);}
function horn(g){                                                               // out in the bay, not in a hurry
  if(!A)return;var c=A.c,t=c.currentTime,f=c.createBiquadFilter(),e=c.createGain(),p=pan(c,-.6);f.type='lowpass';f.frequency.value=520;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.5);e.gain.setValueAtTime(g,t+2.2);e.gain.linearRampToValueAtTime(0,t+2.9);
  [.9,.62,.3,.17,.07].forEach(function(b,i){var o=c.createOscillator(),y=c.createGain();o.frequency.setValueAtTime(98*(i+1),t);o.frequency.linearRampToValueAtTime(96.8*(i+1),t+2.9);y.gain.value=b;o.connect(y);y.connect(f);o.start(t);o.stop(t+3);});f.connect(e);e.connect(p);p.connect(A.dry);p.connect(A.send);}
function apart(m){if(!A)return;var c=A.c,t=c.currentTime,g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.030,t+.5);g.gain.setValueAtTime(.030,t+m);g.gain.linearRampToValueAtTime(0,t+m+2.4);g.connect(A.dry);g.connect(A.send);[-1,1].forEach(function(s){var o=c.createOscillator();o.frequency.setValueAtTime(392+s*2.6,t);o.frequency.setTargetAtTime(392,t+.4,m/3.4);o.connect(g);o.start(t);o.stop(t+m+2.6);});}

/* ---------- the pond ---------- */
var gl=null,G={},S=[1080,1920],U=1,Q=1,tall=true,L={hz:1150,by:1370,fx:540,R:300,y0:0,y1:0,k:1};
var AT={W:1024,H:1800,s:{pad:{x:0,y:0,w:1000,h:208},rest:{x:0,y:214,w:839,h:274},sit:{x:0,y:494,w:600,h:447},head:{x:612,y:494,w:331,h:617,foot:222},reedl:{x:0,y:1117,w:240,h:544},reedr:{x:250,y:1117,w:240,h:680},eyes:{x:506,y:1118,w:273,h:178,dx:146,dy:27},pads:{x:505,y:1306,w:280,h:58}},boat:{w:650,h:278,by:239}};
var SMALL={t:[[.12,.112,150],[.66,.082,96],[.92,.132,132],[.04,.60,250],[.95,.74,300],[.30,.93,250]],w:[[.078,.125,120],[.29,.10,84],[.417,.1875,136],[.548,.139,92],[.925,.159,128],[.036,.5,210],[.29,.654,300],[.965,.60,250],[.458,.885,280],[.84,.94,320]]};
var VS='attribute vec2 p;uniform vec4 q;uniform vec2 S;varying vec2 v,X;void main(){v=p;X=q.xy+p*q.zw;gl_Position=vec4(X.x/S.x*2.-1.,1.-X.y/S.y*2.,0.,1.);}';
var LIB='precision highp float;varying vec2 v,X;uniform sampler2D N;uniform vec2 S;uniform float t,hz,lit,up,by;uniform vec3 top,low,tint;'+
 'float n(vec2 c){return texture2D(N,c/1024.).r;}float ha(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}'+
 'float vg(){vec2 q=X/S*2.-1.;float a=q.x*q.x*.55+q.y*q.y*.45;return 1.-.34*a*a;}'+
 'vec3 tone(vec3 z){z=max(z,0.)*1.78;z=z*(1.+z*.028)/(1.+z*.62);return pow(clamp(z,0.,1.),vec3(1./2.2));}'+
 'vec3 fogc(){return low*1.1+top*.22+.006+tint*.016*(.3+.7*lit);}';
var SCENE=LIB+'uniform sampler2D MO,BO;uniform vec4 m,bo;uniform float bk,ring,glow,win,px;uniform vec4 D[9];'+
 'float r1(float x){x=x*1.15+300.;return 64.+26.*sin(x*.0047+1.3)+17.*sin(x*.0113+.4)+8.*sin(x*.027+2.);}float r2(float x){return 25.+12.*sin(x*.0068+4.1)+7.*sin(x*.0181+1.)+4.*sin(x*.043);}'+
 'vec3 sky(vec2 P,float real){float h=hz-P.y,g=clamp(1.-h/(hz*.98),0.,1.);vec3 c=mix(top,low,g*g*(1.35-.35*g));'+
 'float cl=n(vec2(P.x*.42+t*1.6,P.y*1.5+60.))*.6+n(vec2(P.x*.9-t*1.1+300.,P.y*3.1))*.4;c*=.84+.36*cl*(.4+.6*g);'+
 'vec2 d=(P-m.xy)/m.z;float r=dot(d,d),l=length(d);float h0=(exp(-r/1.69)*.125+exp(-r/5.76)*.034)*(.30+.70*lit)*(1.+.55*glow)*(.9+.25*cl);h0+=exp(-d.x*d.x/11.6-pow(h/(m.z*.62),2.))*.10*(1.-.55*up)*(1.+.6*glow);c+=h0*tint*vec3(1.,.97,.98);'+
 'float a=r1(P.x),b=r2(P.x),hy=max(a,b);'+
 'if(real>0.){vec2 q=P/46.+vec2(t*.012,0.),i=floor(q),f=q-i;float z=ha(i),w=ha(i+7.7);vec2 o=.2+.6*vec2(ha(i+3.1),ha(i+5.3));if(z>.62){float e=length((f-o)*46.);c+=exp(-e*e/(1.1+1.4*w*w))*(.20+.75*w*w)*(.72+.28*sin(t*(.7+z)+z*40.))*(1.-.45*up)*clamp((h-hy-60.)/220.,0.,1.)*(1.-.97*exp(-r/2.4))*vec3(.72+.28*z,.78,.98);}}'+
 'if(l<1.02){float M=pow(texture2D(MO,d*.488+.5).r*1.3,1.25)*(1.02-.10*up);float vis=clamp((h-hy)/3.+.5,0.,1.)*clamp(1.-.62*exp(-(h-hy)/70.)*(1.-.5*up),0.,1.);c=mix(c,M*tint*(1.+.10*glow),vis*(1.-smoothstep(1.-2.4*px/m.z,1.,l)));}'+
 'c=mix(c,low*.60+top*.18+tint*.010*lit,clamp((a-h)/2.4+.5,0.,1.));c=mix(c,low*.34+top*.22,clamp((b-h)/2.4+.5,0.,1.));'+
 'vec2 e=(P-bo.xy)/bo.zw;if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec3 q=texture2D(BO,e).rgb;float w=smoothstep(.35,.65,q.r);c=mix(c,mix(low*.30+top*.25,low*.62+vec3(.012,.016,.026),q.g),w*.95);c+=smoothstep(.2,.8,q.b)*win*1.5*vec3(1.,.56,.20);}'+
 'vec2 wq=(P-(bo.xy+bo.zw*vec2(.640,.362)))/bo.z*650.;float wr=dot(wq,wq);c+=(exp(-wr/900.)*.10+exp(-wr/6400.)*.032)*win*vec3(1.,.58,.24);return c;}'+
 'void main(){vec3 c;if(X.y<hz)c=sky(X,1.);else{float d=(X.y-hz)/(S.y-hz),z=.16+d,q=(X.x-S.x*.5)/z;'+
 'float n1=n(vec2(q*.30+t*9.,143./z+t*21.)),n2=n(vec2(q*.62-t*13.+500.,279./z-t*17.+100.)),sl=(n1-.5)+(n2-.5)*.7;'+
 'vec2 rv=vec2(X.x-m.x,(X.y-hz-96.)*3.3);float rr=length(rv)+.001,rg=bk*exp(-pow((rr-ring)/70.,2.))*sin((rr-ring)*.055);'+
 'float n3=n(vec2(q*.34+t*11.+220.,1500./z+t*46.))-.5,am=(4.+70.*d)*(1.+1.6*bk);vec2 P=vec2(X.x+am*(sl*.8+n3*.9)+rg*34.*rv.x/rr,hz-(X.y-hz)*1.18-1.-am*(sl*1.2+n3*1.5)-rg*26.);P.y=min(P.y,hz-1.);'+
 'c=sky(P,0.)*(.46+.34*(1.-d))*(1.+.35*sl+.5*rg)+(top*.55+low*.12)*(.55+.5*d)*(1.+.5*sl);'+
 'float pz=.35+d,gu=(X.x-S.x*.5)/pz*2.,gv=8600.*log(pz),jx=(m.x-X.x)/(m.z*(.26+.92*d)*(1.+2.1*bk));'+
 'float s1=n(vec2(gu+t*16.,gv+t*62.)),s2=n(vec2(gu*1.7-t*21.+400.,gv*1.45-t*54.+90.));float sp=min(clamp(.55*s1+.45*s2-.545+.075*exp(-jx*jx)-.03*bk,0.,1.)*6.5,1.5)*exp(-pow(abs(jx),2.2))*(.95-.45*d)*lit*(1.-.35*bk);c+=sp*.62*tint*(1.+.5*glow);'+
 'c=mix(c,fogc(),.5*exp(-pow((X.y-hz-1.)/4.,2.)));'+
 'for(int i=0;i<9;i++){float a=D[i].z,k=abs(D[i].w);if(a<0.||a>3.2)continue;vec2 o=X-D[i].xy;float e=length(vec2(o.x,o.y*3.2)),f=exp(-a*4.2),w=exp(-a*(D[i].w<0.?.95:1.75)),en=1.-smoothstep(1.9,D[i].w<0.?3.2:2.5,a);'+
 'float L=exp(-pow(o.x/(30.*k),2.)-pow(o.y/(2.3*k),2.))*1.5*f+exp(-pow(e/(8.*k),2.))*2.2*f,dk=0.;for(int j=0;j<2;j++){float b=a-.24*float(j);if(b>0.){float R=(5.+112.*pow(b,.72))*k,y=w*(1.-.45*float(j));L+=exp(-pow((e-R)/(2.6*k+2.*a),2.))*.55*y;dk+=exp(-pow((e-R-6.5*k)/(4.*k+2.*a),2.))*.42*y;}}'+
 'c=c*(1.-min(dk,.6)*en)+L*vec3(1.,.95,.80)*en*(D[i].w<0.?.45+.55*lit:.35+.65*lit);}}'+
 'float w=n(vec2(X.x*.21+t*2.2+700.,X.y*.60)),fo=.62*n(vec2(X.x*.33+t*7.+60.*w,X.y*1.05+40.*w))+.38*n(vec2(X.x*.80-t*4.+300.,X.y*2.3+50.*w));'+
 'float y=X.y-hz;c=mix(c,fogc(),smoothstep(-250.,-14.,y)*(1.-smoothstep(-6.,26.,y))*smoothstep(.25,.85,fo)*(.72-.34*up));'+
 'c=tone(c*vg());gl_FragColor=vec4(c+(ha(gl_FragCoord.xy+fract(t)*61.)-.5)*.013,1.);}';
var SPR=LIB+'uniform sampler2D T;uniform vec4 at;uniform vec2 ts;uniform vec3 am,rim,sh;uniform float al,rw,bend;'+
 'float al8(vec2 u){vec2 e=1./ts;return texture2D(T,clamp(u,at.xy+e,at.xy+at.zw-e)).a;}'+
 'void main(){vec2 u=at.xy+vec2(clamp(v.x+bend*(1.-v.y)*(1.-v.y),0.,1.),v.y)*at.zw;vec4 c=texture2D(T,u);if(c.a<.004)discard;vec3 k=pow(c.rgb,vec3(2.2))*am;'+
 'if(rw>0.){vec2 e=rw/ts;float b=(al8(u+e*vec2(1.,0.))+al8(u-e*vec2(1.,0.))+al8(u+e*vec2(.7,.7))+al8(u-e*vec2(.7,.7))+al8(u+e*vec2(.7,-.7))+al8(u-e*vec2(.7,-.7))+al8(u-e*vec2(0.,1.))+al8(u+e*vec2(0.,1.)))/8.,a=al8(u-e*vec2(0.,1.3)),lo=clamp((v.y-.80)/.18,0.,1.);k+=rim*clamp(pow(clamp(1.04-b*1.22,0.,1.),1.2)*.9*(1.-lo)+pow(clamp(1.05-a*1.25,0.,1.),1.3)*.5,0.,1.);}'+
 'else if(rw<0.)k=mix(top*.30+low*.05,low*.13+tint*.030*lit+.002,c.r);'+
 'if(sh.y>0.)k*=1.-.60*exp(-pow(abs(X.x-sh.x)/sh.y,4.)-pow((X.y-by-sh.z)/15.,2.));gl_FragColor=vec4(tone(k*vg()),c.a*al);}';
var MIST=LIB+'uniform vec4 b1,b2;uniform float ch,fx,k;'+
 'void main(){vec3 f=fogc(),C=f*.92;float w=n(vec2(X.x*.21+t*2.2+90.,X.y*.60)),fo=.62*n(vec2(X.x*.36+t*8.+60.*w,X.y*1.1+40.*w))+.38*n(vec2(X.x*.80-t*5.+300.,X.y*2.3+50.*w));'+
 'float A=smoothstep(hz-30.,by+30.,X.y)*(1.-smoothstep(by+40.,by+240.,X.y))*smoothstep(.30,.95,fo)*(.40-.14*up);'+
 'vec2 e=(X-b1.xy)/vec2(b1.z*1.5,b1.z*.72),g=(X-b2.xy)/vec2(b2.z*1.5,b2.z*.72);float P=clamp((b1.w*exp(-dot(e,e))+b2.w*exp(-dot(g,g)))*(.42+1.5*(fo-.30)),0.,.85);C=mix(C,vec3(.52,.57,.68)*(.62+.4*lit)+tint*.05,P/(P+A*(1.-P)+.0001));A=P+A*(1.-P);'+
 'if(ch>.003){float nn=.62*n(vec2(X.x*.42+t*26.,X.y*.95+t*4.))+.38*n(vec2(X.x*.95-t*15.+300.,X.y*2.1+90.)),bl=exp(-pow(abs(X.x-fx)/(600.*k),2.6)-pow(abs(X.y-(by-235.*k))/(400.*k),2.6)),a=clamp(bl*ch*1.42+(nn-.52)*(4.2*bl*(1.-bl)+1.3*bl*(1.-ch))*ch,0.,1.);a=a*a*(3.-2.*a);C=mix(C,(f+tint*.05*lit)*(.60+.90*nn),a/(a+A*(1.-a)+.0001));A=a+A*(1.-a);}'+
 'gl_FragColor=vec4(tone(C*vg()),A);}';
function prog(fs){var p=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);});gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a);}return{p:p,u:u};}
function tex(im,rep){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(w){gl.texParameteri(gl.TEXTURE_2D,w,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x;}
function size(){
  var w=stage.clientWidth,h=stage.clientHeight,d;if(!w||!h)return;d=Math.min(window.devicePixelRatio||1,1.75);d=Math.min(d,Math.sqrt((w<900?1.25e6:1.9e6)/(w*h)))*Q;
  var cw=Math.max(2,Math.round(w*d)),ch=Math.max(2,Math.round(h*d));if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;L.w=0;}
  if(L.w===w&&L.h===h)return;L.w=w;L.h=h;tall=w<h;
  U=tall?Math.min(Math.max(w/1080,h/1920),h/1640):Math.max(w/1920,h/1080);S=[w/U,h/U];
  if(tall){
    var a=parseFloat(getComputedStyle($('#intro').querySelector('h1')).fontSize),b=parseFloat(getComputedStyle($('#intro').querySelector('p')).fontSize),y=Math.max(64,h*.096)+1.72*a+2.35*b;
    L.k=1;L.hz=S[1]*.60;L.by=S[1]*.712;L.fx=S[0]*.5;L.mx=L.fx;L.R=clamp((L.hz-y/U)/1.25,190,300);L.y1=Math.min(y/U+L.R+16,L.hz-L.R*.30);L.pw=Math.min(1010,S[0]*1.04);L.boat=[S[0]*.012,300];
  }else{L.k=.79;L.hz=S[1]*.615;L.by=S[1]*.807;L.fx=S[0]*.728;L.mx=L.fx-34;L.R=214;L.y1=Math.max(L.hz-352,L.R*.86);L.pw=880;L.boat=[S[0]*.10,430];}
  L.y0=L.hz-(tall?66:52)+L.R;}
function look(){
  var e=Math.pow(Math.max(0,M.up),.78),my=mix(L.y0,L.y1,e),R=L.R,hy=L.hz-70,cap=clamp((hy-(my-R))/(2*R),0,1),lit=Math.pow(cap,.75),warm=1-e;
  return{up:e,mx:L.mx-(tall?178:210)*(1-Math.pow(e,1.4)),my:my,R:R,lit:lit,tint:[1,.93-.30*warm,.80-.50*warm],top:mix3([.0085,.0125,.038],[.007,.013,.040],e),low:mix3([.041,.045,.082],[.030,.044,.085],e)};}
function use(P,z,rect){gl.useProgram(P.p);var u=P.u;gl.uniform4fv(u.q,rect);gl.uniform2f(u.S,S[0],S[1]);gl.uniform1i(u.N,0);gl.uniform1f(u.t,M.t);gl.uniform1f(u.hz,L.hz);gl.uniform1f(u.by,L.by+M.bob);gl.uniform1f(u.lit,z.lit);gl.uniform1f(u.up,z.up);gl.uniform3fv(u.top,z.top);gl.uniform3fv(u.low,z.low);gl.uniform3fv(u.tint,z.tint);return u;}
function bind(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);}
function sprite(z,a,x,y,w,h,am,rim,o){                                           // x: middle, y: where it stands
  o=o||{};var u=use(G.spr,z,[x-w/2,y-h,w,h]);gl.uniform1i(u.T,3);gl.uniform4f(u.at,a.x/AT.W,a.y/AT.H,a.w/AT.W,a.h/AT.H);gl.uniform2f(u.ts,AT.W,AT.H);gl.uniform3fv(u.am,am);gl.uniform3fv(u.rim,rim);gl.uniform1f(u.al,o.al===undefined?1:o.al);gl.uniform1f(u.rw,o.rw===undefined?6:o.rw);gl.uniform1f(u.bend,o.bend||0);gl.uniform3fv(u.sh,o.sh||[0,0,0]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function paint(){
  if(!gl||!G.pond)return;size();var z=look(),s=AT.s,k=L.k,t=M.t,full=[0,0,S[0],S[1]],u,i;gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);bind(0,G.mist);bind(1,G.moon);bind(2,G.boat);bind(3,G.pond);
  var m=6.2,v=M.bk<0?99:M.t-M.bk,bk=ss(0,.35,v)*(1-ss(m*.30,m,v));u=use(G.scene,z,full);gl.uniform1i(u.MO,1);gl.uniform1i(u.BO,2);gl.uniform4f(u.m,z.mx,z.my,z.R,0);
  var bw=L.boat[1],bh=bw*AT.boat.h/AT.boat.w;gl.uniform4f(u.bo,L.boat[0],L.hz+7-bh*AT.boat.by/AT.boat.h,bw,bh);gl.uniform1f(u.bk,bk);gl.uniform1f(u.ring,30+190*Math.pow(Math.max(0,Math.min(v,20)),.8));gl.uniform1f(u.glow,M.glow);gl.uniform1f(u.px,S[0]/cv.width);
  gl.uniform1f(u.win,(.92+.05*Math.sin(t*1.7)+.03*Math.sin(t*4.1))*(1-.86*Math.exp(-Math.pow((t-M.pass)/.42,2))));
  var d=new Float32Array(36);for(i=0;i<9;i++){var q=M.drops[i];d.set(q?[q.x*S[0],L.hz+q.y*(S[1]-L.hz),t-q.t,q.k]:[0,0,-1,1],i*4);}gl.uniform4fv(u.D,d);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var am=[.37+.12*z.lit,.37+.13*z.lit,.47+.13*z.lit],back=Math.exp(-Math.pow((z.mx-L.fx)/(z.R*1.1),2))*z.lit,rl=.42*z.lit+1.25*back*ss(L.hz,L.hz-z.R,z.my),rim=z.low.map(function(v,i){return v*.8+[.03,.04,.06][i]+z.tint[i]*rl;}),mul=function(a,x){return a.map(function(v){return v*x;});};
  var pads=tall?SMALL.t:SMALL.w,nb=tall?3:5,pad=function(i){var q=pads[i],w=q[2],h=w*s.pads.h/s.pads.w;sprite(z,s.pads,q[0]*S[0]+(20+90*q[1])*M.drift,L.hz+q[1]*(S[1]-L.hz)+h*.5+1.1*Math.sin(t*.6+i),w,h,mul(am,.70),mul(rim,.5),{rw:1.4});};
  for(i=0;i<nb;i++)pad(i);
  var cx=L.fx+(tall?22:60)*M.drift+4*Math.sin(t*.31)*M.drift,pl=M.plop===undefined?99:t-M.plop,bob=1.5*Math.sin(t*.55)+(pl<9?7*Math.exp(-pl*1.1)*Math.sin(pl*5.2):0),br=.5-.5*Math.cos(6.28319*t/7),who=M.who,ph=L.pw*s.pad.h/s.pad.w;M.bob=bob;
  sprite(z,s.pad,cx,L.by+ph*.44+bob,L.pw,ph,mul(am,.74),mul(rim,.42),{rw:5,sh:who==='gone'?0:who==='rest'?[cx+20*k,330*k,8]:who==='head'?[cx+20*k,125*k,0]:[cx,240*k,0]});
  var fa=mul(am,1.02-.34*back),fr=mul(rim,1.2),put=function(a,dx,dy,b){sprite(z,a,cx+dx*k,L.by+dy+bob,a.w*k*(1+.003*br),a.h*k*(1+b*br),fa,fr,{rw:6});};
  if(who==='sit'){put(s.sit,0,4,.012);if(M.open>.01){var w=s.sit.w*k*(1+.003*br),h=s.sit.h*k*(1+.012*br),fx=w/s.sit.w,fy=h/s.sit.h;sprite(z,s.eyes,cx-w/2+(s.eyes.dx+s.eyes.w/2)*fx,L.by+4+bob-h+(s.eyes.dy+s.eyes.h)*fy,s.eyes.w*fx,s.eyes.h*fy,fa,fr,{rw:0,al:M.open});}}
  else if(who==='head')put(s.head,s.head.w/2-s.head.foot-6,5,.006);else if(who==='rest')put(s.rest,8,15*k,.018);
  // mist: some of it always, more when somebody's changing places, and a breath now and then
  var sw=M.sw<0?0:ss(0,1.05,M.sw)*(1-ss(1.35,2.7,M.sw)),b1=[0,0,1,0],b2=[0,0,1,0],y0=L.by-L.k*940;
  if(M.puff>=0){v=t-M.puff;if(v>0&&v<7){var e=v/7;b1=[mix(cx+44*k,cx+370*k,Math.pow(e,.55)),L.by-mix(283,372,e)*k,(40+235*Math.pow(e,.7))*k,ss(0,.1,e)*Math.pow(1-e,1.2)*1.25];}v-=3.6;if(v>0&&v<7){e=v/7;b2=[mix(cx-(tall?430:700)*k,cx-60*k,e),L.by-mix(260,300,e)*k,(190-130*e)*k,ss(0,.3,e)*(1-ss(.8,1,e))*.85];}}
  u=use(G.fog,z,[0,Math.max(0,y0),S[0],S[1]-Math.max(0,y0)]);gl.uniform4fv(u.b1,b1);gl.uniform4fv(u.b2,b2);gl.uniform1f(u.ch,sw);gl.uniform1f(u.fx,cx);gl.uniform1f(u.k,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  for(i=nb;i<pads.length;i++)pad(i);
  var rk=tall?.72:.62,o={rw:-1,bend:.022*Math.sin(t*.5)};sprite(z,s.reedl,s.reedl.w*rk/2,S[1]+6,s.reedl.w*rk,s.reedl.h*rk,am,rim,o);o.bend=.022*Math.sin(t*.5+1.4);sprite(z,s.reedr,S[0]-s.reedr.w*rk/2,S[1]+6,s.reedr.w*rk,s.reedr.h*rk,am,rim,o);}

/* ---------- the words ---------- */
var LI=$('#line'),AN=$('#ans'),CU=$('#cue');
function rows(el,a,tag){el.textContent='';el.style.fontSize='';a.forEach(function(s,i){if(i)el.appendChild(document.createTextNode(' '));var e=document.createElement(tag);e.textContent=s;el.appendChild(e);});fit(el);}
function fit(el){el.style.fontSize='';var w=0,a=$('#words').clientWidth,cs=getComputedStyle($('#words'));a-=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);[].forEach.call(el.children,function(e){w=Math.max(w,e.scrollWidth,e.offsetWidth);});if(a>0&&w>a)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*a/w*.985)+'px';}
function show(el,on){el.classList.toggle('on',!!on);}
function cue(s){if(CU.dataset.s===s)return;CU.dataset.s=s;if(!s){show(CU,0);return;}CU.textContent=s;show(CU,1);}
function gild(p){var c=LI.children,n=0,i;for(i=0;i<c.length;i++)n+=c[i].textContent.length;var q=p*n;for(i=0;i<c.length;i++){var l=c[i].textContent.length;c[i].style.setProperty('--p',clamp(q/l,0,1).toFixed(3));q-=l;}}

/* ---------- how it goes ---------- */
var ENOUGH=.46;                                                                 // people who talk fast get the benefit of the doubt. a cough doesn't
function need(){return Math.max(1.25,SAY[M.i][0].join(' ').length/15);}
function turn(w){M.next=w;M.sw=0;}
function drop(x,y,k){M.drops.push({x:x,y:y,k:k||1,t:M.t});if(M.drops.length>9)M.drops.shift();}
function once(k){if(M.did[k])return false;M.did[k]=1;return true;}
function begin(mode){
  audio();M.mode=mode;$('#intro').hidden=$('#start').hidden=true;$('#words').hidden=$('#foot').hidden=$('#tools').hidden=false;$('#next').hidden=false;$('#end').hidden=true;$('#ear').hidden=mode!=='voice';stage.classList.add('playing');
  if(M.who!=='sit')turn('sit');M.i=-1;M.drift=0;M.back=M.up;M.up=0;M.see=M.back||0;loud(1,.6);line(0);if(mode==='hold')$('#hold').focus({preventScroll:true});else $('#next').focus({preventScroll:true});}
function line(i){
  M.i=i;M.ph='say';M.u=0;M.p=0;M.quiet=0;M.skip=false;M.did={};E.age=Math.min(E.age,.35);show(AN,0);rows(LI,SAY[i][0],'span');gild(0);show(LI,1);AN.textContent='';chord(CHS[i]);
  $('#hold').hidden=M.mode!=='hold';stage.classList.toggle('waiting',M.mode==='hold');if(M.mode==='hold'&&document.activeElement===document.body)$('#hold').focus({preventScroll:true});if(M.mode==='voice'){bed(.45,.5);if(!i)cue('say it. any way you like.');else cue('');}else{bed(.8,.5);cue('');}}
function said(){
  M.ph='ans';M.u=0;M.p=1;M.skip=false;gild(1);cue('');bed(1,.6);$('#hold').hidden=true;stage.classList.remove('waiting');if(A)A.sg.gain.setTargetAtTime(0,A.c.currentTime,.35);
  rows(AN,SAY[M.i][1],'i');var i=M.i,q=ladder(K[i]);strike(q,BOWL,.19,.05);strike(q*2,BELL,.030,.05);if(i===5){strike(130.81,BOWL,.13,.05);strike(392,BOWL,.05,1.2);}pluck(K[i]+5,.34,.95,-.2);pluck(K[i]+3,.26,1.37,.25);
  if(i===9)deaf();}
function answer(){                                                              // every line has one small thing that happens
  var i=M.i,u=M.u;if(u>.45)show(AN,1);
  if(i===0){if(u>1.6&&once('a'))horn(.13);}
  else if(i===1){if(u>.7&&once('a')){M.bk=M.t;drop(look().mx/S[0],.17,1.7);plip(760,.26,0,0);plip(1180,.09,.13,.1);apart(6);}}
  else if(i===2){if(u>.5&&once('a')){M.puff=M.t;hiss(420,1700,.050,0,5.5,.15,.6);hiss(360,1300,.034,3.6,6,-.8,.1);}}
  else if(i===3){var o=ss(1.1,1.35,u)*(1-ss(6.2,6.5,u));o*=1-Math.max(0,1-Math.abs(u-4.1)/.11);M.open=o;if(u>1.1&&once('a')){pluck(12,.24,0,.1);pluck(14,.22,.12,.15);}}
  else if(i===4){if(once('a'))turn('head');[[3.2,.30,.30,10],[3.8,.66,.55,8],[4.4,.20,.62,7],[5.3,.78,.28,12],[5.9,.42,.44,10],[6.5,.60,.72,5],[7.7,.26,.24,13],[8.3,.74,.50,10],[8.9,.50,.66,8]].forEach(function(n,j){if(u>n[0]&&once('n'+j))note(tall?n[1]:n[1]*.62+.02,n[2],n[3]);});}
  else if(i===5){if(once('a'))turn('sit');}
  else if(i===6){if(u>1.5&&once('a'))loud(0,.07);if(u>7&&once('b'))loud(1,.5);}
  else if(i===7){if(u>2.1&&once('a')){M.who='gone';M.plop=M.t;drop((L.fx+L.pw*.29)/S[0],.47,-2.4);drop((L.fx+L.pw*.29)/S[0],.47,1.6);hiss(500,3400,.30,0,.8,.5,.5,1);plip(190,.5,0,.5);[880,1240,1010,1420,930].forEach(function(f,j){plip(f,.13*Math.pow(.8,j),[.16,.31,.52,.83,1.5][j],.45);});}if(u>4.6&&once('b'))horn(.10);}
  else if(i===8){if(once('a'))turn('sit');}
  else if(i===9){if(u>.3&&once('a'))turn('rest');}
  if(u>SAY[i][2]){show(LI,0);show(AN,0);if(u>SAY[i][2]+.95){if(i<9)line(i+1);else bye();}}}
function bye(){M.ph='bye';M.u=0;M.did={};$('#next').hidden=true;rows(LI,['that’s all.'],'span');gild(0);AN.textContent='';show(LI,1);chord('C');strike(ladder(3),BOWL,.19,.1);pluck(10,.28,1.2,-.2);pluck(8,.24,1.7,.2);}
function end(){M.ph='end';M.u=0;rows(LI,['for Alan Watts'],'span');gild(0);rows(AN,['1915 to 1973. he lived','on an old ferryboat, and','he laughed a lot.'],'i');show(LI,1);strike(ladder(0),BOWL,.22,.1);strike(ladder(5),BOWL,.10,.1);[[10,1.4],[13,2.1],[15,2.8],[12,4.2],[10,5.2]].forEach(function(n){pluck(n[0],.26,n[1],.05*(n[0]-12));});horn(.07);}
function step(dt){
  M.u+=dt;var i=M.i,u=M.u;M.still=M.ph==='ans'&&i===6?ss(1.4,1.8,u)*(1-ss(6.9,7.4,u)):0;M.t+=dt*(1-M.still)*(calm?.4:1);
  if(M.sw>=0){var a=M.sw;M.sw+=dt;if(a<1.2&&M.sw>=1.2&&M.next)M.who=M.next;if(M.sw>2.8)M.sw=-1;}
  if(M.t>M.pass+9+((M.pass*7)%9))M.pass=M.t+4;
  listen(dt);var on=false;
  if(M.ph==='say'){
    on=M.held||(E.on&&u>.35);if(M.skip)M.p+=dt/.55;else if(on)M.p+=dt/need();M.quiet=on?0:M.quiet+dt;gild(Math.min(1,M.p));
    if(A&&M.held){A.sw.frequency.value=ladder(K[i]);A.s2.frequency.value=ladder(K[i])*1.5;A.sg.gain.setTargetAtTime(.034,A.c.currentTime,.5);}else if(A)A.sg.gain.setTargetAtTime(0,A.c.currentTime,.3);
    if(on)cue('');else if(M.mode==='voice'&&M.p<ENOUGH){if(M.quiet>13){cue('a whisper counts. or hold this:');if($('#hold').hidden){$('#hold').hidden=false;stage.classList.add('waiting');}}else if(M.p>.05&&M.quiet>2.6)cue('and the rest of it');else if(M.quiet>6.5)cue('take your time. it isn’t going anywhere.');}
    if(M.p>=1&&(M.skip||!on||M.held||M.p>1+1.4/need())||M.p>=ENOUGH&&M.quiet>.5&&!M.held)said();
  }else if(M.ph==='ans')answer();
  else if(M.ph==='bye'){if(u>1.6&&once('a')){rows(AN,['you can stop','saying things now.'],'i');show(AN,1);}if(u>6.6){show(LI,0);show(AN,0);}if(u>7.6)end();}
  else if(M.ph==='end'){if(u>1.3)show(AN,1);if(u>3.4&&$('#end').hidden){$('#end').hidden=false;$('#again').focus({preventScroll:true});}}
  if(M.i>=8&&M.ph!=='say'||M.i===9)M.drift+=(1-M.drift)*Math.min(1,dt*.07);
  var want=M.ph==='say'?(i+Math.min(1,M.p))/10:M.ph==='ans'?(i+1)/10:M.ph?1:0;M.up+=(want-M.up)*Math.min(1,dt*(want<M.up?.9:3.2));
  M.glow+=((on?(M.held?.7:clamp((E.db-E.floor-4)/22,.25,1)):0)-M.glow)*Math.min(1,dt*(on?7:2.2));}

/* ---------- hands ---------- */
function hold(on){if(on&&M.ph!=='say')on=false;M.held=on;$('#hold').classList.toggle('down',on);}
function note(x,y,n){drop(x,y,tall?1.15:1);pluck(n,.36*(1-.02*n),0,clamp(x*2-1,-.8,.8));}
function noears(s){deaf();if(M.ph&&M.ph!=='say'&&M.ph!=='ans')return;if(!M.ph)begin('hold');M.mode='hold';if(M.ph==='say'){$('#hold').hidden=false;stage.classList.add('waiting');bed(.8,.5);}cue(s);}
function out(){audio();ears().then(function(){begin('voice');}).catch(function(){noears('no microphone, so hold it up while you say it.');});}
$('#voice').addEventListener('click',out);$('#quiet').addEventListener('click',function(){begin('hold');});
$('#again').addEventListener('click',function(){if(M.mode==='voice')out();else begin('hold');});
$('#next').addEventListener('click',function(){if(M.ph==='say')M.skip=true;else if(M.ph==='ans')M.u=Math.max(M.u,SAY[M.i][2]);});
$('#ear').addEventListener('click',function(){noears('not listening. hold it up instead.');if(!$('#hold').hidden)$('#hold').focus({preventScroll:true});});
$('#mute').addEventListener('click',function(){if(!A)return;A.on=!A.on;loud(M.ph==='ans'&&M.i===6&&M.u>1.5&&M.u<7?0:1);this.setAttribute('aria-pressed',String(!A.on));this.textContent=A.on?'sound off':'sound on';});
var H=$('#hold');H.addEventListener('pointerdown',function(e){if(e.button)return;e.preventDefault();try{H.setPointerCapture(e.pointerId);}catch(x){}audio();H.focus({preventScroll:true});hold(true);});
['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){H.addEventListener(n,function(){hold(false);});});
H.addEventListener('contextmenu',function(e){e.preventDefault();});
H.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat){audio();hold(true);}}});H.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();hold(false);}});
cv.addEventListener('pointerdown',function(e){                                   // the water is an instrument. above it, you're holding up the moon
  if(e.button)return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height*S[1];
  if(y>L.hz+14){if(e.pointerType==='touch'&&!A)return;audio();ring(x,y);}else if(M.ph==='say'){audio();try{cv.setPointerCapture(e.pointerId);}catch(q){}M.finger=true;hold(true);}});
function ring(x,y){var d=(y-L.hz)/(S[1]-L.hz);note(x,d,Math.round(mix(17,4,Math.sqrt(clamp(d,0,1)))));}
cv.addEventListener('click',function(e){if(A)return;var r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*S[1];if(y>L.hz+14&&audio()){bed(.8,.3);ring((e.clientX-r.left)/r.width,y);}});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,function(){if(M.finger){M.finger=false;hold(false);}});});
cv.addEventListener('contextmenu',function(e){e.preventDefault();});
document.addEventListener('pray:visibility',function(){hold(false);if(E.st)E.st.getTracks().forEach(function(k){k.enabled=window.PrayQuiet.active;});if(A){if(!window.PrayQuiet.active)A.c.suspend();else A.c.resume();}prev=0;});
window.addEventListener('pagehide',deaf);window.addEventListener('resize',function(){if(M.ph){fit(LI);fit(AN);}});

/* ---------- go ---------- */
var prev=0,vis=true,slow=0;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(stage);
function pic(u,k,rep){return new Promise(function(ok,no){var i=new Image();i.onload=function(){G[k]=tex(i,rep);ok();};i.onerror=no;i.src=u;});}
function flat(){gl=null;stage.classList.add('flat');}
function tick(n){requestAnimationFrame(tick);if(!window.PrayQuiet.active)return;if(!prev){prev=n;return;}var dt=(n-prev)/1000;if(dt<.030)return;prev=n;slow=mix(slow,dt,.05);if(slow>.062&&Q>.5&&M.t>3){Q*=.8;slow=.03;L.w=0;}step(Math.min(.12,dt));if(vis)paint();}
window.__moon={M:M,E:E,L:L,step:step,paint:paint,look:look,begin:begin,line:line,said:said,audio:function(){return A;},S:function(){return S;}};
try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
if(gl){try{
  var qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  G.scene=prog(SCENE);G.spr=prog(SPR);G.fog=prog(MIST);cv.addEventListener('webglcontextlost',function(e){e.preventDefault();flat();});
  Promise.all([pic('./media/mist.webp','mist',true),pic('./media/moon.webp','moon'),pic('./media/boat.webp','boat'),pic('./media/pond.webp','pond')]).then(function(){requestAnimationFrame(tick);},function(){flat();requestAnimationFrame(tick);});
}catch(e){console.error(e);flat();requestAnimationFrame(tick);}}else{flat();requestAnimationFrame(tick);}
})();
