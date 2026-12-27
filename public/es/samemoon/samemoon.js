/* For two people who can’t be in the same place tonight. The moon is worked out from the date and the hour, and it hangs the right way up for wherever somebody says they are: they pick a place from a list, and the page never asks the phone. Whoever gets the link sees the same moon over their own window, and can say so. When there is no moon to see, or it is cloudy, it says something true. A heron on a ladder keeps it polished. The names, the places and the note are in the link and nowhere else: pointcast.xyz/samemoon/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#sky'),D=$('#maker'),F=$('#film'),info=$('#status'),box=$('#link'),
 es=/^es\b/i.test(document.documentElement.lang),still=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,sqrt,abs,floor,round,max,min,atan2,hypot}=Math,T=2*PI,deg=PI/180,
 clamp=(x,a=0,b=1)=>max(a,min(b,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),
 wrap=x=>(x%360+360)%360,rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
// Mean elements in dynamical time. d is longitude from the Sun, not a mean lunar age.
function phase(ms){
 let t=(ms/86400000-10957.5+69/86400)/36525,u=t*t,
 l=218.3164477+481267.88123421*t-.0015786*u,
 D=wrap(297.8501921+445267.1114034*t-.0018819*u)*deg,
 M=wrap(357.5291092+35999.0502909*t-.0001536*u)*deg,
 m=wrap(134.9633964+477198.8675055*t+.0087414*u)*deg,
 f=wrap(93.272095+483202.0175233*t-.0036539*u)*deg,
 e=1-.002516*t-.0000074*u,
 sun=280.46646+36000.76983*t+.0003032*u+(1.914602-.004817*t)*sin(M)
  +(.019993-.000101*t)*sin(2*M)+.000289*sin(3*M)-.00569
 let a=2*D,b=2*m,h=2*f
 let d=wrap(l-sun+6.288774*sin(m)+1.274027*sin(a-m)+.658314*sin(a)+.213618*sin(b)
  -.185116*e*sin(M)-.114332*sin(h)+.058793*sin(a-b)+.057066*e*sin(a-M-m)+.053322*sin(a+m)
  +.045758*e*sin(a-M)-.040923*e*sin(M-m)-.03472*sin(D)-.030383*e*sin(M+m)
  +.015327*sin(a-h)-.012528*sin(m+h)+.01098*sin(m-h)+.010675*sin(2*a-m)
  +.010034*sin(3*m)+.008548*sin(2*a-b)-.007888*e*sin(a+M-m)-.006766*e*sin(a+M)
  -.005163*sin(D-m)+.004987*e*sin(D+M)+.004036*e*sin(a-M+m)+.003994*sin(a+b)
  +.003862*sin(2*a)+.003958*sin((119.75+131.849*t)*deg)+.001962*sin(l*deg-f))
 let lat=(5.128122*sin(f)+.280602*sin(m+f)+.277693*sin(m-f)+.173237*sin(a-f)
  +.055413*sin(a-m+f)+.046271*sin(a-m-f)+.032573*sin(a+f)+.017198*sin(b+f))*deg
 let z=cos(lat)*cos(d*deg),angle=atan2(sqrt(max(0,1-z*z)),.00257-z)
 function eq(lon,lat=0){
  let e=(23.4393-.013*t)*deg,x=cos(lat)*cos(lon),
   y=cos(lat)*sin(lon)*cos(e)-sin(lat)*sin(e),
   z=cos(lat)*sin(lon)*sin(e)+sin(lat)*cos(e)
  return [atan2(y,x),atan2(z,hypot(x,y))]
 }
 let [ra,dec]=eq((sun+d)*deg,lat)
 function bearing([r,b]){
  return atan2(cos(b)*sin(r-ra),sin(b)*cos(dec)-cos(b)*sin(dec)*cos(r-ra))
 }
 // Mean lunar pole. The painted surface omits libration.
 let pole=bearing(eq((215.045-1934.136*t)*deg,88.4576*deg))
 let limb=pole-PI/2-bearing(eq(sun*deg))
 return {ms,d,light:(1+cos(angle))/2,ra,dec,pole,limb}
}
function skyAt(p,lat,lon){
 let phi=lat*deg,H=wrap(280.46062+360.98564737*(p.ms/86400000-10957.5)+lon)*deg-p.ra
 let east=cos(phi)*sin(H),north=sin(phi)*cos(p.dec)-cos(phi)*sin(p.dec)*cos(H)
 let up=sin(phi)*sin(p.dec)+cos(phi)*cos(p.dec)*cos(H)
 // Approximate horizontal parallax. No prediction of refraction or local terrain.
 return {turn:wrap((atan2(east,north)-p.pole)/deg),alt:atan2(up-.0166,hypot(east,north))/deg}
}


// All the copy, including the notices hung up in the keeper’s shed.
const copy=`
view from|vista desde
sky over…|cielo de…
north (approx.)|norte (aprox.)
south (approx.)|sur (aprox.)
close to the sun in the sky. usually lost in its glare.|está muy cerca del sol en el cielo. su luz suele ocultarla.
below the horizon in {city}.|bajo el horizonte en {city}.
near the horizon in {city}.|cerca del horizonte en {city}.
above the horizon in {city}. clouds can still hide it.|sobre el horizonte en {city}. las nubes pueden taparla.
try the evening sky.|prueba al anochecer.
try later tonight or before dawn.|prueba más tarde o antes del amanecer.
still there.|ahí sigue.
your window is in the picture. send the link back.|tu ventana ya está en la imagen. devuelve el enlace.
make video|crear video
use visible letters, up to {n}.|usa hasta {n} caracteres visibles.
pointcast|pointcast
look up|mira arriba
the moon|la luna
turn the moon|gira la luna
start your own|otra luna
where’s yours?|¿y la tuya?
go back|volver
other words for this picture · 30 letters|tu frase para esta imagen · 30 letras
from · 14 letters, optional|de · 14 letras, opcional
send it|enviar
as a video|en video
copy link|copiar
not up yet?|¿no sale?
moon keeper|la garza
between shifts.|cambio de turno.
my moon is…|la mía…
in large letters|en letra grande
another word|otra más
and an eclipse?|¿y un eclipse?
close|salir
over the gas station|sobre la gasolinera
behind a tree|tras un árbol
following the bus|sigue al autobús
in the bath with me (window)|en mi baño (por la ventana)
enormous|enorme
cloudy but i believe in it|nubes, pero le tengo fe
i see it|la veo
i can’t see it yet|aún no la veo
new moon|luna nueva
waxing crescent|luna creciente
first quarter|cuarto creciente
waxing gibbous|gibosa creciente
full moon|luna llena
waning gibbous|gibosa menguante
last quarter|cuarto menguante
waning crescent|luna menguante
there’s little or nothing to see.|se ve muy poco o nada.
look low in the west soon after sunset.|mira hacia el oeste, cerca del horizonte, al caer el sol.
look west after sunset. it sets early.|mira al oeste al anochecer. se va temprano.
try this evening. it usually sets around midnight.|prueba al anochecer. suele ocultarse hacia la medianoche.
usually up by sunset. try the evening sky.|suele estar en el cielo al ponerse el sol. prueba al anochecer.
it usually rises around sunset.|suele salir al ponerse el sol.
it comes up later in the evening.|suele salir ya entrada la noche.
it usually rises around midnight.|suele salir hacia la medianoche.
try the east before sunrise.|mira hacia el este antes de que salga el sol.
a better chance before dawn.|es más fácil verla antes del amanecer.
try again after sunset.|prueba al anochecer.
try again late tonight.|prueba más tarde, ya de noche.
{phase} · {p}% lit|{phase} · {p}% de luz
{phase}. {hint}|{phase}. {hint}
go and look.|sal a mirar.
same one.|la misma.
your window is dark.|tu ventana está a oscuras.
a heron on a ladder with a cloth and a thermos.|una garza en una escalera con un trapo y un termo.
{who} · {view}|{who} · {view}
from {who}|de {who}
send this moon|manda la luna
add my window|sumar la mía
change my view|editar lo mío
see tonight’s|la de hoy
as it was sent|la de ese día
sent {date}|del {date}
save my view|guardar
join the picture|unir las vistas
one link for the chat. open each reply here to put the windows together.|un enlace para el chat. abre aquí cada respuesta para juntar las ventanas.
six windows. one moon.|seis ventanas. una luna.
the two links won’t fit together. keep both.|no cabe todo en un enlace. guarda los dos.
more than six. keep both links to see every window.|hay más de seis. guarda los dos enlaces para ver todas las ventanas.
this browser can’t remember. pass the link on in turn.|este navegador no guarda las ventanas. pasen el enlace por turnos.
the picture changed. take another look.|la imagen cambió. vuelve a mirarla.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
up to {n} letters, please.|hasta {n} letras, por favor.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
one moment, then try again.|espera un momento y vuelve a intentarlo.
cancel · {n}%|parar · {n}%
send or save|compartir
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén presionado
use copy or press and hold|toca «copiar» o mantén presionado
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
✓|✓
on an eclipse night i take my break in the shade.|cuando hay eclipse, descanso a la sombra.
between shifts. i’ve left the ladder up.|cambio de turno. dejé la escalera puesta.
i know where it is. i put it there.|sé dónde está. yo la puse ahí.
the back? we agreed not to discuss the back.|¿la parte de atrás? quedamos en no hablar de eso.
mind the ends. i’ve just done those.|cuidado con las puntas. las acabo de pulir.
a thin one takes just as long. two edges.|con la delgada tardo lo mismo. tiene dos bordes.
it’s the first bit of light i’m proudest of.|lo que mejor me sale es ese primer hilito de luz.
yes, it’s straight. i checked with a piece of string.|sí, está recta. lo comprobé con un hilo.
i do the other half after tea.|la otra mitad la hago después del té.
halfway across. time to turn the cloth over.|voy por la mitad. toca darle la vuelta al trapo.
those gray bits are seas. i go around them.|esas manchas grises son mares. les doy la vuelta.
i can reach that last bit if you hold the ladder.|si me sujetas la escalera, llego hasta esa esquina.
nearly there. i’ve taken the lid off the thermos.|ya casi. ya le quité la tapa al termo.
i did that. all the way around.|eso lo hice yo. toda la vuelta.
one night a month i can see to pour.|una noche al mes veo dónde sirvo el té.
i like to stand across the street and look at my work.|me gusta cruzar la calle para ver cómo me quedó.
that’s a sea. i tried the cloth on it once.|eso es un mar. una vez le pasé el trapo.
we’re on the late shift now.|ahora nos toca el turno de noche.
the bit that’s missing is in good hands.|la parte que falta está en buenas manos.
at midnight i get the street to myself.|a medianoche tengo la calle para mí.
the thermos keeps it hot till four. i’ve checked.|el termo aguanta hasta las cuatro. lo comprobé.
this half has more little holes. takes longer.|esta mitad tiene más agujeritos. me lleva más tiempo.
if you see the baker, say i’m nearly done.|si pasas por la panadería, avisa que ya casi termino.
just this little bit and i can go home.|me falta esta puntita y me voy a casa.
the sun’s coming. i can hear the trucks.|ya viene el sol. ya se oyen los camiones.
`
const pairs=copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(pairs),
 L=(key,args={})=>(es&&dict.get(key)||key).replace(/\{(\w+)\}/g,(_,k)=>args[k]),
 list=(first,n)=>pairs.slice(pairs.findIndex(a=>a[0]===first)).slice(0,n).map(a=>a[+es]),
 views=list('over the gas station',8),phases=list('new moon',8),
 notes=list('between shifts. i’ve left the ladder up.',24),
 iso=s=>'\u2068'+s+'\u2069',set=(id,s)=>$('#'+id).textContent=s,
 motif=r=>Array.isArray(r[1])?r[1][0]:r[1],
 label=r=>Array.isArray(r[1])?r[1][1]:views[r[1]],
 caption=r=>r[2]?L('{who} · {view}',{who:iso(r[2]),view:iso(label(r))}):iso(label(r))
// The keeper has eight shifts. Reserve “full” and the quarters for a narrower interval.
function phaseName(p){
 let k=round(p.d/90),i=abs(p.d-90*k)<(k===2?10:6)?2*k%8:2*floor(p.d/90)+1
 return phases[i]
}
const place=$('#place'),cities=[
 ['los angeles',34.05,-118.24],[es?'ciudad de méxico':'mexico city',19.43,-99.13],
 ['quito',-.18,-78.47],['buenos aires',-34.6,-58.38],
 [es?'londres':'london',51.5,-.13],['madrid',40.42,-3.7],
 ['nairobi',-1.29,36.82],[es?'el cairo':'cairo',30.04,31.24],
 [es?'seúl':'seoul',37.57,126.98],[es?'sídney':'sydney',-33.87,151.21]
]
place.setAttribute('aria-label',L('view from'))
for(let s of [L('sky over…'),L('north (approx.)'),L('south (approx.)'),...cities.map(c=>c[0])])place.add(new Option(s))
const city=()=>cities[place.selectedIndex-3]
function tilt(p){
 let a=city()
 if(a)return skyAt(p,a[1],a[2]).turn
 return [angle,0,180][place.selectedIndex]??angle
}
function guidance(p){
 let a=city()
 if(p.light<.009)return L('close to the sun in the sky. usually lost in its glare.')
 if(a){
  let h=skyAt(p,a[1],a[2]).alt
  return L(h< -1?'bajo el horizonte en {city}.':h<1?'cerca del horizonte en {city}.':
   'sobre el horizonte en {city}. las nubes pueden taparla.',{city:a[0]})
 }
 if(p.d<55)return L('look low in the west soon after sunset.')
 if(p.d<170)return L('try the evening sky.')
 if(p.d<190)return L('it usually rises around sunset.')
 if(p.d<264)return L('try later tonight or before dawn.')
 if(p.d<276)return L('it usually rises around midnight.')
 return L('a better chance before dawn.')
}

// The near side, painted once in an orthographic projection. East is to the right
// before the reader turns the whole drawing. Radii are relative to the disk.
let c
const ink='#091127',deep='#111b38',sea='#244462',teal='#448087',gold='#ffbb69',milk='#fff0c9',rust='#d7573d'
function at(x=0,y=0,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,T);c.fillStyle=f;c.fill()}
function path(f,d,w){
 let q=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function line(f,x,y,u,v,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(y,h,...colors){
 let g=c.createLinearGradient(0,y,0,h)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');oval(g,x,y,r)
}
function text(s,x,y,n,w,color=milk,book=false){
 c.font=book?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y,w)
}
function buffer(w,h=w){let a=el('canvas');a.width=w;a.height=h;return a}
const N=640,surface=buffer(N),face=buffer(N),dust=buffer(160)
function texture(){
 let old=c,r=rng(738),g=dust.getContext('2d'),im=g.createImageData(160,160)
 for(let i=0;i<im.data.length;i+=4){
  im.data.fill(r()>.5?255:0,i,i+3);im.data[i+3]=r()*23
 }
 g.putImageData(im,0,0)
 c=surface.getContext('2d',{willReadFrequently:true})
 at(N/2,N/2,N/2);rect('#dfdfdf',-1,-1,2,2)
 function site(lon,lat){
  let x=cos(lat*deg)*sin(lon*deg),y=-sin(lat*deg)
  at(x,y,1,atan2(y,x),1);c.scale(max(.06,cos(lat*deg)*cos(lon*deg)),1)
 }
 // Procellarum, Imbrium, Frigoris, Serenitatis, Tranquillitatis, Crisium,
 // Fecunditatis, Nectaris, the southern seas and the dark-floored Plato.
 for(let [x,y,w,h,a] of [
  [-58,18,.255,.405,.28],[-42,8,.235,.266,.21],[-55,-10,.17,.18,-.5],
  [-16,33,.331,.318,-.1],[-32,45,.18,.135,.32],[-22,57,.32,.058,.07],[15,57,.28,.065,-.12],
  [17,28,.192,.2,-.28],[31,8,.208,.177,.3],[23,2,.113,.112,0],[59,17,.146,.109,-.2],
  [52,-7,.156,.185,.39],[35,-15,.095,.097,0],[-17,-21,.199,.132,.1],
  [-38,-24,.121,.113,-.07],[-7,-5,.13,.072,.6],[4,5,.125,.073,-.6],[69,-2,.05,.09,0],
  [-9,52,.036,.018,0],[84,-39,.057,.196,.65]
 ]){
  at(sin(x*deg)*cos(y*deg),-sin(y*deg),w,a,h)
  for(let j=0;j<4;j++){
   c.beginPath()
   for(let i=0;i<105;i++){
    let u=i*T/105,b=1.09-.07*j+.09*sin(5*u+x)+.08*cos(8*u+y)+.21*(r()-.5)
    c.lineTo(cos(u)*b,sin(u)*b)
   }
   c.fillStyle='#31313138';c.fill()
  }
  pop()
 }
 for(let j=0;j<2900;j++){
  let x=2*r()-1,y=2*r()-1,s=.002+.022*r()**5
  if(x*x+y*y<1)oval(r()>.52?'#ffffff48':'#4139362a',x,y,s*sqrt(1-x*x-y*y),s,atan2(y,x))
 }
 function pit(lon,lat,size,rays=0){
  site(lon,lat)
  let R=size/3474
  for(let i=0;i<rays;i++){
   let u=r()*T,d=R*(2+42*r()**3)
   line('#fffdeb4d',0,0,cos(u)*d,sin(u)*d,R*(.05+.32*r()))
  }
  oval('#fffdf689',0,0,R*1.21);oval('#4c474596',0,0,R)
  oval('#d6cec0',-.14*R,.14*R,.76*R)
  if(size>55)oval('#fff7eb',0,0,.24*R)
  pop()
 }
 for(let j=0;j<900;j++){
  let x=148*r()-74,y=152*r()-76
  if(y<-17||x>46||r()<.26)pit(x,y,6+53*r()**4)
 }
 for(let a of [[-11,-43,85,68],[-20,10,93,37],[-38,8,32,29],[-47,24,40,24],
  [-14,-58,225],[-4,-9,153],[-9,52,101],[3,-43,114],[40,-29,114,11],
  [61,-9,85],[26,-11,100],[11,47,87],[-42,-5,82],[-40,-47,89],[29,10,42]])pit(...a)
 pop()
 let a=c.getImageData(0,0,N,N).data,field=new Float32Array(N*N)
 for(let i=0;i<field.length;i++)field[i]=(a[i*4]-209)/255+.115*(r()-.5)
 c=old;return field
}
const stone=texture()
let cached
function moon(p){
 let direction=p.limb??0,id=round(p.light*50000)+'/'+round(direction*1000)
 if(cached===id)return face
 cached=id
 let g=face.getContext('2d'),im=g.createImageData(N,N),a=im.data,
 Z=p.light*2-1,R=sqrt(max(0,1-Z*Z)),X=R*cos(direction),Y=R*sin(direction)
 for(let j=0,i=0;j<N;j++)for(let k=0;k<N;k++,i++){
  let x=(2*k+1)/N-1,y=(2*j+1)/N-1,h=1-x*x-y*y
  if(h<=0)continue
  let z=sqrt(h),v=stone[i],sun=x*X+y*Y+z*Z,
   light=ease((sun+.033+v*.035)/.083)*(.76+.24*sqrt(max(0,sun))),
   tone=(.91+.09*z+v*.7)*light,night=(.52+.48*z+v*.48)*(1-light)
  a[i*4]=271*tone+29*night
  a[i*4+1]=239*tone+44*night
  a[i*4+2]=(184+v*19)*tone+63*night
  a[i*4+3]=255*clamp(h*N/4)
 }
 g.putImageData(im,0,0);return face
}
function disk(p,x,y,r,turn){
 if(p.light<.009)return
 at(x,y,1,turn*deg)
 if(p.light>.006){
  at();c.globalAlpha=sqrt(p.light)
  glow(0,0,r*2.04,'#ffca7647');glow(0,0,r*1.24,'#ffe2a35e');pop()
 }
 c.drawImage(moon(p),-r,-r,r*2,r*2);pop()
}

function sky(w,h,dark=false){
 let r=rng(4109)
 rect(dark?grad(0,h,'#070f21','#12213b','#26384b'):grad(0,h,'#070e26','#153559','#38647b','#dd8975','#ffbc76'),0,0,w,h)
 for(let j=0;j<w*.46;j++){
  let x=w*r(),y=h*.77*r(),z=.3+r()**6*1.2
  oval(j%3?'#fcebb1a6':'#a1dddcb5',x,y,z)
  if(j%36===0){
   glow(x,y,12,'#ffe0956b')
   at(x,y);path(milk,'0 -5Q0 0 4 0Q0 0 0 5Q0 0 -4 0Q0 0 0 -5');pop()
  }
 }
 if(dark)return
 for(let j=0;j<22;j++){
  let x=r()*w,y=h*(.51+.28*r())
  oval(j%3?'#ffbe9f25':'#18245426',x,y,26+r()*99,.8+r()*3,-.045)
 }
}
function skyline(w,h,night=false){
 let r=rng(574)
 for(let j=0;j<2;j++){
  let f=night?ink:j?'#152745':'#384769'
  for(let x=-4;x<w;){
   let a=17+r()*39,y=h*(.825+.09*j-.123*r())
   rect(f,x,y,a+1,h-y+1)
   if(r()<.55){
    rect(f,x+4,y-7,6,10)
    path(f,x+' '+y+'l'+a*.5+' -15l'+a*.5+' 15Z')
   }
   if(r()<.29){
    line(f,x+10,y,x+10,y-26,1.8)
    for(let z=0;z<3;z++)line(f,x+3,y-24+5*z,x+20,y-24+5*z)
   }
   for(let v=y+8;v<h;v+=11)for(let u=x+5;u<x+a-6;u+=9){
    let lit=r()<.31
    rect(!night&&lit?(r()<.5?'#ffc582':'#ff995a'):ink+'88',u,v,4,6)
   }
   x+=a
  }
 }
}
function tree(){
 let r=rng(1098)
 path(ink,'-15 10L-5 -85L-18 -128L1 -102L11 -160L10 -100L49 -145L11 -78L14 10')
 for(let j=0;j<25;j++){
  let x=144*r()-72,y=-107-r()*86+abs(x)*.46
  line(ink,0,-63,x,y,3);oval(ink,x,y,26,33)
  for(let i=0;i<48;i++){
   let a=T*r(),z=23+12*r()
   oval(i%11?ink:'#183451',x+cos(a)*z,y+sin(a)*z,3+r()*4,3,a)
  }
 }
}
function station(){
 rect(ink,-118,-43,233,48);rect('#f3a352',-79,-76,157,7)
 glow(2,-50,96,'#ffb65766')
 for(let x of [-63,2,64]){
  rect(ink,x-5,-73,10,38);rect(deep,x-11,-54,22,29);rect(rust,x-10,-54,20,15)
  rect(milk,x-7,-51,14,7);rect(ink,x-7,-49,8,3)
  at(x,-44);path(ink,'9 0Q18 -1 16 12T19 27Q26 34 21 -4L16 -11',3);pop()
  oval(milk,x+15,-68,10,2);glow(x+15,-68,23,'#ffdf8770')
 }
 path(ink,'-101 -86H90L106 -79V-70H-99Z')
 rect(rust,-101,-83,193,10);rect('#fff1b1',-99,-77,192,3)
 rect(ink,-108,-118,4,98);rect(ink,-123,-123,36,28);rect('#499a9e',-121,-121,32,23)
 oval(gold,-105,-110,7);path(ink,'-109 -113L-99 -109L-109 -106Z')
 for(let j=0;j<3;j++)rect('#546077',-75+j*69,-39,35,2)
}
function bus(){
 rect(ink,-138,-19,276,26)
 at(0,-30,1,-.03)
 path(ink,'-99 0V-37Q-98 -52 -84 -52H83Q95 -52 98 -34L104 0Z')
 rect(teal,-98,-18,198,13);rect(gold,-98,-16,198,2)
 rect(deep,-65,-57,65,6)
 for(let i=0;i<9;i++){
  let x=-90+i*20
  rect(i%3?'#ffca7a':'#cf7e62',x,-43,16,22)
  if(i%4){oval(ink,x+7,-28,5,6);oval(ink,x+7,-21,8,4)}
 }
 path('#fadc92','78 -43H90L96 -21H78Z')
 rect(rust,-99,-12,6,7);rect(milk,96,-13,6,7);glow(100,-10,21,'#ffce8188')
 for(let x of [-64,65]){oval(ink,x,0,14);oval('#4a5061',x,0,7);oval(deep,x,0,4)}
 pop()
}
function bath(){
 for(let j of [-1,1]){
  rect(ink,j*108-5,-370,10,370)
  line(ink,j*104,-70,j*117,-70,5)
 }
 path(ink,'-83 -60H84Q81 -11 46 -11H-44Q-78 -12 -83 -60')
 rect('#3e7490',-89,-64,180,7);rect(ink,-90,-61,182,7)
 for(let x of [-46,47])line(ink,x,-20,x*1.16,0,8)
 path(ink,'63 -58V-96Q62 -110 51 -110Q40 -110 40 -95',5)
 for(let i=0;i<13;i++)oval(i%2?'#88c7cc':'#bfe1da',-59+i*8,-65,4+i%6)
 for(let j=0;j<6;j++)oval('#d3feff97',-26+21*cos(j*5),-80-j*9,2+j%4)
 oval(gold,-52,-77,11,7);oval(gold,-46,-84,6);oval(ink,-44,-85,1);oval(rust,-40,-82,4,2)
 rect(ink,-136,-5,272,13)
}
function cloud(x,y,s){
 at(x,y,s)
 path('#374969','-136 0Q-127 -13 -79 -16Q-62 -49 -26 -41Q22 -93 61 -30Q83 -40 98 -13L140 0Z')
 path('#eeaea483','-78 -16Q-62 -49 -26 -41Q22 -93 61 -30Q22 -85 -25 -37Q-51 -46 -78 -16')
 oval('#253a58',0,0,142,6);pop()
}
function roof(k){
 rect(ink,-161,-20,322,26)
 if(k===0)station()
 else if(k===1)tree()
 else if(k===2)bus()
 else if(k===3)bath()
 else{
  path(ink,'-160 -23L-73 -84H57L123 -20V2H-160Z')
  path('#243451','-154 -25L-73 -84H60L-31 -24Z')
  rect(ink,-69,-109,23,61);rect(ink,-73,-113,31,7)
  rect('#ed9258',-5,-49,27,29);rect(ink,7,-50,3,31);rect(ink,-6,-41,29,3)
  if(k===6||k===7){
   path(ink,'41 -19Q49 -31 45 -53L43 -65L53 -61H58L66 -66L65 -52Q79 -37 78 -19Z')
   path(ink,'66 -27Q90 -24 95 -45Q104 -64 107 -49',5)
  }else{
   line(ink,56,-69,56,-137,3)
   for(let y of [-124,-134])line(ink,32,y,80,y-4,2)
  }
 }
}
function keeper(x,y,s){
 at(x,y,s)
 // Worn brass ferrules, a polishing rag and a thermos with a cup for a lid.
 for(let j=0;j<12;j++)line('#d19059',-16-j*3,-161+j*16,17-j*3,-161+j*16,4)
 for(let u of [-17,17]){
  line(ink,u-37,16,u,-177,9);line('#f3b866',u-37,16,u,-177,4)
 }
 line(ink,-12,-156,0,-119,3);line(gold,1,-120,16,-116,3)
 line(ink,5,-158,-21,-136,3);line(gold,-21,-136,-10,-135,3)
 path(ink,'-13 -179L-49 -158L-17 -165Z')
 path(milk,'-23 -183C-5 -224 26 -179 9 -221Q4 -238 21 -241Q44 -243 42 -224L23 -222Q35 -184 7 -169Z')
 path('#ff9f39','35 -236L84 -226L34 -223Z')
 oval(ink,28,-232,3)
 path(teal,'4 -238Q11 -261 28 -252L36 -240Z');line(ink,3,-239,43,-239,4)
 path(rust,'-35 -169Q-22 -199 4 -189L22 -161Q-4 -146 -35 -169')
 path('#344269','-35 -170Q-30 -198 6 -183L-11 -172L-24 -167Z')
 path(milk,'-6 -183Q7 -192 38 -214Q33 -193 1 -177Z')
 path('#69beba','29 -217L45 -219L53 -189L43 -178L36 -200L25 -190Z')
 rect(ink,-50,-191,15,29);rect('#d45240',-49,-187,13,22)
 rect(milk,-49,-184,13,4);rect(gold,-51,-193,17,7);line(ink,-55,-162,-27,-162,4)
 pop()
}

function paint(g,w,h,fn){
 c=g;let W=g.canvas.width,H=g.canvas.height,k=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';rect(ink,0,0,W,H)
 at((W-w*k)/2,(H-h*k)/2,k);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn()
 at(0,0,.5);rect(c.createPattern(dust,'repeat'),0,0,w*2,h*2);pop();pop();pop()
}
function street(rows,w,h,p,turn,watch=false,u=1,open=1){
 let n=rows.length,big=rows.some(a=>motif(a)===4),
  r=min((w-176*(1-open))*(big?.444:.372),h*(big?.35:.293)),x=w*.5-88*(1-open),y=(.958*(1-u)+(big?.409:.38)*u)*h
 sky(w,h)
 disk(p,x,y,r,turn)
 skyline(w,h)
 let z=min(1.07,h/355,w/n/229)
 for(let [i,a] of rows.entries()){
  let k=motif(a),cx=(i+.5)*w/n
  at();c.beginPath();c.rect(i*w/n-1,0,w/n+2,h);c.clip()
  if(k===5||k===7){
   let Y=h*.492
   cloud(cx-25*z,Y,z*.98);cloud(cx+77*z,Y+z*27,z*.76)
  }
  let s=k===1?min(1.18,z*1.57):k===2?min(1.17,z*1.12):k===3?min(1.07,z*1.06):z
  let foot=n<3?0:16+(i%2)*10
  if(foot)rect(ink,i*w/n-1,h-foot,w/n+2,foot)
  at(cx+(k===1?w/n*.07:0),h-foot,s);roof(k);pop()
  if(foot){
   let left=i*w/n
   line('#334158',left,h-foot,left+w/n-2,h-foot,1.6)
   for(let j=7;j<w/n-8;j+=13){
    rect((i*7+j)%5<2?'#f7ac64':'#1c3151',left+j,h-foot+4,6,8)
    rect(ink,left+j,h-foot+7,6,1)
   }
  }
  if(k===3&&n===1){
   rect(ink,0,0,10,h);rect(ink,w-10,0,10,h);rect(ink,0,0,w,9)
  }
  pop()
 }
 if(n===1&&motif(rows[0])!==3){
  at(0,h,1,0,min(1,h/400));path(ink,'-10 -117Q76 -83 152 -89T'+(w+30)+' -105',1.6)
  path(ink,'-10 -110Q76 -70 155 -85T'+(w+30)+' -100',.9);pop()
 }
 if(watch||p.light<.009)keeper(w*.18,h+5,min(w/362,h/410)*.99)
}
function picture(g,p,rows,turn,split,watch,open=1){
 paint(g,400,450,()=>{
  if(!split){
   street(rows,400,450,p,turn,watch,1,open)
   if(open>=1)return
   c.globalAlpha=1-open
  }else{
   at();c.beginPath();c.rect(0,0,224,450);c.clip()
   street(rows,224,450,p,turn,watch);pop()
  }
  at(230,0);sky(170,450,true);skyline(170,450,true);pop()
  for(let x of [0,230]){
   let w=x?170:224
   rect('#0d162c',x,0,w,9);rect('#0b0f23',x,431,w,19)
   rect(x?'#2a3349':'#955455',x,427,w,4)
   rect('#18243a',x,61,w,5)
  }
  rect('#111833',220,0,14,450);rect('#9e6657',220,0,2,429)
 })
}
function poster(g){
 paint(g,800,420,()=>{
  sky(800,420)
  disk({light:.936,side:1},592,177,139,-19)
  skyline(800,420)
  at(211,416,1.33);bus();pop()
  at(818,440,1.2);tree();pop()
  rect(ink,0,406,800,14)
  keeper(410,427,.81)
  text(L('go and look.'),218,185,77,385,milk,true)
 })
}
const seconds=16
function film(g,t,a){
 let p=phase(a[1]*60000),r=a[3],u=clamp(t/13.4)
 paint(g,400,500,()=>{
  street(r,400,414,p,a[2],p.light<.009,u*(2-u)*.64+.36*ease(u))
  rect(ink,0,413,400,87)
  let row=r[min(r.length-1,floor(max(0,t-1)/11*r.length))]
  if(t<13){
   let rows=G.fold(label(row),24,2)
   rows.forEach((s,i)=>text(s,200,459+(i-(rows.length-1)/2)*24-(row[2]?9:0),21,360))
   if(row[2])text(L('de {who}',{who:iso(row[2])}),200,488,15,325,gold)
  }else{
   c.globalAlpha=ease((t-13)/.72)
   let end=p.light<.009?'between shifts.':r.some(a=>[5,7].includes(motif(a)))?'still there.':'same one.'
   text(L(end),200,468,40,361,milk,true)
  }
 })
}


// The street book. Each window has its own ID and revision, even without a name.
const minute=()=>floor(Date.now()/60000),id=()=>crypto.getRandomValues(new Uint32Array(1))[0],
 clean=s=>s.trim().replace(/\s+/gu,' '),num=(n,b=4294967295)=>Number.isInteger(n)&&n>=0&&n<=b,
 good=(s,n)=>typeof s==='string'&&s.length<=512&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u00ad]/u.test(s),
 valid=a=>Array.isArray(a)&&a.length===5&&num(a[0])&&num(a[1],68899679)&&a[1]>=15778080&&
 num(a[2],359)&&Array.isArray(a[3])&&a[3].length>=1&&a[3].length<=6&&num(a[4],1)&&
 a[3].every(r=>Array.isArray(r)&&r.length===4&&num(r[0])&&(num(r[1],7)||Array.isArray(r[1])&&r[1].length===2&&num(r[1][0],7)&&good(r[1][1],30))&&
 (r[2]===''||good(r[2],14))&&num(r[3],1e6))&&new Set(a[3].map(r=>r[0])).size===a[3].length&&G.write(a).length<=4096,
 fmt=ms=>new Date(ms).toLocaleString(es?'es-MX':'en-US',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).toLowerCase()
let changed=false,data,example,broken,local,owner,live,angle,watch,remark,cur,drag,away,job,file,
 making,selected,base,first,slot,version,waiting=false
const key=()=>'moon.'+data[0]+'.'+data[1],rows=()=>data[3],
 mine=()=>rows().find(r=>r[0]===owner),
 old=()=>!example&&abs(minute()-data[1])>=1440,
 archive=()=>old()&&!live,blank=()=>example||old()&&live,
 moment=()=>blank()?minute()*60000:data[1]*60000,
 split=()=>!blank()&&rows().length===1&&!mine(),
 scene=()=>blank()?[[0,0,'',0]]:rows()
function get(k){try{return JSON.parse(localStorage.getItem(k))}catch{local=false}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{local=false}}
function combine(a,b){
 if(!a[3].length||!valid(b)||b[0]!==a[0]||b[1]!==a[1]||b[3][0][0]!==a[3][0][0])return a
 let map=new Map
 for(let r of [...a[3],...b[3]]){
  let x=map.get(r[0])
  if(!x||r[3]>x[3]||r[3]===x[3]&&JSON.stringify(r)>JSON.stringify(x))map.set(r[0],r)
 }
 let first=a[3][0][0],all=[map.get(first),...[...map.values()].filter(r=>r[0]!==first).sort((x,y)=>x[0]-y[0])]
 return [a[0],a[1],a[2],all.slice(0,6),+(all.length>6||a[4]||b[4])]
}
function merge(){
 if(example)return
 let k=key(),b=get(k),m=get(k+'.me')
 if(num(m))owner=m
 let next=combine(data,b)
 if(next!==data&&new Set([...rows(),...b[3]].map(r=>r[0])).size>6){
  data[4]=1;waiting=false;return
 }
 if(!valid(next)){waiting=true;return}
 waiting=false
 data=next
 // Orientation belongs to the link being looked at. It is not a new vote.
 let saved=[...data];saved[2]=0
 if(JSON.stringify(saved)!==JSON.stringify(b))save(k,saved)
}
function sync(){
 if(away||job||G.reading()||drag)return
 let before=JSON.stringify(data),who=owner
 merge()
 if(before!==JSON.stringify(data)||who!==owner){clear();ui()}
}
addEventListener('storage',e=>{if(e.key===key()||e.key===key()+'.me')sync()})
const words=$('#views'),nav=$('nav'),post=$('#post'),title=$('h1'),desk=$('#desk')
function btn(parent,s,fn){
 let b=el('button');b.type='button';b.textContent=s;b.onclick=fn;parent.append(b);return b
}
function note(){
 let p=phase(moment()),shift=p.light<.009?0:phases.indexOf(phaseName(p))
 let n=remark<0?L('on an eclipse night i take my break in the shade.'):notes[3*shift+remark]
 set('line',n)
}
let started=-1000,anim,lastDark,wasOld
function draw(){
 cancelAnimationFrame(anim)
 if(job||away)return
 let p=phase(moment()),a=scene()
 let open=still.matches||drag||G.reading()||a.length!==2?1:ease((performance.now()-started)/820)
 picture(C.getContext('2d'),p,a,drag?angle:tilt(p),split(),watch,open)
 if(open<1)anim=requestAnimationFrame(draw)
 let desc=[L('{phase} · {p}% de luz',{phase:phaseName(p),p:round(100*p.light)}),...a.map(caption)]
 if(split())desc.push(L('your window is dark.'))
 if(watch||p.light<.009)desc.push(L('a heron on a ladder with a cloth and a thermos.'))
 C.setAttribute('aria-label',desc.join('\n'))
}
function look(on){
 watch=on;desk.hidden=!on;set('keeper',L(on?'moon keeper':'not up yet?'));$('#keeper').setAttribute('aria-expanded',String(on))
 note();draw()
}
function ui(focus=false){
 let p=phase(moment()),b=blank(),m=mine(),n=rows().length,past=archive(),group=!b&&n>1
 lastDark=p.light<.009;wasOld=old()
 $('#turn').disabled=lastDark
 C.style.touchAction=lastDark?'auto':'pinch-zoom'
 let cloudy=!b&&rows().some(r=>[5,7].includes(motif(r)))
 let a=city(),down=a&&skyAt(p,a[1],a[2]).alt<1
 let phrase=p.light<.009?'between shifts.':group?'same one.':down||cloudy?'still there.':b||past?'look up':'go and look.'
 title.textContent=L(phrase)
 words.textContent=b?'':rows().map(caption).join('\n')
 set('bad',changed?L('the picture changed. take another look.'):broken?L("part of this link is missing. here's one anyway."):'')
 set('date',b?'':L('del {date}',{date:fmt(data[1]*60000)}))
 nav.replaceChildren()
 $('#new').hidden=b
 if(old())btn(nav,L(past?'see tonight’s':'as it was sent'),()=>{live=!live;watch=phase(moment()).light<.009;clear();ui(true)})
 if(b)btn(nav,L('send this moon'),()=>edit(true))
 else if(!past&&!m&&n<6){
  if(p.light>=.009)btn(nav,L('i see it'),()=>{setup(false);submit(6,'')})
  btn(nav,L(n===1?'my moon is…':'add my window'),()=>edit(false))
 }else if(!past&&m)btn(nav,L('change my view'),()=>edit(false)).className='edit'
 if(!D.open)post.hidden=b||!m&&n===1&&!past
 let tips=[]
 if(!b){
  if(waiting)tips.push(L('the two links won’t fit together. keep both.'))
  else if(data[4])tips.push(L('more than six. keep both links to see every window.'))
  else if(n===6)tips.push(L('six windows. one moon.'))
  else if(!past&&(m||group))tips.push(L('one link for the chat. open each reply here to put the windows together.'))
  if(!past&&m&&m!==rows()[0]&&!waiting&&!data[4])tips.splice(0,tips.length,L('your window is in the picture. send the link back.'))
  if(!local)tips.push(L('this browser can’t remember. pass the link on in turn.'))
 }
 set('share',tips.join('\n'))
 set('tip',past?L('{phase} · {p}% de luz',{phase:phaseName(p),p:round(100*p.light)}):
  L('{phase}. {hint}',{phase:phaseName(p),hint:guidance(p)}))
 look(watch)
 if(focus)title.focus({preventScroll:true})
}
$('#keeper').onclick=()=>{look(!watch);if(watch)desk.scrollIntoView({block:'nearest'})}
$('#more').onclick=()=>{remark=(remark+1)%3;note()}
$('#eclipse').onclick=()=>{remark=-1;note()}
$('#read').onclick=()=>{
 G.bigger([title.textContent,$('#date').textContent,C.getAttribute('aria-label'),!archive()&&guidance(phase(moment())),watch&&$('#line').textContent].filter(Boolean).join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('in large letters'));$('#bigger button').textContent=L('close')
 $('#bigger p').scrollTop=0
 $('#bigger').onclose=refresh
}
// Follow the fingertip across the branch cut at 180 degrees.
function direction(e){
 let r=C.getBoundingClientRect(),x=(e.clientX-r.left)*400/r.width-(split()?112:200),
 y=(e.clientY-r.top)*450/r.height-(scene().some(r=>motif(r)===4)?184:171)
 return hypot(x,y)<10?null:atan2(y,x)/deg
}
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button||drag||job||G.reading()||lastDark)return
 let prior=angle
 angle=tilt(phase(moment()))
 drag={id:e.pointerId,prev:direction(e),start:angle,prior}
 try{C.setPointerCapture(e.pointerId)}catch{}
}
C.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let a=direction(e)
 if(a!=null&&drag.prev!=null){angle=wrap(angle+a-drag.prev);draw()}
 drag.prev=a
}
function stop(e){
 if(!drag||e&&e.pointerId!==drag.id)return
 let moved=e?.type==='pointerup'&&abs(angle-drag.start)>.01
 if(!moved)angle=drag.prior
 drag=null
 if(moved){place.selectedIndex=0;clear();ui()}else draw()
 sync()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=stop
C.onpointerleave=e=>{if(!C.hasPointerCapture?.(e.pointerId))stop(e)}
addEventListener('blur',()=>stop())
place.onchange=()=>{stop();clear();ui()}
$('#turn').onclick=()=>{
 stop();angle=wrap(tilt(phase(moment()))+45);place.selectedIndex=0;clear();ui()
}


const own=$('#own'),from=$('#from'),choices=$('#choices'),join=$('#join')
if(es){
 for(let e of document.querySelectorAll('button,h1,h2,label span'))e.textContent=L(e.textContent)
 box.setAttribute('aria-label',L('copy link'))
 new MutationObserver(()=>{
  for(let e of [info,...info.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
function clear(){
 info.replaceChildren();box.value='';box.hidden=true;file=null
 set('error','');F.textContent=L(movie?'make video':'as a video')
}
function setup(fresh){
 sync()
 making=fresh
 let r=fresh?null:mine()
 base=fresh?[id(),minute(),0,[],0]:data
 do{slot=r?r[0]:id()}while(!r&&base[3].some(a=>a[0]===slot))
 version=r?r[3]:0
 selected=r?motif(r):phase(fresh?Date.now():moment()).light<.009?7:0;from.value=r?r[2]:''
 own.value=r&&Array.isArray(r[1])?label(r):''
}
function preview(){
 if(!D.open||job||away)return
 let k=selected
 let a=[slot,k,from.value,0],g=$('#preview')
 g.setAttribute('aria-label',label(a))
 let p=phase(making&&!base[3].length?minute()*60000:base[1]*60000)
 paint(g.getContext('2d'),400,225,()=>street([a],400,225,p,tilt(p)))
 choices.children[6].hidden=p.light<.009
 if(k===6&&p.light<.009){selected=7;return preview()}
 Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)))
}
function edit(fresh){
 if(job)return
 changed=false;setup(fresh);clear();choices.replaceChildren()
 views.forEach((s,i)=>btn(choices,s,()=>{selected=i;clear();preview()}))
 set('join',L(mine()?'save my view':'join the picture'))
 join.hidden=fresh
 if(fresh){D.append(post);post.hidden=false}
 D.showModal();D.scrollTop=0;preview()
}
$('#new').onclick=()=>edit(true)
D.oninput=clear;G.fit(D)
function value(k,name,saveIt){
 let custom=clean(own.value),i=custom?[k,custom]:k,s=clean(name)
 function fail(e,n){
  let msg=L('usa hasta {n} caracteres visibles.',{n})
  set('error',msg);e.focus();e.setCustomValidity(msg);e.reportValidity();e.setCustomValidity('')
 }
 if(custom&&!good(custom,30))return fail(own,30)
 if(s&&!good(s,14))return fail(from,14)
 let saved=get('moon.'+base[0]+'.'+base[1]),b=combine(base,saved)
 if(b!==base&&new Set([...base[3],...saved[3]].map(r=>r[0])).size>6)b=base
 let r=b[3].find(a=>a[0]===slot)
 let other=get(key()+'.me')
 if(!making&&(old()||!r&&b[3].length>=6||r&&r[3]!==version||num(other)&&other!==slot)){
  if(D.open)D.close()
  changed=true;refresh();return
 }
 let a=[...b]
 if(making&&!a[3].length)a[1]=minute()
 a[2]=round(tilt(phase(a[1]*60000)))%360
 let next=[slot,i,s,r?r[3]+1:1]
 a[3]=r?b[3].map(x=>x===r?next:x):[...b[3],next]
 if(!valid(a)){
  let msg=L('a little shorter for the link, please.')
  if(D.open)set('error',msg);else set('bad',msg)
  return
 }
 if(saveIt){
  data=base=a;owner=slot;version=next[3];example=changed=broken=live=false
  save(key()+'.me',owner);merge()
  return data
 }
 return a
}
function submit(k,name){
 let opening=split(),a=value(k,name,true)
 if(!a)return
 if(D.open)D.close()
 if(opening)started=performance.now()
 if(k===5||k===7)watch=true
 clear();ui(true)
}
join.onclick=()=>submit(selected,from.value)
$('#back').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 job?.abort();clear();$('#share').before(post);refresh()
}
function snapshot(){
 sync()
 let a=[...data];a[2]=round(tilt(phase(data[1]*60000)))%360
 if(valid(a))return a
 info.textContent=L('a little shorter for the link, please.')
}
$('#send').onclick=()=>{
 let a=D.open?value(selected,from.value,true):snapshot()
 if(a){
  G.send(location.origin+'/es/samemoon/you/#'+G.write(a),{info,box})
 }
}
function load(){
 cur=location.href;started=-1000;job?.abort();stop()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 clear();local=true;owner=null;example=true;changed=broken=waiting=live=false
 data=[0,minute(),0,[[0,0,'',1]],0]
 if(location.hash||location.pathname.includes('/you'))try{
  let a=G.read()
  if(!valid(a))throw 0
  data=a;example=false;merge()
 }catch{broken=true}
 place.selectedIndex=0;angle=data[2];remark=floor(moment()/86400000)%3
 watch=phase(moment()).light<.009||!!mine()&&[5,7].includes(motif(mine()))
 ui()
}
function refresh(){
 if(away||job)return
 if(location.href!==cur)return load()
 if(G.reading()){preview();return}
 if(!old())live=false
 if(lastDark!==(phase(moment()).light<.009))watch=!lastDark
 sync();ui()
}
function navigate(){if(location.href!==cur)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{away=true;stop();job?.abort()},()=>{away=false;refresh()})
// Keep the sky current without replacing a focused button once a minute.
setInterval(()=>{
 if(away||job||drag)return
 if(D.open){preview();return}
 if(G.reading())return
 if(old()!==wasOld){live=false;clear();refresh();return}
 if(archive())return
 let p=phase(moment())
 if(lastDark!==(p.light<.009)){watch=!lastDark;ui();return}
 if(watch)note()
 set('tip',L('{phase}. {hint}',{phase:phaseName(p),hint:guidance(p)}))
 draw()
},30000)

// A silent rise. The encoder gets an immutable view of the writing desk.
let movie
const spec={width:864,height:1080,fps:30,bitrate:4800000}
async function prepare(signal){
 let m=await import('/weightless/movie.js')
 let plan=await m.canFilm({...spec,sound:false})
 if(!plan.ok)throw 0
 await document.fonts?.ready
 if(signal.aborted)return false
 movie=m
 return plan.how==='fast'
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let b=el('a');b.download=f.name;b.href=URL.createObjectURL(f)
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
F.onclick=async()=>{
 if(job){job.abort();return}
 if(file)return share(file)
 let a=D.open?value(selected,from.value,false):snapshot()
 if(!a)return
 if(drag)return
 clear()
 let buttons=Array.from(document.querySelectorAll('button,input,select')).filter(b=>!b.disabled&&b!==F&&b!==$('#back'))
 let token=job=new AbortController()
 buttons.forEach(b=>b.disabled=true)
 function progress(p){if(!token.signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*p)})}
 function done(){
  if(job!==token)return
  buttons.forEach(b=>b.disabled=false);job=null
  F.textContent=L(file?'send or save':movie?'make video':'as a video')
  refresh()
 }
 token.signal.addEventListener('abort',done,{once:true})
 progress(0)
 try{
  if(!movie&&!await prepare(token.signal))return
  let out=await movie.film({...spec,seconds,signal:token.signal,onProgress:progress,draw:(g,t)=>film(g,t,a)})
  if(!token.signal.aborted)file=new File([out.blob],'look-up.mp4',{type:'video/mp4'})
 }catch{if(!token.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{done()}
}
load()
document.fonts?.load('500 22px Jost').then(()=>{draw();preview()},()=>{})
window.SAMEMOON={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx)
 else film(ctx,t,[data[0],floor(moment()/60000),tilt(phase(moment())),scene(),0])
}}
})()
