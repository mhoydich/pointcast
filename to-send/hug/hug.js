/* A doorstep in the snow. The bear asks first. pointcast.xyz/hug/
 * By Codex, December 2026. The words and the animals travel in the fragment.
 * Separate invitations can be brought together in the browser. */
(()=>{
'use strict';
const copy=`pointcast|pointcast
this is a hug.|esto es un abrazo.
send a hug|un abrazo
the doorstep|el umbral
inside the hug|dentro del abrazo
all right?|¿te abrazo?
yes.|sí.
a wave's fine.|con un saludo.
could you just stand here a minute?|¿te quedas aquí un momento?
inside, touch to hold. tap or press Escape to step back.|dentro, mantén el contacto. toca o pulsa Escape para apartarte.
step back|salir
there's room.|hay sitio.
back to the door|al umbral
join the picture|sumarme
pass it on|pasarlo
bring copies together|juntar copias
there's a light on.|hay una luz encendida.
sound|oír
a line inside · up to 80 letters|unas palabras al oído · hasta 80 letras
a quiet bear|un abrazo tranquilo del oso
in the snow|en la nieve
the other link|el otro enlace
bring them together|juntar las copias
in this copy|en esta copia
whoever has the link can read it.|quien tenga el enlace podrá leerlo.
send it|enviar
as a video|en video
copy link|copiar
keep this copy|guardar copia
go back|volver
bear|oso
walrus|morsa
heron|garza
octopus|pulpo
hedgehog|erizo
mouse|ratón
a bear stands under the lamp, his paws a little way out.|bajo el farol, el oso abre un poco los brazos.
a walrus is holding an enamel cup under the lamp.|bajo el farol, la morsa sostiene una taza esmaltada.
a heron opens his wings a little in the snow.|la garza entreabre las alas en la nieve.
an octopus uncurls his arms on the step.|el pulpo despliega los brazos en el escalón.
a hedgehog opens his paws. each spine has a cork.|el erizo abre las patas. cada púa lleva un corcho.
a mouse lifts his paws in the lamplight.|el ratón levanta las patitas bajo el farol.
the animals lean in under the lamp. a scarf sticks out.|bajo el farol, se abrazan. asoma una bufanda.
he puts down his cup.|deja la taza en el suelo.
his arms come around.|te rodea con los brazos.
his flippers come around.|te rodea con las aletas.
his wings fold around.|te envuelve con las alas.
his arms curl in from every side.|sus brazos se acercan por todos lados.
the corks brush his coat. his paws come around.|los corchos rozan el pelo. te rodea con las patas.
two paws close around a thumb.|dos patitas se cierran sobre un pulgar.
his chin settles. a heartbeat.|apoya la barbilla. se oye un latido.
a heartbeat.|un latido.
a little closer.|un poco más cerca.
two pats.|dos palmaditas.
he steps back into the lamplight.|da un paso atrás, bajo el farol.
he waves from the step.|saluda desde el escalón.
he stands beside the step, looking out at the snow.|se queda a tu lado mirando la nieve.
a scarf sticks out into the snow.|asoma una bufanda entre la nieve.
one mitten for each hand.|una manopla para cada mano.
part of this link is missing. here's one anyway.|falta un trozo del enlace. aquí hay un abrazo.
a line for the hug, please.|unas palabras para el abrazo, por favor.
up to 80 letters, please.|hasta 80 letras, por favor.
a shorter line for the link, please.|unas palabras más cortas para el enlace.
that link opens another door.|ese enlace abre otra puerta.
the copies differ. both links are intact.|las copias no coinciden. ambos enlaces siguen enteros.
the pictures are together.|ya están en la misma imagen.
choose who goes in this copy.|elige quién sale en esta copia.
bring in the other link first.|primero añade el otro enlace.
send the video|enviar video
write a line for the film.|escribe algo para el video.
this browser can send the link.|desde aquí se puede enviar el enlace.
the art couldn't load for the film. the link works.|faltan pinturas para el video. el enlace funciona.
the film couldn't finish. the link works.|el video quedó a medias. el enlace funciona.
{percent}%|{percent}%
show the link|ver enlace
copy the link|copiar enlace
the link. use copy, or press and hold|el enlace. usa copiar o mantén pulsado
use copy or press and hold|usa copiar o mantén pulsado
link copied |enlace copiado 
done|bien
in large letters|en letra grande
close|salir`;
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),ctx=C.getContext('2d'),D=$('dialog');
const words=new Map(copy.split('\n').map(line=>line.split('|')));
const spanish=/^es(?:-|$)/i.test(document.documentElement.lang);
const T=(s,p={})=>(spanish?(words.get(s)??s):s).replace(/\{(\w+)\}/g,(m,k)=>p[k]??m);
function translate(root){
 if(!spanish)return;
 for(const el of [root,...root.querySelectorAll('*')]){
  for(const n of el.childNodes)if(n.nodeType===3&&words.has(n.data)&&n.data!==T(n.data))n.data=T(n.data);
  const label=el.getAttribute('aria-label');if(words.has(label))el.setAttribute('aria-label',T(label));
 }
}
translate(document.body);
const kinds=['bear','walrus','heron','octopus','hedgehog','mouse'];
const greetings=["a bear stands under the lamp, his paws a little way out.", "a walrus is holding an enamel cup under the lamp.", "a heron opens his wings a little in the snow.", "an octopus uncurls his arms on the step.", "a hedgehog opens his paws. each spine has a cork.", "a mouse lifts his paws in the lamplight."];
const approach=['his arms come around.','his flippers come around.','his wings fold around.','his arms curl in from every side.','the corks brush his coat. his paws come around.','two paws close around a thumb.'];
const bad="part of this link is missing. here's one anyway.";
const demoText='one mitten for each hand.',demoID='736e6f77646f6f72';
const randomID=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const isID=s=>typeof s==='string'&&/^[0-9a-f]{16}$/.test(s),validKind=k=>Number.isInteger(k)&&k>=0&&k<6;
const fail=m=>{throw Error(m);},sort=a=>a.slice().sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
const normalize=s=>s.trim().replace(/\s+/gu,' ');
function warning(s){
 const t=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
 const danger=/\b(?:suicid\w*|not safe|in immediate danger|being hurt|(?:can't|cannot) go on|afraid of (?:him|her|them)|going to end (?:it all|my life)|unsafe|in danger|(?:don't|do not) (?:feel safe|want to (?:live|be here|wake up|be alive))|(?:kill|hurt|harm) myself|(?:want|wish) to die|end my life|(?:hurting|hitting|threatening) me|(?:hits|hurts|threatens) me|scared to go home|being abused|overdos\w*|no estoy a salvo|no puedo mas|quiero desaparecer|se quiere matar|me esta maltratando|no me siento (?:a salvo|segur[oa])|en peligro|quiero morir\w*|me quiero morir|matarme|no quiero (?:vivir|seguir|estar aqui)|me (?:pega|golpea|amenaza|hace dano)|quitarme la vida)\b/u.test(t);
 const heavy=/\b(?:died|dying|death|bereave\w*|condolence\w*|(?:your|our|this|the) loss|after losing|buried|burial|memorial service|celebration of life|sorry (?:about|to hear about) (?:your|our) (?:dad|mom|mum|mother|father|sister|brother)|funeral|griev\w*|grief|mourning|passed (?:away|on)|lost (?:my|your|our) (?:mum|mom|dad|mother|father|sister|brother|baby|dog|cat|wife|husband|partner)|(?:just|recently) lost (?:him|her|them)|sick|ill|illness|unwell|hospital\w*|hospice|cancer|chemo\w*|surgery|diagnos\w*|stroke|heart attack|poorly|treatment|palliative|intensive care|terminally|leukemia|leukaemia|heart surgery|fever|pneumonia|alzheimer\w*|dementia|miscarri\w*|fallec\w*|murio|murieron|morir|muerte|duelo|pesame|perdida|te acompano en el sentimiento|siento (?:mucho )?lo de tu|recuperacion|entierro|velorio|tanatorio|luto|enferm\w*|ingresad[oa]|quimio\w*|cirugia|operacion|diagnost\w*|fiebre|infarto|se nos fue|perdimos a|perdi (?:a|al)|ya no esta con nosotros)\b/u.test(t);
 return {danger,quiet:danger||heavy};
}
// [version, doorway identity, sender's line, sender species, quiet, [participant identity, species][]]
// The sender is the central figure. The nine outside places belong to distinct joins.
function validate(a){
 if(!Array.isArray(a)||a.length!==6||a[0]!==1||!isID(a[1])||typeof a[2]!=='string'||a[2].length>4096||
 !validKind(a[3])||![0,1].includes(a[4])||!Array.isArray(a[5])||a[5].length>9)fail(bad);
 const line=normalize(a[2]);if(!line||G.letters(line).length>80)fail(bad);
 const used=new Set([a[1]]),people=a[5].map(r=>{
  if(!Array.isArray(r)||r.length!==2||!isID(r[0])||used.has(r[0])||!validKind(r[1]))fail(bad);
  used.add(r[0]);return [r[0],r[1]];
 });
 const quiet=Boolean(a[4]||warning(line).quiet);
 return [1,a[1],line,quiet?0:a[3],+quiet,quiet?[]:sort(people)];
}
const sample=()=>[1,demoID,T(demoText),0,0,[]];
function linkOf(value){
 const fragment=G.write(validate(value));if(fragment.length>4096)fail('a shorter line for the link, please.');
 return location.origin+'/hug/you/#'+fragment;
}
function readOther(s){
 let u;try{u=new URL(s.trim());}catch{fail(bad);}
 if(u.origin!==location.origin||u.pathname!=='/hug/you/'||!u.hash||u.hash.length>4097)fail(bad);
 const url=location.href,state=history.state;
 try{history.replaceState(state,'',u.pathname+u.hash);return validate(G.read());}
 catch{fail(bad);}finally{history.replaceState(state,'',url);}
}
function union(a,b){
 if(a[1]!==b[1])fail('that link opens another door.');
 if(JSON.stringify(a.slice(0,5))!==JSON.stringify(b.slice(0,5)))fail('the copies differ. both links are intact.');
 const people=new Map(a[5]);for(const [id,k] of b[5]){
  if(people.has(id)&&people.get(id)!==k)fail('the copies differ. both links are intact.');people.set(id,k);
 }
 return sort([...people]);
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function put(el,s){if(el.textContent!==s)el.textContent=s;}
function show(el,yes){el.hidden=!yes;}
function opt(v,s){const o=document.createElement('option');o.value=v;o.textContent=s;return o;}
$('#animal').replaceChildren(...kinds.map((k,i)=>opt(i,T(k))));

// All positions use a 400 by 500 portrait. Each shot swaps as one decoded set.
const images=new Map();
function imageFor(key){
 let entry=images.get(key);if(entry){images.delete(key);images.set(key,entry);return entry;}
 const image=new Image();entry={image,ok:false,done:false};images.set(key,entry);
 entry.ready=new Promise(resolve=>{
  let timer;function finish(ok){if(entry.done)return;entry.done=true;entry.ok=ok;clearTimeout(timer);image.onload=image.onerror=null;resolve(ok);}
  timer=setTimeout(()=>finish(false),10000);
  image.onerror=()=>finish(false);image.onload=()=>{if(image.decode)image.decode().then(()=>finish(true),()=>finish(image.naturalWidth>0));else finish(true);};
  image.src='/hug/'+key+'.webp';
 });
 return entry;
}
function trimImages(protect){
 for(const [key,e] of images){if(images.size<=24)break;if(e.done&&!protect.includes(key))images.delete(key);}
}
const limb=k=>kinds[k]+'-touch';
function members(tree){return [[tree[1],tree[3]],...tree[5]];}
const seats=[[0,0],[-.79,.16],[.79,.20],[-.56,-.77],[.56,-.8],[-.12,-1.51],[-1.30,-.32],[1.30,-.28],[-.49,.99],[.49,1.06]];
const doorstepSeats=[[0,0],[-.65,.12],[.65,.12]];
function heapKey(k,i){return i===0?(k===1?'flippers':kinds[k]+'-open'):kinds[k]+(seats[i][0]<0?'-left':'-right');}
function need(shot,tree){
 const k=tree[3],s=kinds[k];let names=['door'];
 if(shot==='cover')return ['door','bear-open'];
 if(shot==='heap')return [...new Set([...names,'scarf',...members(tree).map((r,i)=>heapKey(r[1],i))])];
 if(['wave','side'].includes(shot))return [...names,s+'-'+shot,...(k===1?['mug']:[])];
 if(shot==='out'&&k===1)return [...names,'flippers','mug'];
 names.push(s+'-open');
 if(shot==='hold'){
  names.push(limb(k));if(k===0)names.push('fur-left','fur-right','chin');
  if(k===1)names.push('cup-down','flippers','mug');
 }
 return names;
}
async function bundle(keys){
 const items=keys.map(imageFor);await Promise.all(items.map(e=>e.ready));
 const art=new Map(keys.map((k,i)=>[k,items[i].ok?items[i].image:null]));trimImages(keys);
 return items.every(e=>e.ok)?art:null;
}
function cover(c,img,x,y,w,h,at=.5){
 const scale=Math.max(w/img.width,h/img.height),ww=img.width*scale,hh=img.height*scale;
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-ww)*.5,y+(h-hh)*at,ww,hh);c.restore();
}
function sprite(c,im,x,y,w,h,flip=false){
 const z=Math.min(w/im.width,h/im.height);w=im.width*z;h=im.height*z;
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-w/2,-h,w,h);c.restore();return {x:x-w/2,y:y-h,w,h};
}
function shadow(c,x,y,w){
 c.save();c.translate(x,y);c.scale(w,6);const g=c.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,'#24222570');g.addColorStop(1,'#24222500');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function snow(c,t,still=false,alpha=1){
 c.save();c.globalAlpha*=alpha;
 for(let i=0;i<30;i++){
  const speed=14+(i*13)%28,a=still?0:t;
  const y=((i*73.47+a*speed)%524)-10,x=((i*91.79+a*(3+i%4)+Math.sin(a*.56+i)*6)%414)-6;
  c.fillStyle=i%4?'#dadbd482':'#eee6ced9';c.beginPath();c.ellipse(x,y,.52+i%3*.35,.76+i%3*.48,.24,0,7);c.fill();
 }c.restore();
}
const heights=[338,249,327,181,153,99];
function door(c,a,tree,pose,t,still){
 c.drawImage(a.get('door'),0,0,400,500);
 const k=tree[3],x=pose.endsWith('-side')?139:205,y=421+(k===5?18:0);
 const h=heights[k]*(1+(still?0:.0028*Math.sin(t*1.35)));shadow(c,x,y+1,Math.min(89,h*.34));
 sprite(c,a.get(pose),x,y,306,h);
}
function group(c,a,tree,t,still){
 c.drawImage(a.get('door'),0,0,400,500);
 const list=members(tree),many=list.length>=4,spread=many?79:87,cy=many?352:377,layout=many?seats:doorstepSeats;
 const order=list.map(([id,k],i)=>({i,k,x:200+layout[i][0]*spread,y:cy+layout[i][1]*spread})).sort((p,q)=>p.y-q.y);
 shadow(c,200,cy+Math.max(...order.map(p=>p.y-cy))+2,Math.min(174,77+list.length*11));
 for(const p of order){
  const {i,k,x,y}=p,img=a.get(heapKey(k,i));
  const h=[164,145,169,134,122,108][k]*(i?1:1.18)*(still?1:1+.003*Math.sin(t*1.5+i));
  // Align the heads of the back row. A mouse can climb onto a shoulder.
  const feet=many?213+layout[i][1]*spread+Math.min(h,154*img.height/img.width):y;
  sprite(c,img,x,feet,154,h);
 }
 // A single scarf drapes across the foreground seam, whatever the order of the group.
 sprite(c,a.get('scarf'),212,cy+(many?42:12),57,47);
 snow(c,t,still);
}
function letter(c,s,x,y,w,h,size){
 const lines=G.fold(s,Math.max(11,Math.floor(w/(size*.5))),5);
 do{c.font='italic '+size+'px Georgia,serif';if(lines.every(v=>c.measureText(v).width<=w)&&lines.length*size*1.28<=h)break;size-=.5;}while(size>8);
 c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='#211710';c.shadowBlur=5;c.fillStyle='#fff0d3';
 for(let i=0;i<lines.length;i++){c.direction=G.way(lines[i]);c.fillText(lines[i],x,y+(i-(lines.length-1)/2)*size*1.28,w);}c.restore();
}
function tucked(c,a,k,p,t,tight,still,pat){
 const b=still?0:Math.sin(t*1.28)*1.8,bend=p*(tight*7+b+pat*4);
 c.save();c.globalAlpha=smooth(p/.90);
 const warm=c.createRadialGradient(193,279,12,190,265,390);
 warm.addColorStop(0,k===2?'#60584a':'#775135');warm.addColorStop(.73,'#39291e');warm.addColorStop(1,'#201915');
 c.fillStyle=warm;c.fillRect(0,0,400,500);
 const texture=a.get(limb(k));
 if(k!==5){c.save();c.globalAlpha=.48;c.drawImage(texture,texture.width*.44,texture.height*.65,texture.width*.21,texture.height*.19,0,0,400,500);c.restore();}
 c.restore();
 if(k===5){
  const h=400*p;c.save();c.globalAlpha=p;sprite(c,texture,210,530+3*b,330,h*(1+tight*.025));c.restore();return;
 }
 c.save();c.globalAlpha=clamp(p*2);
 if(k===0){
  c.drawImage(a.get('fur-left'),-355+p*266+bend,7,336,529);
  c.drawImage(a.get('fur-right'),410-p*272-bend,15,339,524);
  c.drawImage(a.get('chin'),2,-219+p*133+b+pat*2,390,222);
 }else{
  const count=k===3?8:2;
  for(let i=0;i<count;i++){
   c.save();const side=i%2?-1:1,band=i>>1;
   c.translate(side===1?-187+p*267+bend:587-p*267-bend,k===3?56+band*117:242+b);
   c.scale(side,1);c.rotate(k===3?(band-1.5)*.49:-.20);
   const h=k===3?175:410,w=k===3?162:242;
   c.drawImage(texture,-w*.85,-h/2,w,h);c.restore();
  }
 }
 c.restore();
 if(p>.72){c.save();c.globalAlpha=clamp((p-.72)/.28)*.42;const g=c.createLinearGradient(0,285,0,500);g.addColorStop(0,'#1b120a00');g.addColorStop(1,'#231810');c.fillStyle=g;c.fillRect(0,285,400,215);c.restore();}
}
function frame(c,a,tree,f){
 const w=c.canvas.width,h=c.canvas.height; c.save();c.scale(w/400,h/500);
 const {shot,t,still}=f,k=tree[3];const p=f.p||0;
 if(!a){
  const g=c.createLinearGradient(0,0,0,500);g.addColorStop(0,p?'#3e2c21':'#192c38');g.addColorStop(.63,p?'#7b5740':'#5a5447');g.addColorStop(1,p?'#31231c':'#9ba9aa');
  c.fillStyle=g;c.fillRect(0,0,400,500);
 }else if(shot==='heap'){group(c,a,tree,t,still);}
 else{
  let pose=kinds[k]+'-'+(['wave','side'].includes(shot)?shot:'open');
  if(shot==='out'&&k===1)pose='flippers';
  if(shot==='hold'&&k===1){if(f.cup===1)pose='cup-down';if(f.cup===2)pose='flippers';}
  door(c,a,tree,pose,t,still);
  if(k===1&&(shot==='hold'&&f.cup===2||['wave','side','out'].includes(shot)))sprite(c,a.get('mug'),111,427,28,27);
  if(p<1)snow(c,t,still,1-p);
  if(p)tucked(c,a,k,p,t,f.tight||0,still,f.pat||0);
 }
 if(f.ink){c.save();c.globalAlpha=f.ink;letter(c,tree[2],200,369,312,100,20);c.restore();}
 c.restore();
}
function poster(c,a){
 const w=c.canvas.width,h=c.canvas.height;c.save();c.scale(w/600,h/315);
 if(a){
  cover(c,a.get('door'),0,0,600,315,.14);
  shadow(c,424,310,87);sprite(c,a.get('bear-open'),419,315,253,306);
 }else{c.fillStyle='#243239';c.fillRect(0,0,600,315);}
 const shade=c.createLinearGradient(0,0,355,0);shade.addColorStop(0,'#122027eb');shade.addColorStop(1,'#12202700');
 c.fillStyle=shade;c.fillRect(0,0,600,315);c.fillStyle='#fff0d1';c.font='normal 48px Georgia,serif';c.textBaseline='alphabetic';c.textAlign='left';
 const lines=G.fold(T('this is a hug.'),8,2);lines.forEach((s,i)=>c.fillText(s,27,159+i*53,278));c.restore();
}

