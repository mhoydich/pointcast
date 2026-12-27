/* 108 bells. Auld Lang Syne, one note for every bell, and something to put down with each of them.
   On New Year's Eve it starts by itself at 11:40 and the last bell lands at midnight, wherever you are. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s);},stage=$('#stage'),cv=$('#c'),calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function mix(a,b,t){return a+(b-a)*t;}
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function dice(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function pad2(n){return(n<10?'0':'')+n;}

/* ---------- what happens, and when ----------
   The long way is a bell and a note every eleven seconds: 107 of those is 19 minutes 37. The short way is the same 108 notes at the speed people sing them. */
var N=108,GAP=11,LATE=1.3,BEAT=.80;
var THINGS=[].map.call(document.querySelectorAll('#all li'),function(l){return l.innerHTML.split(/<br\s*\/?>/i).map(function(s){return s.trim();});});
var BRIEF=[1,2,7,8,12,13,37,47,51,70,71,73,90,104,107];                       // the ones you get if you only have two minutes
var DEG={q:3/4,w:5/6,1:1,2:9/8,3:5/4,5:3/2,6:5/3},HALF='61 51.5 3.5 31 11 21.5 1.5 21 31 11.5 w.5 w1 q1 13';
var ROUND=['q1 11.5 1.5 11 31 21.5 1.5 21 31 11.5 1.5 31 51 63',HALF,'61 51.5 31.5 11 21.5 1.5 21 61 51.5 31.5 51 63',HALF].join(' ').split(' ');
var TUNE=[];(function(){for(var r=0,b=-1;r<2;r++)ROUND.forEach(function(n){TUNE.push({b:b,f:432*DEG[n[0]],d:+n.slice(1)});b+=+n.slice(1);});})();
var BARS='IVIFIVMIIVIFIVMI';                                                    // I, V, F for four, and M for the bar that's half and half
var EV={bells:[],notes:[],chords:[],pops:[],last:0};
function build(mode){
  var i,r=dice(108),e={bells:[],notes:[],chords:[],pops:[]};
  if(mode==='short'){
    for(i=0;i<16;i++)e.bells.push({t:i*8*BEAT,n:BRIEF[i]||0});e.last=124*BEAT;e.bells.push({t:e.last,n:0,end:1});
    TUNE.forEach(function(q,k){e.notes.push({t:q.b*BEAT,k:k,f:q.f,d:q.d*BEAT});});e.chords=chords(0,BEAT,2);
  }else{for(i=0;i<N;i++){e.bells.push({t:i*GAP,n:i<N-1?i+1:0,end:i===N-1});e.notes.push({t:i*GAP+LATE,k:i,f:TUNE[i].f,d:0});}e.last=(N-1)*GAP;}
  e.tune=mode==='short'?0:e.last+18;                                           // when it's over you get to hear what it was
  if(e.tune){for(i=0;i<54;i++)e.notes.push({t:e.tune+(TUNE[i].b+1)*.74,k:-1,f:TUNE[i].f,d:TUNE[i].d*.74});e.chords=chords(e.tune+.74,.74,1);}
  var a=e.last+2.4,z=mode==='short'?34:62;for(i=0;a<e.last+z;i++){e.pops.push({t:a,x:r(),y:r(),R:r(),h:Math.floor(r()*5),s:Math.floor(r()*1e6)});a+=.35+r()*1.5+Math.pow(i/16,2)*.9;}
  return e;}
function chords(t0,b,times){var o=[],i;for(i=0;i<16*times;i++){var q=BARS[i%16];if(q==='M'){o.push({t:t0+i*4*b,c:'F'});o.push({t:t0+(i*4+2)*b,c:'V'});}else o.push({t:t0+i*4*b,c:q});}o.push({t:t0+16*times*4*b,c:''});return o;}

/* mode: '' before you sit down, then 'long', 'short' or 'live'. T is seconds since the first bell. */
var M={mode:'',ph:'',t:0,t0:0,T:-1,ib:0,in_:0,ip:0,who:'sit',next:'',sw:-1,open:0,oa:-99,lamp:1,lampOn:1,bk:-99,say:-99,sayN:0,fade:0,own:'',drops:[],up:[],bob:0,clock:1,num:1,touch:0};
var OFF=0;(function(){var q=/[?&]now=([^&]+)/.exec(location.search);if(q){var d=new Date(decodeURIComponent(q[1]));if(!isNaN(d))OFF=d-Date.now();}})();
function now(){return Date.now()+OFF;}
function secs(){return(now()-M.t0)/1000;}
function midnight(){                                                           // the one we're waiting for, if it's close
  var d=new Date(now()),y=d.getFullYear();if(d.getMonth()===11&&d.getDate()===31&&d.getHours()===23)return+new Date(y+1,0,1);if(d.getMonth()===0&&d.getDate()===1&&d.getHours()===0&&d.getMinutes()<2)return+new Date(y,0,1);return 0;}
function evening(){                                                            // earlier the same evening. one tap, and it waits for you
  var d=new Date(now());return d.getMonth()===11&&d.getDate()===31&&d.getHours()>=17&&d.getHours()<23?+new Date(d.getFullYear()+1,0,1):0;}
function season(){var d=new Date(now()),m=d.getMonth(),a=d.getDate();return(m===11&&a>20)||(m===0&&a<16);}

/* ---------- sound ---------- */
var A=null,WAVE=null,SCH=[],AT_={b:0,n:0,c:0,p:0};
var CH={I:[108,162,216,270,324],F:[144,180,216,288,360],V:[162,243,324,405,486]};
function bellwave(r){                                                           // a big bronze one, a long way off. it's in A, or near enough: 108 of them a second
  var n=Math.floor(r*21),y=new Float32Array(n),rnd=dice(7),i,j;
  [[1,1,34,.62],[2.01,.52,20,.86],[2.26,.15,9,.4],[3,.36,12.5,.74],[2.71,.08,3,0],[4.012,.24,8,1.1],[5.012,.105,5,1.2],[6.02,.085,3.6,0],[6.69,.06,2.6,0],[8.2,.045,1.9,0],[9.6,.03,1.3,0],[11.7,.02,.9,0],[14.1,.013,.6,0]].forEach(function(p){
    (p[3]?[[-.5,.64],[.5,.36]]:[[0,1]]).forEach(function(s){var w=6.283185307*(108*p[0]+s[0]*p[3])/r,d=Math.exp(-6.908/(p[2]*r)),c=Math.cos(w)*d,q=Math.sin(w)*d,a=0,b=p[1]*s[1]*.30,L=Math.min(n,Math.floor(p[2]*1.35*r)),at=r*(p[0]<1.5?.030:.007);
      for(var i=0;i<L;i++){var x=a*c+b*q;b=b*c-a*q;a=x;y[i]+=i<at?a*i/at:a;}});});
  var l1=0,l2=0,k=1-Math.exp(-6.2832*520/r);for(i=0;i<r*.3;i++){l1+=((rnd()*2-1)-l1)*k;l2+=(l1-l2)*k;y[i]+=l2*Math.exp(-i/r/.042)*1.15*Math.min(1,i/60)+.10*Math.sin(6.2832*292*i/r)*Math.exp(-i/r/.03);}
  for(j=0,i=n-r*2;i<n;i++,j++)y[i]*=1-j/(r*2);return y;}
