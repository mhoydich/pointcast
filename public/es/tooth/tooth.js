/* A tooth has come out. Whoever’s putting the money under the pillow makes this first, and in the morning a child opens it: the tooth fairy at the window in her coat, or el Ratoncito Pérez in his straw hat, a very proper receipt, and a letter in the smallest handwriting there is. The children’s side never gives the game away, never says an amount, and never asks for a surname, an age, a school or a photo. A tooth that was knocked out, or a grown-up one, gets one plain line about calling a dentist now. What’s written is in the link and nowhere else: pointcast.xyz/tooth/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 add=(p,t,s='',id='')=>{let b=el(t);b.textContent=s;if(id)b.id=id;p.append(b);return b},
 set=(s,t)=>$(s).textContent=t,hide=(s,t=true)=>$(s).hidden=t,
 press=(b,v)=>b.setAttribute('aria-pressed',String(!!v)),iso=s=>'\u2068'+s+'\u2069',
 homeLang=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),C=$('#stage'),O=$('#office'),I=$('#status'),B=$('#link'),
 {PI,round,floor,min,max,sin,cos,abs,exp}=Math,tau=2*PI,K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),
 now=()=>performance.now()/1000,seconds=21, sample=[1,homeLang,'Sol','2026-10-17',4,0,[]],
 words=`
title a receipt for one tooth.|recibo de un diente.
desk grown-ups|mayores
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
play watch the visit|ver la visita
pause pause|pausa
resume resume|seguir
next next part|sigue
past go back|volver
replay watch again|repetir
open read the receipt|leer el recibo
text the visit in words|la visita escrita
name for {name}|para {name}
portrait a fairy in a headlamp and lace-up shoes holds a tooth up to the light.|el Ratoncito Pérez, con sombrero de paja y bolsa roja, levanta un diente a contraluz.
hello one light in the window. two very sensible shoes.|un sombrero en la ventana. debajo, el Ratoncito Pérez.
hill she walks. wings are no good uphill in a crosswind.|sube por la cobija. sin soltar el sombrero.
horse the very same horse. she knows it by the ears.|el mismo caballito. Pérez le devuelve el saludo.
jack one more click. the pillow comes up.|un clic más. se levanta la almohada.
inspect she turns it to the light. even the little ridges are there.|lo mira a contraluz. hasta las rayitas están en su sitio.
inspect5 no tooth to collect. she holds up form S, for swallowed.|no hay diente que recoger. Pérez revisa el formulario T, de «tragado».
inspect6 she’s drawn the tooth from memory. she checks it in the light.|Pérez dibujó el diente de memoria. lo revisa a contraluz.
sleep one look. fast asleep. she turns her lamp down.|una miradita. qué bien se duerme aquí. Pérez baja la luz.
stamp she writes in her smallest hand. one firm stamp.|firma con todo y bigotes. un sello bien puesto.
bye two shoes on the windowsill. then just the moon.|dos pasitos en la ventana. solo queda la luna.
received RECEIVED|RECIBIDO
reported REPORTED|AVISO RECIBIDO
one ONE TOOTH|UN DIENTE
seal NIGHT ROUTE|RONDA NOCTURNA
approved FILED|LISTO
tag0 condition|estado
tag1 care|cuidados
tag2 pillow found in|hasta la almohada
tag3 underfoot|bajo el zapato
tag4 remarks|observaciones
event0 in an apple|en una manzana
event1 at school|en la escuela
event2 in the bath|durante el baño
event3 all by itself|se cayó solito
event4 with a scream|con un grito
event5 swallowed|se lo tragó
event6 lost|se perdió
form5 form S · swallowed. nothing to put under the pillow.|formulario T · diente tragado. no hace falta dejar nada.
form6 form L · lost. sketch from memory.|formulario P · diente perdido. dibujo de memoria.
state0 excellent. a little apple still attached.|excelente. incluye un poquito de manzana.
state1 excellent. knows the way to recess.|excelente. se sabe el camino al recreo.
state2 excellent. one very small bubble.|excelente. trae una burbujita.
state3 excellent. came loose exactly on time.|excelente. se soltó justo a tiempo.
state4 excellent. the echo got here first.|excelente. el eco llegó antes.
state5 reported in good order. form S will do.|en buen estado, según el informe. basta el formulario T.
state6 whereabouts unknown. drawing to scale, more or less.|sin localizar. dibujo a escala, más o menos.
opt00 good. plenty of practice on toast.|muy bien. se nota la práctica con pan tostado.
opt01 fine work on the corners.|esquinas en perfecto estado.
opt10 very well looked after. it shows.|se nota que lo cuidaron con esmero.
opt11 the sort of care you give a very small boat.|con el cuidado que merece un barco de papel.
opt12 well loved, right down to the little grooves.|con cariño, hasta en las rayitas.
opt20 two minutes. one was spent on the wrong pillow.|dos minutos. uno en la almohada de al lado.
opt21 eleven steps and a short climb.|once pasos y una pequeña escalada.
opt22 three yawns. one of them mine.|tres bostezos. uno fue mío.
opt30 a small plastic horse.|un caballito de plástico.
opt31 a very flat piece of moonlight.|un pedacito de luna muy plano.
opt32 a sock with no one in it.|un calcetín sin nadie dentro.
opt40 an excellent little space to whistle through.|quedó un huequito ideal para silbar.
opt41 measured the gap twice. just right both times.|medí el hueco dos veces. las dos, perfecto.
opt42 please give the pillow my regards.|mis respetos a la almohada.
memo tomorrow, go around the horse.|mañana, pasar por un lado del caballo.
memoBack i asked the horse to move. he moved one ear.|le pedí al caballo que se moviera. movió una oreja.
memoPlain next time, oil the third click.|para la próxima, ponerle aceite al tercer clic.
wobble the wobbly one|el que bailaba
side0 upper right|arriba a la derecha
side1 upper left|arriba a la izquierda
side2 lower right|abajo a la derecha
side3 lower left|abajo a la izquierda
kind0 front tooth|incisivo central
kind1 next to the front|incisivo lateral
kind2 canine|colmillo
kind3 first molar|primera muela
kind4 second molar|segunda muela
tooth {kind} · {side}|{kind} · {side}
office the night desk|turno de noche
shut close the desk|cerrar
injury knocked out? adult tooth? unsure? see a dentist now.|¿un golpe? ¿diente permanente? ¿dudas? al dentista ya.
aid dental first aid|primeros auxilios dentales
urgent0 Trouble breathing, loss of consciousness or heavy bleeding that won’t stop? Call emergency services now.|¿Le cuesta respirar, perdió el conocimiento o sangra mucho y no para? Llama a emergencias ya.
urgent1 Call an emergency dentist and go now, even if you can’t find the tooth or it’s back in place.|Llama a urgencias dentales y ve de inmediato, aunque no encuentres el diente o ya esté en su sitio.
urgent2 Never put a baby tooth back. Unsure which kind? Don’t put it back. Take it in a container of milk or saline.|Nunca vuelvas a colocar un diente de leche. Si no sabes de qué tipo es, no lo coloques. Llévalo en un recipiente con leche o suero fisiológico.
urgent3 Permanent tooth knocked out? Hold only the crown (the part you bite with). If dirty, rinse gently in milk or saline. Don’t scrub or touch the root.|¿Salió un diente permanente de un golpe? Sujétalo solo por la corona (la parte con la que se muerde). Si está sucio, enjuágalo suavemente con leche o suero fisiológico. No lo frotes ni toques la raíz.
urgent4 If the child is alert and can cooperate safely, put the tooth back in its socket right away. Never force it. Have them bite gently on a clean cloth. If you can’t put it back safely, keep it in milk or saline. Don’t let it dry out.|Si quien perdió el diente está alerta y puede colaborar sin riesgo, coloca el diente en su sitio de inmediato, sin forzar. Pídele que muerda suavemente un paño limpio. Si no puedes colocarlo sin riesgo, consérvalo en leche o suero fisiológico. No dejes que se seque.
families some homes do this differently. some don’t do it at all. there’s room for every house on this street.|en cada casa se hace a su manera. en algunas no se hace. en esta calle caben todas.
enter a loose baby tooth came out without a blow|se cayó un diente de leche que ya se movía, sin golpe
quiet for grown-ups. open the desk when you have a little privacy.|para mayores. sigue cuando tengas un momento a solas.
first first name only · 12 letters|solo el nombre · 12 letras
date date on the receipt|fecha del recibo
which which tooth? left and right are the child’s.|¿qué diente? derecha e izquierda de quien lo perdió.
how how did it come out?|¿cómo se cayó?
coin leave a little space beside the name (optional)|dejar un espacio junto al nombre (opcional)
edits change up to three lines. 60 letters each. leave personal details out.|cambia hasta tres líneas. 60 letras por línea. evita los datos personales.
swap another line|otra frase
reset original|volver
max three changes already. restore one to change another.|ya hay tres cambios. restaura una línea para cambiar otra.
invalid check the first name, up to 12 letters.|revisa el nombre, hasta 12 letras.
badDate choose a date up to today.|elige una fecha hasta hoy.
badLine each line needs 1 to 60 letters.|cada línea debe tener de 1 a 60 letras.
short a little shorter for the link, please.|un poquito más corto para el enlace, por favor.
go prepare the receipt|preparar recibo
book the tooth book|mi libro
private only in this browser. saving is optional. the book never goes in a link.|solo en este navegador. guardar es opcional. el libro nunca viaja en el enlace.
saveDate save this date in the book|guardar fecha en el libro
saved saved in this browser.|se guardó en este navegador.
empty no dates here yet.|todavía no hay fechas.
blocked these changes are only here until you close the desk or reload. you can still print.|los cambios solo duran hasta que cierres el turno o recargues la página. aún puedes imprimir.
updated the book changed. check the dates again.|el libro cambió. revisa las fechas otra vez.
choose tap a tooth first to give the date a place.|primero toca un diente para ponerle fecha.
printBook print the chart|imprimir mapa
erase remove this date|quitar fecha
replace replace {date} for this tooth?|¿cambiar la fecha {date} de este diente?
forget remove {name} from this book?|¿quitar a {name} de este libro?
delete remove this page|quitar página
bookHead teeth of {name}|dientes de {name}
back back to the desk|volver al turno
edit edit receipt|editar
paper print the letter|imprimir carta
fold cut only around the dotted border. writing up, fold the top down on the first dashed line. tuck the bottom behind on the other. lift the bottom edge and flip the whole letter up to see the name.|recorta solo el borde de puntos. con el texto hacia arriba, dobla la parte de arriba hacia ti por la primera línea de rayas. dobla la de abajo hacia atrás por la otra. levanta el borde inferior y voltea toda la carta hacia arriba para ver el nombre.
linkText send the visit for the morning. anyone with the link can read the receipt.|envía la visita para la mañana. quien tenga el enlace podrá leer el recibo.
send send it|enviar
film as a video|en video
family tell the family|avisar
justName just the first name. they can send a line back for breakfast.|solo va el nombre. pueden responder con una frase para el desayuno.
announcement {name} lost a tooth!|¡a {name} se le cayó un diente!
morning a line for breakfast|una nota para el desayuno
yourLine one line to read at breakfast · 40 letters|una frase para el desayuno · 40 letras
write send a line back|responder
check one line, up to 40 letters.|una frase de hasta 40 letras.
card a little envelope with a tooth on the seal.|un sobrecito con un diente en el sello.
copy copy link|copiar
visit the night visit|la visita nocturna
broken part of the envelope is missing. please ask for the whole link again.|falta un pedacito del sobre. pide que te manden el enlace completo otra vez.
cancel cancel · {n}%|parar · {n}%
record tap to record|toca y graba
download send or save|envía/guarda
fail no film this time. the link still plays the visit.|no salió el video. la visita se ve en el enlace.
silent video without sound|video sin sonido
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 night-visit.mp4|visita.mp4
webm night-visit.webm|visita.webm
manual the link. use copy, or press and hold|el enlace. toca «copiar» o mantén el dedo sobre el enlace
instruction use copy or press and hold|toca «copiar» o mantén el dedo sobre el enlace
show show the link|ver el enlace
copyIt copy the link|copiar enlace
copied link copied |enlace copiado 
`.slice(1,-1).split('\n').map(s=>{let i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]}),
 strings=new Map(words),tr=(l,k,v={})=>strings.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),
 L=(k,v)=>tr(lang,k,v)
let lang=homeLang

const clean=s=>s.replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').normalize().trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=420&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 int=(i,n)=>Number.isInteger(i)&&i>=0&&i<n,
 day=s=>typeof s==='string'&&/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s,
 today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)},
 date=(s,l=lang)=>new Date(s+'T12:00').toLocaleDateString(l?'es-MX':'en-US',{year:'numeric',month:'short',day:'numeric'}),
 desc=(j,l=lang)=>j===20?tr(l,'wobble'):tr(l,'tooth',{kind:tr(l,'kind'+(j%10<5?4-j%10:j%10-5)),side:tr(l,'side'+floor(j/5))}),
 textFor=(x,i)=>x[6].find(q=>q[0]===i)?.[1]||tr(x[1],i?'opt'+i+'0':'state'+x[5]),
 memo=x=>tr(x[1],textFor(x,3)===tr(x[1],'opt30')?(x[4]%2?'memoBack':'memo'):'memoPlain'),
 fits=x=>G.write(x).length<=4096
function valid(v){
 if(!Array.isArray(v)||!int(v[1],2)||!word(v[2],12))return false
 if(v[0]===2)return v.length===3
 if(v[0]===3)return v.length===4&&word(v[3],40)&&fits(v)
 let a=v[6]
 return v[0]===1&&v.length===7&&day(v[3])&&int(v[4],21)&&int(v[5],7)&&Array.isArray(a)&&a.length<=3&&
 a.every((p,i)=>Array.isArray(p)&&p.length===2&&int(p[0],5)&&word(p[1],60)&&!a.slice(0,i).some(q=>q[0]===p[0]))&&fits(v)
}
const ink='#211f39',coal='#10172f',cream='#fff1ce',gold='#ffc86a',copper='#b6653e',cherry='#b63738',teal='#16676b',paper='#fff7dc',pen='#233d57'
let c
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=2,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.lineWidth=n;c.strokeStyle=s;p?c.stroke(p):c.stroke()}
}
function box(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(r){r=min(r,w/2,h/2);c.moveTo(x+r,y);for(let k of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...k,r);c.closePath()}
 else c.rect(x,y,w,h)
 paint(f,s,n)
}
function o(f,x,y,w,h=w,a=0,s,n){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);paint(f,s,n)}
function p(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(f,d,n){p(null,d,f,n)}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)}
function star(x,y,z,f=cream){at(x,y,z);p(f,'0 -1Q.1 -.1 .76 0Q.1 .1 0 1Q-.1 .1 -.76 0Q-.1 -.1 0 -1');pop()}
function text(s,x,y,n,w,f=ink,serif=false,d=G.way(s)){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=d;c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
}
function lines(s,x,y,n,w,limit,f=ink){
 let a=G.fold(s,floor(1.8*w/n),limit)
 a.forEach((q,i)=>text(q,x,y+n*1.16*(i-(a.length-1)/2),n,w,f,false,G.way(s)))
}
const grit=el('canvas')
{
 grit.width=grit.height=172
 let g=grit.getContext('2d'),d=g.createImageData(172,172),k=543
 for(let i=0;i<d.data.length;i+=4){
  k=Math.imul(k,1664525)+1013904223>>>0
  d.data.fill(k%17>8?255:0,i,i+3);d.data[i+3]=k%28
 }
 g.putImageData(d,0,0)
}
function frame(g,w,h,fn,bg=coal,grain=true){
 let save=c;c=g
 let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';box(bg,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,z);box(bg,0,0,w,h);c.clip()
 fn()
 if(grain){at(0,0,.64);box(c.createPattern(grit,'repeat'),0,0,2*w,2*h);pop()}
 pop();pop();c=save
}
function tooth(x,y,z=1,r=0,form=0){
 at(x,y,z,r)
 if(form>=5){
  box(cream,-30,-33,60,66,3,ink,1.8)
  line(copper,'-24 -26H24M-24 25H24',1.5)
  if(form===5){line(teal,'-23 -14l6 6 12 -11M4 -14h19M-22 -1h44M-22 6h30M-22 14h40',2.8)}
  else line(pen,'-16 -5Q-19 -24 0 -15Q24 -24 15 -3L10 18L0 5L-10 17Z',2.7)
 }else{
  let d='0 -20C-18 -32 -31 -15 -22 1C-17 10 -19 27 -11 27C-4 27 -6 6 0 6C6 6 4 27 11 27C19 27 17 9 22 1C31 -16 17 -31 0 -20Z'
  p(grad(-12,-20,16,20,'#fffef4','#fff4d5','#91bac4'),d,ink,2)
  line('#fff','-17 -9q1 -8 8 -8',4);line('#c58658','-4 -20q6 4 12 3',1.5)
 }
 pop()
}
// A pocket alphabet for the carbon copy. The second pass puts the accents back.
const nib={
 a:'7 3C2 0 -2 9 2 10Q5 11 7 3Q6 12 10 9',b:'0 9Q4 -5 1 -2Q0 -1 0 9C4 -1 12 4 4 10L1 9',
 c:'7 4C4 -1 -4 12 5 10L8 8',d:'7 4C1 -1 -3 15 5 9Q9 4 8 -3Q5 12 10 9',
 e:'0 7C12 5 3 -1 0 6Q-1 13 8 8',f:'0 14Q1 -4 6 -2M-1 5L7 4',
 g:'7 4C4 -1 -2 8 1 10Q4 12 8 3C7 21 -4 15 2 12L10 8',
 h:'0 10L2 -2L0 10Q7 -3 7 7Q6 12 10 9',i:'2 3Q0 11 4 9M2 0l.2 -.4',
 j:'4 3Q3 20 -2 13M5 0l.2 -.3',k:'1 -2L0 10M7 3L1 7L8 10',l:'1 8Q6 -3 3 -2Q-1 -1 1 9L5 9',
 m:'0 4V10Q5 -3 5 10Q11 -3 11 7Q10 11 14 9',n:'0 4L0 10Q8 -3 7 8Q7 11 10 9',
 o:'5 3C-1 1 -3 12 4 10C9 9 8 3 4 3L8 5',p:'1 3L0 15Q1 3 6 3C12 4 6 12 2 9',
 q:'8 4C1 -1 -3 14 4 9L8 3L7 15',r:'0 4V10Q2 2 6 4',s:'6 4Q5 1 1 4C-1 7 10 7 5 10L0 10',
 t:'3 0Q-2 15 7 8M0 4L7 3',u:'1 3C-2 14 5 10 7 3Q5 11 10 9',
 v:'0 4Q1 19 7 3',w:'0 4Q0 16 6 4Q7 16 12 3',x:'0 3L7 10M7 3L0 10',
 y:'1 4C-1 13 5 10 8 3C6 21 -4 15 2 12L10 8',z:'0 4L7 3L0 10L8 9',
 '.':'1 10l.2 -.2',',':'2 9l-1 3','’':'1 0L0 3',"'":'1 0L0 3','-':'0 6h5','!':'1 -1v8M1 10v.2','?':'0 2C6 -5 10 2 5 4L3 7M3 10v.2'
}
function hand(s,x,y,n,w){
 let a=G.letters(s),d=a.map(q=>q.normalize('NFD')),chars=d.map(q=>q[0].toLowerCase())
 if(chars.some(k=>k!==' '&&!nib[k])||d.some(q=>!/^[a-zA-Z.,?! '’\-][\u0301\u0303\u0308]?$/.test(q)))return text(s,x,y,n*1.12,w,pen,true)
 let width=chars.map((v,i)=>v===' '?8:('lij.,! ’\''.includes(v)?5:'wm'.includes(v)?14:'stfr'.includes(v)?8:10)*(v!==d[i][0]?1.23:1))
 let span=width.reduce((a,b)=>a+b,0),z=n/13
 at(x,y,min(z,w/span),-.012,z);c.translate(-span/2,-6);c.transform(1,0,-.16,1,0,0)
 chars.forEach((k,i)=>{
  if(k!==' '){
   let cap=k!==d[i][0]
   at(0,(cap?-3:0)+.42*sin(3.41*i),cap?1.2:1,.052*sin(i*5),cap?1.3:1)
   line(pen,nib[k],1.32+.14*sin(i))
   if(d[i][1])line(pen,d[i][1]==='\u0303'?'1 1q2 -3 4 -1l2 -1':d[i][1]==='\u0308'?'2 0v.2M6 0v.2':'4 1l3 -3',1.3)
   pop()
  }
  c.translate(width[i],0)
 })
 pop()
}
function stamp(x,y,z,l){
 at(x,y,z,-.23)
 o(null,0,0,43,43,0,cherry,3);o(null,0,0,38,38,0,cherry,1)
 box(null,-49,-11,98,23,2,cherry,2)
 text(tr(l,'approved'),0,1,19,91,cherry)
 text(tr(l,'seal'),0,-21,9,58,cherry)
 star(-14,23,5,cherry);star(14,23,5,cherry)
 line(cherry,'-6 20L-2 26L8 17',3)
 pop()
}
function sign(x,y,z,l){
 at(x,y,z,-.09)
 line(pen,l?'0 31C39 -47 43 9 8 12C54 -7 7 -6 23 16Q35 27 54 6L48 21L84 4L59 26Q128 -8 99 18T144 12M0 32L158 23M52 -2L59 -8':'0 31Q46 -36 41 2C40 19 -17 21 9 10L60 2L30 27L56 8Q44 35 76 0Q47 37 93 8Q74 24 143 13M6 33Q73 18 139 27',2.6)
 pop()
}
function rowInk(x,i,y){
 let a=G.fold(textFor(x,i),34,2)
 text(tr(x[1],'tag'+i).toUpperCase(),300,y,13,505,copper)
 a.forEach((s,k)=>hand(s,300,y+32+(k-(a.length-1)/2)*23,a.length>1?18:23,542))
}
function letter(g,x,print=false,coin=false){
 let l=x[1],z=print?1000:787.5
 frame(g,600,z,()=>{
  if(!print)box(grad(0,0,600,z,'#fff9e3','#ffedca'),0,0,600,z)
  let y=print?333:355
  box(null,12,12,576,z-24,3,copper,1.5)
  for(let i of [31,569])for(let j of [30,z-30])star(i,j,11,copper)
  text(tr(l,x[5]>=5?'reported':'received'),300,37,17,264,teal)
  text(tr(l,'one'),300,74,37,480,ink,true)
  line(copper,'45 66h87M468 66h87',1.5)
  text(x[2],300,113,32,518,pen,true)
  text(desc(x[4],l)+'   ·   '+date(x[3],l),300,147,20,537)
  text(tr(l,x[5]>=5?'form'+x[5]:'event'+x[5]),300,174,18,536,cherry)
  rowInk(x,0,201);rowInk(x,1,268)
  rowInk(x,2,y+21);rowInk(x,3,y+86);rowInk(x,4,y+151)
  sign(48,y+249,1.3,l);stamp(495,y+263,1.12,l)
  if(!print){
   line(copper,'40 682H560',1.5)
   lines(memo(x),300,728,22,504,2,teal)
  }else{
   c.setLineDash([1,7]);box(null,2,2,596,996,0,pen,1.7)
   c.setLineDash([17,8]);line(copper,'4 334H596M4 666H596',1.5);c.setLineDash([])
   at(312,823)
   if(coin){
    box(null,12,-90,227,180,10,'#be9e70',1.6)
    text(x[2],-144,-14,46,240,pen,true);tooth(-144,48,.9)
   }else{
    tooth(0,-63,1,-.1);text(x[2],0,6,56,482,pen,true)
   }
   pop();lines(memo(x),300,coin?945:908,17,493,2,teal)
  }
 },print?'#ffffff':cream,false)
}

// Feet at the origin, lamp pointing to the right.
function shoe(x,y,r,l){
 at(x,y,1,r)
 p(ink,'-14 -20H9Q7 -12 21 -10Q30 -8 27 1H-13Z',coal,2)
 p(l?'#7f3930':'#754434','-12 -18H7Q6 -10 18 -9Q25 -7 24 -4H-12Z')
 line('#d79855','-12 -3H25',1.8);line(cream,'6 -14L0 -12M10 -11L5 -9',1.6)
 box(ink,-14,0,14,3,1);box(ink,8,0,20,3,1)
 pop()
}
function lamp(x,y,r,shine){
 at(x,y,1,r)
 box(ink,-13,-11,24,23,6,coal,2);box('#e38843',-10,-9,18,17,3)
 o(gold,7,0,7,12,0,ink,2);o('#fffce1',8,0,4,9)
 at();c.globalAlpha*=shine
 p(grad(10,0,268,0,'#fff6a8a0','#fff0ab51','#fff1ab00'),'9 -8L270 -69V69L9 8Z')
 glow(12,0,42,'#ffe689cb');pop();pop()
}
function wing(t){
 for(let i of [1,-1]){
  at(-29,-92,1,i*.26+.08*sin(t*3))
  p('#9cd8dc99','0 7C-124 -7 -126 -120 -58 -71Q-26 -48 0 7Z','#f5dfa7',1.9)
  line('#ffedc7','-2 5Q-65 -16 -91 -66M-41 -18Q-65 -37 -62 -71M-32 -12Q-70 -14 -93 -49',1.3)
  for(let j=0;j<5;j++)o(cream,-75+j*9,-50+j*7,1.2)
  pop()
 }
}
function eye(x,y,gaze,t,z=1){
 at(x,y,z)
 if((t+.4)%3.7<.115)line(ink,'-5 0Q0 5 6 0',2.6)
 else{o('#fff2d8',0,0,6.3,7.5);o(ink,2+gaze,1,4.1,5.8);o('white',3+gaze,-1.7,1.55)}
 pop()
}
function fairy(t,gaze,tilt,shine){
 // Pearl pins in the bun, and a spare pencil.
 at(-45,-153,1,-.36)
 o('#b7b0c1',-14,-19,32,31,0,ink,3)
 for(let j=0;j<4;j++)line('#f4e0cd',(-34+7*j)+' -34q19 -18 27 10',1.8)
 line(copper,'-39 -42L8 -4',4);o(gold,-40,-44,5,5,0,ink,1.6)
 pop()
 p(grad(0,-203,0,-95,'#dbac82','#e39768','#ab5e4b'),'-37 -166C-23 -208 37 -193 45 -162Q50 -150 50 -142Q73 -132 52 -126Q45 -96 13 -99L12 -85H-20L-15 -109Q-53 -112 -37 -166Z',ink,2.8)
 o('#f18367',14,-129,12,6,-.1);o('#fda176',54,-133,5,3)
 p(grad(-34,-205,1,-134,'#fff3d8','#9f9eb1','#79708a'),'-33 -124C-72 -158 -40 -202 -5 -204Q25 -207 44 -175Q-1 -169 -14 -132L-24 -122Z',ink,2.7)
 for(let j=0;j<4;j++)line('#f4e6cc',(-39+j*6)+' -153q3 -32 43 -43',2)
 o('#e29974',-23,-132,10,14,-.3,ink,2);line('#8b483d','-27 -135q5 -7 8 5',2)
 o(gold,-24,-117,4,5,0,ink,1.7)
 eye(13,-147,gaze,t);eye(41,-147,gaze,t,.83)
 line('#6c403f','4 -157q10 -6 16 0M34 -158q6 -4 10 1',2.8)
 line('#914939','0 -143l5 1M0 -139l5 -1M21 -120q4 -3 5 -6',1.3)
 line(ink,'28 -118q9 6 17 -2',2.2)
 for(let [x,r] of [[15,16],[44,12]]){
  o('#cbffff28',x,-139,r,13,-.11,'#662f31',2.7)
  line('#fff9db',(x-r+5)+' -142q2 -5 7 -5',2)
 }
 line('#612d31','-24 -140L-1 -139M30 -140L32 -140',3)
 line(gold,'-2 -139Q-13 -92 -42 -112L-28 -135M54 -140Q61 -109 38 -105',1.3)
 for(let j=0;j<8;j++)o(gold,-4-4*j,-134+26*sin(j*.29),1.55)
 line(ink,'-47 -155Q-14 -177 41 -171',10);line('#b56638','-47 -155Q-14 -177 41 -171',5)
 lamp(46,-172,tilt,shine)
}
function mouse(t,gaze,tilt,shine,salute=0){
 let fur=grad(0,-195,0,-104,'#edb879','#bd7349','#87423b')
 o('#a75d40',26,-177,21,26,0,ink,3)
 p(fur,'-40 -155Q-22 -209 31 -163Q44 -146 77 -139Q62 -108 20 -105L16 -84H-20L-22 -110Z',ink,3)
 p('#ffdc9e','2 -135Q43 -126 74 -138Q56 -105 16 -108Q-4 -113 2 -135')
 o('#63243a',73,-138,8,6,.06,ink,2);o('#ffa594',76,-140,2)
 o('#d77e52',4,-133,11,6)
 eye(26,-149,gaze,t,1.34)
 line(ink,'13 -162q9 -7 17 -4M24 -120q14 7 23 -2',2.4)
 box('#fffcdf',37,-118,6,6,1,ink,1)
 for(let i=-1;i<=1;i++){
  line('#563038','54 '+(-132+i*3)+'q22 '+(i*4)+' 40 '+(i*14),1.25)
  line('#693436','47 '+(-131+i*3)+'q-22 '+(i*4)+' -38 '+(i*10),1.2)
 }
 at(0,-175-12*salute,1,-.1+.21*salute)
 p('#e4a24a','-39 5L-36 -31Q-31 -46 17 -40Q28 -38 34 -6Z',ink,3)
 for(let j=0;j<7;j++)line('#ffe693','-34 '+(-30+j*4)+'q27 -9 60 -3',1.65)
 box(cherry,-38,-15,72,14,3,ink,2)
 o('#f9c86d',0,0,68,11,0,ink,2.8);o(null,0,0,57,7,0,'#b57b3c',1.5)
 for(let j=-7;j<8;j++)line(copper,j*8+' 6l3 -4',1)
 pop()
 o('#b96340',-31,-156,29,30,-.4,ink,3)
 o('#f79576',-30,-155,21,22)
 line('#ffd797','-46 -147q-9 -22 14 -28',2.6)
 lamp(43,-187-4*salute,tilt+.21*salute,shine)
}
function visitor(x,y,z,t,l,walk=0,lift=0,look=0,shine=1,form=0,angle=0,crank=null){
 at(x,y,z,angle)
 let a=t*9,step=sin(a)*walk,bob=abs(sin(a))*4*walk,coat=l?'#275787':teal
 if(l){
  line(ink,'-34 -49C-131 -111 -156 20 -75 -13Q-51 -26 -87 -35',9)
  line('#e7907d','-34 -49C-131 -111 -156 20 -75 -13Q-51 -26 -87 -35',5)
 }
 for(let j of [-1,1]){
  let x=j*(13+18*step),y=-max(0,j*cos(a))*10*walk
  line(ink,j*13+' -47L'+x+' '+(y-11),14);line('#ab7970',j*13+' -47L'+x+' '+(y-11),7)
  shoe(x,y,-step*.15*j,l)
 }
 at(0,-bob)
 if(!l)wing(t)
 let hx=crank===null?46+lift*57:57,hy=crank===null?-53-lift*83:crank
 line(ink,'18 -86Q40 -52 '+hx+' '+hy,21);line(coat,'18 -86Q40 -52 '+hx+' '+hy,15)
 p(grad(-41,-60,39,-40,l?'#25456c':'#13515e',l?'#437eab':'#278580',coat),'-45 -35Q-40 -102 -7 -106C29 -107 43 -62 42 -34Q0 -23 -45 -35Z',ink,3)
 line(gold,'17 -97Q28 -70 28 -35M-39 -39Q3 -30 40 -40',1.7)
 for(let j=0;j<3;j++)o(gold,21+j*2,-79+j*14,2.8,2.8,0,ink,1.1)
 p(l?cherry:'#f8bc62','-17 -108L17 -101L31 -86L-23 -94L-44 -80L-36 -95Z',ink,2)
 if(l){
  line('#642738','15 -95L-35 -46',9);line(cherry,'15 -95L-35 -46',6)
  at(-32,-54,1,.14)
  box('#ad2530',-24,-14,48,38,6,ink,2.8)
  p('#e64836','-24 -7Q-26 -18 -18 -18H18Q26 -17 24 -6L3 8H-5Z',ink,2)
  line('#ffab69','-20 -10H20',1.4);box(gold,-4,3,9,9,1,ink,1.5);pop()
 }else{
  line('#ffd959','-17 -93Q-37 -87 -31 -56L-47 -26',8)
  for(let j=0;j<7;j++)line(ink,(-31-j*2)+' '+(-57+j*4)+'l4 2',1.2)
  o('#e4953d',-32,-66,12,12,0,ink,2);o(gold,-32,-66,6)
 }
 let swing=-step*17
 line(ink,'-19 -83Q-43 -65 '+(-11+swing)+' -56',19);line(coat,'-19 -83Q-43 -65 '+(-11+swing)+' -56',14)
 o(l?'#dda16d':'#ea9e71',-7+swing,-55,10,8,-.15,ink,2)
 at(0,-101,1,look*.16);c.translate(0,101)
 ;(l?mouse:fairy)(t,look,.25+.29*(1-lift)-look*.28,shine,walk*max(0,look))
 pop()
 if(lift>.04){
  at(hx,hy-21,lift)
  glow(0,0,56,'#ffed8ec2');tooth(0,0,.72,.21*sin(4*t),form)
  star(22,-16,7+sin(7*t)*3);star(-14,-22,4);pop()
 }
 o(l?'#f0b376':'#e6a27c',hx,hy,11,8,-.28,ink,2)
 line('#814139',(hx-1)+' '+(hy-6)+'l5 1',1.7)
 pop();pop()
}
function horse(x,y,z){
 at(x,y,z)
 for(let i of [-1,1]){
  box('#e0543f',i*17-4,-27,9,25,3,ink,2)
  o(ink,i*17,-3,6,4)
 }
 line(ink,'-22 -31q-17 -4 -13 22',7)
 p('#ea6246','-24 -24Q-29 -43 -6 -38L10 -36Q12 -50 17 -61L21 -55L28 -60L28 -53L40 -47Q43 -37 24 -40L21 -22Q0 -14 -24 -24Z',ink,2.6)
 line('#6e3040','16 -56L9 -46L11 -42L5 -35',4)
 p(teal,'-13 -38H5L0 -25H-11Z',ink,1.5);star(-6,-32,4)
 o(ink,26,-48,2);o('#ffbc6b',37,-44,2)
 line('#ffbf75','-21 -31q0 -5 6 -4',2);pop()
}
function sky(t){
 box(grad(0,0,0,500,'#101834','#254869','#778098'),0,0,480,600)
 glow(362,102,123,'#ffe99a45');o('#fff1be',362,102,53)
 o('#233f5e',378,84,47)
 for(let j=0;j<55;j++)star(j*93%476,(j*j*17+12)%280,1+j%4+.6*sin(j+t))
 for(let j=0;j<10;j++){
  at(j*56,263+sin(56*j)*42)
  box('#172842',-34,0,68,240)
  p('#1c2845','-39 0L-6 -37L38 0Z')
  if(j%3)box('#e6ab62',-12,21,16,21,2)
  pop()
 }
}
function sill(t){
 sky(t)
 for(let x of [16,207,448]){
  box('#151833',x,0,19,437);box('#91635c',x+16,0,3,433)
 }
 box('#191931',0,167,480,18);box('#885450',0,183,480,3)
 box(grad(0,425,0,600,'#d68454','#4a263a','#17152c'),0,410,480,200)
 line('#ffce70','0 416H480',5);line(ink,'0 451H480',6)
 for(let i=0;i<30;i++)box('#63243757',i*81%470,422+i*21%128,23+i,1)
 for(let j of [-1,1]){
  at(j===1?0:480,0,j,0,1)
  p(grad(0,0,91,0,'#451c38','#98354c','#631f3f','#c15047'),'0 0H96Q68 248 41 316Q85 435 61 604H0Z',ink,3)
  line('#e3824a','3 306L44 314',13);line(gold,'3 304L44 312',3)
  for(let i=0;i<5;i++)star(31,29+i*55,5,'#f4b660')
  pop()
 }
}
function quilt(y=429){
 box(grad(0,y,0,600,'#397079','#183850','#102038'),0,y,480,600-y)
 for(let i=-3;i<9;i++){
  at(i*78,y)
  p('#75adb629','0 0l52 51 -48 46 -56 -51Z')
  line('#b5e4c944','-48 0l135 124M58 0l-136 126',2)
  star(0,47,8,'#e3bc70');pop()
 }
}
function hillY(x){return 453-130*Math.sin((x+32)/507*PI)}
function hill(t,l,e){
 sky(t);box('#0f132c92',0,0,480,600)
 let d='-20 465'
 for(let i=-16;i<520;i+=4)d+='L'+i+' '+hillY(i)
 d+='V620H-20Z'
 at();c.clip(new Path2D('M'+d));quilt(304);pop()
 line('#95bdad',d,4)
 for(let i=0;i<4;i++){
  let x=38+i*138;line('#121d3855',x+' '+(hillY(x)+6)+'q-35 74 29 161',17)
 }
 let x=-115+e*659,y=hillY(x),a=Math.atan((hillY(x+2)-hillY(x-2))/4)
 at(x,y,1,a);o('#1217357a',0,1,62,11);pop()
 let jump=E((x-241)/48)-E((x-312)/45)
 visitor(x,y-64*jump,1.08,t,l,1,0,jump,1,0,a*.68)
 horse(306,hillY(306),1.06)
}
function jack(t,l,form){
 box(grad(0,0,0,560,'#172440','#53496b','#bd7057'),0,0,480,600)
 quilt(441)
 let k=E(t/2.75),h=35+119*k,y=440-h,wide=Math.sqrt(89**2-(h/2)**2)
 at(0,y)
 p(grad(0,-198,0,0,'#f5caa5','#ffe6bc','#b08080'),'155 -19Q178 -63 150 -164Q132 -207 197 -185Q383 -223 542 -162L524 6Q432 -16 236 0Q139 9 155 -19Z',ink,4)
 line('#ab6756','174 -34Q261 -7 483 -38M172 -170Q207 -152 237 -174',2.5)
 for(let j=0;j<5;j++)star(218+j*69,-78-27*cos(j*3),12,'#bd806a')
 pop()
 if(form<5)tooth(413,416,.8,-.28,form)
 at(281,440-h/2)
 for(let i of [-1,1])for(let j of [-1,1]){
  let d=i*wide+' 0L0 '+(j*h/2)
  line(ink,d,15);line(j===i?'#4fa9a4':'#218287',d,9)
 }
 box(ink,-41,-h/2-5,82,10,3);box('#e9ab54',-34,-h/2-4,68,4,2)
 box(ink,-47,h/2-7,94,10,3)
 line(ink,'-120 0H'+(wide+10),9);line('#e3a162','-120 0H'+wide,4)
 for(let x of [-wide,wide])o(gold,x,0,7,7,0,ink,2)
 let q=15*sin(6*PI*k)
 line(ink,'-122 0v'+q+'h-32',9);line(cherry,'-120 '+q+'h-35',6);pop()
 visitor(96,438,.84,t,l,0,0,.57,1,0,0,(2-h/2+q)/.84)
}
function sleeping(t,l){
 box(grad(0,0,0,520,'#152641','#452e4d','#a65b46'),0,0,480,600)
 glow(302,223,252,'#ffd88461')
 at(0,3*sin(t*3))
 o('#eac198',320,331,290,132,-.11,ink,3)
 o('#332134',389,157,190,146,.2,ink,4)
 p(grad(222,125,466,308,'#ffc984','#bc7357'),'222 172Q223 116 327 99Q360 180 512 174L500 316Q439 362 296 329Q230 302 232 258Q186 247 221 225Z',ink,3)
 for(let j=0;j<5;j++)o('#372139',298+j*53,92+sin(j)*22,55,48,.14)
 line('#4c2531','256 211q27 24 59 -1M264 180q23 -14 44 1M236 279q22 8 39 -3',5)
 o('#dc735d',309,257,26,12,.15)
 for(let j=0;j<5;j++)o('#964739',290+j*8,248+4*sin(j*8),1.9)
 pop()
 quilt(442);visitor(99,441,.88,t,l,0,0,-.85,1-E(t/1.45))
}

function closeup(t,l,form){
 box(grad(0,0,0,600,'#0d1731','#2f5364','#12172e'),0,0,480,600)
 glow(300,211,222,'#ffce696a')
 for(let j=0;j<33;j++)star(j*29%470,19+j*63%521,2+j%4,'#ffeaac')
 quilt(530)
 visitor(170,574,1.99,t,l,0,.15+.85*E(t/.91),0,1,form)
}
function ledger(t,x){
 let l=x[1],y=E((t-3.35)/.65),z=E((t-5.4)/.35),up=E((t-5.9)/.38)
 box(grad(0,0,470,480,'#54263b','#a45339','#592941'),0,0,480,600)
 at(231,294,1,-.042)
 box('#20102aaa',-202,-260,424,550,6);box(cream,-212,-270,424,550,6)
 box(null,-200,-258,400,526,0,copper,1.5)
 at();box(cream,-196,-249,392,502);c.clip()
 c.translate(0,-504*y)
 text(tr(l,x[5]>=5?'reported':'received'),0,-214,18,350,teal)
 text(tr(l,'one'),0,-168,39,358,ink,true)
 text(x[2],0,-109,40,355,pen,true)
 text(desc(x[4],l),0,-55,20,360)
 text(date(x[3],l),0,-22,20,358)
 lines(tr(l,x[5]>=5?'form'+x[5]:'event'+x[5]),0,28,21,344,2,cherry)
 for(let i=0;i<5;i++){
  at(0,i<2?82+87*i:310+(i-2)*99)
  text(tr(l,'tag'+i).toUpperCase(),0,0,15,365,copper)
  let a=G.fold(textFor(x,i),26,2)
  a.forEach((s,j)=>hand(s,0,42+(j-(a.length-1)/2)*28,22,367));pop()
 }
 sign(-165,646,1.26,l)
 if(z>=1)stamp(99,652,1.54,l)
 pop()
 if(t>5.4&&up<1){
  at(99,148-(1-z+up)*662,1.13,-.17)
  box(ink,-77,-24,154,55,10);box(copper,-79,-44,158,56,12,ink,3)
  box(gold,-67,-36,134,8,3);box('#76363a',-25,-118,50,79,7,ink,3)
  o('#9c3933',0,-118,55,32,0,ink,4);o('#ff9170',-22,-132,15,5,-.37);pop()
 }
 pop()
}
function poster(l){
 sky(0);box('#101734bb',0,0,800,420)
 box(grad(0,0,800,400,'#193654','#192036','#352641'),0,0,800,420)
 for(let i=0;i<60;i++)star(i*177%800,i*83%420,2+i%5,'#fad798')
 glow(346,196,240,'#ffd76454')
 visitor(172,491,1.93,1,l,0,1)
 at(594,192,1,-.073)
 box('#0f162db3',-157,-108,343,227,6)
 box(cream,-164,-120,342,229,5)
 box(null,-155,-111,324,211,4,copper,2)
 text(tr(l,'seal'),8,-65,28,272,cherry)
 let pair=tr(l,'one').split(' ')
 text(pair[0],8,-8,58,277,ink,true);text(pair[1],8,55,71,282,ink,true)
 stamp(130,100,.88,l);pop()
}
function film(g,t,x){
 let l=x[1],f=x[5]
 if(g.canvas.width>g.canvas.height)return frame(g,800,420,()=>poster(l))
 frame(g,480,600,()=>{
  if(t<2.3){sill(t);visitor(-94+easing(t/2.4)*435,408,1.17,t,l,1)}
  else if(t<6.4)hill(t,l,(t-2.3)/4.1)
  else if(t<9.25)jack(t-6.4,l,f)
  else if(t<11.45)closeup(t-9.25,l,f)
  else if(t<13.2)sleeping(t-11.45,l)
  else if(t<19.65)ledger(t-13.2,x)
  else{sill(t);visitor(198+530*E((t-19.65)/1.29),408,1.44,t,l,1)}
 })
 function easing(v){return .45*K(v)+.55*E(v)}
}
const beats=[0,2.3,4.5,6.4,9.25,11.45,13.2,19.65],stills=[1.84,3.89,4.85,9.14,10.8,12.38,19.61,21],
 voice=(x,j)=>tr(x[1],['hello','hill','horse','jack',x[5]>=5?'inspect'+x[5]:'inspect','sleep','stamp','bye'][j])
function mail(g,x){
 frame(g,480,360,()=>{
  sky(0)
  at(224,189,1,-.07)
  box(ink,-150,-84,320,198,5);box(cream,-155,-90,320,195,6)
  line(copper,'-154 104L-4 -18L164 101',2)
  p('#ffdc95','-155 -88L2 29L165 -88Z',copper,2)
  o(cherry,5,21,38,37,0,ink,2);tooth(5,21,.8,-.08)
  pop();stamp(386,224,.9,x[1])
 })
}
// The radiator is asleep. Even the clock has a soft foot.
function track(){
 let rate=48000,b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:seconds*rate}),a=b.getChannelData(0),k=119,h=0
 function put(t,d,fn){
  let start=round(t*rate),n=min(a.length-start,round(d*rate))
  for(let j=0;j<n;j++){
   k=Math.imul(k,1664525)+1013904223>>>0
   a[start+j]+=fn(j/rate,j/n,k/2147483648-1)*min(1,j/42,(n-j)/200)
  }
 }
 function click(t,f,v,d=.12){put(t,d,(s,u,r)=>v*exp(-8*u)*(.56*sin(f*tau*s)+.29*sin(f*1.77*tau*s)+.42*r))}
 for(let j=0;j<seconds*2;j++)click(j*.5+.08,j%2?953:1230,.038)
 put(0,seconds,(s,u,r)=>{
  h+=.073*(r-h)
  return (.029+.049*E((s-10)/1.5)*(1-E((s-13)/.8)))*h*(.2+.8*sin(s*2.8)**2)*sin(PI*u)**.35
 })
 for(let t of [.46,.81,1.16,1.51,1.86,2.96,3.31,3.66,4.01,4.36,5.18,5.53,5.88,19.76,20.11,20.46])click(t,207,.083,.18)
 for(let i=0;i<14;i++){click(6.52+i*.184,739,.107);click(6.57+i*.184,1410,.053)}
 for(let i=0;i<3;i++)put(9.97+i*.16,1.18,(s,u)=>.018*exp(-4*u)*sin(tau*s*[880,1320,1760][i]))
 put(13.2,5.55,(s,u,r)=>.014*r*sin(7*s)**4)
 click(18.95,91,.42,.48);click(19.01,388,.092,.3)
 for(let j=0;j<a.length;j++)a[j]=Math.tanh(a[j]*5.5)*.72
 return b
}

// THE DESK. The two rows are the child's right to left, as seen from across the table.
function enamel(j,x,y,z,d=''){
 let k=j%10<5?4-j%10:j%10-5
 at(x,y,z,0,j<10?z:-z)
 let f=k<2?'0 -41Q39 -45 40 -12L36 30Q35 42 0 42Q-37 43 -38 29L-40 -12Q-40 -43 0 -41Z':
 k===2?'0 -45Q36 -43 39 -9L35 22L0 48L-35 22L-39 -9Q-38 -44 0 -45Z':
 '0 -40Q41 -54 42 -12L41 29Q32 51 0 36Q-35 52 -42 26L-41 -17Q-35 -51 0 -40Z'
 p(d?'#bce1d4':grad(-10,-31,11,35,'#f6c5a8','#fff9dc','#ffebbf'),f,ink,3)
 line('white','-26 -6q-2 -23 16 -23',4)
 if(d){at(0,0,1,0,j<10?1:-1);text((lang?[d.slice(8),d.slice(5,7)]:[d.slice(5,7),d.slice(8)]).join('·'),0,-7,22,68);text(d.slice(0,4),0,14,18,65);pop()}
 pop()
}
function mouth(parent,selected,select){
 let m=add(parent,'div','','mouth'),buttons=[]
 for(let j=0;j<20;j++){
  let b=btn(m,'',()=>select(j)),a=add(b,'canvas')
  buttons.push(b);b.setAttribute('aria-label',desc(j));a.width=104;a.height=184;a.setAttribute('aria-hidden','true')
  let save=c;c=a.getContext('2d')
  enamel(j,52,(j<10?62:90)+sin(PI*(j%10)/9)*38,1.1);c=save
 }
 let current=add(parent,'p','','current');current.setAttribute('role','status')
 let w=btn(parent,L('wobble'),()=>select(20),'wobbly')
 buttons.push(w)
 let list=add(parent,'select');list.setAttribute('aria-label',L('which'))
 for(let i=0;i<=20;i++)add(list,'option',desc(i)).value=i
 list.onchange=()=>select(+list.value)
 let update=j=>{
  buttons.forEach((b,i)=>press(b,j===i));current.textContent=desc(j);list.value=j
 }
 update(selected);return update
}
function chart(g,n,a){
 frame(g,800,1000,()=>{
  box(null,18,18,764,964,0,copper,2)
  text(L('bookHead',{name:iso(n)}),400,82,49,688,ink,true)
  text(L('which'),400,137,21,710,teal)
  box('#822f3c',35,183,730,276,86)
  for(let i=0;i<20;i++){
   let x=81+i%10*71,y=(i<10?240:345)+sin(PI*(i%10)/9)*51
   enamel(i,x,y,.8,a[i])
  }
  for(let i=0;i<20;i++){
   let x=i<10?212:586,y=508+i%10*43
   text(desc(i),x,y,16,333,ink)
   text(a[i]?date(a[i]):'·',x,y+19,17,334,teal)
  }
  star(400,950,10,copper)
 },'#fff',false)
}
const bookKey='tooth.book.1'
let pages=[],blocked=false,bookPage=null
function readBook(){
 if(blocked)return
 try{
  let s=localStorage.getItem(bookKey),a=s===null?[]:JSON.parse(s)
  if(!Array.isArray(a)||!a.every(r=>Array.isArray(r)&&r.length===2&&word(r[0],12)&&Array.isArray(r[1])&&r[1].length===20&&r[1].every(d=>d===''||day(d))))throw 0
  blocked=false;pages=a
 }catch{blocked=true}
}
function record(n,j,d){
 let shown=pages.find(q=>q[0]===n)
 readBook()
 let row=pages.find(q=>q[0]===n)
 if(!d&&JSON.stringify(j===null?shown:shown?.[1][j])!==JSON.stringify(j===null?row:row?.[1][j])){
  book(n,'updated',true);return
 }
 if(j!==null&&row&&row[1][j]&&d&&d!==row[1][j]&&!confirm(L('replace',{date:date(row[1][j])})))return
 if(!row&&d){row=[n,Array(20).fill('')];pages.push(row)}
 if(row&&j!==null)row[1][j]=d
 if(j===null||!row?.[1].some(Boolean))pages=pages.filter(q=>q[0]!==n)
 if(!blocked)try{localStorage.setItem(bookKey,JSON.stringify(pages))}catch{blocked=true}
 book(n,blocked?'blocked':'saved',true)
}
function book(n='',msg='',local=false){
 office('book');if(!local)readBook()
 btn(O,L('back'),make,'return')
 add(O,'p',L('private'))
 let status=add(O,'p',blocked?L('blocked'):msg?L(msg):'')
 status.setAttribute('role','status')
 let tabs=add(O,'div','','records')
 if(!pages.length)add(tabs,'p',L('empty'))
 bookPage=pages.find(q=>q[0]===n)||pages[0]
 for(let r of pages){
  let b=btn(tabs,r[0],()=>book(r[0],'',blocked));b.dir='auto';press(b,r===bookPage)
 }
 if(!bookPage)return
 let [name,a]=bookPage,section=add(O,'div','','book'),g=add(section,'canvas','','chart')
 g.width=1200;g.height=1500;g.setAttribute('aria-hidden','true')
 chart(g.getContext('2d'),name,a)
 btn(section,L('printBook'),()=>printPage(true),'chartPrint','gold')
 let table=add(section,'table')
 a.forEach((d,i)=>{
  if(!d)return
  let row=add(table,'tr')
  add(row,'th',desc(i)).scope='row';add(row,'td',date(d))
  let b=btn(add(row,'td'),L('erase'),()=>record(name,i,''))
  b.setAttribute('aria-label',L('erase')+' · '+desc(i))
 })
 btn(section,L('delete'),()=>{if(confirm(L('forget',{name:iso(name)})))record(name,null,'')})
}
function printPage(book=false){
 let a=$('#print')
 a.width=book?2000:1500;a.height=2500
 if(book)chart(a.getContext('2d'),...bookPage)
 else letter(a.getContext('2d'),v,true,coin)
 document.body.className=book?'book':'paper'
 document.title=L(book?'book':'title')
 try{window.print()}catch{clearPrint()}
}
function clearPrint(){
 if(document.body.matches('.paper,.book'))document.title=L(arrived?'visit':'title')
 document.body.className=''
 $('#print').width=1
}
addEventListener('afterprint',clearPrint)
function btn(p,t,act,id='',cls=''){
 let b=add(p,'button',t,id);b.type='button';b.className=cls
 b.onclick=()=>{if(!away&&!job)act(b)}
 return b
}
function focusTop(){
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function field(p,key,id,value='',type='text'){
 let label=add(p,'label',L(key)),i=add(label,'input','',id)
 i.autocomplete='off';i.type=type;i.dir='auto';i.value=value;return i
}
function error(b,t,node){
 b.textContent=L(t)
 if(!node){b.scrollIntoView({block:'nearest'});return}
 let old=document.querySelector('[aria-describedby="'+b.id+'"]')
 if(old){old.removeAttribute('aria-invalid');old.removeAttribute('aria-describedby')}
 ;(node.closest('label')||node).after(b)
 node.setAttribute('aria-invalid','true');node.setAttribute('aria-describedby',b.id)
 function clearIssue(){
  if(node.getAttribute('aria-describedby')!==b.id)return
  node.removeAttribute('aria-invalid');node.removeAttribute('aria-describedby');b.textContent=''
 }
 node.addEventListener(node.tagName==='BUTTON'?'click':'input',clearIssue,{once:true})
 node.focus()
 requestAnimationFrame(()=>{if(b.isConnected&&b.textContent)b.scrollIntoView({block:'nearest'})})
}
let v=sample,coin=false,editor=null,adult=false,arrived=false,mode='',here,away=false,job=null,file=null,preview=false,plan=null
function fresh(){
 return {n:'',d:today(),j:20,e:3,coin:false,values:Array(5).fill(null),pick:Array(5).fill(0)}
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
}
function screen(id,title){
 stop();clear();clearPrint()
 for(let k of ['night','office','letter','post'])hide('#'+k,id!==k)
 hide('#desk',arrived||id==='office');hide('#sound',id!=='night')
 set('h1',title);mode=id
 let brief=arrived||preview
 set('#urgent summary',L(brief?'aid':'injury'))
 let steps=Array.from({length:5},(_,i)=>L('urgent'+i))
 if(brief)steps.unshift(L('injury'))
 set('#urgent p',steps.join('\n\n'))
 if(id!=='office')O.replaceChildren()
 if(id!=='letter'){$('#slip').width=1200;$('#again').replaceChildren();$('#read').replaceChildren()}
 if(id!=='post'){$('#mail').width=960;$('#answer').reset();set('#news','')}
 if(id!=='night'){$('#story ol').replaceChildren();set('#voice','');$('#keys').replaceChildren();C.width=960}
 set('#desk',L(adult&&!preview?'shut':'desk'))
 if(arrived||preview)$('#home').removeAttribute('href')
 else $('#home').href='/hi/'
}
function office(key){
 adult=true;screen('office',L(key));O.replaceChildren()
 let bar=add(O,'div','','closeDesk')
 btn(bar,L('shut'),lock)
 focusTop()
}
const veil=add(document.body,'div','','veil')
veil.hidden=true
function cover(on){
 veil.hidden=!on
 for(let b of [$('main'),$('header')])b.hidden=on
 if(on){
  veil.replaceChildren()
  add(veil,'p',L('quiet'))
  btn(veil,L(preview?'past':'shut'),()=>{
   if(!preview)return lock()
   cover(false);if(mode==='night')keys(false)
   focusTop()
  })
  let more=add(veil,'details')
  add(more,'summary',L('desk'))
  btn(more,L('back'),()=>{
   cover(false)
   if(preview){preview=false;receipt()}
   else focusTop()
  },'uncover')
 }
}
function lock(){
 cover(false)
 job?.abort();adult=preview=blocked=false;pages=[];bookPage=null;file=plan=null;editor=null;coin=false
 v=sample;set('#bad','');night();focusTop()
}
function gate(){
 office('office')
 add(O,'p',L('families'))
 add(O,'p',L('quiet'))
 btn(O,L('enter'),()=>{editor=fresh();make()},'enter','gold')
 btn(O,L('book'),()=>{editor=fresh();book()},'shelf')
}
$('#desk').onclick=()=>{
 if(arrived)return
 if(preview){stop();cover(true);veil.querySelector('button').focus();return}
 if(adult)lock();else gate()
}
function make(){
 office('office')
 let a=editor,pad=add(O,'div');pad.className='pad'
 let n=field(pad,'first','first',a.n),d=field(pad,'date','date',a.d,'date')
 d.min='1900-01-01';d.max=today()
 n.oninput=()=>{a.n=n.value};d.oninput=()=>{a.d=d.value}
 let err=add(pad,'p','','problem');err.setAttribute('role','alert')
 add(pad,'p',L('which'))
 let mark=mouth(pad,a.j,j=>{
  a.j=j;mark(j)
  let b=$('#wobbly')
  if(b.hasAttribute('aria-invalid')){
   b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby');err.textContent=''
  }
 })
 let lab=add(pad,'label',L('how')),how=add(lab,'select','','how')
 for(let i=0;i<7;i++)add(how,'option',L('event'+i)).value=i
 how.value=a.e
 let cbox=add(pad,'label');cbox.className='tick'
 let tick=add(cbox,'input','','coin');tick.type='checkbox';tick.checked=a.coin
 tick.onchange=()=>{a.coin=tick.checked}
 cbox.append(L('coin'))
 let edit=add(pad,'details','','change')
 add(edit,'summary',L('edits'))
 let problems=add(edit,'p','','limit');problems.setAttribute('role','alert')
 let inputs=[],opts=[],resets=[]
 function base(i){return L(i?'opt'+i+'0':'state'+a.e)}
 function update(){
  inputs.forEach((f,i)=>{
   let changed=a.values[i]!==null
   f.readOnly=!changed&&a.values.filter(q=>q!==null).length>=3
   opts[i].disabled=f.readOnly;resets[i].disabled=!changed
  })
  problems.textContent=inputs.some(f=>f.readOnly)?L('max'):''
 }
 for(let i=0;i<5;i++){
  let input=field(edit,'tag'+i,'entry'+i,a.values[i]??base(i))
  inputs.push(input)
  let row=add(edit,'div');row.className='row'
  input.oninput=()=>{trouble.textContent='';a.values[i]=clean(input.value)===base(i)?null:input.value;update()}
  let swap=btn(row,L('swap'),()=>{
   let k=a.pick[i]=(a.pick[i]+1)%3
   input.value=k?L('opt'+i+(i?k:k-1)):base(i);input.oninput()
  })
  let reset=btn(row,L('reset'),()=>{a.pick[i]=0;input.value=base(i);input.oninput()})
  for(let b of [swap,reset])b.setAttribute('aria-label',b.textContent+' · '+L('tag'+i))
  opts.push(swap);resets.push(reset)
 }
 update()
 how.onchange=()=>{a.e=+how.value;if(a.values[0]===null)inputs[0].value=base(0)}
 function basics(){
  a.n=n.value;a.d=d.value
  if(!word(clean(a.n),12))return error(err,'invalid',n)
  if(!day(d.value)||d.value>today())return error(err,'badDate',d)
  err.textContent='';return true
 }
 let trouble=add(pad,'p','','problemLine');trouble.setAttribute('role','alert')
 btn(O,L('go'),()=>{
  if(!basics())return
  let edits=[]
  for(let [i,f] of inputs.entries()){
   let s=clean(f.value)
   if(!word(s,60)){edit.open=true;f.after(trouble);return error(trouble,'badLine',f)}
   if(s!==base(i))edits.push([i,s])
  }
  let x=[1,lang,clean(a.n),a.d,a.j,a.e,edits]
  if(!valid(x)){pad.append(trouble);return error(trouble,edits.length>3?'max':'short')}
  file=plan=null;v=x;coin=a.coin;receipt()
 },'prepare','gold')
 add(O,'p',L('private'))
 let r=add(O,'div');r.className='row'
 btn(r,L('saveDate'),()=>{
  if(!basics())return
  if(a.j===20)return error(err,'choose',$('#wobbly'))
  record(clean(a.n),a.j,a.d)
 },'store')
 btn(r,L('book'),()=>book(),'bookBtn')
}
function send(x){
 if(!valid(x))return
 clear()
 G.send((u=>x[1]?u.replace(/\/(es\/)?tooth\//,'/es/tooth/'):u.replace(/\/es\/tooth\//,'/tooth/'))(location.origin+'/es/tooth/you/#')+G.write(x),{info:I,box:B})
}
function receipt(){
 screen('letter',L('title'))
 let r=$('#read'),u=$('#again');r.replaceChildren();u.replaceChildren()
 let privateView=adult&&!preview
 if(privateView)r.before(u);else r.after(u)
 letter($('#slip').getContext('2d'),v)
 add(r,'h2',L('name',{name:iso(v[2])}))
 add(r,'p',L(v[5]>=5?'reported':'received')+' · '+L('one')+'\n'+desc(v[4])+'\n'+date(v[3])+'\n'+L((v[5]>=5?'form':'event')+v[5]))
 let dl=add(r,'dl')
 for(let i=0;i<5;i++){add(dl,'dt',L('tag'+i));add(dl,'dd',textFor(v,i)).dir='auto'}
 add(r,'p',memo(v))
 let bar=add(u,'div');bar.className='row'
 btn(bar,L(privateView?'play':'replay'),()=>{
  preview=adult;night();focusTop();begin()
 },'watch')
 if(privateView){
  btn(bar,L('edit'),make,'edit')
  add(u,'p',L('fold'))
  btn(u,L('paper'),()=>printPage(),'paper','gold')
  add(u,'p',L('linkText'))
  btn(u,L('send'),()=>send(v),'send','gold')
  let f=btn(u,L(file?'download':plan?'record':'film'),()=>{},'film');f.onclick=encode
  add(u,'p',L('justName'))
  btn(u,L('family'),()=>send([2,lang,v[2]]),'family')
 }
 focusTop()
}
function post(){
 let reply=v[0]===3
 screen('post',reply?L('morning')+' · '+L('name',{name:iso(v[2])}):L('announcement',{name:iso(v[2])}))
 mail($('#mail').getContext('2d'),v)
 $('#mail').setAttribute('aria-label',L('card'))
 set('#news',reply?v[3]:L('morning'))
 hide('#answer',reply)
 set('#answer span',L('yourLine'));set('#answer button',L('write'))
}
$('#answer').onsubmit=e=>{
 e.preventDefault();let value=clean($('#note').value)
 if(!word(value,40))return error($('#oops'),'check',$('#note'))
 send([3,lang,v[2],value])
}
$('#note').oninput=()=>{clear();set('#oops','')}

let ac,sound,muted=true,retry=false,running=false,manual=false,pos=0,base=0,step=0,raf=0
const clock=()=>running?min(seconds,pos+now()-base):pos
function soundLabel(){
 set('#sound',L(retry?'retry':muted?'off':'on'));press($('#sound'),!muted&&!retry)
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function listen(){
 if(away||muted||job)return
 hush()
 let a,started=false
 function fail(){
  if(a&&a!==ac)return
  hush();retry=true;soundLabel()
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource(),ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  function state(){
   if(ac!==a)return
   if(a.state!=='running'){if(started||a.state==='interrupted'||a.state==='closed')fail();return}
   if(started||!s.buffer)return
   try{
    if(running)s.start(0,clock())
    else if(manual)s.start(0,beats[step],(beats[step+1]||seconds)-beats[step])
    else s.start(0,0,.85)
    started=true;retry=false;soundLabel()
   }catch{fail()}
  }
  a.onstatechange=state
  a.resume().then(state,fail)
  if(!sound)sound=track()
  s.buffer=sound;s.connect(a.destination);s.onended=()=>{if(ac===a)hush()}
  let atStart=a.currentTime
  state();setTimeout(()=>{if(ac===a&&(!started||a.currentTime<=atStart))fail()},1000)
 }catch{fail()}
}
$('#sound').onclick=()=>{muted=!muted&&!retry;retry=false;soundLabel();if(muted)hush();else listen()}
function stop(){pos=clock();running=false;cancelAnimationFrame(raf);hush()}
function draw(){
 if(away||job)return
 if(mode==='letter')return letter($('#slip').getContext('2d'),v)
 if(mode==='post')return mail($('#mail').getContext('2d'),v)
 if(mode!=='night'){
  if($('#chart')&&bookPage)chart($('#chart').getContext('2d'),...bookPage)
  return
 }
 let t=clock()
 if(running)step=beats.filter(n=>n<=t).length-1
 let idle=!manual&&!running&&!pos
 film(C.getContext('2d'),idle?10.88:manual?stills[step]:t,v)
 let dedication=L('name',{name:iso(v[2])})
 let msg=idle?dedication:voice(v,step)+(step===6?' '+dedication:'')
 if($('#voice').textContent!==msg)set('#voice',msg)
 if(idle){
  C.removeAttribute('aria-hidden')
  C.setAttribute('aria-label',v[5]<5?L('portrait'):voice(v,4))
 }else{
  C.setAttribute('aria-hidden','true');C.removeAttribute('aria-label')
 }
}
function keys(focus=true){
 let k=$('#keys');k.replaceChildren()
 let go=(t,f,id)=>btn(k,L(t),f,id,'gold')
 if(manual){
  go('next',()=>{if(++step===beats.length)return receipt();draw();listen();$('#prev').disabled=false},'next')
  btn(k,L('past'),()=>{if(step){step--;draw();listen();if(!step){$('#next').focus();$('#prev').disabled=true}}},'prev').disabled=!step
 }else if(running)go('pause',()=>{stop();draw();keys()},'pause')
 else go(pos?'resume':'play',begin,'play')
 btn(k,L('open'),receipt,'open')
 if(focus){k.firstChild.focus({preventScroll:true});k.firstChild.scrollIntoView({block:'nearest'})}
}
function tick(){
 if(!running||away||job)return
 if(calm.matches){motion();return}
 if(clock()>=seconds)return receipt()
 draw();raf=requestAnimationFrame(tick)
}
function motion(){
 if(mode==='night'&&calm.matches&&running){
  stop();manual=true;draw();keys()
 }
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener(motion)
function begin(){
 if(calm.matches)manual=true
 else{base=now();running=true}
 keys();listen();if(manual)draw();else tick()
}
function night(){
 screen('night',L('title'));manual=false;pos=step=0
 $('#story').open=false
 set('#story summary',L('text'))
 let list=$('#story ol');list.replaceChildren()
 beats.forEach((_,i)=>add(list,'li',voice(v,i)))
 soundLabel();draw();keys(false)
}
async function share(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}
 catch(e){if(e.name==='AbortError')return}
 if(f!==file||!adult)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing')
}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m.decoderConfig?.description}
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();film(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0).buffer
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
const support=import('/weightless/movie.js').catch(()=>null)
async function encode(){
 if(job)return job.abort()
 if(away||!adult||mode!=='letter')return
 if(file)return share(file)
 stop();clear()
 let x=v,me=job=new AbortController(),signal=me.signal,F=$('#film'),
 buttons=[...document.querySelectorAll('#again button')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true)
 function finish(){
  if(job!==me)return
  job=null;buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'download':plan?'record':'film');draw()
 }
 signal.addEventListener('abort',finish,{once:true})
 function onProgress(q){if(!signal.aborted)F.textContent=L('cancel',{n:round(100*K(q))})}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:4200000},lib,pcm,withAudio=false,test
  if(plan&&plan.x===x){
   ;({lib,pcm,withAudio}=plan);plan=null
  }else{
   lib=await support
   if(signal.aborted)return
   try{pcm=track();test=await lib.canFilm({...spec,sound:pcm});withAudio=test.ok}catch{}
   await document.fonts?.ready
   if(signal.aborted)return
   if(!withAudio&&pcm&&window.VideoEncoder&&window.AudioEncoder)try{
    let blob=await fixedWebm(x,pcm,signal,onProgress)
    if(!signal.aborted)file=new File([blob],L('webm'),{type:blob.type})
    return
   }catch{if(signal.aborted)return}
   if(!withAudio)test=await lib.canFilm({...spec,sound:false})
   if(signal.aborted)return
   if(!test.ok)throw 0
   if(test.how!=='fast'){plan={x,lib,pcm,withAudio};return}
  }
  let {blob}=await lib.film({...spec,sound:withAudio?pcm:null,signal,seconds,onProgress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted){
   file=new File([blob],L('mp4'),{type:'video/mp4'})
   if(!withAudio)set('#status',L('silent'))
  }
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{finish()}
}
function load(){
 cover(false);here=location.href;job?.abort();stop()
 lang=homeLang;v=sample;adult=preview=blocked=false;editor=null;file=plan=null;pages=[];bookPage=null;coin=false
 $('#urgent').open=false
 $('#answer').reset();set('#news','');set('#oops','');set('#bad','')
 $('#note').removeAttribute('aria-invalid');$('#note').removeAttribute('aria-describedby')
 $('#again').replaceChildren();$('#read').replaceChildren();$('#story ol').replaceChildren()
 arrived=!!location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)
 if(arrived){
  try{
   let x=G.read();if(!valid(x))throw 0
   v=x;lang=x[1]
  }catch{v=null}
 }
 document.documentElement.lang=lang?'es':'en'
 document.title=L(arrived?'visit':'title')
 B.setAttribute('aria-label',L('copy'))
 if(!v){
  screen('missing',L('visit'));set('#bad',L('broken'));return
 }
 if(v[0]===1)night();else post()
}
function navigate(){if(location.href!==here){load();focusTop()}}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
const messages=new Map(words.filter(([k])=>['instruction','show','copyIt','copied'].includes(k)).map(([,v])=>[v[0],v[1]]))
new MutationObserver(()=>{
 if(!lang)return
 for(let b of [I,...I.querySelectorAll('button')])for(let node of b.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
G.nap(()=>{
 away=true;stop();job?.abort()
 if(adult&&!preview)cover(true)
},()=>{
 away=false;navigate()
 if(mode==='night'&&!manual)keys(false)
 draw()
})
load()
Promise.all([400,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(draw,draw)
window.TOOTH={seconds,draw:(ctx,t)=>film(ctx,min(seconds,max(0,t)),sample)}
})()
