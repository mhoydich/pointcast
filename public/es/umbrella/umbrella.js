/* There’s room under here. It’s raining on the walk home, and somebody comes up alongside with an umbrella. That’s all it says about itself: pointcast.xyz/umbrella/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),homeES=/^es(?:-|$)/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/');
let spanish=homeES;
const translations=`there's room under here.|ven, que cabemos.
pointcast|pointcast
send a walk|enviar un paseo
along the street|por la calle
walk a little|dar un paso
straight to the words|ir al mensaje
tilt left|izquierda
tilt right|derecha
take the handle|lo llevo yo
pass the handle|te lo paso
your shoulder's wet.|se te mojó el hombro.
next time i'm holding it.|a la vuelta lo llevo yo.
a line of my own|escribir algo
there's a light on.|hay una luz encendida.
rain sound|oír lluvia
at the door · up to 80 letters|en la puerta · hasta 80 letras
just the walk and the rain|solo el paseo y la lluvia
anyone with the link can read the line.|quien tenga el enlace podrá leer el mensaje.
send it|enviar
as a video|en video
copy link|copiar
go back|volver
this is me. text me when you're in.|aquí es. avísame cuando llegues.
a greyhound in a rust coat walks in the rain.|un galgo con abrigo color teja camina bajo la lluvia.
a badger in a blue coat walks in the rain.|un tejón de abrigo azul camina bajo la lluvia.
a badger in blue comes up alongside. a burgundy umbrella opens.|se acerca un tejón con abrigo azul. se abre un paraguas color vino.
a greyhound in a rust coat comes up alongside. a burgundy umbrella opens.|se acerca un galgo con abrigo color teja. se abre un paraguas color vino.
drag sideways to walk.|desliza el dedo de lado para caminar.
slide up or down to tilt.|sube o baja el dedo para inclinar el paraguas.
the rust sleeve has gone dark.|la manga color teja se ha oscurecido.
the blue sleeve has gone dark.|la manga azul se ha oscurecido.
both sleeves have gone dark.|las dos mangas se han oscurecido.
footsteps side by side.|pasos a la par.
the umbrella is level.|el paraguas está recto.
try the rain again|oír la lluvia
rain sound couldn’t start.|no se oyó la lluvia.
tap to record|grabar
if nothing saved, open this page in your browser.|¿no se guardó? abre la página en tu navegador.
the umbrella leans left.|el paraguas se inclina a la izquierda.
the umbrella leans right.|el paraguas se inclina a la derecha.
the greyhound takes the handle.|el galgo toma el mango.
the badger takes the handle.|el tejón toma el mango.
a gust turns the umbrella inside out. two noses tip up.|una ráfaga le da la vuelta al paraguas. se levantan dos hocicos.
a bus splashes through a puddle.|un autobús salpica al pasar por un charco.
the rain stops for a moment.|por un momento deja de llover.
under the awning, warm chestnuts in a paper cone.|bajo el toldo hay un cucurucho de castañas calientes.
a key turns in the green door.|gira una llave en la puerta verde.
send a line back|responder
your line · up to 80 letters|tu mensaje · hasta 80 letras
a little shorter for the link, please.|un poco más corto para el enlace, por favor.
up to 80 letters, please.|hasta 80 letras, por favor.
a line to take back, please.|escribe algo para la vuelta.
part of this link is missing. here's one anyway.|falta un trozo del enlace. aquí tienes un paseo.
send the video|enviar video
this browser can send the link.|puedes enviar el enlace desde aquí.
the pictures haven't arrived. the link works.|faltan las imágenes. el enlace funciona.
the film couldn't finish. the link works.|el video quedó a medias. el enlace funciona.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
the link. use copy, or press and hold|el enlace. usa copiar o mantén pulsado
use copy or press and hold|usa copiar o mantén pulsado
link copied |enlace copiado 
in large letters|en letra grande
close|salir
done|bien`;
const words=new Map(translations.split('\n').map(s=>s.split('|')));
const T=(s)=>spanish?(words.get(s)??s):s;
function translate(root){
 for(const el of [root,...root.querySelectorAll('*')]){
  for(const node of el.childNodes)if(node.nodeType===3&&words.has(node.data))node.data=T(node.data);
  for(const attr of ['aria-label','placeholder'])if(words.has(el.getAttribute(attr)))el.setAttribute(attr,T(el.getAttribute(attr)));
 }
}
const chrome=[...document.querySelectorAll('#home,#make,h1,#step,#skip,#left,#right,#shoulder,#next,#custom,#care a,.check span,#privacy,#send,#back')].map(a=>[a,a.textContent]);
function language(es){
 spanish=es;document.documentElement.lang=es?'es':'en';
 for(const [a,text] of chrome)a.textContent=T(text);
 document.title=$('h1').textContent;
 $('#walk').setAttribute('aria-label',T('along the street'));
 box.setAttribute('aria-label',T('copy link'));
 $('#audioNote').textContent='';
 $('#sound').textContent=T('rain sound');
}
const defaultLine="this is me. text me when you're in.";
const broken="part of this link is missing. here's one anyway.";
const maxLine='up to 80 letters, please.';
const direction=/\/you(?:\/|$)/;
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=n=>{const k=Math.sin(n*27.132+6.17)*43758.5453;return k-Math.floor(k);};
function clean(s){
 if(typeof s!=='string'||s.length>3000)throw Error(maxLine);
 const t=s.normalize().replace(/\s+/gu,' ').trim();
 if(t&&(!/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(t)||/[\p{Cc}\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(t)))throw Error(maxLine);
 return t;
}
function check(data){
 if(!Array.isArray(data))throw Error(broken);
 const [version,seed,back,q,s,hand,es]=data,bit=x=>x===0||x===1;
 const old=version===1&&data.length===5;
 if(!old&&!(version===2&&data.length===7&&bit(hand)&&bit(es)))throw Error(broken);
 if(!Number.isInteger(seed)||seed<0||seed>4294967295||!bit(back)||![0,1,2].includes(q))throw Error(broken);
 const text=clean(s);
 if(!text||G.letters(text).length>80)throw Error(broken);
 return [2,seed,back,Math.max(q,tone(text)),text,old?back:hand,old?+homeES:es];
}
function tone(s){
 const t=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}’‘'´]/gu,'').replace(/[^a-z]+/g,' ').trim();
 if(/🆘/u.test(s)||/\b(?:don ?t|do not|dont|dnt) (?:really )?(?:want to|wanna|wna) (?:go|come|head|get) back\b|\b(?:don ?t|do not|dnt) (?:want to|wanna) go home\b|\b(?:can ?t|cannot|cant|cnt) (?:do (?:this|it)|keep doing (?:this|it)|take (?:this|it)|go on|go (?:back|home)|stay safe)\b|\b(?:don ?t feel safe|do not feel safe|hit me|hits me|wont let me leave|scared to go back|afraid to go home|nobody would (?:even )?notice)\b/.test(t))return 2;
 if(/\b(?:no (?:me )?(?:quiero|kiero|qiero|qro|kro|puedo|puedo ya|pienso) (?:volver|bolver|regresar|ir|irme|llegar|entrar|estar ahi|estar alli|estar alla|seguir|aguantar|hacer esto)|no (?:puedo|puedo con esto|puedo con eso|aguanto|soporto|doy) (?:ya )?mas|ya no (?:puedo|aguanto|doy|soporto)|no puedo con (?:esto|todo)|no (?:estoy|me siento) (?:segur[oa]|a salvo)|me (?:da miedo|asusta) (?:ir|volver|regresar|llegar|entrar)|tengo miedo|me (?:pego|golpe\w*|amenazo|lastim\w*|volvio a pegar|esta pegando)|no me deja salir|hacerme dano|quitarme la vida)\b/.test(t))return 2;
 if(/\b(?:unsafe|in danger|not safe at home|cant keep myself safe|scared to go home|doesnt feel safe|no me siento a salvo|no estoy segur[oa] en casa|me esta haciendo dano|tengo miedo de volver|me va a matar|suicid\w*|not safe|no estoy a salvo|en peligro|me (?:pega|amenaza|hace dano)|me quiero morir|quiero (?:morir\w*|desaparecer|matarme)|no quiero (?:vivir|seguir|estar aqui)|(?:dont|do not) want to (?:live|be here)|end my life|hurt myself|kill myself|want to die|(?:hurting|threatening|hitting) me)\b/u.test(t))return 2;
 if(/\b(?:sorry about (?:your|ur)|(?:scan|scans|mri|biopsy|surgery|chemo|radiation|operation|ultrasound)|(?:hard|rough|tough|difficult|bad) (?:at home|in the house)|(?:home|things at home) (?:has|have|is|are) (?:been )?(?:hard|rough|tough|difficult)|(?:siento|lamento) (?:mucho )?lo de|lo de tu (?:mama|madre|papa|padre|abuela|abuelo)|resonancia|tomografia|tac|escaner|ecografia|ultrasonido|biopsia|operacion|cirugia|quimio\w*|estudio medico)\b/.test(t)||
    /\b(?:en (?:tu |la )?casa.{0,40}(?:dificil\w*|dur[ao]s?|complicad\w*|mal|facil|pesad\w*)|(?:dificil\w*|dur[ao]s?|complicad\w*|mal|no.{0,18}facil|pesad\w*).{0,36}en (?:tu |la )?casa)\b/.test(t))return 1;
 if(/\b(?:grief|loss|lost|bereavement|bereaved|terminal|in mourning|miscarriage|tumor|the test came back positive|ha muerto|no sobrevivio|mal pronostico|passed away|died|dying|death|funeral|hospice|hospital\w*|diagnos\w*|cancer|miscarri\w*|laid off|fired|bad news|unwell|so sorry|condol\w*|perdida|perdi\w*|duelo|murio|muert\w*|fallec\w*|enferm\w*|ingresad\w*|malas noticias|lo siento|pesame|despid\w*|aborto|perdimos)\b/u.test(t))return 1;
 return 0;
}
function fresh(){return Math.floor(Math.random()*4294967296);}
const sample=()=>[1,1574381024,0,0,T(defaultLine)];
function linkFor(data){
 const encoded=G.write(data);
 if(encoded.length>4000)throw Error('a little shorter for the link, please.');
 return location.origin+'/es/umbrella/you/#'+encoded;
}
const C=$('canvas'),ctx=C.getContext('2d'),dialog=$('dialog'),info=$('#status'),box=$('#link'),field=$('#line');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const assets=new Map();
let redraw=()=>{};
function loadArt(key){
 if(assets.has(key))return assets.get(key).promise;
 const item={image:null};
 item.promise=new Promise(resolve=>{
  const im=new Image();im.onload=()=>{
   if(assets.get(key)===item){
    item.image=im;roofCache.delete(key);wetCache.delete(key);sketches.delete(key);redraw();
   }
   resolve(im);
  };im.onerror=()=>{item.failed=true;resolve(null);};
  im.src='/umbrella/'+key+'.webp';
 });
 assets.set(key,item);return item.promise;
}
const sketches=new Map();
function art(k){
 if(frozen?.has(k))return frozen.get(k);
 const im=assets.get(k)?.image;
 if(im)return im;
 if(sketches.has(k))return sketches.get(k);
 const a=document.createElement('canvas'),c=a.getContext('2d');
 const dog=k.startsWith('greyhound'),coat=dog?'#be522f':'#3976a1',ink='#172434';
 const [w,h]=k==='street'?[1000,500]:k==='canopy'||k==='inside-out'?[252,139]:
  dog?[84,173]:k.startsWith('badger')?[88,113]:[100,100];
 a.width=w;a.height=h;c.lineCap=c.lineJoin='round';
 const box=(f,x,y,u,v)=>{c.fillStyle=f;c.fillRect(x,y,u,v);};
 function oval(f,x,y,u,v,r=0){c.beginPath();c.ellipse(x,y,u,v,r,0,Math.PI*2);c.fillStyle=f;c.fill();}
 function path(f,d,b,n=2){
  const p=new Path2D('M'+d);
  if(f){c.fillStyle=f;c.fill(p);}
  if(b){c.strokeStyle=b;c.lineWidth=n;c.stroke(p);}
 }
 if(k==='street'){
  box('#283847',0,0,w,346);box('#395364',0,346,w,154);
  for(let j=0;j<10;j++){
   const x=j*104;
   box(['#2f4350','#43535b','#374859'][j%3],x,0,101,343);
   box('#1b3040',x,198,101,7);box('#223342',x+9,271,42,75);
   for(let y of [52,133]){
    box(ink,x+27,y,41,53);box(j%3?'#526975':'#f3b779',x+31,y+4,33,45);
    box(ink,x+47,y,3,53);box(ink,x+29,y+22,38,4);
   }
  }
  for(let [x,y,u,v] of [[32,193,55,39],[157,193,48,39],[375,206,51,27],[480,203,51,29],[592,199,49,34],[697,194,42,40]]){
   x*=1.25;y*=1.25;u*=1.25;v*=1.25;
   box(ink,x-4,y-4,u+8,v+9);box('#ffcf80',x,y,u,v);box('#664c3c',x+u/2,y,3,v);
   for(let i=0;i<35;i++)box('#ffc27333',x+rand(i)*u-13,346+rand(i+4)*150,16+rand(i+9)*25,2);
  }
  for(let i=0;i<320;i++)box(i%2?'#b7d7df31':'#12193042',rand(i)*w,346+rand(i+7)*153,6+rand(i+2)*33,1.5);
 }else if(k==='canopy'||k==='inside-out'){
  const up=k==='inside-out';
  path('#832341',up?'3 26Q125 164 249 26Q126 201 3 26Z':'3 115Q13 37 126 13Q235 33 249 115Q211 94 174 115Q126 95 78 115Q45 93 3 115Z',ink,4);
  path(null,up?'3 26Q125 164 249 26':'78 114Q81 36 126 13Q168 40 174 114','#e77d6c',4);
  if(!up)box(ink,123,3,6,10);
 }else if(k==='door'){
  box('#132b32',0,0,100,100);box('#27604c',5,3,90,97);
  box('#173c37',13,9,74,29);box('#ffcd82',17,11,66,25);
  box('#153c36',15,45,70,50);box('#295745',19,47,62,46);oval('#ebaa4e',84,57,5,2.5);
 }else if(k==='lamp'){oval('#ffca82',50,50,34,43);}
 else if(k==='bus'){
  box('#a44433',0,9,100,76);
  for(let x=5;x<90;x+=16)box('#ffd58c',x,18,12,38);
  for(let x of [20,80])oval(ink,x,86,7,12);
 }else if(k==='chestnuts'){
  path('#b24a34','0 5H100V26H0Z');box('#5a3b2a',8,65,80,35);
  path('#ffdfaf','25 41L64 41L48 79Z');
  for(let x of [32,44,56])oval('#ac5c2a',x,41,7,7);
 }else{
  const stride=k.endsWith('stride')?1:k.endsWith('step')?-1:0;
  c.translate(w/2,h);
  for(let j of [-1,1]){
   const x=j*(12+stride*6);
   stroke(c,j*11,-31,x,-7,ink,10);oval(ink,x+2,-6,9,5);
  }
  if(dog){
   path('#bea68d','-13 -107L-17 -149L-5 -165L12 -159L19 -149L40 -142Q40 -133 9 -133L8 -104Z',ink);
   path('#72544b','-14 -157L-30 -169L-19 -133L-8 -141Z',ink);
   oval(ink,36,-142,5,4);oval(ink,11,-152,2,2);
   path(null,'-17 -43Q-43 -32 -37 -59','#c99b77',5);
   path(coat,'-28 -21Q-25 -98 -17 -124L14 -122Q26 -105 26 -22Z',ink,3);
   stroke(c,-18,-116,13,-114,'#ffa55f',5);
  }else{
   for(let j of [-1,1])oval(ink,j*17,-102,9,9);
   oval('#ecdfbd',0,-87,27,21);
   for(let j of [-1,1])oval(ink,j*13,-88,7,19,-j*.26);
   path(coat,'-34 -20Q-37 -65 -21 -76L20 -76Q35 -65 34 -20Z',ink,3);
   stroke(c,-22,-71,21,-71,'#84bbca',5);
  }
  const side=dog?-1:1;
  stroke(c,side*19,dog?-105:-60,side*(dog?24:29),dog?-58:-32,'#15253455',13);
  stroke(c,side*19,dog?-105:-60,side*(dog?24:29),dog?-58:-32,coat,10);
 }
 sketches.set(k,a);return a;
}
const movieKeys=['street','door','canopy','lamp',...['greyhound','badger'].flatMap(n=>['stand','stride','step','away','wet'].map(p=>n+'-'+p))];
function prep(keys){return Promise.all(keys.map(loadArt));}
function filmPictures(signal){
 for(const key of movieKeys)if(assets.get(key)?.failed)assets.delete(key);
 return new Promise(resolve=>{
  let timer;
  const finish=ok=>{clearTimeout(timer);signal.removeEventListener('abort',cancel);resolve(ok);};
  const cancel=()=>finish(false);
  if(signal.aborted)return cancel();
  timer=setTimeout(()=>finish(true),2600);signal.addEventListener('abort',cancel,{once:true});
  prep(movieKeys).then(()=>finish(!signal.aborted));
 });
}
const moments=['gust','bus','break','nuts'];
function incident(data,p){
 if(data[3])return '';
 const first=data[1]%4,other=(first+1+Math.floor(data[1]/4)%3)%4;
 if(p>=.34&&p<.43)return moments[first];
 if((data[1]>>>5)%2&&p>=.70&&p<.8)return moments[other];
 return '';
}
const captions={
 gust:'a gust turns the umbrella inside out. two noses tip up.',
 bus:'a bus splashes through a puddle.',
 break:'the rain stops for a moment.',
 nuts:'under the awning, warm chestnuts in a paper cone.'
};
function state(data){
 const first=(data[5]??data[2])?'greyhound':'badger';
 const s={data,first,p:0,keeper:first,wet:[0,0],grace:0,walk:false,clock:0};
 s.tilt=towardOther(s);
 return s;
}
const sideOf=(s,animal)=>((animal==='greyhound')!==Boolean(s.data[2])?-1:1);
const towardOther=s=>-sideOf(s,s.keeper);
function layout(s){
 const back=!!s.data[2],arrival=ease((s.p-.035)/.14);
 const late=s.keeper; // Ownership can pass hands after both walkers are in the street.
 const houndX=back?250:146,badgerX=back?146:250;
 const shift=180*sideOf(s,s.first)*(1-arrival);
 const hx=houndX+(s.first==='greyhound'?shift:0),bx=badgerX+(s.first==='badger'?shift:0);
 const gait=s.walk?Math.sin(s.p*320):0;
 const floor=416,hy=floor-Math.abs(gait)*1.6,by=floor-3-Math.abs(gait+.2)*1.15;
 const gripX=late==='greyhound'?hx+(back?-1:1)*32:bx+(back?1:-1)*28;
 const gripY=late==='greyhound'?hy-126:by-77;
 const bearerShift=shift;
 const umbrellaX=196+34*s.tilt+bearerShift;
 const ev=incident(s.data,s.p),local=s.p<.5?(s.p-.34)/.09:(s.p-.70)/.10;
 const flare=ev==='bus'?Math.sin(Math.PI*clamp(local)):0;
 return {hx,bx,hy,by,back,arrival,gripX,gripY,x:umbrellaX,y:215+6*(1-arrival)+flare*36,
  angle:s.tilt*.29+flare*.83*(back?-1:1),ev,local,canopy:ev==='gust'?'inside-out':'canopy',active:arrival>.001,flare};
}

const roofCache=new Map(),wetCache=new Map();
const wind=.038;
function outline(key){
 if(roofCache.get(key)?.source===art(key))return roofCache.get(key);
 const mask=document.createElement('canvas'),w=mask.width=252,h=mask.height=139;
 const c=mask.getContext('2d');c.drawImage(art(key),0,0,w,h);
 const a=c.getImageData(0,0,w,h).data,points=[];
 const solid=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&a[4*(x+w*y)+3]>90;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(!solid(x,y))continue;
  if(solid(x-1,y)&&solid(x+1,y)&&solid(x,y-1)&&solid(x,y+1))continue;
  points.push([((x+.5)/w-.5)*126,((y+.5)/h-.5)*69.3]);
 }
 mask.width=1;points.source=art(key);roofCache.set(key,points);return points;
}
function canopyGeometry(l){
 const row=new Float32Array(600);row.fill(Infinity);
 const cs=Math.cos(l.angle),sn=Math.sin(l.angle);
 let tip=null;
 if(l.active)for(const [a,b] of outline(l.canopy)){
  const x=l.x+a*cs-b*sn,y=l.y+a*sn+b*cs;
  const q=x-wind*y+100;
  for(let j=Math.floor(q);j<=Math.ceil(q);j++)if(j>=0&&j<600)row[j]=Math.min(row[j],y-.5);
  if(!tip||y>tip[1])tip=[x,y];
 }
 return {stop:(x,y)=>row[Math.round(x-wind*y)+100]??Infinity,tip,hub:[l.x+15.12*sn,l.y-15.12*cs]};
}
function travel(s,d){
 const previous=s.p;s.p=clamp(s.p+d);const distance=s.p-previous;
 if(!distance)return;
 const l=layout(s),roof=canopyGeometry(l);
 if(l.ev!=='break'){
  for(const [i,key,x,y] of [[0,'greyhound',l.hx,l.hy-137],[1,'badger',l.bx,l.by-85]]){
   if(key===s.first&&l.arrival<.8)continue;
   const shoulder=x+sideOf(s,key)*(i?23:19);
   if(roof.stop(shoulder,y)>y)s.wet[i]=clamp(s.wet[i]+distance*3.2);
  }
 }
}
function stamp(c,key,x,y,w,h){
 const im=art(key);if(im)c.drawImage(im,x,y,w,h);
}
function stroke(c,x,y,x2,y2,color,width){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
}
function backdrop(c,s,l){
 const camera=(l.back?1-s.p:s.p)*600;
 const grad=c.createLinearGradient(0,0,0,500);
 grad.addColorStop(0,'#263847');grad.addColorStop(.6,'#446477');grad.addColorStop(1,'#25373e');
 c.fillStyle=grad;c.fillRect(-300,-200,1000,1000);
 c.save();c.translate(-camera,0);stamp(c,'street',0,0,1000,500);
 // Mask the glass only, then put out the corresponding reflected light on the road.
 for(const [i,[x,y,w,h]] of [[32,193,55,39],[157,193,48,39],[375,206,51,27],[480,203,51,29],[592,199,49,34],[697,194,42,40]].entries()){
  const level=ease((s.p-.18-(l.back?5-i:i)*.105)/.10);
  if(!level)continue;
  c.fillStyle='rgba(27,39,46,'+level*.63+')';c.fillRect(x*1.25,y*1.25,w*1.25,h*1.25);
  const pool=c.createLinearGradient(0,346,0,490);pool.addColorStop(0,'rgba(31,44,54,'+level*.42+')');pool.addColorStop(1,'rgba(31,44,54,0)');
  c.fillStyle=pool;c.fillRect((x-2)*1.25,343,(w+4)*1.25,150);
 }
 c.restore();
 if(l.ev==='bus'){
  const x=lerp(l.back?-190:440,l.back?440:-190,clamp(l.local));
  stamp(c,'bus',x,266,182,97);
 }
 if(l.ev==='nuts')stamp(c,'chestnuts',474-camera,239,81,85);
 if(s.p>.80){
  const x=lerp(l.back?-110:420,l.back?60:282,ease((s.p-.80)/.18));
  stamp(c,'door',x,173,87,175);
  stamp(c,'lamp',x-22,201,18,25);
 }
}
function dampImage(im,key){
 if(wetCache.get(key)?.source===im)return wetCache.get(key);
 const part=document.createElement('canvas');part.width=im.width;part.height=im.height;
 const c=part.getContext('2d'),w=im.width,h=im.height;
 c.drawImage(im,0,0);
 const pixels=c.getImageData(0,0,w,h),a=pixels.data,dog=key.startsWith('greyhound');
 // Follow the actual outside silhouette row by row. Keep the wool's brush marks
 // in the darkened sleeve, with a soft tide mark where the water wicks inward.
 for(let y=Math.floor(h*.15);y<h*.61;y++){
  const v=y/h,envelope=ease((v-(dog?.16:.22))/.095)*ease(((dog?.56:.62)-v)/.09);
  let edge=dog?0:w-1;
  while(edge>=0&&edge<w&&a[(y*w+edge)*4+3]<110)edge+=dog?1:-1;
  if(edge<0||edge>=w)continue;
  const depth=w*(.115+.14*Math.exp(-((v-.27)**2)/.008));
  for(let step=0;step<depth*1.5;step++){
   const x=edge+(dog?step:-step);if(x<0||x>=w)break;
   const j=(y*w+x)*4,grain=Math.sin(x*.32+y*.14)*.05;
   const water=envelope*ease((1.23+grain-step/depth)/.57);
   a[j]=a[j]*(1-.82*water)+3*water;a[j+1]=a[j+1]*(1-.79*water)+4*water;
   a[j+2]=a[j+2]*(1-.76*water)+6*water;
  }
 }
 c.putImageData(pixels,0,0);part.source=im;wetCache.set(key,part);return part;
}
function walker(c,s,l,animal){
 const hound=animal==='greyhound',idx=hound?0:1;
 if(l.arrival<.001&&animal===s.first)return;
 let pose='stand';
 if(s.walk&&s.p<.99)pose=['stride','stand','step','stand'][Math.floor(s.p*80+(hound?0:2))%4];
 else if(s.wet[idx]>.72)pose='wet';
 if(l.ev==='gust')pose='up';else if(s.p>.47&&s.p<.54&&animal===s.keeper)pose='away';
 let key=animal+'-'+pose;
 if(!frozen&&!assets.get(key)?.image&&assets.get(animal+'-stand')?.image)key=animal+'-stand';
 const im=art(key);
 const h=hound?173:113,w=im.width/im.height*h;
 c.save();c.translate(hound?l.hx:l.bx,hound?l.hy:l.by);if(l.back)c.scale(-1,1);
 const draw=()=>{c.drawImage(im,-w/2,-h,w,h);if(s.wet[idx]>0){c.save();c.globalAlpha*=s.wet[idx];c.drawImage(dampImage(im,key),-w/2,-h,w,h);c.restore();}};
 c.save();c.scale(1,-.36);c.globalAlpha=.13;draw();c.restore();
 c.fillStyle='#18272e66';c.beginPath();c.ellipse(0,-1,w*.42,3,0,0,Math.PI*2);c.fill();
 draw();
 if(l.active&&animal===s.keeper&&im===sketches.get(key)){
  const dog=hound,side=dog?-1:1,ink='#172434',coat=dog?'#be522f':'#3976a1';
  stroke(c,-side*15,dog?-100:-54,-side*(dog?30:28),dog?-126:-77,ink,13);
  stroke(c,-side*15,dog?-100:-54,-side*(dog?30:28),dog?-126:-77,coat,10);
  c.beginPath();c.arc(-side*(dog?30:28),dog?-126:-77,6,0,2*Math.PI);c.fillStyle=ink;c.fill();
 }
 c.restore();
}
function drops(c,s,l,roof){
 if(l.ev==='break')return;
 const t=s.clock,seed=s.data[1]%9991;
 c.lineWidth=.8;c.strokeStyle='rgba(213,227,232,.48)';c.beginPath();
 for(let i=0;i<128;i++){
  const y=((rand(i+seed)*563+t*(166+rand(i+10)*144))%563)-30;
  const x=(rand(i+65+seed)*452)-38+wind*y;
  const hit=roof.stop(x,y),end=Math.min(y+8+rand(i+26)*5,hit);
  if(y>=end)continue;
  c.moveTo(x,y);c.lineTo(x+wind*(end-y),end);
 }
 c.stroke();
 if(l.active&&roof.tip){
  const [x,y]=roof.tip;
  for(let i=0;i<4;i++){
   const u=(t*1.2+i*.263)%1,v=u*u;
   const dy=(421-y)*v,dx=clamp((x-l.x)/32,-1,1)*(3+8*u)*u+wind*dy;
   stroke(c,x+dx,y+dy,x+dx+.3,y+dy+2+u*4,'rgba(232,222,199,.77)',1.1);
  }
 }
 c.lineWidth=.7;
 for(let i=0;i<20;i++){
  const x=rand(i+12+seed)*400,y=355+rand(i+4)*139;
  if(roof.stop(x,y)<y)continue;
  const u=(t*(.75+rand(i)) + rand(i+14))%1;
  c.strokeStyle='rgba(220,229,227,'+(.38*(1-u))+')';c.beginPath();c.ellipse(x,y,1+u*7,.4+u*1.8,0,0,2*Math.PI);c.stroke();
 }
 if(l.flare>.3){
  for(let i=0;i<19;i++){const u=rand(i+11);stroke(c,l.back?60+u*86:340-u*86,401-55*Math.sin(u*Math.PI)*l.flare,l.back?63+u*86:337-u*86,405-55*Math.sin(u*Math.PI)*l.flare,'#d8e0d99c',1.1);}
 }
}
function scene(c,s,zoom=1){
 const l=layout(s),roof=canopyGeometry(l);
 const approach=ease((s.p-.91)/.09),endX=l.back?103.5:325.5;
 const z=zoom*lerp(1,3.32,approach);
 c.save();c.translate(200,lerp(298,252,approach));c.scale(z,z);
 c.translate(-lerp(200,endX,approach),-lerp(298,269,approach));
 backdrop(c,s,l);
 if(l.active)stroke(c,l.gripX,l.gripY,roof.hub[0],roof.hub[1],'#d0b891',2.7);
 walker(c,s,l,'greyhound');walker(c,s,l,'badger');
 if(l.active){
  c.save();c.translate(l.x,l.y);c.rotate(l.angle);
  stamp(c,l.canopy,-63,-34.65,126,69.3);c.restore();
 }
 drops(c,s,l,roof);c.restore();
}
function lettering(c,s,x,y,width,height,size,color,serif=false){
 let lines=G.fold(s,Math.max(8,Math.floor(width/(size*.57))),5);
 for(;;){
  c.font=(serif?'normal ':'500 ')+size+'px '+(serif?'Georgia,serif':'Jost,system-ui,sans-serif');
  if((lines.every(v=>c.measureText(v).width<=width)&&lines.length*size*1.22<=height)||size<=12)break;
  size-=1;
 }
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;
 lines.forEach((line,i)=>{c.direction=G.way(line);c.fillText(line,x,y+(i-(lines.length-1)/2)*size*1.22,width);});
}
function doorWords(c,s){
 c.save();c.translate(198,204);c.rotate(-.024);
 c.fillStyle='#111a19a3';c.fillRect(-106,-68,216,143);
 const paper=c.createLinearGradient(-105,-71,99,71);
 paper.addColorStop(0,'#e4d2aa');paper.addColorStop(.55,'#f5e8cc');paper.addColorStop(1,'#e2d4b8');
 c.fillStyle=paper;c.beginPath();c.moveTo(-108,-71);c.lineTo(108,-69);c.lineTo(106,69);
 c.quadraticCurveTo(64,74,-13,69);c.lineTo(-106,71);c.closePath();c.fill();
 stroke(c,-94,0,98,1,'rgba(144,116,74,.16)',.7);
 c.fillStyle='#ac8a57';c.beginPath();c.arc(-1,-63,2.4,0,Math.PI*2);c.fill();
 lettering(c,s.data[4],0,3,193,111,22,'#3b3833',true);c.restore();
}
function portrait(c,s,zoom=1){
 c.save();c.scale(c.canvas.width/400,c.canvas.height/500);
 scene(c,s,zoom);if(s.p>=1)doorWords(c,s);c.restore();
}
const walks=new WeakMap(),preview=[1,1574381024,0,0,homeES?words.get(defaultLine):defaultLine];
function filmState(data,t){
 let frames=walks.get(data);
 const key=art('canopy');
 if(!frames||frames.key!==key){
  const packet=data.slice();packet[3]=Math.max(1,packet[3]);
  const s=state(packet),toward=towardOther(s);
  frames=[];frames.key=key;
  for(let i=0;i<=480;i++){
   const time=i/30,p=clamp((time-1.4)/12.1);
   s.walk=p>0&&p<.98;
   s.tilt=toward*(1-1.85*ease((time-7)/1.5)+1.82*ease((time-9)/3));
   if(p>s.p)travel(s,p-s.p);
   frames.push({...s,wet:s.wet.slice()});
  }
  walks.set(data,frames);
 }
 return {...frames[Math.round(clamp(t,0,16)*30)],clock:t};
}
function filmFrame(c,t,data){
 const zoom=1+.48*(ease((t-6.4)/1.7)-ease((t-10.3)/2.3));
 portrait(c,filmState(data,t),zoom);
}
function poster(c){
 const w=c.canvas.width,h=c.canvas.height,s=filmState(preview,3.6);
 s.walk=false;
 c.save();c.scale(w/600,h/315);
 stamp(c,'street',0,0,630,315);
 c.save();c.beginPath();c.rect(0,0,600,315);c.clip();
 c.translate(192,-178);c.scale(1.14,1.14);scene(c,s);c.restore();
 const ink=c.createLinearGradient(0,0,375,0);
 ink.addColorStop(0,'rgba(21,34,42,.98)');ink.addColorStop(.55,'rgba(24,37,46,.91)');ink.addColorStop(1,'rgba(24,37,46,0)');
 c.fillStyle=ink;c.fillRect(0,0,378,315);
 const split=homeES?['ven,','que cabemos.']:["there's room",'under here.'];
 c.fillStyle='#fff0d4';c.textBaseline='middle';c.textAlign='left';c.direction='ltr';c.font='normal 47px Georgia,serif';
 split.forEach((s,i)=>c.fillText(s,28,127+i*52,277));c.restore();
}

// A low wash on paving, and short hollow impacts on fabric. Separate mono beds
// let the canopy angle change their balance without restarting either sound.
function rainSamples(rate,seconds,kind){
 const a=new Float32Array(Math.ceil(rate*seconds));let random=kind==='street'?94261:67419;
 let low=0,mid=0,previous=0,hit=0,phase=0,freq=540,car=0;
 for(let i=0;i<a.length;i++){
  random=(Math.imul(1664525,random)+1013904223)>>>0;
  const n=random/2147483648-1;
  low+=.016*(n-low);mid+=.19*(n-mid);
  if(kind==='street'){
   car=.5+.5*Math.sin(i/rate*.78-2.4);
   a[i]=.15*mid+.07*(n-previous)+low*car*.8;
  }else{
   if(random<4294967296*67/rate){hit=.15+Math.abs(n)*.28;freq=260+((random>>>3)%1200);}
   phase+=6.28318*freq/rate;hit*=Math.exp(-150/rate);
   a[i]=hit*(.6*Math.sin(phase)+.38*mid)+.033*mid;
  }
  previous=n;
 }
 return a;
}
function mix(tilt,p,quiet){
 if(quiet)return [0,0];
 const cloth=ease((p-.04)/.13);
 return [.63+.1*tilt,cloth*(.46+.19*tilt+.19*Math.abs(tilt))];
}
let ac=null,volumes=[],audioWanted=false;
function hush(){G.close(ac);ac=null;volumes=[];G.loud(false);}
function volume(s){
 if(!ac)return;
 const levels=mix(s.tilt,s.p,incident(s.data,s.p)==='break');
 volumes.forEach((g,i)=>g.gain.setTargetAtTime(levels[i],ac.currentTime,.17));
}
function listen(){
 if(!audioWanted||dialog.open||document.hidden||ac)return;
 try{
  G.loud(true);
  const a=ac=new (window.AudioContext||window.webkitAudioContext)();
  const start=a.currentTime,rate=24000;
  function fail(){if(ac===a)rainFailed();}
  let ran=false;
  function changed(){
   if(a.state==='running')ran=true;
   else if(ran||a.state==='closed'||a.state==='interrupted')fail();
  }
  a.onstatechange=changed;
  a.resume().then(changed,fail);
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=start)fail();},1600);
  for(const kind of ['street','cloth']){
   const a=rainSamples(rate,4.75,kind),b=ac.createBuffer(1,a.length,rate);b.getChannelData(0).set(a);
   const voice=ac.createBufferSource(),gain=ac.createGain();voice.buffer=b;voice.loop=true;
   gain.gain.value=0;voice.connect(gain);gain.connect(ac.destination);voice.start();volumes.push(gain);
  }
  volume(live);
 }catch{rainFailed();}
}
function rainFailed(){
 hush();audioWanted=false;
 $('#sound').setAttribute('aria-pressed','false');
 $('#sound').textContent=T('try the rain again');
 $('#audioNote').textContent=T('rain sound couldn’t start.');
}
function soundtrack(data){
 const rate=48000,b=new AudioBuffer({length:rate*16,sampleRate:rate,numberOfChannels:1});
 const out=b.getChannelData(0),road=rainSamples(rate,16,'street'),cloth=rainSamples(rate,16,'cloth');
 for(let j=0;j<out.length;j+=240){
  const t=j/rate,s=filmState(data,t),g=mix(s.tilt,s.p,false);
  for(let i=j;i<Math.min(out.length,j+240);i++)out[i]=(road[i]*g[0]+cloth[i]*g[1])*clamp(i/(rate*.24))*clamp((out.length-i)/(rate*.7));
 }
 return b;
}

let live=state(sample()),mode='new',draftSeed=0,raf=0,lastTick=0,lastPaint=-1,asleep=false,encoding=false,job=null,clip=null,opening=null;
let visualKey='',captionKey='',target=0,linger=0,passed=false,frameTime=0;
const fingers=new Map(),street=$('#street');
const makeLine=s=>{const t=clean(s);if(G.letters(t).length>80)throw Error(maxLine);return t;};
function band(){street.style.setProperty('--band',C.getBoundingClientRect().width+'px');}
if(window.ResizeObserver)new ResizeObserver(band).observe(C);
addEventListener('resize',band);band();
function paint(){
 if(asleep||dialog.open||encoding)return;
 const t=performance.now()/1000;
 if(lastTick)live.clock+=Math.min(.16,t-lastTick);lastTick=t;
 if(reduced.matches)live.clock=0;
 portrait(ctx,live);
}
function pause(){cancelAnimationFrame(raf);raf=0;lastTick=frameTime=0;}
function tick(t){
 raf=0;if(asleep||document.hidden||dialog.open||encoding)return;
 if(t-lastPaint>=48||lastPaint<0){
  const dt=frameTime?clamp((t-frameTime)/1000,0,.09):0;frameTime=t;
  if(!reduced.matches&&live.p<1){
   const held=[...fingers.values()].some(f=>f.axis==='tilt');
   if(!held){
    live.grace=Math.max(0,live.grace-dt);
    if(!live.grace)live.tilt=lerp(live.tilt,towardOther(live),1-Math.exp(-dt*1.12));
   }
   const rest=target-live.p;
   if(linger>0)linger-=dt;
   else if(rest>0&&dt){
    let end=Math.min(target,live.p+dt*.205);
    if(!passed&&end>=.50){end=.50;passed=true;linger=.95;}
    advance(end);
   }else if(live.walk){live.walk=false;ui();}
   volume(live);
  }
  paint();lastPaint=t;
 }
 if(!reduced.matches)raf=requestAnimationFrame(tick);
}
function wake(){if(asleep||dialog.open||encoding)return;lastPaint=-1;if(!raf)raf=requestAnimationFrame(tick);}
redraw=wake;
function stageArt(s){
 const l=layout(s),next=s.p<.035?(s.first==='greyhound'?'badger':'greyhound'):null;
 const key=[!!next,l.ev,s.p>.74,s.p>.43,s.p>.55,l.back].join();
 if(key===visualKey)return;visualKey=key;
 const required=next?['street',next+'-stand']:['street','greyhound-stand','badger-stand','canopy'];
 if(s.p>.74)required.push('door','lamp');
 if(l.ev==='gust')required.push('inside-out','greyhound-up','badger-up');
 if(l.ev==='nuts')required.push('chestnuts');if(l.ev==='bus')required.push('bus');
 prep(required);
 queueMicrotask(()=>{
  if(visualKey!==key)return;
  const after=next?['canopy','greyhound-stand','badger-stand']:['greyhound-stride','greyhound-step','badger-stride','badger-step'];
  if(!next)after.push('greyhound-away','badger-away','greyhound-wet','badger-wet');
  const upcoming=incident(s.data,s.p<.34?.36:.72);
  if(upcoming==='gust')after.push('inside-out','greyhound-up','badger-up');if(upcoming==='bus')after.push('bus');if(upcoming==='nuts')after.push('chestnuts');
  prep(after);
 });
}
function putCaption(s){
 if(s!==captionKey){captionKey=s;$('#scene').textContent=T(s);}
}
function ui(){
 const s=live,door=s.p>=1,ev=incident(s.data,s.p),joined=s.p>=.175;
 $('#walk').hidden=door;$('#answers').hidden=!door;$('#handle').hidden=door||!joined;
 street.classList.toggle('finished',door);
 $('#take').textContent=T(s.keeper===s.first?'take the handle':'pass the handle');
 $('#words').hidden=!door;
 if(door)$('#words').textContent=s.data[4];
 else if($('#words').textContent)$('#words').textContent='';
 $('#care').hidden=!door||s.data[3]!==2;
 const hint=door?'':T('drag sideways to walk.')+(joined?' '+T('slide up or down to tilt.'):'');
 if($('#hint').textContent!==hint)$('#hint').textContent=hint;
 if(door)putCaption('a key turns in the green door.');
 else if(ev)putCaption(captions[ev]);
 else if(s.p>.47&&s.p<.70){
  const [a,b]=s.wet.map(v=>v>.63);
  putCaption(a&&b?'both sleeves have gone dark.':a?'the rust sleeve has gone dark.':b?'the blue sleeve has gone dark.':'footsteps side by side.');
 }else if(s.p<.04)putCaption(s.first==='greyhound'?'a badger in a blue coat walks in the rain.':'a greyhound in a rust coat walks in the rain.');
 else if(s.p<.175)putCaption(s.first==='greyhound'?'a greyhound in a rust coat comes up alongside. a burgundy umbrella opens.':'a badger in blue comes up alongside. a burgundy umbrella opens.');
 else if(Object.values(captions).includes(captionKey))putCaption('footsteps side by side.');
 stageArt(s);volume(s);
}
function advance(end){
 live.walk=!reduced.matches&&end<1;
 while(end-live.p>.012)travel(live,.012);
 if(end>live.p)travel(live,end-live.p);
 live.p=end;
 ui();
 if(end===1){
  fingers.clear();target=1;
  $('#words').focus({preventScroll:true});
  $('#words').scrollIntoView({block:'nearest'});
 }
}
function move(d){
 if(d<=0||live.p>=1)return;
 target=clamp(target+d);
 if(reduced.matches){
  if(!passed&&target>=.5){passed=true;target=.5;}
  if(target>.999)target=1;
  advance(target);
 }
 wake();
}
function tilt(value,speak=true){
 if(live.p<.175||live.p>=1)return;
 live.tilt=clamp(value,-1,1);live.grace=.92;volume(live);wake();
 if(speak)putCaption(Math.abs(live.tilt)<.05?'the umbrella is level.':live.tilt<0?'the umbrella leans left.':'the umbrella leans right.');
}
$('#step').onclick=()=>{listen();move(.17);};
$('#left').onclick=()=>tilt(-1);$('#right').onclick=()=>tilt(1);
$('#take').onclick=()=>{
 live.keeper=live.keeper==='greyhound'?'badger':'greyhound';live.grace=.32;
 if(reduced.matches)live.tilt=towardOther(live);
 ui();wake();
 putCaption(live.keeper==='greyhound'?'the greyhound takes the handle.':'the badger takes the handle.');
};
$('#skip').onclick=()=>{linger=0;advance(1);wake();};
$('#words').onclick=()=>{G.bigger(live.data[4]);translateChrome($('#bigger'));};
street.onpointerdown=e=>{
 if(e.button||fingers.size>=2||live.p>=1||asleep||dialog.open)return;
 try{street.setPointerCapture(e.pointerId);}catch{return;}
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,scale:400/C.getBoundingClientRect().width,axis:'',total:0});
};
street.onpointermove=e=>{
 const f=fingers.get(e.pointerId);
 if(!f||live.p>=1)return;
 const dx=e.clientX-f.x,dy=e.clientY-f.y;
 if(!f.axis){
  if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
  const axis=Math.abs(dx)>Math.abs(dy)?'walk':'tilt';
  if(axis==='tilt'&&live.p<.175||[...fingers.values()].some(q=>q.axis===axis))return;
  f.axis=axis;
 }
 f.x=e.clientX;f.y=e.clientY;
 if(f.axis==='tilt')tilt(live.tilt-dy*f.scale/68,false);
 else{
  f.total+=Math.abs(dx);
  if(!reduced.matches)move(Math.abs(dx)*f.scale/890);
 }
};
function release(e){
 const f=fingers.get(e.pointerId);
 if(!f)return;
 fingers.delete(e.pointerId);
 if(f.axis==='walk'){
  if(e.type!=='pointerup')target=live.p;
  else if(reduced.matches&&f.total>=6)move(.17);
  else target=Math.min(target,live.p+.23);
 }
 if(f.axis==='tilt'&&e.type==='pointerup')tilt(live.tilt);
 wake();
}
street.onpointercancel=street.onlostpointercapture=street.onpointerup=release;
$('#sound').onclick=()=>{
 audioWanted=!audioWanted;$('#sound').setAttribute('aria-pressed',String(audioWanted));
 $('#audioNote').textContent='';$('#sound').textContent=T('rain sound');
 if(audioWanted)listen();else hush();
};
function showBook(data){
 pause();fingers.clear();target=linger=0;passed=false;
 language(data[6]===undefined?homeES:!!data[6]);
 live=state(data);visualKey=captionKey='';ui();wake();
}
function locationBook(){
 spanish=homeES;$('#notice').textContent='';
 if(location.hash||direction.test(location.pathname)){
  try{showBook(check(G.read()));return;}catch{$('#notice').textContent=T(broken);}
 }
 showBook(sample());
}
function openMaker(type,line=''){
 if(encoding)return;opening=document.activeElement;mode=type;draftSeed=type==='reply'?live.data[1]:fresh();clip=null;
 field.value=line;field.placeholder=type==='reply'?'':T(defaultLine);
 careForWriter();
 $('#label').textContent=T(type==='reply'?'your line · up to 80 letters':'at the door · up to 80 letters');
 $('#heading').textContent=T(type==='reply'?'send a line back':'send a walk');
 $('#quiet').checked=type==='reply'&&!!live.data[3];
 info.textContent='';box.hidden=true;box.value='';$('#film').textContent=T('as a video');
 pause();hush();fingers.clear();target=live.p;live.walk=false;
 field.autofocus=!line;$('#send').autofocus=!!line;
 dialog.showModal();
 (line?$('#send'):field).focus();
}
function draft(){
 let msg=makeLine(field.value);
 if(!msg&&mode==='reply')throw Error('a line to take back, please.');
 if(!msg)msg=T(defaultLine);
 const quiet=Math.max(Number($('#quiet').checked),tone(msg));
 const reply=mode==='reply';
 const book=check([2,draftSeed,reply?1-live.data[2]:0,quiet,msg,+(reply&&live.keeper==='badger'),+spanish]);
 linkFor(book);return book;
}
function send(){
 try{G.send(linkFor(draft()),{info,box});}catch(e){info.textContent=T(e.message);}
}
$('#send').onclick=send;
$('#make').onclick=()=>openMaker('new');$('#custom').onclick=()=>openMaker('reply');
for(const id of ['shoulder','next'])$('#'+id).onclick=()=>{openMaker('reply',$('#'+id).textContent);send();};
$('#back').onclick=()=>{job?.abort();dialog.close();};
dialog.addEventListener('cancel',()=>job?.abort());
dialog.addEventListener('close',()=>{
 if(dialog.open)return;
 opening?.focus({preventScroll:true});lastTick=frameTime=0;prepared=null;
 if(!asleep&&audioWanted&&!ac)listen();
 wake();
});
function careForWriter(){
 const a=$('#writerCare'),needed=tone(field.value.slice(0,3000))===2;
 if(needed&&!a.firstChild)a.append($('#care a').cloneNode(true));
 else if(!needed)a.replaceChildren();
}
field.addEventListener('compositionend',careForWriter);
dialog.addEventListener('input',e=>{
 if(e.target===box)return;
 prepared=null;
 if(e.target===field&&!e.isComposing)careForWriter();
 clip=null;box.hidden=true;box.value='';info.textContent='';$('#film').textContent=T('as a video');
});
G.fit(dialog);
new MutationObserver(()=>{if(spanish){translate(info);translate(box);}}).observe(info,{subtree:true,childList:true});
function translateChrome(big){
 big.setAttribute('aria-label',T('in large letters'));
 big.querySelector('button').textContent=T('close');
}
const options={width:864,height:1080,fps:30};
let frozen=null,prepared=null;
const movieReady=import('/weightless/movie.js').then(async m=>{
 const result=await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}});
 return result.ok?{encode:m.film,fast:result.how==='fast'}:null;
}).catch(()=>null);
function filmPaint(c,t,p){
 const old=frozen;frozen=p.art;
 try{filmFrame(c,t,p.data);}finally{frozen=old;}
}
async function exportFile(file){
 try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return;}}catch(e){if(e.name==='AbortError')return;}
 if(file!==clip||!dialog.open)return;
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 info.textContent=T('if nothing saved, open this page in your browser.');
}
function percent(p){$('#film').textContent=T('{percent}%').replace('{percent}',Math.round(p*100));}
$('#film').onclick=async()=>{
 if(encoding)return;if(clip)return exportFile(clip);
 let data;try{data=draft();}catch(e){info.textContent=T(e.message);return;}
 const token=job=new AbortController(),signal=token.signal;
 const inputs=[field,$('#quiet'),$('#send'),$('#film')];
 encoding=true;pause();hush();info.textContent='';box.hidden=true;
 inputs.forEach(el=>el.disabled=true);percent(0);
 let timer,again=false;
 function end(){
  if(job!==token)return;
  clearTimeout(timer);encoding=false;job=null;
  inputs.forEach(el=>el.disabled=false);
  $('#film').textContent=T(clip?'send the video':again?'tap to record':'as a video');wake();
 }
 function progress(p){
  if(signal.aborted||token!==job)return;
  percent(p);clearTimeout(timer);
  timer=setTimeout(()=>{if(token===job){token.abort();info.textContent=T("the film couldn't finish. the link works.");}},45000);
 }
 signal.addEventListener('abort',end,{once:true});progress(0);
 try{
  let plan=prepared;
  if(!plan||plan.key!==linkFor(data)){
   const lib=await movieReady;
   if(signal.aborted)return;
   if(!lib){info.textContent=T('this browser can send the link.');return;}
   await Promise.all([filmPictures(signal),document.fonts?.ready]);
   if(signal.aborted)return;
   const snapshot=new Map(movieKeys.map(k=>[k,art(k)]));
   for(const k of movieKeys)if(!assets.get(k)?.image&&k.includes('-')){
    const stand=k.split('-')[0]+'-stand';
    if(assets.get(stand)?.image)snapshot.set(k,art(stand));
   }
   plan={...lib,key:linkFor(data),data,art:snapshot,sound:soundtrack(data)};
   if(!plan.fast){prepared=plan;again=true;return;}
  }
  prepared=null;
  const result=await plan.encode({...options,seconds:16,signal,sound:plan.sound,draw:(c,t)=>filmPaint(c,t,plan),onProgress:progress});
  if(!result.blob?.size)throw Error();
  if(!signal.aborted)clip=new File([result.blob],'umbrella.mp4',{type:'video/mp4'});
 }catch{if(!signal.aborted)info.textContent=T("the film couldn't finish. the link works.");}
 finally{end();}
};
let here=location.href;
function navigate(){
 if(here===location.href)return;
 here=location.href;job?.abort();opening=null;prepared=clip=null;
 $('#bigger[open]')?.close();if(dialog.open)dialog.close();
 field.value=box.value='';info.replaceChildren();$('#writerCare').replaceChildren();
 if($('#giftWords'))$('#giftWords').textContent='';
 audioWanted=false;hush();$('#sound').setAttribute('aria-pressed','false');
 locationBook();
}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
G.nap(()=>{
 asleep=true;fingers.clear();target=live.p;live.walk=false;pause();job?.abort();hush();
 if(audioWanted){
  audioWanted=false;$('#sound').setAttribute('aria-pressed','false');
  $('#sound').textContent=T('try the rain again');
 }
},()=>{asleep=false;navigate();wake();});
document.addEventListener('click',e=>{if(e.target!==$('#sound')&&audioWanted&&!ac)listen();},{capture:true});
street.addEventListener('pointerup',()=>{if(audioWanted&&!ac)listen();});
function motion(){
 fingers.clear();linger=0;live.walk=false;
 if(reduced.matches){target=live.p;live.clock=0;}
 pause();wake();
}
if(reduced.addEventListener)reduced.addEventListener('change',motion);
else reduced.addListener?.(motion);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
locationBook();
window.umbrella={seconds:16,draw:async(c,t=0)=>{
 const wide=c.canvas.width>c.canvas.height;
 const ready=Promise.all([prep(wide?['street','canopy','badger-stand','greyhound-stand']:movieKeys),document.fonts?.ready]);
 await Promise.race([ready,new Promise(resolve=>setTimeout(resolve,2600))]);
 if(wide)poster(c);else filmFrame(c,clamp(t,0,16),preview);
}};
})();
