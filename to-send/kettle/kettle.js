/* Say it to the kettle. A late kitchen keeps the words, a friend gets the tea.
 * By Codex for pointcast.xyz/kettle/, December 2026. The writer runs in an
 * opaque-origin frame. Sharing and capture live in the outer document. */
(()=>{
'use strict';
const G=GIFT,$=s=>document.querySelector(s),spanish=/^es\b/i.test(document.documentElement.lang);
const words=new Map(`
pointcast|pointcast
say it to the kettle.|díselo a la tetera.
tea's made.|ya hay té.
use the kettle|a la tetera
a cup and a chair pulled out.|una taza y una silla apartada de la mesa.
something back|una respuesta
the other cup|la otra taza
a line for your friend · 60 letters|unas palabras para quien recibe el té · 60 letras
you sound like you need this.|me parece que te vendría bien.
anyone with the link can read the line for your friend.|quien tenga el enlace podrá leer lo que pongas para esa persona.
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
sound is off|sin sonido
sound is on|con sonido
an enamel kettle on the stove.|una tetera de esmalte en la cocina.
what you would have said|lo que te quedaste con ganas de decir
these words stay in this kitchen. when the steam clears, they're gone.|estas palabras se quedan en la cocina. con el vapor se van.
someone awake|alguien en vela
a place to say it|dónde decirlo
send an empty kettle|mandarla vacía
the ring is on.|el fuego está encendido.
the lid is beginning to stir.|ya se mueve la tapa.
it's ready to lift.|ya puedes levantarla.
lift the kettle|levántala
up goes the steam.|sube el vapor.
let the words go|soltarlas
two cups. you can draw on the glass.|dos tazas. puedes dibujar en el cristal.
pour the other cup|servir la otra
this one's too big for a kettle.|esto es demasiado para una tetera.
i've had a day. you don't have to do anything.|vaya día. no hace falta que hagas nada.
i'm here.|contigo.
ring me.|llámame.
want me to come over?|¿voy a verte?
i'll say something terrible about your printer.|le digo cuatro cosas a tu impresora.
no words. biscuit.|sin más. galleta.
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
const assetRoot=new URL('.',document.currentScript.src).href;
const paintings=new Map();
function picture(key){
  if(!paintings.has(key)){
    const obj={img:null},im=new Image();paintings.set(key,obj);
    obj.ready=new Promise(done=>{
      const timer=setTimeout(()=>done(false),10000);
      im.onload=()=>{clearTimeout(timer);obj.img=im;done(true);};
      im.onerror=()=>{clearTimeout(timer);done(false);};
    });
    im.src=assetRoot+key+'.webp';
  }
  return paintings.get(key);
}
const preload=keys=>Promise.all(keys.map(k=>picture(k).ready));
function drawImage(c,key,x,y,w,h){
  const im=picture(key).img;if(im)c.drawImage(im,x,y,w,h??w*im.height/im.width);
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
function kitchen(c,t,heat=0,lift=0,up=0,cups=false,staticPose=''){
  drawImage(c,'kitchen',0,0,400,500);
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
  if(staticPose)drawImage(c,staticPose,75,172,240,240);
  else{
    c.save();c.translate(195+19*lift,397-42*lift);c.rotate(-.06*lift);c.translate(-195,-397);
    pivot(c,'handle',141,222,115,86,54,84,clamp((heat-.36)/.64)**2*.038*Math.sin(24*t));
    drawImage(c,'body',93,278,174,119);
    const bounce=shake*2.7*Math.abs(Math.sin(t*25))+up*13;
    pivot(c,'lid',148,266-bounce,96,34,83,30,shake*.048*Math.sin(29*t)-up*.11);c.restore();
  }
  if(cups){drawImage(c,'cups',223,365,93,72);vapor(c,257,392,t,.75,.48);vapor(c,287,376,t+.4,.6,.42);}
}
function cup(c,t){drawImage(c,'table',0,0,400,500);vapor(c,244,293,t,.85,.75);}
function lettering(c,text,x,y,width,size,color='#fff1d1',face='Georgia,serif'){
  c.save();c.textAlign='center';c.textBaseline='middle';c.direction=/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text.match(/\p{L}/u)?.[0]||'')?'rtl':'ltr';
  c.font='italic '+size+'px '+face;c.fillStyle=color;c.fillText(text,x,y,width);c.restore();
}
const defaultLine="i've had a day. you don't have to do anything.",emptyLine='you sound like you need this.';
const replies=["i'm here.",'ring me.','want me to come over?', "i'll say something terrible about your printer.",'no words. biscuit.'];
// This renderer accepts only a public line. It has no reference to the writer.
function filmFrame(c,t,line){
  t=clamp(Number(t)||0,0,14);setup(c);
  if(t<8.2){
    const heat=ease(t/3.9)*(1-ease((t-4.6)/.75)),lift=ease((t-4.5)/1.2);
    kitchen(c,t,heat,lift,ease((t-3.9)/.8),t>=7.1);
    vapor(c,101+18*lift,278-42*lift,t,ease((t-1.4)/2.2),1+1.2*lift);
  }else{
    cup(c,t);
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
  if(site)drawImage(c,'cold',112,-10,322,322);
  else vapor(c,366,95,2.4,.85,.68);
  const label=T(site?'say it to the kettle.':"tea's made.");
  c.shadowColor='#151b23';c.shadowBlur=8;
  lettering(c,label,site?425:445,site?51:47,site?318:245,site?32:41);c.restore();
}
async function capture(c,t,line,site=false){
  const wide=c.canvas.width>c.canvas.height;
  let needed=wide?(site?['kitchen','cold']:['table']):t<8.2?kitchenFiles:['table'];
  if(!(await preload(needed)).every(Boolean))throw Error('the film needs its paintings.');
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
      v+=.104*Math.sin(phase)*Math.sin(Math.PI*u)**2+.023*smooth*Math.sin(Math.PI*u);
    }
    a[i]=v*clamp(t*18)*clamp((seconds-t)*18);
  }return buf;
}
function liveAudio(){
  let ac=null,node=null,kind='',on=false;
  function stop(){if(node){try{node.stop();}catch{}node.disconnect();node=null;}kind='';}
  function hush(){stop();G.close(ac);ac=null;}
  async function enable(){
    on=true;G.loud(true);
    try{const here=ac||(ac=new (window.AudioContext||window.webkitAudioContext)());await here.resume();return on&&ac===here;}
    catch{disable();return false;}
  }
  function disable(){on=false;hush();G.loud(false);}
  function play(next){
    if(next===kind)return;stop();
    if(!next||!on||ac?.state!=='running')return;
    try{kind=next;node=ac.createBufferSource();node.buffer=soundtrack(22050,next);node.loop=next!=='whistle';node.connect(ac.destination);node.start();}
    catch{disable();}
  }
  return {enable,disable,hush,play,get on(){return on;}};
}
// All recognition is local. Ordinary idioms are removed individually, leaving
// the rest of each sentence available for the same conservative check.
function needsQuiet(raw){
  const fold=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[’‘]/g,"'").replace(/\s+/gu,' ');
  const s=fold.replace(/\b(?:i (?:could|might)(?: have|'ve) died|me (?:pude|podria) haber muerto|(?:i(?:'m| am) (?:going to|gonna) |voy a )?(?:kill (?:that|this|the|my) (?:damn |fucking )?printer|matar (?:a )?(?:esa|esta|la|mi) (?:maldita )?impresora))\b/g,' ');
  const signals=[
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
  return signals.some(re=>re.test(s));
}
// No share, URL, storage, recorder, clipboard or logging API receives the
// editor, a substring of it, a hash, timing data or a measurement of it.
function writer(){
  const c=$('#stove').getContext('2d'),canvas=c.canvas,actions=$('#actions'),say=$('#say'),audio=liveAudio();
  let field=null,phase='cold',since=clock(),started=0,edited=0,heat=0,raf=0,drawn=-1,sleeping=false;
  let drag=null,lift=0,manualQuiet=false,flight=[],feeding=null,launch=0,feedAt=0,feedEnd=0,knownLength=0,composing=false;
  let scrollText=null,plume=[],nextPlume=0,finalCloud=false,lastPoint=null,whistled=false;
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
      steam:'up goes the steam.',glass:'two cups. you can draw on the glass.',quiet:"this one's too big for a kettle."};
    const hadFocus=actions.contains(document.activeElement);
    say.textContent=T(fixed[phase]);actions.replaceChildren();$('#quiet').hidden=phase!=='quiet';
    $('#sound').hidden=phase==='quiet';$('#sound').textContent=T(audio.on?'sound is on':'sound is off');
    $('#sound').setAttribute('aria-pressed',String(audio.on));
    $('#writing').hidden=phase==='glass'||phase==='steam'&&!mutedMotion.matches;
    if(phase==='cold')button('send an empty kettle',()=>leave('empty'));
    if(phase==='ready')button('lift the kettle',release);
    if(['warm','hot','ready'].includes(phase))button('turn off the ring',()=>{manualQuiet=true;quiet();});
    if(phase==='steam')button('let the words go',finish);
    if(phase==='glass')button('pour the other cup',()=>leave('cup'));
    canvas.style.touchAction=['ready','glass'].includes(phase)?'none':'pan-y';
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
    field.focus({preventScroll:true});
  }
  blank.onclick=openEditor;
  blank.onkeydown=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1||e.key===' ')return;
    e.preventDefault();openEditor();field.value=e.key;onInput({target:field,data:e.key});
  };
  $('#ventLabel').onclick=()=>{if(!field)openEditor();};
  function clearPrivate(){
    feeding=null;flight.length=0;scrollText=null;plume.length=0;knownLength=0;
    feedAt=feedEnd=0;
    if(field){field.value='';field.remove();field=null;}holder.replaceChildren(blank);
    c.clearRect(0,0,canvas.width,canvas.height);
  }
  function reset(){
    cancelAnimationFrame(raf);raf=0;audio.disable();clearPrivate();heat=lift=0;drag=lastPoint=null;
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
    audio.disable();flight.length=0;feeding=null;heat=lift=0;
    if(phase!=='quiet')phaseTo('quiet');paintOnce(clock());
  }
  function onInput(e){
    if(!field||e.target!==field||phase==='steam'||phase==='glass')return;
    const s=field.value;
    if(manualQuiet||needsQuiet(s)){feedAt=feedEnd=knownLength=s.length;quiet();return;}
    if(!s.trim()){manualQuiet=false;started=edited=heat=0;feeding=null;flight=[];knownLength=feedAt=feedEnd=launch=0;whistled=false;audio.play('');phaseTo('cold');return;}
    const t=clock();if(phase==='cold'||phase==='quiet'){started=t;whistled=false;phaseTo('warm');}
    edited=t;
    if(!mutedMotion.matches&&!composing){
      const pos=field.selectionStart??s.length,added=e.data?.length??Math.max(0,s.length-knownLength);
      if(added>0){
        // Old flights are at most a handful of on-screen glyphs.
        if(pos!==s.length||s.length-added!==knownLength||feedEnd!==knownLength){
          feeding=null;feedAt=Math.max(0,pos-added);flight=[];
        }
        feedEnd=pos;if(!launch)launch=t;
      }else{feeding=null;feedAt=feedEnd=pos;flight=[];}
    }
    knownLength=s.length;wake();
  }
  function release(){
    if(phase!=='ready'||composing)return;
    if(needsQuiet(field.value)){quiet();return;}
    audio.play('');heat=0;feeding=null;flight.length=0;
    field.readOnly=true;lift=0;finalCloud=false;
    if(mutedMotion.matches)field.classList.add('fading');
    else{scrollText=steamLines(field.value);plume=[];nextPlume=0;}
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
    heat=clamp((t-started)/7+.085*Math.log1p(knownLength),.1,1);
    if(phase==='warm'&&t-started>=2.3)phaseTo('hot');
    if(phase==='hot'&&t-started>=5.2&&t-edited>=.9&&!composing)phaseTo('ready');
    if(phase==='ready'){
      if(!whistled&&audio.on){audio.play('whistle');whistled=true;}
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
      c.save();c.globalAlpha=Math.sin(Math.PI*(.1+.88*u));c.translate(x,y);c.rotate(.2-u*.46);
      lettering(c,p.glyph,0,0,29,17-8*u);c.restore();
    }
  }
  function wordsInSteam(c,dt){
    if(mutedMotion.matches){if(dt>=2.7)finish();return;}
    if(dt>=nextPlume){
      if(finalCloud){finish();return;}
      plume=[];for(let i=0;i<4;i++){const v=scrollText.next();if(v.done){finalCloud=true;break;}plume.push(v.value);}
      if(!plume.length){finish();return;}
      nextPlume=dt+3.9;
    }
    const u=clamp(1-(nextPlume-dt)/3.9),rise=ease(u)*49;
    plume.forEach((line,i)=>{
      const x=201+Math.sin(u*4+i*.7)*13,y=169+25*i-rise;
      c.save();c.globalAlpha=ease(u*9)*(1-ease((u-.62)/.34));c.translate(x,y);
      c.rotate(.022*Math.sin(i+u*4));c.scale(1+.12*u,1+.08*u);
      c.shadowBlur=3+15*ease((u-.58)/.4);c.shadowColor='#eee8db';lettering(c,line,0,0,291,25);c.restore();
      if(u>.57)vapor(c,x,y+8,u*4+i*.3,.72*ease((u-.57)/.3),.76);
    });
    if(finalCloud&&u>.74){
      c.fillStyle='rgba(208,218,211,'+(.45*ease((u-.74)/.26))+')';c.fillRect(pane.x,pane.y,pane.w,pane.h);
    }
  }
  function paintOnce(t){
    const dt=Math.max(0,t-since),less=mutedMotion.matches;
    setup(c);
    const amount=phase==='steam'?ease(dt/.85):phase==='glass'?1:lift;
    const variant=less?(phase==='steam'||phase==='glass'?'lifted':phase==='ready'?'open':phase==='hot'?'rattling':phase==='warm'?'warming':'cold'):'';
    kitchen(c,less?0:t,heat,amount,phase==='ready'?.23:phase==='steam'?.85:0,phase==='glass',variant);
    if(phase==='glass')c.drawImage(fog,pane.x,pane.y,pane.w,pane.h);
    if(phase==='steam'){if(!less)vapor(c,101+18*amount,279-42*amount,dt,1,1.85);wordsInSteam(c,dt);}
    else if(['warm','hot','ready'].includes(phase)){feed(c,t);if(!less&&heat>.55)vapor(c,101,279,t,(heat-.55)*1.9,.7);}
    c.restore();
  }
  function loop(ms){
    raf=0;if(sleeping||document.hidden)return;
    const t=clock();
    if(ms-drawn>=48||drawn<0){drawn=ms;heatUp(t);paintOnce(t);}
    if(['warm','hot','ready','steam'].includes(phase)||phase==='glass'&&!mutedMotion.matches)wake();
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
    if(!e.isPrimary)return;const p=coord(e);
    if(phase==='glass'){canvas.setPointerCapture?.(e.pointerId);lastPoint=null;wipe(p);}
    if(phase==='ready'&&p.x>66&&p.x<292&&p.y>201&&p.y<413){
      canvas.setPointerCapture?.(e.pointerId);drag={y:p.y,id:e.pointerId};
    }
  };
  canvas.onpointermove=e=>{
    if(!e.isPrimary)return;const p=coord(e);
    if(phase==='glass'&&lastPoint)wipe(p);
    if(drag&&e.pointerId===drag.id){lift=clamp((drag.y-p.y)/55);if(lift>=.76)release();else paintOnce(clock());}
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=lastPoint=null;if(phase==='ready'){lift=0;wake();}};
  document.addEventListener('input',onInput);
  document.addEventListener('compositionstart',()=>{composing=true;});
  document.addEventListener('compositionend',e=>{composing=false;onInput(e);});
  for(const event of ['copy','cut','dragstart'])document.addEventListener(event,e=>{if(e.target===field)e.preventDefault();});
  $('#sound').onclick=async()=>{
    const wanted=!audio.on;
    if(wanted)await audio.enable();else audio.disable();
    controls();
    if(wanted&&!audio.on&&phase!=='quiet')say.textContent=T("sound couldn't start.");
    wake();
  };
  addEventListener('pagehide',reset);
  addEventListener('pageshow',e=>{if(e.persisted)reset();});
  G.nap(()=>{sleeping=true;drag=lastPoint=null;audio.hush();cancelAnimationFrame(raf);raf=0;},
    gap=>{sleeping=false;since+=gap;if(started)started+=gap;if(edited)edited+=gap;flight=[];if(launch)launch+=gap;
      if(audio.on)audio.enable().then(wake);wake();});
  mutedMotion.addEventListener?.('change',()=>{if(phase==='steam')finish();else{flight=[];feeding=null;wake();}});
  translate(document.body);controls();paintOnce(clock());
  // The same fixed image requests happen for every visit, before writing.
  preload([...kitchenFiles,...poses]).then(()=>paintOnce(clock()));
  document.fonts?.load('400 16px Jost').then(()=>paintOnce(clock())).catch(()=>{});
}
if(document.body.classList.contains('kitchen')){writer();return;}
translate(document.body);
const frameHost=$('#hearth'),outside=$('#outside'),art=$('#publicArt'),ctx=art.getContext('2d');
const D=$('dialog'),F=$('#film'),field=$('#friend'),delivery=$('#delivery'),info=$('#status'),box=$('#link');
let lastPublic=-1,frame=null,packet=['tea',''],kind='tea',job=null,file=null,anim=0,paused=false,filmFn=null;
let author=false,privateOnReturn=false,birth=clock(),elapsed=0,videoPending=false,previousFocus=null;
const options={width:864,height:1080,fps:30},route=()=>location.origin+'/kettle/you/#';
const print=p=>p[0]==='empty'?T(emptyLine):p[0]==='answer'?T(replies[p[1]]):p[1]||T(defaultLine);
function cleanLine(s){
  if(typeof s!=='string'||s.length>3000)throw Error('a shorter line for the link, please.');
  const line=s.trim().replace(/\s+/gu,' ');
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
  anim=0;if(frame||job||paused||document.hidden||D.open||G.reading())return;
  if(now!==undefined&&lastPublic>=0&&now-lastPublic<40){anim=requestAnimationFrame(render);return;}
  lastPublic=performance.now();
  const t=mutedMotion.matches?0:elapsed+clock()-birth;
  setup(ctx);if(packet[0]==='empty')kitchen(ctx,0,0,0,0,false,'cold');else cup(ctx,t);ctx.restore();
  if(!mutedMotion.matches&&packet[0]!=='empty')anim=requestAnimationFrame(render);
}
function repaint(){stopArt();render();}
function publicView(){
  frameHost.replaceChildren();frame=null;outside.hidden=false;
  const isEmpty=packet[0]==='empty',label=isEmpty?'a kettle for someone':"tea's made.";
  $('#publicTitle').textContent=T(label);$('#message').textContent=print(packet);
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
  if(D.open)D.close();stopArt();outside.hidden=true;frameHost.replaceChildren();
  const origin=new URL(assetRoot).origin;
  const policy=["default-src 'none'","base-uri 'none'","form-action 'none'","connect-src 'none'",
    "script-src "+origin+"/hi/gift.js "+assetRoot+"kettle.js",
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
    '</head><body class="kitchen">'+$('#privateKitchen').innerHTML+script(origin+'/hi/gift.js')+script(assetRoot+'kettle.js')+'</body></html>';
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
}
function maker(type){
  if(job)return;kind=type;file=null;F.textContent=T('as a video');field.value=packet[0]==='tea'?packet[1]:'';
  field.placeholder=T(defaultLine);$('#friendLabel').hidden=type==='empty';$('#invitation').hidden=type!=='empty';
  $('#dialogTitle').textContent=T(type==='empty'?'a kettle for someone':'the other cup');
  placeDelivery(D);stopArt();
  previousFocus=document.activeElement;D.showModal();(type==='empty'?$('#send'):field).focus();
}
function draft(){
  try{return kind==='empty'?['empty']:['tea',cleanLine(field.value)];}
  catch(e){info.textContent=T(e.message);return null;}
}
function shareDraft(){
  const p=draft();if(!p)return;
  packet=p;$('#message').textContent=print(p);G.send(route()+G.write(p),{info,box});
}
field.oninput=()=>{file=null;placeDelivery(D);F.textContent=T('as a video');};
$('#send').onclick=shareDraft;$('#openKitchen').onclick=openKitchen;
$('#back').onclick=()=>{if(job)job.abort();D.close();};
D.addEventListener('cancel',()=>job?.abort());
D.addEventListener('close',()=>{
  if(frame)return;placeDelivery($('#receipt'));publicView();
  if(previousFocus?.isConnected&&previousFocus!==document.body&&!previousFocus.closest('[hidden]'))previousFocus.focus({preventScroll:true});
  else $('#openKitchen').focus({preventScroll:true});
});
$('#message').onclick=()=>{
  stopArt();G.bigger(print(packet));const d=$('#bigger');
  if(spanish){d.setAttribute('aria-label',T('in large letters'));d.querySelector('button').textContent=T('close');}
  d.addEventListener('close',repaint,{once:true});
};
if(spanish)new MutationObserver(()=>{translate(info);translate(box);}).observe(info,{childList:true,subtree:true});
G.fit(D);
const capability=import('/weightless/movie.js').then(async m=>{
  if((await m.canFilm({...options,sound:{sampleRate:48000,numberOfChannels:1}})).ok)filmFn=m.film;
}).catch(()=>{});
async function deliver(f){
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return;}}catch(e){if(e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
F.onclick=async()=>{
  if(file)return deliver(file);if(job||videoPending)return;
  const p=draft();if(!p)return;const line=print(p);
  videoPending=true;const task=job=new AbortController();stopArt();box.hidden=true;info.textContent='';
  F.disabled=$('#send').disabled=field.disabled=true;F.textContent=T('{percent}%',{percent:0});
  try{
    await capability;if(!filmFn){info.textContent=T('video needs another browser. the link works here.');return;}
    for(const [key,v] of paintings)if(!v.img)paintings.delete(key);
    if(!(await preload([...kitchenFiles,'table'])).every(Boolean))throw Error('the film needs its paintings.');
    await document.fonts?.ready;if(task.signal.aborted)return;
    const out=await filmFn({...options,seconds:14,signal:task.signal,sound:soundtrack(48000,'film'),
      draw:(c,t)=>filmFrame(c,t,line),onProgress:p=>F.textContent=T('{percent}%',{percent:Math.round(p*100)})});
    if(!task.signal.aborted)file=new File([out.blob],'kettle.mp4',{type:'video/mp4'});
  }catch(e){if(!task.signal.aborted)info.textContent=T(e.message==='the film needs its paintings.'?e.message:"the video couldn't finish. the link works.");}
  finally{videoPending=false;job=null;F.disabled=$('#send').disabled=field.disabled=false;F.textContent=T(file?'send the video':'as a video');repaint();}
};
function start(){
  if(job)job.abort();if(D.open)D.close();$('#notice').textContent='';placeDelivery($('#receipt'));
  frameHost.replaceChildren();frame=null;author=false;packet=['tea',''];
  if(location.hash||/\/you(?:\/|$)/.test(location.pathname)){
    try{packet=readPacket(G.read());}catch{$('#notice').textContent=T("part of this link is missing. here's one anyway.");}
    publicView();
  }else openKitchen();
}
addEventListener('pagehide',()=>{
  privateOnReturn=Boolean(frame);if(frame){frameHost.replaceChildren();frame=null;}job?.abort();stopArt();
});
addEventListener('pageshow',e=>{if(e.persisted&&privateOnReturn){privateOnReturn=false;openKitchen();}});
addEventListener('hashchange',start);
G.nap(()=>{paused=true;elapsed+=clock()-birth;stopArt();},()=>{paused=false;birth=clock();repaint();});
mutedMotion.addEventListener?.('change',repaint);
document.fonts?.load('400 16px Jost').then(repaint).catch(()=>{});
start();
window.kettle={seconds:14,draw:(ctx,t,still='friend')=>capture(ctx,t,T(defaultLine),still==='page')};
})();