function pan(c,x){if(c.createStereoPanner){var p=c.createStereoPanner();p.pan.value=x;return p;}return c.createGain();}
function audio(given){
  if(A&&!given){if(A.c.state!=='running'&&!document.hidden)A.c.resume();return A;}
  var C=window.AudioContext||window.webkitAudioContext;if(!given&&!C)return null;var c=given||new C(),o={c:c,on:true,pl:{},ch:{}},i,k;
  try{if(!given&&navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
  o.out=c.createGain();o.out.gain.value=0;var hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=46;var lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.005;lim.release.value=.25;
  o.out.connect(hp);hp.connect(lim);lim.connect(c.destination);o.lim=lim;o.out.gain.setTargetAtTime(1,c.currentTime,given?.05:.8);
  o.dry=c.createGain();o.dry.connect(o.out);o.send=c.createGain();o.send.gain.value=.5;
  var n=Math.floor(c.sampleRate*4.8),ir=c.createBuffer(2,n,c.sampleRate),rnd=dice(31);for(k=0;k<2;k++){var d=ir.getChannelData(k),lp=0;for(i=0;i<n;i++){lp+=((rnd()*2-1)-lp)*mix(.40,.10,i/n);d[i]=lp*Math.exp(-i/n*5.4)*Math.min(1,i/1500);}}
  var rv=c.createConvolver();rv.buffer=ir;var rl=c.createBiquadFilter();rl.type='highpass';rl.frequency.value=150;o.send.connect(rv);rv.connect(rl);rl.connect(o.out);
  o.wh=c.createBuffer(1,c.sampleRate*3,c.sampleRate);var w=o.wh.getChannelData(0);for(i=0;i<w.length;i++)w[i]=rnd()*2-1;
  if(!WAVE)WAVE=bellwave(44100);o.bell=c.createBuffer(1,WAVE.length,44100);o.bell.getChannelData(0).set(WAVE);
  o.far=c.createBiquadFilter();o.far.type='lowpass';o.far.frequency.value=2300;o.far.Q.value=.4;var pl=pan(c,-.2);o.far.connect(pl);pl.connect(o.dry);pl.connect(o.send);
  [[420,.7,.011],[1500,.5,.0032]].forEach(function(q){var b=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();b.buffer=o.wh;b.loop=true;f.type='bandpass';f.frequency.value=q[0];f.Q.value=q[1];g.gain.value=q[2];l.frequency.value=.07;lg.gain.value=q[2]*.35;l.connect(lg);lg.connect(g.gain);b.connect(f);f.connect(g);g.connect(o.out);b.start();l.start();});
  Object.keys(CH).forEach(function(q){var g=c.createGain();g.gain.value=0;g.connect(o.out);g.connect(o.send);o.ch[q]=g;CH[q].forEach(function(f,m){if(q==='V'&&m===3)return;[-1,1].forEach(function(z){var s=c.createOscillator(),y=c.createGain(),p=pan(c,z*.6),l=c.createOscillator(),lg=c.createGain(),v=[.5,.6,.36,.26,.15][m]*.040;s.frequency.value=f*(1+z*.0008*(1+.3*m));y.gain.value=v;l.frequency.value=.09+.017*m;lg.gain.value=v*.26;l.connect(lg);lg.connect(y.gain);s.connect(y);y.connect(p);p.connect(g);s.start();l.start();});});});
  if(!given){A=o;c.onstatechange=function(){var y=c.state==='running';if(y)rewind(CUT);CUT=!y;if(M.mode)tell();};}return o;}
function group(o,t,far){var g=o.c.createGain();if(far)g.connect(o.far);else{g.connect(o.dry);g.connect(o.send);}if(o===A)SCH.push([t,g]);return g;}
function toll(o,t,v){var g=group(o,t,true),s=o.c.createBufferSource();g.gain.value=v;s.buffer=o.bell;s.connect(g);s.start(t);}
function string(o,f){                                                           // a plucked string is a bit of noise going round and round, losing its edges
  var q=Math.round(f*10);if(o.pl[q])return o.pl[q];var c=o.c,r=c.sampleRate,D=r/f-.5,N=Math.floor(D),w=D-N,L=Math.floor(r*4),b=c.createBuffer(1,L,r),y=b.getChannelData(0),g=Math.pow(10,-3/(f*3.6)),lp=0,px=0,i,m=0,rnd=dice(q);
  for(i=0;i<=N;i++){lp+=((rnd()*2-1)-lp)*.30;y[i]=lp;m+=lp;}m/=N+1;for(i=0;i<=N;i++)y[i]=(y[i]-m)*1.7;for(;i<L;i++){var x=(1-w)*y[i-N]+w*(i>N?y[i-N-1]:0);y[i]=g*(.5*x+.5*px);px=x;}for(i=0;i<3000;i++)y[L-1-i]*=i/3000;
  return o.pl[q]=b;}
function chime(o,t,f,v,slow,x){                                                 // one leaf, one note
  var c=o.c,g=group(o,t),p=pan(c,x||0),s=c.createBufferSource(),e=c.createGain();p.connect(g);s.buffer=string(o,f);e.gain.value=v*(slow?.52:1);s.connect(e);e.connect(p);s.start(t);
  [[1,.40,slow?5.2:2.4],[2.005,.075,slow?3:1.3],[3.01,.018,1]].forEach(function(q){var a=c.createOscillator(),h=c.createGain();a.frequency.value=f*q[0];h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v*q[1]*(slow?1.15:.7),t+(slow?.03:.012));h.gain.setTargetAtTime(0,t+(slow?.03:.012),q[2]/2.6);a.connect(h);h.connect(p);a.start(t);a.stop(t+q[2]*3);});}
function thump(o,t,v,x){var c=o.c,g=group(o,t),p=pan(c,x),s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain(),a=c.createOscillator(),h=c.createGain();p.connect(g);s.buffer=o.wh;s.loop=true;f.type='lowpass';f.frequency.value=230;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*2.4,t+.012);e.gain.setTargetAtTime(0,t+.012,.12);s.connect(f);f.connect(e);e.connect(p);s.start(t,(x+1)*.9);s.stop(t+1);a.frequency.setValueAtTime(88,t);a.frequency.exponentialRampToValueAtTime(48,t+.25);h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+.012);h.gain.setTargetAtTime(0,t+.012,.13);a.connect(h);h.connect(p);a.start(t);a.stop(t+1);}
function plip(f,v,x){if(!A)return;var t=A.c.currentTime+.01;chime(A,t,f,v,false,x);}
function lay(o,T,to,base,q){                                                    // put everything between now and then on the tape. base: what the clock says at T=0
  var e;while((e=EV.bells[q.b])&&e.t<to){if(e.t>T-.15)toll(o,Math.max(0,base+e.t),e.end?.62:M.mode==='short'?.40:.56);q.b++;}
  while((e=EV.notes[q.n])&&e.t<to){if(e.t>T-.05)chime(o,Math.max(0,base+e.t),e.f,M.mode==='short'?.42:e.k<0?.34:.30,!e.d,e.k<0?0:.42*Math.sin(e.k*2.4));q.n++;}
  while((e=EV.chords[q.c])&&e.t<to){if(e.t>T-.05)Object.keys(o.ch).forEach(function(k){o.ch[k].gain.setTargetAtTime(k===e.c?1:0,Math.max(0,base+e.t),e.c?.16:1.4);});q.c++;}
  while((e=EV.pops[q.p])&&e.t<to){var y=e.t+1.1+e.y*1.6;if(y>T)thump(o,Math.max(0,base+y),(.024+.036*e.R)*(1-.4*e.y),e.x*1.6-.8);q.p++;}}
function feed(){                                                                 // if the phone put the sound to sleep for a bit, the tape's running late: cut it and lay it again
  if(!A||!M.mode||A.c.state!=='running')return;var T=secs(),m=A.c.currentTime-T;if(A.m!==undefined&&Math.abs(m-A.m)>.12){rewind();return;}A.m=m;lay(A,T,T+(M.mode==='short'?4:70),A.c.currentTime-T,AT_);var c=A.c.currentTime;if(SCH.length>60)SCH=SCH.filter(function(s){return s[0]>c-24;});}
function rewind(all){if(A){var c=A.c.currentTime;SCH.forEach(function(s){if(all===true||s[0]>c+.03)s[1].disconnect();});SCH=all===true?[]:SCH.filter(function(s){return s[0]<=c+.03;});Object.keys(A.ch).forEach(function(k){A.ch[k].gain.cancelScheduledValues(c);A.ch[k].gain.setTargetAtTime(0,c,.4);});}if(A)A.m=undefined;AT_={b:0,n:0,c:0,p:0};feed();}
var CUT=false,SIL=0;                                                                // a phone call can take the sound away. say so, and don't let a bell from before the call finish underneath this one
function heard(){return !!A&&A.on&&A.c.state==='running';}
function tell(){var b=$('#mute'),y=heard();b.setAttribute('aria-pressed',String(!y));b.textContent=y?'sound off':'sound on';}
function loud(x,s){if(A)A.out.gain.setTargetAtTime(A.on?x:0,A.c.currentTime,s||.2);}

