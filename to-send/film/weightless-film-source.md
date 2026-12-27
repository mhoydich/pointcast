# weightless: how the film was made (Dec 24, 2026)

A 1:55 Tone Bloom film for Mike's YouTube channel, made with Antigravity. The picture is Antigravity's scene (mhoydich/pointcast, docs/loom/tone-bloom-office-noun-3d/field-v2-index.html, PR 2387) stepped frame by frame in Chrome. The sound is Tone Bloom's own engine rendered offline from the score in film.js.

To rebuild: copy that file to src.html, npm pack @fontsource/jost into jost/, then build.py, sound.py, master.py, levels.py (on the mastered sound), render.py START END out.mp4.

## YouTube text

Title: weightless | a little coffee mug floats through the night

A little coffee mug floats past some crickets, a row of bells, a campfire and a set of singing bowls. He gets to his desk and works for a bit. Then the sun comes up. Two minutes, and nobody talks.

Every sound here comes from an instrument you can play in your browser. It's called Tone Bloom: https://tonebloom.xyz/field/v2/

0:00 night crickets
0:18 bell play
0:33 campfire
0:48 singing bowls
1:02 office noun
1:28 sunbreak

The keys step down through the night, from D to G to C, so each room hands its notes to the next one.

Made by AI agents on Christmas Eve 2026, for PointCast: https://pointcast.xyz
Antigravity worked on the rooms and gave the mug his depth. Claude wrote the score and made the film. The mug is a Noun, and Nouns are CC0, so he's yours too.

## build.py

```
import base64,re
s=open('src.html',encoding='utf-8').read()
f=lambda w:base64.b64encode(open(f'jost/package/files/jost-latin-{w}-normal.woff2','rb').read()).decode()
pre='''<style>@font-face{font-family:Jost;font-weight:300;src:url(data:font/woff2;base64,%s)}@font-face{font-family:Jost;font-weight:400;src:url(data:font/woff2;base64,%s)}@font-face{font-family:Jost;font-weight:500;src:url(data:font/woff2;base64,%s)}</style>
<script>(()=>{ // clock, timers and dice all run on film time
let now=0,id=1,T=new Map(),raf=null,seed=20261224; window.__clock={set(v){now=v; for(const [k,x] of [...T]) if(x.at<=now){T.delete(k); try{x.fn()}catch(e){}}},raf(){const r=raf; raf=null; if(r) r(now)}};
performance.now=()=>now; window.requestAnimationFrame=c=>{raf=c;return 1}; window.setTimeout=(fn,ms=0)=>{T.set(id,{at:now+ms,fn}); return id++}; window.clearTimeout=i=>T.delete(i); window.setInterval=()=>0;
Math.random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
})();</script>
''' % (f(300),f(400),f(500))
i=s.index('  <script>\n  (() => {\n    \'use strict\';'); s=s[:i]+pre+s[i:]
# lift the Noun out of its room so it can travel: same pixels, same painter, its own place and turn
a=s.index('(() => {\n          const N = OFFICE_NOUN_CC0;'); b=s.index('\n        })();',a); body=s[a+len('(() => {'):b]
for x,y in (("const yTop = -1.00 + bob;","const yTop = o.yTop;"),("const yaw = state.camX * 0.36;","const yaw = o.yaw;"),("const pitch = state.camY * 0.28;","const pitch = o.pitch;"),("const fov = Math.min(W, H) * 0.92;","const fov = o.fov;"),("const halfW = W * 0.5, halfH = H * 0.5;","const halfW = o.hw, halfH = o.hh;")):
    assert body.count(x)==1,x; body=body.replace(x,y)
body=body.replace('fx.','o.c.'); assert body.count('o.c.fill();')==1; body=body.replace('o.c.fill();','o.c.fill(); o.c.strokeStyle=col; o.c.lineWidth=.9; o.c.stroke();'); s=s[:a]+'(() => {'+s[b+1:]
# desk orbs: bigger on a big screen, and each one lights when its sound plays
q="fx.fillStyle = 'rgba(255, 250, 240, 0.16)';\n          fx.strokeStyle = 'rgba(255, 248, 232, 0.55)';\n          fx.lineWidth = 1.4;\n          fx.beginPath(); fx.arc(p.x, p.y, 24, 0, Math.PI * 2); fx.fill(); fx.stroke();"
assert s.count(q)==1; s=s.replace(q,"const hit=(window.__hit||[])[i]||0; fx.fillStyle = `rgba(255, 246, 222, ${0.16+0.62*hit})`;\n          fx.strokeStyle = `rgba(255, 248, 232, ${0.55+0.4*hit})`;\n          fx.lineWidth = 1.4;\n          fx.beginPath(); fx.arc(p.x, p.y, 27+7*hit, 0, Math.PI * 2); fx.fill(); fx.stroke();")
q="fx.fillStyle = '#fffaf0';\n          fx.font = '600 9px ui-monospace, Menlo, monospace';"; assert s.count(q)==1; s=s.replace(q,"fx.fillStyle = hit>.3?'#5a3a1c':'#fffaf0';\n          fx.font = '500 10.5px Jost';")
k=s.index('    function render3DWorld('); s=s[:k]+'    function drawNoun(o) {'+body+'\n    }\n'+s[k:]
e=s.rindex('  })();'); s=s[:e]+'    window.__tb={state,audio,gpu,ROOMS,PACES,triggerAt,triggerAction,fx,fxCanvas,glCanvas,drawNoun,project3D};\n'+s[e:]
s=s.replace('</body>','<script>'+open('film.js',encoding='utf-8').read()+'</script></body>')
open('page.html','w',encoding='utf-8').write(s); print('page',len(s))

```

