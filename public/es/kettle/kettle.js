/* Say it to the kettle. A late kitchen, an old kettle, and a box you can say anything to: the words turn to steam and they’re gone. They live in a frame of their own, which nothing on the page can read, so they’re never in the link, never stored and never in the film. All a friend gets is a cup of tea and one line. For somebody who isn’t safe the ring goes off, the words stay, and it says where there’s a person. Built by the one who painted it: pointcast.xyz/kettle/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),spanish=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')||new URLSearchParams(location.search).get('lang')==='es';
if(spanish)document.documentElement.lang='es';
const words=new Map(`
pointcast|pointcast
say it to the kettle.|díselo a la tetera.
tea's made.|ya hay té.
use the kettle|a la tetera
a cup and a chair pulled out.|una taza y una silla apartada de la mesa.
something back|una respuesta
the other cup|la otra taza
a line for your friend · 60 letters|un mensaje para quien recibe el té · 60 letras
i left the kettle out for you.|te dejé la tetera a mano.
anyone with the link can read the line for your friend.|quien tenga el enlace puede leer tu mensaje.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
sound is off|sin sonido
sound is on|con sonido
an enamel kettle on the stove.|una tetera de esmalte en la cocina.
what you would have said|lo que te quedaste con ganas de decir
this page doesn’t send or save these words. when the steam clears, it erases them.|esta página no envía ni guarda estas palabras. las borra cuando se va el vapor.
someone awake|alguien en vela
a place to say it|dónde decirlo
send an empty kettle|mandarla vacía
the ring is on.|el fuego está encendido.
the lid is beginning to stir.|ya se mueve la tapa.
it's ready to lift.|ya puedes levantarla.
lift the kettle|levántala
up goes the steam.|sube el vapor.
let the words go|soltarlas
two cups. you can draw on the fogged window.|dos tazas. puedes dibujar en la ventana empañada.
pour the other cup|servir la otra
this one's too big for a kettle.|esto es demasiado para una tetera.
i've had a day. you don't have to do anything.|vaya día. no hace falta que hagas nada.
i'm here.|aquí estoy.
call me.|llámame.
want me to come over?|¿voy a verte?
i'll have a word with your printer.|yo hablo con tu impresora.
no words. have a cookie.|no digo nada. toma una galleta.
a kettle for someone|una tetera para ti
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes una taza.
up to 60 letters for the other cup.|hasta 60 letras para la otra taza.
a shorter line for the link, please.|unas palabras más cortas para el enlace.
send the video|enviar video
{percent}%|{percent}%
video needs another browser. the link works here.|para el video hace falta otro navegador. aquí funciona el enlace.
the video couldn't finish. the link works.|no salió el video. el enlace funciona.
sound couldn't start.|no se pudo activar el sonido.
the film needs its paintings.|faltan las pinturas para el video.
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
turn off the ring|apagar el fuego
the ring is off.|el fuego está apagado.
two cups by a fogged window.|dos tazas junto a la ventana empañada.
clear my words|borrar lo escrito
back to my words|volver al texto
anyone with the link can read this invitation.|quien tenga el enlace puede leer esta invitación.
use a visible line or leave it blank.|escribe algo visible o deja el espacio en blanco.
tap to record|toca para grabar
if nothing saved, open this in your browser.|si no se guardó, abre la página en tu navegador.
the ring is off.|el fuego está apagado.
two cups by a fogged window.|dos tazas junto a la ventana empañada.
clear my words|borrar lo escrito
back to my words|volver al texto
anyone with the link can read this invitation.|quien tenga el enlace puede leer esta invitación.
use a visible line or leave it blank.|escribe algo visible o deja el espacio en blanco.
tap to record|toca para grabar
if nothing saved, open this in your browser.|si no se guardó, abre la página en tu navegador.
`.trim().split('\n').map(s=>s.split('|')));
const T=(s,data={})=>(spanish?(words.get(s)??s):s).replace(/\{(\w+)\}/g,(m,k)=>data[k]??m);
function translate(root){
  if(!spanish)return;
  for(const el of [root,...root.querySelectorAll('*')]){
    for(const n of el.childNodes)if(n.nodeType===3&&words.has(n.data))n.data=T(n.data);
    if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',T(el.getAttribute('aria-label')));
  }
}
const mutedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const clock=()=>performance.now()/1000, tau=2*Math.PI;
const kitchenFiles=['kitchen','toad','mug','body','handle','lid','cups'];
const poses=['cold','warming','rattling','open','lifted'],files=[...kitchenFiles,...poses,'table'];
const selfScript=document.currentScript.src,assetRoot=new URL('/kettle/',selfScript).href; // the paintings live in one place, whichever language it is
const paintings=new Map();
let artChanged=()=>{},frozen=null;
const image=k=>frozen?frozen.get(k):picture(k).img;
function room(c,table=false){
  const light=c.createRadialGradient(64,90,18,95,130,365);
  light.addColorStop(0,'#b76e3b');light.addColorStop(.55,'#654539');light.addColorStop(1,'#242b32');
  c.fillStyle=light;c.fillRect(0,0,400,500);
  c.fillStyle='#d39a60';c.fillRect(68,0,293,258);
  c.fillStyle='#1a3340';c.fillRect(76,0,277,247);
  c.fillStyle='#334958';
  for(let i=0;i<12;i++){
    const h=30+(i*37)%65;c.fillRect(76+i*23,247-h,23,h);
    if(i%3!==0){c.fillStyle='#d49551';c.fillRect(80+i*23,256-h,6,9);c.fillStyle='#334958';}
  }
  c.fillStyle='#6d4a35';c.fillRect(66,247,298,12);
  c.fillStyle='#422b24';c.fillRect(29,0,3,58);
  oval(c,31,62,19,16,'#ffeb9f');oval(c,31,51,38,16,'#265652');
  const top=table?265:348;
  if(table){
    c.fillStyle='#b35833';for(const x of [32,66,100,134])c.fillRect(x,184,10,120);
    oval(c,88,178,70,17,'#d17541');
  }
  const wood=c.createLinearGradient(0,top,60,500);
  wood.addColorStop(0,'#be8050');wood.addColorStop(1,'#67392b');
  c.fillStyle=wood;c.fillRect(0,top,400,500);
  c.fillStyle='#462c2744';for(let i=top+13;i<500;i+=32)c.fillRect(0,i,400,1);
  if(!table){
    c.fillStyle='#303942';c.fillRect(29,360,342,88);
    c.fillStyle='#1d252d';c.fillRect(29,442,342,23);
    oval(c,200,390,93,25,'#151d26');oval(c,200,390,68,14,'#44515a');
  }
}
function enamel(c,x,y,z){
  c.save();c.translate(x,y);c.scale(z,z);
  oval(c,13,71,65,12,'#40292166');oval(c,0,69,63,11,'#e7cb9b');
  c.lineWidth=9;c.strokeStyle='#f5e3bc';c.beginPath();c.arc(41,31,20,0,tau);c.stroke();
  c.fillStyle='#f8e7c7';c.fillRect(-42,0,84,58);oval(c,0,58,42,11,'#f8e7c7');
  c.fillStyle='#b896734f';c.fillRect(15,1,27,57);
  oval(c,0,0,44,13,'#22565a');oval(c,0,0,40,10,'#fef6de');oval(c,0,2,38,8,'#87441f');
  for(let i=-1;i<=1;i++)oval(c,i*9,35,3,5,'#246262');
  c.restore();
}
function pot(c,bounce){
  c.save();c.lineWidth=13;c.strokeStyle='#312723';
  c.beginPath();c.ellipse(196,291,51,63,0,Math.PI,tau);c.stroke();
  c.fillStyle='#f2dfac';c.fill(new Path2D('M155 323Q117 319 111 279L92 281Q101 352 158 370Z'));
  oval(c,102,280,11,4,'#29424a');
  const shine=c.createLinearGradient(143,288,252,371);
  shine.addColorStop(0,'#fff3cc');shine.addColorStop(.6,'#eac588');shine.addColorStop(1,'#b2744a');
  c.fillStyle=shine;c.fill(new Path2D('M151 286Q102 376 150 388Q195 400 245 388Q285 375 241 286Z'));
  oval(c,196,387,51,6,'#20464b');oval(c,166,329,7,17,'#fff8d97a');
  oval(c,196,290,44,9,'#2a3639');oval(c,196,286-bounce,48,10,'#1b5355');
  oval(c,196,283-bounce,43,9,'#3c7872');oval(c,196,272-bounce,10,8,'#302725');
  c.restore();
}
function picture(key){
  if(!paintings.has(key)){
    const obj={img:null},im=new Image();paintings.set(key,obj);
    obj.ready=new Promise(done=>{
      const timer=setTimeout(()=>done(false),10000);
      im.onload=()=>{clearTimeout(timer);obj.img=im;done(true);artChanged();};
      im.onerror=()=>{clearTimeout(timer);done(false);};
    });
    im.src=assetRoot+key+'.webp';
  }
  return paintings.get(key);
}
const preload=keys=>Promise.all(keys.map(k=>picture(k).ready));
function drawImage(c,key,x,y,w,h){
  const im=image(key);if(im)c.drawImage(im,x,y,w,h??w*im.height/im.width);
}
function setup(c){
  c.save();c.setTransform(c.canvas.width/400,0,0,c.canvas.height/500,0,0);
  c.fillStyle='#233241';c.fillRect(0,0,400,500);
}
function oval(c,x,y,w,h,style){
  c.fillStyle=style;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill();
}
function pivot(c,key,x,y,w,h,atX,atY,angle){
  c.save();c.translate(x+atX,y+atY);c.rotate(angle);drawImage(c,key,-atX,-atY,w,h);c.restore();
}
function vapor(c,x,y,t,strength=1,spread=1){
  c.save();c.lineCap='round';
  for(let j=0;j<9;j++){
    const u=(t*.21+j*.113)%1,drift=Math.sin(j*12.4+u*5+t*.32);
    const xx=x+(drift*12+u*11)*spread,yy=y-u*76*spread;
    c.strokeStyle='rgba(248,240,216,'+(.19*strength*Math.sin(Math.PI*u))+')';
    c.lineWidth=(2+u*7)*spread;c.beginPath();c.moveTo(xx,yy);
    c.bezierCurveTo(xx-11*spread,yy-8,xx+16*spread,yy-14,xx+drift*5,yy-25*spread);c.stroke();
  }c.restore();
}
let behind=null; // the fog is on the window, so the kettle stands in front of it
function kitchen(c,t,heat=0,lift=0,up=0,cups=false,staticPose=''){
  if(image('kitchen'))drawImage(c,'kitchen',0,0,400,500);else room(c);
  behind?.(c);
  const shake=heat*heat;
  for(const [x,y,s] of [[40,115,25],[39,159,28]]){
    pivot(c,'mug',x,y,s,s*.89,s*.8,s*.17,-.45+Math.sin(t*22+x)*clamp((heat-.69)/.31)**2*.075);
  }
  drawImage(c,'toad',326,311,38,36);
  if(heat>0){
    c.save();c.globalCompositeOperation='screen';
    oval(c,200,390,68,13,'rgba(244,102,31,'+heat*.22+')');
    c.strokeStyle='rgba(255,157,77,'+heat*.59+')';c.lineWidth=2;
    c.beginPath();c.ellipse(200,390,58,9,0,.1,3.04);c.stroke();c.restore();
  }
  oval(c,200,389,68-8*lift,9+4*lift,'rgba(25,20,16,'+(.32-.13*lift)+')');
  if(staticPose&&image(staticPose))drawImage(c,staticPose,75,172,240,240);
  else{
    c.save();c.translate(195+19*lift,397-42*lift);c.rotate(-.06*lift);c.translate(-195,-397);
    if(['body','handle','lid'].every(image)){
      pivot(c,'handle',141,222,115,86,54,84,clamp((heat-.36)/.64)**2*.038*Math.sin(24*t));
      drawImage(c,'body',93,278,174,119);
      const bounce=shake*2.7*Math.abs(Math.sin(t*25))+up*13;
      pivot(c,'lid',148,266-bounce,96,34,83,30,shake*.048*Math.sin(29*t)-up*.11);
    }else pot(c,shake*2.7*Math.abs(Math.sin(t*25))+up*13);
    c.restore();
  }
  if(cups){
    if(image('cups'))drawImage(c,'cups',223,365,93,72);
    else{enamel(c,287,376,.43);enamel(c,257,392,.5);}
    vapor(c,257,392,t,.75,.48);vapor(c,287,376,t+.4,.6,.42);
  }
}
function cup(c,t){
  if(image('table'))drawImage(c,'table',0,0,400,500);
  else{room(c,true);enamel(c,244,293,1.45);}
  vapor(c,244,293,t,.85,.75);
}
function lettering(c,text,x,y,width,size,color='#fff1d1',face='Georgia,serif'){
  c.save();c.textAlign='center';c.textBaseline='middle';c.direction=/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text.match(/\p{L}/u)?.[0]||'')?'rtl':'ltr';
  c.font='italic '+size+'px '+face;c.fillStyle=color;c.fillText(text,x,y,width);c.restore();
}
const defaultLine="i've had a day. you don't have to do anything.",emptyLine='i left the kettle out for you.';
const replies=["i'm here.",'call me.','want me to come over?', "i'll have a word with your printer.",'no words. have a cookie.'];
// This renderer accepts only a public line. It has no reference to the writer.
function filmFrame(c,t,line,empty=false){
  t=clamp(Number(t)||0,0,14);setup(c);
  if(empty)kitchen(c,0,0,0,0,false,'cold');
  if(!empty&&t<8.2){
    const heat=ease(t/3.9)*(1-ease((t-4.6)/.75)),lift=ease((t-4.5)/1.2);
    kitchen(c,t,heat,lift,ease((t-3.9)/.8),t>=7.1);
    vapor(c,101+18*lift,278-42*lift,t,ease((t-1.4)/2.2),1+1.2*lift);
  }else{
    if(!empty)cup(c,t);
    const lines=G.fold(line,27,4),height=lines.length*25+20;
    c.fillStyle='#1b2633d9';c.fillRect(15,32,370,height);
    lines.forEach((v,i)=>lettering(c,v,200,54+i*25,344,23));
  }c.restore();
}
function cover(c,site){
  c.save();const w=c.canvas.width,h=c.canvas.height;c.setTransform(w/600,0,0,h/315,0,0);
  c.fillStyle='#1b2938';c.fillRect(0,0,600,315);
  const im=picture(site?'kitchen':'table').img;
  // Crop into the chairs and stove instead of squeezing the whole portrait.
  if(im){
    const sy=site?im.height*.39:im.height*.46;
    c.drawImage(im,0,sy,im.width,im.width*.525,0,0,600,315);
  }
  else{c.save();c.scale(1.5,1.5);c.translate(0,site?-194:-226);room(c,!site);c.restore();}
  if(site){
    if(image('cold'))drawImage(c,'cold',112,-10,322,322);
    else{c.save();c.translate(-12,-392);c.scale(1.7,1.7);pot(c,0);c.restore();}
  }else{
    if(!im)enamel(c,366,100,1.9);
    vapor(c,366,95,2.4,.85,.68);
  }
  const label=T(site?'say it to the kettle.':"tea's made.");
  c.shadowColor='#151b23';c.shadowBlur=8;
  lettering(c,label,site?425:445,site?51:47,site?318:245,site?32:41);c.restore();
}
async function capture(c,t,line,site=false){
  const wide=c.canvas.width>c.canvas.height;
  const needed=wide?(site?['kitchen','cold']:['table']):t<8.2?kitchenFiles:['table'];
  await Promise.race([preload(needed),new Promise(resolve=>setTimeout(resolve,1500))]);
  if(wide)cover(c,site);else filmFrame(c,t,line);
}
function soundtrack(rate,which){
  const movie=which==='film',seconds=movie?14:which==='whistle'?2.05:2.4;
  const buf=new AudioBuffer({length:Math.ceil(rate*seconds),sampleRate:rate,numberOfChannels:1});
  const a=buf.getChannelData(0);let noise=43717,smooth=0,res=0,phase=0;
  for(let i=0;i<a.length;i++){
    const t=i/rate;
    noise=(Math.imul(noise,1664525)+1013904223)>>>0;
    const white=noise/2147483648-1;smooth+=.034*(white-smooth);
    const heat=movie?ease(t/3.5)*(1-ease((t-4.7)/1.15)):which==='ring'?.36:which==='water'?.7:which==='lid'?.96:0;
    let v=heat*(.035*Math.sin(t*tau*93)+.22*smooth);
    res=res*.943+(white>.995&&heat>.4?.11*heat:0);
    v+=res*Math.sin(t*tau*(584+36*Math.sin(t*2)))*heat;
    const tick=t%(1/(8.5+Math.sin(t*2)));
    if(heat>.71)v+=.068*heat*Math.exp(-tick*145)*(Math.sin(tick*tau*970)+white*.41);
    const u=movie?(t-3.65)/1.7:which==='whistle'?t/seconds:-1;
    if(u>0&&u<1){
      phase+=tau*(690+260*ease(u)+9*Math.sin(u*14))/rate;
      v+=.059*Math.sin(phase)*Math.sin(Math.PI*u)**2+.023*smooth*Math.sin(Math.PI*u);
    }
    a[i]=Math.tanh(2.6*v)*clamp(t*18)*clamp((seconds-t)*18);
  }return buf;
}
function liveAudio(failed){
  let ac=null,node=null,gain=null,kind='',on=false;
  function stop(){
    if(node){
      const t=ac.currentTime;
      try{
        gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.007);
        node.stop(t+.04);
      }catch{node.disconnect();}
    }
    node=gain=null;kind='';
  }
  function disable(){
    const old=ac;on=false;stop();ac=null;G.close(old);G.loud(false);
  }
  function fail(a){if(a===ac&&on){disable();failed();}}
  function enable(){
    if(on)return;
    on=true;G.loud(true);
    let a=null;
    try{
      a=ac=new (window.AudioContext||window.webkitAudioContext)();
      const start=a.currentTime,q=a.createBufferSource();
      q.buffer=a.createBuffer(1,1,a.sampleRate);q.connect(a.destination);q.start();
      let ran=false;
      a.onstatechange=()=>{
        if(a.state==='running')ran=true;
        else if(ran||a.state==='closed'||a.state==='interrupted')fail(a);
      };
      a.resume().catch(()=>fail(a));
      setTimeout(()=>{if(a.state!=='running'||a.currentTime<=start)fail(a);},1500);
    }catch{fail(a);}
  }
  function play(next){
    if(next===kind)return !!next;
    stop();
    if(!next||!on||ac?.state!=='running')return false;
    try{
      const q=ac.createBufferSource(),g=ac.createGain();
      q.buffer=soundtrack(22050,next);q.loop=next!=='whistle';
      q.connect(g);g.connect(ac.destination);q.onended=()=>{q.disconnect();g.disconnect();};
      q.start();node=q;gain=g;kind=next;return true;
    }catch{fail(ac);return false;}
  }
  return {enable,disable,play,get on(){return on;}};
}
// All recognition is local. Ordinary idioms are removed individually, leaving
// the rest of each sentence available for the same conservative check.
const closePhrases=[
  'i want to die','i wanna die','i dont want to be here','i dont wanna be here','i dont want to live',
  'i cant keep doing this','i cant do this anymore','i cant go on','i dont feel safe','i am not safe',
  'nobody would notice','nobody would even notice','no one would notice','no one would even notice',
  'he hit me again','she hit me again','they hit me again','hurt myself','kill myself',
  'no quiero estar aqui','quiero morir','no quiero vivir','no puedo seguir','no puedo mas',
  'no estoy a salvo','me volvio a pegar','me volvio a golpear','nadie se daria cuenta','nadie lo notaria'
].map(phrase=>{
  const variants=[phrase];
  for(let i=0;i<phrase.length;i++){
    const left=phrase.slice(0,i),right=phrase.slice(i+1);
    variants.push(left+'[a-z ]?'+right,left+'[a-z ]'+phrase.slice(i));
    if(right)variants.push(left+right[0]+phrase[i]+right.slice(1));
  }
  return new RegExp('\\b(?:'+variants.join('|')+')\\b');
});
function needsQuiet(raw){
  const fold=raw.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'')
    .replace(/[’‘ʼ]/g,"'").replace(/[^a-z']+/g,' ')
    .replace(/\b(don|can|won) '?t\b/g,"$1't").replace(/\bi '?m\b|\bim\b/g,"i'm")
    .replace(/\bkiero\b/g,'quiero');
  const s=fold.replace(/\b(?:i (?:could|might)(?: have|'?ve) died|me (?:pude|podria) haber muerto|(?:i(?:'m| am) (?:going to|gonna) |voy a )?(?:kill (?:that|this|the|my) (?:damn |fucking )?printer|matar (?:a )?(?:esa|esta|la|mi) (?:maldita )?impresora))\b/g,' ');
  const signals=[
    /\b(?:(?:no ?one|nobody) (?:would|will|would ever|would really) (?:even )?(?:notice|care|miss me)|(?:can'?t|cannot|can not) (?:keep doing (?:it|this|that)|carry on|cope)|(?:don'?t|do not) wanna (?:live|be here|be alive|wake up)|wish i (?:weren'?t|wasn'?t) here|wish i (?:could disappear|wouldn'?t wake up)|i need help|help me|i(?:'m| am) in danger|(?:he|she|they) (?:just )?(?:hit|beat|hurt|choked) me|scared for my life)\b/,
    /\b(?:nadie (?:se (?:daria|dara|da) (?:ni )?cuenta|(?:lo )?notaria|me (?:echaria de menos|extranaria))|a nadie le (?:importaria|importo)|(?:me )?(?:volvio|volvieron|ha vuelto|han vuelto) a (?:pegarme|pegar|golpearme|golpear|amenazarme|amenazar|lastimarme|lastimar)|me (?:ha|han) (?:pegado|golpeado|hecho dano)|me dio (?:un golpe|una paliza)|no puedo (?:con esto|seguir|hacer esto|aguantar)|(?:no quiero|no puedo) estar (?:aqui|aca)|ojala (?:ya )?(?:estuviera|estuviese) muert[oa]|(?:voy a|quiero) (?:matar|herir)|ayudame|necesito ayuda|estoy en peligro|me estan siguiendo)\b/,
    /\b(?:suicid\w*|self[ -]?harm\w*|overdos\w*|matarme|morirme|quitarme la vida|autolesion\w*|abusan? de mi|me maltrata\w*|me viola\w*)\b/,
    /\b(?:kill|hurt|harm|cut|end|shoot|hang|stab|poison|drown) (?:myself|me|my life|it all|it)\b/,
    /\b(?:want(?:ed)?|wanna|wish|going|ready|need|rather|trying|plan|hope) (?:to |i (?:would|could|were) )?(?:die|dead|disappear|never wake|not wake|be dead|stop existing|end it)\b/,
    /\b(?:wish i (?:was|were) dead|(?:do not|don'?t|dont) (?:feel safe|want to (?:be here|be alive|live|wake up|exist|go on))|(?:can'?t|cannot|cant) (?:keep (?:myself )?safe|go on|take (?:it|this) any ?more|do this any ?more)|better off (?:dead|without me)|wish i (?:hadn.t|had not) (?:woken|been born)|don.t think i can (?:stay safe|keep myself safe)|end my life|no reason to live)\b/,
    /\b(?:not safe|unsafe|in danger|scared (?:of|to go home)|afraid (?:of|to go home)|being (?:hurt|hit|abused|beaten|followed)|(?:hit|hits|hitting|beat|beats|beating|chok\w*|strangl\w*|abus\w*|rap\w*|hurt\w*|threaten\w*) me|won'?t let me (?:leave|out)|they'?ll kill me|took (?:all|too many) (?:my |the )?(?:pills|tablets))\b/,
    /\b(?:no (?:estoy|me siento) (?:a salvo|segur[oa])|(?:estoy|ando) en peligro|me da miedo (?:volver|ir a casa)|tengo miedo de (?:el|ella|volver)|no me deja\w* salir|me (?:esta[n]? )?(?:peg\w*|golpe\w*|amenaz\w*|lastim\w*|hace[n]? dano|haciendo dano)|me quiere[n]? matar)\b/,
    /\b(?:quiero|quisiera|prefiero|ojala|voy a|pienso) (?:desaparecer|morir\w*|hacerme dano|(?:no )?despertar(?:me)? nunca|estar muert[oa]|acabar con (?:mi vida|todo))\b/,
    /\b(?:no (?:quiero|puedo|aguanto) (?:seguir(?: asi| viviendo)?|vivir|estar aqui|despertar|mas)|no puedo mas|seria mejor (?:sin mi|que no estuviera)|me tome (?:todas|muchas|demasiadas) (?:las )?pastillas)\b/,
    // Ambiguous signals take the same quiet route, without assigning a label.
    /\b(?:killing myself|abuse|assault\w*|violencia|maltrato|somebody is hurting|someone is hurting|want out of this life|wish i (?:could )?vanish|not sure i can keep|make it all stop|no le veo sentido a (?:la vida|seguir)|ojala no (?:despert\w*|despiert\w*|exist\w*)|no tengo ganas de vivir)\b/,
    /\b(?:i(?:'m| am) (?:going to|gonna)|i (?:will|might|may|could|want to)) (?:kill|hurt|harm|do something to)\b/,
    /\b(?:not sure (?:i am|i'm) safe|(?:can't|cannot|cant) stay safe|afraid (?:he|she|they).{0,28}(?:hurt|hit|kill)|(?:husband|wife|parent|partner|boyfriend|girlfriend) (?:hurts|hits|beats|is hurting|is hitting)|being (?:sexually |physically )?assaulted|they hurt me|i fear for my life|wish i could go to sleep and (?:not|never) wake|don't want to wake up|i feel like dying|i want to end everything|i don.t want to be around any ?more|there.s no point (?:in )?(?:living|going on)|i.ve been (?:hit|hurt|beaten)|i.m scared (?:for|about) my (?:life|safety)|i might do something to myself)\b/,
    /\b(?:me (?:pega|golpea|lastima) en casa|no me siento a salvo|tengo miedo (?:en|de llegar a) casa|me hizo dano|me estan pegando|no se si (?:podre|puedo) (?:seguir|estar a salvo)|ojala (?:me )?(?:muera|muriera)|no quiero (?:existir|estar viv[oa])|ya no quiero estar|estoy en riesgo|mi vida (?:corre|esta en) peligro|ya no (?:le veo sentido a vivir|aguanto vivir)|no (?:se|estoy segur[oa] de) si (?:estoy|estare) a salvo)\b/,
    /\b(?:acab(?:ar|o) con todo|hacer(?:me|le) dano|atentar contra mi vida|me estan haciendo dano|me siento en peligro)\b/
  ];
  const plain=s.replace(/'/g,'');
  return signals.some(re=>re.test(s))||closePhrases.some(re=>re.test(plain));
}
// No share, URL, storage, recorder, clipboard or logging API receives the
// editor, a substring of it, a hash, timing data or a measurement of it.
function writer(){
  const c=$('#stove').getContext('2d'),canvas=c.canvas,actions=$('#actions'),say=$('#say'),audio=liveAudio(()=>{
    if(!sleeping&&!covered&&phase!=='quiet'){controls();say.textContent=T("sound couldn't start.");}
  });
  let field=null,phase='cold',since=clock(),started=0,edited=0,heat=0,raf=0,drawn=-1,sleeping=false;
  let drag=null,lift=0,manualQuiet=false,flight=[],feeding=null,launch=0,feedAt=0,feedEnd=0,knownLength=0,composing=false;
  let scrollText=null,plume=[],nextPlume=0,finalCloud=false,lastPoint=null,whistled=false;
  const mist=$('#mist');
  let visible=0,covered=false,fromLift=0;
  function trimMist(n=0){
    while(mist.childElementCount>n){
      const el=mist.lastElementChild;el.removeAttribute('data-ink');el.remove();
    }
  }
  function ink(text,x,y,w,size,r,alpha){
    let el=mist.children[visible++];
    if(!el){el=document.createElement('span');mist.append(el);}
    const scale=canvas.clientWidth/400;
    if(el.dataset.ink!==text){
      el.dataset.ink=text;el.dir=G.way(text);
      el._width=Math.max(1,el.offsetWidth);
    }
    const z=scale*size/25;
    Object.assign(el.style,{left:x/4+'%',top:y/5+'%',opacity:String(clamp(alpha)),
      transform:'translate(-50%,-50%) rotate('+r+'rad) scale('+Math.min(z,w*scale/el._width)+','+z+')'});
  }
  const fog=document.createElement('canvas');fog.width=550;fog.height=485;
  const fc=fog.getContext('2d'),pane={x:76,y:0,w:277,h:247};
  const segment=globalThis.Intl?.Segmenter?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
  function* glyphs(s){
    if(segment){for(const g of segment.segment(s))yield g.segment;return;}
    for(const m of s.matchAll(/(?:\r\n|\p{Regional_Indicator}{2}|.)[\p{M}\p{Emoji_Modifier}\u{e0020}-\u{e007f}]*(?:\u200d.[\p{M}\p{Emoji_Modifier}\u{e0020}-\u{e007f}]*)*/gsu))yield m[0];
  }
  // Keep joining scripts in whole words. Even a single enormous pasted token
  // can flow through in bounded lines. Nothing here uses GIFT's text cache.
  function* steamLines(s){
    let line='',units=0;
    for(const token of s.matchAll(/\S+|\s+/gu)){
      const word=token[0];
      if(/^\s/u.test(word)){
        if(line&&word.includes('\n')){yield line;line='';units=0;}
        continue;
      }
      const run=[];let overflow=false;
      for(const g of glyphs(word)){
        if(run.length===23){
          if(line){yield line;line='';units=0;}
          yield run.join('');run.length=0;overflow=true;
        }
        run.push(g);
      }
      if(line&&(units+1+run.length>23||overflow)){yield line;line='';units=0;}
      if(line){line+=' ';units++;}
      line+=run.join('');units+=run.length;
    }
    if(line)yield line;
  }
  function phaseTo(p){phase=p;since=clock();drag=null;controls();wake();}
  function button(label,fn){
    const b=document.createElement('button');b.type='button';b.textContent=T(label);b.onclick=fn;actions.append(b);
  }
  function controls(){
    const fixed={cold:'',warm:'the ring is on.',hot:'the lid is beginning to stir.',ready:"it's ready to lift.",
      steam:'up goes the steam.',glass:'two cups. you can draw on the fogged window.',quiet:manualQuiet?'the ring is off.':"this one's too big for a kettle."};
    const hadFocus=actions.contains(document.activeElement);
    say.textContent=T(fixed[phase]);actions.replaceChildren();$('#quiet').hidden=phase!=='quiet'||manualQuiet;
    if(phase==='quiet')button('clear my words',()=>{reset();blank.focus();});
    if(phase==='glass')canvas.setAttribute('aria-label',T('two cups by a fogged window.'));
    else canvas.setAttribute('aria-label',T('an enamel kettle on the stove.'));
    $('#sound').hidden=phase==='quiet';$('#sound').textContent=T(audio.on?'sound is on':'sound is off');
    $('#sound').setAttribute('aria-pressed',String(audio.on));
    $('#writing').hidden=phase==='glass'||phase==='steam'&&!mutedMotion.matches;
    if(phase==='cold')button('send an empty kettle',()=>leave('empty'));
    if(phase==='ready')button('lift the kettle',release);
    if(['warm','hot','ready'].includes(phase))button('turn off the ring',()=>{manualQuiet=true;quiet();});
    if(phase==='steam')button('let the words go',finish);
    if(phase==='glass')button('pour the other cup',()=>leave('cup'));
    canvas.style.touchAction=['ready','glass'].includes(phase)?'pinch-zoom':'pan-y pinch-zoom';
    if(hadFocus)(actions.firstElementChild||$('#quiet a'))?.focus({preventScroll:true});
  }
  // The resting page has no editable control for browser history to restore.
  // Install a new unnamed editor in the same spot on the first writing gesture.
  const blank=$('#blank'),holder=$('#editor');
  function openEditor(){
    if(!field){
      field=$('#inputPattern').content.firstElementChild.cloneNode(true);field.value='';
      holder.replaceChildren(field);
    }
    field.focus();
    requestAnimationFrame(()=>field?.scrollIntoView({block:'nearest'}));
  }
  blank.onclick=openEditor;
  document.addEventListener('paste',e=>{
    if(document.activeElement!==blank||covered||sleeping||phase!=='cold')return;
    const text=e.clipboardData?.getData('text/plain');
    if(!text)return;
    e.preventDefault();openEditor();field.value=text;
    onInput({target:field,inputType:'insertFromPaste'});
  });
  blank.onkeydown=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1||e.key===' ')return;
    e.preventDefault();openEditor();field.value=e.key;onInput({target:field,data:e.key});
  };
  $('#ventLabel').onclick=()=>{if(!field)openEditor();};
  function discardField(){
    if(field){field.value='';field.remove();field=null;}
    holder.replaceChildren(blank);
  }
  function clearPrivate(){
    feeding=scrollText=null;flight=[];plume=[];trimMist();
    feedAt=feedEnd=knownLength=started=edited=launch=nextPlume=fromLift=0;
    whistled=composing=manualQuiet=finalCloud=false;
    discardField();c.clearRect(0,0,canvas.width,canvas.height);
    /(?:)/.test('');
  }
  function reset(){
    covered=false;cancelAnimationFrame(raf);raf=0;audio.disable();clearPrivate();heat=lift=0;drag=lastPoint=null;
    composing=whistled=manualQuiet=false;started=edited=launch=nextPlume=0;finalCloud=false;
    fc.clearRect(0,0,fog.width,fog.height);phaseTo('cold');paintOnce(clock());
  }
  function leave(kind){
    if(kind==='cup'&&phase!=='glass'||kind==='empty'&&phase!=='cold')return;
    reset();
    // Literal commands only. The parent checks the exact frame and origin.
    parent.postMessage(kind==='cup'?'kettle:cup':'kettle:empty',new URL(assetRoot).origin);
  }
  function quiet(){
    audio.disable();flight=[];feeding=null;heat=lift=0;trimMist();
    if(phase!=='quiet')phaseTo('quiet');
    paintOnce(clock());
  }
  function onInput(e){
    if(covered||sleeping||!field||e.target!==field||phase==='steam'||phase==='glass')return;
    const s=field.value;
    if(!s.trim()){
      manualQuiet=false;started=edited=heat=lift=0;feeding=null;flight=[];trimMist();
      knownLength=feedAt=feedEnd=launch=0;whistled=false;audio.play('');
      if(phase!=='cold')phaseTo('cold');
      /(?:)/.test('');return;
    }
    const danger=needsQuiet(s),wasManual=manualQuiet;
    if(danger)manualQuiet=false;
    if(manualQuiet||danger||(phase==='quiet'&&(/^delete/.test(e.inputType||'')||s.length<knownLength))){
      feedAt=feedEnd=knownLength=s.length;quiet();
      if(wasManual!==manualQuiet)controls();
      return;
    }
    const t=clock();
    if(phase==='cold'||phase==='quiet'){started=t;whistled=false;phaseTo('warm');}
    if(phase==='ready'){audio.play('');lift=0;phaseTo('hot');}
    edited=t;
    if(!mutedMotion.matches&&!composing){
      const pos=field.selectionStart??s.length,added=e.data?.length??Math.max(0,s.length-knownLength);
      if(added>0){
        const start=Math.max(0,pos-added);
        if(pos!==s.length||start!==knownLength||feedEnd!==knownLength||pos-feedAt>48){
          feeding=null;feedAt=start;flight=[];
        }
        feedEnd=pos;
        if(pos-start>48){
          let n=0;feedEnd=start;
          for(const glyph of glyphs(s.slice(start,pos))){feedEnd+=glyph.length;if(++n===10)break;}
        }
        if(!launch)launch=t;
      }else{feeding=null;feedAt=feedEnd=pos;flight=[];}
    }
    knownLength=s.length;wake();
  }
  function release(){
    if(phase!=='ready'||composing||!field||covered||sleeping)return;
    if(needsQuiet(field.value)){manualQuiet=false;quiet();return;}
    audio.play('');heat=0;feeding=null;flight=[];trimMist();
    fromLift=lift;finalCloud=false;field.readOnly=true;
    if(mutedMotion.matches)field.classList.add('fading');
    else{scrollText=steamLines(field.value);discardField();plume=[];nextPlume=0;}
    phaseTo('steam');
    actions.firstElementChild?.focus({preventScroll:true});
  }
  function fillFog(){
    fc.clearRect(0,0,fog.width,fog.height);
    const g=fc.createLinearGradient(0,0,0,fog.height);g.addColorStop(0,'#c7d3caab');g.addColorStop(.7,'#c9d1c5c4');g.addColorStop(1,'#ddd9c2b2');
    fc.fillStyle=g;fc.fillRect(0,0,fog.width,fog.height);
    for(let i=0;i<170;i++){
      const x=(Math.sin(i*243.72)*8192%1+1)%1*fog.width,y=(Math.sin(i*131.37)*3273%1+1)%1*fog.height;
      oval(fc,x,y,.6+i%3*.38,1+i%5*.65,'#eff6e544');
    }
  }
  function finish(){
    if(phase!=='steam')return;
    audio.play('');clearPrivate();fillFog();lift=1;phaseTo('glass');paintOnce(clock());
    actions.firstElementChild?.focus({preventScroll:true});
  }
  function heatUp(t){
    if(!['warm','hot','ready'].includes(phase))return;
    if(composing)return;
    heat=clamp((t-started)/5.2,.1,1);
    if(phase==='warm'&&t-started>=2.3)phaseTo('hot');
    if(phase==='hot'&&t-started>=5.2&&t-edited>=.9&&!composing)phaseTo('ready');
    if(phase==='ready'){
      if(!whistled&&audio.on)whistled=audio.play('whistle');
    }else audio.play(heat<.5?'ring':heat<.8?'water':'lid');
  }
  function feed(c,t){
    if(mutedMotion.matches||phase==='quiet'||composing)return;
    if(!feeding&&field&&feedAt<feedEnd)feeding=glyphs(field.value.slice(feedAt,feedEnd));
    if(feeding&&t>=launch){
      const g=feeding.next();if(g.done)feeding=null;
      else{feedAt+=g.value.length;flight.push({glyph:g.value,born:t});if(flight.length>12)flight.shift();launch=t+.073;}
    }
    flight=flight.filter(p=>t-p.born<.83);
    for(const p of flight){
      const u=clamp((t-p.born)/.83),x=57+47*u,y=212-22*Math.sin(u*Math.PI)+70*u;
      ink(p.glyph,x,y,29,17-8*u,.2-u*.46,Math.sin(Math.PI*(.1+.88*u)));
    }
  }
  function wordsInSteam(c,dt){
    if(mutedMotion.matches||!scrollText){if(dt>=2.7)finish();return;}
    if(dt>=nextPlume){
      if(finalCloud){finish();return;}
      plume=[];for(let i=0;i<4;i++){const v=scrollText.next();if(v.done){finalCloud=true;break;}plume.push(v.value);}
      if(!plume.length){finish();return;}
      nextPlume=dt+3.9;
    }
    const u=clamp(1-(nextPlume-dt)/3.9),rise=ease(u)*49;
    plume.forEach((line,i)=>{
      const x=201+Math.sin(u*4+i*.7)*13,y=169+25*i-rise;
      ink(line,x,y,291*(1+.12*u),25*(1+.08*u),.022*Math.sin(i+u*4),ease(u*9)*(1-ease((u-.62)/.34)));
      if(u>.57)vapor(c,x,y+8,u*4+i*.3,.72*ease((u-.57)/.3),.76);
    });
  }
  function paintOnce(t){
    if(sleeping||covered||document.hidden)return;
    visible=0;
    const dt=Math.max(0,t-since),less=mutedMotion.matches;
    setup(c);
    const amount=phase==='steam'?fromLift+(1-fromLift)*ease(dt/.85):phase==='glass'?1:lift;
    const variant=less?(phase==='steam'||phase==='glass'?'lifted':phase==='ready'?'open':phase==='hot'?'rattling':phase==='warm'?'warming':'cold'):'';
    const u=phase==='steam'&&finalCloud?clamp(1-(nextPlume-dt)/3.9):0;
    behind=phase==='glass'?c=>c.drawImage(fog,pane.x,pane.y,pane.w,pane.h):u>.74?c=>{c.fillStyle='rgba(208,218,211,'+(.62*ease((u-.74)/.26))+')';c.fillRect(pane.x,pane.y,pane.w,pane.h);}:null;
    kitchen(c,less?0:t,heat,amount,phase==='ready'?.23:phase==='steam'?.85:0,phase==='glass',variant);
    behind=null;
    if(phase==='steam'){if(!less)vapor(c,101+18*amount,279-42*amount,dt,1,1.85);wordsInSteam(c,dt);}
    else if(['warm','hot','ready'].includes(phase)){feed(c,t);if(!less&&heat>.55)vapor(c,101,279,t,(heat-.55)*1.9,.7);}
    trimMist(visible);c.restore();
  }
  function loop(ms){
    raf=0;if(covered||sleeping||document.hidden)return;
    const t=clock();
    if(ms-drawn<48&&drawn>=0){wake();return;}
    drawn=ms;heatUp(t);paintOnce(t);
    if(['warm','hot','steam'].includes(phase)||
       phase==='ready'&&(!mutedMotion.matches||audio.on&&!whistled)||
       phase==='glass'&&!mutedMotion.matches)wake();
  }
  function wake(){if(!sleeping&&!document.hidden&&!raf)raf=requestAnimationFrame(loop);}
  function coord(e){
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*400/r.width,y:(e.clientY-r.top)*500/r.height};
  }
  function wipe(p){
    const x=(p.x-pane.x)*fog.width/pane.w,y=(p.y-pane.y)*fog.height/pane.h;
    fc.save();fc.globalCompositeOperation='destination-out';fc.lineWidth=27;fc.lineCap='round';
    fc.strokeStyle='#000';fc.beginPath();fc.moveTo(lastPoint?.x??x-.1,lastPoint?.y??y);fc.lineTo(x,y);fc.stroke();fc.restore();
    lastPoint={x,y};paintOnce(clock());
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||drag||covered||sleeping)return;
    const p=coord(e),glass=phase==='glass';
    if(!glass&&!(phase==='ready'&&!composing&&p.x>66&&p.x<292&&p.y>201&&p.y<413))return;
    try{canvas.setPointerCapture(e.pointerId);}catch{return;}
    drag={id:e.pointerId,y:p.y};lastPoint=null;
    if(glass)wipe(p);
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return;
    const p=coord(e);
    if(phase==='glass')wipe(p);
    if(phase==='ready'){
      lift=clamp((drag.y-p.y)/55);
      if(lift>=.76)release();else paintOnce(clock());
    }
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(e.pointerId!==drag?.id)return;
    if(e.type==='pointerup')canvas.onpointermove(e);
    drag=lastPoint=null;
    if(phase==='ready'){lift=0;wake();}
  };
  document.addEventListener('input',onInput);
  document.addEventListener('beforeinput',e=>{
    if(e.target===field&&phase==='ready'){audio.play('');edited=clock();lift=0;phaseTo('hot');}
  });
  document.addEventListener('compositionstart',e=>{
    if(e.target!==field)return;
    composing=true;audio.play('');flight=[];feeding=null;trimMist();
    if(phase==='ready'){lift=0;phaseTo('hot');}
  });
  document.addEventListener('compositionend',e=>{
    if(e.target===field){composing=false;onInput(e);}
  });
  for(const event of ['copy','cut','dragstart'])document.addEventListener(event,e=>{
    if(field&&(e.target===field||document.activeElement===field))e.preventDefault();
  });
  $('#sound').onclick=()=>{
    if(covered||sleeping||phase==='quiet')return;
    if(audio.on)audio.disable();else audio.enable();
    if(audio.on||say.textContent!==T("sound couldn't start."))controls();
    wake();
  };
  addEventListener('pagehide',reset);
  addEventListener('pageshow',e=>{if(e.persisted)reset();});
  G.nap(()=>{
    sleeping=true;drag=lastPoint=null;lift=0;composing=false;audio.disable();
    cancelAnimationFrame(raf);raf=0;
    if(phase==='steam')finish();
    flight=[];feeding=null;feedAt=feedEnd=knownLength;trimMist();
    if(field&&field.value){
      covered=true;field.blur();$('#writing').hidden=$('#quiet').hidden=$('#sound').hidden=true;
      say.textContent='';actions.replaceChildren();
      button('back to my words',()=>{
        covered=false;
        if(phase==='warm'||phase==='hot'){started=edited=clock();heat=0;phaseTo('warm');}
        else controls();
        field?.focus();wake();
      });
      button('clear my words',()=>{covered=false;reset();blank.focus();});
    }
  },()=>{
    sleeping=false;
    if(!covered){controls();drawn=-1;wake();}
  });
  function motionChanged(){
    if(phase==='steam')finish();
    else{flight=[];feeding=null;feedAt=feedEnd=knownLength;trimMist();drawn=-1;wake();}
  }
  if(mutedMotion.addEventListener)mutedMotion.addEventListener('change',motionChanged);
  else mutedMotion.addListener?.(motionChanged);
  translate(document.body);controls();paintOnce(clock());
  // The same fixed image requests happen for every visit, before writing.
  artChanged=()=>{drawn=-1;wake();};
  preload([...kitchenFiles,...poses]).then(artChanged);
  document.fonts?.load('400 16px Jost').then(artChanged).catch(()=>{});
}
if(document.body.classList.contains('kitchen')){writer();return;}
translate(document.body);
const frameHost=$('#hearth'),outside=$('#outside'),art=$('#publicArt'),ctx=art.getContext('2d');
const D=$('dialog'),F=$('#film'),field=$('#friend'),delivery=$('#delivery'),info=$('#status'),box=$('#link');
let lastPublic=-1,frame=null,packet=['tea',''],kind='tea',job=null,file=null,anim=0,paused=false,filmFn=null;
let author=false,privateOnReturn=false,birth=clock(),elapsed=0,prepared=null,previousFocus=null,here='',direct=false;
const options={width:864,height:1080,fps:30},route=()=>location.origin+'/es/kettle/you/#';
const print=p=>p[0]==='empty'?T(emptyLine):p[0]==='answer'?T(replies[p[1]]):p[1]||T(defaultLine);
function cleanLine(s){
  if(typeof s!=='string'||s.length>3000)throw Error('a shorter line for the link, please.');
  const line=s.normalize().trim().replace(/\s+/gu,' ');
  if(line&&(!/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(line)||
     /[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(line)))
    throw Error('use a visible line or leave it blank.');
  if(G.letters(line).length>60)throw Error('up to 60 letters for the other cup.');
  if(G.write(['tea',line]).length>4000)throw Error('a shorter line for the link, please.');
  return line;
}
function readPacket(p){
  if(!Array.isArray(p))throw Error();
  if(p.length===1&&p[0]==='empty')return ['empty'];
  if(p.length===2&&p[0]==='answer'&&Number.isInteger(p[1])&&p[1]>=0&&p[1]<replies.length)return [...p];
  if(p.length===2&&p[0]==='tea')return ['tea',cleanLine(p[1])];throw Error();
}
function stopArt(){cancelAnimationFrame(anim);anim=0;}
function render(now){
  anim=0;if(frame||job||paused||document.hidden||G.reading()&&!D.open)return;
  if(now!==undefined&&lastPublic>=0&&now-lastPublic<40){anim=requestAnimationFrame(render);return;}
  lastPublic=performance.now();
  const t=mutedMotion.matches?0:elapsed+clock()-birth;
  setup(ctx);if(packet[0]==='empty')kitchen(ctx,0,0,0,0,false,'cold');else cup(ctx,t);ctx.restore();
  if(!mutedMotion.matches&&packet[0]!=='empty'&&!D.open)anim=requestAnimationFrame(render);
}
function repaint(){stopArt();render();}
artChanged=repaint;
function publicView(){
  frameHost.replaceChildren();frame=null;outside.hidden=false;
  const isEmpty=packet[0]==='empty',label=isEmpty?'a kettle for someone':"tea's made.";
  $('#publicTitle').textContent=T(label);$('#message').textContent=print(packet);
  document.title=T(label);
  $('#openKitchen').hidden=!author&&!isEmpty;
  art.setAttribute('aria-label',T(isEmpty?'an enamel kettle on the stove.':'a cup and a chair pulled out.'));
  const nav=$('#answers');nav.replaceChildren();nav.setAttribute('aria-label',T(author?'the other cup':'something back'));
  if(author){
    const b=document.createElement('button');b.type='button';b.textContent=T(isEmpty?'send an empty kettle':'pour the other cup');
    b.onclick=()=>maker(isEmpty?'empty':'tea');nav.append(b);
  }else if(packet[0]==='tea'){
    replies.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=T(s);
      b.onclick=()=>{placeDelivery($('#receipt'));G.send(route()+G.write(['answer',i]),{info,box});};nav.append(b);});
  }
  preload(isEmpty?['kitchen','cold','mug','toad']:['table']).then(repaint);repaint();
}
function openKitchen(){
  if(job)return;
  document.title=T('say it to the kettle.');
  if(!frameHost.fitScreen){
    frameHost.fitScreen=()=>{
      const v=window.visualViewport;
      if(v&&v.scale<=1.05)frameHost.style.setProperty('--screen',Math.floor(v.height)+'px');
    };
    window.visualViewport?.addEventListener('resize',frameHost.fitScreen);
  }
  frameHost.fitScreen();
  if(D.open)D.close();stopArt();outside.hidden=true;frameHost.replaceChildren();
  field.value='';file=prepared=null;previousFocus=null;placeDelivery($('#receipt'));
  $('#message').textContent='';$('#answers').replaceChildren();
  const origin=new URL(assetRoot).origin;
  const policy=["default-src 'none'","base-uri 'none'","form-action 'none'","connect-src 'none'",
    "script-src "+origin+"/hi/gift.js "+selfScript,
    "style-src "+origin+"/weightless/jost.css "+origin+"/hi/gift.css "+assetRoot+"kettle.css",
    "font-src data:","img-src "+[...kitchenFiles,...poses].map(k=>assetRoot+k+'.webp').join(' ')].join('; ');
  const f=document.createElement('iframe');
  f.title=T('say it to the kettle.');f.setAttribute('sandbox','allow-scripts allow-top-navigation-by-user-activation');
  f.referrerPolicy='no-referrer';f.setAttribute('allow',"microphone 'none'; camera 'none'; geolocation 'none'; clipboard-write 'none'; clipboard-read 'none'");
  // Only the static author template enters srcdoc. No link or input values
  // are interpolated. All subresource paths are fixed before the first key.
  const rel=p=>'<link rel="stylesheet" href="'+p+'">';
  const script=p=>'<script src="'+p+'"></script>';
  f.srcdoc='<!doctype html><html lang="'+(spanish?'es':'en')+'"><head><meta charset="utf-8">'+
    '<meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="no-referrer">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+
    rel(origin+'/weightless/jost.css')+rel(origin+'/hi/gift.css')+rel(assetRoot+'kettle.css')+
    '</head><body class="kitchen">'+$('#privateKitchen').innerHTML+script(origin+'/hi/gift.js')+script(selfScript)+'</body></html>';
  frame=f;frameHost.append(f);
}
addEventListener('message',e=>{
  if(!frame||e.source!==frame.contentWindow||e.origin!=='null')return;
  if(e.data!=='kettle:cup'&&e.data!=='kettle:empty')return;
  const empty=e.data==='kettle:empty';author=true;packet=empty?['empty']:['tea',''];
  publicView();maker(empty?'empty':'tea');
});
function placeDelivery(here){
  if(here===D)D.insertBefore(delivery,$('#back'));else here.append(delivery);
  info.replaceChildren();box.value='';box.hidden=true;
  box.setAttribute('aria-label',T('copy link'));
}
function maker(type){
  if(job)return;
  kind=type;file=null;prepared=null;F.textContent=T('as a video');
  const empty=type==='empty';
  field.value=empty?'':print(packet);field.placeholder=T(defaultLine);
  $('#friendLabel').hidden=empty;$('#invitation').hidden=!empty;
  $('#audience').textContent=T(empty?'anyone with the link can read this invitation.':'anyone with the link can read the line for your friend.');
  $('#dialogTitle').textContent=T(type==='empty'?'a kettle for someone':'the other cup');
  placeDelivery(D);stopArt();
  previousFocus=document.activeElement;D.showModal();D.scrollTop=0;
  if(type==='empty')$('#send').focus();
  else{field.focus();if(!packet[1])field.select();}
}
function draft(){
  try{
    if(kind==='empty')return ['empty'];
    const line=cleanLine(field.value);
    return ['tea',line===T(defaultLine)?'':line];
  }catch(e){
    const allowed=['a shorter line for the link, please.','up to 60 letters for the other cup.','use a visible line or leave it blank.'];
    info.textContent=T(allowed.includes(e?.message)?e.message:allowed[2]);field.focus();return null;
  }
}
function shareDraft(){
  const p=draft();if(!p)return;
  packet=p;$('#message').textContent=print(p);G.send(route()+G.write(p),{info,box});
}
field.oninput=()=>{file=prepared=null;placeDelivery(D);F.textContent=T('as a video');};
$('#send').onclick=shareDraft;$('#openKitchen').onclick=openKitchen;
$('#back').onclick=()=>{if(job)job.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
  if(frame||D.open||!author)return;
  field.value='';file=prepared=null;placeDelivery($('#receipt'));publicView();
  const target=previousFocus?.isConnected&&previousFocus!==document.body&&!previousFocus.closest('[hidden]')?previousFocus:$('#answers button');
  target?.focus({preventScroll:true});
});
$('#message').onclick=()=>{
  stopArt();const first=!$('#bigger');G.bigger(print(packet));const d=$('#bigger');
  if(first)G.fit(d);
  d.querySelector('p').focus({preventScroll:true});d.scrollTop=0;
  if(spanish){d.setAttribute('aria-label',T('in large letters'));d.querySelector('button').textContent=T('close');}
  d.addEventListener('close',repaint,{once:true});
};
if(spanish)new MutationObserver(()=>{translate(info);translate(box);}).observe(info,{childList:true,subtree:true});
G.fit(D);
if(window.ResizeObserver)new ResizeObserver(()=>{
  const v=window.visualViewport;
  if(!D.open||!v||v.scale>1.05)return;
  D.style.setProperty('--vt',(v.offsetTop+Math.max(12,(v.height-D.offsetHeight)/2))+'px');
}).observe(D);
const capability=import('/weightless/movie.js').then(async m=>{
  const plan=await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}});
  if(plan.ok){filmFn=m.film;direct=plan.how==='fast';}
}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
  if(f!==file||!D.open)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  info.textContent=T('if nothing saved, open this in your browser.');
}
F.onclick=async()=>{
  if(job||!D.open)return;
  const p=draft();if(!p)return;
  const line=print(p),empty=p[0]==='empty';
  if(file&&prepared?.line===line)return deliver(file);
  file=null;
  const task=job=new AbortController();let timer,last=-1;
  stopArt();box.hidden=true;info.textContent='';
  F.disabled=$('#send').disabled=field.disabled=true;
  function done(){
    if(job!==task)return;
    clearTimeout(timer);job=null;
    F.disabled=$('#send').disabled=field.disabled=false;
    F.textContent=T(file?'send the video':prepared?'tap to record':'as a video');repaint();
  }
  function progress(v){
    if(task!==job)return;
    const n=Math.round(clamp(v)*100);if(last===n)return;last=n;
    F.textContent=T('{percent}%',{percent:n});
    clearTimeout(timer);timer=setTimeout(()=>{
      if(task===job){task.abort();info.textContent=T("the video couldn't finish. the link works.");}
    },45000);
  }
  task.signal.addEventListener('abort',done,{once:true});progress(0);
  try{
    if(!prepared||prepared.line!==line){
      prepared=null;
      await Promise.race([Promise.all([capability,preload([...kitchenFiles,'cold','table']),document.fonts?.ready]),
        new Promise(resolve=>setTimeout(resolve,3000))]);
      if(task!==job)return;
      if(!filmFn){info.textContent=T('video needs another browser. the link works here.');return;}
      const images=new Map([...paintings].map(([k,v])=>[k,v.img]));
      prepared={line,images,sound:empty?null:soundtrack(48000,'film')};
      if(!direct)return;
    }
    const {images,sound}=prepared;
    const out=await filmFn({...options,seconds:14,signal:task.signal,sound,
      draw:(c,t)=>{
        if(task!==job)return;
        frozen=images;
        try{filmFrame(c,t,line,empty);}finally{frozen=null;}
      },onProgress:progress});
    if(task!==job)return;
    if(!out?.blob?.size)throw Error();
    file=new File([out.blob],'kettle.mp4',{type:'video/mp4'});
    packet=p;$('#message').textContent=line;
  }catch{if(task===job)info.textContent=T("the video couldn't finish. the link works.");}
  finally{done();}
};
function start(){
  here=location.href;job?.abort();file=prepared=previousFocus=null;
  if(D.open)D.close();$('#bigger[open]')?.close();
  if($('#giftWords'))$('#giftWords').textContent='';
  field.value='';$('#message').textContent='';$('#notice').textContent='';placeDelivery($('#receipt'));
  frameHost.replaceChildren();frame=null;author=false;packet=['tea',''];
  if(location.hash||/\/you(?:\/|$)/.test(location.pathname)){
    try{packet=readPacket(G.read());}catch{$('#notice').textContent=T("part of this link is missing. here's one anyway.");}
    publicView();
  }else openKitchen();
}
addEventListener('pagehide',()=>{
  privateOnReturn=Boolean(frame);if(frame){frameHost.replaceChildren();frame=null;}job?.abort();stopArt();
});
function navigate(){if(here!==location.href)start();}
addEventListener('pageshow',e=>{
  if(!e.persisted)return;
  if(privateOnReturn||here!==location.href)start();
  privateOnReturn=false;
});
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
G.nap(()=>{paused=true;elapsed+=clock()-birth;job?.abort();stopArt();},
  ()=>{paused=false;birth=clock();navigate();repaint();});
if(mutedMotion.addEventListener)mutedMotion.addEventListener('change',repaint);
else mutedMotion.addListener?.(repaint);
document.fonts?.load('400 16px Jost').then(repaint).catch(()=>{});
start();
window.kettle={seconds:14,draw:(ctx,t,still='friend')=>capture(ctx,t,T(defaultLine),still==='page')};
})();
