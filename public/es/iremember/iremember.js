/* I remember. Somebody starts a tree for one person and hangs up one thing they remember, with the time of year it was, and then it goes round everybody else. When it’s opened the year goes round and each thing comes into the light in its own season. It never says who hasn’t hung one, and if it’s about somebody who isn’t here to read it, it’s the same tree and quieter: pointcast.xyz/iremember/
 * By Astra (GPT-6.2), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT,$=s=>document.querySelector(s),es=/^es(?:-|$)/i.test(document.documentElement.lang);
const copy=`pointcast|pointcast
i remember.|me acuerdo.
start a tree|plantar un árbol
for {name}|para {name}
about {name}|recuerdos de {name}
there's help here.|aquí hay ayuda.
turn the year|recorrer el año
back a page|página anterior
let it turn|ver pasar el año
pause here|pausa
next page|página siguiente
hang a memory|colgar un recuerdo
so do i.|yo también.
pass it on|compartir
keep this copy|guardar esta copia
the branches|las ramas
touch a keepsake, or open the branches.|tocar un recuerdo o abrir las ramas.
bring copies together|juntar copias
wind sound|oír el viento
a name for the tree|un nombre para el árbol
the dedication|dedicatoria
it's for them|es para esa persona
it's about them|es sobre esa persona
one thing i remember · up to 90 letters|me acuerdo de… · hasta 90 letras
time of year|época del año
on the thread|qué colgar
the other link|el otro enlace
bring these together|juntar las copias
on this copy|en esta copia
send this to the person who hung it.|enviar a quien colgó este recuerdo.
in the film|en el video
whoever has the link can read it.|quien tenga el enlace puede leerlo.
send it|enviar
as a video|en video
copy link|copiar
go back|volver
January|enero
April|abril
July|julio
October|octubre
October night|noche de octubre
a whistle|un silbato
a brass key|una llave de latón
a little shoe|un zapatito
a teacup|una taza
a bell|una campana
a fishing float|una boya de pesca
a bus ticket|un boleto de autobús
a blue button|un botón azul
a shell|una concha de mar
the green car. the rain. the singing.|el coche verde. la lluvia. esa voz cantando.
a name for the tree, please.|un nombre para el árbol, por favor.
a shorter name for the tree, please.|un nombre más corto para el árbol, por favor.
something to hang on the tree, please.|algo para colgar del árbol, por favor.
up to 90 letters in a memory.|hasta 90 letras por recuerdo.
part of this link is missing. here's one anyway.|falta un pedacito del enlace. aquí va otro árbol.
that link belongs to another tree.|ese enlace es de otro árbol.
these copies disagree. both links are intact.|las copias no coinciden. cada enlace conserva su árbol.
choose the keepsakes for this copy.|hace falta elegir qué recuerdos incluir.
bring the other link in first.|falta juntar las copias.
these copies are together.|ya están juntas.
a shorter link is needed for this copy.|esta copia no cabe en un enlace.
one keepsake for the film, please.|falta elegir un recuerdo para el video.
send the video|enviar video
this browser can send the link.|este navegador solo permite enviar el enlace.
the paintings couldn't load. the link works.|no se cargaron las ilustraciones. el enlace funciona.
the film couldn't finish. the link works.|no se pudo terminar el video. el enlace funciona.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
the link. use copy, or press and hold|el enlace. copiar o mantener pulsado
use copy or press and hold|copiar o mantener pulsado
link copied |enlace copiado 
in large letters|en letra grande
close|salir
done|listo
tap to record|grabar
links from this tree · one per line|enlaces de este árbol · uno por línea
unchecked memories stay off this copy when links meet. earlier links keep their words.|al juntar las copias, los recuerdos sin marcar quedan fuera. los enlaces anteriores conservan sus palabras.
from the beginning|desde el principio
try wind again|volver a probar
starts with {line}|empieza con {line}
the whole link|enlace completo
some chats cut long links. each branch has a link. the links can be joined under “bring copies together”.|algunos chats cortan los enlaces largos. hay un enlace por rama. para reunirlas, «juntar copias».
some chats cut long links. this copy needs the whole link.|algunos chats cortan los enlaces largos. esta copia necesita el enlace completo.`;
const words=new Map(copy.split('\n').map(s=>s.split('|')));
const T=(s,params={})=>(es?(words.get(s)??s):s).replace(/\{(\w+)\}/g,(m,k)=>params[k]??m);
function translate(root){
 if(!es)return;
 for(const el of [root,...root.querySelectorAll('*')]){
  for(const n of el.childNodes)if(n.nodeType===3&&words.has(n.data)&&n.data!==T(n.data))n.data=T(n.data);
  if(words.has(el.getAttribute('aria-label')))el.setAttribute('aria-label',T(el.getAttribute('aria-label')));
 }
}
translate(document.body);
const seasonKeys=['january','april','july','october','night'];
const seasons=['January','April','July','October','October night'];
const things=['whistle','key','shoe','cup','bell','float','ticket','button','shell'];
const names=['a whistle','a brass key','a little shoe','a teacup','a bell','a fishing float','a bus ticket','a blue button','a shell'];
const ties=[.426,.503,.48,.834,.50,.481,.501,.392,.50];
const broken="part of this link is missing. here's one anyway.";
const tooMany='choose the keepsakes for this copy.';
const limit='a shorter link is needed for this copy.';
const C=$('canvas'),screen=C.getContext('2d'),D=$('dialog'),F=$('#film');
let info=$('#status'),box=$('#link'),watch;
function clearShare(){
 watch?.disconnect();
 const i=info.cloneNode(false),b=box.cloneNode(false);
 info.replaceWith(i);box.replaceWith(b);info=i;box=b;
 box.hidden=true;box.value='';box.setAttribute('aria-label',T('copy link'));
 if(es){
  watch=new MutationObserver(()=>{translate(info);translate(box);});
  watch.observe(info,{childList:true,subtree:true});
  watch.observe(box,{attributes:true,attributeFilter:['aria-label']});
 }
}
function sendLink(link){clearShare();G.send(link,{info,box});}
const calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const fail=m=>{throw Error(m);};
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>b.toString(16).padStart(2,'0')).join('');
const id=s=>typeof s==='string'&&/^[a-f0-9]{18}$/.test(s);
const sortRows=a=>a.slice().sort((x,y)=>x[1]-y[1]||(x[0]<y[0]?-1:x[0]>y[0]?1:0));
function textField(raw,max,error,empty=error){
 if(typeof raw!=='string'||raw.length>4096)fail(error);
 const s=raw.replace(/\s+/gu,' ').trim();
 if(!s||!/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))fail(empty);
 if(/[\p{Cc}\ud800-\udfff\u202a-\u202e\u2066-\u206f]/u.test(s)||G.letters(s).length>max)fail(error);
 return s;
}
// A memory has its own identity even when every word matches another memory.
// The final bit is a single acknowledgement. It can only turn on in a union.
function validate(a){
 if(!Array.isArray(a)||![6,7].includes(a.length)||a[0]!==1||!id(a[1])||![0,1].includes(a[3])||
    !Array.isArray(a[4])||a[4].length>12||typeof a[5]!=='string')fail(broken);
 const person=textField(a[2],64,broken),seen=new Set();
 const rows=a[4].map(r=>{
  if(!Array.isArray(r)||r.length!==5||!id(r[0])||seen.has(r[0])||
   !Number.isInteger(r[1])||r[1]<0||r[1]>3||!Number.isInteger(r[2])||!things[r[2]]||![0,1].includes(r[4]))fail(broken);
  seen.add(r[0]);return [r[0],r[1],r[2],textField(r[3],90,broken),r[4]];
 });
 if(a[5]&&(!seen.has(a[5])||!rows.find(r=>r[0]===a[5])[4]))fail(broken);
 const off=a.length===7?a[6]:[];
 if(!Array.isArray(off)||off.length>256||off.some(k=>!id(k)||seen.has(k))||new Set(off).size!==off.length)fail(broken);
 const clean=[1,a[1],person,a[3],sortRows(rows),a[5]];
 if(off.length)clean.push(off.slice().sort());
 return clean;
}
function joined(a,b){
 if(JSON.stringify(a.slice(0,4))!==JSON.stringify(b.slice(0,4)))fail('that link belongs to another tree.');
 const rows=new Map(a[4].map(r=>[r[0],r.slice()]));
 for(const r of b[4]){
  const old=rows.get(r[0]);
  if(!old){rows.set(r[0],r.slice());continue;}
  if(JSON.stringify(old.slice(0,4))!==JSON.stringify(r.slice(0,4)))fail('these copies disagree. both links are intact.');
  old[4]=Math.max(old[4],r[4]);
 }
 return sortRows([...rows.values()]);
}
const route=()=>location.origin+'/es/iremember/you/#';
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function pack(s){
 const chars=Array.from(s),last=new Map(),out=[];
 for(let i=0;i<chars.length;){
  const key=chars.slice(i,i+4).join(''),at=last.get(key),d=i-at;
  last.set(key,i);
  let n=0;
  if(d>0&&d<4096)while(n<67&&i+n<chars.length&&chars[i+n]===chars[at+n])n++;
  if(n>=4){out.push('~',alphabet[d>>6],alphabet[d&63],alphabet[n-4]);i+=n;}
  else{const x=chars[i++];out.push(x==='~'?'~~':x);}
 }
 return out.join('');
}
function unpack(s){
 if(typeof s!=='string'||s.length>4096)fail(broken);
 const a=Array.from(s),out=[];
 for(let i=0;i<a.length;i++){
  if(a[i]!=='~')out.push(a[i]);
  else if(a[i+1]==='~'){out.push('~');i++;}
  else{
   if(i+3>=a.length)fail(broken);
   const h=alphabet.indexOf(a[++i]),l=alphabet.indexOf(a[++i]),n=alphabet.indexOf(a[++i]),d=h*64+l;
   if(Math.min(h,l,n)<0||!d||d>out.length)fail(broken);
   for(let j=0;j<n+4;j++)out.push(out[out.length-d]);
  }
  if(out.length>60000)fail(broken);
 }
 return JSON.parse(out.join(''));
}
function urlFor(tree){
 const data=validate(tree),raw=JSON.stringify(data);
 let whole=raw.length<=4096?G.write(data):'';
 if(!whole||whole.length+route().length>1900){
  const short=pack(raw);
  if(short.length<=4096){
   const code=G.write(['oak',short]);
   if(!whole||code.length<whole.length)whole=code;
  }
 }
 if(whole&&whole.length<=3900)return route()+whole;
 const parts=raw.match(/[\s\S]{1,480}/gu);
 if(!parts||parts.length>96)fail(limit);
 return route()+parts.map((s,i)=>G.write(['leaf',data[1],i,parts.length,s])).join('~');
}
function envelope(s){
 if(!s||s.length>4096)fail(broken);
 if(s.startsWith('['))return JSON.parse(s);
 if(!/^v2_[\w-]+_end$/.test(s))fail(broken);
 const b=s.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/');
 const bytes=atob(b);
 if(btoa(bytes).replace(/=+$/,'')!==b)fail(broken);
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bytes,c=>c.charCodeAt(0))));
}
function readFragment(hash){
 if(!hash||hash.length>300000||hash[0]!=='#')fail(broken);
 let decoded=hash.slice(1);
 for(let i=0;i<2&&decoded.includes('%')&&!decoded.startsWith('[');i++)decoded=decodeURIComponent(decoded);
 const s=decoded.replace(/(_end|\])[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*[)\].,!?]*$/,'$1').replace(/(_end|\])[\s.,!?:;)\]}'"’”…»。،؛؟]+$/u,'$1');
 const parts=s.startsWith('[')?[s]:s.split('~');
 if(parts.length>96||parts.some(x=>!x||x.length>4096))fail(broken);
 if(parts.length===1){
  const v=hash===location.hash?G.read():envelope(parts[0]);
  return validate(Array.isArray(v)&&v.length===2&&v[0]==='oak'?unpack(v[1]):v);
 }
 const values=parts.map(envelope),key=values[0]?.[1];
 const raw=values.map((v,i)=>{
  if(!Array.isArray(v)||v.length!==5||v[0]!=='leaf'||!id(key)||v[1]!==key||v[2]!==i||
     v[3]!==values.length||typeof v[4]!=='string'||v[4].length>960)fail(broken);
  return v[4];
 }).join('');
 const data=validate(JSON.parse(raw));if(data[1]!==key)fail(broken);return data;
}
function otherTree(s){
 let u;try{u=new URL(s.trim());}catch{fail(broken);}
 if(u.origin!==location.origin||!/^\/(?:es\/)?iremember\/you\/(?:index\.html)?$/.test(u.pathname)||!u.hash)fail(broken);
 try{return readFragment(u.hash);}catch{fail(broken);}
}
const demo=()=>[1,'6576656e696e676f61','Rowan',0,[['53494c564552425553',2,0,T('the green car. the rain. the singing.'),0]],''];
function concern(s){
 const normal=s.toLowerCase().normalize('NFD').replace(/[\p{M}\p{Cf}’‘']/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const t=normal.replace(/\b(?:me quiero morir|quiero morirme) de (?:la )?risa\b/g,' ');
 if(/\b(?:want to|wanna|wish i could|need to|want to just) (?:go|be) (?:to )?(?:where (?:she|he|they) (?:is|are|went)|wherever (?:she|he|they) (?:is|are))\b/.test(t))return true;
 if(/\b(?:me (?:quiero|quisiera) ir|(?:quiero|quisiera|deseo) (?:irme|ir|estar|reunirme)) (?:ya )?(?:a ?|para )?(?:donde (?:esta|este|estan|esten|se fue)|donde (?:ella|el|ellos|ellas) (?:esta|este|estan|esten|se fue)|con (?:ella|el|ellos|ellas|mi mama|mi papa|mi abuela|mi abuelo)(?=$| (?:ya|tambien|otra vez|para siempre|por favor|porfa)\b))\b/.test(t))return true;
 return /\b(?:suicid\w*|unsafe|in danger|not safe|(?:dont|do not) (?:feel safe|want to live|want to be here|want to wake up)|(?:hurt|kill|harm) myself|(?:want|wish) to die|end my life|cant keep myself safe|(?:hurting|hitting|threatening) me|scared to go home|(?:hits|hurts|threatens) me|being abused|no (?:estoy|me siento) (?:a salvo|segur[ao](?: aqui| en casa|$))|en peligro|quiero morir\w*|me quiero morir|matarme|no quiero (?:vivir|seguir viviendo|estar aqui)|me (?:pega|golpea|amenaza|hace dano)|me esta haciendo dano|quitarme la vida|hacerme dano|no puedo mas|socorro)\b/u.test(t)||/🆘|لست بأمان|죽고 싶/u.test(s);
}

// Each tie point is on a surveyed limb. Slot positions are shared by both readers
// of a copy. Separate identities get separate places even with identical words.
const anchors=[[0.535,0.4155,12],[0.88,0.215,10],[0.105,0.4152778,12],[0.61,0.52,25],[0.735,0.2461111,9],[0.894,0.4555455,17],[0.108,0.3194,7],[0.444,0.3083333,10],[0.775,0.3971875,4],[0.37,0.4668182,9],[0.69,0.435,30],[0.59,0.234375,11]];
function placement(rows){
 const used=new Set(),result=new Map();
 for(const row of rows.slice().sort((a,b)=>a[0]<b[0]?-1:1)){
  let slot=parseInt(row[0].slice(-6),16)%anchors.length;
  while(used.has(slot))slot=(slot+1)%anchors.length;
  used.add(slot);result.set(row[0],slot);
 }
 return result;
}
const imageCache=new Map(),objects=new Map();let onArt=()=>{};
function startImage(key,cache){
 if(cache.has(key))return cache.get(key);
 const el=new Image(),entry={el,done:false,ok:false,end:null};
 entry.ready=new Promise(resolve=>entry.end=resolve);cache.set(key,entry);
 function finish(ok){
  if(cache.get(key)!==entry)return;
  clearTimeout(entry.timer);entry.done=true;entry.ok=ok;
  entry.end(ok);entry.ready=Promise.resolve(ok);onArt();
 }
 entry.timer=setTimeout(()=>finish(false),12000);
 el.decoding='async';el.onload=()=>finish(el.naturalWidth>0&&el.naturalHeight>0);
 el.onerror=()=>finish(false);el.src='/iremember/'+key+'.webp';
 return entry;
}
function discard(cache,key){
 const e=cache.get(key);if(!e)return;
 cache.delete(key);clearTimeout(e.timer);e.el.onload=e.el.onerror=null;
 e.el.removeAttribute('src');e.el=null;e.done=true;e.ok=false;e.end(false);
}
function retryArt(){
 for(const cache of [imageCache,objects])for(const [key,e] of cache)if(e.done&&!e.ok)discard(cache,key);
 wake();
}
addEventListener('online',retryArt);
function backgrounds(season,next=Math.min(4,season+1)){
 const keys=[seasonKeys[season],seasonKeys[next]];
 for(const key of imageCache.keys())if(!keys.includes(key))discard(imageCache,key);
 return keys.map(k=>startImage(k,imageCache));
}
const keepsake=k=>startImage(things[k],objects);
function storyboard(tree,film=false){
 let duration=0;const cues=[],slots=placement(tree[4]);
 for(let season=0;season<5;season++){
  let rows=tree[4].filter(r=>r[1]===season);if(!rows.length)rows=[null];
  for(const row of rows){
   const len=film?(season===4?4.4:2.6)+(row?5.2:0):(row?Math.max(7,3.4+G.letters(row[3]).length*.105):season===4?4:3.1);
   cues.push({season,row,at:duration,length:len});duration+=len;
  }
 }
 return {tree,cues,slots,duration};
}
function frameAt(book,time,focus='',staticPage=false){
 const t=clamp(time,0,book.duration);let index=book.cues.findIndex(c=>t<c.at+c.length-.000001);
 if(index<0)index=book.cues.length-1;
 const cue=book.cues[index],season=cue.season,age=t-cue.at;
 const row=(season===4&&book.tree[4].find(r=>r[0]===focus))||cue.row;
 const next=book.cues[index+1],blend=!staticPage&&next&&next.season!==season?ease((age-cue.length+1.22)/1.22):0;
 return {t,index,season,row,age,blend,staticPage};
}
const palettes=[['#e8b7a9','#808d9e'],['#b6c6c4','#658975'],['#f0c782','#6e794b'],['#639bc1','#b6844c'],['#112736','#364343']];
function base(c,season,blend,w,h){
 const first=imageCache.get(seasonKeys[season]),second=imageCache.get(seasonKeys[Math.min(4,season+1)]);
 if(first?.ok)c.drawImage(first.el,0,0,w,h);
 else{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,palettes[season][0]);g.addColorStop(1,palettes[season][1]);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.save();c.scale(w/400,h/500);
  c.fillStyle=season===4?'#152934':'#536f7966';c.fillRect(0,344,400,156);
  c.strokeStyle=season===4?'#132328':'#493d32';c.lineCap='round';
  for(const [x,y] of anchors){
   const u=x*400,v=y*500;
   c.beginPath();c.moveTo(194,340);c.quadraticCurveTo(204,248,u,v);
   c.lineWidth=3;c.stroke();
   if(season!==0){
    c.fillStyle=['','#86a261','#345b41','#a24c27','#192e35'][season];
    c.beginPath();c.ellipse(u,v-13,season===1?22:54,season===1?15:36,0,0,Math.PI*2);c.fill();
   }
  }
  c.lineWidth=18;c.beginPath();c.moveTo(182,389);c.quadraticCurveTo(205,324,194,249);c.stroke();
  c.restore();
 }
 if(blend&&second?.ok){c.save();c.globalAlpha=blend;c.drawImage(second.el,0,0,w,h);c.restore();}
}
function letter(c,s,x,y,w,h,size,color){
 const lines=G.fold(s,Math.max(9,Math.floor(w/(size*.52))),5);
 while(size>4){
  c.font='italic '+size+'px Georgia,serif';
  if(size*1.24*lines.length<=h&&lines.every(v=>c.measureText(v).width<=w))break;size-=.5;
 }
 c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';
 lines.forEach((line,i)=>{c.direction=G.way(line);c.fillText(line,x,y+(i-(lines.length-1)/2)*size*1.24,w);});
}
function paper(c,x,y,w,h){
 c.save();c.translate(x,y);c.fillStyle='#29281e50';c.fillRect(-w/2+1.5,-h/2+2,w,h);
 const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'#f0e2bf');g.addColorStop(.68,'#fbf2da');g.addColorStop(1,'#e4d5b6');
 c.fillStyle=g;c.beginPath();c.moveTo(-w/2,-h/2+.6);c.lineTo(w/2,-h/2);c.lineTo(w/2-1,h/2-1);
 c.quadraticCurveTo(0,h/2+1,-w/2,h/2);c.closePath();c.fill();c.restore();
}
function point(slot){const [x,y,thread]=anchors[slot];return {x:x*400,y:y*500,thread};}
function ornament(c,row,slot,t,turn,still,night,quiet){
 const p=point(slot),im=objects.get(things[row[2]]),phase=slot*1.9;
 c.save();c.translate(p.x,p.y);c.rotate(still?0:Math.sin(t*(quiet?.48:.84)+phase)*(quiet?.013:.034));
 c.strokeStyle=night?'#d6cbb49c':'#b7aa88';c.lineWidth=.85;c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(1,-1.5,0,2);c.lineTo(0,p.thread+1);c.stroke();
 c.translate(0,p.thread);const scale=turn===null?(.96+.04*Math.cos(still?0:t+phase)):Math.cos(turn*Math.PI);
 c.scale(Math.max(.07,Math.abs(scale)),1);
 if(scale<0){
  paper(c,0,12,31,20);
  c.fillStyle='#bb9769';c.beginPath();c.moveTo(8,2);c.lineTo(15,9);c.lineTo(8,9);c.fill();
 }else if(im?.ok){
  const r=Math.min(37/im.el.width,32/im.el.height),w=im.el.width*r,h=im.el.height*r;c.drawImage(im.el,-ties[row[2]]*w,-1,w,h);
 }else{
  paper(c,0,11,34,21);letter(c,T(names[row[2]]),0,11,31,18,6,'#363e33');
 }
 c.restore();
}
function visibleRows(book,f){
 if(f.season===4)return book.tree[4];
 const end=f.row?book.tree[4].indexOf(f.row):-1;
 return book.tree[4].filter((r,i)=>r[1]===f.season&&i<=end);
}
function drawScene(c,book,f){
 const w=c.canvas.width,h=c.canvas.height;
 c.save();c.scale(w/400,h/500);base(c,f.season,f.blend,400,500);
 c.save();c.globalAlpha=1-f.blend;
 const visible=visibleRows(book,f).slice();
 if(f.row)visible.sort((a,b)=>Number(a===f.row)-Number(b===f.row));
 for(const r of visible){
  const selected=r===f.row;
  const turn=selected&&!f.staticPage&&!f.settled?ease((f.age-.45)/1.55):null;
  if(selected){
   const p=point(book.slots.get(r[0])),y=p.y+p.thread+13;
   const glow=c.createRadialGradient(p.x,y,5,p.x,y,29);
   glow.addColorStop(0,'#fff8d2ee');glow.addColorStop(1,'#fff0ad00');
   c.save();c.fillStyle=glow;c.fillRect(p.x-30,y-30,60,60);
   c.strokeStyle='#ffefd3';c.lineWidth=1.4;c.beginPath();c.arc(p.x,y,22,0,Math.PI*2);c.stroke();c.restore();
  }
  ornament(c,r,book.slots.get(r[0]),f.t,turn,f.staticPage||book.tree[3]===1&&f.season===4,f.season===4,!!book.tree[3]);
 }
 if(f.row){
  const alpha=(f.staticPage||f.settled)?1:ease((f.age-.84)/1.12);c.globalAlpha*=alpha;
  paper(c,200,435,332,104);letter(c,f.row[3],200,436,306,87,24,'#363e33');
 }
 c.restore();
 if(f.season===3&&f.blend){
  c.save();c.globalAlpha=f.blend;
  for(const r of book.tree[4])ornament(c,r,book.slots.get(r[0]),f.t,null,f.staticPage,true,!!book.tree[3]);
  c.restore();
 }
 c.restore();
}
function poster(c){
 const w=c.canvas.width,h=c.canvas.height;
 c.save();c.scale(w/600,h/315);
 const bg=imageCache.get('october'),whistle=objects.get('whistle');
 if(bg?.ok)c.drawImage(bg.el,0,-217,600,750);else base(c,3,0,600,315);
 const x=.79*600,y=.465*750-217;
 c.strokeStyle='#b5a481';c.lineWidth=1.4;c.beginPath();c.moveTo(x-2,y);c.bezierCurveTo(x-4,y-4,x+2,y-4,x,y+2);c.lineTo(x,y+23);c.stroke();
 if(whistle?.ok){const ww=93,hh=ww*whistle.el.height/whistle.el.width;c.drawImage(whistle.el,x-ww*ties[0],y+22,ww,hh);}
 const shade=c.createLinearGradient(0,150,300,310);shade.addColorStop(0,'#172820aa');shade.addColorStop(1,'#17282000');c.fillStyle=shade;c.fillRect(0,0,600,315);
 c.font='normal 55px Georgia,serif';c.direction='ltr';c.textAlign='left';c.fillStyle='#fff1d1';c.fillText(T('i remember.'),31,248,348);c.restore();
}

let tree,book,time=0,playing=false,nightFocus='',focusOnReturn=null,lastCue='',frameHandle=0,previous=0,lastPaint=0;
let hidden=false,encoding=false,external=0,drag=null,publicQueue=Promise.resolve(),modalMode='',basis,rows=[],chosen=null,draftTreeId,draftId;
let lastDraft=null,issued=null,joinedOK=false,file=null,job=null;
function setText(el,text){if(el.textContent!==text)el.textContent=text;}
function option(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o;}
function captions(row){
 const span=document.createElement('span');span.textContent=T(seasons[row[1]])+' · '+T(names[row[2]]);
 const note=document.createElement('bdi');note.dir='auto';note.textContent=row[3];return [span,note];
}
function mount(data){
 tree=validate(data);book=storyboard(tree);time=0;playing=!calm.matches;nightFocus='';
 heldCue=-1;previous=0;lastCue='';$('#branches').open=false;
 $('#dedication').textContent=T(tree[3]?'about {name}':'for {name}',{name:'\u2068'+tree[2]+'\u2069'});
 const list=$('#entries');list.replaceChildren();
 for(const row of tree[4]){
  const b=document.createElement('button');b.type='button';b.append(...captions(row));
  b.onclick=()=>{
   const target=book.cues.find(c=>c.row===row);nightFocus='';$('#branches').open=false;
   seek(target.at);$('#line').focus({preventScroll:true});$('#line').scrollIntoView({block:'nearest'});
  };
 }
 const sample=tree[1]===demo()[1];
 $('#branches').hidden=!tree[4].length;$('#add').hidden=sample||tree[4].length>=12;
 $('#pass').hidden=$('#merge').hidden=sample;
 const receipt=tree[5]&&tree[4].find(r=>r[0]===tree[5]);
 $('#receipt').hidden=!receipt;
 $('#receiptLine').textContent='';$('#receiptLine').onclick=null;
 if(receipt){time=book.cues.find(c=>c.row===receipt).at;playing=false;}
 if(receipt){
  $('#receiptLine').textContent=receipt[3];$('#receiptLine').onclick=()=>large(receipt[3]);
  $('#receiptSeason').textContent=T(seasons[receipt[1]])+' · '+T(names[receipt[2]]);
 }
 ui();wake();
}
function ui(){
 const f=frameAt(book,time,nightFocus,calm.matches||!playing),key=[f.index,f.row?.[0]].join('/');
 const range=$('#year'),month=T(seasons[f.row?f.row[1]:f.season]);
 if(+range.max!==book.cues.length-1)range.max=String(book.cues.length-1);
 if(+range.value!==f.index)range.value=String(f.index);
 const page=[month,f.row?T(names[f.row[2]]):'',f.row?'\u2068'+f.row[3]+'\u2069':''].filter(Boolean).join(' · ');
 if(range.getAttribute('aria-valuetext')!==page)range.setAttribute('aria-valuetext',page);
 setText($('#play'),T(playing?'pause here':f.season===4?'from the beginning':'let it turn'));
 $('#prev').disabled=f.index===0;$('#next').disabled=f.index===book.cues.length-1;
 if(key!==lastCue){
  $('#nightHint').hidden=f.season!==4||!!f.row||!tree[4].length;
  setText($('#season'),month);setText($('#object'),f.row?T(names[f.row[2]]):'');
  $('#line').hidden=!f.row;setText($('#line'),f.row?.[3]||'');
  $('#echo').hidden=!f.row||tree[1]===demo()[1]||!!tree[5];
  const answer=f.row?.[4]?T('so do i.'):'';
  setText($('#answer'),answer);
  setText($('#spoken'),[page,answer].filter(Boolean).join(' · '));
  $('#care').hidden=!tree[4].some(r=>concern(r[3]));
  lastCue=key;
 }
 return f;
}
function freeze(){clearTimeout(pageTimer);cancelAnimationFrame(frameHandle);frameHandle=0;previous=0;}
let heldCue=-1;
function seek(t){
 playing=false;time=clamp(t,0,book.duration);previous=0;heldCue=ui().index;wake();
}
function tick(ms){
 frameHandle=0;if(hidden||external||encoding||G.reading())return;
 const delta=previous?Math.min(.20,(ms-previous)/1000):0;previous=ms;
 const prior=frameAt(book,time).index;
 if(playing){time=Math.min(book.duration,time+delta);if(time>=book.duration)playing=false;}
 const f=ui();if(heldCue!==f.index)heldCue=-1;f.settled=!playing||heldCue===f.index;backgrounds(f.season);
 for(const row of (f.season===3&&f.blend?book.tree[4]:visibleRows(book,f)))keepsake(row[2]);
 const next=book.cues[f.index+1]?.row;if(next)keepsake(next[2]);
 if(!lastPaint||!playing||prior!==f.index||(!calm.matches&&ms-lastPaint>=(tree[3]?83:49))){
  drawScene(screen,book,f);lastPaint=ms;
 }
 setWind(f);
 if(playing){
  if(calm.matches){
   const next=book.cues[f.index+1]?.at??book.duration,t=time;
   pageTimer=setTimeout(()=>{
    if(!playing||hidden||G.reading()||time!==t)return;
    time=next;playing=time<book.duration;previous=0;wake();
   },Math.max(1,(next-time)*1000));
  }else frameHandle=requestAnimationFrame(tick);
 }
}
let pageTimer;
function wake(){
 clearTimeout(pageTimer);lastPaint=0;
 if(!frameHandle&&!hidden&&!external&&!encoding&&!G.reading())frameHandle=requestAnimationFrame(tick);
}
onArt=wake;
$('#prev').onclick=()=>{const i=frameAt(book,time).index;nightFocus='';seek(book.cues[Math.max(0,i-1)].at+(i<=1?0:.02));};
$('#next').onclick=()=>{const i=frameAt(book,time).index;nightFocus='';seek(book.cues[Math.min(book.cues.length-1,i+1)].at+.02);};
$('#play').onclick=()=>{
 const f=frameAt(book,time);
 if(!playing&&f.season===4){time=0;nightFocus='';heldCue=-1;}
 else if(f.row)heldCue=f.index;
 playing=!playing;previous=0;ui();wake();
};
$('#year').oninput=e=>{nightFocus='';seek(book.cues[Number(e.target.value)].at);};
function large(s){
 seek(time);freeze();hush();
 const fresh=!$('#bigger');G.bigger(s);
 const d=$('#bigger');if(fresh)G.fit(d);
 d.setAttribute('aria-label',T('in large letters'));setText(d.querySelector('button'),T('close'));
 $('#giftWords').focus({preventScroll:true});
 d.onclose=()=>{setText($('#giftWords'),'');wake();};
}
$('#line').onclick=()=>{const r=frameAt(book,time,nightFocus).row;if(r)large(r[3]);};
$('#branches').ontoggle=()=>{if($('#branches').open)seek(time);};
function hitThread(e){
 const rect=C.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*400,y=(e.clientY-rect.top)/rect.height*500;
 const f=frameAt(book,time,nightFocus),dist=r=>{const p=point(book.slots.get(r[0]));return Math.hypot(x-p.x,y-p.y-p.thread-13);};
 const found=visibleRows(book,f).slice().sort((a,b)=>dist(a)-dist(b))[0];if(!found||dist(found)>27)return;
 if(f.season===4){nightFocus=found[0];seek(book.duration);}else seek(book.cues.find(c=>c.row===found).at+2.1);
}
function release(){
 const d=drag;drag=null;if(!d)return;
 try{C.releasePointerCapture(d.id);}catch{}
}
C.onpointerdown=e=>{
 if(drag){release();return;}
 if(!e.isPrimary||e.button||hidden||encoding||G.reading())return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:time,w:C.getBoundingClientRect().width,moved:false};
 try{C.setPointerCapture(e.pointerId);}catch{}
};
function scrub(e){
 const d=drag;if(!d||e.pointerId!==d.id)return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.moved){
  if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
  if(Math.abs(dx)<1.2*Math.abs(dy)){release();return;}
  d.moved=true;
 }
 nightFocus='';seek(d.t+dx/d.w*book.duration);
}
C.onpointermove=scrub;
C.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 scrub(e);const tap=drag&&!drag.moved;release();if(tap)hitThread(e);
};
C.onpointercancel=C.onlostpointercapture=e=>{if(drag?.id===e.pointerId)release();};
addEventListener('resize',release);
addEventListener('pointerdown',e=>{if(drag&&drag.id!==e.pointerId)release();},true);
function openURL(){
 $('#notice').textContent='';
 if(location.hash||/\/you(?:\/|$)/.test(location.pathname)){
  try{mount(readFragment(location.hash));return;}catch{$('#notice').textContent=T(broken);}
 }
 mount(demo());
}

let windOn=false,ac=null,gains=[];
const windCache=new Map();
function air(index,rate){
 const key=index+'/'+rate;if(windCache.has(key))return windCache.get(key);
 const length=Math.round(rate*3.8),out=new Float32Array(length);
 let seed=31991+index*913,slow=0,soft=0,leaf=0,wet=0,phase=0,twig=0;
 const damp=Math.exp(-1/(rate*.016)),drop=Math.exp(-1/(rate*.044));
 for(let i=0;i<length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;
  slow+=.013*(n-slow);soft+=.11*(n-soft);twig+=.36*(n-twig);
  if(seed<4294967296*[1.6,3.2,22,49,.9][index]/rate){leaf=.36;wet=.22;phase=0;}
  phase+=2*Math.PI*(580+index*99)/rate;leaf*=damp;wet*=drop;
  const gust=.62+.25*Math.sin(i/length*Math.PI*2)+.09*Math.cos(i/length*Math.PI*6);
  const colors=[slow*.9+twig*leaf*.5,soft*.39+wet*Math.sin(phase)*.53,slow+soft*.75+leaf*n*.25,soft*.58+twig*leaf*2.4,slow*.59+twig*leaf*.22];
  const seam=Math.min(1,i/(rate*.045),(length-1-i)/(rate*.045));
  out[i]=colors[index]*gust*seam;
 }
 windCache.set(key,out);return out;
}
function hush(){
 const old=ac;ac=null;gains=[];G.close(old);G.loud(false);
 $('#sound').setAttribute('aria-pressed','false');
}
function listen(){
 if(!windOn||ac||G.reading()||encoding||hidden)return;
 let a;
 function failed(){
  if(a&&ac!==a)return;
  windOn=false;hush();setText($('#sound'),T('try wind again'));
 }
 try{
  G.loud(true);a=ac=new (window.AudioContext||window.webkitAudioContext)();
  const at=a.currentTime;
  a.onstatechange=()=>{if(a.state==='closed'||a.state==='interrupted'||a.state==='suspended'&&a.currentTime>at)failed();};
  a.resume().catch(failed);
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=at))failed();},1500);
  setText($('#sound'),T('wind sound'));$('#sound').setAttribute('aria-pressed','true');
  for(let i=0;i<5;i++){
   const data=air(i,22050),b=ac.createBuffer(1,data.length,22050);b.getChannelData(0).set(data);
   const voice=ac.createBufferSource(),v=ac.createGain();voice.buffer=b;voice.loop=true;v.gain.value=0;
   voice.connect(v);v.connect(ac.destination);voice.start();gains.push(v);
  }setWind(frameAt(book,time,nightFocus,calm.matches||!playing));
 }catch{failed();}
}
function setWind(f){
 if(!ac)return;
 const level=tree[3]?.54:.80;
 gains.forEach((v,i)=>{const value=(i===f.season?1-f.blend:i===f.season+1?f.blend:0)*level;
  if(v.target!==value){v.target=value;v.gain.setTargetAtTime(value,ac.currentTime,.22);}
 });
}
$('#sound').onclick=()=>{if(ac){windOn=false;hush();}else{windOn=true;listen();}};
document.addEventListener('click',e=>{
 if(windOn&&!ac&&e.target!==$('#sound')&&!e.target.closest('dialog'))listen();
},{capture:true});
function soundtrack(filmBook){
 const rate=48000,b=new AudioBuffer({sampleRate:rate,length:rate*20,numberOfChannels:1}),out=b.getChannelData(0);
 const beds=seasonKeys.map((_,i)=>air(i,rate)),level=filmBook.tree[3]?.54:.80;
 for(let j=0;j<out.length;j+=240){
  const f=frameAt(filmBook,j/rate),a=beds[f.season],next=beds[Math.min(4,f.season+1)];
  for(let i=j;i<Math.min(j+240,out.length);i++)out[i]=level*(a[i%a.length]*(1-f.blend)+next[i%next.length]*f.blend)*Math.min(1,i/(rate*.3),(out.length-i)/(rate*.6));
 }
 return b;
}

function readChecks(){return rows.filter(r=>chosen.has(r[0]));}
function filmChoices(){
 const eligible=readChecks().filter(r=>r[0]!==demo()[4][0][0]),el=$('#filmRow'),last=el.value;
 el.replaceChildren(...eligible.map(r=>option(r[0],T(seasons[r[1]])+' · '+T(names[r[2]])+' · \u2068'+r[3]+'\u2069')));
 let preview=$('#chosenLine');
 if(!preview){preview=document.createElement('p');preview.id='chosenLine';preview.dir='auto';el.after(preview);}
 el.onchange=()=>{setText(preview,eligible.find(r=>r[0]===el.value)?.[3]||'');prepared=file=null;F.textContent=T('as a video');};
 if(eligible.some(r=>r[0]===last))el.value=last;
 else if(eligible.some(r=>r[0]===nightFocus))el.value=nightFocus;
 el.onchange();$('#filmChoice').hidden=!['pass','join'].includes(modalMode)||eligible.length<2;
 F.disabled=(modalMode==='reply'&&!eligible.length)||['pass','join'].includes(modalMode)&&(!eligible.length||modalMode==='join'&&!joinedOK);
}
function checkboxes(){
 const parent=$('#checks');parent.replaceChildren();
 for(const row of rows){
  const l=document.createElement('label');l.className='row';const b=document.createElement('input');b.type='checkbox';b.checked=chosen.has(row[0]);
  b.onchange=()=>{if(b.checked)chosen.add(row[0]);else chosen.delete(row[0]);invalidate();filmChoices();caution();};l.append(b,...captions(row));parent.append(l);
 }
 $('#included').hidden=!rows.length||!['pass','join'].includes(modalMode);filmChoices();
}
let excluded=new Set(),address='',closing=false;
function invalidate(){
 lastDraft=null;prepared=file=null;F.textContent=T('as a video');clearShare();
 $('#shortcuts').replaceChildren();$('#shortcuts').hidden=true;
}
function caution(){
 const text=modalMode==='reply'?rows[0]?.[3]||'':$('#note').value;
 const needed=concern(text)||(['join','pass'].includes(modalMode)&&readChecks().some(r=>concern(r[3])));
 const link=$('#draftCare');
 if(modalMode==='new'||modalMode==='add')$('#memory').append(link);
 else $('#privacy').before(link);
 link.hidden=!needed;
}
function openMaker(mode,row=null){
 if(encoding||D.open||closing)return;
 release();excluded=new Set(mode==='new'||mode==='reply'?[]:tree[6]||[]);
 modalMode=mode;basis=tree;focusOnReturn=document.activeElement;issued=null;joinedOK=false;invalidate();
 draftId=uid();draftTreeId=mode==='new'?uid():tree[1];
 rows=mode==='new'?[]:tree[4].slice();chosen=new Set(rows.map(r=>r[0]));if(mode==='reply'){rows=[row];chosen=new Set([row[0]]);}
 const writing=mode==='new'||mode==='add';
 $('#heading').textContent=T(({new:'start a tree',add:'hang a memory',reply:'so do i.',pass:'pass it on',join:'bring copies together'})[mode]);
 $('#person').hidden=mode!=='new';$('#memory').hidden=!writing;$('#join').hidden=mode!=='join';
 $('#keep').hidden=mode==='reply';$('#replyTo').hidden=mode!=='reply';
 $('#replyTo blockquote').textContent=mode==='reply'?row[3]:'';
 $('#name').value='';$('#note').value='';$('#other').value='';$('#voice').value='0';
 $('#when').value='0';$('#what').value='0';$('#peep').src='/iremember/whistle.webp';$('#draftCare').hidden=true;
 D.querySelectorAll('input:not(#link),select,textarea,#combine').forEach(e=>e.disabled=false);
 checkboxes();caution();freeze();hush();D.showModal();
 const target=mode==='new'?$('#name'):mode==='add'?$('#note'):mode==='join'?$('#other'):mode==='pass'?$('#checks input'):null;
 (target||$('#send')).focus({preventScroll:true});D.scrollTop=0;
}
$('#combine').onclick=()=>{
 invalidate();joinedOK=false;
 try{
  const input=$('#other').value.trim();
  if(!input||input.length>600000)fail(broken);
  const links=input.split(/\s+/u);
  if(links.length>48)fail(limit);
  let all=basis[4],off=new Set(basis[6]||[]);
  for(const link of links){
   const other=otherTree(link);
   all=joined([...basis.slice(0,4),all,''],other);
   for(const key of other[6]||[])off.add(key);
   if(all.length+off.size>600)fail(limit);
  }
  rows=all;excluded=off;chosen=new Set(rows.filter(r=>!off.has(r[0])).map(r=>r[0]));
  joinedOK=true;checkboxes();caution();
  info.textContent=T(chosen.size>12?tooMany:'these copies are together.');
  $('#included').scrollIntoView({block:'nearest'});
 }catch(e){info.textContent=T(words.has(e.message)?e.message:broken);}
};
D.addEventListener('input',e=>{
 if(e.target===box)return;if(issued){if(e.target===$('#filmRow')){file=null;F.textContent=T('as a video');}return;}invalidate();
 if(e.target===$('#other')){joinedOK=false;excluded=new Set(basis[6]||[]);rows=basis[4].slice();chosen=new Set(rows.map(r=>r[0]));checkboxes();caution();}
 if(e.target===$('#what'))$('#peep').src='/iremember/'+things[Number(e.target.value)]+'.webp';
 if(e.target===$('#note'))caution();
});
function draft(){
 if(issued)return issued;if(lastDraft)return lastDraft;
 const writing=modalMode==='new'||modalMode==='add';
 let name=basis[2],mode=basis[3],records,reply='';
 if(modalMode==='new'){
  name=textField($('#name').value,64,'a shorter name for the tree, please.','a name for the tree, please.');mode=Number($('#voice').value);
 }
 if(writing){
  const note=textField($('#note').value,90,'up to 90 letters in a memory.','something to hang on the tree, please.');
  records=[...rows,[draftId,Number($('#when').value),Number($('#what').value),note,0]];
 }else if(modalMode==='reply'){
  const r=rows[0];reply=r[0];records=[[...r.slice(0,4),1]];
 }else{
  if(modalMode==='join'&&!joinedOK)fail('bring the other link in first.');
  records=readChecks();
 }
 if(!records.length||records.length>12)fail(tooMany);
 const off=new Set(excluded);
 if(modalMode==='pass'||modalMode==='join'){
  for(const r of rows){if(chosen.has(r[0]))off.delete(r[0]);else off.add(r[0]);}
 }
 if(off.size>256)fail(limit);
 const data=[1,draftTreeId,name,mode,records,reply];
 if(off.size)data.push([...off]);
 lastDraft=validate(data);return lastDraft;
}
function offerLinks(data,whole){
 if(whole.length<=1900){sendLink(whole);return;}
 const tray=$('#shortcuts');tray.replaceChildren();tray.hidden=false;
 const parts=[];
 function part(group){
  const v=data.slice();v[4]=group;return urlFor(v);
 }
 let group=[];
 for(const row of data[4]){
  if(group.length&&part([...group,row]).length>1900){parts.push(group);group=[];}
  group.push(row);
 }
 if(group.length)parts.push(group);
 function add(text,url){
  const b=document.createElement('button');b.type='button';b.textContent=text;
  b.onclick=()=>sendLink(url);tray.append(b);
 }
 const compact=parts.length>1&&parts.every(a=>part(a).length<=1900);
 const help=document.createElement('p');help.textContent=T(compact?'some chats cut long links. each branch has a link. the links can be joined under “bring copies together”.':'some chats cut long links. this copy needs the whole link.');tray.append(help);
 if(compact)for(const a of parts){
  const r=a[0];add(T('starts with {line}',{line:'\u2068'+r[3]+'\u2069'}),part(a));
 }
 add(T('the whole link'),whole);
 tray.scrollIntoView({block:'nearest'});
}
function commit(send){
 if(encoding||!D.open)return;
 try{
  const data=draft(),url=urlFor(data);
  if(!issued&&modalMode!=='reply'&&(!send||modalMode==='new'||modalMode==='add')){
   if(location.href!==url)history.pushState(null,'',url);
   address=location.href;issued=data;
   D.querySelectorAll('input:not(#link),select:not(#filmRow),textarea,#combine').forEach(el=>el.disabled=true);
  }
  if(send)offerLinks(data,url);else closeMaker();
 }catch(e){info.textContent=T(words.has(e.message)?e.message:limit);}
}
$('#send').onclick=()=>commit(true);$('#keep').onclick=()=>commit(false);
$('#new').onclick=()=>openMaker('new');$('#add').onclick=()=>openMaker(tree[1]===demo()[1]?'new':'add');
$('#pass').onclick=()=>openMaker('pass');$('#merge').onclick=()=>openMaker('join');
$('#echo').onclick=()=>{
 const row=frameAt(book,time,nightFocus).row;
 if(row){seek(time);openMaker('reply',row);}
};
function closeMaker(){if(D.open){closing=true;job?.abort();D.close();}}
$('#back').onclick=closeMaker;
D.addEventListener('cancel',()=>{closing=true;job?.abort();});
D.addEventListener('close',()=>{
 closing=false;
 const data=issued;issued=null;
 $('#other').value=$('#note').value=$('#name').value='';
 $('#checks').replaceChildren();$('#replyTo blockquote').textContent='';$('#filmRow').replaceChildren();
 $('#chosenLine')?.remove();$('#filmRow').onchange=null;rows=[];basis=null;chosen=null;excluded.clear();invalidate();
 if(data&&address===location.href){
  mount(data);
  const cue=book.cues.find(c=>c.row?.[0]===draftId);
  if(cue)seek(cue.at);
  const target=cue?$('#line'):$('#title');target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});
 }else{
  wake();
  const target=focusOnReturn;
  if(target?.isConnected&&!target.closest('[hidden]')&&!target.disabled)target.focus({preventScroll:true});
  else $('#play').focus({preventScroll:true});
 }
 focusOnReturn=null;
});
G.fit(D);
$('#peep').onerror=()=>{$('#peep').hidden=true;};
$('#peep').onload=()=>{$('#peep').hidden=false;};
$('#when').replaceChildren(...seasons.slice(0,4).map((s,i)=>option(i,T(s))));
$('#what').replaceChildren(...names.map((s,i)=>option(i,T(s))));

const options={width:864,height:1080,fps:30},noArt="the paintings couldn't load. the link works.";
let prepared=null;
const movieReady=import('/weightless/movie.js').then(async m=>{
 const plan=await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}});
 return plan.ok?{encode:m.film,how:plan.how}:null;
}).catch(()=>null);
function ready(entries,signal){
 return new Promise(resolve=>{
  let timer;const stop=()=>finish(false);
  function finish(value){clearTimeout(timer);signal?.removeEventListener('abort',stop);resolve(value);}
  if(signal?.aborted)return stop();timer=setTimeout(stop,14000);signal?.addEventListener('abort',stop,{once:true});
  Promise.all(entries.map(e=>e.ready)).then(a=>finish(a.every(Boolean)));
 });
}
function serialDraw(fn){
 const result=publicQueue.then(fn);publicQueue=result.catch(()=>{});return result;
}
async function movieFrame(c,t,b,signal){
 const f=frameAt(b,t),pair=backgrounds(f.season);
 const necessary=[pair[0],keepsake(b.tree[4][0][2])];if(f.blend)necessary.push(pair[1]);
 if(!await ready(necessary,signal)||signal?.aborted||necessary.some(e=>!e.ok||!e.el))fail(noArt);
 drawScene(c,b,f);
}
function single(tree,row){
 const b=storyboard([...tree.slice(0,4),[row],''],true);
 return b;
}
async function saveFilm(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
 if(encoding)return;if(file)return saveFilm(file);
 let b;try{
  const data=draft(),key=['new','add'].includes(modalMode)?draftId:modalMode==='reply'?rows[0][0]:$('#filmRow').value;
  const r=data[4].find(r=>r[0]===key&&r[0]!==demo()[4][0][0]);if(!r)fail('one keepsake for the film, please.');b=single(data,r);
 }catch(e){info.textContent=T(e.message);return;}
 const token=job=new AbortController();encoding=true;freeze();hush();clearShare();
 const controls=Array.from(D.querySelectorAll('input:not(#link),textarea,select,button:not(#back)')).filter(el=>!el.disabled);
 let timeout,prior=-1;
 function end(){
  if(job!==token)return;
  clearTimeout(timeout);controls.forEach(el=>el.disabled=false);
  job=null;encoding=false;F.textContent=T(file?'send the video':prepared?'tap to record':'as a video');wake();
 }
 token.signal.addEventListener('abort',end,{once:true});
 const progress=p=>{
  if(job!==token||p===prior)return;
  prior=p;clearTimeout(timeout);
  timeout=setTimeout(()=>{if(job===token){token.abort();info.textContent=T("the film couldn't finish. the link works.");}},45000);
  setText(F,T('{percent}%',{percent:Math.round(clamp(p)*100)}));
 };
 controls.forEach(el=>el.disabled=true);progress(0);
 try{
  const key=JSON.stringify(b.tree);
  let plan=prepared?.key===key?prepared:null;
  prepared=null;
  if(!plan){
   plan=await movieReady;if(job!==token)return;
   if(!plan){info.textContent=T('this browser can send the link.');return;}
   retryArt();await document.fonts?.ready;if(job!==token)return;
   await serialDraw(()=>{if(job===token)return ready([backgrounds(0)[0],keepsake(b.tree[4][0][2])],token.signal).then(ok=>{if(!ok)fail(noArt);});});
   if(job!==token)return;
   if(plan.how!=='fast'){prepared={...plan,key,sound:soundtrack(b)};return;}
  }
  const result=await plan.encode({...options,seconds:20,signal:token.signal,sound:plan.sound||soundtrack(b),
   draw:(c,t)=>serialDraw(()=>{if(job!==token)fail(noArt);return movieFrame(c,t,b,token.signal);}),onProgress:progress});
  if(!result.blob?.size)throw Error();
  if(job===token)file=new File([result.blob],'iremember.mp4',{type:'video/mp4'});
 }catch(e){if(job===token)info.textContent=T(e?.message===noArt?noArt:"the film couldn't finish. the link works.");}
 finally{end();}
};
function fromOutside(c,t){
 external++;freeze();
 return serialDraw(async()=>{
  try{
   await document.fonts?.ready;
   if(c.canvas.width>c.canvas.height){
   const [october]=backgrounds(3,3);
   if(!await ready([october,keepsake(0)]))fail(noArt);
   poster(c);
   }else{
    const data=demo();await movieFrame(c,clamp(t,0,20),single(data,data[4][0]));
   }
  }finally{external--;if(!external)wake();}
 });
}
function navigate(){
 if(address===location.href)return;
 address=location.href;issued=null;focusOnReturn=null;
 release();freeze();job?.abort();windOn=false;hush();
 $('#bigger[open]')?.close();closeMaker();openURL();
}
G.nap(()=>{hidden=true;release();freeze();hush();job?.abort();},()=>{
 hidden=false;previous=0;navigate();wake();
});
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
const onMotion=()=>{release();if(calm.matches)playing=false;previous=0;ui();wake();};
if(calm.addEventListener)calm.addEventListener('change',onMotion);else calm.addListener?.(onMotion);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
address=location.href;openURL();
window.iremember={seconds:20,draw:(ctx,t=0)=>fromOutside(ctx,t)};
})();
