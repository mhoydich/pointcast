/* there are places on you. the words are in the page, the pictures come one place at a time, and the sound is made here. */
(function(){
'use strict';
var $=function(q){return document.querySelector(q);},all=function(q){return [].slice.call(document.querySelectorAll(q));};
/* each place: the piece of the drawing we kept (x, y, w, h of 1024), where the light goes, and where the painting's water starts */
var D=[[156,164,724,797,[[517,236]],0.668],[159,210,715,752,[[364,272],[676,272]],0.668],[159,208,717,752,[[468,320],[574,320]],0.668],[149,223,729,738,[[420,436],[610,436]],0.676],[164,195,710,766,[[420,480]],0.673],[163,194,712,767,[[340,584]],0.676],[162,194,716,767,[[604,667]],0.669],[162,194,712,766,[[572,560]],0.676],[174,159,678,801,[[738,655]],0.676],[174,159,678,802,[[712,690]],0.668],[183,194,714,766,[[714,740]],0.647],[183,193,714,767,[[713,712]],0.647]];
var L=all('#all li').map(function(li){var t=function(q){return li.querySelector(q).textContent;};return{id:li.id,name:t('h3 a'),han:t('h3 span'),code:t('.code'),where:t('.where'),lore:t('.lore'),again:li.dataset.again,lore2:li.dataset.lore2};});
/* the list's own anchors are for when this script doesn't run. here a link opens the place instead */
all('#all li').forEach(function(li){li.removeAttribute('id');});
var N=12,CY=6,LET=2.55,PRESSES=4,ROOT=[81,78,76,74,71,69,66,64,62,59,57,50];
var stage=$('#stage'),front=$('#front'),view=$('#view'),cv=$('#c'),x=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)');
var under=0,W=0,H=0,dpr=1,now=null,old=null,raf=0,muted=false,wake=null,from=null;
function ss(a,b,v){v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);}
/* walk: null when somebody's only doing one, or the list of places still to come */
function lead(p){return p.walk?8:6;}
function press(p,u){var t=u-lead(p);if(t<0)return 0;var j=Math.floor(t/CY);if(p.walk&&!p.stay&&j>=PRESSES)return 0;t-=j*CY;return ss(0,.85,t)*(1-ss(CY-LET,CY-LET+1.1,t));}
function count(p,u){var t=u-lead(p);return t<0?0:Math.floor(t/CY)+(t%CY>=CY-LET?1:0);}
function long(p){return lead(p)+PRESSES*CY+5.5;}
/* ---- pictures */
var got={};
function pic(u){if(!got[u]){var i=new Image();i.decoding='async';i.src=u;got[u]=i;}return got[u];}
var two=function(i){return(i<9?'0':'')+(i+1);},paint=function(i){return pic('./media/p'+two(i)+'.webp');},him=function(i){return pic('./media/f'+two(i)+'.webp');},pad=pic('./media/pad.webp');
var ok=function(i){return i.complete&&i.naturalWidth;};
/* on a phone he sits under the words, however many there are */
function measure(){if(!view.hidden)under=$('#where').getBoundingClientRect().bottom-stage.getBoundingClientRect().top;}
function size(){var r=stage.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(now)measure();}
/* where things go. wide: words one side, him in the middle. tall: words on top */
function plan(p){
  var g={},d=D[p.i],wl=d[5],pw=1400,ph=788;
  if(W>H){g.fs=Math.min(H*.76,W*.45);g.cx=W*.545;g.by=H-Math.max(132,H*.198);g.hz=g.by-g.fs*.245;g.k=Math.max(W/pw*1.03,g.hz/(wl*ph),(H-g.hz)/((1-wl)*ph));g.px=W*.75-pw*.70*g.k;if(g.px+pw*g.k<W)g.px=W-pw*g.k;if(g.px>0)g.px=0;}
  else{g.cx=W*.5;g.by=H-Math.max(174,H*.21);g.fs=Math.min(W,H*.495,Math.max(150,(g.by-under)/.80));g.hz=g.by-g.fs*.42;g.k=Math.max(g.hz/(wl*ph)*.92,(H-g.hz)/((1-wl)*ph),W/pw*1.5);g.px=W*.53-pw*.71*g.k;g.px=Math.min(0,Math.max(W-pw*g.k,g.px));}
  g.py=g.hz-wl*ph*g.k;return g;}
