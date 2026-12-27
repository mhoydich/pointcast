/* The stamps of our street · pointcast.xyz/swaps/stamp.js
 * Forty of them: thirty for the album, one a day, and ten more who work the late shift. The animals were engraved by
 * ChatGPT's picture engine from descriptions by Claude, December 2026.
 * The frames, the inks and the perforations are drawn here. CC0: print them, stick them on things. */
(()=>{
'use strict'
const INKS={};
`carmine|carmín|b3222c
ultramarine|ultramar|2a3f9d
bottle green|verde botella|1d5b41
sepia|sepia|5a3d28
burnt orange|naranja quemado|bf5418
violet|violeta|5b3a8c
peacock blue|azul pavo real|0f6c86
olive|verde olivo|68671f
vermilion|bermellón|cf3a21
slate|pizarra|44515f
claret|vino tinto|7a1f3a
bistre|bistre|85652b
plum|ciruela|6d2a5f
chestnut|castaño|87431f
sage green|verde salvia|557650
prussian blue|azul de Prusia|163c63
indigo|índigo|333a7b
lilac|lila|85549c
myrtle green|verde mirto|2c5a3b
lamp black|negro de humo|2b2724
sea green|verde mar|267b6c
rose|rosa|c4436b
emerald|esmeralda|1d8248
red brown|café rojizo|9a3b26
mandarin|mandarina|d4621a
steel blue|azul acero|4a6e90
scarlet|escarlata|c41f2e
midnight blue|azul medianoche|1c2350
lavender gray|gris lavanda|716e92
old gold|oro viejo|9d7110
moss green|verde musgo|5f7027
bronze green|verde bronce|42512b
amber|ámbar|b87614
dove gray|gris paloma|7a7069
raw umber|tierra de sombra|604a34
turquoise|turquesa|13808a
brick red|rojo ladrillo|a8452f
pewter|peltre|586670
cobalt|cobalto|1f4f9c
malachite|malaquita|147a59`.split('\n').forEach(s=>{let [en,es,c]=s.split('|');INKS[en]={en,es,color:'#'+c}})
// what's in each picture, for anybody who can't see it. same order as the list
const seen=`a walrus in a bow tie with a question mark stuck to his forehead|una morsa de moño con un signo de interrogación pegado en la frente
a snail in a mail cap with a satchel buckled round his shell|un caracol con gorra de cartero y una bolsa abrochada al caparazón
a stork in a bellhop’s cap and small glasses with a very large key in her beak|una cigüeña con gorra de botones y lentes chiquitos, con una llave enorme en el pico
a bear in a suit and round glasses pointing at one small cloud|un oso de traje y lentes redondos que señala una sola nube
a heron with an auctioneer’s hammer in his beak|una garza con un martillo de subasta en el pico
a badger in a sash looking hard at a fork|un tejón con una banda cruzada que mira fijamente su tenedor
a swan singing into an old microphone with her eyes shut|un cisne que canta con los ojos cerrados frente a un micrófono antiguo
a tortoise setting off, with one small suitcase beside him|una tortuga que sale de viaje con una maletita al lado
a crane in a letter carrier’s cap with a bundle of cards under one wing|una grulla con gorra de cartero y un paquete de tarjetas bajo el ala
a raccoon in a white shirt with the sleeves rolled up, holding a fork to the light|un mapache de camisa blanca arremangada que mira un tenedor a contraluz
a tabby cat writing a note, concentrating|un gato atigrado que escribe una nota, muy concentrado
a mouse in a town crier’s coat and three-cornered hat ringing a bell nearly his own size|un ratón con casaca y sombrero de tres picos que toca una campana casi de su tamaño
a white rabbit in a tailcoat looking into his own top hat|un conejo blanco de frac que se asoma a su propio sombrero de copa
a dog with one ear up and a paw on an old telephone|un perro con una oreja parada y una pata sobre un teléfono antiguo
a goat drawing on a napkin with the pencil in her mouth|una cabra que dibuja en una servilleta con el lápiz en la boca
a pelican in a bow tie with a cloth over one wing and an order pad in the other|un pelícano de moño con un trapo en un ala y una libreta de comandas en la otra
a spider sitting on a glass Christmas ornament|una araña sobre una esfera de Navidad
a hamster with both cheeks completely full, holding one more grape|un hámster con los dos cachetes llenos y una uva más en las manos
a plant in a pot, wearing reading glasses|una planta en su maceta, con lentes de leer
nine ants in a line carrying one pencil|nueve hormigas en fila que cargan un lápiz
an otter floating on her back with a clipboard on her stomach and a pencil behind one ear|una nutria que flota de espaldas con una tabla en la panza y un lápiz en la oreja
two moles leaning on the lever of a press, stamping out one candy heart|dos topos que empujan la palanca de una prensa y sacan un corazón de dulce
a parrot in a bow tie with one claw raised, about to speak|un loro de moño con una pata en alto, a punto de hablar
a guinea pig in a referee’s shirt holding up a leaf of lettuce|un conejillo de Indias con camiseta de árbitro que levanta una hoja de lechuga
a newt in a stationmaster’s cap at a microphone|un tritón con gorra de jefe de estación frente a un micrófono
a sleepy dormouse in a cardigan with a watch pinned to it, holding a teaspoon|una lirona adormilada de suéter, con un reloj prendido y una cucharita en la mano
two striped socks that don’t match, with a fountain pen tucked into one of them|dos calcetines de rayas que no hacen juego, uno con una pluma fuente en el doblez
a bat hanging upside down beside a small bell, very nearly asleep|un murciélago colgado de cabeza junto a una campanita, casi dormido
a sheep in bed in a striped nightcap, wide awake|una oveja en la cama con gorro de dormir a rayas, bien despierta
a pigeon with a medal round her neck, up on a small round stand|una paloma con una medalla al cuello, arriba de un pedestal redondo
a toad in a velvet jacket, one eye shut, holding a jelly bean up to the light|un sapo de saco de terciopelo, con un ojo cerrado, que mira un frijolito de dulce a contraluz
a grasshopper in a cap and apron putting a bicycle wheel straight|un saltamontes de gorra y delantal que endereza una rueda de bicicleta
a giraffe in a guide’s cap with a rolled umbrella in her mouth|una jirafa con gorra de guía y un paraguas cerrado en la boca
a moth with her wings spread on a pleated lampshade|una polilla con las alas abiertas sobre la pantalla de una lámpara
a hedgehog in a visor and rolled sleeves at an adding machine, with a very long receipt|un erizo con visera y mangas arremangadas frente a una sumadora, con un recibo larguísimo
two geese in headscarves on either side of a gate, looking in opposite directions|dos gansas con pañoleta, una a cada lado de una reja, que miran para lados contrarios
a hen in reading glasses peeling a star off a roll of stickers|una gallina con lentes de leer que despega una estrella de un rollo de calcomanías
an elephant from very close, with a piece of string tied in a bow round her trunk|una elefanta de muy cerca, con un cordón atado en moño en la trompa
a magpie with a key in her beak, standing on a boot, an umbrella and a pair of gloves|una urraca con una llave en el pico, parada sobre una bota, un paraguas y unos guantes
a chameleon with a magnifying glass, one eye on a stamp and the other on you|un camaleón con una lupa, un ojo en la estampilla y el otro en ti`.split('\n').map(s=>{let [en,es]=s.split('|');return {en,es}})
// id | the page it works on | English | Spanish | ink | window | where the picture sits (middle x, middle y, how much of it) | what the catalogue says, in both
const list=`walrus|forehead|the walrus|la morsa|carmine|round|.5,.5,1|hasn’t been told who he is.|nadie le ha dicho quién es.
snail|late|the snail|el caracol|ultramarine|arch|.5,.5,1|first class, in his opinion.|primera clase, según él.
stork|when|the stork|la cigüeña|bottle green|oval|.5,.5,1|she’ll pencil you in.|te apunta a lápiz.
bear|weatherman|the bear|el oso|sepia|round|.5,.5,1|said sun. brought the umbrella.|dijo que sol. trajo paraguas.
heron|auction|the heron|la garza|burnt orange|arch|.5,.5,1|nearly had it. twice.|casi se lo lleva. dos veces.
badger|bracket|the badger|el tejón|violet|cut|.5,.5,1|fries or mashed? he can wait.|¿papas fritas o puré? él espera.
swan|karaoke|the swan|el cisne|peacock blue|oval|.5,.5,1|one song. all the wing movements.|una canción. se sabe hasta los aleteos.
tortoise|suitcase|the tortoise|la tortuga|olive|round|.5,.5,1|once around the block. home by spring.|una vuelta a la cuadra. vuelve en primavera.
crane|nengajo|the crane|la grulla|vermilion|arch|.5,.5,1|keeps it safe until january first.|lo guarda hasta el primero de enero.
raccoon|potluck|the raccoon|el mapache|slate|cut|.5,.5,1|brought the list. ate the list.|trajo la lista. se comió la lista.
cat|sitter|the cat|el gato|claret|round|.5,.5,1|fed at six. and again at seven.|cenó a las seis. y otra vez a las siete.
mouse|resolved|the mouse|el ratón|bistre|arch|.5,.5,1|takes notes. very small ones.|toma apuntes. muy chiquitos.
magician|trick|the magician|el mago|plum|oval|.5,.5,1|it was in there a minute ago.|hace un minuto estaba ahí.
dog|dog|the dog|el perro|chestnut|arch|.5,.5,1|a paw on it, in case it rings.|con la pata encima, por si suena.
goat|napkin|the goat|la cabra|sage green|cut|.5,.5,1|drew the map. ate the river.|dibujó el mapa. se comió el río.
pelican|menu|the pelican|el pelícano|prussian blue|round|.5,.5,1|recommends the fish.|recomienda el pescado.
spider|decorations|the spider|la araña|indigo|oval|.5,.5,1|first into the box, last one out.|primera en la caja, última en salir.
hamster|grapes|the hamster|el hámster|lilac|round|.5,.5,1|on the ninth grape.|va por la novena uva.
plant|outofoffice|the plant|la planta|myrtle green|arch|.5,.5,1|covering for everybody until monday.|cubre a todos hasta el lunes.
ants|friday|the ants|las hormigas|lamp black|wide|.5,.575,1.03|nine of them. one pencil.|son nueve. un lápiz.
otter|ducks|the otter|la nutria|sea green|cut|.5,.5,1|counting. please don’t talk to her.|está contando. no le hables, por favor.
moles|hearts|the moles|los topos|rose|round|.5,.5,1|one heart at a time.|un corazón a la vez.
parrot|myname|the parrot|el loro|emerald|oval|.5,.5,1|he’s been practicing your name.|lleva rato practicando tu nombre.
guineapig|squares|the guinea pig|el conejillo de Indias|red brown|arch|.5,.5,1|his decision is final, he thinks.|su decisión es definitiva. eso cree.
newt|onmyway|the newt|el tritón|mandarin|wide|.505,.55,1.2|announcing a slight delay.|anuncia un ligero retraso.
dormouse|visiting|the dormouse|la lirona|steel blue|round|.5,.5,1|it’s past eight. she hasn’t noticed.|ya dieron las ocho. ella ni cuenta se dio.
socks|thankyou|the socks|los calcetines|scarlet|cut|.5,.5,1.05|they take turns with the pen.|se turnan para escribir.
bat|early|the bat|el murciélago|midnight blue|cut|.5,.5,1.04|midnight, at half past seven.|medianoche, a las siete y media.
sheep|envelope|the sheep|la oveja|lavender gray|round|.5,.5,1|counting people. on nine hundred.|cuenta personas. ya lleva novecientas.
pigeon|awards|the gold pigeon|la paloma de oro|old gold|arch|.5,.5,1.06|and the award goes to her. again.|y el premio es para ella. otra vez.
toad|beans|the toad|el sapo|moss green|round|.5,.5,1|counted them twice. one’s missing.|los contó dos veces. falta uno.
grasshopper|bicycle|the grasshopper|el saltamontes|bronze green|cut|.5,.5,1|he’ll have a look at the brakes.|él le echa un ojo a los frenos.
giraffe|overhere|the giraffe|la jirafa|amber|arch|.5,.48,1|you’ll see her before she sees you.|la vas a ver antes que ella a ti.
moth|guestroom|the moth|la polilla|dove gray|oval|.5,.5,1.04|left a light on for you. and for her.|te dejó la luz prendida. a ti y a ella.
hedgehog|check|the hedgehog|el erizo|raw umber|round|.5,.5,1.02|he’s rounding in your favor.|está redondeando a tu favor.
geese|truce|the geese|las gansas|turquoise|cut|.5,.5,1|not speaking. sharing a stamp.|no se hablan. comparten estampilla.
hen|goldstar|the hen|la gallina|brick red|arch|.5,.5,1|she saw what you did there.|vio lo que hiciste. muy bien.
elephant|elephant|the elephant|la elefanta|pewter|round|.5,.5,.97|the bow is so she won’t forget.|el moño es para que no se le olvide.
magpie|leftbehind|the magpie|la urraca|cobalt|cut|.5,.5,1|it isn’t hers. she’s minding it.|no es suyo. lo está cuidando.
chameleon|swaps|the chameleon|el camaleón|malachite|oval|.5,.5,1|he isn’t in the album. it’s his album.|no sale en el álbum. el álbum es suyo.`.split('\n').map((s,i)=>{
 let [id,page,en,es,ink,win,at,note,nota]=s.split('|')
 return {id,n:i+1,page,name:{en,es},ink:INKS[ink],win,at:at.split(',').map(Number),note:{en:note,es:nota},seen:seen[i],w:win==='wide'?158:100,h:win==='wide'?96:124}
}),by=Object.fromEntries(list.map(s=>[s.id,s]))
const pic={},sprites=new Map(),el=()=>document.createElement('canvas'),TAU=Math.PI*2
let src=(document.currentScript?.src||'').replace(/stamp\.js.*$/,'')+'s/',told=new Set()
// one engraving. the promise is kept, so asking twice costs nothing
function load(id){
 let p=pic[id]; if(p)return p.wait
 p=pic[id]={img:new Image,ok:false};p.img.decoding='async'
 p.wait=new Promise(done=>{p.img.onload=()=>{p.ok=true;for(let k of sprites.keys())if(k.startsWith(id+'|'))sprites.delete(k);told.forEach(f=>f(id));done(true)};p.img.onerror=()=>{delete pic[id];done(false)}})
 p.img.src=src+id+'.webp';return p.wait
}
function shape(c,win,x,y,w,h){
 c.beginPath()
 if(win==='round')c.arc(x+w/2,y+h/2,Math.min(w,h)/2,0,TAU)
 else if(win==='oval')c.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,TAU)
 else if(win==='arch'){let r=w/2;c.moveTo(x,y+h);c.lineTo(x,y+r*.82);c.bezierCurveTo(x,y+r*.2,x+r*.45,y,x+r,y);c.bezierCurveTo(x+w-r*.45,y,x+w,y+r*.2,x+w,y+r*.82);c.lineTo(x+w,y+h);c.closePath()}
 else{let k=win==='wide'?6:11;c.moveTo(x+k,y);c.lineTo(x+w-k,y);c.quadraticCurveTo(x+w-k,y+k,x+w,y+k);c.lineTo(x+w,y+h-k);c.quadraticCurveTo(x+w-k,y+h-k,x+w-k,y+h);c.lineTo(x+k,y+h);c.quadraticCurveTo(x+k,y+h-k,x,y+h-k);c.lineTo(x,y+k);c.quadraticCurveTo(x+k,y+k,x+k,y);c.closePath()}
}
const letters=(c,s,x,y,size,max,gap=.1,weight=600)=>{
 c.textAlign='center';c.textBaseline='alphabetic';let f=z=>{c.font=`${weight} ${z}px Jost,Futura,"Avenir Next",sans-serif`;if('letterSpacing' in c)c.letterSpacing=(z*gap).toFixed(2)+'px'}
 f(size);let m=c.measureText(s).width;if(m>max)f(size*=max/m);c.fillText(s,x+('letterSpacing' in c?size*gap/2:0),y);if('letterSpacing' in c)c.letterSpacing='0px'
}
// the plate, in black on white, a hundred units wide. the ink goes on afterwards
function plate(c,s,lang){
 let {w:W,h:H,win}=s,wide=win==='wide',m=6.2,x=m,y=m,w=W-2*m,h=H-2*m
 c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#000';c.fillRect(x,y,w,h)
 // engine turning: two families of waves, cut out of the solid
 c.save();c.beginPath();c.rect(x+1.3,y+1.3,w-2.6,h-2.6);c.clip();c.strokeStyle='#fff';c.lineWidth=.3
 for(let f of [1,-1])for(let k=-2;k<h/2.05;k++){c.beginPath();for(let i=0;i<=60;i++){let u=i/60,q=x+u*w,v=y+k*2.05+f*Math.sin(u*TAU*3+k*.42)*2.9+Math.cos(u*TAU)*3;i?c.lineTo(q,v):c.moveTo(q,v)}c.stroke()}
 c.restore()
 c.strokeStyle='#fff';c.lineWidth=.55;c.strokeRect(x+1.3,y+1.3,w-2.6,h-2.6)
 let top=wide?10.5:11.5,foot=wide?14:19.5
 c.fillStyle='#000';c.fillRect(x+1.6,y+1.6,w-3.2,top-1.2);c.fillRect(x+1.6,y+h-foot,w-3.2,foot-1.6)
 c.lineWidth=.4;c.beginPath();c.moveTo(x+1.6,y+top+.9);c.lineTo(x+w-1.6,y+top+.9);c.moveTo(x+1.6,y+h-foot-.6);c.lineTo(x+w-1.6,y+h-foot-.6);c.stroke()
 c.fillStyle='#fff';letters(c,lang==='es'?'NUESTRA CALLE':'OUR STREET',W/2,y+(wide?8:8.6),wide?6.4:6.9,w-22,.2)
 // the window
 let room=h-top-foot-3.6,gw=win==='oval'?w-12:wide?w-9:Math.min(w-7,room),gh=win==='oval'?room:wide?room:Math.min(room,gw),gx=W/2-gw/2,gy=y+top+1.6+(room-gh)/2
 shape(c,win,gx,gy,gw,gh);c.fillStyle='#fff';c.fill();c.lineWidth=2.6;c.strokeStyle='#fff';c.stroke();c.lineWidth=.7;c.strokeStyle='#000';c.stroke()
 shape(c,win,gx+1.1,gy+1.1,gw-2.2,gh-2.2);c.lineWidth=.3;c.stroke()
 let p=pic[s.id];c.save();shape(c,win,gx+1.3,gy+1.3,gw-2.6,gh-2.6);c.clip()
 if(p?.ok){
  let [cx,cy,z]=s.at,q=p.img.naturalWidth
  c.globalCompositeOperation='multiply'
  if(wide){let sw=q*z,sh=sw*(gh-2.6)/(gw-2.6);c.drawImage(p.img,(cx-z/2)*q,cy*q-sh/2,sw,sh,gx+1.3,gy+1.3,gw-2.6,gh-2.6)}
  else{let d=Math.max(gw,gh)/z;c.drawImage(p.img,gx+gw/2-cx*d,gy+gh/2-cy*d,d,d)}
 }else{c.strokeStyle='#000';c.lineWidth=.16;for(let i=0;i<gh;i+=1.5){c.beginPath();c.moveTo(gx,gy+i);c.lineTo(gx+gw,gy+i);c.stroke()}}
 c.restore()
 // the name, and what it costs
 let by=y+h-foot
 c.fillStyle='#fff';letters(c,(s.id==='guineapig'&&lang==='es'?'conejillo de Indias':s.name[lang]).toUpperCase(),W/2,by+(wide?9.3:8.6),wide?6.6:7,w-(wide?46:36),.1)
 if(!wide)letters(c,lang==='es'?'UN HOLA':'ONE HELLO',W/2,by+15.2,3.9,w-34,.24,500)
 for(let q of [x+(wide?10.5:9),x+w-(wide?10.5:9)]){c.beginPath();c.ellipse(q,by+foot/2-.9,wide?5.6:6,wide?5.2:6.9,0,0,TAU);c.fillStyle='#fff';c.fill();c.lineWidth=.35;c.strokeStyle='#000';c.beginPath();c.ellipse(q,by+foot/2-.9,wide?4.9:5.3,wide?4.5:6.2,0,0,TAU);c.stroke();c.fillStyle='#000';letters(c,'1',q,by+foot/2+(wide?2.2:2.6),wide?8.6:10,20,0,700)}
}
function make(s,lang,px,gray){
 let k=px/s.w,W=Math.round(px),H=Math.round(s.h*k),a=el(),c=a.getContext('2d');a.width=W;a.height=H
 c.setTransform(k,0,0,k,0,0);plate(c,s,lang)
 // black becomes the ink, white stays white, and then it's pressed into the paper
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='screen';c.fillStyle=gray?'#8d8a84':s.ink.color;c.fillRect(0,0,W,H)
 c.globalCompositeOperation='multiply';let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fbf5e6');g.addColorStop(1,'#f3e9d3');c.fillStyle=g;c.fillRect(0,0,W,H)
 // the perforations: an even number of teeth, and a tooth on every corner
 c.globalCompositeOperation='destination-out';let nx=Math.round(s.w/6.6),ny=Math.round(s.h/6.6),r=px/s.w*1.75
 c.beginPath();for(let i=0;i<nx;i++)for(let y of [0,H]){let x=(i+.5)*W/nx;c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}
 for(let i=0;i<ny;i++)for(let x of [0,W]){let y=(i+.5)*H/ny;c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}
 c.fill();return a
}
function sprite(s,lang,px,gray){
 let size=[90,150,240,380,600,900].find(n=>n>=px)||1200,key=[s.id,lang,size,gray?1:0].join('|'),a=sprites.get(key)
 if(a){sprites.delete(key);sprites.set(key,a);return a}
 load(s.id);a=make(s,lang,size,gray);sprites.set(key,a)
 let area=0;for(let [k,v] of [...sprites].reverse()){area+=v.width*v.height;if(area>9e6)sprites.delete(k)}
 return a
}
// the round one with the date. drawn in thick ink that didn't quite take everywhere
function postmark(c,x,y,r,{top='OUR STREET',date='',rot=-.2,color='#2a2a33',waves=true}={}){
 c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle=c.fillStyle=color;c.globalAlpha*=.78;c.lineCap='round'
 c.lineWidth=r*.055;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.lineWidth=r*.03;c.beginPath();c.arc(0,0,r*.6,0,TAU);c.stroke()
 let s=[...top.toUpperCase()],size=r*.25,step=Math.min(.36,3.7/s.length);c.font=`600 ${size}px Jost,Futura,sans-serif`;c.textAlign='center';c.textBaseline='middle'
 s.forEach((q,i)=>{c.save();c.rotate((i-(s.length-1)/2)*step);c.fillText(q,0,-r*.795);c.restore()})
 let d=String(date).toUpperCase().split(' '),rows=d.length>2?[d.slice(0,2).join(' '),d.slice(2).join(' ')]:[d.join(' ')]
 rows.forEach((q,i)=>{let z=r*.33;c.font=`600 ${z}px Jost,Futura,sans-serif`;let m=c.measureText(q).width;if(m>r*1.02)c.font=`600 ${z*r*1.02/m}px Jost,Futura,sans-serif`;c.fillText(q,0,(i-(rows.length-1)/2)*r*.38+r*.02)})
 if(waves)for(let i=-2;i<=2;i++){c.beginPath();for(let k=0;k<=36;k++){let u=k/36,q=r*(1.08+u*2.7),v=i*r*.3+Math.sin(u*TAU*2.2)*r*.09;k?c.lineTo(q,v):c.moveTo(q,v)}c.stroke()}
 c.restore()
}
/* STAMPS.draw(ctx, id, x, y, w, {rot, lang, ghost, mark, shade}): x and y are its middle, w is its width in your units.
 * ghost: a pale one, for an empty place in the album. mark: {date, x, y, r, rot} a postmark across it, in stamp widths from its middle.
 * It draws straight away; if the engraving hasn't come yet the window is only ruled, and STAMPS.when(fn) tells you when to draw again. */
function draw(c,id,x,y,w,o={}){
 let s=by[id];if(!s)return
 let {rot=0,lang='en',ghost=false,mark=null,shade=true,alpha=1}=o,m=c.getTransform(),px=w*Math.hypot(m.a,m.b),h=w*s.h/s.w,a=sprite(s,lang,px,ghost)
 c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha*=alpha*(ghost?.2:1)
 if(shade&&!ghost){c.save();c.shadowColor='rgba(40,28,14,.34)';c.shadowBlur=px*.03;c.shadowOffsetY=px*.012;c.drawImage(a,-w/2,-h/2,w,h);c.restore()}else c.drawImage(a,-w/2,-h/2,w,h)
 if(mark&&!ghost){c.beginPath();c.rect(-w/2+w*.012,-h/2+w*.012,w-w*.024,h-w*.024);c.clip();postmark(c,(mark.x??.3)*w,(mark.y??-.42)*w,(mark.r??.36)*w,mark)}
 c.restore()
}
/* STAMPS.image(id): the engraving by itself, black on white, 600 by 600, once load(id) has come back. null until then. */
const image=id=>pic[id]?.ok?pic[id].img:null
window.STAMPS={list,by,image,inks:INKS,load,draw,postmark,when:f=>{told.add(f);return()=>told.delete(f)},size:(id,w)=>{let s=by[id];return [w,w*s.h/s.w]}}
})()
