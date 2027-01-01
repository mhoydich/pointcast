/* A game for two phones and one chat, about a week long. Each person hides five ducks in the reeds of their own pond and throws three frozen peas a turn at the other one. Peas because bread is bad for ducks. An otter in waders keeps count and is usually one over, having counted her own reflection. The whole game, both ponds and every throw, travels in the link; it’s on your honor, and the page says so: pointcast.xyz/ducks/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 board=$('#squares'),water=$('#water canvas'),top=$('#marsh').getContext('2d'),title=$('h2'),
 who=$('#name'),line=$('#line'),info=$('#status'),box=$('#link'),F=$('#film'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,cos,sin,exp,max,min,abs,floor,round}=Math,
 clamp=x=>max(0,min(1,x)),iso=s=>'\u2068'+s+'\u2069',now=()=>performance.now()/1000,
 set=(id,s)=>$('#'+id).textContent=s,show=(id,b)=>$('#'+id).hidden=!b,
 es=/^es\b/i.test(document.documentElement.lang),dict=new Map(`
pointcast|pointcast
how to play|cómo jugar
sound off|sin audio
sound on|sonido
five ducks|cinco patos
an otter in waders counts ducks on a clipboard.|una nutria con botas de pesca cuenta patos en su libreta.
pond|estanque
your name · optional · 14 letters|tu nombre · opcional · 14 letras
a line with this turn · optional · 40 letters|un mensaje · opcional · 40 letras
send it|enviar
as a video|en video
copy link|copiar
every throw|cada tiro
it's on your honor, the ducks are in the link.|jugamos de buena fe. los patos van en el enlace.
pip|pipo
i was a lily pad.|yo era una hoja de nenúfar.
i blinked.|parpadeé.
dot|peca
you walked right past me on tuesday.|el martes pasaste justo a mi lado.
i was here first.|yo llegué primero.
fig|higo
i thought we’d finished.|creí que ya habíamos terminado.
is it lunch already?|¿ya es hora de comer?
bean|frijol
i came out for one pea.|solo salí por un chícharo.
has anyone seen my hat?|¿alguien vio mi sombrero?
moss|musgo
i was counting the fish.|estaba contando peces.
i got as far as two.|llegué hasta dos.
hide five ducks in your pond. tap a duck to pick it up, then tap its new square.|esconde cinco patos en tu estanque. para mover uno, tócalo y luego toca otra casilla.
both hide five. pond one throws first. after each turn, send the new link back in the same chat.|cada quien esconde cinco. empieza el estanque uno. después de cada turno, devuelve el enlace nuevo por el mismo chat.
tap three different squares in the other pond. one frozen pea per tap. on the very last square, one pea will do.|toca tres casillas distintas del otro estanque. con cada toque lanzas un chícharo congelado. también se aceptan guisantes y arvejas. si solo queda una casilla, basta con uno.
a ring means water. an exclamation point means a duck is one square away, even diagonally. ducks you’ve found still count.|un círculo indica agua. si ves el signo de admiración, hay un pato a una casilla de distancia, incluso en diagonal. los que ya encontraste también cuentan.
finish the round. if pond one finds all five, pond two gets one last turn to tie. five each and the ducks swap ponds.|hay que terminar la ronda. si el estanque uno encuentra los cinco, el dos tiene un último turno para empatar. si empatan, los patos cambian de estanque.
open the latest link from the other player. each link carries one message and every throw. stay in the same browser so it can recognize your turns.|abre el último enlace que te mandaron. cada enlace lleva un mensaje y todos los tiros. usa el mismo navegador para que reconozca tus turnos.
first pond|estanque uno
second pond|estanque dos
a draw. the ducks swap ponds!|¡empate! los patos cambian de estanque.
{who} wins!|¡gana {who}!
water|agua
duck next door|hay un pato al lado
an earlier link. here’s the latest i have.|ese enlace es de antes. aquí va el último que tengo.
we’ve opened this one before.|ya abrimos este enlace.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
empty|libre
untried|sin probar
{pond} · home pond|{pond} · en casa
from {who} · {line}|de {who} · {line}
hide five ducks · {n}/5|esconde cinco patos · {n}/5
your pond · replay|tu estanque · repetición
their turn · wait for a new link|le toca a la otra persona · espera el enlace nuevo
send your turn back|envía tu turno
your turn · {n} peas left|tu turno · {n} chícharos
your turn · one pea left|tu turno · un chícharo
found · |patos encontrados · 
hide them for me|escóndelos
throw my peas|lanzar
tap a duck to move it.|toca un pato para moverlo.
tap five squares. i’ll count.|toca cinco casillas. yo cuento.
six. sorry. i counted my reflection.|seis. perdón. conté mi reflejo.
skip replay|saltar
send my ducks|enviar patos
send my turn|enviar turno
send the results|enviar resultado
share again|reenviar
their throws · {list}|sus tiros · {list}
tap their pond to throw.|toca el otro estanque para lanzar.
five! send it back. they get one last turn.|¡cinco! manda el enlace. la otra persona tiene un último turno.
your link. send it in the chat, then wait for theirs.|este enlace es tuyo. mándalo al chat y espera a que te manden el siguiente.
keep this tab open. only open links they send back.|deja esta pestaña abierta. abre solo los enlaces que te manden.
duck found · {duck}|pato encontrado · {duck}
hidden duck · {duck}|pato escondido · {duck}
try sound again|probar sonido
if you made this link, wait for a reply.|si tú hiciste este enlace, espera la respuesta.
three peas coming in.|ahí vienen tres chícharos.
three peas. anywhere you like.|tres chícharos. donde quieras.
last turn. five makes a draw.|último turno. con cinco empatas.
they throw first.|el otro estanque tira primero.
again?|¿otra?
see their throws|ver sus tiros
new game|otra más
which pond was yours? second goes first now.|¿cuál era tu estanque? ahora empieza el segundo.
picked up|en la mano
tap an empty square.|toca una casilla libre.
a visible name, up to 14 letters.|escribe un nombre visible de hasta 14 letras.
up to 40 visible letters, please.|hasta 40 letras visibles, por favor.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
close|salir
got a pea?|¿un chícharo?
send or save|compartir
make video|haz video
cancel · {n}%|parar · {n}%
silent video|video sin sonido
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
on the board, use the arrows or type a square like b4. press enter to play.|en el tablero, usa las flechas o escribe una casilla como b4. pulsa enter para jugar.
you throw first when it comes back.|cuando vuelva el enlace, tú tiras primero.
you|tú
one pea coming in.|ahí viene un chícharo.
`.trimStart().split('\n').filter(Boolean).map(r=>r.split('|')))
function L(s,a={}){return (es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>a[k])}
if(es){
 function translate(root){
  for(let t of root.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('button,h1,label,summary,#honor').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
const calls=[
 ['pip','i was a lily pad.','i blinked.'],
 ['dot','you walked right past me on tuesday.','i was here first.'],
 ['fig','i thought we’d finished.','is it lunch already?'],
 ['bean','i came out for one pea.','has anyone seen my hat?'],
 ['moss','i was counting the fish.','i got as far as two.']
]
const rules=[
 'hide five ducks in your pond. tap a duck to pick it up, then tap its new square.',
 'both hide five. pond one throws first. after each turn, send the new link back in the same chat.',
 'tap three different squares in the other pond. one frozen pea per tap. on the very last square, one pea will do.',
 'on the board, use the arrows or type a square like b4. press enter to play.',
 'a ring means water. an exclamation point means a duck is one square away, even diagonally. ducks you’ve found still count.',
 'finish the round. if pond one finds all five, pond two gets one last turn to tie. five each and the ducks swap ponds.',
 'open the latest link from the other player. each link carries one message and every throw. stay in the same browser so it can recognize your turns.',
 "it's on your honor, the ducks are in the link."
]
const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',
 square=i=>'ABCDEFGH'[i%8]+(1+floor(i/8)),num=(x,n)=>Number.isInteger(x)&&x>=0&&x<n,
 clean=s=>s.trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=n*12&&clean(s)===s&&G.letters(s).length<=n&&
 (!s||/[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u00ad]/u.test(s),
 fresh=(n=['',''])=>({id:crypto.getRandomValues(new Uint32Array(1))[0],n,p:[[],[]],t:[],line:''}),
 next=a=>!a.p[0].length?0:!a.p[1].length?1:a.t.length%2,
 shots=(a,i)=>a.t.filter((_,j)=>j%2===i).flat(),
 count=(a,i)=>a.p[1-i].filter(x=>shots(a,i).includes(x)).length,
 over=a=>a.t.length%2===0&&max(count(a,0),count(a,1))===5,
 tied=a=>count(a,0)===5&&count(a,1)===5,
 quota=(a,i)=>min(3,64-shots(a,i).length),
 distinct=r=>Array.isArray(r)&&r.length<=64&&r.every(x=>num(x,64))&&new Set(r).size===r.length
function result(p,x){
 let k=p.indexOf(x)
 if(k>=0)return k
 return p.some(y=>abs(x%8-y%8)<=1&&abs((x>>3)-(y>>3))<=1)?-2:-1
}
// A different shuffle for each pond. Honor system, not a secret.
function order(id,i){
 let r=Array.from({length:64},(_,j)=>j),s=id+i
 for(let j=63;j;j--){
  s=(Math.imul(s,1664525)+1013904223)>>>0
  let k=floor(s/4294967296*(j+1))
  ;[r[k],r[j]]=[r[j],r[k]]
 }
 return r
}
function wire(a){
 return [a.id,a.n,a.p.map((p,i)=>{
  let r=order(a.id,i);return p.map(x=>alphabet[r[x]]).join('')
 }),a.t.map(t=>t.map(x=>alphabet[x]).join('')),a.line]
}
const pack=a=>G.write(wire(a))
function unpack(v){
 if(!Array.isArray(v)||v.length!==5)throw 0
 let [id,n,u,t,s]=v
 if(!num(id,4294967296)||!Array.isArray(n)||n.length!==2||!n.every(x=>good(x,14))||
 !Array.isArray(u)||u.length!==2||!Array.isArray(t)||t.length>44||!good(s,40))throw 0
 let p=u.map((w,i)=>{
  if(typeof w!=='string'||w.length!==0&&w.length!==5)throw 0
  let r=order(id,i),z=Array.from(w,x=>r.indexOf(alphabet.indexOf(x)))
  if(z.length!==w.length||!distinct(z))throw 0
  return z
 })
 if(!p[0].length&&!p[1].length||t.length&&p.some(r=>!r.length))throw 0
 let a={id,n,p,t:[],line:s}
 for(let w of t){
  let i=next(a)
  if(over(a)||typeof w!=='string'||w.length!==quota(a,i))throw 0
  let r=Array.from(w,x=>alphabet.indexOf(x))
  if(!distinct([...shots(a,i),...r]))throw 0
  a.t.push(r)
 }
 if(pack(a).length>4096)throw 0
 return a
}
const player=(a,i)=>a.n[i]?iso(a.n[i]):L(i?'second pond':'first pond')
function outcome(a){
 return tied(a)?L('a draw. the ducks swap ponds!'):L('{who} wins!',{who:player(a,count(a,0)===5?0:1)})
}
function report(p,x,talk=false){
 let k=result(p,x),s=k<0?L(k===-1?'water':'duck next door'):L('duck found · {duck}',{duck:L(calls[k][0])})
 if(k>=0&&talk)s+=' · '+L(calls[k][1+x%2])
 return square(x)+' · '+s
}

// The marsh, in the last light before supper.
const ink='#112934',cream='#fff1ce',gold='#ffcc67',lime='#c4ed65',rust='#e26443'
let c
function at(x=0,y=0,z=1,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=f;c.fill()}
function path(f,d,w){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function grad(h,...colors){
 let a=c.createLinearGradient(0,0,0,h)
 colors.forEach((f,i)=>a.addColorStop(i/(colors.length-1),f));return a
}
function text(s,x,y,n,w,f=cream,book=false){
 c.font=book?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function paint(g,w,h,fn){
 c=g;let W=g.canvas.width,H=g.canvas.height,k=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';rect(ink,0,0,W,H)
 at((W-w*k)/2,(H-h*k)/2,k);fn();pop();pop()
}
function reeds(x,y,z,r=0){
 at(x,y,z,r)
 path('#174641','-15 0Q-15 -20 -21 -26L-6 -6Q-8 -28 -4 -42Q0 -17 2 -7Q6 -26 22 -30Q11 -18 10 0')
 path('#9fbc6a','-9 0Q-10 -13 -16 -22Q-6 -15 -4 0M2 0Q4 -23 12 -35L6 0')
 path('#d4be69','-1 0L-5 -31M9 0L17 -20',1.6)
 path('#974630','-5 -28L-7 -39M17 -19L20 -28',4)
 oval('#07323f88',0,0,18,2);pop()
}
function duck(i,x,y,z,wave=0){
 at(x,y,z)
 let f=[gold,'#fff3d7','#f9c86c','#e5a575','#b6dcd2'][i]
 oval('#092a3e77',-1,11,20,4)
 path(ink,'-20 -6Q-12 -2 -4 -6Q10 -11 15 0Q18 14 -3 13Q-18 12 -20 -6')
 path(f,'-19 -5Q-11 0 2 -6Q17 -5 13 6Q6 14 -8 10Q-16 8 -19 -5')
 oval(ink,6,-6,10);oval(i===4?'#217261':f,6,-6,9)
 if(i===2)path('#ed7842','-3 -2Q4 4 14 -2L13 2Q5 7 -3 1')
 oval('#fc852b',16,-4,6,2.8);oval(ink,10,-8,1.8,2.3);oval(cream,10.6,-8.7,.65)
 oval('#f38a6199',4,-4,2.6,1.6)
 if(i===0){oval(rust,4,-14,10,3.6,-.18);oval('#ad3828',3,-18,1.5)}
 if(i===1){path('#62aacf','-2 -13L-8 -19Q1 -22 3 -16Q10 -24 13 -20L10 -13Z');oval('#317ca3',4,-15,2.4)}
 if(i===3){oval('#825233',6,-14,13,2);rect('#ffe087',-1,-20,13,6);rect('#745741',-1,-16,13,2)}
 if(i===4){path(cream,'-2 -1Q5 4 13 0L12 2Q5 6 -2 1')}
 at(-4,3,1,wave*1.3)
 path('#182c3544','4 1Q-3 11 -13 0L-14 -4Z')
 path(i===4?'#498a90':'#fff0b8','3 1Q-6 8 -14 -4L-10 -2L-12 -6Q0 -6 3 1')
 pop();pop()
}
function otter(x,y,z){
 at(x,y,z)
 oval('#8c432a',0,39,35,48)
 path('#68a998','-27 5L-19 7L-17 31H16L20 7L28 5L25 31L34 39L35 75H-36L-34 36L-26 30Z')
 for(let j of [-1,1]){
  oval(gold,20*j,30,3);oval(ink,28*j,-20,10)
  oval('#bf7440',28*j,-20,8);oval('#673127',28*j,-20,5)
 }
 oval(ink,0,-4,36,31);oval('#b86737',0,-5,34,29)
 oval('#db9151',-4,-7,29,24)
 for(let j of [-1,1]){
  oval(ink,13*j,-10,3.2,4.7);oval('white',13*j+1,-12,1.2)
  oval('#ffe1a2',8*j,5,15,10)
  for(let k of [-1,1])path(cream,(j*16)+' 5l'+(j*24)+' '+k*5,1.1)
 }
 oval(ink,0,-1,7,4.8);oval('#956f57',-2,-3,2,1)
 path(ink,'0 2V7Q-2 10 -6 8M0 7Q3 10 6 8',1.65)
 at(-29,38,1,-.22);rect('#74422d',-23,-19,44,57)
 rect(cream,-20,-16,38,49);rect('#728984',-10,-22,19,9)
 for(let i=0;i<5;i++)path('#85492f',(-15+i*6)+' -4l-1 13',1.7)
 path('#85492f','-18 9L5 -5',1.8);pop()
 oval('#ad572e',-47,37,9,12,-.5)
 path(gold,'29 40L2 17',4);path(ink,'1 16L-3 13',2)
 oval('#b46637',24,37,12,9,-.65);pop()
}
function marsh(w,h){
 rect(grad(h,'#132c42','#315968','#e79861','#25535b'),0,0,w,h)
 oval('#ffdb86',w*.73,h*.47,h*.28)
 for(let i=0;i<41;i++){
  let x=i*79%w
  oval(cream,x,i*37%(h*.45),i%3?.65:1.2)
  oval('#143c48',x,h*.76,12+w*.06,h*(.1+.075*cos(i*7)))
 }
 rect('#24555c',0,h*.78,w,h*.22)
 for(let i=0;i<48;i++)rect(i%4?'#55a39b88':'#fbc57499',i*73%w,h*(.79+i*13%20/100),i%17+4,1)
}
function banner(g,swap,t){
 paint(g,400,115,()=>{
  marsh(400,115);otter(302,48,1.05);reeds(386,117,1.6);reeds(12,118,.95)
  text(L('five ducks'),132,59,45,221,cream,true)
  for(let i=0;i<5;i++){
   if(swap){
    duck(i,18+i*22+126*t,77,.5)
    at(238-i*22-126*t,102);c.scale(-1,1);duck(4-i,0,0,.5);pop()
   }else duck(i,42+42*i,93+i%2*7,.88)
  }
 })
}
function splash(x,y,t){
 at(x,y);c.globalAlpha=1-t
 for(let j=0;j<6;j++)oval(cream,(j-2.5)*12*t,-sin(t*PI)*(j%2?18:28),2,3)
 oval('#b3fff177',0,3,24*t,7*t);pop()
}
function pea(x,y,z=1){
 oval(ink,x,y,5.1*z);oval(lime,x,y,4.3*z);oval('#fbffc7',x-z,y-z,1.5*z)
}
function pond(p,hits,reveal,flash=-1,t=2){
 rect(grad(400,'#2d7478','#175161','#133c50'),0,0,400,400)
 for(let j=0;j<64;j++){
  let x=j%8*50,y=(j>>3)*50,k=p.indexOf(j),hit=hits.includes(j)
  at(x+25,y+25)
  rect(hit?'#061d32a6':(j+(j>>3))%2?'#ffffff07':'#07273a19',-25,-25,50,50)
  for(let i=0;i<5;i++)oval('#95ebdb42',(j*11+i*13)%33-16,(j*29+7*i)%38-19,2+i,1)
  if(hit&&result(p,j)===-2){
   reeds(-3,17,.84,j===flash?sin(t*22)*max(0,1-t)*.35:0)
   text('!',14,-1,28,13,gold)
  }else if(hit&&k<0){
   path('#a4d0d1','-13 2a13 6 0 1 0 26 0a13 6 0 1 0 -26 0',2)
   oval('#84bcc4',0,2,4,2)
  }else if(k>=0&&(hit||reveal)){
   duck(k,0,1,1,j===flash?clamp(sin(min(1,t)*PI)):0)
  }else if(j%7===3||j%11===0){
   oval('#1b514f',0,4,14,8);oval('#589775',0,2,14,8)
   path('#28685d','-15 -3L0 1L-14 3')
   if(j%3)oval('#f7b698',5,-3,3,3)
  }else if(j%5===2)reeds(2,13,.62)
  else path('#8ed2c580','-8 2q4 -3 8 0t8 0',1.5)
  if(hit)pea(-17,16,.78)
  if(j===flash&&t<1)splash(0,3,t)
  pop()
 }
 for(let i=50;i<400;i+=50){rect('#b2e8d64a',i-1,0,2,400);rect('#b2e8d64a',0,i-1,400,2)}
}

let g,me,mode,places,toss,token,cur,seen,away=false,muted=true,ac,job,file,movie,audio,
 focus=0,raf,clock=0,last=0,playIndex=0,swapping=false,flash=-1,lift=-1
const memory=new Map(),key=a=>'ducks.'+a.id,
 read=k=>{
  if(memory.has(k))return JSON.parse(memory.get(k))
  for(let store of ['sessionStorage','localStorage'])try{
   let s=window[store].getItem(k)
   if(s)return JSON.parse(s)
  }catch{}
 },
 remember=(k,v)=>{
  let s=JSON.stringify(v)
  try{
   localStorage.setItem(k,s)
   memory.delete(k)
   try{sessionStorage.removeItem(k)}catch{}
   return
  }catch{}
  try{sessionStorage.setItem(k,s);memory.delete(k)}catch{memory.set(k,s)}
  set('notice',L('keep this tab open. only open links they send back.'))
 },
 size=a=>a.t.length+Number(!!a.p[0].length)+Number(!!a.p[1].length),
 final=()=>mode==='end'||mode==='ready'&&over(proposal()),
 replay=()=>mode==='watch',hiding=()=>mode==='hide',
 loading=()=>hiding()&&places.length===5&&!(me===0&&g.p[1].length),
 ourTurn=()=>!g.p[me].length?'hide':'throw'
function proposal(){
 let a={...g,n:g.n.slice(),p:g.p.slice(),t:g.t.slice(),line:clean(line.value)}
 if(!g.p[me].length){a.n[me]=clean(who.value);a.p[me]=places.slice()}
 if(toss.length)a.t.push(toss.slice())
 return a
}
function clear(){
 info.replaceChildren();box.hidden=true;box.value='';file=null
 set('error','');F.textContent=L('as a video')
}
function save(){
 if(!token&&hiding()){
  try{history.replaceState({ducks:[g.id,g.n,me,places,who.value.slice(0,168),line.value.slice(0,480),lift]},'')}catch{}
  return
 }
 if(token&&['throw','ready','hide'].includes(mode))
  remember(key(g),[wire(g),false,places,toss,mode,who.value.slice(0,168),line.value.slice(0,480),lift])
}
function reset(){
 job?.abort();cancelAnimationFrame(raf);hush()
 if(G.reading())$('#bigger')?.close()
 clear();flash=-1;swapping=false;playIndex=0;focus=0;lift=-1
 $('#record').open=false;line.value='';who.value=''
 set('notice','');set('bad','');places=[];toss=[]
}
function start(a=fresh(),i=1){
 reset();g=a;me=i;token='';mode='hide';who.value=a.n[i]
 ui()
}
function restart(a,i){
 try{history.pushState(null,'',location.pathname+location.search);cur=location.href}catch{}
 start(a,i);save();scrollTo(0,0)
}
function load(){
 cur=location.href
 if(!location.hash&&Array.isArray(history.state?.ducks)){
  let [id,n,i,p,w,l,j]=history.state.ducks
  if(num(id,4294967296)&&Array.isArray(n)&&n.length===2&&n.every(x=>good(x,14))&&
     num(i,2)&&distinct(p)&&p.length<=5&&typeof w==='string'&&typeof l==='string'){
   start({...fresh(n),id},i);places=p;who.value=w.slice(0,168);line.value=l.slice(0,480)
   if(num(j,p.length+1)&&p.length<5)lift=j
   return ui()
  }
 }
 if(!location.hash&&!/\/you\/?$/.test(location.pathname))return start()
 try{
  let a=unpack(G.read()),s=pack(a),rec=read(key(a)),old=false
  let b
  try{b=unpack(rec[0])}catch{}
  if(b&&b.id===a.id&&size(b)>size(a)&&a.p.every((p,i)=>!p.length||String(b.p[i])===String(p))&&
   a.t.every((r,i)=>String(b.t[i])===String(r))){old=true;a=b;s=pack(b)}
  reset();g=a;token=s;seen=b&&pack(b)===s
  let sent=seen?rec[1]===true:history.state?.sent===s
  me=sent?1-next(a):next(a);places=a.p[me].slice();who.value=a.n[me]
  if(seen)set('notice',L(old?'an earlier link. here’s the latest i have.':'we’ve opened this one before.'))
  if(!seen){
   if(!b&&!sent&&!over(a))set('notice',L('if you made this link, wait for a reply.'))
   remember(key(a),[wire(a),sent])
  }
  mode=sent?'sent':ourTurn()
  if(!sent&&seen&&(rec.length===7||rec.length===8)){
   let [, ,p,r,m,n,l]=rec
   if(distinct(p)&&p.length<=5&&distinct(r)&&r.length<=quota(g,me)&&
    distinct([...shots(g,me),...r])&&typeof n==='string'&&typeof l==='string'&&
    (m==='hide'&&!places.length&&!r.length||p.length===5&&g.p[1-me].length===5&&
    (m==='throw'&&r.length<quota(g,me)||m==='ready'&&r.length===quota(g,me)))){
    if(!places.length)places=p
    if(m==='hide'&&p.length<5&&num(rec[7],p.length+1))lift=rec[7]
    toss=r;mode=m;who.value=n.slice(0,168);line.value=l.slice(0,480)
   }
  }
  if(over(g))mode='end'
  if(!sent&&!seen&&over(g)&&!calm.matches)return watch()
  ui()
 }catch{start();set('bad',L("part of this link is missing. here's one anyway."))}
}
function sync(){
 if(location.href!==cur)return load()
 if(!token)return
 let r=read(key(g))
 try{if(pack(unpack(r[0]))!==token)load()}catch{}
}
function btn(id,s,fn,primary=false){
 let b=el('button');b.type='button';b.textContent=L(s);b.onclick=fn
 if(primary)b.className='primary'
 $('#'+id).append(b)
}
function grid(root,p,h,r,active,mark=-1,t=2,only=false){
 let cells=root.querySelector('.cells')
 let ctx=root.querySelector('canvas').getContext('2d')
 paint(ctx,400,400,()=>pond(p,h,r,mark,t))
 if(only)return
 Array.from(cells.children).forEach((b,i)=>{
  let hit=h.includes(i),k=p.indexOf(i)
  let name=hit?report(p,i):square(i)+' · '+(r&&k>=0?L('hidden duck · {duck}',{duck:L(calls[k][0])}):L(r?'empty':'untried'))
  b.setAttribute('aria-label',name)
  b.setAttribute('aria-disabled',String(!active||hit))
  if(active&&r)b.setAttribute('aria-pressed',String(k>=0));else b.removeAttribute('aria-pressed')
  b.tabIndex=i===focus?0:-1
 })
}
function keys(e){
 let x=Array.from(this.children).indexOf(e.target),i=x
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(/^[a-h]$/i.test(e.key))i=x-x%8+'ABCDEFGH'.indexOf(e.key.toUpperCase())
 if(/^[1-8]$/.test(e.key))i=x%8+8*(Number(e.key)-1)
 if(e.key==='ArrowUp'&&x>=8)i-=8
 if(e.key==='ArrowDown'&&x<56)i+=8
 if(e.key==='ArrowLeft'&&x%8)i--
 if(e.key==='ArrowRight'&&x%8!==7)i++
 if(e.key==='Home')i=x-x%8
 if(e.key==='End')i=x-x%8+7
 if(i!==x){e.preventDefault();e.target.tabIndex=-1;focus=i;this.children[i].tabIndex=0;this.children[i].focus()}
}
for(let i=0;i<8;i++){
 for(let id of ['cols','rows']){
  let a=el('span');a.textContent=id==='cols'?'ABCDEFGH'[i]:i+1
  $('#'+id).append(a)
 }
}
board.className='cells';board.onkeydown=keys
for(let i=0;i<64;i++){
 let b=el('button');b.type='button'
 b.onclick=()=>choose(i);board.append(b)
}
let second=$('#pond').cloneNode(true),otherTitle=el('h2')
second.id='other'
for(let e of second.querySelectorAll('[id]')){e.classList.add(e.id);e.removeAttribute('id')}
second.querySelector('.cells').onkeydown=keys
$('#record').before(otherTitle,second)
function arena(only=false){
 let a=proposal(),done=final(),home=hiding()||replay()||mode==='sent'&&!g.t.length,i=done?0:home?me:1-me
 let p=home&&hiding()?places:a.p[i],h=shots(a,1-i)
 if(hiding()&&lift>=0){p=p.slice();p.splice(lift,0,-1)}
 if(replay())h=h.slice(0,h.length-g.t[g.t.length-1].length+playIndex)
 grid($('#pond'),p,h,home||done,hiding()||mode==='throw',flash,clock,only)
 if(done&&!only)grid(second,a.p[1],shots(a,0),true,false)
}
function log(a){
 let ol=$('ol');ol.replaceChildren()
 function add(s){let li=el('li');li.textContent=s;ol.append(li)}
 a.t.forEach((r,j)=>{
  if(replay()&&j===a.t.length-1)r=r.slice(0,playIndex)
  if(r.length)add(player(a,j%2)+' · '+r.map(x=>report(a.p[1-j%2],x)).join(' / '))
 })
 if(final())a.p.forEach((p,i)=>add(L('{pond} · home pond',{pond:player(a,i)})+' · '+p.map((x,k)=>square(x)+' '+L(calls[k][0])).join(', ')))
 show('record',ol.children.length>0)
}
function cue(s){
 let hint=el('span');hint.className='sr';hint.textContent=' · '+s
 $('#say').append(hint)
}
function turnLabel(){
 let n=quota(g,me)-toss.length
 return n===1?L('your turn · one pea left'):L('your turn · {n} peas left',{n})
}
function advance(){
 let b=loading()||mode==='ready'?$('#send'):$('#actions .primary')
 if(b)b.scrollIntoView({block:'nearest'})
}
function ui(move=false){
 let done=final(),a=proposal(),hide=hiding(),ready=mode==='ready',sent=mode==='sent',
 editable=ready||loading(),posting=editable||sent||mode==='end',watching=replay()
 $('#actions').replaceChildren();$('#extra').replaceChildren()
 show('who',hide);show('words',editable);show('post',posting);show('film',done)
 $('#play').classList.toggle('open',done)
 show('honor',hide);second.hidden=otherTitle.hidden=!done
 set('message',g.line?L('from {who} · {line}',{who:player(g,sent||mode==='end'&&me===1?me:1-me),line:iso(g.line)}):'')
 let caption=done?L('{pond} · home pond',{pond:player(a,0)}):
  hide?L('hide five ducks · {n}/5',{n:places.length}):
  watching?L('your pond · replay'):
  sent?L('their turn · wait for a new link'):
  ready?L('send your turn back'):
  turnLabel()
 set('send',L(done?'send the results':sent?'share again':ready?'send my turn':'send my ducks'))
 title.textContent=caption;board.setAttribute('aria-label',caption)
 if(done){
  otherTitle.textContent=L('{pond} · home pond',{pond:player(a,1)})
  second.querySelector('.cells').setAttribute('aria-label',otherTitle.textContent)
 }
 set('score',hide||watching?'':L('found · ')+[0,1].map(i=>(i===me&&!done?L('you'):player(a,i))+' · '+count(a,i)+'/5').join('  /  '))
 if(hide){
  let full=places.length===5
  if(!full)btn('actions','hide them for me',()=>{
   let pool=order(fresh().id,0).filter(x=>!places.includes(x))
   if(lift>=0)places.splice(lift,0,pool.shift())
   lift=-1;places.push(...pool.slice(0,5-places.length))
   clear();save();ui();advance()
  },true)
  if(full&&!loading())btn('actions','throw my peas',()=>{if(nameOK()){mode='throw';clear();save();ui(true)}},true)
  set('say',full?L('six. sorry. i counted my reflection.')+' '+L('tap a duck to move it.'):L('tap five squares. i’ll count.'))
  if(full)cue(L(loading()?'send my ducks':'throw my peas'))
 }else if(watching){
  btn('actions','skip replay',skip,true);set('say',L(g.t.length>42?'one pea coming in.':'three peas coming in.'))
 }else{
  let last=toss.length?toss:g.t[g.t.length-1]
  let pond=done?0:toss.length||sent?1-me:me
  let voice=last?.length?report(a.p[pond],last[last.length-1],true):L('tap their pond to throw.')
  if(!done&&!ready&&!sent&&!toss.length&&last){
   voice=L('their throws · {list}',{list:last.map(x=>report(a.p[me],x)).join(' / ')})
   if(count(g,0)===5)voice=L('last turn. five makes a draw.')+'\n'+voice
  }
  if(sent&&!last)voice=L(me?'they throw first.':'you throw first when it comes back.')
  if(ready&&!done&&me===0&&count(a,0)===5)voice+='\n'+L('five! send it back. they get one last turn.')
  if(sent)voice=L('your link. send it in the chat, then wait for theirs.')+(last?'':' '+voice)
  if(done)voice=outcome(a)+(ready||result(a.p[0],last[last.length-1])>=0?'\n'+voice:'')
  set('say',voice)
  if(ready||mode==='throw')cue(ready?$('#send').textContent:caption)
  if(mode==='end')btn('extra','again?',again,true)
  if(g.t.length&&!sent&&!toss.length&&!calm.matches&&(!done||me===0))btn('extra','see their throws',watch)
  if(sent)btn('extra','new game',()=>restart())
 }
 banner(top,false,0);arena();log(a)
 if(move){title.focus({preventScroll:true});$('#play').scrollIntoView({block:'nearest'})}
}
function again(){
 $('#extra').replaceChildren()
 set('say',L('which pond was yours? second goes first now.'))
 for(let i of [0,1]){
  let b=el('button');b.type='button'
  b.textContent=player(g,i)+' · '+(i+1)
  b.onclick=()=>restart(fresh(g.n.slice().reverse()),1-i)
  $('#extra').append(b)
 }
}
function choose(x){
 if(job||away)return
 if(replay())return skip()
 if(!hiding()&&mode!=='throw')return
 focus=x
 if(hiding()){
  let j=places.indexOf(x)
  if(j>=0){
   if(lift>=0){set('say',L('tap an empty square.'));return}
   lift=j;places.splice(j,1)
  }
  else if(places.length<5){places.splice(lift<0?places.length:lift,0,x);lift=-1}
  else{set('say',L('tap a duck to move it.'));return}
  clear();save();ui()
  let note=square(x)+' · '+L(j>=0?'picked up':calls[places.indexOf(x)][0])+' · '+places.length+'/5'
  if(places.length===5){$('#say').prepend(note+' · ');advance()}
  else set('say',note)
  return
 }
 if(toss.includes(x)||shots(g,me).includes(x))return
 toss.push(x)
 if(toss.length===quota(g,me))mode='ready'
 clear();save();ui();land(x,g.p[1-me])
 if(mode==='ready')advance()
}
function nameOK(){
 if(good(clean(who.value),14))return true
 set('error',L('a visible name, up to 14 letters.'));who.focus();return false
}
function send(){
 if(job)return
 if(mode==='sent'||mode==='end')return share(token)
 let a=proposal()
 if(!nameOK())return
 if(!good(a.line,40)){set('error',L('up to 40 visible letters, please.'));line.focus();return}
 let s=pack(a)
 if(s.length>4096){set('error',L('a little shorter for the link, please.'));return}
 g=a;token=s;mode=over(a)?'end':'sent';toss=[];places=g.p[me]
 set('notice','')
 try{
  history.replaceState({sent:s},'',location.pathname+location.search+'#'+s)
  cur=location.href
 }catch{}
 remember(key(g),[wire(a),true]);ui();share(s)
}
function share(s){
 G.send(location.origin+'/es/ducks/you/#'+s,{info,box})
}
$('#send').onclick=send
who.oninput=line.oninput=()=>{clear();save()}
$('#help').onclick=()=>{
 G.bigger(rules.map(s=>L(s)).join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('how to play'))
 $('#bigger button').textContent=L('close')
 let words=$('#bigger p')
 words.scrollTop=0;words.focus()
 $('#bigger').onclose=()=>{if(replay()||flash>=0||swapping)run()}
}


// A little water and a small, opinionated reed.
function plop(b,start,hit){
 let a=b.getChannelData(0),rate=b.sampleRate
 for(let j=0,i=floor(start*rate);j<rate*(hit?.43:.18)&&i+j<a.length;j++){
  let t=j/rate,u=t-.095,f=2*PI*(365*t+1350*t*t)
  let v=.32*sin(f)*exp(-25*t)*min(1,t*400)
  if(hit&&u>0){
   let y=2*PI*(315*u-240*u*u)+.6*sin(51*u)
   v+=.16*(sin(y)+.68*sin(3*y)+.44*sin(4*y))*sin(PI*u/.335)**2
  }
  a[i+j]+=v
 }
}
function hush(){G.close(ac);ac=null;G.loud(false)}
async function sound(hit){
 if(muted||away)return
 let a,started=now(),timer
 function retry(){
  if(a!==ac||away||muted)return
  hush();muted=true
  $('#sound').setAttribute('aria-pressed','false')
  set('sound',L('try sound again'))
 }
 try{
  if(ac&&['closed','interrupted'].includes(ac.state))hush()
  a=ac
  if(!a){
   G.loud(true)
   a=ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  if(a.state!=='running'){
   timer=setTimeout(()=>{if(a.state!=='running')retry()},750)
   await a.resume()
  }
  if(a!==ac||muted||away)return
  if(a.state!=='running')return retry()
  if(now()-started>.75)return
  let b=a.createBuffer(1,24000,48000),s=a.createBufferSource()
  plop(b,0,hit);s.buffer=b;s.connect(a.destination);s.start()
 }catch{retry()}finally{clearTimeout(timer)}
}
$('#sound').onclick=()=>{
 muted=!muted;G.loud(!muted)
 $('#sound').setAttribute('aria-pressed',String(!muted))
 set('sound',L(muted?'sound off':'sound on'))
 if(muted)hush();else sound(false)
}
function fly(x,u){
 let end=25+x%8*50,y=25+(x>>3)*50
 pea(200+(end-200)*u,380+(y-380)*u-210*4*u*(1-u),1.5)
}
function run(){
 cancelAnimationFrame(raf);last=now()
 if(!away&&!job)raf=requestAnimationFrame(frame)
}
function land(x,p){
 sound(result(p,x)>=0);flash=x;clock=0
 swapping=final()&&tied(proposal())
 if(!calm.matches)run();else{flash=-1;swapping=false}
}
function watch(){
 clear();mode='watch';flash=-1;clock=playIndex=0
 if(calm.matches)return skip()
 ui();run()
}
function skip(){
 cancelAnimationFrame(raf);flash=-1
 mode=over(g)?'end':ourTurn()
 ui(true)
 if(final()&&tied(g)&&!calm.matches){swapping=true;clock=0;run()}
}
function frame(){
 if(away||job||G.reading())return
 let n=now();clock+=min(.12,n-last);last=n
 if(replay()){
  let r=g.t[g.t.length-1]
  if(calm.matches)return skip()
  if(clock>=1.9){
   if(playIndex===r.length)return skip()
   clock=0;flash=-1
  }
  if(flash<0&&clock>=.42){
   flash=r[playIndex++];sound(result(places,flash)>=0)
   set('say',report(places,flash,true));log(g);arena()
  }
  arena(true)
  if(flash<0)paintOver(()=>fly(r[playIndex],clock/.42))
 }else{
  if(swapping)banner(top,true,clamp(clock/2))
  if(flash>=0){
   arena(true)
   if(clock<.23)paintOver(()=>fly(flash,clock/.23))
  }
  if(clock>=(swapping?2:1)||calm.matches){
   flash=-1;swapping=false;arena();banner(top,false,0);return
  }
 }
 raf=requestAnimationFrame(frame)
}
function paintOver(fn){c=water.getContext('2d');at(0,0,2);fn();pop()}

// The film has a single clock. Every pea has a place on it.
const seconds=15
function events(a){
 let list=[],len=a.t.flat().length
 a.t.forEach((r,j)=>r.forEach(x=>{
  let i=1-j%2
  list.push({x,i,k:a.p[i].indexOf(x),t:.55+11.55*list.length/max(1,len-1)})
 }))
 return list
}
function poster(ctx){
 paint(ctx,800,420,()=>{
  marsh(800,420)
  reeds(56,436,4);reeds(749,431,4)
  otter(625,207,3.35)
  text(L('got a pea?'),240,134,84,432,cream,true)
  duck(0,173,310,6.1,1);duck(1,378,352,3.15)
  for(let j=0;j<3;j++)pea(302+j*54,262-52*sin(j*.95),3.4-j*.4)
 })
}
function film(ctx,t,a,list){
 paint(ctx,400,500,()=>{
  marsh(400,136);otter(324,55,1.12);reeds(386,139,1.1)
  text(L('five ducks'),132,78,44,226,cream,true)
  rect(ink,0,132,400,368)
  let lastHit,lastPea,nextPea
  let hits=[[],[]]
  for(let e of list){
   if(e.t>t){nextPea=e;break}
   hits[e.i].push(e.x);lastPea=e
   if(e.k>=0)lastHit=e
  }
  let finish=t>=12.55
  for(let i=0;i<2;i++){
   let x=8+i*196
   text(player(a,i),x+92,159,18,178)
   at(x,173,.46)
   pond(a.p[i],hits[i],finish,lastPea?.i===i?lastPea.x:-1,t-(lastPea?.t||0))
   pop()
   text(L('found · ')+a.p[1-i].filter(v=>hits[1-i].includes(v)).length+'/5',x+92,384,18,180,gold)
  }
  if(nextPea){
   let e=nextPea,u=clamp(1-(e.t-t)/min(.34,11.55/max(1,list.length-1)))
   let x=8+e.i*196+23*(.5+e.x%8),y=173+23*(.5+(e.x>>3))
   if(u)pea(200+(x-200)*u,428+(y-428)*u-116*sin(PI*u),1.38)
  }
  if(lastPea&&t-lastPea.t<.32){
   let {x,i}=lastPea
   at(8+i*196+23*(.5+x%8),173+23*(.5+(x>>3)),.8)
   splash(0,0,(t-lastPea.t)/.32);pop()
  }
  if(a.line&&t<2.4){
   G.fold(a.line,21,2).forEach((s,j)=>text(s,200,434+28*j,22,371))
  }else if(finish){
   if(tied(a)){
    let u=clamp((t-12.55)/1.9)
    for(let j=0;j<5;j++){
     duck(j,24+28*j+236*u,410,.62)
     at(376-28*j-236*u,439);c.scale(-1,1);duck(4-j,0,0,.62);pop()
    }
   }
   if(lastHit&&!tied(a))duck(lastHit.k,200,425+85*(1-clamp((t-12.55)*3))**2,1.95,.86+.13*sin(t*12))
   text(outcome(a),200,485,25,372,gold,true)
  }else if(lastPea){
   let {i,k,x}=lastPea
   if(k>=0)duck(k,200,423,1.55,clamp(1-(t-lastPea.t)))
   text(report(a.p[i],x,k>=0),200,482,19,366,cream)
  }
 })
}
function music(list){
 let b=new AudioBuffer({length:seconds*48000,numberOfChannels:1,sampleRate:48000})
 for(let e of list)plop(b,e.t,e.k>=0)
 let samples=b.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.tanh(samples[i])
 return b
}
async function deliver(){
 let files=[file]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let b=el('a');b.href=URL.createObjectURL(file);b.download=file.name
 document.body.append(b);b.click();b.remove();setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(file)return deliver()
 if(!final())return
 let a=mode==='end'?g:proposal(),list=events(a),spec={width:864,height:1080,fps:30,bitrate:4500000}
 if(!good(a.line,40)){set('error',L('up to 40 visible letters, please.'));line.focus();return}
 let work=job=new AbortController(),controls=Array.from(document.querySelectorAll('button,input')).filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 clear();hush();cancelAnimationFrame(raf)
 function done(){
  if(job!==work)return
  flash=-1;swapping=false;job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':movie?'make video':'as a video')
  sync();arena();banner(top,false,0)
 }
 work.signal.addEventListener('abort',done,{once:true})
 function progress(x){if(job===work)F.textContent=L('cancel · {n}%',{n:round(x*100)})}
 progress(0)
 try{
  if(!movie){
   let m=await import('/weightless/movie.js')
   let plan=await m.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
   let yes=plan.ok
   if(!yes)plan=await m.canFilm({...spec,sound:false})
   if(!plan.ok)throw 0
   await document.fonts?.ready
   if(work.signal.aborted)return
   movie=m;audio=yes
   if(plan.how!=='fast')return
  }
  let track=null
  if(audio)try{track=music(list)}catch{}
  let out=await movie.film({...spec,seconds,sound:track,signal:work.signal,onProgress:progress,draw:(ctx,t)=>film(ctx,t,a,list)})
  if(!work.signal.aborted){
   file=new File([out.blob],'five-ducks.mp4',{type:'video/mp4'})
   if(!track)info.textContent=L('silent video')
  }
 }catch{if(!work.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{done()}
}
G.nap(()=>{away=true;cancelAnimationFrame(raf);hush();job?.abort()},()=>{
 away=false;sync()
 if(replay()||flash>=0||swapping)run()
})
addEventListener('hashchange',sync);addEventListener('popstate',sync)
addEventListener('storage',e=>{if(!away&&!job&&e.key===key(g))sync()})
load()
document.fonts?.load('500 22px Jost').then(()=>{if(!job&&!away){banner(top,false,0);arena()}},()=>{})
window.DUCKS={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)return poster(ctx)
 let a=mode==='end'?g:final()?proposal():{n:['',''],p:[[2,14,35,43,61],[4,15,27,44,56]],t:[[4,33,27],[2,43,19],[15,44,56],[14,35,61]]}
 film(ctx,t,a,events(a))
}}
})()
