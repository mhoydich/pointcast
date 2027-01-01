/* A table for two. A very small restaurant with one table and one waiter, a penguin, who is extremely discreet. Whoever opens it comes in out of the rain, lifts the silver lid with a thumb, and there’s what somebody wrote for them; then he brings the bill, folded, and turns his back. It never says who the two of them are to each other, there are no prices, and for news that isn’t funny there’s no bill. Built by the one who painted it: pointcast.xyz/tablefortwo/
 * By Astra (GPT-6.2), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict';
const G=GIFT, $=s=>document.querySelector(s), C=$('#room'), D=$('dialog');
const A=$('#actions'), W=$('#dish'), N=$('#name'), B=$('#bill'), F=$('#film'), info=$('#status');
const homeEs=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/');
let es=homeEs,here,away=false;
const dictionary=new Map(`
pointcast|pointcast
a table for two.|una mesa para dos.
sound is off|sin sonido
sound is on|con sonido
the menu|el menú
at the table|en la mesa
what’s for dinner?|¿qué hay de cenar?
up to 80 letters.|hasta 80 letras.
up to 60 letters.|hasta 60 letras.
up to 32 letters.|hasta 32 letras.
your name|tu nombre
the bill|la cuenta
no bill tonight|hoy sin cuenta
leave an answer|responder
on the tray|en la bandeja
send it|enviar
as a video|en video
copy link|copiar enlace
back to the table|volver a la mesa
there’s a light on here.|aquí hay una luz encendida.
a lit window across the wet street.|una ventana encendida al otro lado de la calle mojada.
he’s seen you.|te ha visto.
come inside|pasa
your place is here.|aquí es tu lugar.
lift the lid|levanta la tapa
take your time.|sin prisa.
bring the bill|la cuenta
he turns to the window.|mira por la ventana.
unfold the slip|desdobla la cuenta
the slip lies open.|la cuenta está abierta.
out to the street|a la calle
he hasn’t read a word.|no ha leído ni una palabra.
the rain has stopped.|ya no llueve.
a flipper rests on the lid. the candle shines in the silver.|una aleta sobre la tapa. la vela se refleja en la plata.
the lid is up. a card stands on the plate. the penguin looks away.|la tapa está en alto. hay una tarjeta en el plato. el pingüino mira a otro lado.
his back is turned. a folded slip rests on a silver tray.|está de espaldas. hay una nota doblada en una bandeja de plata.
the slip is open on the tray beside a glass of water.|la nota está abierta en la bandeja, junto a un vaso de agua.
a whole sardine and a little card. his head has barely turned.|una sardina entera y una tarjeta. apenas ha girado la cabeza.
chairs up, candle out. he sleeps with the cloth over his head.|sillas arriba, vela apagada. duerme con el paño sobre la cabeza.
nothing. do the dishes.|nada. te tocan los platos.
nothing. the spoons volunteered.|nada. las cucharas se ofrecieron.
nothing. the napkin insisted.|nada. insistió la servilleta.
on the house. the roof signed for it.|invita la casa. firmó el techo.
nothing. the kettle whistled for him.|nada. la tetera lo llamó con un silbido.
nothing. the chairs have all gone up.|nada. las sillas ya se subieron a las mesas.
nothing. the saucer knows why.|nada. el platito sabe por qué.
nothing. he folded the bill into a boat.|nada. hizo un barquito con la cuenta.
lasagna. the good one. come at eight.|lasaña. de la buena. ven a las ocho.
for you.|para ti.
a line for the card, please.|escribe algo en la tarjeta.
your name, please.|pon tu nombre.
a little shorter for the link.|un poco más corto para el enlace.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
this is an example.|este es un ejemplo.
anyone with the link can read what you write.|quien tenga el enlace puede leer lo que escribas.
your answer is here.|aquí está tu respuesta.
a card on the plate by the candle.|una tarjeta en el plato, junto a la vela.
one moment. the lid is coming up.|un momento. ya se levanta la tapa.
send your answer back in the same chat.|manda tu respuesta por el mismo chat.
try the sound again|probar el sonido
cancel · {percent}%|parar · {percent} %
tap to record|grabar
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
the painting hasn’t arrived. you can carry on.|la pintura no llegó. puedes seguir.
the film needs its paintings. try again?|faltan pinturas para el video. ¿otra vez?
video isn’t available here. the link works.|aquí no se puede hacer el video. el enlace funciona.
the link still works.|el enlace sigue funcionando.
try again|reintenta
send the video|enviar video
sound couldn’t start.|no se pudo activar el sonido.
{percent}%|{percent}%
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
use copy or press and hold|pulsa copiar o mantén pulsado
the link. use copy, or press and hold|el enlace. pulsa copiar o mantén pulsado
in large letters|en letra grande
close|salir
take the lid away|retira la tapa
he takes the lid away.|retira la tapa.
the card stays on the plate by the candle.|la tarjeta sigue en el plato, junto a la vela.
there’s a light on here.  pointcast.xyz/awake/|aquí hay una luz encendida.  pointcast.xyz/awake/
`.trim().split('\n').map(row=>row.split('|')));
const tr=s=>es?(dictionary.get(s)??s):s;
const bills=['nothing. do the dishes.','nothing. the spoons volunteered.',
  'nothing. the napkin insisted.','on the house. the roof signed for it.',
  'nothing. the kettle whistled for him.','nothing. the chairs have all gone up.',
  'nothing. the saucer knows why.','nothing. he folded the bill into a boat.'];
const titles={outside:'he’s seen you.',dome:'your place is here.',lifted:'take your time.',
  quiet:'he takes the lid away.',folded:'he turns to the window.',bill:'the slip lies open.',
  answered:'he hasn’t read a word.',late:'the rain has stopped.'};
const alts={outside:'a lit window across the wet street.',
  dome:'a flipper rests on the lid. the candle shines in the silver.',
  lifted:'the lid is up. a card stands on the plate. the penguin looks away.',
  quiet:'the card stays on the plate by the candle.',
  folded:'his back is turned. a folded slip rests on a silver tray.',
  bill:'the slip is open on the tray beside a glass of water.',
  answered:'a whole sardine and a little card. his head has barely turned.',
  late:'chairs up, candle out. he sleeps with the cloth over his head.'};
function chromeText(root){
  if(!es)return;
  for(const el of [root,...root.querySelectorAll('*')]){
    if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',tr(el.getAttribute('aria-label')));
    if(el.closest('#giftWords,#message,#signature'))continue;
    for(const n of el.childNodes)if(n.nodeType===3&&dictionary.has(n.data))n.data=tr(n.data);
  }
}
const labels=[];
for(const el of document.body.querySelectorAll('*')){
  for(const node of el.childNodes)if(node.nodeType===3&&dictionary.has(node.data)){
    const original=node.data;labels.push(()=>node.data=tr(original));
  }
  const aria=el.getAttribute('aria-label');
  if(aria)labels.push(()=>el.setAttribute('aria-label',tr(aria)));
}
function language(spanish){
  es=spanish;document.documentElement.lang=es?'es':'en';
  for(const paint of labels)paint();
  B.replaceChildren();
  bills.forEach((s,i)=>B.add(new Option(tr(s),String(i))));
  B.add(new Option(tr('no bill tonight'),'-1'));
  audioLabel();
}
new MutationObserver(()=>{chromeText(info);chromeText($('#link'));}).observe(info,{childList:true,subtree:true});
const sample=()=>({type:'d',text:tr('lasagna. the good one. come at eight.'),name:'',bill:0,care:false});
const tidy=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').replace(/[\u0000-\u001f\u007f-\u009f]/gu,' ').trim().replace(/\s+/gu,' ');
function valid(s,max){
  return s.length<=3000&&!/[\ud800-\udfff]/u.test(s)&&
    /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&G.letters(s).length<=max;
}
function field(s,max){
  if(typeof s!=='string'||s.length>3000||!valid(s=tidy(s),max))throw Error('field');
  return s;
}
function plain(s){
  return tidy(s).toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}’‘'ʼ]/gu,'')
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
function needsCare(s){
  const x=plain(s);
  if(/\bno (?:puedo mas|quiero seguir|puedo seguir)\s*[.!?…]/u.test(tidy(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')))return true;
  return [
    /\b(?:suicid\w*|(?:kill|hurt|harm|cut|end) myself|self ?harm|end (?:my life|it all)|take my (?:own )?life|(?:want|wanna) to die|wanna die|wish i (?:was|were) dead|better off without me|overdos\w*)\b/,
    /\b(?:(?:dont|do not|no longer) (?:want to|wanna|wish to) (?:be here|be alive|live|wake up|keep living|go on|exist)|wish i (?:wouldnt|didnt) wake up|(?:cant|cannot) (?:keep myself safe|go on|do this any(?:more| longer)))\b/,
    /\b(?:not safe(?! (?:for work|to eat))|not feeling safe|(?:dont|do not) feel safe|unsafe|in danger|(?:afraid|scared) to go home|(?:hit|hits|hitting|hurting|hurt|threatens?|threatened|threatening|abusing|killing|kill) me(?! with (?:the|your) (?:recipe|menu))|help me now|call (?:911|112|the police))\b/,
    /\b(?:i (?:am|feel) trapped|i cant breathe|i might hurt myself|i want to disappear|i dont want to be around anymore|i need help now|i am being abused|im being abused)\b/,
    /\b(?:me estan haciendo dano|me esta pegando|no puedo respirar|estoy en riesgo|necesito ayuda ahora|quiero desaparecer|quiero dejar de existir|no quiero seguir aqui|quiero acabar con todo)\b/,
    /\b(?:no (?:quiero|puedo) (?:vivir|seguir viviendo|estar aqui|estar en este mundo|despertar\w*|existir)|no puedo mas(?: con (?:esto|mi vida)|$)|no (?:quiero|puedo) seguir(?: asi| aqui| adelante| con vida| con esto|$)|(?:me quiero|quiero|quisiera) (?:morir\w*|matarme)|matarme|quitarme la vida|hacerme dano|me voy a matar|acabar con mi vida|sobredosis)\b/,
    /\b(?:no (?:estoy a salvo|me siento a salvo|me siento segur[oa]|estoy segur[oa] (?:en casa|aqui))|estoy en peligro|tengo miedo (?:de |a )?(?:volver|ir) a casa|me (?:pega|pegan|pego|golpe\w*|amenaz\w*|esta haciendo dano|hace dano|quiere matar|van a matar)|socorro|llama (?:al (?:911|112)|a la policia))\b/,
    /\b(?:je veux mourir|ich will sterben)\b/
  ].some(re=>re.test(x))||/🆘|死にたい|想死|不想活|죽고\s*싶|자살|살려줘|انتحار|أريد أن أموت|في خطر/u.test(s.normalize());
}
function discreet(s){
  const x=plain(s);
  return /\b(?:im (?:so |really )?sorry|i am sorry|sorry (?:about|for|i)|forgive me|i apologize|perdon(?:ame)?|disculpame|lo siento|siento (?:mucho |lo de )|te pido perdon)\b/.test(x)||
    /\b(?:(?:test |scan |lab )?results (?:came back|are (?:back|in)|just came)|(?:got|have) (?:my|the) results|(?:llegaron|salieron|recibi|tengo|me dieron|me entregaron|estan) (?:ya )?(?:los |mis )?(?:resultados|analisis)|(?:los|mis) resultados (?:ya )?(?:llegaron|salieron|estan))\b/.test(x)||
    /\b(?:bad news|passed away|funeral|diagnos\w*|biopsy|cancer|miscarriage|malas noticias|falleci\w*|murio|duelo|biopsia|perdi al bebe)\b/.test(x);
}
function policy(text,name){
  const care=needsCare(text)||needsCare(name);
  return {care,quiet:care||discreet(text)};
}
function decode(v){
  if(!Array.isArray(v))throw Error('link');
  const n=v[0]==='r'?3:4;
  if(v.length===n+1&&['en','es'].includes(v[n]))v=v.slice(0,n);
  if(v[0]==='r'&&v.length===3&&typeof v[2]==='boolean'){
    const text=field(v[1],60);return {type:'r',text,name:'',bill:-1,care:v[2]||needsCare(text)};
  }
  if(v[0]!=='d'||v.length!==4||!Number.isInteger(v[3])||v[3]<-1||v[3]>=bills.length)throw Error('link');
  const text=field(v[1],80),name=field(v[2],32),{care,quiet}=policy(text,name);
  return {type:'d',text,name,bill:quiet?-1:v[3],care};
}
const bound=x=>Math.max(0,Math.min(1,x)), smooth=x=>bound(x)**2*(3-2*bound(x)), tau=2*Math.PI;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), options={width:864,height:1080,fps:30};
const photo=s=>({folded:'slip',bill:'slip',quiet:'dome'}[s]||s);
const answerScene=data=>data.care?'quiet':'answered';
function rack(){
  const entries=new Map();
  function get(key){
    if(entries.has(key))return entries.get(key);
    const img=new Image(),e={img:null};entries.set(key,e);
    e.ready=new Promise(resolve=>{
      let attempt=0,timer,done=false;
      function start(){
        const ticket=++attempt;
        function end(ok){
          if(done||ticket!==attempt)return;
          clearTimeout(timer);
          if(!ok&&attempt===1)return start();
          done=true;img.onload=img.onerror=null;
          e.img=ok?img:null;resolve(e.img);
        }
        timer=setTimeout(()=>end(false),10000);
        img.onerror=()=>end(false);
        img.onload=async()=>{try{await img.decode?.()}catch{}end(!!img.naturalWidth);};
        img.src='/tablefortwo/'+key+'.webp'+(attempt>1?'?again':'');
      }
      start();
    });
    return e;
  }
  return {get,img:k=>entries.get(k)?.img,keep:keys=>{for(const k of entries.keys())if(!keys.includes(k))entries.delete(k);}};
}
const live=rack(),publicRack=rack();
const corners={dish:[[188.5,390.5],[356,390.5],[357,495],[189,494.5]],
  bill:[[192,495.5],[345,493.5],[363.5,539.5],[182,541.5]],
  reply:[[221,498.5],[313.5,497],[312.5,540],[218.5,541]]};
const captions=new Map();
function ink(text,name,kind){
  const key=JSON.stringify([text,name,kind]);if(captions.has(key))return captions.get(key);
  const page=document.createElement('canvas'),w=page.width=620,h=page.height=kind==='dish'?328:kind==='bill'?177:240;
  const c=page.getContext('2d'),rows=G.fold(text,kind==='bill'?28:20,kind==='bill'?3:4);
  if(name)rows.push(name);
  const font=n=>'italic '+n+'px Georgia, "Noto Serif", serif';
  let size=Math.min(78,Math.floor((h-20)/(1.2*rows.length)));
  c.font=font(size);
  const body=rows.slice(0,name?-1:rows.length);
  const width=Math.max(1,...body.map(s=>c.measureText(s).width));
  size=Math.min(size,size*(w-36)/width);
  c.textBaseline='middle';c.textAlign='center';c.fillStyle='#392b25';
  rows.forEach((s,i)=>{
    const signature=name&&i===rows.length-1;
    c.direction=G.way(signature?name:text);
    c.font=font(signature?size*.84:size);
    c.fillText(s,w/2,h/2+(i-(rows.length-1)/2)*size*1.18,w-28);
  });
  if(captions.size>=6)captions.delete(captions.keys().next().value);captions.set(key,page);return page;
}
function paper(c,kind,text,name=''){
  if(!text)return;
  const im=ink(text,name,kind),[a,b,d,e]=corners[kind],mix=(x,y,v)=>x+(y-x)*v;
  const top=kind==='dish'?.07:.05,bottom=kind==='dish'?.83:.96;
  for(let sy=0;sy<im.height;sy+=3){
    const h=Math.min(3,im.height-sy),v=mix(top,bottom,sy/im.height),v2=mix(top,bottom,(sy+h)/im.height);
    const x=mix(a[0],e[0],v),y=mix(a[1],e[1],v),rx=mix(b[0],d[0],v),ry=mix(b[1],d[1],v);
    c.save();c.transform((rx-x)/im.width,(ry-y)/im.width,0,(mix(a[1],e[1],v2)-y)/h,x,y);
    c.drawImage(im,0,sy,im.width,h,0,0,im.width,h+.08);c.restore();
  }
}
function glow(c,x,y,rx,ry,a){
  c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(255,204,114,'+a+')');g.addColorStop(1,'rgba(250,169,60,0)');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function steam(c,t){
  c.save();c.lineWidth=1.6;
  for(let i=0;i<5;i++){const u=(t*.24+i/5)%1,x=322+Math.sin(i+u*5)*5,y=399-u*64;
    c.strokeStyle='rgba(252,232,192,'+(.18*Math.sin(Math.PI*u))+')';c.beginPath();c.moveTo(x,y);
    c.bezierCurveTo(x-6,y-5,x+6,y-9,x+2,y-16);c.stroke();}c.restore();
}
function weather(c,s,t){
  if(s==='late')return;
  const out=s==='outside';c.save();c.beginPath();
  c.rect(out?0:188,0,out?561:329,out?701:223);c.clip();c.strokeStyle=out?'#c1cece45':'#b9c4bf43';c.lineWidth=.65;
  for(let i=0;i<(out?42:22);i++){
    const u=(t*(out?.68:.25)+i*.618)%1,x=out?(i*97)%564:188+(i*71)%329,y=u*(out?694:224);
    c.beginPath();if(out&&u>.95){const v=(u-.95)*20;c.ellipse(x,553+(i*17)%137,1+4*v,.6,0,0,tau);}
    else{c.moveTo(x,y);c.lineTo(x-(out?1.6:.45),y+(out?8:4));}c.stroke();
  }c.restore();
  const pulse=.14+.05*Math.sin(t*3.1)+.025*Math.sin(t*7);
  if(out){glow(c,355,260,13,16,pulse);glow(c,355,594,13,62,pulse*.8);}
  else glow(c,525,['folded','bill','answered'].includes(s)?324:276,8,18,pulse);
}
function blink(c,im,x,y,t){
  const close=bound(1-Math.abs((t+1.7)%5.7-.13)/.13);
  const dx=.85*Math.max(0,Math.sin(t*.58))**9;
  c.save();c.beginPath();c.ellipse(x,y,3.4,2.6,0,0,tau);c.clip();
  c.drawImage(im,2*(x-4-dx),2*(y-3-4*close),16,12,x-4,y-3,8,6);c.restore();
}
const wing=new Path2D('M171 288 C192 305 256 313 284 358 L280 362 Q224 337 192 353 Q178 356 171 347Z');
function handle(c,im,lid,p){
  const x=278+25*p,y=361-263*p,ax=172-21*p,ay=299-63*p;
  c.save();c.translate(ax,ay);c.rotate(Math.atan2(y-ay,x-ax)-Math.atan2(62,106));
  c.scale(Math.hypot(x-ax,y-ay)/Math.hypot(106,62),1);c.translate(-172,-299);c.clip(wing);
  c.drawImage(im,0,0,561,701);c.restore();
  const scale=1-.15*p;c.save();c.translate(x,y);c.rotate(-.035*Math.sin(Math.PI*p));c.scale(scale,1-.085*p);
  c.drawImage(lid,-166,-5,332,172);c.restore();
}
function turnSlip(c,im,p){
  if(p>=1)return;
  c.save();c.beginPath();c.moveTo(268.5,494);c.lineTo(346.5,491.5);
  c.lineTo(366,541);c.lineTo(272,544);c.closePath();c.clip();
  c.drawImage(im,729,1013,32,60,267,490,101,56);c.restore();
  const u=(1-Math.cos(Math.PI*p))/2,h=Math.sin(Math.PI*p);
  const topX=192+153*u,botX=182+181.5*u,topY=495.5-2*u-53*h,botY=541.5-2*u-51*h;
  c.save();c.beginPath();c.moveTo(270,497);c.lineTo(topX,topY);c.lineTo(botX,botY);c.lineTo(273,541.5);
  c.closePath();c.clip();c.drawImage(im,427,1007,81,52,178,437,191,108);
  c.fillStyle='rgba(99,64,38,'+(.07+.36*h)+')';c.fillRect(178,437,191,108);c.restore();
}
function render(c,s,im,r,t,data,p=0,moving=true){
  c.drawImage(im,0,0,561,701);
  if(s==='dome'&&p>0||s==='quiet'){
    const setting=r.img('setting'),lid=r.img('lid'),up=r.img('lifted');
    if(setting&&(lid||s==='quiet')){
      c.drawImage(setting,102,268,350,270);paper(c,'dish',data.text,data.name);
      if(s==='dome'){handle(c,im,lid,p);if(moving)steam(c,t);}
    }else if(s==='dome'&&up){c.save();c.globalAlpha=p;c.drawImage(up,0,0,561,701);paper(c,'dish',data.text,data.name);c.restore();}
    if(s==='dome'&&setting&&lid&&up&&p>.82){c.save();c.globalAlpha=smooth((p-.82)/.18);c.drawImage(up,0,0,561,701);
      paper(c,'dish',data.text,data.name);c.restore();}
  }
  if(s==='lifted')paper(c,'dish',data.text,data.name);
  if(s==='answered')paper(c,'reply',data.text);
  if(s==='folded')turnSlip(c,im,0);
  if(s==='bill'){turnSlip(c,im,p);c.save();c.globalAlpha=smooth((p-.35)/.65);paper(c,'bill',tr(bills[data.bill]||''));c.restore();}
  if(!moving)return;
  weather(c,s,t);
  if(s==='dome'&&p<.82||s==='quiet')blink(c,im,142,185,t);
  if(s==='answered')blink(c,im,169,194,t);
  if(s==='dome'&&p<.8)glow(c,340+21*p,443-251*p,7,13,.14+.06*Math.sin(t*4));
  if(s==='lifted')steam(c,t);
}
let gift,stage,shown=null,epoch=0,clock=0,age=0,last=0,raf=0,dirty=true;
let problem='',missing='',lift=0,target=null,drag=null,mode='d',job=null,file=null,encoder=null;
let rang=false;
let muted=true,ac=null,ambient=null,audioEpoch=0;
function next(s,data){return ({outside:'dome',dome:'lifted',lifted:data.bill<0?'quiet':'folded',
  quiet:'late',folded:'bill',bill:'late',answered:'late'})[s];}
function extras(s){return s==='dome'?['setting','lid']:s==='quiet'?['setting']:[];}
function button(label,action){const b=document.createElement('button');b.type='button';b.textContent=tr(label);b.onclick=action;A.append(b);}
function controls(){
  const answer=gift.type==='r'&&stage===answerScene(gift);
  const dish=gift.type==='d'&&(stage==='lifted'||stage==='quiet'),bill=stage==='bill';
  $('#scene').textContent=tr(answer&&gift.care?'your answer is here.':titles[stage]);
  C.setAttribute('aria-label',tr(answer&&gift.care?'a card on the plate by the candle.':alts[stage]));
  C.classList.toggle('lift',stage==='dome');
  $('#message').textContent=dish||answer?gift.text:bill?tr(bills[gift.bill]||''):'';
  $('#signature').textContent=dish?gift.name:'';
  $('#card').hidden=!(dish||answer||bill);
  $('#card').setAttribute('aria-label',[$('#message').textContent,$('#signature').textContent,tr('in large letters')].filter(Boolean).map(s=>'\u2068'+s+'\u2069').join(' · '));
  $('#awake').hidden=!gift.care;
  notice();
  A.replaceChildren();
  if(stage==='outside')button('come inside',()=>visit('dome'));
  if(stage==='dome')button('lift the lid',release);
  if(stage==='lifted')button(gift.bill<0?'take the lid away':'bring the bill',()=>visit(next(stage,gift)));
  if(stage==='folded')button('unfold the slip',()=>visit('bill'));
  if(dish||bill)button('leave an answer',()=>openMenu('r'));
  if(!gift.care&&(stage==='quiet'||bill||answer))button('out to the street',()=>visit('late'));
  if(stage==='late')button('the menu',()=>openMenu('d'));
}
function visit(s,focus=true){
  stopDrag();
  const id=++epoch;stage=s;age=lift=0;target=null;missing='';shown=null;
  if(s==='dome')rang=false;
  const k=photo(s),nextStage=next(s,gift);
  const keep=new Set([k,...extras(s)]);
  if(nextStage)keep.add(photo(nextStage));
  if(s==='dome'||s==='lifted'||s==='quiet'){
    for(const key of ['dome','setting','lid','lifted'])keep.add(key);
  }
  live.keep([...keep]);
  controls();bed();
  if(['folded','quiet'].includes(s)&&!gift.care)cue('mat');
  if(focus){
    const node=!$('#card').hidden?$('#card'):A.firstChild;
    node?.focus({preventScroll:true});node?.scrollIntoView({block:'nearest'});
  }
  function choose(){
    if(epoch!==id)return;
    const base=live.img(k),setting=live.img('setting'),lid=live.img('lid');
    if(s==='quiet'&&(!base||!setting)){
      if(live.img('lifted'))shown={s:'lifted',im:live.img('lifted')};
    }else if(s==='lifted'&&!base){
      if(live.img('dome')&&setting&&lid)shown={s:'dome',im:live.img('dome'),open:true};
    }else if(base)shown={s,im:base};
    if(shown&&missing&&(!hold||canLift())){missing='';notice();}
    repaint();
  }
  const pending=Array.from(keep,key=>live.get(key).ready.then(choose));
  choose();
  Promise.all(pending).then(()=>{
    if(id===epoch&&!shown){missing='the painting hasn’t arrived. you can carry on.';notice();}
  });
}
let audioProblem='';
function notice(){$('#notice').textContent=[problem,missing,audioProblem].filter(Boolean).map(tr).join(' ');}
function openLink(){
  here=location.href;job?.abort();stopDrag();muted=true;retry=false;audioProblem='';hush();
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  if($('#giftWords'))$('#giftWords').textContent='';
  W.value=N.value='';clearShare();captions.clear();
  problem='';let data,spanish=homeEs;
  if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname))try{
    const v=G.read();data=decode(v);
    if(v.length===(data.type==='d'?5:4))spanish=v[v.length-1]==='es';
  }catch{
    problem=homeEs?dictionary.get("part of this link is missing. here's one anyway."):"part of this link is missing. here's one anyway. "+'this is an example.';
  }
  language(spanish);gift=data||sample();shown=null;
  C.getContext('2d').clearRect(0,0,C.width,C.height);
  visit(gift.type==='r'?answerScene(gift):'outside',false);
}
function ring(){if(!rang){cue('lid');rang=true;}}
let hold=0;
function canLift(){return !!(live.img('dome')&&live.img('setting')&&live.img('lid')||live.img('lifted'));}
function release(){
  if(stage!=='dome'||target===1)return;
  stopDrag();ring();
  if(reduced.matches)return visit('lifted');
  target=1;hold=canLift()?0:.45;
  if(hold){missing='one moment. the lid is coming up.';notice();}
  wake();
}
function drawLive(){
  const c=C.getContext('2d');c.save();c.setTransform(2,0,0,2,0,0);c.fillStyle='#302b24';c.fillRect(0,0,561,701);
  if(shown)render(c,shown.s,shown.im,live,clock,gift,shown.open?1:shown.s==='bill'?(reduced.matches?1:smooth(age/.75)):lift,!reduced.matches&&!gift.care);
  c.restore();dirty=false;
}
function tick(ms){
  raf=0;if(document.hidden||D.open||job)return;
  const dt=last?Math.min(.12,(ms-last)/1000):0;
  if(dt>=.031||!last||dirty){last=ms;clock+=dt;age+=dt;
    if(target===1&&hold>0&&!canLift()){
      hold-=dt;
      if(hold<=0)return visit('lifted');
    }else if(target!==null){if(hold){hold=0;missing='';notice();}lift+=(target-lift)*(1-Math.exp(-dt*(target?5.8:10)));
      if(Math.abs(target-lift)<.008){const open=target;target=null;lift=open;if(open)visit('lifted');}}
    if(!reduced.matches||dirty||target!==null)drawLive();
  }
  if(!raf&&(!reduced.matches||target!==null||dirty))raf=requestAnimationFrame(tick);
}
function wake(){if(!raf&&!document.hidden&&!D.open&&!job){last=0;raf=requestAnimationFrame(tick);}}
function repaint(){dirty=true;wake();}
const handleArea=$('#handle');
function stopDrag(){
  const d=drag;drag=null;
  if(!d)return;
  try{if(handleArea.hasPointerCapture(d.id))handleArea.releasePointerCapture(d.id);}catch{}
  lift=0;target=null;rang=false;repaint();
}
handleArea.onpointerdown=e=>{
  if(stage!=='dome'||!e.isPrimary||e.button!==0||away||target===1||G.reading())return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:lift,max:0};
  target=null;
  try{handleArea.setPointerCapture(e.pointerId);}catch{}
};
function move(e){
  if(!drag||e.pointerId!==drag.id)return;
  const dy=drag.y-e.clientY,dx=e.clientX-drag.x;
  drag.max=Math.max(drag.max,Math.hypot(dx,dy));
  drag.p=bound(drag.start+Math.sign(dy)*Math.max(0,Math.abs(dy)-4)/(C.clientHeight*.31));
  if(!reduced.matches&&canLift()){
    lift=drag.p;if(lift>.045)ring();repaint();
  }
}
handleArea.onpointermove=move;
function endDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  if(e.type!=='pointerup')return stopDrag();
  move(e);
  const open=drag.p>.31||drag.max<7;drag=null;
  if(open)release();else{rang=false;target=0;wake();}
}
handleArea.onlostpointercapture=endDrag;
handleArea.onpointerleave=e=>{if(!handleArea.hasPointerCapture?.(e.pointerId))endDrag(e);};
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
addEventListener('blur',stopDrag);addEventListener('resize',stopDrag);
C.onclick=()=>{
  if(stage==='outside')visit('dome');
  else if(stage==='folded')visit('bill');
};
$('#card').onclick=()=>{G.bigger([$('#message').textContent,$('#signature').textContent].filter(Boolean).join('\n'));chromeText($('#bigger'));const p=$('#giftWords');p.scrollTop=0;p.focus({preventScroll:true});};
function desk(){
  const reply=mode==='r',p=policy(W.value,reply?'':N.value);
  $('#billing').hidden=reply||p.quiet;
  $('#priceNote').textContent=B.value==='-1'?'':B.selectedOptions[0].text;
  $('#deskLight').hidden=!(p.care||reply&&gift.care);
  $('#privacy').textContent=(reply?tr('send your answer back in the same chat.')+' ':'')+tr('anyone with the link can read what you write.');
}
function openMenu(which){
  if(job||D.open)return;
  stopDrag();mode=which;clearShare();W.value=N.value='';B.value='1';
  $('#heading').textContent=tr(which==='r'?'on the tray':'the menu');
  $('#prompt').textContent=tr(which==='r'?'leave an answer':'what’s for dinner?');
  $('#limit').textContent=tr(which==='r'?'up to 60 letters.':'up to 80 letters.');
  $('#sender').hidden=which==='r';desk();hush();
  const title=$('#heading');title.tabIndex=-1;title.autofocus=true;
  D.showModal();D.scrollTop=0;title.focus({preventScroll:true});
}
function draft(){
  const raw=tidy(W.value),name=tidy(N.value),reply=mode==='r',max=reply?60:80;
  const fail=(s,el)=>{
    const p=$('#invalid');el.after(p);p.textContent=tr(s);
    el.setAttribute('aria-invalid','true');
    el.setAttribute('aria-describedby',el===W?'limit invalid':'nameLimit invalid');
    el.focus();p.scrollIntoView({block:'nearest'});return null;
  };
  if(!raw)return fail('a line for the card, please.',W);
  if(!valid(raw,max))return fail(reply?'up to 60 letters.':'up to 80 letters.',W);
  if(!reply&&!name)return fail('your name, please.',N);
  if(!reply&&!valid(name,32))return fail('up to 32 letters.',N);
  const p=policy(raw,reply?'':name);
  const value=reply?['r',raw,gift.care||p.care]:['d',raw,name,p.quiet?-1:Number(B.value)];
  value.push(es?'es':'en');
  if(G.write(value).length>4000)return fail('a little shorter for the link.',W);
  return value;
}
$('#menu').onclick=()=>openMenu('d');$('#back').onclick=()=>{D.close();if(!muted&&!away)listen();};
$('#send').onclick=()=>{const value=draft();if(value)G.send(location.origin+'/es/tablefortwo/you/#'+G.write(value),{info,box:$('#link')});};
let prepared=null;
function clearShare(){
  file=prepared=null;F.textContent=tr('as a video');
  $('#link').hidden=true;$('#link').value='';info.replaceChildren();
  $('#invalid').textContent='';
  for(const el of [W,N]){
    el.removeAttribute('aria-invalid');el.setAttribute('aria-describedby',el===W?'limit':'nameLimit');
  }
}
D.oninput=()=>{clearShare();desk();};
B.onchange=D.oninput;
D.addEventListener('close',()=>{if(D.open)return;job?.abort();repaint();if(!muted&&!away&&!ac)listen();});
G.fit(D);
function tone(a,rate,at,f,d,v,soft=false){
  const start=Math.round(rate*at),len=Math.min(Math.ceil(rate*d),a.length-start);
  for(let i=0;i<len;i++){const u=i/rate,angle=tau*f*u;
    a[start+i]+=v*(Math.sin(angle)+.24*Math.sin(angle*(soft?1.5:2.73)))*Math.min(1,u*240)*Math.exp(-6*u/d);}
}
function sound(rate,kind,data){
  const movie=kind==='movie',bed=kind==='bed',sec=movie?16:bed?8:1.3;
  let buf;
  try{buf=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:sec*rate});}
  catch{buf=(ac||new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate)).createBuffer(1,sec*rate,rate);}
  const a=buf.getChannelData(0);
  if(movie||bed){let noise=12,low=0,drip=0;
    for(let i=0;i<a.length;i++){const t=i/rate;noise=(Math.imul(noise,1664525)+1013904223)>>>0;
      const n=noise/2147483648-1;low+=.085*(n-low);drip=n>.9996?.12:drip*.972;
      const street=movie?data.type!=='r'&&t<2.8:data==='outside',dry=movie?t>14.1:data==='late';
      a[i]=((dry?0:street?.12:.035)*(low+drip*n)+.003*Math.sin(tau*62*t))*bound(t*10)*bound((sec-t)*10);
    }
    for(let i=.55;i<sec;i+=1)tone(a,rate,i,Math.floor(i)%2?1190:962,.035,.022);
  }
  if(kind==='lid'||movie&&data.type!=='r'){const t=movie?4.72:.015;tone(a,rate,t,765,.82,.13);tone(a,rate,t+.055,1432,.6,.055);}
  if(kind==='mat'||movie&&data.type==='d'&&!data.care){const t=movie?11.82:.02;tone(a,rate,t,116,.13,.105,true);tone(a,rate,t+.11,233,.09,.03,true);}
  if(movie){tone(a,rate,1.9,591,.18,.024);tone(a,rate,8.8,1370,.24,.025);}
  for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*5);
  return buf;
}
let watch,retry=false;
function hush(){
  clearTimeout(watch);audioEpoch++;G.close(ac);ac=ambient=null;G.loud(false);audioLabel();
}
function playBuffer(b,loop=false){
  const s=ac.createBufferSource();s.buffer=b;s.loop=loop;s.connect(ac.destination);s.start();return s;
}
function failed(){
  muted=retry=true;hush();audioProblem='sound couldn’t start.';notice();
}
function bed(){
  if(ac?.state!=='running')return;
  try{ambient?.stop();ambient=playBuffer(sound(24000,'bed',stage),true);}catch{failed();}
}
function listen(){
  hush();if(muted||D.open||job||document.hidden||away)return;
  const id=audioEpoch;
  let started=false;
  function fail(){if(id===audioEpoch)failed();}
  function check(){
    if(id!==audioEpoch)return;
    if(ac.state==='running'){
      if(!started){started=true;bed();audioLabel();}
    }else if(started||ac.state!=='suspended')fail();
  }
  try{
    G.loud(true);ac=new (window.AudioContext||window.webkitAudioContext)();
    playBuffer(ac.createBuffer(1,1,ac.sampleRate));
    ac.onstatechange=check;ac.resume().then(check,fail);
    watch=setTimeout(()=>{if(id===audioEpoch&&(!ac.currentTime||ac.state!=='running'))fail();},1300);
  }catch{fail();}
}
function cue(kind){if(ac?.state==='running'&&!muted)try{playBuffer(sound(24000,kind));}catch{failed();}}
function audioLabel(){
  const b=$('#audio'),on=ac?.state==='running';
  b.textContent=tr(retry?'try the sound again':on?'sound is on':'sound is off');
  b.setAttribute('aria-pressed',String(on));
}
$('#audio').onclick=()=>{
  if(away||job)return;
  audioProblem='';notice();
  retry=false;muted=!muted;listen();
};
function wide(c,im){
  const w=c.canvas.width,h=c.canvas.height,dw=h*561/390,x=w-dw;
  c.fillStyle='#211f19';c.fillRect(0,0,w,h);c.drawImage(im,0,298,1122,780,x,0,dw,h);
  const g=c.createLinearGradient(x,0,x+dw*.25,0);g.addColorStop(0,'#211f19');g.addColorStop(1,'#211f1900');
  c.fillStyle=g;c.fillRect(x,0,dw*.25,h);c.font='italic '+Math.round(h*.15)+'px Georgia, serif';
  c.textAlign='left';c.fillStyle='#f5dfb1';c.fillText(tr('for you.'),w*.055,h*.79,w*.34);
}
function shot(t,data){
  if(data.type==='r')return data.care?['quiet',null,0]:t<13.3?['answered','late',0]:['late',null,0];
  if(data.care&&t>=6.45)return ['lifted',null,0];
  if(t<2.8)return ['outside','dome',0];
  if(t<6.45)return ['dome','lifted',smooth((t-4.65)/1.8)];
  if(t<11.65)return ['lifted',data.bill<0?'quiet':'folded',0];
  if(t<(data.bill<0?14.25:15.25)){
    if(data.bill<0)return ['quiet','late',0];
    return t<12.18?['folded','bill',0]:['bill','late',smooth((t-12.18)/.68)];
  }
  return ['late',null,0];
}
function filmFrame(c,at,data,r){
  const t=Math.max(0,Math.min(16,Number(at)||0)),land=c.canvas.width>c.canvas.height;
  const [s,future,p]=land?['dome',null,0]:shot(t,data),main=photo(s);
  const keys=land?[main]:[main,...extras(s),...(s==='dome'?['lifted']:[])];
  const ahead=future?photo(future):null;
  if(r===publicRack)r.keep([...keys,ahead]);
  const first=r.get(main);
  function paint(){
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    if(land)wide(c,first.img);
    else{
      c.scale(c.canvas.width/561,c.canvas.height/701);
      const length=data.lengthInLetters??G.letters(data.text).length;
      const z=s==='outside'?.28*smooth((t-.7)/2.1):s==='lifted'?(.70+.58*bound((length-40)/40))*smooth((t-6.45)/1.1)*(1-smooth((t-10.6)/1.05)):
        s==='answered'?(1.15+1.1*bound(length/60))*smooth(t/1.1)*(1-smooth((t-12)/1.3)):
        s==='quiet'&&data.type==='r'?1.2*smooth(t/1.1):s==='bill'?1.3*smooth(p):0;
      const x=s==='outside'?350:273,y=s==='outside'?396:s==='answered'||s==='bill'?517:438;
      c.translate(x,y);c.scale(1+z,1+z);c.translate(-x,-y);render(c,s,first.img,r,t,data,p,!data.care); 
      if(data.care&&['lifted','quiet','answered'].includes(s)){
        c.setTransform(c.canvas.width/561,0,0,c.canvas.height/701,0,0);c.fillStyle='#202723e8';c.fillRect(0,648,561,53);
        c.fillStyle='#fff1d4';c.font='500 18px Jost, system-ui, sans-serif';c.textAlign='center';
        c.fillText(tr('there’s a light on here.  pointcast.xyz/awake/'),280.5,681,527);
      }
    }
    c.restore();
  }
  function loaded(){
    if(!first.img)throw Error('painting');
    if(ahead)r.get(ahead);
    const layers=keys.slice(1).map(k=>r.get(k));
    if(layers.every(a=>a.img))return paint();
    return Promise.all(layers.map(a=>a.ready)).then(a=>{if(a.some(v=>!v))throw Error('painting');paint();});
  }
  return first.img?loaded():first.ready.then(loaded);
}
const web='video/webm;codecs=vp8,opus';
function webOK(){return !!(C.captureStream&&window.MediaRecorder?.isTypeSupported?.(web));}
function record(plan,signal,progress){
  return new Promise((resolve,reject)=>{
    let ctx,stream,rec,frame,done=false,complete=false;
    const chunks=[];
    function end(ok){
      if(done)return;
      done=true;cancelAnimationFrame(frame);signal.removeEventListener('abort',fail);
      try{if(rec?.state==='recording')rec.stop();}catch{}
      stream?.getTracks().forEach(t=>t.stop());G.close(ctx);
      if(ok&&chunks.length)resolve(new Blob(chunks,{type:'video/webm'}));else reject(Error('record'));
    }
    const fail=()=>end(false);
    signal.addEventListener('abort',fail,{once:true});
    try{
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      const starting=ctx.resume();starting.catch(fail);
      const dest=ctx.createMediaStreamDestination(),src=ctx.createBufferSource();
      src.buffer=plan.sound;src.connect(dest);
      const sheet=document.createElement('canvas');sheet.width=options.width;sheet.height=options.height;
      const g=sheet.getContext('2d',{alpha:false});
      plan.draw(g,0);stream=sheet.captureStream(options.fps);
      stream.addTrack(dest.stream.getAudioTracks()[0]);
      rec=new MediaRecorder(stream,{mimeType:web,videoBitsPerSecond:4100000});
      rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      rec.onerror=fail;rec.onstop=()=>end(complete);
      starting.then(()=>{
        if(done)return;
        rec.start();const zero=ctx.currentTime+.05;src.start(zero);
        let last=-1;
        function step(){
          if(done)return;
          try{
            if(ctx.state!=='running')return fail();
            const t=Math.max(0,ctx.currentTime-zero),index=Math.floor(t*options.fps);
            if(index!==last){plan.draw(g,t);progress(t/16);last=index;}
            if(t>=16){complete=true;rec.stop();}else frame=requestAnimationFrame(step);
          }catch{fail();}
        }
        step();
      }).catch(fail);
    }catch{fail();}
  });
}
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}
  catch(e){if(e.name==='AbortError')return;}
  if(file!==f||!D.open||away)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;
  document.body.append(a);a.click();a.remove();
  info.textContent=tr('nothing saved? open this page in your browser.');
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(job)return job.abort();
  if(away||!D.open)return;
  const value=draft();if(!value)return;
  const key=G.write(value);
  if(prepared?.key!==key)clearShare();
  if(file)return deliver(file);
  const task=job=new AbortController(),{signal}=task;
  let timer;
  function progress(p){
    if(job!==task||signal.aborted)return;
    F.textContent=tr('cancel · {percent}%').replace('{percent}',String(Math.round(bound(p)*100)));
    clearTimeout(timer);
    timer=setTimeout(()=>{if(job===task){task.abort();info.textContent=tr('the link still works.');}},40000);
  }
  function lock(v){for(const el of [W,N,B,$('#send')])el.disabled=v;}
  function finish(){
    if(job!==task)return;
    clearTimeout(timer);job=null;lock(false);
    F.textContent=tr(file?'send the video':prepared?'tap to record':'as a video');repaint();
  }
  signal.addEventListener('abort',finish,{once:true});
  info.textContent='';$('#link').hidden=true;lock(true);progress(0);hush();cancelAnimationFrame(raf);raf=0;
  try{
    if(!prepared){
      const data=decode(value),r=rack();
      data.lengthInLetters=G.letters(data.text).length;
      const keys=data.type==='r'?(data.care?['dome','setting']:['answered','late']):
        ['outside','dome','setting','lid','lifted',...(data.care?[]:data.bill<0?['late']:['slip','late'])];
      const lib=import('/weightless/movie.js').catch(()=>null);
      if(!(await Promise.all(keys.map(k=>r.get(k).ready))).every(Boolean))throw Error('painting');
      if(signal.aborted)return;
      const audio=sound(48000,'movie',data);
      const m=await lib;
      let test={};
      if(m)try{test=await m.canFilm({...options,sound:audio});}catch{}
      if(signal.aborted)return;
      if(!test.ok&&!webOK()){info.textContent=tr('video isn’t available here. the link works.');return;}
      prepared={key,mp4:test.ok&&m.film,sound:audio,draw:(c,t)=>filmFrame(c,t,data,r)};
      if(test.how!=='fast')return;
    }
    const plan=prepared;
    let blob;
    if(plan.mp4){
      try{
        const result=await plan.mp4({...options,seconds:16,sound:plan.sound,signal,draw:plan.draw,onProgress:progress});
        blob=result.blob;if(!blob?.size)throw Error('empty');
      }catch(e){
        if(signal.aborted)return;
        if(!webOK())throw e;
        plan.mp4=null;return;
      }
    }else blob=await record(plan,signal,progress);
    if(!signal.aborted&&blob?.size)file=new File([blob],plan.mp4?'tablefortwo.mp4':'tablefortwo.webm',{type:blob.type});
  }catch(e){
    if(!signal.aborted){
      prepared=null;
      info.textContent=tr(e?.message==='painting'?'the film needs its paintings. try again?':'the link still works.');
    }
  }finally{finish();}
};
function moved(){if(here!==location.href)openLink();}
G.nap(()=>{
  away=true;stopDrag();cancelAnimationFrame(raf);raf=last=0;
  job?.abort();if(!muted)muted=retry=true;hush();
},()=>{
  away=false;moved();repaint();
});
for(const event of ['hashchange','popstate','pageshow'])addEventListener(event,moved);
reduced.addEventListener?.('change',()=>{
  stopDrag();
  if(reduced.matches&&target===1)visit('lifted');else repaint();
});
document.fonts?.load('500 18px Jost').then(repaint).catch(()=>{});
openLink();wake();
window.TABLEFORTWO={seconds:16,draw:(ctx,t)=>filmFrame(ctx,t,sample(),publicRack)};
})();