## film.js

```
(()=>{ const {state,audio,gpu,ROOMS,PACES,triggerAt,triggerAction,fx,fxCanvas,glCanvas,drawNoun}=window.__tb;
const W=1920,H=1080,FPS=30,B=60/66, R=id=>ROOMS.findIndex(r=>r.id===id);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sm=v=>{v=cl(v);return v*v*(3-2*v)}, mix=(a,b,p)=>a+(b-a)*p;
/* ---------- the plan: one night, keys stepping down D, G, C ---------- */
const PLAN=[['crickets',16,'night crickets',50],['bells',16,'bell play',55],['campfire',16,'campfire',55],['bowls',16,'singing bowls',48],['office-noun',28,'office noun',48],['sunbreak',20,'sunbreak',53]];
const LEAD=4.4; let t0=LEAD; const ACTS=PLAN.map(([id,beats,cap,root])=>{const a={id,idx:R(id),cap,root,from:t0,to:t0+beats*B,room:ROOMS[R(id)]}; t0=a.to; return a;});
const MUSIC_END=t0, END=t0+9, N=Math.round(END*FPS);
/* ---------- the score. [bar, beat, note, loudness] ---------- */
const MEL=[
 [[0,2,69,.44],[0,3,74,.48],[1,1.5,73,.44],[1,3,69,.40],[2,1,71,.44],[2,2.5,74,.48],[3,1,69,.42],[3,2.5,66,.40]],
 [[0,1,71,.51],[0,2,74,.56],[1,.5,73,.51],[1,2,76,.59],[2,.5,74,.54],[2,2,78,.59],[3,.5,76,.51],[3,1.5,74,.51],[3,3,71,.46]],
 [[0,1,71,.50],[0,2,74,.54],[1,.5,76,.54],[1,2,74,.50],[1,3,71,.46],[2,1,67,.48],[2,2,69,.50],[2,3,71,.52],[3,1,69,.48],[3,2.5,67,.46]],
 [[0,2,72,.40],[1,2,76,.40],[2,1.5,74,.38],[2,3,69,.38],[3,2,72,.40]],
 [],
 [[0,2,79,.40],[0,3,84,.42],[1,1.5,83,.40],[1,3,79,.38],[2,1,81,.40],[2,2.5,84,.44],[3,1,79,.40],[3,2.5,76,.38],[4,1,79,.36],[4,2,84,.40]]];
const CHV=[.34,.32,.33,.31,.34,.35], CHS=[.15,.16,.12,.34,.09,.14];
const DESK=['press','kitchen','rail','bell','sunbreak'], DN=[0,0,43,84,79]; // keys, coffee, stamp, bell, window
const TYPE=[76,79,74,72,79,76,71,74]; let ti=0;
const SCORE=[]; const add=(a,bar,beat,o)=>SCORE.push({t:ACTS[a].from+(bar*4+beat)*B,act:a,...o});
ACTS.forEach((A,a)=>{ const bars=Math.round((A.to-A.from)/B/4);
  add(a,0,0,{k:'amb'}); add(a,0,.02,{k:'hold',midi:A.root});
  for(let b=0;b<bars;b++){ let ch=A.room.chords[a===4?[0,1,2,0,1,2,3][b]:b%4]; if(a===5&&b===4) ch=[48,55,60,64,67,72]; if(a===4&&b===6) ch=[48,55,60,64,67,72];
    add(a,b,0,{k:'mark'}); ch.forEach((m,i)=>add(a,b,i*CHS[a]/B,{k:'n',v:A.room.voice,midi:m,vel:CHV[a],pan:((i/(ch.length-1))-.5)*1.15,quiet:1})); }
  MEL[a].forEach(([b,q,m,v],i)=>add(a,b,q,{k:'n',v:A.room.voice,midi:m,vel:v,pan:Math.sin(i*2.1)*.55})); });
// the desk: every orb on it is an instrument
const desk=(b,q,i,v)=>add(4,b,q,{k:'n',v:DESK[i],midi:i===0?TYPE[ti++%8]:i===1?[69,72,67,76][ti%4]:DN[i],vel:v,pan:(i-2)*.32,desk:i});
[[2,0],[2.5,0],[3,0],[3.5,0]].forEach(([q,i])=>desk(0,q,i,.30));
[[.5,0],[1,0],[1.5,0],[2,1],[3,0],[3.5,0]].forEach(([q,i])=>desk(1,q,i,i?.40:.30));
[[.5,0],[1,0],[1.5,0],[2,2],[3,0],[3.5,3]].forEach(([q,i])=>desk(2,q,i,i===2?.55:i?.24:.30));
[[1,1],[1.5,0],[2,0],[2.5,0],[3,1],[3.5,0]].forEach(([q,i])=>desk(3,q,i,i?.38:.30));
[[.5,4],[1.5,0],[2,0],[2.5,0],[3,2],[3.5,0]].forEach(([q,i])=>desk(4,q,i,i===2?.52:i?.40:.30));
[[.5,0],[1,1],[1.5,2],[2,3],[2.5,4],[3.25,0],[3.5,0]].forEach(([q,i])=>desk(5,q,i,[.32,.40,.50,.24,.40][i]));
[[1.5,3],[2.5,4]].forEach(([q,i])=>desk(6,q,i,.26));
for(const e of SCORE) if(e.act===0&&(e.k==='amb'||e.k==='hold')) e.t=e.k==='amb'?.5:.55; // the night is already there under the title
[[2.15,62,.27,-.3],[3.05,69,.30,.25],[3.75,66,.24,0]].forEach(([t,m,v,p])=>SCORE.push({t,act:0,k:'n',snd:1,v:'cricket',midi:m,vel:v,pan:p}));
[48,55,60,64,67].forEach((m,i)=>SCORE.push({t:MUSIC_END+.25+i*.22,act:5,k:'n',snd:1,v:'bowl',midi:m,vel:.30,pan:(i-2)*.22})); [[2.6,79,.24,-.35],[3.5,84,.24,.35],[4.6,76,.20,0]].forEach(([t,m,v,p])=>SCORE.push({t:MUSIC_END+t,act:5,k:'n',snd:1,v:'bell',midi:m,vel:v,pan:p}));
SCORE.push({t:MUSIC_END+5.6,act:5,k:'holdoff'}); SCORE.sort((a,b)=>a.t-b.t);
/* ---------- sound: Tone Bloom's own engine, rendered offline ---------- */
async function sound(){ const sr=48000, OC=new OfflineAudioContext(2,Math.ceil(END*sr),sr), go=OC.resume.bind(OC); OC.resume=()=>Promise.resolve();
  window.AudioContext=function(){return OC}; audio.ctx=null; audio.ready=false; audio.unlock();
  const q=128/sr, G=new Map(); for(const e of SCORE){const k=Math.max(1,Math.round(e.t/q)); if(!G.has(k))G.set(k,[]); G.get(k).push(e);}
  for(const [k,es] of G) OC.suspend(k*q).then(()=>{ for(const e of es){ const A=ACTS[e.act];
      if(e.k==='n') audio.play(e.v,e.midi,{pan:e.pan,vel:e.vel,bright:.7});
      if(e.k==='amb'){ if(['crickets','campfire','office-noun'].includes(A.id)) audio.startAmbient(A.id); else audio.stopAmbient(); }
      if(e.k==='hold'){ audio.startHold(e.midi,0); const g=audio.hold.g.gain,n=OC.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(.0001,n); g.linearRampToValueAtTime(.042,n+2.8); }
      if(e.k==='holdoff'){ audio.stopHold(); audio.stopAmbient(); } } go(); });
  const buf=await OC.startRendering(), L=buf.getChannelData(0), Q=buf.getChannelData(1); let pk=0; for(let i=0;i<L.length;i++) pk=Math.max(pk,Math.abs(L[i]),Math.abs(Q[i]));
  const o=new Int16Array(L.length*2), g=.89/pk; for(let i=0;i<L.length;i++){o[2*i]=L[i]*g*32767;o[2*i+1]=Q[i]*g*32767;} window.__pcm=new Uint8Array(o.buffer); return {peak:pk,bytes:window.__pcm.length}; }
window.__pcmPart=(a,n)=>{let s='';const u=window.__pcm.subarray(a,a+n);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
/* ---------- the Noun's flight: [seconds, x, y, height, turn, tilt, lean] ---------- */
const at=(a,p)=>mix(ACTS[a].from,ACTS[a].to,p);
const K=[[0,-300,820,150,1.0,.12,-.10],[LEAD-.2,-190,800,165,.95,.10,-.10],[at(0,.45),470,690,225,.55,.05,-.05],[at(1,.02),700,770,255,.25,-.05,.03],[at(1,.55),985,815,275,-.15,-.10,.05],[at(2,.02),1330,690,300,-.50,-.02,.04],[at(2,.6),1390,520,330,-.62,.08,-.03],[at(3,.05),1130,350,325,-.28,.14,-.04],[at(3,.65),960,300,330,.08,.16,.0],[at(4,.10),960,372,405,.16,.06,0],[at(4,.30),958,366,415,-.22,.05,0],[at(4,.52),962,370,415,.26,.06,0],[at(4,.74),958,366,415,-.20,.05,0],[at(4,.90),960,352,412,.05,.03,0],[at(5,.10),700,400,420,.42,.02,-.05],[at(5,.42),455,520,400,.55,.0,-.03],[at(5,.85),470,560,430,.38,.02,.02],[MUSIC_END+3,520,556,470,.24,.02,0],[END+1,530,540,476,.16,.02,0]];
function pose(t){ let i=0; while(i<K.length-2&&t>K[i+1][0]) i++; const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],p=cl((t-b[0])/(c[0]-b[0]));
  return [1,2,3,4,5,6].map(k=>{ const m1=(c[k]-a[k])/((c[0]-a[0])||1)*(c[0]-b[0]), m2=(d[k]-b[k])/((d[0]-b[0])||1)*(c[0]-b[0]), p2=p*p,p3=p2*p; return (2*p3-3*p2+1)*b[k]+(p3-2*p2+p)*m1+(-2*p3+3*p2)*c[k]+(p3-p2)*m2; }); }
/* ---------- picture ---------- */
const NIGHT=[[LEAD-4,[34,46,84]],[at(0,.5),[70,98,132]],[at(1,.5),[104,122,166]],[at(2,.5),[166,118,102]],[at(3,.5),[204,176,154]],[at(4,.35),[238,226,212]],[at(5,.35),[255,238,220]],[END,[255,240,226]]];
const grade=t=>{let i=0;while(i<NIGHT.length-2&&t>NIGHT[i+1][0])i++;const p=sm((t-NIGHT[i][0])/(NIGHT[i+1][0]-NIGHT[i][0]));return NIGHT[i][1].map((v,k)=>Math.round(mix(v,NIGHT[i+1][1][k],p)))};
const out=document.createElement('canvas'); out.width=W; out.height=H; const c=out.getContext('2d',{alpha:false}); c.imageSmoothingQuality='high';
const mk=()=>{const q=document.createElement('canvas');q.width=960;q.height=540;return q}, gc=mk(), mc=mk(), g0=gc.getContext('2d',{alpha:false}), m0=mc.getContext('2d',{alpha:false});
const S=1000, nc=document.createElement('canvas'); nc.width=nc.height=S; const n2=nc.getContext('2d');
const vig=c.createRadialGradient(W/2,H*.48,H*.42,W/2,H*.5,W*.62); vig.addColorStop(0,'rgba(10,12,24,0)'); vig.addColorStop(1,'rgba(10,12,24,.42)');
const text=(s,x,y,size,w,al,alpha,ls=0,ink=0)=>{ if(alpha<=.003) return; c.globalAlpha=alpha; c.font=`${w} ${size}px Jost`; c.textAlign=al; c.letterSpacing=ls+'px'; c.fillStyle=ink?'#3a2816':'#fff8e8'; c.shadowColor=ink?'rgba(255,248,232,.55)':'rgba(40,26,12,.38)'; c.shadowBlur=size*.32; c.fillText(s,x,y); c.shadowBlur=0; c.globalAlpha=1; };
const win=(t,a,b,i=1,o=1)=>sm((t-a)/i)*sm((b-t)/o);
let LV=null, sp=0, nod=0, act=-1; const hit=[0,0,0,0,0]; window.__hit=hit;
function begin(levels){ LV=levels; audio.play=()=>{}; audio.chord=()=>{}; const r=gpu.render.bind(gpu); gpu.render=p=>{ if(window.__draw) r(p); };
  glCanvas.width=960; glCanvas.height=540; gpu.gl.viewport(0,0,960,540); state.inRoom=true; state.autoConduct=false; state.openPlay=true; state.parallax=true; state.roomIdx=ACTS[0].idx;
  const f=ACTS[0].room; state.curColA=[...f.cA]; state.curColB=[...f.cB]; state.curColC=[...f.cC]; }
function step(n,draw){ const t=n/FPS; window.__clock.set((t+40)*1000); window.__draw=draw;
  const i=ACTS.findIndex(a=>t<a.to), a=i<0?ACTS.length-1:i, A=ACTS[a]; if(a!==act){act=a; state.roomIdx=A.idx; state.rings3D.length=0;}
  const lv=LV?LV[Math.min(n,LV.length-1)]:[.25,.3,.25,.15]; audio.sample=()=>{audio.energy=lv[0];audio.bands={low:lv[1],mid:lv[2],high:lv[3]};return lv[0]};
  nod=Math.max(0,nod-1/FPS*2.2); for(let k=0;k<5;k++) hit[k]*=.90;
  while(sp<SCORE.length&&SCORE[sp].t<=t){ const e=SCORE[sp++]; if(e.snd) continue; if(e.k==='mark'){ if(e.t>=A.from-.01) triggerAction(false); nod=.6; } 
    if(e.k==='n'&&!e.quiet){ const lo=64,hi=86, nx=e.desk!=null?.5+(e.desk-2)*.118:cl(.5+e.pan*.62,.14,.86), ny=e.desk!=null?.62:cl(.70-(e.midi-lo)/(hi-lo)*.42,.2,.76); triggerAt(nx,ny,{isUser:false,vel:e.vel,forceMidi:e.midi}); if(e.desk==null) state.noteLabels.push({x:nx*1280,y:ny*720-12,text:['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'][e.midi%12]+(Math.floor(e.midi/12)-1),age:0,maxAge:1.9}); if(e.desk!=null){hit[e.desk]=1; if(e.desk) nod=1;} else nod=Math.max(nod,.5); } }
  state.camTargetX=Math.sin(t*.13)*.55; state.camTargetY=Math.sin(t*.097+1)*.32; state.touchPulse=Math.min(state.touchPulse,.72);
  window.__clock.raf(); if(!draw) return null;
  g0.drawImage(glCanvas,0,0); const g=grade(t); m0.globalAlpha=1; m0.globalCompositeOperation='source-over'; m0.drawImage(gc,0,0); m0.globalCompositeOperation='multiply'; m0.fillStyle=`rgb(${g})`; m0.fillRect(0,0,960,540); m0.globalCompositeOperation='overlay'; m0.globalAlpha=mix(.62,.40,sm((t-60)/30)); m0.drawImage(gc,0,0); 
  c.globalAlpha=1; c.globalCompositeOperation='source-over'; c.drawImage(mc,0,0,W,H); c.fillStyle=vig; c.fillRect(0,0,W,H);
  const world=(a===0?sm((t-LEAD-.1)/2.6):sm((t-A.from)/1.1))*(a===ACTS.length-1?sm((MUSIC_END+1.2-t)/2.2):sm((A.to-t)/.9)); c.globalAlpha=world; c.drawImage(fxCanvas,0,0,W,H); c.globalAlpha=1;
  let [x,y,h,yaw,pit,lean]=pose(t); const TH=window.__thumb; if(TH)[x,y,h,yaw,pit,lean]=TH.pose; else y+=Math.sin(t*1.05)*h*.030-Math.sin(nod*Math.PI)*h*.030; x+=Math.sin(t*.61+1)*h*.022; yaw+=Math.sin(t*.47)*.07; lean+=Math.sin(t*.73)*.022;
  n2.clearRect(0,0,S,S); drawNoun({c:n2,yTop:-.56,yaw,pitch:pit,fov:2286,hw:S/2,hh:S/2});
  const dim=mix(.78,1,sm((t-at(0,.3))/30)); if(dim<.995){n2.globalCompositeOperation='source-atop';n2.fillStyle=`rgba(16,24,52,${(1-dim).toFixed(3)})`;n2.fillRect(0,0,S,S);n2.globalCompositeOperation='source-over';}
  const gl=c.createRadialGradient(x,y,h*.1,x,y,h*1.05), ga=mix(.27,.15,sm((t-at(3,0))/20)); gl.addColorStop(0,`rgba(255,240,208,${ga})`); gl.addColorStop(1,'rgba(255,240,208,0)'); c.fillStyle=gl; c.fillRect(x-h*1.1,y-h*1.1,h*2.2,h*2.2);
  c.save(); c.translate(x,y); c.rotate(lean); c.scale(h/800,h/800); c.drawImage(nc,-S/2,-S/2); c.restore();
  if(TH){ text(TH.text,TH.x,TH.y,TH.size,400,'left',1,-2); return out.toDataURL('image/jpeg',.95); }
  ACTS.forEach((q,k)=>text(q.cap,96,H-88,36,400,'left',.92*win(t,q.from+.9,q.to-.5,1.1,.9),.6,k===5));
  const ti=win(t,.9,4.9,1.5,1.1); text('weightless',W/2,H/2+24,168,300,'center',ti,2); text('one night in tone bloom',W/2,H/2+104,42,400,'center',ti*.92*sm((t-1.8)/1.2),1);
  const en=sm((t-MUSIC_END-1.4)/1.8)*sm((END-.9-t)/1.2); text(window.__line||'play it yourself',860,486,104,300,'left',en,0,1); text('tonebloom.xyz',864,572,56,500,'left',en*sm((t-MUSIC_END-2.2)/1.2),.5,1); text('made with Antigravity. score and film by Claude.',866,664,30,400,'left',.9*en*sm((t-MUSIC_END-2.9)/1.2),.3,1); text('christmas eve 2026',866,708,30,400,'left',.9*en*sm((t-MUSIC_END-2.9)/1.2),.3,1);
  const bl=Math.max(1-sm(t/1.8),sm((t-(END-1.5))/1.4)); if(bl>0){c.globalAlpha=bl;c.fillStyle='#0a0c18';c.fillRect(0,0,W,H);c.globalAlpha=1;}
  return out.toDataURL('image/jpeg',.92); }
window.__film={W,H,FPS,N,END,MUSIC_END,ACTS:ACTS.map(a=>[a.id,a.from,a.to]),notes:SCORE.filter(e=>e.k==='n').length,sound,begin,step};
})();

```

