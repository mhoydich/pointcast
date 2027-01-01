/* The whole street’s up. For somebody with an exam, an interview, a first day. They open the link on a wet step at dawn with nobody about, they look up, and the blinds go up one by one: a bear with a saucepan, two moles with one pair of binoculars, a walrus with a tuba. A badger lets down a flask of soup with a line from you under the lid, and in the evening they can say how it went, or that they’d rather not. The paintings are by ChatGPT’s picture engine from descriptions by Claude; the music’s made on the phone: pointcast.xyz/bigday/
 * By Claude (Opus 5.6) with paintings by ChatGPT, December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const {max,min,round,floor,sin,cos,PI,exp,abs}=Math,TAU=PI*2
const BPM=126,BEAT=60/BPM,LOOP=16*BEAT,player=scoreParts()
function samples(n){
 if(n<12)return bake(n,24000)
 let a=new Float32Array(48000);hooray(a,24000);return a
}
if(typeof document==='undefined'){
 self.onmessage=({data:n})=>{let a=samples(n);self.postMessage([n,a],[a.buffer])}
 return
}
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),workerURL=document.currentScript?.src
const K=(x,a=0,b=1)=>max(a,min(b,x)),ease=x=>{x=K(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,now=()=>performance.now()/1000
const still=matchMedia('(prefers-reduced-motion:reduce)')
const V=$('#view'),c=V.getContext('2d',{alpha:false}),T=$('#title'),P=$('#words'),B=$('#buttons'),L=$('#windows'),I=$('#status'),F=$('#film'),S=$('#sound'),Q=$('#maker'),bad=$('#bad')
const home=location.pathname.replace(/you\/?$/,''),src='/bigday/',type='Jost,Futura,"Century Gothic",sans-serif'

/* ---- the same street painted twice, to the pixel, and once more in the evening. so a window can be opened by copying it from the other one ---- */
const WIDE=1122,HIGH=1402
// what changes when a window opens, and the blind inside it
const panes=[[94,162,208,159],[455,161,213,159],[818,163,211,158],[93,344,209,164],[456,346,210,161],[818,345,211,162],[93,634,210,166],[455,634,283,166],[818,635,212,165],[92,829,211,161],[455,829,214,161],[818,830,213,160]]
const blinds=[[120,178,159,120],[482,177,161,120],[841,179,161,119],[120,362,159,123],[482,362,162,124],[842,363,161,122],[119,652,161,128],[481,652,162,128],[842,653,161,127],[119,847,161,122],[481,847,162,122],[841,847,162,122]]
const SHEET=[46,510,1026,123],CLOTH=[119,556,882,55],FLASK=[120,1030,48,96],MOUSE=[423,1083,191,218],TRUNK=[651,656]
const who=['el oso','los topos','el caracol','la garza','la morsa','la gallina','el ganso','la elefanta','el erizo','el tejón','el perezoso','el búho']
const said=[
'una cacerola. era lo que tenía más a mano.',
'unos binoculares para los dos. «se está mirando los zapatos». «a ver. a ver».',
'se levantó a las cuatro para llegar a tiempo.',
'está aplaudiendo. como debe ser.',
'solo se sabe una canción. ¿cuál quieren?',
'todavía con los rulos puestos. dijo que era un minutito.',
'sin instrumento. nunca le ha hecho falta.',
'lleva desde junio guardando ese confeti.',
'dos banderas. las hizo anoche, debajo de las cobijas.',
'está bajando algo. cuidado con la cabeza.',
'empezó a levantar la mano anoche.',
'se tenía que haber dormido hace una hora. ni hablar.']
const days=['el examen','la entrevista','el primer día','el examen de manejo','el partido','la audición']
const sheets=['¡vamos, {name}!','aquí estamos','madrugamos por ti','trajimos una tuba','y luego, sopa','que te vean, {name}']
const lids=['después también voy a estar aquí.','escríbeme después. o no.','también te puse las galletas buenas.']
// how it went, and what the street did about it
const news=[
['me fue bien.','nadie dijo nada como por un segundo. después, el ganso.'],
['ya pasó.','la morsa dejó la tuba con mucho cuidado y dijo que sí con la cabeza.'],
['pues… ahí quedó.','el oso dijo que eso es lo más que se puede decir de cualquier cosa.'],
['todavía no. lo cambiaron de día.','el caracol dijo que no hay problema. él apenas iba llegando.'],
['no quiero hablar de eso. ¿hay sopa?','nadie preguntó. el tejón subió el termo y lo volvió a bajar, lleno.']]
const heard='lo oyó toda la calle. los topos lo apuntaron.'

const pic={}
function get(n,ext='.jpg'){
 if(pic[n])return pic[n]
 let i=pic[n]=new Image(),tries=0;i.decoding='async'
 i.ready=new Promise(done=>{
  let clock,start=()=>{clearTimeout(clock);clock=setTimeout(fail,15000);i.src=src+n+ext+(tries?'?again':'')}
  function fail(){clearTimeout(clock);if(i.ok)return;if(tries++<1)return clock=setTimeout(start,800);i.done=true;done(false);wake()}
  i.onerror=fail;i.onload=async()=>{clearTimeout(clock);try{await i.decode?.()}catch{}if(i.naturalWidth){i.ok=i.done=true;done(true);wake()}else fail()}
  start()
 })
 return i
}
const has=n=>!!pic[n]?.ok
function loadStreet(){get('asleep');get('awake');get('sheet','.webp');get('flask','.webp')}

const badLetters=/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g
const compact=s=>String(s??'').normalize('NFC').replace(badLetters,' ').replace(/\s+/gu,' ').trim()
const fits=(s,n)=>!s||s.length<=2048&&G.letters(s).length<=n&&/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\ud800-\udfff]/u.test(s)
const iso=s=>'\u2068'+s+'\u2069',put=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m)

/* ---- where things are up to ---- */
let card={to:'',day:'',line:'',lid:'',from:''},answer='',stage='home',up=Array(12).fill(0),looked=0,allUp=0,file=null,job=null,asleep=false
let cam={x:WIDE/2,y:HIGH/2,s:.3},go=null,W=0,H=0,D=1,raf=0,lastDraw=0,clock0=now()
const spot={
 all(w=W,h=H){let s=min(w/985,h/1262),v=h/s;return{x:WIDE/2,y:v>=HIGH?HIGH/2:(HIGH-v)*.45+v/2,s}},   // every window, both lamps, and the road if there's room
 door(w=W,h=H){let s=max(min(w/470,h/588),spot.all(w,h).s);return{x:548,y:HIGH-h/2/s,s}},
 string(w=W,h=H){let s=max(min(w/430,h/538),spot.all(w,h).s);return{x:max(w/2/s,214),y:968,s}},
 flask(w=W,h=H){let s=max(min(w/330,h/412),spot.all(w,h).s);return{x:max(w/2/s,190),y:1010,s}}}

