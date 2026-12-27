/* Walk with me. Two people, two places, the same six small things to find, and each walk turns into a pencil map of a street nobody’s ever been down. When both are in, it’s one sheet: two dotted lines from opposite edges that come up to the same bench. No steps, no distance and no minutes, a window’s as good as a street, and it never asks where anybody is: pointcast.xyz/walk/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
if(typeof document==='undefined'){
 const cacheName='pointcast-walk-shell-1'
 const home=self.location.pathname.replace(/walk\.js$/,'') // there's one of these for each language
 const paths=[home,home+'you/',home.startsWith('/es/')?'/es/gift.js':'/hi/gift.js',home+'walk.js']
 const allowed=p=>paths.includes(p)||/^\/(?:walk|hi|weightless)\/[\w.-]+\.css$/.test(p)
 self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(paths.map(p=>new Request(new URL(p,self.location),{cache:'reload',credentials:'omit'}))))))
 self.addEventListener('message',e=>{
  const css=e.data?.walkStyles
  if(!Array.isArray(css))return
  e.waitUntil((async()=>{
   const c=await caches.open(cacheName)
   try{
    const a=css.filter(p=>typeof p==='string'&&allowed(p)&&p.endsWith('.css'))
    await Promise.all(a.map(async p=>{
     try{await c.add(new Request(new URL(p,self.location),{credentials:'omit'}))}
     catch{if(!await c.match(p))throw Error()}
    }))
    e.ports[0]?.postMessage(a.length===css.length&&
     (await Promise.all(paths.map(p=>c.match(p)))).every(Boolean))
   }catch{e.ports[0]?.postMessage(false)}
  })())
 })
 self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url)
  if(e.request.method!=='GET'||u.origin!==self.location.origin||u.search)return
  const path=u.pathname.replace(/^((?:\/es)?\/walk)(\/you)?(?:\/index\.html|\/)?$/,(p,a,b)=>a+(b||'')+'/')
  if(!allowed(path))return
  e.respondWith(fetch(e.request).catch(async()=>{
   const saved=await (await caches.open(cacheName)).match(path)
   return saved||Response.error()
  }))
 })
 return
}
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#paper'),D=$('#editor'),W=$('#work'),M=$('#more'),S=$('#sound'),V=$('#voice'),F=$('#movie'),I=$('#status'),B=$('#link'),
 {sin,cos,sqrt,PI,abs,min,max,round,floor}=Math,TAU=2*PI,seconds=16,
 clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),
 random=x=>()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 reduced=matchMedia('(prefers-reduced-motion: reduce)')
let lang=home
const copy=`
home pointcast|pointcast
title walk with me.|¿caminamos?
pace you there, me here.|tú allá, yo aquí.
where a street, a kitchen, or a window.|la calle, la cocina o una ventana.
why let’s look for the same six things. sounds and lookalikes count. our maps meet at a bench.|busquemos las mismas seis cosas. también valen los sonidos y los parecidos. nuestros mapas se juntan en un banco.
make invite a friend|invitar
try try a walk|probar
sample see a map|ver mapa
back go back|volver
invitation an invitation|una invitación
note a line, if you like · up to sixty letters|tu mensaje, si quieres · hasta sesenta letras
ready make the invitation|preparar
privacy anyone with the link can read it.|quien tenga el enlace puede leerlo.
edit edit the invitation|editar
start start my walk|empezar
begin let’s go|vamos
headsUp phone in your pocket, eyes up. look from where you are. stop before you tap.|teléfono al bolsillo y vista al frente. mira desde donde estés. haz una pausa para tocar la pantalla.
keep this browser keeps one walk, including the words, until you start another or clear it. send doesn’t erase it.|este navegador guarda un paseo con sus palabras hasta que empieces otro o lo borres. enviar no lo borra.
half stop anywhere. it’s a whole map.|para cuando quieras. el mapa sale entero.
place keep this tab open. another tab may lose your place.|deja abierta esta pestaña. en otra podrías perder el hilo.
found found it|¡sí!
miss not this time|esta vez no
undo go back one|atrás
end map now|al mapa
stop make a map here?|¿hasta aquí?
finish make my map|ver mapa
again keep looking|seguir
mine my walk|mi paseo
theirs a walk|un paseo
both our walks|nuestro paseo
demo a street we made up|una calle inventada
details add a few words|añadir algo
change change my words|editar
name name or initials · optional · up to sixteen letters|nombre o iniciales · opcional · hasta dieciséis letras
after a few words · optional · up to sixty letters|unas palabras · opcional · hasta sesenta letras
save put it on the map|añadir al mapa
cancel cancel|volver
undoMap change a find|corregir
share send it|enviar
film as a video|en video
record tap to record|grabar
percent cancel · {n}%|parar · {n} %
download send or save|compartir o guardar
mp4 walk-with-me.mp4|caminamos.mp4
webm walk-with-me.webm|caminamos.webm
failed no video this time. try the link.|no salió el video. prueba con el enlace.
againSave nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
print print the map|imprimir
words the map in words|mapa en texto
close close|salir
big in large letters|letra grande
other i’ve made mine|ya hice el mío
open open this map|abrir mapa
two join two maps|unir mapas
paste paste the other map link here|pega aquí el enlace del otro mapa
join join the maps|unir mapas
explain in a group chat, check who sent the map before you join it to yours.|si están en un grupo, fíjate en quién mandó el mapa antes de unirlo al tuyo.
return send this link back. if you each have a map, join the two links and send the new one.|devuelve este enlace. si ya tienen un mapa cada uno, junten los dos enlaces y compartan el nuevo.
same that’s the same map.|es el mismo mapa.
different that’s a different walk.|es otro paseo.
wrong use a map link, right to the end.|pega el enlace completo del mapa.
conflict two versions of the same walk. keep the one you like.|hay dos versiones del mismo paseo. elige la que quieras.
short a little shorter for the link, please.|un poco más corto para el enlace.
limit a little shorter, please.|un poco más corto, por favor.
invalid try other letters here.|prueba con otras letras.
broken this link is cut short. try the whole link.|falta parte del enlace. prueba con el enlace completo.
new another walk|otro paseo
on sound is on|con sonido
off sound is off|sin sonido
retry retry sound|reintentar
talk voice on|con voz
mute voice off|sin voz
local no voice on this phone for these words.|este teléfono no tiene voz local para estas palabras.
quiet try the sound again with a tap.|toca de nuevo para activar el sonido.
safe if you’re not safe,|si corres peligro,
awake help is here|hay apoyo
bench a green bench under a tree. dotted paths curl in from both sides.|un banco verde bajo un árbol. llegan caminos de puntos por ambos lados.
single a dotted path to a yellow kettle.|un camino de puntos hasta una tetera amarilla.
double two dotted paths meet at a green bench.|dos caminos de puntos se juntan en un banco verde.
code ● found   ○ not this time|● sí   ○ esta vez no
side left · rust|izquierda · rojizo
second right · blue|derecha · azul
tea a yellow kettle.|una tetera amarilla.
benchEnd a bench under a tree.|un banco bajo un árbol.
third a sheet has room for two paths. keep both links.|en una hoja caben dos caminos. guarda los dos enlaces.
saved open my saved map|abrir mi mapa guardado
together join this map with mine|unir este mapa con el mío
differentCopy this map differs from the saved one. both links still work.|este mapa y el guardado son distintos. los dos enlaces siguen funcionando.
clear clear this browser’s copy|borrar la copia de este navegador
erase clear this copy? shared links still work.|¿borrar esta copia? los enlaces compartidos seguirán funcionando.
stale this walk changed in another tab. reopen it to pick up there.|el paseo cambió en otra pestaña. vuelve a abrirlo para seguir.
resume pick up my walk|retomar mi paseo
solo make a separate map|hacer un mapa aparte
joinFirst walk first, then join this map|hacer el paseo y luego unir los mapas
alone a dotted path|un camino de puntos
labels show clues|ver las pistas
hide hide the clues|ocultar las pistas
say hear this again|volver a escuchar
localFail this browser couldn’t save the change. keep this tab open and copy the link when you can.|este navegador no pudo guardar el cambio. deja abierta esta pestaña y copia el enlace cuando puedas.
offline you can reopen the shared link offline in this browser.|puedes volver a abrir el enlace compartido sin conexión en este navegador.
jo Jo|Jo
sol Sol|Sol
snote save me the shady end.|guárdame el lado de la sombra.
sleft the dog. very small. in a coat.|el perro. diminuto. con abrigo.
sright ours was on the roof.|aquí estaba en la azotea.
copyBox copy link|copiar enlace
copy copy the link|copiar enlace
show show the link|ver enlace
copied link copied |enlace copiado 
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
press use copy or press and hold|toca copiar o mantén el dedo encima
`
const prompts=`
yellow something yellow.|algo amarillo.
red a dot that could be a cherry.|un punto que podría ser una cereza.
blue blue where you least expect it.|azul por sorpresa.
green two shades of one color, side by side.|dos tonos del mismo color, juntos.
glow a little light escaping.|una luz que se escapa.
gold something pretending to be gold.|algo que se cree de oro.
puddle a bit of sky, real or borrowed.|un pedacito de cielo, de verdad o prestado.
strip a thin line of light or shade.|una raya de luz o de sombra.
shadow a shadow. where would the ears go?|una sombra. ¿dónde le pondrías las orejas?
glass a glint that comes and goes.|un brillo que aparece y desaparece.
orange the color or curl of orange peel.|el color o la curva de una cáscara de naranja.
white something almost white.|algo casi blanco.
spot the brightest little spot.|el puntito que más brilla.
pink something as pale as the inside of a shell.|algo tan claro como el interior de una concha.
pair two dots keeping an eye on us.|dos puntitos que nos vigilan.
silver something silver that isn’t silver.|algo plateado que no sea plata.
purple the nearest thing to purple.|lo que más se acerque al morado.

door a door just wide enough for a mouse.|una puerta por donde apenas quepa un ratón.
knob a shine left by hands.|un brillo que dejaron las manos.
key a keyhole, or one in disguise.|algo que parezca el ojo de una cerradura.
hinge something that opens like a book.|algo que se abre como un libro.
latch something that’s staying shut.|algo que no piensa abrirse.
curtain a fold with a shadow tucked inside.|un pliegue con una sombra dentro.
mat a welcome mat for a beetle.|un tapete de bienvenida para un escarabajo.
window a frame inside a frame.|un marco dentro de otro.
bell something that might go ding.|algo que podría hacer «tin».
box somewhere a letter could go.|un sitio para una carta.
rail something worn smooth.|algo liso de tanto usarlo.
gate a gap just wide enough for a letter.|una rendija por donde cabría una carta.
tile a pattern that would make a good tile.|un dibujo que quedaría bien en un azulejo.
brick a patch of a different color.|un parche de otro color.
roof a good roof for a snail.|un buen techo para un caracol.
hook somewhere to hang a hat.|dónde colgar un sombrero.
step an edge worn round.|una esquina gastada.

sprout something poking out without permission.|algo que asoma sin permiso.
leaf an edge with a bite missing.|un borde al que le falta un mordisco.
tree something shaped like an open umbrella.|algo con forma de paraguas abierto.
flower a flower, even a made-up one.|una flor, aunque sea inventada.
vine something spilling over the edge.|algo que se escapa por el borde.
pot a spot for a very ambitious plant.|un sitio para una planta con grandes planes.
twig one line that turns into two.|una línea que se convierte en dos.
feather something the wind could carry.|algo que se llevaría el viento.
grass something sticking straight up.|algo que apunta hacia arriba.
seed something the size of a seed.|algo del tamaño de una semilla.
rain something shaped like a drop.|algo en forma de gota.
bird a good place for a bird.|un buen sitio para un pájaro.
sun a little sun that never sets.|un sol que nunca se pone.
moon a slice of moon anywhere.|media luna en cualquier parte.
cloud something shaped like a cloud.|algo con forma de nube.
nest enough room for a nest.|sitio para un nido.
root a line putting down roots.|una línea que echa raíces.

dog where would a dog be in charge?|¿dónde mandaría un perro?
broom a corner the broom forgot.|un rincón que se le olvidó a la escoba.
load something holding up more than its share.|algo que carga con más de lo que le toca.
cat a cat’s idea of a bed.|la cama ideal para un gato.
wheel something that could use little wheels.|algo a lo que le vendrían bien unas ruedas.
bag a shape like a bag full of air.|algo con forma de bolsa llena de aire.
umbrella what would keep an ant dry?|¿qué le serviría de paraguas a una hormiga?
hat something wearing a hat. a lid counts.|algo con sombrero. una tapa también vale.
coat something wrapped up warm.|algo bien abrigado.
shoe lines laced up like a shoe.|líneas cruzadas como los cordones de un zapato.
seat a spot for you and me.|un sitio para ti y para mí.
bike a circle that could be a wheel.|un círculo que podría ser una rueda.
cup a curve like the handle of a cup.|una curva como el asa de una taza.
roofdog a good lookout for a very short dog.|un buen mirador para un perro bajito.
duck something that looks like a beak.|algo que parece un pico.
sock something missing its partner.|algo sin su pareja.
post something small enough to post to me.|algo que me mandarías en un sobre.

circle a nearly perfect circle.|un círculo casi perfecto.
stripes a stripe going its own way.|una raya que va por su cuenta.
dots a little crowd of dots.|un montón de puntitos.
zig a line that changes its mind.|una línea que se arrepiente.
arrow something pointing the wrong way.|algo que apunta al revés.
letter a shape like a letter in your name.|algo con forma de letra de tu nombre.
cross a pair of lines crossing.|dos líneas que se cruzan.
spiral the beginning of a spiral.|el principio de una espiral.
square one box inside another.|un recuadro dentro de otro.
tri three dots that could make a triangle.|tres puntos que formarían un triángulo.
knot a line getting itself in a knot.|una línea que se hace un nudo.
bow two loops that nearly touch.|dos curvas que casi se tocan.
waves a wavy edge.|una orilla con olas.
heart a heart nobody drew.|un corazón que nadie dibujó.
star a good stand-in for a star.|algo que podría pasar por una estrella.
button something the size of a button.|algo del tamaño de un botón.
grid little things all in a row.|cositas en fila.

old the oldest thing around you.|lo más antiguo que tengas cerca.
fix where two pieces meet.|donde se juntan dos piezas.
tape something small holding it all together.|algo pequeño que lo mantiene todo unido.
tiny a tiny version of something.|algo en miniatura.
tilt something leaning a little.|algo un poco de lado.
empty a space somebody left.|un espacio que alguien dejó.
lost where would a lost key hide?|¿dónde se escondería una llave perdida?
soft something soft. a sound counts.|algo suave. también vale un sonido.
steam something that might still be warm.|algo que quizá siga caliente.
scratch a mark with a story.|una marca con historia.
sound something that might squeak.|algo que podría rechinar.
pairing two things that almost match.|dos cosas casi iguales.
read a line that looks handwritten.|una línea que parece escrita a mano.
pocket something that fits a pocket.|algo que cabe en el bolsillo.
gift something you’d like to share with me.|algo que te gustaría compartir conmigo.
smile a face that isn’t a face.|una cara que no es cara.
rest a place to put a cup.|dónde dejar una taza.
`
const dict=new Map((copy+prompts).trim().split('\n').filter(Boolean).map(row=>{
 let at=row.indexOf(' ');return [row.slice(0,at),row.slice(at+1).split('|')]
})),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v)
const shelves=prompts.trim().split('\n\n').map(group=>group.split('\n').map(row=>row.split(' ')[0]))
function hash(s){let h=2166136261;for(let c of s)h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0}
function choose(id){
 let rand=random(hash(id)),a=shelves.map(group=>group[floor(rand()*group.length)])
 for(let i=a.length-1;i>0;i--){let j=floor(rand()*(i+1)),v=a[i];a[i]=a[j];a[j]=v}
 return a
}
function uid(){
 let b=new Uint8Array(12);crypto.getRandomValues(b)
 return Array.from(b,x=>(x%36).toString(36)).join('')
}
// Wire format [version, language, walk id, invitation, maps].
// A map is [drawing id, yes/no marks, optional name, optional words].
const key=s=>typeof s==='string'&&/^[a-z0-9]{12}$/.test(s),arr=(a,n)=>Array.isArray(a)&&a.length===n,
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 valid=(s,n)=>typeof s==='string'&&s.length<=1200&&s===clean(s)&&G.letters(s).length<=n&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 marks=s=>typeof s==='string'&&/^[yn]{0,6}$/.test(s),
 link=x=>location.origin+'/es/walk/you/#'+G.write(x),
 compare=(a,b)=>a[0]<b[0]?-1:a[0]===b[0]?0:1,
 same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
// Reserve half the remaining space for a second map, even with joined emoji.
function fits(x){
 let blank=[...x.slice(0,4),[]]
 return G.write(blank).length<=1300&&G.write(x).length<=4000&&x[4].every(a=>G.write([...blank.slice(0,4),[a,a]]).length<=4000)
}
function check(x){
 if(!arr(x,5)||x[0]!==1||![0,1].includes(x[1])||!key(x[2])||!valid(x[3],60)||!Array.isArray(x[4])||x[4].length>2)throw 0
 for(let a of x[4])if(!arr(a,4)||!key(a[0])||!marks(a[1])||!valid(a[2],16)||!valid(a[3],60))throw 0
 if(x[4].length===2&&compare(...x[4])>=0||!fits(x))throw 0
 return x
}
function fromPaste(s){
 if(s.length>4600)throw 0
 let u=new URL(s.trim())
 if(u.origin!==location.origin||!/^\/(?:es\/)?walk(?:\/you)?(?:\/index\.html|\/)?$/.test(u.pathname))throw 0
 let h=u.hash.slice(1)
 for(let n=0;n<2&&h.includes('%');n++)h=decodeURIComponent(h)
 let m=h.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m||m[1].length>4000)throw 0
 let bytes=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 let x=check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
 if(G.write(x)!==G.seal(m[1])||!x[4].length)throw 0
 return x
}
function join(x,y){
 if(!same(x.slice(0,4),y.slice(0,4)))throw 'different'
 let entries=new Map()
 for(let a of [...x[4],...y[4]]){
  if(entries.has(a[0])&&!same(entries.get(a[0]),a))throw 'conflict'
  entries.set(a[0],a)
 }
 if(entries.size>2)throw 'third'
 if(entries.size===x[4].length)throw 'same'
 let z=[...x.slice(0,4),[...entries.values()].sort(compare)]
 if(!fits(z))throw 'short'
 return z
}
function sample(l){
 return [1,l,'garden003134',tr(l,'snote'),[['mapleandrain','ynyyny',tr(l,'jo'),tr(l,'sleft')],['willowandfog','yynyyy',tr(l,'sol'),tr(l,'sright')]]]
}
// Field notebook. The wet shape and its two pencil passes never quite register.
const ink='#253f39',pine='#136251',sage='#83a568',mint='#c3d69d',sky='#6aa8b5',blue='#2b6b85',terra='#ba482b',red='#df5931',rose='#df7c80',ochre='#cf8833',gold='#f6bd34',sand='#ecce94',cream='#fffae9',bark='#895535',violet='#9671a0',gray='#809994'
let g,r
function on(ctx,f){
 const prev=g,old=r;g=ctx;g.save();g.lineCap=g.lineJoin='round'
 try{f()}finally{g.restore();g=prev;r=old}
}
function at(x,y,z,a,f){
 g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);f();g.restore()
}
function layer(w,h,f){
 const a=el('canvas');a.width=w;a.height=h;on(a.getContext('2d'),f);return a
}
const jitter=n=>(r()-.5)*n
function mark(p,color,edge=ink,w=2.25){
 const a=g.globalAlpha
 if(color){
  g.save();g.translate(1.7+jitter(5),-1+jitter(4));g.scale(1.035,1.048)
  g.fillStyle=color;g.globalAlpha=a*.27;g.fill(p);g.restore()
  g.fillStyle=color;g.globalAlpha=a*(.72+r()*.21);g.fill(p);g.globalAlpha=a
 }
 if(edge){
  g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)
  g.save();g.translate(jitter(2.5),jitter(2.5));g.globalAlpha=a*.55;g.lineWidth=w*.47;g.stroke(p);g.restore()
 }
}
function shape(c,d,s,w){mark(new Path2D('M'+d),c,s,w)}
function pen(d,s=ink,w=2){shape(null,d,s,w)}
function oval(c,x,y,u,v=u,a=0,s=ink,w){
 const p=new Path2D();p.ellipse(x,y,u,v,a,0,TAU);mark(p,c,s,w)
}
function dot(c,x,y,u){g.fillStyle=c;g.beginPath();g.arc(x,y,u,0,TAU);g.fill()}
function streak(x,y,u,n=5,c=ink){
 for(let j=0;j<n;j++)pen((x+j*4)+' '+(y+jitter(2))+'l'+(-u*.64)+' '+(u+jitter(3)),c,1.1)
}
function bloom(x,y,z,c=red){
 at(x,y,z,r(),()=>{
  for(let i=0;i<6;i++){g.rotate(TAU/6);oval(c,0,-12,7.6,11,0,ink,1.3)}
  oval(gold,0,0,6);dot(bark,-2,1,1.6)
 })
}
function leaf(x,y,a,z=1,c=sage){
 at(x,y,z,a,()=>{shape(c,'0 0Q-27 -24 3 -51Q23 -17 0 0Z');pen('0 0Q-4 -21 3 -40M0 -13L8 -26M-1 -22L-8 -29',ink,1.4)})
}
function archway(c=blue){
 shape(c,'-34 45L-32 -23Q-31 -60 4 -55Q33 -55 34 -23L35 45Z')
 shape(sand,'-24 -13V-28Q-20 -48 3 -46Q24 -45 25 -24V-13Z')
 pen('-25 -12L25 -13M0 -46V-13M-21 -36L0 -14L19 -36M-23 0V34H21L22 1Z')
 oval(gold,25,-3,4);pen('-41 46H43M-46 51H35');streak(-26,28,12)
}
function wheel(x,y,u,c=sky){
 oval(c,x,y,u);oval(cream,x,y,u*.78)
 for(let i=0;i<4;i++)at(x,y,1,i*.785,()=>pen(-u+' 0H'+u,ink,1))
 oval(ochre,x,y,u*.16)
}
function mug(c=red){
 shape(c,'22 -15C71 -31 54 21 23 17V9C46 12 55 -14 22 -6Z')
 shape(c,'-37 -20L-31 23Q-8 36 21 23L29 -20Z')
 oval(cream,-4,-20,33,7);oval(bark,-4,-19,26,3,0,null)
 pen('-29 -7L-26 11',cream,3);streak(12,12,10,3)
}
function pup(c=ochre){
 shape(c,'-30 11Q-69 -15 -48 -27Q-39 -33 -42 -17Q-43 -3 -23 -2')
 shape(c,'-33 37L-34 16Q-42 -19 -4 -11L10 -22L33 -12L24 14L28 40H15L11 18L-16 20L-21 38Z')
 shape(cream,'8 -17L4 -38Q22 -50 34 -32L53 -32Q58 -12 31 -10L22 1Z')
 shape(bark,'13 -40Q-7 -45 -4 -21Q4 -8 13 -23Z');dot(ink,29,-31,2.6);oval(ink,52,-31,5,4)
 shape(red,'6 -19L31 -8L25 0L6 -7L-8 1L-6 -9Z')
 pen('-26 38L-25 32M19 40V35M-25 2L-19 -5L-18 -1L-11 -7');streak(-27,12,9,4)
}
function house(c=sand){
 shape(c,'-38 43L-38 -8L-4 -36L38 -11L40 44Z')
 shape(terra,'-52 -3L-7 -46L53 -6L42 0L-6 -33L-45 4Z')
 shape(pine,'-26 42V7H-4V43Z');dot(gold,-10,26,2)
 shape(gold,'10 2L28 3V21H9Z');pen('18 3V21M9 12H28M-44 45H48');streak(35,20,12,2)
}
function windowPane(c=gold){
 shape(ochre,'-42 -48L41 -46L42 43H-42Z')
 shape(c,'-35 -41L34 -40V36H-35Z');pen('0 -41V36M-35 -6H34',ink,4)
 pen('-28 -21L-18 -33M12 20L26 4',cream,3);shape(sand,'-51 42H51V49H-51Z')
}
function cloud(c=cream){
 shape(c,'-37 20C-64 19 -60 -14 -34 -12C-31 -46 12 -48 18 -19Q45 -28 43 -3C68 4 51 22 37 19Z')
 pen('-44 25L17 24M26 23H43',blue,1.7);streak(-37,7,9,6)
}
function bird(c=gold){
 shape(c,'-46 17L-20 14C-8 14 -13 -25 16 -24Q38 -22 32 3Q17 33 -21 21L-44 29Z')
 shape(terra,'32 -13L47 -9L32 -6Z');dot(ink,22,-14,2.7)
 shape(bark,'10 1Q-12 -2 -23 15Q7 20 10 1Z');pen('3 24V32L9 34M16 20V31H22')
}
function sprig(c){
 pen('2 46Q-2 12 2 -28');leaf(1,22,-1,.83);leaf(0,9,1,.7,pine)
 if(c)bloom(3,-27,1.14,c);else leaf(1,-11,-.16,.84,mint)
}
function face(){
 dot(ink,-14,-4,3);dot(ink,14,-4,3);pen('-11 8Q1 22 12 6',ink,3)
}
function stone(c){oval(c,0,6,43,38,-.22);pen('-31 1Q-29 -13 -12 -20',cream,4);streak(19,25,10)}
function parcel(){
 shape(ochre,'-39 -21L13 -39L44 -20L39 28L-8 43L-42 28Z')
 shape(sand,'-40 -21L12 -41L44 -20L-7 -4Z')
 pen('-7 -3L-9 42M-22 -27L19 -11V33M29 -29L-24 -11V34',terra,3);streak(-30,18,8,4)
}
function bench(c=pine){
 shape(c,'-50 -36L46 -38L48 -7L-49 -5Z')
 pen('-49 -21L47 -23M-38 -42L-34 30M39 -41L37 30',ink,3.6)
 shape(c,'-48 -2L46 -4L57 12L-56 14Z');shape(c,'-56 14L57 12V18L-56 20Z')
 pen('-51 6L52 4M-47 19L-51 38M48 18L51 37M-54 11Q-61 -16 -46 -14L-39 -13M54 9Q61 -17 47 -17H41',ink,3)
 pen('-41 -31L34 -33M-29 -15L21 -16M-46 2L19 1',mint,1.6)
 for(const x of [-37,39])for(const y of [-29,-13])dot(sand,x,y,1.6)
}
function kettle(){
 pen('-29 -9C-42 -65 34 -64 29 -9',ink,6)
 pen('-19 -40Q-1 -56 19 -40',bark,7)
 shape(gold,'-28 -12Q-39 -3 -38 15L-51 -3L-62 -2Q-52 8 -46 25L-33 31Q-6 46 32 31Q44 9 26 -13Z')
 shape(terra,'-32 -11Q-26 -29 25 -18L33 -12Q5 -5 -32 -11Z')
 oval(ink,0,-23,6,4);pen('-29 3Q-32 12 -28 20',cream,4);streak(19,17,10,4)
 pen('-57 -11C-72 -27 -42 -25 -58 -43M-63 -23Q-71 -32 -62 -39',blue,1.5)
}
function star(){
 shape(gold,'0 -50L13 -16L50 -14L22 10L32 46L0 23L-33 44L-21 9L-49 -15L-13 -17Z');streak(21,20,10,2)
}
function chair(){
 shape(red,'-34 -47L20 -48L23 -14L-33 -13Z');pen('-28 -44L-24 36M16 -44L18 36',ink,4)
 shape(ochre,'-29 -6L22 -8L41 12L-15 16Z');pen('-14 16L-14 44M35 13L35 42M-9 -41V-20',ink,4)
}
function bike(){
 wheel(-36,19,22);wheel(36,19,22)
 pen('-36 19L-15 -14L36 19L16 -22L-15 -14L-3 20L16 -22M-3 20L-36 19M16 -22L11 -35H27M-15 -14L-21 -28',terra,3.7)
 pen('-31 -28H-13',ink,5);oval(ink,-3,20,4)
}
function sock(c=red){
 shape(c,'-1 -48L31 -44L23 24Q20 47 -30 40Q-52 35 -36 19L-10 9Z')
 pen('-2 -35L28 -31M-5 -24L25 -20M-27 16L-16 37',cream,5)
 pen('-30 18L-19 39M8 -42L7 -35M17 -41V-35')
}
function scroll(){
 shape(sand,'-31 -46Q11 -50 39 -41L32 45Q10 36 -42 43L-30 -22Q-55 -26 -43 -43Q-41 -47 -31 -46Z')
 pen('-31 -43L-32 -20M-22 -24L22 -20M-19 -13L8 -11M-24 5L24 9M-25 18H11');streak(-28,24,11)
}
function sprout(){
 pen('-53 34L-15 31L2 37L26 29L55 33M1 35Q-7 -4 17 -22')
 leaf(1,12,-1,.87);leaf(5,-5,.66,1,pine);streak(-28,37,8)
}
function tuft(x,y,z=1){
 at(x,y,z,jitter(.2),()=>{pen('-17 -11L-9 -1M-4 -18L0 -2L10 -22M6 0L16 -10',pine,2.6);pen('-13 1L9 2',ochre,2)})
}
function pane(c){windowPane(c);shape(rose,'-39 -43H-3Q-9 -7 -29 1L-17 35L-39 39Z');pen('-35 -35L-32 -3L-25 -30M-38 1L-25 -3')}
function fence(){
 for(let j=-2;j<=2;j++)at(j*19,0,1,jitter(.06),()=>shape(sand,'-7 38V-28L0 -40L7 -30V38Z'))
 pen('-48 -17H47M-47 23H46',bark,5)
}
function hat(){
 oval(ochre,0,17,55,13);shape(gold,'-34 16L-27 -23Q-17 -33 24 -28L35 16Q-4 27 -34 16Z')
 shape(terra,'-31 -2Q-2 9 31 -3L33 8Q-1 19 -33 7Z');pen('-24 -20Q-5 -15 19 -22')
}
function boot(){
 shape(gold,'-9 -37H31L24 29L-48 31Q-58 8 -13 -1Z')
 pen('-49 31L24 29M-9 -32H29',ink,5);pen('-31 6L-22 3M20 -2L5 -5M21 8L5 4M20 16L7 13',terra,3)
}
function snail(){
 shape(sage,'-40 32Q10 43 21 10Q34 -20 46 0Q48 35 18 40L-43 39Z')
 oval(ochre,-9,-1,35,33);pen('31 -6L28 -21M42 -6L50 -19M-12 1C-12 -14 7 -9 2 8C-8 30 -44 9 -29 -13Q-8 -39 16 -15',ink,3)
 dot(ink,28,-21,3);dot(ink,50,-19,3)
}
function icon(k){
 const c=[terra,sky,gold,sage][floor(4*r())]
 at(0,0,.94+r()*.06,jitter(.15),()=>{
 switch(k){
 case 'yellow':sprig(gold);break
 case 'red':oval(red,-9,17,21);pen('-8 -3Q-13 -33 16 -37');leaf(6,-32,2,.77);break
 case 'blue':bird(blue);break
 case 'green':leaf(0,41,-.6,1.8);leaf(0,41,.44,2,pine);break
 case 'glow':windowPane();break
 case 'gold':shape(gold,'-41 -11L-20 -33H19L44 -11L0 39Z');pen('-40 -11H42M-20 -33L0 39L20 -33M-15 -10L0 -32L15 -10M-42 -36l-8 -7M39 -33l5 -8');break
 case 'puddle':oval(sky,0,17,54,22,-.06);at(1,15,.53,0,()=>cloud());pen('-49 34H13M18 30H53M-36 25H11');break
 case 'strip':shape(gold,'-43 43L10 -48H38L-10 43Z',null);pen('-55 44H35M-3 -49H54M3 -39L-36 29M33 -37L-8 31');break
 case 'shadow':oval(blue,5,26,45,13);oval(gray,-9,-21,8,26,-.39);oval(gray,11,-22,8,29,.26);oval(gray,2,9,26,21);dot(ink,-9,5,2);break
 case 'glass':pane(sky);break
 case 'orange':oval('#ec812c',0,11,36);leaf(0,-23,.95,.85);pen('0 -20L-5 -35M-24 -3Q-32 12 -26 15',cream,3);streak(20,20,8,3);break
 case 'white':cloud();break
 case 'spot':oval(blue,0,0,47);oval(gold,4,1,18);for(let j=0;j<9;j++){g.rotate(TAU/9);pen('0 -26V-36',cream,2.8)}break
 case 'pink':shape(rose,'-13 38Q-75 -19 -34 -30Q-27 -46 -5 -39Q16 -53 27 -31Q56 -26 38 -4L11 37Z');pen('-30 -27L-6 28L-3 -35M25 -29L4 27M-14 34H12');break
 case 'pair':for(let x of [-24,24]){oval(blue,x,1,22,29);oval(gold,x-3,1,12,16);dot(ink,x,4,4)}break
 case 'silver':oval(gray,-11,-18,18,28,-.4);pen('-2 3L21 47',ink,8);pen('-2 3L21 46',gray,5);pen('-23 -30Q-28 -25 -20 -14',cream,3);break
 case 'purple':sprig(violet);break
 case 'door':archway(c);break
 case 'knob':shape(ochre,'-20 -46H19V47H-21Z');oval(gold,-4,-9,27);pen('-22 -14Q-16 -28 -5 -27',cream,4);dot(ink,0,28,4);break
 case 'key':oval(ochre,0,0,39,49);shape(ink,'-6 -3C-32 -25 22 -41 14 -12L6 -4L12 23H-12Z');dot(cream,0,-16,3);break
 case 'hinge':shape(ochre,'-6 -32L-46 -22V22L-6 31ZM6 -32L45 -22V21L6 32Z');shape(sand,'-7 -38H6V38H-7Z');pen('-7 -15H6M-7 13H6');for(let x of [-31,31])for(let y of [-11,11])dot(ink,x,y,3);break
 case 'latch':pen('-21 -10V-26C-21 -57 22 -55 22 -26V-12',ink,10);pen('-21 -10V-26C-21 -57 22 -55 22 -26V-12',gray,5);shape(gold,'-35 -12H34V37H-34Z');dot(ink,0,8,6);pen('0 8V24',ink,5);streak(16,25,8);break
 case 'curtain':pane(gold);break
 case 'mat':shape(ochre,'-39 -23L36 -23L55 26L-55 25Z');pen('-32 -16L31 -16L42 17H-43Z');streak(-19,-8,18,14,bark);break
 case 'window':windowPane(sky);at(15,13,.29,.02,()=>windowPane());break
 case 'bell':oval(bark,0,-38,8,9);oval(ochre,0,29,11);shape(gold,'-43 25C-18 13 -41 -34 0 -34C33 -33 17 7 43 25Z');pen('-34 16H32M-18 -8Q-18 -20 -9 -23');break
 case 'box':shape(red,'-38 -5Q-38 -40 -13 -40H19Q39 -39 39 -14V18H-40Z');pen('-16 -40Q1 -34 0 -14V18M-11 -12H-30M12 18V48M19 18V48',ink,3);shape(gold,'17 -12V-48H33V-39H17Z');break
 case 'rail':pen('-46 32V-17M33 24V-26M-28 31V-19M13 27V-23',ink,4);pen('-54 -13L47 -25',bark,11);pen('-41 -16L35 -24',sand,2);break
 case 'gate':fence();break
 case 'tile':shape(cream,'-42 -41H40V41H-41Z');for(let j=0;j<4;j++){g.rotate(PI/2);shape(blue,'2 2Q6 -45 32 -34Q43 -7 2 2Z');dot(cream,21,-21,5)}oval(gold,0,0,11);break
 case 'brick':for(let j=0;j<3;j++)for(let i=0;i<2;i++)at(i*42-27+(j%2)*15,j*23-24,1,jitter(.06),()=>{shape(j===1&&i?sand:terra,'-19 -10H20V10H-19Z');streak(-12,1,5,3)});break
 case 'roof':house();break
 case 'hook':oval(ochre,0,-35,14);pen('0 -39L-2 12C-3 49 39 43 34 8',ink,8);pen('0 -39L-2 12C-3 49 39 43 34 8',ochre,4);dot(ink,34,7,6);break
 case 'step':shape(sand,'-49 32V3H-16V-17H12V-39H43V33Z');pen('-39 15H-6V-7H22V-28H39');streak(12,18,11,8);break
 case 'sprout':sprout();break
 case 'leaf':leaf(-24,41,.56,2);for(let j=0;j<3;j++)dot(cream,31-j*5,-24+j*12,8);break
 case 'tree':pen('1 -3L-4 41M-2 23L-22 -3M-2 18L19 -5',bark,7);shape(sage,'-51 -1Q-44 -45 0 -47Q42 -47 52 -2Q33 -7 23 3Q0 -8 -18 2Q-39 -7 -51 -1Z');streak(-18,-20,10,8,pine);tuft(-14,42,.55);break
 case 'flower':sprig(rose);break
 case 'vine':pen('-26 46Q-33 -15 14 -32L41 -47M-16 1L-43 -22',pine,4);leaf(-23,22,1,.9);leaf(-24,36,-.72,.65);for(let [x,y] of [[-30,-21],[-4,-23],[23,-37],[23,-8],[41,-20]])bloom(x,y,.65,'#ca3656');break
 case 'pot':leaf(0,8,-.92);leaf(1,8,.03,1.2,pine);leaf(0,3,1.2,.87);shape(terra,'-30 1H32L22 44H-22Z');shape(ochre,'-35 -3H36V8H-35Z');streak(12,23,12,3);break
 case 'twig':pen('-40 46L-12 6L-22 -28M-12 6L24 -11L33 -32',bark,6);leaf(-18,-16,-.81,.69);leaf(28,-19,.81,.72);break
 case 'feather':shape(sky,'-27 31Q-31 -12 34 -49Q46 -25 10 0L24 -3Q19 12 -27 31Z');pen('-44 48L21 -28M0 0L-2 -12M-7 10L10 6');break
 case 'grass':tuft(0,33,3.7);leaf(5,32,.54,.96);break
 case 'seed':oval(sage,2,0,52,19,-.53);for(let j=-1;j<=1;j++)oval(mint,j*23,-j*14,11);pen('45 -22Q58 -32 40 -35');break
 case 'rain':shape(sky,'0 -53C-8 -24 -52 12 -24 34C-2 55 39 39 30 7Q26 -9 0 -53Z');pen('-18 5Q-26 18 -11 26',cream,5);break
 case 'bird':bird(red);pen('-51 35L49 30',bark,3);break
 case 'sun':oval(gold,0,0,29);for(let i=0;i<13;i++){g.rotate(TAU/13);pen('0 -36L2 -50',ochre,3)}face();break
 case 'moon':shape(gold,'6 -47C-73 -29 -40 65 38 28Q-10 33 6 -47Z');at(28,-24,.28,-.2,star);break
 case 'cloud':cloud(sky);break
 case 'nest':for(let i=-1;i<2;i++)oval(sky,i*19,-4,11,16,i*.3);shape(bark,'-44 1Q-36 38 0 37Q33 39 45 2Z');for(let i=0;i<10;i++)pen((-40+i)+' '+(i*2)+'q38 18 77 -3',i%2?ink:sand,1.7);break
 case 'root':pen('8 -49L-15 -15L4 3L-23 32L-20 49M-14 -15L-32 -18L-43 -9M4 3L28 24L46 15',bark,4);leaf(-9,18,1,.61);break
 case 'dog':pup();break
 case 'broom':pen('-19 13L27 -47',bark,6);shape(gold,'-48 23Q-19 7 -13 -3L0 6Q-5 25 -7 48Z');pen('-29 12L-4 28M-18 3L0 15',terra,4);streak(-30,19,10,6,bark);break
 case 'load':pen('-16 13L-33 40H-43M8 8L18 44H30',ink,6);at(-7,-13,.96,.1,parcel);oval(gold,32,-33,14);dot(ink,28,-36,2);oval(red,29,5,8,5);break
 case 'cat':oval(rose,0,27,53,19);oval(ochre,0,6,41,25);shape(sand,'-40 0L-39 -26L-25 -18L-11 -29L-4 -3Q-7 21 -34 14Z');pen('-33 0Q-29 4 -25 0M-20 0Q-15 4 -11 0M12 0Q38 4 17 17');break
 case 'wheel':wheel(-27,28,12);wheel(22,28,12);shape(red,'-46 -13H38L31 14H-37Z');pen('31 -12L48 -42L58 -40',ink,4);break
 case 'bag':pen('-20 -10C-26 -62 16 -61 21 -9',bark,6);shape(gold,'-34 -18L32 -16L43 35Q7 49 -40 36Z');bloom(1,11,.71);break
 case 'umbrella':pen('0 -23V25Q-4 54 -21 32',ink,5);shape(red,'-53 -5Q-5 -86 53 -6Q33 -13 23 -5Q0 -16 -20 -4Q-34 -11 -53 -5Z');pen('-21 -5Q-18 -39 0 -45Q21 -36 23 -5M0 -45V-52');break
 case 'hat':hat();break
 case 'coat':shape(blue,'-17 -40L-31 -31L-50 11L-36 16L-24 -4L-29 40H30L23 -7L37 18L49 10L28 -35L14 -41Z');pen('-17 -40L1 -16L14 -41M1 -16V40M-21 14L-9 16M10 16L22 13');for(let j=0;j<3;j++)dot(gold,-5,j*12-6,2.6);break
 case 'shoe':boot();break
 case 'seat':bench();break
 case 'bike':bike();break
 case 'cup':mug(c);break
 case 'roofdog':at(0,24,.62,0,house);at(2,-21,.58,0,()=>pup(sand));break
 case 'duck':bird();pen('-45 29H33M-21 34H47',blue,3);break
 case 'sock':sock();break
 case 'post':parcel();break
 case 'circle':oval(null,0,0,40,41,.1,blue,8);pen('-35 -32Q-17 -51 8 -46');break
 case 'stripes':for(let j=-2;j<=2;j++)at(j*16,0,1,.2,()=>shape(j%2?red:cream,'-7 -40H7V40H-7Z'));break
 case 'dots':for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)oval(i===j?red:sky,i*31,j*30,9+r()*4);break
 case 'zig':pen('-48 17L-24 -23L2 24L23 -20L48 17',ink,13);pen('-48 17L-24 -23L2 24L23 -20L48 17',gold,9);break
 case 'arrow':shape(red,'-51 -10H7V-34L54 0L7 31V12H-51Z');streak(-38,-7,13);break
 case 'letter':shape(blue,'-44 39L-9 -45L9 -44L41 40H20L13 20H-15L-23 39ZM-1 -19L-10 5H8Z');break
 case 'cross':pen('-38 -36L40 41',blue,13);pen('34 -41L-32 40',red,12);break
 case 'spiral':snail();break
 case 'square':shape(sky,'-42 -42H42V42H-42Z');shape(gold,'-22 -22H22V22H-22Z');break
 case 'tri':shape(ochre,'0 -47L51 36H-49Z');pen('1 -24L31 24H-30Z',cream,4);break
 case 'knot':pen('-57 12C-9 28 33 -44 5 -36C-24 -28 42 32 55 4M-43 -18C-15 -49 39 39 10 39Q-17 41 -18 -15',bark,9);pen('-46 13Q-19 22 3 -5',sand,4);break
 case 'bow':shape(red,'0 0C-63 -70 -65 26 -3 5L-34 33L-16 31L0 7L19 35L35 29L3 4C64 21 59 -61 0 0Z');oval(terra,0,2,8);break
 case 'waves':for(let i=-1;i<=1;i++)at(0,i*20,1,.02,()=>pen('-47 0Q-34 -22 -15 0T16 0T48 0',blue,6));break
 case 'heart':shape(red,'0 45C-96 -18 -25 -65 0 -22C32 -69 94 -17 0 45Z');streak(7,13,10,3);break
 case 'star':star();break
 case 'button':oval(c,0,0,43);oval(null,0,0,34);for(let x of [-9,9])for(let y of [-10,10])oval(ink,x,y,4);pen('-9 -10L9 10M9 -10L-9 10',cream,3);break
 case 'grid':for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)at(29*i,29*j,1,jitter(.08),()=>shape((i+j)%2?sky:sand,'-13 -13H13V13H-13Z'));break
 case 'old':stone(sand);pen('-10 -19L4 -9L-6 7L11 19M-5 6L-18 15');break
 case 'fix':shape(sky,'-42 -28H42V29H-42Z');pen('-31 -18L-16 -4L-4 -9L24 20',ink,3);streak(-15,-17,19,9,terra);break
 case 'tape':shape(sand,'-50 -4L38 -36L36 -25L46 -17L41 -8L53 -4L-36 34L-44 23L-39 19L-50 13Z');pen('-32 6L29 -19',cream,4);break
 case 'tiny':at(0,14,.52,-.08,house);tuft(-33,37,.7);break
 case 'tilt':at(0,0,1,.28,chair);break
 case 'empty':chair();break
 case 'lost':oval(gold,-24,-19,20);oval(cream,-25,-20,10);pen('-11 -5L36 39M20 24L12 35M30 32L26 40',bark,7);break
 case 'soft':shape(rose,'-49 -36Q-22 -21 45 -33Q33 -4 47 36Q0 25 -47 35Q-35 3 -49 -36Z');pen('-40 -27L-26 -19M33 25L23 18');dot(bark,0,0,4);break
 case 'steam':kettle();break
 case 'scratch':stone(gray);pen('-17 7L15 -18M-13 15L16 -7M-9 22L16 1',cream,3);break
 case 'sound':at(0,0,.9,-.07,()=>archway(ochre));pen('40 -23Q50 -18 41 -9M46 -29Q60 -19 49 -6');break
 case 'pairing':at(-23,-4,.7,-.1,()=>sock(sky));at(24,5,.71,.1,()=>sock(blue));break
 case 'read':scroll();break
 case 'pocket':shape(blue,'-36 -34H36L32 22L0 43L-34 22Z');pen('-28 -16V18L0 34L26 18V-17M-36 -20H34',sand,3);break
 case 'gift':at(0,4,.85,-.14,parcel);bloom(-7,-25,.8);break
 case 'smile':stone(gold);face();break
 case 'rest':pen('-50 33H54M-33 34V48M31 34V48',bark,6);at(-7,7,.8,.03,()=>mug(blue));break
 }
 })
}
// Lowercase pencil letters. Names and the two margins use the reader's own script.
const hand={
 w:[49,'1 -36Q1 -22 9 0Q13 4 24 -29Q26 -36 28 -27L33 0Q38 6 47 -39'],
 a:[31,'27 -29C9 -55 -9 -2 7 0Q19 4 27 -33L27 0'],
 l:[12,'6 -60Q1 -26 6 1'],
 k:[33,'4 -58L4 0M30 -39L6 -18Q24 -5 33 1'],
 i:[11,'4 -36L4 0M5 -51L6 -52'],
 t:[24,'11 -54L9 -7Q10 6 23 -2M0 -33L23 -36'],
 h:[30,'4 -60L3 -1C4 -26 28 -60 27 -17L28 0'],
 m:[47,'2 -34L3 0C6 -32 23 -57 23 -11L23 0C26 -29 43 -55 44 -18L45 1'],
 e:[31,'4 -13C42 -24 25 -47 10 -32C-8 -10 9 13 30 -5'],
 c:[31,'29 -31C5 -58 -13 16 30 -4'],
 n:[31,'3 -37L3 0C5 -36 28 -56 28 -20L29 0'],
 o:[32,'17 -36C-1 -36 -5 2 15 1C34 2 37 -35 17 -36'],
 s:[29,'27 -31Q21 -42 7 -34Q-4 -24 17 -17C44 -5 12 9 2 -5'],
 '.':[12,'4 -2L6 -4'],'?':[30,'3 -51C15 -68 46 -53 19 -32Q10 -26 12 -16M12 -1L13 0'],
 '¿':[30,'26 -7C14 10 -15 -2 10 -24Q18 -30 17 -42M17 -55L18 -56'],' ':[19,'']
}
function lettering(str,x,y,width,size){
 let len=0;for(let c of str)len+=hand[c][0]+6
 const z=min(width/len,size/60)
 at(x-z*len/2,y,z,-.017,()=>{
  for(let c of str){
   let [w,d]=hand[c]
   if(d)at(0,jitter(4),1+jitter(.06),jitter(.07),()=>{
    g.transform(1,0,-.085,1,0,0)
    pen(d,ink,6.4);g.translate(.4,-.9);pen(d,pine,3.2)
   })
   g.translate(w+6,0)
  }
 })
}
function text(s,x,y,size,w,color=ink,weight=500){
 if(!s)return
 g.font=weight+' '+size+'px Jost,system-ui,sans-serif';g.direction=G.way(s)
 g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,w)
}
function rows(s,x,y,width,h,topSize=31){
 if(!s)return
 const units=G.letters(s)
 g.direction=G.way(s);g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink
 for(let size=topSize;size>=9;size--){
  g.font='500 '+size+'px Jost,system-ui,sans-serif'
  let a=[],i=0
  while(i<units.length){
   let j=i,gap=-1
   while(j<units.length){
    if(units[j]===' ')gap=j
    if(j>i&&g.measureText(units.slice(i,j+1).join('')).width>width)break
    j++
   }
   if(j<units.length&&gap>i)j=gap
   a.push(units.slice(i,j).join(''));i=j
   while(units[i]===' ')i++
  }
  if(a.length*size*1.28<=h||size===9){
   a.forEach((v,j)=>g.fillText(v,x,y+(j-(a.length-1)/2)*min(size*1.28,h/a.length),width))
   break
  }
 }
}
// Transparent pools with a broken, darker tide line.
function pool(c,x,y,w,h,alpha=.32){
 const a=g.globalAlpha
 at(x,y,1,jitter(.2),()=>{
  for(let k=0;k<3;k++){
   let p=new Path2D(),d=1
   for(let j=0;j<48;j++){
    let t=TAU*j/48;d=.6*d+.4*(1+jitter(.49))
    p.lineTo(cos(t)*w*d,sin(t)*h*d)
   }
   p.closePath();g.fillStyle=g.strokeStyle=c;g.globalAlpha=a*alpha*.51
   g.fill(p);g.lineWidth=1.7;g.stroke(p)
  }
 })
}
let grain
function texture(w,h){
 if(!grain)grain=layer(320,320,()=>{
  let a=g.createImageData(320,320),q=random(531)
  for(let i=0;i<a.data.length;i+=4){
   a.data[i]=72;a.data[i+1]=55;a.data[i+2]=30;a.data[i+3]=floor(32*q()**4)
  }
  g.putImageData(a,0,0)
  for(let i=0;i<190;i++){g.fillStyle='#94715712';g.fillRect(q()*320,q()*320,1+q()*5,1)}
 })
 g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,w,h)
}
function tree(){
 // The trunk grows from (0,0).
 for(let [x,y,w,h,col] of [[-43,-237,120,81,sage],[51,-218,86,70,pine],[-80,-173,79,52,sage],[46,-277,83,55,ochre],[-24,-305,66,37,gold]])pool(col,x,y,w,h,.44)
 shape(bark,'-27 0Q-5 -12 -9 -121L-87 -215L-16 -154L-11 -241L1 -166L54 -241L16 -154L94 -185L8 -134L10 -52Q13 -6 33 1Z',ink,3)
 pen('-4 -17Q5 -91 -4 -134L-59 -185M3 -162Q-2 -236 26 -292M-14 -163L-59 -249M-54 -180L-103 -183L-125 -209M39 -204L40 -252M33 -151L82 -214M-22 -171L-39 -260M26 -253L59 -285M-19 -142L-79 -160',ink,2.6)
 pen('-10 -13L-4 -62M-4 -137L-32 -167M-6 -154L-9 -203',sand,2.6)
 for(let i=0;i<45;i++){
  let t=r()*TAU,n=sqrt(r()),x=-12+139*n*cos(t),y=-231+98*n*sin(t)
  pool([gold,pine,sage,mint,sage][i%5],x,y,13+r()*39,15+r()*22,.29)
 }
 for(let i=0;i<145;i++){
  let t=r()*TAU,n=sqrt(r()),x=-13+164*n*cos(t),y=-238+107*n*sin(t)
  oval([pine,sage,ochre,gold,mint][i%5],x,y,3+5*r(),6+9*r(),r()*PI,i%5===0?pine:null,1.2)
 }
 tuft(-32,2,1.3);tuft(22,5,1.6)
}
function park(solo=false){
 pool(sage,0,24,332,42,.36);pool(ochre,-32,31,218,19,.28)
 treeAt(200,5,.97)
 pen('-343 28Q-248 19 -129 26M-110 33Q47 22 173 27M197 24L323 18','#605d48',2.5)
 if(solo){
  at(-21,-60,2.33,-.04,kettle);at(-166,-18,1.39,.06,()=>mug(terra))
 }else{
  at(-5,-69,2.55,-.026,bench)
  at(-87,-186,.89,.05,()=>bird(terra))
  at(70,-67,.92,.01,()=>mug(gold))
 }
 for(let x of [-293,-245,140,267,324])tuft(x,24+jitter(24),1+r())
 for(let i=0;i<7;i++){let x=i<4?-260+jitter(65):238+jitter(70);at(x,18,jitter(.38)+.56,jitter(.8),()=>sprig(i%2?gold:red))}
 for(let i=0;i<19;i++){let x=jitter(590);dot(i%3?ochre:pine,x,32+jitter(28),1+r()*3)}
}
function treeAt(x,y,z){at(x,y,z,-.05,tree)}
function trails(points){
 // Smooth the route through the sketchbook stops, spacing ink by arc length.
 let a=[],prev=points[0],gap=0
 for(let j=0;j<points.length-1;j++){
  let A=points[max(0,j-1)],B=points[j],C=points[j+1],D=points[min(j+2,points.length-1)]
  for(let k=1;k<=70;k++){
   let t=k/70,u=t*t,v=t*u
   let p=[0,1].map(i=>B[i]+.5*((C[i]-A[i])*t+(2*A[i]-5*B[i]+4*C[i]-D[i])*u+(3*B[i]-A[i]-3*C[i]+D[i])*v))
   gap+=Math.hypot(p[0]-prev[0],p[1]-prev[1])
   if(gap>14){a.push([p[0]+jitter(2),p[1]+jitter(2),3.1+r()*1.45,j+t]);gap-=14}
   prev=p
  }
 }
 return a
}
function trace(d,c,t=Infinity){
 for(let [x,y,z,u] of d){if(u>t)break;dot(c,x,y,z)}
}
function front(ctx,l,tall=false){
 on(ctx,()=>{
  r=random(13943)
  let w=g.canvas.width,h=g.canvas.height
  g.setTransform(w/1200,0,0,h/(tall?925:630),0,0);g.fillStyle=tall?'#fff9e9':cream;g.fillRect(0,0,1200,tall?925:630)
  if(tall)g.translate(0,260)
  pool(sky,318,297,218,60,.14);pool(sky,915,194,196,43,.16)
  at(618,476,1.04,-.012,()=>park())
  for(let [x,y,z] of [[151,342,.79],[258,311,1.04],[316,348,.63]]){
   at(x,y,z,0,()=>pen('-21 1Q-5 -2 0 11Q5 -7 18 -8',ink,3.5))
  }
  at(202,466,1.34,-.03,()=>pup(sand))
  tuft(115,525,1.5);tuft(1048,459,1.9)
  trace(trails([[-10,492],[82,550],[243,568],[347,534],[413,544],[395,578],[359,550],[423,514],[510,503]]),terra)
  trace(trails([[1210,349],[1093,505],[970,551],[876,537],[893,504],[924,535],[855,569],[677,511]]),blue)
  if(tall)lettering(tr(l,'title'),600,-42,1030,137)
  else lettering(tr(l,'title'),375,161,631,97)
  if(w>h*1.8)texture(1200,630)
 })
}
function stamp(w,h,seed,f){
 return layer(w*2,h*2,()=>{g.scale(2,2);g.translate(w/2,h/2);r=random(seed);f()})
}
function drawFind(ctx,k,id){
 on(ctx,()=>{
  r=random(id);g.setTransform(g.canvas.width/144,0,0,g.canvas.height/144,0,0)
  g.clearRect(0,0,144,144);g.translate(72,72);pool(gold,0,14,55,38,.18);icon(k)
 })
}
// The paper, stops and final vignette are made once, including their grain.
// In a movie only the length of each path and the emergence of each stamp change.
let labelled=false
function atlas(x,labels=false){
 const [,l,id,line,entries]=x,invite=!entries.length,solo=entries.length===1,keys=choose(id)
 const base=layer(1440,1800,()=>{
  g.scale(1.5,1.5);r=random(hash(id))
  g.fillStyle=cream;g.fillRect(0,0,960,1200)
  pool(sand,213,873,201,256,.13);pool(sky,764,481,196,204,.08)
  pen('26 27Q414 19 934 28L937 1174Q446 1182 23 1171Z','#ac8855',1.4)
  pen('36 32L120 32M927 1087L927 1163H857M78 1163H32V1117','#ac8855',2)
  lettering(tr(l,'title'),480,102,670,55)
  at(480,149,1,0,()=>rows(line,0,0,836,77,30))
  for(let i=0;i<3;i++)at(181+51*i,282-32*(i%2)+jitter(15),.9,.06*i,()=>pen('-16 -2Q-9 -6 0 6Q4 -7 21 -9',blue,2.7))
  for(let [x,y] of [[115,345],[864,355]])tuft(x,y,.95)
  if(!solo)for(let y of [605,819])tuft(480,y,.62)
  for(let [i,a] of entries.entries()){
   let x=solo?480:i?702:259,w=solo?805:400
   at(x,1039,1,0,()=>{
    if(a[2]){
     g.font='700 36px Jost,system-ui,sans-serif'
     const size=min(36,36*w/max(1,g.measureText(a[2]).width))
     text(a[2],0,0,size,w,i?blue:terra,700);pen('-54 24Q19 20 57 24',i?blue:terra,1.6)
    }
    rows(a[3],0,a[2]?73:52,w,a[2]?94:128,29)
   })
  }
  texture(960,1200)
 })
 const end=stamp(722,430,hash(id)+356,()=>at(0,155,1,0,()=>park(solo)))
 let routes=[]
 for(let [i,a] of (invite?[[id,'yyy'],[id+'b','yyy']]:entries).entries()){
  r=random(hash(a[0]));let n=a[1].length
  let points=[[i?962:-2,984]],items=[],flip=x=>i?960-x:x
  const inner=solo?859:448,lo=solo?235:146,hi=solo?695:338,outerEdge=solo?82:44
  const total=Math.ceil(n/2),ys=labels?(total===3?[861,665,469]:total===2?[825,532]:[663]):
   total===3?[901,698,495]:total===2?[864,566]:[690]
  if(labels&&n){
   if(total<3)points.push([flip(110),952],[flip(92),ys[0]+(total===1?160:100)])
   points.push([flip(39),ys[0]+82],[flip(46),ys[0]+61],[flip(70),ys[0]+58])
  }
  for(let j=0;j<n;j++){
   let row=floor(j/2),outer=(j+row)%2===0
   let x=flip((j===n-1&&n%2?(lo+hi)/2:outer?lo:hi)+jitter(labels?7:22)),y=ys[row]+jitter(labels?6:14)
   let py=y+(labels?58:solo?86:74)
   if(j%2===0&&j){
    let edge=flip(row%2?inner:outerEdge)
    points.push([edge,ys[row-1]+(labels?32:48)],[edge+jitter(10),py+9])
   }
   points.push([x,py])
   let index=invite?j*2+i:j
   if(!invite||index<6){
    let k=keys[index],yes=a[1][j]==='y'
    let image=stamp(152,152,hash(a[0]+k),()=>{icon(k);if(yes)pool(j%2?sage:gold,0,25,59,25,.13)})
    if(!yes){
     let ctx=image.getContext('2d'),im=ctx.getImageData(0,0,image.width,image.height),b=im.data
     for(let k=0;k<b.length;k+=4){
      let v=(b[k]*.25+b[k+1]*.6+b[k+2]*.15)
      b[k]=v;b[k+1]=v+3;b[k+2]=v+2;b[k+3]*=v<101?.78:.38
     }
     ctx.putImageData(im,0,0)
    }
    items.push({image,x,y,py,yes:yes&&!invite,clue:labels?tr(l,k):'',j:points.length-1,size:labels?130:solo?195:165})
   }
  }
  if(n){
   const edge=total%2?inner:outerEdge,y=ys[total-1]
   points.push([flip(edge),y+30],[flip(edge+jitter(9)),y-44])
   if(total%2===0)points.push([flip(168),y-96],[flip(302),434])
   else if(y>540)points.push([flip(inner-75),y-147],[flip(solo?607:265),452])
  }else points.push([flip(205),909],[flip(311),744],[flip(139),608],[flip(304),477])
  points.push([flip(solo?494:395),412],[flip(solo?475:446),387])
  routes.push({dots:trails(points),items,color:i?blue:terra,length:points.length-1})
 }
 return {base,end,routes,solo}
}
function place(image,x,y,w,u){
 if(!u)return
 const h=image.height*w/image.width
 g.save();g.globalAlpha=u;g.translate(x,y+10*(1-u));g.scale(.88+.12*u,.88+.12*u)
 g.drawImage(image,-w/2,-h/2,w,h);g.restore()
}
function frame(ctx,book,t=seconds,still=false){
 on(ctx,()=>{
  const w=g.canvas.width,h=g.canvas.height,z=min(w/960,h/1200)
  g.setTransform(1,0,0,1,0,0);g.fillStyle=cream;g.fillRect(0,0,w,h)
  g.translate((w-960*z)/2,(h-1200*z)/2);g.scale(z,z)
  g.drawImage(book.base,0,0,960,1200)
  for(let {dots,items,color,length} of book.routes){
   let u=still?length:clamp((t-.45)/12.45)*length
   trace(dots,color,u)
   for(let a of items){
    let f=still?1:ease(.55+(u-a.j)*1.32)
    place(a.image,a.x,a.y,a.size,f)
    if(f){
     g.save();g.globalAlpha=f
     dot(cream,a.x,a.py,13);dot(ink,a.x,a.py,10)
     if(!a.yes)dot(cream,a.x,a.py,6.5)
     if(a.clue)rows(a.clue,a.x,a.py+46,book.solo?320:178,58,18)
     g.restore()
    }
   }
  }
  place(book.end,480,301,391,still?1:ease((t-11.91)/1.47))
 })
}
// A gate latch and a bicycle bell, made from damped partials.
let ac=null,watch=0,ring=false,retry=false,speaking=false,speech,voiceTimer
function tones(y,hz,t,bell){
 function strike(dt,f,d,vol,noise=0){
  let start=round((t+dt)*hz),n=min(y.length-start,round(d*hz)),rnd=random(42),low=0
  for(let i=0;i<n;i++){
   let u=i/hz
   low+=.37*(rnd()*2-1-low)
   y[i+start]+=1.9*vol*min(1,u*630)*Math.exp(-6*i/n)*(sin(TAU*f*u)+noise*low)
  }
 }
 if(bell){
  strike(0,1428,.81,.125);strike(0,1431,.64,.068);strike(.002,3637,.24,.042);strike(0,731,.071,.04,1)
 }else{
  strike(0,774,.09,.11,1.3);strike(.039,214,.22,.13,1.4);strike(.18,164,.29,.18,1.2);strike(.18,369,.13,.07)
 }
}
function audioBuffer(duration){
 const rate=48000
 try{return new AudioBuffer({numberOfChannels:1,length:duration*rate,sampleRate:rate})}
 catch{return new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,rate*duration,rate)}
}
function audioLabels(){
 S.textContent=L(retry?'retry':ring?'on':'off');V.textContent=L(speaking?'talk':'mute')
 S.setAttribute('aria-pressed',String(ring));V.setAttribute('aria-pressed',String(speaking))
 if($('#say'))$('#say').hidden=!speaking
}
function silence(){
 clearTimeout(watch);G.close(ac);ac=null
 if(ring)G.loud(false)
}
let pendingVoice
function cancelVoice(){
 clearTimeout(voiceTimer)
 if(pendingVoice){
  try{speechSynthesis.removeEventListener('voiceschanged',pendingVoice)}catch{}
  pendingVoice=null
 }
 if(speech){speech=null;try{speechSynthesis.cancel()}catch{}}
}
function quiet(){silence();cancelVoice()}
function failedSound(){
 silence();retry=true;ring=false;audioLabels();notice('quiet')
}
function play(bell){
 if(!ring||away||job||document.hidden)return
 let a
 try{
  if(!ac){
   G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
   let start=a.currentTime,ran=a.state==='running'
   a.onstatechange=()=>{
    if(ac!==a)return
    if(a.state==='running')ran=true
    else if(ran||a.state!=='suspended')failedSound()
   }
   a.resume().catch(()=>{if(a===ac)failedSound()})
  }else{
   a=ac
   if(a.state!=='running')a.resume().catch(()=>{if(ac===a)failedSound()})
  }
  const then=a.currentTime
  clearTimeout(watch)
  watch=setTimeout(()=>{if(a===ac&&(a.state!=='running'||a.currentTime<=then))failedSound()},1400)
  let src=a.createBufferSource();src.buffer=audioBuffer(1)
  tones(src.buffer.getChannelData(0),48000,0,bell);src.connect(a.destination);src.start()
 }catch{failedSound()}
}
function speak(again=false){
 again=again===true
 cancelVoice()
 if(!speaking||away||job||document.hidden||G.reading())return
 function fail(){cancelVoice();speaking=false;audioLabels();notice('local')}
 try{
  const list=speechSynthesis.getVoices().filter(q=>q.localService===true&&q.lang.toLowerCase().split(/[-_]/)[0]===(lang?'es':'en'))
  let voice=list.find(q=>q.lang===(lang?'es-MX':'en-US'))||list[0]
  if(!voice&&!again){
   pendingVoice=()=>speak(true)
   speechSynthesis.addEventListener('voiceschanged',pendingVoice,{once:true})
   voiceTimer=setTimeout(pendingVoice,1600)
   return
  }
  if(!voice)return fail()
  const u=speech=new SpeechSynthesisUtterance(mode==='find'?$('#heading').textContent:L('title'))
  u.voice=voice;u.lang=voice.lang;u.rate=.91
  u.onstart=()=>{if(u===speech)clearTimeout(voiceTimer)}
  u.onend=()=>{if(u===speech){speech=null;clearTimeout(voiceTimer)}}
  u.onerror=()=>{if(u===speech)fail()}
  voiceTimer=setTimeout(()=>{if(u===speech)fail()},3000)
  speechSynthesis.speak(u)
 }catch{fail()}
}
S.onclick=()=>{
 if(away||job||G.reading())return
 if(prepared||file){prepared=file=null;F.textContent=L('film')}
 notice();retry=false
 if(ring){silence();ring=false}else{ring=true;play(false)}
 audioLabels()
}
V.onclick=()=>{
 if(away||job||G.reading())return
 notice();speaking=!speaking;audioLabels();speak()
}
let here,walk,mode='',demo=false,owner=false,away=false,job=null,file,prepared,book,handId='',answers='',mine='',keys,block=0,warned=false,original=null,margin=['','']
const H=$('#heading'),set=(s,t)=>$(s).textContent=t,iso=s=>'\u2068'+s+'\u2069',
 notice=k=>set('#notice',k?L(k):''),post=$('#post')
function put(p,tag,t='',cl=''){
 const a=el(tag);a.textContent=t;if(cl)a.className=cl;p.append(a);return a
}
function row(p){return put(p,'div','','row')}
function button(p,k,action,cl='',id=''){
 const a=put(p,'button',L(k),cl);a.type='button'
 if(id)a.id=id
 a.onclick=e=>{if(!away&&!job&&!G.reading()&&a.isConnected)action(e)}
 return a
}
function privacy(p){if(!warned){para(p,'privacy');warned=true}}
function para(p,k,cl='small'){return put(p,'p',L(k),cl)}
function more(p,k){
 const a=put(p,'details');put(a,'summary',L(k));return a
}
function line(p,text){
 if(text)put(p,'p',text,'line').dir='auto'
}
function risk(s){
 const t=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}]+/gu,' ').trim()
  .replace(/\b(?:emergency (?:exit|stairs|sign|room|department)|(?:salida|puerta|escalera|luz) de emergencia|(?:my|the) dog is following me|me sigue mi perro)\b/g,' ')
 if(/\b(?:i (?:need help|am scared|am trapped|feel unsafe|cannot go home)|im afraid|help me$|someone is after me|being threatened|threatening me|he hit me|i want to disappear|i may hurt myself|ayudame|necesito ayuda|socorro|no puedo volver a casa|no me deja(?:n)? (?:salir|ir)|me (?:quiere matar|hizo dano|esta haciendo dano|da miedo volver)|estoy en riesgo|quiero matarme|no aguanto mas|estoy atrapad[ao])\b/u.test(t))return true
 return /\b(?:unsafe|(?:not|isnt|arent|dont feel|do not feel|dont think im|cant stay) safe|in danger|please help me|help me now|(?:scared|afraid) (?:of (?:him|her|them)|to go home|at home|for my life)|(?:being|someone is) (?:followed|hurt|abused)|following me|(?:hit|hurt|kill|beat|threaten|attack|chok|abus)(?:s|ting|ing|ed|en|es)? (?:me|us|myself)|wont let me (?:go|leave)|i cant go home|not feeling safe|im scared|i am afraid|my life is in danger|im being hurt|i need help now|want to hurt myself|i am in trouble|dont want to wake up|cant keep myself safe|suicid\w*|(?:want to|wanna) die|dont want to live|(?:take|end) my (?:own )?life|self harm|overdos\w*|im trapped|emergency|en peligro|no (?:me siento|nos sentimos|estamos|estoy|es) (?:a salvo|segur[ao]s?(?! (?:de|si|que)\b))|me siento insegur[ao]|tengo miedo|me da miedo|me persigue[n]?|me han pegado|me tienen encerrad[oa]|no puedo salir|no quiero seguir viviendo|(?:me|nos) (?:estan? )?(?:siguen?|haciendo dano|siguie\w*|pega\w*|pego|golpe\w*|amenaz\w*|hace[n]? dano|maltrat\w*|lastim\w*|van? a (?:matar|pegar|hacer dano))|no me dejan salir|quiero morir\w*|me quiero matar|quitarme la vida|hacerme dano|no quiero vivir|auxilio|emergencia)\b/u.test(t)
}
function help(a,show){
 if(show===!!a.querySelector('a'))return
 a.replaceChildren()
 if(show){a.append(L('safe')+' ');put(a,'a',L('awake')).href='/awake/'}
}
function big(t){
 quiet()
 const first=!$('#bigger')
 G.bigger(t)
 const d=$('#bigger'),p=$('#giftWords')
 if(first){G.fit(d);d.querySelector('button').onclick=()=>d.close()}
 d.setAttribute('aria-label',L('big'));d.querySelector('button').textContent=L('close')
 d.removeAttribute('aria-describedby')
 p.dir='ltr'
 p.replaceChildren()
 for(const line of t.split('\n\n')){
  const item=put(p,'span',line)
  item.style.display='block';item.style.marginBottom='.85em'
 }
 p.focus({preventScroll:true});p.scrollTop=0
 d.onclose=()=>{if(!d.open)p.textContent=''}
}
function clearShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copyBox'))
}
const shared=new Map(['show','copy','press','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(const el of [I,...I.querySelectorAll('button')])for(const a of el.childNodes)
  if(a.nodeType===3&&shared.has(a.data))a.data=shared.get(a.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
function page(kind,title){
 mode=kind;document.body.className=kind
 cancelVoice();clearShare();notice();set('#bad','')
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 W.replaceChildren();M.replaceChildren();post.hidden=true;file=prepared=null
 H.textContent=title;audioLabels();F.textContent=L('film');set('#send',L('share'))
 C.setAttribute('aria-hidden',String(mode==='find'))
 C.removeAttribute('aria-label')
 let [w,h]=mode==='map'?[1440,1800]:mode==='find'?[356,356]:[1200,demo?925:630]
 if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 book=null
}
function show(focus=true){
 if(focus)H.focus({preventScroll:true})
 scrollTo(0,0);paintPage()
}
function paintPage(){
 if(away||job||!mode)return
 const ctx=C.getContext('2d')
 if(mode==='find')drawFind(ctx,keys[answers.length],hash(handId+keys[answers.length]))
 else if(mode==='map'){
  book||=atlas(walk,labelled)
  frame(ctx,book)
 }else front(ctx,lang,demo)
}
function postLink(){
 post.hidden=false
 F.hidden=mode!=='map'
 $('#send').onclick=()=>{
  if(job||away||G.reading())return
  G.send(link(walk),{info:I,box:B})
 }
}
const slot='pointcast.walk.v1'
let snapshot,saveError='',saved=null
function replace(x,state=null){
 try{history.replaceState(state,'',x?'#'+G.write(x):location.href);here=location.href;return true}
 catch{return false}
}
function readCopy(){
 saved=null;saveError=''
 try{snapshot=localStorage.getItem(slot)}
 catch{snapshot=undefined;saveError='place';return}
 if(!snapshot)return
 try{
  const q=JSON.parse(snapshot),x=check(q.x)
  if(!key(q.id))return
  const own=x[4].some(a=>a[0]===q.id)
  if(q.done===true?own:q.done===false&&!own&&x[4].length<2&&marks(q.a)&&q.a.length<6&&
    arr(q.m,2)&&valid(q.m[0],16)&&valid(q.m[1],60))saved=q
 }catch{}
}
function matchesCopy(){
 return saved&&same(saved.x.slice(0,4),walk.slice(0,4))
}
function currentCopy(){
 try{return snapshot===undefined||localStorage.getItem(slot)===snapshot}
 catch{return true}
}
function storeCopy(q){
 if(!currentCopy()){saveError='stale';return false}
 try{
  const text=q?JSON.stringify(q):null
  if(q)localStorage.setItem(slot,text)
  else localStorage.removeItem(slot)
  snapshot=text;saved=q;saveError=''
  return true
 }catch{saveError='place';return false}
}
function checkpoint(){
 const ok=storeCopy({x:walk,id:handId,a:answers,m:margin,done:false})
 const state=ok?null:{walk:[walk[2],handId,answers,margin]}
 if(!replace(walk,state)&&!ok)saveError='localFail'
 if(saveError)notice(saveError)
}
function restoreCopy(){
 if(!currentCopy())return load()
 const q=saved
 walk=q.x;lang=walk[1];demo=owner=false;handId=q.id
 if(q.done){
  mine=q.id;replace(walk);return mapPage()
 }
 mine='';original=walk;margin=q.m;answers=q.a;keys=choose(walk[2]);block=0
 finding(true)
}
function clearButton(p){
 button(p,'clear',()=>openForm('erase',[],'clear',()=>{
  if(!storeCopy(null))throw saveError==='stale'?'stale':'localFail'
  const url=lang?'/es/walk/':'/walk/'
  try{history.replaceState(null,'',url);load()}catch{location.replace(url)}
  return true
 }),'plain','forget')
}
function savedChoice(p){
 button(p,saved.done?'saved':'resume',restoreCopy,'','resumeWalk')
}
function incoming(p){
 const my=saved.x[4].find(a=>a[0]===saved.id)
 if(walk[4].some(a=>a[0]===my[0])){
  if(!walk[4].some(a=>same(a,my)))para(p,'differentCopy')
  savedChoice(p);return
 }
 if(saved.x[4].length===2){para(p,'third');savedChoice(p);return}
 para(p,'explain')
 button(row(p),'together',()=>{
  if(!currentCopy())return load()
  try{walk=join(saved.x,walk)}catch(k){notice(k);return}
  mine=saved.id;rememberMap();mapPage()
 },'go','useBoth')
 savedChoice(p)
}
function entry(focus=true){
 page('intro',L('pace'))
 C.setAttribute('aria-label',L('title')+' '+L('bench'))
 para(W,'where','');line(W,walk[3]);para(W,'why')
 help(put(W,'p'),risk(walk[3]))
 if(demo){
  if(saved)savedChoice(W)
  button(row(W),'make',compose,'go')
  const r=row(M)
  button(r,'try',()=>{walk=[1,lang,uid(),'',[]];replace(walk);demo=false;introWalk()},'plain')
  button(r,'sample',()=>{walk=sample(lang);mapPage()},'plain')
  if(saved)clearButton(M)
 }else{
  const n=walk[4].length
  if(owner)postLink()
  if(matchesCopy()){
   if(saved.done&&n===1)incoming(W)
   else savedChoice(W)
  }
  if(n<2&&!(n&&matchesCopy()&&saved.done)){
   button(row(M),n?'joinFirst':'start',introWalk,owner||matchesCopy()?'':'go','start')
   if(n)button(row(M),'solo',()=>introWalk(true),'plain')
  }
  if(owner)button(M,'edit',compose,'plain')
  else if(n&&!(matchesCopy()&&!saved.done)){
   const d=more(M,'other')
   if(n===1)button(d,'join',combine)
   button(d,'open',()=>mapPage(),'plain')
  }
  if(!owner)privacy(M)
 }
 show(focus)
}
function introWalk(separate=false){
 page('intro',L('pace'));C.setAttribute('aria-label',L('bench'))
 para(W,'where','');para(W,'headsUp','');para(W,'half')
 button(row(W),'begin',()=>{
  if(!currentCopy())return load()
  if(separate===true)walk=[...walk.slice(0,4),[]]
  mine='';handId=uid();original=walk;margin=['',''];answers='';keys=choose(walk[2]);block=0
  finding(true);play(false)
 },'go','begin')
 const info=para(M,saveError?'place':'keep');info.id='savePlace'
 if(!saveError&&offlineReady)info.textContent+=' '+L('offline')
 privacy(M);button(M,'back',()=>entry(),'plain')
 show()
}
function settle(){
 if(mode!=='find'||away||G.reading())return
 const body=document.body,v=window.visualViewport
 if(v&&v.scale>1.05)return
 const h=v?.height||innerHeight,yes=$('#yes')
 body.classList.remove('compact')
 if(yes.getBoundingClientRect().top+scrollY>h-110||H.getBoundingClientRect().bottom+scrollY>h-12)
  body.classList.add('compact')
 if(yes.getBoundingClientRect().top>h-110&&H.getBoundingClientRect().top>12)H.scrollIntoView({block:'start'})
}
if(window.ResizeObserver)new ResizeObserver(()=>{
 if(mode==='find'&&scrollY<2)requestAnimationFrame(settle)
}).observe(document.querySelector('header'))
function finding(focus){
 if(mode!=='find'){
  page('find','');put(M,'span','','sr').id='nextWords';$('#nextWords').setAttribute('role','status')
  button(M,'undo',()=>{
   if(!currentCopy())return load()
   if(answers){answers=answers.slice(0,-1);finding(true)}
   else{replace(null);introWalk()}
  },'plain','undo')
  button(M,'end',()=>openForm('stop',[],'finish',()=>{finish();return true},'again'),'plain','end')
  button(M,'say',speak,'plain','say').hidden=!speaking
  let touch=null
  function answer(k,yes,id){
   const b=button(W,k,e=>{
    if(e.detail&&touch&&(touch.button!==b||!touch.ok||!touch.up))return
    touch=null;respond(yes,e)
   },'',id)
   function check(e){
    if(touch?.id!==e.pointerId)return
    if(!b.contains(document.elementFromPoint(e.clientX,e.clientY)))touch.ok=false
    if(e.type==='pointerup')touch.up=true
   }
   b.onpointerdown=e=>{
    if(!e.isPrimary){if(touch)touch.ok=false;return}
    touch={id:e.pointerId,button:b,ok:true,up:false}
   }
   b.onpointermove=b.onpointerup=check
   b.onpointercancel=()=>{touch=null}
   b.onkeydown=e=>{if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault()}
  }
  answer('miss',false,'miss')
  answer('found',true,'yes')
 }
 notice();H.textContent=L(keys[answers.length])
 checkpoint();show(focus);settle()
 set('#nextWords',focus?'':H.textContent)
 speak()
}
function respond(yes,e){
 if(!currentCopy())return load()
 if(e.detail&&performance.now()<block)return
 block=performance.now()+410
 answers+=yes?'y':'n'
 if(yes)play(true)
 if(answers.length===6)finish()
 else finding(false)
}
function rememberMap(){
 let mark=null
 if(mine){
  const ok=storeCopy({x:walk,id:mine,done:true})
  if(!ok)mark={pencil:[walk[2],mine]}
 }
 if(!replace(walk,mark))saveError='localFail'
}
function finish(){
 mine=handId
 walk=join(walk,[...walk.slice(0,4),[[mine,answers,...margin]]])
 rememberMap()
 mapPage()
}
function compose(){
 openForm('invitation',[['note',owner?walk[3]:'',60]],'ready',([s])=>{
  const x=[1,lang,uid(),s,[]]
  if(!fits(x))throw 'short'
  walk=x;owner=true;demo=false;mine='';replace(x);entry();return true
 },'cancel',true)
}
function combine(){
 openForm('two',[['paste','',4600]],'join',([s])=>{
  const x=join(walk,fromPaste(s))
  if(!mine&&matchesCopy()&&saved.done){
   const own=saved.x[4].find(a=>a[0]===saved.id)
   if(x[4].some(a=>same(a,own)))mine=saved.id
  }
  walk=x;rememberMap();mapPage();return true
 })
}
function words(){
 const a=walk[4].find(a=>a[0]===mine)
 openForm('details',[['name',a[2],16],['after',a[3],60]],'save',([name,note])=>{
  const z=[...walk.slice(0,4),walk[4].map(v=>v===a?[mine,a[1],name,note]:v)]
  if(!fits(z))throw 'short'
  walk=z;rememberMap();mapPage();return true
 })
}
function openForm(title,fields,action,apply,cancel='cancel',disclose=false){
 quiet()
 const p=$('#fields'),err=$('#error'),care=$('#care')
 p.replaceChildren();err.textContent='';care.replaceChildren()
 set('#title',L(title));set('#ok',L(action));set('#cancel',L(cancel))
 const inputs=fields.map(([k,value,n])=>{
  const label=put(p,'label',L(k)),a=put(label,n===16?'input':'textarea')
  if(n!==16)a.rows=n===60?3:2
  a.dir=k==='paste'?'ltr':'auto';a.spellcheck=false;a.autocomplete='off';a.value=value;a.id=k
  a.oninput=e=>{
   err.textContent=''
   for(let v of inputs){v.removeAttribute('aria-invalid');v.removeAttribute('aria-describedby')}
   if(k!=='paste'&&!e.isComposing)help(care,inputs.some(v=>risk(v.value.slice(0,1200))))
  }
  a.oncompositionstart=()=>{a.composing=true}
  a.oncompositionend=()=>{a.composing=false;a.oninput({})}
  if(k==='paste'){a.autocapitalize='none';a.setAttribute('autocorrect','off')}
  return a
 })
 if(disclose)privacy(p)
 if(fields[0]?.[0]!=='paste')help(care,inputs.some(v=>risk(v.value)))
 function error(i,k){
  const a=inputs[i];err.textContent=L(k)
  if(a){a.setAttribute('aria-invalid','true');a.setAttribute('aria-describedby','error');a.focus()}
  requestAnimationFrame(()=>{if(D.open)err.scrollIntoView({block:'nearest'})})
 }
 D.querySelector('form').onsubmit=e=>{
  e.preventDefault();if(job||away||!D.open)return
  if(!currentCopy()&&title!=='invitation')return error(-1,'stale')
  if(inputs.some(a=>a.composing))return
  const values=[]
  for(let [i,a] of inputs.entries()){
   let n=fields[i][2]
   if(n===4600){values.push(a.value);continue}
   let t=a.value.length>1200?'':clean(a.value)
   if(a.value.length>1200||G.letters(t).length>n)return error(i,'limit')
   if(!valid(t,n))return error(i,'invalid')
   values.push(t)
  }
  try{
   if(apply(values)){
    D.close();H.focus({preventScroll:true});scrollTo(0,0)
   }
  }catch(e){error(inputs.length-1,typeof e==='string'&&dict.has(e)?e:'wrong')}
 }
 D.showModal();D.scrollTop=0
 ;(inputs[0]||$('#cancel')).focus()
}
G.fit(D)
function fitZoom(){
 const v=window.visualViewport
 if(!D.open||!v||v.scale<=1.05)return
 D.style.setProperty('--vh',Math.max(80,v.height-16)+'px')
 D.style.setProperty('--vt',v.offsetTop+8+'px')
 const b=document.activeElement
 if(!b||!D.contains(b)||b===D)return
 const r=b.getBoundingClientRect(),d=D.getBoundingClientRect()
 if(r.height>=d.height&&r.top<d.bottom&&r.bottom>d.top)return
 if(r.bottom>d.bottom)D.scrollTop+=r.bottom-d.bottom+6
 else if(r.top<d.top)D.scrollTop-=d.top-r.top+6
}
for(const event of ['scroll','resize'])window.visualViewport?.addEventListener(event,fitZoom)
D.addEventListener('focusin',()=>requestAnimationFrame(fitZoom))
$('#cancel').onclick=()=>D.close()
D.onclose=()=>{
 if(D.open)return
 $('#fields').replaceChildren();$('#care').replaceChildren();D.querySelector('form').onsubmit=null
}
function describe(){
 const a=[walk[3]&&iso(walk[3])],k=choose(walk[2])
 for(let [i,[,marks,name,note]] of walk[4].entries()){
  a.push(L(walk[4].length===1?'alone':i?'second':'side')+(name?' · '+iso(name):''))
  for(let j=0;j<marks.length;j++)a.push(L(k[j])+' '+L(marks[j]==='y'?'found':'miss'))
  if(note)a.push(iso(note))
 }
 a.push(L(walk[4].length===2?'benchEnd':'tea'))
 return a.filter(Boolean).join('\n\n')
}
function mapPage(focus=true){
 const pair=walk[4].length===2
 page('map',L(demo?'demo':pair?'both':mine?'mine':'theirs'))
 if(mine){
  original=[...walk.slice(0,4),walk[4].filter(a=>a[0]!==mine)]
  if(saveError)notice(saveError==='place'?'localFail':saveError)
 }
 C.setAttribute('aria-label',L(pair?'double':'single')+' '+L('words'))
 if(walk[4].some(a=>a[1]))para(W,'code')
 if(mine){
  const a=walk[4].find(v=>v[0]===mine)
  button(W,a[2]||a[3]?'change':'details',words,'plain','add')
 }
 help(put(W,'p'),[walk[3],...walk[4].flatMap(a=>a.slice(2))].some(risk))
 if(!demo){privacy(W);postLink()}
 const p=row(M)
 button(p,'words',()=>big(describe()),'plain','read')
 if(walk[4].some(a=>a[1])){
  button(p,labelled?'hide':'labels',b=>{
   labelled=!labelled;b.textContent=L(labelled?'hide':'labels')
   book=file=prepared=null;F.textContent=L('film');paintPage()
  },'plain','labels')
 }
 if(typeof window.print==='function')button(p,'print',()=>window.print(),'plain','print')
 if(demo)button(row(M),'back',()=>{walk=[1,lang,uid(),'',[]];entry()},'go')
 else{
  if(!pair){
   if(mine)para(M,'return')
   const d=more(M,'two');para(d,'explain');button(d,'join',combine)
   if(!mine)button(row(M),'start',introWalk,'plain')
  }
  if(mine&&original&&original[4].length+1===walk[4].length){
   button(row(M),'undoMap',()=>{
    if(!currentCopy())return load()
    const a=walk[4].find(a=>a[0]===mine)
    margin=a.slice(2);answers=a[1].slice(0,-1);handId=mine;mine=''
    walk=original;replace(walk);keys=choose(walk[2]);finding(true)
   },'plain')
  }
  button(row(M),'new',()=>restart(),'plain')
  if(mine&&matchesCopy())clearButton(row(M))
 }
 show(focus)
}
function restart(){
 try{history.pushState(null,'',lang?'/es/walk/':'/walk/');load()}catch{location.href=lang?'/es/walk/':'/walk/'}
}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function closeCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',closeCodecs,{once:true})
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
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
   let limit=performance.now()/1000+6
   while(video.encodeQueueSize>5){check();if(performance.now()/1000>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
    if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
const engine=import('/weightless/movie.js').catch(()=>null)
const fonts=Promise.all([400,500,700].map(n=>document.fonts?.load(n+' 28px Jost'))).catch(()=>{})
function movie(ctx,t,plan){frame(ctx,plan.art,t,plan.calm)}
function soundtrack(art,enabled){
 let b=audioBuffer(seconds)
 if(enabled){
  const y=b.getChannelData(0)
  tones(y,48000,.23,false)
  const events=[]
  for(let line of art.routes)for(let dot of line.items){
   let t=.45+12.45*dot.j/line.length
   if(dot.yes&&!events.some(v=>abs(v-t)<.23)){tones(y,48000,t,true);events.push(t)}
  }
 }
 return b
}
async function deliver(f){
 try{let files=[f];if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const a=put(document.body,'a');a.download=f.name;a.href=URL.createObjectURL(f)
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent=L('againSave')
}
function timeout(p,ms,backup=null){return Promise.race([p,new Promise(r=>setTimeout(()=>r(backup),ms))])}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||post.hidden||G.reading())return
 if(file)return deliver(file)
 const token=job=new AbortController(),signal=token.signal,x=walk,enabled=true
 const buttons=[...document.querySelectorAll('input:enabled,button:enabled')].filter(b=>b!==F)
 let rec,timer,plan=prepared,previous=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null
  for(let b of buttons)b.disabled=false
  F.textContent=L(file?'download':prepared?'record':'film');paintPage()
 }
 function progress(p){
  if(signal.aborted||token!==job)return
  let n=round(clamp(p)*100)
  if(n===previous)return
  previous=n;F.textContent=L('percent',{n})
  clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('failed')}},45000)
 }
 quiet();clearShare();buttons.forEach(b=>b.disabled=true)
 signal.addEventListener('abort',done,{once:true});progress(0)
 try{
  if(!plan){
   const [lib]=await Promise.all([timeout(engine,2600),timeout(fonts,1400)])
   if(signal.aborted)return
   const art=book||atlas(x,labelled),sound=soundtrack(art,enabled)
   let test
   if(lib)try{test=await timeout(lib.canFilm({...spec,sound}),3000)}catch{}
   if(signal.aborted)return
   plan={art,sound,lib:test?.ok?lib:null,calm:reduced.matches}
   if(plan.lib&&test.how!=='fast'){prepared=plan;return}
  }
  let blob
  prepared=null
  if(plan.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await timeout(rec.resume(),2000)
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await live(plan,rec,plan.sound,plan.live,signal,progress)
  }else{
   if(plan.lib)try{
    blob=(await plan.lib.film({...spec,seconds,sound:plan.sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,plan)})).blob
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder&&window.AudioData&&window.VideoFrame){
    try{blob=await fixedWebm(plan,plan.sound,signal,progress)}catch{if(signal.aborted)return}
   }
   if(!blob?.size&&!signal.aborted&&C.captureStream){
    const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(m=>window.MediaRecorder?.isTypeSupported?.(m))
    if(mime){prepared={...plan,live:mime};return}
   }
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('failed')}}
 finally{done()}
}
function load(){
 job?.abort();quiet();here=location.href;readCopy()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 if($('#giftWords'))set('#giftWords','')
 retry=ring=speaking=owner=false;handId=mine=answers='';block=0
 warned=false;original=null;margin=['',''];lang=home;demo=true;walk=[1,lang,uid(),'',[]]
 if(!here.includes('#')&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return entry(false)
 try{walk=check(G.read())}
 catch{entry(false);set('#bad',L('broken'));return}
 lang=walk[1];demo=false
 const pencil=history.state?.pencil
 if(matchesCopy()){
  if(!saved.done){
   if(!walk[4].length||same(walk,saved.x))return restoreCopy()
   return entry(false)
  }
  const a=saved.x[4].find(a=>a[0]===saved.id)
  if(!walk[4].length||same(walk,saved.x))return restoreCopy()
  if(walk[4].length===2&&walk[4].some(b=>same(a,b)))mine=saved.id
 }
 if(arr(pencil,2)&&pencil[0]===walk[2]&&walk[4].some(a=>a[0]===pencil[1])){
  mine=pencil[1];return mapPage(false)
 }
 if(walk[4].length===2)return mapPage(false)
 const resume=history.state?.walk
 if((arr(resume,3)||arr(resume,4))&&resume[0]===walk[2]&&key(resume[1])&&marks(resume[2])&&resume[2].length<6&&!walk[4].some(a=>a[0]===resume[1])){
  if(arr(resume[3],2)&&valid(resume[3][0],16)&&valid(resume[3][1],60))margin=resume[3]
  original=walk;handId=resume[1];answers=resume[2];keys=choose(walk[2]);return finding(true)
 }
 entry(false)
}
function moved(){if(location.href!==here)load()}
addEventListener('popstate',moved);addEventListener('hashchange',moved)
G.nap(()=>{
 away=true;quiet();job?.abort()
},()=>{
 away=false;block=performance.now()+350
 if(here!==location.href||!D.open&&!currentCopy())load()
 else{paintPage();if(mode==='find')settle()}
})
function ready(){book=null;paintPage();settle()}
function motionChanged(){
 job?.abort();file=prepared=null;F.textContent=L('film')
}
if(reduced.addEventListener)reduced.addEventListener('change',motionChanged)
else reduced.addListener?.(motionChanged)
addEventListener('resize',()=>{if(mode==='find')requestAnimationFrame(settle)})
let preview,offlineReady=false
async function prepareShell(){
 const sw=navigator.serviceWorker
 if(!sw||location.search)return
 const scope=location.origin+'/es/walk/',url=scope+'walk.js'
 const prior=await sw.getRegistration(scope)
 if(prior&&(prior.scope!==scope||[prior.active,prior.waiting,prior.installing].some(w=>w&&w.scriptURL!==url)))return
 const reg=await sw.register(url,{scope})
 const worker=reg.active||reg.installing||reg.waiting
 if(!worker)return
 function checkReady(){
  if(worker.state!=='activated')return
  worker.removeEventListener('statechange',checkReady)
  const ch=new MessageChannel()
  ch.port1.onmessage=e=>{
   ch.port1.close()
   offlineReady=e.data===true
   if(offlineReady&&$('#savePlace')&&!saveError)$('#savePlace').textContent=L('keep')+' '+L('offline')
  }
  const walkStyles=Array.from(document.querySelectorAll('link[rel~="stylesheet"][href]'),a=>{
   const u=new URL(a.href)
   return u.origin===location.origin&&!u.search?u.pathname:''
  })
  worker.postMessage({walkStyles},[ch.port2])
 }
 worker.addEventListener('statechange',checkReady);checkReady()
}
load()
prepareShell().catch(()=>{})
fonts.then(()=>{preview=null;ready()})
window.walk={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)return front(ctx,home)
 preview||=atlas(sample(home))
 frame(ctx,preview,Number.isFinite(t)?max(0,min(seconds,t)):0,reduced.matches)
}}
})()
