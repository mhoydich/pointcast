/* Somebody you know, as a page in an old field guide: which animal, a common name, a Latin one, habitat, call, best seen, what to do if startled, and a range map of a house that isn’t theirs. Whoever gets it has a red pencil and three corrections. It is affectionate all the way down: nothing about age, weight, looks, health, money or drinking, and nobody is ever endangered. Status: much loved. Locally common. The page is in the link, and the book is on that phone and nowhere else. The engravings are at /swaps/stamp.js: pointcast.xyz/fieldguide/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,S=window.STAMPS,$=q=>document.querySelector(q),el=t=>document.createElement(t),
 add=(d,t,s='')=>{let e=el(t);e.textContent=s;d.append(e);return e},
 set=(q,s)=>$(q).textContent=s,hide=(q,b)=>$(q).hidden=!!b,
 fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),iso=s=>'\u2068'+s+'\u2069',
 lang=document.documentElement.lang.startsWith('es')?'es':'en',
 animals=new Map(S.list.map((s,i)=>[s.id,{...s,num:i+1}])),
 animal=id=>animals.get(id).name[lang],clean=s=>s.trim().replace(/\s+/gu,' '),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,round,floor,sin,cos,PI,abs}=Math,
 clamp=u=>max(0,min(1,u)),ease=t=>clamp(t)**2*(3-2*clamp(t)),now=()=>performance.now()/1000,
 D=$('#maker'),Q=$('#choose'),P=$('#pencil'),K=$('#book'),N=$('#who'),L=$('#species'),
 I=$('#status'),B=$('#link'),F=$('#film'),M=$('#movie'),seconds=14,
 headings=['hábitat','voz','se observa mejor','sale por','si se asusta','cómo acercarse','hábitos distintivos'],
 places=['cocina','sofá','garaje','jardín','coche','cargador'],
 tracks=['pantuflas','botas','pies descalzos','ruedas','patitas'],
 statusLine=$('#statusLine').textContent,scaleLine=$('#scale').textContent,
 remarks=['qué rica página. ¿quién es?','ya me comí casi todo el tomo dos. esta página la guardo.','te dejé el margen bueno.','leí el margen dos veces. solo me comí la esquina.'],
 ideas=
[
 [
  "el sillón bueno y toda puerta donde quedó la luz prendida",
  "el cuadrito de sol que se forma en el piso",
  "a mitad de la subida al árbol, explicando cómo seguir",
  "en la cocina, justo donde se abre el cajón",
  "un fuerte con reglas muy claras sobre los zapatos",
  "la punta tranquila de una mesa muy ruidosa",
  "donde se supone que no puede estar el perro",
  "en el coche, esperando a que termine la canción",
  "cerca de un lápiz. rara vez del sacapuntas"
 ],
 [
  "«¿quién dejó esto prendido?»",
  "«ven, corre. la luna.»",
  "«adivina qué. no, adivina.»",
  "«te hice el que te gusta.»",
  "«no te muevas. tienes una mariposa en el hombro.»",
  "«me sé un camino con más árboles.»",
  "«espera. te paso al perro.»",
  "«espera. aquí viene lo bueno.»",
  "un silbido de dos notas. desde otro cuarto le contestan"
 ],
 [
  "en el retrovisor, dirigiendo la orquesta de la radio",
  "al amanecer, abriendo muy despacio la puerta que rechina",
  "en la ventana, diciendo adiós hasta la última curva",
  "cuando sale el pastel, con dos tenedores",
  "en el piso, a la altura de un tren",
  "a la luz de la cocina, leyendo el final de un libro",
  "en primera fila de una obra que presenta un solo calcetín",
  "en el primer pedacito seco después de la lluvia",
  "detrás de la cámara en cada foto familiar"
 ],
 [
  "el ruido de un mapa al abrirse",
  "la primera palomita que salta",
  "una caja de cartón donde se pueda vivir",
  "una bolsa que se abre tres cuartos más allá",
  "el cambio de tono de una canción que nadie más recuerda",
  "una última mirada al mar",
  "un perro en horas de trabajo",
  "la parte que se canta entre todos",
  "un tornillo que sobró al armar el estante"
 ],
 [
  "mira al perro. el perro le devuelve la mirada.",
  "le dice «¿sí?» a la tostadora.",
  "no se mueve. la risa sí.",
  "marca la página con otro libro.",
  "da un paso atrás y uno mucho más grande hacia delante.",
  "le ofrece medio sándwich a la visita.",
  "llama al perro por su nombre completo.",
  "guarda la partida dos veces.",
  "pausa la película para ver si se sigue oyendo el ruido."
 ],
 [
  "lleva un mapa. ábrelo al revés.",
  "siéntate cerca. empieza a pelar una naranja.",
  "abre la mano y deja que se vea la catarina.",
  "pregunta cómo empieza el cuento. reserva la tarde.",
  "empieza un rompecabezas. deja una esquina libre.",
  "marca el ritmo en la mesa. espera la otra mitad.",
  "trae una silla también para el oso.",
  "di «tengo una duda sobre dinosaurios».",
  "camina a su lado. las palabras llegan por el camino."
 ],
 [
  "le sostiene la puerta del garaje a una polilla.",
  "te deja la última fresa en el plato.",
  "anota la fecha en cada libro nuevo.",
  "sabe cómo se llaman seis perros y uno de sus humanos.",
  "deja las piedras chicas al cuidado de las grandes.",
  "deja espacio en la charla para quien aún no ha hablado.",
  "señala los lagos y convierte los hot cakes en mapas.",
  "al pasar, te acomoda la cobija en los pies.",
  "saluda al autobús. el autobús contesta con las luces."
 ]
]
const demo=['fg1',animals.has('badger')?'badger':S.list[0].id,'Papá','Papameles lucernarum',ideas.map((a,i)=>i===5?'':a[0]),22,0,[]],
 word=(s,n)=>typeof s==='string'&&s.length<=600&&s===clean(s)&&G.letters(s).length<=n&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}]/u.test(s),
 int=(i,n)=>Number.isInteger(i)&&i>=0&&i<=n,
 rows=x=>x[4].flatMap((s,i)=>s?[[i,s,x[7].find(r=>r[0]===i)?.[1]||'']]:[]),
 zone=(m,i)=>!!(m&1<<i),range=m=>places.filter((p,i)=>zone(m,i)).join(' · '),
 numeral=n=>'M'.repeat(floor(n/1000))+['','C','CC','CCC','CD','D','DC','DCC','DCCC','CM'][floor(n/100)%10]+['','X','XX','XXX','XL','L','LX','LXX','LXXX','XC'][floor(n/10)%10]+['','I','II','III','IV','V','VI','VII','VIII','IX'][n%10],
 folio=x=>fill('lámina {n}',{n:numeral(animals.get(x[1]).num)}),
 caption=x=>fill('fig. 1 · {animal}',{animal:animal(x[1])})
function valid(x){
 if(!Array.isArray(x)||x.length!==8)return false
 let [tag,id,n,l,e,m,k,r]=x
 return tag==='fg1'&&animals.has(id)&&word(n,18)&&word(l,48)&&Array.isArray(e)&&e.length===7&&
 e.every(s=>s===''||word(s,60))&&[5,6].includes(e.filter(Boolean).length)&&
 int(m,63)&&m>0&&int(k,4)&&Array.isArray(r)&&r.length<=3&&
 r.every(p=>Array.isArray(p)&&p.length===2&&int(p[0],6)&&e[p[0]]&&word(p[1],40))&&
 new Set(r.map(p=>p[0])).size===r.length&&G.write(x).length<=4000
}
let current,mode,epoch=0,job,pending=false,file,away=false,photo,scene=null,raf,ac,muted=true,observer
// A name stem, a zoological root and a genitive or a present participle.
const roots=Object.fromEntries('walrus odobenus snail helix stork ciconia bear ursus heron ardea badger meles swan cygnus tortoise testudo crane grus raccoon procyon cat felis mouse mus magician magus dog canis goat capra pelican pelecanus spider aranea hamster cricetus plant flora ants formica otter lutra moles talpa parrot psittacus guineapig cavia newt triton dormouse glis socks soccus bat vespertilio sheep ovis pigeon columba toad bufo grasshopper locusta giraffe giraffa moth tinea hedgehog erinaceus geese anser hen gallina elephant elephas magpie pica chameleon chamaeleo'.match(/\w+ \w+/g).map(x=>x.split(' '))),
 latin=[
 'lucernarum solis arborum culinae castrorum mensae canum cantans graphidis',
 'lucis lunae interrogans deliciarum papilionum nemorum canis auscultans sibilans',
 'radiophoni aurorae salutans libi ferriviae legens scaenae pluviae imaginum',
 'viarum crepitans capsae audiens modulans maris canis chori cochleae',
 'canis respondens ridens librorum saltans panis nominans servans auscultans',
 'tabularum aurantii coccinellae fabularum angulorum pulsans ursi dinosaurorum ambulans',
 'tinearum fragorum calendarii canum lapidum silentii lacuum straguli salutans'
 ].map(s=>s.split(' '))
function latinName(n,id,e,j){
 let root=roots[id]||'animal',parts=[]
 let stem=n.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}]/gu,'')
 if(!/^[a-z]+$/.test(stem))stem=''
 let g=stem.slice(0,13)
 let link=!g||/[aeiou]$/.test(g)||/^[aeiou]/.test(root)?'':'o'
 let genus=g+link+root
 e.forEach((s,i)=>{
  if(!s)return
  let k=ideas[i].indexOf(s)
  if(k>=0)parts.push(latin[i][k])
  else{
   let q=s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
   let words=new Set(q.match(/\p{L}+/gu)||[])
   let special=[
    ['luz luces light lights','lucernarum'],['luna moon','lunae'],['sofa sillon chair','sellae'],
    ['perro perra perros dog dogs puppy','canum'],['gato gata gatos kitten cat cats','felium'],
    ['kitchen cocina','culinae'],['pan bread toast tostada','panis'],['canta sing sings','cantans'],
    ['bici bicicleta bike','birotae'],['libro libros book books','librorum'],['tren train','ferriviae'],
    ['jardin garden planta','horti'],['garaje cochera garage','vehiculorum'],['playa beach sea mar','maris']
   ].find(([keys])=>keys.split(' ').some(w=>words.has(w)))
   parts.unshift(special?.[1]||['domus','vocis','lucis','veniens','audiens','viae','morum'][i])
  }
 })
 let endings=[...new Set(parts)]
 if(endings.length<2)endings=[...new Set([...endings,'domus','horti','librorum'])]
 return genus[0].toUpperCase()+genus.slice(1)+' '+endings[j%endings.length]
}
// Ink and rag paper. The white of each engraving takes the paper underneath.
const ink='#38291e',tea='#956c3d',red='#a02520',pine='#274b3d',gold='#f7cf80',rag='#ffefcc'
let c
function at(x=0,y=0,r=0,w=1,h=w){c.save();c.translate(x,y);c.rotate(r);c.scale(w,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(c.roundRect&&r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function oval(f,x,y,w,h=w,a=0,line=0){
 c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2)
 if(line){c.lineWidth=line;c.strokeStyle=f;c.stroke()}else{c.fillStyle=f;c.fill()}
}
function pen(f,d,w=0){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function frame(f,x,y,w,h,n=1){c.strokeStyle=f;c.lineWidth=n;c.strokeRect(x,y,w,h)}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g}
function font(n,style=''){c.font=style?style+' '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,style='',align='center'){
 font(n,style);c.direction=G.way(s);c.textAlign=align;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
// Fit complete graphemes. One unbroken word may occupy several lines.
const lineCache=new Map()
function block(s,x,y,w,h,n,f,style,align='center'){
 let key=JSON.stringify([w,h,n,style,s]),result=lineCache.get(key)
 if(!result){
  let letters=G.letters(s),lines
  for(;;){
   font(n,style);lines=[]
   let room=max(1,floor(h/(n*1.15)))
   for(let i=0;i<letters.length;){
    let j=i+1,last=0
    while(j<letters.length&&c.measureText(letters.slice(i,j+1).join('')).width<=w){
     if(letters[j]===' ')last=j
     j++
    }
    if(j<letters.length&&letters[j]!==' '&&last>i)j=last
    lines.push(letters.slice(i,j).join(''));i=j+(letters[j]===' '?1:0)
    if(lines.length>room&&n>5)break
   }
   if(lines.length<=room||n<=5)break
   n--
  }
  if(lineCache.size>100)lineCache.clear()
  result={lines,n:min(n,h/(lines.length*1.15))};lineCache.set(key,result)
 }
 n=result.n
 result.lines.forEach((l,i,a)=>text(l,x,y+(i-(a.length-1)/2)*n*1.15,n,w,f,style,align))
}
// Pointed pen. Downstrokes close to a hairline before the next letter.
const copper=[
 '8 2C2 -3 -3 12 3 10L8 2M8 1Q4 17 12 8',
 '0 8Q16 -14 9 -7Q-2 12 4 10Q10 9 9 2Q8 0 6 3Q5 6 12 5',
 '8 4C10 -5 -4 8 2 10Q5 12 10 7',
 '8 2C2 -3 -3 12 3 10L8 2M12 -8Q1 20 12 8',
 '1 7C12 3 6 -3 2 4Q-3 16 10 7',
 '0 8Q16 -17 9 -7L-1 17Q1 21 3 11Q4 7 9 7M0 2H10',
 '8 2C2 -3 -3 12 3 10L8 2M8 1Q2 22 -2 18Q-6 16 11 8',
 '0 8Q16 -15 9 -7L1 10Q14 -7 9 6Q6 15 14 7',
 '0 8L5 1Q-2 17 8 8M7 -4l-.2 .6',
 '0 8L6 1Q1 20 -4 18Q-7 17 9 7M8 -4l-.2 .6',
 '0 8Q16 -14 9 -7L1 10Q9 -3 10 2Q10 5 5 5Q5 15 13 7',
 '0 8Q15 -15 8 -7Q-4 18 9 7',
 '0 8Q9 -7 1 10Q13 -8 8 5L6 10Q18 -7 14 6Q11 15 19 7',
 '0 8Q9 -7 1 10Q14 -7 9 6Q6 15 14 7',
 '7 1C2 0 -2 11 3 10Q9 10 8 2Q7 -1 6 2Q5 5 11 4',
 '0 8Q10 -8 -1 18L3 6Q13 -5 9 6Q6 13 3 9Q10 11 13 7',
 '8 2C2 -3 -3 12 3 10L8 2M8 1L1 18L11 8',
 '0 8Q9 -4 5 1Q2 4 9 2L5 9Q5 12 11 7',
 '0 8L7 1Q8 12 1 10Q7 12 11 7',
 '0 8L9 -5Q-3 18 10 7M1 1H10',
 '0 8L5 1Q-3 20 10 1Q4 17 13 7',
 '0 8Q7 -4 4 4Q0 16 9 7Q13 -1 9 1Q7 5 13 5',
 '0 8L5 1Q-3 20 10 1Q4 17 15 6Q19 -1 15 1Q13 5 19 5',
 '0 8Q8 -5 6 7Q6 13 12 7M1 10L11 1',
 '0 8L5 1Q-3 20 10 1Q2 23 -2 17Q-3 15 12 7',
 '0 6Q3 0 10 1L2 10Q14 4 3 17Q-3 20 1 14L12 7'
].map(s=>new Path2D('M'+s))
function script(s,x,y,w){
 if(!/^[A-Z][a-z]+ [a-z]+$/.test(s))return text(s,x,y,27,w,ink,'italic')
 let advance=l=>l===' '?8:/[mw]/.test(l)?16:/[ijlt]/.test(l)?6:/[hnuv]/.test(l)?11:9
 let a=[...s.slice(1)],width=a.reduce((n,l)=>n+advance(l),23)
 at(x,y-6,0,min(1.88,w/width),1.65);c.translate(-width/2,0)
 text(s[0],12,3,25,24,ink,'italic');c.translate(22,0)
 c.strokeStyle=ink
 for(let l of a){
  if(l!==' '){
   let p=copper[l.charCodeAt(0)-97]
   c.lineWidth=.65;c.stroke(p)
   if(/[adgquynhmtip]/.test(l)){
    let j=/[adgq]/.test(l)?8:/[uy]/.test(l)?5:4
    pen(ink,j+' 1q-3 4 -3.9 9q3 -4 3.9 -9')
   }
  }
  c.translate(advance(l),0)
 }
 pop()
}
function draw(g,w,h,fn){
 let old=c;c=g;let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';c.clearRect(0,0,W,H);at((W-z*w)/2,(H-z*h)/2,0,z)
 try{fn()}finally{pop();pop();c=old}
}
const textures=new Map()
function grain(w,h,cloth=false){
 let a=textures.get(cloth)
 if(!a){
  a=el('canvas');a.width=a.height=180
  let g=a.getContext('2d'),seed=17
  for(let i=0;i<3200;i++){
   seed=Math.imul(seed,16807)>>>0
   g.fillStyle=i%2?'#fff8d628':'#4c301223';g.fillRect(seed%180,(seed>>>14)%180,i%8===0?4:1,1)
  }
  if(cloth)for(let i=0;i<180;i+=3){g.fillStyle='#ffffff14';g.fillRect(0,i,180,1);g.fillStyle='#0002';g.fillRect(i,0,1,180)}
  textures.set(cloth,a)
 }
 rect(c.createPattern(a,'repeat'),0,0,w,h)
}
function paper(w,h){
 rect(grad(0,0,w,h,'#dcc090','#f8e9c6','#fff4d6','#f4dfb5','#e7c699'),0,0,w,h)
 grain(w,h)
 frame(tea,12,12,w-24,h-24,1.6);frame(tea,16,16,w-32,h-32,.65)
}
function fern(x,y,r,z,f=ink){
 at(x,y,r,z);pen(f,'0 0Q9 -53 -7 -108',1.3)
 for(let j=0;j<10;j++)for(let i of [-1,1]){
  at(3-8*(j/10)**3,-12-9*j,-.2*j/9,i*(1-.055*j),1-.05*j)
  pen(f,'0 0Q5 -15 24 -18Q17 -3 0 0Z')
  pen('#f9e1abc0','2 -2L19 -15',.8);pop()
 }
 oval(f,-8,-108,2.5,9,-.25);pop()
}
function scroll(x,y,z,f=tea){
 for(let i of [-1,1]){
  at(x,y,0,z*i,z);pen(f,'0 0C20 -25 53 13 29 8C8 1 70 -14 103 -2M46 -1Q62 10 78 0',1.8)
  oval(f,109,-2,2.5);pen(f,'-6 0L0 -7L6 0L0 7Z');pop()
 }
}
const plates=new Map(),loading=new Map()
function etched(id){
 if(plates.has(id))return plates.get(id)
 let img
 try{img=S.image?.(id)}catch{}
 if(!img)return
 let a=el('canvas');a.width=a.height=600
 let g=a.getContext('2d')
 g.fillStyle='white';g.fillRect(0,0,600,600);g.drawImage(img,0,0,600,600)
 g.globalCompositeOperation='screen';g.fillStyle='#33261b';g.fillRect(0,0,600,600)
 if(plates.size>=8)plates.delete(plates.keys().next().value)
 plates.set(id,a);return a
}
function loadPlate(id){
 if(plates.has(id))return Promise.resolve(true)
 if(!loading.has(id))loading.set(id,Promise.resolve().then(()=>S.load(id)).then(()=>!!etched(id)).catch(()=>false).finally(()=>loading.delete(id)))
 return loading.get(id)
}
function animalArt(id,x,y,w,u=1){
 at(x,y);c.globalCompositeOperation='multiply'
 c.beginPath();c.rect(-w/2,-w/2,w,u*w);c.clip()
 let a=etched(id)
 if(a)c.drawImage(a,-w/2,-w/2,w,w)
 else{
  oval(tea,0,0,.39*w,.465*w,0,w/240)
  oval(tea,0,0,.37*w,.445*w,0,w/360)
  for(let i=-32;i<=32;i++){
   let l=.355*w*Math.sqrt(1-(i/33)**2)
   rect('#91683e50',-l,i*w*.013,2*l,.003*w)
  }
  scroll(0,0,w*.002)
 }
 pop()
}
function vignette(id,u=1){
 for(let j of [-1,1]){
  at(300,0,0,j,1)
  for(let i=0;i<16;i++)pen('#89603498','132 '+(231+i*2)+'q46 -'+(28-i)+' 135 '+(-5+i*.45),.7)
  fern(174,255,.68,1.28,pine);fern(185,250,1.31,.88,tea);fern(167,257,.23,.87,ink)
  for(let i=0;i<7;i++)oval(tea,240+i*6,143-13*sin(i*.55),2.8)
  pop()
 }
 animalArt(id,300,152,300,u)
}
function hole(x,y,z){
 at(x,y,0,z)
 for(let i=0;i<22;i++)oval(i%2?'#c49f68':'#a47a4e',32*cos(i*.29),10*sin(i*.29),6,4,i)
 oval('#563321',0,0,35,11);oval('#221816',0,2,30,8);pop()
}
function worm(x,y,z,t=1,q=0){
 at(x,y,0,z);hole(0,0,1)
 if(t>0){
  at(0,0,0,1,t)
  let X=23+4*sin(q*3)
  for(let i=0;i<8;i++){
   let a=i/7,u=X*sin(a*2.2)
   oval(ink,u,-i*9,21,10,-.28+.42*a)
   oval(grad(u-20,0,u+20,0,'#9d4831','#e68254','#ffc67a','#cc6840'),u,-i*9-1,19.5,9,-.28+.42*a)
   oval('#ffe7a7',u+8,-i*9-5,3,1)
  }
  at(.75*X,-79,-.17+.08*sin(q*2))
  oval(ink,0,0,36,32);oval(grad(-5,-24,6,31,'#ffe096','#f7975f','#c35b39'),0,0,34,30)
  pen(ink,'-14 11q7 8 15 3',2);oval('#c85635',13,10,6,3)
  pen(ink,'-8 -4Q-5 -7 -1 -4M23 -4L34 -10',2.5)
  for(let i of [-21,11]){
   oval('#fff1c6',i,-4,11,12);oval(ink,i-3,-4,4,7);oval('white',i-4,-7,1.6)
   oval(ink,i,-4,14,14,0,3.5);oval(gold,i,-4,14,14,0,1.5)
   pen(ink,i-7+' -23q5 -4 11 -2',2)
  }
  pop();pop()
 }
 pop()
}
function pencil(x,y,z,r=-.65){
 at(x,y,r,z);pen(ink,'0 0L36 -9H244V9H36Z');pen('#f2b779','4 0L37 -8V8Z');pen(red,'0 0L12 -3V3Z')
 rect('#802019',36,-8,202,16);rect('#d53c28',36,-7,202,10);rect('#ff9176',36,-5,202,2)
 rect(gold,224,-8,8,16);rect(ink,235,-8,8,16);pop()
}
// Six rooms, one of which moves whenever somebody borrows it.
function house(mask){
 frame(ink,3,3,474,250,3)
 for(let i=0;i<6;i++){
  at(80+160*(i%3),64+128*floor(i/3))
  let shade=zone(mask,i)
  if(shade)rect('#7b975b75',-74,-58,148,116)
  for(let j=-72;j<74;j+=shade?5:13)pen(shade?'#43573366':'#a8885144',j+' -56v111',.9)
  pen(ink,'-75 58V-59H75V59H52M-75 58H-56',2)
  pen(tea,'-70 55V-55H70V55M-69 -53H-39',1)
  rect(shade?pine:'#f6e6be',-65,25,130,28,3)
  text(places[i],0,39,20,124,shade?rag:ink,'bold')
  at(0,-15)
  if(i===0){
   rect(rag,-57,-31,114,57);frame(ink,-57,-31,114,57,2)
   for(let j of [-42,-13])for(let k of [-17,10]){
    oval(ink,j,k,11,11,0,2);oval(tea,j,k,7,7,0,1);oval(ink,j,k,3)
   }
   frame(ink,7,-25,43,45,1.8);frame(tea,11,-21,35,37);oval(ink,29,-2,3)
   pen(ink,'29 -29v14',4)
  }else if(i===1){
   rect(ink,-61,-28,122,56,11);rect(rag,-59,-26,118,52,10)
   for(let j of [-39,-13,13,39]){frame(ink,j-12,-15,24,38,1.5);oval(tea,j,2,1.8)}
   for(let j of [-55,55])oval(tea,j,5,5,20)
   pen(ink,'-54 -17H54',1.6)
  }else if(i===2){
   frame(ink,-60,-29,120,15,2);for(let k=-56;k<60;k+=9)rect(ink,k,-27,3,11)
   for(let j of [-30,31])oval(ink,j,11,18,18,0,2.5)
   pen(ink,'-30 11L-8 -11L2 11H-30M2 11L20 -8L31 11M-14 -5H21L18 -14H30M-16 -11H-3',2.5)
  }else if(i===3){
   for(let j of [-44,0,44]){
    oval(pine,j,-10,20,20,0,1.7)
    for(let k=0;k<8;k++)oval(pine,j+11*sin(k*.8),-10+11*cos(k*.8),3,8,-k*.8)
    pen(ink,j+' 10v16',2)
   }
  }else if(i===4){
   for(let j of [-32,32])for(let k of [-24,24])rect(ink,j-11,k-4,22,8,2)
   rect(ink,-55,-24,110,48,13);rect(rag,-52,-22,104,44,12)
   pen(ink,'-31 -18L-20 -14V14L-31 18ZM18 -14L30 -18V18L18 14Z')
   frame(tea,-16,-15,30,30);pen(tea,'34 -16h10M34 16h10',2)
  }else{
   pen(ink,'-28 0C-4 -74 17 57 47 1',4);pen(rag,'-28 0C-4 -74 17 57 47 1',1)
   rect(ink,-50,-16,26,33,6);rect(rag,-47,-13,20,27,4)
   pen(ink,'-49 -7H-61M-49 6H-61M44 1L51 -9',4);rect(ink,46,-16,12,10,2)
  }
  pop();pop()
 }
}
function trail(k){
 for(let i=0;i<4;i++){
  at(24+i*46,i%2?43:21,PI/2+.13*sin(i*5),.8)
  if(k<2){
   oval(ink,0,-6,11,16);rect(ink,-9,2,18,15,4)
   if(k===0)oval(rag,0,9,6,5)
   else for(let j=-11;j<17;j+=6)pen(rag,'-8 '+j+'l8 3 8 -3',1.2)
  }else if(k===2){
   oval(ink,0,-5,9,10);oval(ink,2,8,6,9,-.3)
   for(let j=0;j<5;j++)oval(ink,-9+j*4,-18+j*1.3,3-j*.37)
  }else if(k===3){
   for(let j=-21;j<=21;j+=7)pen(ink,'-5 '+j+'l5 3 5 -3',4)
  }else{
   oval(ink,0,5,11,9)
   for(let j=0;j<4;j++)oval(ink,-11+7*j,-5-7*sin(j),3.4,5)
  }
  pop()
 }
}
function page(g,x){
 draw(g,800,1120,()=>{
  paper(800,1120);scroll(400,43,.78)
  text(folio(x).toUpperCase(),106,48,17,144,tea)
  text(x[2],400,98,59,688,ink,'bold')
  text(x[3],400,156,36,700,tea,'italic')
  at(100,179);vignette(x[1]);pop()
  text(caption(x),400,501,21,520,tea,'italic')
  let a=rows(x),step=315/a.length
  a.forEach(([i,s,r],j)=>{
   let y=522+step*j
   rect('#96663586',45,y,710,.85)
   block(headings[i].toUpperCase(),46,y+step/2,151,step-6,16,pine,'','left')
   let rtl=G.way(s)==='rtl',edge=r?533:751
   block(s,rtl?edge:208,y+step/2,edge-208,step-5,22,ink,'normal',rtl?'right':'left')
   if(r){
    at(540,y+step/2,-.036)
    pen(red,'0 2q13 -13 28 -3m-28 3l8 1',1.6)
    block(r,124,0,180,step-5,19,red,'italic');pop()
   }
  })
  rect(tea,45,837,710,2)
  at(53,857,0,.71);house(x[5]);pop()
  text(headingsLabel(),578,880,23,300,ink,'italic')
  block(scaleLine,578,910,316,38,19,tea,'italic')
  at(478,938);trail(x[6]);pop()
  text(tracksLabel(x),578,1020,19,295)
  rect(tea,45,1051,710,1)
  text(statusLine,400,1077,26,690,ink,'italic bold')
 })
}
function headingsLabel(){return 'distribución'}
function tracksLabel(x){return fill('huellas · {kind}',{kind:tracks[x[6]]})}
function cloth(w,h){
 rect(grad(0,0,w,h,'#480f19','#982f2b','#6f2226','#43121d'),0,0,w,h,5)
 grain(w,h,true)
 for(let j of [12,16,25])frame(gold,j,j,w-2*j,h-2*j,j===16?2:.8)
 rect('#2d0d1777',4,0,6,h);rect('#ffd99930',10,0,3,h)
}
function titles(x,y,n,w){
 text('tu guía',x,y,n,w,gold,'italic bold')
 text('de campo',x,y+n*1.1,n*1.22,w,gold,'italic bold')
}
function cover(){
 cloth(360,470);titles(180,109,51,280);scroll(180,207,1.05,gold)
 for(let j of [-1,1]){
  at(180,378,0,j,1);fern(16,0,.65,1.07,gold);fern(15,4,1.25,.8,gold);pop()
 }
 worm(180,342,.78);text('II',180,418,25,80,gold,'normal')
}
function shelf(t){
 rect(grad(0,0,0,550,'#221510','#4a2d21','#150e0c'),0,0,440,550)
 for(let i=-1;i<8;i++){
  let x=i*61,y=56+43*cos(i*2+2)
  if(i===3)continue
  at(x,y)
  let f=[pine,'#6d3821','#303743','#592821','#48553a'][(i+5)%5]
  rect(grad(0,0,60,0,'#1c1310',f,f,'#1b120c'),0,0,60,479-y,6)
  for(let j of [18,24,43,100,106,420-y,440-y])rect('#efc871aa',5,j,50,1.7)
  text(numeral(i+4),30,74,21,42,gold,'normal');fern(30,243,0,.67,gold);pop()
 }
 rect(grad(0,480,0,550,'#d69a54','#905131','#3e201d','#2f1913'),0,478,440,72)
 for(let i=0;i<19;i++)rect('#ffdd991a',i*33%420,483+i*3,106,1)
 let u=ease((t-.22)/1.38)
 at(212+8*u,250+25*u,-.16*sin(PI*u),.16+.84*u,.92+.08*u);at(-180,-235)
 if(u<.2){cloth(360,470);at(180,160,0,4,1);text('II',0,0,33,50,gold,'normal');pop()}
 else cover()
 pop();pop()
}
function poster(g,x){
 draw(g,800,420,()=>{
  cloth(800,420);titles(215,121,60,337);scroll(215,261,1.33,gold)
  at(411,15,.045);paper(358,374);animalArt(x[1],179,177,300)
  text(caption(x),179,342,19,289,tea,'italic');pop()
  worm(399,359,1.64,1,1);pencil(657,364,1.1,-.58)
 })
}
function film(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g,x)
 draw(g,440,550,()=>{
  if(t<1.6){shelf(t);return}
  rect('#38241d',0,0,440,550);grain(440,550,true)
  let u=ease((t-1.6)/1.14)
  at(40-25*u,40-13*u,0,1+.14*u,1+.06*u)
  cloth(360,470);for(let i=5;i>0;i--)rect(i%2?'#ae8454':rag,4+i,6+i,349,452)
  at(4,5);paper(348,452)
  if(t<8.15){
   let out=ease((t-2.5)/.69)-ease((t-4.12)/.58)
   text(folio(x),174,38,16,220,tea,'italic')
   at(174,185);c.scale(1.37,1.37);animalArt(x[1],0,0,190,ease((t-4.34)/1.52));pop()
   if(t>4.5)text(caption(x),174,326,15,282,tea,'italic')
   worm(244,294,1.26,out,t)
   if(t<4.65)block(remarks[0],174,384,282,83,23,ink,'italic')
   else{
    let q=ease((t-5.93)/1.59)
    at();c.beginPath();c.rect(15,336,318*q,99);c.clip()
    script(x[3],174,366,302)
    scroll(174,398,1.02);pop()
    if(q>0&&q<1)pencil(15+318*q,375+6*sin(41*t),.68,-.89)
    if(q===1)text(x[2],174,420,21,290,ink,'bold')
   }
  }else{
   text(x[2],174,48,31,280,ink,'bold')
   text(x[3],174,80,19,294,tea,'italic')
   let a=rows(x),gap=289/a.length
   a.forEach(([i,s,r],j)=>{
    let y=104+j*gap
    at();c.globalAlpha=ease((t-8.25-j*.48)/.36)
    rect(tea,26,y,296,.65)
    text(headings[i].toUpperCase(),174,y+9,10.8,270,pine)
    block(s,r?125:174,y+gap/2+6,r?196:292,gap-17,15,ink,'normal')
    if(r&&t>11.3){pen(red,'224 '+(y+25)+'q4 -5 9 -3',1);block(r,277,y+gap/2+6,83,gap-14,13,red,'italic')}
    pop()
   })
   text(statusLine,159,416,15.5,255,ink,'italic bold')
   let p=ease((t-11.11)/1.36)
   pencil(490-p*188,421+4*sin(3*t),1,-.41)
  }
  pop()
  if(t<3.05)for(let i=2;i>=0;i--){
   let f=cos(PI*ease((t-1.6-i*.16)/1.12))
   if(abs(f)<.006)continue
   at(0,0,0,f,1)
   if(!i&&f>0)cover();else paper(360,470)
   pop()
  }
  pop()
 })
}
function seen(id){return animals.get(id).seen?.[lang]||animal(id)}
function hint(x){
 return [iso(x[2]),iso(x[3]),caption(x),seen(x[1]),...rows(x).map(([i,s,r])=>headings[i]+'\n'+iso(s)+(r?'\n'+fill('en rojo · {note}',{note:iso(r)}):'')),headingsLabel()+'\n'+range(x[5]),scaleLine,tracksLabel(x),statusLine].join('\n\n')
}
function waitPlate(id){
 return Promise.race([loadPlate(id),new Promise(done=>setTimeout(()=>done(false),7000))])
}
function paint(){
 if(away||job)return
 if(scene!==null)return film(M.getContext('2d'),scene,current)
 draw($('#plate').getContext('2d'),600,310,()=>{vignette(current[1]);worm(453,290,.92,1,1);hole(103,75,.43)})
 draw($('#plan').getContext('2d'),480,256,()=>house(current[5]))
 draw($('#prints').getContext('2d'),192,64,()=>trail(current[6]))
}
function clear(){
 epoch++;file=pictureFile=null;set('#save','preparar imagen');I.replaceChildren();B.value='';B.hidden=true;F.textContent='en video'
 set('#notice','');hide('#photo',true)
 if(photo){URL.revokeObjectURL(photo);photo=null;$('#photo').removeAttribute('src')}
}
function topPage(){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
let last=0
function endIntro(){
 cancelAnimationFrame(raf);scene=null;hush()
 let move=document.activeElement===$('#skip')
 hide('#intro',true);hide('#desk',false);paint()
 if(move)topPage()
}
function tick(){
 if(scene===null||away||job)return
 let t=now();scene+=max(0,t-last);last=t
 if(scene>=seconds)return endIntro()
 paint();raf=requestAnimationFrame(tick)
}
function openPage(){
 if(job||away)return
 if(calm.matches)return endIntro()
 hide('#desk',true);hide('#intro',false)
 scene=0;last=now();tick();sound(true)
}
$('#play').onclick=()=>{topPage();openPage()}
$('#skip').onclick=()=>{endIntro();topPage()}
function show(x,kind,animate=false){
 job?.abort();cancelAnimationFrame(raf);scene=null;hush()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 current=x;mode=kind;clear();set('#bad','')
 hide('#intro',true);hide('#desk',false)
 set('#folio',folio(x));set('#common',x[2]);set('#latin',x[3]);set('#caption',caption(x))
 $('#plate').setAttribute('aria-label',fill('{animal}. un gusano con lentes se asoma por la página.',{animal:seen(x[1])}))
 let d=$('#entries');d.replaceChildren()
 for(let [i,s,r] of rows(x)){
  let dl=add(d,'dl'),dt=add(dl,'dt')
  if(kind==='sample')dt.textContent=headings[i]
  else{
   let b=button(dt,headings[i],()=>annotate(i))
   b.setAttribute('aria-label',headings[i]+' · '+$('#red').textContent)
  }
  add(dl,'dd',s).dir='auto'
  if(r){let a=add(dl,'dd',r);a.className='note';a.dir='auto';a.setAttribute('aria-label',fill('en rojo · {note}',{note:r}))}
 }
 set('#rangeText',range(x[5]));set('#trackName',tracksLabel(x))
 set('#worm',remarks[x[7].length?3:kind==='sample'?1:kind==='own'?0:2])
 hide('#includes',!x[7].length)
 hide('#share',kind==='sample');hide('#keep',kind==='sample');hide('#edit',kind!=='own')
 $('#make').classList.toggle('gold',kind==='sample')
 $('#bar').prepend(kind==='sent'?$('#red'):$('#make'))
 $('#red').classList.toggle('lead',kind==='sent')
 hide('#red',kind==='sample');hide('#play',calm.matches)
 set('#make',kind==='sent'?'hazle otra':'crear ficha')
 set('#send',kind==='respuesta'?'devolver':'enviar')
 loadPlate(x[1]).then(()=>{if(x===current)paint()})
 if(animate&&!away)openPage()
 if(scene===null)paint()
}
function send(x){
 if(mode!=='sample'&&valid(x))G.send(location.origin+'/es/fieldguide/you/#'+G.write(x),{info:I,box:B})
}
$('#send').onclick=()=>send(current)
$('#big').onclick=()=>{
 G.bigger(hint(current))
 if(lang==='es'){$('#bigger').setAttribute('aria-label','en letra grande');set('#bigger button','cerrar')}
}
for(let d of [D,Q,P,K]){
 G.fit(d);d.querySelector('.back').onclick=()=>d.close()
}
function button(parent,t,fn){
 let b=add(parent,'button',t);b.type='button';b.onclick=fn;return b
}
function resetErrors(form){
 for(let e of form.querySelectorAll('[aria-invalid]')){
  e.removeAttribute('aria-invalid')
  if(form.id==='correct')e.setAttribute('aria-describedby','limits')
  else e.removeAttribute('aria-describedby')
 }
 form.querySelector('[role="alert"]').textContent=''
}
for(let form of [$('#form'),$('#correct')]){
 form.addEventListener('input',()=>resetErrors(form),true)
 form.closest('dialog').addEventListener('close',()=>resetErrors(form))
}
function error(q,s,e){
 let node=$(q),form=node.closest('form')
 resetErrors(form)
 if(e){
  let near=e.closest('fieldset,#fields .row')||e.closest('label')||e
  near.after(node)
  e.setAttribute('aria-invalid','true')
  e.setAttribute('aria-describedby',q==='#problem'?'limits problem':node.id)
 }else form.querySelector('.primary').before(node)
 set(q,s);e?.focus();node.scrollIntoView({block:'nearest'})
}
let id,mask,k,variant,custom,editing
function thumb(m,i){
 m.dataset.plate=i
 let render=()=>{if(m.dataset.plate===i&&m.isConnected)draw(m.getContext('2d'),150,150,()=>animalArt(i,75,75,148))}
 render();loadPlate(i).then(render)
}
function selected(){
 thumb($('#pick canvas'),id);set('#pick span',fill('elegir dibujo · {animal}',{animal:animal(id)}))
}
const list=$('#list')
function choose(t,tiles=false){
 observer?.disconnect();list.replaceChildren();list.className=tiles?'tiles':''
 set('#chooseTitle',t);Q.showModal();Q.scrollTop=0
}
Q.onclose=()=>observer?.disconnect()
$('#pick').onclick=()=>{
 choose('¿qué ilustración?',true)
 if(window.IntersectionObserver)observer=new IntersectionObserver(a=>{
  for(let e of a)if(e.isIntersecting){observer.unobserve(e.target);thumb(e.target,e.target.dataset.plate)}
 },{root:Q})
 for(let s of animals.values()){
  let b=button(list,'',()=>{id=s.id;Q.close();selected();suggest()})
  b.setAttribute('aria-pressed',String(id===s.id))
  let m=add(b,'canvas');m.width=m.height=240;m.setAttribute('aria-hidden','true');m.dataset.plate=s.id
  add(b,'span',animal(s.id))
  b.setAttribute('aria-label',animal(s.id)+'. '+seen(s.id))
  if(observer)observer.observe(m);else thumb(m,s.id)
 }
}
const fields=headings.map((s,i)=>{
 let row=add($('#fields'),'div');row.className='row'
 let label=add(row,'label',s),input=add(label,'textarea');input.rows=3;input.dir='auto';input.oninput=suggest
 let b=button(row,'ideas',()=>{
  choose(s)
  for(let q of [...ideas[i],'omitir'])button(list,q,()=>{input.value=q==='omitir'?'':q;Q.close();suggest();b.focus()})
 })
 b.setAttribute('aria-label',fill('ideas · {entry}',{entry:s}));return input
})
function values(){return fields.map(e=>clean(e.value))}
function suggest(){
 if(!custom)L.value=clean(N.value)?latinName(clean(N.value),id,values(),variant):''
}
L.oninput=()=>custom=true
N.oninput=suggest
for(let [input,next] of [[N,'#pick'],[L,'#another']])input.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();$(next).focus()}
}
$('#another').onclick=()=>{if(!clean(N.value))return N.focus();custom=false;variant++;suggest()}
function mark(){
 draw($('#map').getContext('2d'),480,256,()=>house(mask))
 ;[...$('#rooms').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(zone(mask,i))))
 ;[...$('#feet').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
}
places.forEach((s,i)=>button($('#rooms'),s,()=>{mask^=1<<i;mark()}))
tracks.forEach((s,i)=>{
 let b=button($('#feet'),'',()=>{k=i;mark()}),a=add(b,'canvas');a.width=192;a.height=64;a.setAttribute('aria-hidden','true')
 draw(a.getContext('2d'),192,64,()=>trail(i));add(b,'span',s)
})
let brush=null
const map=$('#map')
function shade(e){
 if(brush?.pointer!==e.pointerId)return
 let b=map.getBoundingClientRect(),u=3*(e.clientX-b.left)/b.width,v=2*(e.clientY-b.top)/b.height
 if(u<0||v<0||u>=3||v>=2){brush.prev=null;return}
 let [a,d]=brush.prev||[u,v],cuts=[0,1],before=mask
 for(let t of [(1-a)/(u-a),(2-a)/(u-a),(1-d)/(v-d)])if(t>0&&t<1)cuts.push(t)
 cuts.sort((x,y)=>x-y)
 for(let j=1;j<=cuts.length;j++){
  let t=j===cuts.length?1:(cuts[j-1]+cuts[j])/2
  let i=t===1?floor(v)*3+floor(u):floor(d+t*(v-d))*3+floor(a+t*(u-a))
  brush.on??=!zone(mask,i)
  if(zone(mask,i)!==brush.on)mask^=1<<i
 }
 brush.prev=[u,v]
 if(mask!==before)mark()
}
map.onpointerdown=e=>{
 if(brush||e.button)return
 try{map.setPointerCapture(e.pointerId)}catch{return}
 brush={pointer:e.pointerId}
 shade(e)
}
map.onpointermove=shade
// A fast brush across the plan must not start a fling inside the dialog.
map.addEventListener('touchmove',e=>{if(brush&&e.cancelable)e.preventDefault()},{passive:false})
addEventListener('blur',()=>{brush=null})
function lift(e){
 if(!brush||e.pointerId!==brush.pointer)return
 if(e.type==='pointerup')shade(e)
 brush=null
}
map.onlostpointercapture=lift
addEventListener('pointerup',lift);addEventListener('pointercancel',lift)
D.onclose=()=>brush=null
function maker(edit){
 if(job)return
 editing=edit;variant=0;custom=edit
 let x=edit?current:demo
 id=x[1];N.value=edit?x[2]:'';L.value=edit?x[3]:'';mask=x[5];k=x[6]
 fields.forEach((e,i)=>e.value=edit?x[4][i]:i<5?ideas[i][floor(Math.random()*9)]:'')
 set('#error','');D.showModal();D.scrollTop=0;selected();mark();N.focus()
}
$('#make').onclick=()=>maker(false)
$('#edit').onclick=()=>maker(true)
$('#form').onsubmit=e=>{
 e.preventDefault()
 let n=clean(N.value),l=clean(L.value),a=values()
 if(!word(n,18))return error('#error','un nombre común de hasta 18 letras.',N)
 if(!word(l,48))return error('#error','un nombre en latín de hasta 48 letras.',L)
 let i=a.findIndex(s=>s&&!word(s,60))
 if(i>=0)return error('#error','hasta 60 letras aquí.',fields[i])
 if(![5,6].includes(a.filter(Boolean).length))return error('#error','deja cinco o seis apartados en la ficha.',fields[0])
 if(!mask)return error('#error','elige al menos un lugar.',$('#rooms button'))
 let x=['fg1',id,n,l,a,mask,k,editing?current[7].filter(([j])=>a[j]):[]]
 if(!valid(x))return error('#error','un poco más corto para que quepa en el enlace.')
 show(x,'own');topPage();sound()
}
function annotate(slot){
 let d=$('#notes');d.after($('#problem'));d.replaceChildren();set('#problem','')
 for(let [i,s,r] of rows(current)){
  let l=add(d,'label',headings[i]+' · ');add(l,'bdi',s)
  let e=add(l,'textarea');e.rows=2;e.dir='auto';e.dataset.slot=i;e.value=r
  e.setAttribute('aria-describedby','limits')
  e.oninput=()=>{
   let count=[...d.querySelectorAll('textarea')].filter(t=>clean(t.value)).length
   set('#problem',count>3?'en el margen caben tres notas.':G.letters(clean(e.value)).length>40?'hasta 40 letras aquí.':'')
   if($('#problem').textContent)l.after($('#problem'))
  }
 }
 P.showModal();P.scrollTop=0
 let field=P.querySelector('textarea[data-slot="'+slot+'"]')
 if(field){field.focus();field.scrollIntoView({block:'center'})}
}
$('#red').onclick=()=>annotate()
$('#correct').onsubmit=e=>{
 e.preventDefault()
 let x=current.slice(),a=x[7]=[]
 for(let b of $('#notes').querySelectorAll('textarea')){
  let s=clean(b.value)
  if(!s)continue
  if(a.length===3)return error('#problem','en el margen caben tres notas.',b)
  if(!word(s,40))return error('#problem','hasta 40 letras aquí.',b)
  a.push([+b.dataset.slot,s])
 }
 if(!a.length&&!current[7].length)return error('#problem','escribe una nota junto a un apartado.',$('#notes textarea'))
 if(!valid(x))return error('#problem','un poco más corto para que quepa en el enlace.')
 show(x,mode==='own'?'own':'respuesta');topPage();sound()
}
function library(){
 let a=JSON.parse(localStorage.getItem('fieldguide.pages')||'[]')
 if(!Array.isArray(a))throw 0
 return a.filter(valid)
}
$('#keep').onclick=()=>{
 try{
  let a=library(),s=JSON.stringify(current)
  if(!a.some(x=>JSON.stringify(x)===s))a.push(current)
  localStorage.setItem('fieldguide.pages',JSON.stringify(a))
  set('#notice',fill('en el índice, bajo {latin}.',{latin:iso(current[3])}))
 }catch{set('#notice','este navegador no puede guardar la ficha. guarda la imagen o el enlace.')}
}
$('#index').onclick=()=>{
 if(scene!==null)endIntro()
 let d=$('#pages');d.replaceChildren()
 try{
  let a=library().sort((x,y)=>x[3].localeCompare(y[3],lang,{sensitivity:'base'})),prev=''
  if(!a.length)set('#pages','aún no hay fichas. ya miré debajo de la tapa.')
  for(let x of a){
   let first=G.letters(x[3])[0].toUpperCase()
   if(prev!==first){prev=first;add(d,'h3',first)}
   let b=button(d,'',()=>{show(x,'kept');topPage()})
   add(b,'i',x[3]).dir='auto';add(b,'bdi',x[2])
   if(x[7].length)add(b,'span',' · '+$('#red').textContent)
  }
 }catch{set('#pages','este navegador no puede abrir el índice.')}
 K.showModal();K.scrollTop=0
}
function sounds(events,length,rate=48000){
 let frames=round(rate*length)
 let b=ac?ac.createBuffer(1,frames,rate):new AudioBuffer({numberOfChannels:1,length:frames,sampleRate:rate})
 let a=b.getChannelData(0),seed=15
 for(let [start,kind] of events){
  function play(t,d,hz,sweep,level,rough=0,decay=5){
   let low=0,phase=0
   for(let i=0,j=round((start+t)*rate);i<rate*d&&j<a.length;i++,j++){
    let u=i/rate/d
    phase+=2*PI*(hz+sweep*u)/rate
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    low+=(seed/2147483648-1-low)*.36
    a[j]+=level*min(1,i/(rate*.004),(1-u)*40)*Math.exp(-u*decay)*(sin(phase)*(1-rough)+rough*low)
   }
  }
  if(kind===0){play(0,.49,0,0,.21,1,3);play(.02,.16,174,-65,.085,.45)}
  if(kind===1){play(0,.51,139,-78,.43,.18,8);play(.03,.19,312,-140,.19,.68)}
  if(kind===2){play(0,.22,565,460,.07);play(.13,.48,1020,-6,.065)}
  if(kind===3)for(let i=0;i<6;i++)play(i*.047,.069,0,0,.16,1,2)
 }
 return b
}
function track(){return sounds([[.3,0],[1.55,1],[1.8,0],[2.08,0],[2.42,0],[3,2],[4.42,0],[6,3],[6.47,3],[7,3],[8.1,0],[11.5,3],[12.39,1]],seconds)}
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(long=false){
 if(muted||away||job)return
 hush()
 let a
 function fail(){
  if(ac!==a&&ac)return
  hush();muted=true;set('#sound','reintentar');$('#sound').setAttribute('aria-pressed','false')
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource()
  s.buffer=long?track():sounds([[0,0],[.16,2]],1)
  s.connect(a.destination);a.resume().catch(()=>{if(ac===a)fail()})
  s.start(0,long?scene||0:0)
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},760)
  s.onended=()=>{if(ac===a)hush()}
 }catch{fail()}
}
$('#sound').onclick=()=>{
 muted=!muted;$('#sound').setAttribute('aria-pressed',String(!muted))
 set('#sound',muted?'sin audio':'sonido')
 if(muted)hush();else sound(scene!==null)
}
let pictureFile
$('#save').onclick=async()=>{
 if(job||pending||away)return
 if(pictureFile)return share(pictureFile)
 let x=current,id=epoch
 pending=true;set('#notice','')
 try{
  let [,ok]=await Promise.all([document.fonts?.ready,waitPlate(x[1])])
  if(id!==epoch||away)return
  if(!ok)return set('#notice','aún no llega el grabado. inténtalo de nuevo para tener la ilustración.')
  let a=el('canvas');a.width=2400;a.height=3360;page(a.getContext('2d'),x)
  let blob=await new Promise(r=>a.toBlob(r));a.width=a.height=0
  if(id!==epoch)return
  if(!blob)throw 0
  if(photo)URL.revokeObjectURL(photo)
  let img=$('#photo');img.alt=hint(x);img.src=photo=URL.createObjectURL(blob);img.hidden=false
  pictureFile=new File([blob],'field-guide.png',{type:'image/png'})
  set('#save','enviar o guardar')
  set('#notice','también puedes mantener presionada la imagen.')
 }catch{if(id===epoch)set('#notice','esta vez no salió la imagen. prueba con el enlace.')}
 finally{pending=false}
}
async function share(f){
 let files=[f],id=epoch
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(epoch!==id)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name;document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 if(f===file)I.textContent='¿no se guardó? abre esta página en el navegador.'
}
// When AAC is missing, put 420 VP8 frames and the Opus packets on one 14-second clock.
// This one short WebM cluster fits in signed millisecond offsets.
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
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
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
function webm(b,track,a,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=document.createElement('canvas');canvas.width=864;canvas.height=1080
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);film(g,0,b)
  let stream=canvas.captureStream(30),chunks=[],r,frame,done=false,full=false
  function stop(ok){
   if(done)return
   done=true;cancelAnimationFrame(frame)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:'video/webm'}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:4400000})
   signal.addEventListener('abort',()=>stop(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=()=>stop(false);r.onstop=()=>stop(full)
   r.start()
   let zero=a.currentTime+.08,limit=now()+seconds+4
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(now()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     film(g,t,b);progress(t/seconds);frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
const music=$('#music')
music.onchange=()=>{
 file=null;F.textContent='en video';I.replaceChildren();B.hidden=true
}
const support=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||pending)return
 if(file)return share(file)
 let x=current;if(mode==='sample')return
 I.replaceChildren();B.hidden=true;hush()
 let recorder,token=job=new AbortController(),signal=token.signal,
 controls=[...document.querySelectorAll('button,input,textarea')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30},sound=null,score
  if(music.checked)try{
   recorder=new(window.AudioContext||window.webkitAudioContext)()
   recorder.resume().catch(()=>{})
   signal.addEventListener('abort',()=>G.close(recorder),{once:true})
  }catch{}
  let m=await support
  if(signal.aborted)return
  if(music.checked)try{score=louder(track(),2);if((await m.canFilm({...spec,sound:score})).ok)sound=score}catch{}
  let [,ok]=await Promise.all([document.fonts?.ready,waitPlate(x[1])])
  if(!ok){
   if(!signal.aborted)I.textContent='aún no llega el grabado. inténtalo de nuevo para tener la ilustración.'
   return
  }
  if(signal.aborted)return
  if(!sound&&score&&window.AudioEncoder&&window.VideoEncoder)try{
   let blob=await fixedWebm(x,score,signal,onProgress)
   if(!signal.aborted)file=new File([blob],'field-guide.webm',{type:'video/webm'})
   return
  }catch{if(signal.aborted)return}
  if(!sound&&score&&recorder?.state==='running'&&window.MediaRecorder?.isTypeSupported?.('video/webm;codecs=vp8,opus')){
   try{
    let blob=await webm(x,score,recorder,signal,onProgress)
    if(!signal.aborted)file=new File([blob],'field-guide.webm',{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  G.close(recorder)
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  if(signal.aborted)return
  let out=await m.film({...spec,seconds,signal,sound,bitrate:4400000,onProgress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'field-guide.mp4',{type:'video/mp4'})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(recorder);controls.forEach(b=>b.disabled=false);job=null;F.textContent=file?'envía/guarda':'en video';paint()
 }
}
let here
function load(){
 here=location.href
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x))throw 0}
  catch{show(demo,'sample');set('#bad',"falta parte del enlace. aquí tienes un ejemplo.");return}
  show(x,'sent',true)
 }else show(demo,'sample')
}
function navigate(){if(!away&&here!==location.href){load();topPage()}}
G.nap(()=>{
 away=true;brush=null;cancelAnimationFrame(raf)
 if(ac&&scene!==null){
  muted=true;set('#sound','reintentar');$('#sound').setAttribute('aria-pressed','false')
 }
 hush();job?.abort()
},()=>{
 away=false;navigate()
 if(scene!==null){cancelAnimationFrame(raf);last=now();tick()}else paint()
})
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
calm.onchange=()=>{hide('#play',calm.matches);if(calm.matches&&scene!==null)endIntro()}
load()
Promise.all([400,500,600].map(w=>document.fonts?.load(w+' 24px Jost'))).then(()=>{lineCache.clear();paint();if(D.open)mark()},paint)
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.FIELDGUIDE={seconds,ready:loadPlate(demo[1]),draw:(ctx,t)=>film(ctx,t,demo)}
})()
