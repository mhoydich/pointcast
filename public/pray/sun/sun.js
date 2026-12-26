/* 108 good mornings. A sun salutation is twelve moves, one breath each, and he does every one of them with you while the sun comes up.
   Everything is counted in moves: T is seconds, p is how many moves have gone by since you pressed the button. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s);},stage=$('#stage'),cv=$('#c'),calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function mix(a,b,t){return a+(b-a)*t;}
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function dice(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function two(n){return(n<10?'0':'')+n;}

/* ---------- a hundred and eight of them ----------
   Nine at a time: a name of the sun, seven or eight other things, and somebody on the pond who's just got up. */
var LEAD=4,REST=12,CLIP=3.25;
var LINES=[].map.call(document.querySelectorAll('#all li'),function(l){return{t:l.innerHTML.split(/<br\s*\/?>/i).map(function(s){return s.replace(/&amp;/g,'&').trim();}),sun:l.getAttribute('data-sun')||''};});
var NAMES=[];LINES.forEach(function(l,i){if(l.sun)NAMES.push(i);});
var CUE=['stand. hands at your heart','in. reach up','out. fold, knees soft','in. {a} foot back, reach up','out. step back to a plank','a bit more out. knees, chest, chin','in. cobra, elbows bent','out. hips up and back','in. {a} foot forward, reach up','out. fold again','in. all the way up','out. hands to your heart'];
var UP=['the sparrow’s up.','the snail’s up. he’s been up all night.','two fish.','the heron’s up. same pose as yesterday.','the turtle’s up. that’s a cobra, technically.','there it is.','ducks.','a dragonfly.','the cat’s up. sort of.','swallows.','the rabbit’s down from the moon.','a butterfly.'];
var ALSO=['','he’s been up all night.','','same pose as yesterday.','that’s a cobra, technically.','there it is.','','','sort of up.','','down from the moon.',''];
function when(i){return i===11?.983:(i+.911)/12;}                                // how far through somebody turns up
function line(n,r){return n===1?53:n===12?NAMES[r]:n===27?(r===26?107:r*4):r;}
function rests(n){return n===108?3:0;}
function start(n,r){return LEAD+12*r+REST*Math.min(rests(n),Math.floor(r/27));}
function total(n){return LEAD+12*n+REST*rests(n);}
function where(p,n){
  if(p<LEAD)return{ph:'lead',b:p,r:0};var e=total(n);if(p>=e)return{ph:'over',b:p-e,r:n};
  var q=p-LEAD,i=0;if(rests(n)){i=Math.min(3,Math.floor(q/336));q-=i*336;if(q>=324&&i<3)return{ph:'rest',b:q-324,r:i*27+27};}
  return{ph:'go',r:i*27+Math.floor(q/12),b:q%12};}
function far(p,n){var w=where(p,n);return w.ph==='lead'?0:w.ph==='over'?1:(w.r+(w.ph==='go'?w.b/12:0))/n;}

/* M: n how many, p0/t0 where the count was and when, beat how long one move takes */
var M={n:0,ph:'',t:0,p:-1,p0:0,t0:0,beat:CLIP,wait:0,day:0,up:[],who:'act',seq:'door',s0:0,h0:-99,tea:0,land:0,drops:[],r:-1,k:-1,cue:3,say:'',touch:0,cut:0,bob:0,hold:-1};
var OFF=0;(function(){var q=/[?&]now=([^&]+)/.exec(location.search);if(q){var d=new Date(decodeURIComponent(q[1]));if(!isNaN(d))OFF=d-Date.now();}})();
function now(){return Date.now()+OFF;}
function pos(){return M.wait?M.p0:M.p0+(now()-M.t0)/1000/M.beat;}
function rebase(){M.p0=pos();M.t0=now();}

/* ---------- sound ----------
   In goes up, out goes down, so you can follow it with your head between your knees. Every nine rounds somebody else joins in. */
var A=null,SCH=[],LAID=0,VOL=2.5;
var CH={I:[108,162,216,270,324],F:[144,180,216,288,360],V:[162,243,324,405,486],S:[90,135,180,216,270]},CYC='IIFFSSVFI';
var HIGH=[.52,1,.34,.86,.44,.04,.40,.58,.86,.34,1,.52],PENT=[1,9/8,5/4,3/2,5/3];
function pan(c,x){if(c.createStereoPanner){var p=c.createStereoPanner();p.pan.value=x;return p;}return c.createGain();}
function audio(given){
  if(A&&!given){if(A.c.state!=='running'&&window.PrayQuiet.active)A.c.resume();return A;}
  var C=window.AudioContext||window.webkitAudioContext;if(!given&&!C)return null;var c=given||new C(),o={c:c,on:true,pl:{},ch:{}},i,k;
  try{if(!given&&navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
  o.out=c.createGain();o.out.gain.value=0;var hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=48;var lim=c.createDynamicsCompressor();lim.threshold.value=-11;lim.ratio.value=8;lim.attack.value=.005;lim.release.value=.25;
  o.out.connect(hp);hp.connect(lim);lim.connect(c.destination);o.lim=lim;o.out.gain.setTargetAtTime(VOL,c.currentTime,given?.05:.6);
  o.dry=c.createGain();o.dry.connect(o.out);o.send=c.createGain();o.send.gain.value=.42;
  var n=Math.floor(c.sampleRate*3.6),ir=c.createBuffer(2,n,c.sampleRate),rnd=dice(31);for(k=0;k<2;k++){var d=ir.getChannelData(k),lp=0;for(i=0;i<n;i++){lp+=((rnd()*2-1)-lp)*mix(.5,.12,i/n);d[i]=lp*Math.exp(-i/n*5.6)*Math.min(1,i/900);}}
  var rv=c.createConvolver();rv.buffer=ir;var rl=c.createBiquadFilter();rl.type='highpass';rl.frequency.value=170;o.send.connect(rv);rv.connect(rl);rl.connect(o.out);
  o.wh=c.createBuffer(1,c.sampleRate*3,c.sampleRate);var w=o.wh.getChannelData(0);for(i=0;i<w.length;i++)w[i]=rnd()*2-1;
  // water, a long way down
  var b=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();b.buffer=o.wh;b.loop=true;f.type='bandpass';f.frequency.value=460;f.Q.value=.6;g.gain.value=.008;b.connect(f);f.connect(g);g.connect(o.out);b.start();
  // his breath
  var bs=c.createBufferSource();o.bf=c.createBiquadFilter();o.bg=c.createGain();bs.buffer=o.wh;bs.loop=true;o.bf.type='bandpass';o.bf.frequency.value=400;o.bf.Q.value=1.1;o.bg.gain.value=0;bs.connect(o.bf);o.bf.connect(o.bg);o.bg.connect(o.out);bs.start(0,1.3);
  // the long notes. they get brighter as it does
  o.lp=c.createBiquadFilter();o.lp.type='lowpass';o.lp.frequency.value=600;o.lp.Q.value=.3;o.lp.connect(o.out);o.lp.connect(o.send);
  Object.keys(CH).forEach(function(q,z){var g=c.createGain();g.gain.value=0;g.connect(o.lp);o.ch[q]=g;var l=c.createOscillator(),lg=c.createGain();l.frequency.value=.11+.017*z;lg.gain.value=.12;l.start();CH[q].forEach(function(f,m){[-1,1].forEach(function(s){var a=c.createOscillator(),y=c.createGain(),p=pan(c,s*.55);a.type=m<2?'triangle':'sine';a.frequency.value=f*(1+s*.0008*(1+.3*m));y.gain.value=[.40,.44,.32,.22,.15][m]*.038;a.connect(y);y.connect(p);p.connect(g);a.start();});});});
  if(!given){A=o;c.onstatechange=function(){if(c.state==='running')rewind();};}return o;}
function group(o,t,wet){var g=o.c.createGain();g.connect(o.dry);if(wet!==0)g.connect(o.send);if(o===A)SCH.push([t,g]);return g;}
function string(o,f){                                                             // a plucked string is a bit of noise going round and round, losing its edges
  var q=Math.round(f*10);if(o.pl[q])return o.pl[q];var c=o.c,r=c.sampleRate,D=r/f-.5,N=Math.floor(D),w=D-N,L=Math.floor(r*3),b=c.createBuffer(1,L,r),y=b.getChannelData(0),g=Math.pow(10,-3/(f*2.9)),lp=0,px=0,i,m=0,rnd=dice(q);
  for(i=0;i<=N;i++){lp+=((rnd()*2-1)-lp)*.34;y[i]=lp;m+=lp;}m/=N+1;for(i=0;i<=N;i++)y[i]=(y[i]-m)*1.7;for(;i<L;i++){var x=(1-w)*y[i-N]+w*(i>N?y[i-N-1]:0);y[i]=g*(.5*x+.5*px);px=x;}for(i=0;i<3000;i++)y[L-1-i]*=i/3000;
  return o.pl[q]=b;}
function pluck(o,t,f,v,x){var c=o.c,g=group(o,t),p=pan(c,x||0),s=c.createBufferSource(),e=c.createGain(),a=c.createOscillator(),h=c.createGain();p.connect(g);s.buffer=string(o,f);e.gain.value=v;s.connect(e);e.connect(p);s.start(t);a.frequency.value=f;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v*.42,t+.014);h.gain.setTargetAtTime(0,t+.014,.75);a.connect(h);h.connect(p);a.start(t);a.stop(t+3.4);}
function sing(o,t,pts,v,x,type,wet){                                               // a voice that slides through [when, how high, how loud]
  var c=o.c,g=group(o,t,wet),p=pan(c,x||0),a=c.createOscillator(),h=c.createGain(),i;if(type)a.type=type;p.connect(g);a.connect(h);h.connect(p);a.frequency.setValueAtTime(pts[0][1],t);h.gain.setValueAtTime(0,t);
  for(i=0;i<pts.length;i++){a.frequency.linearRampToValueAtTime(pts[i][1],t+pts[i][0]+.001);h.gain.linearRampToValueAtTime(pts[i][2]*v,t+pts[i][0]+.001);}var e=pts[pts.length-1][0];h.gain.linearRampToValueAtTime(0,t+e+.02);a.start(t);a.stop(t+e+.05);}
function puff(o,t,f,q,v,d,x){var c=o.c,g=group(o,t),s=c.createBufferSource(),b=c.createBiquadFilter(),e=c.createGain(),p=pan(c,x||0);p.connect(g);s.buffer=o.wh;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+d*.25);e.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(e);e.connect(p);s.start(t,(f%7)*.3);s.stop(t+d+.05);}
function bell(o,t,f,v){[[1,1,3.4],[2.01,.42,2],[2.99,.20,1.3],[4.16,.12,.8],[5.43,.06,.5]].forEach(function(q){sing(o,t,[[.004,f*q[0],q[1]],[q[2]*.3,f*q[0],q[1]*.36],[q[2],f*q[0],0]],v,0);});}
/* who sounds like what. x is where they are */
var VOX=[
 function(o,t,r,v){var x=-.6,f=3300+400*r(),i;for(i=0;i<3;i++)sing(o,t+i*.23,[[.02,f+i*330,1],[.10,f+i*330+60,.8],[.13,f+i*300,0]],.020*v,x);for(i=0;i<9+Math.floor(r()*5);i++)sing(o,t+.74+i*.062,[[.012,4700,1],[.04,4100,.2]],.014*v,x);},
 function(){},                                                                     // the snail doesn't
 function(o,t,r,v){sing(o,t,[[.01,300,1],[.05,520,.7],[.10,760,0]],.10*v,-.2);puff(o,t,900,1.5,.05*v,.16,-.2);},
 function(o,t,r,v){puff(o,t,520,2.6,.12*v,.34,-.5);puff(o,t+.46,480,2.6,.08*v,.26,-.5);},
 function(o,t,r,v){sing(o,t,[[.006,210,1],[.07,150,0]],.12*v,.6);sing(o,t+.31,[[.006,260,.8],[.06,190,0]],.08*v,.6);},
 null,
 function(o,t,r,v){for(var i=0,n=2+Math.floor(r()*3);i<n;i++){var a=t+i*.27,d=.12+.03*r();puff(o,a,1150-70*i,5,.16*v*(1-.14*i),d,.2);sing(o,a,[[.012,360-18*i,1],[d,250,0]],.020*v,.2,'sawtooth');}},
 function(o,t,r,v){sing(o,t,[[.1,168,.6],[.35,182,1],[.6,174,.7],[.9,160,0]],.018*v,.5,'sawtooth');},
 function(o,t,r,v){sing(o,t,[[.05,620,.4],[.22,840,1],[.42,700,.6],[.6,560,0]],.016*v,-.5,'triangle');},
 function(o,t,r,v){for(var i=0,x=-.7+1.4*r();i<7;i++)sing(o,t+i*.085,[[.01,3900+900*r(),1],[.05,3000+700*r(),.3]],.012*v,x);},
 function(o,t,r,v){sing(o,t,[[.008,120,1],[.08,72,0]],.20*v,-.7);sing(o,t+.19,[[.008,120,.8],[.08,72,0]],.16*v,-.7);},
 function(o,t,r,v){[1296,1620,1944].forEach(function(f,i){sing(o,t+i*.11,[[.01,f,1],[.5,f,0]],.016*v,.1);});}];
