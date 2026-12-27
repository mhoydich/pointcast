/* The slowest race in the world. Everybody in the chat has a snail, the finish is a lettuce a meter away, and it takes three days. Where they’ve got to is worked out from the clock and the link, so it’s the same race on everybody’s phone and nothing’s kept anywhere else. No bets, no stakes, no salt, nobody’s hurt, and it never says who came last: pointcast.xyz/snailrace/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#path'),W=$('#work'),F=$('#film'),I=$('#status'),B=$('#link'),
 set=(q,t)=>{let e=$(q);if(e.textContent!==t)e.textContent=t},show=(q,b)=>$(q).hidden=!b,
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
 {min,max,abs,cos,sin,PI,round,ceil,floor,exp}=Math,T=2*PI,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),
 dict=new Map([["pointcast", "pointcast"],
 ["sound on", "sonido"],
 ["sound off", "silencio"],
 ["retry sound", "reintentar"],
 ["new race", "otra carrera"],
 ["the slowest race in the world.", "la carrera más lenta del mundo."],
 ["six snails on a garden path", "seis caracoles en el camino del jardín"],
 ["send it", "enviar"],
 ["as a video", "en video"],
 ["copy link", "copiar"],
 ["Gladys", "Gladys"],
 ["Pip", "Pip"],
 ["Compass", "Brújula"],
 ["Rita", "Rita"],
 ["Duvet", "Siesta"],
 ["Cos", "Lechu"],
 ["7", "7"],
 ["0", "0"],
 ["40", "40"],
 ["80", "80"],
 ["120", "120"],
 ["160", "160"],
 ["200", "200"],
 ["240", "240"],
 [" · ", " · "],
 ["   ·   ", "   ·   "],
 [", ", ", "],
 ["{n} cm", "{n} cm"],
 ["{n} mm", "{n} mm"],
 ["¡gana {name} por {gap}!", "¡gana {name} por {gap}!"],
 ["día {n} del jardín", "día {n} del jardín"],
 ["resume", "seguir"],
 ["the snails are still on their way to the start.", "los caracoles van camino a la salida."],
 ["boletín del jardín {n} · {line}", "boletín del jardín {n} · {line}"],
 ["va delante {name}", "va delante {name}"],
 ["level at the front.", "empate en la punta."],
 ["they’re off! i can still see all six!", "¡salieron! ¡todavía veo a los seis!"],
 ["Gladys did four centimeters in the first hour!", "¡Gladys recorrió cuatro centímetros en la primera hora!"],
 ["Compass turned around! the crowd changed ends!", "¡Brújula dio la vuelta! ¡el público cambió de lado!"],
 ["the leaf has gone through. no number on it.", "ya pasó la hoja. no traía número."],
 ["six centimeters each in the rain!", "¡seis centímetros cada uno bajo la lluvia!"],
 ["Duvet slept for an hour at 190 cm!", "¡Siesta durmió una hora en el centímetro 190!"],
 ["¡en la noche {a} rebasó a {b} y se puso al frente!", "¡en la noche {a} rebasó a {b} y se puso al frente!"],
 ["¡hace un momento iba delante {name}!", "¡hace un momento iba delante {name}!"],
 ["rain! three centimeters an hour!", "¡llueve! ¡tres centímetros por hora!"],
 ["a leaf crosses the course!", "¡una hoja cruza el camino!"],
 ["Duvet is asleep at 190 cm!", "¡Siesta duerme en el centímetro 190!"],
 ["shade for the midday sun.", "a la sombra del mediodía."],
 ["the night shift!", "¡el turno de la noche!"],
 ["Pip has found a drop!", "¡Pip encontró una gota!"],
 ["Compass is going the other way!", "¡Brújula va al revés!"],
 ["Duvet is asleep!", "¡Siesta duerme!"],
 ["Gladys takes a breather.", "Gladys se toma un respiro."],
 ["keep very still. i’m focusing the camera.", "ni un movimiento. estoy enfocando la cámara."],
 ["an indecent pace. i’ve only just sat down.", "¡qué prisa! apenas me senté."],
 ["three garden days by the fast clock. same 2 meters 40.", "aceleramos el reloj del jardín. tres días, los mismos 2 metros 40."],
 ["the garden bar", "el bar del jardín"],
 ["the slowest", "la carrera"],
 ["race", "más lenta"],
 ["all six at the garden bar.", "los seis en el bar del jardín."],
 ["{name} lleva una nariz de ventaja.", "{name} lleva una nariz de ventaja."],
 ["we’re still looking for the nose.", "seguimos buscando la nariz."],
 ["the mole has gone for a ruler.", "el topo fue por una regla."],
 ["twelve places. a crossed link had more. check the names.", "al juntar las listas pasamos de doce. revisa qué nombres quedaron."],
 ["your pick is still in the other link. this list has room for twelve.", "tu caracol sigue en el otro enlace. aquí ya hay doce nombres."],
 ["both links are together here.", "aquí se juntaron los dos enlaces."],
 ["this browser may forget your pick. keep the newest link.", "este navegador podría olvidar tu elección. guarda el enlace más reciente."],
 ["your name · 12 letters", "tu nombre · 12 letras"],
 ["2 meters 40. damp in places.", "2 metros 40. con tramos húmedos."],
 ["three days", "tres días"],
 ["one hour", "una hora"],
 ["one evening · 3 h", "una tarde · 3 h"],
 ["anyone with the link can see the names. a nickname is fine. this browser remembers the group and your pick.", "quien tenga el enlace puede ver los nombres. basta con un apodo. este navegador recuerda al grupo y tu elección."],
 ["join the race", "sumarme"],
 ["start the race", "dar la salida"],
 ["a short name, up to 12 letters.", "un nombre corto, de hasta 12 letras."],
 ["back to the path", "al camino"],
 ["pick a snail", "elige un caracol"],
 ["you can cheer for the same snail.", "pueden animar al mismo caracol."],
 ["tu caracol es {name}.", "tu caracol es {name}."],
 ["público · {n} de 12", "público · {n} de 12"],
 ["send the new link so everyone can see your pick.", "envía el nuevo enlace para que vean tu elección."],
 ["if two links crossed, open both in this browser. then tap “send it”.", "si se cruzaron dos enlaces, abre los dos en este navegador y toca «enviar»."],
 ["crow", "cuervo"],
 ["mole", "topo"],
 ["a closer look", "de cerca"],
 ["garden picture", "foto de hoy"],
 ["the whole race", "toda la carrera"],
 ["photo finish", "foto de meta"],
 ["how it happened", "así pasó"],
 ["¡{name} va a la altura de la regadera!", "¡{name} va a la altura de la regadera!"],
 ["the lettuce ceremony", "la entrega de la lechuga"],
 ["watch all 12 seconds", "ver los 12 segundos"],
 ["the podium", "el podio"],
 ["magnifying glass", "la lupa"],
 ["meta · {time}", "meta · {time}"],
 ["salida · {time}", "salida · {time}"],
 ["a mole and a crow in a flowerpot above six snails.", "en una maceta, un topo y un cuervo ven pasar a seis caracoles."],
 ["bajo la lupa, {first} apenas por delante de {second}.", "bajo la lupa, {first} apenas por delante de {second}."],
 ["a lettuce on the podium. all six at the bar.", "una lechuga en el podio. los seis en el bar."],
 ["no picture this time. try the link.", "no salió la foto. prueba con el enlace."],
 ["garden.png", "jardin.png"],
 ["save picture", "guardar foto"],
 ["foto lista · {time}", "foto lista · {time}"],
 ["part of this link is missing. here's one anyway.", "falta parte del enlace. aquí tienes un ejemplo."],
 ["nothing saved? open this page in your browser.", "¿no se guardó? abre esta página en tu navegador."],
 ["parar · {n}%", "parar · {n}%"],
 ["send or save", "envía/guarda"],
 ["tap to record", "grabar"],
 ["snailrace.webm", "caracoles.webm"],
 ["snailrace.mp4", "caracoles.mp4"],
 ["silent video", "video sin sonido"],
 ["no video this time. try the link.", "no salió el video. prueba con el enlace."],
 ["the link. use copy, or press and hold", "el enlace. toca copiar o mantén el dedo encima"],
 ["use copy or press and hold", "toca copiar o mantén el dedo encima"],
 ["show the link", "ver enlace"],
 ["copy the link", "copiar enlace"],
 ["link copied ", "enlace copiado "],
 ["red stripes. four centimeters in the first hour. then she needs a little sit down.", "rayas rojas. cuatro centímetros en la primera hora. luego se sienta un ratito."],
 ["blue with pearls. stops at every dewdrop to see who’s in it.", "azul con perlas. se asoma a cada gota de rocío para ver quién vive ahí."],
 ["gold with arrows. sets off the wrong way. turns around at six the next morning.", "de oro con flechas. sale al revés. da la vuelta a las seis de la mañana siguiente."],
 ["purple checks. a professional since the fence was a tree. still wears her first number.", "cuadros morados. profesional desde que la cerca era un árbol. aún usa su primer número."],
 ["midnight blue. can sleep through a whole centimeter and still be in it.", "azul de noche. puede dormir un centímetro entero y seguir en carrera."],
 ["green leaves. came for the lettuce. the race was on the way.", "hojas verdes. vino por la lechuga. la carrera le quedaba de paso."],
 ["on the move", "en camino"],
 ["looking into a dewdrop", "mirando dentro de una gota de rocío"],
 ["fast asleep", "en pleno sueño"],
 ["resting after that start", "descansando tras la gran salida"],
 ["watching the leaf", "mirando la hoja"],
 ["under a leaf for the midday sun", "a la sombra del mediodía"],
 ["going the other way", "en dirección contraria"],
 ["flying along in the rain", "a toda velocidad bajo la lluvia"],
 ["first, nothing. then something. then nothing.", "primero, nada. luego, algo. luego, nada."],
 ["a tremendous start. the chalk is barely dry!", "¡qué salida! ¡ni se ha secado la pintura!"],
 ["the whole garden stood up. except the bench.", "todo el jardín se puso de pie. menos la banca."],
 ["we’ve had a wave from the back of a leaf!", "¡nos saludaron desde el revés de una hoja!"],
 ["i took my glasses off to clean them. i missed a millimeter!", "¡me quité los lentes para limpiarlos y me perdí un milímetro!"],
 ["a daisy leaned in. we had to move the rope.", "se asomó una margarita. hubo que mover la cuerda."],
 ["the starting line has been rolled up for next year.", "ya enrollaron la línea de salida para el año que viene."],
 ["a small stone turned out to be a very quiet spectator!", "¡la piedrita era del público! no dijo ni pío."],
 ["we had a minute’s silence. i managed eleven seconds.", "hubo un minuto de silencio. yo aguanté once segundos."],
 ["a blade of grass came down. a tunnel went up!", "¡se cayó una brizna de pasto y se inauguró un túnel!"],
 ["a puddle appeared in the course records as a lake.", "en el acta de la carrera, el charco quedó como lago."],
 ["i said “look at that!” and the whole hedge did.", "dije «¡miren eso!» y se volteó todo el seto."],
 ["an ant went by carrying a piece of the grandstand.", "pasó una hormiga con un pedazo de la tribuna."],
 ["our first interview was over before i got the microphone out.", "cuando saqué el micrófono, ya había terminado la entrevista."],
 ["we sent out for tea. the cup came back with a passenger.", "pedimos té. la taza llegó con visita."],
 ["the wind turned a page in my notebook. i was still on it!", "el viento pasó la página de mi libreta. ¡yo seguía en ella!"],
 ["somebody shouted “go!” from a very long way down a drain.", "desde el fondo de una coladera alguien gritó «¡vamos!»."],
 ["we found the missing flag. somebody had been sitting on it.", "apareció la bandera. alguien se había sentado encima."],
 ["i’ve worn a little groove in the rim of this pot!", "¡de tanto asomarme ya le hice una ranura a la maceta!"],
 ["a cheer went all the way round the pond. twice!", "¡la porra le dio dos vueltas al estanque!"],
 ["at one point i had to hold my hat on. indoors.", "en un momento tuve que sujetarme el sombrero. bajo tierra."],
 ["the daisies asked for a better view. we moved the pot.", "las margaritas querían ver mejor. movimos la maceta."],
 ["we put a microphone on the path. you could hear the thyme!", "¡pusimos un micrófono en el camino y se oía crecer el tomillo!"],
 ["watch the lettuce. i’m a vegetarian. i’ll watch it too.", "ojo con la lechuga. soy vegetariano. yo también la vigilo."],
 ["keep an eye on number seven. the other eye can rest.", "un ojo en el siete. el otro puede descansar."],
 ["we share the headphones. i let the mole wear both.", "compartimos los audífonos. al topo le dejo los dos."],
 ["listen for the grass. it’s the loud part.", "escucha el pasto. es lo que hace más ruido."],
 ["watch the gap. i’ve put a pencil beside it for scale.", "mira la distancia. puse un lápiz al lado para comparar."],
 ["watch the next pebble. it’s a roundabout.", "ojo con la próxima piedra. es una glorieta."],
 ["if you see an ear in the picture, that’s my colleague.", "si ves una oreja en la foto, es de mi colega."],
 ["the watering can has a good view. try the handle.", "desde el asa de la regadera se ve toda la carrera."],
 ["look for two silver lines. one’s the sky in the other.", "busca dos rayas de plata. una es el cielo reflejado en la otra."],
 ["watch the shadows. they do quite a bit of the work.", "fíjate en las sombras. hacen buena parte del trabajo."],
 ["look just past the fence. that’s our overflow crowd.", "mira detrás de la cerca. ahí está la gente que no cupo."],
 ["watch the small end of the leaf. that’s the hinge.", "mira el extremo fino de la hoja. ahí está la bisagra."],
 ["if the picture shakes, the mole is nodding.", "si tiembla la imagen, es que el topo está diciendo que sí."],
 ["watch for a glint. that’s the sun on a very small buckle.", "busca un destello. es el sol en una hebilla diminuta."],
 ["watch both sides of the path. there are no lanes in a puddle.", "mira a los dos lados. en los charcos no hay carriles."],
 ["you’ll want the millimeter side of the ruler.", "para esto conviene mirar la regla por el lado de los milímetros."],
 ["next up, a close look at a very ordinary bit of dirt.", "en seguida, un acercamiento a un pedacito de tierra común y corriente."],
 ["watch the eyes. the rest generally follows.", "fíjate en los ojos. el resto suele ir detrás."],
 ["keep the window open. the mole’s about to inhale.", "deja la ventana abierta. el topo va a tomar aire."],
 ["watch the snail you picked. i’ll take the other five.", "tú mira al que elegiste. yo me encargo de los otros cinco."],
 ["the next gust will bring us the smell of lunch.", "la próxima ráfaga nos trae el olor de la comida."],
 ["watch the flowerpot. we may need to lean.", "ojo con la maceta. puede que tengamos que inclinarnos."],
 ["watch that curl of green. the lettuce is opening.", "mira ese rizo verde. se está abriendo la lechuga."],
 ["watch the path from down here. it has hills.", "mira el camino desde aquí abajo. tiene montañas."],
 ["look at the light on the shells. we polish the lens for that.", "mira la luz en las conchas. para eso limpiamos la lente."],
 ["if a whisker goes by, we’ve changed seats.", "si pasa un bigote, es que cambiamos de lugar."],
 ["listen closely. the next sound may be my chair.", "escucha bien. el próximo ruido podría ser mi silla."],
 ["watch the left edge of the picture. that’s my good side.", "mira la orilla izquierda de la foto. es mi mejor perfil."],
 ["keep an eye on the line. it’s not going anywhere.", "no pierdas de vista la línea. de ahí no se va a mover."],
 ["i checked twice. once with each eye.", "revisé dos veces. una con cada ojo."],
 ["i’ve got the photograph! hold the corners!", "¡tengo la foto! ¡sujeta las esquinas!"],
 ["i had to go into the darkroom. it’s my house!", "¡tuve que ir al cuarto oscuro! ¡es mi casa!"],
 ["the line is in focus. my hands have only just stopped moving.", "la línea salió nítida. apenas me dejaron de temblar las manos."],
 ["we’ve enlarged it to the size of the shed!", "¡ampliamos la foto al tamaño del cobertizo!"],
 ["i’ve marked the spot with an eyelash.", "marqué el punto con una pestaña."],
 ["it came down to the width of a bit of string!", "¡la diferencia cabe en el ancho de un hilo!"],
 ["the camera caught it. i was in the air!", "¡la cámara lo vio! ¡yo estaba en pleno salto!"],
 ["the flag fell so slowly we got both sides in the picture!", "¡la bandera bajó tan despacio que salieron los dos lados en la foto!"],
 ["i can see the finish in the reflection in my glasses!", "¡se ve la llegada en el reflejo de mis lentes!"],
 ["i’ve taken a photograph of the photograph!", "¡le tomé una foto a la foto!"],
 ["there’s a table for six. it’s a mushroom.", "hay mesa para seis. es un hongo."],
 ["mind the ribbon on the lettuce. we reuse it.", "cuidado con el listón de la lechuga. lo volvemos a usar."],
 ["there’s a slice of lemon on every glass.", "cada vaso lleva su rebanada de limón."],
 ["the podium folds out into a nice little table.", "el podio se abre y queda una mesita preciosa."],
 ["we’ll be at the bar. follow the silver lines.", "nos vemos en el bar. sigue las líneas de plata."],
 ["the lettuce has asked to sit by the window.", "la lechuga pidió mesa junto a la ventana."],
 ["the speeches are over. both words.", "ya terminaron los discursos. dos palabras en total."],
 ["i’ll have a glass of whatever fell last night.", "para mí, un vaso de lo que cayó anoche."],
 ["the photographer would like a copy too.", "quien tomó la foto también quiere una copia."],
 ["the band’s here. a cricket and a spare cricket.", "ya llegó la banda. un grillo y otro de repuesto."],
 ["we’ve run out of coasters. a leaf will do.", "se acabaron los portavasos. con una hoja basta."],
 ["the way home is downhill. no hurry.", "de vuelta a casa es de bajada. sin prisa."],
 ["please leave the pot where it is. it’s my office.", "dejen la maceta donde está, por favor. es mi oficina."]]),L=(s,x={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>x[k]),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 seconds=12,all=[0,1,2,3,4,5],names=['Gladys','Pip','Compass','Rita','Duvet','Cos'].map(s=>L(s)),
 lengths=[72,1,3],last=4320,locale=es?'es-MX':'en-US',
 sample=[1,1780387200000,(941*1440+480)*3,[[1,"Jo",0],[2,"Ana",1],[3,"نور",2],[4,"Inés",3],[5,"민지",4],[6,"Sol",5]]],
 int=(n,m)=>Number.isSafeInteger(n)&&n>=0&&n<m,
 nameOK=s=>typeof s==='string'&&s.length<=192&&new TextEncoder().encode(JSON.stringify(s)).length<=210&&s===clean(s)&&G.letters(s).length<=12&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s)
// The number packs a random draw, the garden clock at the start and the speed.
// A cheer has a ticket, a display name and a snail. None affect the race.
function valid(v){
 return Array.isArray(v)&&v.length===4&&v[0]===1&&int(v[1],4102444800000)&&v[1]>=1577836800000&&
 int(v[2],4294967296*4320)&&Array.isArray(v[3])&&v[3].length>0&&v[3].length<=12&&
 v[3].every(a=>Array.isArray(a)&&a.length===3&&int(a[0],13*4294967296)&&nameOK(a[1])&&int(a[2],6))&&
 new Set(v[3].map(a=>a[0])).size===v[3].length&&G.write(v).length<=4030
}
function random(){return crypto.getRandomValues(new Uint32Array(1))[0]}
function merge(a,b){
 let rows=[...a,...b].sort((x,y)=>x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:x[2]-y[2]))
 return rows.filter((a,i)=>!i||rows[i-1][0]!==a[0]).slice(0,12)
}
function startRace(speed){
 let t=Date.now(),d=new Date(t)
 return [1,t,(random()*1440+d.getHours()*60+d.getMinutes())*3+speed,[]]
}
// Integer thousandths of a centimeter at every garden minute. The apportionment
// within a leg uses integer weights, so even a rewind needs no previous state.
function course(v){
 let key=floor(v[2]/4320),base=floor(v[2]/3)%1440,speed=v[2]%3,duration=lengths[speed]*3600000,
 r=seed(key^0xa51c13f1),pick=n=>floor(r()*n),winner=((key^(key>>>16))>>>0)%6,
 midnight=ceil((1800+base)/1440)*1440-base,
 turn=1800-base,leaf=1120+pick(260),a=midnight-90,b=midnight+90,
 pair=[0,1,3,4,5],first=pair.splice(pick(5),1)[0],second=pair[pick(4)],
 points=[0,60,480,1080,a,b,3480,3540,4080,4260,last],
 wetDay=turn>820?1+pick(2):pick(3),starts=[]
 for(let t=wetDay*1440+100;t<wetDay*1440+1290;t+=30){
  if(points.some(m=>m>=t-65&&m<=t+185)||t<turn+20)continue
  if((base+t+60)%1440>=660&&(base+t+60)%1440<=840)continue
  starts.push(t)
 }
 let rain=starts[pick(starts.length)],rank=all.filter(i=>i!==winner)
 for(let j=4;j>0;j--){let k=pick(j+1);[rank[j],rank[k]]=[rank[k],rank[j]]}
 rank.unshift(winner)
 let paths=[],events=[],margin=65+pick(240)
 for(let i of all){
  let pos=new Int32Array(last+1),act=new Uint8Array(last),weight=new Int16Array(last)
  let end=240000-(rank.indexOf(i)*margin)
  let goals=[0,[4000,2650,-600,3410,1190,2320][i],
   [24700,25000,0,27100,14300,21100][i]+pick(2100),
   [54300,56000,0,60300,43500,57700][i]+pick(3200),
   a*55+(i===first?3400:i===2?-16800:i===second?-1900:-4500-pick(4900)),
   b*55+(i===second?3100:i===2?-11500:i===first?-3500:-4200-pick(3000)),
   i===4?190000:191000+pick(5300),i===4?190000:197000+pick(3900),
   224500+pick(6800),235200+pick(2400),end]
  let pace=0
  for(let j=0;j<last;j++){
   let hour=(base+j)%1440
   if(j%23===0)pace=65+pick(72)
   let state=0
   if(i===1&&j%74<13)state=1
   if(i===4&&j%690>528&&(j<a||j>=b))state=2
   if(i===0&&j>60&&j<200)state=3
   if(j>=leaf&&j<leaf+24)state=4
   if(j>=60&&hour>=720&&hour<754)state=5
   if(i===2&&j<turn)state=6
   if(j>=rain&&j<rain+120)state=7
   if(i===4&&j>=3480&&j<3540)state=2
   if(j>=4260)state=0
   act[j]=state;weight[j]=state?0:pace+(i===5?floor(j/60):0)
  }
  if(i===2){
   goals[2]=-1800+(480-turn)*36;goals[3]=-1800+(1080-turn)*36
   for(let j=0;j<=turn;j++)pos[j]=-floor(1800*j/turn)
  }
  let previous=i===2?turn:0
  for(let k=1;k<points.length;k++){
   let stop=points[k]
   if(stop<=previous)continue
   let sum=0,wet=0
   for(let j=previous;j<stop;j++){sum+=weight[j];if(act[j]===7)wet+=50}
   let begin=pos[previous],left=goals[k]-begin-wet,done=0,water=0
   for(let j=previous;j<stop;j++){
    done+=weight[j];if(act[j]===7)water+=50
    pos[j+1]=begin+water+floor(left*done/(sum||1))
   }
   previous=stop
  }
  paths.push(pos);events.push(act)
 }
 return {base,speed,duration,paths,events,rain,turn,leaf,winner,midnight,first,second,start:v[1]}
}
function state(r,elapsed,minute){
 let ms=max(0,min(r.duration,floor(elapsed))),u=minute===undefined?ms*last:minute*r.duration,j=floor(u/r.duration),rest=u-j*r.duration,
 x=r.paths.map(row=>row[j]+(j===last?0:floor((row[j+1]-row[j])*rest/r.duration))),
 order=all.slice().sort((a,b)=>x[b]-x[a]||a-b),lead=order[0],gap=x[lead]-x[order[1]]
 return {x,j,lead,gap,act:r.events.map(a=>a[j]||0),wet:j>=r.rain&&j<r.rain+120,done:j===last,
  windy:j>=r.leaf&&j<r.leaf+24,elapsed:ms}
}
const instant=(r,t)=>state(r,ceil(r.duration*t/last),t)
const bios=[
 "red stripes. four centimeters in the first hour. then she needs a little sit down.",
 "blue with pearls. stops at every dewdrop to see who’s in it.",
 "gold with arrows. sets off the wrong way. turns around at six the next morning.",
 "purple checks. a professional since the fence was a tree. still wears her first number.",
 "midnight blue. can sleep through a whole centimeter and still be in it.",
 "green leaves. came for the lettuce. the race was on the way."
]
const actions=[
 "on the move",
 "looking into a dewdrop",
 "fast asleep",
 "resting after that start",
 "watching the leaf",
 "under a leaf for the midday sun",
 "going the other way",
 "flying along in the rain"
]
const past=[
 "first, nothing. then something. then nothing.",
 "a tremendous start. the chalk is barely dry!",
 "the whole garden stood up. except the bench.",
 "we’ve had a wave from the back of a leaf!",
 "i took my glasses off to clean them. i missed a millimeter!",
 "a daisy leaned in. we had to move the rope.",
 "the starting line has been rolled up for next year.",
 "a small stone turned out to be a very quiet spectator!",
 "we had a minute’s silence. i managed eleven seconds.",
 "a blade of grass came down. a tunnel went up!",
 "a puddle appeared in the course records as a lake.",
 "i said “look at that!” and the whole hedge did.",
 "an ant went by carrying a piece of the grandstand.",
 "our first interview was over before i got the microphone out.",
 "we sent out for tea. the cup came back with a passenger.",
 "the wind turned a page in my notebook. i was still on it!",
 "somebody shouted “go!” from a very long way down a drain.",
 "we found the missing flag. somebody had been sitting on it.",
 "i’ve worn a little groove in the rim of this pot!",
 "a cheer went all the way round the pond. twice!",
 "at one point i had to hold my hat on. indoors.",
 "the daisies asked for a better view. we moved the pot.",
 "we put a microphone on the path. you could hear the thyme!"
]
const watch=[
 "watch the lettuce. i’m a vegetarian. i’ll watch it too.",
 "keep an eye on number seven. the other eye can rest.",
 "we share the headphones. i let the mole wear both.",
 "listen for the grass. it’s the loud part.",
 "watch the gap. i’ve put a pencil beside it for scale.",
 "watch the next pebble. it’s a roundabout.",
 "if you see an ear in the picture, that’s my colleague.",
 "the watering can has a good view. try the handle.",
 "look for two silver lines. one’s the sky in the other.",
 "watch the shadows. they do quite a bit of the work.",
 "look just past the fence. that’s our overflow crowd.",
 "watch the small end of the leaf. that’s the hinge.",
 "if the picture shakes, the mole is nodding.",
 "watch for a glint. that’s the sun on a very small buckle.",
 "watch both sides of the path. there are no lanes in a puddle.",
 "you’ll want the millimeter side of the ruler.",
 "next up, a close look at a very ordinary bit of dirt.",
 "watch the eyes. the rest generally follows.",
 "keep the window open. the mole’s about to inhale.",
 "watch the snail you picked. i’ll take the other five.",
 "the next gust will bring us the smell of lunch.",
 "watch the flowerpot. we may need to lean.",
 "watch that curl of green. the lettuce is opening.",
 "watch the path from down here. it has hills.",
 "look at the light on the shells. we polish the lens for that.",
 "if a whisker goes by, we’ve changed seats.",
 "listen closely. the next sound may be my chair.",
 "watch the left edge of the picture. that’s my good side.",
 "keep an eye on the line. it’s not going anywhere."
]
const wrap=[
 "i checked twice. once with each eye.",
 "i’ve got the photograph! hold the corners!",
 "i had to go into the darkroom. it’s my house!",
 "the line is in focus. my hands have only just stopped moving.",
 "we’ve enlarged it to the size of the shed!",
 "i’ve marked the spot with an eyelash.",
 "it came down to the width of a bit of string!",
 "the camera caught it. i was in the air!",
 "the flag fell so slowly we got both sides in the picture!",
 "i can see the finish in the reflection in my glasses!",
 "i’ve taken a photograph of the photograph!"
]
const bar=[
 "there’s a table for six. it’s a mushroom.",
 "mind the ribbon on the lettuce. we reuse it.",
 "there’s a slice of lemon on every glass.",
 "the podium folds out into a nice little table.",
 "we’ll be at the bar. follow the silver lines.",
 "the lettuce has asked to sit by the window.",
 "the speeches are over. both words.",
 "i’ll have a glass of whatever fell last night.",
 "the photographer would like a copy too.",
 "the band’s here. a cricket and a spare cricket.",
 "we’ve run out of coasters. a leaf will do.",
 "the way home is downhill. no hurry.",
 "please leave the pot where it is. it’s my office."
]
function report(r,s,n){
 let j=s.j,old=instant(r,max(0,j-90)),a=names[s.lead],b=names[old.lead],
 first=L(past[(n+floor(r.start/60000))%past.length]),
 next=n===0?L(watch[0]):L(watch[1+(n-1)%28]),
 live=s.gap?L('va delante {name}',{name:a})+' · '+distance(s.x[s.lead]):L('level at the front.')
 let dispatch=line=>n<29?line:L('boletín del jardín {n} · {line}',{n:n+1,line})
 if(s.done)return [dispatch(L(wrap[n%wrap.length])),result(s),L(bar[n%bar.length])]
 if(j<2)first=L('they’re off! i can still see all six!')
 else if(j>=60&&j<150)first=L('Gladys did four centimeters in the first hour!')
 else if(j>=r.turn&&j<r.turn+80)first=L('Compass turned around! the crowd changed ends!')
 else if(j>=r.leaf+24&&j<r.leaf+110)first=L('the leaf has gone through. no number on it.')
 else if(j>=r.rain+120&&j<r.rain+200)first=L('six centimeters each in the rain!')
 else if(j>=3540&&j<3620)first=L('Duvet slept for an hour at 190 cm!')
 else if(j>=r.midnight+90&&j<r.midnight+200)first=L('¡en la noche {a} rebasó a {b} y se puso al frente!',{a:names[r.second],b:names[r.first]})
 else if(old.gap&&s.gap&&a!==b)first=L('¡hace un momento iba delante {name}!',{name:b})
 let event=s.wet?'rain! three centimeters an hour!':s.windy?'a leaf crosses the course!':
  j>=3480&&j<3540?'Duvet is asleep at 190 cm!':s.act.includes(5)?'shade for the midday sun.':
  j>=r.midnight-90&&j<r.midnight+90?'the night shift!':
  s.act[1]===1?'Pip has found a drop!':s.act[2]===6?'Compass is going the other way!':
  s.act[4]===2?'Duvet is asleep!':s.act[0]===3?'Gladys takes a breather.':''
 if(event)live+=(s.gap?' · ':' ')+L(event)
 let can=s.x.findIndex(d=>d>=137000&&d<=148000)
 if(can!==-1&&!s.wet&&!s.windy&&s.act[4]!==2&&s.act[can]===0)live+=' · '+L('¡{name} va a la altura de la regadera!',{name:names[can]})
 if(j>4200&&n===0)next=L('keep very still. i’m focusing the camera.')
 if(r.speed&&n===0)next=L('an indecent pace. i’ve only just sat down.')
 if(r.speed&&n===1)next=L(watch[0])
 return [dispatch(first),live,next]
}
function canvas(w,h){let a=el('canvas');a.width=w;a.height=h;return a}
function seed(r){return ()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)}
const ink='#12334a',coal='#162b39',red='#c63824',rose='#f46339',wine='#80232b',pale='#ffedbb',iv='#fff5d8',
 blue='#126080',sky='#65cbd4',pool='#058886',mint='#74d3b9',pine='#075750',gold='#ffb532',sun='#ffe265',tan='#ce8754',brown='#72352b'
let c
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function layer(g,w,h,fn){
 let old=c;c=g;let z=min(g.canvas.width/w,g.canvas.height/h)
 c.save();c.setTransform(1,0,0,1,0,0);c.lineJoin=c.lineCap='round'
 rect(ink,0,0,g.canvas.width,g.canvas.height);at((g.canvas.width-w*z)/2,(g.canvas.height-h*z)/2,z)
 c.beginPath();c.rect(0,0,w,h);c.clip()
 try{fn()}finally{pop();pop();c=old}
}
function fill(f,s,n=2){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=n;c.stroke()}}
function rect(f,x,y,w,h,r=0,s,n){
 c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);fill(f,s,n)
}
function oval(f,x,y,a,b=a,r=0,s,n){c.beginPath();c.ellipse(x,y,a,b,r,0,T);fill(f,s,n)}
function p(f,d,s,n=2){
 let q=new Path2D('M'+d)
 if(f){c.fillStyle=f;c.fill(q)}
 if(s){c.lineWidth=n;c.strokeStyle=s;c.stroke(q)}
}
function line(f,d,n=2){p(null,d,f,n)}
function grad(x,y,u,v,...colors){
 let g=c.createLinearGradient(x,y,u,v)
 colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
}
function star(x,y,z,f=iv){at(x,y,z);p(f,'0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9');pop()}
function txt(s,x,y,n,w,f=ink,style=''){
 c.direction=G.way(s);c.textBaseline='middle';c.textAlign='center';c.fillStyle=f
 c.font=style?style+' '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillText(s,x,y,w)
}
const moss='#588229',grass='#94bb3a',leafy='#30633a',plum='#522438',peach='#fa9360',clay='#ab3d21'
const weave=canvas(224,224)
{
 let g=weave.getContext('2d'),a=g.createImageData(224,224),r=seed(729)
 for(let j=0;j<a.data.length;j+=4){
  a.data.fill(r()<.5?14:255,j,j+3);a.data[j+3]=r()*32
 }
 g.putImageData(a,0,0)
}
function fleck(w,h){at(0,0,.56);rect(c.createPattern(weave,'repeat'),0,0,w*2,h*2);pop()}
function glow(x,y,z,f){
 let g=c.createRadialGradient(x,y,0,x,y,z)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');oval(g,x,y,z)
}
function leaf(x,y,z,r=0,f=grass){
 at(x,y,z,r)
 p(f,'0 0Q-25 -22 6 -54Q29 -24 0 0',pine,1.3)
 line('#d7dd65','0 0Q-2 -18 6 -50M1 -19L14 -27M1 -25L-7 -33M3 -36L10 -40',1.35);pop()
}
function daisy(x,y,z,f=iv){
 at(x,y,z)
 for(let i=0;i<9;i++)oval(f,13*cos(T*i/9),13*sin(T*i/9),10,4.9,i*T/9)
 oval(tan,0,1,9);oval(gold,0,0,8);oval(sun,-2,-3,4,2,-.3);pop()
}
function drop(x,y,z){
 at(x,y,z);oval('#17445777',1,3,9,6)
 oval(grad(0,-8,0,9,'#fffef6','#77e7eb','#1b7395'),0,0,8,7,-.3,blue,1)
 oval('white',-3,-2,3.3,2,-.7);star(5,-5,.53);pop()
}
function lettuce(x,y,z){
 at(x,y,z)
 for(let j=0;j<9;j++){
  at(0,-7,1,(j-4)*.41)
  p(j%2?grass:'#c4d941','0 4Q-25 -4 -19 -22Q-27 -36 -12 -37Q-9 -52 6 -43Q22 -45 17 -26Q26 -16 0 4',leafy,2)
  line(pale,'0 2Q-3 -18 -2 -32M-2 -13L-11 -23M-2 -20L7 -28')
  pop()
 }
 oval('#c7df58',0,-10,25,14,0,leafy,2);line(iv,'-19 -12Q-14 -20 -2 -18')
 pop()
}
function can(x,y,z){
 at(x,y,z,-.08)
 for(let [f,n] of [[ink,15],[pool,10],[mint,3]])line(f,'36 -6C85 -14 76 -71 43 -60M-25 -59C-35 -122 42 -117 27 -55',n)
 p(pool,'-38 -12L-94 -70L-85 -76L-25 -38Z',ink,3)
 line(mint,'-84 -69L-39 -27',3)
 at(-90,-71,1,-.73);rect(blue,-17,-8,34,15,5,ink);oval(mint,0,-9,18,5,0,ink)
 for(let i=-2;i<=2;i++)oval(ink,i*6,-9,1.6)
 pop()
 rect(grad(-42,0,42,0,blue,pool,mint,pool,pine),-43,-63,86,65,9,ink,3)
 for(let j of [-58,-5])rect(mint,-46,j,92,7,3,ink)
 oval(ink,0,-62,43,6);line(sky,'-38 -63Q1 -70 40 -62')
 daisy(2,-31,.88);pop()
}
function pot(x,y,z,t=0){
 at(x,y,z)
 // The mole and the crow share a single pair of headphones. The crow lets him wear both.
 oval(coal,38,-72,35,51,-.31)
 p(ink,'51 -69Q64 -55 107 -50Q88 -36 46 -39L96 -29Q58 -18 38 -43Z',coal,3)
 at(40,-118,1,.035*cos(t*3))
 p(coal,'-12 -28Q9 -27 19 -44L18 -31L36 -42L29 -25L42 -30L30 -12Z')
 oval(coal,0,0,35,36);oval('#334761',5,-6,29,26)
 p(gold,'-22 -8Q-64 -8 -77 13L-21 17Z',ink,3);p(rose,'-66 12L-20 10L-24 21Z',ink)
 line(brown,'-63 11L-21 10',2)
 oval(iv,-13,-8,11,13);oval(iv,-13,-6,15,15,0,coal,3);oval(ink,-17,-6,5,7);oval(iv,-18,-8,1.6)
 line(coal,'-24 -13l22 1M1 -7L30 -10',3);line(ink,'-24 -23l20 4',4)
 pop()
 for(let s of [-1,1]){at(27,-79,s,.18,1);p(red,'0 0L22 -12Q28 0 21 12Z',coal);pop()}
 oval(gold,27,-79,6,6,0,coal)
 at(-46,-93-3*sin(3*t),1,-.14)
 oval(plum,0,28,42,52);oval('#584055',-1,-7,41,39,0,coal,3)
 line(ink,'-40 -9C-50 -73 32 -76 39 -12',9);line(gold,'-41 -19Q-24 -65 22 -43',3)
 for(let j of [-1,1]){
  oval(gold,j*40,-4,10,17,.02,ink,3)
  oval(iv,j*15,-10,12,16);oval(ink,j*15+3,-8,6,9);oval(iv,j*15+5,-11,2)
  line(coal,j*12+' -30l'+j*10+' -4',3)
 }
 oval('#c9856d',2,11,24,14);oval(coal,3,24,10,9);oval(rose,3,28,6,4)
 oval(peach,2,4,16,10,0,plum,2);oval(pale,-3,0,6,3)
 for(let j of [-1,1])for(let k of [0,1,2])line(iv,16*j+' '+(k*5+7)+'l'+j*21+' '+(k*5-6),1.25)
 pop()
 line(coal,'-2 -25L8 -73',6);oval(ink,8,-75,9,14,.4);line(pale,'2 -75l10 4M4 -79l10 4',1.3)
 p(grad(-98,0,98,0,clay,peach,'#da5827',brown),'-95 -48H95L81 -1Q0 11 -81 -1Z',brown,3)
 rect(grad(-103,0,103,0,'#e04c26','#ffad5e','#dc5422',clay),-106,-61,212,22,7,brown,3)
 line(sun,'-98 -55H46',2)
 for(let j of [-74,-26]){oval('#c88773',j,-60,12,8,0,plum);line(pale,j+' -61v6m5 -7v5',1.6)}
 for(let i=-3;i<=3;i++)star(i*22,-18,.8,pale)
 pop()
}
function color(a,b,u){
 let s='#'
 for(let j of [1,3,5])s+=round(parseInt(a.slice(j,j+2),16)*(1-u)+parseInt(b.slice(j,j+2),16)*u).toString(16).padStart(2,'0')
 return s
}
function garden(hour,wet,t=0){
 let r=seed(243),day=K(sin(PI*(hour-5)/14)*2.6),warm=1-K(min(abs(hour-6),abs(hour-18))/3)
 let high=color('#142446',wet?'#507483':'#47bac6',day),low=color('#6578a2','#fff1a4',day)
 rect(grad(0,0,0,164,high,color(low,'#ff9251',warm)),0,0,720,230)
 if(day<1){at();c.globalAlpha=1-day
  for(let i=0;i<58;i++)star(r()*720,6+102*r(),.19+r()*.5);pop()
 }
 let X=day?244+K((hour-6)/12)*313:346,Y=day?40+56*(1-day):44
 if(!wet){
  glow(X,Y,98,'#ffcf6777');oval(day?sun:iv,X,Y,29);oval(iv,X-2,Y-2,25)
  if(!day)oval(high,X+10,Y-10,22)
  else for(let i=0;i<15;i++){at(X,Y,1,i*T/15);line('#fff3b888','0 38V52',2);pop()}
 }
 for(let j=0;j<4;j++){
  at(55+j*188,24+30*(j%2),.87)
  p(wet?'#c4d7dccc':'#fff9d994','-67 8Q-64 -3 -47 0Q-38 -16 -24 -7C-14 -42 29 -34 36 -9Q61 -9 67 8Z');pop()
 }
 p('#588881','0 82Q177 31 302 104Q513 34 720 92V211H0Z')
 p('#91af50','0 137Q193 123 333 89T720 118V222H0Z')
 for(let x of [290,580,642]){
  at(x,118,.6)
  rect('#a0452d',11,-79,12,39);rect(pale,-39,-45,78,49);p(red,'-50 -41L-22 -76H21L51 -41Z',brown,3)
  for(let j of [-20,12])rect(day?blue:sun,j,-31,12,18)
  pop()
 }
 for(let i=0;i<50;i++)oval(i%2?leafy:pine,i*16,145,23,25+27*r())
 for(let j of [133,159])rect(tan,0,j,720,9)
 for(let i=0;i<24;i++){
  at(i*32,178,1,.06*sin(i*6))
  p('#ffe2a4','-11 0V-56L0 -69L11 -56V0Z',brown,1.5);rect(tan,7,-54,3,51);oval(brown,0,-39,1.8);pop()
 }
 rect(grad(0,157,0,222,grass,leafy,pine),0,157,720,71)
 for(let j=0;j<57;j++){
  let x=r()*720,y=155+r()*54
  leaf(x,y,.4+r()*.67,r()*2-1,[moss,leafy,grass][j%3]);if(j%3===1)daisy(x,y-27,.22+r()*.26,j%2?gold:iv)
 }
 for(let j of [0,1]){
  at(j?720:0,0,j?-1:1,0,1)
  for(let k=0;k<8;k++){leaf(6,193,1+r()*1.3,k*.19,k%2?pool:pine);leaf(40,202,.7+r(),k*.15,grass)}
  for(let k=0;k<3;k++){
   let x=24+22*k,y=34+53*k
   line(pine,x+' '+y+'Q17 112 36 183',5);daisy(x,y,1.08-k*.13,k%2?iv:gold)
  }
  pop()
 }
 can(427,186,.89);lettuce(635,194,.84);pot(166,199,1.04,t)
 if(day<1){rect('#13274e'+round(118*(1-day)).toString(16).padStart(2,'0'),0,0,720,211);glow(145,120,122,'#ffd87954')}
 if(wet)for(let j=0;j<88;j++)line('#defaffaa',r()*740+' '+((r()*242+t*418)%242-19)+'l-6 14',1.7)
 if(hour>=5&&hour<9)for(let i=0;i<17;i++)drop(16+r()*688,166+r()*32,.3+r()*.44)
}
function pathBed(h,hour,wet){
 let r=seed(29384),dark=hour<5.6||hour>=19
 rect(grad(0,208,0,h,...(dark?['#8a7e83','#b49a86','#8f7973']:wet?['#ae936e','#dfbf8a','#c19963']:['#e2a45a','#ffe4a8','#f1c476'])),0,207,720,h-207)
 for(let j=0;j<420;j++){
  let x=r()*720,y=211+r()*h
  oval(j%2?'#7337202a':'#fff4c859',x,y,1+5*r(),1+2*r(),-.14)
 }
 for(let j=0;j<7;j++){
  let x=r()*680,y=250+r()*(h-249)
  oval('#73482936',x,y,36,8);oval(wet?'#92c4c3':'#91573644',x,y,33,6)
  line('#fff6c4ba',x-23+' '+y+'h22')
 }
 for(let j of [0,1]){
  at(j?720:0,0,j?-1:1,0,1)
  for(let y=222;y<h+36;y+=14){oval(pine,0,y,17,29);leaf(0,y,.26+r()*.42,.3+1.7*r(),r()<.5?grass:leafy)}
  for(let y=285;y<h;y+=114)daisy(12,y,.58,j?gold:iv)
  pop()
 }
}
const shells=[
 ['#ff7842','#c22624','#742034',sun],['#7ee6ec','#087d94','#164778',iv],
 ['#ffe476','#ec931b','#be4721',wine],['#fc9bcb','#924594','#502150',iv],
 ['#b3cffa','#414885','#222651',sun],['#cde453','#54a53b','#075747',pale]
]
function shell(i){
 let [light,f,shade,trim]=shells[i]
 at(-15,-49,1,-.06)
 let d=['-39 23C-68 -8 -37 -53 1 -50C56 -49 56 9 35 35Q-1 55 -39 23Z',
 '-44 23C-69 -1 -39 -46 0 -47C52 -50 64 9 35 35Q-5 51 -44 23Z',
 '-45 28Q-59 -19 -4 -55Q41 -59 48 2L40 33Q-2 52 -45 28Z',
 '-38 29Q-76 5 -34 -34Q7 -64 37 -26Q60 -1 37 32Q5 51 -38 29Z',
 '-44 26Q-64 -3 -27 -39Q1 -53 31 -33Q61 -9 41 31Q0 51 -44 26Z',
 '-45 30Q-63 5 -44 -32Q-13 -59 22 -43Q49 -33 51 6L34 36Q-6 48 -45 30Z'][i]
 p(grad(-24,-43,18,44,light,f,f,shade),d,coal,4)
 at();c.clip(new Path2D('M'+d))
 if(!i){
  for(let j=0;j<11;j++){at(-2,-2,1,j*T/11);p(j%2?trim:iv,'-3 -26L-14 -55L4 -63L4 -26Z');pop()}
 }else if(i===1){
  for(let j=0;j<10;j++){at(0,0,1,j*T/10);oval(iv,0,-37,j%2?7:5);pop()}
  drop(15,-45,1)
 }else if(i===2){
  for(let j=0;j<4;j++){at(0,0,1,j*PI/2);p(j%2?iv:red,'-9 -24L0 -52L11 -24Z',wine,2);pop()}
 }else if(i===3){
  for(let j=0;j<11;j++)for(let k=0;k<7;k++)if((j+k)%2)rect(iv,j*10-55,k*11-43,10,11)
  oval(f,0,0,29)
 }else if(i===4){
  for(let j=0;j<10;j++)star(cos(j*.63)*36,sin(j*.63)*34,j%2?.52:.81,trim)
  p(sun,'-19 -32a14 14 0 1 0 11 21Q-24 -10 -19 -32')
 }else{
  for(let j=0;j<10;j++){at(-3,-1,1,j*T/10);p(trim,'-6 -23Q-9 -39 0 -49Q8 -39 4 -23Z');line(pine,'0 -23V-40');pop()}
 }
 pop()
 let spiral='-41 -4C-34 -43 26 -42 30 -5C38 32 -13 40 -22 12C-31 -16 7 -26 12 -4C18 13 -5 15 -5 3'
 line(shade,spiral,10);line(i===4?sky:light,spiral,5.5)
 oval('#fff7dc70',-22,-30,16,5,-.57);oval('#ffffffbb',-13,-36,4,3)
 pop()
}
function snail(i,x,y,z,t=0,action=0){
 let back=action===6,nap=action===2||action===5,cycle=action&&action!==7?0:sin(t*7+i)
 at(x,y,back?-z:z,0,z)
 oval('#4f261c47',-2,-2,85,10)
 let f=['#ffbd52','#ffda76','#f2a86c','#ffd37b','#e9ae91','#ffd76a'][i]
 at(-cycle*3,0,1+cycle*.036,0,1)
 p(grad(0,-35,0,3,f,gold,'#c7602e'),'-88 -5Q-67 -9 -51 -22L37 -33Q66 -30 68 -11C49 5 -65 3 -88 -5Z',coal,4)
 line(pale,'-65 -6Q-21 -2 43 -7',3)
 for(let j=-5;j<=4;j++)oval('#a348265e',j*10,-12+cos(j*1.7+t)*2,3,2)
 pop()
 at(0,0,1,.03*cycle);shell(i);pop()
 let dy=nap?10:action===1?11:cycle*1.8
 at(48,-43+dy,1,nap?.16:action===1?.22:0)
 p(f,'-21 12C-19 -9 -27 -21 -4 -28Q25 -38 31 -14Q42 4 20 16Q11 25 11 30L-24 30Z',coal,3.6)
 p(f,'-19 24L8 22V34H-24Z')
 for(let j of [-1,1]){
  let a=j*17+6+3*sin(i+j+t*3),h=nap?-30:-50+4*j+cycle*3
  for(let [s,w] of [[coal,10],[f,4.6]])line(s,(j*11+6)+' -18L'+a+' '+h,w)
  oval(f,a,h,13,14,0,coal,3);oval(iv,a,h,10,11)
  if(nap)line(coal,a-6+' '+h+'q6 8 12 0',2.7)
  else{oval(coal,a+3,h+(action===1?4:0),5.7,7);oval(iv,a+5,h+(action===1?1:-3),2.1)}
 }
 oval(peach,-6,-4,7,4)
 if(i===0||i===5)p(wine,'5 -7Q16 -4 26 -13Q22 8 5 -7Z',coal,2)
 else line(coal,'6 -6q8 7 16 -3',2.8)
 if(i===0){p(red,'-20 2L-53 -8L-46 2L-63 8L-20 10Z',coal);line(red,'-21 7L3 17',7)}
 if(i===3){rect(iv,-28,4,27,22,3,coal);txt('7',-14,16,19,20,ink)}
 if(i===5){leaf(23,-7,.53,1.12,grass)}
 pop()
 if(i===1)drop(-9,-99,.94)
 if(i===4){at(-26,-84,1,-.15);p('#344888','-22 1Q-7 -41 40 -12Q28 -14 20 3Z',ink,3);oval(pale,40,-12,7,7,0,ink);rect(iv,-24,-5,48,9,4,ink);star(5,-13,.55,gold);pop()}
 if(action===1)drop(95,-9,1.3)
 if(action===5)leaf(73,-28,1.86,-1.04,leafy)
 if(action===4)leaf(96,-7,.72,.28,gold)
 pop()
}
function ribbon(s,x,y,w,h=32,f=ink){
 rect(f,x-w/2,y-h/2,w,h,h/2);txt(s,x,y+1,h*.7,w-12,iv)
}
function lineUp(g,choice,lit){
 layer(g,720,700,()=>{
  garden(lit,false);pathBed(700,lit,false)
  for(let i of all){
   let x=136+i%3*224,y=390+221*floor(i/3)
   if(choice===i){
    oval('#fff9c589',x,y-49,103,100,0,iv,4)
    for(let k of [-1,1])star(x+k*90,y-96,1.5)
   }
   snail(i,x,y,1.08,0,i===2?6:i===4?2:0)
   ribbon(names[i],x,y+36,174,43,i===choice?red:pine)
  }
  fleck(720,700)
 })
}
const distance=n=>n<=-100?L('{n} mm',{n:Math.trunc(n/100)}):L('{n} cm',{n:Math.trunc(n/1000)}),
 faceTime=t=>new Date(t).toLocaleTimeString(locale,{hour:'numeric',minute:'2-digit'}),
 dateTime=t=>new Date(t).toLocaleString(locale,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}),
 light=t=>{let d=new Date(t);return d.getHours()+d.getMinutes()/60},
 gardenHour=(r,s)=>(r.base+s.j)%1440/60,
 fans=(v,i)=>v[3].filter(a=>a[2]===i).map(a=>a[1])
function finishLine(x,y,h){
 for(let j=0;j<h/8;j++)for(let k of [0,1])rect((j+k)%2?ink:iv,x+k*8,y+j*8,8,8)
}
function measure(){
 rect('#85492d',43,207,638,42,7,coal)
 rect(pale,46,209,632,36,6)
 for(let j=0;j<=48;j++){
  let x=120+j*10.75
  rect(brown,x,235+(j%4?4:0),1.5,j%4?6:10)
  if(j%8===0)txt(String(j*5),x,223,22,46,ink)
 }
}
function track(v,r,s,hour,t=0,film=false,chosen=-1){
 let height=film?813:700
 garden(hour,s.wet,t);pathBed(height,hour,s.wet);measure()
 let top=250,base=film?92:72
 let lists=all.map(i=>fans(v,i)),extra=lists.map(a=>film?max(0,ceil(a.length/2)-1)*21:0)
 let each=min(base,(height-top-8-extra.reduce((a,b)=>a+b,0))/6)
 finishLine(636,249,height-257)
 line('#fff9dbbb','120 249V'+(height-8),3)
 for(let i of all){
  let y=top+each+extra[i]-5,x=120+s.x[i]*.00215,z=film?.62:.55
  top+=each+extra[i]
  if(i===chosen)rect('#ffffbf77',23,y-each+6,675,each,13)
  line('#85482745','28 '+(y+3)+'H694',1.6)
  if(x>122){line('#fffae69a','120 '+(y-3)+'H'+x,5);line('#e2fcfc','121 '+(y-5)+'H'+x,1.5)}
  let center=x-82*z
  snail(i,center,y-extra[i]/2,z,t,s.act[i])
  let right=x<(film?420:380),tag=right?x+90:x-169
  if(!film){
   ribbon(names[i],tag,y-32,135,32,chosen===i?red:pine)
   txt(distance(s.x[i]),right?583:70,y-33,25,96,coal)
  }else{
   let a=lists[i],room=right?693-x:x-130
   let gap=min(191,(room-10)/2),anchor=right?x+gap+6:x-112-gap
   let ty=y-each/2+3-extra[i]
   ribbon(names[i],anchor,ty-(a.length?14:0),156,32,pine)
   for(let j=0;j<a.length;j+=2){
    let pair=a.slice(j,j+2)
    pair.forEach((n,q)=>ribbon(n,anchor+(pair.length===2?(q?gap/2:-gap/2):0),ty+18+floor(j/2)*21,pair.length===1?min(230,room-18):gap-3,a.length>2?23:29,ink))
   }
  }
 }
 if(s.windy){let u=(s.j-r.leaf)/24;leaf(650-550*u,301+238*u+40*sin(T*u),1.3,u*9,gold)}
}
function closeUp(g,i,s,hour){
 layer(g,720,530,()=>{
  garden(hour,s.wet);pathBed(530,hour,s.wet)
  for(let j=0;j<7;j++){leaf(66+j*100,504,.74,.89,j%2?leafy:moss);daisy(35+j*107,485,.8,j%2?iv:gold)}
  snail(i,346,457,2.06,0,s.act[i])
  ribbon(names[i]+' · '+distance(s.x[i]),360,234,340,42)
  fleck(720,530)
 })
}
function photo(r,s,z=1.5){
 let one=s.lead,two=all.filter(i=>i!==one).sort((i,j)=>s.x[j]-s.x[i])[0]
 rect(grad(0,0,0,700,'#175358',pine,ink),0,0,720,700)
 at(360,347,1,-.045)
 rect('#061f28aa',-308,-283,638,590)
 rect(iv,-315,-291,630,582)
 rect(grad(0,-260,0,260,'#f4bf73','#eb9652','#efc484'),-295,-267,590,534)
 finishLine(19,-263,525)
 for(let [i,y] of [[one,-40],[two,198]]){
  let x=19-(240000-s.x[i])*.19
  snail(i,x-136,y,1.64,0)
  ribbon(names[i],-139,y+26,178,38)
 }
 pop()
 at(489,378,1,-.55)
 rect(tan,-23,127,46,230,21,coal,8);rect(gold,-16,157,9,184,4)
 oval('#cff3f554',0,0,155,155,0,coal,18);oval(null,0,0,155,155,0,gold,7)
 at();c.beginPath();c.arc(0,0,145,0,T);c.clip()
 rect(pale,-150,-150,300,300)
 finishLine(55,-152,304)
 for(let [i,y] of [[one,-68+71*z],[two,70+71*z]]){
  let x=56-(240000-s.x[i])*.19*z
  at();c.beginPath();c.rect(-149,i===one?-149:0,298,149);c.clip();snail(i,x-136*z,y,1.64*z);line(red,x+' '+(y-150)+'v116',2);pop()
 }
 line(ink,'-145 0H145',2)
 for(let j=-6;j<=6;j++)line(ink,j*20+' -4v8',2)
 pop();line('#ffffffaa','-117 -54Q-92 -118 -21 -127',11)
 pop();fleck(720,700)
}
function celebration(r,s,hour){
 garden(hour,false);pathBed(700,hour,false)
 for(let j=0;j<8;j++){let x=25+j*95,y=242+(j%3)*33;star(x,y,1.57,j%2?iv:red);leaf(x,y+12,.47,j)}
 rect(red,228,414,264,80,8,ink,4);rect(gold,216,408,288,17,4,ink,3)
 at(359,455);for(let j of [-1,1])star(91*j,0,1.3);pop()
 txt(names[s.lead],360,457,39,158,iv,'italic bold')
 lettuce(470,405,1.33);snail(s.lead,317,404,1.52)
 rect(brown,0,591,720,109);rect(tan,0,591,720,32)
 for(let i of all){
  let x=69+116*i
  snail(i,x,602,.61)
  rect(iv,x-17,599,34,37,6,ink);rect(rose,x-15,608,30,20,3)
  line(ink,x+' 613l12 -28',3);oval(sun,x+11,597,7)
 }
 rect('#754329',0,648,720,7);txt(L('the garden bar'),360,676,26,450,pale,'italic bold')
}
function poster(){
 at(0,0,1.12);garden(9,false);pathBed(440,11,false);pop()
 rect(pine,0,0,350,420)
 p(pine,'349 0Q465 207 349 420Z')
 for(let i=0;i<2;i++)line(gold,'20 '+(i?386:34)+'h334',4)
 for(let j of [-1,0,1])star(187+46*j,76,1.22,gold)
 txt(L('the slowest'),189,154,70,340,iv,'italic bold')
 txt(L('race'),191,260,129,330,sun,'italic bold')
 for(let j=0;j<4;j++)leaf(435+j*104,421,1.53,.1+.33*j,leafy)
 snail(0,586,372,2.08,0)
 daisy(401,384,1.6,iv);daisy(747,405,1.95,gold)
 fleck(800,420)
}
const span=s=>L('{n} mm',{n:(s.gap/100).toFixed(2)}),
 result=s=>L('¡gana {name} por {gap}!',{name:names[s.lead],gap:span(s)}),
 dayLabel=s=>L('día {n} del jardín',{n:min(3,1+floor(s.j/1440))})
let filmCode,filmCourse
function film(g,t,v){
 if(g.canvas.width>g.canvas.height)return layer(g,800,420,poster)
 if(filmCode!==v[2]){filmCode=v[2];filmCourse=course(v)}
 let r=filmCourse,u=K(t/9.3),s=instant(r,round(u*last)),h=gardenHour(r,s)
 layer(g,720,900,()=>{
  let caption
  if(t<9.3){
   track(v,r,s,h,t,true)
   caption=dayLabel(s)+'   ·   '+(s.gap?L('va delante {name}',{name:names[s.lead]}):L('level at the front.'))
  }else{
   at(0,55)
   if(t<10.85){photo(r,s,1+E((t-9.3)/1.4)*.86);caption=result(s)}
   else{celebration(r,s,h);caption=L('all six at the garden bar.')}
   pop()
  }
  txt(caption,360,849,41,666,iv,'italic bold')
  fleck(720,900)
 })
}
function still(v,r,s,time){
 let a=canvas(1440,1800)
 layer(a.getContext('2d'),720,900,()=>{
  track(v,r,s,gardenHour(r,s),0,false)
  txt(dateTime(time),360,740,30,634,sun)
  let close=s.gap>0&&s.gap<1000
  txt(s.gap?L(close?'{name} lleva una nariz de ventaja.':'va delante {name}',{name:names[s.lead]}):L('level at the front.'),360,799,46,655,iv,'italic bold')
  txt(close?L('we’re still looking for the nose.'):L('the mole has gone for a ruler.'),360,853,34,640,iv,'italic')
  fleck(720,900)
 })
 return a
}
// A little wooden clapper, pizzicato bass and a flute in the hedge.
function score(ctx,len,full){
 let rate=48000,b=ctx?ctx.createBuffer(1,len*rate,rate):new AudioBuffer({numberOfChannels:1,length:len*rate,sampleRate:rate}),
 a=b.getChannelData(0),rand=seed(34)
 function hit(t,f,d,v,k=0){
  let start=round(rate*t)
  for(let i=0;i<d*rate&&i+start<a.length;i++){
   let u=i/rate,w=T*f*u
   a[start+i]+=min(1,u*300)*v*exp(-5*u/d)*min(1,(d-u)*90)*(sin(w+.11*sin(w*2))+.28*sin(w*3)+k*(rand()-.5))
  }
 }
 if(full){
  for(let i=0;i<24;i++){
   let j=i%8,t=i*.392
   hit(t,[147,220,196,165,147,220,196,110][j],.6,.12,.07)
   if(j!==7)hit(t+.17,[587,740,880,1175,988,880,740][j],.39,.067)
   hit(t+.31,541,.08,.048,1.7)
  }
  for(let t of [9.31,9.39,9.75,10.24])hit(t,325,.09,.17,1.5)
 }
 for(let [i,f] of [392,494,587,784].entries())hit((full?10.82:0)+i*.104,f,.82,.115,.04)
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*1.75)            // loud enough for a phone
 return b
}
function soundTrack(){return muted?null:score(null,seconds,true)}
let muted=false,asked=false,ac
function hush(){G.close(ac);ac=null;G.loud(false)}
function chime(t=0){
 if(away||muted||job)return
 hush()
 let a
 function fail(){
  if(a&&a!==ac)return
  hush();muted=true;$('#sound').setAttribute('aria-pressed','false');set('#sound',L('retry sound'))
 }
 try{
  if(asked)G.loud(true)
  a=ac=new(window.AudioContext||window.webkitAudioContext)()
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>0)fail()}
  a.resume().catch(fail)
  let node=a.createBufferSource()
  node.buffer=score(a,t?seconds:2,!!t);node.connect(a.destination)
  node.onended=()=>{if(ac===a)hush()};node.start(0,t)
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||!a.currentTime))fail()},950)
 }catch{fail()}
}
$('#sound').onclick=()=>{
 muted=!muted;asked=!muted
 $('#sound').setAttribute('aria-pressed',String(!muted));set('#sound',L(muted?'sound off':'sound on'))
 if(muted)hush()
 else if(mode==='replay'){
  if(!$('#resume'))chime(max(.001,playTime))
 }else chime()
 file=prepared=null;F.textContent=L('as a video')
 if(I.textContent===L('silent video'))I.replaceChildren()
}
let v,r,mode,here,choice=-1,speed=0,who,serial=0,own,inspect=-1,zoom=false,
 away=false,job,file,prepared,timer,raf,playTime=0,mark,dirty=false,picture,volatile=false
const key=x=>'snailrace.'+x[1]+'.'+x[2],memory=new Map(),
 racePath=(es?'/es':'')+'/snailrace/',
 link=x=>location.origin+'/es/snailrace/you/#'+G.write(x),
 current=()=>state(r,Date.now()-r.start),ended=()=>r&&Date.now()>=r.start+r.duration,
 yours=()=>v[3].find(a=>a[0]===own),over=()=>['finish','podium','replay'].includes(mode)
function add(parent,tag,text='',cls=''){
 let a=el(tag);a.textContent=text;if(cls)a.className=cls;parent.append(a);return a
}
function row(parent=W){return add(parent,'div','','row')}
function button(parent,s,fn,cls=''){
 let b=add(parent,'button',L(s),cls);b.type='button'
 b.onclick=()=>{if(!away&&!job)fn(b)}
 return b
}
function more(s,fn){return button($('#extra'),s,fn)}
function clear(){
 file=prepared=null;I.replaceChildren();B.value='';B.hidden=true;F.textContent=L('as a video')
}
function stop(){
 cancelAnimationFrame(raf);clearTimeout(timer);hush()
}
function refresh(){if(dirty&&!away&&!job){dirty=false;sync()}}
function readBook(){
 let k=key(v),book=memory.get(k)
 try{
  let raw=localStorage.getItem(k)
  if(raw&&raw.length<18000){
   let [rows,id,n]=JSON.parse(raw)
   if(valid([...v.slice(0,3),rows])&&int(n,1e9)){
    let saved=rows.some(a=>a[0]===id)?id:null
    let ticket=volatile?(book?.[1]??saved):(saved??book?.[1])
    book=book?[merge(book[0],rows),ticket,max(book[2],n)]:[rows,saved,n]
   }
  }
 }catch{volatile=true}
 return book||[[],null,0]
}
// Keep the union on this device. No visit times, accounts or requests.
// Earlier generations get the first seats. Crossed additions at the same
// depth sort by ticket, independently of the order the links were opened.
function collect(visit=false,id){
 let previous=own,[rows,me,n]=readBook(),old=v[3],both=merge(rows,old)
 let overflow=new Set([...rows,...old].map(a=>a[0])).size>12
 v=[...v.slice(0,3),both];own=id??me
 if(!yours())own=null
 if(visit){serial=n;n=(n+1)%1e9}
 let book=[both,own,n],k=key(v)
 memory.set(k,book)
 try{localStorage.setItem(k,JSON.stringify(book))}catch{volatile=true}
 let msg=overflow?'twelve places. a crossed link had more. check the names.':
  both.some(a=>!old.some(b=>a[0]===b[0]))?'both links are together here.':''
 let notices=[]
 if(overflow&&me!=null&&!yours())notices.push(L('your pick is still in the other link. this list has room for twelve.'))
 else if(msg)notices.push(L(msg))
 if(volatile)notices.push(L('this browser may forget your pick. keep the newest link.'))
 if(notices.length)set('#notice',notices.join(' '))
 return previous!==own||JSON.stringify(old)!==JSON.stringify(both)
}
function sync(){
 if(!v)return
 if(job||away){dirty=true;return}
 if(collect()){
  clear()
  if(mode==='join'&&(yours()||v[3].length>=12))page(ended()?'finish':'live',false)
  else{roster();draw()}
 }
}
addEventListener('storage',e=>{if(v&&e.key===key(v))sync()})
function start(join){
 let form=add(W,'form'),rack=row(form),bio=add(form,'p','','bio')
 bio.setAttribute('role','status');rack.className='rack'
 let picks=names.map((s,i)=>button(rack,s,()=>pick(i)))
 function pick(i){
  choice=i
  picks.forEach((q,j)=>q.setAttribute('aria-pressed',String(j===i)))
  bio.textContent=L(bios[i]);draw()
 }
 C.onclick=e=>{
  let b=C.getBoundingClientRect(),x=(e.clientX-b.left)*720/b.width,y=(e.clientY-b.top)*700/b.height
  if(x>=0&&x<720&&y>210&&y<700)pick(floor(x/240)+(y>463?3:0))
 }
 pick(choice)
 let label=add(form,'label',L('your name · 12 letters'))
 who=add(label,'input');who.dir='auto';who.autocomplete='off';who.autocapitalize='words'
 let error=$('#error');label.after(error);who.setAttribute('aria-describedby','error privacy')
 who.oninput=()=>{who.removeAttribute('aria-invalid');error.textContent=''}
 if(!join){
  let times=row(form),hint=add(form,'p','','aside')
  function choose(i){
   speed=i
   Array.from(times.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   hint.textContent=L(i?'three garden days by the fast clock. same 2 meters 40.':'2 meters 40. damp in places.')
  }
  ;['three days','one hour','one evening · 3 h'].forEach((s,i)=>button(times,s,()=>choose(i)))
  choose(speed)
 }
 add(form,'p',L('anyone with the link can see the names. a nickname is fine. this browser remembers the group and your pick.'),'aside').id='privacy'
 let go=add(form,'button',L(join?'join the race':'start the race'),'go')
 go.type='submit'
 form.onsubmit=e=>{
  e.preventDefault()
  if(job||away)return
  let name=clean(who.value)
  if(!nameOK(name)){
   who.setAttribute('aria-invalid','true');error.textContent=L('a short name, up to 12 letters.')
   let field=who
   function reveal(){
    if(field.isConnected&&document.activeElement===field)field.scrollIntoView({block:'center'})
   }
   field.focus();requestAnimationFrame(reveal)
   let viewport=window.visualViewport
   viewport?.addEventListener('resize',reveal,{once:true})
   field.addEventListener('blur',()=>viewport?.removeEventListener('resize',reveal),{once:true})
   return
  }
  if(join){
   if(ended())return page('finish')
   collect()
   if(yours()||v[3].length>=12)return page('live')
  }else{v=startRace(speed);r=course(v)}
  let id=v[3].length*4294967296+random()
  v[3].push([id,name,choice])
  collect(!join,id)
  try{history.replaceState(null,'',location.pathname+location.search+'#'+G.write(v));here=location.href}catch{}
  page('live');chime()
 }
 if(join)more('back to the path',()=>page('live'))
}
function roster(){
 let group=$('#roster')
 if(!group)return
 let open=group.querySelector('details')?.open,focused=group.querySelector('summary')===document.activeElement
 group.replaceChildren()
 if(!ended()&&!yours()&&v[3].length<12){
  button(row(group),'pick a snail',()=>{choice=0;page('join')},'go')
  add(group,'p',L('you can cheer for the same snail.'),'aside')
 }
 if(yours())add(group,'p',L('tu caracol es {name}.',{name:names[yours()[2]]}),'mine')
 let d=add(group,'details')
 d.open=!!open
 let summary=add(d,'summary',L('público · {n} de 12',{n:v[3].length}))
 if(focused)summary.focus({preventScroll:true})
 for(let i of all){
  let a=fans(v,i)
  if(a.length)add(d,'p',names[i]+' · '+a.map(iso).join(', '))
 }
 if(!ended()&&yours())add(group,'p',L('send the new link so everyone can see your pick.'),'aside')
 add(d,'p',L('if two links crossed, open both in this browser. then tap “send it”.'),'aside')
}
function standings(s){
 for(let i of all)set('#lane'+i,names[i]+' · '+distance(s.x[i])+' · '+L(actions[s.act[i]]))
}
function booth(){
 let box=add(W,'div','','booth')
 for(let i of [0,1,2]){
  let p=add(box,'p')
  add(p,'b',L(i===2?'crow':'mole')+' ')
  add(p,'span').id='call'+i
 }
}
function live(){
 booth()
 add(W,'div').id='roster';roster()
 let list=add(W,'details');add(list,'summary',L('a closer look'))
 for(let i of all){
  let a=button(list,names[i],()=>{inspect=i;page('close')});a.id='lane'+i
 }
 more('garden picture',snapshot).id="snap"
 let feedback=add($('#extra'),'p');feedback.id='photoStatus';feedback.setAttribute('role','status')
 C.onclick=e=>{
  let b=C.getBoundingClientRect(),y=(e.clientY-b.top)*700/b.height
  if(e.clientX>=b.left&&e.clientX<b.right&&y>=250&&y<682){inspect=floor((y-250)/72);page('close')}
 }
}
function page(next,focus=true){
 stop();clear();picture=null;mode=next;C.onclick=null
 $('#out').before($('#error'));set('#error','');W.replaceChildren();$('#extra').replaceChildren()
 show('#new',next!=='make');show('#out',next==='live'||next==='finish'||next==='podium')
 show('#film',next==='finish'||next==='podium')
 C.width=1440;C.height=next==='close'?1060:next==='replay'?1800:1400
 C.className=next
 let title=''
 if(next==='make'||next==='join'){
  title='pick a snail';start(next==='join')
 }else if(next==='live')live()
 else if(next==='close'){
  title=names[inspect];add(W,'p').id='spot';add(W,'p',L(bios[inspect]))
  button(row(),'back to the path',()=>page('live'),'go')
 }else if(next==='replay'){
  title='the whole race';playTime=0;mark=now()
  button(row(),'photo finish',()=>page('finish'))
 }else{
  let s=current()
  title=next==='finish'?'photo finish':'the lettuce ceremony'
  if(next==='finish'){
   booth();report(r,s,serial).forEach((line,i)=>set('#call'+i,line))
  }else{
   add(W,'p',result(s),'mine');add(W,'p',L('all six at the garden bar.'))
  }
  let a=row()
  button(a,'watch all 12 seconds',()=>{page('replay');chime(.001)},'go')
  if(next==='finish'){
   button(a,'the podium',()=>page('podium'))
   let glass=button(a,'magnifying glass',()=>C.onclick())
   glass.setAttribute('aria-pressed',String(zoom))
   C.onclick=()=>{if(job||away)return;zoom=!zoom;glass.setAttribute('aria-pressed',String(zoom));draw()}
  }else button(a,'photo finish',()=>page('finish'))
  let book=add(W,'details');add(book,'summary',L('how it happened'))
  for(let t of [60,r.turn,r.rain+120,r.midnight+90,3540].sort((a,b)=>a-b)){
   let line=t===60?'Gladys did four centimeters in the first hour!':t===r.turn?'Compass turned around! the crowd changed ends!':
    t===3540?'Duvet slept for an hour at 190 cm!':t===r.rain+120?'six centimeters each in the rain!':'¡en la noche {a} rebasó a {b} y se puso al frente!'
   add(book,'p',dateTime(r.start+ceil(t*r.duration/last))+' · '+L(line,{a:names[r.second],b:names[r.first]}))
  }
  add(W,'div').id='roster';roster()
 }
 set('#title',L(title))
 if(next==='finish')set('#arrival',result(current()))
 else if(!over())set('#arrival','')
 if(next==='podium'&&!focus&&document.activeElement===document.body)$('#title').focus({preventScroll:true})
 draw()
 if(focus){
  $('#title').focus({preventScroll:true});window.scrollTo(0,0)
  if(next==='replay')C.scrollIntoView({block:'nearest'})
 }
}
function draw(){
 clearTimeout(timer);cancelAnimationFrame(raf)
 if(away||job||!mode)return
 let g=C.getContext('2d'),time=Date.now(),hour=r?gardenHour(r,state(r,time-r.start)):light(time),
 alt=L('six snails on a garden path'),caption=''
 if(mode!=='make'&&ended()!==over())return page(ended()?'finish':'live',false)
 if(mode==='make'||mode==='join'){
  lineUp(g,choice,hour);alt+=' · '+names.join(', ')
 }else{
  let s=state(r,time-r.start)
  if(mode==='live'||mode==='close'){
   let end=r.start+r.duration
   caption=faceTime(time)+' · '+L('meta · {time}',{time:dateTime(end)})
   if(time<r.start)caption=L('salida · {time}',{time:dateTime(r.start)})
   if(mode==='live'){
    layer(g,720,700,()=>{track(v,r,s,hour,0,false,yours()?.[2]);fleck(720,700)})
    set('#title',dayLabel(s)+' · '+L(['three days','one hour','one evening · 3 h'][r.speed]))
    let calls=time<r.start?[L('the snails are still on their way to the start.'),L('level at the front.'),L(watch[0])]:report(r,s,serial)
    calls.forEach((line,i)=>set('#call'+i,line))
    standings(s);alt=L('a mole and a crow in a flowerpot above six snails.')+' '+$('#call1').textContent
   }else{
    closeUp(g,inspect,s,hour)
    alt=names[inspect]+' · '+distance(s.x[inspect])+' · '+L(actions[s.act[inspect]])
    set('#spot',alt)
   }
  }else if(mode==='replay'){
   let paused=!!$('#resume'),tick=now()
   if(!paused)playTime+=max(0,tick-mark)
   mark=tick
   if(playTime>=seconds)return page('podium',false)
   let cuts=[0,3,6,9.3,10.85,seconds],next=cuts.findIndex(t=>t>playTime)
   let t=calm.matches?cuts[next-1]:playTime
   film(g,t,v)
   let frame=instant(r,round(last*K(t/9.3)))
   caption=t>=10.85?L('all six at the garden bar.'):t>=9.3?result(frame):
    dayLabel(frame)+' · '+(frame.gap?L('va delante {name}',{name:names[frame.lead]}):L('level at the front.'))
   alt=caption
   if(!paused){
    if(calm.matches)timer=setTimeout(draw,max(16,ceil((cuts[next]-playTime)*1000)))
    else raf=requestAnimationFrame(draw)
   }
  }else{
   layer(g,720,700,()=>mode==='finish'?photo(r,s,zoom?1.88:1.24):celebration(r,s,hour))
   let second=all.slice().sort((a,b)=>s.x[b]-s.x[a])[1]
   alt=mode==='finish'?L('bajo la lupa, {first} apenas por delante de {second}.',{first:names[s.lead],second:names[second]}):L('a lettuce on the podium. all six at the bar.')
   alt+=' '+result(s)
   caption=L('meta · {time}',{time:dateTime(r.start+r.duration)})
  }
 }
 if(C.getAttribute('aria-label')!==alt)C.setAttribute('aria-label',alt)
 set('#clock',caption)
 if(mode!=='replay')timer=setTimeout(draw,mode==='make'?60000:ended()?5000:nextCheck(time))
}
// Wake for a centimeter boundary even if it falls between normal repaints.
function nextCheck(t){
 let dt=t-r.start,limit=min(r.speed?1250:15000,60000-t%60000,r.duration-dt)
 if(dt<0)return max(16,min(limit,-dt))
 let s=state(r,dt),finish=min(limit,ceil((s.j+1)*r.duration/last)-dt)
 let unit=x=>x<0?Math.trunc(x/100):Math.trunc(x/1000)
 let lo=0,hi=finish,values=s.x.map(unit)
 function changed(ms){
  let q=state(r,dt+ms)
  return s.lead!==q.lead||!!s.gap!==!!q.gap||q.x.some((x,i)=>unit(x)!==values[i])
 }
 if(changed(hi))while(hi-lo>1){
  let m=floor((lo+hi)/2)
  if(changed(m))hi=m;else lo=m
 }
 return max(16,hi)
}
async function snapshot(b){
 if(picture){
  let f=picture;picture=null;b.textContent=L('garden picture');set('#photoStatus','')
  return save(f,true)
 }
 if(ended())return draw()
 let time=Date.now(),a
 b.disabled=true
 try{
  a=still(v,r,state(r,time-r.start),time)
  let blob=await new Promise(resolve=>a.toBlob(resolve,'image/png'))
  if(!b.isConnected)return
  if(!blob)throw 0
  picture=new File([blob],L('garden.png'),{type:'image/png'})
  b.textContent=L('save picture')
  set('#photoStatus',L('foto lista · {time}',{time:faceTime(time)}))
 }catch{if(b.isConnected)set('#photoStatus',L('no picture this time. try the link.'))}
 finally{if(a)a.width=a.height=1;b.disabled=false}
}
$('#new').onclick=()=>{
 try{history.pushState(null,'',racePath+location.search)}
 catch{location.assign(racePath+location.search);return}
 load()
}
$('#send').onclick=()=>{
 if(!job&&v&&valid(v)){
  sync()
  G.send(link(v),{info:I,box:B})
 }
}
function load(){
 job?.abort();stop();here=location.href;set('#bad','');set('#notice','')
 v=r=null;serial=0;speed=0;choice=0;zoom=false;dirty=false
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let x=G.read()
  if(!valid(x))throw 0
  v=x;r=course(v);collect(true)
 }catch{
  v=r=null;set('#bad',L("part of this link is missing. here's one anyway."))
 }
 page(v?ended()?'finish':'live':'make',false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();job?.abort()
 if(mode==='replay'&&!$('#resume')){
  let controls=W.querySelector('.row')
  let resume=button(controls,'resume',b=>{
   b.remove();mark=now()
   chime(max(.001,playTime));draw()
   $('#title').focus({preventScroll:true});C.scrollIntoView({block:'nearest'})
  },'go')
  resume.id='resume';controls.prepend(resume)
 }
},gap=>{
 away=false;mark=now()
 if(here!==location.href)return navigate()
 if(v&&mode==='live'&&gap>=60){
  if(collect(true))clear()
  roster()
 }
 sync();draw()
})
calm.onchange=draw
async function save(f,photo=false){
 let origin=v
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if((photo?!v||key(origin)!==key(v)||mode!=='live':f!==file)||away)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing saved? open this page in your browser.')
}
// Some browsers have the picture encoder for MP4 but no AAC. Keep the music
// in WebM if possible. Start the audio clock on the recording tap.
const webType='video/webm;codecs=vp8,opus'
function webFilm(v,sound,signal,spec,progress){
 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,timer,parts=[],done=false,complete=false
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   if(ok&&parts.length)resolve(new Blob(parts,{type:'video/webm'}))
   else reject()
  }
  let fail=()=>stop(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   let audio=ctx.createMediaStreamDestination(),source=ctx.createBufferSource()
   source.buffer=sound;source.connect(audio)
   let can=el('canvas');can.width=spec.width;can.height=spec.height
   let g=can.getContext('2d')
   film(g,0,v);stream=can.captureStream(spec.fps)
   stream.addTrack(audio.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:webType,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>stop(complete);rec.onerror=fail
   timer=setTimeout(fail,(seconds+5)*1000)
   ctx.resume().then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.05
    source.start(zero)
    function step(){
     if(done)return
     if(ctx.state!=='running')return fail()
     try{
      let t=max(0,ctx.currentTime-zero)
      film(g,min(t,seconds),v);progress(K(t/seconds))
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
}

F.onclick=async()=>{
 if(job)return job.abort()
 if(away||!ended()||!over())return
 if(file)return save(file)
 let plan=prepared
 clear();stop();draw()
 let token=job=new AbortController(),signal=token.signal,spec={width:864,height:1080,fps:30,bitrate:4400000}
 let controls=[...document.querySelectorAll('button:enabled,input:enabled,textarea:enabled')].filter(b=>b!==F)
 function progress(x){if(!signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*x)})}
 function finish(){
  if(job!==token)return
  controls.forEach(b=>b.disabled=false);job=null
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  draw();refresh()
 }
 signal.addEventListener('abort',finish,{once:true})
 controls.forEach(b=>b.disabled=true);progress(0)
 try{
  if(!plan){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   try{audio=soundTrack(v)}catch{}
   let test=await movie.canFilm({...spec,sound:audio||false})
   if(!test.ok&&audio&&window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream){
    await document.fonts?.ready
    if(!signal.aborted)prepared={movie,audio,web:true}
    return
   }
   if(!test.ok&&audio){audio=null;test=await movie.canFilm({...spec,sound:false})}
   if(!test.ok)throw 0
   await document.fonts?.ready
   if(signal.aborted)return
   plan={movie,audio}
   if(test.how!=='fast'){prepared=plan;return}
  }
  if(plan.web){
   try{
    let blob=await webFilm(v,plan.audio,signal,spec,progress)
    if(!signal.aborted){
     file=new File([blob],L('snailrace.webm'),{type:'video/webm'})
    }
    return
   }catch{if(signal.aborted)return}
   if(!(await plan.movie.canFilm({...spec,sound:false})).ok)throw 0
   if(signal.aborted)return
   plan.audio=null
  }
  let out=await plan.movie.film({...spec,seconds,signal,sound:plan.audio,onProgress:progress,draw:(g,t)=>film(g,t,v)})
  if(!signal.aborted){
   file=new File([out.blob],L('snailrace.mp4'),{type:'video/mp4'})
   if(!plan.audio)I.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{finish()}
}
if(es){
 document.documentElement.lang='es'
 function translate(n){
  for(let a of n.childNodes)if(a.nodeType===3&&dict.has(a.data))a.data=L(a.data)
 }
 document.querySelectorAll('a,h1,button').forEach(translate)
 B.setAttribute('aria-label',L('copy link'))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
load()
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.SNAILRACE={seconds:12,draw:(ctx,t)=>film(ctx,min(12,max(0,t||0)),sample)}
})()