let tree=sample(),scene='ask',art=null,age=0,clock=0,busyArt=false,stamp=0,raf=0,last=0,paintAt=0;
let sleeping=document.hidden,filming=false,pressure=0,releaseAt=null,gotWords=false,patMark=false;
const fingers=new Map(),surface=$('#picture'),wordBox=$('#insideWords');
let keyHeld=false,ignoreClick=0,returnFocus=null,shareMode='',sent=null,recordId='',treeId='',merged=null,file=null,job=null;
function isInside(){return scene==='hold';}
function say(s){put($('#spoken'),s);}
function entrance(){return tree[3]===1?1.65:0;}
function progress(){
 const t=age-entrance();
 if(reduced.matches)return t<.35?0:1;
 return smooth(t/3.45);
}
function releaseMix(){
 if(releaseAt===null)return 0;
 return reduced.matches?+(age-releaseAt>2.1):smooth((age-releaseAt-2.1)/1.25);
}
function view(){
 const hold=isInside(),p=hold?progress()*(1-releaseMix()):0,elapsed=age-(releaseAt??age);
 return {shot:scene,t:clock,still:reduced.matches,p,tight:pressure,
  pat:hold&&!tree[4]&&releaseAt!==null?(Math.exp(-((elapsed-1.13)**2)/.008)+Math.exp(-((elapsed-1.72)**2)/.008)):0,
  cup:hold&&tree[3]===1?(age<.28?0:age<1.35?1:2):0};
}
function chrome(){
 const inside=isInside(),open=scene==='ask',circle=scene==='heap',after=!inside&&!open&&!circle;
 document.body.classList.toggle('inside',inside);surface.tabIndex=inside?0:-1;
 show($('#leave'),inside);show($('#question'),open);show($('#answers'),open);show($('#gesture'),open);
 show($('#circle'),circle);show($('#after'),after||circle);show($('#snow'),after&&!tree[4]);show($('#again'),!inside&&!open);
 show($('#join'),!tree[4]&&tree[5].length<9);show($('#merge'),!tree[4]);
 show($('#words'),!inside&&!open);put($('#words'),tree[2]);show(wordBox,inside&&gotWords);
 show($('#awake'),warning(tree[2]).danger);put(wordBox,tree[2]);
 surface.setAttribute('aria-label',T(inside?'inside the hug':'the doorstep'));
}
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function wake(){if(!raf&&!sleeping&&!filming&&!D.open){raf=requestAnimationFrame(tick);}}
async function enter(next,focus=true){
 const ticket=++stamp;stop();busyArt=true;fingers.clear();keyHeld=false;pressure=0;releaseAt=null;
 scene=next;mixAudio(0,0);age=0;gotWords=false;patMark=false;let sentence=({
 ask:greetings[tree[3]],wave:'he waves from the step.',side:'he stands beside the step, looking out at the snow.',
 heap:tree[5].length?'the animals lean in under the lamp. a scarf sticks out.':'a scarf sticks out into the snow.',out:'he steps back into the lamplight.',hold:tree[3]===1?'he puts down his cup.':approach[tree[3]]
 })[next];if(next==='hold')say('');else say(T(sentence));
 chrome();
 if(focus){const dest=next==='hold'?surface:next==='ask'?$('#yes'):$('#words');dest.focus({preventScroll:true});}
 const shot=await bundle(need(next,tree));if(ticket!==stamp)return;
 art=shot;busyArt=false;last=0;paintAt=0;if(next==='hold')say(T(sentence));
 if(!D.open&&!sleeping&&!filming)frame(ctx,art,tree,view());wake();
}
function tick(ms){
 raf=0;if(sleeping||filming||D.open||busyArt)return;
 const dt=last?Math.min(.16,(ms-last)/1000):0;last=ms;age+=dt;clock+=dt;
 const f=view();
 if(isInside()){
  pressure+=(+(fingers.size>0||keyHeld)-pressure)*Math.min(1,dt*5);
  if(tree[3]===1&&age>=1.65&&age<2.1&&!gotWords)say(T(approach[1]));
  if(!gotWords&&age>=entrance()+4.75){
   gotWords=true;show(wordBox,true);say(T(tree[3]===0?'his chin settles. a heartbeat.':'a heartbeat.')+' '+tree[2]);
  }
  if(releaseAt!==null){
   if(!patMark&&age-releaseAt>=1.09){patMark=true;say(T('two pats.'));}
   if(age-releaseAt>=3.36){enter('out');return;}
  }
 }
 mixAudio(f.p,f.pat);
 if(!paintAt||ms-paintAt>=(reduced.matches?250:42)){
  frame(ctx,art,tree,f);paintAt=ms;
 }
 if(!reduced.matches||isInside()&&(!gotWords||releaseAt!==null))wake();
}
function stepBack(immediate=false){
 if(!isInside())return;
 fingers.clear();keyHeld=false;
 if(immediate||tree[4]||busyArt){enter('out');return;}
 if(releaseAt===null){releaseAt=age;wake();}
}
$('#yes').onclick=()=>enter('hold');$('#wave').onclick=()=>enter('wave');$('#stand').onclick=()=>enter('side');
$('#snow').onclick=()=>enter('heap');$('#again').onclick=()=>enter('ask');
$('#words').onclick=()=>G.bigger(tree[2]);
$('#leave').onclick=e=>{e.preventDefault();stepBack(true);};
surface.onpointerdown=e=>{
 if(!isInside()||e.target.closest?.('a')||e.button!==0)return;
 releaseAt=null;patMark=false;fingers.set(e.pointerId,performance.now());
 try{surface.setPointerCapture(e.pointerId);}catch{}if(gotWords)say(T('a little closer.'));wake();
};
surface.onpointerup=e=>{
 if(!fingers.has(e.pointerId))return;
 const tap=performance.now()-fingers.get(e.pointerId)<360;fingers.delete(e.pointerId);ignoreClick=performance.now()+600;
 if(!fingers.size&&(!tree[4]||tap))stepBack();else wake();
};
surface.onpointercancel=surface.onlostpointercapture=e=>{fingers.delete(e.pointerId);wake();};
surface.onclick=e=>{if(isInside()&&!e.target.closest?.('a')&&performance.now()>ignoreClick)stepBack();};
document.addEventListener('keydown',e=>{
 if(!isInside()||e.target.closest?.('a')&&e.key!=='Escape')return;
 if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();if(!e.repeat)stepBack(true);}
 if(e.key===' '){e.preventDefault();if(!e.repeat){releaseAt=null;keyHeld=true;wake();}}
});
document.addEventListener('keyup',e=>{if(isInside()&&keyHeld&&e.key===' '){e.preventDefault();keyHeld=false;if(!tree[4])stepBack();}});
function openURL(){
 put($('#notice'),'');tree=sample();
 if(location.hash||/\/you(?:\/|$)/.test(location.pathname))try{tree=validate(G.read());}catch{put($('#notice'),T(bad));}
 enter('ask',false);
}
function motionChanged(){last=paintAt=0;wake();}
if(reduced.addEventListener)reduced.addEventListener('change',motionChanged);else reduced.addListener?.(motionChanged);
G.nap(()=>{sleeping=true;stop();fingers.clear();keyHeld=false;hush();},()=>{sleeping=false;last=0;wake();});