function dove(o,t,v){sing(o,t,[[.08,440,.7],[.26,560,1],[.42,452,.8],[.52,440,0]],.030*v,.7);[.78,1.36,1.94].forEach(function(a){sing(o,t+a,[[.07,444,.9],[.34,436,.7],[.42,432,0]],.026*v,.7);});}
function peeper(o,t,r,v){var x=-.8+1.6*r(),f=2300+500*r();for(var i=0;i<2;i++)sing(o,t+i*.24,[[.02,f,1],[.07,f*1.12,.6],[i?.16:.10,f*1.16,0]],.010*v,x);}
function near(ch,h){var a=CH[ch],g=190*Math.pow(2,h*2.05),b=0,d=99,i,k;for(i=0;i<a.length;i++)for(k=.5;k<=4;k*=2){var q=Math.abs(Math.log(a[i]*k/g));if(a[i]*k>=160&&q<d){d=q;b=a[i]*k;}}return b;}
function step2(f,k){var r=f/108,o=Math.floor(Math.log(r)/Math.LN2+1e-6),m=r/Math.pow(2,o),i=0,d=9;PENT.forEach(function(q,j){if(Math.abs(q-m)<d){d=Math.abs(q-m);i=j;}});i+=k;while(i<0){i+=5;o--;}while(i>4){i-=5;o++;}return 108*Math.pow(2,o)*PENT[i];}
function chord(o,t,q,s,v){Object.keys(o.ch).forEach(function(k){o.ch[k].gain.setTargetAtTime(k===q?v:0,Math.max(0,t),s);});}
function beat(o,t,B,n,L){                                                          // everything that sounds on move number B
  var w=where(B+.001,n),b=Math.floor(w.b),d=far(B,n),r=dice(B*7919+n),i,f;t=Math.max(t,o.c.currentTime+.005);
  function breath(up,v){o.bf.frequency.cancelScheduledValues(t);o.bf.frequency.setValueAtTime(up?330:880,t);o.bf.frequency.linearRampToValueAtTime(up?960:260,t+L*.8);o.bg.gain.cancelScheduledValues(t);o.bg.gain.setValueAtTime(0,t);o.bg.gain.linearRampToValueAtTime(v,t+L*.34);o.bg.gain.linearRampToValueAtTime(0,t+L*.86);}
  o.lp.frequency.setTargetAtTime(mix(420,3600,Math.pow(d,.8)),t,1.2);
  if(d<.36&&r()<.9*(1-d/.36))for(i=0;i<2;i++)peeper(o,t+r()*L*.8,r,1-d*2);
  for(i=0;i<12;i++)if(VOX[i]&&d>when(i)+.012&&r()<(i===0?.20:i===9?.16:.055))VOX[i](o,t+.2+r()*L*.5,r,.75);
  if(d>.30&&r()<.07)dove(o,t+r()*.8,.9);
  if(w.ph==='lead'){if(b===0){chord(o,t,'I',1.6,.8);bell(o,t,432,.05);}pluck(o,t+(b===0?.6:0),[216,324,270,216][b],.20,0);breath(b%2===0,.020);return;}
  if(w.ph==='rest'){if(b===0){chord(o,t,'F',1.4,.7);bell(o,t,432,.045);}if(b===6)chord(o,t,'I',1.4,.7);if(b%2===0)pluck(o,t,near(b<6?'F':'I',[.5,.7,.3,.6,.8,.4][b/2]),.15,.3*Math.sin(b));return;}
  if(w.ph==='over'){if(b===0){chord(o,t,'I',.6,1);[216,324,432,540,648,864,1080,1296].forEach(function(f,i){pluck(o,t+i*.13,f,.24-.014*i,.5*Math.sin(i*2.1));});bell(o,t,432,.07);bell(o,t+.5,648,.04);}else if(b<26&&b%2===0){pluck(o,t,step2(near('IFSF'[Math.floor(b/4)%4],.25+.6*r()),0),.15,.5*Math.sin(b));if(b%4===0)chord(o,t,'IFSF'[Math.floor(b/4)%4],1.2,.8);}if(b===28)chord(o,t,'',3,0);return;}
  var c=CYC[w.r%9],up=b===1||b===3||b===6||b===8||b===10,h=near(c,HIGH[b]),v=.17+.07*d,x=.42*Math.sin(b*1.3+w.r);
  if(b===0){chord(o,t,c,1.1,mix(.55,1,d));if(w.r%9===0||n<27)bell(o,t,432,.040);if(w.r%9===0&&LINES[line(n,w.r)].sun)bell(o,t+.42,648,.026);}
  if(b===0){pluck(o,t+.05,h,v*.8,0);if(d>.2)pluck(o,t+L*.5,step2(h,-1),v*.45,.2);}
  else{var S=up?[-2,-1,0]:[2,1,0],k=d<.10&&w.r>0?1:d<.30?2:3;for(i=3-k;i<3;i++)pluck(o,t+(i-(3-k))*L*(k===3?.22:.30),S[i]?step2(h,S[i]):h,v*(i===2?1:.62),x+.15*(i-1));if(d>.55&&b%2===1)pluck(o,t+L*.74,h*(h<600?2:1),v*.26,-x);}
  if(d>.5&&(b===0||b===6))pluck(o,t,CH[c][0]*(CH[c][0]<110?1:.5)*(b?1.5:1),.20,0);
  breath(up,b===0?.010:.026);
  if(w.r===n-1&&b===10){[432,540,648,864,1080].forEach(function(f,i){pluck(o,t+L*.42+i*.085,f,.17,.4*Math.sin(i*2));});}}
function feed(){
  if(!A||!M.n||A.c.state!=='running')return;var c=A.c.currentTime,p=pos(),m=c-(now()-M.t0)/1000,to;
  if(M.wait)return;if(A.m!==undefined&&Math.abs(m-A.m)>.12){rewind();return;}A.m=m;to=p+(!window.PrayQuiet.active?70:7)/M.beat;
  for(LAID=Math.max(LAID,Math.ceil(p-.04));LAID<to;LAID++)beat(A,c+(LAID-p)*M.beat,LAID,M.n,M.beat);
  if(SCH.length>90)SCH=SCH.filter(function(s){return s[0]>c-9;});}
function hush(s){if(!A)return;var c=A.c.currentTime;SCH.forEach(function(q){if(q[0]>c+.03)q[1].disconnect();else if(s)q[1].gain.setTargetAtTime(0,c,s);});SCH=SCH.filter(function(q){return q[0]<=c+.03;});A.bg.gain.cancelScheduledValues(c);A.bg.gain.setTargetAtTime(0,c,.2);Object.keys(A.ch).forEach(function(k){A.ch[k].gain.cancelScheduledValues(c);if(s)A.ch[k].gain.setTargetAtTime(0,c,s);});}
function rewind(){hush(0);if(A)A.m=undefined;LAID=0;feed();}
function loud(x,s){if(A)A.out.gain.setTargetAtTime(A.on?x*VOL:0,A.c.currentTime,s||.2);}

/* ---------- the real one ----------
   When the sun comes up where you are, worked out here from the date and the time zone. Good to a couple of minutes, if you're near the city it names. */