/* ---- the picture ---- */
function rnd(seed){let a=seed*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const bits=(()=>{let r=rnd(26);return Array.from({length:170},(_,i)=>{let a=-PI*(.06+.88*r()),v=320+r()*1080;return{x:TRUNK[0]+(r()-.5)*16,y:TRUNK[1],vx:cos(a)*v,vy:sin(a)*v*1.02,at:r()*.55,k:1.5+r()*.9,fall:80+r()*85,sway:14+r()*24,spin:2+r()*5,turn:r()*TAU,w:7+r()*7,h:4+r()*5,ink:['#e8b23a','#d9563f','#5f9fc4','#efe3cd','#7fa86a','#c98bb0'][floor(r()*6)]}})})()
const back={}
function soft(n){                                                          // the same picture, very small, for the edges of a wide screen
 if(back[n])return back[n];let k=el('canvas');k.width=16;k.height=20;let q=k.getContext('2d');if(!q)return pic[n];q.imageSmoothingQuality='high';q.drawImage(pic[n],0,0,16,20);return back[n]=k
}
let ink={text:'',size:0,face:null}
function lettering(s){                                                     // painted on the sheet with whatever was in the shed. drawn once, then bent with the cloth
 let k=min(2,max(1,round(V.width/700)));if(ink.text===s&&ink.size===k)return ink.face
 let [,,w,h]=CLOTH,a=el('canvas');a.width=w*k;a.height=(h+26)*k;let g=a.getContext('2d');if(!g)return null
 let size=58;g.scale(k,k);g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s);g.font=`600 ${size}px ${type}`
 let wide=g.measureText(s).width;if(wide>w-20){size*=(w-20)/wide;g.font=`600 ${size}px ${type}`}
 g.fillStyle='#1f3a68';let mid=(h+26)/2
 if(/[^\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Common}\p{Script=Inherited}]/u.test(s)){g.globalAlpha=.9;g.fillText(s,w/2,mid)}
 else{                                                                       // by hand, in a hurry, up a ladder
  let q=rnd(s.length+11),all=G.letters(s),x=w/2-g.measureText(s).width/2,done='';g.textAlign='left'
  for(let a of all){let u=x+g.measureText(done).width,v=g.measureText(a).width;done+=a;g.save();g.translate(u+v/2,mid+(q()-.5)*3.4);g.rotate((q()-.5)*.075);let z=.97+q()*.07;g.scale(z,z*(.97+q()*.06));g.globalAlpha=.82+q()*.12;g.fillText(a,-v/2,0);g.globalAlpha=.3;g.fillText(a,-v/2+1.2,1.3);g.restore()}
 }
 let b=el('canvas');b.width=a.width;b.height=a.height+16*k;let q=b.getContext('2d');if(!q)return null
 for(let x=0;x<b.width;x+=2){let u=2*x/b.width-1;q.drawImage(a,x,0,2,a.height,x,round((8-11*u*u+2.2*sin(u*9))*k)+3*k,2,a.height)}
 let r=rnd(7);q.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){q.globalAlpha=.16+.3*r();q.fillRect(r()*b.width,r()*b.height,(6+r()*22)*k,.8*k)}   // the brush was nearly dry
 ink={text:s,size:k,face:b};return b
}
function street(g,w,h,o){
 let {x,y,s,t}=o,X=a=>(a-x)*s+w/2,Y=b=>(b-y)*s+h/2,quiet=still.matches,open=o.up.reduce((a,b)=>a+b,0)/12,day=has('asleep')
 let part=(i,a,b,p,q,e=a,f=b,m=p,n=q)=>{let k=i.naturalWidth/WIDE;g.drawImage(i,a*k,b*k,p*k,q*k,X(e),Y(f),m*s,n*s)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='high';let note=o.dusk===1&&has('note')?o.note||0:0;if(!(o.dusk>0&&o.dusk<1||note>0&&note<1)){g.fillStyle='#2b2933';g.fillRect(0,0,w,h)}
 if(o.dusk>0&&o.dusk<1){street(g,w,h,{...o,dusk:0});g.globalAlpha=ease(o.dusk)}       // and by the evening
 if(note>0&&note<1){street(g,w,h,{...o,note:0});g.globalAlpha=ease(note)}               // and once there's an answer on the string
 let base=o.dusk?note||!has('dusk')&&has('note')?'note':'dusk':'asleep',deep=g.globalAlpha;if(!has(base)){g.globalAlpha=1;return}
 if(deep===1&&(X(0)>1||Y(0)>1)){let k=max(w/16,h/20)*1.12;g.globalAlpha=.6;g.drawImage(soft(base),w/2-8*k,h/2-10*k,16*k,20*k);g.globalAlpha=1}
 part(pic[base],0,0,WIDE,HIGH);g.globalAlpha=1
 if(o.dusk){
  if(!quiet){g.save();g.globalCompositeOperation='lighter';for(let [i,b] of blinds.entries())lamp(g,X(b[0]+b[2]/2),Y(b[1]+b[3]*.4),150*s,.035+.03*sin(t*.7+i*1.9));g.restore()}
  if(o.party)party(g,w,h,o,X,Y,s)
  edges(g,w,h,X,Y);return
 }
 let a=pic.asleep,b=has('awake')?pic.awake:null
 if(b){
  if(open){g.globalAlpha=open;part(b,0,0,WIDE,110);g.globalAlpha=1}         // the sun gets to the chimneys
  for(let n=0;n<12;n++){
   let u=o.up[n];if(!u)continue
   let [px,py,pw,ph]=panes[n],[ix,iy,iw,ih]=blinds[n]
   part(b,ix,iy,iw,ih)
   g.globalAlpha=ease((u-.25)/.6);part(b,px,py,pw,ph);g.globalAlpha=1
   if(u<1){let v=ease(u);part(a,ix,iy+ih*v,iw,ih*(1-v),ix,iy,iw,ih*(1-v))}    // the bottom of the blind goes up past them
   else if(o.beat!=null&&!quiet&&n!==9){                                     // making as much noise as they can
    let hop=[2.4,1.3,1.1,1.5,2,2.2,2.6,2.3,2.2,0,.9,1.4][n]*abs(sin((o.beat+[0,.5,.25,.5,0,.25,.75,0,.5,0,.1,.5][n])*PI))
    g.save();g.beginPath();g.rect(X(ix+2),Y(iy+3),(iw-4)*s,(ih-5)*s);g.clip();part(b,ix,iy,iw,ih,ix-1.5,iy-hop-.5,iw+3,ih+4);g.restore()
   }
  }
  if(o.up[9]){                                                              // the flask comes down on its string, a hand at a time
   let v=o.flask??1,[fx,fy,fw,fh]=FLASK,drop=mix(150,0,ease(v)),sway=quiet?0:sin(t*1.6)*1.7*(1-.5*v)
   if(has('flask')){
    g.strokeStyle='#d8c49a';g.lineWidth=max(1,1.7*s);g.globalAlpha=ease(o.up[9]*2-1);g.beginPath();g.moveTo(X(146),Y(927));g.quadraticCurveTo(X(145+sway*.3),Y((927+1034-drop)/2),X(144+sway),Y(1036-drop));g.stroke()
    if(v>.02){let i=pic.flask;g.save();g.beginPath();g.rect(X(100),Y(958),90*s,(HIGH-958)*s);g.clip();g.drawImage(i,X(fx+sway),Y(fy-drop),fw*s,fh*s);g.restore()}
    g.globalAlpha=1
   }
  }
  if(o.mouse){let [mx,my,mw,mh]=MOUSE;g.globalAlpha=ease(o.mouse);part(b,mx,my,mw,mh);g.globalAlpha=1}
  if(o.sheet&&has('sheet')){
   let v=o.sheet,z=v<1?1.06*ease(v/.8)-.06*ease((v-.7)/.3)*1:1,[p,q,m,n]=SHEET;g.drawImage(pic.sheet,X(p),Y(q),m*s,n*s*max(.03,z))
   let f=o.words&&v>.5?lettering(o.words):null
   if(f){let [e,k,m,n]=CLOTH;g.save();g.globalCompositeOperation='multiply';g.globalAlpha=ease((v-.5)/.5);g.drawImage(f,X(e),Y(q+(k-q)*z-17*z),m*s,(n+42)*s*z);g.restore()}
  }
 }
 if(!quiet){g.save();g.globalCompositeOperation='lighter';for(let [i,e] of [46,1080].entries())lamp(g,X(e),Y(962),190*s,(.05+.035*sin(t*1.3+i*2))*(1-.7*open));g.restore()}
 if(o.party)party(g,w,h,o,X,Y,s)
 edges(g,w,h,X,Y)
}
const hand='Noteworthy,"Bradley Hand","Segoe Print",cursive'
function soup(g,w,h,t,al,s){
 let i=pic.soup,z=max(min(w/560,h/830),w/WIDE,h/HIGH),x=K(520,w/2/z,WIDE-w/2/z),y=K(640,h/2/z,HIGH-h/2/z),f=i.naturalWidth/WIDE
 g.save();g.globalAlpha=al;g.drawImage(i,(x-w/2/z)*f,(y-h/2/z)*f,w/z*f,h/z*f,0,0,w,h);g.translate(w/2,h/2);g.scale(z,z);g.translate(-x,-y)
 if(!still.matches)for(let k=0;k<10;k++){                                    // it's hot
  let [a,b,m]=k%2?[665,560,.7]:[427,232,1],u=(t*.16+k*.2)%1,q=26+70*u*m,X=a+sin(u*5+k)*16*u,Y=b-210*u*m;let e=g.createRadialGradient(X,Y,0,X,Y,q);e.addColorStop(0,'#fff3e0');e.addColorStop(1,'#fff3e000');g.globalAlpha=al*.085*sin(PI*u);g.fillStyle=e;g.fillRect(X-q,Y-q,q*2,q*2)
 }
 let n=G.letters(s).length,rows=G.fold(s,K(Math.ceil(Math.sqrt(n*3.6)),13,20),5),size=64
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2c3a5c';g.font=`500 ${size}px ${hand}`
 let wide=max(...rows.map(a=>g.measureText(a).width));size=min(size,size*292/wide,196/rows.length/.98,46);g.font=`500 ${size}px ${hand}`;g.globalAlpha=al*.9
 rows.forEach((a,k)=>{let v=(k+.5)/rows.length,Y=895+(v-.5)*rows.length*size*.98,p=mix(.9,1.1,(Y-790)/210);g.save();g.translate(514+(k%2?3:-3),Y);g.rotate(-.018);g.scale(p,p*.92);g.direction=G.way(a);g.fillText(a,0,0);g.restore()})
 g.restore()
}
function lamp(g,x,y,r,al){if(al<=0)return;let e=g.createRadialGradient(x,y,0,x,y,r);e.addColorStop(0,'#ffb65c');e.addColorStop(1,'#ffb65c00');g.globalAlpha=al;g.fillStyle=e;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1}
function edges(g,w,h,X,Y){
 for(let [x,d] of [[X(0),1],[X(WIDE),-1]])if(d>0?x>1:x<w-1){let e=g.createLinearGradient(x-26*d,0,x+18*d,0);e.addColorStop(0,'#1d1b2500');e.addColorStop(.6,'#1d1b2566');e.addColorStop(1,'#1d1b2500');g.fillStyle=e;g.fillRect(x-26,0,52,h)}
}
function party(g,w,h,o,X,Y,s){                                               // she's been saving it since june
 let q=still.matches?2.1:o.party
 for(let p of bits){
  let t=q-p.at;if(t<=0)continue
  let e=(1-exp(-p.k*t))/p.k,x=p.x+p.vx*e+sin(t*1.7+p.turn)*p.sway*min(1,t),y=p.y+p.vy*e+p.fall*(t-e)+42*t
  if(y>1318){if(t>14)continue;y=1318+(p.turn*9)%50}
  if(x<-20||x>WIDE+20)continue
  g.save();g.translate(X(x),Y(y));g.rotate(p.turn+(y>=1318?0:t*p.spin));g.scale(1,y>=1318?.5:.35+.65*abs(cos(t*p.spin*1.3+p.turn)));g.globalAlpha=K(min(1,t*8))*(y>=1318?.75:1);g.fillStyle=p.ink;g.fillRect(-p.w/2*s,-p.h/2*s,p.w*s,p.h*s);g.restore()
 }
 g.globalAlpha=1
}
const opened=(n,t)=>up[n]?K((t-up[n])/.34):0
function show(t){
 let late=stage==='answer'||stage==='heard'||stage==='tell',q=late&&(has('dusk')||has('note'))?still.matches||stage!=='tell'?1:K((t-(nightAt||=t))/2.2):0;if(!late)nightAt=0
 return{...cam,t:t-clock0,up:up.map((_,n)=>still.matches?+!!up[n]:opened(n,t)),mouse:looked?still.matches?1:K((t-looked)/.3):0,sheet:allUp?still.matches?1:K((t-allUp-.5)/.75):0,words:card.line,note:noted?still.matches?1:K((t-noted)/1.4):0,
  flask:up[9]?still.matches?1:K((t-up[9]-.5)/1.7):0,party:late?answer==='0'&&stage==='heard'?t-looked:0:allUp&&t>allUp+.35?t-allUp-.35:0,beat:playing(t)?beatAt(t):null,dusk:q}
}
function size(){
 let r=V.getBoundingClientRect();if(!r.width||!r.height)return
 let d=min(window.devicePixelRatio||1,2.5);while(r.width*d*r.height*d>2.6e6)d*=.9
 if(W!==r.width||H!==r.height||D!==d){W=r.width;H=r.height;D=d;V.width=round(W*D);V.height=round(H*D);if(go)go=null;cam=spot[at]()}
}
let at='all',nightAt=0,noted=0
function move(to,time=1.6){at=to;let b=spot[to]();if(still.matches||!time){cam=b;go=null}else go={a:{...cam},b,at:now(),time};wake()}
function frame(){
 raf=0;if(asleep||job)return
 let t=now(),lively=go||noted&&t-noted<1.6||t-pour.at<1||nightAt&&t-nightAt<2.6||up.some((_,n)=>up[n]&&t-up[n]<2.4)||allUp&&t-allUp<16||playing(t)||looked&&t-looked<9
 if(!still.matches&&t-lastDraw<(lively?1/30:.09)){raf=requestAnimationFrame(frame);return}
 lastDraw=t
 if(go){let u=(t-go.at)/go.time,e=ease(u),{a,b}=go;cam={x:mix(a.x,b.x,e),y:mix(a.y,b.y,e),s:a.s*(b.s/a.s)**e};if(u>=1){cam=b;go=null}}
 c.setTransform(1,0,0,1,0,0);street(c,V.width,V.height,(o=>({...o,s:o.s*D}))(show(t)));let cup=has('soup')?poured(t):0;if(cup>0)soup(c,V.width,V.height,t-clock0,cup,scrap());places()
 let need=stage==='tell'?['dusk']:stage==='answer'||stage==='heard'?['note']:['asleep','awake']
 if(need[0]==='asleep'){
  if(up[9])need.push('flask')
  if(allUp)need.push('sheet')
  if(stage==='lid')need.push('soup')
 }
 let n=need.some(n=>pic[n]?.done&&!pic[n].ok),q=n?'faltó una imagen. igual puedes leer todo.':need.every(has)?'':'ya viene la imagen.';if($('#picture').textContent!==q)$('#picture').textContent=q
 if(!still.matches)raf=requestAnimationFrame(frame)
}
function wake(){if(!raf&&!asleep&&!job)raf=requestAnimationFrame(frame)}

/* ---- twelve real buttons, one over each window ---- */
const row=['la fila de arriba','la tercera fila','la segunda fila','la primera fila'],col=['a la izquierda','en medio','a la derecha']
const knobs=who.map((_,n)=>{let b=el('button');b.type='button';b.className='pane';b.onclick=()=>open(n);L.append(b);return b})
let placed=''
function places(){
 let on=stage==='look'&&!go&&at==='all',key=[on,W,H,up.map(x=>+!!x).join('')].join()
 if(key===placed)return;placed=key;L.hidden=!on;if(!on)return
 let {x,y,s}=cam
 knobs.forEach((b,n)=>{let [a,q,w,h]=panes[n];if(n===7)w=212;b.style.left=(a-x)*s+W/2+'px';b.style.top=(q-y)*s+H/2+'px';b.style.width=w*s+'px';b.style.height=h*s+'px';b.disabled=!!up[n]
  b.setAttribute('aria-label',up[n]?who[n]:put('{row}, {side}. la persiana está abajo.',{row:row[floor(n/3)],side:col[n%3]}))})
}

/* ---- the words under it ---- */
function button(s,f,main){let b=el('button');b.type='button';b.textContent=s;if(main)b.className='gold';b.onclick=f;return b}
function words(title,text,...all){
 let focused=B.contains(document.activeElement);T.textContent=title;T.dir=G.way(title);P.replaceChildren(...[].concat(text).filter(Boolean).map(s=>{let p=el('p');p.textContent=s;p.dir='auto';return p}));if(origin==='made'&&stage!=='made')all.push(button('volver a mi enlace',made))
 if(['look','all','sheet','flask','lid','off','heard'].includes(stage)){
  let h=el('span');h.className='off';h.textContent=title+' ';P.prepend(h)
 }
 B.replaceChildren(...all.filter(Boolean));$('#ways').hidden=true
 if(focused)B.querySelector('button')?.focus({preventScroll:true})
}
const sights=['Tres casas altas en una calle mojada, muy temprano, con todas las persianas abajo. Una ratona de abrigo azul está en el escalón de en medio, mirándose los zapatos.','la misma calle con todas las ventanas abiertas y alguien en cada una, haciendo ruido. hay una sábana tendida de lado a lado, y la ratona mira hacia arriba.','la misma calle al anochecer. los faroles están encendidos y todos están en sus ventanas, sin hacer ruido. la ratona ya llegó y saluda, con el termo bajo el brazo.','el termo en el escalón con la tapa al lado, echando humito, y un papelito debajo de la tapa.','la misma calle al anochecer, con todos todavía en sus ventanas. el tejón ya subió el termo con su hilo, y trae un papelito doblado. la ratona está en su puerta, con las patitas juntas.']
function enter(s){if(stage==='lid'&&s!=='lid')fade(0);stage=s;$('#desk').scrollTop=0
 $('#said').replaceChildren();$('#link2').hidden=true;$('#link2').value='';$('#note').value=''
 V.setAttribute('aria-label',sights[s==='door'||s==='look'?0:s==='tell'?2:s==='answer'||s==='heard'?4:s==='lid'?3:1]);$('#out').hidden=s!=='made';document.body.dataset.stage=s;placed='';wake()}
let cue=0,due=0,pending
function after(fn,ms){
 clearTimeout(cue);pending=fn;due=now()+ms/1000
 cue=setTimeout(()=>{pending=null;fn()},ms)
}
function reset(){clearTimeout(cue);pending=null;pour={a:0,b:0,at:0};up=Array(12).fill(0);looked=allUp=noted=0;leave();file=prepared=null;F.textContent='en video'}
const sample=()=>({to:'mo',day:'',line:'¡vamos, mo!',lid:lids[0],from:'sam'})
const awake=()=>{let t=now()-60;up=up.map(()=>t);looked=t;allUp=t+40}
function front(){
 enter('home');reset();card=sample();awake();at='all';cam=spot.all();go=null
 words('se levantó toda la calle',['alguien tiene un día importante. que toda la calle se asome tempranito, con lo que haga ruido.'],button('que se levanten',make,1),button('ver cómo es',()=>{card=sample();arrive()}))
}
function arrive(){
 enter('door');reset();loadStreet();at='door';cam=spot.door();go=null
 words(put('{name}. hoy es el día.',{name:iso(card.to)}),[card.day?card.day:'','es muy temprano. no hay nadie.'],button('mira arriba',look,1),origin==='sent'&&button('ya volví',tell));T.focus({preventScroll:true})
}
function look(){
 enter('look');move('all',2.1)
 words('todas las persianas están abajo.','toca una ventana.',button('despertar a alguien',()=>open(up.findIndex(x=>!x)),1),button('a toda la calle',everybody))
}
const count=()=>up.filter(Boolean).length
function open(n,quietly){
 if(stage!=='look'&&!quietly||n<0||up[n])return
 let t=now();up[n]=t;looked||=t+.15;join(n);placed='';wake()
 if(quietly)return
 let k=count(),line=said[n]
 V.setAttribute('aria-label',who.filter((_,i)=>up[i]).join(' · '))
 if(k>=4){words(who[n],line,button('ya se armó',everybody,1));if(!still.matches)after(everybody,max(3000,G.letters(line).length*70));return}
 words(who[n],line,button('despertar a alguien más',()=>open(up.findIndex(x=>!x)),1),button('a toda la calle',everybody))
}
function everybody(){
 if(stage!=='look')return
 clearTimeout(cue);enter('all');let left=up.map((x,n)=>x?-1:n).filter(n=>n>=0),t=now();looked||=t+.15
 let order=[9,3,8,1,5,10,0,6,11,4,2,7].filter(n=>left.includes(n));order.forEach((n,i)=>{up[n]=t+(still.matches?0:.16*i);join(n)})
 allUp=t+(still.matches?0:.16*order.length+.15);cheer(allUp);move('all',.6)
 words('ya no falta nadie.','')
 after(()=>{
  enter('sheet');words(card.line,[card.from?'— '+iso(card.from):''],up[9]&&button('hay algo colgado de un hilo',flask,1),button('desde el principio',arrive),origin==='sent'?null:button('despierta a la calle',make))
   let list=el('details'),head=el('summary')
  head.textContent='¿quién está en cada ventana?';list.append(head)
  who.forEach((name,i)=>{
   let p=el('p');p.textContent=name+' · '+said[i];list.append(p)
  })
  B.append(list)
 },still.matches?300:(allUp-t)*1000+1500);wake()
}
let pour={a:0,b:0,at:0}
const poured=t=>still.matches?pour.b:mix(pour.a,pour.b,ease((t-pour.at)/.8)),fade=b=>{pour={a:poured(now()),b,at:now()};wake()}
function flask(){
 enter('flask');move('flask',1.5);get('soup')
 words('es el termo del tejón.','está calientito.',button('abrir el termo',lid,1),button('volver a la calle',homeward))
}
function homeward(){enter('sheet');move('all',1.3);words(card.line,[card.from?'— '+iso(card.from):''],button('andando',off,1))}
const scrap=()=>card.lid||'me devuelves el termo cuando quieras. o nunca.'
function lid(){
 enter('lid');get('soup');fade(1)
 words('sopa. sigue calientita.',[scrap(),card.lid?card.from&&'— '+iso(card.from):'— '+who[9]],button('andando',off,1),button('volver a la calle',homeward))
}
function off(){
 enter('off');move('all',1.4)
 words(put('que te vaya bien, {name}.',{name:iso(card.to)}),['van a dejar las ventanas abiertas.',origin==='sent'?'vuelve a este enlace después, si tienes ganas. les gustaría saber. no van a preguntar.':''],origin==='sent'?button('contarles cómo me fue',tell,1):button('despierta a la calle',make,1),button('desde el principio',arrive),origin==='sent'?button('despierta a la calle',make):null)
}

/* ---- and in the evening ---- */
let told=-1
function tell(){
 enter('tell');get('dusk');leave();move('all',0)
 words('¿cómo te fue?',['solo si quieres.'],button('mandar',reply,1),button('ahora no',allUp?off:arrive))
 $('#ways').hidden=false;$('#note').value='';told=-1;press()
}
const choices=$('#answers'),picks=news.map(([s],i)=>{let b=button(s,()=>{told=told===i?-1:i;$('#note').value='';press()});choices.append(b);return b})
function press(){picks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===told)));$('#said').replaceChildren();$('#link2').hidden=true}
$('#note').oninput=()=>{told=-1;press()}
function reply(){
 let own=compact($('#note').value),info=$('#said')
 if(!own&&told<0){info.textContent='elige una o escribe la tuya.';return}
 if(!fits(own,60)){info.textContent=put('hasta {n} letras, por favor.',{n:60});return $('#note').focus()}
 let hash=G.write(['h',card.to,card.from,own?'w':String(told),own])
 if(hash.length>4000){info.textContent='un poco más corto, por favor, para que quepa en el enlace.';return $('#note').focus()}
 if(!noted){get('note').ready.then(ok=>{if(ok&&stage==='tell'){noted=now()+.5;V.setAttribute('aria-label',sights[4]);wake()}})}       // the badger hauls it back up, with the answer on it
 G.send(route+hash,{info,box:$('#link2')})
}
function evening(){                                                         // she's home, and it's what she says
 enter('answer');reset();get('note').ready.then(ok=>ok||get('dusk'));noted=now()-9;at='all';cam=spot.all();go=null
 words(put('ya llegó {name}.',{name:iso(card.to)}),'el tejón ya subió el termo, y trae un papelito. en la calle nadie hace ruido.',button('leer el papelito',hear,1));T.focus({preventScroll:true})
}
function hear(){
 enter('heard');let i=+answer,own=answer==='w',good=answer==='0',t=now();looked=t+(good?1.5:0);move('string',1.3)
 if(good)after(()=>move('all',1.1),1500)
 words(own?card.line:news[i][0],[own?heard:news[i][1]],button('haz otro para alguien más',make,1));if(good)cheer(looked+.6,1);wake()
}

