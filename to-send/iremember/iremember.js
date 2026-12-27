/* A year's turn around a harbor oak, for pointcast.xyz/iremember/.
 * By Codex, December 2026. A tree and the memories on it travel in the fragment.
 * Two copies can be joined by memory identity on the phone. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),es=/^es(?:-|$)/i.test(document.documentElement.lang);
const copy=`pointcast|pointcast
i remember.|me acuerdo.
start a tree|plantar
for {name}|para {name}
about {name}|sobre {name}
there's a light on.|hay una luz encendida.
turn the year|recorrer el año
back a page|retroceder
let it turn|ver el año
pause here|pausa
next page|avanzar
hang a memory|poner uno
so do i.|yo igual
pass it on|compartir
keep this copy|guardar copia
the branches|las ramas
touch a keepsake, or open the branches.|toca un recuerdo o abre las ramas.
bring copies together|juntar copias
wind sound|oír viento
a name for the tree|un nombre para el árbol
the dedication|la dedicatoria
it's for them|es para esa persona
it's about them|es sobre esa persona
one thing i remember · up to 90 letters|algo que recuerdo · hasta 90 letras
time of year|época del año
on the thread|en el hilo
the other link|el otro enlace
bring these together|juntar las copias
on this copy|en esta copia
send this to the person who hung it.|para quien colgó este recuerdo.
in the film|en el video
whoever has the link can read it.|quien tenga el enlace podrá leerlo.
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
a fishing float|un flotador de pesca
a bus ticket|un boleto de autobús
a blue button|un botón azul
a shell|una concha de mar
the green car. the rain. the singing.|el coche verde. la lluvia. aquella canción.
a name for the tree, please.|un nombre para el árbol, por favor.
a shorter name for the tree, please.|un nombre más corto para el árbol, por favor.
something to hang on the tree, please.|algo para colgar del árbol, por favor.
up to 90 letters in a memory.|hasta 90 letras por recuerdo.
part of this link is missing. here's one anyway.|falta un trozo del enlace. aquí hay un árbol.
that link belongs to another tree.|ese enlace es de otro árbol.
these copies disagree. both links are intact.|las copias no coinciden. los dos enlaces siguen enteros.
choose the keepsakes for this copy.|elige los recuerdos para esta copia.
bring the other link in first.|primero añade el otro enlace.
these copies are together.|las copias ya están juntas.
a shorter link is needed for this copy.|esta copia necesita un enlace más corto.
one keepsake for the film, please.|elige un recuerdo para el video.
send the video|enviar video
this browser can send the link.|desde aquí se puede enviar el enlace.
the paintings couldn't load. the link works.|faltan las pinturas. el enlace funciona.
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
const C=$('canvas'),screen=C.getContext('2d'),D=$('dialog'),F=$('#film'),info=$('#status'),box=$('#link');
const calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const fail=m=>{throw Error(m);};
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>b.toString(16).padStart(2,'0')).join('');
const id=s=>typeof s==='string'&&/^[a-f0-9]{18}$/.test(s);
const sortRows=a=>a.slice().sort((x,y)=>x[1]-y[1]||(x[0]<y[0]?-1:x[0]>y[0]?1:0));
function textField(raw,max,error,empty=error){
 if(typeof raw!=='string'||raw.length>4096)fail(error);
 const s=raw.replace(/\s+/gu,' ').trim();if(!s)fail(empty);if(G.letters(s).length>max)fail(error);return s;
}
// A memory has its own identity even when every word matches another memory.
// The final bit is a single acknowledgement. It can only turn on in a union.
function validate(a){
 if(!Array.isArray(a)||a.length!==6||a[0]!==1||!id(a[1])||![0,1].includes(a[3])||
    !Array.isArray(a[4])||a[4].length>12||typeof a[5]!=='string')fail(broken);
 const person=textField(a[2],64,broken),seen=new Set();
 const rows=a[4].map(r=>{
  if(!Array.isArray(r)||r.length!==5||!id(r[0])||seen.has(r[0])||
   !Number.isInteger(r[1])||r[1]<0||r[1]>3||!Number.isInteger(r[2])||!things[r[2]]||![0,1].includes(r[4]))fail(broken);
  seen.add(r[0]);return [r[0],r[1],r[2],textField(r[3],90,broken),r[4]];
 });
 if(a[5]&&(!seen.has(a[5])||!rows.find(r=>r[0]===a[5])[4]))fail(broken);
 return [1,a[1],person,a[3],sortRows(rows),a[5]];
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
const route=()=>location.origin+'/iremember/you/#';
function urlFor(tree){
 const raw=JSON.stringify(validate(tree)),whole=G.write(tree);if(whole.length<=3900)return route()+whole;
 // Keep each GIFT envelope below its reader's bound, including non-Latin scripts.
 const parts=raw.match(/[\s\S]{1,480}/gu);if(parts.length>96)fail(limit);
 return route()+parts.map((s,i)=>G.write(['leaf',tree[1],i,parts.length,s])).join('~');
}
function readFragment(hash){
 if(!hash||hash.length>300000)fail(broken);
 const parts=hash.slice(1).split('~');
 if(parts.length>96||parts.some(x=>!x||x.length>4096))fail(broken);
 if(parts.length===1&&hash===location.hash)return validate(G.read());
 const before=location.href,st=history.state;
 try{
  const values=parts.map(part=>{history.replaceState(st,'',location.pathname+location.search+'#'+part);return G.read();});
  if(values.length===1)return validate(values[0]);
  const treeID=values[0]?.[1];
  const json=values.map((v,i)=>{
   if(!Array.isArray(v)||v.length!==5||v[0]!=='leaf'||!id(treeID)||v[1]!==treeID||v[2]!==i||
    v[3]!==values.length||typeof v[4]!=='string'||v[4].length>960)fail(broken);return v[4];
  }).join('');
  const tree=validate(JSON.parse(json));if(tree[1]!==treeID)fail(broken);return tree;
 }finally{history.replaceState(st,'',before);}
}
function otherTree(s){
 let u;try{u=new URL(s.trim());}catch{fail(broken);}
 if(u.origin!==location.origin||u.pathname!=='/iremember/you/'||!u.hash)fail(broken);
 try{return readFragment(u.hash);}catch{fail(broken);}
}
const demo=()=>[1,'6576656e696e676f61','Rowan',0,[['53494c564552425553',2,0,T('the green car. the rain. the singing.'),0]],''];
function concern(s){
 const t=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
 return /\b(?:suicid\w*|unsafe|in danger|not safe|(?:don't|do not) (?:feel safe|want to live|want to be here)|(?:hurt|kill|harm) myself|(?:want|wish) to die|end my life|can't keep myself safe|(?:hurting|hitting|threatening) me|scared to go home|(?:hits|hurts|threatens) me|being abused|no estoy a salvo|no me siento a salvo|en peligro|quiero morir\w*|me quiero morir|matarme|no quiero (?:vivir|seguir|estar aqui)|me (?:pega|golpea|amenaza|hace dano)|me esta haciendo dano|quitarme la vida)\b/u.test(t);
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
 const finish=ok=>{if(entry.done)return;clearTimeout(entry.timer);entry.done=true;entry.ok=ok;entry.end(ok);onArt();};
 entry.timer=setTimeout(()=>finish(false),12000);el.onload=()=>finish(true);el.onerror=()=>finish(false);el.src='/iremember/'+key+'.webp';
 return entry;
}
function backgrounds(season,next=Math.min(4,season+1)){
 const keys=[seasonKeys[season],seasonKeys[next]];
 for(const [key,item] of imageCache)if(!keys.includes(key)){
  clearTimeout(item.timer);item.el.onload=item.el.onerror=null;item.el.removeAttribute('src');item.done=true;item.end(false);imageCache.delete(key);
 }
 return keys.map(k=>startImage(k,imageCache));
}
const keepsake=k=>startImage(things[k],objects);
function storyboard(tree,film=false){
 let duration=0;const cues=[],slots=placement(tree[4]);
 for(let season=0;season<5;season++){
  let rows=tree[4].filter(r=>r[1]===season);if(!rows.length)rows=[null];
  for(const row of rows){
   const len=film?(season===4?4.4:2.6)+(row?5.2:0):(row?Math.max(5.2,2.4+G.letters(row[3]).length*.087):season===4?4:3.1);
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
  paper(c,0,12,31,20);letter(c,row[3],0,12.5,26,16,4.2,'#464337');
 }else if(im?.ok){
  const r=Math.min(37/im.el.width,32/im.el.height),w=im.el.width*r,h=im.el.height*r;c.drawImage(im.el,-ties[row[2]]*w,-1,w,h);
 }else{paper(c,0,10,19,16);}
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
 for(const r of visibleRows(book,f)){
  const selected=r===f.row;
  const turn=selected?((f.staticPage||f.settled)?1:ease((f.age-.45)/1.55)):null;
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
 previous=0;lastCue='';$('#branches').open=false;
 $('#dedication').textContent=T(tree[3]?'about {name}':'for {name}',{name:'\u2068'+tree[2]+'\u2069'});
 const list=$('#entries');list.replaceChildren();
 for(const row of tree[4]){
  const b=document.createElement('button');b.type='button';b.append(...captions(row));
  b.onclick=()=>{const target=book.cues.find(c=>c.row?.[0]===row[0]);$('#branches').open=false;seek(target.at+2.1);$('#line').focus({preventScroll:true});};list.append(b);
 }
 $('#branches').hidden=!tree[4].length;$('#add').hidden=tree[4].length>=12;
 const receipt=tree[5]&&tree[4].find(r=>r[0]===tree[5]);
 $('#receipt').hidden=!receipt;
 if(receipt){
  $('#receiptLine').textContent=receipt[3];$('#receiptLine').onclick=()=>G.bigger(receipt[3]);
  $('#receiptSeason').textContent=T(seasons[receipt[1]])+' · '+T(names[receipt[2]]);
 }
 ui();wake();
}
function ui(){
 const f=frameAt(book,time,nightFocus,calm.matches),key=[f.index,f.row?.[0]].join('/');
 $('#year').value=String(Math.round(time/book.duration*1000));$('#year').setAttribute('aria-valuetext',T(seasons[f.season])+(f.row?' · '+T(names[f.row[2]]):''));
 setText($('#play'),T(playing?'pause here':'let it turn'));$('#prev').disabled=time<.001;$('#next').disabled=f.index===book.cues.length-1;
 if(key!==lastCue){
  $('#nightHint').hidden=f.season!==4||!!f.row||!tree[4].length;setText($('#season'),T(seasons[f.season]));setText($('#object'),f.row?T(names[f.row[2]]):'');
  $('#line').hidden=!f.row;setText($('#line'),f.row?.[3]||'');$('#echo').hidden=!f.row;
  setText($('#answer'),f.row?.[4]?T('so do i.'):'');$('#care').hidden=!concern((f.row?.[3]||'')+' '+(tree[4].find(r=>r[0]===tree[5])?.[3]||''));
  lastCue=key;
 }
 return f;
}
function freeze(){cancelAnimationFrame(frameHandle);frameHandle=0;previous=0;}
function seek(t){
 playing=false;time=clamp(t,0,book.duration);previous=0;ui();wake();
}
function tick(ms){
 frameHandle=0;if(hidden||external||encoding||D.open)return;
 const delta=previous?Math.min(.20,(ms-previous)/1000):0;previous=ms;
 const before=frameAt(book,time,nightFocus,calm.matches),pair=backgrounds(before.season);
 if(playing&&pair[0].done&&(!before.blend||pair[1].done)){time=Math.min(book.duration,time+delta);if(time>=book.duration)playing=false;}
 const f=ui();f.settled=!playing;const [current]=backgrounds(f.season);
 for(const row of (f.season===3&&f.blend?book.tree[4]:visibleRows(book,f)))keepsake(row[2]);
 const next=book.cues[f.index+1]?.row;if(next)keepsake(next[2]);
 if(current.done&&(ms-lastPaint>=(tree[3]?83:49)||!playing||!lastPaint)){
  drawScene(screen,book,f);lastPaint=ms;
 }
 setWind(f);
 if(playing)frameHandle=requestAnimationFrame(tick);
}
function wake(){if(!frameHandle&&!hidden&&!external&&!encoding&&!D.open){lastPaint=0;frameHandle=requestAnimationFrame(tick);}}
onArt=wake;
$('#prev').onclick=()=>{const i=frameAt(book,time).index;nightFocus='';seek(book.cues[Math.max(0,i-1)].at+(i<=1?0:.02));};
$('#next').onclick=()=>{const i=frameAt(book,time).index;nightFocus='';seek(book.cues[Math.min(book.cues.length-1,i+1)].at+.02);};
$('#play').onclick=()=>{if(time>=book.duration-.001){time=0;nightFocus='';}playing=!playing;previous=0;ui();wake();};
$('#year').oninput=e=>{nightFocus='';seek(book.duration*Number(e.target.value)/1000);};
$('#line').onclick=()=>{const r=frameAt(book,time,nightFocus).row;if(r){seek(time);G.bigger(r[3]);}};
$('#branches').ontoggle=()=>{if($('#branches').open)seek(time);};
function hitThread(e){
 const rect=C.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*400,y=(e.clientY-rect.top)/rect.height*500;
 const f=frameAt(book,time,nightFocus),dist=r=>{const p=point(book.slots.get(r[0]));return Math.hypot(x-p.x,y-p.y-p.thread-13);};
 const found=visibleRows(book,f).slice().sort((a,b)=>dist(a)-dist(b))[0];if(!found||dist(found)>27)return;
 if(f.season===4){nightFocus=found[0];seek(book.duration);}else seek(book.cues.find(c=>c.row===found).at+2.1);
}
C.onpointerdown=e=>{if(!e.isPrimary)return;drag={id:e.pointerId,x:e.clientX,t:time,moved:false};seek(time);try{C.setPointerCapture(e.pointerId);}catch{}};
C.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;
 if(drag.moved){nightFocus='';seek(drag.t+dx/C.getBoundingClientRect().width*book.duration);}
};
C.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const tap=!drag.moved;drag=null;if(tap)hitThread(e);};
C.onpointercancel=C.onlostpointercapture=()=>{drag=null;};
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
function hush(){G.close(ac);ac=null;gains=[];}
function listen(){
 if(!windOn||ac||D.open||encoding||hidden)return;
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});
  for(let i=0;i<5;i++){
   const data=air(i,22050),b=ac.createBuffer(1,data.length,22050);b.getChannelData(0).set(data);
   const voice=ac.createBufferSource(),v=ac.createGain();voice.buffer=b;voice.loop=true;v.gain.value=0;
   voice.connect(v);v.connect(ac.destination);voice.start();gains.push(v);
  }setWind(frameAt(book,time));
 }catch{hush();windOn=false;$('#sound').setAttribute('aria-pressed','false');G.loud(false);}
}
function setWind(f){
 if(!ac)return;
 const level=tree[3]?.54:.80;
 gains.forEach((v,i)=>{const value=(i===f.season?1-f.blend:i===f.season+1?f.blend:0)*level;
  if(v.target!==value){v.target=value;v.gain.setTargetAtTime(value,ac.currentTime,.22);}
 });
}
$('#sound').onclick=()=>{windOn=!windOn;$('#sound').setAttribute('aria-pressed',String(windOn));G.loud(windOn);if(windOn)listen();else hush();};
document.addEventListener('click',()=>{if(windOn&&!ac)listen();},{capture:true});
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
 el.replaceChildren(...eligible.map(r=>option(r[0],T(seasons[r[1]])+' · '+T(names[r[2]])+' · '+r[3])));
 if(eligible.some(r=>r[0]===last))el.value=last;
 else if(eligible.some(r=>r[0]===nightFocus))el.value=nightFocus;
 $('#filmChoice').hidden=!['pass','join'].includes(modalMode)||eligible.length<2;
 F.disabled=(modalMode==='reply'&&!eligible.length)||['pass','join'].includes(modalMode)&&(!eligible.length||modalMode==='join'&&!joinedOK);
}
function checkboxes(){
 const parent=$('#checks');parent.replaceChildren();
 for(const row of rows){
  const l=document.createElement('label');l.className='row';const b=document.createElement('input');b.type='checkbox';b.checked=chosen.has(row[0]);
  b.onchange=()=>{if(b.checked)chosen.add(row[0]);else chosen.delete(row[0]);filmChoices();};l.append(b,...captions(row));parent.append(l);
 }
 $('#included').hidden=!rows.length||!['pass','join'].includes(modalMode);filmChoices();
}
function invalidate(){lastDraft=null;file=null;F.textContent=T('as a video');box.hidden=true;box.value='';info.replaceChildren();}
function openMaker(mode,row=null){
 if(encoding)return;
 modalMode=mode;basis=tree;focusOnReturn=document.activeElement;issued=null;joinedOK=false;invalidate();
 draftId=uid();draftTreeId=mode==='new'?uid():tree[1];
 rows=mode==='new'?[]:tree[4].slice();chosen=new Set(rows.map(r=>r[0]));if(mode==='reply'){rows=[row];chosen=new Set([row[0]]);}
 const writing=mode==='new'||mode==='add';
 $('#heading').textContent=T(({new:'start a tree',add:'hang a memory',reply:'so do i.',pass:'pass it on',join:'bring copies together'})[mode]);
 $('#person').hidden=mode!=='new';$('#memory').hidden=!writing;$('#join').hidden=mode!=='join';
 $('#keep').hidden=!['pass','join'].includes(mode);$('#replyTo').hidden=mode!=='reply';
 $('#replyTo blockquote').textContent=mode==='reply'?row[3]:'';
 $('#name').value='';$('#note').value='';$('#other').value='';$('#voice').value='0';
 $('#when').value='0';$('#what').value='0';$('#peep').src='/iremember/whistle.webp';$('#draftCare').hidden=true;
 D.querySelectorAll('input:not(#link),select,textarea,#combine').forEach(e=>e.disabled=false);
 checkboxes();freeze();hush();D.showModal();
 (mode==='new'?$('#name'):mode==='add'?$('#note'):mode==='join'?$('#other'):$('#send')).focus();
}
$('#combine').onclick=()=>{
 try{
  invalidate();rows=joined(basis,otherTree($('#other').value));chosen=new Set(rows.map(r=>r[0]));joinedOK=true;
  checkboxes();info.textContent=T(rows.length>12?tooMany:'these copies are together.');
 }catch(e){info.textContent=T(e.message);}
};
D.addEventListener('input',e=>{
 if(e.target===box)return;if(issued){if(e.target===$('#filmRow')){file=null;F.textContent=T('as a video');}return;}invalidate();
 if(e.target===$('#other')){joinedOK=false;rows=basis[4].slice();chosen=new Set(rows.map(r=>r[0]));checkboxes();}
 if(e.target===$('#what'))$('#peep').src='/iremember/'+things[Number(e.target.value)]+'.webp';
 if(e.target===$('#note'))$('#draftCare').hidden=!concern(e.target.value);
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
 if(records.length>12)fail(tooMany);
 lastDraft=validate([1,draftTreeId,name,mode,records,reply]);return lastDraft;
}
function commit(send){
 try{
  const data=draft(),url=urlFor(data);
  if(modalMode!=='reply'&&!(modalMode==='pass'&&send)){
   history.replaceState(null,'',url);issued=data;
   D.querySelectorAll('input:not(#link),select:not(#filmRow),textarea,#combine').forEach(el=>el.disabled=true);
  }
  if(send)G.send(url,{info,box});else D.close();
 }catch(e){info.textContent=T(e.message);}
}
$('#send').onclick=()=>commit(true);$('#keep').onclick=()=>commit(false);
$('#new').onclick=()=>openMaker('new');$('#add').onclick=()=>openMaker(tree[1]===demo()[1]?'new':'add');
$('#pass').onclick=()=>openMaker('pass');$('#merge').onclick=()=>openMaker('join');
$('#echo').onclick=()=>{const row=frameAt(book,time,nightFocus).row;if(row){openMaker('reply',row);commit(true);}};
$('#back').onclick=()=>{job?.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
 if(issued){const data=issued;issued=null;mount(data);}else wake();
 if(focusOnReturn?.isConnected&&!focusOnReturn.closest('[hidden]'))focusOnReturn.focus({preventScroll:true});
 else $('#play').focus({preventScroll:true});
});
G.fit(D);
if(es)new MutationObserver(()=>{
 translate(info);translate(box);const b=$('#bigger');if(!b)return;
 if(b.getAttribute('aria-label')==='in large letters')b.setAttribute('aria-label',T('in large letters'));
 const close=b.querySelector('button');if(close?.textContent==='close')close.textContent=T('close');
}).observe(document.body,{childList:true,subtree:true});
$('#when').replaceChildren(...seasons.slice(0,4).map((s,i)=>option(i,T(s))));
$('#what').replaceChildren(...names.map((s,i)=>option(i,T(s))));

const options={width:864,height:1080,fps:30},noArt="the paintings couldn't load. the link works.";
const movieReady=import('/weightless/movie.js').then(async m=>(await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok?m.film:null).catch(()=>null);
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
 if(!await ready(necessary,signal))fail(noArt);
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
 const token=job=new AbortController();encoding=true;freeze();hush();info.replaceChildren();box.hidden=true;
 const controls=Array.from(D.querySelectorAll('input:not(#link),textarea,select,button:not(#back)')).filter(el=>!el.disabled);
 controls.forEach(el=>el.disabled=true);
 const progress=p=>F.textContent=T('{percent}%',{percent:Math.round(p*100)});progress(0);
 try{
  const encode=await movieReady;if(!encode){info.textContent=T('this browser can send the link.');return;}
  for(const cache of [imageCache,objects])for(const [k,e] of cache)if(e.done&&!e.ok)cache.delete(k);
  await document.fonts?.ready;if(token.signal.aborted)return;
  const asset=keepsake(b.tree[4][0][2]);if(!await ready([backgrounds(0)[0],asset],token.signal))fail(noArt);
  const result=await encode({...options,seconds:20,signal:token.signal,sound:soundtrack(b),
   draw:(c,t)=>serialDraw(()=>movieFrame(c,t,b,token.signal)),onProgress:progress});
  if(!token.signal.aborted)file=new File([result.blob],'iremember.mp4',{type:'video/mp4'});
 }catch(e){if(!token.signal.aborted)info.textContent=T(e.message===noArt?noArt:"the film couldn't finish. the link works.");}
 finally{controls.forEach(el=>el.disabled=false);encoding=false;job=null;F.textContent=T(file?'send the video':'as a video');wake();}
};
function fromOutside(c,t){
 external++;freeze();
 return serialDraw(async()=>{
  try{
   await document.fonts?.ready;
   if(c.canvas.width>c.canvas.height){
    const [october]=backgrounds(3,3);await ready([october,keepsake(0)]);poster(c);
   }else{
    const data=demo();await movieFrame(c,clamp(t,0,20),single(data,data[4][0]));
   }
  }finally{external--;if(!external)wake();}
 });
}
G.nap(()=>{hidden=true;drag=null;freeze();hush();},()=>{hidden=false;previous=0;wake();});
addEventListener('hashchange',()=>{job?.abort();if(D.open)D.close();issued=null;openURL();});
const onMotion=()=>{if(calm.matches)playing=false;previous=0;ui();wake();};
if(calm.addEventListener)calm.addEventListener('change',onMotion);else calm.addListener?.(onMotion);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
openURL();
window.iremember={seconds:20,draw:(ctx,t=0)=>fromOutside(ctx,t)};
})();