/* ---------- the pond ---------- */
var gl=null,G={},S=[1080,1920],Q=1,tall=true,L={};
var AT={W:1024,H:1800,u:3,pad:{x:0,y:0,w:1000,h:208},rest:{x:0,y:214,w:839,h:274},sit:{x:0,y:494,w:600,h:447},head:{x:612,y:494,w:331,h:617,foot:222},reedl:{x:0,y:1117,w:240,h:544},reedr:{x:250,y:1117,w:240,h:680},eyes:{x:506,y:1118,w:273,h:178,dx:146,dy:27},pads:{x:505,y:1306,w:280,h:58}};
var LF={W:576,H:620,u:4,lamp:{x:3,y:387,w:150,h:230}},TM={w:900,h:420,by:372,bell:[.251,.80]};
var SMALL={t:[[.10,.118,140],[.70,.086,92],[.93,.150,130],[.03,.62,240],[.96,.76,290],[.27,.95,240]],w:[[.078,.135,120],[.33,.10,84],[.45,.20,136],[.565,.142,92],[.93,.165,128],[.036,.52,210],[.27,.66,290],[.965,.62,250],[.44,.90,280]]};
// RA in hours, declination, magnitude, how warm. what's in the south at midnight on December 31
var SKY=[6.752,-16.72,-1.46,.1,6.399,-52.7,-.74,.3,5.919,7.41,.5,1,5.242,-8.2,.13,0,5.418,6.35,1.64,0,5.795,-9.67,2.07,0,5.679,-1.94,1.77,0,5.604,-1.2,1.69,0,5.533,-.3,2.23,0,5.59,-5.91,2.77,0,5.588,-5.39,3.7,.2,5.585,9.93,3.4,0,5.408,-2.4,3.36,0,5.294,-6.84,3.6,0,4.83,6.96,3.19,.4,4.853,5.6,3.69,0,4.904,2.44,3.72,0,5.645,-2.6,3.77,0,6.378,-17.96,1.98,0,6.977,-28.97,1.5,0,7.14,-26.39,1.83,.4,7.402,-29.3,2.45,0,6.338,-30.06,3.02,0,7.063,-15.63,4.1,0,7.05,-23.83,3.02,0,6.902,-24.18,3.87,.9,6.611,-19.26,3.95,.7,6.83,-32.5,3.5,.5,6.935,-17.05,4.1,.7,7.655,5.22,.34,.3,7.453,8.29,2.9,0,5.545,-17.82,2.58,.3,5.471,-20.76,2.84,.5,5.215,-16.2,3.3,0,5.091,-22.37,3.19,.8,5.783,-14.82,3.55,0,5.94,-14.17,3.7,.3,5.741,-22.45,3.6,.3,5.855,-20.88,3.8,.6,5.661,-34.07,2.65,0,5.849,-35.77,3.1,.7,8.06,-40,2.25,0,7.286,-37.1,2.7,.9,8.126,-24.3,2.8,.3,7.822,-24.86,3.34,.6,7.487,-43.3,3.25,.8,6.629,-43.2,3.17,0,6.832,-50.6,2.93,.6,4.599,16.51,.86,.9,5.438,28.61,1.65,0,6.629,16.4,1.93,.1,6.755,12.9,3.36,.3,7.301,16.54,3.6,.1,9.46,-8.66,1.98,.8,8.925,5.95,3.1,.6,8.78,6.42,3.38,.4,8.432,60,9,0,5.131,-5.09,2.8,.2,4.476,-29.8,3.6,.5,3.967,-13.5,2.95,.9,4.605,-3.35,3.93,0,6.247,-6.27,3.98,.7,6.48,-7.03,3.8,0,7.687,-9.55,3.93,.6,8.143,-2.98,4.34,0,8.66,-35.3,3.97,.5,8.727,-33.2,3.68,0,8.158,-47.3,1.78,0,8.745,-54.7,1.96,0,9.133,-43.4,2.21,.8,8.375,-59.5,1.86,.7,9.285,-59.3,2.25,.2,7.946,-52.98,3.47,0,4.567,-55,3.27,0];
var VS='attribute vec2 p;uniform vec4 q;uniform vec2 S;varying vec2 v,X;void main(){v=p;X=q.xy+p*q.zw;gl_Position=vec4(X.x/S.x*2.-1.,1.-X.y/S.y*2.,0.,1.);}';
var VL='attribute vec2 p,b;attribute vec2 k;uniform vec2 S;varying vec2 v,X;varying vec2 K;void main(){v=b;K=k;X=p;gl_Position=vec4(X.x/S.x*2.-1.,1.-X.y/S.y*2.,0.,1.);}';
var VP='attribute vec2 p,b;attribute vec3 k;uniform vec2 S;uniform float px;varying vec4 C;void main(){C=vec4(k,b.y);gl_PointSize=max(2.2,b.x/px);gl_Position=vec4(p.x/S.x*2.-1.,1.-p.y/S.y*2.,0.,1.);}';
var LIB='precision highp float;varying vec2 v,X;uniform sampler2D N;uniform vec2 S;uniform float t,hz,by,dim;uniform vec3 top,low;uniform vec4 lamp;'+
 'float n(vec2 c){return texture2D(N,c/1024.).r;}float ha(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}'+
 'float vg(){vec2 q=X/S*2.-1.;float a=q.x*q.x*.55+q.y*q.y*.45;return 1.-.36*a*a;}'+
 'vec3 tone(vec3 z){z=max(z,0.)*1.78;z=z*(1.+z*.028)/(1.+z*.62);return pow(clamp(z,0.,1.),vec3(1./2.2));}'+
 'const vec3 WM=vec3(1.,.56,.21);float near(float r){vec2 d=X-lamp.xy;return lamp.w/(1.+dot(d,d)/(r*r));}'+
 'vec3 fogc(){return low*1.05+top*.25+.004+WM*.030*near(300.);}';
var SCENE=LIB+'uniform sampler2D BO;uniform vec4 bo;uniform float bk,ring,win,still;uniform vec2 rc;uniform vec3 st;uniform vec4 D[9];'+
 'float r1(float x){x=x*1.15+300.;return 64.+26.*sin(x*.0047+1.3)+17.*sin(x*.0113+.4)+8.*sin(x*.027+2.);}float r2(float x){return 25.+12.*sin(x*.0068+4.1)+7.*sin(x*.0181+1.)+4.*sin(x*.043);}'+
 'vec3 sky(vec2 P){float h=hz-P.y,g=clamp(1.-h/(hz*.98),0.,1.);vec3 c=mix(top,low,g*g*(1.4-.4*g));'+
 'float cl=n(vec2(P.x*.42+t*1.6,P.y*1.5+60.))*.6+n(vec2(P.x*.9-t*1.1+300.,P.y*3.1))*.4;c*=.80+.42*cl*(.35+.65*g);'+
 'float mw=(P.x-S.x*.5)*.55+(P.y-hz*.4)*.83;c+=exp(-mw*mw/52000.)*vec3(.0042,.0050,.0098)*(.35+1.5*cl*cl)*(1.-g*.6);'+
 'vec2 d=(P-st.xy);float r=dot(d,d);c+=st.z*(exp(-r/420.)*.055+exp(-r/9000.)*.012)*vec3(.72,.86,1.);'+
 'float a=r1(P.x),b=r2(P.x);c=mix(c,low*.60+top*.20,clamp((a-h)/2.4+.5,0.,1.));c=mix(c,low*.34+top*.24,clamp((b-h)/2.4+.5,0.,1.));'+
 'vec2 e=(P-bo.xy)/bo.zw;if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec3 q=texture2D(BO,e).rgb;c=mix(c,mix(low*.07+top*.10,low*.36+vec3(.004,.006,.011),q.g),smoothstep(.3,.7,q.r)*.97);c+=smoothstep(.2,.8,q.b)*win*.95*vec3(1.,.56,.20);}'+
 'vec2 wq=(P-(bo.xy+bo.zw*vec2(.60,.86)))/bo.z*650.,wb=(P-(bo.xy+bo.zw*vec2(.251,.84)))/bo.z*650.;c+=(exp(-dot(wq,wq)/3600.)*.040+exp(-dot(wq,wq)/26000.)*.016+exp(-dot(wb,wb)/2600.)*.05*win)*win*vec3(1.,.58,.24);return c;}'+
 'void main(){vec3 c;if(X.y<hz)c=sky(X);else{float d=(X.y-hz)/(S.y-hz),z=.16+d,q=(X.x-S.x*.5)/z;'+
 'float n1=n(vec2(q*.30+t*9.,143./z+t*21.)),n2=n(vec2(q*.62-t*13.+500.,279./z-t*17.+100.)),sl=(n1-.5)+(n2-.5)*.7;'+
 'vec2 rv=vec2(X.x-rc.x,(X.y-rc.y)*3.2);float rr=length(rv)+.001,rg=bk*exp(-pow((rr-ring)/(90.+.05*ring),2.))*sin((rr-ring)*.034);'+
 'float n3=n(vec2(q*.34+t*11.+220.,1500./z+t*46.))-.5,am=(4.+62.*d)*(1.-.45*still);vec2 P=vec2(X.x+am*(sl*.8+n3*.9)+rg*30.*rv.x/rr,hz-(X.y-hz)*1.18-1.-am*(sl*1.2+n3*1.5)-rg*34.);P.y=min(P.y,hz-1.);'+
 'c=sky(P)*(.50+.34*(1.-d))*(1.+.35*sl+.5*rg)+(top*.55+low*.13)*(.55+.5*d)*(1.+.5*sl)+max(rg,0.)*low*.55;'+
 // the star, down here. it's in bits until the water's clear
 'float my=st.y;vec2 u=X-vec2(st.x,rc.x*0.+S.y*dim);float w0=(1.-still);u+=vec2(sl*.8+n3*.9,sl*.7+n3*.8)*mix(120.,16.,still);float cr=exp(-dot(u*vec2(1.,.75),u*vec2(1.,.75))/mix(1500.,19.,still*still)),ha0=exp(-dot(u,u)/1500.),sk=exp(-u.x*u.x/mix(900.,60.,still)-u.y*u.y/14000.);'+
 'c+=st.z*vec3(.80,.90,1.)*(cr*mix(.010,1.5,pow(still,2.5))+ha0*.050*still+sk*mix(.006,.050,still)*clamp(.8+7.*sl,0.,2.4));'+
 // the lamp on the water
 'float ly=max(X.y-by-lamp.z*.42,0.),lw=(X.x-lamp.x)/(lamp.z*(.32+.42*d));float s1=n(vec2(q*.9+t*16.,8600.*log(.35+d)+t*62.));c+=lamp.w*WM*(exp(-lw*lw)*clamp((.55*s1+.45*n2-.36)*3.2,0.,1.)*exp(-ly/210.)*step(by,X.y)*.20+near(230.)*.050*(1.+.8*sl));'+
 'c=mix(c,fogc(),.5*exp(-pow((X.y-hz-1.)/4.,2.)));'+
 'for(int i=0;i<9;i++){float a=D[i].z,k=abs(D[i].w);if(a<0.||a>3.2)continue;vec2 o=X-D[i].xy;float e=length(vec2(o.x,o.y*3.2)),f=exp(-a*4.2),w=exp(-a*1.75),en=1.-smoothstep(1.9,2.5,a);'+
 'float L=exp(-pow(e/(8.*k),2.))*.9*f,dk=0.;for(int j=0;j<2;j++){float b=a-.24*float(j);if(b>0.){float R=(5.+112.*pow(b,.72))*k,y=w*(1.-.45*float(j));L+=exp(-pow((e-R)/(2.6*k+2.*a),2.))*.30*y;dk+=exp(-pow((e-R-6.5*k)/(4.*k+2.*a),2.))*.42*y;}}'+
 'c=c*(1.-min(dk,.6)*en)+L*(low*4.6+WM*.9*near(260.))*en;}}'+
 'c+=lamp.w*WM*(exp(-dot(X-lamp.xy,X-lamp.xy)/(lamp.z*lamp.z*1.9))*.070+exp(-dot(X-lamp.xy,X-lamp.xy)/(lamp.z*lamp.z*11.))*.026);'+
 'float w=n(vec2(X.x*.21+t*2.2+700.,X.y*.60)),fo=.62*n(vec2(X.x*.33+t*7.+60.*w,X.y*1.05+40.*w))+.38*n(vec2(X.x*.80-t*4.+300.,X.y*2.3+50.*w));'+
 'float y=X.y-hz;c=mix(c,fogc()*1.10,smoothstep(-230.,-14.,y)*(1.-smoothstep(-6.,26.,y))*smoothstep(.25,.85,fo)*.34);'+
 'c=tone(c*vg());gl_FragColor=vec4(c+(ha(gl_FragCoord.xy+fract(t)*61.)-.5)*.013,1.);}';