var PLACES={};'America:Los_Angeles,34,-118.2 Denver,39.7,-105 Phoenix,33.4,-112.1 Chicago,41.9,-87.7 New_York,40.7,-74 Detroit,42.3,-83 Boise,43.6,-116.2 Anchorage,61.2,-149.9 Halifax,44.6,-63.6 Toronto,43.6,-79.4 Winnipeg,49.9,-97.2 Edmonton,53.5,-113.5 Vancouver,49.3,-123.1 St_Johns,47.6,-52.7 Regina,50.4,-104.7 Mexico_City,19.4,-99.2 Monterrey,25.7,-100.3 Tijuana,32.5,-117 Cancun,21.1,-86.8 Guatemala,14.6,-90.5 Costa_Rica,9.9,-84.1 El_Salvador,13.7,-89.2 Panama,9,-79.5 Jamaica,18,-76.8 Havana,23.1,-82.4 Puerto_Rico,18.5,-66.1 Santo_Domingo,18.5,-69.9 Bogota,4.6,-74.1 Lima,-12.1,-77 Caracas,10.5,-66.9 La_Paz,-16.5,-68.2 Santiago,-33.5,-70.7 Sao_Paulo,-23.5,-46.6 Fortaleza,-3.7,-38.5 Manaus,-3.1,-60 Guayaquil,-2.2,-79.8 Montevideo,-34.9,-56.2 Asuncion,-25.3,-57.7 Buenos_Aires,-34.6,-58.5|America/Argentina:Buenos_Aires,-34.6,-58.5|Pacific:Honolulu,21.3,-157.8 Auckland,-36.9,174.8 Fiji,-18.1,178.4 Guam,13.5,144.8 Tongatapu,-21.1,-175.2 Apia,-13.8,-171.7 Kiritimati,1.9,-157.3 Port_Moresby,-9.5,147.2|Europe:London,51.5,-0.1 Dublin,53.3,-6.2 Lisbon,38.7,-9.1 Madrid,40.4,-3.7 Paris,48.9,2.3 Brussels,50.8,4.3 Berlin,52.5,13.4 Zurich,47.4,8.5 Rome,41.9,12.5 Vienna,48.2,16.3 Prague,50.1,14.4 Warsaw,52.2,21 Budapest,47.5,19.1 Athens,38,23.7 Bucharest,44.4,26.1 Sofia,42.7,23.3 Belgrade,44.8,20.5 Kyiv,50.4,30.5 Helsinki,60.2,25 Istanbul,41,29 Moscow,55.8,37.6 Riga,57,24.1 Vilnius,54.7,25.3 Tallinn,59.4,24.8 Copenhagen,55.7,12.6 Oslo,59.9,10.8 Stockholm,59.3,18.1 Amsterdam,52.4,4.9 Zagreb,45.8,16 Kiev,50.4,30.5|Atlantic:Reykjavik,64.2,-21.9 Azores,37.7,-25.7 Canary,28.1,-15.4|Africa:Cairo,30.1,31.2 Lagos,6.5,3.4 Nairobi,-1.3,36.8 Johannesburg,-26.2,28 Casablanca,33.6,-7.6 Accra,5.6,-0.2 Algiers,36.8,3 Tunis,36.8,10.2 Abidjan,5.3,-4 Khartoum,15.6,32.5 Addis_Ababa,9,38.7|Asia:Tokyo,35.6,139.7 Seoul,37.5,127 Shanghai,31.2,121.5 Hong_Kong,22.3,114.2 Taipei,25.1,121.5 Manila,14.6,121 Singapore,1.3,103.8 Kuala_Lumpur,3.2,101.7 Jakarta,-6.2,106.8 Bangkok,13.8,100.5 Ho_Chi_Minh,10.8,106.7 Kolkata,22.5,88.4 Dhaka,23.7,90.4 Kathmandu,27.7,85.3 Colombo,6.9,79.8 Karachi,24.9,67 Kabul,34.5,69.2 Tehran,35.7,51.4 Dubai,25.3,55.3 Riyadh,24.6,46.7 Baghdad,33.4,44.4 Jerusalem,31.8,35.2 Beirut,33.9,35.5 Tashkent,41.3,69.3 Almaty,43.2,77 Yangon,16.8,96.2 Tbilisi,41.7,44.8 Calcutta,22.5,88.4 Saigon,10.8,106.7 Katmandu,27.7,85.3 Rangoon,16.8,96.2|Australia:Sydney,-33.9,151.2 Melbourne,-37.8,145 Brisbane,-27.5,153 Adelaide,-34.9,138.6 Perth,-31.9,115.8 Darwin,-12.5,130.8 Hobart,-42.9,147.3'.split('|').forEach(function(g){var a=g.split(':');a[1].split(' ').forEach(function(q){var b=q.split(',');PLACES[a[0]+'/'+b[0]]=[+b[1],+b[2],b[0].replace(/_/g,' ')];});});
var HERE=null;(function(){try{HERE=PLACES[Intl.DateTimeFormat().resolvedOptions().timeZone]||null;}catch(e){}})();
function sunup(noon,lat,lon){
  var R=Math.PI/180,n=Math.round(noon/864e5+2440587.5-2451545+lon/360),J=n-lon/360,m=(357.5291+.98560028*J)*R,C=1.9148*Math.sin(m)+.02*Math.sin(2*m)+.0003*Math.sin(3*m),l=m+(C+282.9372)*R,tr=2451545+J+.0053*Math.sin(m)-.0069*Math.sin(2*l),sd=Math.sin(l)*Math.sin(23.4397*R),w=(Math.sin(-.833*R)-Math.sin(lat*R)*sd)/(Math.cos(lat*R)*Math.sqrt(1-sd*sd));
  return Math.abs(w)>1?0:(tr-Math.acos(w)/R/360-2440587.5)*864e5;}
function rise(){                                                                  // the next one, or this morning's if it's only just been
  if(!HERE)return 0;var d=new Date(now()),a=sunup(+new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),HERE[0],HERE[1]);if(!a)return 0;if(now()<a+6e5)return a;return sunup(+new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12),HERE[0],HERE[1]);}
function edge(n){return start(n,Math.floor(n/2))+(n%2?6:0);}                       // the move on which his comes up
function clock(ms){var d=new Date(ms),h=d.getHours();return(h%12||12)+':'+two(d.getMinutes())+(h<12?'am':'pm');}

/* ---------- everybody else ----------
   Twelve of them, and they come when the count gets to them. AC says where each drawing is on the sheet. */
var AC={sparrow:{x:2,y:2,w:190,h:320},heron:{x:195,y:2,w:190,h:291},rabbit:{x:388,y:2,w:140,h:224},tea:{x:531,y:2,w:262,h:174},turtle:{x:2,y:325,w:268,h:161},dragonfly:{x:273,y:325,w:190,h:150},koi1:{x:466,y:325,w:236,h:146},koi2:{x:705,y:325,w:236,h:146},w1:{x:2,y:489,w:124,h:121},w2:{x:129,y:489,w:124,h:121},w3:{x:256,y:489,w:124,h:121},cat:{x:383,y:489,w:120,h:110},snail:{x:506,y:489,w:150,h:90},b3:{x:659,y:489,w:88,h:87},duck:{x:750,y:489,w:170,h:85},b1:{x:2,y:613,w:96,h:83},b2:{x:101,y:613,w:82,h:82},duckling:{x:186,y:613,w:84,h:45}},NB={u:6,W:1000,H:698};
function since(i){return M.up[i]===undefined?-1:M.t-M.up[i];}
function who(k,x,y,w,o){var a=AC[k];o=o||{};if(!a||!G.nb)return;var h=w*a.h/a.w,m=mul(C.amb,o.dim||1),l=o.al===undefined?1:o.al;if(o.ref)sprite(NB,a,x,y-1,w,-h*.62,m,{rw:0,wave:1,flip:o.flip,al:.24*l});sprite(NB,a,x,y,w,h,m,o);}
function spot(tx,ty,wx,wy){return tall?[S[0]*tx,L.hz+(S[1]-L.hz)*ty]:[S[0]*wx,L.hz+(S[1]-L.hz)*wy];}
function sky(){                                                                   // swallows, over and back
  var e=since(9),i,t=M.t;if(e<0)return;for(i=0;i<3;i++){var u=((e+i*.55)/(17+i*.8))%2,q=u%1,back=u>=1,x=mix(S[0]*1.12,-S[0]*.12,back?1-q:q)+30*Math.sin(t*.9+i*2),y=L.hz*(tall?.70:.72)-L.hz*(tall?.07:.10)*Math.sin(q*3.1416+i*.3)+22*Math.sin(t*1.3+i*1.9)+i*30,f=Math.floor(t*9+i*1.7)%4,gl_=Math.sin(t*.8+i*2.3)>.25;
    who('w'+(gl_?2:[1,2,3,2][f]),x,y,(tall?74:78)*(1-.12*i),{rw:0,flip:back,dim:.55});}}
function wade(a,b){                                                               // everything that's standing or swimming, in with the flowers
  var t=M.t,Z=[],i,e;function put(y,f){var s=e;if(y>=a&&y<b)Z.push([y,function(){f(s);}]);}
  e=since(8);if(e>0)put(L.hz-1,function(e){who('cat',L.temple[0]+L.temple[1]*(tall?.86:.845),L.hz+7,tall?66:72,{rw:2,dim:.66,al:ss(0,2.5,e)});});
  e=since(3);if(e>0){var h=spot(.135,.135,.415,.16);put(h[1],function(e){who('heron',h[0],h[1]+4*(1-ss(0,3,e)),tall?118:112,{rw:3,al:ss(0,3.2,e),dim:.90,ref:1});});}
  e=since(4);if(e>0){var q=spot(.84,.225,.93,.25);put(q[1],function(e){var s=ss(0,2.6,e);who('turtle',q[0],q[1]+(1-s)*26+1.5*Math.sin(t*.6),tall?168:172,{rw:4,al:ss(0,1.4,e),ref:1});});}
  e=since(6);if(e>0)for(i=0;i<6;i++)(function(i){var p=spot(0,.255,0,.33),u=(e*20-(i?70+i*46:0))/S[0],lap=(u+.1)%1.9-.1,x=lap*S[0],y=p[1]+(i?4*Math.sin(i*2.4):0)+1.6*Math.sin(t*1.7+i);if(lap>1.12||u<-.1)return;put(y+i*.01,function(){who(i?'duckling':'duck',x,y,i?40:104,{rw:3,ref:1});});})(i);
  e=since(10);if(e>0){var r=spot(.93,.088,.33,.66),j=ss(0,1.5,e),hp=Math.abs(Math.sin(j*Math.PI*2))*46*(1-j*.4);put(r[1],function(e){who('rabbit',r[0]+(1-j)*(tall?90:-170),r[1]-hp+1.1*Math.sin(t*.6+(tall?2:6)),tall?58:104,{rw:4,al:ss(0,.3,e)});});}
  if(b>1e4){
    e=since(2);if(e>0)for(i=0;i<2;i++)(function(i){var c=spot(i?.80:.20,.60,i?.21:.13,i?.90:.58),w=t*.11*(i?-1:1)+i*2.2,x=c[0]+(tall?90:120)*Math.cos(w),y=c[1]+26*Math.sin(w*1.4),g=(i?1:-1)*Math.sin(w)*-1>0;put(Math.max(a,y),function(e){who(Math.sin(t*2.2+i)>0?'koi1':'koi2',x,y,tall?150:150,{rw:0,al:.62*ss(0,3,e),wave:1,flip:(i?-1:1)*Math.sin(w)>0,dim:.95});});})(i);
  }
  Z.sort(function(p,q){return p[0]-q[0];});Z.forEach(function(z){flowers(a,z[0]);a=z[0];z[1]();});flowers(a,b);}
function lap(){                                                                   // the snail's crossing his leaf. it takes all morning
  var t=M.t,ph=L.pw*AT.pad.h/AT.pad.w,d=M.n?M.day:0,x=M.cx+mix(-.40,.40,d)*L.pw,y=L.by+ph*(.20+.17*Math.sqrt(Math.max(0,1-Math.pow(mix(-.40,.40,d)/.5,2))))+M.bob;who('snail',x,y,(tall?64:60)*(1+.03*Math.sin(t*.9)),{rw:3});
  if(M.tea){var e=M.t-M.tea,a=ss(0,1.6,e);who('tea',M.cx+L.pw*(tall?-.335:-.36),L.by+ph*.26+M.bob,tall?170:158,{rw:4,al:a});}}