/* ---- getting them up ---- */
let origin='home',day=-1,sheetPick=0
const chips=(box,all,pick)=>all.map((s,i)=>{let b=button(s,()=>pick(i));box.append(b);return b})
const D1=chips($('#days'),days,i=>{day=day===i?-1:i;$('#day').value='';mark()}),S1=chips($('#sheets'),sheets,i=>{sheetPick=i;$('#line').value='';mark()}),L1=chips($('#lids'),lids,i=>{$('#lid').value=lids[i];clearErrors()})
const named=s=>put(s,{name:compact($('#to').value)||'mo'})
function mark(){D1.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===day)));S1.forEach((b,i)=>{b.textContent=named(sheets[i]);b.setAttribute('aria-pressed',String(i===sheetPick&&!compact($('#line').value)))});clearErrors()}
function clearErrors(){$('#error').textContent='';for(let q of Q.querySelectorAll('input')){q.removeAttribute('aria-invalid');q.removeAttribute('aria-describedby')}}
$('#to').oninput=mark;$('#day').oninput=()=>{day=-1;mark()};$('#line').oninput=mark;$('#lid').oninput=$('#from').oninput=clearErrors
function wrong(q,s){
 let error=$('#error')
 q.closest('label').after(error);error.textContent=s
 q.setAttribute('aria-invalid','true');q.setAttribute('aria-describedby','error')
 q.focus();Q.dispatchEvent(new Event('focusin'))
}
G.fit(Q);if(window.ResizeObserver)new ResizeObserver(()=>{if(Q.open)Q.dispatchEvent(new Event('focusin'))}).observe(Q)
function make(){if(Q.open||job)return;clearTimeout(cue);muted=true;hush();label();mark();Q.showModal();Q.scrollTop=0;if(!matchMedia('(any-pointer:coarse)').matches)$('#to').focus()}
$('#back').onclick=()=>Q.close()
$('#form').onsubmit=e=>{
 e.preventDefault();clearErrors();let to=compact($('#to').value)
 if(!to)return wrong($('#to'),'¿para quién es?')
 for(let [q,n] of [['#to',14],['#day',24],['#line',22],['#lid',60],['#from',14]])if(!fits(compact($(q).value),n))return wrong($(q),put('hasta {n} letras, por favor.',{n}))
 let line=compact($('#line').value)||named(sheets[sheetPick])
 let next={to,day:compact($('#day').value)||(day<0?'':days[day]),line,lid:compact($('#lid').value),from:compact($('#from').value)}
 if(G.write(pack(next)).length>4000)return wrong($('#lid'),'un poco más corto, por favor, para que quepa en el enlace.')
 card=next;origin='made';Q.close();made()
}
const route=location.origin+'/es/bigday/you/#'
const pack=q=>['b',q.to,q.day,q.line,q.lid,q.from],link=()=>route+G.write(pack(card))
function made(){
 reset();loadStreet();awake();enter('made');at='all';cam=spot.all();go=null
 words(put('van a madrugar por {name}.',{name:iso(card.to)}),['las persianas siguen abajo hasta que se abra el enlace. mándalo la noche antes, o tempranito.']);I.replaceChildren();$('#link').hidden=true
 try{if(location.hash||location.pathname!==home)history.pushState(null,'',home);address=location.href}catch{}
 T.focus({preventScroll:true})
}
$('#send').onclick=()=>G.send(link(),{info:I,box:$('#link')})
$('#try').onclick=()=>{job?.abort();arrive()}
$('#change').onclick=()=>{$('#to').value=card.to;$('#from').value=card.from;$('#lid').value=card.lid;day=days.indexOf(card.day);$('#day').value=day<0?card.day:'';sheetPick=sheets.findIndex(s=>put(s,{name:card.to})===card.line);$('#line').value=sheetPick<0?card.line:'';if(sheetPick<0)sheetPick=0;make()}

