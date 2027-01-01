/* A peacock who has painted royalty will do somebody’s animal in oils, as an admiral, an opera star or a very serious librarian. Pick who they are, what they wear and what’s in their paw, write the plaque, and send it under a dust sheet. No camera and no photograph anywhere. For an animal who has died there is a quiet choice, in memory: a plain plaque, a lit lamp, no jokes, on the page, in the film, in print and in the reply. It prints for a frame. What was chosen is in the link and nowhere else: pointcast.xyz/portrait/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#gallery'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 table=new Map([["pointcast", "pointcast"],
 ["sound off", "sin audio"],
 ["sound on", "sonido"],
 ["retry sound", "reintentar"],
 ["the staircase", "la escalera"],
 ["by appointment.", "previa cita."],
 ["by", "previa"],
 ["appointment.", "cita."],
 ["a portrait in a gold frame", "un retrato en un marco dorado"],
 ["pull the sheet down, or tap below.", "desliza la tela hacia abajo o toca el botón."],
 ["uncover the portrait", "quitar la tela"],
 ["visitors’ book", "libro de visitas"],
 ["make a portrait", "hacer retrato"],
 ["animal", "animal"],
 ["which animal?", "¿qué animal?"],
 ["background", "fondo"],
 ["the setting", "el entorno"],
 ["no costume", "sin adornos"],
 ["a ribbon", "un lazo"],
 ["cover the portrait", "cubrir el retrato"],
 ["read in large type · {name}", "leer en grande · {name}"],
 ["part of this link is missing. ask for the full link.", "falta parte del enlace. pide que te lo reenvíen completo."],
 ["sign the book", "dejar mensaje"],
 ["send it", "enviar"],
 ["as a video", "en video"],
 ["sound in the video", "sonido en el video"],
 ["copy link", "copiar"],
 ["edit portrait", "editar"],
 ["come closer", "acércate"],
 ["find the painter", "busca al pintor"],
 ["see the unveiling", "ver cómo aparece"],
 ["save picture", "bajar imagen"],
 ["hang it upstairs", "colgar arriba"],
 ["another portrait", "otro retrato"],
 ["go back", "volver"],
 ["in memory", "en su memoria"],
 ["give me a title", "dame un título"],
 ["anyone with the link can read it.", "quien tenga el enlace puede leerlo."],
 ["previous", "atrás"],
 ["continue", "seguir"],
 ["a few words · 40 letters", "unas palabras · 40 letras"],
 ["send it back", "responder"],
 ["kept in this browser only.", "se guarda solo en este navegador."],
 ["go down", "bajar"],
 ["go up", "subir"],
 ["midnight", "noche"],
 ["smoke", "humo"],
 ["silver", "plata"],
 ["honey", "miel"],
 ["chestnut", "castaño"],
 ["chocolate", "chocolate"],
 ["rose", "rosa"],
 ["copper", "cobre"],
 ["solid", "liso"],
 ["one cheek", "una mejilla"],
 ["socks", "calcetines"],
 ["piebald", "dos tonos"],
 ["plain", "liso"],
 ["stripes", "rayas"],
 ["spots", "motas"],
 ["both up", "arriba"],
 ["both down", "caídas"],
 ["one of each", "una y una"],
 ["amber", "ámbar"],
 ["green", "verde"],
 ["blue", "azul"],
 ["brown", "café"],
 ["short hair", "corto"],
 ["has never been fed in its life.", "en esta casa no se come jamás."],
 ["asleep, technically.", "duerme. en teoría."],
 ["thinks it’s people.", "se cree persona."],
 ["one thought, going round.", "una idea dando vueltas."],
 ["heard a wrapper.", "oyó una bolsa."],
 ["wasn’t on the sofa.", "¿yo? ¿en el sofá?"],
 ["about to sneeze.", "va a estornudar."],
 ["glad you’re home.", "¡ya llegaste!"],
 ["attentive", "mirada atenta"],
 ["sleeping", "ojos cerrados"],
 ["at ease", "mirada serena"],
 ["content", "mirada dulce"],
 ["duchess", "duquesa"],
 ["judge", "toga"],
 ["a ruff", "gola"],
 ["a tricorn", "tricornio"],
 ["laurel wreath", "laureles"],
 ["a very good ribbon", "un lazo de gala"],
 ["stormy sea", "mar bravo"],
 ["red curtain", "telón rojo"],
 ["one tree on a hill", "loma con un árbol"],
 ["the kitchen", "la cocina"],
 ["half a slipper", "media pantufla"],
 ["the remote control", "el control"],
 ["nothing", "nada"],
 ["Biscuit, Duke of the Good Chair", "Galleta, Duque del Buen Sillón"],
 ["the sitter", "quién posa"],
 ["first color", "primer color"],
 ["second color", "segundo color"],
 ["patches", "manchas"],
 ["markings", "dibujo"],
 ["ears", "orejas"],
 ["eyes", "ojos"],
 ["hair", "pelo"],
 ["expression", "expresión"],
 ["dress", "atuendo"],
 ["behind the sitter", "fondo"],
 ["on the table", "sobre la mesa"],
 ["the colors", "los colores"],
 ["the face", "la expresión"],
 ["the sitting", "la sesión"],
 ["the plaque", "la placa"],
 ["the lamp is lit. a single feather lies on the floor.", "la lámpara está encendida. hay una sola pluma en el suelo."],
 ["step back", "aléjate"],
 ["drag to look around, or use the arrow keys.", "arrastra para ver los detalles o usa las flechas del teclado."],
 ["a feather, high on the left.", "una pluma arriba a la izquierda."],
 ["a feather, high on the right.", "una pluma arriba a la derecha."],
 ["his eye in the little mirror on the left.", "su ojo en el espejito de la izquierda."],
 ["his eye in the little mirror on the right.", "su ojo en el espejito de la derecha."],
 ["there he is, down on the left.", "ahí está, abajo a la izquierda."],
 ["there he is, down on the right.", "ahí está, abajo a la derecha."],
 ["close", "listo"],
 ["paint one back", "pinta otro"],
 ["i’m the finest painter in the land. i’ve checked.", "soy el mejor pintor del reino. ya me pregunté."],
 ["look closely. i sat for this one too.", "mira bien. yo también posé."],
 ["a portrait under a dust sheet.", "un retrato cubierto con una tela."],
 ["a peacock stands with his back to you, facing a covered portrait.", "un pavo real te da la espalda frente a un retrato cubierto."],
 ["write a few words, up to 40 letters.", "escribe unas palabras, hasta 40 letras."],
 ["on the staircase in this browser.", "ya está en la escalera de este navegador."],
 ["this browser can’t keep it. save the picture or the link.", "este navegador no puede guardarlo. guarda la imagen o el enlace."],
 ["the first hook is ready.", "ya está puesto el primer clavo."],
 ["this browser can’t open the staircase.", "este navegador no puede abrir la escalera."],
 ["name · 40 letters", "nombre · 40 letras"],
 ["name and title · 40 letters in all", "nombre y título · 40 letras en total"],
 ["finish portrait", "ver retrato"],
 ["{n} of 40 letters", "{n} de 40 letras"],
 ["start with a name.", "empieza por el nombre."],
 ["another title", "otro título"],
 ["there’s room for the name on its own.", "solo cabe el nombre."],
 ["one line for the plaque, up to 40 letters.", "una línea para la placa, hasta 40 letras."],
 ["preparing the picture.", "preparando la imagen."],
 ["portrait.png", "retrato.png"],
 ["send or save", "envía/guarda"],
 ["tap again, or press and hold the picture.", "toca de nuevo o mantén el dedo sobre la imagen."],
 ["smaller picture. tap again or press and hold.", "imagen más pequeña. toca de nuevo o mantén el dedo encima."],
 ["no picture this time. keep the link.", "esta vez no salió la imagen. guarda el enlace."],
 ["nothing saved? open the page in your browser.", "¿no se guardó? abre la página en tu navegador."],
 ["cancel · {n}%", "parar · {n}%"],
 ["portrait.mp4", "retrato.mp4"],
 ["portrait.webm", "retrato.webm"],
 ["video without sound", "video sin sonido"],
 ["no video this time. try the link.", "esta vez no salió el video. prueba con el enlace."],
 ["tap to record", "toca y graba"],
 ["part of this link is missing. here's one anyway.", "falta parte del enlace. aquí tienes un ejemplo."],
 ["the link. use copy, or press and hold", "el enlace. toca «copiar» o mantén el dedo encima"],
 ["use copy or press and hold", "toca «copiar» o mantén el dedo encima"],
 ["show the link", "ver enlace"],
 ["copy the link", "copiar enlace"],
 ["link copied ", "enlace copiado "],
 ["a cat", "gato"],
 ["a dog", "perro"],
 ["a rabbit", "conejo"],
 ["a guinea pig", "cobaya"],
 ["a bird", "ave"],
 ["a tortoise", "tortuga"],
 ["a horse", "caballo"],
 ["a fish", "pez"],
 ["Keeper of the Good Chair", "Alteza del Buen Sillón"],
 ["Warden of the Spare Key", "Guardia de la Llave de Repuesto"],
 ["Highness of the Landing", "Alteza de la Escalera"],
 ["Sunbeam Royalty", "Alteza del Rayo de Sol"],
 ["Sovereign of the Sofa", "Majestad del Sofá"],
 ["Majesty of the Windowsill", "Majestad del Alféizar"],
 ["Captain of the Laundry", "Almirante de la Ropa Limpia"],
 ["Inspector of Parcels", "Su Excelencia Postal"],
 ["Sovereign of the Rug", "Majestad de la Alfombra"],
 ["Ambassador to Next Door", "Alteza del Patio Vecino"],
 ["the admiral", "almirante"],
 ["an opera cloak", "capa de ópera"],
 ["a world globe", "globo terráqueo"],
 ["a letter", "carta"],
 ["the sausage", "salchicha"],
 ["bright snow", "nieve"],
 ["ginger red", "naranja"],
 ["warm sand", "arena"],
 ["green moss", "musgo"],
 ["blue lagoon", "turquesa"],
 ["cobalt blue", "cobalto"],
 ["a bright bib", "pechera"],
 ["a blaze", "franja"],
 ["eye mask", "antifaz"],
 ["very dark", "negro"],
 ["long hair", "largo"],
 ["knows just what you did.", "sabe lo que hiciste."],
 ["looking skyward", "mirada al cielo"],
 ["expects a full apology.", "espera una disculpa."],
 ["amber and blue", "ámbar y azul"],
 ["a little shorter for the link, please.", "un poco más corto para que quepa en el enlace."]]),
 L=(s,v={})=>(es&&table.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 put=(q,s)=>$(q).textContent=s,hide=(q,x)=>$(q).hidden=!!x,
 iso=s=>'\u2068'+s+'\u2069',clock=()=>performance.now()/1000,
 {min,max,abs,PI,sin,cos,sqrt,atan2,floor,round}=Math,tau=2*PI,
 clamp=(x,a=0,b=1)=>min(b,max(a,x)),E=x=>clamp(x)**2*(3-2*clamp(x)),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=14,
 species=['a cat','a dog','a rabbit','a guinea pig','a bird','a tortoise','a horse','a fish'],
 colors=['midnight','smoke','silver','bright snow','honey','chestnut','ginger red','chocolate','warm sand','green moss','blue lagoon','cobalt blue','rose','copper'],
 paintbox=['#39343c','#79747a','#aaa8a1','#fff3dc','#e5ad54','#a9582e','#e28a36','#654338','#d8b88e','#899459','#248988','#365d9c','#db8983','#c94d24'],
 patches=['solid','a bright bib','a blaze','one cheek','eye mask','socks','piebald'],
 marks=['plain','stripes','spots'],ears=['both up','both down','one of each'],
 eyes=['amber','green','blue','brown','very dark','amber and blue'],irises=['#d3942f','#86a660','#83b7c8','#8a4a26','#433024'],
 hair=['short hair','long hair'],faces=['knows just what you did.','has never been fed in its life.','asleep, technically.','thinks it’s people.','one thought, going round.','heard a wrapper.','wasn’t on the sofa.','about to sneeze.','expects a full apology.','glad you’re home.'],
 gentle=['attentive','sleeping','at ease','looking skyward','content'],
 looks=['the admiral','duchess','judge','a ruff','a tricorn','an opera cloak','laurel wreath','a very good ribbon','no costume'],
 places=['stormy sea','red curtain','one tree on a hill','the kitchen'],
 props=['a world globe','a letter','half a slipper','the remote control','the sausage','nothing'],
 titles=['Keeper of the Good Chair','Warden of the Spare Key','Highness of the Landing','Sunbeam Royalty','Sovereign of the Sofa','Majesty of the Windowsill','Captain of the Laundry','Inspector of Parcels','Sovereign of the Rug','Ambassador to Next Door'],
 sample=[1,452,0,6,3,2,1,0,1,0,0,0,0,0,0,L('Biscuit, Duke of the Good Chair'),''],
 sizes=[8,14,14,7,3,3,6,2,10,9,4,6,2],
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 word=s=>typeof s==='string'&&s.length<=512&&s===clean(s)&&G.letters(s).length<=40&&
 /[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)
function valid(p){
 return Array.isArray(p)&&p.length===17&&p[0]===1&&Number.isSafeInteger(p[1])&&p[1]>=0&&p[1]<2**32&&
 sizes.every((n,i)=>Number.isInteger(p[i+2])&&p[i+2]>=0&&p[i+2]<n)&&
 (!p[14]||soft.includes(p[10]))&&word(p[15])&&(p[16]===''||word(p[16]))&&G.write(p).length<=4000
}
// All distances inside the canvas of the painting are in a 600 × 720 study.
let c,seed,quick
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const rr=(a,b)=>a+rand()*(b-a),ink='#20141a',ivory='#fff1cd',light='#ffe29a',dark='#39170f',red='#8a1515'
function at(x=0,y=0,r=0,w=1,h=w){c.save();c.translate(x,y);c.rotate(r);c.scale(w,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function path(d){return new Path2D('M'+d)}
function P(f,d,n=0){
 let a=typeof d==='string'?path(d):d
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function line(f,x,y,u,v,n=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=n;c.stroke()}
function ellipse(x,y,w,h=w,r=0){let a=new Path2D();a.ellipse(x,y,w,h,r,0,tau);return a}
function O(f,x,y,w,h=w,r=0,n=0){P(f,ellipse(x,y,w,h,r),n)}
function stops(g,a){a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g}
function grad(x,y,u,v,...f){return stops(c.createLinearGradient(x,y,u,v),f)}
function glow(x,y,r,...f){return stops(c.createRadialGradient(x,y,0,x,y,r),f)}
const metal=(x,w)=>grad(x,0,x+w,0,'#562c13','#d18a33','#fff2a7','#b97127','#6d340d','#e1a552','#502006'),
 mix=(f,b,t)=>'#'+[1,3,5].map(i=>round(parseInt(f.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),
 sun=(f,t=.4)=>mix(f,'#ffedbb',t),shade=(f,t=.55)=>mix(f,'#190e18',t),
 volume=(x,y,r,f)=>glow(x,y,r,sun(f,.43),f,shade(f,.44),shade(f,.86))
function label(s,x,y,n,w,f=ink,style='italic'){
 c.font=style?style+' '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function canvas(w,h){let a=el('canvas');a.width=w;a.height=h;return a}
function draw(g,w,h,paint){
 let old=c;c=g;let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 c.save();c.setTransform(z,0,0,z,(W-w*z)/2,(H-h*z)/2);c.lineJoin=c.lineCap='round'
 c.beginPath();c.rect(0,0,w,h);c.clip()
 try{paint()}finally{c.restore();c=old}
}
function cut(a){at();c.clip(typeof a==='string'?path(a):a)}
function dot(x,y,r){
 O('#371a10',x+1,y+2,r+1);O(glow(x-r*.42,y-r*.51,r*1.55,'#fffdce','#e8ad44','#743108','#f4b75e'),x,y,r)
}
function trim(d,n=5){
 P('#411e0e',d,n+4);P('#a55a15',d,n+1);P('#ffdc76',d,n*.58)
}
function gem(x,y,r,f='#19736b'){
 dot(x,y,r*1.27);O(glow(x+r*.25,y+r*.49,r*1.4,sun(f),f,ink),x,y,r)
 O('#fff8de',x-r*.31,y-r*.38,r*.23,r*.13,-.6)
}
function star(x,y,r){
 at(x,y);for(let i=0;i<8;i++){c.rotate(PI/4);P(i%2?light:'#ca8829','0 0L-3 -7L0 -'+r+'L3 -7Z')}gem(0,0,r*.31,'#ac1718');pop()
}
function tuft(f,x,y,r,h,w=1){
 let u=cos(r)*h,v=sin(r)*h
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+u*.5-v*.12,y+v*.5+u*.12,x+u,y+v)
 c.lineWidth=w;c.strokeStyle=f;c.stroke()
}
function brushField(x,y,w,h,n,f,len=15,dir=0){
 if(quick)n=round(n*.12)
 for(let i=0;i<n;i++)tuft(f[i%f.length],rr(x,x+w),rr(y,y+h),dir+rr(-.3,.3),rr(len*.3,len),rr(.4,3.4))
}
function backdrop(which){
 if(which===0||which===2){
  let sea=which===0
  rect(grad(0,0,0,565,...(sea?['#191d2c','#375363','#acaba0','#f0bc7a']:['#30454c','#81aaa8','#dfc589','#ae7c50'])),0,0,600,720)
  for(let i=0;i<220;i++){
   let y=rr(0,470),x=rr(-150,600)
   O(i%3?'#fff2b414':'#23172c1a',x,y,rr(50,240),rr(4,41),sin(y*.018)*.23-.15)
  }
  brushField(0,0,600,450,2800,['#fff0b91c','#33233719'],65,-.22)
  if(sea){
   rect(grad(0,419,0,565,'#26404a','#537571','#101f2a'),0,419,600,301)
   for(let j=0;j<45;j++){
    let x=rr(-100,590),y=420+j*3.6
    at(x,y,rr(-.14,.14),rr(.45,1.9));P('#132637b5','0 0Q42 -25 67 -11L61 -14Q82 -1 120 0V22H0Z')
    P('#efd9b780','3 0Q42 -25 67 -11L61 -14Q82 -1 107 0',rr(.8,3));pop()
   }
   at(521,420,.14);line(ink,0,0,0,-91,2);P('#e8d0a1','-2 -85Q-12 -54 -43 -20L-2 -28ZM5 -78L25 -27L6 -37Z')
   P('#342128','-44 -16L31 -14L16 0H-25Z');P(red,'0 -92l-22 -5 22 -5Z');pop()
   for(let i=0;i<5;i++){at(40+i*23,308+17*sin(i*4),i*.16-.35,.58+i*.08);P(ink,'-15 -5Q-4 -8 0 1Q4 -8 15 -4',2);pop()}
  }else{
   P('#526052','0 409Q150 301 382 405L600 330V720H0Z')
   P(grad(0,378,0,619,'#aa9a49','#485226','#292521'),'0 436Q329 490 600 367V720H0Z')
   at(521,405)
   P('#412717','-13 0Q3 -35 -8 -73L-37 -111L-5 -83L0 -125L8 -72L44 -109L8 -53L9 0Z')
   for(let i=0;i<480;i++){
    let x=rr(-68,68),y=-109+rr(-1,1)*sqrt(68**2-x*x)*.77
    O(y< -110&&x<26?['#a49246','#716627','#848138'][i%3]:i%2?'#343f24':'#444824',x,y,rr(3,17),rr(2,11))
   }pop()
   brushField(0,414,600,205,1000,['#e6bb6d44','#35211466'],22,-.6)
  }
 }else if(which===1){
  rect('#500814',0,0,600,720)
  for(let i=-1;i<10;i++){
   at(i*74,-10,.07*sin(i*6));rect(grad(0,0,92,0,'#2c0e17','#78131c','#ae3022','#58101a','#230f18'),0,0,92,810);pop()
  }
  for(let i=0;i<4;i++){
   at(0,i*27);P(grad(0,0,0,260,'#430e1a','#af2c1c','#480b19'),'0 0H600V8Q379 213 0 260Z')
   trim('0 260Q379 213 600 8',3);pop()
  }
  brushField(0,0,600,620,2600,['#ec5f2c16','#21071922'],66,1.57)
 }else{
  rect(grad(0,0,600,460,'#b08553','#593820','#30231e'),0,0,600,720)
  for(let x=0;x<600;x+=61)rect('#2212194a',x,0,3,600)
  for(let y of [210,415]){
   for(let i=0;i<7;i++){
    let x=44+i*84
    at(x,y,0,rr(.65,1));O(volume(-24,-51,94,i%2?'#b96532':'#e9c78c'),0,-44,41,48)
    rect('#533523',-23,-101,46,26);O(metal(-29,58),0,-101,29,7)
    for(let j=-52;j<-25;j+=12)line('#44221a',-37,j,37,j,2)
    pop()
   }
   rect('#251115',0,y,600,27);rect('#af6b3a',0,y,600,6)
  }
  at(518,63);rect('#231716',-6,-44,12,186,5);O(volume(-22,104,99,'#bc5c22'),0,132,62)
  O(metal(-52,100),0,132,54);O(volume(-18,124,88,'#8a461f'),0,132,47);pop()
 }
 rect(glow(164,265,542,'#ebb64f00','#23101b33','#110815b0'),0,0,600,720)
}


// Strokes radiate from the bridge of the nose. Their direction changes round the eyes.
function fur(f,x,y,w,h,long,n=1300){
 if(quick)n=round(n*.08)
 for(let i=0;i<n;i++){
  let a=rr(0,tau),m=sqrt(rand()),u=w*m*cos(a),v=h*m*sin(a)
  let d=atan2(v+14,u)+rr(-.16,.16),len=rr(2,7)+m**3*(long?rr(9,29):rr(0,4))
  tuft(i%4===0?'#ffdf9740':i%3===0?'#27141c50':i%2?shade(f,.35)+'55':sun(f,.36)+'55',x+u,y+v,d+sin(3*a)*.18,len,rr(.35,1.7))
 }
}
function marking(p,f,w,h){
 let j=p[5],u=w/150,v=h/139
 at(0,0,0,u,v)
 if(j===1)P(f,'-46 155Q-48 75 -6 53Q33 78 56 155Z')
 if(j===2)P(f,'-56 131Q-62 83 -26 38C-3 -18 -22 -97 4 -152C15 -82 15 -35 39 33Q53 56 78 124Z')
 if(j===3)P(f,'-155 -152L-38 -126Q-76 -67 -24 -24Q18 44 -93 85L-175 93Z')
 if(j===4)for(let s of [-1,1])O(f,s*76,-1,74,55,-s*.31)
 if(j===6)for(let [x,y,a,b] of [[-73,-79,95,74],[95,46,72,83],[-104,87,49,59],[69,-109,36,48]])O(f,x,y,a,b,.27)
 if(p[6]===1){
  let m=shade(paintbox[p[3]],.73)
  for(let s of [-1,1]){
   at(0,0,0,s,1)
   for(let i=0;i<4;i++){at(12+i*30,-132+i*7,.1+i*.085);P(m,'-15 -24Q-7 34 9 61Q14 78 16 85Q5 43 18 -23Z');pop()}
   for(let i=0;i<4;i++){at(149,4+i*27,-.24+i*.18);P(m,'19 -16Q-23 -4 -80 6Q-32 6 16 18Z');pop()}
   pop()
  }
 }else if(p[6]===2){
  let saved=seed;seed=p[1]||1
  for(let i=0;i<46;i++)O(shade(f,.7),rr(-145,145),rr(-143,131),rr(3,20),rr(3,16),rr(0,3))
  seed=saved
 }
 pop()
}
function ear(p,s,b,f){
 let a=p[2],flop=p[7]===1||p[7]===2&&s===1,base=shade(f,.24)
 let shape=a===0?'4 14Q-28 -61 2 -164Q10 -182 79 -76L95 -9Z':
 a===1?'0 12Q-42 -82 -12 -161Q6 -169 95 -32L84 13Z':
 a===2?'0 12C-25 -67 -34 -230 7 -240C47 -257 80 -135 42 23Z':
 a===6?'0 19Q-50 -89 0 -134Q49 -74 38 16Z':'-24 15C-75 -70 -10 -117 55 -66Q82 -43 64 12Z'
 let inner=a===2?'9 -19Q-8 -193 8 -221Q51 -186 28 -11Z':a===6?'1 6Q-25 -63 1 -113Q27 -70 22 5Z':a===3?'-16 7Q-54 -58 -10 -68Q40 -66 39 0Z':'10 -2Q-9 -62 5 -136Q47 -87 73 -15Z'
 if(flop){
  shape=a===2?'0 -17C83 -83 139 196 67 186Q19 175 2 80Z':a===0?'0 -50Q87 -66 114 38Q66 26 6 57Z':a===6?'0 -27Q96 -66 101 -56Q88 -15 27 18Z':'-22 -50C44 -99 119 109 61 142Q4 169 -4 66Z'
  inner=a===0?'21 -33Q65 -29 93 23Q42 9 21 -33Z':a===6?'15 -12Q49 -39 86 -51Q56 -8 15 -12Z':'9 -22Q65 -10 60 122Q22 98 9 -22Z'
 }
 if(a===2&&flop){
  shape='-15 -15C33 -92 117 159 61 222C13 249 4 149 1 83Q2 25 -15 -15Z'
  inner='4 -7C43 16 77 143 49 197Q20 167 20 97Q18 40 4 -7Z'
 }
 at(s*(a===6?49:a===2?(flop?97:51):a===3?115:111),a===1?-68:a===6?-100:a===2?-82:-56,flop?0:s*(a===2?.34:a===6?.13:-.16),s,a===2&&!flop?.78:a===3&&flop?.59:1)
 P(ink,shape,6);P(volume(16,-59,flop?211:169,f),shape)
 P(grad(0,-150,0,60,'#ebb089','#87493e',shade(base,.83)),inner)
 cut(shape);brushField(-50,-242,176,413,850,['#ffdcab38','#29101a55'],27,1.25);pop()
 P(sun(f,.35)+'a0',shape,2.6)
 if(!flop&&a<2)for(let i=0;i<125;i++)tuft(i%2?'#ffeec090':'#fad5a36b',rr(-2,20),rr(-69,-23),rr(-1.2,-.23),rr(11,56),rr(.6,1.9))
 pop()
}
// The lower lid, pupil and line of sight move independently.
function eye(s,x,y,z,p,f,m){
 let [tilt,open,dx,dy,pupil]=[
 [.26,.74,-4,0,.62],[-.24,1.12,0,-4,1.12],[.01,0,0,0,1],[-.07,.77,-6,-3,.82],
 [0,1.09,1,1,.49],[-.16,1,-4,-5,1],[.17,.83,7,-1,.98],[.13,.22,1,-1,.7],
 [.31,.52,0,1,.62],[-.15,.89,-1,2,1.1]][m]
 if(p[14]){
  ;[tilt,open,dx,dy,pupil]=[
   [-.03,.93,0,-2,1],[0,0,0,0,1],[-.04,.78,-1,0,.96],
   [-.06,.94,1,-8,.94],[-.07,.71,0,1,1.02]
  ][soft.indexOf(m)]
 }
 let col=irises[p[8]===5?(s===1?2:0):p[8]],cat=p[2]===0
 at(x,y,-s*tilt,z)
 O(glow(0,0,47,'#190f18','#241318ab','#14080900'),0,0,48,43)
 P(sun(f,.48),' -31 6Q-8 42 31 4',4)
 if(open){
  let d='-30 1Q-8 '+(-47*open)+' 30 -4Q7 '+(49*open)+' -30 1Z'
  P(ink,d,6);cut(d)
  rect('#cca276',-34,-35,68,70)
  at(dx,dy)
  O('#230e12',0,0,28,29)
  O(glow(4,9,29,sun(col,.72),col,shade(col,.82)),0,0,25,27)
  for(let j=0;j<96;j++){
   let a=j*tau/96,r=rr(14,23)
   line(j%2?'#f9d47d5c':'#16091270',r*cos(a),r*sin(a),24*cos(a),25*sin(a),rr(.4,1.2))
  }
  O('#090913',0,0,(cat?12:17)*pupil,cat?22:19*pupil)
  O('#b9e8f349',-5,-8,17,7,-.22)
  rect(grad(0,-28,0,8,'#0c0713cd','#11091100'),-40,-40,80,75)
  O('#fffae6',-9,-8,5,3.5,-.6);O(ivory,-2,-10,1.6);O('#fff1bea6',11,11,2.2)
  pop();pop()
  P('#100e12','-31 1Q-8 '+(-47*open)+' 32 -5',4)
 }else P('#1d0c0d','-31 -3Q-7 16 31 -4',5)
 for(let i=0;i<66;i++){
  let u=rr(-33,33)
  tuft(i%3===0?'#2e161a8a':sun(f,.48)+'80',u,-23-9*cos(u*.052)+rr(-5,5),s>0?-.43:3.6,rr(6,19),rr(.6,2))
 }
 pop()
}
function muzzle(a,f,m){
 let dog=a===1,bunny=a===2||a===3,y=dog?54:49,w=dog?60:bunny?36:44
 at(0,y)
 O('#26151a80',4,35,w*1.87,57)
 O(volume(-17,30,72,f),0,54,w,38)
 if(m===9||m===7){
  O('#2c1115',0,48,33,26);O(volume(-6,51,45,'#c96769'),0,65,20,24)
  P('#8c4141','0 42Q-4 57 0 70',1.3)
 }
 for(let s of [-1,1]){
  let x=s*w*.64
  O(volume(x-w*.44,5,w*1.44,sun(f,.21)),x,15,w,w*.77,s*.3)
  fur(f,x,15,w*.84,w*.58,0,280)
  for(let i=0;i<16;i++)O('#2817219e',x+s*rr(7,w*.68),rr(6,31),rr(.6,1.8))
  at(0,0,0,s,1)
  P('#291216','0 4V36Q16 54 43 '+(m===9?19:m===8?52:37),2.8)
  if(!dog)for(let i=0;i<10;i++){
   let x=rr(31,49),v=rr(12,31),d=''+x+' '+v+'Q110 '+rr(-16,57)+' '+rr(120,210)+' '+rr(-36,110)
   P('#39241866',d,1.9);P('#fff0ccbd',d,.88)
  }
  pop()
 }
 if(a===2){
  P(volume(-5,-5,27,'#c47a73'),'-18 -6Q-11 -12 0 -5Q10 -12 18 -6L0 10Z')
  P('#492022','-16 -5Q-4 -2 0 9Q5 -2 16 -5M0 9V28',3)
  pop();pop();return
 }
 at(0,dog?-4:0,0,dog?1.64:bunny?.75:1)
 let d='-26 -8Q-26 -20 0 -17Q28 -20 26 -7Q23 5 1 17Q-19 7 -26 -8Z'
 P(ink,d,3);P(volume(-11,-15,38,dog?'#383036':'#ba6e68'),d)
 for(let s of [-1,1])O('#211217',s*13,-1,8,4,-s*.54)
 P('#ffedc296','-19 -11Q-9 -16 3 -13',2.4);line(ink,0,6,0,21,1.8)
 pop();pop()
}
function head(p){
 let a=p[2],f=paintbox[p[3]],b=paintbox[p[4]],long=furry(p)&&p[9],m=p[10],
 w=[147,139,119,150,130,123,99,152][a],h=[131,147,139,137,142,124,150,143][a]
 let mammal=a<=3||a===6
 at(300,a===6?253:a===2?294:264,[.05,-.08,.1,-.09,.145,-.025,-.14,.08][m%8],a===6?.91:1)
 if(mammal)for(let s of [-1,1])if(!(p[7]===1||p[7]===2&&s===1))ear(p,s,b,p[5]===6&&s===1?b:f)
 if(a===7)for(let j of [-1,1]){
  at(j*98,50,j*.15,j,1);P(volume(30,9,150,b),'0 0Q85 -25 131 -78Q153 8 104 71L0 55Z')
  for(let i=0;i<17;i++)P(sun(b,.38),'0 '+i*3+'Q62 7 130 '+(-76+8*i),1.3)
  pop()
 }
 if(a===4){
  for(let j=-3;j<=3;j++){
   at(j*17,-92,j*.14,.84)
   P(volume(-13,-52,113,j%2?b:f),'-17 5Q-42 -75 30 -125Q3 -72 23 11Z')
   P('#ffefbe73','0 0Q-13 -59 20 -106',2);pop()
  }
 }
 if(a===7){
  for(let j=0;j<11;j++){
   at(j*9-54,-87,rr(-.4,.2),1)
   P(volume(5,-70,105,j%4===1?b:f),'0 25Q-30 -65 23 -118Q4 -68 38 5Z');pop()
  }
 }
 let shape=a===6?path('-83 -84Q-64 -156 1 -149Q80 -148 96 -47Q87 20 71 91L85 150Q61 211 0 200Q-81 200 -83 148L-67 90Q-106 8 -83 -84Z'):ellipse(0,0,w,h)
 O('#140a14a6',9,19,w+5,h+5)
 P(volume(-w*.51,-h*.55,w*1.85,f),shape)
 cut(shape)
 marking(p,b,w,h)
 rect(glow(-w*.61,-h*.52,w*1.85,'#ffcf654d','#fff1b600','#220e157a','#130d1bd6'),-200,-210,400,430)
 if(a===5||a===7){
  for(let y=-158;y<165;y+=18)for(let x=-165;x<160;x+=22){
   at(x+((y+158)%36?11:0),y,rr(-.14,.14))
   if(a===5){P('#170f1a52','-11 -4L-3 -11L9 -5L9 6L0 11L-11 5Z',2);P('#ffeb994a','-9 3L-9 -3L-1 -8',2)}
   else{P('#27112755','-14 0Q0 21 14 0',2);P('#ffda866a','-12 -2Q-5 11 8 4',2)}
   pop()
  }
 }else{
  brushField(-165,-149,330,360,3100,['#fff7d224','#3c140f26'],24,1.63)
 }
 pop()
 if(a===4){
  for(let s of [-1,1]){
   at(0,0,0,s,1)
   O(volume(61,-21,94,sun(b,.48)),65,2,51,54,.24)
   for(let i=0;i<4;i++)P(shade(f,.4),'37 '+(18+i*6)+'q34 12 62 -4',1.5)
   pop()
  }
  cut(shape)
  for(let j=0;j<6;j++)for(let i=-6;i<=6;i++){
   at(18*i+9*(j%2),61+j*16,-i*.085)
   P(i%3?shade(f,.21):shade(b,.22),'-12 -8Q-7 14 0 16Q9 10 12 -8',2)
   P(sun(f,.45),'0 -7V9',1.2);pop()
  }
  pop()
 }
 if(mammal){
  fur(f,0,0,w,h,long,5500)
  for(let i=0;i<(quick?186:long?1950:690);i++){
   let t=rr(-PI,PI),x=w*cos(t),y=h*sin(t),shine=x+y<0
   tuft(i%4===0?sun(f,shine?.65:.17)+'a3':shade(f,shine?.32:.68)+'77',x*.93,y*.93,t+.35*cos(t),rr(5,long?45:15),rr(.4,1.9))
  }
 }
 if(mammal)for(let s of [-1,1])if(p[7]===1||p[7]===2&&s===1)ear(p,s,b,p[5]===6&&s===1?b:f)
 if(a===6){
  for(let i=0;i<320;i++){
   let x=rr(-79,78)
   P(i%3===0?sun(f,.2)+'bc':shade(f,.79)+'db',x+' -139Q'+(x-31)+' -102 '+(x-39)+' '+rr(-106,-38),rr(.5,3))
  }
  O(volume(-45,101,169,shade(f,.25)),0,139,84,64)
  for(let j of [-1,1]){
   O('#27161a',j*46,143,15,25,-j*.32)
   O('#0f0c11',j*48,140,10,17,-j*.32)
  }
  P(ink,'-55 173Q1 189 56 171',3)
 }
 let offset=[63,64,61,79,65,68,66,86][a]
 for(let s of [-1,1])eye(s,s*offset,a===6?-24:-4,[1.13,.95,1.02,.86,1.18,.9,.73,1.3][a],p,f,m)
 if(a<4)muzzle(a,p[5]===2||p[5]===1?b:f,p[14]?3:m)
 if(a===4){
  P('#341d22','-38 36Q3 119 37 29Z')
  P(volume(-22,12,99,'#e79f36'),'-48 33Q-42 -12 3 -7Q46 -4 48 36Q8 32 17 94Q-13 84 -20 59Z')
  P('#ffe19b','-27 12Q-9 0 1 3',3)
  for(let s of [-1,1])O(ink,s*17,15,4,2.8,s*.35)
 }
 if(a===5||a===7){
  O(volume(-15,8,94,sun(f,.28)),0,48,67,40)
  for(let s of [-1,1])O(ink,12*s,20,4,3)
  let d='-61 46Q-9 '+(p[14]?60:m===9?104:m===8?22:65)+' 61 45'
  P(a===7?shade(b,.3):shade(f),d,a===7?24:6);P('#311b18',d,4)
  if(!p[14]&&(m===7||m===1))O(ink,0,56,18,13)
 }
 pop()
}


function dress(p){
 let n=p[11],f=paintbox[p[3]],a=p[2],coat=n===0?'#203251':n===1?'#235754':n===2?'#32252a':'#7d1526',open=n===3||n===6||n===7||n===4||n===8
 let suit='66 755Q74 516 114 470Q137 435 211 414L211 317H390L394 411Q489 441 515 498L561 760Z'
 P(volume(151,435,421,open?f:coat),suit)
 cut(suit)
 if(open){
  at(300,465,0,1.42,1.96)
  if(p[5]===1)P(paintbox[p[4]],'-61 -60Q-75 -7 -47 13L-52 1Q-45 34 -21 45L-25 37L0 74L26 35L22 48Q52 25 55 -6L48 4Q68 -30 57 -60Z')
  marking(p[5]===1?{...p,5:0}:p,paintbox[p[4]],150,150);pop()
  if(a<=3||a===6)fur(f,300,406,192,316,p[9],5700)
  else for(let j=0;j<13;j++)for(let i=-6;i<=6;i++){
   at(300+i*36+(j%2)*18,408+j*22)
   P('#180c1d66','-18 0Q0 46 18 0',3);P('#ffef9960','-15 -3Q0 32 15 -3',2);pop()
  }
 }else{
  brushField(69,420,500,300,3500,['#ffe7a50f','#0f05192a'],48,1.8)
  for(let s of [-1,1]){
   at(300,400,0,s,1)
   for(let i=0;i<5;i++)P(grad(126,120,199,161,'#0c081343','#fed38318','#15071491'),(71+i*16)+' 87Q'+(134+i*13)+' 223 '+(115+i*24)+' 346',17)
   pop()
  }
 }
 pop()
 if(a===5)for(let s of [-1,1]){
  at(300,500,0,s,1)
  let shell='66 -141C208 -158 298 -54 275 172L186 144Q199 -83 66 -141Z'
  P(volume(146,-118,253,'#967239'),shell)
  cut(shell)
  for(let i=0;i<6;i++){
   at(209-4*(i-3)**2,-100+i*51,-.33+.08*i)
   P(i%2?'#473321':'#594024','-48 -17L2 -28L48 -9L39 18L-8 27L-50 12Z',5)
   P('#cca954','-39 -12L2 -22L34 -8',2)
   O('#e2b35365',0,0,26,11,.06,3);pop()
  }
  pop()
  P('#352318','66 -141C208 -158 298 -54 275 172',10)
  P('#d3ae62','66 -141C208 -158 298 -54 275 172',4)
  pop()
 }
 if(n===0||n===4){
  if(n===4){
   for(let j of [-1,1]){
    at(300,442,0,j,1)
    P(volume(77,3,137,'#1c3c39'),'2 6L80 -49L191 27L104 61L120 91L7 226Z')
    trim('80 -49L188 26L102 61L118 91L10 218');pop()
   }
  }
  P(grad(0,446,0,560,ivory,'#926547'),'186 367L326 624L419 368Z')
  for(let i=0;i<4;i++)P(volume(263,434+i*33,86,'#f8ead4'),'248 '+(413+i*33)+'q48 12 104 0l-8 51q-54 -22 -88 0Z')
  for(let j of [-1,1]){
   at(300,396,0,j,1)
   P(grad(0,4,96,171,'#210d1a','#b62b24','#6a1118'),'0 -4L107 -46L153 60L95 78L72 62L6 231Z')
   trim('4 226L72 61L94 76L151 58L106 -45',8)
   trim('11 158L56 48L1 12',3)
   for(let i=0;i<4;i++)dot(116-i*14,103+i*42,9)
   if(!n){
    at(153,76,.32)
    for(let i=-63;i<=63;i+=6){
     let h=rr(46,75)
     P('#391612',i+' 0q8 21 1 '+h,8);P(i%4?light:'#da902b',i+' 0q8 20 0 '+h,4);dot(i,h,3.2)
    }
    O(metal(-76,152),0,0,78,23);O('#8e4418',0,1,66,13);O(metal(-64,129),0,-2,63,12)
    trim('-73 9Q0 36 73 9',4);pop()
   }
   pop()
  }
  if(!n){P(grad(167,490,206,540,'#631014','#bd2722','#7e1115'),'137 457L179 435L490 678L436 712Z')
   trim('137 457L436 712',2);star(402,568,42)}
 }else if(n===5){
  P(volume(207,435,238,'#241c2d'),'140 415L207 362H399L460 418L373 756H236Z')
  for(let s of [-1,1]){
   at(300,411,0,s,1);let d='0 78Q178 51 193 -136Q51 -81 0 4Z'
   P(volume(85,-26,195,'#a22421'),d);trim('0 78Q178 51 193 -136Q51 -81 0 4',6)
   trim('11 84Q81 199 154 308',4);pop()
  }
  gem(300,485,23)
 }else if(n===1){
  P(volume(194,403,260,'#fff0cc'),'160 422Q303 588 446 422L411 371H189Z')
  for(let j of [0,1,2])for(let i=-15;i<=15;i++){
   let a=i/15
   O(volume(300+143*a-3,470+22*j-57*a*a-4,15,'#fff2d3'),300+143*a,470+22*j-57*a*a,6.5)
  }
  star(300,530,33)
  for(let i of [-1,1])for(let j=0;j<8;j++)star(300+i*(153-j*10),467+25*j,8)
 }else if(n===2){
  for(let s of [-1,1]){
   at(300,386,0,s,1)
   P(grad(5,0,80,243,'#d6ac71','#fff5de','#ba9864'),'2 29H68L80 228L1 235Z')
   for(let i=0;i<5;i++)line('#63422439',6+i*13,34,10+i*15,219,2)
   P(volume(137,5,181,ivory),'77 -15L148 37L174 167L122 238L96 74Z')
   for(let i=0;i<15;i++)O(ink,rr(120,149),rr(55,184),2,6,.3)
   pop()
  }
 }else if(n===3){
  for(let i=-23;i<=23;i++){
   let t=PI*i/46
   at(300+189*sin(t),385+101*cos(t),-t,1,.81)
   P(grad(-19,0,19,0,'#755438','#ffe9b3','#e4ca97','#71513b'),' -11 -78Q-16 17 -24 46Q-12 73 25 53L15 -78Z')
   O('#634222',0,46,21,10);O('#f7edcc',0,45,15,7,0,3)
   pop()
  }
 }else if(n===7){
  P('#50101b','165 368Q276 472 432 363L437 402Q293 509 152 403Z')
  for(let i of [-1,1]){
   at(302,450,0,i,1)
   P(grad(0,-9,60,158,'#ff6741','#8a101b','#390d1a'),'0 10Q42 68 39 181L62 149L101 161L20 5Z')
   P(grad(0,-51,0,58,'#ef6c39','#8a101a','#370c1a','#b52620'),'0 0Q128 -85 124 -21L115 35Q108 66 0 23Z')
   P('#e45932','13 12Q99 -15 109 -2',4);pop()
  }
  gem(302,461,24,'#aa1727')
 }
}
function hat(p){
 let n=p[11],a=p[2]
 at(300,a===6?125:a===2?183:143,-.105)
 if(n===4){
  P(volume(-61,-28,213,'#2c2530'),'-157 23Q-123 -6 -78 -13Q-43 -96 41 -87Q78 -81 118 -19L178 -24L140 36L-61 47Z')
  let d='-198 -69Q-92 -20 -24 -44Q54 -68 207 -75L137 29Q-42 67 -153 22Z'
  P(grad(0,-70,0,46,'#65503c','#251d26','#100e15'),d);trim(d,8)
  trim('-184 -53Q-90 -12 23 -43L194 -65',2)
  star(90,-18,37)
 }else if(n===1){
  P(metal(-114,227),'-103 12L-133 -58L-66 -27L-54 -88L-14 -37L0 -102L44 -41L78 -77L83 -20L131 -52L103 12Z')
  trim('-103 10Q0 47 103 10',14)
  for(let j=-3;j<=3;j++)gem(j*31,22-1.6*j*j,9,j%2?'#ba1a22':'#127572')
  for(let [x,y] of [[-133,-58],[-54,-88],[0,-102],[78,-77],[131,-52]])dot(x,y,8)
 }else if(n===6){
  for(let j of [-1,1]){
   at(0,0,0,j,1);trim('10 -22Q143 -38 159 116',3)
   for(let i=0;i<9;i++){
    let t=i*.176
    for(let s of [-1,1]){
     at(151*cos(t),129-149*sin(t),-t+.55*s)
     P(grad(-19,0,16,0,'#372711','#e7bc5e','#655621'),'0 0Q-32 -49 -4 -72Q21 -39 0 0Z')
     line('#fff6b784',0,0,-5,-61,1.6);pop()
    }
    dot(149*cos(t),129-149*sin(t),4)
   }pop()
  }
 }
 pop()
}
function object(p){
 let n=p[13],a=p[2]
 rect(grad(0,635,0,720,'#361a12','#95512b','#381611','#29120f'),0,641,600,79)
 brushField(0,641,600,78,530,['#c0833f38','#260f118a'],68,0)
 if(n===5&&p[5]!==5)return
 if(n!==5){
 O('#1b0d15ba',338,668,237,29,.01)
 at(259,627,-.08)
 if(n===0){
  at(0,-3,-.25)
  O('#3a180e',0,0,92,92,0,9);O('#daa448',0,0,92,92,0,3)
  rect(metal(-15,30),-15,-104,30,207)
  O(volume(-34,-46,152,'#206475'),0,0,83)
  cut(ellipse(0,0,83))
  P('#cfa25b','-36 -75L-28 -44L-52 -24L-36 -2L-14 1L0 35L23 69L32 31L49 -9L27 -23L7 -18L-14 -48L18 -54L43 -84ZM56 -55L39 -41L63 -23L71 10L90 6L81 -53Z')
  for(let i=0;i<400;i++)O('#fcd78490',rr(-50,28),rr(-61,10),rr(.3,2))
  for(let i of [24,54,76])O('#ffd57b9a',0,0,i,84,0,1)
  for(let i=-64;i<80;i+=26)line('#ffdc8a88',-84,i,84,i,1)
  rect(glow(-47,-38,135,'#ffffd13b','#2a182100','#210e12a8'),-85,-85,170,170)
  pop();pop()
 }else if(n===1){
  rect(grad(0,-46,0,54,ivory,'#cca369'),-140,-54,293,112)
  P('#86522c','-139 -54L9 24L153 -54M-140 58L-32 3M153 58L51 0',2)
  O(volume(-6,4,37,'#ad161a'),9,16,24,21);P('#d4653a','-1 18q18 -23 18 -6t-18 10',2)
 }else if(n===2){
  P(volume(-70,-8,202,'#915237'),'-153 16Q-163 -53 -65 -61Q-13 -70 21 -14L64 -25L49 -12L100 -22L78 6L103 26L-127 36Z')
  trim('-151 18L86 33',4)
  for(let i=0;i<230;i++)tuft(ivory+'be',rr(-28,42),rr(-42,0),-.5,rr(5,29))
 }else if(n===3){
  at(0,0,.19);rect('#0b0811',-157,-40,299,85,17);rect(grad(0,-47,0,46,'#6d6963','#22212a','#141119'),-155,-47,293,81,15)
  for(let i=0;i<11;i++)for(let j=0;j<3;j++)O(!i&&!j?'#bf3828':i===3?'#ada793':'#100d12',-137+i*21,-30+j*23,7,8)
  pop()
 }else{
  P('#380e0c','-115 -27Q-10 43 114 -8',70);P(grad(0,-55,0,49,'#551612','#b3411b','#f3914e','#8c2413','#371016'),'-116 -30Q-10 39 113 -10',65)
  P('#fdbd75','-116 -42Q-16 16 96 -22',3);P('#924220','-148 -42l-20 -24 -8 25Z')
 }
 pop()
 }
 let f=p[5]===5||p[5]===6?paintbox[p[4]]:paintbox[p[3]]
 at(n?366:330,n===5?623:n?592:558,.24,a===6?1.12:1)
 let sleeve=[0,1,2,5].includes(p[11]),color=sleeve?['#1d2e50','#164c42','#251b24',0,0,'#881a1f'][p[11]]:f
 P(volume(87,-76,181,color),'8 -43Q55 -154 113 -146Q173 -130 141 -35Q114 7 25 27Z')
 if(sleeve){
  for(let i=0;i<3;i++)trim((16+9*i)+' -76q48 12 47 78',4)
  for(let i=0;i<3;i++)dot(70+14*i,-45-i*9,5)
 }

 if(a===6){
  P(volume(-32,-70,137,f),'-40 0Q-40 -54 16 -68L83 -27L40 14Z')
  P(volume(-19,-2,85,'#553432'),'-40 -1Q-55 13 -55 48Q0 61 52 48L40 -4Z')
 }else if(a===7||a===4){
  P(volume(0,-21,129,f),'21 -98Q97 -52 19 47Q-7 48 -75 24Z')
  for(let i=0;i<8;i++)P(sun(f,.35),'24 -59Q28 4 '+(-72+i*13)+' '+(19+2*i),3)
 }else{
  O(volume(-22,-41,116,f),0,-16,62,64)
  for(let j=-1;j<=1;j++){
   O(volume(j*32-11,6,63,f),j*32,19-abs(j)*6,25,34)
   if(a!==5)fur(f,j*32,12,20,23,0,130)
   else O('#4a351e',j*32,33,7,16)
  }
 }
 pop()
}


function feather(x,y,r,z){
 at(x,y,r,z)
 for(let i=0;i<80;i++){
  let y=-i*2.4
  for(let k of [-1,1]){
   let u=sin(i*PI/91)*41
   P(i%3?'#668149':'#d3a251','0 '+y+'q'+k*u+' -7 '+k*u*.94+' -42',1.6)
  }
 }
 P('#ebbe6b','-7 22Q8 -30 0 -184',3)
 for(let [w,f] of [[45,'#154332'],[39,'#8e9e36'],[34,'#db832d'],[27,'#18aba4'],[20,'#124978'],[14,'#18122d']])O(f,0,-187+w*.35,w,w*1.28)
 O('#ffe9bb',-9,-193,4,8,.41);pop()
}
function signature(p){
 let i=p[1]%6,x=i%2?552:48,y=[126,131,316,309,562,557][i]+((p[1]>>>5)%35)-17+22*sin((p[1]-452)*.13)
 at(x,y,(i%2?-.18:.18)+sin(p[1])*.15)
 if(i<2)feather(0,31,.14,.34)
 else if(i<4){
  O('#412515',0,0,32,49);O(metal(-31,62),0,0,30,47)
  O('#18344a',0,0,24,41);O('#147362',4,8,21,32,-.28);O(ivory,1,0,14,11);O('#b67628',1,0,9);O(ink,-2,1,6);O(ivory,-4,-1,2)
  P('#d2f0e85d','-19 0L8 -36M-16 9L17 -24',3)
 }else{
  for(let j=-3;j<=3;j++)feather(0,19,j*.3,.18)
  P('#095481','0 22Q17 -4 4 -13',8);O('#146983',4,-13,7);O(ivory,6,-14,3);P('#efaf4f','10 -13l9 4 -10 1Z')
  line('#381614',-6,19,-3,31,2);line('#381614',3,19,6,31,2)
 }
 pop()
}
// Pick pigment back up from the underpainting. The last passes use shorter bristles.
let weave
function oil(strength){
 let W=c.canvas.width,H=c.canvas.height,a=canvas(600,720),g=a.getContext('2d')
 g.drawImage(c.canvas,0,0,600,720)
 let pixels=g.getImageData(0,0,600,720).data
 a.width=a.height=1
 for(let pass=0;pass<2;pass++){
  let count=(pass?18000:8400)*strength
  for(let i=0;i<count;i++){
   let x=rand()*600,y=rand()*720,d=(floor(y)*600+floor(x))*4,q=round(rr(-19,19))
   let color='rgb('+clamp(pixels[d]+q,0,255)+','+clamp(pixels[d+1]+q,0,255)+','+clamp(pixels[d+2]+q*.8,0,255)+')'
   let face=x>131&&x<469&&y>154&&y<404
   let t=(face?atan2(y-251,x-304):.5*sin(x*.03+y*.02)+.65*cos(y*.024)+.78)+rr(-.45,.45)
   let len=(pass?rr(3,11):rr(6,24))*(face?.58:1),u=cos(t)*len/2,v=sin(t)*len/2
   c.globalAlpha=pass?.38:.23;line(color,x-u,y-v,x+u,y+v,len*rr(.09,.33))
   if(i%3===0){c.globalAlpha=.09;line(q>0?'#ffeabc':'#1e1218',x-u,y-v+1,x+u,y+v+1,.63)}
  }
 }
 c.globalAlpha=1
 let savedSeed=seed
 if(!weave){
  seed=925617
  weave=canvas(192,192)
  let g=weave.getContext('2d'),m=g.createImageData(192,192)
  for(let i=0;i<m.data.length;i+=4){
   let f=rr(-1,1)*.8+.36*sin((i/4%192)*PI*.5)+.31*cos(floor(i/768)*PI*.5)
   m.data[i]=m.data[i+1]=m.data[i+2]=f>0?255:11;m.data[i+3]=abs(f)*37
  }
  g.putImageData(m,0,0)
 }
 seed=savedSeed;at(0,0,0,.44);rect(c.createPattern(weave,'repeat'),0,0,1400,1660);pop()
 function crack(x,y,d,n){
  for(let i=0;i<n;i++){
   d+=rr(-.56,.56)
   let u=x+cos(d)*rr(1,10),v=y+sin(d)*rr(1,9)
   line('#2b0c1748',x,y,u,v,.56);line('#f7cb8133',x+.46,y+.7,u+.46,v+.7,.47)
   if(i%7===3&&n>8)crack(u,v,d+1.4,7)
   x=u;y=v
  }
 }
 for(let j=0;j<56;j++)crack(rr(0,600),rr(0,720),rr(0,6),17)
 rect(glow(208,249,507,'#ffbb4a06','#b9681c0d','#290f1249','#120815cc'),0,0,600,720)
}
function portrait(p,z=2,quality=1){
 let a=canvas(600*z,720*z)
 draw(a.getContext('2d'),600,720,()=>{
  quick=quality===0;seed=p[1]||1;backdrop(p[12]);dress(p);head(p);hat(p);object(p)
  if(!p[14])signature(p)
  if(quality)oil(quality)
 })
 return a
}


// Gilding, intaglio and a reading lamp. The plaque is the only inscription.
function shell(x,y,r,z){
 at(x,y,r,z)
 for(let i=-4;i<=4;i++){
  at(0,0,i*.298)
  P('#593114','0 0Q-12 -17 -3 -29Q10 -30 1 0')
  P(metal(-7,14),'0 0Q-10 -20 -3 -28Q8 -28 1 0')
  pop()
 }
 dot(0,0,7);pop()
}
function frame(x,y,w,h,r=54,fine=true){
 at(x,y,0,r/54)
 let u=w*54/r,v=h*54/r
 rect('#150908',-55,-55,u+110,v+110)
 for(let i=0;i<4;i++){
  let len=i%2?v:u
  at(i===1||i===2?u:0,i>1?v:0,i*PI/2)
  cut('0 0L-54 -54H'+(len+54)+'L'+len+' 0Z')
  rect(grad(0,-55,0,1,'#4e210d','#c2792c','#ffe8a4','#7c3b11','#3a1c0b','#aa6a28','#8e4418','#603011','#eda245','#fff3b0','#ad5d1f','#48220e','#d0933d','#58321b'),-57,-55,len+114,57)
  if(fine){
   for(let j=2;j<len;j+=11)dot(j,-9,3.1)
   for(let j=0;j<len;j+=28){
    at(j,-30)
    P('#3c1e0c','-12 -3Q9 15 17 -3Q21 -9 10 -8Q4 -7 5 -3',5)
    P('#eeb558','-13 -5Q9 11 16 -4Q19 -10 10 -9Q4 -7 5 -4',2.3)
    P('#fad67f','-10 -9Q-5 -2 2 -2Q6 -8 -10 -9Z');pop()
   }
   for(let j of [-46,-17,-4])line('#ffd27ab5',-60,j,len+60,j,1.4)
  }
  if(i===1||i===2)rect('#32110b3c',-60,-55,len+120,56)
  pop()
  if(fine)shell(-14,-14,-PI/4,1.35)
  pop()
 }
 if(fine){shell(u/2,-21,0,1.15);shell(u/2,v+21,PI,1.15)}
 pop()
}
function plaque(name,x,y,w=628,h=93){
 at(x,y)
 rect('#24100c99',-w/2+4,4-h/2,w,h,7)
 rect('#492411',-w/2,-h/2,w,h,6)
 rect(grad(-w/2,-45,w/2,40,'#784719','#e0af5a','#fff2ad','#d49c4f','#f2cc7a','#89521b'),3-w/2,3-h/2,w-6,h-6,4)
 c.strokeStyle='#6e381b';c.lineWidth=1.5;c.strokeRect(10-w/2,9-h/2,w-20,h-18)
 for(let s of [-1,1]){dot(s*(w/2-24),0,5);line(dark,s*(w/2-24)-3,-2,s*(w/2-24)+3,1,1.7)}
 if(name){
  let letters=G.letters(name),limit=w-80,rtl=G.way(name)==='rtl'
  let upright=/[\p{Script=Arabic}\p{Script=Hangul}\p{Script=Han}\p{Script=Hebrew}]/u.test(name)
  let style=upright?'bold':'italic bold'
  c.font=style+' 32px Georgia,serif'
  c.textAlign='center';c.textBaseline='middle'
  function width(s){
   c.direction=G.way(s)
   let m=c.measureText(s)
   return Math.max(m.width,2*(m.actualBoundingBoxLeft||0),2*(m.actualBoundingBoxRight||0))
  }
  let lines=[name],best=width(name)
  if(best>limit){
   let cuts=[]
   for(let j=1;j<letters.length;j++){
    if(letters[j]===' '||/[\p{Script=Hangul}\p{Script=Han}]/u.test(letters[j])&&letters[j-1]!==',')cuts.push(j)
   }
   if(!cuts.length&&!rtl)cuts=letters.map((_,i)=>i).slice(1)
   for(let j of cuts){
    let a=letters.slice(0,j).join('').trim(),b=letters.slice(j).join('').trim()
    if(!a||!b||/^[,،.]/u.test(b))continue
    let cost=max(width(a),width(b))
    if(cost<best){best=cost;lines=[a,b]}
   }
  }
  let n=min(lines.length===1?38:28,32*limit/max(1,best))
  for(let s of lines){
   c.font=style+' '+n+'px Georgia,serif'
   let m=c.measureText(s),height=(m.actualBoundingBoxAscent||0)+(m.actualBoundingBoxDescent||0)
   if(height)n*=min(1,(lines.length===1?60:30)/height)
  }
  lines.forEach((s,i)=>{
   c.font=style+' '+n+'px Georgia,serif'
   c.direction=G.way(s)
   let m=c.measureText(s),dy=((m.actualBoundingBoxAscent||0)-(m.actualBoundingBoxDescent||0))/2
   label(s,0,dy+(i-(lines.length-1)/2)*34,n,limit,'#2a160e',style)
  })
 }
 pop()
}
function room(){
 rect(grad(0,0,800,740,'#56202c','#742332','#2d111d'),0,0,800,1000)
 for(let i=-1;i<=18;i++)for(let j=0;j<11;j++){
  if(i>2&&i<15&&j>0&&j<9)continue
  at(i*51+25*(j%2),j*96)
  P('#d6a05326','0 -47Q2 -18 25 0Q0 20 0 47Q-2 20 -25 0Q-1 -19 0 -47Z',1)
  P('#d6a05326','0 -27Q10 -17 2 -2C13 -24 24 6 10 3Q16 -5 4 2L0 19L-4 2Q-16 -5 -10 3C-24 6 -13 -24 -2 -2Q-10 -17 0 -27')
  pop()
 }
 rect(grad(0,826,0,941,'#381612','#6e3920','#130b10'),0,826,800,174)
 for(let y of [826,833,902,907])rect('#c37e38',0,y,800,2)
 rect(grad(0,923,0,1000,'#341813','#855233','#44211a'),0,923,800,77)
 for(let j=-7;j<=7;j++)line('#201115a0',400+65*j,924,400+92*j,1000,2)
 rect(glow(392,358,649,'#ffb05013','#0c030500','#100711ab'),0,0,800,1000)
}
function lamp(mem){
 if(!mem)return
 at(400,43)
 rect(metal(-18,36),-18,-60,36,82,6)
 O('#d07924',0,-21,23,13)
 rect(grad(0,-16,0,18,'#3c1d0c','#bd7435','#ffe599','#c0802d','#48210e'),-140,-16,280,35,13)
 for(let j of [-136,136]){rect(metal(j-7,14),j-7,-18,14,39,5);dot(j,0,6)}
 rect(mem?'#fff9ce':'#ffdb83',-126,14,252,5,3)
 P(grad(0,15,0,415,mem?'#fff1a647':'#ffde9a33','#f8c95c0f','#ffda6300'),'-124 17L-344 415H349L124 17Z')
 rect(glow(0,21,235,mem?'#fff0a24d':'#ffd97624','#f9e48a00'),-230,-49,460,282)
 pop()
}
function hang(p,image){
 room();rect('#15090d95',38,77,738,828,15)
 frame(100,118,600,720);c.drawImage(image,100,118,600,720)
 rect(grad(100,0,125,0,'#210f13ac','#1c080900'),100,118,27,720)
 rect(grad(0,118,0,144,'#150811bc','#1a080a00'),100,118,600,27)
 plaque(p[15],400,868);lamp(p[14])
 if(p[14]){O('#12050a8f',401,963,112,8);feather(311,969,1.45,.69)}
}
function cloth(drop){
 if(drop>=1)return
 let y=64+1010*drop
 at(0,y)
 let d='41 5Q123 -26 387 -6Q667 -22 757 5L820 863Q706 904 605 847Q521 831 419 877Q305 907 213 853Q146 832 -25 880Z'
 cut(d)
 rect(grad(0,6,0,899,'#fff3d4','#e2ccae','#c9a385','#806259'),-50,-26,920,940)
 for(let j=0;j<15;j++){
  let x=j*58-27,dx=sin(j*3+1.7*drop)*51
  at(x,0);c.transform(1,0,dx/800,1,0,0)
  P(grad(0,0,87,0,'#795b4700','#5d403295','#fff3c8a9','#fff4cf00'),'32 -32L0 961H90L54 -50Z')
  pop()
 }
 for(let j=0;j<4;j++){
  at(0,10+j*7)
  P(j===2?'#783422':'#ba9467','-8 797Q139 768 221 802Q302 845 414 806Q534 755 631 803Q717 843 815 804',j===2?7:2);pop()
 }
 rect(grad(0,-24,0,103,'#614738','#fff3da96','#49372c00'),-14,-25,844,150)
 pop()
 P('#fff8d8ad','41 5Q123 -26 387 -6Q667 -22 757 5',4)
 pop()
}
let painterStudy
function painter(u){
 if(u>=1)return
 at(539+443*u,913-abs(sin(u*13))*16,.085*sin(u*12),1.11)
 if(!painterStudy){
  painterStudy=canvas(680,1100)
  draw(painterStudy.getContext('2d'),340,550,()=>{at(170,510);backView();pop()})
 }
 c.drawImage(painterStudy,-170,-510,340,550);pop()
}
function backView(){
 O('#1209139d',0,15,162,22)
 for(let s of [-1,1]){
  P('#bd772d',s*24+' -69v71l'+s*37+' 6',9)
  at(s*22,4);O(volume(-4,-8,40,'#733810'),s*9,0,26,11);pop()
 }
 P('#122334','-63 -188Q-6 -247 -34 -358C-79 -379 -53 -445 8 -424Q40 -414 21 -362Q9 -304 68 -223Z')
 P(grad(-52,0,72,0,'#39b7b4','#165189','#102345'),'-57 -184Q0 -242 -27 -363C-70 -383 -51 -439 6 -418Q32 -404 13 -365Q0 -309 64 -215Z')
 for(let i=-2;i<=2;i++){
  at(-18,-410,i*.21)
  line('#13303a',0,0,0,-54,3);O('#075367',0,-52,9,12);O('#42b894',0,-55,6,7);pop()
 }
 O(volume(-19,-245,155,'#265745'),8,-187,99,143,-.3)
 at(-72,-223,.43)
 rect(grad(0,0,13,0,'#522a1a','#eaa866','#3d1a0e'),0,-118,11,257)
 rect(metal(-3,18),-3,-120,18,39)
 P(grad(0,-165,0,-110,'#c43c23','#753419','#1f1313'),'-2 -120Q-22 -149 14 -174Q11 -156 15 -120Z');pop()
 for(let i=-3;i<=3;i++)O(volume(38,-231,142,'#942f15'),i*14,-208,43,84,i*.22)
 O(metal(-86,173),1,-259,89,17,-.04)
 for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){
  if(abs(i)===2&&j>2)continue
  at(i*16-4*j,-225+j*17,PI-i*.25+j*.065)
  feather(0,0,0,(1.05-j*.095)*.95);pop()
 }
}
function scene(p,z=1.5,q=1){
 let a=portrait(p,min(4,z*4/3),q),g
 try{
  g=canvas(round(800*z),round(1000*z))
  draw(g.getContext('2d'),800,1000,()=>hang(p,a))
  return g
 }catch(e){if(g)g.width=g.height=1;throw e}
 finally{a.width=a.height=1}
}
let sampleArt
function example(){return sampleArt||(sampleArt=scene(sample,2))}
function stairs(t,g){
 rect(grad(0,0,0,1000,'#271223','#732c2e','#2c0d17'),0,0,800,1000)
 for(let j=0;j<18;j++){rect('#e1a15f16',j*48,0,4,1000);rect('#2b14172e',j*48+7,0,8,1000)}
 for(let j=0;j<3;j++){
  at(165+j*237,519-j*126)
  O('#251118',0,0,86,119);O(metal(-83,166),0,-4,83,117);cut(ellipse(0,-4,69,100))
  rect('#454f42',-80,-107,160,212);O('#ffdf93',-24,-49,24)
  P('#1b292e','-82 41L21 -12L109 59V123H-82Z')
  pop();pop()
 }
 for(let i=-2;i<10;i++){
  at(i*105,899-i*56)
  rect('#271311',0,0,110,552);rect('#6f3320',0,0,113,49);rect('#a62521',0,6,111,38)
  rect('#cb8134',-6,0,119,6);pop()
 }
 for(let i=0;i<9;i++){
  at(32+i*100,899-(32+i*100)*.534)
  rect(metal(-9,18),-9,-182,18,203)
  O(metal(-17,34),0,-76,17,48);dot(0,-139,19);pop()
 }
 P('#211017','-45 751L864 266',32);P('#91471f','-45 746L864 261',16);P(light,'-45 740L864 255',4)
}
function reveal(p,art,u){
 c.drawImage(art,0,0,800,1000)
 if(u<1){
  if(p[14]){at();c.beginPath();c.rect(0,924,800,76);c.clip();room();pop()}
  rect('#180b1299',0,0,800,1000);lamp(p[14])
  let d=E((u-.09)/.91)
  cut('0 0H800V'+(59+d*961)+'H0Z')
  c.drawImage(art,0,0,800,1000);pop()
  cloth(d)
  if(!p[14])painter(E(u/.68))
 }
}
function poster(g){
 draw(g,1200,630,()=>{
  room();rect('#37141c',798,0,402,630)
  rect(grad(0,0,600,0,'#1d0d18','#3d1622','#551d25'),0,0,651,630)
  at(559,-79,-.018,.883)
  c.drawImage(example(),0,0,800,1000);pop()
  at(294,320)
  for(let i of [-1,1]){at(0,158*i,0,1,i);line('#d5a054',-175,0,175,0,2);shell(0,6,PI,.8);pop()}
  label(L('by'),0,-81,93,406,light)
  label(L('appointment.'),0,27,104,531,'#ffdfa0')
  pop()
  feather(403,584,1.22,.91)
 })
}
function movie(g,t,p,art=painting){
 if(g.canvas.width>g.canvas.height)return poster(g)
 t=clamp(t,0,seconds)
 draw(g,800,1000,()=>{
  rect('#271223',0,0,800,1000)
  if(p[14]){
   reveal(p,art,E((t-2.6)/3.4))
   return
  }
  if(t<2.26){
   at(-102*t,-128+54*t,0,1.34);stairs(t,g);pop()
  }
  if(t>1.72){
   at();c.globalAlpha=E((t-1.72)/.54)
   let close=E((t-6.3)/1.77)-E((t-9.2)/1.43),pl=E((t-9.12)/1.52)-E((t-11.67)/1.3)
   let z=1+.64*close+.32*pl
   at(400,500,0,z);c.translate(-400,-500+91*close-111*pl)
   reveal(p,art,E((t-3.36)/2.09))
   let glint=sin(PI*clamp((t-6.36)/2.4))
   if(glint>0)rect(glow(228+330*E((t-6.36)/2.4),386,226,'rgba(255,226,146,'+glint*.31+')','#ffecb100'),0,0,800,1000)
   if(!p[14]&&t>11.8){let f=E((t-11.8)/1.96);feather(90+799*f+31*sin(t*6),90+535*f,.42+1.16*f,.65)}
   pop();pop()
  }
 })
}

function translate(e){
 for(let t of e.childNodes)if(t.nodeType===3&&table.has(t.data))t.data=L(t.data)
}
if(es){
 document.querySelectorAll('button,p,summary,h1,h2,label,strong,b').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
function button(parent,s,fn){
 let b=el('button');b.type='button';b.textContent=s;b.onclick=fn;parent.append(b);return b
}
function focus(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
function top(e){e.focus({preventScroll:true});window.scrollTo(0,0)}
const soft=[5,2,3,1,9],book=$('#book'),landing=$('#landing'),note=$('#note'),nameField=$('#inscription'),
 route=location.origin+'/portrait/you/#',storeKey='portrait.stair.1',
 groups=[null,null,species,colors,colors,patches,marks,ears,eyes,hair,faces,looks,places,props],
 parts=['the sitter','first color','second color','patches','markings','ears','eyes','hair','expression','dress','behind the sitter','on the table'],
 pages=[[2],[3,4,5,6],[7,8,9,10],[11,12,13],[]],
 steps=['the sitter','the colors','the face','the sitting','the plaque'],
 furry=p=>p[2]<4||p[2]===6
let current,mode,painting,away=false,job,file,plan,png,photo,version=0,here,ac,muted=true,
 draft,page,titleNo,generated,baseName,previewFrame,zoom=1,x=400,y=500,grip,u=1,motion,raf,last,waiting=false
function clearLink(){I.replaceChildren();B.value='';B.hidden=true}
function tone(p){
 document.body.classList.toggle('quiet',!!p[14])
 $('#memory').checked=!!p[14]
}
function clear(){
 version++;clearLink();file=plan=png=null;F.textContent=L('as a video')
 if(photo)URL.revokeObjectURL(photo)
 photo=null;hide('#picture',true);$('#picture').removeAttribute('src')
 put('#save',L('save picture'));put('#notice','');put('#clue','')
}
function send(p){
 if(valid(p))G.send(route+G.write(p),{info:I,box:B})
}
function describe(p){
 let a=[p[14]?L('in memory'):'',p[15]?iso(p[15]):'',L(species[p[2]]),L(colors[p[3]])]
 if(p[5]||p[6]===2||p[2]===7||p[2]===4)a.push(L(colors[p[4]]))
 if(p[5])a.push(L(patches[p[5]]))
 if(p[6])a.push(L(marks[p[6]]))
 if(furry(p))a.push(L('ears'),L(ears[p[7]]),L('hair'),L(hair[p[9]]))
 if(p[10]!==2)a.push(L('eyes'),L(eyes[p[8]]))
 a.push(L(p[14]?gentle[soft.indexOf(p[10])]:faces[p[10]]),L(p[14]&&p[11]===7?'a ribbon':looks[p[11]]),L(places[p[12]]))
 if(p[13]!==5)a.push(L(props[p[13]]))
 if(p[14])a.push(L('the lamp is lit. a single feather lies on the floor.'))
 return a.filter(Boolean).join(' · ')
}
function paint(){
 if(away||job||!painting)return
 draw(C.getContext('2d'),800,1000,()=>{
  at(400,500,0,zoom);c.translate(-x,-y);reveal(current,painting,u);pop()
 })
}
function closeUp(z=1,a=400,b=500){
 zoom=z;x=clamp(a,400/z,800-400/z);y=clamp(b,500/z,1000-500/z)
 C.classList.toggle('drag',z>1||u<1)
 C.tabIndex=z>1?0:-1
 put('#near',L(z>1?'step back':'come closer'))
 paint()
}
function inspect(z,a,b){
 closeUp(z,a,b)
 put('#clue',z>1?L('drag to look around, or use the arrow keys.'):'')
 if(z>1)focus(C)
}
$('#near').onclick=()=>inspect(zoom===1?2.6:1,400,388)
$('#find').onclick=()=>{
 if(mode==='sample')put('#speech',L('i’m the finest painter in the land. i’ve checked.'))
 let j=current[1]%6
 inspect(3,j%2?652:148,118+[126,131,316,309,562,557][j])
 put('#clue',L(['a feather, high on the left.','a feather, high on the right.','his eye in the little mirror on the left.','his eye in the little mirror on the right.','there he is, down on the left.','there he is, down on the right.'][j]))
}
C.onkeydown=e=>{
 if(e.key==='Escape'&&zoom>1){inspect(1);focus($('#near'));return}
 if(zoom===1)return
 let i=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
 if(i>=0){e.preventDefault();closeUp(zoom,x+[ -70,0,70,0 ][i],y+[0,-70,0,70][i])}
}
$('#plaque').onclick=()=>{
 G.bigger(current[15])
 $('#bigger').setAttribute('aria-label',L('the plaque'));put('#bigger button',L('close'))
}
function controls(){
 let home=mode==='sample',own=mode==='own',p=current
 hide('#covered',true);hide('#display',false)
 hide('#post',!own);hide('#edit',!own)
 hide('#tribute',!home)
 hide('#visit',home||own||!!p[16]);hide('#make',own||!!p[14])
 hide('#new',!own)
 hide('#hang',home||mode==='kept');hide('#save',home)
 hide('#find',p[14]);hide('#message',!p[16]);put('#message p',p[16])
 put('#again',L(p[14]?'cover the portrait':'see the unveiling'))
 if(mode==='kept')try{
  let id=JSON.stringify(p.slice(0,16))
  let notes=collection().filter(r=>r[16]&&JSON.stringify(r.slice(0,16))===id)
  if(notes.length){hide('#message',false);put('#message p',notes.map(r=>iso(r[16])).join('\n'))}
 }catch{}
 put('#make',L(home?'make a portrait':'paint one back'))
 put('#speech',home||p[14]?'':L('look closely. i sat for this one too.'))
 hide('#speech',!!p[14]);hide('#plaque',home);put('#plaque',p[15])
 $('#plaque').setAttribute('aria-label',L('read in large type · {name}',{name:iso(p[15])}))
 C.setAttribute('aria-label',describe(p))
 C.classList.toggle('drag',zoom>1)
}
function cover(){
 stopMotion();hush();clearLink()
 put('#revealed','')
 hide('#display',true);hide('#covered',false);put('#clue','')
 C.setAttribute('aria-label',current[14]?L('in memory')+' · '+L('a portrait under a dust sheet.'):L('a peacock stands with his back to you, facing a covered portrait.'))
 u=0;closeUp()
}
function finish(){
 motion=null;u=1;paint();controls()
 if(waiting){waiting=false;if(!current[14])keep()}
 if(!G.reading())top($('h1'))
 put('#revealed',describe(current))
}
function tick(){
 if(!motion||away)return
 let t=clock();motion.time+=min(.09,max(0,t-last));last=t
 let {start,duration,time}=motion
 u=start+(1-start)*E(time/duration)
 if(time>=duration+.68)return finish()
 if(time<=duration+.1)paint()
 raf=requestAnimationFrame(tick)
}
function lift(){
 if(motion||away||job)return
 release();hide('#covered',true)
 if(calm.matches){play(current);finish();return}
 motion={start:u,time:0,duration:max(.15,1.42*(1-u))}
 last=clock();tick();play(current)
}
function release(){
 let g=grip;grip=null
 if(g)try{C.releasePointerCapture(g.id)}catch{}
}
function stopMotion(){release();cancelAnimationFrame(raf);motion=null}
function cancelDrag(){
 if(!grip)return
 release();if(u<1||$('#display').hidden)u=0;paint()
}
C.onpointerdown=e=>{
 if(grip&&e.pointerType==='touch'&&e.pointerId!==grip.id){cancelDrag();return}
 if(!e.isPrimary||e.button||grip||motion||draft||away||job||zoom===1&&u===1)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 grip={id:e.pointerId,a:e.clientX,b:e.clientY,x,y,r:C.getBoundingClientRect()}
}
function move(e){
 if(grip?.id!==e.pointerId)return
 let g=grip,dx=(e.clientX-g.a)/g.r.width,dy=(e.clientY-g.b)/g.r.height
 if(zoom>1)closeUp(zoom,g.x-dx*800/zoom,g.y-dy*1000/zoom)
 else{g.pull=dy;if(!calm.matches){u=clamp(dy*1.33,0,.997);paint()}}
}
C.onpointermove=move
C.onpointerup=e=>{
 if(grip?.id!==e.pointerId)return
 move(e)
 if(zoom>1)return release()
 if(grip.pull>.16)lift();else cancelDrag()
}
C.onlostpointercapture=C.onpointercancel=e=>{if(grip?.id===e.pointerId)cancelDrag()}
addEventListener('blur',cancelDrag)
addEventListener('resize',cancelDrag)
$('#lift').onclick=lift
$('#again').onclick=()=>{cover();top($('h1'))}
function changePainting(a){
 if(painting&&painting!==sampleArt&&painting!==a)painting.width=painting.height=1
 painting=a
}
function show(p,kind,covered=false){
 stopMotion();hush();clear();cancelAnimationFrame(previewFrame)
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 note.value='';noteError()
 draft=null;current=p;mode=kind;waiting=covered
 tone(p)
 if(kind==='own')$('#music').checked=!p[14]
 put('#revealed','');put('#bad','');$('main').classList.remove('making','typing')
 hide('#editor',true);hide('#stairs',false);hide('#covered',true)
 hide('#stage',false);hide('#sound',kind==='missing')
 changePainting(p===sample?example():scene(p,2))
 u=1
 if(covered)cover()
 else{closeUp();controls()}
}
$('#send').onclick=()=>send(current)
$('#visit').onclick=()=>{
 hush();noteError();$('#replyBox').append($('#dispatch'))
 book.showModal();book.scrollTop=0;note.focus()
}
book.onclose=()=>{
 if(book.open)return
 $('#post').after($('#dispatch'));clearLink()
}
function noteError(message=''){
 clearLink();put('#problem',message)
 if(!message){note.removeAttribute('aria-invalid');return}
 note.setAttribute('aria-invalid','true');note.focus()
 requestAnimationFrame(()=>{if(book.open)$('#problem').scrollIntoView({block:'nearest'})})
}
note.oninput=()=>noteError()
note.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#reply').click()}}
$('#reply').onclick=()=>{
 let s=clean(note.value)
 if(!word(s))return noteError(L('write a few words, up to 40 letters.'))
 let p=current.slice();p[16]=s
 if(!valid(p))return noteError(L('a little shorter for the link, please.'))
 send(p)
}
for(let d of [book,landing]){
 G.fit(d);d.querySelector('.back').onclick=()=>d.close()
}
// The staircase belongs to this browser. A return inscription travels only in its link.
function collection(){
 let a=JSON.parse(localStorage.getItem(storeKey)||'[]')
 if(!Array.isArray(a))throw 0
 return a.filter(valid)
}
function keep(){
 try{
  let a=collection(),s=JSON.stringify(current)
  if(!a.some(p=>JSON.stringify(p)===s)){a.push(current);localStorage.setItem(storeKey,JSON.stringify(a))}
  put('#notice',L('on the staircase in this browser.'));hide('#hang',true)
 }catch{put('#notice',L('this browser can’t keep it. save the picture or the link.'))}
}
$('#hang').onclick=()=>keep()
let flight=$('#flight'),offset
function stairsPage(n){
 offset=n;emptyFlight()
 hide('#upward',true);hide('#down',!n)
 try{
  let grouped=new Map()
  for(let p of collection()){
   let key=JSON.stringify(p.slice(0,16))
   if(!grouped.has(key))grouped.set(key,[])
   grouped.get(key).push(p)
  }
  let all=Array.from(grouped.values())
  if(!all.length)flight.textContent=L('the first hook is ready.')
  if(all.length&&n>=all.length)return stairsPage(0)
  hide('#upward',n+3>=all.length)
  let items=all.slice(n,n+3)
  items.forEach((group,i)=>{
   let p=group[group.length-1]
   let b=button(flight,'',()=>{
    let url=route+G.write(p)
    if(url!==location.href)try{history.pushState(null,'',url);here=location.href}catch{}
    show(p,'kept');top($('h1'))
   })
   b.style.marginTop=(items.length-1-i)*58+'px'
   let a=scene(p,.36,0),s=el('span')
  a.setAttribute('aria-hidden','true');s.dir='auto'
   s.textContent=p[14]?L('in memory')+' · '+iso(p[15]):p[15]
   b.append(a,s);for(let r of group)if(r[16]){let m=el('span');m.dir='auto';m.textContent=r[16];b.append(m)}
  })
 }catch{flight.textContent=L('this browser can’t open the staircase.')}
 landing.scrollTop=0
}
$('#stairs').onclick=()=>{
 if(motion){stopMotion();finish()}
 cancelDrag();hush();stairsPage(0);landing.showModal()
}
$('#down').onclick=()=>stairsPage(max(0,offset-3))
$('#upward').onclick=()=>stairsPage(offset+3)
function emptyFlight(){
 for(let a of flight.querySelectorAll('canvas'))a.width=a.height=1
 flight.replaceChildren()
}
landing.onclose=()=>{if(!landing.open)emptyFlight()}
// The sitter changes under the brush. Keep the finished oils for the last pass.
function sketch(){
 cancelAnimationFrame(previewFrame)
 previewFrame=requestAnimationFrame(()=>{
  if(!draft||away)return
  let p=draft.slice(),s=clean(nameField.value)
  p[15]=word(s)?s:''
  C.setAttribute('aria-label',describe(p))
  let k=JSON.stringify(p.slice(0,15))
  if(painting.study!==k){
   changePainting(scene(p,.8,0));painting.study=k
  }else draw(painting.getContext('2d'),800,1000,()=>plaque(p[15],400,868))
  paint()
 })
}
function palette(){
 let d=$('#options');d.replaceChildren()
 for(let n of pages[page]){
  if(!furry(draft)&&(n===7||n===9))continue
  let f=el('fieldset'),l=el('legend'),r=el('div'),quiet=n===10&&draft[14],swatch=n===3||n===4
  d.append(f);f.append(l,r);r.className='row'
  let ids=draft[14]&&({10:soft,11:[8,6,7],13:[5,1]})[n]||groups[n].map((_,i)=>i)
  let choices=ids.map((id,i)=>quiet?gentle[i]:draft[14]&&n===11&&id===7?'a ribbon':groups[n][id])
  function mark(){
   let legend=draft[14]&&n===2?'which animal?':draft[14]&&n===12?'background':parts[n-2]
   l.textContent=L(legend)+(swatch?' · '+L(colors[draft[n]]):'')
   Array.from(r.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(ids[j]===draft[n])))
  }
  choices.forEach((s,i)=>{
   let b=button(r,swatch?'':L(s),()=>{
    if(n===2&&draft[2]!==i&&!customCoat){
     let [base,accent,patch,pattern,earType]=[
      [6,3,2,1,0],[5,8,1,0,1],[8,3,1,0,0],[5,3,6,0,0],
      [9,10,0,0,0],[9,8,0,0,0],[5,3,2,0,0],[13,4,0,0,0]
     ][i]
     draft.splice(3,5,base,accent,patch,pattern,earType)
    }
    if(n>=3&&n<=7)customCoat=true
    draft[n]=ids[i]
    if(n===4&&!draft[5]&&draft[6]!==2&&draft[2]!==7&&draft[2]!==4){
     draft[5]=2;palette();focus($('#options fieldset:nth-child(2) [aria-pressed="true"]'))
    }else mark()
    sketch()
   })
   if(swatch){b.className='swatch';b.setAttribute('aria-label',L(s));b.title=L(s);b.style.setProperty('--swatch',paintbox[i])}
  })
  mark()
 }
}
function step(i){
 page=i;let end=i===4
 put('#error','')
 put('#step',draft[14]?i?L('in memory')+' · '+L(i===3?'the setting':steps[i]):L('animal'):L(steps[i]))
 hide('#remembrance',i!==0);hide('#prev',!i);hide('#name',!end)
 hide('#title',draft[14]);put('#forName',L(draft[14]?'name · 40 letters':'name and title · 40 letters in all'))
 put('#next',L(end?'finish portrait':'continue'))
 palette();$('#step').focus({preventScroll:true})
 $('main').scrollIntoView({block:'start'})
 if(end){resetNameError();count()}
}
let lastPlace=-1,customCoat,versions
function bareName(s){
 let t=clean(s)
 for(let title of titles)for(let suffix of [', '+title,', '+table.get(title)]){
  if(t.endsWith(suffix))return t.slice(0,-suffix.length)
 }
 return t
}
function switchStyle(memory){
 hush()
 let on=+memory
 versions[draft[14]]=[...draft.slice(10,14),nameField.value]
 let previous=versions[on]
 draft[14]=on
 let [face,dress,where,prop]=previous||(on?[3,8,2,5]:[0,0,0,0])
 draft.splice(10,4,face,dress,where,prop)
 let value=nameField.value
 if(on)value=bareName(value)
 else if(previous&&bareName(previous[4])===clean(value))value=previous[4]
 nameField.value=value
 generated='';baseName=bareName(value);put('#title',L('give me a title'))
 tone(draft)
}
function begin(edit,memory=false){
 clear();hush();stopMotion();u=1;closeUp()
 customCoat=edit;versions=[];put('#revealed','')
 draft=(edit?current:sample).slice();draft[16]=''
 if(!edit){
  let id=crypto.getRandomValues(new Uint32Array(1))[0]
  let previous
  try{previous=Number.parseInt(localStorage.getItem('portrait.place'),10)}catch{}
  while([previous,lastPlace,current[1]%6].includes(id%6))id=(id+1)>>>0
  lastPlace=id%6
  try{localStorage.setItem('portrait.place',String(lastPlace))}catch{}
  draft[1]=id;draft[15]=''
 }
 nameField.value=draft[15];baseName=bareName(draft[15])
 if(memory)switchStyle(true)
 tone(draft)
 titleNo=edit?draft[1]%titles.length:0;generated=''
 put('#title',L('give me a title'));$('#memory').checked=!!draft[14]
 hide('#display',true);hide('#editor',false);hide('#stairs',true)
 $('main').classList.add('making')
 step(0);sketch()
}
$('#make').onclick=$('#new').onclick=()=>begin(false)
$('#tribute').onclick=()=>begin(false,true)
$('#edit').onclick=()=>begin(true)
$('#cancel').onclick=()=>{show(current,mode);top($('h1'))}
$('#memory').onchange=e=>{
 switchStyle(e.target.checked)
 step(0);sketch()
}
function count(){put('#count',L('{n} of 40 letters',{n:G.letters(clean(nameField.value.slice(0,1024))).length}))}
function resetNameError(){
 put('#error','');nameField.removeAttribute('aria-invalid');nameField.setAttribute('aria-describedby','count')
}
nameField.oninput=()=>{resetNameError();count();sketch()}
function placeName(){
 let v=window.visualViewport
 if(document.activeElement===nameField&&(!v||v.scale<=1.05)){
  let r=nameField.getBoundingClientRect(),top=v?.offsetTop||0,h=v?.height||innerHeight
  if(r.top<top+8||r.bottom>top+h-8)window.scrollBy(0,r.top+r.height/2-top-h/2)
 }
}
nameField.onfocus=()=>{
 $('main').classList.add('typing');requestAnimationFrame(placeName)
}
window.visualViewport?.addEventListener('resize',placeName)
nameField.onblur=()=>$('main').classList.remove('typing')
nameField.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#next').click()}}
function invalid(s){
 put('#error',L(s));nameField.setAttribute('aria-invalid','true')
 nameField.setAttribute('aria-describedby','count error');focus(nameField)
}
$('#title').onclick=()=>{
 if(nameField.value!==generated)baseName=bareName(nameField.value)
 if(!word(baseName))return invalid('start with a name.')
 for(let i=0;i<titles.length;i++){
  let v=baseName+', '+L(titles[titleNo++%titles.length])
  if(!word(v)||v===nameField.value)continue
  nameField.value=generated=v;put('#title',L('another title'));nameField.oninput();return
 }
 invalid('there’s room for the name on its own.')
}
$('#prev').onclick=()=>step(page-1)
$('#next').onclick=()=>{
 if(page<4)return step(page+1)
 draft[15]=clean(nameField.value)
 if(word(draft[15])&&!valid(draft))return invalid('a little shorter for the link, please.')
 if(!word(draft[15]))return invalid('one line for the plaque, up to 40 letters.')
 show(draft,'own');top($('h1'))
}
$('#save').onclick=async()=>{
 if(job||away)return
 if(png)return share(png)
 let ticket=version,p=current,a
 put('#notice',L('preparing the picture.'));$('#save').disabled=F.disabled=true
 try{
  await document.fonts?.ready
  if(version!==ticket)return
  let data
  try{
   a=scene(p,3.5)
   data=await new Promise(resolve=>a.toBlob(resolve))
  }catch{}
  if(!data&&ticket===version){
   if(a)a.width=a.height=1
   data=await new Promise(resolve=>painting.toBlob(resolve))
  }
  if(ticket!==version)return
  if(!data)throw 0
  png=new File([data],L('portrait.png'),{type:'image/png'})
  let img=$('#picture')
  img.alt=describe(p);img.src=photo=URL.createObjectURL(png);img.hidden=false
  put('#save',L('send or save'))
  put('#notice',L(a?.width===2800?'tap again, or press and hold the picture.':'smaller picture. tap again or press and hold.'))
  if(!away&&!G.reading()&&!$('#display').hidden&&document.activeElement===document.body){
   $('#save').disabled=false;$('#save').focus({preventScroll:true})
  }
 }catch{if(ticket===version)put('#notice',L('no picture this time. keep the link.'))}
 finally{if(a)a.width=a.height=1;$('#save').disabled=F.disabled=false}
}
// A double manual, a loose floorboard and the last word from the sitter.
function score(p,ctx,short=false){
 let rate=48000,duration=short?3.6:seconds,n=rate*duration,
 b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({length:n,sampleRate:rate,numberOfChannels:1}),
 a=b.getChannelData(0),seed=117
 function voice(t,d,play){
  let f=0
  for(let j=round(t*rate),i=0;i<d*rate&&j<n;i++,j++){
   let s=i/rate,u=s/d
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   f+=.24*(seed/2147483648-1-f)
   a[j]+=min(1,420*s,(1-u)*24)*play(s,u,f)
  }
 }
 function key(t,k,v=.085){
  let w=440*tau*2**((k-69)/12)
  voice(t,1.35,(s,u,f)=>{
   let x=w*s,r= Math.exp(-4*s)
   return v*r*(sin(x)+.51*sin(x*2.002)+.27*sin(x*3.005)+r*(.33*sin(x*4.01)+.21*sin(x*7.023))+.84*f*Math.exp(-75*s))
  })
 }
 if(p[14]){
  voice(short?0:3.22,short?.88:2.26,(s,u,f)=>.081*f*sin(PI*u)**2)
  return b
 }
 if(!short){
  let music=[50,57,65,69,74,73,74,76,77,76,74,73,69,62]
  music.forEach((k,i)=>key(.1+i*.19,k,.094))
  for(let i=0;i<4;i++){
   key(.11+i*.76,[38,41,43,45][i],.11)
   voice(.14+i*.58,.29,(s,u,f)=>.13*Math.exp(-18*s)*(sin(673*s)+f))
  }
 }
 voice(short?0:3.42,short?.88:1.88,(s,u,f)=>.095*f*sin(PI*u)**2*(1+.34*sin(19*s)))
 if(!p[14]){
  if(short){key(2.35,62);key(2.47,69);key(2.6,74)}
  else{
   ;[50,57,62,65,69,74,77,81,79,77,76,74,73,74,76,69,71,73,74,69,65,62,69,74].forEach((k,i)=>key(6.7+i*.215,k))
   ;[38,41,43,45,46,45,38].forEach((k,i)=>key(6.7+i*.86,k,.12))
   for(let k of [50,57,66,74])key(11.88+k*.003,k)
  }
  let i=p[2],hz=[590,320,107,1200,1950,125,244,730][i],len=[.39,.22,.14,.21,.17,.25,.49,.15][i]
  for(let j=0;j<([3,4,7].includes(i)?2:1);j++){
   let phase=0
   voice((short?3.02:13.1)+j*(len+.065),len,(s,u,f)=>{
    let pitch=[.87+.22*sin(4*u),1.47-u,.95-.3*u,1+.12*sin(13*u),1+.24*sin(5*u),1,1.42-.51*u+.12*sin(23*u),.66+u][i]
    phase+=tau*hz*pitch*(1-j*.17)/rate
    let tone=sin(phase)+.37*sin(2*phase)+.25*sin(3*phase)
    if(i===2||i===5)return .24*(tone*.38+f)*Math.exp(-5*u)
    return (i===1?.17:.085)*sin(PI*u)**1.2*(tone+f*(i===1?2:.18))
   })
  }
 }
 return b
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(retry=false){
 S.textContent=L(retry?'retry sound':muted?'sound off':'sound on')
 S.setAttribute('aria-pressed',String(!muted))
}
function play(p,test=false){
 if(muted||job||away)return
 hush()
 let a
 function fail(){if(ac&&ac!==a)return;hush();muted=true;sound(true)}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource();a.resume().catch(()=>{if(a===ac)fail()})
  a.onstatechange=()=>{if(ac===a&&a.state==='interrupted')fail()}
  s.buffer=score(p,a,true);s.connect(a.destination)
  s.onended=()=>{if(ac===a)hush()}
  s.start(0,0,test?.73:3.6)
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},700)
 }catch{fail()}
}
S.onclick=()=>{muted=!muted;sound();if(muted)hush();else play(draft||current,true)}
$('#music').onchange=()=>{file=plan=null;F.textContent=L('as a video');clearLink()}
async function share(f){
 let files=[f],ticket=version
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(ticket!==version||f!==png&&f!==file)return
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 ;(f===png?$('#notice'):I).textContent=L('nothing saved? open the page in your browser.')
}
// When there is VP8 and Opus but no AAC, encode against frame numbers.
// A single 14 s WebM cluster keeps every block within a signed 16-bit timecode.
async function fixed(p,sound,signal,progress){
 const bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=canvas(v.width,v.height),g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',close,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
// A real-time recording keeps the music on phones without an AAC encoder.
function record(p,a,track,signal,progress,mime){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas');canvas.width=576;canvas.height=720
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  let study=el('canvas');study.width=960;study.height=1200
  study.getContext('2d').drawImage(painting,0,0,960,1200)
  src.buffer=track;src.connect(bus);movie(g,0,p,study)
  let stream=canvas.captureStream(20),r,chunks=[],frame,done=false,full=false
  let timer=setTimeout(()=>stop(false),(seconds+6)*1000)
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(frame)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop());study.width=study.height=canvas.width=canvas.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2400000})
   signal.addEventListener('abort',()=>stop(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onstop=()=>stop(full);r.onerror=()=>stop(false);r.start()
   let zero=a.currentTime+.08,limit=clock()+seconds+4
   let shown=-1
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(clock()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds+.42&&shown===seconds){full=true;r.stop();return}
     if(t>=seconds||t-shown>=1/22){
      shown=min(t,seconds);movie(g,shown,p,study)
      stream.getVideoTracks()[0].requestFrame?.()
      progress(shown/seconds)
     }
     frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='own'||draft||motion)return
 if(file)return share(file)
 cancelDrag();let x=current
 clearLink();hush()
 let signal=(job=new AbortController()).signal,rec,
 buttons=[...document.querySelectorAll('button,input,textarea,select')].filter(b=>b!==F&&!b.disabled),
 progress=p=>{if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(100*p)})}
 function releaseFilm(){
  if(job?.signal!==signal)return
  job=null;buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':plan?'tap to record':'as a video')
  paint()
 }
 signal.addEventListener('abort',releaseFilm,{once:true})
 buttons.forEach(b=>b.disabled=true);progress(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:4200000},m,audio,fast
  if(plan)({m,audio}=plan)
  else{
   if($('#music').checked)try{rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(rec),{once:true})}catch{}
   m=await import('/weightless/movie.js').catch(()=>null)
   if(signal.aborted)return
   let track
   try{if($('#music').checked)track=score(x,rec);if(track){fast=await m.canFilm({...spec,sound:track});if(fast.ok)audio=track}}catch{}
   await document.fonts?.ready
   if(signal.aborted)return
   if(!audio&&track&&window.AudioEncoder&&window.VideoEncoder)try{
    let blob=await fixed(x,track,signal,progress)
    if(!signal.aborted)file=new File([blob],L('portrait.webm'),{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
   if(!audio&&track&&rec?.state==='running'){
    let mime=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/webm;codecs=vp8,opus'].find(t=>window.MediaRecorder?.isTypeSupported?.(t))
    if(mime)try{
     let blob=await record(x,rec,track,signal,progress,mime)
     if(!signal.aborted)file=new File([blob],mime.startsWith('video/mp4')?L('portrait.mp4'):L('portrait.webm'),{type:blob.type})
     return
    }catch{if(signal.aborted)return}
   }
   G.close(rec)
   if(!audio)fast=await m.canFilm({...spec,sound:false})
   if(!fast.ok)throw 0
   if(signal.aborted)return
   if(fast.how!=='fast'){plan={m,audio};return}
  }
  let out=await m.film({...spec,seconds,signal,sound:audio||null,onProgress:progress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],L('portrait.mp4'),{type:'video/mp4'})
   if(!audio)I.textContent=L('video without sound')
  }
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{
  G.close(rec);releaseFilm()
 }
}
function load(){
 here=location.href;job?.abort()
 let p
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{p=G.read();if(!valid(p))throw 0}
  catch{
   show(sample,'missing')
   hide('#display',true);hide('#stage',true)
   document.body.classList.add('quiet')
   put('#bad',L('part of this link is missing. ask for the full link.'))
   return
  }
  show(p,'sent',!p[16])
  if(p[16]&&!p[14])keep()
 }else show(sample,'sample')
}
function navigate(){
 if(here!==location.href){load();top($('h1'))}
 setTimeout(()=>{if(mode!=='missing'||draft)tone(draft||current)},0)
}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;cancelDrag();hush();cancelAnimationFrame(raf);job?.abort()
},()=>{
 away=false;navigate();last=clock()
 if(motion){cancelAnimationFrame(raf);tick()}else if(draft)sketch();else paint()
})
calm.onchange=()=>{if(calm.matches){cancelDrag();if(motion){stopMotion();hush();finish()}}}
load()
Promise.all([400,500,600].map(w=>document.fonts?.load(w+' 24px Jost'))).then(paint,paint)
window.PORTRAIT={seconds,draw:(g,t)=>movie(g,t,sample,example())}
})()