function front(){
  var t=M.t,e=since(0),y,x;if(e>0){var s=1-Math.exp(-e*2.6)*Math.cos(e*7);x=tall?S[0]*.105:S[0]*.965;y=S[1]*(tall?.905:.93);who('sparrow',x,y+(1-s)*210,tall?150:138,{rw:3,bend:.05*Math.exp(-e*1.1)*Math.sin(e*8)+.010*Math.sin(t*.6),flip:tall});}
  e=since(7);if(e>0){var tx=S[0]*(tall?.86:.80),ty=S[1]*(tall?.85:1.02),f=FL.reduce(function(p,q){return Math.hypot(q.x-tx,q.y-ty)<Math.hypot(p.x-tx,p.y-ty)?q:p;}),g=ss(0,2.6,e),j=1-g;x=f.x+j*(260+90*Math.sin(e*3.1))+3*Math.sin(t*1.1);y=f.y-f.s*1.02-j*(200+70*Math.sin(e*4.3))+2*Math.sin(t*1.7);who('dragonfly',x,y,tall?116:112,{rw:3,al:ss(0,.5,e)*(e<2.6?.75+.25*Math.sin(e*50):1)});}
  e=since(11);if(e>0){var sit=M.seq==='tea',l=M.land?ss(0,2.4,t-M.land):0,hx=M.cx+4,hy=L.by-416*L.a+M.bob,wx=M.cx+(tall?.26:.17)*S[0]+70*Math.sin(t*.7)+34*Math.sin(t*1.9),wy=L.by-520*L.k+60*Math.sin(t*1.1+1)+22*Math.sin(t*2.7);if(sit&&!M.land&&t-M.s0>3)M.land=t;x=mix(wx+(1-ss(0,3,e))*300,hx,l);y=mix(wy,hy,l);var fl=l>.98?(t%4<.5?Math.sin(t*12)>0?1:2:3):[1,2,3,2][Math.floor(t*11)%4];who('b'+fl,x,y,tall?64:58,{rw:0,al:ss(0,.6,e)});}}
function landed(i){var p;if(i===2){p=spot(.2,.60,.56,.66);drop(p[0],p[1],.9);}if(i===3){p=spot(.135,.135,.415,.16);drop(p[0],p[1],.35);}if(i===4){p=spot(.84,.225,.93,.25);drop(p[0],p[1]+4,.5);}}

/* ---------- the pond, getting light ---------- */
var gl=null,G={},S=[1080,1920],Q=1,tall=true,L={};
var AT={W:1024,H:1800,u:3,pad:{x:0,y:0,w:1000,h:208},reedl:{x:0,y:1117,w:240,h:544},reedr:{x:250,y:1117,w:240,h:680},pads:{x:505,y:1306,w:280,h:58}};
var TM={w:900,h:420,by:372},FR={w:864,h:720,foot:671,mid:405};
var SMALL={t:[[.30,.150,120],[.70,.070,80],[.93,.092,126],[.03,.62,240],[.96,.76,290]],w:[[.078,.135,120],[.30,.10,84],[.45,.24,120],[.565,.142,92],[.86,.12,104],[.036,.52,210],[.33,.67,270],[.965,.62,250]]};
// what the light's doing, by how many degrees up the sun is
var SKYS=[[-9,-6,-2.5,0,3,7.5],{
 top:[.0085,.016,.050, .015,.029,.082, .031,.060,.145, .062,.114,.220, .105,.200,.345, .130,.262,.440],
 mid:[.024,.034,.090, .058,.064,.145, .175,.135,.205, .36,.250,.262, .43,.345,.325, .345,.405,.445],
 low:[.105,.064,.092, .33,.145,.115, .80,.335,.165, 1.05,.52,.235, .98,.60,.31, .92,.67,.42],
 fog:[.046,.050,.090, .115,.092,.130, .33,.215,.205, .62,.40,.30, .74,.53,.39, .74,.62,.50],
 glow:[.035,.016,.016, .16,.062,.040, .62,.24,.10, 1.1,.48,.18, 1.0,.54,.22, .66,.40,.17],
 cc:[.055,.046,.085, .25,.110,.135, .98,.37,.31, 1.3,.58,.36, 1.12,.72,.48, .98,.83,.68],
 wat:[.006,.012,.027, .012,.022,.042, .024,.040,.060, .040,.062,.072, .056,.092,.096, .062,.118,.122],
 amb:[.21,.25,.39, .27,.29,.43, .42,.38,.47, .57,.48,.49, .72,.64,.59, .88,.82,.75],
 key:[0,0,0, .05,.02,.01, .50,.20,.11, 1.15,.54,.23, 1.30,.80,.40, 1.15,.84,.50],
 h0:[.025,.032,.070, .062,.059,.108, .21,.145,.18, .40,.27,.26, .47,.36,.33, .42,.42,.42],
 h1:[.013,.020,.046, .030,.035,.070, .085,.075,.115, .17,.135,.155, .215,.195,.20, .195,.24,.245],
 h2:[.008,.013,.030, .015,.020,.042, .036,.038,.062, .068,.064,.080, .095,.100,.100, .105,.140,.120],
 disc:[1.6,.25,.08, 1.9,.28,.08, 2.2,.30,.08, 2.6,.30,.06, 2.2,.40,.10, 2.2,.54,.14],
 etc:[1,1,.9, .45,.92,.8, .05,.62,.5, 0,.30,.2, 0,.10,.05, 0,.04,0]}];           // small stars, the bright one, windows
var C={};
function light(a){var K=SKYS[0],i=0,k,j;while(i<K.length-2&&a>K[i+1])i++;var u=clamp((a-K[i])/(K[i+1]-K[i]),0,1);for(k in SKYS[1]){var q=SKYS[1][k],o=C[k]||(C[k]=[0,0,0]);for(j=0;j<3;j++)o[j]=mix(q[i*3+j],q[i*3+3+j],u);}}

var VS='attribute vec2 p;uniform vec4 q;uniform vec2 S;varying vec2 v,X;void main(){v=p;X=q.xy+p*q.zw;gl_Position=vec4(X.x/S.x*2.-1.,1.-X.y/S.y*2.,0.,1.);}';
var VL='attribute vec2 p,b;attribute vec3 k;uniform vec2 S;varying vec2 v,X;varying vec3 K;void main(){v=b;K=k;X=p;gl_Position=vec4(X.x/S.x*2.-1.,1.-X.y/S.y*2.,0.,1.);}';
var VP='attribute vec2 p,b;attribute vec3 k;uniform vec2 S;uniform float px;varying vec4 C;void main(){C=vec4(k,b.y);gl_PointSize=max(2.2,b.x/px);gl_Position=vec4(p.x/S.x*2.-1.,1.-p.y/S.y*2.,0.,1.);}';
var LIB='precision highp float;varying vec2 v,X;uniform sampler2D N;uniform vec2 S;uniform float t,hz,by;uniform vec3 top,mid,low,fog,glow,key;uniform vec4 sun;'+
 'float n(vec2 c){return texture2D(N,c/1024.).r;}float ha(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}'+
 'float vg(){vec2 q=X/S*2.-1.;float a=q.x*q.x*.55+q.y*q.y*.45;return 1.-.20*a*a;}'+
 'vec3 tone(vec3 z){z=max(z,0.)*1.78;z=z*(1.+z*.028)/(1.+z*.62);return pow(clamp(z,0.,1.),vec3(1./2.2));}'+
 'float near(float r){vec2 d=X-sun.xy;return sun.w/(1.+dot(d,d)/(r*r));}';
var SCENE=LIB+'uniform sampler2D BO;uniform vec4 bo;uniform float win,puff;uniform vec3 wat,cc,h0,h1,h2,disc;uniform vec4 D[9];'+
 'float r0(float x){x=x*.8+90.;return 120.+48.*sin(x*.0031+2.2)+22.*sin(x*.0083+.9)+6.*sin(x*.021);}'+
 'float r1(float x){x=x*1.15+300.;return 64.+26.*sin(x*.0047+1.3)+17.*sin(x*.0113+.4)+8.*sin(x*.027+2.);}float r2(float x){return 25.+12.*sin(x*.0068+4.1)+7.*sin(x*.0181+1.)+4.*sin(x*.043);}'+
 'float on(float h,float r){return clamp((r-h)/2.4+.5,0.,1.);}'+
 'vec3 sky(vec2 P){float h=hz-P.y,g=clamp(h/(hz*.98),0.,1.);vec3 c=mix(mix(low,mid,smoothstep(0.,.32,g)),top,smoothstep(.14,.94,g));'+
 'vec2 d=P-sun.xy;float r=length(d*vec2(.80,1.2)),q=length(d);c+=glow*(exp(-r/130.)*.30+exp(-r/380.)*.28+exp(-r/1000.)*.16);'+
 // long thin clouds. the ones by the sun catch it first
 'float wv=n(vec2(P.x*.16+t*.7,P.y*.5+11.)),f=.52*n(vec2(P.x*.26+t*1.5+90.*wv,P.y*1.45+60.+60.*wv))+.31*n(vec2(P.x*.70-t*1.0+300.,P.y*3.4+40.*wv))+.17*n(vec2(P.x*1.7+t*1.6,P.y*7.2+99.));'+
 'float k=smoothstep(.45,.70,f)*smoothstep(.03,.20,g)*(1.-.62*smoothstep(.55,1.,g)),li=clamp(exp(-r/560.)*1.05+.22,0.,1.)*(.55+.9*smoothstep(.45,.8,f));'+
 'c=mix(c,mix(mix(mid,top,.45)*.80,cc,clamp(li,0.,1.)),k*.70);'+
 'c=mix(c,disc*(1.+vec3(.5,1.3,3.4)*max(0.,1.-q*q/(sun.z*sun.z))),smoothstep(sun.z+2.2,sun.z-2.2,q));c+=glow*exp(-max(q-sun.z,0.)/26.)*.55*sun.w;'+
 'float a0=r0(P.x),a1=r1(P.x),a2=r2(P.x);c=mix(c,mix(h0,fog,.62*exp(-max(h,0.)/70.)),on(h,a0));c=mix(c,mix(h1,fog,.50*exp(-max(h,0.)/34.)),on(h,a1));c=mix(c,mix(h2,fog,.30*exp(-max(h,0.)/14.)),on(h,a2));'+
 'c+=glow*sun.w*(exp(-q/95.)*.42+exp(-q/260.)*.12);'+
 'vec2 e=(P-bo.xy)/bo.zw;if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec3 w=texture2D(BO,e).rgb;c=mix(c,mix(h2*.42,h1*.95+key*.05,w.g),smoothstep(.3,.7,w.r)*.96);c+=smoothstep(.2,.8,w.b)*win*.75*vec3(1.,.56,.20);}'+
 // somebody's put the kettle on over there
 'if(puff>.01){float y=bo.y+bo.w*.40-P.y,x=P.x-(bo.x+bo.z*.615)-y*.16-(n(vec2(y*1.1-t*26.,40.))-.5)*y*.75;if(y>0.&&y<250.)c=mix(c,mix(fog,cc,.5),puff*exp(-x*x/(16.+y*3.4+y*y*.028))*smoothstep(0.,16.,y)*(1.-smoothstep(90.,250.,y))*.46*(.5+n(vec2(P.x*3.,y*3.-t*50.))));}'+
 'return c;}'+
 'void main(){vec3 c;if(X.y<hz)c=sky(X);else{float d=(X.y-hz)/(S.y-hz),z=.16+d,q=(X.x-S.x*.5)/z;'+
 'float n1=n(vec2(q*.30+t*9.,143./z+t*21.)),n2=n(vec2(q*.62-t*13.+500.,279./z-t*17.+100.)),sl=(n1-.5)+(n2-.5)*.7;'+
 'float n3=n(vec2(q*.34+t*11.+220.,1500./z+t*46.))-.5,am=(4.+58.*d)*.85;vec2 P=vec2(X.x+am*(sl*.8+n3*.9),hz-(X.y-hz)*1.18-1.-am*(sl*1.2+n3*1.5));P.y=min(P.y,hz-1.);'+
 'float fr=mix(.88,.50,smoothstep(0.,.85,d));c=sky(P)*fr*(1.+.24*sl)+wat*(1.12-fr)*1.7*(1.+.5*sl);'+
 'float w=(X.x-sun.x+am*sl*.8)/(sun.z*(.75+2.1*d)),sp=clamp((.55*n(vec2(q*.9+t*16.,8600.*log(.35+d)+t*62.))+.45*n2-.40)*3.6,0.,1.);c+=glow*sun.w*(exp(-w*w)*(sp*1.35+.10)*(1.-.40*d)+exp(-w*w*.12)*sp*.10);'+
 'c=mix(c,fog,.55*exp(-pow((X.y-hz-1.)/6.,2.)));'+
 'for(int i=0;i<9;i++){float a=D[i].z,k=abs(D[i].w);if(a<0.||a>3.2)continue;vec2 o=X-D[i].xy;float e=length(vec2(o.x,o.y*3.2)),f=exp(-a*4.2),w=exp(-a*1.75),en=1.-smoothstep(1.9,2.5,a);'+
 'float L=exp(-pow(e/(8.*k),2.))*.9*f,dk=0.;for(int j=0;j<2;j++){float b=a-.24*float(j);if(b>0.){float R=(5.+112.*pow(b,.72))*k,y=w*(1.-.45*float(j));L+=exp(-pow((e-R)/(2.6*k+2.*a),2.))*.30*y;dk+=exp(-pow((e-R-6.5*k)/(4.*k+2.*a),2.))*.42*y;}}'+
 'c=c*(1.-min(dk,.6)*en)+L*(mid*.8+low*.5+.02)*en;}}'+
 'float w=n(vec2(X.x*.21+t*2.2+700.,X.y*.60)),fo=.62*n(vec2(X.x*.33+t*7.+60.*w,X.y*1.05+40.*w))+.38*n(vec2(X.x*.80-t*4.+300.,X.y*2.3+50.*w));'+
 'float y=X.y-hz;c=mix(c,fog*1.05,smoothstep(-210.,-14.,y)*(1.-smoothstep(-6.,34.,y))*smoothstep(.28,.85,fo)*.42);'+
 'c=tone(c*vg());c*=.972+.056*n(X*2.7);gl_FragColor=vec4(c+(ha(gl_FragCoord.xy+fract(t)*61.)-.5)*.012,1.);}';