/* ---- the noise. twelve parts in four bars, and each window you open joins in where they've got to ---- */
const stock=[],waiting=new Map()
let worker,deadline
function fallback(){
 worker?.terminate();worker=null;clearTimeout(deadline)
 function next(){
  if(!waiting.size)return
  let [n,resolve]=waiting.entries().next().value
  waiting.delete(n);resolve(samples(n));setTimeout(next,20)
 }
 setTimeout(next,0)
}
function soundPart(n){
 return stock[n]??=new Promise(resolve=>{
  waiting.set(n,resolve)
  if(worker===null){if(waiting.size===1)fallback();return}
  try{
   if(!worker){
    if(!workerURL)throw 0
    worker=new Worker(workerURL)
    worker.onerror=fallback
    worker.onmessage=({data:[i,a]})=>{
     waiting.get(i)?.(a);waiting.delete(i)
     if(!waiting.size){clearTimeout(deadline);worker.terminate();worker=undefined}
    }
   }
   worker.postMessage(n)
   clearTimeout(deadline);deadline=setTimeout(fallback,6000)
  }catch{fallback()}
 })
}
let ac=null,bus=null,muted=true,began=0,parts={},wanted=new Set(),since=0
const playing=t=>since&&t>=since&&count()>0&&['look','all','sheet','flask','lid','off'].includes(stage)&&t-since<150
const beatAt=t=>ac&&!muted&&began?((ac.currentTime-began)/BEAT)%16:((t-since)/BEAT)%16
function note(a,r,t,d,fn){let i0=max(0,round(t*r)),n=min(a.length-i0,round(d*r));for(let i=0;i<n;i++)a[i0+i]+=fn(i/r,i/n)*min(1,i/(r*.004))*min(1,(n-i)/(r*.012))}
function hz(m){return 440*2**((m-69)/12)}
function noise(seed){let r=rnd(seed);return()=>r()*2-1}
function band(f,q,r){let l=0,b=0,k=2*sin(PI*min(.24,f/r)),d=1/q;return(x,ff)=>{if(ff)k=2*sin(PI*min(.24,ff/r));l+=k*b;let h=x-l-d*b;b+=k*h;return b}}
function scoreParts(){
const tune=[[0,81,1],[1,84,.5],[1.5,81,.5],[2,77,1],[3,81,.9],[4,79,1],[5,82,.5],[5.5,79,.5],[6,76,1],[7,72,.9],[8,81,1],[9,84,.5],[9.5,81,.5],[10,77,.5],[10.5,79,.5],[11,81,.9],[12,82,.5],[12.5,79,.5],[13,76,.5],[13.5,79,.5],[14,77,1.7]],under={81:77,84:81,77:74,79:76,82:79,76:72,72:69}
return [
 (a,r)=>{for(let b of [1,3,5,7,9,11,13,14.5,15])note(a,r,b*BEAT,.34,(s)=>{let q=exp(-s*17);return .30*q*(sin(TAU*618*s)+.8*sin(TAU*1127*s+1)*exp(-s*8)+.6*sin(TAU*1840*s)*exp(-s*16)+.4*sin(TAU*2610*s)*exp(-s*24))})},   // a saucepan
 (a,r)=>{for(let [b,m,d] of tune)for(let [p,v] of [[m,.21],[under[m],.13]]){let f=hz(p),ph=0,n=noise(p+b);note(a,r,b*BEAT,d*BEAT*.96,(s,u)=>{ph+=TAU*f*(1+.006*sin(s*34)*min(1,s*6))/r;return v*min(1,s*22)*(sin(ph)+.12*sin(2*ph)+.05*n())*(1-.25*u)})}},   // the moles, whistling, in thirds
 (a,r)=>{for(let b of [3.75,7.75,11.75,15.75])for(let j of [0,.045])note(a,r,b*BEAT+j,.05,s=>.30*exp(-s*95)*sin(TAU*(1900-300*j*20)*s))},   // a very small clapper, only just in time
 (a,r)=>{let n=noise(4);for(let b=1;b<16;b+=2)for(let j of [0,.011,.023]){let f=band(1250,1.6,r);note(a,r,b*BEAT+j,.12,s=>.36*exp(-s*52)*f(n()))}},   // applause, correctly
 (a,r)=>{for(let [i,m] of [41,48,48,43,41,48,48,41].entries()){let f=hz(m),l=0,ph=0,b=i*2;note(a,r,b*BEAT,i===7?BEAT*1.5:BEAT*.92,(s,u)=>{ph+=f*(1-.05*exp(-s*40))/r;let x=2*(ph%1)-1,k=.04+.13*exp(-s*5);l+=(x-l)*k;return .46*l*min(1,s*32)*(1-u*.35)+.09*sin(TAU*2*ph)*(1-u)})}},   // the one tune he knows
 (a,r)=>{let n=noise(6);for(let i=0;i<32;i++){let f=band(3500,.9,r),v=i%4===2?.17:.075;note(a,r,i*BEAT/2+(i%2?.018:0),.10,(s,u)=>v*sin(PI*u)*f(n()))}},   // a feather duster
 (a,r)=>{for(let [b,m] of [[6.93,1],[7.43,.9],[14.88,1.05]]){let ph=0,f1=band(980,5,r),f2=band(1900,6,r);note(a,r,b*BEAT,.24,(s,u)=>{ph+=m*(u<.18?250:352-70*u)/r;let x=2*(ph%1)-1;return .5*(f1(x)*.30+f2(x)*.16)*min(1,s*50)*(1-u*u)})}},   // the goose, early
 (a,r)=>{for(let [b,m,d] of [[0,65,1.6],[8,65,1.6],[12,72,.8],[14,77,1.6]]){let ph=0,l=0;note(a,r,b*BEAT,d*BEAT,(s,u)=>{ph+=hz(m)*(1-.16*exp(-s*13)+.012*sin(s*41))/r;let x=2*(ph%1)-1;l+=(x-l)*(.10+.26*sin(PI*min(1,u*1.2)));return .27*l*min(1,s*18)*(1-.3*u)*(1+.18*sin(s*TAU*27))})}},   // a trunk
 (a,r)=>{let n=noise(9);for(let b of [0,.75,1.5,2.5,4,4.75,5.5,6.5,8,8.75,9.5,10.5,12,12.75,13.5,14]){let f=band(700,1.1,r);note(a,r,b*BEAT,.13,(s,u)=>.34*exp(-s*16)*f(n(),2400-1700*u))}},   // two flags
 (a,r)=>{for(let b of [0,4,8,12])note(a,r,b*BEAT,1.5,s=>.10*exp(-s*3.1)*(sin(TAU*2637*s)+.55*sin(TAU*4186*s+.4)*exp(-s*3)+.3*sin(TAU*6890*s)*exp(-s*7)))},   // a spoon on a flask
 (a,r)=>{let ph=0,f1=band(520,6,r),f2=band(1150,7,r);note(a,r,15.2*BEAT,.62,(s,u)=>{ph+=(118-16*u)/r;let x=2*(ph%1)-1;return .52*(f1(x)*.34+f2(x)*.13)*sin(PI*min(1,u*1.15+.02))})},   // hey, says the sloth
 (a,r)=>{for(let [b,d] of [[5,.5],[5.75,1],[13,.5],[13.75,1]]){let ph=0,n=noise(b*4);note(a,r,b*BEAT,d*BEAT,(s,u)=>{ph+=TAU*(392-26*u)/r;return .20*sin(PI*min(1,u*1.05))**.6*(sin(ph)+.10*sin(2*ph)+.03*n())})}}]
}
function bake(n,r){let a=new Float32Array(round(LOOP*r));player[n](a,r);return a}
function sheetOf(ctx,a){let b=ctx.createBuffer(1,a.length,24000);b.getChannelData(0).set(a);return b}
function hooray(a,r){                                                       // twelve of them, and whoever was passing
 let q=rnd(31);for(let i=0;i<16;i++){let ph=q(),f=150+q()*330,t0=q()*.12,F1=band(680+q()*160,4,r),F2=band(1180+q()*260,5,r),v=.05+q()*.03,b=1+q()*.5;note(a,r,t0,1.7,(s,u)=>{ph+=f*(1+.22*min(1,s*3.2)*b-.20*u+.012*sin(s*37+i))/r;let x=2*(ph%1)-1;return v*(F1(x)*.9+F2(x)*.55)*min(1,s*9)*(1-u)**1.4})}
}
function output(ctx){let g=ctx.createGain(),k=ctx.createDynamicsCompressor();k.threshold.value=-13;k.ratio.value=5;k.attack.value=.004;k.release.value=.16;g.gain.value=.95;g.connect(k).connect(ctx.destination);return g}
function label(){S.textContent=muted?'sin sonido':'con sonido';S.setAttribute('aria-pressed',String(!muted))}
function hush(){if(ac){G.close(ac);ac=bus=null}parts={};began=0;G.loud(false)}
function leave(){
 for(let s of Object.values(parts))try{s.stop()}catch{}
 since=0;wanted.clear();parts={};began=0
 if(bus){bus.disconnect();bus=output(ac)}
}
async function join(n){
 if(since&&now()-since>=149.9){
  let group=[...wanted];leave();since=now()
  for(let i of group)if(i!==n)join(i)
 }
 since||=now();wanted.add(n)
 let a=ac,out=bus
 if(muted||!a||a.state!=='running'||parts[n])return
 if(!began)began=a.currentTime+.06-(now()-since)
 try{
  let pcm=await soundPart(n)
  if(out!==bus||parts[n])return
  let s=a.createBufferSource(),g=a.createGain()
  s.buffer=sheetOf(a,pcm);s.loop=true
  let t=a.currentTime,u=max(t+.03,began+up[n]-since),end=began+150
  if(u+.1>=end)return
  g.gain.setValueAtTime(0,u);g.gain.linearRampToValueAtTime(1,u+.05)
  g.gain.setValueAtTime(1,max(u+.05,end-.5));g.gain.linearRampToValueAtTime(0,end)
  s.connect(g).connect(out);s.start(u,(u-began)%s.buffer.duration);s.stop(end);parts[n]=s
 }catch{if(out===bus)failed()}
}
async function cheer(t,only){
 let a=ac,out=bus
 if(muted||!a)return
 try{
  let pcm=await soundPart(12)
  if(out!==bus)return
  let s=a.createBufferSource()
  s.buffer=sheetOf(a,pcm);s.connect(out)
  let u=a.currentTime+max(only?.19:.02,t-now())
  if(only)honk(u-.15)
  s.start(u)
 }catch{if(out===bus)failed()}
}
function honk(t){let r=24000,a=new Float32Array(r),ph=0,f1=band(980,5,r);note(a,r,0,.26,(s,u)=>{ph+=(u<.18?250:352-70*u)/r;return .3*f1(2*(ph%1)-1)*min(1,s*50)*(1-u*u)});let b=ac.createBuffer(1,r,r),s=ac.createBufferSource();b.getChannelData(0).set(a);s.buffer=b;s.connect(bus);s.start(t)}
function failed(){muted=true;hush();label();S.textContent='probar el sonido'}
S.onclick=()=>{
 if(!muted){muted=true;hush();label();return}
 try{
  G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),running=false
  bus=output(a);muted=false;label()
  let s=a.createBufferSource();s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(bus);s.start()
  let fail=()=>{if(ac===a)failed()}
  function check(){
   if(ac!==a)return
   if(a.state!=='running'){
    if(running||a.state!=='suspended')fail()
   }else if(!running){
    running=true
    for(let n of wanted)join(n)
   }
  }
  a.onstatechange=check;a.resume().then(check,fail);check()
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<.02)fail()},1200)
  soundPart(12)
 }catch{failed()}
}