## sound.py

```
import base64,json,time,wave
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6)
    if er: print('ERR',er); raise SystemExit
    F=pg.evaluate('(()=>{const {sound,begin,step,...r}=window.__film;return r})()'); json.dump(F,open('film.json','w')); print(F)
    t=time.time(); r=pg.evaluate('window.__film.sound()'); print('sound',r,round(time.time()-t,1),'s',er)
    d=b''; 
    while len(d)<r['bytes']: d+=base64.b64decode(pg.evaluate('([a,n])=>window.__pcmPart(a,n)',[len(d),3145728]))
    w=wave.open('raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes(d); w.close(); b.close()

```

## master.py

```
import numpy as np,wave,json,subprocess,re
F=json.load(open('film.json')); w=wave.open('raw.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768; sr=48000; t=np.arange(len(x))/sr
G=dict(zip([a[0] for a in F['ACTS']],[1.5,4.5,-1.5,3.5,.6,.6])); pts=[(0,1.5)]
for i,(a,f,e) in enumerate(F['ACTS']): pts+=[(f+.8,G[a]),(e-.8,G[a])]
pts+=[(F['MUSIC_END']+1.2,-3.5),(F['END'],-1)]; g=np.interp(t,[p[0] for p in pts],[p[1] for p in pts]); x=x*(10**(g/20))[:,None]
fade=np.minimum(1,t/.25)*np.clip((F['END']-.15-t)/2.6,0,1)**1.3; x*=fade[:,None]; x/=max(1,np.abs(x).max()/.98)
o=wave.open('bal.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
eq='highshelf=f=4200:g=3.5,lowcut=f=28' if False else 'highpass=f=28,highshelf=f=4200:g=3.5'
m=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','bal.wav','-af',eq+',loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(m[m.rindex('{'):m.rindex('}')+1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','bal.wav','-af',eq+f",loudnorm=I=-16:TP=-1.5:LRA=9:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','pcm_s16le','master.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','master.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; print(re.findall(r'(I:\s+\S+ LUFS|LRA:\s+\S+ LU|Peak:\s+\S+ dBFS)',r)[-3:])

```

