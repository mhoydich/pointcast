/* He heard the gate. A key turns, a terrier brings what he can carry, and a
 * letter goes on the mat. By Codex for pointcast.xyz/welcomehome/, December 2026.
 * The names and the line travel in the fragment. The quiet entrance has its own ending. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('#step'),D=$('dialog'),nav=$('nav'),F=$('#film'),info=$('#status');
const es=/^es\b/i.test(document.documentElement.lang),lex=new Map(`
pointcast|pointcast
he heard the gate.|te oyó llegar.
sound is off|sin sonido
sound is on|con sonido
write a letter|escribe
a green door with a warm pane of glass.|una puerta verde con luz detrás del vidrio.
on the step|en el escalón
just the letter, please.|solo la carta, gracias.
a letter on the mat.|una carta en el tapete.
for|para
your line|tu mensaje
up to 80 letters.|hasta 80 letras.
from|de
his name, if you like|su nombre, si quieres
up to 12 letters.|hasta 12 letras.
if they've lost a dog lately, there's a gentler one.|si hace poco perdió a un perro, hay una opción más suave.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
the porch lamp is on.|la luz de la entrada está encendida.
turn the key.|gira la llave
two ears.|dos orejas.
a nose against the glass.|una nariz contra el vidrio.
the door gives.|cede la puerta.
he sits very straight.|se sienta muy derecho.
all four feet.|las cuatro patas.
around he goes.|da una vuelta.
one slipper.|una pantufla.
the whole cushion.|el cojín entero.
rub his belly|dale mimos
let him up|déjalo ir
paws in the air.|las patas al aire.
take the letter|abre la carta
down the rug and back.|va y viene por la alfombra.
an envelope, very carefully.|un sobre, con mucho cuidado.
fold the letter|dóblala
his whole weight.|con todo su peso.
a pair of ears moves behind the glass.|dos orejas se mueven detrás del vidrio.
the green door swings inward.|la puerta verde se abre hacia dentro.
a cream terrier sits upright on the rug.|un terrier color crema está sentado en la alfombra.
the terrier leaps, ears flying.|el terrier salta con las orejas al aire.
the terrier spins on the floorboards.|el terrier gira sobre el piso de madera.
a slipper in his teeth.|lleva una pantufla entre los dientes.
he backs up with a cushion bigger than he is.|retrocede con un cojín más grande que él.
he lies on his back with a paw bent.|está panza arriba con una pata doblada.
the rug through the open door.|la alfombra tras la puerta abierta.
he carries a blank envelope in his front teeth.|lleva un sobre sin escribir entre los dientes.
an open letter on the mat.|una carta abierta sobre el tapete.
he leans to the left with his eyes shut.|se apoya hacia la izquierda con los ojos cerrados.
the kettle’s on. come in.|ya está el té. pasa.
a name for each end of the letter, please.|pon un nombre al principio y otro al final.
up to 32 letters in each name.|hasta 32 letras por nombre.
a line for the letter, please.|escribe algo en la carta.
a little shorter for the link.|un poco más corto para el enlace.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
the picture hasn’t arrived. you can carry on.|la imagen no llegó. puedes seguir.
sound couldn’t start.|no se pudo activar el sonido.
video isn’t available here. the link works.|aquí no se puede hacer el video. el enlace funciona.
the film needs its paintings. try again?|faltan pinturas para el video. ¿otra vez?
the link still works.|el enlace sigue funcionando.
try again|reintenta
send the video|enviar video
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
Jo|Jo
Sam|Sam
`.trim().split('\n').map(row=>row.split('|')));
const tr=s=>es?(lex.get(s)??s):s, TAU=2*Math.PI,clip=x=>Math.max(0,Math.min(1,x));
const smooth=x=>clip(x)**2*(3-2*clip(x)),mix=(a,b,u)=>a+(b-a)*u;
const photos={step:'shut',opening:'open',letter:'letter'},poses=['good','leap','spin','slipper','cushion','belly','letter-dog','done'];
const next={step:'opening',opening:'good',good:'leap',leap:'spin',spin:'slipper',slipper:'cushion',cushion:'leap',
  belly:'away',away:'letter-dog','letter-dog':'letter',letter:'done'};
const alt={step:'a green door with a warm pane of glass.',opening:'the green door swings inward.',
  good:'a cream terrier sits upright on the rug.',leap:'the terrier leaps, ears flying.',spin:'the terrier spins on the floorboards.',
  slipper:'a slipper in his teeth.',cushion:'he backs up with a cushion bigger than he is.',
  belly:'he lies on his back with a paw bent.',away:'the rug through the open door.',
  'letter-dog':'he carries a blank envelope in his front teeth.',letter:'an open letter on the mat.',
  done:'he leans to the left with his eyes shut.'};
const says={opening:'the door gives.',good:'he sits very straight.',leap:'all four feet.',spin:'around he goes.',
  slipper:'one slipper.',cushion:'the whole cushion.',belly:'paws in the air.',away:'down the rug and back.',
  'letter-dog':'an envelope, very carefully.',letter:'a letter on the mat.',done:'his whole weight.'};
function translate(root){
  if(!es)return;
  for(const e of [root,...root.querySelectorAll('*')]){
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',tr(e.getAttribute('aria-label')));
    if(e.closest('#paper,#giftWords'))continue;
    for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data))n.data=tr(n.data);
  }
}
translate(document.body);
if(es)new MutationObserver(()=>{translate(info);translate($('#link'));}).observe(info,{childList:true,subtree:true});
const sample=()=>['Jo',tr('the kettle’s on. come in.'),'Sam',''];
const limits=[32,80,32,12],fields=['#who','#line','#by','#name'].map($);
const clean=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,' ').trim().replace(/\s+/gu,' ');
function checked(v){
  if(!Array.isArray(v)||v.length!==4)throw Error('link');
  return v.map((s,i)=>{
    if(typeof s!=='string'||s.length>3000)throw Error('link');
    const chars=G.letters(clean(s));if((i!==3&&!chars.length)||chars.length>limits[i])throw Error('link');
    return chars.slice(0,limits[i]).join('');
  });
}
function shelf(){
  const m=new Map();
  function get(k){
    if(!m.has(k)){
      const im=new Image(),e={im:null};m.set(k,e);
      e.ready=new Promise(resolve=>{
        let ended=false;
        const finish=ok=>{if(ended)return;ended=true;clearTimeout(timer);im.onload=im.onerror=null;e.im=ok?im:null;resolve(e.im);};
        const timer=setTimeout(()=>finish(false),9000);
        im.onload=()=>finish(im.naturalWidth>0);im.onerror=()=>finish(false);im.src='/welcomehome/'+k+'.webp';
      });
    }
    return m.get(k);
  }
  return {get,img:k=>m.get(k)?.im,keep:keys=>{for(const k of m.keys())if(!keys.includes(k))m.delete(k);}};
}
const art=shelf(),publicArt=shelf();
function keys(s){return s==='opening'?['shut','open']:[photos[s]||'open',...(s==='away'?['good']:poses.includes(s)?[s]:[])];}
function oval(c,x,y,rx,ry,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();
}
function glass(c,n,t,poster=false){
  if(!n)return;
  c.save();c.beginPath();c.rect(188,92,185,222.8);c.clip();
  const lift=poster?.72:Math.max(0,Math.sin(t*(2.7+n*.55)-.35))**.78;
  const x=poster?279:273+Math.sin(t*1.65)*42,y=343-lift*(n===1?39:n===2?57:62);
  c.translate(x,y);c.rotate(poster?-.055:.09*Math.sin(t*4));
  c.fillStyle='rgba(55,43,32,.70)';c.beginPath();c.moveTo(-27,12);c.quadraticCurveTo(-30,-14,-24,-30);
  c.quadraticCurveTo(-20,-34,-9,-12);c.quadraticCurveTo(0,-16,10,-12);c.quadraticCurveTo(22,-37,24,-29);
  c.quadraticCurveTo(30,-7,27,14);c.lineTo(29,49);c.lineTo(-32,49);c.fill();
  if(n>=2)oval(c,3,1,6,4,'#463426c9');
  if(n===3){c.rotate(.49*Math.sin(t*19));oval(c,27,23,19,5,'#58402d9a');}
  c.restore();
}
const keyShape=new Path2D('M177 365Q180 364 180 368C188 370 187 380 181 382L181 393H184V396H182V398H184V402H177V382C169 379 170 369 177 368Z');
function porch(c,im,v){
  c.drawImage(im,0,0,561,701);
  c.drawImage(im,385,729,32,81,170,364.5,16,40.5);
  const p=smooth(v.kt/.38),angle=v.turns?(.55+.22*v.turns)*Math.sin(Math.PI*p):-.23;
  c.save();c.translate(178,366+(v.turns?4*(1-p)*(v.turns===1):5));c.rotate(angle+.55*v.drag);
  c.scale(1-.28*Math.abs(Math.sin(angle)),1);c.translate(-178,-366);c.clip(keyShape);c.drawImage(im,0,0,561,701);c.restore();
  glass(c,v.turns,v.calm?.95:v.kt);
}
function hallway(c,im){
  c.drawImage(im,0,0,561,701);
  // This alcove is in shadow. The lamp on the near table supplies the warm light.
  c.drawImage(im,542,421,38,182,243,201,47.7,103);
}
function leaf(c,shut,p){
  const width=239*(1-smooth(p));if(width<1)return;
  const x=401-width,dy=13*Math.sin(Math.PI*p);
  c.save();c.globalAlpha=1-smooth((p-.77)/.23);
  for(let i=0;i<16;i++){const u=i/16;
    c.drawImage(shut,324+478*u,136,478/16,962,x+width*u,68+dy*(1-u),width/16+.3,481-2*dy*(1-u));}
  c.restore();
}
function letter(c,im,data,quiet){
  c.save();
  if(quiet){c.scale(561/444,701/555);c.translate(-58.5,-17);}
  c.drawImage(im,0,0,561,701);
  if(quiet)c.drawImage(im,678,941,106,112,399,470.5,53,56);
  c.fillStyle='#40332a';c.textAlign='left';c.direction=G.way(data[0]);
  c.font='italic 22px Georgia, serif';c.fillText(data[0],97,308,355);
  const rows=G.fold(data[1],23,4);c.textAlign='center';const size=rows.length>3?23:28;
  c.font='italic '+size+'px Georgia, serif';
  rows.forEach((s,i)=>{c.direction=G.way(s);c.fillText(s,277,405+(i-(rows.length-1)/2)*31,356);});
  c.textAlign='right';c.direction=G.way(data[2]);c.font='italic 22px Georgia, serif';c.fillText(data[2],392,503,288);
  c.restore();
}
function dog(c,im,v){
  const {s,t,a,seed}=v,still=v.calm,period=t+seed;
  let x=260,y=534,z=.38,air=0,travel=0,tilt=0,squash=0,yaw=1;
  if(s==='leap'){const u=clip(a/.94);air=66*Math.sin(Math.PI*u);travel=Math.sin(TAU*u);x+=36*u+9*seed;
    squash=.12*Math.exp(-((u-.93)**2)/.006)-.06*Math.sin(Math.PI*u);tilt=.07*travel;}
  if(s==='spin'){const angle=TAU*smooth(a/1.28);travel=Math.sin(angle);x+=24+29*travel;y+=7*(1-Math.cos(angle));tilt=.23*travel;yaw=.78+.22*Math.cos(angle);squash=.045*Math.cos(angle);}
  if(s==='slipper'||s==='cushion'){
    if(!still&&a<.16)return;
    const duration=s==='cushion'?2.4:2;
    const u=clip((a-.16)/.58),depth=still?0:Math.max(1-smooth(u),smooth((a-duration+.39)/.39));travel=Math.sin(a*(s==='cushion'?8:11));
    x+=depth*14+12*travel*(1-depth);y-=130*depth;z*=1-.69*depth;
    tilt=(s==='cushion'?-.055:.025)*travel;y-=3*Math.abs(travel);
  }
  if(s==='belly'){z=.48;x=v.x;y=v.y;}
  if(s==='away'){z*=1-.74*smooth(a/.55);y-=134*smooth(a/.55);x+=12*Math.sin(a*10);if(a>.55)return;}
  if(s==='letter-dog'){const u=still?1:smooth(a/1.42);z=.16+.27*u;y=407+145*u;x=264+3*Math.sin(11*a)*(1-u);tilt=.035*Math.sin(a*10)*(1-u);}
  if(s==='done'){z=.59;x=214-9*(still?1:smooth(a/.9));y=643;tilt=still?0:-.03*smooth(a/.9);}
  if(still){air=tilt=travel=squash=0;yaw=1;}
  const breath=still?0:Math.sin(period*(s==='done'?2.1:3.15)),shake=s==='good'&&!still?Math.sin(42*t)*.73:0;
  c.save();c.translate(x,y);c.scale(z*(s==='belly'?198:161)*(1-air/520),z*29);
  const shadow=c.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'#23190e69');shadow.addColorStop(1,'#24190c00');
  c.fillStyle=shadow;c.fillRect(-1,-1,2,2);c.restore();
  c.save();c.translate(x+shake,y-air);c.rotate(tilt);c.scale(z*yaw*(1+squash),z*(1-squash));c.translate(-384,-700);
  if(s==='good'){
    const swing=Math.sin(period*(still?3.2:13)),dx=(still?7:33)*swing;
    c.save();c.translate(496,602);c.rotate(-.48+dx*.009);
    c.beginPath();c.moveTo(-17,17);c.quadraticCurveTo(4,-3,21+dx,-52);
    c.quadraticCurveTo(33+dx,-65,28+dx,-40);c.quadraticCurveTo(23,5,5,23);c.closePath();c.clip();
    c.drawImage(im,361,406,62,116,-26,-65,112,94);c.restore();
  }
  // Deform narrow bands of the original fur. The feet are pinned to the floor.
  // The two upper hind legs have separate movement when he is on his back.
  for(let sy=0;sy<768;sy+=16){
    const h=Math.min(16,768-sy),upper=clip((365-sy)/240),chest=Math.exp(-(((sy-430)/164)**2));
    const lag=still?0:upper*(6*travel+Math.sin(period*6-sy*.007)*(s==='leap'?6:1.1));
    const split=s==='belly'&&sy<305;
    for(let part=0;part<(split?2:1);part++){
      const sx=part?450:0,w=split?(part?318:450):768;
      const kick=split&&part&&!still?v.kick*11*Math.sin(t*25)*clip((320-sy)/180):0;
      const stretch=1+breath*(.011*chest+.003*upper);
      c.drawImage(im,sx,sy,w,h,384+(sx-384)*stretch+lag+kick,sy,w*stretch,h+.12);
    }
  }c.restore();
}
function draw(c,r,v,data,quiet=false,fallback=null){
  const bg=r.img(photos[v.s]||'open');if(!bg)return;
  c.save();c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);
  if(v.s==='step')porch(c,bg,v);
  else if(v.s==='letter')letter(c,bg,data,quiet);
  else{
    hallway(c,bg);
    if(v.s==='opening'){const shut=r.img('shut');if(shut)leaf(c,shut,v.calm?1:v.a/.72);}
    else{const im=r.img(v.s==='away'?'good':v.s);if(im||fallback)dog(c,im||fallback,v);}
  }
  c.restore();
}
const calm=matchMedia('(prefers-reduced-motion: reduce)'),screen=C.getContext('2d');
const base=()=>({s:'step',t:0,a:0,kt:1,turns:0,drag:0,seed:0,kick:0,x:265,y:565,calm:false});
let lastDog=null,v,data,quiet=false,broken='',missing='',epoch=0,ready=false,wanted=0,activeKey=null;
let raf=0,last=0,stopped=false,dirty=true,releaseAt=Infinity,latched=false;
let muted=true,ac=null,audioID=0,bed=null,job=null,file=null,encoder=null;
const pointers=new Map(),play=s=>['good','leap','spin','slipper','cushion'].includes(s);
const title=document.title;
function actions(){
  const held=nav.contains(document.activeElement),s=v.s,onPaper=s==='letter';
  $('h1').textContent=quiet?tr('a letter on the mat.'):data[3]&&s!=='step'&&s!=='opening'?data[3]:tr('he heard the gate.');
  $('#scene').textContent=s==='step'?tr(['the porch lamp is on.','two ears.','a nose against the glass.','the door gives.'][v.turns]):onPaper&&quiet?'':tr(says[s]);
  C.setAttribute('aria-label',tr(s==='step'&&v.turns?'a pair of ears moves behind the glass.':alt[s]));
  C.classList.toggle('touch',s==='step'||play(s)||s==='belly');
  $('#gentle').hidden=s!=='step';$('#paper').hidden=!onPaper;$('#sound').hidden=quiet;
  $('#to').textContent=onPaper?data[0]:'';$('#words').textContent=onPaper?data[1]:'';$('#from').textContent=onPaper?data[2]:'';
  $('#notice').textContent=[broken,missing].filter(Boolean).map(tr).join(' ');
  nav.replaceChildren();
  function button(text,fn){const b=document.createElement('button');b.type='button';b.textContent=tr(text);b.onclick=fn;nav.append(b);}
  if(s==='step')button('turn the key.',turn);
  if(s==='opening')button('take the letter',()=>go('letter',true));
  if(play(s)){
    if(!v.calm)button('rub his belly',()=>belly(true));
    button('take the letter',()=>go(v.calm?'letter':'away'));
  }
  if(s==='belly')button('let him up',()=>go('away'));
  if(s==='away'||s==='letter-dog')button('take the letter',()=>go('letter'));
  if(onPaper&&!quiet)button('fold the letter',()=>go('done'));
  if(held)(onPaper?$('#paper'):nav.firstChild)?.focus({preventScroll:true});
}
function wake(){dirty=true;if(!raf&&!stopped&&!D.open&&!job&&!document.hidden){last=0;raf=requestAnimationFrame(tick);}}
async function loadScene(){
  const id=++epoch,s=v.s,required=keys(s),following=quiet?null:s==='good'&&v.calm?'letter':next[s];
  const ahead=following?keys(following).find(k=>!required.includes(k)):null;
  art.keep([...required,ahead]);ready=false;missing='';
  const results=await Promise.all(required.map(k=>art.get(k).ready));if(id!==epoch)return;
  ready=true;if(results.some(im=>!im)){missing='the picture hasn’t arrived. you can carry on.';actions();}
  if(ahead)art.get(ahead);wake();
}
function go(s,focus=false){
  v.s=s;v.a=0;v.drag=0;activeKey=null;releaseAt=Infinity;latched=false;
  if(s!=='belly')pointers.clear();
  actions();loadScene();soundScene();wake();
  if(focus)(s==='letter'?$('#paper'):nav.firstChild)?.focus({preventScroll:true});
}
function turn(){
  if(v.s!=='step'||wanted>=3)return;wanted++;if(v.turns===0||v.kt>=.64)clickKey();wake();
}
function clickKey(){v.turns++;v.kt=0;v.drag=0;cue('key');if(v.turns>1)cue('tail');actions();}
function belly(keyboard){
  if(!play(v.s)&&v.s!=='belly')return;
  if(v.s!=='belly'){go('belly',keyboard);v.kick=1;}
  latched=keyboard;releaseAt=Infinity;
}
function tick(ms){
  raf=0;if(stopped||D.open||job||document.hidden)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt>=.031||!last||dirty){
    last=ms;v.t+=dt;v.kt+=dt;if(ready)v.a+=dt;
    if(v.s==='step'){
      if(wanted>v.turns&&v.kt>=.65)clickKey();
      if(v.turns===3&&v.kt>=.78)go('opening');
    }else if(v.s==='opening'&&v.a>=(v.calm?.08:.75))go('good');
    else if(play(v.s)&&!v.calm&&v.a>({good:2.05,leap:1,spin:1.28,slipper:2,cushion:2.4})[v.s])go(next[v.s]);
    else if(v.s==='belly'){
      v.kick=Math.max(latched?.38:.08,v.kick-dt*.72);
      if(!pointers.size&&!latched&&v.t>=releaseAt)go('away');
    }else if(v.s==='away'&&v.a>1.28)go('letter-dog');
    if(art.img(v.s)&&poses.includes(v.s))lastDog=art.img(v.s);
    draw(screen,art,v,data,quiet,v.s==='belly'?lastDog:null);dirty=false;
  }
  const moving=v.s==='step'?(v.turns>0||wanted>0||activeKey!==null):
    v.s!=='letter'&&(!v.calm||['opening','good','away'].includes(v.s));
  if(!raf&&(moving||dirty))raf=requestAnimationFrame(tick);
}
function quietLetter(){
  quiet=true;muted=true;hush();G.loud(false);soundLabel();document.title=tr('a letter on the mat.');
  screen.fillStyle='#332f28';screen.fillRect(0,0,C.width,C.height);go('letter',true);
}
$('#gentle').onclick=quietLetter;
$('#paper').onclick=()=>{G.bigger(data.slice(0,3).join('\n'));translate($('#bigger'));};
function position(e){const b=C.getBoundingClientRect();return {x:(e.clientX-b.left)*561/b.width,y:(e.clientY-b.top)*701/b.height};}
function underFinger(){
  if(!pointers.size)return;
  const a=[...pointers.values()],x=a.reduce((n,p)=>n+p.x,0)/a.length,y=a.reduce((n,p)=>n+p.y,0)/a.length;
  v.x=Math.max(56,Math.min(504,x));v.y=Math.max(142,Math.min(695,y+122));wake();
}
C.onpointerdown=e=>{
  if(e.button!==0)return;
  if(v.s==='step'&&activeKey===null){activeKey={id:e.pointerId,...position(e)};C.setPointerCapture(e.pointerId);wake();}
  else if((play(v.s)||v.s==='belly')&&!v.calm){C.setPointerCapture(e.pointerId);pointers.set(e.pointerId,position(e));belly(false);underFinger();}
};
C.onpointermove=e=>{
  const p=position(e);
  if(activeKey?.id===e.pointerId){v.drag=clip((Math.abs(p.x-activeKey.x)+Math.abs(p.y-activeKey.y))/42);wake();}
  if(pointers.has(e.pointerId)){const old=pointers.get(e.pointerId);v.kick=clip(v.kick+Math.hypot(p.x-old.x,p.y-old.y)*.085);pointers.set(e.pointerId,p);underFinger();}
};
function liftFinger(e,commit){
  if(activeKey?.id===e.pointerId){activeKey=null;v.drag=0;if(commit)turn();wake();}
  if(pointers.delete(e.pointerId)){if(pointers.size)underFinger();else releaseAt=v.t+.6;wake();}
}
C.onpointerup=e=>liftFinger(e,true);C.onpointercancel=C.onlostpointercapture=e=>liftFinger(e,false);
function motion(){v.calm=calm.matches;if(v.calm&&(play(v.s)||v.s==='belly'))go('good');else{actions();wake();}}
calm.addEventListener?.('change',motion);
function start(){
  if(D.open)D.close();hush();muted=true;G.loud(false);soundLabel();quiet=false;document.title=title;
  broken='';data=sample();
  if(location.hash||/\/you\/?$/.test(location.pathname))try{data=checked(G.read());}
  catch{broken="part of this link is missing. here's one anyway.";}
  wanted=0;lastDog=null;pointers.clear();v=base();v.seed=Math.random()*5;v.calm=calm.matches;
  screen.fillStyle='#29302c';screen.fillRect(0,0,C.width,C.height);go('step');
}
function track(rate,kind){
  const film=kind==='film',loop=kind==='breath',sec=film?16:loop?3:1.15;
  const b=new AudioBuffer({sampleRate:rate,length:Math.ceil(rate*sec),numberOfChannels:1}),y=b.getChannelData(0);
  let seed=159;
  function hit(at,f,d,amp,noise=0,slide=0,soft=false){
    const start=Math.floor(at*rate),n=Math.min(Math.ceil(rate*d),y.length-start);let low=0;
    for(let i=0;i<n;i++){const u=i/rate,q=u/d;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;low+=.17*((seed/2147483648-1)-low);
      const env=soft?Math.sin(Math.PI*q)**2:Math.min(1,u*230)*Math.exp(-5*q);
      y[start+i]+=amp*env*((1-noise)*Math.sin(TAU*(f*u+slide*u*u/2))+noise*low*2.2);}
  }
  function fx(k,t){
    if(k==='gate'){hit(t,156,.29,.14,.55);hit(t+.14,337,.16,.09,.62);}
    if(k==='key'){hit(t,1220,.09,.11,.53);hit(t+.071,483,.14,.14,.26);}
    if(k==='claws')for(const u of [0,.078,.21,.28])hit(t+u,490+u*680,.046,.088,.8);
    if(k==='tail')for(const u of [0,.15,.31]){hit(t+u,116,.14,.078,.25);hit(t+u,348,.12,.023);}
    if(k==='peep')hit(t,398,.16,.064,.22,760,true);
    if(k==='breath')for(const u of [0,.41,.86])hit(t+u,88,.27,.058,.96,-22,true);
    if(k==='sigh')hit(t,85,.97,.11,.91,-28,true);
  }
  if(film){[['gate',.18],['key',.63],['key',1.36],['key',2.11],['tail',2.34],['breath',3.5],
    ['claws',5.12],['peep',5.55],['claws',6.26],['tail',7.49],['breath',8.23],['claws',9.42],['sigh',14.58]].forEach(([k,t])=>fx(k,t));}
  else{fx(kind,.012);if(loop)fx(kind,1.52);}
  return b;
}
function hush(){audioID++;G.close(ac);ac=null;bed=null;}
function source(kind,loop=false){const s=ac.createBufferSource();s.buffer=track(24000,kind);s.loop=loop;s.connect(ac.destination);s.start();return s;}
function cue(kind){if(!quiet&&!muted&&ac?.state==='running'&&!D.open&&!document.hidden)source(kind);}
function soundScene(){
  if(bed){bed.stop();bed=null;}
  if(quiet||muted||ac?.state!=='running'||D.open||document.hidden)return;
  if(['good','belly','slipper','cushion'].includes(v.s))bed=source('breath',true);
  if(['spin','slipper','away','letter-dog'].includes(v.s))cue('claws');
  if(v.s==='leap')cue('peep');if(v.s==='cushion')cue('tail');if(v.s==='done')cue('sigh');
}
function soundLabel(){const b=$('#sound');b.textContent=tr(muted?'sound is off':'sound is on');b.setAttribute('aria-pressed',String(!muted));}
async function listen(gate=false){
  hush();if(quiet||muted||D.open||job||document.hidden)return;
  const id=audioID;
  try{const Audio=window.AudioContext||window.webkitAudioContext;ac=new Audio();await ac.resume();
    if(id===audioID){if(gate&&v.s==='step')cue('gate');soundScene();}}
  catch{if(id===audioID){muted=true;hush();G.loud(false);soundLabel();$('#notice').textContent=tr('sound couldn’t start.');}}
}
$('#sound').onclick=()=>{if(quiet)return;muted=!muted;G.loud(!muted);soundLabel();listen(true);};
function shot(t){
  const a=base();a.t=t;a.seed=.8;a.x=274;a.y=558;a.kick=.76;
  const beats=[[0,'step'],[2.72,'opening'],[3.40,'good'],[5.43,'leap'],[6.30,'spin'],[6.91,'slipper'],
    [7.63,'cushion'],[8.91,'belly'],[9.40,'letter-dog'],[10.62,'letter'],[14.28,'done']];
  let i=0;while(i+1<beats.length&&t>=beats[i+1][0])i++;
  a.s=beats[i][1];a.a=t-beats[i][0];const clicks=[.63,1.36,2.11].filter(k=>k<=t);
  a.turns=clicks.length;a.kt=a.turns?t-clicks[a.turns-1]:1;return [a,beats[i+1]?.[1]];
}
function poster(c,im){
  const w=c.canvas.width,h=c.canvas.height,scale=h/275,dx=w-480*scale,dy=-74*scale;
  c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='#252b28';c.fillRect(0,0,w,h);
  c.translate(dx,dy);c.scale(scale,scale);c.drawImage(im,0,0,561,701);glass(c,1,0,true);c.restore();
  c.save();c.setTransform(1,0,0,1,0,0);const g=c.createLinearGradient(0,0,w*.57,0);
  g.addColorStop(0,'#1c2523ff');g.addColorStop(.57,'#1c2523ef');g.addColorStop(1,'#1c252300');
  c.fillStyle=g;c.fillRect(0,0,w*.57,h);c.fillStyle='#ffe5b6';c.textAlign='left';c.direction='ltr';
  c.font='italic '+Math.round(h*.108)+'px Georgia, serif';c.fillText(tr('he heard the gate.'),w*.045,h*.84,w*.51);c.restore();
}
function filmFrame(c,time,data,r){
  const wide=c.canvas.width>c.canvas.height,[frame,following]=shot(Math.max(0,Math.min(16,Number(time)||0)));
  const need=wide?['shut']:keys(frame.s),ahead=!wide&&following?keys(following).find(k=>!need.includes(k)):null;
  r.keep([...need,ahead]);const current=need.map(k=>r.get(k));
  function paint(){
    if(current.some(e=>!e.im))throw Error('painting');
    if(ahead)r.get(ahead);
    if(wide)return poster(c,current[0].im);
    draw(c,r,frame,data);
    if(data[3]&&frame.s==='good'){
      c.save();c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);
      c.fillStyle='#fbe8c5';c.textAlign='center';c.direction=G.way(data[3]);c.font='500 24px Jost, system-ui, sans-serif';
      c.shadowColor='#201910';c.shadowBlur=5;c.fillText(data[3],280.5,648,425);c.restore();
    }
  }
  return current.every(e=>e.im)?paint():Promise.all(current.map(e=>e.ready)).then(paint);
}
const options={width:864,height:1080,fps:30};
F.disabled=true;
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)encoder=m.film;})
  .catch(()=>{}).finally(()=>F.disabled=false);
function draft(){
  const vals=fields.map(e=>clean(e.value)),errors=['up to 32 letters in each name.','up to 80 letters.','up to 32 letters in each name.','up to 12 letters.'];
  for(let i=0;i<4;i++){
    const err=i!==3&&!vals[i]?(i===1?'a line for the letter, please.':'a name for each end of the letter, please.'):
      vals[i].length>3000||G.letters(vals[i]).length>limits[i]?errors[i]:'';
    if(err){info.textContent=tr(err);fields[i].focus();return;}
  }
  if(G.write(vals).length>4000){info.textContent=tr('a little shorter for the link.');return;}
  return checked(vals);
}
$('#make').onclick=()=>{
  if(job)return;file=null;fields.forEach(e=>e.value='');F.textContent=tr('as a video');info.textContent='';$('#link').hidden=true;
  hush();D.showModal();fields[0].focus();
};
D.oninput=()=>{file=null;F.textContent=tr('as a video');info.textContent='';$('#link').hidden=true;};
$('#back').onclick=()=>D.close();D.addEventListener('close',()=>{job?.abort();wake();listen();});G.fit(D);
$('#send').onclick=()=>{const value=draft();if(value)G.send(location.origin+'/welcomehome/you/#'+G.write(value),{info,box:$('#link')});};
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(file)return deliver(file);if(job)return;const value=draft();if(!value)return;
  if(!encoder){info.textContent=tr('video isn’t available here. the link works.');return;}
  const task=job=new AbortController(),r=shelf();
  const lock=b=>{for(const e of [...fields,F,$('#send')])e.disabled=b;};
  const percent=p=>F.textContent=tr('{percent}%').replace('{percent}',String(Math.round(100*p)));
  info.textContent='';$('#link').hidden=true;lock(true);percent(0);hush();cancelAnimationFrame(raf);raf=0;
  try{
    const result=await encoder({...options,seconds:16,sound:track(48000,'film'),signal:task.signal,
      draw:(c,t)=>filmFrame(c,t,value,r),onProgress:percent});
    if(!task.signal.aborted){file=new File([result.blob],'welcomehome.mp4',{type:'video/mp4'});F.textContent=tr('send the video');}
  }catch(e){F.textContent=tr('try again');if(!task.signal.aborted)info.textContent=tr(e.message==='painting'?'the film needs its paintings. try again?':'the link still works.');}
  finally{r.keep([]);job=null;lock(false);wake();if(!D.open)listen();}
};
G.nap(()=>{
  stopped=true;cancelAnimationFrame(raf);raf=0;hush();activeKey=null;v.drag=0;
  if(pointers.size){pointers.clear();if(!latched)releaseAt=v.t+.6;}
},()=>{stopped=false;wake();listen();});
window.addEventListener('hashchange',start);
document.fonts?.load('500 24px Jost').then(wake).catch(()=>{});
start();
window.WELCOMEHOME={seconds:16,draw:(ctx,t)=>filmFrame(ctx,t,sample(),publicArt)};
})();