var SPR=LIB+'uniform sampler2D T;uniform vec4 at;uniform vec2 ts;uniform vec3 am,sh;uniform float rw,bend,al,wave;'+
 'float al8(vec2 u){vec2 e=1./ts,q=at.xy+at.zw;return texture2D(T,clamp(u,min(at.xy,q)+e,max(at.xy,q)-e)).a;}'+
 'void main(){vec2 u=at.xy+vec2(clamp(v.x+bend*(1.-v.y)*(1.-v.y)+wave*.020*sin(X.y*.11+t*2.3),0.,1.),v.y)*at.zw;vec4 c=texture2D(T,u);if(c.a<.004)discard;vec3 k=pow(c.rgb,vec3(2.2));'+
 'if(rw<0.)k=mix(top*.30+low*.05,low*.16+.004,c.r);else{k*=am+key*(.10+.55*near(260.));if(rw>0.){vec2 e=rw/ts,l=normalize(sun.xy-X+vec2(.01))*vec2(sign(at.z),1.);float g=clamp(1.02-al8(u+e*l)*.72-al8(u+e*l*.45)*.36,0.,1.);k+=g*key*(.55+.9*near(500.))*(1.-clamp((v.y-.86)/.14,0.,1.));}}'+
 'if(sh.y>0.)k*=1.-.50*exp(-pow(abs(X.x-sh.x)/sh.y,4.)-pow((X.y-by-sh.z)/15.,2.));gl_FragColor=vec4(tone(k*vg()),c.a*al);}';
/* him: one film, his colours in the top half and his outline underneath */
var HIM=LIB+'uniform sampler2D V;uniform vec2 sk;uniform vec3 am;uniform float mode;'+
 'float m(vec2 u){u=clamp(u,vec2(0.),vec2(1.));return clamp((texture2D(V,vec2(u.x,sk.y+u.y*sk.x)).r-.07)/.86,0.,1.);}'+
 'void main(){vec2 u=v;if(mode>.5)u.y=1.-v.y;if(mode>.5&&mode<1.5)u.x+=.008*sin(X.y*.10+t*2.2)*(1.+2.*v.y);float a=m(u);if(a<.01)discard;vec3 k=pow(texture2D(V,vec2(u.x,min(u.y,.998)*sk.x)).rgb,vec3(2.2));'+
 'if(mode>1.5){gl_FragColor=vec4(tone(h2x()*vg()),a*.30*(1.-v.y));return;}'+
 'vec2 l=normalize(sun.xy-X+vec2(.01));float g=clamp(1.04-m(u+l*vec2(.0105,.0126))*.62-m(u+l*vec2(.0046,.0055))*.46,0.,1.);'+
 'k=k*(am+key*(.10+.40*near(300.)))+g*key*(.42+.85*near(420.));if(mode>.5){k*=.62;a*=.40*(1.-smoothstep(.0,.9,v.y));}'+
 'gl_FragColor=vec4(tone(k*vg()),a);}';
HIM=HIM.replace('void main()','vec3 h2x(){return top*.12+low*.03;}void main()');
var BUD=LIB+'uniform sampler2D T;uniform vec3 am;varying vec3 K;void main(){vec4 a=texture2D(T,v),b=texture2D(T,v+vec2(1./6.,0.));float f=K.y,al=mix(a.a,b.a,f);if(al*K.x<.004)discard;vec3 k=pow((a.rgb*a.a*(1.-f)+b.rgb*b.a*f)/max(al,.004),vec3(2.2));'+
 'k*=am*1.06+key*(.16+.85*near(330.));gl_FragColor=vec4(tone(mix(k,fog*.9,K.z)*vg()),al*K.x);}';
var DOT='precision highp float;varying vec4 C;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(C.rgb*C.a*(1.5*exp(-r*30.)+.26*exp(-r*6.)*(1.-r)),1.);}';
var MIST=LIB+'void main(){vec3 f=fog+glow*.10*near(700.);float w=n(vec2(X.x*.21+t*2.2+90.,X.y*.60)),fo=.62*n(vec2(X.x*.36+t*8.+60.*w,X.y*1.1+40.*w))+.38*n(vec2(X.x*.80-t*5.+300.,X.y*2.3+50.*w));'+
 'gl_FragColor=vec4(tone(f*.95*vg()),smoothstep(hz-30.,by+30.,X.y)*(1.-smoothstep(by+40.,by+260.,X.y))*smoothstep(.30,.95,fo)*.30);}';
function prog(vs,fs){var p=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);});['p','b','k'].forEach(function(a,i){gl.bindAttribLocation(p,i,a);});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a);}return{p:p,u:u};}
function tex(im,rep){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(w){gl.texParameteri(gl.TEXTURE_2D,w,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x;}
function size(){
  var w=stage.clientWidth,h=stage.clientHeight,d;if(!w||!h)return;d=Math.min(window.devicePixelRatio||1,1.75);d=Math.min(d,Math.sqrt((w<900?1.25e6:1.9e6)/(w*h)))*Q;
  var cw=Math.max(2,Math.round(w*d)),ch=Math.max(2,Math.round(h*d));if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;L.w=0;}
  if(L.w===w&&L.h===h)return;L.w=w;L.h=h;tall=w<h;
  var U=tall?Math.min(Math.max(w/1080,h/1920),h/1640):Math.max(w/1920,h/1080);S=[w/U,h/U];
  if(tall){L.hz=S[1]*.565;L.by=S[1]*.735;L.fx=S[0]*.5;L.k=Math.min(1.24,S[0]*.955/756,S[1]*.41/686);L.pw=Math.max(S[0]*1.04,930*L.k);L.temple=[-S[0]*.03,520];L.deg=14.5;L.far=24;L.big=150;L.R=60;}
  else{L.hz=S[1]*.60;L.by=S[1]*.80;L.fx=S[0]*.70;L.k=Math.min(.92,(S[0]-L.fx-10)/390,(S[1]*.80-110)/686);L.pw=1010*L.k;L.temple=[S[0]*.055,620];L.deg=12.4;L.far=24;L.big=138;L.R=56;}
  L.a=L.k*.846;L.s1=[L.fx+34*L.k,L.by-(FR.foot-20)*L.k-L.R*.92];L.s0=[L.s1[0]-(tall?190:210)*L.k,L.hz-hill(L.s1[0]-(tall?190:210)*L.k)+L.R];grow();}
function hill(x){var a=x*1.15+300,b=x*.8+90;return Math.max(120+48*Math.sin(b*.0031+2.2)+22*Math.sin(b*.0083+.9)+6*Math.sin(b*.021),64+26*Math.sin(a*.0047+1.3)+17*Math.sin(a*.0113+.4)+8*Math.sin(a*.027+2));}
function sunAt(d){var u=(d-.488)/.512;return[mix(L.s0[0],L.s1[0],u),mix(L.s0[1],L.s1[1],u>0?u:u*.9)];}

/* ---------- a hundred and eight flowers ---------- */
var FL=[];
function grow(){                                                                  // the ones out by the light open first. nobody grows in front of anybody
  var r=dice(1108),H=S[1]-L.hz,o=[],i,j,ph=L.pw*.208,no=[[L.fx-L.pw*.5,0,L.fx+L.pw*.5,L.by+ph*.34,L.by]],h=spot(.135,.135,.415,.16),q=spot(.84,.225,.93,.25),z=spot(.93,.088,.33,.66);
  no.push([h[0]-64,h[1]-190,h[0]+64,h[1],h[1]],[q[0]-96,q[1]-110,q[0]+96,q[1],q[1]],[z[0]-(tall?40:64),z[1]-(tall?100:170),z[0]+(tall?40:64),z[1],z[1]]);
  if(tall)no.push([S[0]*.27,S[1]*.80,S[0]*.73,S[1]*.94,0],[S[0]*.10,S[1]*.938,S[0]*.90,S[1],0]);else no.push(L.h<520?[0,S[1]*.64,S[0]*.44,S[1],0]:[0,S[1]*.735,S[0]*.245,S[1],0]);
  for(i=0;i<108;i++){var best=null,bs=-1e9;for(j=0;j<34;j++){var d=.05+1.17*Math.pow(r(),.86),x=S[0]*(-.02+1.04*r()),y=L.hz+d*H,s=mix(L.far,L.big,Math.pow(Math.min(1,d),.92))*(.80+.36*r()),q=1e9,ex=(x-L.fx)/(L.pw*.5+s*.42),ey=(y-L.by-14)/(ph*.54+s*.10);
      if(ex*ex+ey*ey<1)q=-1e6+j;else if(Math.abs(x-L.fx-40*L.k)<350*L.k&&y<L.by&&y>L.by-120)q=-6e5+j;
      no.forEach(function(b){if(y>b[4]-2&&x+s*.62>b[0]&&x-s*.62<b[2]&&y-s*1.3<b[3]&&y>b[1])q=Math.min(q,-5e5+j);});
      o.forEach(function(p){q=Math.min(q,Math.hypot(x-p.x,(y-p.y)*2.1)/(s+p.s));});if(q>bs){bs=q;best={x:x,y:y,d:Math.min(1,d),s:s,f:r(),m:r()<.5?-1:1,w:r()<.40?1:0};}}
    best.key=Math.hypot(best.x-L.s0[0],(best.y-L.hz)*1.3)/1000+r()*.75;o.push(best);}
  o.sort(function(a,b){return a.key-b.key;});o.forEach(function(p,i){p.i=i;});FL=o.slice().sort(function(a,b){return a.y-b.y;});}
function flowers(from,to){
  var o=[],t=M.t,D=M.blow,i,j;
  function quad(x,y,w,h,m,u0,v0,al,f,hz){var a=x-w/2*m,b=x+w/2*m,P=[[a,y-h,u0,v0+.002],[b,y-h,u0+1/6,v0+.002],[a,y,u0,v0+.498],[b,y,u0+1/6,v0+.498]];[0,1,2,2,1,3].forEach(function(q){q=P[q];o.push(q[0],q[1],q[2]+(q===P[0]||q===P[2]?.001:-.001),q[3],al,f,hz);});}
  for(i=0;i<FL.length;i++){var l=FL[i];if(l.y<from||l.y>=to)continue;var e=D[l.i]===undefined?0:ss(0,1,(t-D[l.i])/(D.len||7)),st=e*5,c=Math.min(4,Math.floor(st)),f=st-c,w=l.s*1.5*(1+.10*e),h=w*187/208,y=l.y+1.6*Math.sin(t*.55+l.f*20)*l.d,x=l.x+1.6*Math.sin(t*.4+l.f*31),v=l.w*.5,z=.42*Math.pow(1-clamp(l.d/.5,0,1),2);
    quad(x,y+h*.60,w,-h*.60,l.m,c/6,v,.24*(1-z),f,.35);quad(x,y,w,h,l.m,c/6,v,1,f,z);}
  if(!o.length)return;gl.bindBuffer(gl.ARRAY_BUFFER,G.lb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW);var u=use(G.bud);gl.uniform1i(u.T,4);gl.uniform3fv(u.am,C.amb);attr([2,2,3],28);gl.drawArrays(gl.TRIANGLES,0,o.length/7);attr();}
function attr(a,st){var i,p=0;if(!a){gl.bindBuffer(gl.ARRAY_BUFFER,G.qb);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);return;}for(i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,a[i],gl.FLOAT,false,st,p);p+=a[i]*4;}}
var DUST=[];(function(){var r=dice(5);for(var i=0;i<130;i++)DUST.push([r(),Math.pow(r(),.8),r()]);})();
function stars(){                                                                 // a few small ones, and Venus, which is where it'll be on New Year's morning: eighteen degrees round from the sun and well up
  var o=[],a=C.etc,z=sunAt(M.day),i;if(a[0]>.01)DUST.forEach(function(q,i){var y=L.hz*(.02+.80*(1-q[1])),x=q[0]*S[0];if(L.hz-y<hill(x)+30)return;o.push(x,y,9+6*q[2],a[0]*(.10+.34*q[2]*q[2])*(calm?1:1-.3*Math.pow(.5+.5*Math.sin(M.t*(1.5+q[2])+i),3)),.86,.90,1);});
  if(a[1]>.03){var vx=Math.min(S[0]*.93,L.s0[0]+18*L.deg+M.day*70),vy=L.hz-(29+4*M.day)*L.deg;o.push(vx,vy,66,a[1]*1.9,.95,.96,1);o.push(vx,vy,190,a[1]*.20,.80,.86,1);}
  if(!o.length)return;gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(G.dot.p);gl.uniform2f(G.dot.u.S,S[0],S[1]);gl.uniform1f(G.dot.u.px,S[0]/cv.width);gl.bindBuffer(gl.ARRAY_BUFFER,G.lb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW);attr([2,2,3],28);gl.drawArrays(gl.POINTS,0,o.length/7);attr();
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}