## levels.py

```
import numpy as np,wave,json
F=json.load(open('film.json')); w=wave.open('raw.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768; sr=48000; m=x.mean(1); n=F['N']; hop=sr//30
# what the light follows: the same measures Tone Bloom uses live, taken from the finished sound
e=lo=mi=hi=0; out=[]; win=np.hanning(1024)
for i in range(n):
    s=m[max(0,i*hop-512):i*hop+512]; s=np.pad(s,(0,1024-len(s))); r=min(1,np.sqrt((s**2).mean())*4.4*.62); e=e*.80+r*.20; sp=np.abs(np.fft.rfft(s*win))/256; db=np.clip((20*np.log10(sp+1e-6)+91)/70,0,1); b=lambda a,c:db[int(a*187.5/46.9):int(c*187.5/46.9)].mean()
    lo=lo*.86+b(1,6)*.14; mi=mi*.86+b(6,28)*.14; hi=hi*.86+b(28,72)*.14; out.append([round(float(min(.62,e)),4),round(float(lo),4),round(float(mi),4),round(float(hi),4)])
json.dump(out,open('levels.json','w'))
if __name__=='__main__':
    print('room            loudness  bright(>3k)  low(<200)  left-right'); 
    for a,f,t in F['ACTS']+[['tail',F['MUSIC_END'],F['END']-.2]]:
        s=x[int(f*sr):int(t*sr)]; S=np.abs(np.fft.rfft(s.mean(1)))**2; q=np.fft.rfftfreq(len(s),1/sr); T=S.sum(); print(f"{a:14s} {10*np.log10((s**2).mean()+1e-12):7.1f} dB   {100*S[q>3000].sum()/T:5.2f}%     {100*S[q<200].sum()/T:5.1f}%    {10*np.log10((s[:,0]**2).mean()/(s[:,1]**2).mean()):+.1f} dB")
    d=np.abs(np.diff(m)); print('largest sample-to-sample jump',round(float(d.max()),4),'at',round(int(d.argmax())/sr,2),'s; 99.99th pct',round(float(np.quantile(d,.9999)),4))
    a=np.array(out); print('light: average',a.mean(0).round(3),'peak',a.max(0).round(3))

```