// Three quiet layers, generated locally. The heart is a pair of damped thuds.
let soundOn=false,ac=null,buses=[],lastMix=-1;const beds=new Map();
function samples(rate){
 if(beds.has(rate))return beds.get(rate);
 const period=5.6,count=Math.round(rate*period),layers=[new Float32Array(count),new Float32Array(count),new Float32Array(count)];
 let random=85132,soft=0,air=0,dust=0,prev=0;
 for(let i=0;i<count;i++){
  const t=i/rate;random=(Math.imul(random,1664525)+1013904223)>>>0;const z=random/2147483648-1;
  soft+=.035*(z-soft);air+=.005*(z-air);dust*=Math.exp(-1/(rate*.021));if(random<4294967296*9/rate)dust=.53;
  const beat=t%(period/5);
  function pulse(u,hz,decay){
   if(u<0)return 0;
   const phase=2*Math.PI*(hz*u+1.3*(1-Math.exp(-13*u)));
   // A little upper resonance lets the muffled thud carry on small speakers.
   const tone=.80*Math.sin(phase)+.24*Math.sin(2*phase)+.12*Math.sin(3*phase);
   return tone*(1-Math.exp(-67*u))*Math.exp(-decay*u);
  }
  layers[0][i]=(air*.27+soft*.11+dust*(z-prev)*.055)*(.78+.2*Math.sin(t/period*Math.PI*2));prev=z;
  layers[1][i]=.41*pulse(beat,54,14)+.25*pulse(beat-.215,71,21);
  layers[2][i]=(soft*.35+air*.7)*(.19+.79*(.5-.5*Math.cos(t/period*Math.PI*2))**1.65);
  const edge=clamp(Math.min(t,period-t)/.025);for(const l of layers)l[i]*=edge;
 }
 beds.set(rate,layers);return layers;
}
function hush(){G.close(ac);ac=null;buses=[];lastMix=-1;}
function listen(){
 if(!soundOn||ac||sleeping||filming||D.open)return;
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});
  for(const data of samples(24000)){
   const b=ac.createBuffer(1,data.length,24000);b.getChannelData(0).set(data);
   const src=ac.createBufferSource(),gain=ac.createGain();gain.gain.value=0;src.buffer=b;src.loop=true;src.connect(gain);gain.connect(ac.destination);src.start();buses.push(gain);
  }mixAudio(isInside()?view().p:0,0);
 }catch{hush();soundOn=false;$('#audio').setAttribute('aria-pressed','false');G.loud(false);}
}
function mixAudio(p,pat){
 if(!ac)return;const v=Math.round(p*100)/100;if(v===lastMix&&!pat)return;lastMix=v;
 [1-.96*v,v*(tree[4]?.74:.9),v*.9].forEach((g,i)=>buses[i].gain.setTargetAtTime(g,ac.currentTime,.12));
}
$('#audio').onclick=()=>{soundOn=!soundOn;G.loud(soundOn);$('#audio').setAttribute('aria-pressed',String(soundOn));if(soundOn)listen();else hush();};
document.addEventListener('click',()=>{if(soundOn&&!ac)listen();else if(soundOn&&ac?.state==='suspended')ac.resume().catch(()=>{});},{capture:true});
function score(d){
 const rate=48000,b=new AudioBuffer({sampleRate:rate,length:14*rate,numberOfChannels:1}),out=b.getChannelData(0),[snow,heart,breath]=samples(rate);
 for(let i=0;i<out.length;i+=240){
  const p=reel(d,i/rate,false).p||0;
  for(let j=i;j<Math.min(out.length,i+240);j++){const n=j%snow.length;
   out[j]=(snow[n]*(1-.96*p)+heart[n]*p*(d[4]?.74:.9)+breath[n]*p*.9)*clamp(Math.min(j/rate,(out.length-j)/rate)/.35);
  }
 }
 return b;
}