var off=document.createElement('canvas'),ox=off.getContext('2d');
var glow=(function(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,240,205,1)');r.addColorStop(.35,'rgba(255,214,140,.45)');r.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return c;})();
var mist=(function(){var c=document.createElement('canvas');c.width=256;c.height=64;var g=c.getContext('2d');g.scale(4,1);var r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(250,245,234,.95)');r.addColorStop(1,'rgba(250,245,234,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c;})();
function rnd(i){var s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s);}
/* one or two small things that move in each place */
var LIVE={1:'mote',2:'petal',3:'seed',5:'leaf',6:'mote',7:'fly',8:'fly',10:'glint',11:'bubble'};
function live(p,g,t){
  var k=LIVE[p.i];if(!k||calm.matches)return;var pw=1400*g.k,ph=788*g.k,S=Math.max(.7,g.fs/640),n={petal:16,seed:9,leaf:6,mote:16,fly:9,glint:18,bubble:12}[k];
  for(var j=0;j<n;j++){var a=rnd(j+1),b=rnd(j+31),c=rnd(j+67),l=k==='bubble'?2.6+a:k==='glint'?3+2*a:9+6*a,v=((t+b*l)%l)/l,f=Math.sin(Math.PI*v),X,Y;x.save();
    if(k==='petal'||k==='leaf'){X=g.px+pw*(.50+.44*c-.10*v+.012*Math.sin(t*1.3+j));Y=g.py+ph*(.16+.24*a+.46*v);x.translate(X,Y);x.rotate(t*(j%2?1:-1)*.9+j);x.globalAlpha=Math.min(1,f*3)*.9;x.fillStyle=k==='petal'?'#f0b9c4':'#8f9e63';x.beginPath();x.ellipse(0,0,(3.6+2.4*a)*S,(2.1+1.2*a)*S,0,0,7);x.fill();}
    else if(k==='seed'){X=g.px+pw*(.30+.78*v);Y=g.py+ph*(.44-.22*c-.08*v+.02*Math.sin(t*1.1+j*1.7));x.translate(X,Y);x.rotate(-.5+.25*Math.sin(t*.9+j));x.globalAlpha=Math.min(1,f*3)*.62;x.strokeStyle='#5f564c';x.lineWidth=1;var z=9*S;x.beginPath();x.moveTo(-z,0);x.lineTo(z*.4,0);for(var m=-2;m<3;m++){x.moveTo(z*.4,0);x.lineTo(z*.4+Math.cos(m*.42)*z*.7,Math.sin(m*.42)*z*.7);}x.stroke();}
    else if(k==='glint'){X=g.px+pw*(.72+(a-.5)*.12);Y=g.hz+(H-g.hz)*(.06+.5*c);x.globalAlpha=f*f*.5;x.fillStyle='#fffbea';x.fillRect(X-9*S*(1+c),Y,18*S*(1+c),1.6);}
    else if(k==='bubble'){X=g.px+pw*(.7427+(c-.5)*.07);Y=g.py+ph*(.571-.05*v);x.globalAlpha=f*.9;x.strokeStyle='#f3fff9';x.lineWidth=1.1;x.beginPath();x.arc(X,Y,(2+3.4*a)*S*(.6+.6*v),0,7);x.stroke();}
    else{X=g.px+pw*(k==='mote'?.58+.26*c+.01*Math.sin(t*.7+j):.40+.5*c+.012*Math.sin(t*.6+j));Y=g.py+ph*(k==='mote'?.58-.20*a-.08*v:.70+.10*a-.10*v);var r=(k==='mote'?15:11)*S;x.globalCompositeOperation='lighter';x.globalAlpha=f*(.5+.3*Math.sin(t*2+j*2));x.drawImage(glow,X-r,Y-r,2*r,2*r);}
    x.restore();}
}
function scene(p,t,al){
  var u=t-p.t0,g=plan(p),d=D[p.i],P=paint(p.i),F=him(p.i),q=press(p,u),wide=W>H,m=p.flip,s=g.fs/1024,bx=d[0],by=d[1],bw=d[2],bh=d[3],T=calm.matches?0:t;
  x.save();x.globalAlpha=al;if(m){x.translate(W,0);x.scale(-1,1);}
  if(ok(P)){
    var k=g.k,sy=Math.max(0,Math.min(788,(g.hz-g.py)/k)),iw=P.naturalWidth/1400;x.drawImage(P,0,0,1400*iw,sy*iw,g.px,g.py,1400*k,sy*k+.5);
    var st=wide?5:4,y=g.hz;for(;y<H;y+=st){var ys=(y-g.py)/k,hh=Math.min(st/k,788-ys);if(hh<=0)break;var e=(y-g.hz)/(H-g.hz);x.drawImage(P,0,ys*iw,1400*iw,hh*iw,g.px+Math.sin(y*.09-T*1.5)*(.5+3.2*e)+Math.sin(y*.031+T*.9)*(.4+2*e),y,1400*k,st+.7);}
    x.fillStyle='rgba(250,245,234,.10)';x.fillRect(0,0,W,H);
  }
  live(p,g,T);
  /* mist along the far edge of the water */
  for(var j=0;j<3;j++){var mw=W*(wide?.9:1.5),mx=((T*(5+2*j)+j*W*.6)%(W+mw))-mw;x.globalAlpha=al*.5;x.drawImage(mist,mx,g.hz-H*.055,mw,H*.10);}
  x.globalAlpha=al;
  var bob=Math.sin(T*.9)*1.6,Y0=g.by+bob,pw=g.fs*(wide?.98:.98),ph=pw*229/1100,cx=g.cx;
  /* every press sends a ring out over the pond */
  var c0=lead(p);for(j=0;j<PRESSES+(p.walk&&!p.stay?0:400);j++){var v=(u-c0-j*CY-.35)/5.2;if(v<=0)break;if(v>=1||calm.matches)continue;var rr=pw*(.52+.62*(1-Math.pow(1-v,1.7)));x.globalAlpha=al*.55*Math.pow(1-v,1.4);x.strokeStyle='#fffaf0';x.lineWidth=2.4;x.beginPath();x.ellipse(cx,Y0,rr,rr*.2,0,0,7);x.stroke();}
  x.globalAlpha=al;if(ok(pad))x.drawImage(pad,cx-pw/2,Y0-ph*.6,pw,ph);
  if(ok(F)){
    var fw=F.naturalWidth/5,fh=F.naturalHeight,n=q*4,a=Math.min(4,Math.floor(n)),b=Math.min(4,a+1),f=n-a;if(off.width!==Math.ceil(fw)||off.height!==fh){off.width=Math.ceil(fw);off.height=fh;}
    ox.globalCompositeOperation='source-over';ox.clearRect(0,0,off.width,off.height);ox.globalAlpha=1-f;ox.drawImage(F,a*fw,0,fw,fh,0,0,fw,fh);if(f>.01){ox.globalCompositeOperation='lighter';ox.globalAlpha=f;ox.drawImage(F,b*fw,0,fw,fh,0,0,fw,fh);}
    var fx=cx+(bx-512)*s,fy=Y0+(by-952.3)*s,br=1+.006*Math.sin(T*1.047-1.2);
    /* what the water shows of him */
    x.save();x.globalAlpha=al*.15;x.beginPath();x.rect(0,Y0+ph*.30,W,g.fs*.26);x.clip();x.translate(0,2*Y0+ph*.24);x.scale(1,-1);x.drawImage(off,fx,fy,bw*s,bh*s);x.restore();
    x.drawImage(off,fx,Y0+(by-952.3)*s*br,bw*s,bh*s*br);
    /* and a light on the place */
    var on=ss(c0-3.6,c0-2,u);if(on>0)d[4].forEach(function(pt){var X=cx+(pt[0]-512)*s,Y=Y0+(pt[1]-952.3)*s*br,r=(60+34*q)*s*1.5;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=al*on*(.34+.42*q)/(d[4].length>1?1.7:1);x.drawImage(glow,X-r,Y-r,2*r,2*r);x.restore();x.globalAlpha=al*on*(.7+.3*q);x.strokeStyle='#fff3d2';x.lineWidth=2;x.beginPath();x.arc(X,Y,Math.max(4,(58-38*q)*s+(calm.matches?0:2*Math.sin(u*2.2)*s)),0,7);x.stroke();
      if(q>.02&&!calm.matches)return;var e=((u-c0)%CY-(CY-LET))/2.2;if(u>c0&&e>0&&e<1&&!(p.walk&&!p.stay&&u>c0+PRESSES*CY)){x.globalAlpha=al*.6*Math.pow(1-e,1.6);x.beginPath();x.arc(X,Y,(22+150*(1-(1-e)*(1-e)))*s,0,7);x.stroke();}});
  }
  x.restore();
  p.cue=[m?W-cx:cx,Y0+ph*.42];
}
/* paper colour comes up between one place and the next */
function frame(ms){
  raf=requestAnimationFrame(frame);var t=ms/1000;if(!now)return;if(now.t0<0){now.t0=t;now.said=0;}
  x.setTransform(dpr,0,0,dpr,0,0);var u=t-now.t0,a=ss(.55,1.7,u);
  x.fillStyle='#f7f1e2';x.fillRect(0,0,W,H);
  if(old&&u<.7)scene(old,t,1-ss(0,.7,u));else old=null;
  if(a>0)scene(now,t,a);
  /* paper under the words and under the buttons */
  var g=x.createLinearGradient(0,H,0,H-(W>H?96:150));g.addColorStop(0,'rgba(247,241,226,.96)');g.addColorStop(.6,'rgba(247,241,226,.80)');g.addColorStop(1,'rgba(247,241,226,0)');x.fillStyle=g;x.fillRect(0,H-150,W,150);
  if(W<=H){g=x.createLinearGradient(0,0,0,H*.44);g.addColorStop(0,'rgba(247,241,226,.93)');g.addColorStop(.62,'rgba(247,241,226,.60)');g.addColorStop(1,'rgba(247,241,226,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.44);}
  tick(t,u);
}
var cueEl=$('#cue'),pips=all('#pips i');
function tick(t,u){
  var p=now,c0=lead(p),n=count(p,u),i,k=(u-c0)%CY,on='',j=Math.floor((u-c0)/CY);
  if(u>=c0-.1&&!(p.walk&&!p.stay&&u>c0+PRESSES*CY)){if(k<CY-LET-.5||k>CY-.1)on='press';else if(k>CY-LET-.05&&k<CY-1)on='let go';}
  if(on&&cueEl.textContent!==on)cueEl.textContent=on;cueEl.classList.toggle('on',!!on);if(p.cue){cueEl.style.left=p.cue[0]+'px';cueEl.style.top=p.cue[1]+'px';}
  for(i=0;i<4;i++)pips[i].classList.toggle('on',i<n);
  if(n>=2||u>c0+9){$('#lore').classList.add('on');$('#say').classList.add('told');}
  /* the next press is written a moment before it's due */
  var next=c0+p.n*CY;if(u>next-.35&&(p.stay||!p.walk||p.n<PRESSES)){ring(p,p.t0+next-t);p.n++;if(navigator.vibrate&&!calm.matches)setTimeout(function(){try{navigator.vibrate(18);}catch(e){}},Math.max(0,(p.t0+next-t)*1000));}
  if(p.walk&&!p.stay&&!p.ans&&u>c0+PRESSES*CY-1){p.ans=1;answer(p,.2);}
  if(p.walk&&!p.stay&&u>long(p))step();
}
/* ---- sound: one plucked string for every place, high at the top of your head and low at your feet. it bends when he presses */
var ac=null,out,room;
function sound(){
  if(ac){if(ac.state==='suspended')ac.resume();return;}
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=muted?0:.8;var lim=ac.createDynamicsCompressor();lim.threshold.value=-10;out.connect(lim);lim.connect(ac.destination);
  var n=Math.floor(ac.sampleRate*2.6),b=ac.createBuffer(2,n,ac.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c),l=0;for(var i=0;i<n;i++){var e=i/ac.sampleRate;l+=((Math.random()*2-1)-l)*.32;d[i]=l*Math.exp(-e*2.1)*Math.min(1,e/.012);}}
  room=ac.createConvolver();room.buffer=b;var w=ac.createGain();w.gain.value=.55;room.connect(w);w.connect(out);
  /* two low notes that fill as he lets go */
  [110,146.83,220].forEach(function(f,i){[-.17,.17].forEach(function(o){var s=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.type='sine';s.frequency.value=f*(1+o/100);g.gain.value=.017/(1+i*.5);l.frequency.value=.06+.02*i;lg.gain.value=.005;l.connect(lg);lg.connect(g.gain);s.connect(g);g.connect(out);s.start();l.start();});});
}
function bus(p){if(!p.bus&&ac){p.bus=ac.createGain();p.bus.connect(out);p.send=ac.createGain();p.send.gain.value=.8;p.bus.connect(p.send);p.send.connect(room);}return p.bus;}
var SC=[];for(var m_=26;m_<100;m_++)if([2,4,6,9,11].indexOf(m_%12)>=0)SC.push(m_);
function up(m,n){var i=0,b=99;SC.forEach(function(v,j){if(Math.abs(v-m)<b){b=Math.abs(v-m);i=j;}});return SC[i+n];}
function pluck(p,m,at,g,bend){
  if(!ac||!bus(p))return;var t=ac.currentTime+Math.max(.01,at),f0=440*Math.pow(2,(m-69)/12),low=Math.max(.32,Math.min(1.5,Math.pow(f0/220,.55))),k,cu=null;
  if(bend){cu=new Float32Array(64);for(k=0;k<64;k++){var s=k/63*(CY-LET+1.2);cu[k]=bend*100*ss(0,.85,s)*(1-ss(CY-LET,CY-LET+1.1,s));}}
  for(k=1;k<=9;k++){var f=f0*k*Math.sqrt(1+.00011*k*k);if(f>8000)break;var a=Math.pow(k,-1.05)*(Math.abs(Math.sin(Math.PI*k*.17))+.12)*Math.exp(-k*.12)*g,rate=(.48+.20*k)*low,T=Math.min(7,6.9/rate),o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f;if(cu)o.detune.setValueCurveAtTime(cu,t,CY-LET+1.2);
    e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(a,t+.005);e.gain.setTargetAtTime(0,t+.005,1/rate);o.connect(e);e.connect(p.bus);o.start(t);o.stop(t+T);}
}
function bell(p,m,at,g){if(!ac||!bus(p))return;var t=ac.currentTime+Math.max(.01,at),f=440*Math.pow(2,(m-69)/12);[[1,1,1],[2.002,.28,1.9],[3.01,.07,3.4]].forEach(function(h){var o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*h[0];e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*h[1],t+.004);e.gain.setTargetAtTime(0,t+.004,1/h[2]);o.connect(e);e.connect(p.bus);o.start(t);o.stop(t+5/h[2]+.5);});}
function hello(p){var m=ROOT[p.i];bell(p,m<76?m+12:m,1.1,.13);pluck(p,up(m,1),1.75,.20);pluck(p,m,2.45,.26);}
function ring(p,at){var m=ROOT[p.i],j=p.n;pluck(p,m,at,.38,up(m,1)-m);if(j%2)pluck(p,m>57?m-12:m>52?m-5:m,at+.02,.2);bell(p,up(m+12,j%2?2:0),at+CY-LET+.05,.07);if(j%4===2)[[3,1.6],[2,2.15],[1,2.85]].forEach(function(v){pluck(p,up(m,v[0]),at+v[1],.15);});}
function answer(p,at){var m=ROOT[p.i]+(ROOT[p.i]<72?12:0);(p.flip?[5,3,2,0]:[0,2,3,5]).forEach(function(s,k){bell(p,up(m,s),at+k*.46,.09);});}
function hush(p){if(p&&p.bus&&ac){var b=p.bus,s=p.send;b.gain.setTargetAtTime(0,ac.currentTime,.22);setTimeout(function(){b.disconnect();s.disconnect();},1600);}}
/* ---- going from one to the next */
function show(i,flip,walk){
  hush(now);old=now;if(old)old.t1=1;
  now={i:i,flip:!!flip,walk:walk||null,t0:-1,n:0,stay:false};var l=L[i];view.classList.toggle('flip',!!flip);
  $('#say').hidden=false;$('#pips').hidden=false;$('#done').hidden=true;$('#han').textContent=l.han;$('#name').textContent=l.name;$('#code').textContent=l.code;$('#where').textContent=flip?l.again:l.where;$('#lore').textContent=flip?l.lore2:l.lore;$('#lore').classList.remove('on');$('#say').classList.remove('told');measure();
  $('#live').textContent=l.name+'. '+(flip?l.again:l.where);
  $('#up').hidden=$('#down').hidden=!!walk;$('#up').disabled=i===0;$('#down').disabled=i===N-1;$('#flip').hidden=!!walk||i<4;$('#flip').textContent=flip?'first side':'other side';$('#hold').hidden=$('#skip').hidden=!walk;$('#hold').textContent='stay here';$('#send').hidden=!!walk;
  var a=$('#chart a[data-i="'+i+'"]');if(a)a.classList.add('been');
  paint(i);him(i);var nx=walk?walk.list[walk.at+1]:null;if(nx){paint(nx[0]);him(nx[0]);}else if(!walk&&i<N-1){him(i+1);}
  if(ac)hello(now);
}
function open(i,flip,walk,el){
  if(view.hidden){from=el||null;front.hidden=true;view.hidden=false;$('.back').hidden=true;size();if(!raf)raf=requestAnimationFrame(frame);}
  show(i,flip,walk);if(!walk&&location.hash!=='#'+L[i].id)history.pushState(null,'','#'+L[i].id);
}
function step(){var w=now.walk;w.at++;if(w.at>=w.list.length)return over(w);show(w.list[w.at][0],w.list[w.at][1],w);}
function over(w){
  var p=now;p.walk=null;p.stay=false;p.over=true;$('#say').hidden=true;$('#pips').hidden=true;cueEl.classList.remove('on');['up','down','flip','hold','skip','send'].forEach(function(k){$('#'+k).hidden=true;});
  var d=$('#done');d.hidden=false;d.textContent=w.both?'that’s all of you. it’s a nice place.':'that’s one side of you.';$('#live').textContent=d.textContent;if(!w.both){var f=$('#flip');f.hidden=false;f.textContent='now the other side';}
  [81,78,76,74,71,69,66,64,62,59,57,50].reverse().forEach(function(m,k){bell(p,m+(m<72?12:0),.2+k*.3,.06);});cancelAnimationFrame(raf);raf=requestAnimationFrame(rest);
}
/* the last one just sits there */
function rest(ms){raf=requestAnimationFrame(rest);var t=ms/1000,p=now;if(!p||!p.over)return;x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#f7f1e2';x.fillRect(0,0,W,H);p.t0=t-3;scene(p,t,1);var g=x.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,'rgba(247,241,226,.86)');g.addColorStop(1,'rgba(247,241,226,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.55);g=x.createLinearGradient(0,H,0,H-120);g.addColorStop(0,'rgba(247,241,226,.9)');g.addColorStop(1,'rgba(247,241,226,0)');x.fillStyle=g;x.fillRect(0,H-120,W,120);}
function walk(both,back){
  var l=[],i;for(i=0;i<N;i++)if(!back)l.push([i,false]);if(both||back)for(i=N-1;i>=0;i--)l.push([i,true]);sound();awake(true);cancelAnimationFrame(raf);raf=0;var w={list:l,at:0,both:!!(both||back)};
  if(view.hidden)open(l[0][0],l[0][1],w,document.activeElement);else{show(l[0][0],l[0][1],w);}if(!raf)raf=requestAnimationFrame(frame);
}
function shut(back){if(view.hidden)return;hush(now);now=old=null;cancelAnimationFrame(raf);raf=0;awake(false);view.hidden=true;front.hidden=false;$('.back').hidden=false;if(back&&location.hash)history.pushState(null,'',location.pathname+location.search);if(from&&from.focus)from.focus({preventScroll:true});from=null;}
function awake(on){try{if(on&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){wake=w;},function(){});else if(!on&&wake){wake.release();wake=null;}}catch(e){}}
/* ---- fingers */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;var i=L.map(function(l){return l.id;}).indexOf(a.getAttribute('href').slice(1));if(i<0)return;e.preventDefault();sound();open(i,false,null,a);stage.scrollIntoView({block:'start'});$('#name').focus({preventScroll:true});});
$('#one').addEventListener('click',function(){walk(false);});$('#two').addEventListener('click',function(){walk(true);});
$('#close').addEventListener('click',function(){shut(true);});
$('#up').addEventListener('click',function(){sound();open(now.i-1,now.flip);});$('#down').addEventListener('click',function(){sound();open(now.i+1,now.flip);});
$('#flip').addEventListener('click',function(){sound();if(now.over)walk(false,true);else show(now.i,!now.flip);});
$('#skip').addEventListener('click',step);
$('#hold').addEventListener('click',function(){var p=now;p.stay=!p.stay;this.textContent=p.stay?'keep going':'stay here';if(!p.stay)step();});
$('#mute').addEventListener('click',function(){muted=!muted;this.setAttribute('aria-pressed',muted);this.textContent=muted?'sound on':'sound off';if(ac)out.gain.setTargetAtTime(muted?0:.8,ac.currentTime,.08);else if(!muted)sound();});
$('#send').addEventListener('click',function(){var l=L[now.i],b=this,u='https://pointcast.xyz/pray/places/#'+l.id,s=l.name+'. '+l.lore;if(navigator.share)navigator.share({title:l.name,text:s,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(s+' '+u).then(function(){b.textContent='copied';setTimeout(function(){b.textContent='send it';},1600);},function(){});});
document.addEventListener('keydown',function(e){if(view.hidden||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Escape')shut(true);else if(!now.over&&(e.key==='ArrowDown'||e.key==='ArrowRight')){e.preventDefault();if(now.walk)step();else if(now.i<N-1)open(now.i+1,now.flip);}else if(!now.over&&!now.walk&&(e.key==='ArrowUp'||e.key==='ArrowLeft')&&now.i>0){e.preventDefault();open(now.i-1,now.flip);}});
addEventListener('resize',function(){if(!view.hidden)size();});
var away=0;
document.addEventListener('pray:visibility',function(){if(!window.PrayQuiet.active){away=performance.now()/1000;if(ac)ac.suspend();}else{if(away&&now&&now.t0>0)now.t0+=performance.now()/1000-away;away=0;if(ac)ac.resume();if(now&&now.walk)awake(true);}});
function route(){var i=L.map(function(l){return l.id;}).indexOf(location.hash.slice(1));if(i>=0)open(i,false);else shut(false);}
addEventListener('popstate',route);if(location.hash.length>1){route();if(!view.hidden){scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0);});}}
})();