var SPR=LIB+'uniform sampler2D T;uniform vec4 at;uniform vec2 ts;uniform vec3 am,em,sh;uniform float rw,bend,sd;'+
 'float al8(vec2 u){vec2 e=1./ts;return texture2D(T,clamp(u,at.xy+e,at.xy+at.zw-e)).a;}'+
 'void main(){vec2 u=at.xy+vec2(clamp(v.x+bend*(1.-v.y)*(1.-v.y),0.,1.),v.y)*at.zw;vec4 c=texture2D(T,u);if(c.a<.004)discard;vec3 k=pow(c.rgb,vec3(2.2));'+
 'float L=near(330.)*(1.-sd*smoothstep(-.05,1.05,v.x));'+
 'if(rw>0.){vec2 e=rw/ts;float b=(al8(u+e*vec2(1.,0.))+al8(u-e*vec2(1.,0.))+al8(u+e*vec2(.7,.7))+al8(u-e*vec2(.7,.7))+al8(u+e*vec2(.7,-.7))+al8(u-e*vec2(.7,-.7))+al8(u-e*vec2(0.,1.))+al8(u+e*vec2(0.,1.)))/8.;'+
 'float g=pow(clamp(1.04-b*1.22,0.,1.),1.2);k=k*(am+em+WM*1.55*L)+g*(low*1.0+WM*.55*L)*(1.-clamp((v.y-.82)/.16,0.,1.));}'+
 'else if(rw<0.)k=mix(top*.30+low*.05,low*.16+WM*.05*near(420.)+.002,c.r);else k*=am+em+WM*1.55*L;'+
 'if(sh.y>0.)k*=1.-.60*exp(-pow(abs(X.x-sh.x)/sh.y,4.)-pow((X.y-by-sh.z)/15.,2.));gl_FragColor=vec4(tone(k*vg()),c.a);}';
var LEAF=LIB+'uniform sampler2D T;uniform vec3 am;varying vec2 K;void main(){vec4 c=texture2D(T,v);if(c.a*K.x<.004)discard;vec3 k=pow(c.rgb,vec3(2.2));if(K.y<0.)k=top*.4;else k*=am*1.25+WM*1.7*near(380.)+K.y*vec3(1.30,1.02,.62);gl_FragColor=vec4(tone(k*vg()),c.a*K.x);}';
var DOT='precision highp float;varying vec4 C;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(C.rgb*C.a*(1.5*exp(-r*30.)+.26*exp(-r*6.)*(1.-r)),1.);}';
var MIST=LIB+'uniform float ch,fx,k;'+
 'void main(){vec3 f=fogc(),C=f*.92;float w=n(vec2(X.x*.21+t*2.2+90.,X.y*.60)),fo=.62*n(vec2(X.x*.36+t*8.+60.*w,X.y*1.1+40.*w))+.38*n(vec2(X.x*.80-t*5.+300.,X.y*2.3+50.*w));'+
 'float A=smoothstep(hz-30.,by+30.,X.y)*(1.-smoothstep(by+40.,by+240.,X.y))*smoothstep(.30,.95,fo)*.22;'+
 'if(ch>.003){float nn=.62*n(vec2(X.x*.42+t*26.,X.y*.95+t*4.))+.38*n(vec2(X.x*.95-t*15.+300.,X.y*2.1+90.)),bl=exp(-pow(abs(X.x-fx)/(600.*k),2.6)-pow(abs(X.y-(by-235.*k))/(400.*k),2.6)),a=clamp(bl*ch*1.42+(nn-.52)*(4.2*bl*(1.-bl)+1.3*bl*(1.-ch))*ch,0.,1.);a=a*a*(3.-2.*a);C=mix(C,(f*1.25+WM*.05*near(420.))*(.60+.90*nn),a/(a+A*(1.-a)+.0001));A=a+A*(1.-a);}'+
 'gl_FragColor=vec4(tone(C*vg()),A);}';