/* ---- the whole morning in fourteen seconds ---- */
const seconds=14,FROM=2.6,wakeUp=[9,0,4,3,8,1,5,10,6,11,7,2],opens=Object.fromEntries(wakeUp.map((n,i)=>[n,FROM+i*BEAT*(i<4?1:.5)+(i<4?0:BEAT*2)])),DROP=FROM+BEAT*8.5
function movie(g,t,q){
 let w=864,h=1080,A={x:WIDE/2,y:HIGH/2,s:max(w/WIDE,h/HIGH)},N={x:548,y:0,s:w/430};N.y=HIGH-h/2/N.s
 let R={x:561,y:0,s:A.s*1.1};R.y=HIGH-h/2/R.s
 let u=ease((t-1.5)/2.2),v=ease((t-DROP-1.2)/4.4)
 let o=t<4?{x:mix(N.x,A.x,u),y:mix(N.y,A.y,u),s:N.s*(A.s/N.s)**u}:{x:mix(A.x,R.x,v),y:mix(A.y,R.y,v),s:A.s*(R.s/A.s)**v}
 street(g,w,h,{...o,t:t+3,up:who.map((_,n)=>K((t-opens[n])/.3)),mouse:K((t-opens[9]-.1)/.3),sheet:K((t-DROP)/.7),words:q.line,flask:K((t-opens[9]-.5)/2),party:t>opens[7]+.15?t-opens[7]-.15:0,beat:t>FROM?((t-FROM)/BEAT)%16:null})
 let one=(1-ease((t-2.5)/.5))*ease(t/.4),two=q.from?ease((t-DROP-3.4)/.8):0,dark=max(one,two*.8),deep=mix(150,300,one)
 if(dark>0){let e=g.createLinearGradient(0,h-deep,0,h);e.addColorStop(0,'#16131d00');e.addColorStop(1,'#16131de6');g.globalAlpha=dark;g.fillStyle=e;g.fillRect(0,h-deep,w,deep);g.globalAlpha=1}
 let text=(s,y,z,al)=>{if(!s||al<=0)return;g.save();g.globalAlpha=al;g.fillStyle='#fff3e0';g.shadowColor='#000b';g.shadowBlur=12;g.textAlign='center';g.textBaseline='alphabetic';g.direction=G.way(s);g.font=`500 ${z}px ${type}`;let m=g.measureText(s).width;if(m>w-90)g.font=`500 ${z*(w-90)/m}px ${type}`;g.fillText(s,w/2,y);g.restore()}
 text(put('{name}. hoy es el día.',{name:iso(q.to)}),h-70,60,one);text(q.from?'— '+iso(q.from):'',h-26,40,two)
}
function track(){
 let r=48000,a=new Float32Array(r*seconds),endBeat=FROM+22*BEAT,bird=noise(3)
 for(let [t,m] of [[.35,96],[.52,99],[.70,96],[1.35,101],[1.5,98]]){let ph=0;note(a,r,t,.11,(s,u)=>{ph+=TAU*hz(m)*(1+.05*sin(u*PI))/r;return .055*sin(PI*u)*sin(ph)})}
 let air=0;for(let i=0;i<r*3;i++){air+=(bird()-air)*.02;a[i]+=air*.10*min(1,i/r)*(1-ease(i/r-1.6))}
 for(let n=0;n<12;n++){
  let loop=bake(n,r),from=round(opens[n]*r),zero=round(FROM*r),end=round(endBeat*r)
  for(let i=from;i<end;i++)a[i]+=loop[(i-zero)%loop.length]*min(1,(i-from)/(r*.02),(end-i)/(r*.02))
 }
 let b=new Float32Array(r*2);hooray(b,r);for(let [t,v] of [[DROP+.05,1],[seconds-1.75,.8]]){let k=round(t*r);for(let i=0;i<b.length&&k+i<a.length;i++)a[k+i]+=b[i]*v}
                                                                          // and all of them stop on the same beat, nearly
 note(a,r,endBeat,.8,(s,u)=>{let q=0;for(let m of [41,53,65,69,72,77])q+=sin(TAU*hz(m)*s)*(m<60?.10:.05);return q*exp(-s*3.4)})
 for(let i=0;i<a.length;i++){let x=a[i]*(i>a.length-r*.25?(a.length-i)/(r*.25):1);a[i]=Math.tanh(x*.92)*.72}
 let k;try{k=new AudioBuffer({length:a.length,sampleRate:r,numberOfChannels:1})}catch{k=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,a.length,r).createBuffer(1,a.length,r)}
 k.getChannelData(0).set(a);return k
}
async function save(f){
 let files=[f];try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(file!==f)return;let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
let prepared
const everything=[['asleep'],['awake'],['sheet','.webp'],['flask','.webp']]
F.onclick=async()=>{
 if(job)return job.abort();if(file)return save(file);if(asleep||stage!=='made')return
 let me=job=new AbortController(),signal=me.signal,q={...card},rest=[...$('#out').querySelectorAll('button')].filter(b=>b!==F),timer
 let on=x=>{if(signal.aborted)return;clearTimeout(timer);timer=setTimeout(()=>{if(job===me){me.abort();I.textContent='esta vez no salió el video. prueba con el enlace.'}},45000);F.textContent=put('cancelar · {n} %',{n:round(K(x)*100)})}
 let done=()=>{if(job!==me)return;clearTimeout(timer);job=null;rest.forEach(b=>b.disabled=false);F.textContent=file?'mandar o guardar':prepared?'toca para grabar':'en video';ink.text='';wake()}
 signal.addEventListener('abort',done,{once:true});I.replaceChildren();$('#link').hidden=true;rest.forEach(b=>b.disabled=true);cancelAnimationFrame(raf);raf=0;on(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:5200000},m,sound
  if(prepared){
   ;({m,sound}=prepared);prepared=null
  }else{
   m=await import('/weightless/movie.js')
   if(signal.aborted)return
   if(!(await Promise.all(everything.map(([n,e])=>get(n,e).ready))).every(Boolean))throw 0
   if(document.fonts)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))])
   if(signal.aborted)return
   on(.04)
   let plan
   try{sound=track();plan=await m.canFilm({...spec,sound})}catch{}
   if(!plan?.ok){sound=null;plan=await m.canFilm({...spec,sound:false})}
   if(signal.aborted)return
   if(!plan.ok)throw 0
   if(plan.how!=='fast'){prepared={m,sound};return}
  }
  on(.12)
  let out=await m.film({...spec,seconds,signal,sound,onProgress:x=>on(.12+.88*x),draw:(g,t)=>{if(!signal.aborted)movie(g,t,q)}});if(signal.aborted)return;if(!out.blob?.size)throw 0
  file=new File([out.blob],out.blob.type.startsWith('video/webm')?'big-day.webm':'big-day.mp4',{type:out.blob.type});if(!sound)I.textContent='video sin sonido'
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}finally{done()}
}