/* ---------- him ---------- */
var V=document.createElement('video');V.muted=true;V.setAttribute('muted','');V.setAttribute('playsinline','');V.playsInline=true;V.loop=true;V.preload='auto';V.crossOrigin='anonymous';
var HAVE=false,asked=false,NOPE=0;
function fetchHim(){                                                              // the whole clip first, then play it from memory: an iPhone won't take it straight off this server
  if(asked)return;asked=true;function got(u){V.src=u;V.load();if(M.n)nudge();}fetch('./media/round.mp4').then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(b){got(URL.createObjectURL(b));}).catch(function(){got('./media/round.mp4');});}
function nudge(){M.nt=M.t;var q=V.play();if(q&&q.catch)q.catch(function(){});}
function him(dt){                                                                 // keep the film where the count is. a little fast or a little slow, and a jump only if it's lost
  if(M.still||M.who!=='him'||!M.n)return;if(V.readyState<2){if(asked&&M.t-(M.nt||0)>1.5)nudge();if(M.t-M.h0>2.5&&!M.st){M.st=1;pic('./media/steps.webp','steps').catch(function(){});}return;}var w=where(M.p,M.n),L_=V.duration||39,b=w.ph==='go'?w.b:w.ph==='lead'?0:w.ph==='over'?0:0,go=w.ph==='go'&&!M.wait,want=b/12*39,e=want-V.currentTime;if(e>L_/2)e-=L_;if(e<-L_/2)e+=L_;
  if(!go){if(!V.paused)V.pause();if(Math.abs(e)>.05&&!V.seeking)V.currentTime=want%39;return;}
  if(Math.abs(e)>.6&&!V.seeking)V.currentTime=(want+.05)%39;V.playbackRate=clamp(CLIP/M.beat*(1+clamp(e*.8,-.3,.3)),.25,3);if(!V.paused)return;if(NOPE>4){if(!V.seeking&&Math.abs(e)>.07)V.currentTime=want%39;return;}var q=V.play();if(q&&q.then)q.then(function(){NOPE=0;},function(){NOPE++;});}   // if the phone won't play it, turn the pages by hand
function grab(){                                                                  // the newest frame, if there's one
  if(M.still){bindHim();return HAVE;}if(V.readyState<2)return HAVE;bindHim();try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,V);HAVE=true;}catch(e){}return HAVE;}
function bindHim(){gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,G.him);}

/* when he isn't in the film he's sixteen drawings: waking up, and having his tea. each line is which drawing, and for how long */
var AT16={W:1400,H:1797,a:[[684,1153,418,322,-283,6,565,435],[867,485,405,326,-274,6,547,440],[384,485,480,327,-324,6,648,442],[791,2,403,401,-273,6,545,542],[2,485,379,337,-256,6,512,456],[500,2,288,412,-197,6,389,557],[268,2,229,475,-156,6,309,642],[2,2,263,480,-178,6,355,648],[2,825,337,325,-228,6,455,439],[342,1480,337,314,-229,6,456,424],[2,1480,337,315,-229,6,456,426],[1023,825,338,324,-229,6,457,438],[343,1153,338,323,-229,6,457,436],[2,1153,338,324,-229,6,457,438],[342,825,338,325,-229,6,457,439],[683,825,337,325,-229,6,456,439]]},SEQ={door:[[0,1e9]],wake:[[0,.6],[1,1.1],[2,1.8],[3,1.6],[4,.45],[5,.4],[6,.4],[7,.8]],down:[[7,.5],[6,.36],[5,.36],[4,.4],[1,.9]],tea:[[8,1.5],[9,1.7],[10,2.1],[9,.5],[11,.35],[12,1.7],[13,.8],[14,.5],[15,4.4]]},GO={0:0,1:0,2:0,3:0,4:10,5:24,6:42,7:54};
function drawing(){                                                               // [now, before, how far from one to the other, how far along the leaf]
  var q=SEQ[M.seq],e=M.t-M.s0,p=M.seq==='wake'?0:M.seq==='down'?7:M.seq==='tea'?1:0,i=0,len=0;if(M.seq==='tea'){for(i=1;i<q.length;i++)len+=q[i][1];if(e>q[0][1]+len){e=q[0][1]+(e-q[0][1])%len;p=15;}}
  for(i=0;i<q.length-1&&e>=q[i][1];i++){e-=q[i][1];p=q[i][0];}var f=ss(0,.16,e),a=GO[q[i][0]]||0,b=GO[p]||0;return[q[i][0],p,f,mix(b,a,f)];}
function act(al){
  if(M.who==='him'&&G.steps){var B=Math.floor(where(M.p,M.n).b)%12,s=where(M.p,M.n).ph==='go'?B:0,k1=L.k;sprite({u:7,W:1248,H:416},{x:s%6*208,y:(s/6|0)*208,w:208,h:208},M.cx+(409-FR.mid)*k1,L.by+(FR.h-FR.foot)*k1+M.bob,790*k1,790*k1,C.amb,{rw:0,al:al});return;}   // no film today, so twelve drawings
  var q=drawing(),br=.5-.5*Math.cos(6.28319*M.t/7),H={u:7,W:AT16.W,H:AT16.H};if(!G.acts)return;
  function one(i,l){var a=AT16.a[i],k=L.a;if(!a||l<.01)return;var sit=i<4||i>7?1:0,w=a[6]*k*(1+.003*br*sit),h=a[7]*k*(1+.012*br*sit);sprite(H,{x:a[0],y:a[1],w:a[2],h:a[3]},M.cx+(a[4]+a[6]/2+q[3])*k,L.by+6+M.bob+a[5]*k,w,h,C.amb,{rw:4,al:l*al});}
  if(q[2]<1)one(q[1],1-ss(.55,1,q[2]));one(q[0],ss(0,.6,q[2]));}