function prog(vs,fs){var p=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);});['p','b','k'].forEach(function(a,i){gl.bindAttribLocation(p,i,a);});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a);}return{p:p,u:u};}
function tex(im,rep){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(w){gl.texParameteri(gl.TEXTURE_2D,w,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x;}
function size(){
  var w=stage.clientWidth,h=stage.clientHeight,d;if(!w||!h)return;d=Math.min(window.devicePixelRatio||1,1.75);d=Math.min(d,Math.sqrt((w<900?1.25e6:1.9e6)/(w*h)))*Q;
  var cw=Math.max(2,Math.round(w*d)),ch=Math.max(2,Math.round(h*d));if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;L.w=0;}
  if(L.w===w&&L.h===h)return;L.w=w;L.h=h;tall=w<h;
  var U=tall?Math.min(Math.max(w/1080,h/1920),h/1640):Math.max(w/1920,h/1080);S=[w/U,h/U];
  if(tall){L.k=1;L.hz=S[1]*.565;L.by=S[1]*.722;L.fx=S[0]*.5+26;L.pw=Math.min(1010,S[0]*1.04);L.temple=[-S[0]*.02,540];L.sx=L.fx-6;L.sy=S[1]*.352;L.deg=14.5;L.ref=(L.by+185)/S[1];L.far=16;L.big=126;}
  else{L.k=.79;L.hz=S[1]*.60;L.by=S[1]*.795;L.fx=S[0]*.728;L.pw=880;L.temple=[S[0]*.055,640];L.sx=L.fx-6;L.sy=S[1]*.225;L.deg=12.4;L.ref=(L.by+146)/S[1];L.far=17;L.big=112;}
  L.lx=L.fx-(tall?396:402)*L.k;L.ly=L.by-(tall?88:86)*L.k;strew();}
function hills(x){var a=x*1.15+300;return Math.max(64+26*Math.sin(a*.0047+1.3)+17*Math.sin(a*.0113+.4)+8*Math.sin(a*.027+2),25+12*Math.sin(x*.0068+4.1)+7*Math.sin(x*.0181+1)+4*Math.sin(x*.043));}

function roofs(x){var w=L.temple[1],u=(x-L.temple[0])/w,h=w*TM.h/TM.w;return u<0||u>1?0:h*(u>.13&&u<.371?.58:u>.434&&u<.80?.50:.34);}

/* ---------- 108 leaves ---------- */
var LV=[];
function strew(){                                                               // near the star's reflection goes last, so you can watch it come together
  var r=dice(1231),H=S[1]-L.hz,o=[],i,j,rx=L.sx,ry=L.ref*S[1];
  for(i=0;i<N-1;i++){var best=null,bs=-1e9;for(j=0;j<26;j++){var d=.035+.985*Math.pow(r(),.92),x=S[0]*(-.01+1.02*r()),y=L.hz+d*H,s=mix(L.far,L.big,d)*(.82+.36*r()),q=1e9;
      if(i<3){x=L.fx+[-150,262,372][i]*L.k*(L.pw/1000/L.k)*(tall?1:.92);y=L.by+[74,66,12][i]*L.k;d=(y-L.hz)/H;s=(tall?92:76);}
      else{var ex=(x-L.fx)/(L.pw*.5+s*.3),ey=(y-L.by-10)/(L.pw*.104+s*.16);if(ex*ex+ey*ey<1||(Math.abs(x-L.fx)<250*L.k&&y<L.by&&y>L.by-450*L.k))q=-1e6+j;
        o.forEach(function(p){q=Math.min(q,Math.hypot(x-p.x,(y-p.y)*2.7)/(s+p.s));});}
      if(q>bs){bs=q;best={x:x,y:y,d:d,s:s,th:r()*6.283,c:Math.floor(r()*6),f:r(),pad:i<3};}if(i<3)break;}
    best.key=Math.hypot(best.x-rx,(best.y-ry)*1.5)/900+r()*.95+(best.pad?.1:0);o.push(best);}
  o.sort(function(a,b){return b.key-a.key;});o.push({hat:1,x:0,y:0,s:tall?122:104,th:0,c:2,f:.4,d:.5});LV=o;}
function lie(){                                                                 // lying down he needs the whole pad, and the lamp's already on it
  var k=L.k,l=L.lx+M.cx-L.fx+78*k,q=Math.min(1,(S[0]-6-l)/(839*k)),w=839*k*q;return[Math.max(l+w/2,M.cx+54*k),q];}
function perch(){                                                               // the last one's on him, whichever way up he is
  var k=L.k,b=M.bob,x=M.cx;if(M.who==='head')return[x-196*k,L.by-598*k+b,.5,.55];if(M.who==='rest'){var z=lie();return[z[0]+104*k*z[1],L.by-(211*z[1]-15)*k+b,.42,-.12];}return[x+6*k,L.by-429*k+b,.44,.12];}
function quad(o,x,y,s,th,fy,ro,c,al,gw){
  var a=Math.cos(th)*s,b=Math.sin(th)*s,p=Math.cos(ro),q=Math.sin(ro),u0=(c%3)/3,v0=Math.floor(c/3)*192/620,W=[],i;
  for(i=0;i<4;i++){var U=(i&1)-.5,V=(i>>1)-.55,X=a*U-b*V,Y=(b*U+a*V)*fy;W.push(x+X*p-Y*q,y+X*q+Y*p,u0+((i&1)?.3333:0)+(i&1?-.001:.001),v0+((i>>1)?.3097:0)+(i>>1?-.001:.001),al,gw);}
  [0,1,2,2,1,3].forEach(function(j){for(i=0;i<6;i++)o.push(W[j*6+i]);});}
function leaves(which){                                                         // 'far', 'pad', 'near', 'up'
  var o=[],t=M.t,v=t-M.bk,R=ringR(v),i;
  for(i=0;i<N;i++){var l=LV[i],e=M.up[i]===undefined?-1:t-M.up[i],F=.30+.12*l.d,x=l.x,y=l.y,s=l.s,al=1,g=0,fy=F,ro=0,th=l.th;if(!l)continue;
    if(e>LIFE)continue;
    var flying=e>0;if(which==='up'?!(flying||l.hat):flying||l.hat)continue;
    if(!flying&&!l.hat){if(which!==(l.pad?'pad':l.y<L.by-2?'far':'near'))continue;}
    if(l.hat){var P=perch();x=P[0];y=P[1];fy=P[2];ro=P[3];th=2.75;if(M.sw>.55&&M.sw<1.9)al=1-ss(.55,.95,M.sw)*(1-ss(1.45,1.9,M.sw));}
    else if(!l.pad){var w=Math.hypot(x-L.rc[0],(y-L.rc[1])*3.2)-R;y+=(1.1*Math.sin(t*.7+l.f*20)-(v<9?9*Math.exp(-w*w/11000)*Math.sin(w*.03+1.2)*Math.exp(-v*.25):0))*(.35+.9*l.d);x+=2.2*Math.sin(t*.23+l.f*31)*(.4+l.d);th+=.05*Math.sin(t*.31+l.f*17);}
    else y+=M.bob;
    if(flying){                                                                 // up it comes, over his head, and away
      var z=calm?0:ss(0,2.1*SP,e),far=Math.pow(clamp(e/LIFE,0,1),1.15),tx=tall?S[0]*(.5+.34*Math.sin(l.f*40)):S[0]*(.08+.40*l.f),ty=S[1]*(tall?.07:.05)+60*l.f,sw=Math.sin(e/SP*1.05+l.f*9);
      x=mix(x,tx,far)+z*(tall?62:80)*sw*(1-far*.3);y=mix(y,ty,ss(0,1,far)*.55+far*.45);s=mix(s,(tall?104:92)*(1-.25*far),ss(0,3.4*SP,e));
      fy=mix(fy,.42+.58*Math.abs(Math.cos(e/SP*.95+l.f*7)),z);ro=mix(ro,.55*Math.cos(e/SP*1.05+l.f*9),z);th+=z*.35*e/SP;g=ss(.1,1.3*SP,e)*(1-.55*ss(LIFE*.6,LIFE,e))*.85;al*=1-ss(LIFE*.70,LIFE*.98,e);if(calm){x=l.hat?P[0]:l.x;y=l.hat?P[1]:l.y;}}
    if(!flying&&!l.hat)quad(o,x+s*.03,y+s*.055,s*1.02,th,fy,ro,l.c,.42,-1);else if(flying&&!l.hat&&e<1.6)quad(o,l.x,l.y+l.s*.06,l.s*(1+e*.2),l.th,F,0,l.c,.34*(1-e/1.6),-1);
    quad(o,x,y,s,th,fy,ro,l.c,al,g);}
  if(!o.length)return;gl.bindBuffer(gl.ARRAY_BUFFER,G.lb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW);attr([2,2,2],24);gl.drawArrays(gl.TRIANGLES,0,o.length/6);attr();}
function attr(a,st){var i,p=0;if(!a){gl.bindBuffer(gl.ARRAY_BUFFER,G.qb);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);return;}for(i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,a[i],gl.FLOAT,false,st,p);p+=a[i]*4;}}
var LIFE=9,SP=1;function ringR(v){return v<0?-999:40+560*Math.pow(Math.max(0,v-.12),1.02);}

