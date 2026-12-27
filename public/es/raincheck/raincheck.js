/* A rain check. Somebody has to cancel, so an usher at a very small theater in the rain, a heron in a cap, tears a ticket down the middle. Each of them has half, and in a week or in five months either one holds it up and the tear matches. It never says anybody let anybody down, never asks why, and there’s nothing owed. For something heavy his cap comes off. Built by the one who painted it: pointcast.xyz/raincheck/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),nav=$('nav');
let status=$('#status');
const spanish=new URLSearchParams(location.search).get('lang')==='es'||/^es\b/i.test(document.documentElement.lang);
if(spanish)document.documentElement.lang='es';
const words=new Map(`
pointcast|pointcast
a rain check.|mejor otro día.
sound is off|sin sonido
sound is on|con sonido
make a ticket|haz un boleto
a heron under a striped awning in the rain.|una garza se resguarda de la lluvia bajo un toldo de rayas.
a note|una nota
the ticket|el boleto
there’s a light on here.|aquí hay una luz encendida.
in the mirror|en el espejo
from|de
for|para
good for|vale por
up to 40 letters|hasta 40 letras
a note, if you like|una nota, si quieres
cap off, please.|sin gorra, por favor.
tear it by hand|partir a mano
in your own words|con tus palabras
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
good for: {plan}|vale por {plan}
doesn't run out.|no caduca.
another time. whenever.|otro día. sin prisa.
dinner.|una cena.
from {from} to {to}|de {from} para {to}
tear the ticket|parte el boleto
pull the two ends apart.|separa las dos mitades.
half a ticket through the door.|medio boleto bajo la puerta.
a ticket lifted from the mirror.|alguien levanta su mitad del espejo.
a torn ticket in the frame of a mirror.|medio boleto en el marco de un espejo.
two halves with one small round clip mark.|las dos mitades encajan. queda un agujerito.
a heron holds his cap against his chest.|la garza se lleva la gorra al pecho.
i sent it|lo mandé
it’s for me|es para mí
i’m {name}|soy {name}
just looking|solo miro
keep this half|guarda tu parte
a word back|responder
of course. go to bed.|claro. a descansar.
good, i'm already in my pajamas.|qué bien. ya me puse el pijama.
keep your half. i'm keeping mine.|guarda tu mitad. yo, la mía.
i'm a bit sad about it, and that's fine.|sí me da un poco de pena. no pasa nada.
your half is in the mirror.|tu mitad está en el espejo.
tonight?|¿esta noche?
yes, tonight.|sí, esta noche.
back in the mirror|al espejo
send their half|enviar su mitad
send this note|envía la nota
the two halves fit.|las dos mitades encajan.
both names and the plan, please.|escribe los dos nombres y unas palabras.
up to 32 letters per name.|hasta 32 letras por nombre.
up to 100 letters for the note.|hasta 100 letras para la nota.
up to 80 letters for the answer.|hasta 80 letras para responder.
choose a line or write your own.|elige una frase o escribe la tuya.
a little shorter for the link.|un poco más corto para el enlace.
part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí tienes uno.
sound couldn’t start.|no se pudo activar el sonido.
the link works here. video needs another browser.|el enlace funciona aquí. el video necesita otro navegador.
the film couldn’t finish. the link works.|el video no salió. el enlace funciona.
send the video|enviar video
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|toca copiar o mantén el dedo encima
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
in large letters|en letra grande
close|salir
Jo|Jo
Sam|Sam
our plan|el plan
draw on the glass|dibujar en el vidrio
done drawing|terminar
anyone with the link can choose either name. only choose yours.|quien tenga el enlace puede elegir cualquiera de los dos nombres. elige solo el tuyo.
this copy says “tonight?”|en esta copia dice «¿esta noche?».
{person} asked “tonight?”|{person} preguntó «¿esta noche?».
{person} wrote “{words}”|{person} escribió «{words}»
the half with {name} on it|la mitad que dice {name}
choose a name|elegir nombre
we used it|ya lo usamos
put the halves together?|¿juntamos las dos mitades?
join the halves|juntar las mitades
keep it as it is|dejarlo así
keep the joined link. an older copy still has the loose halves.|guarda este enlace con las dos mitades juntas. en las copias anteriores siguen separadas.
keep this link. the mirror is only on this device.|guarda el enlace. el espejo solo está aquí.
a note for you.|una nota para ti.
just a note. no need to make plans.|solo una nota. no hace falta hacer planes.
my shoes are off already.|ya me quité los zapatos.
i’m a little sad. i’m glad you told me.|me da un poquito de tristeza. gracias por avisarme.
of course. take care of yourself.|claro. cuídate mucho.
i’ll keep my half in the mirror.|guardo mi mitad en el espejo.
hold on to this link. this copy stays here until you close the page.|guarda el enlace. esta copia dura hasta que cierres la página.
keep the note|guardar la nota
your note is in the mirror.|tu nota está en el espejo.
a ticket torn in two.|un boleto partido en dos.
open this page in your browser if the video didn’t save.|si no se guardó el video, abre la página en tu navegador.
a rain check.mp4|mejor otro día.mp4
this visit is just for looking.|puedes mirar sin guardar nada.
i’m here. no need to answer.|aquí estoy. no hace falta responder.
another day is fine by me.|por mí, otro día está bien.
please keep the link. nothing new was saved.|guarda el enlace. no se guardaron los cambios.
a little room for the words, please.|escribe algo que se vea.
keep this copy|guardar copia
send the two halves|enviar las dos
i’m glad you told me.|gracias por avisarme.
this copy can’t tell what happened later. it’s fine just to keep the paper.|esta copia no sabe qué pasó después. también puedes guardarla de recuerdo.
send “another day”|enviar «otro día»
keep both halves|guardar las dos
this copy won’t change your mirror unless you keep it.|esta copia solo cambia lo que hay en tu espejo si la guardas.
{text} · in large letters|{text} · en letra grande
anyone with the link can read it all. sending saves a copy on this device.|quien tenga el enlace puede leerlo todo. al enviar se guarda una copia aquí.
`.trim().split('\n').map(row=>row.split('|')));
const T=(s,vars={})=>(spanish?(words.get(s)??s):s).replace(/\{(\w+)\}/g,(all,k)=>vars[k]??all);
function localize(root){
  if(!spanish)return;
  for(const e of [root,...root.querySelectorAll('*')]){
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',T(e.getAttribute('aria-label')));
    if(e.closest('#giftWords'))continue;
    for(const n of e.childNodes)if(n.nodeType===3&&words.has(n.data))n.data=T(n.data);
  }
}
localize(document.body);
let shareObserver;
function observeShare(){
  shareObserver?.disconnect();
  shareObserver=new MutationObserver(()=>{localize(status);localize($('#link'));});
  shareObserver.observe(status,{childList:true,subtree:true});
}
if(spanish)observeShare();
const presets=["of course. go to bed.","good, i'm already in my pajamas.","keep your half. i'm keeping mine.","i'm a bit sad about it, and that's fine."];
const replies=['of course. take care of yourself.','my shoes are off already.','i’ll keep my half in the mirror.','i’m a little sad. i’m glad you told me.'];
const gentle='another time. whenever.',forever="doesn't run out.",prefix='raincheck:1:';
const clean=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/gu,' ').trim().replace(/\s+/gu,' ');
const visible=s=>/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s);
function field(s,n,optional=false){
  if(typeof s!=='string'||s.length>3072)throw Error('field');
  const a=G.letters(clean(s));if(a.length>n||((!optional||a.length)&&!visible(a.join(''))))throw Error('field');
  return a.slice(0,n).join('');
}
const token=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(16).padStart(8,'0')).join('');
const isID=s=>typeof s==='string'&&/^[0-9a-f]{24}$/.test(s);
const message=(b,type,side,q='',answer='')=>[...b,type,side,q,answer];
function parse(v){
  if(!Array.isArray(v)||v.length!==11)throw Error('shape');
  let [version,id,from,to,plan,note,soft,type,side,q,answer]=v;
  if(version!==1||!isID(id)||![0,1].includes(soft)||![0,1].includes(side))throw Error('ticket');
  const base=[1,id,field(from,32),field(to,32),field(plan,40),field(note,100,true),soft];
  if(!['gift','reply','ask','yes','later','keep','joined'].includes(type))throw Error('kind');
  if(type==='gift'&&side!==0||type==='reply'&&side!==1)throw Error('side');
  if(['ask','yes','later'].includes(type)?!isID(q):q!=='')throw Error('offer');
  if(type==='reply'){if(!Number.isInteger(answer)||answer<1||answer>5)answer=field(answer,80);}
  else if(answer!=='')throw Error('answer');
  return message(base,type,side,q,answer);
}
const decodeAnswer=a=>typeof a==='number'?T(a===5?gentle:presets[a-1]):a;
function care(...lines){
  let level=0;
  for(const text of lines){
    if(typeof text!=='string')continue;
    const s=text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
      .replace(/\bi[’']ll\b/g,'i will').replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    if(/\b(suicid\w*|kill myself|hurt myself|end my life|end it all|(?:cant|cannot|can t) (?:go on|keep (?:myself )?safe|do (?:any of )?(?:this|it|anything)(?: any ?more| any longer))|in danger|end everything|not going to be here anymore|not safe|unsafe|dont feel safe|dont want to wake up|dont want to go on|dont (?:want|wanna) (?:to )?(?:live|be here)|me quiero morir|quiero morir\w*|quitarme la vida|hacerme dano|matarme|no quiero (?:vivir|seguir viviendo|seguir asi|seguir$|estar aqui)|no (?:me siento|estoy) (?:a salvo|segur[oa])|no puedo (?:hacer nada de nada|mas|seguir asi|seguir viviendo|seguir$|con nada(?: de esto)?|hacer nada (?:de esto|de eso))|ya no quiero estar|estoy en peligro|tengo miedo de volver)\b/.test(s))return 2;
    if(/\b(chemo\w*|in (?:the )?er|a e|hospital(?:s|es|ized|ised|ization|izados?|izadas?|izacion)?|hospice|emergency|cancer|surgery|serious accident|death|died|dying|bereav\w*|funeral\w*|grief|griev\w*|passed away|lost (?:my|our) (?:mum|mom|dad|mother|father|wife|husband|child|baby|sister|brother|friend|dog|cat|grand\w+|partner)|depress\w*|panic|miscarriage|urgencias|fallec\w*|murio|muerte|muert[oa]|duelo|depres\w*|cirugia|quimio\w*|aborto|perdi a (?:mi|un|una)|se nos fue|estoy mal|velorio|velatorio|tanatorio|entierro|sepelio|luto|accidente grave)\b/.test(s))level=1;
  }
  return level;
}
const soft=b=>Boolean(b[6]||care(b[4],b[5])),isolate=s=>'\u2068'+s+'\u2069',
  line=b=>soft(b)?b[4]:T('good for: {plan}',{plan:isolate(b[4])});
const sample=()=>[1,'73656174736f66747261696e','Jo','Sam',T('dinner.'),'',0];
const url=p=>location.origin+'/es/raincheck/you/#'+G.write(p);
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>clamp(n)**2*(3-2*clamp(n));
function prng(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};}
function seed(id){let n=7;for(const ch of id)n=Math.imul(n,31)+ch.charCodeAt(0)|0;return n;}
const cache=new Map();
function picture(name){
  if(!cache.has(name)){
    const im=new Image(),entry={image:null};cache.set(name,entry);
    entry.ready=new Promise(resolve=>{
      const finish=ok=>{
        clearTimeout(timer);im.onload=im.onerror=null;
        if(ok){entry.image=im;renderKey='';wake();}else if(cache.get(name)===entry)entry.failed=true;
        resolve(entry.image);
      };
      const timer=setTimeout(()=>resolve(null),8000);
      im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src='/raincheck/'+name+'.webp';
    });
  }return cache.get(name);
}
let frozenArt=null;
const image=k=>frozenArt?frozenArt.get(k):cache.get(k)?.image;
const bird=b=>soft(b)?'capoff':'usher';
function layers(scene,b){
  if(scene==='quiet'||soft(b))return ['theater','capoff'];
  if(['street','tear','torn','join','clip'].includes(scene))return ['theater',bird(b)];
  if(scene==='door')return ['hall','theater',bird(b)];
  return ['hall'];
}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
const ticketStock=new Map();
function stock(b){
  const key=JSON.stringify(b);if(ticketStock.has(key))return ticketStock.get(key);
  const rand=prng(seed(b[1])),bits=Array.from(b[1],d=>parseInt(d,16).toString(2).padStart(4,'0')).join('');
  let drift=0;const edge=Array.from(bits,(bit,i)=>{
    drift=.86*drift+3*(rand()-.5);
    return [Math.round(2*drift)+(bit==='1'?.65:-.65),-55+110*i/95];
  });
  const sheet=canvas(804,330),k=sheet.getContext('2d');k.scale(3,3);k.translate(134,55);
  k.fillStyle='#f2dba7';k.fillRect(-134,-55,268,110);
  for(let i=0;i<2000;i++){k.fillStyle=i%3?'#72472b18':'#fff5ce80';k.fillRect(rand()*268-134,rand()*110-55,.25+rand()*.65,.45);}
  k.strokeStyle='#814b3a';k.lineWidth=.65;k.strokeRect(-124,-46,248,92);k.strokeRect(-122,-44,244,88);
  const rows=G.fold(soft(b)?T(gentle):b[4],12,3);
  for(const side of [0,1]){
    const x=side?65:-65;k.textAlign='center';k.fillStyle='#754036';k.font='600 7.5px Jost, system-ui, sans-serif';
    k.direction='ltr';k.fillText(soft(b)?'✦':T('good for'),x,-29);
    k.font='italic '+(rows.length>2?13:16)+'px Georgia, serif';
    for(let i=0;i<rows.length;i++){k.direction=G.way(rows[i]);k.fillText(rows[i],x,-3+14*(i-(rows.length-1)/2),105);}
    k.direction='ltr';k.font='500 6.7px Jost, system-ui, sans-serif';if(!soft(b))k.fillText(T(forever),x,21,103);
    k.font='italic 9px Georgia, serif';k.direction=G.way(b[2+side]);k.fillText(b[2+side],x,36,97);
  }
  k.globalCompositeOperation='destination-out';
  for(let x=-132;x<135;x+=9)for(const y of [-55,55]){k.beginPath();k.arc(x,y,2.1,0,7);k.fill();}
  for(let y=-53;y<55;y+=9)for(const x of [-134,134]){k.beginPath();k.arc(x,y,2.1,0,7);k.fill();}
  const halves=[0,1].map(side=>{
    const half=canvas(804,330),h=half.getContext('2d');h.scale(3,3);h.translate(134,55);
    h.beginPath();h.moveTo(side?135:-135,-55);for(const [x,y] of edge)h.lineTo(x,y);
    h.lineTo(side?135:-135,55);h.closePath();h.clip();h.drawImage(sheet,-134,-55,268,110);
    h.strokeStyle=side?'#fff0ce':'#a87e57';h.lineWidth=.8;
    h.beginPath();edge.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.stroke();
    return half;
  });
  const result={sheet,halves};if(ticketStock.size>=5)ticketStock.delete(ticketStock.keys().next().value);
  ticketStock.set(key,result);return result;
}
function ticket(c,b,x,y,z,angle,p,side=-1,clipped=false){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);const a=stock(b);
  if(side>=0){c.translate(side?-65:65,0);c.drawImage(a.halves[side],-134,-55,268,110);}
  else if(p<=0){
    c.save();
    if(clipped){c.beginPath();c.rect(-135,-56,270,112);c.moveTo(-2.5,-30);c.arc(-7,-30,4.5,0,Math.PI*2);c.clip('evenodd');}
    if(clipped)for(const half of a.halves)c.drawImage(half,-134,-55,268,110);
    else c.drawImage(a.sheet,-134,-55,268,110);
    c.restore();
  }
  else if(p>=1){
    c.drawImage(a.halves[0],-156,-57,268,110);c.drawImage(a.halves[1],-112,-53,268,110);
  }else for(let j=0;j<2;j++){
    const sign=j?1:-1,im=a.halves[j];
    // Below the rip, both pieces are still one sheet. Above it they peel apart.
    for(let row=0;row<330;row+=3){
      const u=clamp(p*2-row/330),dx=sign*(14*u+8*p**6);
      c.drawImage(im,0,row,804,3,-134+dx,-55+row/3+sign*u*2,268,1.04);
    }
  }
  if(clipped){c.beginPath();c.arc(-7,-30,4.7,.25,2.8);c.strokeStyle='#fff0cb';c.lineWidth=.8;c.stroke();}
  c.restore();
}
function makeRain(n){
  const random=prng(n),drops=[],trails=[],strokes=[];let tick=0,carry=0;
  function spawn(any){drops.push({x:random()*384,y:any?random()*512:-3,r:1.1+random()**2*3.2,v:0});}
  for(let i=0;i<96;i++)spawn(true);
  function advance(){
    const dt=1/24;tick++;carry+=dt*23;
    while(carry>=1){if(drops.length<155)spawn(random()<.87);carry--;}
    for(let i=drops.length-1;i>=0;i--){
      const a=drops[i];if(a.r>3.28)a.v=Math.min(182,a.v+(a.r-2.4)*dt*61);
      if(a.v>0){const y=a.y;a.y+=a.v*dt;a.x+=Math.sin(a.y*.075+i)*dt*3;
        if(a.v>18&&tick%2===0)trails.push({x:a.x,y,end:a.y,r:a.r*.40,life:1});}
      if(a.y>520){drops.splice(i,1);continue;}
      for(let j=0;j<i;j++){
        const b=drops[j],dx=a.x-b.x,dy=a.y-b.y,R=a.r+b.r;
        if(Math.abs(dx)>R)continue;
        const shift=(a.v-b.v)*dt;
        const gap=dy-shift*(shift?clamp(dy/shift):0);
        if(dx*dx+gap*gap>R*R)continue;
        const area=a.r*a.r+b.r*b.r;
        b.x+=dx*a.r*a.r/area;b.y+=dy*a.r*a.r/area;
        b.r=Math.min(6.8,Math.sqrt(area));b.v=Math.max(a.v,b.v,9);
        drops.splice(i,1);break;
      }
    }
    for(let i=trails.length-1;i>=0;i--)if((trails[i].life-=dt*.9)<=0)trails.splice(i,1);
    for(let i=strokes.length-1;i>=0;i--)if((strokes[i].life-=dt*.14)<=0)strokes.splice(i,1);
  }
  function wipe(x,y,px=x,py=y){
    const last=strokes[strokes.length-1];
    if(last&&last.x===px&&last.y===py&&last.life>.96&&(last.px-x)**2+(last.py-y)**2<9){
      last.x=x;last.y=y;last.life=1;
    }else strokes.push({x,y,px,py,life:1});
    if(strokes.length>480)strokes.shift();
    const dx=x-px,dy=y-py,d=dx*dx+dy*dy;
    for(let i=drops.length-1;i>=0;i--){const a=drops[i],u=d?clamp(((a.x-px)*dx+(a.y-py)*dy)/d):0;
      if(Math.hypot(a.x-px-u*dx,a.y-py-u*dy)<13) drops.splice(i,1);}
  }
  return {advance,wipe,drops,trails,strokes,get tick(){return tick;}};
}
const pane=canvas(384,512),sharp=canvas(768,1024),mist=canvas(384,512);
let renderKey='',misty=false,clippedSound=false;
function glass(c,r){
  const g=pane.getContext('2d');g.clearRect(0,0,384,512);
  if(!misty){
    const m=mist.getContext('2d');m.clearRect(0,0,384,512);m.save();
    if('filter' in m)m.filter='blur(1.65px)';
    m.globalAlpha=.48;m.drawImage(sharp,0,0,384,512);m.restore();misty=true;
  }
  g.drawImage(mist,0,0);g.fillStyle='#b8cece18';g.fillRect(0,0,384,512);
  g.lineCap='round';
  for(const a of r.trails){g.strokeStyle='rgba(210,226,224,'+(.16*a.life)+')';g.lineWidth=a.r;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x,a.end);g.stroke();}
  g.lineCap='round';g.globalCompositeOperation='destination-out';g.lineWidth=23;
  for(const s of r.strokes){g.strokeStyle='rgba(0,0,0,'+clamp(s.life*2)+')';g.beginPath();g.moveTo(s.px,s.py);g.lineTo(s.x+.01,s.y);g.stroke();}
  g.globalCompositeOperation='source-over';
  for(const a of r.drops){const h=a.r*(1+Math.min(.5,a.v/210));g.fillStyle='#302d353d';
    g.beginPath();g.ellipse(a.x,a.y,a.r*.8,h,0,0,7);g.fill();
    g.strokeStyle='#fff4cec9';g.lineWidth=.65;g.beginPath();g.ellipse(a.x-.15,a.y+.20,a.r*.69,h*.74,0,.35,1.95);g.stroke();
    g.fillStyle='#e4eced96';g.fillRect(a.x-a.r*.37,a.y-h*.51,.85,1);}
  c.drawImage(pane,0,0,384,512);
}
function background(c,name){
  const im=image(name);if(im){c.drawImage(im,0,0,384,512);return;}
  const hall=name==='hall',light=c.createLinearGradient(0,0,0,512);
  light.addColorStop(0,hall?'#493437':'#253c50');light.addColorStop(1,hall?'#966746':'#72818a');
  c.fillStyle=light;c.fillRect(0,0,384,512);
  if(hall){
    c.fillStyle='#463233';c.fillRect(31,28,306,439);
    c.fillStyle='#bc935e';c.fillRect(38,35,292,425);
    c.fillStyle='#65706d';c.fillRect(51,48,266,398);
    c.fillStyle='#fdf2be1f';c.beginPath();c.moveTo(52,225);c.lineTo(195,48);c.lineTo(284,48);c.lineTo(52,365);c.fill();
    c.fillStyle='#302329';c.fillRect(65,478,248,8);
  }else{
    c.fillStyle='#2b2632';c.fillRect(56,86,272,397);
    c.fillStyle='#ce8a54';c.fillRect(82,115,220,319);
    c.fillStyle='#ffdd91';c.fillRect(95,129,194,289);
    for(let i=0;i<12;i++){
      c.fillStyle=i%2?'#f8e0b4':'#902f38';c.fillRect(i*32,39,32,62);
      c.beginPath();c.arc(i*32+16,101,16,0,Math.PI);c.fill();
    }
  }
}
function standIn(c,b){
  c.save();c.translate(192,243);
  const oval=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();};
  oval(10,84,46,53,'#455060');
  c.beginPath();c.moveTo(15,65);c.bezierCurveTo(-57,22,40,36,15,-32);c.strokeStyle='#e7ebe2';c.lineWidth=20;c.stroke();
  c.fillStyle='#c16b30';c.beginPath();c.moveTo(12,-36);c.lineTo(-70,soft(b)?-13:-33);c.lineTo(13,-22);c.fill();
  oval(17,-34,26,21,'#e7ebe2');oval(5,-37,6,6,'#ffbd49');oval(4,-37,3,4,'#232131');
  c.save();if(soft(b)){c.translate(-11,113);c.rotate(-.19);}
  oval(17,-55,31,12,'#943536');oval(6,-49,32,4,'#302538');oval(14,-57,4,4,'#ffc863');c.restore();
  oval(35,69,16,34,'#697680');c.restore();
}
function scene(ctx,b,s,t,p,side,r,wet){
  const moving=s==='door'?2.15:s==='join'?1.9:s==='held'?.72:s==='street'?.85:0;
  const key=JSON.stringify([!!frozenArt,b,s,Math.min(t,moving),p,side]);
  if(key!==renderKey){
  const c=sharp.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,384,512);
  const street=s==='quiet'||['street','tear','torn','join','clip'].includes(s)||s==='door'&&t<.75;
  background(c,street?'theater':'hall');
  if(street){
    const im=image(bird(b));if(im)c.drawImage(im,134,208,131,175);else standIn(c,b);
    if(s==='quiet'){/* the words are below the window */}
    else if(s==='door'){ticket(c,b,173,333,.28,-.06,0,side);}
    else if(s==='street'||s==='tear'||s==='torn') {
      const zoom=ease(t/.85);ticket(c,b,188,291+116*zoom,.32+.88*zoom,-.025,p);
    }else{
      const u=s==='clip'?1:ease(t/1.25);ticket(c,b,192,379,1.18,-.018,1-u,-1,u===1&&t>1.48);
      if(s==='join'&&t>1.18&&t<1.9){const press=Math.sin(Math.PI*clamp((t-1.18)/.72));c.save();c.translate(185,298+44*press);c.rotate(.07);
        c.fillStyle='#5e655f';c.fillRect(-4,-32,8,35);c.fillStyle='#a8a28b';c.fillRect(-7,-3,14,5);c.restore();}
    }
  }else if(s==='door'){
    const u=ease((t-.75)/1.4);c.save();c.beginPath();c.rect(0,303-220*u,384,210+220*u);c.clip();
    ticket(c,b,36+157*u,308+47*u,.32+1.20*u,-.16+.13*u,0,side);c.restore();
  }else{
    const u=s==='held'?ease(t/.72):0;
    ticket(c,b,171+25*u,266+54*u,.57+1.08*u,-.12+.105*u,0,side);
  }
  renderKey=key;misty=false;
  }
  const scale=Math.max(ctx.canvas.width/384,ctx.canvas.height/512);
  ctx.save();ctx.setTransform(scale,0,0,scale,(ctx.canvas.width-384*scale)/2,(ctx.canvas.height-512*scale)/2);ctx.drawImage(sharp,0,0,384,512);
  if(wet)glass(ctx,r);ctx.restore();
}
const mem=new Map(),unsaved=new Set();let storageOK=true;
function read(key){
  if(unsaved.has(key))return mem.get(key);
  try{const s=localStorage.getItem(prefix+key);if(s!==null)return JSON.parse(s);}catch{}
  return mem.get(key)??null;
}
function write(key,val){
  mem.set(key,val);try{localStorage.setItem(prefix+key,JSON.stringify(val));unsaved.delete(key);}catch{unsaved.add(key);storageOK=false;}
}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
let b=sample(),packet,my=null,mode='sample',stage='street',age=2,tear=0,run=0,drag=null,reply='',warning='';
let drawing=makeRain(Math.random()*2**32),remain=0,raf=0,last=0,asleep=false,job=null,file=null,filmFn=null;
let form='',out=null,selection=null,draftID='',draftText='',muted=true,ac=null,ambient=null,here='',inking=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),get=k=>read(b[1]+'/'+k),put=(k,v)=>write(b[1]+'/'+k,v);
function owner(){
  const stored=get('base');if(!same(stored,b))return null;
  const s=get('side');return s===0||s===1?s:null;
}
const joined=p=>p&&(p[7]==='yes'||p[7]==='joined');
function savedPacket(key,base=b){
  try{
    const p=parse(read(base[1]+'/'+key));
    if(same(p.slice(0,7),base))return p;
  }catch{}
  return null;
}
function proof(base=b){
  const p=savedPacket('proof',base);
  return joined(p)?p:null;
}
function answer(){
  const a=get('reply');
  try{return parse(message(b,'reply',1,'',a))[10];}catch{return '';}
}
function remember(side){
  if(side!==0&&side!==1)return false;
  if(get('base')&&!same(get('base'),b)){
    $('#notice').textContent=T('please keep the link. nothing new was saved.');return false;
  }
  put('base',b);put('side',side);my=side;return true;
}
function books(){
  const keys=new Set(mem.keys());
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(prefix))keys.add(k.slice(prefix.length));}}catch{}
  const div=$('#collection div');div.replaceChildren();
  for(const key of keys){if(!/^[0-9a-f]{24}\/base$/.test(key))continue;
    try{
      const base=read(key),held=read(key.replace(/base$/,'side'));
      if(!Array.isArray(base)||base.length!==7||base[1]!==key.slice(0,24))continue;
      const own=parse(message(base,'keep',held)),p=proof(base)||own;
      const title=T('from {from} to {to}',{from:isolate(p[2]),to:isolate(p[3])});
      button(div,title+' · '+(soft(base)?T('a note'):isolate(p[4]))+(joined(p)?' · '+T('the two halves fit.'):''),
        ()=>{if(location.href===url(p))start();else location.assign(url(p));},true);
    }catch{}
  }
  $('#collection').hidden=!div.childElementCount;
}
function button(parent,s,fn,literal=false){
  const el=document.createElement('button');el.type='button';el.textContent=literal?s:T(s);el.onclick=fn;parent.append(el);return el;
}
function showStage(s,start=0){
  stage=s;age=start;run=0;releaseAll();inking=false;clippedSound=false;last=0;
  if(s==='torn')tear=1;
  const need=layers(s,b);Promise.all(need.map(k=>picture(k).ready)).then(()=>{if(stage===s){if(s==='street'||s==='tear')picture('hall');if(!D.open&&!job&&!asleep)paint();}});
  ambientForScene();ui();wake();
}
function address(p){
  packet=p;
  try{history.replaceState(null,'',url(p));here=location.href;}
  catch{warning='please keep the link. nothing new was saved.';}
}
function quietView(){return soft(b)||care(reply,packet?.[10])>0;}
function mirror(){
  mode='mirror';
  const p=proof();
  if(p&&!quietView()){address(p);showStage('clip',2);}
  else showStage(quietView()?'quiet':'mirror',2);
}
function receive(side=owner()){
  my=side;reply=answer();
  const [type,sender,q,a]=packet.slice(7);
  if(type==='reply')reply=a;
  if(my===null){
    mode='visitor';
    showStage(quietView()?'quiet':joined(packet)?'clip':type==='gift'?'door':type==='ask'?'held':'mirror',type==='gift'||type==='ask'?0:2);
    return;
  }
  if(!quietView()&&proof()){mirror();return;}
  if(joined(packet)&&!quietView()){
    // The paper identifies the ticket. It cannot identify the person who sent it.
    // Show the join straight away. Filing a forwarded copy takes a separate tap.
    mode='mirror';showStage('join');return;
  }
  if(type==='reply'){
    mirror();return;
  }
  if(sender===my||type==='keep'){mirror();return;}
  if(type==='gift'&&!reply&&!get('filed')){
    mode='received';showStage(quietView()?'quiet':'door');return;
  }
  if(!quietView()&&type==='ask'&&!get('closed/'+q)&&get('closed')!==q){
    mode='invite';showStage('held');return;
  }
  mirror();
}
function claim(side){receive(side);}
function keep(){
  if(proof()&&!quietView()){if(remember(my))mirror();return;}
  if(!remember(my))return;
  put('filed',true);
  if(packet[7]==='later')put('closed/'+packet[9],true);
  if(reply){put('reply',reply);if(my===1)put('receipt',message(b,'reply',1,'',reply));}
  if(joined(packet)&&!quietView()){put('proof',packet);put('clip',true);}
  address(proof()||(packet[7]==='reply'?packet:message(b,'keep',my)));mirror();
}
function ui(){
  const held=nav.contains(document.activeElement);nav.replaceChildren();
  const action=(s,fn)=>button(nav,s,fn);
  const mild=quietView(),done=stage==='join'||stage==='clip',mine=my!==null&&owner()===my;
  const incoming=packet&&my!==null&&(done&&!proof()||packet[7]==='reply'&&packet[10]!==answer()||
    packet[7]==='later'&&!get('closed/'+packet[9]));
  const help=care(b[4],b[5],reply,packet?.[10])===2;
  const label=i=>isolate(b[2+i]),ask=packet?.[7]==='ask';
  const shown=visibleSide();
  $('#kept').hidden=my===null||help||!storageOK||(!mine&&!done);
  $('#kept').textContent=T(done?'keep the joined link. an older copy still has the loose halves.':'keep this link. the mirror is only on this device.');
  $('#copyNote').textContent=help||!packet?'':mode==='visitor'?T('anyone with the link can choose either name. only choose yours.'):
    incoming?T('this copy won’t change your mirror unless you keep it.'):
    !done&&!mild?T('this copy can’t tell what happened later. it’s fine just to keep the paper.'):'';
  $('#names').textContent=T('from {from} to {to}',{from:label(0),to:label(1)});
  $('#whose').textContent=!mild&&!done&&packet?T('the half with {name} on it',{name:label(shown)}):'';
  $('h1').textContent=T(mild?'a note for you.':'a rain check.');
  $('#print').textContent=mild?b[4]:line(b);$('#note').hidden=!b[5];$('#note p').textContent=b[5];
  if(mild&&b[5]&&$('#note').dataset.ticket!==b[1]){$('#note').open=true;$('#note').dataset.ticket=b[1];}
  $('#print').setAttribute('aria-label',T('{text} · in large letters',{text:isolate($('#print').textContent)}));
  $('#awake').hidden=!help;
  $('#notice').textContent=warning?T(warning):storageOK?'':T('hold on to this link. this copy stays here until you close the page.');
  $('#wipe').hidden=!wet()||help;
  $('#wipe').textContent=T(inking?'done drawing':'draw on the glass');
  $('#wipe').setAttribute('aria-pressed',String(inking));
  C.classList.toggle('ink',inking);
  C.classList.toggle('paper',stage==='street');
  let caption='',said='';
  if(mode==='sample'||mode==='draft'){
    if(mild){action('send this note',()=>maker(true));}
    else if(stage==='torn'){action(mode==='sample'?'make a ticket':'send their half',()=>maker(mode==='draft'));}
    else{caption='pull the two ends apart.';action('tear the ticket',finishTear);}
  }else if(mode==='visitor'){
    caption=mild?'':ask?'this copy says “tonight?”':packet[7]==='gift'?'half a ticket through the door.':done?'the two halves fit.':'';
    for(const side of packet[7]==='keep'?[packet[8],1-packet[8]]:[1-packet[8],packet[8]]){
      const who=b[2]===b[3]?T(side?'it’s for me':'i sent it'):T('i’m {name}',{name:label(side)});
      button(nav,who,()=>claim(side),true);
    }
    action('just looking',()=>{mode='look';ui();});
  }else if(mode==='look'){
    caption='this visit is just for looking.';action('choose a name',()=>receive(null));
  }else if(mode==='received'){
    caption=mild?'':'half a ticket through the door.';action('a word back',respond);
    action(mild?'keep the note':'keep this half',keep);
  }else if(mode==='holding'){
    caption='tonight?';action('send it',()=>{share(message(b,'ask',my,token()));$('#send').click();});
    action('back in the mirror',mirror);
  }else if(mode==='invite'){
    said=T('{person} asked “tonight?”',{person:label(packet[8])});
    action('yes, tonight.',()=>decide('yes'));action('back in the mirror',()=>decide('later'));
  }else if(mode==='confirm'){
    caption='put the halves together?';action('join the halves',()=>decide('joined'));action('keep it as it is',()=>receive(my));
  }else{
    caption=done?'the two halves fit.':mild?(mine?'your note is in the mirror.':''):mine?'your half is in the mirror.':'';
    if(done)action('send the two halves',()=>share(proof()||packet));
    else{
      if(!mild)action('tonight?',()=>{mode='holding';showStage('held');});
      const receipt=savedPacket('receipt');
      if(receipt&&receipt[8]===my&&receipt[7]==='later'&&!mild)action('send “another day”',()=>share(receipt));
      if(my===0&&(!mild||soft(b)))action(mild?'send this note':'send their half',()=>share(message(b,'gift',0)));
      else if(my===1){
        if(reply)action('send this note',()=>share(message(b,'reply',1,'',reply)));
        else action('a word back',respond);
      }
      if(packet[7]==='later'&&packet[8]!==my)said=T('{person} wrote “{words}”',{person:label(packet[8]),words:T('another day is fine by me.')});
    }
    if(!mine||incoming)action(done?'keep both halves':packet[7]==='later'?'keep this copy':mild||packet[7]==='reply'?'keep the note':'keep this half',keep);
  }
  if(my!==null&&!done&&!mild&&['mirror','invite','received'].includes(mode))action('we used it',()=>{mode='confirm';ui();});
  if(my!==null&&mode!=='confirm')action('choose a name',()=>receive(null));
  if((mode==='mirror'&&!done&&reply&&packet[7]!=='later')||(packet?.[7]==='reply'&&['visitor','look'].includes(mode))){
    said=T('{person} wrote “{words}”',{person:label(1),words:isolate(decodeAnswer(reply))});
  }
  $('#say').textContent=said||(!help?T(caption):'');
  const alt=mild?'a heron holds his cap against his chest.':stage==='door'?'half a ticket through the door.':stage==='mirror'?'a torn ticket in the frame of a mirror.':stage==='held'?'a ticket lifted from the mirror.':
    done?'two halves with one small round clip mark.':stage==='torn'?'a ticket torn in two.':'a heron under a striped awning in the rain.';
  C.setAttribute('aria-label',T(alt));books();
  if(held)nav.firstChild?.focus({preventScroll:true});
}
function decide(kind){
  if(quietView()||!remember(my))return;
  if(proof()){mirror();return;}
  const q=kind==='joined'?'':packet[9],msg=message(b,kind,my,q);
  if(q)put('closed/'+q,true);
  address(msg);
  if(joined(msg)){put('proof',msg);put('clip',true);mode='mirror';showStage('join');}
  else{put('receipt',msg);put('filed',true);mirror();}
}
function start(){
  here=location.href;job?.abort();$('#bigger[open]')?.close();
  if(D.open)D.close();b=sample();packet=null;my=null;reply='';warning='';tear=0;remain=0;inking=false;
  $('#collection').open=false;delete $('#note').dataset.ticket;
  drawing=makeRain(Math.random()*2**32);$('#note').open=false;
  if(location.hash||/\/you\/?$/.test(location.pathname)){
    try{packet=parse(G.read());b=packet.slice(0,7);if(get('base')&&!same(b,get('base')))throw Error('ticket');receive();return;}
    catch{b=sample();packet=null;my=null;reply='';warning="part of this link is missing. here's one anyway.";}
  }
  mode='sample';showStage('street',2);
}
$('#print').onclick=()=>{G.bigger([$('#names').textContent,$('#whose').textContent,$('#print').textContent,quietView()||joined(packet)||stage==='clip'||stage==='join'?'':T(forever),b[5],$('#say').textContent].filter(Boolean).join('\n'));localize($('#bigger'));};
function finishTear(){
  if(run||stage==='torn'||soft(b)||!['sample','draft'].includes(mode))return;
  stage='tear';releaseAll();run=.001;effect('tear');wake();
}
const fingers=new Map();
function releaseAll(){
  const ids=[...fingers.keys()];fingers.clear();drag=null;
  for(const id of ids)try{C.releasePointerCapture(id);}catch{}
  if(!run&&stage!=='torn')tear=0;
}
function point(e,r=C.getBoundingClientRect()){
  return {x:(e.clientX-r.left)*384/r.width,y:(e.clientY-r.top)*512/r.height};
}
function inkMode(enable){
  releaseAll();inking=enable;ui();wake();
  if(enable)C.scrollIntoView({block:'center'});
}
const wipeButton=$('#wipe');
let tap=null,handled=-Infinity;
wipeButton.onpointerdown=e=>{
  if(e.isPrimary&&e.pointerType==='touch')tap={id:e.pointerId,x:e.clientX,y:e.clientY};
};
wipeButton.onpointercancel=()=>{tap=null;};
wipeButton.onpointerup=e=>{
  const a=tap;tap=null;
  if(a?.id!==e.pointerId||Math.hypot(e.clientX-a.x,e.clientY-a.y)>10)return;
  handled=performance.now();inkMode(!inking);
};
wipeButton.onclick=e=>{
  if(!e.detail||performance.now()-handled>500)inkMode(!inking);
};
C.onpointerdown=e=>{
  if(e.button||run||!wet()||job||asleep||D.open||fingers.size>=2||e.pointerType==='touch'&&Math.max(e.width,e.height)>85)return;
  const p=point(e),pull=!inking&&stage==='street'&&p.y>=338&&p.y<=478&&p.x>=26&&p.x<=350;
  try{C.setPointerCapture(e.pointerId);}catch{return;}
  fingers.set(e.pointerId,{p,last:p,pull});
  if(!pull)drawing.wipe(p.x,p.y);wake();
};
function follow(e,r){
  const a=fingers.get(e.pointerId);if(!a)return;
  const p=point(e,r);if(a.last.x===p.x&&a.last.y===p.y)return;
  if(a.pull){
    a.last=p;
    const pulls=[...fingers.values()].filter(f=>f.pull);
    const d=pulls.length===2?Math.max(0,Math.abs(pulls[0].last.x-pulls[1].last.x)-Math.abs(pulls[0].p.x-pulls[1].p.x)):Math.abs(p.x-a.p.x);
    tear=.13*clamp(d/45)**2;
    if(d>46)finishTear();
  }else{
    drawing.wipe(p.x,p.y,a.last.x,a.last.y);a.last=p;
  }
}
C.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const r=C.getBoundingClientRect();
  for(const p of e.getCoalescedEvents?.()||[])follow(p,r);
  follow(e,r);wake();
};
function release(e){
  const a=fingers.get(e.pointerId);if(!a)return;
  if(e.type==='pointerup')follow(e,C.getBoundingClientRect());
  fingers.delete(e.pointerId);
  if(a.pull&&!run){tear=0;for(const f of fingers.values())if(f.pull)f.p=f.last;}
  wake();
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=release;
window.addEventListener('resize',()=>{if(fingers.size){releaseAll();wake();}});
const wet=()=>!['join','clip'].includes(stage);
function visibleSide(){
  if(stage==='held'&&mode!=='holding'&&packet?.[7]==='ask')return packet[8];
  if(my!==null)return my;
  return packet?.[7]==='keep'?packet[8]:packet?1-packet[8]:1;
}
function paint(){
  scene(C.getContext('2d'),stage==='quiet'?[...b.slice(0,6),1]:b,stage,reduce.matches?3:age,tear,visibleSide(),drawing,wet());
}
function tick(ms){
  raf=0;if(D.open||asleep||job||document.hidden)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt<1/30&&last){raf=requestAnimationFrame(tick);return;}
  last=ms;age+=dt;
  if(!reduce.matches&&wet()){remain+=dt;while(remain>=1/24){drawing.advance();remain-=1/24;}}
  if(run){run+=dt;tear=reduce.matches?1:.13+.87*ease(run/.36);if(tear>=1){showStage('torn',2);return;}}
  if(stage==='join'&&(reduce.matches||age>=1.9)){
    if(!clippedSound)effect('clip');
    showStage('clip',2);return;
  }
  if(stage==='join'&&age>=1.51&&!clippedSound){effect('clip');clippedSound=true;}
  paint();if(!reduce.matches&&wet()||run||stage==='join')raf=requestAnimationFrame(tick);
}
function wake(){if(!raf&&!asleep&&!D.open&&!job&&!document.hidden){last=0;raf=requestAnimationFrame(tick);}}
const formFields=['#from','#to','#plan','#reason'].map($);
function resetShare(){
  // A clipboard failure may arrive after the next form is open.
  const box=$('#link'),copy=box.cloneNode(false),next=status.cloneNode(false);
  copy.value='';copy.hidden=true;copy.setAttribute('aria-label',T('copy link'));
  box.replaceWith(copy);status.replaceWith(next);status=next;
  if(spanish)observeShare();
}
function tone(){
  const help=care($('#plan').value,$('#reason').value);
  const mild=Boolean(help||$('#soft').checked);
  $('#heading').textContent=T(mild?'send this note':'make a ticket');
  $('#try').hidden=filmBtn.hidden=mild;
  $('#tone').textContent=help===2?'':mild?T('just a note. no need to make plans.'):'';
  $('#draftawake').hidden=help!==2;
  $('#send').textContent=T(mild?'send this note':'send it');
}
function openForm(kind,title){
  releaseAll();form=kind;file=null;filmBtn.textContent=T('as a video');filmBtn.hidden=kind!=='make';
  $('#fields').hidden=kind!=='make';$('#replies').hidden=kind!=='reply';
  $('#heading').textContent=T(title);$('#send').textContent=T('send it');resetShare();$('#out').textContent='';
  cancelAnimationFrame(raf);raf=0;silence();
  if(!D.open)D.showModal();
  D.scrollTop=0;
}
function maker(resume=false){
  if(!resume){formFields.forEach(e=>e.value='');$('#soft').checked=false;draftText='';}
  openForm('make','make a ticket');tone();
  formFields[0].focus();
}
$('#make').onclick=()=>maker(mode==='draft');
$('#back').onclick=()=>{job?.abort();D.close();};
G.fit(D);
D.addEventListener('close',()=>{if(!D.open){job?.abort();wake();}});
function draft(){
  const v=formFields.map(e=>clean(e.value)),limits=[32,32,40,100];
  const errors=['up to 32 letters per name.','up to 32 letters per name.','up to 40 letters','up to 100 letters for the note.'];
  for(let i=0;i<4;i++){
    const err=!v[i]&&i<3?'both names and the plan, please.':v[i]&&!visible(v[i])?'a little room for the words, please.':
      v[i].length>3072||G.letters(v[i]).length>limits[i]?errors[i]:'';
    if(err){status.textContent=T(err);formFields[i].focus();return;}
  }
  const mild=Number($('#soft').checked||care(v[2],v[3])>0);
  const sig=JSON.stringify([...v,mild]);if(sig!==draftText){draftID=token();draftText=sig;}
  const body=[1,draftID,...v,mild],p=message(body,'gift',0);
  if(G.write(p).length>3000){status.textContent=T('a little shorter for the link.');return;}
  return body;
}
$('#try').onclick=()=>{
  const value=draft();if(!value||soft(value))return;
  b=value;mode='draft';my=null;packet=null;reply='';warning='';tear=0;
  D.close();showStage('street',2);nav.firstChild?.focus();
};
function respond(){
  openForm('reply','a word back');$('#replyawake').hidden=true;selection=null;$('#custom').value='';
  const choices=$('#choices');choices.replaceChildren();
  for(const text of quietView()?['i’m glad you told me.','i’m here. no need to answer.']:replies){
    const el=button(choices,text,()=>{
      resetShare();selection=T(text);$('#custom').value='';$('#replyawake').hidden=true;
      for(const k of choices.children)k.setAttribute('aria-pressed',String(k===el));
    });
    el.setAttribute('aria-pressed','false');
  }
  choices.firstChild?.focus();
}
function share(p){
  out=parse(p);
  openForm('send',p[7]==='ask'?'tonight?':joined(p)?'the two halves fit.':quietView()?'a note':'the ticket');
  $('#out').textContent=p[7]==='reply'?decodeAnswer(p[10]):p[7]==='later'?T('another day is fine by me.'):line(b);
  $('#send').focus();
}
D.oninput=e=>{
  if(e.target===$('#link'))return;
  file=null;filmBtn.textContent=T('as a video');resetShare();
  if(form==='make')tone();
  if(e.target===$('#custom')){
    $('#replyawake').hidden=care(e.target.value)!==2;selection=null;
    for(const k of $('#choices').children)k.setAttribute('aria-pressed','false');
  }
};
$('#send').onclick=()=>{
  if(asleep||job||!D.open)return;
  let p;
  if(form==='make'){
    const value=draft();if(!value)return;
    p=message(value,'gift',0);
    if(getFor(value,'base')&&!same(getFor(value,'base'),value)){status.textContent=T('please keep the link. nothing new was saved.');return;}
    b=value;my=0;reply='';warning='';
  }else if(form==='reply'){
    const a=selection||clean($('#custom').value);
    if(!visible(a)){status.textContent=T('choose a line or write your own.');return;}
    if(a.length>3072||G.letters(a).length>80){status.textContent=T('up to 80 letters for the answer.');return;}
    p=message(b,'reply',my,'',a);
  }else p=out;
  if(G.write(p).length>4000){status.textContent=T('a little shorter for the link.');return;}
  if(!remember(my))return;
  const saved=proof();
  if(saved&&!soft(b)&&!joined(p)){
    D.close();mirror();return;
  }
  if(joined(p)){put('proof',p);put('clip',true);}
  if(p[7]==='reply'){reply=p[10];put('reply',reply);put('filed',true);put('receipt',p);}
  address(p[7]==='gift'?message(b,'keep',my):p);mirror();
  resetShare();G.send(url(p),{info:status,box:$('#link')});
};
function getFor(base,key){return read(base[1]+'/'+key);}
function audioTrack(rate,kind,grainSeed=7391){
  const length=kind==='film'?15:kind==='ambience'?7:1.3,buf=new AudioBuffer({length:Math.ceil(rate*length),sampleRate:rate,numberOfChannels:1});
  const a=buf.getChannelData(0),rand=prng(grainSeed);
  function noise(t,d,amp,f,grain){
    let low=0,h=0;const i0=Math.floor(t*rate),n=Math.min(a.length-i0,Math.ceil(d*rate));
    for(let i=0;i<n;i++){const u=i/rate,x=u/d;low+=f*((2*rand()-1)-low);h+=.024*(low-h);
      a[i0+i]+=amp*(low-h)*Math.sin(Math.PI*x)**.56*(grain?(.27+.73*Math.abs(Math.sin(u*(680+48*Math.sin(u*39))))):1);}
  }
  function tap(t,pitch,d,amp){
    const n=Math.min(Math.ceil(rate*d),a.length-Math.floor(t*rate));
    for(let i=0;i<n;i++){const t0=i/rate;a[Math.floor(t*rate)+i]+=amp*Math.min(1,t0*1400)*Math.exp(-6*t0/d)*Math.sin(6.283*pitch*t0);}
  }
  if(kind==='film'||kind==='ambience'){noise(0,length,.075,.25,false);for(let t=.02;t<length-.1;t+=.03+.11*rand())tap(t,210+480*rand(),.046,.013+rand()*.016);}
  if(kind==='car'||kind==='film')noise(kind==='film'?1:.01,kind==='film'?2.6:1.28,.25,.029,false);
  if(kind==='tear'||kind==='film'){const at=kind==='film'?5.48:.02;noise(at,.12,.12,.7,true);noise(at+.14,.36,.37,.76,true);}
  if(kind==='clip'){tap(.01,1050,.046,.13);tap(.057,485,.095,.12);}
  for(let i=0;i<a.length;i++)a[i]=Math.tanh(2.4*a[i]);
  return buf;
}
function silence(){ambient?.stop();ambient=null;G.close(ac);ac=null;}
function playSound(kind){
  if(ac?.state!=='running')return;
  const s=ac.createBufferSource();s.buffer=audioTrack(24000,kind,Math.random()*2**32);s.connect(ac.destination);s.start();
}
function rainSound(ctx){
  const nodes=new Set();let next=ctx.currentTime+.02,stopped=false;
  function schedule(){
    const s=ctx.createBufferSource();s.buffer=audioTrack(24000,'ambience',Math.random()*2**32);
    s.connect(ctx.destination);nodes.add(s);s.start(next);next+=s.buffer.duration-1.1;
    s.onended=()=>{nodes.delete(s);if(!stopped&&ctx.state==='running')schedule();};
  }
  schedule();schedule();
  return {stop(){stopped=true;for(const s of nodes){s.onended=null;s.stop();}nodes.clear();}};
}
function effect(kind){
  if(!muted&&!D.open&&!asleep&&!job)try{playSound(kind);}catch{
    muted=true;silence();G.loud(false);soundLabel();$('#notice').textContent=T('sound couldn’t start.');
  }
}
function ambientForScene(){
  if(!muted&&wet()&&!D.open&&!asleep&&!job&&ac?.state==='running'){if(!ambient)ambient=rainSound(ac);}
  else{ambient?.stop();ambient=null;}
}
async function listen(car=false){
  if(muted||D.open||asleep||job||document.hidden)return;
  let here;
  function fail(){
    if(here!==ac||muted||asleep||D.open)return;
    muted=true;silence();G.loud(false);soundLabel();
    $('#notice').textContent=T('sound couldn’t start.');
  }
  try{
    if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();
    here=ac;
    const started=here.currentTime;
    here.onstatechange=()=>{if(['closed','interrupted','suspended'].includes(here.state)&&here.currentTime>started)fail();};
    const priming=here.createBufferSource();
    priming.buffer=here.createBuffer(1,1,here.sampleRate);
    priming.connect(here.destination);priming.start();
    setTimeout(()=>{if(here.state!=='running'||here.currentTime<=started)fail();},1200);
    await here.resume();
    if(here!==ac||muted)return;
    if(here.state!=='running')return fail();
    if($('#notice').textContent===T('sound couldn’t start.'))$('#notice').textContent='';
    ambientForScene();if(car&&wet())effect('car');
  }catch{if(!here)here=ac;fail();}
}
function soundLabel(){const el=$('#sound');el.textContent=T(muted?'sound is off':'sound is on');el.setAttribute('aria-pressed',String(!muted));}
$('#sound').onclick=()=>{muted=!muted;G.loud(!muted);soundLabel();if(muted)silence();else listen(true);};
D.addEventListener('close',()=>listen());
function poster(c,b,r){
  const w=c.canvas.width,h=c.canvas.height,k=sharp.getContext('2d');k.setTransform(2,0,0,2,0,0);
  renderKey='';misty=false;
  const im=image('theater');if(im)k.drawImage(im,0,330,768,585,0,0,384,250);else background(k,'theater');k.fillStyle='#22262b55';k.fillRect(0,0,384,250);
  ticket(k,b,195,82,1.10,-.06,1);
  c.save();c.setTransform(w/384,0,0,h/201.6,0,0);c.drawImage(sharp,0,0,384,512);glass(c,r);
  c.fillStyle='#202421ca';c.fillRect(0,155,384,48);c.fillStyle='#fff1cf';c.font='italic 30px Georgia, serif';
  c.textAlign='center';c.fillText(T('a rain check.'),192,188,347);c.restore();
}
function movieRenderer(b){
  let rain=makeRain(seed(b[1])),still=makeRain(183462),ready;
  let frozen;
  return async(c,seconds)=>{
    const t=Math.min(15,Math.max(0,Number(seconds)||0)),wide=c.canvas.width>c.canvas.height;
    const s=t<5.48?'street':t<6.2?'tear':t<7.25?'torn':'door';
    const needed=layers('door',b);
    if(!ready)ready=Promise.all([fonts,...needed.map(k=>picture(k).ready)]).then(()=>{
      frozen=new Map(needed.map(k=>[k,cache.get(k)?.image]));
    });
    await ready;
    const previous=frozenArt;frozenArt=frozen;
    try{
    if(wide){poster(c,b,still);return;}
    if(t<7.25)picture('hall');const ticks=Math.floor(t*24);if(ticks<rain.tick)rain=makeRain(seed(b[1]));
    while(rain.tick<ticks)rain.advance();
    const pull=s==='tear'?.13+.87*ease((t-5.48)/.45):s==='torn'?1:s==='street'?.13*ease((t-4)/1.48):0;
    scene(c,b,s,s==='door'?t-7.25:Math.max(0,t-2.3),pull,1,rain,true);
    if(t>=10.15){
      c.save();c.setTransform(c.canvas.width/384,0,0,c.canvas.height/512,0,0);
      const text=t>=12.45&&b[5]?b[5]:line(b),rows=G.fold(text,28,4);
      c.fillStyle='#272923e8';c.fillRect(10,494-rows.length*18,364,rows.length*18+12);
      c.font='500 15px Jost, system-ui, sans-serif';c.fillStyle='#fff3d9';c.textAlign='center';
      rows.forEach((v,i)=>{c.direction=G.way(v);c.fillText(v,192,491-(rows.length-1-i)*18,347);});c.restore();
    }
    }finally{frozenArt=previous;}
  };
}
const opts={width:864,height:1080,fps:30},filmBtn=$('#film');
const support=import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filmFn=m.film;}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
  if(file!==f||!D.open)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  status.textContent=T('open this page in your browser if the video didn’t save.');
}
let filmID;
filmBtn.onclick=async()=>{
  if(job||asleep||form!=='make')return;
  const value=draft();if(!value||soft(value))return;
  if(file&&filmID===value[1])return deliver(file);
  file=null;filmID=value[1];
  for(const [k,v] of cache)if(v.failed)cache.delete(k);
  const task=job=new AbortController();const lock=v=>[...formFields,$('#soft'),$('#try'),$('#send'),filmBtn].forEach(e=>e.disabled=v);
  lock(true);resetShare();silence();cancelAnimationFrame(raf);raf=0;
  let timer;
  const arm=()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(job===task){task.abort();status.textContent=T('the film couldn’t finish. the link works.');}
    },45000);
  };
  function finish(){
    if(task!==job)return;
    clearTimeout(timer);job=null;lock(false);filmBtn.textContent=T(file?'send the video':'as a video');wake();
  }
  task.signal.addEventListener('abort',finish,{once:true});arm();
  try{
    await support;if(task!==job||!D.open)return;
    if(!filmFn){status.textContent=T('the link works here. video needs another browser.');return;}
    const result=await filmFn({...opts,seconds:15,signal:task.signal,sound:audioTrack(48000,'film'),draw:movieRenderer(value),
      onProgress:p=>{if(task===job){arm();filmBtn.textContent=T('{percent}%',{percent:Math.round(100*p)});}}});
    if(!result.blob?.size)throw Error();
    if(task===job&&D.open)file=new File([result.blob],T('a rain check.mp4'),{type:'video/mp4'});
  }catch{if(task===job)status.textContent=T('the film couldn’t finish. the link works.');}
  finally{finish();}
};
let syncPending=false;
function sync(){
  if(asleep||D.open||job){syncPending=true;return;}
  syncPending=false;
  if(here!==location.href){start();return;}
  if(packet&&proof()&&!quietView()&&my!==null&&!['join','clip'].includes(stage)){mirror();return;}
  if(packet&&my!==null&&answer()&&!reply){reply=answer();if(quietView())mirror();else ui();}
  else books();
}
D.addEventListener('close',()=>{if(syncPending)sync();});
G.nap(()=>{
  asleep=true;releaseAll();job?.abort();cancelAnimationFrame(raf);raf=0;
  muted=true;silence();G.loud(false);soundLabel();
},()=>{asleep=false;sync();wake();});
window.addEventListener('storage',e=>{
  if(e.key&&!e.key.startsWith(prefix))return;
  if(e.key){const k=e.key.slice(prefix.length);if(!unsaved.has(k))mem.delete(k);}
  else for(const k of mem.keys())if(!unsaved.has(k))mem.delete(k);
  sync();
});
window.addEventListener('online',()=>{
  for(const k of layers(stage,b))if(cache.get(k)?.failed){cache.delete(k);picture(k);}
});
function navigate(){if(here!==location.href)start();}
window.addEventListener('hashchange',navigate);window.addEventListener('popstate',navigate);
if(reduce.addEventListener)reduce.addEventListener('change',wake);else reduce.addListener?.(wake);
const fonts=Promise.all([500,600].map(n=>document.fonts?.load(n+' 16px Jost'))).catch(()=>{}).then(()=>{
  ticketStock.clear();renderKey='';wake();
});
start();
const preview=movieRenderer(sample());
window.RAINCHECK={seconds:15,draw:(ctx,t)=>preview(ctx,t)};
})();