/* ---------- drawing it ---------- */
function use(P,rect){gl.useProgram(P.p);var u=P.u;if(rect)gl.uniform4fv(u.q,rect);gl.uniform2f(u.S,S[0],S[1]);gl.uniform1i(u.N,0);gl.uniform1f(u.t,M.t);gl.uniform1f(u.hz,L.hz);gl.uniform1f(u.by,L.by+M.bob);['top','mid','low','fog','glow','key'].forEach(function(k){if(u[k])gl.uniform3fv(u[k],C[k]);});gl.uniform4fv(u.sun,L.sun);return u;}
function bind(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);}
function mul(a,x){return a.map(function(v){return v*x;});}
function sprite(H,a,x,y,w,h,am,o){                                                // x: middle, y: where it stands
  o=o||{};var u=use(G.spr,[x-w/2,y-h,w,h]);gl.uniform1i(u.T,H.u);gl.uniform4f(u.at,(a.x+(o.flip?a.w:0))/H.W,a.y/H.H,(o.flip?-1:1)*a.w/H.W,a.h/H.H);gl.uniform2f(u.ts,H.W,H.H);gl.uniform3fv(u.am,am);gl.uniform1f(u.rw,o.rw===undefined?6:o.rw);gl.uniform1f(u.bend,o.bend||0);gl.uniform1f(u.wave,o.wave||0);gl.uniform1f(u.al,o.al===undefined?1:o.al);gl.uniform3fv(u.sh,o.sh||[0,0,0]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function himAt(mode){var k=L.k,w=FR.w*k,h=FR.h*k,y=L.by+4+M.bob,x=M.cx-FR.mid*k,r=mode===1?[x,y-(FR.h-FR.foot)*k+10,w,h]:mode===2?[x,y-(FR.h-FR.foot)*k*.34,w,h*.34]:[x,y-FR.foot*k,w,h],u=use(G.him_,r);gl.uniform1i(u.V,5);gl.uniform2f(u.sk,L.vh[0],L.vh[1]);gl.uniform3fv(u.am,C.amb);gl.uniform1f(u.mode,mode);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
function paint(){
  if(!gl||!G.pond)return;size();var k=L.k,t=M.t,full=[0,0,S[0],S[1]],u,i,P=AT;light(mix(-8,7.5,M.day));gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);
  bind(0,G.mist);bind(2,G.temple);bind(3,G.pond);bind(4,G.lotus);bind(6,G.nb||G.mist);bind(7,M.who==='him'&&G.steps||G.acts||G.mist);
  var z=sunAt(M.day);L.sun=[z[0],z[1],L.R,ss(.40,.56,M.day)*(1+.5*M.hold2)];M.bob=1.5*Math.sin(t*.55);M.cx=L.fx+(calm?0:3*Math.sin(t*.31));
  var tw=L.temple[1],th=tw*TM.h/TM.w,tx=L.temple[0],ty=L.hz+5-th*TM.by/TM.h;
  u=use(G.scene,full);gl.uniform1i(u.BO,2);gl.uniform4f(u.bo,tx,ty,tw,th);['wat','cc','h0','h1','h2','disc'].forEach(function(q){gl.uniform3fv(u[q],C[q]);});gl.uniform1f(u.win,C.etc[2]*(calm?.6:.58+.03*Math.sin(t*1.7)+.02*Math.sin(t*4.1)));gl.uniform1f(u.puff,ss(.60,.70,M.day));
  var d=new Float32Array(36);for(i=0;i<9;i++){var q=M.drops[i];d.set(q?[q.x,q.y,t-q.t,q.k]:[0,0,-1,1],i*4);}gl.uniform4fv(u.D,d);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);stars();
  var am=C.amb,pads=tall?SMALL.t:SMALL.w,nb=tall?3:5,near=L.by+L.pw*.05;
  function lily(i){var q=pads[i],w=q[2],h=w*P.pads.h/P.pads.w;sprite(P,P.pads,q[0]*S[0],L.hz+q[1]*(S[1]-L.hz)+h*.5+1.1*Math.sin(t*.6+i),w,h,mul(am,.86),{rw:0});}
  sky();for(i=0;i<nb;i++)lily(i);wade(0,near);
  var on=M.who==='him'&&grab(),ph=L.pw*P.pad.h/P.pad.w,u0=ss(0,.35,t-M.h0);if(on)himAt(1);
  sprite(P,P.pad,M.cx,L.by+ph*.44+M.bob,L.pw,ph,mul(am,.90),{rw:0,sh:on?[0,0,0]:[M.cx+drawing()[3]*L.a,225*L.a,0]});
  if(on)himAt(2);if(!on||u0<1)act(on?1-u0:1);if(on)himAt(0);
  lap();
  use(G.fogp,[0,L.hz-40,S[0],S[1]-L.hz+40]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  for(i=nb;i<pads.length;i++)lily(i);
  wade(near,1e5);
  var rk=tall?.72:.62,o={rw:-1,bend:.022*Math.sin(t*.5)};sprite(P,P.reedl,P.reedl.w*rk/2,S[1]+6,P.reedl.w*rk,P.reedl.h*rk,am,o);o.bend=.022*Math.sin(t*.5+1.4);sprite(P,P.reedr,S[0]-P.reedr.w*rk/2,S[1]+6,P.reedr.w*rk,P.reedr.h*rk,am,o);
  front();}

/* ---------- the words ---------- */
var LI=$('#line'),AN=$('#ans'),LE=$('#lead'),CU=$('#cue');
function rows(el,a,tag){el.textContent='';el.style.fontSize='';a.forEach(function(s,i){if(i)el.appendChild(document.createTextNode(' '));var e=document.createElement(tag);e.textContent=s;el.appendChild(e);});fit(el);}
function fit(el){el.style.fontSize='';var w=0,a=$('#words').clientWidth,cs=getComputedStyle($('#words'));a-=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);[].forEach.call(el.children,function(e){w=Math.max(w,e.scrollWidth,e.offsetWidth);});if(a>0&&w>a)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*a/w*.985)+'px';}
function show(el,on){el.classList.toggle('on',!!on);}
function put(el,s){if(el.textContent!==s)el.textContent=s;}
function ans(s,sec){rows(AN,[s],'i');show(AN,1);M.ansTo=M.t+(sec||6);}
function hours(sec){var m=Math.round(sec/60);return sec<50?'a minute':m<2?'a minute':m+' minutes';}

/* ---------- how it goes ---------- */
function scene(s){M.who='act';M.seq=s;M.s0=M.t;if(s==='down')M.tea=M.t+1.8;}
function film(){M.who='him';M.h0=M.t;}
function begin(n,quiet){
  if(!quiet){audio();fetchHim();var q=V.play();if(q&&q.then)q.then(function(){if(M.who!=='him')V.pause();},function(){});}
  M.n=n;M.ph='';M.beat=CLIP;var R=rise(),e=R?(R-now())/1000/edge(n):0;M.sync=n>1&&e>2.7&&e<4.1;if(M.sync)M.beat=e;
  M.p0=0;M.t0=now();M.p=0;M.r=M.k=-1;M.wait=0;M.cue=n===1?1:3;M.up=[];M.blow=[];M.blow.len=n===1?3.2:n<30?6:8;M.hold2=0;M.ansTo=-1;M.did={};M.drops=[];M.tea=M.land=0;LAID=0;
  scene('wake');
  $('#intro').hidden=$('#start').hidden=$('#end').hidden=true;$('#words').hidden=$('#foot').hidden=$('#tools').hidden=$('#tally').hidden=false;$('#tally').classList.toggle('off',true);put($('#wait'),'wait');$('#wait').setAttribute('aria-pressed','false');
  [LI,AN,LE,CU].forEach(function(x){show(x,0);x.textContent='';});rows(LI,n===1?['ready?']:['stand at the front','of your mat'],'span');show(LI,1);if(M.sync)ans('he’s pacing it so yours and his come up together.',11);
  stage.classList.add('playing');M.touch=M.t;rewind();loud(1,.4);awake(true);$('#wait').focus({preventScroll:true});}
function stop(){
  M.n=0;M.ph='';M.p=-1;M.up=[];M.blow=[];M.hold2=0;M.wait=M.tea=M.land=0;scene('door');if(!V.paused)V.pause();hush(.4);awake(false);
  $('#intro').hidden=$('#start').hidden=false;$('#words').hidden=$('#foot').hidden=$('#tools').hidden=true;stage.classList.remove('playing','quiet');door();$('.pick button').focus({preventScroll:true});}
function hold(on){
  if(!M.n||M.ph==='over')return;if(on){M.p0=pos();M.wait=1;hush(.35);if(A)A.bg.gain.setTargetAtTime(0,A.c.currentTime,.1);ans(where(M.p0,M.n).ph==='go'&&where(M.p0,M.n).b>1?'he’ll hold it there. he doesn’t mind.':'take your time.',1e6);}
  else{M.wait=0;M.t0=now();M.ansTo=0;audio();rewind();}put($('#wait'),on?'go on':'wait');$('#wait').setAttribute('aria-pressed',String(!!on));}
function pace(k){if(!M.n||M.ph==='over')return;rebase();M.beat=clamp(M.beat*k,2.2,6);M.sync=false;rewind();ans(hours((total(M.n)-M.p)*M.beat)+' to go, at this speed.',4);}
function drop(x,y,k){M.drops.push({x:x,y:y,k:k,t:M.t});if(M.drops.length>9)M.drops.shift();}
function arrive(i,quick){M.up[i]=quick?-999:M.t;if(quick)return;if(VOX[i]&&A&&A.c.state==='running'&&!M.wait)VOX[i](A,A.c.currentTime+.05,Math.random,1.35);
  if(M.n===1){if(i===5)ans(UP[i],5);}else if(M.n===12){}else if(M.n<108)ans(UP[i],6.5);else if(ALSO[i])ans(ALSO[i],7);landed(i);}
function round(r){
  var l=LINES[line(M.n,r)];rows(LI,l.t,'span');show(LI,1);rows(LE,['good morning,'],'span');show(LE,1);M.cue--;
  if(l.sun&&(M.n===12||M.n===108))ans(r===0?l.sun+'. the sun has twelve names.':l.sun+'.',7);
  if(M.cue===-1&&M.n>3&&!flip)ans('that’s all of it. touch the water if you want the words again.',7);}
function move(b,r){var c=$('#cue');if(M.n===12&&r&&b===4)ans(UP[r-1],7);if(flip)flip.style.backgroundPosition=b%6*20+'% '+(b/6|0)*100+'%';if(M.cue>=0||flip){put(c,CUE[b].replace('{a}',r%2?'left':'right'));show(c,1);}else show(c,0);}
function once(k){if(M.did[k])return false;M.did[k]=1;return true;}
function newyear(){var d=new Date(now());return(d.getMonth()===0&&d.getDate()<9)||(d.getMonth()===11&&d.getDate()===31);}
function over(b){
  if(once('a')){show(LE,0);show(CU,0);show(LI,0);$('#tally').classList.add('off');}
  if(b>.5&&once('b')){rows(LI,['there.'],'span');show(LI,1);if(M.n>1)ans(M.n===108?'that’s everybody.':'that’s '+M.n+'.',7);}
  if(b>1.6&&once('c'))scene('down');
  if(b>4.6&&once('d')){show(LI,0);show(AN,0);}
  if(b>5.6&&once('e')){rows(LI,newyear()?['happy new year.']:M.n===1?['good morning.']:['have a good one.'],'span');show(LI,1);if(M.n>12)ans('lie down for a minute if you like. there’s tea, and one of them’s yours.',1e6);else if(M.n>1)ans('there’s tea. one of them’s yours.',1e6);}
  if(b>7.4&&once('f')){$('#tally').hidden=true;$('#end').hidden=false;$('#wait').hidden=$('#slow').hidden=$('#quick').hidden=true;awake(false);}}