const info=$('#status'),box=$('#link'),F=$('#film');let selected=new Set(),chosenAnimal='0',draftCache=null;
function invalid(){file=null;draftCache=null;put(F,T('as a video'));box.value='';box.hidden=true;info.replaceChildren();}
function maker(mode){
 if(filming||isInside())return;
 shareMode=mode;returnFocus=document.activeElement;sent=null;chosenAnimal='0';merged=null;invalid();
 recordId=randomID();treeId=mode==='new'?randomID():tree[1];selected.clear();
 const write=mode==='new',join=mode==='join';
 put($('#heading'),T(({new:'send a hug',join:'join the picture',pass:'pass it on',merge:'bring copies together'})[mode]));
 show($('#write'),write);show($('#species'),write||join);show($('#combine'),mode==='merge');
 show($('#selection'),false);show($('#keep'),!write);show($('#care'),false);
 $('#line').value='';$('#gentle').checked=false;$('#animal').value='0';$('#other').value='';
 D.querySelectorAll('input:not(#link),select,textarea,#unite').forEach(e=>e.disabled=false);
 F.disabled=!write&&tree[1]===demoID;stop();hush();D.showModal();
 (write?$('#line'):join?$('#animal'):mode==='merge'?$('#other'):$('#send')).focus();
}
$('#line').oninput=()=>{
 const flags=warning($('#line').value);show($('#care'),flags.danger);$('#animal').disabled=flags.quiet||$('#gentle').checked;
 $('#animal').value=$('#animal').disabled?'0':chosenAnimal;
};
$('#animal').onchange=()=>{chosenAnimal=$('#animal').value;};
$('#gentle').onchange=()=>{$('#line').oninput();};
D.addEventListener('input',e=>{
 if(e.target===box||sent)return;invalid();
 if(e.target===$('#other')){merged=null;show($('#selection'),false);}
});
$('#unite').onclick=()=>{
 try{
  invalid();merged=union(tree,readOther($('#other').value));selected=new Set(merged.map(r=>r[0]));
  const list=$('#choices');list.replaceChildren();
  for(const [id,k] of merged){
   const label=document.createElement('label'),b=document.createElement('input');b.type='checkbox';b.checked=true;
   b.onchange=()=>{if(b.checked)selected.add(id);else selected.delete(id);};
   label.append(b,' '+T(kinds[k]));list.append(label);
  }
  show($('#selection'),merged.length>9);put(info,T(merged.length>9?'choose who goes in this copy.':'the pictures are together.'));
 }catch(e){merged=null;show($('#selection'),false);put(info,T(e.message));}
};
function draft(){
 if(sent)return sent;if(draftCache)return draftCache;
 if(shareMode==='new'){
  const line=normalize($('#line').value);if(!line)fail('a line for the hug, please.');
  if(line.length>4096||G.letters(line).length>80)fail('up to 80 letters, please.');
  draftCache=validate([1,treeId,line,Number($('#animal').value),+$('#gentle').checked,[]]);
 }else{
  let list=tree[5];
  if(shareMode==='join')list=[...list,[recordId,Number($('#animal').value)]];
  if(shareMode==='merge'){if(!merged)fail('bring in the other link first.');list=merged.filter(([id])=>selected.has(id));}
  if(list.length>9)fail('choose who goes in this copy.');
  draftCache=validate([...tree.slice(0,5),list]);
 }
 return draftCache;
}
function commit(send){
 try{
  const d=draft(),url=linkOf(d);
  if(shareMode!=='pass'){
   history.replaceState(null,'',url);sent=d;
   D.querySelectorAll('input:not(#link),select,textarea,#unite').forEach(e=>e.disabled=true);
  }
  if(send)G.send(url,{info,box});else D.close();
 }catch(e){put(info,T(e.message));}
}
$('#make').onclick=()=>maker('new');$('#join').onclick=()=>maker('join');$('#merge').onclick=()=>maker('merge');
$('#pass').onclick=()=>maker('pass');$('#send').onclick=()=>commit(true);$('#keep').onclick=()=>commit(false);
$('#back').onclick=()=>{job?.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
 if(sent){const d=sent;sent=null;tree=d;enter(shareMode==='new'?'ask':d[4]?'side':'heap',false);}
 else wake();
 if(returnFocus?.isConnected&&returnFocus.getClientRects().length)returnFocus.focus({preventScroll:true});else $('#make').focus({preventScroll:true});
});
G.fit(D);
if(spanish)new MutationObserver(()=>{
 translate(info);translate(box);const d=$('#bigger');if(!d)return;
 if(d.getAttribute('aria-label')==='in large letters')d.setAttribute('aria-label',T('in large letters'));
 const b=d.querySelector('button');if(b?.textContent==='close')put(b,T('close'));
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label']});

const format={width:864,height:1080,fps:30},seconds=14;
const encoder=import('/weightless/movie.js').then(async m=>(await m.canFilm({...format,sound:{sampleRate:48000,numberOfChannels:1}})).ok?m.film:null).catch(()=>null);
function reel(d,t,still){
 const k=d[3],cupTime=k===1?1.1:0;t=clamp(t,0,seconds);
 if(t<2)return {shot:'ask',t,still,caption:t<1.3?'all right?':'yes.'};
 if(!d[4]&&t>=11.9)return {shot:'heap',t,still};
 const elapsed=t-2-cupTime;
 const closing=still?+(elapsed>=1):smooth(elapsed/3.7);
 const givingBack=d[4]?0:still?0:smooth((t-10.7)/1.2);
 return {shot:'hold',t,still,p:closing*(1-givingBack),tight:smooth((t-6)/1.5)*.38,
  ink:smooth((t-6.1)/.75)*(1-givingBack),cup:k===1?(t<2.25?0:t<3?1:2):0};
}
function renderer(){
 let key='',ready;
 return async(c,t,d,still,strict,wide=false)=>{
  const f=wide?{shot:'cover'}:reel(d,t,still),keys=need(f.shot,d),tag=keys.join('/');
  if(key!==tag){key=tag;ready=bundle(keys);}
  const a=await ready;if(!a&&strict)fail("the art couldn't load for the film. the link works.");
  if(wide){poster(c,a);return;}frame(c,a,d,f);
  if(f.caption){c.save();c.scale(c.canvas.width/400,c.canvas.height/500);
   c.fillStyle='#172121bf';c.fillRect(111,441,178,39);letter(c,T(f.caption),200,460,160,37,22);c.restore();}
 };
}
async function shareFilm(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
 const url=URL.createObjectURL(f),a=document.createElement('a');a.download=f.name;a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
F.onclick=async()=>{
 if(filming)return;if(file)return shareFilm(file);
 let d;try{d=draft();if(d[1]===demoID)fail('write a line for the film.');}catch(e){put(info,T(e.message));return;}
 const render=renderer(),still=reduced.matches,token=job=new AbortController();filming=true;stop();hush();box.hidden=true;info.replaceChildren();
 const controls=Array.from(D.querySelectorAll('input:not(#link),textarea,select,button:not(#back)')).filter(e=>!e.disabled);
 controls.forEach(e=>e.disabled=true);const progress=p=>put(F,T('{percent}%',{percent:Math.round(100*p)}));progress(0);
 try{
  const film=await encoder;if(!film){put(info,T('this browser can send the link.'));return;}
  for(const [k,v] of images)if(v.done&&!v.ok)images.delete(k);
  const keys=[...new Set(['ask','hold',...(d[4]?[]:['heap'])].flatMap(s=>need(s,d)))];
  await document.fonts?.ready;
  if(!await bundle(keys))fail("the art couldn't load for the film. the link works.");
  if(token.signal.aborted)return;
  const r=await film({...format,seconds,signal:token.signal,sound:score(d),draw:(c,t)=>render(c,t,d,still,true),onProgress:progress});
  if(!token.signal.aborted)file=new File([r.blob],'hug.mp4',{type:'video/mp4'});
 }catch(e){if(!token.signal.aborted)put(info,T(e.message==="the art couldn't load for the film. the link works."?e.message:'the film couldn\'t finish. the link works.'));}
 finally{controls.forEach(e=>e.disabled=false);filming=false;job=null;put(F,T(file?'send the video':'as a video'));wake();}
};
function stock(){
 const d=sample();d[5]=[1,2,3,4,5].map((k,i)=>['000000000000000'+(i+1),k]);return d;
}
const publicFrame=renderer();
async function drawPublic(c,t){await document.fonts?.ready;return publicFrame(c,t,stock(),false,false,c.canvas.width>c.canvas.height);}
addEventListener('hashchange',()=>{job?.abort();sent=null;if(D.open)D.close();openURL();});
document.fonts?.load('400 17px Jost').then(()=>{paintAt=0;wake();}).catch(()=>{});
openURL();
window.hug={seconds:14,draw:(ctx,t=0)=>drawPublic(ctx,t)};
})();