/* ---------- stars, and what everyone else is doing ---------- */
var DUST=[];(function(){var r=dice(5);for(var i=0;i<460;i++)DUST.push(6.75+(r()-.5)*13,-18+(r()-.5)*110,4.4+r()*1.5,r());})();
var FIRE=[[1,.64,.22],[1,.36,.28],[.36,.80,1],[1,.84,.52],[.70,.48,1]];
function stars(){
  var o=[],T=M.mode?(M.mode==='short'?mix(-1200,0,clamp(M.T/EV.last,0,1)):M.mode?M.T-EV.last:0):-1180,ls=6.812+T/3600*1.0027,f=33.9*.0174533,a0=39.35*.0174533,sf=Math.sin(f),cf=Math.cos(f),sa=Math.sin(a0),ca=Math.cos(a0),sc=L.deg*57.2958/2;
  function at(ra,de){var h=(ls-ra)*.2617994,d=de*.0174533,cd=Math.cos(d),sd=Math.sin(d),e=-cd*Math.sin(h),n=sd*cf-cd*sf*Math.cos(h),u=sf*sd+cf*cd*Math.cos(h),z=-n*ca+u*sa,k=2/(1+z);return u>-.2&&z>-.3?[-k*e,k*(n*sa+u*ca)]:null;}
  var z0=at(SKY[0],SKY[1]),br=(1+.42*(1-M.lamp))*(calm?1:1);L.up=z0?1:0;L.st=z0?[L.sx+z0[0]*sc,L.sy-z0[1]*sc]:[-9e3,-9e3]; // at five in the afternoon it isn't up yet, and by breakfast it's gone

  function put(ra,de,m,c,i){var p=at(ra,de);if(!p)return;var x=L.sx+p[0]*sc,y=L.sy-p[1]*sc;if(x<-9||x>S[0]+9||y<-9||y>L.hz)return;var h=L.hz-y,hi=hills(x);if(h<hi+4||h<roofs(x))return;
    var fade=clamp((h-hi)/170,0,1),b=Math.pow(10,-.4*(m-1.2)*.62),tw=calm?1:1-.22*(1-.5*clamp(h/500,0,1))*Math.pow(.5+.5*Math.sin(M.t*(1.7+(i%7)*.43)+i*2.1),3);if(m<-1)b=2.3;
    o.push(x,y,m<-1?58:m<1?30:m<2.6?22:m<4.3?15:9,Math.min(m<-1?2.4:1.15,b*.95)*fade*br*tw,mix(.78,1,c),mix(.89,.80,c),mix(1,.62,c));}
  var i;for(i=0;i<SKY.length;i+=4)put(SKY[i],SKY[i+1],SKY[i+2],SKY[i+3],i);for(i=0;i<DUST.length;i+=4)put(DUST[i],DUST[i+1],DUST[i+2]-(i%8?1.7:.9)*(1-M.lamp),DUST[i+3],i+1);
  EV.pops.forEach(function(q){var e=M.T-q.t;if(!M.mode||e<0||e>2.7)return;var X=S[0]*(tall?(q.x<.25?.02+q.x*.44:.66+(q.x-.25)*.42):(q.x<.6?.34+q.x*.42:.86+(q.x-.6)*.33)),Y=L.hz-Math.max(hills(X),roofs(X))-40-(tall?120:92)*q.y,R=26+46*q.R,c=FIRE[q.h],r=dice(q.s+1),n=20+Math.floor(q.R*16),j;
    o.push(X,Y,R*5.2,.34*Math.pow(Math.max(0,1-e/1.5),2),c[0],c[1],c[2]);o.push(X,L.hz+(L.hz-Y)*.62,R*5.2,.13*Math.pow(Math.max(0,1-e/1.5),2),c[0],c[1],c[2]);
    for(j=0;j<n;j++){var z=r()*2-1,g=r()*6.283,w=Math.sqrt(1-z*z),go=R*(1-Math.exp(-2.7*e))*(.82+.3*r()),x=X+go*w*Math.cos(g),y=Y+go*z+7*e*e,b=Math.pow(Math.max(0,1-e/(1.7+r())),1.6)*(.72+.5*Math.sin(e*31+j*3)*ss(.7,1.6,e));if(b<=.01)continue;o.push(x,y,tall?19:16,b*1.5,mix(c[0],1,Math.exp(-e*8)),mix(c[1],1,Math.exp(-e*8)),mix(c[2],1,Math.exp(-e*8)));if(j%2===0)o.push(x+3*Math.sin(e*3+j),L.hz+(L.hz-y)*.62+4*Math.sin(j*7+e*2),26,b*.42,c[0],c[1],c[2]);}});
  gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(G.dot.p);gl.uniform2f(G.dot.u.S,S[0],S[1]);gl.uniform1f(G.dot.u.px,S[0]/cv.width);gl.bindBuffer(gl.ARRAY_BUFFER,G.lb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW);attr([2,2,3],28);gl.drawArrays(gl.POINTS,0,o.length/7);attr();
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}

/* ---------- drawing it ---------- */
var TOP=[.0040,.0078,.0270],LOW=[.0255,.0410,.0900];
function mul(a,x){return a.map(function(v){return v*x;});}
function use(P,rect){gl.useProgram(P.p);var u=P.u,f=calm?1:.93+.04*Math.sin(M.t*2.3)+.03*Math.sin(M.t*5.7+1);if(rect)gl.uniform4fv(u.q,rect);gl.uniform2f(u.S,S[0],S[1]);gl.uniform1i(u.N,0);gl.uniform1f(u.t,M.t);gl.uniform1f(u.hz,L.hz);gl.uniform1f(u.by,L.by+M.bob);gl.uniform1f(u.dim,L.ref);gl.uniform3fv(u.top,TOP);gl.uniform3fv(u.low,LOW);gl.uniform4f(u.lamp,L.lx+M.cx-L.fx,L.ly+M.bob,150*L.k,M.lamp*f);return u;}
function bind(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);}
function sprite(H,a,x,y,w,h,am,o){                                               // x: middle, y: where it stands
  o=o||{};var u=use(G.spr,[x-w/2,y-h,w,h]);gl.uniform1i(u.T,H.u);gl.uniform4f(u.at,a.x/H.W,a.y/H.H,a.w/H.W,a.h/H.H);gl.uniform2f(u.ts,H.W,H.H);gl.uniform3fv(u.am,am);gl.uniform3fv(u.em,o.em||[0,0,0]);gl.uniform1f(u.rw,o.rw===undefined?6:o.rw);gl.uniform1f(u.bend,o.bend||0);gl.uniform1f(u.sd,o.sd||0);gl.uniform3fv(u.sh,o.sh||[0,0,0]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function pile(am,w){var u=use(G.leaf);gl.uniform1i(u.T,4);gl.uniform3fv(u.am,am);leaves(w);}
function paint(){
  if(!gl||!G.ready)return;size();var k=L.k,t=M.t,full=[0,0,S[0],S[1]],u,i,gone=0;gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);bind(0,G.mist);bind(2,G.temple);bind(3,G.pond);bind(4,G.leaves);
  for(i=0;i<N;i++)if(M.up[i]!==undefined)gone+=ss(0,3,t-M.up[i]);gone/=N;
  var bob=1.5*Math.sin(t*.55),br=.5-.5*Math.cos(6.28319*t/8);M.bob=bob;M.cx=L.fx+4*Math.sin(t*.31);
  var tw=L.temple[1],th=tw*TM.h/TM.w,tx=L.temple[0],ty=L.hz+5-th*TM.by/TM.h,v=t-M.bk;L.rc=[tx+tw*TM.bell[0],L.hz+2];
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.BLEND);
  if(!L.st)L.st=[L.sx,L.sy];
  u=use(G.scene,full);gl.uniform1i(u.BO,2);gl.uniform4f(u.bo,tx,ty,tw,th);gl.uniform1f(u.bk,v<9?ss(0,.4,v)*Math.exp(-v*.34):0);gl.uniform1f(u.ring,ringR(v));gl.uniform2f(u.rc,L.rc[0],L.rc[1]);gl.uniform1f(u.still,Math.pow(gone,1.7));gl.uniform3f(u.st,L.st[0],L.st[1],L.up===0?0:1+.42*(1-M.lamp));
  gl.uniform1f(u.win,(calm?.62:.60+.03*Math.sin(t*1.7)+.02*Math.sin(t*4.1))+.62*(v<0?0:ss(0,.10,v)*Math.exp(-v*.75)));
  var d=new Float32Array(36);for(i=0;i<9;i++){var q=M.drops[i];d.set(q?[q.x,q.y,t-q.t,q.k]:[0,0,-1,1],i*4);}gl.uniform4fv(u.D,d);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.BLEND);stars();
  var dk=1-M.lamp,am=[.225+.010*dk,.268+.022*dk,.420+.050*dk],P=AT,pads=tall?SMALL.t:SMALL.w,nb=tall?3:5;
  function lily(i){var q=pads[i],w=q[2],h=w*P.pads.h/P.pads.w;sprite(P,P.pads,q[0]*S[0],L.hz+q[1]*(S[1]-L.hz)+h*.5+1.1*Math.sin(t*.6+i),w,h,mul(am,.80),{rw:1.4});}
  for(i=0;i<nb;i++)lily(i);
  pile(am,'far');
  var cx=M.cx,who=M.who,ph=L.pw*P.pad.h/P.pad.w;
  sprite(P,P.pad,cx,L.by+ph*.44+bob,L.pw,ph,mul(am,.84),{rw:5,sh:who==='rest'?[lie()[0]+12*k,330*k*lie()[1],8]:who==='head'?[cx+20*k,125*k,0]:[cx,240*k,0]});
  pile(am,'pad');
  var lw=132*k,lh=lw*LF.lamp.h/LF.lamp.w;sprite(LF,LF.lamp,L.lx+cx-L.fx,L.by+20*k+bob,lw,lh,mul(am,.9),{rw:0,em:[1.28*M.lamp,.80*M.lamp,.36*M.lamp]});
  function put(a,dx,dy,b,sd){sprite(P,a,cx+dx*k,L.by+dy+bob,a.w*k*(1+.003*br),a.h*k*(1+b*br),am,{rw:6,sd:sd});}
  if(who==='sit'){put(P.sit,0,4,.012,.86);if(M.open>.01){var w=P.sit.w*k*(1+.003*br),h=P.sit.h*k*(1+.012*br),fx=w/P.sit.w,fy=h/P.sit.h;if(M.open>.5)sprite(P,P.eyes,cx-w/2+(P.eyes.dx+P.eyes.w/2)*fx,L.by+4+bob-h+(P.eyes.dy+P.eyes.h)*fy,P.eyes.w*fx,P.eyes.h*fy,am,{rw:0,sd:.55});}}
  else if(who==='head')put(P.head,P.head.w/2-P.head.foot-6,5,.006,.6);else{var z=lie();sprite(P,P.rest,z[0],L.by+15*k+bob,P.rest.w*k*z[1]*(1+.003*br),P.rest.h*k*z[1]*(1+.018*br),am,{rw:6,sd:.8});}
  var sw=M.sw<0?0:ss(0,1.05,M.sw)*(1-ss(1.35,2.7,M.sw)),y0=Math.max(0,L.by-k*940);
  u=use(G.fog,[0,y0,S[0],S[1]-y0]);gl.uniform1f(u.ch,sw);gl.uniform1f(u.fx,cx);gl.uniform1f(u.k,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  for(i=nb;i<pads.length;i++)lily(i);
  pile(am,'near');
  var rk=tall?.72:.62,o={rw:-1,bend:.022*Math.sin(t*.5)};sprite(P,P.reedl,P.reedl.w*rk/2,S[1]+6,P.reedl.w*rk,P.reedl.h*rk,am,o);o.bend=.022*Math.sin(t*.5+1.4);sprite(P,P.reedr,S[0]-P.reedr.w*rk/2,S[1]+6,P.reedr.w*rk,P.reedr.h*rk,am,o);
  pile(am,'up');}