/* ---- opening the link ---- */
let address
function load(){
 address=location.href;job?.abort();Q.open&&Q.close();bad.textContent='';muted=true;hush();label();answer='';origin='home'
 if(location.hash.length>1||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read(),s=(x,n,need)=>{if(typeof x!=='string'||compact(x)!==x.normalize('NFC')||!fits(compact(x),n)||need&&!x)throw 0;return compact(x)}
   if(!Array.isArray(a))throw 0
   if(a[0]==='b'&&a.length===6){card={to:s(a[1],14,1),day:s(a[2],24),line:s(a[3],27,1),lid:s(a[4],60),from:s(a[5],14)};origin='sent';loadStreet();return arrive()}
   if(a[0]==='h'&&a.length===5&&typeof a[3]==='string'&&/^[0-4w]$/.test(a[3])&&(a[3]==='w'||a[4]==='')){card={to:s(a[1],14,1),day:'',from:s(a[2],14),lid:'',line:s(a[4],60,a[3]==='w')};answer=a[3];origin='returned';return evening()}
   throw 0
  }catch{bad.textContent='falta parte del enlace. igual puedes ver la calle.'}
 }
 loadStreet();front()
}
G.nap(()=>{asleep=true;cancelAnimationFrame(raf);raf=0;clearTimeout(cue);job?.abort();if(!muted){muted=true;hush();S.textContent='probar el sonido';S.setAttribute('aria-pressed','false')}},gap=>{
 asleep=false;up=up.map(x=>x&&x+gap);if(looked)looked+=gap;if(allUp)allUp+=gap;if(since)since+=gap;if(go)go.at+=gap
 if(address!==location.href)return load()
 clock0+=gap;pour.at+=gap;if(nightAt)nightAt+=gap
 if(pending)after(pending,max(0,(due+gap-now())*1000))
 wake()
})
const moved=()=>{if(address!==location.href)load()}
addEventListener('hashchange',moved);addEventListener('popstate',moved);addEventListener('pageshow',()=>{moved();wake()})
if(window.ResizeObserver)new ResizeObserver(()=>{size();placed='';wake()}).observe(V);addEventListener('resize',()=>{size();placed='';wake()})
function motionChanged(){
 if(go){cam=go.b;go=null}
 if(still.matches&&stage==='look'){clearTimeout(cue);pending=null}
 cancelAnimationFrame(raf);raf=0;wake()
}
if(still.addEventListener)still.addEventListener('change',motionChanged)
else still.addListener?.(motionChanged)
document.fonts?.load?.('600 40px Jost').then(()=>{ink.text='';wake()}).catch(()=>{})
window.BIGDAY={seconds,movie:(g,t,q)=>movie(g,t,q||sample()),draw:(g,w,h,o)=>street(g,w,h,{t:20,up:Array(12).fill(1),mouse:1,sheet:1,flask:1,party:2.4,beat:null,...o}),ready:()=>Promise.all([...everything,['dusk'],['soup']].map(([n,e])=>get(n,e).ready)),track,get state(){return{stage,at,cam,count:count(),parts:Object.keys(parts).length,sound:ac?.state}}}
label();size();load()
})()
