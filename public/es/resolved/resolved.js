/* A new year’s resolution that somebody who knows you writes for you, because nobody’s allowed to write their own. It arrives by town crier: a mouse in a red coat climbs up on a cotton reel with a bell that’s much too heavy, unrolls the paper and reads it out to the whole square. Small and kind is the house rule: nothing about weight, money or who anybody’s dating. Whoever gets it stamps it resolved, we’ll see or absolutely not, and the mouse takes all three well, and then it’s their turn to write one back. There’s one for a whole table too, two to eight people: the link draws who writes for whom, so everybody writes one and everybody gets one, and when the last one’s in the mouse does them all. What anybody writes is in the link and nowhere else: pointcast.xyz/resolved/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),A=$('#actions'),Y=$('#say'),D=$('#desk'),F=$('#fields'),M=$('#make'),foot=$('footer'),info=$('#status'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion: reduce)')
const {PI,min,max,sin,cos,abs,floor,round}=Math,year=(d=>d.getFullYear()+(d.getMonth()==11&&d.getDate()>14))(new Date),now=()=>performance.now()/1000
const loans=[
'guardar el último capítulo para el tren, con el mar a la izquierda.',
'salir en una foto del picnic. la cámara sabe contar hasta diez.',
'usar la pluma buena para la lista de compras.',
'apagar el motor y dejar la radio encendida. ya viene mi parte.',
'ponerse las botas rojas un martes cualquiera.',
'mirar en el microondas antes de preparar otra taza de té.',
'poner la fresa grande en su panqueque. sí, en el suyo.',
'dejarme ir a esperar el vuelo de las seis. llevo café del bueno.',
'llamar solo para decir «la luna ya está haciendo de las suyas».',
'irse de la fiesta antes de que se duerma el perro.',
'estrenar el jabón bueno. van a hacer más.',
'contar la historia entera. sin saltarse lo del pato.'
]
const stamps=['','decidido',"veremos",'ni de broma'],nod=['','la campana suena como manda el reglamento.','el ratón lo apuntó a lápiz.','el ratón se quita el sombrero.'],
sample=[0,'jo','sam',loans[1],0,'',''],rule='uno por persona. el ratón sortea los nombres y nunca te toca el tuyo. pasa el enlace más reciente a quien sigue.'
const ok=(s,n)=>typeof s==='string'&&s.length<=1024&&s.trim()===s&&/[^\s\p{Cf}]/u.test(s)&&!/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n
const names=a=>a.every(s=>ok(s,20))&&new Set(a.map(s=>s.normalize('NFKC').replace(/\p{Cf}/gu,'').toLowerCase())).size===a.length
const fits=a=>G.write(a).length<=4096,txt=s=>s===''||ok(s,70)
function check(a){
 if(!Array.isArray(a))throw 0
 let [id,n,b,w,r,x,z]=a
 if(id===0&&a.length===7&&names([n,b])&&txt(w)&&Number.isInteger(r)&&r>=0&&r<=3&&(!r||w)&&(x===''||r&&ok(x,16))&&(z===''||r&&ok(z,70)))return a
 if(a.length===3&&Number.isSafeInteger(id)&&id>0&&Array.isArray(n)&&n.length>=2&&n.length<=8&&names(n)&&Array.isArray(b)&&b.length===n.length&&b.every(txt))return a
 throw 0
}
// Shuffle once, then give each seat the next seat in the circle.
function target([seed,n],i){
 let order=n.map((_,j)=>j)
 for(let k=n.length;k>1;k--){
  let j=seed%k;seed=floor(seed/k)
  order.push(...order.splice(j,1))
 }
 return order[(order.indexOf(i)+1)%n.length]
}
const count=a=>a[2].filter(Boolean).length,full=a=>count(a)===a[1].length
function slip(a,i){return [0,a[1][i],a[1][target(a,i)],a[2][i],0,'','']}
let saved=true
function join(a){
 let [id,n,b]=a,k='resolved:'+id
 try{
  let old=localStorage.getItem(k)
  if(old&&old.length<=8192){
   let [seed,m,v]=check(JSON.parse(old))
   if(seed===id&&JSON.stringify(n)===JSON.stringify(m)){
    let both=n.filter((_,i)=>b[i]&&v[i]&&b[i]!==v[i])
    let u=b.map((s,i)=>s&&v[i]?[s,v[i]].sort()[0]:s||v[i])
    if(!fits([id,n,u]))throw 1
    if(both.length)$('#bad').textContent='hay dos versiones de '+both.map(iso).join(', ')+'. este enlace solo guarda una. antes de pasarlo, pregunta a quien escribió el propósito.'
    a=[id,n,u]
   }
  }
  localStorage.setItem(k,JSON.stringify(a));saved=true
 }catch(e){if(e===1)throw e;saved=false}
 return a
}
const ink='#29223b',gold='#ffbd46',milk='#fff0c9',red='#ac3036',rose='#f4a080'
let c
function at(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function pop(){c.restore()}
function p(f,d,w){
 let q=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fill()}
function b(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function grad(y,z,...a){let g=c.createLinearGradient(0,y,0,z);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function star(x,y,s,f=milk){at(x,y,0,s);p(f,'0 -6L1 -1L5 0L1 1L0 6L-1 1L-5 0L-1 -1Z');pop()}
function text(s,x,y,n,f,w){
 c.font='500 '+n+'px Jost,system-ui,sans-serif';c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function sheet(w=1200){let e=document.createElement('canvas');e.width=w;e.height=w*1.25;return e}
const town=sheet()
function square(){
 c=town.getContext('2d');at(0,0,0,3)
 b(grad(0,350,'#151943','#515193','#f38872','#ffcc93'),0,0,400,500)
 for(let j=1;j<90;j++)star(j*73%400,j*47%180,j%9?.18:.64)
 for(let r=62;r>14;r-=4)o('#ffcc7110',294,62,r)
 o('#ffedb1',294,62,25)
 for(let i=-1;i<8;i++){
  let x=13+62*i,y=[155,198,214,218,182,129,172][i]||170
  at(x,y)
  b('#2b2a53',14,-41,9,49)
  b(['#743958','#305370','#bc5452','#486575'][i%4]||ink,-31,0,62,214)
  p('#262849','-34 4L-2 -44L34 4Z');p('#dbc8dc','-35 4L-2 -44L34 4',6)
  o(gold,0,-11,6)
  for(let j=0;j<8;j++){
   let x=j%2*27-20,y=17+34*floor(j/2)
   b('#222445',x-2,y-3,18,26)
   b(j%3===i%3?'#584468':grad(y,y+21,'#ff9456','#ffe7a1'),x,y,14,21)
   b(ink,x+6,y,2,21);b(ink,x,y+8,14,2);b('#f3dbe5',x-3,y+22,20,3)
  }
  pop()
 }
 b(grad(318,500,'#bca0c7','#625993','#303466'),0,318,400,182)
 for(let i=0;i<96;i++)o('#e0d7fb25',i*83%400,324+i*43%180,8+i%15,2+i%4)
 for(let j=0;j<2;j++){
  at(j*400,0,0,j?-1:1,1)
  p(ink,'0 40Q75 121 204 93',2)
  for(let i=0;i<9;i++){
   let u=i/9,x=150*u+54*u*u,y=44+162*u-109*u*u
   o('#ffd27028',x,y,11);o(i%3?milk:rose,x,y,3,5)
  }
  pop()
 }
 pop()
}
square()
function bell(r){
 at(-58,45,r)
 b(ink,-5,-23,10,38);o(gold,0,-20,7)
 p(ink,'-42 64Q-30 53 -28 28C-27 -7 27 -7 28 28Q30 53 42 64Z',6)
 p(grad(0,64,'#ffe994','#ee942b','#cb631e','#ffcd58'),'-42 64Q-30 53 -28 28C-27 -7 27 -7 28 28Q30 53 42 64Z')
 p(milk,'-18 36Q-18 16 -9 11',5);p('#8a4221','-31 51Q0 43 31 51',3)
 o(gold,0,64,44,10);o('#652f32',0,65,39,7);o('#e59029',0,66,10);o(milk,-3,64,3)
 pop()
}
function mouse(t,r,tug,speak,bow,step,hat,roll){
 let fur='#b87357'
 at(0,0,bow*.16)
 p(rose,'13 58Q81 86 84 49C87 22 122 33 105 44',4)
 for(let j of [-1,1]){
  at(j*17,73+j*step)
  o(ink,j*3,3,15,7);b(gold,-4,-4,7,6);pop()
 }
 p('#85233f','-24 18L24 18L37 70Q0 82 -38 70Z')
 p('#e44938','-22 20L18 20L16 69H-30Z')
 for(let y of [40,51,62]){b(gold,-14,y,24,2);o(gold,-14,y,3);o(gold,10,y,3)}
 p(milk,'-19 23L1 43L19 23Z')
 at(0,bow*8,tug*.13+bow*.12)
 for(let j of [-1,1]){
  o(ink,j*37,-20,25);o(fur,j*37,-20,23);o(rose,j*37,-19,17)
 }
 o(fur,0,-2,42,38);o('#ffdbac',0,13,37,22)
 for(let j of [-1,1]){
  o(rose,j*28,11,6,4)
  at(17*j,-4,j*tug*.2)
  o(ink,0,0,4.2,tug>.7?1:6);if(tug<.7)o('#fff',1,-2,1.4)
  p(ink,'-5 -10Q-1 -13 5 -11',2);pop()
  for(let k=0;k<3;k++)p(ink,24*j+' '+(14+3*k)+'l'+32*j+' '+(k*8-6),1.2)
 }
 o(ink,0,8,8,5);o(rose,-2,6,2)
 o(ink,0,22,4,1+5*speak)
 at(45*hat,-30-23*hat,-.09+hat*.65)
 p('#e94f45','6 -19Q1 -64 40 -58Q39 -39 6 -19')
 p(ink,'-49 -19Q-28 -11 -19 -38H20Q31 -12 49 -19L39 5Q0 -4 -39 5Z')
 p(gold,'-46 -17Q-24 -7 -18 -36H18Q25 -9 46 -17L38 3Q0 -6 -38 3Z',3);star(0,-17,1.4,gold)
 pop();pop()
 p('#b12c39','-21 36L-54 33M21 36L49 '+(29+59*roll),15)
 bell(r);o('#ffd3ad',-58,33,9,7)
 if(roll<1){
  at(52-52*roll,29+86*roll,.34+1.23*roll,1-roll*.6,1+roll*6.5)
  b(milk,-9,-33,18,66);o('#daa669',0,-33,9,4);if(roll<.25)b(red,-10,-4,20,9);pop()
 }
 o(rose,52,32+60*roll,9,7)
 pop()
}
let layout
function wrap(s){
 if(layout?.s===s)return layout
 let letters=G.letters(s),rows,n
 for(n=30;n>=16;n--){
  c.font='500 '+n+'px Jost,system-ui,sans-serif'
  rows=[];let line=''
  for(let l of letters){
   if(line&&c.measureText(line+l).width>302){
    let j=line.lastIndexOf(' ')
    if(j>0&&l!==' '&&c.measureText(line.slice(j+1)+l).width<=302){
     rows.push(line.slice(0,j));line=line.slice(j+1)
    }else{rows.push(line);line=''}
   }
   if(line||l!==' ')line+=l
  }
  if(line)rows.push(line)
  if(rows.length*n*1.18<=123)break
 }
 return layout={s,rows,n:min(n,104/rows.length)}
}
const iso=s=>'\u2068'+s+'\u2069',head=a=>'en '+year+', '+iso(a[2])+' se propone',by=a=>'de '+iso(a[1])
function paper(a,q,mark){
 let h=296*q
 at(200,167)
 b('#21163077',-167,9,344,h+10)
 b(grad(0,296,'#f9da91','#fff2cf','#fff7df','#f8dfa5'),-172,0,344,h)
 c.save();c.beginPath();c.rect(-172,0,344,h);c.clip()
 for(let j of [-1,1]){
  b('#ae6f40',j*162,0,1,296)
  b('#ae6f4055',j*158,0,1,296)
  b('#b35238',j*72-46,25,92,1);star(j*128,25,.75,red)
 }
 text(String(year),0,31,16,red,56)
 c.font='500 24px Jost,system-ui,sans-serif'
 c.direction='ltr';c.textAlign='center';c.fillStyle=ink
 c.fillText(iso(a[2])+' se propone',0,62,300)
 let {rows,n}=wrap(a[3])
 rows.forEach((s,i)=>text(s,0,131+n*(.34+1.18*(i-(rows.length-1)/2)),n,ink,302))
 text(by(a),0,213,17,'#7f422f',297)
 if(a[4]){
  at(0,a[5]?242:251,-.045,1+.35*(1-mark))
  c.globalAlpha=mark
  let f=['', '#176050','#784091','#ac2835'][a[4]]
  c.strokeStyle=f;c.lineWidth=2;c.strokeRect(-113,-18,226,36);c.lineWidth=.8;c.strokeRect(-109,-14,218,28)
  for(let j of [-1,1])star(j*94,0,1,f)
  text(stamps[a[4]],0,7,21,f,165);pop()
  text(a[5],0,281,17,ink,290)
 }else{
  star(0,251,1.6,red)
  for(let j of [-1,1]){star(20*j,251,.7,red);star(32*j,251,.4,red)}
 }
 pop()
 for(let y of [0,h]){
  b(grad(y-9,y+10,'#db9750','#ffefbd','#ffda87','#ad602e'),-182,y-9,364,19)
  for(let j of [-1,1]){o('#c78748',j*182,y,5,10);o('#884029',j*182,y,2,6)}
 }
 pop()
}
function draw(g,a,t,still=false,mark=1){
 c=g;at(0,0,0,g.canvas.width/400);c.lineCap=c.lineJoin='round'
 c.drawImage(town,0,0,400,500)
 let u=(x,h)=>{let v=min(1,max(0,(t-x)/h));return v*v*(3-2*v)}
 let up=u(.6,1.24),jump=sin(up*PI),zoom=u(2.36,1),q=u(3.35,1.28),bow=u(5.4,.36)-u(6,.55)
 let ring=u(1.8,.34)-u(3.1,.35),r=-.23-.22*zoom+ring*(.64+.61*sin(10*t))
 o('#23193466',261,423,118,22)
 at(260-60*zoom,425,0,1-.29*zoom,1)
 let reel=99+182*zoom
 o('#673343',0,0,91,20);o('#e99f58',0,-6,91,20);o('#ffcf7b',0,-10,88,16)
 b('#992342',-72,-reel,144,reel-7)
 for(let j=0;j<(reel-14)/3.5;j++)p(j%3?'#cc4046':'#ed7160','-71 '+(j*3.5-reel)+'q70 24 142 0',3)
 o('#b25a3e',0,5-reel,91,17);o('#ffcf83',0,-reel,91,17);o('#81433b',0,-reel,26,8)
 pop()
 o('#22162f66',119,417,98*(1-up),17)
 let x=119+141*up-60*zoom,y=309-69*up-156*zoom-78*jump+6*sin(12*t)*(1-u(.36,.23))
 at(x,y,-.19*jump+.04*ring*sin(t*10),1.28-.25*up-.31*zoom)
 mouse(t,r,jump,still?0:t>4.3&&t<7?abs(sin(17*t)):.06,still?0:bow,9*jump*sin(19*t),a?.[4]===3?u(4.6,.5)*mark:0,u(2.86,.53))
 pop()
 if(ring)for(let j=0;j<3;j++)star(x-151+j*9,y-17-j*16,ring,gold)
 if(t>=3.36&&a){
  paper(a,q,mark)
  o('#ffd3ad',237,158,8,6)
  for(let j=-1;j<=1;j++)o(rose,237+j*5,161,2.6,4)
 }
 pop()
}
function score(rate=48000){
 let b=new AudioBuffer({numberOfChannels:1,sampleRate:rate,length:14*rate}),x=b.getChannelData(0)
 function tone(start,f,len,v,k=0){
  for(let j=0;j<len*rate;j++){
   let t=j/rate,h=2*PI*f*t*(k===1?1-.28*t:1)
   x[round(start*rate)+j]+=v*min(1,t*140)*(1-t/len)**3*(sin(h)+.35*sin(2.63*h)+.14*sin(4.1*h))
  }
 }
 for(let t of [.2,.47,.77,1.12,1.5,1.82])tone(t,137,.14,.09,1)
 for(let t of [2.03,2.65,3.19]){tone(t,773,1.6,.17);tone(t,779,1.45,.07)}
 for(let t of [3.57,3.8,4,4.25,4.48,4.63])tone(t,275,.1,.05)
 for(let i=0;i<10;i++)tone(4.74+i*.22,400+(i*73%154),.2,.045,1)
 return b
}
let tour=false,timer,sealed=-1,ac,muted=false,away=false,raf,t=0,prev=0,playing=false,view,table,index=0,movie,job
function pause(){
 clearTimeout(timer);tour=false
 $('#pause')?.remove()
}
let loud=false
function hush(){G.close(ac);ac=null;G.loud(false);window.speechSynthesis?.cancel()}
function play(offset=playing&&t<7?t:2,len=playing&&t<7?7-t:.58){
 if(muted||away)return
 hush()
 function retry(){mute(true);$('#audio').textContent='toca el botón de sonido para volver a intentarlo.'}
 try{
  if(loud)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource();s.buffer=score(24000);s.connect(a.destination)
  s.onended=()=>{if(ac===a)hush()}
  const check=()=>{if(ac===a&&a.state!=='running')retry()}
  a.onstatechange=()=>{if(a.state==='interrupted')check()}
  a.resume().catch(check);s.start(0,offset,len)
  setTimeout(check,850)
 }catch{retry()}
}
function mute(m){
 muted=m;$('#sound').setAttribute('aria-pressed',!m)
 loud=!m;$('#audio').textContent=''
 $('#waves').setAttribute('d',m?'M16 9L22 15M22 9L16 15':'M16 9Q19 12 16 15M19 6Q25 12 19 18')
 if(m)hush();else play()
}
$('#sound').onclick=()=>mute(!muted)
function paint(){
 if(job||away)return
 let m=sealed<0||calm.matches?1:min(1,(now()-sealed)/.35)
 draw(C.getContext('2d'),view,t,calm.matches,m)
 if(m<1&&!playing){cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)}
}
function frame(){
 cancelAnimationFrame(raf)
 if(!playing||away||job||G.reading())return
 let n=now();t+=max(0,n-prev);prev=n
 if(calm.matches)t=8
 paint()
 if(t>=7){playing=false;show()}
 else raf=requestAnimationFrame(frame)
}
function start(a){
 clearTimeout(timer);hush();sealed=-1;scrollTo(0,0);view=a;t=calm.matches?8:0;playing=true;prev=now()
 panel('el pregonero está trepando al carrete de hilo.')
 btn(A,'abrir el papel',finish)
 if(tour)stopButton()
 play();frame()
}
function finish(){hush();playing=false;t=8;show()}
calm.onchange=()=>{pause();if(playing)finish();else paint()}
G.nap(()=>{pause();away=true;hush();job?.abort();cancelAnimationFrame(raf)},()=>{
 away=false;prev=now()
 if(playing){play();frame()}
 else{refresh();paint()}
})
document.fonts?.load('500 20px Jost').then(()=>{layout=null;paint()},()=>{})
function add(e,k,s){
 let x=document.createElement(k)
 if(s!==undefined)x.textContent=s
 e.append(x);return x
}
function btn(e,s,f,k=''){
 let x=add(e,'button',s);x.type='button';x.className=k;x.onclick=f;return x
}
function field(e,s,v='',multi=false){
 let x=add(add(e,'label',s),multi?'textarea':'input')
 x.dir='auto';x.autocomplete='off';x.value=v
 if(multi)x.rows=3
 return x
}
const val=x=>x.value.trim().replace(/\s+/gu,' ')
function fail(s,x){
 clean()
 if(x){
  let p=document.createElement('p');p.id='error';p.setAttribute('role','alert')
  x.before(p);p.textContent=s;x.setAttribute('aria-describedby','error')
  x.focus({preventScroll:true});x.scrollIntoView({block:'center'})
 }else{info.textContent=s;info.scrollIntoView({block:'nearest'})}
 return null
}
function clean(){
 $('#error')?.remove()
 $('[aria-describedby="error"]')?.removeAttribute('aria-describedby')
 info.replaceChildren();box.hidden=true;box.value=''
}
function panel(s){
 let move=A.contains(document.activeElement)
 A.after(M);A.replaceChildren();Y.className='';Y.textContent=s;M.hidden=playing||!!table||t>0;clean()
 if(move)queueMicrotask(()=>{
  if(!G.reading()&&document.activeElement===document.body)A.querySelector('button')?.focus()
 })
 $('h1').hidden=!!table||t>0
 C.setAttribute('aria-label',t>3?'el pregonero levanta el papel con el pregón.':'un ratón con abrigo rojo. una campana que pesa lo suyo.')
 paint()
}
function share(a){
 pause()
 if(!fits(a))return fail('un poco más corto para que quepa en el enlace, por favor.')
 G.send(location.origin+'/es/resolved/you/#'+G.write(a),{info,box})
}
function ready(){
 t=0;playing=false
 panel(view[4]?'una respuesta de '+iso(view[2]):'para '+iso(view[2])+' · '+by(view))
 btn(A,'toca la campana',()=>start(view),'main')
}
const summary=a=>[head(a),a[3],by(a),stamps[a[4]],a[5]].filter(Boolean).join('\n')
function show(word=''){
 let a=view
 panel(summary(a))
 Y.className='spoken'
 if(table){
  let next=index+1
  if(next<table[1].length){
   btn(A,'siguiente',()=>readSeat(next),'main')
   if(tour){
    stopButton()
    timer=setTimeout(()=>{if(tour)readSeat(next)},8000)
   }
  }else{pause();btn(A,'otra vuelta',()=>readSeat(0),'main')}
  btn(A,'enviar todos',()=>share(table))
 }else if(!a[4]){
  let choices=add(A,'div');choices.className='stamps'
  choices.setAttribute('role','group');choices.setAttribute('aria-label','elige un sello')
  stamps.forEach((s,k)=>{
   if(k)btn(choices,s,()=>{
    view=[...a.slice(0,4),k,word,'']
    reply()
   })
  })
 }else{
  if(a[6])btn(A,'abrir el de '+iso(a[1]),()=>start([0,a[2],a[1],a[6],0,'','']),'main big')
  else btn(A,'pídele a '+iso(a[2])+' que escriba uno para '+iso(a[1]),()=>share([0,a[2],a[1],'',0,'','']),'main')
 }
 btn(extras(a),'¡bis!',()=>{pause();start(a)},'en silencio')
}
function reply(ring=true){
 hush();t=8;sealed=ring?now():-1
 if(ring)view[4]===1?play(2,.59):play(.14,.34)
 let a=view
 panel(nod[a[4]]+'\n'+stamps[a[4]]+(a[5]?' · '+a[5]:''))
 btn(A,'escribe uno para '+iso(a[1]),()=>write(a),'main big')
 btn(A,'responder',()=>share(a))
 btn(A,a[5]?'editar':'+ palabra',()=>{
  desk('debajo del sello')
  D.querySelector('p').hidden=true
  let x=field(F,'una palabra · hasta 16 letras',a[5])
  btn(F,'hecho',()=>{
   let word=val(x)
   if(word&&(!ok(word,16)||/\s/u.test(word)))return fail('una palabra · hasta 16 letras',x)
   view=a.slice();view[5]=word;closeDesk();reply(false)
  },'main')
  open();x.focus()
 },'en silencio')
 btn(A,'otro sello',()=>{view=[...a.slice(0,4),0,'',''];show(a[5])},'en silencio')
 filmButton(extras(a),()=>a)
}
function extras(a){
 btn(A,'letra grande',()=>{pause();G.bigger(summary(a))},'en silencio')
 let menu=add(A,'details')
 add(menu,'summary','más')
 menu.ontoggle=()=>{if(menu.open)pause()}
 if(window.speechSynthesis&&window.SpeechSynthesisUtterance)btn(menu,'escuchar',()=>{
  pause();hush();let speech=new SpeechSynthesisUtterance(summary(a))
  speech.lang=document.documentElement.lang||'en';speechSynthesis.speak(speech)
 },'en silencio')
 picture(a,menu)
 menu.append(M);M.hidden=false
 return menu
}
let resume=false
function desk(title){
 pause();hush();cancelAnimationFrame(raf);resume=playing;F.oninput=clean
 D.querySelector('p').hidden=false
 sealed=-1;paint()
 F.replaceChildren();clean();D.append(foot);$('#title').textContent=title
}
function open(){
 if(!D.open)D.showModal()
 D.scrollTop=0
}
G.fit(D)
if(window.ResizeObserver)new ResizeObserver(()=>{
 let v=window.visualViewport
 if(D.open&&v&&v.scale<=1.05)D.style.setProperty('--vt',v.offsetTop+max(12,(v.height-D.offsetHeight)/2)+'px')
}).observe(D)
$('#back').onclick=()=>D.close()
D.onclose=()=>{
 if(D.open)return
 job?.abort()
 document.body.append(foot);clean()
 F.replaceChildren()
 if(resume&&playing){prev=now();play();frame()}
 else refresh()
}
function closeDesk(){
 resume=false;playing=false;D.close();document.body.append(foot)
 $('#bad').textContent='';scrollTo(0,0)
}
let loan=0
function pen(who='',value=''){
 let x=field(F,'en '+year+', '+(who?iso(who):'esa persona')+' se propone · 70 letras',value,true)
 btn(F,'dame una idea',()=>{
  let s
  do{s=loans[loan++%loans.length]}while(s===x.value)
  x.value=s;x.dispatchEvent(new Event('input',{bubbles:true}));x.focus()
 })
 return x
}
function words(x){
 let s=val(x)
 return ok(s,70)?s:fail('un propósito de hasta 70 letras',x)
}
function write(back,blank){
 desk(back?'escribe uno para '+iso(back[1]):'para alguien más')
 let fixed=back?[back[2],back[1]]:blank?.slice(1,3),me,you
 if(!fixed){
  me=field(F,'tu nombre · 20 letras')
  you=field(F,'su nombre · 20 letras')
 }else add(F,'p',by([0,fixed[0]]))
 let x=pen(fixed?.[1])
 function draft(){
  let n=fixed||[val(me),val(you)]
  if(!names(n))return fail('dos nombres distintos, de hasta 20 letras cada uno',ok(n[0],20)?you:me)
  let s=words(x)
  return s&&[0,...n,s,0,'','']
 }
 btn(F,'ver el papel',()=>{let a=draft();if(a)proof(a)},'en silencio')
 let row=add(F,'div')
 btn(row,back?'envía ambos':'enviar',()=>{
  let a=draft()
  if(a)share(back?[...back.slice(0,6),a[3]]:a)
 },'main')
 filmButton(row,draft)
 if(back)btn(F,'solo mi respuesta',()=>share(back),'en silencio')
 open()
}
$('#one').onclick=()=>write()
$('#many').onclick=()=>{
 desk('para toda la mesa')
 add(F,'p',rule+' de dos a ocho nombres, 20 letras cada uno.')
 let people=add(F,'div'),inputs=[]
 function seat(){
  let x=field(people,'nombre '+(inputs.length+1))
  inputs.push(x)
  if(inputs.length>2)x.focus()
  if(inputs.length===8)more.hidden=true
 }
 seat();seat()
 let more=btn(F,'otro nombre',seat)
 btn(F,'sortear',()=>{
  let used=inputs.filter(x=>val(x)),n=used.map(val)
  if(n.length<2)return fail('al menos dos nombres',inputs.find(x=>!val(x)))
  let i=n.findIndex((_,j)=>!names(n.slice(0,j+1)))
  if(i>=0)return fail('nombres distintos · hasta 20 letras cada uno',used[i])
  let id=crypto.getRandomValues(new Uint32Array(1))[0]||1
  closeDesk();lobby([id,n,n.map(()=>'')])
 },'main')
 open()
}
// A second tab can arrive while this one is still in the chat.
addEventListener('storage',e=>{
 if(table&&e.newValue&&e.key==='resolved:'+table[0])refresh()
})
function refresh(){
 if(!table||view||D.open||away)return
 let merged
 try{merged=join(table)}catch{return lobby(table)}
 if(merged[2].some((s,i)=>s!==table[2][i]))lobby(merged)
}
function lobby(a){
 try{table=join(a)}catch{
  table=a;$('#bad').textContent='los dos enlaces no caben en uno. aquí ves el que abriste.'
 }
 view=null;playing=false;t=0
 let [,n,b]=table,left=n.filter((_,i)=>!b[i]),done=n.filter((_,i)=>b[i])
 if(!$('#bad').textContent&&fits(table)&&location.hash!=='#'+G.write(table)){
  try{history.replaceState(history.state,'','#'+G.write(table))}catch{}
 }
 if(!left.length){
  panel('ya están todos los propósitos. envíalos juntos para que toda la mesa pueda leerlos.')
  btn(A,'toca la campana',()=>readSeat(0),'main')
  btn(A,'enviar todos',()=>share(table))
  return
 }
 panel(done.length?done.length+' de '+n.length+' en este enlace · '+done.map(iso).join(', ')+
  '\nsi ves tu nombre abajo, tócalo. si no, pasa este enlace.':
  'toca tu nombre para ver a quién le vas a escribir. luego pasa el enlace.')
 n.forEach((s,i)=>{if(!b[i])btn(A,s,()=>turn(i)).dir='auto'})
 add(A,'div')
 btn(A,left.length===1?'envía a '+iso(left[0]):done.length?'pásalo':'enviar a quien empieza',()=>share(table),done.length?'main':'en silencio')
 if(done.length){
  if(saved){
   let help=add(A,'details');add(help,'summary','¿dos enlaces?')
   add(help,'p','abre los dos en el mismo navegador de este teléfono. revisa los nombres y pasa el enlace que los reúne.')
  }else add(A,'p','este navegador no puede juntar enlaces. espera tu turno y usa el enlace más reciente.')
 }else btn(A,'otra mesa',()=>$('#many').click(),'en silencio')
}
function turn(i){
 let [id,n,b]=table
 if(b[i])return fail('ese ya está.')
 desk('te toca')
 let x=pen(n[target(table,i)])
 btn(F,'añadirlo',()=>{
  let s=words(x)
  if(!s)return
  let current
  try{current=join(table)}catch{return fail('estos dos enlaces son demasiado largos para juntarlos.')}
  if(current[2][i]){
   return fail('ya llegó un propósito de esa persona. copia tu frase antes de volver.',x)
  }
  let v=[...current[2]];v[i]=s
  if(!fits([id,n,v]))return fail('un poco más corto para que quepa en el enlace, por favor.',x)
  let a
  try{a=join([id,n,v])}catch{return fail('un poco más corto para que quepa en el enlace, por favor.',x)}
  x.value='';closeDesk();lobby(a)
 },'main')
 open()
}
function stopButton(){
 let b=btn(A,'de uno en uno',()=>{pause();A.querySelector('button')?.focus()})
 b.id='pause'
}
function readSeat(i){
 if(!i)tour=!calm.matches
 index=i;start(slip(table,i))
}
function load(){
 pause();sealed=-1;hush();playing=false;cancelAnimationFrame(raf);job?.abort()
 if(D.open)closeDesk()
 table=null;view=sample;$('#bad').textContent=''
 if(location.hash||location.pathname.includes('/you/')){
  try{
   let a=check(G.read())
   if(a[0])return lobby(a)
   if(!a[3]){
    view=null;t=0;panel('un papel en blanco para que '+iso(a[1])+' lo llene.')
    btn(A,'escribe para '+a[2],()=>write(null,a),'main')
    write(null,a);return
   }
   view=a
  }catch{$('#bad').textContent="falta parte del enlace. aquí va un propósito."}
 }
 ready()
}
addEventListener('hashchange',load)
function print(a){
 let e=sheet();draw(e.getContext('2d'),a,8,true);return e
}
function proof(a){
 let e=print(a)
 e.setAttribute('role','img');e.setAttribute('aria-label',summary(a))
 F.querySelector('.proof')?.remove()
 let x=add(F,'div');x.className='proof'
 x.append(e);picture(a,x);btn(x,'volver a escribir',()=>{x.remove();D.scrollTop=0})
 x.scrollIntoView({block:'nearest'})
 F.addEventListener('input',()=>x.remove(),{once:true})
}
async function save(file){
 try{
  let files=[file]
  if(navigator.canShare?.({files})){await navigator.share({files});return}
 }catch(e){if(e.name==='AbortError')return}
 let a=add(document.body,'a')
 a.href=URL.createObjectURL(file);a.download=file.name;a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function picture(a,parent=A){
 let file,b=btn(parent,'guardar el papel',()=>{
  pause();if(file)return save(file)
  b.disabled=true
  print(a).toBlob(blob=>{
   b.disabled=false
   if(!blob)return fail('vuelve a intentar guardar la imagen.')
   file=new File([blob],'resolved.png',{type:'image/png'})
   b.textContent='enviar o guardar'
   if(!navigator.canShare)save(file)
  })
 })
}
import('/weightless/movie.js').then(m=>movie=m,()=>{movie=false})
function filmButton(e,draft){
 let file,tag
 let b=btn(e,'en video',async()=>{
  if(job)return
  let a=draft();if(!a)return
  let k=G.write(a)
  if(file&&tag===k)return save(file)
  if(!movie)return fail(movie===false?'aquí no se puede hacer el video. prueba con el enlace.':'espera un momento y vuelve a intentarlo.')
  clean();hush()
  let size={width:800,height:1000,fps:30},work=job=new AbortController()
  let controls=[...document.querySelectorAll(D.open?'#fields button,#fields input,#fields textarea':'main button')]
  controls.forEach(x=>x.disabled=true);b.textContent='0%'
  try{
   let sound=score()
   if(!(await movie.canFilm({...size,sound})).ok||work.signal.aborted)throw 0
   let out=await movie.film({...size,seconds:14,bitrate:4e6,signal:work.signal,sound,
    draw:(g,t)=>draw(g,a,t),onProgress:p=>b.textContent=round(p*100)+'%'})
   if(work.signal.aborted)return
   file=new File([out.blob],'resolved.mp4',{type:'video/mp4'});tag=k;b.textContent='envía o guarda'
  }catch{if(!work.signal.aborted){fail('esta vez no se pudo hacer el video. prueba con el enlace.');b.textContent='en video'}}
  finally{
   if(work.signal.aborted)b.textContent='en video'
   controls.forEach(x=>x.disabled=false);job=null;paint()
   if(!away&&b.isConnected&&b.closest('dialog')?.open)b.focus()
  }
 })
 if(D.contains(e))F.oninput=()=>{clean();file=null;b.textContent='en video'}
}
window.RESOLVED={seconds:14,draw:(ctx,t)=>draw(ctx,view||sample,t),sound:()=>score()}
load()
})()