function step(dt){
  M.t+=dt*(calm?.6:1);var w=null,d=0,i;
  if(M.n){M.p=pos();w=where(M.p,M.n);d=far(M.p,M.n);var jump=Math.abs(d-M.day)*M.n>1.6&&M.n>1;
    for(i=0;i<12;i++)if(M.up[i]===undefined&&d>=when(i))arrive(i,jump);var f=Math.floor(d*108+.001);for(i=0;i<Math.min(108,f+(w.ph==='go'&&w.r===M.n-1&&w.b>9?1:0));i++)if(M.blow[i]===undefined){M.blow[i]=jump?-999:M.t+(M.n<20?.15*(i%Math.ceil(108/M.n/12)):0);}
    if(M.ph!==w.ph){M.ph=w.ph;if(w.ph==='rest'){show(LI,0);show(LE,0);show(CU,0);M.r=-1;}if(w.ph==='go')$('#tally').classList.toggle('off',M.n===1);}
    if(w.ph==='lead'){if(w.b>3.5)show(LI,0);}
    if(w.ph==='go'){var b=Math.floor(w.b);if(w.r!==M.r&&w.b>.12){M.r=w.r;M.k=-1;round(w.r);put($('#nth'),String(w.r+1));put($('#of'),'of '+M.n);}
      if(b!==M.k&&M.r===w.r){M.k=b;move(b,w.r);if(M.n>1)put($('#left'),hours((total(M.n)-M.p)*M.beat)+' to go');}
      if(w.b>11.45){show(LI,0);show(LE,0);if(!flip)show(CU,0);}}
    if(w.ph==='rest'){if(w.b>.4&&once('r'+w.r)){rows(LI,['have some water.'],'span');show(LI,1);ans(w.r===54?'halfway. he’ll wait.':w.r+' down. he’ll wait.',22);}if(w.b>10.8)show(LI,0);}
    if(w.ph==='over')over(w.b);
    M.hold2=w.r===M.n-1&&w.ph==='go'?ss(10.35,10.9,w.b):w.ph==='over'?mix(1,.25,ss(0,3,w.b)):0;
    if(!M.wait&&M.t>M.ansTo)show(AN,0);}
  M.day+=(d-M.day)*Math.min(1,dt*(M.n?1.1:.7));
  if(M.who==='act'){var g=M.t-M.s0;if(M.seq==='wake'&&(g>7.15||w&&(w.ph==='go'||w.b>3.9)))film();if(M.seq==='down'&&g>2.52)scene('tea');}
  him(dt);stage.classList.toggle('day',M.day>.465);
  stage.classList.toggle('quiet',!!M.n&&M.ph!=='over'&&!M.wait&&M.t-M.touch>6);}
var lock=null;function awake(on){try{if(!on){if(lock)lock.release();lock=null;}else if(navigator.wakeLock&&!lock)navigator.wakeLock.request('screen').then(function(l){if(M.n)lock=l;else l.release();l.onrelease=function(){lock=null;};},function(){});}catch(e){}}

/* ---------- the door ---------- */
function door(){
  if(M.n)return;var R=rise(),s=$('#when');if(!R){s.textContent='';return;}
  var m=(R-now())/6e4,n=[108,27,12].filter(function(n){return R-edge(n)*CLIP*1e3>now()-3e4;})[0],at='near '+HERE[2],a=m<=0?'The sun’s just come up '+at+'.':m<150?'The sun’s up in '+(m<1.5?'a minute':Math.round(m)+' minutes')+' '+at+'.':(new Date(R).getDate()!==new Date(now()).getDate()?'Tomorrow the':'The')+' sun’s up at '+clock(R)+' '+at+'.';
  if(HERE[3])a=a.replace('near where you are','where you are');put(s,a+(m>0&&n?' Start '+(n===108?'all 108':n)+' at '+clock(R-edge(n)*CLIP*1e3)+' and yours and his come up together.':''));}
[].forEach.call(document.querySelectorAll('.pick button'),function(b){b.addEventListener('click',function(){begin(+b.getAttribute('data-n'));});});
$('#where').addEventListener('click',function(){var b=this;if(!navigator.geolocation)return;put(b,'looking…');navigator.geolocation.getCurrentPosition(function(p){HERE=[p.coords.latitude,p.coords.longitude,'where you are',1];b.hidden=true;door();},function(){put(b,'it wouldn’t say. that’s all right');},{timeout:9000,maximumAge:36e5});});
$('#again').addEventListener('click',function(){var n=M.n;['#wait','#slow','#quick'].forEach(function(q){$(q).hidden=false;});begin(n);});
$('#stop').addEventListener('click',function(){['#wait','#slow','#quick'].forEach(function(q){$(q).hidden=false;});stop();});
$('#wait').addEventListener('click',function(){hold(!M.wait);});
$('#slow').addEventListener('click',function(){pace(1.12);});
$('#quick').addEventListener('click',function(){pace(1/1.12);});
$('#mute').addEventListener('click',function(){if(!A){if(!audio())return;A.on=false;rewind();}A.on=!A.on;loud(1);this.setAttribute('aria-pressed',String(!A.on));put(this,A.on?'sound off':'sound on');});
['pointermove','pointerdown','keydown'].forEach(function(n){stage.addEventListener(n,function(){M.touch=M.t;});});
document.addEventListener('keydown',function(e){if(e.key===' '&&M.n&&!/^(BUTTON|INPUT|A|SUMMARY)$/.test(document.activeElement.tagName)){e.preventDefault();hold(!M.wait);}});
function ring(e){                                                                 // the water plays. close to you is low, and far away is high
  var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height*S[1];if(M.n&&M.ph==='go'&&M.cue<0){M.cue=0;move(M.k,M.r);}if(y<L.hz+14)return;var d=(y-L.hz)/(S[1]-L.hz),i=Math.round(mix(14,2,Math.sqrt(clamp(d,0,1))));drop(x*S[0],y,.5+.6*d);if(A)pluck(A,A.c.currentTime+.01,108*Math.pow(2,Math.floor(i/5))*PENT[i%5],.22*(1-.022*i),clamp(x*2-1,-.8,.8));}
cv.addEventListener('pointerdown',function(e){if(e.button||e.pointerType==='touch'&&!A)return;audio();ring(e);});
cv.addEventListener('click',function(e){if(!A&&audio()){loud(1,.1);ring(e);}});
cv.addEventListener('contextmenu',function(e){e.preventDefault();});
document.addEventListener('pray:visibility',function(){prev=0;if(!window.PrayQuiet.active){feed();return;}if(A&&A.c.state!=='running')A.c.resume().then(rewind);if(M.n&&M.ph!=='over'){lock=null;awake(true);}});
window.addEventListener('resize',function(){if(M.n){[LI,AN,LE].forEach(fit);}});

/* ---------- good morning, somebody ----------
   A picture with their name on it, made on this phone. Nothing's sent till you send it. */
var GI=$('#gift'),GC=$('#gc'),GN=$('#who'),BASE=null,back=null;
function clean(s){return String(s||'').replace(/[^\p{L}\p{M}\p{N}’' .&-]/gu,'').replace(/\s+/g,' ').trim().slice(0,24);}
function draw(){
  var c=GC.getContext('2d'),n=clean(GN.value),W=GC.width;if(BASE)c.drawImage(BASE,0,0,W,GC.height);c.fillStyle='#232b4d';c.textAlign='center';c.textBaseline='alphabetic';
  function w(s,y,z,m){c.font='400 '+z+'px Reenie, cursive';var q=c.measureText(s).width;if(q>m)c.font='400 '+z*m/q+'px Reenie, cursive';c.fillText(s,W/2,y);}
  if(n){w('good morning,',168,150,900);w(n+(/[.!?]$/.test(n)?'':'.'),330,218,960);}else w('good morning.',250,214,960);}
function gift(){
  back=document.activeElement;GI.hidden=false;document.documentElement.style.overflow='hidden';if(M.n&&M.ph!=='over'&&!M.wait)hold(true);draw();GN.focus();
  if(!BASE){var i=new Image();i.onload=function(){BASE=i;draw();};i.src='./media/card.jpg';}if(document.fonts&&document.fonts.load)document.fonts.load('60px Reenie','good morning').then(draw,function(){});}
function shut(){GI.hidden=true;document.documentElement.style.overflow='';if(back)back.focus({preventScroll:true});}
function blob(f){GC.toBlob(function(b){var n=clean(GN.value).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');f(new File([b],'good-morning'+(n?'-'+n:'')+'.jpg',{type:'image/jpeg'}));},'image/jpeg',.9);}
$('#give').addEventListener('click',gift);$('#give2').addEventListener('click',gift);$('#shut').addEventListener('click',shut);
GN.addEventListener('input',draw);
GI.addEventListener('keydown',function(e){if(e.key==='Escape')shut();if(e.key==='Tab'){var f=[].filter.call(GI.querySelectorAll('input,button'),function(q){return!q.hidden;}),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
$('#gf').addEventListener('submit',function(e){e.preventDefault();var n=clean(GN.value),u='https://pointcast.xyz/pray/sun/'+(n?'?for='+encodeURIComponent(n):'');blob(function(f){
  var d={files:[f],text:u};if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share(d).catch(function(){});else{var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4e3);}});});
(function(){var q=/[?&]for=([^&]+)/.exec(location.search),n='';if(!q)return;try{n=clean(decodeURIComponent(q[1].replace(/\+/g,' ')));}catch(e){}if(!n)return;var h=$('#h');h.textContent='';['good morning,',n+(/[.!?]$/.test(n)?'':'.')].forEach(function(s,i){if(i)h.appendChild(document.createElement('br'));h.appendChild(document.createTextNode(s));});h.classList.add('long');put($('#sub'),'that’s from somebody who was thinking of you. he’ll say it too, if you’ve got a minute.');})();

/* ---------- go ---------- */
M.blow=[];M.hold2=0;M.did={};M.ansTo=0;
var prev=0,vis=true,slow=0;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(stage);
function pic(u,k,rep){return new Promise(function(ok,no){var i=new Image();i.onload=function(){G[k]=tex(i,rep);ok();};i.onerror=no;i.src=u;});}
var flip=null;function flat(){gl=null;stage.classList.add('flat');if(!flip){flip=document.createElement('i');flip.className='flip';stage.insertBefore(flip,cv);}}   // no 3D on this one, so he does it in twelve drawings
function tick(n){requestAnimationFrame(tick);if(!window.PrayQuiet.active)return;if(!prev){prev=n;return;}var dt=(n-prev)/1000;if(dt<.030)return;prev=n;slow=mix(slow,dt,.05);if(slow>.062&&Q>.5&&M.t>3){Q*=.8;slow=.03;L.w=0;}step(Math.min(.12,dt));if(vis)paint();}
setInterval(function(){feed();},1000);setInterval(door,5000);door();
window.addEventListener('load',function(){var n=navigator.connection;if(!(n&&n.saveData))setTimeout(fetchHim,1200);});
window.__sun={M:M,L:L,G:G,grow:grow,hill:hill,step:step,paint:paint,begin:begin,beat:beat,audio:audio,where:where,far:far,total:total,start:start,edge:edge,line:line,LINES:LINES,sunup:sunup,rise:rise,door:door,V:V,S:function(){return S;},A:function(){return A;},pos:pos,gl:function(){return gl;},bindHim:bindHim,here:function(h){HERE=h;},frame:function(im){bindHim();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);HAVE=true;M.still=true;}};
try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
if(gl){try{
  G.qb=gl.createBuffer();G.lb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);attr();
  G.scene=prog(VS,SCENE);G.spr=prog(VS,SPR);G.fogp=prog(VS,MIST);G.him_=prog(VS,HIM);G.bud=prog(VL,BUD);G.dot=prog(VP,DOT);G.him=tex(null);L.vh=[576/1160,584/1160];cv.addEventListener('webglcontextlost',function(e){e.preventDefault();flat();});
  Promise.all([pic('../moon/media/mist.webp','mist',true),pic('../108/media/temple.webp','temple'),pic('./media/lotus.webp','lotus'),pic('./media/nb.webp','nb'),pic('./media/acts.webp','acts'),pic('../moon/media/pond.webp','pond')]).then(function(){requestAnimationFrame(tick);},function(){flat();requestAnimationFrame(tick);});
}catch(e){console.error(e);flat();requestAnimationFrame(tick);}}else{flat();requestAnimationFrame(tick);}
})();