/* ---------- the words ---------- */
var LI=$('#line'),AN=$('#ans'),LE=$('#lead');
function rows(el,a,tag){el.textContent='';el.style.fontSize='';a.forEach(function(s,i){if(i)el.appendChild(document.createTextNode(' '));var e=document.createElement(tag);e.textContent=s;el.appendChild(e);});fit(el);}
function fit(el){el.style.fontSize='';var w=0,a=$('#words').clientWidth,cs=getComputedStyle($('#words'));a-=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);[].forEach.call(el.children,function(e){w=Math.max(w,e.scrollWidth,e.offsetWidth);});if(a>0&&w>a)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*a/w*.985)+'px';}
function show(el,on){el.classList.toggle('on',!!on);}

/* ---------- how it goes ---------- */
var LAST={};
function act(n,quick){                                                          // the page puts a few things of its own down as it goes
  if(n===66||n===69&&M.mode!=='short')M.clock=0;if(n===69)M.num=0;if(n===104)M.lampOn=0;
  if(n===67)pose('head',quick);if(n===70)pose('rest',quick);if(n===73)pose('sit',quick);if(n===54)M.oa=quick?-99:M.t+1.4;
  if(quick&&n===104)M.lamp=0;}
function pose(w,quick){if(quick){M.who=w;M.sw=-1;M.next='';}else if(M.who!==w||M.next){M.next=w;M.sw=0;}}
function sit(mode,t0,quiet){                                                    // begin, or join in
  if(!quiet)audio();M.mode=mode;EV=build(mode);LIFE=mode==='short'?5.6:9;SP=LIFE/9;M.t0=t0;M.T=secs();M.ib=M.in_=0;M.up=[];M.clock=M.num=M.lamp=M.lampOn=1;M.who='sit';M.next='';M.sw=-1;M.say=M.bk=M.oa=-99;M.sayN=0;M.ph='sit';M.heard=0;M.drops=[];M.own='';
  catchup();$('#intro').hidden=$('#start').hidden=$('#end').hidden=true;$('#words').hidden=$('#foot').hidden=$('#tools').hidden=$('#count').hidden=false;$('#next').hidden=mode!=='long';$('#yours').hidden=mode==='short';$('#own').hidden=true;$('#yours').setAttribute('aria-expanded','false');
  stage.classList.add('playing');show(LI,0);show(AN,0);show(LE,0);LI.textContent=AN.textContent='';M.touch=M.sat=M.t;rewind();loud(1,.5);awake(true);count(true);SIL=0;if(!A)tell();$(mode==='long'?'#next':'#mute').focus({preventScroll:true});}
function catchup(){                                                             // whatever's already happened has already happened
  var b;while((b=EV.bells[M.ib])&&b.t<M.T-1){if(b.n)act(b.n,true);M.ib++;}while((b=EV.notes[M.in_])&&b.t<M.T-1){if(b.k>=0)M.up[b.k]=-999;M.in_++;}
  M.say=-99;show(LI,0);if(M.T>EV.last+1){M.ph='over';M.did={};}}
function stop(){M.mode='';M.ph='';M.T=-1;M.up=[];M.lampOn=1;pose('sit');M.sw=M.who==='sit'&&!M.next?-1:M.sw;M.drops=[];rewind();awake(false);if(A){var c=A.c.currentTime;SCH.forEach(function(s){s[1].gain.setTargetAtTime(0,c,.5);});}
  $('#intro').hidden=$('#start').hidden=false;$('#words').hidden=$('#foot').hidden=$('#tools').hidden=true;stage.classList.remove('playing','quiet');door();$('#long').focus({preventScroll:true});}
function onBell(e){M.bk=M.t;if(!e.n&&!e.end)return;if(e.n)act(e.n);if(e.end){M.ph='over';M.did={};M.o=0;show(LI,0);show(LE,0);return;}M.sayN=e.n;M.say=M.t;M.shown=0;}
function onNote(e){if(e.k<0)return;M.up[e.k]=M.t;var l=LV[e.k];if(l&&!l.pad&&!l.hat)drop(l.x,l.y,.35+.6*l.d);if(l&&l.hat)M.oa=M.t+.5;}
function drop(x,y,k){M.drops.push({x:x,y:y,k:k,t:M.t});if(M.drops.length>9)M.drops.shift();}
function once(k){if(M.did[k])return false;M.did[k]=1;return true;}
function count(force){
  var i=Math.max(0,M.ib),a='',b='';if(M.mode==='short')a='';else if(M.T<0){a='';b=M.mode==='live'?'it starts at 11:40':'';}else{a=Math.min(N,i)+' of 108';var s=EV.last-M.T,m=Math.ceil(s/60);b=s<=0?'':(m>1?m+' minutes':s>60?'2 minutes':'a minute')+(M.mode==='live'?' to midnight':' to go');}
  if(M.mode==='live'&&M.T<0){var w=Math.ceil(-M.T/60);b=w>75?(NOLOCK?'starts at 11:40. turn off auto-lock.':'starts at 11:40. leave it open.'):w>1?'it starts in '+w+' minutes. '+(NOLOCK?'turn off auto-lock.':'you’re early.'):'any second now.';}
  else if(M.mode==='live'&&NOLOCK&&M.t-M.sat<25)b='turn off auto-lock for tonight.';
  if(SIL>1&&M.ph==='sit')b='tap for the sound.';
  if(M.ph==='over')a=b='';if(LAST.a!==a||force){LAST.a=a;if(a||force)$('#nth').textContent=a;}if(LAST.b!==b||force){LAST.b=b;if(b||force)$('#left').textContent=b;}
  $('#nth').classList.toggle('off',!a||!M.num);$('#left').classList.toggle('off',!b||!M.clock&&SIL<2);}
function over(u){
  var s=M.mode==='short';
  if(u>(s?2.4:5.2)&&u<20&&once('a')){rows(LI,['there.'],'span');show(LI,1);AN.textContent='';}
  if(u>(s?5.2:10)&&u<30&&once('b')){rows(AN,[season()?'happy new year.':'that’s all of them.'],'i');show(AN,1);}
  if(!s){if(u>16.6&&u<60&&once('c')){show(LI,0);show(AN,0);}if(u>19&&u<60&&once('d')){rows(AN,['that was the tune,','by the way.'],'i');LI.textContent='';show(AN,1);}}
  if(u>(s?10:30)&&once('e')){$('#count').hidden=true;$('#own').hidden=true;$('#next').hidden=$('#yours').hidden=true;$('#again').textContent=M.mode!=='live'&&tonight()?'wait for midnight':'again';$('#end').hidden=false;$('#tune').hidden=s;awake(false);}}
function step(dt){
  M.t+=dt*(calm?.4:1);var was=M.T;
  if(M.mode){M.T=secs();if(M.T-was>4)catchup();var e;
    while((e=EV.bells[M.ib])&&e.t<=M.T){M.ib++;onBell(e);}while((e=EV.notes[M.in_])&&e.t<=M.T){M.in_++;onNote(e);}
    if(M.ph==='sit'){var u=M.t-M.say,s=M.mode==='short',nx=EV.bells[M.ib],left=nx?nx.t-M.T:99;
      if(u>=0&&u<60&&!M.shown&&u>(s?.15:.9)*(calm?.4:1)&&left>1){M.shown=1;M.heard++;rows(LI,M.own&&!s?[M.own]:THINGS[M.sayN-1],'span');M.own='';show(LI,1);show(LE,M.heard<4);}
      if(M.shown===1&&left<(s?.95:2)&&(nx.n||nx.end)){M.shown=2;show(LI,0);show(LE,0);}}
    else over(M.T-EV.last);count();}
  if(M.sw>=0){var a=M.sw;M.sw+=dt;if(a<1.2&&M.sw>=1.2&&M.next){M.who=M.next;M.next='';}if(M.sw>2.8)M.sw=-1;}
  M.lamp+=(M.lampOn-M.lamp)*Math.min(1,dt*(M.lampOn?.8:1.1));if(!M.lampOn&&M.lamp<.004)M.lamp=0;
  var o=M.t-M.oa;M.open=o>0&&o<3.6&&!(o>1.7&&o<1.83)?1:0;
  stage.classList.toggle('quiet',!!M.mode&&M.ph==='sit'&&M.t-M.touch>7&&$('#own').hidden);}
