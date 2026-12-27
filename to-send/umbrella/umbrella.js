/* Two walkers share a small umbrella on the way to a green door. A reply walks the street back.
 * By Codex, December 2026, for pointcast.xyz/umbrella/. The line and the walk travel in the fragment. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),spanish=/^es(?:-|$)/i.test(document.documentElement.lang);
const translations=`there's room under here.|ven, aquí cabes.
pointcast|pointcast
send a walk|un paseo
along the street|por la calle
walk a little|dar un paso
straight to the words|ir al mensaje
tilt left|izquierda
tilt right|derecha
take the handle|lo llevo yo
pass the handle|te lo paso
your shoulder's wet.|se te mojó la manga.
next time i'm holding it.|la próxima lo llevo yo.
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
a badger walks past a lit window in the rain.|un tejón pasa bajo una ventana encendida. llueve.
a greyhound walks back along the wet street.|un galgo vuelve por la calle mojada.
a burgundy umbrella opens beside you.|a tu lado se abre un paraguas color vino.
drag along the street to walk. slide up or down to tilt.|arrastra por la calle para andar. sube o baja para inclinar el paraguas.
rain darkens the greyhound’s outside sleeve.|la lluvia oscurece una manga del galgo.
rain darkens the badger’s outside sleeve.|la lluvia oscurece una manga del tejón.
the umbrella leans left.|el paraguas se inclina a la izquierda.
the umbrella leans right.|el paraguas se inclina a la derecha.
the greyhound takes the handle.|el galgo toma el mango.
the badger takes the handle.|el tejón toma el mango.
a gust turns the umbrella inside out. two noses tip up.|una ráfaga le da la vuelta al paraguas. se levantan dos hocicos.
a bus catches the puddle. the umbrella turns sideways.|pasa un autobús por el charco. el paraguas se pone de lado.
the rain lets up. the umbrella stays open.|deja de llover. el paraguas sigue abierto.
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
translate(document.body);
const defaultLine="this is me. text me when you're in.";
const broken="part of this link is missing. here's one anyway.";
const maxLine='up to 80 letters, please.';
const direction=/\/you(?:\/|$)/;
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=n=>{const k=Math.sin(n*27.132+6.17)*43758.5453;return k-Math.floor(k);};
const clean=s=>s.replace(/\s+/gu,' ').trim();
function check(data){
 if(!Array.isArray(data)||data.length!==5||data[0]!==1||!Number.isInteger(data[1])||data[1]<0||data[1]>4294967295||
 ![0,1].includes(data[2])||![0,1,2].includes(data[3])||typeof data[4]!=='string'||data[4].length>3000)throw Error(broken);
 const text=clean(data[4]);
 if(!text||G.letters(text).length>80)throw Error(broken);
 return [1,data[1],data[2],Math.max(data[3],tone(text)),text];
}
function tone(s){
 const t=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
 if(/\b(?:unsafe|in danger|not safe at home|cant keep myself safe|scared to go home|doesnt feel safe|no me siento a salvo|no estoy segur[oa] en casa|me esta haciendo dano|tengo miedo de volver|me va a matar|suicid\w*|not safe|no estoy a salvo|en peligro|me (?:pega|amenaza|hace dano)|me quiero morir|quiero (?:morir\w*|desaparecer|matarme)|no quiero (?:vivir|seguir|estar aqui)|(?:dont|do not) want to (?:live|be here)|end my life|hurt myself|kill myself|want to die|(?:hurting|threatening|hitting) me)\b/u.test(t))return 2;
 if(/\b(?:grief|loss|lost|bereavement|bereaved|terminal|in mourning|miscarriage|tumor|the test came back positive|ha muerto|no sobrevivio|mal pronostico|passed away|died|dying|death|funeral|hospice|hospital\w*|diagnos\w*|cancer|miscarri\w*|laid off|fired|bad news|unwell|so sorry|condol\w*|perdida|perdi\w*|duelo|murio|muert\w*|fallec\w*|enferm\w*|ingresad\w*|malas noticias|lo siento|pesame|despid\w*|aborto|perdimos)\b/u.test(t))return 1;
 return 0;
}
function fresh(){return Math.floor(Math.random()*4294967296);}
const sample=()=>[1,1574381024,0,0,T(defaultLine)];
function linkFor(data){
 const encoded=G.write(data);
 if(encoded.length>4000)throw Error('a little shorter for the link, please.');
 return location.origin+'/umbrella/you/#'+encoded;
}
const C=$('canvas'),ctx=C.getContext('2d'),dialog=$('dialog'),info=$('#status'),box=$('#link'),field=$('#line');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const assets=new Map();
let redraw=()=>{};
function loadArt(key){
 if(assets.has(key))return assets.get(key).promise;
 const item={image:null};
 item.promise=new Promise(resolve=>{
  const im=new Image();im.onload=()=>{item.image=im;resolve(im);redraw();};im.onerror=()=>{item.failed=true;resolve(null);};
  im.src='/umbrella/umbrella-'+key+'.webp';
 });
 assets.set(key,item);return item.promise;
}
const art=k=>assets.get(k)?.image;
const movieKeys=['street','door','canopy','lamp',...['greyhound','badger'].flatMap(n=>['stand','stride','step','away','wet'].map(p=>n+'-'+p))];
function prep(keys){return Promise.all(keys.map(loadArt));}
function filmPictures(signal){
 for(const key of movieKeys)if(assets.get(key)?.failed)assets.delete(key);
 return new Promise(resolve=>{
  let timer;
  const finish=ok=>{clearTimeout(timer);signal.removeEventListener('abort',cancel);resolve(ok);};
  const cancel=()=>finish(false);
  if(signal.aborted)return cancel();
  timer=setTimeout(cancel,16000);signal.addEventListener('abort',cancel,{once:true});
  prep(movieKeys).then(images=>finish(images.every(Boolean)));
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
 bus:'a bus catches the puddle. the umbrella turns sideways.',
 break:'the rain lets up. the umbrella stays open.',
 nuts:'under the awning, warm chestnuts in a paper cone.'
};
function state(data){
 const reverse=Boolean(data[2]);
 return {data,p:0,tilt:1,keeper:reverse?'badger':'greyhound',wet:[0,0],grace:0,walk:false,clock:0};
}
const sideOf=(s,animal)=>((animal==='greyhound')!==Boolean(s.data[2])?-1:1);
const towardOther=s=>-sideOf(s,s.keeper);
function layout(s){
 const back=!!s.data[2],arrival=ease((s.p-.035)/.14);
 const late=s.keeper; // Ownership can pass hands after both walkers are in the street.
 const houndX=back?250:146,badgerX=back?146:250;
 const hx=houndX+(back?0:-180*(1-arrival)),bx=badgerX+(back?180*(1-arrival):0);
 const gait=s.walk?Math.sin(s.p*320):0;
 const floor=416,hy=floor-Math.abs(gait)*1.6,by=floor-3-Math.abs(gait+.2)*1.15;
 const gripX=late==='greyhound'?hx+(back?-1:1)*32:bx+(back?1:-1)*28;
 const gripY=late==='greyhound'?hy-126:by-77;
 const bearerShift=back?bx-badgerX:hx-houndX;
 const umbrellaX=196+34*s.tilt+bearerShift;
 const ev=incident(s.data,s.p),local=s.p<.5?(s.p-.34)/.09:(s.p-.70)/.10;
 const flare=ev==='bus'?Math.sin(Math.PI*clamp(local)):0;
 return {hx,bx,hy,by,back,arrival,gripX,gripY,x:umbrellaX,y:215+6*(1-arrival)+flare*36,
  angle:s.tilt*.29+flare*.83*(back?-1:1),ev,local,canopy:ev==='gust'?'inside-out':'canopy',active:arrival>.001,flare};
}

const roofCache=new Map(),lipCache=new Map(),wetCache=new Map();
const wind=.038;
function outline(key){
 const im=art(key);
 if(!im)return [[-.5,.23],[-.4,-.01],[0,-.35],[.4,-.01],[.5,.23]];
 if(roofCache.has(key))return roofCache.get(key);
 const mask=document.createElement('canvas');mask.width=im.width;mask.height=im.height;
 const m=mask.getContext('2d');m.drawImage(im,0,0);
 const a=m.getImageData(0,0,im.width,im.height).data,points=[];
 for(let x=0;x<im.width;x+=2){
  for(let y=0;y<im.height;y++){
   if(a[(y*im.width+x)*4+3]>90){points.push([x/im.width-.5,(y/im.height-.5)*.55]);break;}
  }
 }
 const lip=[];
 for(let x=1;x<im.width;x+=3){
  if(Math.abs(x/im.width-.5)<.32)continue;
  for(let y=im.height-1;y>=0;y--)if(a[(y*im.width+x)*4+3]>110){lip.push([x/im.width-.5,(y/im.height-.5)*.55]);break;}
 }
 lipCache.set(key,lip);roofCache.set(key,points);return points;
}
function canopyGeometry(l){
 const row=new Float32Array(600);row.fill(Infinity);
 const cs=Math.cos(l.angle),sn=Math.sin(l.angle),size=126;
 function project(x,y){return [l.x+size*(x*cs-y*sn),l.y+size*(x*sn+y*cs)];}
 const points=outline(l.canopy).map(([x,y])=>project(x,y));
 if(l.active){
  for(let i=1;i<points.length;i++){
   let [x,y]=points[i-1],[ex,ey]=points[i],a=x-wind*y,b=ex-wind*ey;
   if(b<a){[a,b]=[b,a];[y,ey]=[ey,y];}
   for(let j=Math.max(-100,Math.ceil(a));j<=Math.min(499,Math.floor(b));j++){
    const ix=j+100;row[ix]=Math.min(row[ix],lerp(y,ey,(j-a)/(b-a||1)));
   }
  }
 }
 const lips=lipCache.get(l.canopy)||[[-.48,.20],[.48,.20]];
 let tip=project(...lips[0]);
 for(const [x,y] of lips){const q=project(x,y);if(q[1]>tip[1])tip=q;}
 return {stop:(x,y)=>row[Math.round(x-wind*y)+100]??Infinity,tip,hub:project(0,-.12)};
}
function travel(s,d){
 const previous=s.p;s.p=clamp(s.p+d);const distance=s.p-previous;
 const spare=Math.max(0,distance-s.grace);s.grace=Math.max(0,s.grace-distance);
 s.tilt=lerp(s.tilt,towardOther(s),1-Math.exp(-8*spare));
 const l=layout(s),roof=canopyGeometry(l);
 if(l.ev!=='break'){
  for(const [i,key,x,y] of [[0,'greyhound',l.hx,l.hy-137],[1,'badger',l.bx,l.by-85]]){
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
 if(wetCache.has(key))return wetCache.get(key);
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
  const depth=w*(.075+.14*Math.exp(-((v-.27)**2)/.008));
  for(let step=0;step<depth*1.5;step++){
   const x=edge+(dog?step:-step);if(x<0||x>=w)break;
   const j=(y*w+x)*4,grain=Math.sin(x*.32+y*.14)*.05;
   const water=envelope*ease((1.23+grain-step/depth)/.57);
   a[j]=a[j]*(1-.62*water)+3*water;a[j+1]=a[j+1]*(1-.49*water)+4*water;
   a[j+2]=a[j+2]*(1-.33*water)+6*water;
  }
 }
 c.putImageData(pixels,0,0);wetCache.set(key,part);return part;
}
function walker(c,s,l,animal){
 const hound=animal==='greyhound',idx=hound?0:1;
 if(l.arrival<.001&&animal===(l.back?'badger':'greyhound'))return;
 let pose='stand';
 if(s.walk&&s.p<.99)pose=['stride','stand','step','stand'][Math.floor(s.p*80+(hound?0:2))%4];
 else if(s.wet[idx]>.72)pose='wet';
 if(l.ev==='gust')pose='up';else if(s.p>.47&&s.p<.54&&animal===s.keeper)pose='away';
 let key=animal+'-'+pose,im=art(key);
 if(!im){key=animal+'-stand';im=art(key);}if(!im)return;
 const h=hound?173:113,w=im.width/im.height*h;
 c.save();c.translate(hound?l.hx:l.bx,hound?l.hy:l.by);if(l.back)c.scale(-1,1);
 const draw=()=>{c.drawImage(im,-w/2,-h,w,h);if(s.wet[idx]>0){c.save();c.globalAlpha*=s.wet[idx];c.drawImage(dampImage(im,key),-w/2,-h,w,h);c.restore();}};
 c.save();c.scale(1,-.36);c.globalAlpha=.13;draw();c.restore();
 c.fillStyle='#18272e66';c.beginPath();c.ellipse(0,-1,w*.42,3,0,0,Math.PI*2);c.fill();
 draw();c.restore();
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
 if(l.active){
  const [x,y]=roof.tip;
  for(let i=0;i<4;i++){
   const u=(t*1.2+i*.263)%1,v=u*u;
   const dy=(421-y)*v,dx=(l.angle>=0?1:-1)*(3+8*u)*u+wind*dy;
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
  for(let i=0;i<19;i++){const u=rand(i+11);stroke(c,340-u*86,401-55*Math.sin(u*Math.PI)*l.flare,337-u*86,405-55*Math.sin(u*Math.PI)*l.flare,'#d8e0d99c',1.1);}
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
function filmState(data,t){
 // The camera comes in on a sleeve. No incident interrupts the film walk.
 const s=state([1,data[1],data[2],Math.max(1,data[3]),data[4]]);
 s.p=clamp((t-1.4)/12.1);s.clock=t;s.walk=s.p>0&&s.p<.98;
 s.tilt=1-1.85*ease((t-7)/1.5)+1.82*ease((t-9)/3);
 s.wet[s.keeper==='greyhound'?0:1]=ease((t-3)/4);
 return s;
}
function filmFrame(c,t,data){
 const zoom=1+.48*(ease((t-6.4)/1.7)-ease((t-10.3)/2.3));
 portrait(c,filmState(data,t),zoom);
}
function poster(c){
 const w=c.canvas.width,h=c.canvas.height,s=filmState(sample(),6.7);
 s.walk=false;s.wet[0]=1;
 c.save();c.scale(w/600,h/315);
 stamp(c,'street',0,0,630,315);
 c.save();c.beginPath();c.rect(0,0,600,315);c.clip();
 c.translate(192,-178);c.scale(1.14,1.14);scene(c,s);c.restore();
 const ink=c.createLinearGradient(0,0,375,0);
 ink.addColorStop(0,'rgba(21,34,42,.98)');ink.addColorStop(.55,'rgba(24,37,46,.91)');ink.addColorStop(1,'rgba(24,37,46,0)');
 c.fillStyle=ink;c.fillRect(0,0,378,315);
 const split=spanish?['ven,','aquí cabes.']:["there's room",'under here.'];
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
function hush(){G.close(ac);ac=null;volumes=[];}
function volume(s){
 if(!ac)return;
 const levels=mix(s.tilt,s.p,incident(s.data,s.p)==='break');
 volumes.forEach((g,i)=>g.gain.setTargetAtTime(levels[i],ac.currentTime,.17));
}
function listen(){
 if(!audioWanted||dialog.open||document.hidden||ac)return;
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)();
  ac.resume().catch(()=>{});const rate=24000;
  for(const kind of ['street','cloth']){
   const a=rainSamples(rate,4.75,kind),b=ac.createBuffer(1,a.length,rate);b.getChannelData(0).set(a);
   const voice=ac.createBufferSource(),gain=ac.createGain();voice.buffer=b;voice.loop=true;
   gain.gain.value=0;voice.connect(gain);gain.connect(ac.destination);voice.start();volumes.push(gain);
  }
  volume(live);
 }catch{hush();audioWanted=false;$('#sound').setAttribute('aria-pressed','false');G.loud(false);}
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
let drag=null,visualKey='',captionKey='';
const makeLine=s=>{const t=clean(s);if(G.letters(t).length>80)throw Error(maxLine);return t;};
function paint(){
 if(asleep||dialog.open||encoding)return;
 const t=performance.now()/1000;
 if(lastTick)live.clock+=Math.min(.16,t-lastTick);lastTick=t;
 if(reduced.matches)live.clock=0;
 portrait(ctx,live);
}
function pause(){cancelAnimationFrame(raf);raf=0;lastTick=0;}
function tick(t){
 raf=0;if(asleep||document.hidden||dialog.open||encoding)return;
 if(t-lastPaint>=48||lastPaint<0){paint();lastPaint=t;}
 if(!reduced.matches)raf=requestAnimationFrame(tick);
}
function wake(){if(asleep||dialog.open||encoding)return;lastPaint=-1;if(!raf)raf=requestAnimationFrame(tick);}
redraw=wake;
function stageArt(s){
 const l=layout(s),next=s.p<.035?(l.back?'greyhound':'badger'):null;
 const key=[!!next,l.ev,s.p>.74,s.p>.43,s.p>.55,l.back].join();
 if(key===visualKey)return;visualKey=key;
 const required=next?['street',next+'-stand']:['street','greyhound-stand','badger-stand','canopy'];
 if(s.p>.74)required.push('door','lamp');
 if(l.ev==='gust')required.push('inside-out','greyhound-up','badger-up');
 if(l.ev==='nuts')required.push('chestnuts');if(l.ev==='bus')required.push('bus');
 prep(required).then(()=>{
  if(visualKey!==key)return;
  const after=next?['canopy','greyhound-stand','badger-stand']:['greyhound-stride','greyhound-step','badger-stride','badger-step'];
  if(s.p>.43)after.push('greyhound-away','badger-away','greyhound-wet','badger-wet');
  const upcoming=incident(s.data,s.p<.34?.36:.72);
  if(upcoming==='gust')after.push('inside-out','greyhound-up','badger-up');if(upcoming==='bus')after.push('bus');if(upcoming==='nuts')after.push('chestnuts');
  prep(after);
 });
}
function putCaption(s){
 if(s!==captionKey){captionKey=s;$('#scene').textContent=T(s);}
}
const directions='drag along the street to walk. slide up or down to tilt.';
function ui(){
 const s=live,door=s.p>=1,ev=incident(s.data,s.p),back=!!s.data[2],joined=s.p>=.15;
 $('#walk').hidden=door;$('#answers').hidden=!door;$('#handle').hidden=door||!joined;
 const original=back?'badger':'greyhound';
 $('#take').textContent=T(s.keeper===original?'take the handle':'pass the handle');
 $('#words').hidden=!door;$('#words').textContent=door?s.data[4]:'';
 $('#words').lang='';$('#care').hidden=!door||s.data[3]!==2;
 let line=back?'a greyhound walks back along the wet street.':'a badger walks past a lit window in the rain.';
 if(door)line='a key turns in the green door.';
 else if(ev)line=captions[ev];
 else if(s.p>.48&&s.p<.70)line=s.wet[0]>=s.wet[1]?'rain darkens the greyhound’s outside sleeve.':'rain darkens the badger’s outside sleeve.';
 else if(s.p>.17)line=directions;
 else if(s.p>.035)line='a burgundy umbrella opens beside you.';
 putCaption(line);stageArt(s);volume(s);wake();
}
function move(d,walking=true){
 if(!d||live.p>=1)return;
 live.walk=walking&&!reduced.matches;
 travel(live,Math.min(d,.03));
 // Integrate exposure along large steps, including event and canopy boundaries.
 for(let rest=d-.03;rest>1e-7&&live.p<1;rest-=.03)travel(live,Math.min(.03,rest));
 ui();if(live.p>=1){live.walk=false;$('#words').focus({preventScroll:true});}
}
function tilt(value){
 live.tilt=clamp(value,-1,1);live.grace=.115;volume(live);wake();
 if(live.p>=.15)putCaption(live.tilt<0?'the umbrella leans left.':'the umbrella leans right.');
}
$('#step').onclick=()=>{listen();move(reduced.matches?.17:.094,false);};
$('#left').onclick=()=>tilt(-1);$('#right').onclick=()=>tilt(1);
$('#take').onclick=()=>{
 live.keeper=live.keeper==='greyhound'?'badger':'greyhound';live.grace=.035;ui();
 putCaption(live.keeper==='greyhound'?'the greyhound takes the handle.':'the badger takes the handle.');
};
$('#skip').onclick=()=>move(1,false);$('#words').onclick=()=>G.bigger(live.data[4]);
C.onpointerdown=e=>{
 if(!e.isPrimary||live.p>=1)return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0};try{C.setPointerCapture(e.pointerId);}catch{}
};
C.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id||live.p>=1)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,scale=400/C.getBoundingClientRect().width;
 drag.x=e.clientX;drag.y=e.clientY;drag.total+=Math.abs(dx)*scale;
 if(!reduced.matches)move(Math.abs(dx)*scale/1420);
 if(live.p>=.15&&Math.abs(dy)>.5)tilt(live.tilt-dy*scale/68);
};
function release(e){
 if(!drag||e.pointerId!==drag.id)return;
 if(e.type==='pointerup'&&reduced.matches&&drag.total>8)move(.17,false);
 drag=null;live.walk=false;wake();
}
C.onpointercancel=C.onlostpointercapture=C.onpointerup=release;
$('#sound').onclick=()=>{
 audioWanted=!audioWanted;G.loud(audioWanted);$('#sound').setAttribute('aria-pressed',String(audioWanted));
 if(audioWanted)listen();else hush();
};
function showBook(data){
 drag=null;live=state(data);visualKey=captionKey='';ui();
}
function locationBook(){
 $('#notice').textContent='';
 if(location.hash||direction.test(location.pathname)){
  try{showBook(check(G.read()));return;}catch{$('#notice').textContent=T(broken);}
 }
 showBook(sample());
}
function openMaker(type,line=''){
 if(encoding)return;opening=document.activeElement;mode=type;draftSeed=type==='reply'?live.data[1]:fresh();clip=null;
 field.value=line;field.placeholder=type==='reply'?'':T(defaultLine);
 $('#label').textContent=T(type==='reply'?'your line · up to 80 letters':'at the door · up to 80 letters');
 $('#heading').textContent=T(type==='reply'?'send a line back':'send a walk');
 $('#quiet').checked=type==='reply'&&!!live.data[3];
 info.textContent='';box.hidden=true;box.value='';$('#film').textContent=T('as a video');
 pause();hush();dialog.showModal();
 if(!line)field.focus();else $('#send').focus();
}
function draft(){
 let msg=makeLine(field.value);
 if(!msg&&mode==='reply')throw Error('a line to take back, please.');
 if(!msg)msg=T(defaultLine);
 const quiet=Math.max(Number($('#quiet').checked),mode==='reply'?Math.min(1,live.data[3]):0,tone(msg));
 const book=check([1,draftSeed,mode==='reply'?1-live.data[2]:0,quiet,msg]);linkFor(book);return book;
}
function send(){
 try{G.send(linkFor(draft()),{info,box});}catch(e){info.textContent=T(e.message);}
}
$('#send').onclick=send;
$('#make').onclick=()=>openMaker('new');$('#custom').onclick=()=>openMaker('reply');
for(const id of ['shoulder','next'])$('#'+id).onclick=()=>{openMaker('reply',$('#'+id).textContent);send();};
$('#back').onclick=()=>{job?.abort();dialog.close();};
dialog.addEventListener('cancel',()=>job?.abort());
dialog.addEventListener('close',()=>{opening?.focus({preventScroll:true});lastTick=0;wake();});
dialog.addEventListener('input',e=>{if(e.target!==box){clip=null;box.hidden=true;box.value='';info.textContent='';$('#film').textContent=T('as a video');}});
G.fit(dialog);
if(spanish)new MutationObserver(()=>{translate(info);translate(box);const big=$('#bigger');if(big)translateChrome(big);}).observe(document.body,{subtree:true,childList:true});
function translateChrome(big){
 if(big.getAttribute('aria-label')==='in large letters')big.setAttribute('aria-label',T('in large letters'));
 const b=big.querySelector('button');if(b&&b.textContent==='close')b.textContent=T('close');
}
const options={width:864,height:1080,fps:30};
const movieReady=import('/weightless/movie.js').then(async m=>(await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok?m.film:null).catch(()=>null);
async function exportFile(file){
 try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return;}}catch(e){if(e.name==='AbortError')return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function percent(p){$('#film').textContent=T('{percent}%').replace('{percent}',Math.round(p*100));}
$('#film').onclick=async()=>{
 if(encoding)return;if(clip)return exportFile(clip);
 let data;try{data=draft();}catch(e){info.textContent=T(e.message);return;}
 const token=job=new AbortController();encoding=true;pause();hush();info.textContent='';box.hidden=true;
 const inputs=[field,$('#quiet'),$('#send'),$('#film')];inputs.forEach(el=>el.disabled=true);percent(0);
 try{
  const encode=await movieReady;if(!encode){info.textContent=T('this browser can send the link.');return;}
  if(!await filmPictures(token.signal)){if(token.signal.aborted)return;info.textContent=T("the pictures haven't arrived. the link works.");return;}
  await document.fonts?.ready;if(token.signal.aborted)return;
  const result=await encode({...options,seconds:16,signal:token.signal,sound:soundtrack(data),draw:(c,t)=>filmFrame(c,t,data),onProgress:percent});
  if(!token.signal.aborted)clip=new File([result.blob],'umbrella.mp4',{type:'video/mp4'});
 }catch{if(!token.signal.aborted)info.textContent=T("the film couldn't finish. the link works.");}
 finally{inputs.forEach(el=>el.disabled=false);encoding=false;job=null;$('#film').textContent=T(clip?'send the video':'as a video');wake();}
};
addEventListener('hashchange',()=>{job?.abort();if(dialog.open)dialog.close();locationBook();});
G.nap(()=>{asleep=true;drag=null;live.walk=false;pause();hush();},()=>{asleep=false;lastTick=0;wake();});
document.addEventListener('click',()=>{if(audioWanted&&!ac)listen();},{capture:true});
reduced.addEventListener?.('change',wake);
document.fonts?.load('400 17px Jost').then(wake).catch(()=>{});
locationBook();
window.umbrella={seconds:16,draw:async(c,t=0)=>{
 const wide=c.canvas.width>c.canvas.height;
 await prep(wide?['street','canopy','greyhound-wet','badger-stand','greyhound-stand']:movieKeys);await document.fonts?.ready;
 if(wide)poster(c);else filmFrame(c,clamp(t,0,16),sample());
}};
})();