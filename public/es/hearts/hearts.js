/* The small chalky hearts with two words on them. Two moles run the press: one takes the order down a tube, the other can’t see well and pulls the lever. Up to nine hearts, two lines of six letters each, and one can be left blank on purpose. Whoever gets the box tips it out, turns some over, pushes a broken one together, and then arranges them into an answer made out of the other person’s words. It never says who it is for or what it means. The words are in the link and nowhere else: pointcast.xyz/hearts/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#table'),D=$('#maker'),W=$('#works'),T=$('#type'),F=$('#film'),post=$('#post'),
 info=$('#status'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 es=/^es\b/i.test(document.documentElement.lang),{abs,PI,cos,sin,sqrt,hypot,min,max,round,floor,ceil,exp}=Math,
 tau=PI*2,K=(x,a=0,b=1)=>max(a,min(b,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
 random=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
const copy=`
pointcast|pointcast
candy hearts|corazones de azúcar
sound on|sonido
sound off|sin audio
retry sound|reintentar
make your box|haz tu caja
try this one|prueba esta
in large letters|en letra grande
close|salir
send it|enviar
as a video|en video
copy link|copiar enlace
go back|volver
two lines · six letters each|dos líneas · seis letras por línea
borrow some words|frases prestadas
for · optional|para · opcional
from · optional|de · opcional
14 letters each|14 letras por nombre
try the box|probar
use this|usar así
no thanks|así no
put in box|a la caja
add a blank|+ en blanco
save changes|guardar
remove|quitar
cancel|cancelar
write on it|escribir
erase it|borrar
edit box|editar
a box came back|volvió la caja
{n} of 9 · tap a heart to edit|{n} de 9 · toca un corazón para editar
one can go in blank. the other person gets to write on it.|puedes dejar uno en blanco para que lo escriba quien lo reciba.
the mole has a shorter version.|el topo propone algo más corto.
six letters on each line. spaces are free.|seis letras por línea. los espacios no cuentan.
add a heart first.|primero pon un corazón.
save or clear what you’re writing first.|primero guarda o borra lo que estás escribiendo.
there’s room for nine. tap one to change it.|caben nueve. toca uno para cambiarlo.
a name up to 14 letters, please.|un nombre de hasta 14 letras, por favor.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
one mole reads the order down a tube. the other works the press.|un topo lee el pedido por un tubo. el otro baja la palanca.
two lines. six letters each. both moles are listening.|dos líneas. seis letras por línea. los dos topos te escuchan.
a striped paper box with a heart-shaped window.|una caja de papel a rayas con una ventana en forma de corazón.
for {to}|para {to}
from {from}|de {from}
a little rattle?|¿suena algo?
shake it|agitar
tip it out|vaciar
there’s one more in the corner.|queda uno en la esquina.
skip ahead|saltar
one at a time.|de uno en uno.
the hearts tumble out onto the table.|los corazones salen dando vueltas y caen sobre la mesa.
push the two halves together.|junta las dos mitades.
turn the others over.|dales la vuelta.
tap a heart or its words. drag the hearts on the table to put them in order.|toca un corazón o su texto. arrastra los corazones en la mesa para ordenarlos.
one’s blank. it’s yours to write.|hay uno en blanco. puedes escribir en él.
tap a heart to split its words or put it away.|puedes separar las palabras de este corazón o guardarlo.
send just the hearts on the table.|envía solo los corazones que dejes en la mesa.
your turn. send back just the ones on the table.|te toca. devuelve solo los que dejes en la mesa.
everything’s in the box. take one out to send it.|todo está en la caja. saca uno para enviarlo.
on the table|en la mesa
in the box|en la caja
blank|en blanco
broken|en dos mitades
face down|boca abajo
the table’s full. the other words are in the box.|la mesa está llena. las demás palabras están en la caja.
heart {n} · {words}|corazón {n} · {words}
{words} · {n} of {total}|{words} · {n} de {total}
join halves|juntar
turn over|voltear
move earlier|antes
move later|después
put away|guardar
split words|separar
put back together|volver a unir
change it|editar
take out {words}|sacar {words}
send it back|devolver
that makes more than nine. put one away first.|serían más de nueve. guarda uno primero.
send or save|envía/guarda
silent video|video sin sonido
cancel · {n}%|parar · {n}%
one moment, then try again.|espera un momento y vuelve a intentarlo.
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén presionado
use copy or press and hold|toca «copiar» o mantén presionado
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
SAVED U/A FRY|TE DEJÉ/PAPAS
U PICK|TÚ/ELIGES
A BIRD/SAID HI|PÍO/PÍO
POCKET/HUG|ABRAZO/MINI
HIGH/FIVE|¡ESOS/CINCO!
A TINY/WAVE|UN MINI/SALUDO
GOT UR/SEAT|HAY/SITIO
UR MUG/IS HERE|TU TAZA/AQUÍ
MORE/TEA?|¿MÁS/TÉ?
I SAW/A UFO|VI UN/OVNI
U WERE/RIGHT|TENÍAS/RAZÓN
MOON/AT NOON|LUNA/DE DÍA
BRING/A FORK|TRAE/PLATO
UR/LAUGH|TU/RISA
PSST/HI|PSST/HOLA
UR SONG/IS ON|SUENA/LA TUYA
TEA/AT 4?|¿TÉ/A LAS 4?
NICE/2 C U|QUÉ/GUSTO
ENCORE/PLEASE|¡OTRA!/¡OTRA!
4 U/TO KEEP|PARA/TI
HALF/4 U|MITAD/PARA TI
CAKE/INSIDE|HAY/PASTEL
PAW/PRINT|HUELLA/DE OSO
A BIG/YES|SÍÍÍÍÍ
U MADE/MY DAY|POR TI/SONREÍ
HI IT’S/ME|SOY/YO
A TINY/CLAP|CLAP/CLAP
SOUP/AT MINE|SOPA/EN CASA
I BLAME/THE CAT|FUE EL/GATO
DUET?|¿DÚO?
I’D/SHARE|¿MITAD/MITAD?
A WALK?|¿UN/PASEO?
SIDE/B|LADO/B
U FIRST|VAS/TÚ
TWO/CUPS|DOS/TAZAS
YES TO/CAKE|SÍ AL/PASTEL
U R A/GEM|ERES/UN SOL
KEPT/UR NOTE|GUARDÉ/TU NOTA
SUGAR/MAIL|CORREO/DULCE
P.S./1 FRY|P. D./1 PAPA
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),
 dict=new Map(rows),L=(s,a={})=>(es&&dict.get(s)||s).replace(/\\n/g,'\n').replace(/\{(\w+)\}/g,(_,k)=>a[k]),
 shelf=rows.slice(-40).map(r=>r[+es].split('/')),
 iso=s=>'\u2068'+s+'\u2069',set=(id,t)=>$('#'+id).textContent=t


const clean=s=>s.trim().replace(/\s+/gu,' '),letters=s=>G.letters(s).filter(x=>x!==' '),
 word=(s,n)=>typeof s==='string'&&s.length<=512&&clean(s)===s&&
 /[^\p{M}\p{C}\p{Z}]/u.test(s)&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&
 (n===6?letters(s):G.letters(s)).length<=n&&(n!==6||s.split(' ').every(x=>/[^\p{M}\p{C}\p{Z}]/u.test(x))),
 valid=a=>Array.isArray(a)&&a.length===4&&[0,1].includes(a[3])&&
 a.slice(0,2).every(s=>s===''||word(s,14))&&Array.isArray(a[2])&&a[2].length>0&&a[2].length<=9&&
 a[2].every(h=>Array.isArray(h)&&h.length>=1&&h.length<=3&&Number.isInteger(h[0])&&h[0]>=0&&h[0]<6&&h.slice(1).every(s=>word(s,6)))&&
 a[2].filter(h=>h.length===1).length<=1&&G.write(a).length<=4096,
 print=h=>h.slice(1).join('\n'),say=h=>print(h)||L('blank'),
 sample=['','',[[0,...shelf[0]],[1,...shelf[3]],[3,...shelf[5]],[2],[4,...shelf[4]]],0]
// Keep a typed break. A single line can wrap between words.
function fit(s){
 let a=s.split(/\r?\n/).map(clean).filter(Boolean)
 if(a.length&&a.length<=2&&a.every(t=>word(t,6)))return a
 if(a.length!==1)return
 let options=[]
 for(let i=0;i<a[0].length;i++)if(a[0][i]===' '){
  let r=[a[0].slice(0,i),a[0].slice(i+1)]
  if(r.every(t=>word(t,6)))options.push(r)
 }
 let score=([x,y])=>abs(letters(x).length-letters(y).length-.7)
 return options.sort((x,y)=>score(x)-score(y))[0]
}
function propose(s){
 let a=clean(s),replace=es?{POR:'X',PARA:'PA',QUE:'Q',PORQUE:'XQ',TAMBIÉN:'TB',TELÉFONO:'TEL',BESOS:'BSS',DOS:'2',UNO:'1',MÁS:'+',SIEMPRE:'100PRE'}:
 {YOU:'U',YOUR:'UR',ARE:'R',FOR:'4',TO:'2',TOO:'2',FOREVER:'4 EVR',EVER:'EVR',TONIGHT:'2NITE',TOMORROW:'2MORO',TODAY:'2DAY',THANKS:'THX',BECAUSE:'BC',WEEKEND:'WKND',BIRTHDAY:'BDAY',PLEASE:'PLS',BEFORE:'B4',BE:'B',SEE:'C',WITH:'W',LOVE:'LUV',GREAT:'GR8',LATER:'L8R',AND:'&',ONE:'1'}
 if(es)a=a.replace(/\bTE QUIERO MUCHO\b/g,'TQM').replace(/\bTE QUIERO\b/g,'TQ').replace(/\bDE VERDAD\b/g,'DE VDD')
 let b=a.split(' ').map(t=>Object.hasOwnProperty.call(replace,t)?replace[t]:t).join(' ')
 let r=fit(a)||(b==='U R 4 EVR'?['U R','4 EVR']:fit(b))
 if(r)return r
 if(letters(b).length>12){
  let initials=b.split(' ').map(t=>G.letters(t)[0])
  if(initials.length>1&&initials.length<=12)return fit(initials.join(' '))
  b=b.split(' ').map(t=>G.letters(t).filter((x,i)=>!i||!/^([AEIOUÁÉÍÓÚÜ])$/.test(x)).join('')).join(' ')
  if(letters(b).length>12)return
  if(fit(b))return fit(b)
 }
 let g=G.letters(b),j=0,k=0
 for(;j<g.length&&k<6;j++)if(g[j]!==' ')k++
 let parts=[clean(g.slice(0,j).join('')),clean(g.slice(j).join(''))]
 if(parts.every(t=>word(t,6)))return parts
}
function typed(){
 let s=T.value
 if(s.length>1024)return {}
 let up=s.toUpperCase()
 if(G.letters(up).length===G.letters(s).length)s=up
 let a=fit(s)
 return {a,short:!a&&clean(s)?propose(s):null}
}

let c
const ink='#422239',choc='#6b3340',berry='#bc3245',red='#eb5348',navy='#192f40',deep='#113e47',
 teal='#207271',light='#63bcac',milk='#fff2cf',honey='#f7b554',pink='#f78187',
 colors=[['#ffacb7','#c85473'],['#ffe684','#d99140'],['#abe6d0','#4d9d91'],
 ['#d7c3fc','#8864b1'],['#ffc397','#d47851'],['#fff4d7','#c99a73']]
function at(x=0,y=0,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
function back(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 r=min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()}
function path(f,d,w){
 let q=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function l(f,x,y,u,v,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(x,y,u,v,...fs){
 let g=c.createLinearGradient(x,y,u,v)
 fs.forEach((f,j)=>g.addColorStop(j/(fs.length-1),f));return g
}
function paper(w,h=w){let a=el('canvas');a.width=w;a.height=h;return a}
const dust=paper(192)
{
 let g=dust.getContext('2d'),a=g.createImageData(192,192),r=random(92)
 for(let i=0;i<a.data.length;i+=4){a.data.fill(r()<.52?255:9,i,i+3);a.data[i+3]=r()*24}
 g.putImageData(a,0,0)
}
function paint(g,w,h,fn){
 c=g;let W=g.canvas.width,H=g.canvas.height,s=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';rect(deep,0,0,W,H)
 at((W-w*s)/2,(H-h*s)/2,s);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn()
 at(0,0,.5);rect(c.createPattern(dust,'repeat'),0,0,w*2,h*2);back();back();back()
}
function label(s,x,y,n,w,f=milk,italic=false){
 c.font=italic?'italic '+n+'px Georgia,serif':'700 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
const outline='0 -35C-28 -65 -67 -43 -57 -9C-51 12 -14 43 -4 48Q0 51 5 48C17 41 54 11 58 -12C65 -45 27 -65 0 -35Z'
function tiny(x,y,s,f){at(x,y,s);path(f,outline);back()}
// A gradient leaves one weak impression without cutting an Arabic word into letters.
function stamp(s,y,w,h,weak){
 c.textAlign='center';c.direction=G.way(s);c.font='700 28px Jost,system-ui,sans-serif'
 let m=c.measureText(s),a=m.actualBoundingBoxAscent||21,b=m.actualBoundingBoxDescent||2,
  span=max(m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight||0,1),
  sy=min(1.09,h/(a+b)),sx=min(sy,w/span)
 at(0,y,sx,0,sy)
 let g=c.createLinearGradient(-span/2,0,span/2,0)
 g.addColorStop(0,ink);g.addColorStop(weak-.1,ink);g.addColorStop(weak,'#874254')
 g.addColorStop(weak+.1,ink);g.addColorStop(1,ink)
 let base=(a-b)/2
 c.fillStyle='#fffdeba6';c.fillText(s,0,base+1.4);c.fillStyle=g;c.fillText(s,0,base)
 back()
}
function heart(h,j,down=false){
 let [top,side]=colors[h[0]],r=random((h[0]+j*61+34)*9871)
 at(1,7);path(side,outline);back()
 at(0,3);path(side,outline);back()
 path(grad(-22,-44,33,40,'#fff9dc',top,side),outline)
 at(0,-1,.946);path(top,outline)
 path('#fff9dcab','-52 -18Q-49 -52 -17 -41M8 -36Q30 -52 46 -33',2.3)
 path('#88365733','-48 -1Q-32 22 -7 40',1.6)
 back()
 for(let i=0;i<66;i++){
  let x=r()*90-45,y=r()*70-34
  if(y<38-abs(x)*.84)o(i%3?'#fffaff60':'#64103822',x,y,.38+r()*.83)
 }
 if(!down&&h.length>1){
  at(r()*3-1.5,-1,1,r()*.066-.033)
  if(h.length===2)stamp(h[1],-6,92,24,.18+.64*r())
  else{stamp(h[1],-17,96,18,.18+.64*r());stamp(h[2],6,76,17,.18+.64*r())}
  back()
 }else if(down){
  tiny(1,0,.225,'#fff7daaa');tiny(0,-2,.225,side);tiny(0,0,.184,top)
 }
}
function half(h,j,d){
 at()
 let edge='0 -35L-4 -24L7 -9L-5 2L5 16L-2 31L0 49'
 c.clip(new Path2D('M0 -60L'+edge+'V62H'+d*80+'V-60Z'))
 heart(h,j,true);path(colors[h[0]][1],edge,5);path('#fff2dc',edge,1.7);back()
}
function sugar(u,x,y,n=44){
 if(u<=0||u>=1)return
 let r=random(179)
 at(x,y);c.globalAlpha=1-u*u
 for(let j=0;j<n;j++){
  let d=j%2?1:-1,a=r()
  o('#fffbe3dd',d*(26+u*(r()*70+25)),-(12+83*a)*u+56*u*u,1+2*r())
 }
 back()
}

// The order comes in on the left. The thick glasses are on the right.
function paw(x,y,z,r=0){
 at(x,y,z,r);o(ink,0,-5,22,18)
 for(let i=-1;i<=1;i++){
  o(choc,10*i,2-abs(i)*3,7,11)
  o('#ef9a89',10*i,4-abs(i)*3,6,9)
  o(milk,10*i,12-abs(i)*3,2.8,6,-i*.17)
 }
 back()
}
function mole(x,y,z,right=false,pull=0){
 at(x,y,right?-z:z,0,z)
 let cloth=right?teal:berry
 o(ink,-4,52,60,60);o(cloth,-7,73,53,40)
 for(let i=-2;i<=2;i++)l('#ffffff40',12*i,47,12*i-9,92,3)
 path(milk,'-44 31L-14 63L-5 44L13 61L33 26Z')
 tiny(-6,55,.14,honey)
 at(0,0,1,right?pull*.13:-.06)
 o(ink,-6,-1,53,48)
 path(ink,'-31 -41Q13 -62 36 -16L69 5Q78 17 54 24Q26 43 -12 44Z')
 for(let i=0;i<7;i++)path(ink,(-58+i*1.5)+' '+(-4-i*4)+'l-6 -7l12 2Z')
 o('#874655',-40,8,11,12);o(ink,-39,10,6,7)
 path('#824453','-23 15Q-8 -11 19 -3L68 6Q74 25 16 39Q-14 45 -23 15')
 path('#ac5d62','0 6Q19 -11 65 5Q44 26 12 26Z')
 o(pink,-13,14,10,5,.32)
 o('#ff9689',67,5,10,8,-.25);o('#ffe0b8',70,2,3,1.7)
 for(let i=-1;i<=1;i++)l(milk,33+i,14+i*4,76,24+i*12,1)
 path(ink,'17 28q7 5 14 -3',2)
 if(right){
  l(honey,-33,-6,-5,-8,3)
  for(let u of [44,8]){
   o(honey,u,-7,u===44?13:21,20);o(deep,u,-7,u===44?10:18,17)
   o('#b3e4cf',u,-7,u===44?8:16,16);o(ink,u+4,-5,3,4)
   l(milk,u-5,-10,u,-18,3)
  }
  l(honey,28,-8,32,-8,3)
 }else{o(milk,11,-9,6,7);o(ink,13,-8,4,5);o(milk,14,-10,1.4)}
 at(-12,-43,1,-.19)
 o(cloth,0,-6,42,20);rect(cloth,-38,-8,76,16,3)
 rect(milk,-38,-2,74,7);o(ink,15,6,37,5);o(honey,0,-25,6,4)
 tiny(2,-11,.125,milk);back();back()
 if(!right){
  at(-14,64,1,.15);rect(milk,-23,-27,46,61,2)
  for(let i=0;i<5;i++)rect('#b4766b',-16,-17+i*8,29-i%2*8,2)
  tiny(11,23,.108,red);back()
  paw(-39,57,.85,.46)
 }
 back()
}
function pipe(d){
 for(let [f,w] of [['#51293a',17],['#bb602d',14],[honey,10],[milk,2]])path(f,d,w)
}
function wall(w,h){
 rect(grad(0,0,0,h,deep,teal,light),0,0,w,h)
 for(let y=0;y<h;y+=29)for(let x=-(y%2)*32;x<w;x+=64)rect('#001b281e',x,y,62,27,3)
 for(let i=0;i<w;i+=28){l('#ffefad22',i,0,i,10,2);o(honey,i,9,2)}
}
function wood(y,w=400,h=500){
 rect(grad(0,y,0,y+h,'#cf7650','#924045','#662d40'),0,y,w,h)
 let r=random(192)
 for(let j=0;j<230;j++)rect(j%2?'#59162821':'#ffbf732b',r()*w,y+r()*h,r()*83+4,.6+r())
 for(let j=0;j<h;j+=84){
  rect('#4619345e',0,y+j,w,2);rect('#ffd38661',0,y+j+2,w,1)
  for(let i=0;i<2;i++){let x=r()*w;o('#6a2a3859',x,y+j+41,18,3);o('#ffcb9438',x,y+j+41,10,1)}
 }
}
function press(h,j,u=1){
 wall(400,220)
 let pull=E(u/.24)-E((u-.31)/.25)
 pipe('149 148V50Q149 28 127 28H114Q95 28 95 48V78L124 102V125')
 path(honey,'114 118H134L144 140H104Z');o(choc,124,140,19,6)
 rect(navy,146,31,108,193,17);rect(berry,152,31,96,181,14);rect(choc,161,61,78,161,8)
 for(let x of [149,242])rect(grad(x,0,x+11,0,'#aa6448',milk,honey,choc),x,62,11,151)
 mole(56,140,1);mole(343,141,1,true,pull)
 let x=284+29*pull,y=86+94*pull
 l(ink,254,196,x,y,13);l(honey,254,196,x,y,6)
 o(berry,x,y,15);o(red,x-2,y-3,12);o(milk,x-6,y-7,3)
 paw(x+3,y+8,.82,.34);paw(109,199,.87,-.24)
 wood(210,400,130)
 o('#47193880',204,256,124,26)
 rect(ink,99,197,202,60,16);rect(teal,100,195,200,49,12)
 rect(light,100,199,200,10,4)
 for(let x of [114,286])o(honey,x,227,5)
 at(200,216,1.39,-.066);heart(u<.24?[h[0]]:h,j);back()
 at(200,90+93*pull)
 rect(grad(-22,0,22,0,'#938484',milk,'#937681'),-22,-135,44,135)
 rect(ink,-80,-5,160,32,7);rect(berry,-77,-7,154,26,6);rect(red,-74,-6,148,10,4)
 rect(honey,-74,16,148,5);rect(choc,-61,25,122,7)
 back()
 rect(ink,132,24,136,58,15);rect(berry,134,21,132,56,14)
 rect(red,137,22,126,45,11);rect(honey,139,56,122,5)
 for(let i of [-1,1]){o(ink,200+i*52,39,5);o(honey,200+i*52,38,4)}
 o(berry,200,45,33);o(honey,200,43,30);o(ink,200,43,26);tiny(200,43,.31,milk)
 sugar((u-.24)*1.6,200,218,82)
}
function row(a,y,x=200,span=374,limit=1.12,angle=0){
 let s=min(limit,span/(a.length*125))
 a.forEach((h,i)=>{
  at(x+(i-(a.length-1)/2)*125*s,y,s,angle*sin(i*5+1));heart(h,i);back()
 })
}
function shop(){
 wood(0);press(sample[2][0],0,.86)
 row(sample[2].slice(1,4),355,200,354,.94,.21)
 paw(14,336,1.42,-1.22)
}
function poster(){
 wall(800,330);wood(310,800,120)
 pipe('362 81Q361 30 263 30Q210 30 210 97V201')
 mole(100,221,1.63);mole(696,219,1.68,true,.24)
 path(honey,'197 188H224L249 227H172Z');o(choc,210,222,38,12)
 l(ink,610,308,575,98,22);l(honey,610,308,575,98,11);o(red,575,98,25);o(milk,569,89,6)
 paw(583,122,1.29,.54)
 wood(334,800,100);paw(143,316,1.6,.23);paw(657,322,1.7,-.12)
 o('#35122b77',405,376,185,25)
 at(400,207,3.12,-.095);heart(sample[2][0],0);back()
 for(let i of [-1,1]){at(400,305,2.1*i,0,2);sugar(.74,0,0,55);back()}
}
function carton(x,y,s,r,open=false){
 at(x,y,s,r)
 if(open){path(milk,'-113 -144L-123 -207H123L113 -144Z');rect(choc,-111,-167,222,32)}
 rect('#48193670',-99,-132,237,298,7)
 path('#b86759','114 -148L132 -133V158L114 146Z')
 rect(milk,-115,-148,230,294,5)
 for(let y of [-147,113]){
  rect(berry,-114,y,228,32)
  for(let i=-112;i<90;i+=26)path(milk,(i+12)+' '+y+'h11l-12 32h-11Z')
 }
 rect(berry,-109,-110,218,218,18);rect(milk,-105,-106,210,210,15)
 label(L('candy hearts'),0,-69,31,188,berry,true)
 at(0,21,1.48,-.088)
 at(0,0,1.06);path(honey,outline);back();path(ink,outline)
 c.clip(new Path2D('M'+outline))
 for(let i=0;i<6;i++){
  at(i%3*44-48,34*floor(i/3)-25,.53,i*1.3);heart([i],i);back()
 }
 path('#ffffff51','-54 -50H-27L20 51H-4Z');back()
 for(let x of [-85,85])tiny(x,81,.12,berry)
 back()
}

let mode,data,trial=false,pieces=[],stored=[],pick,drag,job,file,ac,muted=false,asked=false,
 away=false,raf,last=now(),t=0,rattle=1,hit=1,pending='',batch=[],index=-1,writing=null,preview,declined=false
function wave(k){
 let a=new Float32Array(24000),r=random(k+120)
 for(let j=0;j<[2,10,2,1][k];j++){
  let f=[134,1070,690,360][k]*(.7+.7*r()),start=round(j*(k===1?.042:.074)*48000)
  for(let i=0;i<4700;i++){
   let u=i/48000
   a[start+i]+=(sin(tau*f*u)+.44*sin(tau*2.32*f*u)+1.15*(r()-.5))*exp(-u*(k?81:44))*(k?.105:.21)*min(1,u*4000)
  }
 }
 return a
}
const sounds=[0,1,2,3].map(wave)
function soundLabel(retry=false){
 set('sound',L(muted?'sound off':retry?'retry sound':'sound on'))
 $('#sound').setAttribute('aria-pressed',String(!muted&&!retry))
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function listen(){
 if(muted||away||job)return
 try{
  if(ac?.state==='running')return
  hush();if(asked)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  function check(){if(ac===a){let fail=a.state!=='running';if(fail)hush();soundLabel(fail)}}
  a.resume().then(check,check);setTimeout(check,920)
  a.onstatechange=()=>{if(['interrupted','closed'].includes(a.state))check()}
 }catch{hush();soundLabel(true)}
}
function play(k){
 if(!ac||away||muted)return
 try{
  let b=ac.createBufferSource();b.buffer=ac.createBuffer(1,sounds[k].length,48000)
  b.buffer.getChannelData(0).set(sounds[k]);b.connect(ac.destination);b.start()
 }catch{hush();soundLabel(true)}
}
$('#sound').onclick=()=>{
 muted=$('#sound').getAttribute('aria-pressed')==='true'
 asked=!muted;hush();soundLabel()
 if(asked){listen();play(2)}
}
function slot(i){
 let n=pieces.length,k=n<5?2:3,r=floor(i/k),col=min(k,n-r*k)
 return [200+(k===2?184:128)*(i%k-(col-1)/2),241+(r-(ceil(n/k)-1)/2)*(k===2?173:121)]
}
function piece(h){
 return {h,writable:h.length===1,broken:false,down:false,flip:1}
}
function pour(){
 listen();play(1);stored=[];pick=null
 let r=random(726),crack=data[2].findIndex((h,i)=>h.length>1&&i>=floor(data[2].length/2))
 if(crack<0)crack=data[2].findIndex(h=>h.length>1)
 if(data[2].length===1)crack=-1
 pieces=data[2].map((h,i)=>Object.assign(piece(h),{
  broken:i===crack,down:data[2].length>1&&i!==crack&&(data[2].length<5?i===(crack?0:1):i%3===1&&i<data[2].length-1),
  x:200,y:66,vx:(i%2?1:-1)*(175+110*r()),vy:111+r()*64,spin:6*r()-3,angle:r()*4,born:.51+.34*i
 }))
 stage(calm.matches?'play':'pour')
}
function settle(){
 drag=null
 pieces.forEach((p,i)=>{[p.x,p.y]=slot(i);p.angle=.072*sin(i*22.7+2);p.flip=1})
}
function physics(dt){
 let a=pieces.filter(p=>t>=p.born)
 a.forEach((p,i)=>{
  if(t-dt<p.born)play(3)
  let [x,y]=slot(i),z=E((t-pieces[pieces.length-1].born-.22)/.76)
  p.vx+=dt*((x-p.x)*z*109-p.vx*(.35+z*16))
  p.vy+=dt*((y-p.y)*z*109-p.vy*z*16+920*(1-z))
  p.x+=p.vx*dt;p.y+=p.vy*dt
  p.angle+=dt*(p.spin*(1-z)+(.072*sin(i*22.7+2)-p.angle)*10*z)
  for(let j=0;j<i;j++){
   let q=a[j],dx=p.x-q.x,dy=p.y-q.y,d=hypot(dx,dy)||.001
   if(d>97)continue
   dx/=d;dy/=d
   let s=(97-d)*.5*(1-z),v=min(0,(p.vx-q.vx)*dx+(p.vy-q.vy)*dy)*.81*(1-z)
   p.x+=dx*s;p.y+=dy*s;q.x-=dx*s;q.y-=dy*s
   p.vx-=v*dx;p.vy-=v*dy;q.vx+=v*dx;q.vy+=v*dy
   p.spin+=v*dx*.009;q.spin-=v*dx*.009
   if(v< -140)play(2)
  }
  if(p.x<55||p.x>345){p.vx*=-.63;p.spin*=-.65;p.x=K(p.x,55,345)}
  if(p.y>386||p.y<56){
   if(p.vy>180)play(3)
   p.vy*=-.53;p.vx*=.85;p.spin*=-.7;p.y=K(p.y,56,386)
  }
 })
}
function drawPiece(p,i){
 let moving=drag?.p===p&&drag.moved,x=p.x,y=p.y,s=pieces.length===1?2.25:pieces.length<5?1.29:.88
 if(mode==='pour')s=.86+(s-.86)*E((t-pieces[pieces.length-1].born-.99)/.51)
 if(moving&&!p.broken){x=drag.x;y=drag.y}
 at(x,y,s,p.angle)
 if(p===pick&&!p.broken){
  at(0,4,1.15);path(milk,outline,3);back()
 }
 let side=p.flip<.5,scale=abs(cos(PI*p.flip))
 if(p.broken){
  for(let d of [-1,1]){
   let travel=moving&&d===drag.d?K((drag.x-drag.start)*-d,-20,26):0
   at(d*(13-travel),0,.88);half(p.h,i,d);back()
  }
 }else{
  at(0,0,1,0,max(.035,scale));heart(p.h,i,p.down||side);back()
 }
 back()
}
function table(){
 if(mode==='shop')return shop()
 wood(0)
 if(mode==='box'){
  let a=calm.matches?0:sin(rattle*33)*(1-rattle)
  carton(195+17*a,215,1.14,-.116+a*.11);return
 }
 let z=mode==='play'?1:E(t/.68)
 carton(195+5*z,215-194*z,1.14-.91*z,-.116+PI*z,mode==='pour')
 pieces.forEach((p,i)=>{if((mode!=='pour'||p.born<=t)&&p!==drag?.p)drawPiece(p,i)})
 if(drag)drawPiece(drag.p,pieces.indexOf(drag.p))
}
function draw(){
 if(job||away)return
 if(D.open&&preview)paint(W.getContext('2d'),400,300,()=>press(T.disabled?batch[8]:preview,position(),hit))
 else paint(C.getContext('2d'),400,440,table)
}
function tick(){
 raf=0;if(away||job)return
 let n=now(),dt=min(.07,n-last);last=n
 if(D.open)hit=calm.matches?1:min(1,hit+dt*2.5)
 else if(mode==='pour'){
  for(let left=dt;left>0;left-=1/120){let d=min(left,1/120);t+=d;physics(d)}
  if(calm.matches||t>pieces[pieces.length-1].born+1.56){stage('play');return}
 }else{
  rattle=calm.matches?1:min(1,rattle+dt*1.9)
  for(let p of pieces)p.flip=calm.matches?1:min(1,p.flip+dt*3.6)
 }
 draw()
 if(D.open?hit<1:mode==='pour'||rattle<1||pieces.some(p=>p.flip<1))raf=requestAnimationFrame(tick)
}
function animate(){if(!raf&&!away&&!job){last=now();raf=requestAnimationFrame(tick)}}
function btn(parent,text,fn,gold=false){
 let b=el('button');b.type='button';b.textContent=text;b.onclick=fn;if(gold)b.className='gold'
 parent.append(b);return b
}
function clear(){
 file=null;info.replaceChildren();box.hidden=true;box.value='';set('film',L('as a video'));set('error','')
}
function shake(){
 if(mode!=='box')return
 listen();play(1);rattle=0;animate()
 set('say',L(data[2].length>1?'there’s one more in the corner.':'one at a time.'))
}
function stage(m,focus=true){
 mode=m;t=0;drag=null;rattle=1;clear();C.dataset.mode=m
 let shop=m==='shop',play=m==='play',nav=$('nav'),names=[]
 if(m!=='pour'&&!play){pieces=[];stored=[];pick=null}
 if(play)settle()
 nav.replaceChildren();$('#answer').hidden=!play;post.hidden=true
 $('#make').hidden=m==='pour'||shop;set('make',L(trial&&data!==sample?'edit box':'make your box'))
 $('h1').textContent=L(data[3]?'a box came back':'candy hearts')
 if(data[0])names.push(L('para {to}',{to:iso(data[0])}))
 if(data[1])names.push(L('de {from}',{from:iso(data[1])}))
 set('by',names.join(' · '))
 let alt
 if(shop){
  alt=L('one mole reads the order down a tube. the other works the press.')+' '+sample[2].slice(0,4).map(h=>iso(say(h))).join(' · ')
  set('say',L('two lines. six letters each. both moles are listening.'))
  btn(nav,L('make your box'),make,true);btn(nav,L('try this one'),()=>{trial=true;stage('box')})
 }else if(m==='box'){
  alt=L('a striped paper box with a heart-shaped window.')
  set('say',L('a little rattle?'));btn(nav,L('shake it'),shake);btn(nav,L('tip it out'),pour,true)
 }else if(m==='pour'){
  alt=L('the hearts tumble out onto the table.');set('say',L('one at a time.'))
  btn(nav,L('skip ahead'),()=>stage('play'));animate()
 }else{
  pick=pieces.find(p=>p.broken)||pieces[0];refresh()
 }
 if(alt)C.setAttribute('aria-label',alt)
 if(focus){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
 draw()
}

const desc=p=>p.broken?L('broken'):p.down?L('face down'):say(p.h),
 ready=()=>pieces.length&&!pieces.some(p=>p.broken||p.down),
 words=()=>pieces.map((p,i)=>L('corazón {n} · {words}',{n:i+1,words:iso(desc(p))})).join('\n\n'),
 position=()=>writing?pieces.indexOf(writing):index<0?batch.length:index,
 shade=(b,h)=>{b.style.backgroundColor=colors[h[0]][0];b.dir='auto'}
function refresh(focus='',changed=true){
 if(changed)clear()
 let a=$('#actions'),w=$('#words'),b=$('#stored'),p=pick,i=pieces.indexOf(p)
 for(let e of [a,w,b])e.replaceChildren()
 function act(label,fn,no=false){
  let button=btn(a,L(label),()=>{listen();fn()})
  button.disabled=no;button.dataset.key=label
 }
 if(p){
  if(p.broken||p.down)act(p.broken?'join halves':'turn over',()=>reveal(p))
  else if(p.writable){
   act(p.h.length===1?'write on it':'change it',()=>make(p))
   if(p.h.length>1)act('erase it',()=>{p.h=[p.h[0]];refresh('words')})
  }
  if(!p.down&&!p.broken&&!p.writable){
   if(p.parent)act('put back together',()=>rejoin(p))
   else if(print(p.h).split(/\s+/).length>1)act('split words',()=>split(p))
  }
  act('move earlier',()=>move(p,i-1,'move earlier'),!i)
  act('move later',()=>move(p,i+1,'move later'),i===pieces.length-1)
  act('put away',()=>awayWith(p))
 }
 let description=[]
 pieces.forEach((q,j)=>{
  let text=desc(q),name=L('corazón {n} · {words}',{n:j+1,words:iso(text)})
  description.push(name)
  let button=btn(w,text,()=>{listen();select(q)})
  shade(button,q.h);button.setAttribute('aria-label',name);button.setAttribute('aria-pressed',String(q===p))
 })
 if(stored.length){
  let title=el('p');title.textContent=L('in the box');b.append(title)
  for(let q of stored)btn(b,L('sacar {words}',{words:iso(desc(q))}),()=>{
   if(pieces.length>=9)return set('change',L('that makes more than nine. put one away first.'))
   stored.splice(stored.indexOf(q),1);pieces.push(q);pick=q;settle();refresh('words')
  })
 }
 C.setAttribute('aria-label',L('on the table')+'. '+description.join('. '))
 let line=!p?'everything’s in the box. take one out to send it.':pieces.some(x=>x.broken)?'push the two halves together.':
  pieces.some(x=>x.down)?'turn the others over.':pieces.some(x=>x.h.length===1)?'one’s blank. it’s yours to write.':'your turn. send back just the ones on the table.'
 if(ready()&&trial&&!pieces.some(q=>q.h.length===1))line='send just the hearts on the table.'
 set('say',L(line)+(p?'\n'+L(ready()&&!p.writable&&!p.parent&&/\s/.test(print(p.h))?'tap a heart to split its words or put it away.':'tap a heart or its words. drag the hearts on the table to put them in order.'):''))
 set('change',p?L('{words} · {n} de {total}',{words:iso(desc(p)),n:i+1,total:pieces.length}):'')
 $('#read').hidden=!p
 if(!D.open){
  post.hidden=!ready();set('send',L(trial?'send it':'send it back'))
 }
 draw()
 if(focus){
  let target=a.querySelector('[data-key="'+focus+'"]:not(:disabled)')||w.children[i]||b.querySelector('button')
  if(target){
   target.focus({preventScroll:true})
   if(focus!=='words')target.scrollIntoView({block:'nearest'})
  }
 }
}
function reveal(p){
 pick=p;p.broken=p.down=false;p.flip=calm.matches?1:0;play(2)
 refresh('words');animate()
}
function select(p){
 if(p.down||p.broken)return reveal(p)
 pick=p;refresh('words',false)
}
function move(p,i,focus){
 if(i===pieces.indexOf(p)){pick=p;refresh('words',false);return}
 pieces.splice(pieces.indexOf(p),1);pieces.splice(i,0,p);pick=p
 settle();play(3);refresh(focus)
}
function awayWith(p){
 let i=pieces.indexOf(p);pieces.splice(i,1);stored.push(p)
 pick=pieces[min(i,pieces.length-1)];settle();play(3);refresh('words')
}
function split(p){
 let tokens=print(p.h).split(/\s+/)
 let parts=tokens.map(s=>Object.assign(piece([p.h[0],s]),{parent:p}))
 let rest=parts.splice(10-pieces.length)
 stored.push(...rest)
 pieces.splice(pieces.indexOf(p),1,...parts);pick=parts[0];settle();play(2);refresh('words')
 if(rest.length)set('change',L('the table’s full. the other words are in the box.'))
}
function rejoin(p){
 let i=pieces.slice(0,pieces.indexOf(p)).filter(q=>q.parent!==p.parent).length
 pieces=pieces.filter(q=>q.parent!==p.parent);stored=stored.filter(q=>q.parent!==p.parent)
 pick=p.parent;pieces.splice(i,0,pick);settle();refresh('words')
}
$('#read').onclick=()=>{
 G.bigger(words());$('#bigger').setAttribute('aria-label',L('in large letters'));$('#bigger button').textContent=L('close')
}
function point(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*440/r.height]
}
function nearest(x,y){return pieces.reduce((a,p)=>hypot(p.x-x,p.y-y)<hypot(a.x-x,a.y-y)?p:a)}
C.onpointerdown=e=>{
 if(job||away||G.reading()||drag||!e.isPrimary||e.button!==0||mode==='shop'||mode==='pour'||mode==='play'&&!pieces.length)return
 let [x,y]=point(e),p=mode==='play'&&nearest(x,y)
 if(mode==='play'&&(!p||hypot(x-p.x,y-p.y)>(pieces.length===1?161:pieces.length<5?90:68)))return
 drag={id:e.pointerId,p,start:x,top:y,x,y,d:x<p?.x?-1:1}
 try{C.setPointerCapture(e.pointerId)}catch{drag=null}
}
C.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 let [x,y]=point(e)
 if(hypot(drag.start-x,drag.top-y)*C.getBoundingClientRect().width/400>9)drag.moved=true
 drag.x=K(x,44,356);drag.y=K(y,0,395)
 if(drag.p)draw()
}
C.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 let {p,d,start,top,moved}=drag,[x,y]=point(e);drag=null
 if(x<0||x>400||y<0||y>440||away||G.reading()){draw();return}
 moved=moved||hypot(x-start,y-top)*C.getBoundingClientRect().width/400>9
 if(mode==='box')return moved&&hypot(x-start,y-top)>46?pour():shake()
 if(mode==='shop')return
 listen()
 if(!moved)return select(p)
 if(p.broken){if((start-x)*d>=18)return reveal(p);pick=p;refresh();return}
 if(y<59&&abs(x-200)<45)return awayWith(p)
 move(p,pieces.indexOf(nearest(x,y)))
}
C.onclick=()=>{if(mode==='shop')make()}
C.onlostpointercapture=C.onpointercancel=e=>{if(drag?.id===e.pointerId){drag=null;draw()}}
G.fit(D)
function load(){
 job?.abort();hush();drag=null
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 data=sample;trial=false;set('bad','')
 if(location.hash||location.pathname.includes('/you'))try{
  let a=G.read();if(!valid(a))throw 0
  data=a
 }catch{set('bad',L("part of this link is missing. here's one anyway."))}
 stage(data===sample?'shop':'box',false)
}
addEventListener('hashchange',load)
G.nap(()=>{away=true;drag=null;cancelAnimationFrame(raf);raf=0;hush();job?.abort()},()=>{
 away=false;draw();animate()
})
calm.onchange=animate

// The label on a parcel can be empty. Only an explicit tap packs an empty heart.
function color(){return writing?.h[0]??batch[index]?.[0]??batch.length%6}
function setType(s){
 T.value=s;declined=false;$('#shelf').open=false;update()
}
function update(stroke=false){
 if(job)return
 clear()
 let {a,short}=typed(),bad=!!clean(T.value)&&!a,offer=bad&&short&&!declined
 preview=[color(),...(a||[])]
 $('#fix').hidden=!offer
 set('advice',offer?L('the mole has a shorter version.')+'\n'+iso(short.join('\n')):
  bad?L('six letters on each line. spaces are free.'):T.disabled?L('there’s room for nine. tap one to change it.'):!a&&!writing&&index<0&&!batch.some(h=>h.length===1)?L('one can go in blank. the other person gets to write on it.'):'')
 if(stroke&&!calm.matches){hit=0;animate()}else hit=1
 if(stroke&&a){listen();play(3)}
 draw()
}
T.oninput=e=>{if(!e.isComposing){declined=false;update(true)}}
T.oncompositionend=()=>{declined=false;update(true)}
T.onclick=()=>listen()
$('#yes').onclick=()=>{let b=typed().short;if(b){setType(b.join('\n'));update(true)}}
$('#no').onclick=()=>{declined=true;update();T.focus()}
function edit(i=-1){
 if(!writing)index=i
 T.disabled=$('#shelf').hidden=!writing&&batch.length===9&&index<0
 setType(writing?print(writing.h):index<0?'':print(batch[i]))
 let list=$('#batch'),tools=$('#tools')
 list.replaceChildren();tools.replaceChildren()
 if(writing){
  btn(tools,L('save changes'),()=>{
   let h=entry();if(!h)return
   let before=writing.h;writing.h=h
   if(!valid([data[1],data[0],pieces.map(q=>q.h),1])){
    writing.h=before;warn(T,L('a little shorter for the link, please.'));return
   }
   D.close()
  },true);return
 }
 set('count',L('{n} de 9 · toca un corazón para editar',{n:batch.length}))
 batch.forEach((h,j)=>{
  let b=btn(list,say(h),()=>{
   if(T.value!==(index<0?'':print(batch[index])))return warn(T,L('save or clear what you’re writing first.'))
   edit(j);T.focus();T.select()
  })
  shade(b,h);b.setAttribute('aria-pressed',String(j===i))
 })
 if(index>=0||batch.length<9){
  btn(tools,L(index<0?'put in box':'save changes'),()=>{
   let h=entry();if(!h)return
   listen();play(0);batch[index<0?batch.length:index]=h;edit();T.focus()
  },true)
 }
 if(index>=0){
  btn(tools,L('remove'),()=>{batch.splice(index,1);edit()})
  btn(tools,L('cancel'),()=>edit())
 }else if(!batch.some(h=>h.length===1)&&batch.length<9){
  btn(tools,L('add a blank'),()=>{
   let pending=clean(T.value)?entry():null
   if(clean(T.value)&&!pending)return
   if(pending&&batch.length>7)return warn(T,L('there’s room for nine. tap one to change it.'))
   if(pending)batch.push(pending)
   batch.push([batch.length%6]);edit();listen();play(2)
  })
 }
}
function warn(e,s){
 e.focus();let id=e===T?'advice':'error'
 set(id,s)
 requestAnimationFrame(()=>$('#'+id).scrollIntoView({block:'nearest'}))
}
function entry(){
 let {a}=typed()
 if(!a){
  if(!clean(T.value)&&!writing&&batch[index]?.length===1)return batch[index]
  if(clean(T.value)){T.focus();$('#advice').scrollIntoView({block:'nearest'})}
  else warn(T,L('add a heart first.'))
  return
 }
 return [color(),...a]
}
function draft(){
 if(!D.open){
  if(!ready())return null
  let hearts=pieces.map(p=>p.h)
  return trial?[data[0],data[1],hearts,0]:[data[1],data[0],hearts,1]
 }
 let hs=batch.slice()
 if(index>=0||clean(T.value)){
  let h=entry();if(!h)return
  if(index<0&&batch.length>=9)return warn(T,L('there’s room for nine. tap one to change it.'))
  hs[index<0?hs.length:index]=h
 }
 if(!hs.length)return warn(T,L('add a heart first.'))
 let a=[]
 for(let e of [$('#to'),$('#from')]){
  let s=clean(e.value)
  if(s&&!word(s,14))return warn(e,L('a name up to 14 letters, please.'))
  a.push(s)
 }
 a.push(hs,0);return a
}
function checked(){
 let v=draft()
 if(v&&!valid(v)){info.textContent=L('a little shorter for the link, please.');return}
 return v
}
function make(p){
 if(job||D.open)return
 writing=pieces.includes(p)?p:null
 $('#packed').hidden=!!writing
 if(!writing){$('#packed').append(post);post.hidden=false;set('send',L('send it'))}
 set('title',L(writing?'write on it':'candy hearts'))
 edit(writing?-1:index)
 if(!writing)setType(pending)
 D.showModal();D.scrollTop=0;draw();listen()
}
$('#words').setAttribute('role','group')
$('#words').setAttribute('aria-label',L('on the table'))
$('#make').onclick=()=>make()
$('#close').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 let wrote=!!writing
 if(!writing)pending=T.value
 $('section').append(post);post.hidden=true;clear();writing=null
 if(mode==='play')refresh(wrote?'return':'');else draw()
 animate()
}
$('#try').onclick=()=>{
 let v=checked();if(!v)return
 D.close();data=v;trial=true;stage('box')
}
$('#to').oninput=$('#from').oninput=clear
$('#send').onclick=()=>{
 let v=checked();if(v)G.send(location.origin+'/es/hearts/you/#'+G.write(v),{info,box})
}
if(es){
 for(let e of document.querySelectorAll('a,button,h1,h2,span,summary,small'))e.textContent=L(e.textContent)
 box.setAttribute('aria-label',L('copy link'))
 new MutationObserver(()=>{
  for(let e of [info,...info.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
shelf.forEach((lines,j)=>{
 let b=btn($('#ideas'),lines.join('\n'),()=>{listen();setType(lines.join('\n'));update(true);T.focus()})
 shade(b,[j%6])
})


// The paw straightens one row. Long rows spread out for a last, closer read.
const seconds=16,beat=n=>min(3.25,9.9/n)
function film(g,t,v){
 let a=v[2],n=a.length,d=beat(n),u=t/d,i=min(floor(u),n-1),finish=t-n*d
 paint(g,400,500,()=>{
  wood(0,400,540)
  if(finish<1){
   at(0,-340*E(finish),1,0,1.12)
   press(a[i],i,min(1,u-i));back()
  }
  if(finish<0){
   let count=floor(u)+(u-i>.45)
   if(count)row(a.slice(0,count),412,200,370,.92,.17)
   return
  }
  let z=E((finish-.78)/1.36),step=min(148,372/n),
   y=412-(n===1?116:139)*z,rise=E((finish-3.33)/.92),m=n>4?rise:0
  let r=random(907)
  for(let j=0;j<110;j++)o('#fff2cfa6',400*r(),262+r()*176,.6+1.1*r())
  at(200,69-160*(1-E((finish-1.3)/.88)),1,-.033)
  rect('#622b38a8',-145,-31,299,84,5);rect(milk,-150,-38,300,84,4)
  for(let x of [-135,135])tiny(x,-2,.126,berry)
  let names=[]
  if(v[0])names.push(L('para {to}',{to:iso(v[0])}))
  if(v[1])names.push(L('de {from}',{from:iso(v[1])}))
  label(L('candy hearts'),0,names.length?1:15,35,229,berry,true)
  if(names.length)label(names.join(' · '),0,27,18,269,ink)
  back()
  for(let j=0;j<n;j++){
   let k=floor(j/3),col=min(3,n-k*3),x=200+(j-(n-1)/2)*step,
    X=200+(j%3-(col-1)/2)*124,Y=298+(k-(ceil(n/3)-1)/2)*114
   at(x+(X-x)*m,y+(Y-y)*m+sin(j*7)*13*(1-z),((1-m)*step+m*121)/124,sin(j*5+1)*(1-z)*.24)
   heart(a[j],j);back()
  }
  let py=y+step*.39+28+130*(1-E(finish/.78))+250*E((finish-2.35)/.68)
  at(200,py,1.64,PI-.08);rect(ink,-19,-200,38,200,12);paw(0,0,1);back()
 })
}
function track(v){
 let b=new AudioBuffer({sampleRate:48000,length:48000*seconds,numberOfChannels:1}),
  y=b.getChannelData(0),n=v[2].length,d=beat(n)
 function mix(t,k){y.set(sounds[k],round(t*48000))}
 for(let i=0;i<n;i++){mix(d*(i+.235),0);mix(d*(i+.7),2)}
 mix(n*d+1.6,1);return b
}
const spec={width:864,height:1080,fps:30,bitrate:4500000}
let movie,withSound
import('/weightless/movie.js').then(async m=>{
 withSound=(await m.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})).ok
 let silent=(await m.canFilm({...spec,sound:false})).ok
 await document.fonts?.ready
 movie=withSound||silent?m:false
}).catch(()=>{movie=false})
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
F.onclick=async()=>{
 if(job){job.abort();return}
 let value=checked();if(!value)return
 let key=G.write(value)+'/'+muted
 if(file&&file.key===key)return share(file.data)
 if(movie===undefined){info.textContent=L('one moment, then try again.');return}
 clear();hush();cancelAnimationFrame(raf);raf=0;drag=null;hit=1;settle();draw()
 let token=job=new AbortController(),controls=Array.from((D.open?D:document).querySelectorAll("button:not(#close):not(#film),input,textarea")).filter(b=>!b.disabled)
 let onProgress=p=>{if(!token.signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*p)})}
 controls.forEach(x=>x.disabled=true);onProgress(0)
 try{
  if(!movie)throw 0
  let sound=null
  if(withSound&&!muted)try{sound=track(value)}catch{}
  let out=await movie.film({...spec,sound,signal:token.signal,seconds,onProgress,draw:(g,t)=>film(g,t,value)})
  if(!token.signal.aborted){
   file={key,data:new File([out.blob],'candy-hearts.mp4',{type:'video/mp4'})}
   if(!sound)info.textContent=L('silent video')
  }
 }catch{if(!token.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  job=null;controls.forEach(x=>x.disabled=false);F.textContent=L(file?'send or save':'as a video');draw();animate()
 }
}
load()
Promise.all([500,600,700].map(w=>document.fonts?.load(w+' 22px Jost'))).then(draw,()=>{})
window.HEARTS={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,800,420,poster)
 else film(ctx,K(t,0,seconds),data)
}}
})()