var lock=null,ASKED=0,NOLOCK=!navigator.wakeLock;function awake(on){try{if(!on){if(lock)lock.release();lock=null;}else if(navigator.wakeLock&&!lock&&!ASKED){ASKED=1;
  navigator.wakeLock.request('screen').then(function(l){ASKED=0;NOLOCK=false;if(M.mode)lock=l;else l.release();l.onrelease=function(){lock=null;};},function(){ASKED=0;NOLOCK=true;});}}catch(e){ASKED=0;NOLOCK=true;}}

/* ---------- the door ----------
   On the night it knows what time it is. The rest of the year you can start when you like. */
var doorT=0,SAYS=['#h','#sub','#long','#short','#small'].map(function(q){return[$(q),$(q).innerHTML];});
function tonight(){var m=midnight()||evening();return m&&now()<m?m:0;}            // when it is, if it's still to come
function door(){
  var m=midnight(),e=m?0:evening();if(M.mode)return;
  if(e){$('#h').textContent='it’s tonight';$('#sub').textContent='the first bell is at 11:40, and the last one lands at midnight. tap once now, leave this open, and they’ll start by themselves.';
    $('#long').textContent='wait for midnight';$('#short').hidden=false;$('#small').textContent=NOLOCK?'Plug your phone in, and turn off auto-lock for tonight. It keeps time by your clock.':'Plug your phone in. It keeps time by your clock, and keeps the screen on while it waits.';}
  else if(m){var T=(now()-m)/1000+(N-1)*GAP,s=Math.ceil(-T/60),n=Math.floor(T/GAP)+1,z=now()>=m;$('#h').textContent=T<0?'you’re early':z?'happy new year':'come in';
    $('#sub').textContent=T<0?(s>1?'the bells start in '+s+' minutes, and the last one lands at midnight.':'the bells are about to start. the last one lands at midnight.'):z?'that was the last bell. you can have some of your own, though.':n+(n===1?' bell':' bells')+' so far, '+(N-n)+' to go. the last one lands at midnight.';
    $('#long').textContent=z?'twenty minutes':'sit down';$('#short').hidden=!z;$('#small').textContent=z?'The whole list is further down.':'It keeps time by your clock. Sitting down turns the sound on.';}
  else if(doorT){SAYS.forEach(function(q){q[0].innerHTML=q[1];q[0].hidden=false;});}
  doorT=m||e;}
function wait(m){sit('live',m-(N-1)*GAP*1000);}
$('#long').addEventListener('click',function(){var m=tonight();if(m)wait(m);else sit('long',now()+5000);});
$('#short').addEventListener('click',function(){sit('short',now()+2600);});
$('#again').addEventListener('click',function(){var m=M.mode==='live'?0:tonight();if(m)wait(m);else sit(M.mode==='short'?'short':'long',now()+3000);});
$('#tune').addEventListener('click',function(){sit('short',now()+2600);});
$('#stop').addEventListener('click',stop);
$('#next').addEventListener('click',function(){if(M.mode!=='long'||M.ph!=='sit')return;audio();var e=EV.bells[M.ib];if(!e)return;M.t0-=(e.t-M.T)*1000;M.T=e.t;for(var q;(q=EV.notes[M.in_])&&q.t<e.t;M.in_++)onNote(q);rewind();});
$('#mute').addEventListener('click',function(){if(!A){if(!audio())return;A.on=false;rewind();}
  if(A.c.state!=='running'){A.c.resume();if(A.on)return;}A.on=!A.on;loud(1);tell();});
$('#yours').addEventListener('click',function(){var o=$('#own');o.hidden=!o.hidden;$('#count').hidden=!o.hidden;this.setAttribute('aria-expanded',String(!o.hidden));if(!o.hidden)$('#mine').focus({preventScroll:true});});
$('#own').addEventListener('submit',function(e){e.preventDefault();var s=$('#mine').value.trim().slice(0,44);$('#mine').value='';this.hidden=true;$('#count').hidden=false;$('#yours').setAttribute('aria-expanded','false');if(s)M.own=s;$('#yours').focus({preventScroll:true});M.touch=M.t;});
['pointermove','pointerdown','keydown'].forEach(function(n){stage.addEventListener(n,function(){M.touch=M.t;});});
var PENT=[1,9/8,5/4,3/2,5/3];
function ring(e){                                                               // the water plays, too. close to you is low, and far away is high
  var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height*S[1];if(y<L.hz+14)return;var d=(y-L.hz)/(S[1]-L.hz),i=Math.round(mix(14,2,Math.sqrt(clamp(d,0,1))));drop(x*S[0],y,.5+.6*d);plip(108*Math.pow(2,Math.floor(i/5))*PENT[i%5],.26*(1-.022*i),clamp(x*2-1,-.8,.8));}
cv.addEventListener('pointerdown',function(e){if(e.button||e.pointerType==='touch'&&!A)return;audio();ring(e);});
cv.addEventListener('click',function(e){if(!A&&audio()){loud(1,.1);ring(e);}});
cv.addEventListener('contextmenu',function(e){e.preventDefault();});
['pointerup','keydown'].forEach(function(n){document.addEventListener(n,function(e){if(A&&A.c.state!=='running'&&!(e.target.closest&&e.target.closest('#mute')))A.c.resume();},true);}); // after a phone call it needs a touch
document.addEventListener('visibilitychange',function(){prev=0;if(document.hidden)return;if(A&&A.c.state!=='running')A.c.resume();if(M.mode&&M.ph==='sit'){lock=null;awake(true);}});
window.addEventListener('resize',function(){if(M.ph){fit(LI);fit(AN);}});

/* ---------- go ---------- */
var prev=0,vis=true,slow=0,TRY=0;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(stage);
function pic(u,k,rep){return new Promise(function(ok,no){var i=new Image();i.onload=function(){G[k]=tex(i,rep);ok();};i.onerror=no;i.src=u;});}
function flat(){gl=null;stage.classList.add('flat');}
function tick(n){requestAnimationFrame(tick);if(document.hidden)return;if(!prev){prev=n;return;}var dt=(n-prev)/1000;if(dt<(M.t-M.touch>10&&(M.mode==='live'&&M.T<-90||M.ph==='over'&&M.T-EV.last>120)?.24:.030))return;prev=n;slow=mix(slow,Math.min(dt,M.T<-90?.03:9),.05);if(slow>.062&&Q>.5&&M.t>3){Q*=.8;slow=.03;L.w=0;}step(Math.min(.12,dt));if(vis)paint();}
setInterval(function(){feed();if(!M.mode){door();return;}if(document.hidden||M.ph!=='sit')return;
  if(A&&A.on&&A.c.state!=='running'){if(++SIL===2)tell();}else{if(SIL>1)tell();SIL=0;}if(!lock&&!(++TRY%20))awake(true);},1000);door();
setTimeout(function(){if(!WAVE)WAVE=bellwave(44100);},900);
window.__bells={M:M,L:L,step:step,paint:paint,sit:sit,build:build,lay:lay,audio:audio,rewind:rewind,TUNE:TUNE,THINGS:THINGS,ev:function(){return EV;},set:function(e){EV=e;},A:function(){return A;},S:function(){return S;},off:function(x){OFF=x;},life:function(a){LIFE=a;SP=a/9;}};
try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
if(gl){try{
  G.qb=gl.createBuffer();G.lb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);attr();
  G.scene=prog(VS,SCENE);G.spr=prog(VS,SPR);G.fog=prog(VS,MIST);G.leaf=prog(VL,LEAF);G.dot=prog(VP,DOT);cv.addEventListener('webglcontextlost',function(e){e.preventDefault();flat();});
  Promise.all([pic('../moon/media/mist.webp','mist',true),pic('./media/temple.webp','temple'),pic('./media/leaves.webp','leaves'),pic('../moon/media/pond.webp','pond')]).then(function(){G.ready=1;stage.classList.add('lit');},flat);
}catch(e){console.error(e);flat();}}else flat();
requestAnimationFrame(tick);                                                    // the bells don't wait for the pictures
})();
