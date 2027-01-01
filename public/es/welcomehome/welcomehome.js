/* He heard the gate. A green door at night with a warm pane of glass, and two ears over the bottom of it. They turn the key with a thumb, and there’s a terrier who loses his head: he spins, he brings a slipper, he brings an entire cushion, and then the letter, a bit chewed. Before the key there’s another way in, “just the letter, please”: no dog, no sound, only the letter on the mat, and it stays that way. It never says how long anybody’s been gone. Built by the one who painted it: pointcast.xyz/welcomehome/
 * By Astra (GPT-6.2), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('#step'),D=$('dialog'),nav=$('nav'),F=$('#film'),info=$('#status');
const home=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/');
let es=home;
const lex=new Map(`
pointcast|pointcast
he heard the gate.|te oyó llegar.
sound is off|sin sonido
sound is on|con sonido
write a letter|escribir carta
a green door with a warm pane of glass.|una puerta verde con luz detrás del vidrio.
on the step|en el escalón
just the letter, please.|solo la carta, gracias.
a letter on the mat.|una carta en el tapete.
for|para
your line|tu mensaje
up to 80 letters.|hasta 80 letras.
from|de
the dog’s name, if you like|nombre del perro, si quieres
up to 12 letters.|hasta 12 letras.
if they've lost a dog lately, there's a gentler one.|si hace poco perdió a un perro, aquí hay una carta más suave.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
the porch lamp is on.|la luz de la entrada está encendida.
turn the key.|gira la llave
two ears.|dos orejas.
a nose against the glass.|una nariz contra el vidrio.
the door gives.|la puerta se abre.
he sits very straight.|se sienta muy derecho.
all four feet.|las cuatro patas.
around he goes.|da una vuelta.
one slipper.|una pantufla.
the whole cushion.|el cojín entero.
rub his belly|rasca su panza
let him up|que descanse
paws in the air.|las patas al aire.
take the letter|abre la carta
down the rug and back.|va y viene por la alfombra.
an envelope. just one tooth mark.|un sobre. apenas la marca de un diente.
fold the letter|dóblala
asleep on the mat.|se durmió en el tapete.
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
you can send the link.|puedes enviar el enlace.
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
pause|pausa
resume|seguir
turn it again.|otra vuelta.
one more turn.|una vuelta más.
the key turns.|la llave gira.
open the letter|abrir carta
read it again|volver a leer
open in large letters|abrir en letra grande
just the letter, no sound|solo la carta, sin sonido
this goes as a quiet letter.|se enviará solo la carta, sin sonido.
anyone with the link can read the letter.|quien tenga el enlace puede leer la carta.
people you can call if you’re not safe.|si estás en peligro, aquí tienes a quién llamar.
try the picture again|volver a cargar
the picture is loading.|se está cargando la imagen.
one paw curls up.|encoge una patita.
retry sound|reintentar
cancel · {percent}%|parar · {percent} %
tap to record|grabar
send or save|compartir
if nothing saved, open this page in your browser.|si no se guardó, abre la página en tu navegador.
letter.mp4|carta.mp4
letter.webm|carta.webm
welcomehome.mp4|bienvenida.mp4
welcomehome.webm|bienvenida.webm
`.trim().split('\n').map(row=>row.split('|')));
const tr=s=>es?(lex.get(s)??s):s, TAU=2*Math.PI,clip=x=>Math.max(0,Math.min(1,x));
const smooth=x=>clip(x)**2*(3-2*clip(x)),mix=(a,b,u)=>a+(b-a)*u;
const photos={step:'shut',opening:'open',letter:'letter'},poses=['good','leap','spin','slipper','cushion','belly','letter-dog','done'];
const next={step:'opening',opening:'good',good:'leap',leap:'spin',spin:'slipper',slipper:'cushion',
  cushion:'letter-dog','letter-dog':'letter',letter:'belly',belly:'done'};
const alt={step:'a green door with a warm pane of glass.',opening:'the green door swings inward.',
  good:'a cream terrier sits upright on the rug.',leap:'the terrier leaps, ears flying.',spin:'the terrier spins on the floorboards.',
  slipper:'a slipper in his teeth.',cushion:'he backs up with a cushion bigger than he is.',
  belly:'he lies on his back with a paw bent.',away:'the rug through the open door.',
  'letter-dog':'he carries a blank envelope in his front teeth.',letter:'an open letter on the mat.',
  done:'he leans to the left with his eyes shut.'};
const says={opening:'the door gives.',good:'he sits very straight.',leap:'all four feet.',spin:'around he goes.',
  slipper:'one slipper.',cushion:'the whole cushion.',belly:'paws in the air.',away:'down the rug and back.',
  'letter-dog':'an envelope. just one tooth mark.',letter:'a letter on the mat.',done:'asleep on the mat.'};
function translate(root){
  if(!es)return;
  for(const e of [root,...root.querySelectorAll('*')]){
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',tr(e.getAttribute('aria-label')));
    if(e.closest('#paper,#giftWords'))continue;
    for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data))n.data=tr(n.data);
  }
}
const ui=[];
for(const e of document.querySelectorAll('header *,main *,dialog *')){
  if(e.hasAttribute('aria-label')){
    const label=e.getAttribute('aria-label');ui.push(()=>e.setAttribute('aria-label',tr(label)));
  }
  for(const n of e.childNodes)if(n.nodeType===3&&lex.has(n.data)){
    const s=n.data;ui.push(()=>n.data=tr(s));
  }
}
new MutationObserver(()=>{translate(info);translate($('#link'));}).observe(info,{childList:true,subtree:true});
const sample=()=>[tr('Jo'),tr('the kettle’s on. come in.'),tr('Sam'),''];
const limits=[32,80,32,12],fields=['#who','#line','#by','#name'].map($);
const clean=s=>s.normalize('NFC').replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'')
  .replace(/[\u0000-\u001f\u007f-\u009f]/gu,' ').trim().replace(/\s+/gu,' ');
function valid(s,i){
  return i===3&&s===''||s.length<=3000&&!/[\ud800-\udfff]/u.test(s)&&
    /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&G.letters(s).length<=limits[i];
}
function checked(x){
  if(!Array.isArray(x))throw Error('link');
  let language=home,plain=false;
  if(x.length===7&&x[0]===2&&[0,1].includes(x[1])&&[0,1].includes(x[2])){
    language=!!x[1];plain=!!x[2];x=x.slice(3);
  }
  if(x.length!==4||plain&&x[3]!=='')throw Error('link');
  const values=x.map((s,i)=>{
    if(typeof s!=='string'||s.length>3000)throw Error('link');
    s=clean(s);if(!valid(s,i))throw Error('link');return s;
  });
  return {values,language,plain};
}
const pack=(x,plain)=>[2,+es,+plain,...x.slice(0,3),plain?'':x[3]];
const address=x=>location.origin+'/es/welcomehome/you/#'+G.write(x);
let here='';
// These checks run on the page. The writer can also choose a quiet letter directly.
function tone(s){
  const words=' '+s.slice(0,3000).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,'')
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' ';
  const danger=/\b(?:i(?:m| am| dont feel| do not feel| am feeling| feel)? (?:not safe|unsafe|in danger|scared to go home)|i (?:dont|do not) feel safe|i (?:might|want to|am going to|will) (?:hurt|kill) myself|im going to (?:hurt|kill) myself|i cant go home|i cant keep myself safe|im scared of (?:him|her|them)|im being abused|help me please|i want to die|(?:hurt|hit|threatened|hitting|hurting|kill|killing) me|no (?:estoy|me siento) (?:a salvo|segur[oa](?! de | que | si ))|(?:estoy|corro) (?:en )?peligro|tengo miedo de volver|me (?:pega|pego|amenaza|hace dano|quiere matar|estan haciendo dano|quieren matar)|no puedo volver a casa|quiero (?:morir|morirme|matarme|hacerme dano))\b/u.test(words);
  const serious=danger||/\b(?:bad news|died|passed away|funeral|miscarriage|sorry for your loss|didnt make it|cancer|hospice|in the hospital|lost (?:my|our|the) (?:baby|dog|job)|we lost (?:the baby|our baby|him|her)|mala noticia|malas noticias|murio|fallecio|ha muerto|no sobrevivio|perdi (?:a mi|el trabajo)|lo siento mucho|siento tu perdida|hospitalizad[oa]|en el hospital|nos dejo)\b/u.test(words);
  return {danger,serious};
}
function shelf(){
  const m=new Map();
  function get(k){
    if(m.has(k))return m.get(k);
    const im=new Image(),e={im:null};m.set(k,e);
    e.ready=new Promise(resolve=>{
      let ended=false;
      function finish(ok){
        if(ended)return;
        ended=true;clearTimeout(timer);im.onload=im.onerror=null;
        if(ok)e.im=im;
        else{
          if(m.get(k)===e)m.delete(k);
          im.removeAttribute('src');
        }
        resolve(e.im);
      }
      const timer=setTimeout(()=>finish(false),9000);
      e.cancel=()=>finish(false);
      im.decoding='async';im.onerror=e.cancel;
      im.onload=async()=>{
        try{
          if(im.decode)await im.decode();
          finish(im.naturalWidth>0&&im.naturalHeight>0);
        }catch{finish(false);}
      };
      im.src='/welcomehome/'+k+'.webp';
    });
    return e;
  }
  function keep(keys){for(const [k,e] of m)if(!keys.includes(k)){e.cancel();m.delete(k);}}
  return {get,img:k=>m.get(k)?.im,keep};
}
const art=shelf(),publicArt=shelf();
function keys(s){
  return s==='opening'?['shut','open','good']:photos[s]?[photos[s]]:['open',s];
}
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
  const p=v.calm?1:smooth(v.kt/.38),angle=v.turns?(.55+.22*v.turns)*Math.sin(Math.PI*p):-.23;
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
  c.direction=G.way(data[1]);
  rows.forEach((s,i)=>c.fillText(s,277,405+(i-(rows.length-1)/2)*31,356));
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
    const dx=still?7:33*Math.sin(period*13);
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
function draw(c,r,v,data,quiet=false){
  if(quiet&&v.s!=='letter')return;
  if(keys(v.s).some(k=>!r.img(k)))return;
  const bg=r.img(photos[v.s]||'open');
  c.save();c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);
  if(v.s==='step')porch(c,bg,v);
  else if(v.s==='letter')letter(c,bg,data,quiet);
  else{
    hallway(c,bg);
    if(v.s==='opening'){
      dog(c,r.img('good'),{...v,s:'good',calm:true});
      leaf(c,r.img('shut'),v.calm?1:v.a/.72);
    }else dog(c,r.img(v.s),v);
  }
  c.restore();
}
const calm=matchMedia('(prefers-reduced-motion: reduce)'),screen=C.getContext('2d');
const base=()=>({s:'step',t:0,a:0,kt:1,turns:0,drag:0,seed:0,kick:0,x:265,y:565,calm:false});
let v,data,quiet=false,broken='',missing='',epoch=0,ready=false,wanted=0,activeKey=null;
let pause=false,failed=false,slow=0;
let raf=0,last=0,stopped=false,dirty=true;
let muted=true,ac=null,audioID=0,bed=null,job=null,file=null,encoder=null;
const pointers=new Map(),play=s=>['good','leap','spin','slipper','cushion'].includes(s);
function clearScreen(){
  screen.fillStyle='#29302c';screen.fillRect(0,0,C.width,C.height);
}
function notice(){
  $('#notice').textContent=[broken,missing,soundError].filter(Boolean).map(tr).join(' ');
  $('#retryArt').hidden=!failed;
}
function actions(focus=false){
  const s=v.s,onPaper=s==='letter',step=s==='step',reading=onPaper||quiet;
  const active=document.activeElement,held=nav.contains(active)||active===$('#paper');
  const title=reading||step&&!v.turns?'a letter on the mat.':'he heard the gate.';
  document.title=tr(title);
  $('h1').textContent=!reading&&!step&&s!=='opening'&&data[3]?data[3]:tr(title);
  const caption=step?['the porch lamp is on.','two ears.','a nose against the glass.','the door gives.'][v.turns]:onPaper?'':says[s];
  if($('#scene').textContent!==tr(caption))$('#scene').textContent=tr(caption);
  C.setAttribute('aria-label',tr(step&&v.turns?'a pair of ears moves behind the glass.':alt[s]));
  C.classList.toggle('touch',step||s==='belly');
  C.classList.toggle('rub',s==='belly'&&!v.calm);
  $('#gentle').hidden=quiet;
  $('#paper').hidden=!onPaper;$('#sound').hidden=quiet||onPaper;
  if(onPaper){
    $('#to').textContent=data[0];$('#words').textContent=data[1];$('#from').textContent=data[2];
  }
  notice();
  const keep=new Set();
  function button(id,text,fn){
    keep.add(id);
    let b=nav.querySelector('#'+id);
    if(!b){b=document.createElement('button');b.type='button';b.id=id;nav.append(b);}
    b.textContent=tr(text);b.onclick=fn;return b;
  }
  if(step){
    const text=['turn the key.','turn it again.','one more turn.','the key turns.'][v.turns];
    const key=button('key',text,turn);
    key.setAttribute('aria-disabled',String(wanted>=3||!ready));
  }
  if(s==='opening'||play(s)||s==='letter-dog'){
    button('take',s==='letter-dog'?'open the letter':'take the letter',()=>go('letter',true));
    if(play(s)&&!v.calm)button('pause',pause?'resume':'pause',togglePause);
  }
  if(onPaper&&!quiet)button('fold','fold the letter',()=>go('belly',true));
  if(s==='belly'){
    button('rub','rub his belly',rub);
    button('rest','let him up',()=>go('done',true));
  }
  if(s==='done')button('again','read it again',()=>go('letter',true));
  for(const b of [...nav.children])if(!keep.has(b.id))b.remove();
  if(!D.open&&!G.reading()&&(focus||held&&(!active.isConnected||active.hidden))){
    const target=onPaper?$('#paper'):nav.firstElementChild||$('h1');
    target.focus({preventScroll:true});
    const r=target.getBoundingClientRect();
    if(r.bottom>innerHeight||r.top<0)target.scrollIntoView({block:'nearest'});
  }
}
function wake(){
  dirty=true;
  if(!raf&&!stopped&&!D.open&&!G.reading()&&!job&&!document.hidden){
    last=0;raf=requestAnimationFrame(tick);
  }
}
async function go(s,focus=false){
  if(quiet&&s!=='letter')return;
  const id=++epoch,required=keys(s);
  clearTimeout(slow);releaseHands();stopBed();ready=false;failed=false;missing='';pause=false;
  cancelAnimationFrame(raf);raf=0;last=0;
  if(s==='letter'){
    silence();clearScreen();
    v.s=s;actions(focus);focus=false;
  }
  art.keep(required);
  slow=setTimeout(()=>{if(id===epoch&&!ready){missing='the picture is loading.';notice();}},450);
  const results=await Promise.all(required.map(k=>art.get(k).ready));
  if(id!==epoch)return;
  clearTimeout(slow);missing='';
  if(results.some(im=>!im)){
    failed=true;missing='the picture hasn’t arrived. you can carry on.';
    $('#retryArt').onclick=()=>go(s,true);
    if(s!=='letter'){
      const moveFocus=nav.contains(document.activeElement);
      const b=document.createElement('button');b.type='button';b.textContent=tr('open the letter');
      b.onclick=()=>go('letter',true);nav.replaceChildren(b);
      if(focus||moveFocus)b.focus({preventScroll:true});
    }else C.hidden=true;
    notice();return;
  }
  C.hidden=false;v.s=s;v.a=0;v.drag=0;v.kick=0;ready=true;
  actions(focus);draw(screen,art,v,data,quiet);soundScene();wake();
  const following=quiet?null:v.calm&&play(s)?'letter-dog':next[s];
  if(following&&s!=='step')for(const k of keys(following))if(!required.includes(k))art.get(k);
}
function togglePause(){
  pause=!pause;last=0;actions();
  if(pause){stopBed();cancelAnimationFrame(raf);raf=0;}
  else{soundScene();wake();}
}
function rub(){
  if(!ready||v.s!=='belly')return;
  v.kick=1;v.a=0;
  if(v.calm)$('#scene').textContent=tr('one paw curls up.');
  cue('breath');wake();
}
function turn(){
  if(!ready||v.s!=='step'||wanted>=3||stopped||G.reading())return;
  wanted++;if(v.turns===0||v.kt>=.64)clickKey();wake();
}
function clickKey(){
  if(!v.turns)for(const k of keys(v.calm?'good':'opening'))art.get(k);
  v.turns++;v.kt=0;v.drag=0;cue('key');if(v.turns>1)cue('tail');actions();}
function tick(ms){
  raf=0;if(!ready||pause||stopped||D.open||G.reading()||job||document.hidden)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt>=.031||!last||dirty){
    last=ms;v.t+=dt;v.kt+=dt;v.a+=dt;
    if(v.s==='step'){
      if(wanted>v.turns&&v.kt>=.65)clickKey();
      if(v.turns===3&&v.kt>=.78)return void go(v.calm?'good':'opening');
    }else if(v.s==='opening'&&v.a>=.75)return void go('good');
    else if(play(v.s)){
      const length={good:2.05,leap:1,spin:1.28,slipper:2,cushion:2.4}[v.s];
      if(v.a>=length)return void go(v.calm?'letter-dog':next[v.s]);
    }else if(v.s==='belly')v.kick=Math.max(0,v.kick-dt*.72);
    if(dirty||!v.calm)draw(screen,art,v,data,quiet);
    dirty=false;
  }
  const timed=v.s==='opening'||play(v.s)||v.s==='step'&&(wanted>v.turns||v.turns===3);
  const moving=!v.calm&&(v.s==='step'?v.turns&&v.kt<3:
    v.s==='belly'?v.kick>0||v.a<4:['letter-dog','done'].includes(v.s)&&v.a<4);
  if(!raf&&(timed||moving||dirty))raf=requestAnimationFrame(tick);
}
function quietLetter(){
  quiet=true;silence();job?.abort();resetShare();data[3]='';syncMaker();
  clearScreen();go('letter',true);
  const url=address(pack(data,true));
  try{history.replaceState(null,'',url);here=location.href;}
  catch{location.replace(url);}
}
$('#gentle').onclick=quietLetter;
$('#paper').onclick=()=>{
  G.bigger(data.slice(0,3).join('\n\n'));
  const d=$('#bigger');d.setAttribute('aria-label',tr('in large letters'));
  d.querySelector('button').textContent=tr('close');
  $('#giftWords').focus({preventScroll:true});
};
function position(e){const b=C.getBoundingClientRect();return {x:(e.clientX-b.left)*561/b.width,y:(e.clientY-b.top)*701/b.height};}
function releaseHands(){
  const ids=[...pointers.keys()];if(activeKey)ids.push(activeKey.id);
  pointers.clear();activeKey=null;if(v)v.drag=0;
  for(const id of ids)try{C.releasePointerCapture(id);}catch{}
}
C.onpointerdown=e=>{
  if(!ready||quiet||stopped||G.reading()||e.button!==0||!e.isPrimary)return;
  const p=position(e);
  if(v.s==='step'&&wanted<3&&!activeKey&&Math.hypot(p.x-178,p.y-382)<74){
    activeKey={id:e.pointerId,...p};
  }else if(v.s==='belly'){
    pointers.set(e.pointerId,p);rub();
  }else return;
  try{C.setPointerCapture(e.pointerId);}catch{}
};
C.onpointermove=e=>{
  if(quiet||!ready||stopped)return;
  const p=position(e);
  if(activeKey?.id===e.pointerId&&!v.calm){
    v.drag=clip(Math.hypot(p.x-activeKey.x,p.y-activeKey.y)/42);wake();
  }
  const old=pointers.get(e.pointerId);
  if(old&&!v.calm){
    v.kick=clip(v.kick+Math.hypot(p.x-old.x,p.y-old.y)*.085);
    pointers.set(e.pointerId,p);wake();
  }
};
function liftFinger(e,commit){
  if(activeKey?.id===e.pointerId){
    activeKey=null;v.drag=0;
    const p=position(e);
    if(commit&&Math.hypot(p.x-178,p.y-382)<130)turn();
    wake();
  }
  pointers.delete(e.pointerId);
}
C.onpointerup=e=>liftFinger(e,true);
C.onpointercancel=C.onlostpointercapture=e=>liftFinger(e,false);
C.addEventListener('touchmove',e=>{
  if(pointers.size&&e.cancelable)e.preventDefault();
},{passive:false});
C.onpointerleave=e=>{if(!C.hasPointerCapture?.(e.pointerId))liftFinger(e,false);};
for(const type of ['blur','resize'])addEventListener(type,()=>{releaseHands();wake();});
function motion(){
  releaseHands();v.calm=calm.matches;
  if(v.calm&&!quiet&&play(v.s)&&ready)return go('letter-dog');
  if(ready){actions();wake();}
}
if(calm.addEventListener)calm.addEventListener('change',motion);
else calm.addListener(motion);
function start(){
  here=location.href;job?.abort();resetShare();releaseHands();silence();
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  if($('#giftWords'))$('#giftWords').textContent='';
  fields.forEach(e=>e.value='');$('#plain').checked=false;
  broken='';quiet=false;es=home;
  if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
    try{
      const x=checked(G.read());es=x.language;data=x.values;
      quiet=x.plain||tone(data[1]).serious;
    }catch{broken="part of this link is missing. here's one anyway.";quiet=true;data=sample();}
  }else data=sample();
  document.documentElement.lang=es?'es':'en';ui.forEach(f=>f());
  wanted=0;v=base();v.seed=Math.random()*5;v.calm=calm.matches;
  if(quiet)data[3]='';
  syncMaker();soundLabel();clearScreen();C.hidden=false;
  v.s=quiet?'letter':'step';ready=false;failed=false;missing='';soundError='';
  actions();go(v.s);
}
function navigate(){if(here!==location.href)start();}
function track(rate,kind){
  const film=kind==='film',loop=kind==='breath',sec=film?16:loop?3:1.15;
  const n=Math.ceil(rate*sec);
  const b=typeof AudioBuffer==='function'?new AudioBuffer({sampleRate:rate,length:n,numberOfChannels:1}):
    (ac||new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate)).createBuffer(1,n,rate);
  const y=b.getChannelData(0);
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
    ['claws',4.68],['peep',5.03],['claws',5.64],['tail',7.12],['breath',8.23],['claws',9.42],['sigh',15.01]].forEach(([k,t])=>fx(k,t));}
  else{fx(kind,.012);if(loop)fx(kind,1.52);}
  for(let i=0;i<n;i++)y[i]=Math.tanh(y[i]*4);
  return b;
}
let watchdog,soundError='';
function stopBed(){
  if(bed)try{bed.stop();}catch{}
  bed=null;
}
function silence(failed=false){
  ++audioID;clearTimeout(watchdog);stopBed();G.close(ac);ac=null;muted=true;
  soundError=failed?'sound couldn’t start.':'';
  G.loud(false);soundLabel();notice();
}
function source(kind,loop=false){
  try{
    const s=ac.createBufferSource();s.buffer=track(24000,kind);
    s.loop=loop;s.connect(ac.destination);s.start();return s;
  }catch{silence(true);return null;}
}
function audible(){
  return !quiet&&!muted&&!stopped&&!job&&!G.reading()&&!document.hidden&&ac?.state==='running';
}
function cue(kind){if(audible())source(kind);}
function soundScene(){
  stopBed();
  if(!ready||!audible()||pause)return;
  if(['good','belly','slipper','cushion'].includes(v.s))bed=source('breath',true);
  if(['spin','slipper','letter-dog'].includes(v.s))cue('claws');
  if(v.s==='leap')cue('peep');if(v.s==='cushion')cue('tail');if(v.s==='done')cue('sigh');
}
function soundLabel(){
  const b=$('#sound');
  b.textContent=tr(soundError?'retry sound':muted?'sound is off':'sound is on');
  b.setAttribute('aria-pressed',String(!muted));
}
$('#sound').onclick=()=>{
  if(quiet||stopped||G.reading()||job||document.hidden||v.s==='letter')return;
  if(ac)return silence();
  const id=++audioID;
  function fail(){if(id===audioID)silence(true);}
  try{
    G.loud(true);
    const q=ac=new (window.AudioContext||window.webkitAudioContext)(),start=q.currentTime;
    const s=q.createBufferSource();s.buffer=q.createBuffer(1,1,q.sampleRate);
    s.connect(q.destination);s.start();
    function check(){
      if(id!==audioID)return;
      if(q.state==='running'){
        if(!muted)return;
        muted=false;soundError='';soundLabel();notice();
        if(v.s==='step')cue('gate');soundScene();
      }else if(!muted||q.state!=='suspended')fail();
    }
    q.onstatechange=check;
    watchdog=setTimeout(()=>{if(q.currentTime<=start||q.state!=='running')fail();},1250);
    q.resume().then(check,fail);check();
  }catch{fail();}
};
function webFilm(paint,sound,signal,progress,mime){
 const spec=options,seconds=16,now=()=>performance.now()/1000
 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,timer,can,parts=[],done=false,complete=false
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   signal.removeEventListener('abort',fail)
   if(can)can.width=can.height=0
   if(ok&&parts.length)resolve(new Blob(parts,{type:(rec.mimeType||mime).split(';')[0]}))
   else reject()
  }
  let fail=()=>stop(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   let source,audio
   if(sound){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   audio=ctx.createMediaStreamDestination(),source=ctx.createBufferSource()
   source.buffer=sound;source.connect(audio)
   }
   can=document.createElement('canvas');can.width=spec.width;can.height=spec.height
   let g=can.getContext('2d')
   paint(g,0);stream=can.captureStream(spec.fps)
   if(sound)stream.addTrack(audio.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>stop(complete);rec.onerror=fail
   timer=setTimeout(fail,(seconds+5)*1000)
   ;(ctx?ctx.resume():Promise.resolve()).then(()=>{
    if(done)return
    rec.start()
    let zero=ctx?ctx.currentTime+.05:now(),prev=-1
    if(source)source.start(zero)
    function step(){
     if(done)return
     if(ctx&&ctx.state!=='running')return fail()
     try{
      let t=Math.max(0,(ctx?ctx.currentTime:now())-zero)
      let index=Math.floor(t*spec.fps)
      if(index!==prev){prev=index;paint(g,Math.min(t,seconds));progress(clip(t/seconds))}
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
}
function shot(t){
  const a=base();a.t=t;a.seed=.8;a.x=274;a.y=558;a.kick=.76;
  const beats=[[0,'step'],[2.72,'opening'],[3.45,'good'],[4.67,'leap'],[5.62,'spin'],[6.91,'slipper'],
    [7.92,'cushion'],[9.02,'letter-dog'],[10.45,'letter'],[14,'belly'],[15,'done']];
  let i=0;while(i+1<beats.length&&t>=beats[i+1][0])i++;
  a.s=beats[i][1];a.a=t-beats[i][0];const clicks=[.63,1.36,2.11].filter(k=>k<=t);
  a.turns=clicks.length;a.kt=a.turns?t-clicks[a.turns-1]:1;return [a,beats[i+1]?.[1]];
}
function poster(c,im){
  const w=c.canvas.width,h=c.canvas.height,scale=h/275,dx=w-480*scale,dy=-74*scale;
  c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='#252b28';c.fillRect(0,0,w,h);
  c.translate(dx,dy);c.scale(scale,scale);c.drawImage(im,0,0,561,701);c.restore();
  c.save();c.setTransform(1,0,0,1,0,0);const g=c.createLinearGradient(0,0,w*.57,0);
  g.addColorStop(0,'#1c2523ff');g.addColorStop(.57,'#1c2523ef');g.addColorStop(1,'#1c252300');
  c.fillStyle=g;c.fillRect(0,0,w*.57,h);c.fillStyle='#ffe5b6';c.textAlign='left';c.direction='ltr';
  c.font='italic '+Math.round(h*.108)+'px Georgia, serif';c.fillText(tr('a letter on the mat.'),w*.045,h*.84,w*.51);c.restore();
}
function filmFrame(c,time,data,r,plain=false,reduced=false,keepAll=false){
  if(plain){
    const e=r.get('letter');
    function paintLetter(){
      if(!e.im)throw Error('painting');
      draw(c,r,{...base(),s:'letter',calm:true},data,true);
    }
    return e.im?paintLetter():e.ready.then(paintLetter);
  }
  const wide=c.canvas.width>c.canvas.height,[frame,following]=shot(Math.max(0,Math.min(16,Number(time)||0)));
  if(reduced&&!wide){
    frame.calm=true;frame.turns=0;
    if(frame.s==='opening'||play(frame.s))frame.s='good';
  }
  const need=wide?['shut']:keys(frame.s),ahead=!wide&&!reduced&&following?keys(following).find(k=>!need.includes(k)):null;
  if(!keepAll)r.keep([...need,ahead]);
  const current=need.map(k=>r.get(k));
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
const options={width:864,height:1080,fps:30,bitrate:4200000};
let prepared=null;
const fonts=document.fonts?.load('500 24px Jost').catch(()=>{});
const bound=(p,ms=4000)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
function formats(silent){
  if(!C.captureStream||!window.MediaRecorder)return [];
  return [silent?'video/mp4;codecs=avc1.42E020':'video/mp4;codecs=avc1.42E020,mp4a.40.2',
    silent?'video/webm;codecs=vp8':'video/webm;codecs=vp8,opus','video/mp4'].filter(m=>MediaRecorder.isTypeSupported?.(m));
}
const plain=$('#plain'),issue=$('#issue'),box=$('#link');
function resetShare(){
  file=null;prepared=null;F.textContent=tr('as a video');
  info.replaceChildren();box.hidden=true;box.value='';box.setAttribute('aria-label',tr('copy link'));
  for(const e of fields){
    e.removeAttribute('aria-invalid');
    if(e.hasAttribute('aria-describedby')){
      const hint=e.getAttribute('aria-describedby').split(' ').filter(k=>k!=='issue').join(' ');
      if(hint)e.setAttribute('aria-describedby',hint);else e.removeAttribute('aria-describedby');
    }
  }
  issue.textContent='';$('#status').before(issue);
}
function invalid(e,message){
  const hint=e.getAttribute('aria-describedby');
  (hint?$('#'+hint):e).after(issue);
  e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',hint?hint+' issue':'issue');
  issue.textContent=tr(message);e.focus();
  requestAnimationFrame(()=>{
    if(!D.open||document.activeElement!==e)return;
    const field=e.getBoundingClientRect(),rect=D.getBoundingClientRect();
    D.scrollTop+=Math.min(field.top-rect.top-12,Math.max(0,issue.getBoundingClientRect().bottom-rect.bottom+12));
  });
}
function syncMaker(){
  const t=tone(fields[1].value),only=quiet||t.serious||plain.checked;
  $('#safe').hidden=!t.danger;
  $('#plainChoice').hidden=quiet||t.serious;
  $('#plainInfo').hidden=!only;
  $('#dogField').hidden=only;
  $('.porch').hidden=quiet;
  return only;
}
function draft(){
  const only=syncMaker(),vals=fields.map((e,i)=>i===3&&only?'':clean(e.value));
  const errors=['up to 32 letters in each name.','up to 80 letters.','up to 32 letters in each name.','up to 12 letters.'];
  for(let i=0;i<4;i++){
    if(!valid(vals[i],i))return invalid(fields[i],!vals[i]?
      (i===1?'a line for the letter, please.':'a name for each end of the letter, please.'):errors[i]);
  }
  const payload=pack(vals,only);
  if(G.write(payload).length>4000)return invalid(fields[1],'a little shorter for the link.');
  return {vals,only,payload};
}
$('#make').onclick=()=>{
  if(job||stopped||D.open)return;
  releaseHands();silence();resetShare();fields.forEach(e=>e.value='');plain.checked=false;
  syncMaker();D.style.removeProperty('--vt');D.style.removeProperty('--vh');
  D.showModal();D.scrollTop=0;fields[0].focus();
};
D.oninput=()=>{if(!job){resetShare();syncMaker();}};
$('#back').onclick=()=>{job?.abort();D.close();};
D.addEventListener('close',()=>{
  if(D.open)return;
  job?.abort();resetShare();fields.forEach(e=>e.value='');plain.checked=false;syncMaker();wake();
});
G.fit(D);
$('#send').onclick=()=>{
  if(job||stopped||!D.open)return;
  resetShare();const x=draft();
  if(x)G.send(address(x.payload),{info,box});
};
async function webm(draw,sound,signal,progress){
 const {width,height,fps,bitrate}=options,seconds=16,{round,floor}=Math,now=()=>performance.now()/1000
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width,height,framerate:fps,bitrate},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||sound&&!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=document.createElement('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 function close(){
  for(const q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',close,{once:true})
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  video=encoder(VideoEncoder,v,1)
  if(sound){
  audio=encoder(AudioEncoder,a,2)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   if(j%30720===0){await new Promise(r=>setTimeout(r,0));check()}
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  }
  for(let i=0;i<seconds*fps;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();await draw(g,i/fps);check()
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/fps)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*fps))
  }
  await video.flush();check()
  if(frames.length<seconds*fps+(sound?seconds*50:0)||sound&&first===undefined)throw Error('incomplete')
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  let track
  if(sound){
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  }
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,...(sound?[track]:[])),cluster)],{type:'video/webm'})
 }finally{
  signal.removeEventListener('abort',close);close()
  canvas.width=canvas.height=0
 }
}
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  if(file!==f||!D.open||stopped)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;
  document.body.append(a);a.click();a.remove();
  info.textContent=tr('if nothing saved, open this page in your browser.');
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(job)return job.abort();
  if(!D.open||stopped||document.hidden)return;
  if(file)return deliver(file);
  const x=draft();if(!x)return;
  const key=G.write(x.payload),again=prepared?.key===key?prepared:null;
  const task=job=new AbortController(),signal=task.signal,r=again?.r||shelf();
  const controls=[...fields,plain,$('#send')],reduced=again?.reduced??calm.matches;
  let timer;
  function check(){if(signal.aborted||job!==task)throw Error('cancel');}
  function percent(p){
    if(signal.aborted||job!==task)return;
    clearTimeout(timer);timer=setTimeout(()=>{if(job===task){task.abort();info.textContent=tr('try again');}},45000);
    F.textContent=tr('cancel · {percent}%').replace('{percent}',String(Math.round(100*clip(p))));
  }
  function end(){
    if(job!==task)return;
    clearTimeout(timer);job=null;
    if(signal.aborted)prepared=null;
    if(!prepared)r.keep([]);
    controls.forEach(e=>e.disabled=false);
    F.textContent=tr(file?'send or save':prepared?'tap to record':'as a video');
    wake();
  }
  function paint(c,t){check();return filmFrame(c,t,x.vals,r,x.only,reduced,!!again);}
  signal.addEventListener('abort',end,{once:true});
  controls.forEach(e=>e.disabled=true);box.hidden=true;info.replaceChildren();percent(0);
  silence();cancelAnimationFrame(raf);raf=0;
  try{
    let sound,blob;
    if(again){
      const [mime,...rest]=again.formats;prepared=null;
      try{blob=await webFilm(paint,again.sound,signal,percent,mime);}
      catch(e){check();if(!rest.length)throw e;prepared={...again,formats:rest};return;}
    }else{
      prepared=null;
      const lib=await bound(import('/weightless/movie.js').catch(()=>null));check();
      await bound(fonts,2000);check();
      sound=x.only?null:track(48000,'film');
      let test;
      if(lib)try{test=await bound(lib.canFilm({...options,sound}));}catch{}
      check();
      if(test?.ok&&test.how==='fast')try{
        blob=(await lib.film({...options,seconds:16,sound,signal,draw:paint,onProgress:percent})).blob;
      }catch(e){if(e?.message==='painting')throw e;}
      check();
      if(!blob?.size&&window.VideoEncoder&&window.VideoFrame&&(!sound||window.AudioEncoder&&window.AudioData)){
        try{blob=await webm(paint,sound,signal,percent);}
        catch(e){if(e?.message==='painting')throw e;}
      }
      check();
      if(!blob?.size){
        const types=formats(x.only);if(!types.length)throw Error('unavailable');
        const list=x.only?['letter']:reduced?['shut','open','good','letter-dog','letter','belly','done']:
          ['shut','open','letter',...poses];
        for(const k of list){
          check();if(!await r.get(k).ready)throw Error('painting');percent(0);
        }
        check();prepared={key,r,sound,reduced,formats:types};return;
      }
    }
    check();if(!blob?.size)throw Error('empty');
    const ext=blob.type.startsWith('video/webm')?'webm':'mp4';
    file=new File([blob],tr((x.only?'letter.':'welcomehome.')+ext),{type:'video/'+ext});
  }catch(e){
    if(!signal.aborted)info.textContent=tr(e?.message==='painting'?'the film needs its paintings. try again?':
      e?.message==='unavailable'?'video isn’t available here. the link works.':'you can send the link.');
  }finally{end();}
};
G.nap(()=>{
  stopped=true;cancelAnimationFrame(raf);raf=0;last=0;
  job?.abort();releaseHands();silence();
},()=>{
  stopped=false;last=0;navigate();wake();
});
for(const event of ['hashchange','popstate','pageshow'])addEventListener(event,navigate);
fonts?.then(wake);
start();
window.WELCOMEHOME={seconds:16,draw:(ctx,t)=>{
  const plain=quiet&&ctx.canvas.height>=ctx.canvas.width;
  return filmFrame(ctx,t,sample(),publicArt,plain,calm.matches);
}};
})();