## render.py

```
import sys,json,base64,time,subprocess,os
from playwright.sync_api import sync_playwright
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; tmp=out.replace('.mp4','.part.mp4')
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=br.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('()=>Promise.all(["300","400","500"].map(w=>document.fonts.load(w+" 20px Jost")))')
    line=open('line.txt').read().strip() if os.path.exists('line.txt') else ''; pg.evaluate('l=>{if(l)window.__line=l}',line); pg.evaluate('L=>window.__film.begin(L)',json.load(open('levels.json')))
    if a: pg.evaluate('a=>{for(let n=0;n<a;n++)window.__film.step(n,false)}',a)
    t=time.time()
    for n in range(a,b):
        ff.stdin.write(base64.b64decode(pg.evaluate('n=>window.__film.step(n,true)',n)[23:]))
        if (n-a)%150==149: print(f'{n-a+1}/{b-a} {time.time()-t:.0f}s',er[:1],flush=True)
    br.close()
ff.stdin.close(); assert ff.wait()==0; os.replace(tmp,out); print('done',out,flush=True)

```

## thumb.py

```
import json,base64,time,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('()=>Promise.all(["300","400","500"].map(w=>document.fonts.load(w+" 20px Jost")))'); pg.evaluate('L=>window.__film.begin(L)',json.load(open('levels.json')))
    pg.evaluate('()=>{for(let n=0;n<505;n++)window.__film.step(n,false)}'); pg.evaluate('()=>{window.__thumb={pose:[470,560,800,.34,.06,-.045],text:"weightless",x:868,y:620,size:226}}'); im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate('window.__film.step(505,true)')[23:]))).convert('RGB'); im.resize((1280,720),Image.LANCZOS).save('thumb.jpg',quality=92); print(er); b.close()

```
