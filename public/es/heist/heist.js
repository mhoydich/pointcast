/* You’re in. Somebody’s group chat is going to steal a cake. It’s their own cake, in their own fridge, with a note on it. Everybody picks a job and brings one thing, anything at all, and at 2:14 in the morning every single one of those things gets used, once, at the worst possible moment, and works. It’s the same night for everybody on the same link. No police, no guns, nobody caught, hurt or betraying anybody; a real crime gets one dry line and the biscuits: pointcast.xyz/heist/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#scene'),S=$('#sound'),F=$('#film'),I=$('#status'),B=$('#link'),W=$('#work'),M=$('#more'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=18,now=()=>performance.now()/1000,
 {min,max,abs,round,floor,ceil,sin,cos,PI,exp,sqrt}=Math,T=2*PI,K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),step=(a,b,t)=>E((t-a)/(b-a)),
 random=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
let lang=home
const words=`
title you're in.|ya estás dentro.
home pointcast|pointcast
on sound on|sonido
off sound off|sin audio
retry retry sound|reintentar
intro it’s our cake. it’s our fridge. somebody’s put a note on it. we’ll have to do this properly.|el pastel es nuestro. el refri también. pero si ya le pusieron letrero, habrá que hacer las cosas bien.
note NOT FOR YOU|NI LO TOQUES
start start a folder|abrir carpeta
demo see how it went|ver cómo fue
cover a worn brown folder, a coffee ring, a paper clip and a picture of the cake. a raccoon in a black jersey has already signed up.|una carpeta café con las puntas dobladas, la marca de una taza, un clip y una foto del pastel. ya se apuntó un mapache de suéter negro.
ask what’s in our fridge?|¿qué hay en el refri?
what what’s ours · up to thirty letters|lo nuestro · hasta treinta letras
whose whose is it? · up to twenty letters|¿de quién es? · hasta veinte letras
hint something of our own. even the remote has turned up in there.|algo nuestro. hasta el control de la tele ha aparecido ahí.
cake the last slice.|la última rebanada.
owner ours|de la casa
biscuits our good biscuits.|las galletas buenas.
next choose my job|elegir papel
cancel go back|volver
join put me in|me apunto
add add my badge|sumarme
job my job|mi papel
nickname my name for tonight · up to fourteen letters|mi nombre por esta noche · hasta catorce letras
thing i’m bringing · up to twenty-four letters|voy a llevar · hasta veinticuatro letras
idea a trombone.|un trombón.
take anything. we’ll find a use for it.|lo que sea. ya veremos para qué sirve.
prev previous job|anterior
forward next job|otro
privacy the folder lives in the link. anyone with it can read everything.|la carpeta va en el enlace. quien lo tenga puede leer todo.
badge a badge for {name}. {role}. a {animal} in a black jersey.|una credencial para {name}. {role}. {animal} de suéter negro.
unclaimed your badge. {role}. a {animal} in a black jersey. a space for your name.|tu credencial. {role}. {animal} de suéter negro. aquí va tu nombre.
target in the fridge|en el refri
belongs belongs to|de quién
blank tonight’s crew|turno de noche
file the folder|la carpeta
list who’s in the folder|quién va
invited your badge is in the folder. pick any job, even if it’s taken.|tu credencial ya está en la carpeta. elige cualquier papel. se vale repetir.
enough three can go. up to eight fit in the kitchen.|con tres ya se arma. en la cocina caben ocho.
full the kitchen’s full. the door still opens.|ya se llenó la cocina. todavía abre la puerta.
go go now|vamos
watch see that night|ver la noche
invite pass the latest link around. each new badge travels in a new link.|pasa el último enlace al grupo. cada credencial nueva viaja en un enlace nuevo.
merge join two copies|juntar copias
how if two people wrote on the same copy, keep this one open. paste the other link here. then send the new one to the group.|si dos personas usaron la misma copia, deja esta abierta. pega aquí el otro enlace y manda el nuevo al grupo.
other the other link|el otro enlace
combine put them together|juntar
joined both copies are in here now. pass this one on.|ya quedó todo en esta copia. pasa esta al grupo.
same we’ve got those badges already.|esas credenciales ya están aquí.
wrong that’s a different folder. both copies are just as they were.|es otra carpeta. las dos siguen tal cual.
many more than eight. keep both links. neither copy has changed.|son más de ocho. guarda los dos enlaces. las dos copias siguen igual.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
invalid fill in both lines. each one has to fit on the label.|llena los dos renglones sin pasarte del espacio de la etiqueta.
short that won’t fit in a link. a little shorter, please.|no cabe en un enlace. un poco más corto, por favor.
stop we’re strictly in the biscuit business.|solo trabajamos con galletas.
offer take the biscuits|las galletas
unsafe if you’re not safe,|si no te sientes a salvo,
awake help is here|hay apoyo
pause pause|pausa
resume keep going|seguir
step next page|siguiente
finish close the file|cerrar
return back to the folder|a la carpeta
big read the whole story|leer la historia
close close|salir
send send it|enviar
film as a video|en video
trailer the film shows every badge and the first three things. the link has the whole night.|en el video salen todas las credenciales y las tres primeras cosas. el enlace lleva la historia completa.
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba el enlace.
loading one moment. try again.|un momento. vuelve a intentar.
limit up to {n} letters here. you’ve written {count}.|aquí caben {n} letras. llevas {count}.
missing a whole folder link, please. this one looks incomplete.|parece que falta un pedazo. pega el enlace completo.
large the badges fit in the kitchen. the link is too long. keep both copies.|sí caben en la cocina. el enlace es demasiado largo. guarda las dos copias.
history the address didn’t change. use “send it” to keep this copy.|la dirección no cambió. usa «enviar» para guardar esta copia.
previous previous page|anterior
leaf page {i} of {n}|página {i} de {n}
walk a {animal} moves across the plan.|en el plano avanza {animal}.
above a {animal} tiptoes on the roof.|en la azotea camina de puntitas {animal}.
meet the crew heads for the fridge.|el equipo va hacia el refri.
onlyRoof little faces peer over the roof.|se asoman unas caritas por el borde de la azotea.
backDown the roof shift comes down.|baja el turno de la azotea.
subtitle in the kitchen|en la cocina
revise this crew has a night on file. a new badge starts a new night.|ya hay una noche en la carpeta. con otra credencial empieza otra noche.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 heist.mp4|plan.mp4
webm heist.webm|plan.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén el dedo encima
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
r0 the lookout|quien vigila
r1 the driver|quien maneja
r2 the one who does the voice|quien hace la voz
r3 the one on the inside|el contacto de adentro
r4 the one who came for the sandwiches|quien vino por los sándwiches
r5 the one on the roof for no reason|quien se subió a la azotea porque sí
r6 the one with the floor plan|quien trae el plano
r7 the one who knows which drawer|quien sabe en qué cajón
a0 raccoon|un mapache
a1 rabbit|un conejo
a2 fox|un zorro
a3 mouse|un ratón
a4 bear|un oso
a5 cat|un gato
a6 badger|un tejón
a7 duck|un pato
n0 Fig|Higo
n1 Pip|Pepa
n2 Tuesday|Martes
spoons eleven spoons.|once cucharas.
aunt my aunt.|mi tía.
clock 2:14 a.m.|2:14 a. m.
plan a house in white lines on blue. little animals in black jerseys. a circle marks whose turn it is.|una casa de líneas blancas sobre azul. animalitos de suéter negro. un círculo indica de quién es el turno.
start0 the note says “NOT FOR YOU.” nobody remembers which side they were on when they wrote it.|el letrero dice «NI LO TOQUES». nadie se acuerda de qué lado del refri estaba cuando lo escribió.
start1 it’s ours. the note is in our handwriting. this makes it an inside job.|la letra del letrero es nuestra. esto se planeó desde adentro.
start2 the plan is drawn to scale. the kitchen is a little smaller than that.|el plano está a escala. la cocina nos quedó un poquito más chica.
start3 the meeting was at two. it took fourteen minutes to agree on a whisper.|la cita era a las dos. llevamos catorce minutos poniéndonos de acuerdo en qué tan bajito hablar.
roof a fork taps the window. the roof shift is over.|un tenedor toca el vidrio. termina el turno de la azotea.
roofs the meeting on the roof votes to move to the kitchen. unanimous.|la junta de la azotea vota por seguir en la cocina. por unanimidad.
end0 eight forks on the kitchen floor.|ocho tenedores en el piso de la cocina.
end1 somebody in a dressing gown stands in the doorway.|en la puerta aparece alguien en bata.
end2 we hold out a fork.|le ofrecemos un tenedor.
light the fridge opens. the whole crew sits on the floor in a pool of yellow light.|se abre el refri. todo el equipo se sienta en el piso, en un charquito de luz amarilla.
gift a hand comes out of a very long sleeve and takes the fork.|de una manga larguísima sale una mano y recibe el tenedor.
moment {name} · {role}|{name} · {role}
call0 a light in the hall. the lookout switches off the flashlight. all clear.|luz en el pasillo. quien vigila apaga la linterna. todo despejado.
call1 the driver has backed the kitchen chair right up to the table.|la silla ya quedó estacionada de reversa junto a la mesa.
call2 from inside the pantry comes a very good impression of an empty pantry.|desde la alacena se oye una imitación perfecta de una alacena vacía.
call3 the contact on the inside lets us in. we were in already.|el contacto de adentro nos abre. ya estábamos adentro.
call4 the sandwiches are in the fridge too. a brief change of priorities.|los sándwiches también están en el refri. cambia el orden del día.
call5 there’s a very small cough from the roof. no part of the plan calls for a roof.|se oye una tosecita en la azotea. en el plano ni viene la azotea.
call6 the plan unfolds. a whole room falls out of the crease.|se abre el plano. del doblez sale un cuarto que nos faltaba.
call7 one drawer opens a crack. eight forks look up.|se entreabre un cajón. se asoman ocho tenedores.
twins0 both lookouts are keeping an eye on each other. nothing gets past them.|se vigilan mutuamente. no se les escapa nada.
twins1 the second driver adjusts the seat. we’re an inch closer.|cambio al volante. con ajustar la silla avanzamos dos centímetros.
twins2 the echo has arrived early. it has its own badge.|el eco llegó antes. trae credencial.
twins3 there’s someone even further inside.|hay un contacto todavía más adentro.
twins4 the sandwiches now have a committee.|ya se formó la comisión de los sándwiches.
twins5 the roof has asked for another chair.|en la azotea piden otra silla.
twins6 the maps agree. the house does not.|los planos coinciden. la casa no.
twins7 one knows which drawer. the other knows how to close it quietly.|alguien sabe qué cajón abrir. alguien más sabe cerrarlo sin hacer ruido.
brass the slide reaches the switch. lights out. not a note.|la vara alcanza el interruptor. se apaga la luz. ni una nota.
spoon four skates for each chair. three for the table. the furniture glides aside.|cuatro patines por silla. tres para la mesa. los muebles se hacen a un lado.
kin the hallway stops to hear how the story ends. we slip through in the middle.|el pasillo se queda a oír el final del chisme. pasamos a la mitad.
person0 a handshake for each banister. the stairs forget to creak.|un apretón de manos a cada barandal. la escalera se olvida de rechinar.
person1 the clock is asked the time. while it checks, we pass.|al reloj le preguntan la hora. pasamos mientras busca los lentes.
person2 someone asks the moon to move over a bit. to our surprise, it does.|le piden a la luna que se recorra tantito. nos hace lugar.
person3 the fridge wants a reference. there’s one right here.|el refri pide una referencia. se la damos en persona.
person4 the cuckoo comes out to say hello. its little door makes an excellent step.|sale el cucú a saludar. su puertita nos sirve de escalón.
person5 a conversation starts with the kettle. it’s been saving up quite a story.|la tetera llevaba años esperando platicar con alguien. ya no silba.
person6 the mirror asks for a second introduction. we slip past the second time.|el espejo pide otra presentación. a la segunda pasamos.
person7 the chair offers a seat and slides itself right out of the way.|la silla se ofrece y se quita solita de en medio.
loud0 the floorboard squeaks. a note in the same key makes it a duet. we cross on the repeat.|rechina una tabla. entra la segunda voz. cruzamos en la repetición.
loud1 the kettle is just about to whistle. it hears the competition and sits down.|la tetera va a silbar. oye a la competencia y mejor se sienta.
loud2 one sound check. every ear in the house turns the other way.|prueba de sonido. todas las orejas de la casa voltean para allá.
loud3 the echo goes on ahead. by the time we get there, the door is expecting us.|mandamos el eco por delante. la puerta ya nos esperaba.
loud4 the loose tile gets a downbeat. everybody steps on it together.|la loseta suelta ya tiene ritmo. la pisamos al mismo tiempo.
loud5 the cupboard rattles along. the right drawer gives itself away.|la alacena se pone a seguir el ritmo. ya sabemos cuál es el cajón.
loud6 one very low note. the spoon on the edge of the table vibrates back to safety.|un grave bien dado. la cuchara que se iba a caer regresa al centro de la mesa.
loud7 a little fanfare. the curtain thinks it’s time to go up.|un toque de entrada. la cortina se levanta a tiempo.
soft0 the latch is tucked in. it goes to sleep halfway through a click.|tapamos el pasador. se duerme a la mitad del clic.
soft1 a spoon lands as quietly as a sock.|se cae una cuchara. suena como si hubiera caído en domingo.
soft2 one corner goes under the door. the draft has to take the long way around.|una punta bajo la puerta. la corriente de aire tiene que dar toda la vuelta.
soft3 a landing strip for the butter dish. it arrives without its usual speech.|aterriza la mantequillera. por primera vez no anuncia su llegada.
soft4 the last stair gets a slipper. that was the one that talked.|le ponemos pantufla al último escalón. ese era el que hablaba.
soft5 the pots are about to get together. we put this between them.|las ollas están a punto de conocerse. esto queda justo en medio.
soft6 a little nest on the counter. the teaspoons settle in for the night.|un nido en la barra. las cucharitas se acomodan y dejan de sonar.
soft7 the kitchen chair gets a scarf. it stops clearing its throat.|le hacemos bufanda a la silla. deja de carraspear.
big0 the whole crew fits in the shadow. so does the shadow of the crew.|cabemos en la sombra. también cabe nuestra sombra.
big1 the hall is too narrow. we turn the plan sideways. now it fits.|no cabe por el pasillo. ponemos el plano de lado. ahora sí.
big2 the door is shutting. this takes up the whole doorway. problem solved.|se cierra la puerta. con esto en medio ya no.
big3 a bridge from the rug to the tiles. nobody has to step on the squeak.|un puente del tapete a la cocina. nadie pisa el rechinido.
big4 the moon is in our eyes. for a moment we have a private eclipse.|nos da la luna en los ojos. nos hacemos un eclipse a la medida.
big5 an excellent second floor. we can reach the top shelf now.|nos sale un segundo piso. ya alcanzamos la repisa de arriba.
big6 we need to see round a corner. all of us can stand on this at once.|hay que asomarse por encima de la barra. aquí cabemos de pie.
big7 the swinging door meets its match. it holds still for us.|la puerta de vaivén encuentra con qué entretenerse. pasamos.
small0 the handle wobbles. the gap underneath is exactly this size.|baila la manija. el huequito de abajo es justo de esta medida.
small1 a little weight on the corner of the plan. the kitchen stays unfolded.|sujetamos la esquina del plano. la cocina ya no se dobla.
small2 the loose tile needs a shim. we happen to have one.|a la loseta le falta una cuña. traemos justo la que le va.
small3 a mark on the floor where the squeak begins. we step over it.|marcamos dónde empieza el rechinido. damos un paso largo.
small4 the tiny step up to the handle was missing. there it is.|faltaba el escaloncito para llegar a la manija. aquí está.
small5 the note keeps curling up. this holds it flat long enough to read the back.|se enrolla el letrero. con esto se queda quieto. leemos el reverso.
small6 the fork drawer needs a new knob for about a second. done.|al cajón le hace falta una perilla por un segundo. listo.
small7 the fridge light needs a landmark. now it knows where to stop.|la luz del refri pide una señal para saber hasta dónde llegar. se la ponemos.
alive0 the houseplant gets a visitor. it lifts a leaf to let us by.|la planta recibe visita. levanta una hoja y nos da el paso.
alive1 the kitchen has a head count. we send in a different head. it works.|la cocina pide que se asome alguien. le encanta la cara que se asoma.
alive2 an extra shadow walks past the mirror. the mirror follows the wrong one.|pasa una sombra de más. el espejo se va detrás de la otra.
alive3 the cat flap opens from the polite side.|por primera vez alguien le pide permiso a la puertita del gato. se abre.
alive4 the rug rolls over to have its tummy scratched. there’s the missing fork.|el tapete se pone panza arriba para que le hagan cosquillas. aparece el tenedor.
alive5 the crumbs form a welcoming committee. the floor is clear.|las migas se forman para dar la bienvenida. queda libre el paso.
alive6 a bit of company for the fridge. it stops humming to listen.|por fin tiene compañía el refri. deja de zumbar para oír mejor.
alive7 a new face at the window. the curtains part to get a better look.|se asoman por la ventana. las cortinas se abren para ver quién es.
odd0 nobody asks. it’s that kind of night. the door stays propped open.|nadie pregunta. a estas horas, menos. con esto detenemos la puerta.
odd1 just what the short leg of the table needed.|era lo que le faltaba a la pata corta de la mesa.
odd2 a compass on the plan. instead of north, straight to the kitchen.|de brújula en el plano. en vez del norte, señala la cocina.
odd3 the fridge asks for a name. it’s on the list.|el refri pide un nombre. está en la lista.
odd4 the hall has a strict dress code. apparently this counts as a hat.|el pasillo exige sombrero. resulta que esto cuenta.
odd5 a test run across the tiles. now we know which way the floor slopes.|prueba de deslizamiento. ya sabemos para dónde va la bajadita.
odd6 the pantry wants a password. we read the label out loud. it opens.|la alacena pide contraseña. le leemos la etiqueta. abre.
odd7 an official paperweight. the plan stops trying to get back in the folder.|pisapapeles oficial. el plano deja de querer volver a la carpeta.
quote0 we show the floorboard the entry on the list. it’s still reading as we pass.|le enseñamos la lista a la tabla que rechina. sigue leyendo cuando pasamos.
quote1 we add a footnote to the note. the fridge accepts it.|le ponemos una nota al pie al letrero. el refri la acepta.
quote2 we try it as the password. the pantry opens very quietly.|probamos con esto de contraseña. la alacena se abre sin hacer ruido.
quote3 the plan needs a title. with this at the top, we know which way up it goes.|al plano le faltaba título. ya sabemos qué lado va para arriba.
quote4 we put it on a little flag. the crew can see where to turn.|lo ponemos en una banderita. ya se ve dónde dar vuelta.
quote5 a sign for the loose tile. everybody takes the scenic route.|un letrero para la loseta floja. damos la vuelta por el comedor.
quote6 the clock tries to say it backwards. we get an extra minute.|el reloj intenta leerlo al revés. ganamos un minuto.
quote7 the mirror takes a copy. now we can read it round the corner.|el espejo saca copia. podemos leer desde la esquina.
one0 it fits perfectly between the door and the frame. the door waits.|cabe justo entre la puerta y el marco. la puerta espera.
many0 they fit perfectly between the door and the frame. the door waits.|caben justo entre la puerta y el marco. la puerta espera.
one1 it goes under the rug. the loose tile stays put.|va bajo el tapete. la loseta ya no se mueve.
many1 they go under the rug. the loose tile stays put.|van bajo el tapete. la loseta ya no se mueve.
one2 it goes on the scale. the needle points to the right drawer.|va en la báscula de la cocina. la aguja señala el cajón correcto.
many2 they go on the scale. the needle points to the right drawer.|van en la báscula de la cocina. la aguja señala el cajón correcto.
one3 it makes a fine bookmark. the plan opens straight to the fridge.|sirve de separador. el plano se abre en el refri.
many3 they make fine bookmarks. the plan opens straight to the fridge.|sirven de separadores. el plano se abre en el refri.
left1 it rolls under the fridge and comes back with the missing fork.|la echamos a rodar. vuelve de debajo del refri con el tenedor que faltaba.
left2 it rolls under the fridge and comes back with the missing fork.|lo echamos a rodar. vuelve de debajo del refri con el tenedor que faltaba.
left3 they roll under the fridge and come back with the missing fork.|las echamos a rodar. vuelven de debajo del refri con el tenedor que faltaba.
left4 they roll under the fridge and come back with the missing fork.|los echamos a rodar. vuelven de debajo del refri con el tenedor que faltaba.
new new folder|otra carpeta
replay same night again|repetir
second another night|otra noche
landing same people. same fridge. you can watch it or add your badge and go again.|misma gente. mismo refri. puedes ver lo que pasó o sumarte y volver a salir.
hush the bass tiptoes. one floorboard answers.|el contrabajo va de puntitas. le contesta una tabla.
chairs the light reaches the floor. eight little clinks.|la luz llega al piso. suenan ocho tenedores.
read read it all|leer todo
taken same job? we have another badge.|¿el mismo papel? sobra una credencial.
folderAlt a coffee ring on the folder. a row of little animal portraits clipped to the file.|una mancha de café en la carpeta. una hilera de fotos de animalitos sujetas con un clip.
obj {label} · {words}|{label} · {words}
flash we did it.|salió.
cutbrass the slide holds the fridge open.|la vara detiene la puerta del refri.
cutspoon eight for the chairs. three for the table.|ocho para las sillas. tres para la mesa.
silence we put a little on each stair. there’s some left for the latch.|un poco en cada escalón. sobra para el pasador.
tin we lift the lid an inch. the crumbs march in.|levantamos un poquito la tapa. las migas entran en fila.
wish we put that to a vote. every hand goes up. so does the latch.|lo ponemos a votación. se levantan todas las manos. y el pasador.
roll a gentle push. out comes the missing fork from under the fridge.|un empujoncito. de debajo del refri sale el tenedor que faltaba.
bread a crumb on the plan marks our spot. you are here.|una miguita en el plano marca el lugar. usted está aquí.
echoAunt the family photo comes out. the portraits on the wall lean in. we pass.|sale la foto familiar. los retratos se acercan a mirar. pasamos.
cutkin the hallway stops for the gossip.|el pasillo se queda a oír el chisme.
cutperson a personal introduction. the stairs forget to creak.|saludan a los escalones. ya no rechinan.
choc a trail of little gold wrappers. we follow the glint.|un caminito de envolturas doradas. seguimos el brillo.
umbrella we hook the handle around the curtain cord. the coast is clear.|enganchamos el cordón de la cortina con el mango. vía libre.
pick the latch needs a nudge. exactly one toothpick wide.|al pasador le falta un empujoncito del ancho de un palillo.
string one end at the fridge, one at the landing. a tug means come on down.|una punta en el refri y otra en la escalera. un tirón y bajamos.
feather the tip quivers. we’ve found the draft under the door.|tiembla la punta. por debajo de esa puerta entra aire.
ladder we borrow the bottom rung. it’s all we were short by.|pedimos prestado el primer peldaño. era justo lo que nos faltaba.
cutloud the floorboard joins in. we cross on the chorus.|la duela canta. pasamos en el coro.
cutsoft the latch sleeps right through the click.|el pasador se duerme a medio clic.
coffee the smell wakes the hinge. it remembers to turn.|el olor despierta a la bisagra. se acuerda de girar.
rice a grain at every turn. we can find our way back.|un granito en cada esquina. ya sabemos volver.
glass a glass against the cupboard. we hear the forks getting ready.|un vaso contra la alacena. se oye a los tenedores preparándose.
shadows we send the shadows ahead to try the light.|mandamos las sombras a probar la luz.
tinyEar one small ear against the floor. no footsteps. all clear.|una orejita contra el piso. no se oyen pasos. vía libre.
star a streak of light marks the way. we make the same wish.|una raya de luz marca el camino. pedimos el mismo deseo.
cutbig the whole crew fits in the shadow.|cabemos en la sombra.
cutsmall just the size of the gap under the handle.|justo lo que le faltaba a la manija.
cutalive the curtains part for a better look.|las cortinas se abren para ver mejor.
cutodd the fridge accepts this as identification.|el refri lo acepta como identificación.
thing the drawer knows exactly what we mean. it opens.|el cajón sabe perfectamente de qué hablamos. se abre.
pony the umbrella bridges the sink. four tiny hooves go first.|un puente de paraguas sobre el fregadero. pasan primero cuatro casquitos.
tire we roll it down the hall. the flat bit stops it at the kitchen.|rueda por el pasillo. la parte plana hace de freno en la cocina.
tuber under the rocking chair. for once, it keeps perfectly still.|bajo la mecedora. por una vez se queda quieta.
socks a sock over each doorknob. even the brass whispers.|un calcetín en cada perilla. hasta el metal habla bajito.
keys one jingle. the doors line up to be tried.|un tintineo. las puertas hacen fila para ver a cuál le toca.
cutquote we try it as the password. it works.|sirve de contraseña.
cutroll back from under the fridge with a fork.|de regreso con un tenedor.
cutagain the mirror nods us through.|el espejo nos da el pase.
cutthird the last step makes an exception.|el último escalón hace una excepción.
emptyHands both hands free. one for the door, one for the door that opens the other way.|las dos manos libres. una para la puerta y otra para la que abre al revés.
mood the fridge hums along. we cross on the long note.|el refri nos sigue el ritmo. cruzamos en la nota larga.
horn one soft toot. the kettle whistles back. that’s our cue.|un tut bajito. la tetera responde con un silbido. es la señal.
water a drop on the floor finds the loose tile. we step around it.|una gota delata la loseta floja. le damos la vuelta.
snip we cut a shortcut across the plan. it saves six steps.|recortamos camino en el plano. nos ahorramos seis pasos.
ourselves we stand shoulder to shoulder. one long shadow goes by. the lamp counts one.|hombro con hombro. pasa una sola sombra. la lámpara cuenta hasta uno.
extra0 the job now has a night shift. this is it.|el puesto ya tiene turno de noche. es este.
extra1 the night shift signs in. the pencil squeaks. we switch to a crayon.|el turno de noche firma. rechina el lápiz. seguimos con crayón.
extra2 the minutes of the meeting fit on the back of a pea.|el acta de la junta cabe en un chícharo.
extra3 a branch office opens under the table. the hours are very short.|se abre una sucursal debajo de la mesa. el horario es de un minuto.
extra4 we run a phone line under the table. two cups and a piece of string.|tendemos una línea bajo la mesa. dos vasos y un hilo.
extra5 all those in favor whisper aye. the table whispers aye.|se toma la votación en voz baja. la mesa vota a favor.
other0 a single blink. the signal for “i’ve got something in my eye.”|un guiño. es la señal de que se me metió algo en el ojo.
other1 straight on past the sink. park by the magnets.|todo derecho hasta el fregadero. se puede estacionar junto a los imanes.
other2 a voice from the sink says “nothing to see here.” a very good sink.|«por aquí no pasó nadie», dice el fregadero. igualito.
other3 a hand waves us in from the pantry. there are crumbs on it.|se abre la alacena. sale una mano y nos hace la seña de pasar. la mano trae migas.
other4 a sandwich has been cut diagonally. we now have two maps of the stairs.|cortaron un sándwich en diagonal. ya tenemos dos planos de la escalera.
other5 a shoe, overhead. the plan has a small footprint where the attic should be.|en la azotea dan un paso. en el plano nos cae un poquito de yeso.
other6 one corner of the plan won’t lie flat. that’s where the stairs are.|hay un doblez que no se deja. por ahí subimos.
other7 a finger on the very last drawer. every other drawer holds its breath.|ponen un dedo en el último cajón. los demás se hacen los dormidos.
altbrass the slide draws the curtain. the moon gets a night off.|con la vara cerramos la cortina. la luna tiene la noche libre.
altspoon ten little mirrors to see around the corner. one to check our hair.|diez espejitos para ver qué hay a la vuelta. el otro es para ver cómo nos quedó el peinado.
altkin “look how tall you’ve gotten.” the kitchen stands up straight. we slip in.|«¡pero qué grande está esta cocina!» la cocina se estira. pasamos.
cutaltspoon ten mirrors for the corner. one for our hair.|diez espejos para la vuelta. uno para el peinado.
cutaltkin the kitchen stands up straight. we slip in.|la cocina se estira. pasamos por debajo.
cutaltbrass the door reconsiders.|el refri se queda otro ratito.
pair yes, that’s what both labels say.|sí, eso dicen las dos etiquetas.
trio so that’s what we decided at the meeting.|conque en eso quedamos en la junta.
cross0 the floorboard clears its throat. we wait. that was the whole speech.|una tabla pide la palabra. esperamos. ya era todo.
cross1 we whisper the roll call in alphabetical order. the fridge answers under f.|pasamos lista en voz baja. el refri contesta cuando llegamos a la erre.
cross2 according to the microwave, we’ve made it here two hours early.|según el microondas, llegamos con dos horas de anticipación.
`
const dict=new Map(words.slice(1,-1).split('\n').map(s=>{let i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 plain=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim(),
 int=(n,m)=>Number.isInteger(n)&&n>=0&&n<m,uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join(''),
 id=s=>typeof s==='string'&&/^[0-9a-f]{16}$/.test(s),
 word=(s,n)=>typeof s==='string'&&s.length<=24*n&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
// Version, language, folder, object, owner, badges, night. The badge id survives a fork.
function valid(x){
 if(!Array.isArray(x)||x.length!==7)return false
 let [v,l,u,t,o,a,n]=x
 return v===1&&int(l,2)&&id(u)&&word(t,30)&&word(o,20)&&Array.isArray(a)&&a.length>=1&&a.length<=8&&
  a.every((b,i)=>Array.isArray(b)&&b.length===5&&id(b[0])&&int(b[1],8)&&word(b[2],14)&&word(b[3],24)&&int(b[4],i+1)&&(!i||b[4]>0&&b[4]>=a[i-1][4]))&&
  new Set(a.map(b=>b[0])).size===a.length&&int(n,2147483648)&&(!n||a.length>=3)&&G.write(x).length<=(n?3950:3936)
}
function sample(l){
 let t=k=>tr(l,k)
 return [1,l,'0000000000000000',t('cake'),t('owner'),['idea','spoons','aunt'].map((k,i)=>['000000000000000'+(i+1),[0,5,1][i],t('n'+i),t(k),i]),79]
}
const demo=sample(home)
function risk(t){
 t=t.replace(/\b(?:emergency (?:socks?|forks?|cake|cookies?|biscuits?|chocolate|snacks?|kit|spoon|blanket|sandwich)|(?:calcetines|galletas|pastel|tenedor|chocolate|cobija) de emergencia|help me (?:carry|bring|eat|bake|find) (?:it|this|the cake)|ayudame a (?:cargar|traer|hacer) (?:esto|el pastel))\b/g,' ')
 if(/\b(?:i am (?:scared|afraid|being followed|being threatened|in danger)|i (?:do not|dont) (?:feel safe|want to (?:be here|be alive|live|wake up))|i (?:cannot|cant) (?:get out|stay safe|keep myself safe)|i need help|no one lets me leave|(?:he|she|they|dad|mom) (?:hit|hits|hurt|hurts|beat|beats|threatened) (?:me|us)|(?:he|she|they) (?:is |are )?(?:abusive|violent)|no (?:me|nos) dejan salir|(?:me|nos) (?:estan? (?:pegando|golpeando|amenazando|haciendo dano)|encierran?|pega|golpea|encerraron)|no quiero (?:estar aqui|seguir viviendo)|no (?:estoy|estamos) a salvo|necesito ayuda|quiero desaparecer|quiero hacerme dano|ya no quiero seguir|abuso en casa|violencia (?:en casa|domestica|familiar))\b/.test(t))return true
 return /\b(?:not safe|never wake up|dont want to wake up|afraid for my life|im scared|im afraid|need help now|need a safe place|cant go on living|not feeling safe|being hurt|in trouble at home|im being followed|wants to hurt me|im being threatened|wont let me leave|in immediate danger|i feel unsafe|i am being abused|i need to get out|afraid at home|unsafe|isnt safe|dont feel safe|in danger|scared (?:to|at|of)|afraid (?:to|of)|help me|being abused|domestic violence|trapped|cant go home|(?:hit[s]?|hurts?|hurt(?:ing)?|beats?|threaten\w*|abuse\w*|kill\w*|harm\w*|attacked|following|stalking) (?:me|us|you|myself)|end my life|self harm|suicid\w*|want to die|dont want to live|cant go on|emergency|emergencia|en peligro|no (?:estoy|es|estamos|me siento) (?:a salvo|segur[oa]s?(?! de | si ))|tengo miedo|auxilio|ayudame|me siento insegur[oa]|(?:me|nos|te) (?:pegan?|pego|pegaron|amenaz\w*|golpe\w*|maltrat\w*|lastim\w*|acosa\w*|hacen? dano|van? a (?:matar|pegar|hacer dano))|quitarme la vida|quiero morir\w*|me quiero matar|quiero matarme|no despertar|no quiero despertar|me sigue|me esta siguiendo|me estan siguiendo|me hizo dano|me quiere pegar|me quiere matar|me quiere hacer dano|me da golpes|me va a golpear|me esta pegando|me esta golpeando|me tienen encerrad[oa]|no puedo salir|mi vida corre peligro|me abusaron|me duele volver a casa|me da miedo|no quiero vivir|hacerme dano|no puedo mas)\b/.test(t)
}
function flag(s,field){
 let t=plain(s)
 if(/^[\p{L}\p{M}\p{P}\s]+$/u.test(s)&&uses(s)[0]==='wish')return ''
 t=t.replace(/\b(?:shooting stars?|cookie cutters?|biscuit cutters?|sleep masks?|mascara de dormir|tarjeta de (?:cumpleanos|felicitacion)|(?:la |una )?casa de (?:munecas|jengibre)|casa de juguete|doll ?houses?|gingerbread houses?|cafe (?:solo|molido|de olla)|un termo de cafe|tazas? de cafe|cafe con leche|banco de madera|monedas? de chocolate|cuchara de plata|bolas? de lana|(?:calcetines|bufanda|sueter) de lana|juego de mesa|a flat tire|a flat tyre|shopping (?:bag|list)|chocolate coins?|coins? made of chocolate|store bought|pasta (?:salad|de dientes)|some pasta|a gold star|estrella de oro|drive me crazy|usb drive|hard drive|pen drive|home made|rice paper)\b/g,' ').trim()
 if(field>=3&&field%2===1&&/^(?:cafe|pasta|spaghetti|coffee|un cafe|mi cafe|el cafe|cafe frio|cafe caliente)$/.test(t))t=''
 if(field>=2&&field%2===0&&/^(?:rob|bill|bills|cash|penny|gold|paco|lana|banks|rose)$/.test(t))return ''
 if(risk(t))return 'unsafe'
 if(/\b(?:knives|pistola|pistols?|pistola de fuego|dagas?|daggers?|bombas?|pistola electrica|fuego real|municiones|submachine guns?|hand guns?|fire arms?|brass knuckles|pu[nñ]os americanos|arco y flecha|arrows?|knuckle dusters?|pistola de aire|espadas?|taser|stabbing|stab|stabbed|golpear a|hurt someone|shoot someone|break and enter|breaking into|to burgle|pickpocket\w*|secuestro|robare|roben|robe|robaron|ladron\w*|hurto|chantaje|contrabando|atraco|(?:la |una )?ferreteria|tiend[ao]n|fruteria|carniceria|pastelerias?|zapateria|drogueria|gasolinera|quiosco|mercadillo|barberia|tortilleria|tianguis|off licence|gas station|grocer|bakeries|boutiques|corner shop|book shop|jewellery store|mall|wads? of cash|dimes?|quarters?|pennies|banknotes?|gift cards?|cheques?|centavos?|soles|caja registradora|plata en efectivo|varos?|pesetas?|un domicilio|la vivienda|vecindario|casita de|mansiones|bungalows?|townhouses?|cottages?|duplex|condos?|lofts?|dormitorio de|door number|direccion de)\b/.test(t)||/💳|🪙|🏬|🏘|🏚|🏧|💷|🧨|🏹/u.test(s))return 'stop'
 let joined=t.replace(/ /g,'')
 if(/\b(?:[a-z] ){2,}[a-z]\b/.test(t)&&/(?:pistol|gun|knife|weapon|dinero|money|banco|cuchillo|rifle|escopeta|shop|arma|cash|tienda)/.test(joined))return 'stop'
 if(/\b(?:[a-z]+s place|their place|his place|her place|their address|[a-z]+s apartment|los vecinos|la casa de|mi domicilio|entrar a robar|ajeno|ajena|stolen|robada|robado|passports?|pasaportes?)\b/.test(t))return 'stop'
 if(/\p{Sc}|🔫|🔪|💣|💵|💴|💶|💷|💰|💸|🏦|🏪|🗡|🏠|🏡|🪓|⚔/u.test(s)||
 /\b(?:guns?|gunpowder|gunman|handguns?|weapons?|pistols?|pocketkni(?:fe|ves)|ram raid|fentanilo|airguns?|airsoft|switchblades?|revolvers?|ballestas?|porras?|sables?|dinamita|cannons?|sawed off|arson|bribery|soborno|sobornar|trespass\w*|extortion|blackmail|molotov|cutter|gas pimienta|balaclavas?|blackmail|extorsion\w*|vandalism\w*|smuggl\w*|contrabando|municiones|escopetas?|espingarda|saque\w*|hurtar\w*|forzar la puerta|romper la ventana|allanamiento|rifles?|shotguns?|revolvers?|firearms?|bombs?|grenades?|ammo|bullets?|knives|knife|dagger|swords?|tasers?|explosiv\w*|machetes?|axes?|crossbow|glock|ak ?47|ar ?15|sniper|dynamite|poison|blade|armas?|pistolas?|rifles?|balas?|fusil\w*|escopeta\w*|cuete|granada\w*|bomba\w*|cuchill\w*|navaj\w*|espada\w*|hachas?|venen\w*|metralleta\w*|dinamita|puñal|punal\w*|municion\w*|policia\w*|police|cops?|masks?|mascaras?|antifaz|handcuffs|esposar|kill\w*|shoot\w*|murder\w*|kidnap\w*|arson|burglar\w*|rob(?:bery|beries|bing|bers?|ar\w*|o|os|amos|ando\w*)?|mugging|shoplift\w*|break in|breaking in|break into|steal\w*|hack\w*|fraud\w*|theft|crime\w*|illegal|ilegal\w*|assault|drug\w*|cocain\w*|fentanyl|heroin|drog\w*|matar(?! el tiempo\b)\w*|dispar(?!ate)\w*|asalt\w*|atrac\w*|secuestr\w*|allanamiento|hurtos?|estafa\w*|ladron\w*|delito\w*|asesin\w*|crimen\w*|lockpick\w*|crowbar|ganzua\w*|pasamontanas)\b/.test(t)||
 /\b(?:insulin|insulina|medicines?|medications?|meds|pills|inhalers?|medicinas?|medicamentos?|pastillas|inhalador(?:es)?|ashes|urn|cenizas|urna|cash|money|bank\w*|gold|jewell?ery|diamonds?|wallets?|purse|bucks?|dollars?|coins?|bills?|billetes?|notes of|savings?|paycheck|currency|funds|crypto\w*|bitcoin\w*|pounds?|euros?|pesos?|credit\w*|debit\w*|atm|vault|shops?|stores?|boutique|kiosk|cafeteria|bodega|delis?|florist|costco|tesco|walgreens|liverpool|soriana|chedraui|mercadito|taqueria|kiosco|supermercados?|markets?|mall|minimart|liquor store|kiosko|minisuper|papeleria|libreria|bookstore|convenience store|supermarket|grocery|pharmacy|bakery|jeweler|restaurant\w*|cafe|diner|walmart|target|oxxo|costco|amazon|starbucks|dinero|efectivo|lana|plata|guita|pasta|billetes?|monedas?|dolares?|ahorros?|nomina|bancos?|oro|joyas?|diamante\w*|billetera\w*|cartera\w*|tarjeta\w*|cajero\w*|caja fuerte|tiendas?|negocio\w*|super|supermercado\w*|tiendita\w*|comercio\w*|almacen\w*|mercado\w*|farmacia\w*|panaderia\w*|pasteleria\w*|joyeria\w*|abarrotes|local comercial|usd|mxn|eur|gbp|\d+(?:usd|mxn|eur|gbp|k))\b/.test(t.replace(/\b(?:chocolate coins?|coins? made of chocolate|monedas? de chocolate|the bakery show|banco de madera|cucharas? de plata|anillo de plastico|cubiertos de plata|some pasta|pasta salad|plato de pasta|cold pasta|shopping bag|shopping list|coffee mug|taza de cafe|cafe con leche|bola de lana|calcetines de lana|sueter de lana|bufanda de lana|de lana|una taza de cafe|mi cafe|un cafe|pasta de dientes|toothpaste|un plato de pasta|my shopping|estambre de lana|store bought|golden)\b/g,''))||
 /\b(?:shotgun|handgun|machinegun|creditcard|bankaccount|cashregister|dineroen|tarjetade|pistola|cuchillo|revolver|bitcoin|rifle|escopeta|glock|armafuego|armadefuego)/.test(joined))return 'stop'
 if(/\b(?:houses?|homes?|flats?|apartments?|condo|residence|mansion|garage|address|neighbou?r\w*|vecin[oa]\w*|domicilio|barrio de|direccion|vivienda|departamento|depa|piso|apartamento|chal[ée]t|residencia|mans[ií]on|calle|avenida|street|avenue|boulevard|road|drive|lane|casas?)\b/.test(t.replace(/\b(?:a flat tire|gingerbread house|doll house|la casa de munecas|una casa de jengibre|hech[oa] en casa|tarta de la casa)\b/g,""))&&
 !/^(?:de la casa|la casa|nuestra casa|our house|our home|home|ours|en casa|mi casa|my house)$/.test(field===1?t:''))return 'stop'
 if(/\b\d{1,5} .+ (?:st|ave|rd|blvd|dr|ln|ct|way|ter|trl|pl|cir)\b/.test(t)||/\b(?:at|into|from) (?:my|your|our|their|his|her) (?:neighbors?|neighbours?)\b/.test(t))return 'stop'
 return ''
}
function check(x){
 let fields=[x[3],x[4],...x[5].flatMap(b=>[b[2],b[3]])]
 let a=fields.map((v,i)=>flag(v,i))
 if(a.includes('unsafe'))return 'unsafe'
 return a.includes('stop')?'stop':''
}
// Pasted copies are decoded locally, without touching the address bar.
function pasted(text){
 if(text.length>4300)throw Error()
 let u=new URL(text.trim())
 if(u.origin!==location.origin||!/^\/(?:es\/)?heist\/you(?:\/index\.html|\/)?$/.test(u.pathname))throw Error()
 let m=decodeURIComponent(u.hash.slice(1)).match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m)throw Error()
 let bytes=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 let p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
 if(!valid(p)||G.write(p)!=='v2_'+m[1]+'_end')throw Error()
 return p
}
function union(a,b){
 if(a.slice(0,5).some((x,i)=>x!==b[i])||a[5][0][0]!==b[5][0][0])return 'wrong'
 let all=new Map()
 for(let q of [...a[5],...b[5]]){
  if(all.has(q[0])&&JSON.stringify(all.get(q[0]))!==JSON.stringify(q))return 'wrong'
  all.set(q[0],q)
 }
 if(all.size>8)return 'many'
 let team=Array.from(all.values()).sort(byTurn)
 let night=max(a[5].length===all.size?a[6]:0,b[5].length===all.size?b[6]:0)
 let x=[...a.slice(0,5),team,night]
 if(JSON.stringify(x)===JSON.stringify(a))return 'same'
 return valid(x)?x:'large'
}
function byTurn(a,b){return a[4]-b[4]||(a[0]<b[0]?-1:a[0]>b[0]?1:0)}
function remember(){
 let url=location.origin+'/es/heist/you/#'+G.write(data)
 if(url===location.href)return
 try{history.pushState(null,'',url);here=location.href}
 catch{set('#bad',L('history'))}
}

// Keep the inventory verbatim, like a little caption under a photograph.
// Agreement lives in the next sentence. Never guess the gender of a person.
const categories=[
 ['person',/\b(?:aunts?|uncles?|mums?|moms?|dads?|grand(?:ma|pa|dad|mother|father)s?|sisters?|brothers?|cousins?|friends?|people|person|humans?|parents?|teachers?|babies|baby|tia\w*|tios?|mama|abu[eé]\w*|papa|herman\w*|prim[oa]s?|amig\w*|persona\w*|gente|maestr[oa]s?|bebes?)\b/],
 ['alive',/\b(?:cats?|dachshunds?|parrots?|horses?|ponies|tortoises?|monkeys?|bunnies|bunny|butterfl(?:y|ies)|bees?|penguins?|caballos?|monos?|mariposas?|conejitos?|pinguinos?|abejas?|kittens?|dogs?|pups?|pupp(?:y|ies)|ducks?|geese|goose|snails?|rabbits?|hamsters?|mice|mouse|birds?|owls?|fish|turtles?|frogs?|lizards?|slugs?|gallinas?|patos?|perr\w*|gatos?|gatit\w*|caracol\w*|raton\w*|conej\w*|ranas?|tortugas?|pajar\w*|peces|pez|loros?|mascotas?)\b/],
 ['loud',/\b(?:trombon(?:es?)?|trumpets?|kazoos?|drums?|bells?|whistles?|horns?|tubas?|guitars?|radios?|sax\w*|banjo\w*|loud|noisy|pianos?|violins?|bagpipes?|kettles?|trompet\w*|tambor\w*|campan\w*|silbat\w*|cornet\w*|guitarr\w*|ruidos\w*|maracas?|mariachi\w*|bocinas?|flautas?|cascabel\w*)\b/],
 ['soft',/\b(?:soft|fluffy|wool\w*|towels?|pillows?|blankets?|socks?|sweaters?|scar(?:f|ves)|cushions?|plush\w*|teddy|cotton|feathers?|mittens?|suave\w*|peluches?|almohadas?|calcet\w*|medias|cobij\w*|mantas?|frazadas?|toallas?|cojin\w*|algodon|bufand\w*|sueter\w*|acolchad\w*)\b/],
 ['big',/\b(?:big|huge|giant|large|enormous|elephants?|ladders?|sofas?|couches?|fridges?|refrigerators?|tents?|cars?|buses|bus|trucks?|boats?|tables?|bikes?|bicycles?|wardrobes?|grand\w*|gigante\w*|enorme\w*|elefantes?|escaleras?|mesas?|sillon\w*|armarios?|coches?|carros?|camion\w*|refri\w*|barcos?|biciclet\w*)\b/],
 ['small',/\b(?:tiny|small|mini\w*|patatas?|little|spoons?|teaspoons?|forks?|buttons?|pebbles?|pins?|paper ?clips?|keys?|marbles?|stones?|pencils?|pens?|coins?|nuts?|beads?|thimbles?|crumbs?|pequen\w*|chiquit\w*|cuchar\w*|tenedor\w*|boton\w*|piedr\w*|clips?|llaves?|canicas?|dedal\w*|lapiz|lapices|migas?)\b/]
]
function uses(s){
 let a=plain(s),bare=a.replace(/^(?:my|our|a|an|the|some|mis?|nuestros?|nuestras?|un|una|unas|unos|el|la|las|los) /,'')
 if(/^(?:nothing|nothing at all|absolutely nothing|nada|nada de nada)$/.test(a))return ['emptyHands']
 if(/^(?:(?:good|bad|just|buenas?|malas?|puras?) )?(?:vibes?|vibras?|ondas?)$/.test(a))return ['mood']
 if(/^(?:us|just us|we|nosotr[oa]s|nosotres)$/.test(a))return ['ourselves']
 if(/^(?:i|id|im going to|i would|i could|i will|ill|would|could) kill for (?:this |that |some |the )?cake$|^(?:yo )?mataria por (?:ese |esa |este |esta |el |la )?(?:pastel|tarta|torta)$/.test(a))return ['wish']
 if(/^(?:the thing|la cosa|eso) (?:you know|ya sabes|tu ya sabes)\b/.test(a))return ['thing']
 if(/\b(?:horse|pony|caballito|caballo|poni)\b/.test(a)&&/\b(?:umbrella|paraguas)\b/.test(a))return ['pony']
 if(/^(?:11|eleven|once) (?:spoons|cucharas)$/.test(a))return ['spoon','altspoon']
 if(/^(?:🎺|📯)\ufe0f?$/u.test(s))return ['horn','loud7']
 if(/^(?:Biscuit|Galleta)[.!]?$/.test(s))return ['odd3']
 if(/^(?:aunt|tia|aunts|tias)$/.test(bare))return ['kin','altkin','echoAunt']
 if(/^(?:trombone?s?|trombones?)$/.test(bare))return ['brass','altbrass']
 if(/^(?:flat tire|flat tyre|llanta ponchada|rueda pinchada)$/.test(bare))return ['tire']
 if(/^(?:tiny|small|little) elephant$|^elefante (?:diminuto|pequeno|chiquito)$/.test(bare))return ['tinyEar']
 if(/^(?:pair of |par de |two |dos )?(?:socks|calcetines|medias)$/.test(bare))return ['socks','soft4']
 if(/\b(?:aunt|tia|aunts)\b/.test(a)&&/\b(?:keys?|llaves?)\b/.test(a))return ['keys']
 if(/^(?:tin of biscuits|cookie tin|lata de galletas)$/.test(bare))return ['tin']
 if(/^(?:(?:two|dos|tres|three) )?(?:potato(?:es)?|patatas?|papas?)$/.test(bare)&&!(/papá/i.test(s)||/^(?:mi|mis) papas?$/.test(a)))return ['tuber','small2']
 if(/^(?:(?:cup of |taza de )?(?:coffee|cafe)(?: con leche)?)$/.test(bare))return ['coffee']
 if(/^(?:glass of water|vaso de agua)$/.test(bare))return ['glass','water']
 if(/^(?:un poco de |poco de )?(?:agua|water|rain|lluvia)$/.test(bare))return ['water']
 if(/^(?:un poco de |poco de )?(?:rice|arroz)$/.test(bare))return ['rice']
 if(/^(?:shooting star|estrella fugaz)$/.test(bare)||s==='🌠')return ['star']
 if(/^(?:chocolate coins?|monedas? de chocolate)$/.test(bare))return ['choc']
 if(/^(?:pair of |par de )?(?:scissors|tijeras)$/.test(bare)||s.startsWith('✂'))return ['snip']
 if(/^(?:piece of string|string|hilo|cordel|trozo de hilo)$/.test(bare))return ['string']
 if(/^(?:spare |extra )?(?:keys?|llaves?)(?: de repuesto)?$/.test(bare))return ['keys']
 if(/^(?:shadows?|sombras?)$/.test(bare))return ['shadows']
 if(/^(?:umbrella|paraguas)$/.test(bare))return ['umbrella']
 if(/^(?:toothpick|palillo)$/.test(bare))return ['pick']
 if(/^(?:feather|pluma)$/.test(bare))return ['feather']
 if(/^(?:ladder|escalera)$/.test(bare))return ['ladder']
 if(/^(?:silence|silencio)$/.test(bare))return ['silence']
 if(/^(?:good biscuits|galletas buenas|biscuits?|cookies?|galletas?|bread|pan)$/.test(bare))return ['bread']
 if(/^(?:(?:red|green|roja|two|three|dos|tres|\d+) )?(?:balls?|marbles?|lemons?|oranges?|apples?|wheels?|bolas?|pelotas?|canicas?|ruedas?|naranjas?|manzanas?|balon(?:es)?|limon(?:es)?)(?: rojas?| verdes?)?$/.test(bare))return ['roll']
 if(!a||/[!?¿¡。…“”«»]|[.]\s/.test(s)||a.split(' ').length>5||/\b(?:and|y|or|o|is|are|was|we|yo|tengo|hay|i|they|se|me|no|es|son)\b/.test(a))return []
 let noun=plain(s.split(/['’]s\s/i).pop()).split(/ (?:de|of|with|con|para|for) /)[0]
 let kind=categories.find(q=>q[1].test(noun))?.[0]
 return ({
  person:['person0','person1','person5','person6','person7','person3','person2','person4'],
  alive:['alive2','alive0','alive6','alive7','alive5','alive3','alive1'],
  loud:['loud0','loud7','loud1','loud4','loud5','loud2','loud3'],
  soft:['soft0','soft1','soft6','soft5','soft4','soft3'],
  big:['big0','big4','big1'],
  small:['small1','small3','small5','small0']
 })[kind]||[]
}
function script(x){
 let [,l,,,,team,number]=x,t=(k,v)=>tr(l,k,v),seed=number||1
 let seen=new Set(),roles=new Map(),extra=0,species=new Set()
 let crew=team.map(([id,role,name,thing],i)=>{
  let j=role
  while(species.has(j))j=(j+1)%8
  species.add(j)
  let pool=uses(thing)
  if(seed%2===0&&['brass','kin','spoon'].includes(pool[0]))[pool[0],pool[1]]=[pool[1],pool[0]]
  let key=[...pool,'quote0','quote2','quote3','quote5','quote1','quote4','quote6','quote7'].find(k=>!seen.has(k))
  seen.add(key)
  let n=roles.get(role)||0,lead=t(n>1?'extra'+extra++:(n?'twins':seed%2?'call':'other')+role)
  roles.set(role,n+1)
  let line=t(key)
  return {name,thing,role,j,line,lead,aside:'',label:t('moment',{name:iso(name),role:t('r'+role)}),key,cut:line}
 })
 let roof=crew.filter(b=>b.role===5)
 let scenes=[{title:t('clock'),prop:x[3],body:t('start'+[3,1,2,0][(seed-1)%4]),i:-1}]
 for(let [i,b] of crew.entries())scenes.push({title:b.label,body:b.lead,i},{title:b.label,prop:b.thing,body:[b.aside,b.line].filter(Boolean).join(' '),i,use:true})
 scenes.push({title:t('clock'),body:t('cross'+(seen.has('loud0')||seen.has('quote0')?2:seed%3)),i:crew.length,meet:true})
 if(roof.length)scenes.push({title:roof.map(b=>iso(b.name)).join(' · '),body:t(roof.length>1?'roofs':'roof'),i:crew.length,meet:true,wait:true})
 scenes.push({title:t('flash'),body:t('end0'),end:1},{title:'',body:t('end1'),end:2},{title:'',body:t('end2'),end:3})
 return {x,l,crew,scenes}
}
let g
function use(c,fn){
 let old=g;g=c;g.save();g.lineCap=g.lineJoin='round'
 try{fn()}finally{g.restore();g=old}
}
function canvas(w,h,fn){
 let a=el('canvas');a.width=w;a.height=h
 if(fn)use(a.getContext('2d'),fn)
 return a
}
function at(x=0,y=0,z=1,a=0,h=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,h)}
function up(){g.restore()}
function paint(f,s,w=2,p){
 if(f){g.fillStyle=f;p?g.fill(p):g.fill()}
 if(s){g.lineWidth=w;g.strokeStyle=s;p?g.stroke(p):g.stroke()}
}
function R(f,x,y,w,h,r=0,s,n){
 g.beginPath()
 if(r&&g.roundRect)g.roundRect(x,y,w,h,r)
 else g.rect(x,y,w,h)
 paint(f,s,n)
}
function O(f,x,y,w,h=w,a=0,s,n){g.beginPath();g.ellipse(x,y,w,h,a,0,T);paint(f,s,n)}
function P(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(c,d,n){P(null,d,c,n)}
function tint(q,a){a.forEach((v,i)=>Array.isArray(v)?q.addColorStop(...v):q.addColorStop(i/(a.length-1),v));return q}
function grad(x,y,a,b,...f){return tint(g.createLinearGradient(x,y,a,b),f)}
function rad(x,y,r,...f){return tint(g.createRadialGradient(x,y,0,x,y,r),f)}
const black='#211b1c',ink='#34241a',sepia='#73401f',bone='#fff1cf',oat='#eed7a7',chalk='#f3faff',ice='#b9dfff',blue='#0e3f77',night='#17192a',gold='#ffbb4e'
function text(s,x,y,n,w,f=ink,style='',dir=G.way(s)){
 g.fillStyle=f;g.font=style?style+' '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 g.textBaseline='middle';g.direction=dir;g.textAlign='center';g.fillText(s,x,y,w)
}
function rows(s,x,y,n,w,f,limit=2,style=''){
 let a=G.fold(s,max(1,floor(w/(n*.56))),limit)
 n=min(n,n*limit/max(1,a.length))
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*n*1.18,n,w,f,style,G.way(s)))
}
const grain=canvas(235,235,()=>{
 let d=g.createImageData(235,235),r=random(880)
 for(let i=0;i<d.data.length;i+=4){d.data.fill(r()>.51?255:10,i,i+3);d.data[i+3]=r()*39}
 g.putImageData(d,0,0)
})
function dust(w,h){at(0,0,.64);R(g.createPattern(grain,'repeat'),0,0,w*1.57,h*1.57);up()}
function fit(ctx,w,h,bg,fn){
 use(ctx,()=>{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,a,b)
  if(bg)R(bg,0,0,a,b)
  at((a-w*z)/2,(b-h*z)/2,z);g.beginPath();g.rect(0,0,w,h);g.clip()
  fn();up()
 })
}
function shine(x,y,r,f=bone){at(x,y,r);P(f,'0 -1Q.08 -.08 .78 0Q.08 .08 0 1Q-.08 .08 -.78 0Q-.08 -.08 0 -1');up()}
const cache=new Map()
function cached(key,w,h,fn,scale=key.startsWith('headwalk')?1:1.8){
 if(!cache.has(key))cache.set(key,canvas(round(w*scale),round(h*scale),()=>{g.scale(scale,scale);fn()}))
 g.drawImage(cache.get(key),0,0,w,h)
}
// From the contact sheet. No identifying marks except, in one case, whiskers.
function portrait(j,color){
 let dark=color?'#251a2a':black,cream=color?'#fff0ba':bone,
  fur=color?['#968a89','#f5daad','#f08a3c','#aa91ac','#b76740','#e59c49','#8987a5','#ffdc77'][j]:['#ae9674','#edd39d','#c78547','#c6a68a','#aa6942','#d3955e','#947d6c','#ffdfa3'][j],
  blush=color?'#ec8062':'#a35732',edge=color?'#563037':'#583323'
 let fox=j===2||j===5,duck=j===7
 for(let s of [-1,1]){
  at(s*38,-30,s,s*(j===1?.19:.06),1)
  if(fox){
   P(fur,'-25 0L16 -38Q23 -26 19 21Z',dark,3)
   P(edge,'-10 0L12 -25L14 4Z');P(cream,'1 -5L6 -13L6 -5L11 -8L13 1Z')
  }else if(j===1){
   O(fur,0,-16,14,42,0,dark,3);O(blush,1,-17,7,29)
  }else if(!duck){
   let r=j===3?27:j===4?20:17
   O(fur,0,0,r,r,0,dark,3);O(dark,0,0,r*.69);O(blush,-1,2,r*.53)
  }
  up()
 }
 let d=j===0||j===2?'-56 -5Q-44 -54 1 -50Q48 -53 54 -2L66 5L57 9L68 16Q4 69 -67 16L-56 11L-66 6Z':'-55 5C-55 -66 52 -67 55 1C66 55 -60 57 -55 5Z'
 P(grad(-29,-50,17,45,cream,fur,fur,edge),d,dark,3)
 at();g.clip(path(d))
 if([0,2,6].includes(j))P(cream,'-75 -7Q-44 15 -24 7Q-5 3 1 21Q12 2 28 8Q41 13 76 -8V65H-76Z')
 if(j===6)P(cream,'-24 -56L22 -56L8 27H-10Z')
 let r=random(334+j)
 for(let k=0;k<128;k++){
  let x=r()*118-59,y=r()*98-55
  line(k%3?'#fff4c635':'#46211d38',x+' '+y+'l'+x*.106+' 4',1.3)
 }
 for(let s of [-1,1]){
  at(0,0,s,0,1)
  if(j===0)P(dark,'5 6Q30 -22 60 -6L68 9Q42 19 34 18Q15 18 5 6')
  if(j===6)P(dark,'14 -14L25 -40L42 -35L31 -11L33 12L16 13Z')
  if(j===2)P(edge,'19 -5Q36 -10 46 -15L33 -4L22 6Z')
  if(j===5)P(edge,'40 5L61 -6L60 7ZM35 12L62 9L59 21Z M5 -56L18 -52L9 -26Z')
  O(blush,37,15,8,4)
  up()
 }
 up()
 P(fur,'-16 -42l-8 -13q12 -2 20 7l13 -8l4 12',dark,2)
 for(let s of [-1,1]){
  at(s*23,0)
  O(cream,0,0,10,12,0,dark,1.6);O(dark,2,0,6.4,9);O('white',4,-4,2.5)
  at(0,-17,1,s*.18);line(dark,'-6 1Q-1 -3 7 1',2.8);up()
  if(j===3||j===5||j===1){at(0,0,s,0,1);line(dark,'10 13l35 -5M10 18l33 5M11 22l29 11',1.6);up()}
  up()
 }
 if(duck){
  P(color?'#ed7738':'#bd7530','-26 16Q-18 7 -11 8Q-3 1 14 8Q24 9 26 16Q-2 38 -26 16',dark,2)
  line(dark,'-25 16Q0 21 25 16',2)
 }else{
  for(let k of [-1,1])O(cream,k*9,18,15,10)
  line(dark,'0 14V21Q7 26 12 21M0 21Q-7 27 -12 21',1.7)
  if(j===1)R(cream,-4,24,8,7,1,ink,1)
  P(j===3?blush:dark,'-10 9Q0 4 10 9Q8 16 0 17Q-8 16 -10 9',dark,1.4);O(bone,-3,9,3,1.2)
 }
}
function path(d){return new Path2D('M'+d)}
function animal(j,x,y,z,kind='id',s=1,b=0,reach=0){
 let walk=kind==='walk',sit=kind==='sit',canvasTone=sit?'#ffd687':walk?chalk:bone
 at(x,y,z*s,0,z)
 if(walk){
  for(let i of [-1,1]){
   at(i*18,83,1,-i*b*.53)
   line(chalk,'0 0V32l14 1',17);line(black,'0 0V32l14 1',11);up()
  }
 }else if(sit)for(let i of [-1,1]){
  at(i*34,79,i,.2*i,1);O(night,4,0,24,17,0,black,3);O('#54384b',6,1,14,9);up()
 }
 for(let i of [-1,1]){
  at(i*34,48,i,walk?i*b*.58:0,1)
  let u=reach&&i===1?reach:0,d='0 0Q17 8 '+(16+u*24)+' '+(29-u*44)
  line(walk?chalk:black,d,24);line(black,d,18)
  O(canvasTone,16+u*24,29-u*44,10,9,.3,black,3)
  line(ink,(17+u*24)+' '+(24-u*44)+'l1 4',1.5);up()
 }
 R(walk?black:grad(-36,27,39,83,'#4d4045','#201e28','#10111b'),-40,24,80,67,20,walk?chalk:black,3)
 for(let i=0;i<11;i++)line('#fff4d21e',(-31+i*6)+' 47v34',1.7)
 R(black,-40,30,80,15,5,ink,1.6);line('#91795a','-31 42H30',1.6)
 if(!walk){line(canvasTone,'-25 64h12M-19 58v12',2);line('#ffffff55','-30 86H30',1.8)}
 at(0,0,1,b*.048)
 at(-80,-100)
 cached('head'+kind+j,160,154,()=>{
  at(80,100);portrait(j,sit);up()
  if(walk){
   g.globalCompositeOperation='source-atop'
   let a=g.getImageData(0,0,g.canvas.width,g.canvas.height),v=a.data
   for(let i=0;i<v.length;i+=4){
    let t=v[i];v[i]=t*.85;v[i+1]=t*.95;v[i+2]=min(255,t*1.05+12)
   }
   g.putImageData(a,0,0);g.globalCompositeOperation='source-over'
  }
 })
 up();up();up()
}
function clip(x,y,z=1){
 at(x,y,z,.12)
 let d='1 102V15C1 -14 39 -14 39 14V104C39 130 10 132 10 105V19C10 8 29 8 29 20V91'
 at(4,5);line('#44201b45',d,8);up()
 line('#3b3026',d,7);line('#aa9984',d,4.7);line('#fff6da',d,1.8);shine(36,11,8);up()
}
function ring(x,y,r){
 let a=random(182)
 at(x,y,r/100,.3)
 for(let j=0;j<77;j++){
  g.beginPath();g.arc(0,0,95+a()*8,a()*T,a()*T)
  paint(null,'#74310908',.7+a()*4)
 }
 for(let j=0;j<38;j++)O('#72280c29',a()*192-96,91+a()*51,1+4*a(),2+a()*3)
 up()
}
function fileBase(){
 P(grad(87,6,398,442,'#e9ba74','#ad713d','#895129'),'24 124Q24 100 45 100H89L108 65Q113 57 128 57H249Q261 57 264 68L277 99H553Q580 99 580 124V440Q580 456 563 456H40Q24 456 24 433Z','#8a542d',3)
 for(let i=0;i<4;i++)R(i%2?'#d5b57e':'#fff1c9',30,124+i*5,539,323,9,'#896543',1.5)
 P(grad(93,124,212,455,'#f0c47d','#cb9050','#ba763c'),'12 171Q11 145 35 145L551 135Q575 135 576 156L587 427Q589 458 554 458H45Q24 458 23 431Z','#825432',3)
 line('#fbe3a59e','21 161L559 145M40 446H562',3)
 for(let x of [40,47,52])line('#834d286b',x+' 176l9 251',1.5)
 ring(487,349,93)
}
function badge(j,name,role,empty=false){
 R('#4c230e59',-214,-113,444,263,13)
 R(grad(-180,-104,205,120,'#fffbe9','#f9ebc7','#e0c390'),-222,-124,444,258,12,sepia,2)
 R(null,-209,-111,418,232,8,sepia,1.5)
 R('#53321d',-42,-105,84,12,6);R('#a97841',-40,-102,80,9,5)
 R('#fff6db',-193,-83,162,181,1,ink,2)
 R(grad(-162,-75,-53,90,'#937450','#ddc99c'),-184,-74,144,162);at();g.clip()
 if(empty){
  line('#fff6ddaf','-180 -69L-44 84M-44 -69L-180 84',1.2)
 }else animal(j,-112,7,.88,'id',1,-1)
 up()
 for(let s of [-1,1])P(ink,s<0?'-194 -84h34l-34 34Z':'-30 98h-34l34 -34Z')
 line(sepia,'-9 10H183M-9 92H183',1.8)
 let letters=G.letters(name)
 g.font='italic bold 32px Georgia,serif'
 if(letters.length>7&&g.measureText(name).width>230&&G.way(name)!=='rtl'){
  let mid=ceil(letters.length/2)
  text(letters.slice(0,mid).join(''),87,-48,29,194,ink,'italic bold')
  text(letters.slice(mid).join(''),87,-14,29,194,ink,'italic bold')
 }else text(name,87,-25,38,194,ink,'italic bold')
 rows(role,87,55,22,194,ink,3)
}
function cake(x,y,z){
 at(x,y,z)
 O('#b1814d',0,25,78,16,0,ink,3);O(bone,0,20,79,17,0,ink,3)
 P('#794328','-53 22V-27L47 -30L59 19Z',ink,3)
 P(bone,'-53 -4L52 -9V0L-53 6Z')
 P(oat,'-53 -28L45 -52L59 -28V-15L-49 -12Z',ink,3)
 for(let i=0;i<6;i++)O(bone,-44+17*i,-20-i*.4,10,9,0,ink,1.6)
 O(sepia,3,-41,14,13,0,black,2);line(ink,'3 -51Q5 -69 21 -70',3)
 O(bone,-2,-46,4,3)
 up()
}
function folder(l,people=[],proposed=null,pulse=0,target=data?.[3]){
 cached('folder',600,480,fileBase)
 at(447,150,.94,.15-pulse*.16)
 R('#512b1861',-110,-102,240,203,3);R(bone,-116,-110,236,200,2,sepia,2)
 R('#dfbf85',-105,-100,214,134)
 if(target){
  at(1,-26,1.24);at(-275,-333);drawTarget(target);up();up()
 }else cake(1,-11,1.22)
 text(tr(l,'note'),15,61,23,182,sepia,'bold')
 up()
 if(proposed){
  at(285,277,1.11,-.065);badge(proposed.j,proposed.name,proposed.role);up()
  clip(87,108,.87)
 }else{
  at(218,245,.92,-.133+pulse*.16)
  R('#5025166b',-174,-190,314,370,1)
  R(grad(-170,-173,128,151,'#fffcdd','#f6dfae'),-180,-200,310,370,3,sepia,2)
  R(grad(-100,-177,15,118,'#846440','#e7cba1','#937251'),-164,-184,278,285)
  at();g.clip();animal(people.length?people[people.length-1].j:0,-25,-35,1.98,'id',1,-1);up()
  text(people.length?people[people.length-1].name:tr(l,'title'),-25,135,42,275,ink,'italic bold')
  up();clip(99,61,.97)
  if(people.length)people.forEach((a,i)=>{
   at(95+i*58,419,1,.05*sin(i));R(bone,-29,-34,59,63,2,sepia,2)
   animal(a.j,0,-2,.31);up()
  })
 }
 at(0,0);g.globalCompositeOperation='source-atop';dust(600,480);up()
}

// Section through a house at night, cupboard doors included.
function grid(l){
 R(grad(0,0,592,480,'#19598d','#114776','#092c5e'),0,0,600,480)
 for(let i=0;i<600;i+=12){
  let a=i%60?'#c7f5ff16':'#d6edff38'
  R(a,0,i,600,1);R(a,i,0,1,480)
 }
 R(null,13,13,574,454,0,ice,1.5);R(null,18,18,564,444,0,ice,.7)
 let pale='#9ed7fd',p='#e9fdff'
 O(null,94,83,30,30,0,pale,1.2)
 P(p,'92 53A30 30 0 0 0 111 107Q72 97 92 53')
 for(let i=0;i<13;i++)shine(145+i*31,39+i*i*7%67,2+i%4,ice)
 text(tr(l,'clock'),506,51,24,133,chalk)
 P('#0d3c7377','52 173L300 81L548 173V422H52Z',p,3)
 line(p,'34 170L300 68L566 170M54 298H303M366 298H548M42 423H562M54 429H548M72 176H531M213 176V248M213 289V298M385 176V242M385 283V298M204 299V358M204 406V420M355 299V362M355 405V422',3)
 line(p,'428 116V81H469V132M422 77H476V86H422ZM220 145H380M234 151H366',2)
 O(null,300,118,18,18,0,p,2);line(p,'300 101V136M284 118H316',2)
 for(let i=0;i<10;i++)line(p,(345-13*i)+' '+(301+12*i)+'h-14v12',2)
 line(p,'356 317L246 422M340 274L211 396M338 275V305M214 394V420',1.7)
 // A bed with a patchwork quilt, a lamp, a rubber plant, a sink.
 line(pale,'66 281V219H76V250H183V280H174V266H76V281ZM80 246Q88 228 108 245ZM118 251V266M137 251V266M156 251V266M104 240H178L184 251',2)
 for(let x of [254,417]){
  R(null,x,192,61,49,0,pale,1.8);line(pale,x+' 215h60m-30 -23v48m-39 3h79',2)
 }
 line(p,'509 268V226M495 269H522M489 225H527L518 203H499ZM97 384V364Q108 348 120 366H147Q165 352 170 363V390H97ZM100 394V407M165 393V407',2)
 line(pale,'405 374H454V417H405ZM413 364Q413 340 430 351V366M400 368H458M406 384H454M423 392H438',2)
 R('#4680a7',467,321,63,98,5,p,2.8);line(p,'467 354H530M476 342V334M476 367V388',2)
 R(null,489,367,26,18,0,pale,1.3);line(pale,'494 373h17m-17 5h12',1.5)
 for(let i of [-1,0,1]){at(79,377,1,.47*i);O(null,0,-17,6,17,.1,ice,1.8);up()}
 line(p,'65 378H92L87 402H70Z',2)
 for(let i=0;i<48;i++)line(pale,(59+i*10)+' 430l-6 6',.9)
 for(let a of [213,385]){g.beginPath();g.arc(a,287,34,-PI/2,0);paint(null,ice,1)}
 dust(600,480)
}
function plan(p,i,v=1,t=0,active=true,item=false,together=0,progress=v,down=0){
 cached('grid'+p.l,600,480,()=>grid(p.l))
 let spots=[[149,247],[342,247],[465,247],[141,373],[239,373],[339,373],[245,247],[431,373]]
 let roof=0,order=0,tag
 let top=p.crew.filter(b=>b.role===5).length
 for(let [k,b] of p.crew.entries()){
  let high=b.role===5
  let [x,y]=high?[top===1?194:148+roof++*304/(top-1),72]:spots[order++]
  let u=k<i?1:k>i?0:v,dir=1
  let a=x-dir*(1-step(.01,.89,u))*(high?17:46)
  if(high)y=max(46,(top>4?39:32)+abs(a-300)*.38)
  let stride=k===i?v:0,scale=high?(top>4?.29:.36):.41
  if(high?down:together){
   let index=high?max(0,roof-1):order-1
   let place=high?p.crew.length-top+index:index
   let finish=428-55*(place%4),floorY=place<4?380:305
   let f=K(((high?down:together)-.065*index)/.54)
   stride=f
   let along=(x,z,r)=>x+(z-x)*r
   if(high){
    a=along(a,300,step(0,.18,f))
    y=along(y,247,step(.13,.37,f))
    scale=along(scale,.41,step(.13,.37,f))
    f=K((f-.37)/.63)
   }
   if(y<300){
    let descend=step(.30,.68,f),end=step(.68,1,f)
    a=along(along(along(a,334,step(0,.30,f)),222,descend),finish,end)
    y=along(along(y,375,descend),floorY,end)
    dir=f<.30?(a>334?-1:1):f<.68?-1:1
   }else{dir=a>finish?-1:1;a=along(a,finish,E(f));y=along(y,floorY,E(f))}
  }
  let swing=active?sin(PI*stride):0,pace=(high?down:together)?39:21
  let jump=swing*abs(sin(pace*stride))
  if(i===k){
   at();g.setLineDash([4,6]);line(chalk,(a-dir*62)+' '+(y+39)+'h'+dir*61,2);up()
   O('#eefbff22',a,y+8,41+2*sin(t*6),41+2*sin(t*6),0,chalk,1.5)
   tag=[a,high?146:y-56,b]
  }
  animal(b.j,a,y-jump*7,scale,'walk',dir,swing*cos(pace*stride))
 }
 if(!tag)return
 let [a,y,b]=tag
 R('#0c3164',a-65,y-14,130,28,3,ice,1.4)
 text(b.name,a,y,20,120,chalk)
 if(!item)return
 // A chalk inset, with a dotted leader to the badge.
 let x=a>300?134:466,h=y<200?365:245
 if(p.crew.length>4){x=a<300?501:92;h=109}
 at();g.setLineDash([3,7]);line(chalk,a+' '+y+'L'+x+' '+h,2);up()
 at(x,h,p.crew.length>4?.69:.97)
 O('#082f60',0,0,54,54,0,chalk,2.4)
 let u=active?step(.02,.57,progress):1
 let prop=b.key.replace(/^alt/,'')
 if(prop==='brass'){
  at(-6,3,.88,-.37)
  line(chalk,'-36 0H28Q38 -1 42 -18V8H-36Q-52 8 -52 -5Q-52 -17 -33 -17H-19M-23 -22V-12M-9 0V18',4)
  line(chalk,'-25 9h'+(32+29*u)+'q16 6 0 13h-'+(32+29*u),4);up()
 }else if(prop==='spoon'){
  for(let k=0;k<11;k++){at(0,0,.8,(k-5)*.49*u);O(chalk,0,-45,6,12);line(chalk,'0 -37V-12',3);up()}
 }else if(prop==='kin'||b.key==='echoAunt'){
  line(chalk,'-38 -5C-38 -43 40 -43 40 -5Q39 18 4 20L-17 34L-11 19Q-38 14 -38 -5Z',3)
  for(let j=-1;j<2;j++)O(chalk,16*j,-6+(active?3*sin(t*7-j):0),4)
 }else{
  at(-2,2,.9,.1-.25*u)
  R(null,-45,-28,90,56,8,ice,3)
  O(chalk,-34,-17,3)
  let tagWord=b.thing.replace(/^(?:a|an|the|un|una|unos|unas|el|la|los|las)\s+/i,'')
  text(G.letters(tagWord)[0],0,0,44,61,chalk,'italic bold')
  up()
 }
 up()
}
function fork(x,y,z=1,a=0){
 at(x,y,z,a)
 line('#48313a','0 4V-32M-6 -48V-36Q0 -26 6 -36V-48M-2 -48V-34M2 -48V-34',5)
 line('#fffad3','0 4V-32M-6 -48V-36Q0 -26 6 -36V-48M-2 -48V-34M2 -48V-34',2.5)
 line('#c5def0','-1 2V-12',2.2);shine(5,-45,5,'white');up()
}
function kitchen(){
 R(grad(0,0,488,480,'#201e41','#35304c','#5c3447'),0,0,600,480)
 for(let i=0;i<21;i++)R('#f5934f12',i*31,0,13,292)
 R('#191c37',0,249,600,44);R('#ac6050',0,248,600,5)
 R(grad(0,265,0,480,'#ae5e51','#633245','#251d35'),0,268,600,222)
 for(let i=0;i<7;i++)line('#321e37a8','0 '+(268+i*i*7)+'H600',2)
 for(let i=-6;i<=6;i++)line('#381c348e',(300+63*i)+' 268L'+(300+139*i)+' 490',2)
 R('#181832',403,28,165,240,3,'#804354',9);R('#503450',414,39,141,210)
 line('#b56556','559 41V265M409 265H564',5)
 R('#573b5a',0,168,93,99,2,night,4);R('#ae665e',0,163,103,13,1,night,3)
 for(let k=0;k<3;k++){R('#271f38',4,182+k*28,80,22,2,night,2);R('#ce8064',29,186+k*28,29,5,3)}
 O('#bd694d',42,133,25,26)
 for(let i=0;i<7;i++){at(44,126,1,(i-3)*.34);O('#29666b',0,-38,13,38,.09,night,2);line('#f0b068','0 -14L2 -57',1.4);up()}
 R(grad(108,0,352,0,'#bc8273','#f6c899','#658993'),109,-18,235,302,18,night,5)
 R(grad(0,25,0,275,'#f09549','#ffef9d','#fffdcb'),127,11,197,252,14,'#654452',4)
 for(let i=0;i<7;i++){
  let x=144+i*25,y=50-i%3*10
  R(['#eb6550','#87a16b','#edaa2b'][i%3],x,y,20,79-y,6,'#ad603d',2)
  R(bone,x+2,y+9,16,13);R('#693f48',x-1,y,22,5,1)
 }
 for(let y of [80,157,225]){R('#bb7440',128,y,196,6);R('#fff9bf',126,y,198,4)}
 R('#eeb65d',164,107,111,49,5,'#bf7253',3)
 for(let j=0;j<4;j++)O('#ffe88b',181+23*j,120,10,12)
 for(let j=0;j<6;j++)O(['#de5c37','#7b974d','#f88536'][j%3],151+j*28,205,17,17)
 P('#57969a','124 8L62 -33V271L124 285Z',night,4)
 P('#ffebb5','112 17L74 -9V255L112 270Z')
 for(let y of [73,145,210]){R('#dd7546',80,y-36,18,28,5);line('#ae7045','74 '+y+'l36 9',8)}
 P(grad(0,262,0,485,'#ffffbacb','#ffbb5199','#c4634400'),'123 268H321L640 480H-102Z')
 O(rad(240,224,253,'#fff4a3c9','#ffc55b00'),240,224,253)
 O(rad(266,373,194,'#ffef90ce','#ff973300'),266,373,260,129)
 dust(600,480)
}
function drawTarget(label){
 let target=plain(label)
 if(/\b(?:cake|slice|pastel|rebanada|tarta|torta)\b/.test(target)){
  at(273,0);cake(0,343,.61);O('#c03832',2,318,8);O(bone,0,315,2);up()
 }else if(/\b(?:biscuits?|cookies?|galletas?)\b/.test(target)){
  for(let j=-1;j<2;j++){
   at(275+27*j,342+6*j*j,1,j*.4)
   O('#da8637',0,0,23,16,0,'#713f23',2);for(let r=0;r<6;r++)O('#6a3623',14*sin(4*r),9*cos(4*r),2.4);up()
  }
 }else if(/\b(?:remote|control|mando)\b/.test(target)){
  R(night,228,324,93,30,6);O('#ee6453',242,339,6)
  for(let i=0;i<10;i++)O(bone,259+12*floor(i/2),333+i%2*12,3)
 }else{
  R(oat,207,292,136,64,5,ink,2)
  R(sepia,268,292,14,64)
  R(bone,212,298,126,48,2,sepia,1)
  rows(label,275,322,15,121,ink,2)
 }
}
function finale(p,t){
 cached('kitchen',600,480,kitchen)
 let appear=step(.75,1.65,t),pass=step(2.35,3.35,t),sit=step(3.45,4.7,t)
 let x=520-54*appear+61*sit,y=135+112*sit
 if(appear){
  at(x,y,.9);g.globalAlpha=appear
  O('#25183392',0,144,63,14)
  for(let i of [-1,1])O('#ec9c5d',i*21,135,21,11,0,night,3)
  P(grad(-47,15,56,147,'#55a7a3','#2f6079','#182c52'),'-47 130L-37 22Q0 -13 35 22L52 130Q-3 142 -47 130Z',night,4)
  line('#e1c588','-28 19L18 74M26 21L-19 73M-38 72H43M-8 74l-5 29',6)
  line('#337675','-26 43Q-40 68 -59 60',22)
  O('#ffbf82',-59,60,11,11,0,night,3)
  at(0,-9,.81,-.09);portrait(4,true);up()
  O(null,-17,-3,14,12,0,gold,3);O(null,17,-3,14,12,0,gold,3);line(gold,'-3 -3H3',3)
  up()
 }
 let points=[[197,278],[292,263],[387,286],[107,314],[433,326],[67,382],[159,400],[392,406]]
 let n=p.crew.length
 if(n===3)points=[[147,307],[257,259],[379,302]]
 for(let i=0;i<n;i++){
  let [a,b]=points[i],d=a<300?1:-1
  O('#4d224690',a,b+52,53,13)
  animal(p.crew[i].j,a,b,.61,'sit',d,.6*sin(t*2+i))
 }
 O('#a24732aa',277,391,84,17)
 O('#ffffce',275,382,84,19,0,'#854538',3)
 drawTarget(p.x[3])
 R('#fff3b7',209,350,132,35,4,'#c99253',2)
 text(tr(p.l,'note'),275,368,15,115,'#782e26','bold')
 line('#c42f20','219 375L330 356',3)
 for(let i=0;i<7;i++)fork(213+i*22,433+8*sin(i*.5),.79,-.6+i*.18)
 let a=361+(x-53-361)*pass,b=394+(y+54-394)*pass-32*sin(PI*pass)
 if(pass>0&&pass<1)O('#ffdfa1',a,b,9,9,0,black,2)
 fork(a,b,.96,-.78+.48*pass)
}
function poster(ctx,l){
 fit(ctx,1200,630,'#593a28',()=>{
  R(grad(0,0,1190,512,'#34231a','#82532f','#4d2e1c'),0,0,1200,630)
  at(596,318,1,-.06)
  R(grad(-500,-250,500,266,'#eac083','#bb7b3f','#dfad68'),-553,-254,1106,547,21,ink,4)
  R('#e3b673',-514,-298,295,81,18)
  for(let j of [-18,-9,4])line('#7145238c',j+' -249v535',3)
  ring(368,74,184)
  at(-210,2,1.69,-.057)
  badge(0,'','');up()
  clip(-480,-258,1.7)
  at(-354,189,1.58,.08)
  cake(0,0,1);O('#c33c29',3,-41,13,13,0,ink,2);O(bone,0,-45,3)
  fork(-84,24,2,-.3);up()
  at(185,0,1,.09)
  R('#42251472',-351,-152,736,361,4)
  R(grad(-300,-141,288,166,'#fff8d7','#f7dfb4'),-362,-166,743,356,4)
  R(null,-346,-150,711,321,2,sepia,3)
  text(tr(l,'title'),8,2,152,658,black,'italic bold')
  line(sepia,'-236 96Q-62 77 230 92',5)
  up();up();dust(1200,630)
 })
}

function movie(ctx,t,p){
 let {l,crew}=p
 fit(ctx,600,750,black,()=>{
  if(t<5.1){
   R(grad(0,0,600,750,'#724223','#c28d50','#4b2a1a'),0,0,600,750)
   for(let i=0;i<8;i++)R('#3c201d42',0,100*i,600,3)
   if(t<2.05){
    at(7,97+80*(1-step(0,.46,t)),.97,-.024)
    folder(l,crew,null,step(0,2,t),p.x[3]);up()
    text(tr(l,'title'),300,72,68,528,bone,'italic bold')
    rows(p.x[3],300,610,46,534,bone,2,'bold')
    text(p.x[4],300,700,28,524,bone)
   }else{
    text(tr(l,'blank'),300,58,48,535,bone,'italic bold')
    let cols=crew.length>4?2:1,rowsN=ceil(crew.length/cols),h=min(177,607/rowsN)
    crew.forEach((b,i)=>{
     let z=step(2.05+i*.073,2.39+i*.073,t)
     at(300+(cols===1?0:i%2?144:-144),412+(floor(i/cols)-(rowsN-1)/2)*h+540*(1-z),min(.64,(h-5)/258),sin(i*7)*.037, min(.64,(h-5)/258))
     badge(b.j,b.name,tr(l,'r'+b.role));up()
    })
   }
   dust(600,750)
  }else if(t<13.5){
   let i=min(2,floor((t-5.1)/2.8)),u=(t-5.1)/2.8-i,b=crew[i]
   R(blue,0,0,600,750)
   text(b.label,300,44,29,546,chalk)
   at(0,81);plan(p,i,u,t,true,u>.33,0,K((u-.33)/.67));up()
   rows(b.thing,300,601,32,542,bone,2,'italic bold')
   rows(b.cut,300,692,25,552,chalk,3)
  }else{
   R(grad(0,0,0,750,'#19172b','#74443a','#322334'),0,0,600,750)
   text(tr(l,'flash'),300,64,53,536,bone,'italic bold')
   at(0,126);finale(p,t-13.5);up()
   rows(t<15.87?p.x[3]:tr(l,'end2'),300,676,42,524,bone,2,'italic bold')
  }
 })
}
// The score is a set of cues. Pitch and the space between plucks come from the folder.
function music(p,d,film=false,ending=false,opening=false){
 let rate=film?48000:24000
 let a=new AudioBuffer({length:round(d*rate),sampleRate:rate,numberOfChannels:1}),out=a.getChannelData(0),r=random((p.x[6]||1)+p.crew.length*791)
 function put(start,length,fn){
  let j=round(start*rate),n=round(length*rate)
  for(let i=0;i<n&&i+j<out.length;i++)out[j+i]+=fn(i/rate,i/n,2*r()-1)*min(1,i/34,(n-i)/119)
 }
 let door=film?13.5:ending?0:opening?d-7.65:d
 let t=.08
 while(t<door-.12){
  let f=[55,61.735,73.416,82.407,98,110,123.47][floor(r()*7)],v=.17+.09*r(),a=0,b=0
  put(t,.51,(s,u,n)=>{
   a+=T*f*(1+.047*exp(-s*46))/rate;b+=.13*(n-b)
   return v*(.9*sin(a)+.62*sin(2*a)+.43*sin(3*a)*exp(-u*6)+.26*sin(5.02*a)*exp(-u*9))*exp(-u*5.8)*min(1,s*170)+.32*b*exp(-s*105)
  })
  t+=.28+floor(r()*4)*.171
 }
 if(film||opening){
  let f=0
  put(film?5.36:.19,.68,(s,u,n)=>{
   f+=T*(347-127*u+33*sin(17*s)+22*n)/rate
   return .078*sin(PI*u)*(.7+.22*sin(77*s))*(sin(f)+.43*sin(f*2.04)+.29*n)
  })
 }
 if(door<d){
  let a=0
  put(door,.28,(s,u,n)=>.27*(.7*sin(744*s)+n*.49)*exp(-17*u))
  put(door,d-door,(s,u,n)=>{
   a+=.044*(n-a)
   return (.041*sin(369*s)+.022*sin(744*s)+.15*a)*min(1,s*3,(1-u)*4)
  })
  for(let i=0;i<8;i++){
   let f=T*(1035+572*r())
   put(door+(i===7?(film?3.22:4.76):.32+i*.184),.84,(s,u,n)=>.107*exp(-6.6*u)*(sin(f*s)+.42*sin(2.47*f*s)+.21*sin(3.8*f*s)+n*exp(-130*s)))
  }
 }
 for(let i=0;i<out.length;i++)if(out[i])out[i]=.91*Math.tanh(out[i]*1.33)*min(1,(out.length-i)/1600)
 return a
}
const score=p=>music(p,seconds,true)
let ac,on=false,retry=false
function soundLabel(){S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))}
function hush(){let a=ac;ac=null;G.close(a);G.loud(false)}
function sound(){
 hush()
 if(!on||away||job||G.reading())return
 let rolling=mode==='play'&&!paused&&!calm.matches
 let a
 const fail=()=>{if(a&&a!==ac)return;hush();on=false;retry=true;soundLabel()}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let ping=a.createBufferSource();ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  let stamp=a.currentTime
  a.resume().then(go,fail)
  function watch(){
   if(ac!==a)return
   if(!running||a.currentTime<=stamp)return fail()
   stamp=a.currentTime;setTimeout(watch,1400)
  }
  let source=a.createBufferSource(),running=false
  function go(){
   if(ac!==a)return
   if(a.state!=='running'){
    if(running||a.state==='interrupted'||a.state==='closed')fail()
    return
   }
   if(!running&&source.buffer){
    let offset=rolling?min(source.buffer.duration-.02,age):0
    try{source.start(0,offset);running=true}catch{fail()}
   }
  }
  if(rolling&&!track){
   track=music(pack,timeline[timeline.length-1],false,false,true)
   last=now()
  }
  let end=mode==='play'?pack.scenes[current]?.end:0
  if(rolling)source.buffer=track
  else if(end){
   let all=music(pack,5.9,false,true),rate=all.sampleRate
   let start=[0,0,2.32,4.52][end],finish=[0,2.32,4.52,5.9][end]
   let part=a.createBuffer(1,round((finish-start)*rate),rate),samples=part.getChannelData(0)
   samples.set(all.getChannelData(0).subarray(round(start*rate),round(finish*rate)))
   for(let i=0;i<120;i++){samples[i]*=i/120;samples[samples.length-1-i]*=i/120}
   source.buffer=part
  }else source.buffer=mode==='end'?music(pack,5.9,false,true):music(pack||example,1.1)
  source.connect(a.destination)
  source.onended=()=>{if(ac===a)hush()}
  a.onstatechange=go;go()
  setTimeout(watch,1300)
 }catch{fail()}
}
S.onclick=()=>{
 if(away||job)return
 on=!on;retry=false;soundLabel()
 if(!on)hush()
 else if(mode==='play'){
  if(calm.matches||paused)sound()
  else listenStory()
 }else sound()
}

const example=script(demo),add=(p,t,s='',id='')=>{let e=el(t);e.textContent=s;if(id)e.id=id;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,row=p=>{let e=add(p,'div');e.className='row';return e},
 hint=(p,k)=>{let e=add(p,'p',L(k));e.className='small';return e},
 alt=s=>C.setAttribute('aria-label',s)
let data,pack,mode='',here,scene,away=false,job=null,file,prepared,isDemo=false,authored=false,
 paused=false,raf=0,age=0,last=0,current=-1,track,timeline,waiting=false,viewId=0
function btn(p,k,f,style='',id=k){
 let b=add(p,'button',L(k),id)
 b.type='button';b.className=style
 b.onclick=()=>{if(!job&&!away&&b.isConnected)f(b)}
 return b
}
function draw(){if(!away&&!job&&scene)scene(C.getContext('2d'))}
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))}
function stop(){cancelAnimationFrame(raf);raf=0;hush()}
function page(m,title,shape=''){
 stop();mode=m;paused=false;scene=null;viewId++;track=null
 file=prepared=null
 document.body.className=''
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 $('#spread').className=shape
 set('h1',title);set('#bad','');set('#live','')
 W.replaceChildren();M.replaceChildren();clearShare()
 $('#tools').hidden=true
 S.hidden=false;soundLabel();F.textContent=L('film');set('#send',L('send'))
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function paper(fn,label){
 alt(label)
 scene=g=>fit(g,600,480,null,fn)
 draw()
}
function showTools(){
 if(isDemo||!valid(data)||check(data))return
 $('#tools').hidden=false;F.hidden=data[5].length<3
 if(!F.hidden)hint(M,'trailer')
}
function homePage(broken=false,l=home){
 lang=l;data=null;pack=example;isDemo=authored=false
 page('home',L('title'),'front')
 paper(()=>folder(lang),L('cover'))
 if(broken)set('#bad',L('broken'))
 add(W,'p',L('intro'))
 btn(row(W),'start',()=>start(),'solid')
 btn(row(W),'demo',()=>{data=sample(lang);pack=script(data);isDemo=true;play() },'plain')
}
function start(biscuits=false){
 isDemo=false;authored=false;pack=example
 data=[1,lang,uid(),L(biscuits?'biscuits':'cake'),L('owner'),[],0]
 about()
}
function form(){
 let f=add(W,'form');f.autocomplete='off'
 let e=add(f,'p','','error');e.setAttribute('role','alert')
 return f
}
function field(f,k,id,v,ph=''){
 let lab=add(f,'label',L(k)),a=add(lab,'input','',id)
 a.dir='auto';a.value=v;a.autocomplete='off';a.placeholder=ph
 a.autocapitalize='none';a.spellcheck=false
 a.oninput=()=>{
  for(let b of f.querySelectorAll('[aria-invalid]')){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
  set('#error','');$('#support')?.remove()
 }
 return a
}
let revealFrame
function reveal(){
 cancelAnimationFrame(revealFrame)
 revealFrame=requestAnimationFrame(()=>{
  let b=document.activeElement,v=window.visualViewport
  if(!v||!b?.matches('input,select'))return
  let r=b.getBoundingClientRect()
  if(r.top<v.offsetTop+8||r.bottom>v.offsetTop+v.height-8)b.scrollIntoView({block:'center',inline:'nearest'})
 })
}
window.visualViewport?.addEventListener('resize',reveal)
window.visualViewport?.addEventListener('scroll',reveal)
document.addEventListener('focusin',reveal)
function warn(k,b,v){
 let e=$('#error')
 e.textContent=L(k,v)
 if(b){b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error');b.closest('label').after(e);b.focus()}
 e.scrollIntoView({block:'nearest'})
}
function lines(fields,run){
 let a=fields.map(([b])=>clean(b.value.slice(0,4096)))
 let flags=a.map((s,i)=>flag(s,fields[i][2]))
 if(flags.includes('unsafe'))return support(W,'unsafe')
 if(flags.includes('stop'))return support(W,'stop',()=>{
  let first
  for(let [i,[b,n,j]] of fields.entries())if(flags[i]){
   first??=b
   b.value=L(['biscuits','owner','n1','biscuits'][j])
   b.dispatchEvent(new Event('input'))
  }
  first.focus()
 })
 for(let [i,[b,n]] of fields.entries()){
  let count=G.letters(a[i]).length
  if(b.value.length>4096)return warn('short',b)
  if(count>n)return warn('limit',b,{n,count})
  if(!word(a[i],n))return warn('invalid',b)
 }
 run(...a)
}
function support(p,k,back){
 $('#support')?.remove()
 let a=add(p,'div','','support');a.setAttribute('role','alert')
 if(k==='unsafe'){
  a.append(L('unsafe')+' ');add(a,'a',L('awake')).href='/awake/'
 }else{
  add(a,'p',L('stop'));btn(row(a),'offer',back)
 }
 a.scrollIntoView({block:'nearest'})
}
let told=''
function privacy(p){
 if(told===data[2])return
 hint(p,'privacy')
 told=data[2]
}
function about(){
 page('about',L('ask'),'none')
 let f=form(),a=field(f,'what','what',data[3]),b=field(f,'whose','whose',data[4])
 hint(f,'hint');privacy(f)
 let u=row(f);btn(u,'cancel',fresh,'plain')
 add(u,'button',L('next'),'next').className='solid'
 f.onsubmit=e=>{e.preventDefault();if(!away&&!job)lines([[a,30,0],[b,20,1]],(s,t)=>{
  data[3]=s;data[4]=t;enroll(0)
 })}
}
function species(role){
 let a=pack?.crew||[],j=role
 if(!data[5].length)return role
 while(a.some(b=>b.j===j))j=(j+1)%8
 return j
}
function recommend(){
 for(let i of [0,1,5,2,3,4,6,7])if(!data[5].some(b=>b[1]===i))return i
 return 0
}
function enroll(which){
 if(data[5].length>=8)return
 page('enroll',L('title'),'form')
 if(data[6])hint(W,'revise')
 let f=form(),u=add(f,'div','','jobline')
 let prev=btn(u,'prev',()=>cycle(-1)),e=add(add(u,'label',L('job')),'select','','job')
 for(let i=0;i<8;i++)e.add(new Option(L('r'+i),String(i)))
 let next=btn(u,'forward',()=>cycle(1))
 for(let b of [prev,next]){b.setAttribute('aria-label',b.textContent);b.textContent=b===prev?'‹':'›'}
 e.value=which
 let caption=add(u,'p','','jobname'),a=field(f,'nickname','name','',L('n'+data[5].length%3)),b=field(f,'thing','thing','',L('idea'))
 hint(f,'take');privacy(f);caption.setAttribute('role','status')
 function preview(){
  let i=+e.value,j=species(i),role=L('r'+i),name=a.value.length<340?clean(a.value):''
  if(!word(name,14)||flag(name,2))name=''
  let summary=role+(data[5].some(q=>q[1]===i)?'\n'+L('taken'):'')
  if(caption.textContent!==summary)caption.textContent=summary
  paper(()=>folder(lang,[],{j,role,name}),L(name?'badge':'unclaimed',{name:iso(name),role,animal:L('a'+j)}))
 }
 function cycle(d){e.value=(+e.value+8+d)%8;preview()}
 let written=add(f,'p','','badgeName');written.dir='auto'
 a.closest('label').after(written)
 let pending
 function updateBadge(){
  if(!a.isConnected)return
  written.textContent=word(clean(a.value.slice(0,340)),14)?clean(a.value.slice(0,340)):''
  preview()
 }
 e.onchange=preview
 a.addEventListener('input',()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(updateBadge)})
 updateBadge()
 let bar=row(f)
 btn(bar,'cancel',()=>data[5].length?board():about(),'plain')
 add(bar,'button',L('add'),'add').className='solid'
 f.onsubmit=ev=>{
  ev.preventDefault();if(job||away)return
  lines([[a,14,2],[b,24,3]],(name,thing)=>{
   let team=data[5],x=[...data.slice(0,5),[...team,[uid(),+e.value,name,thing,team.length?team[team.length-1][4]+1:0]],0]
   if(!valid(x))return warn('short',b)
   let why=check(x)
   if(why)return support(W,why,()=>start(true))
   data=x;authored=true;board();remember()
  })
 }
}
function roster(p){
 let d=add(p,'details');add(d,'summary',L('list'))
 for(let b of pack.crew){
  let e=add(d,'div','','');e.className='entry'
  add(e,'b',b.label);add(e,'span',b.thing).dir='auto'
 }
}
function describeTarget(p){
 add(p,'p',[L('obj',{label:L('target'),words:iso(data[3])}),L('obj',{label:L('belongs'),words:iso(data[4])})].join('\n'))
}
function board(notice=''){
 pack=script(data);page('file',L('title'))
 let n=data[5].length,room=n<8,i=recommend()
 if(!authored&&room){
  let j=species(i),role=L('r'+i)
  paper(()=>folder(lang,[],{j,name:'',role}),L('unclaimed',{role,animal:L('a'+j)}))
 }else paper(()=>folder(lang,pack.crew),L('folderAlt'))
 if(notice){set('#live',L(notice));hint(W,notice)}
 describeTarget(W)
 if(!room)hint(W,'full')
 else if(!authored)hint(W,data[6]?'landing':'invited')
 let r=row(W)
 if(n>=3)btn(r,data[6]?'watch':'go',()=>go(false),'solid','go')
 if(room)btn(r,'join',()=>enroll(i),authored||n>=3?'':'solid')
 if(n<3)hint(W,'enough')
 showTools()
 if(room)hint(M,'invite')
 roster(M)
 let q=row(M)
 btn(q,'merge',merge,'plain');btn(q,'new',fresh,'plain')
 privacy(M)
}
function merge(){
 page('merge',L('merge'),'none')
 let f=form();hint(f,'how')
 let a=field(f,'other','other','');a.dir='ltr';a.autocapitalize='none';a.spellcheck=false
 let q=row(f);btn(q,'cancel',()=>board(),'plain')
 add(q,'button',L('combine'),'combine').className='solid'
 f.onsubmit=e=>{
  e.preventDefault();if(job||away)return
  let x
  try{x=pasted(a.value)}catch{return warn('missing',a)}
  let k=check(x)
  if(k)return support(W,k,()=>{
   if(data[5].length===8)return board()
   enroll(recommend());$('#thing').value=L('biscuits')
  })
  let y=union(data,x)
  if(y==='same')return board('same')
  if(typeof y==='string')return warn(y,a)
  data=y;authored=true;board('joined');remember()
 }
}
function blocked(k){
 page('blocked',L('file'),'none')
 support(W,k,()=>start(true))
 btn(row(W),'new',fresh,'plain')
}
function go(again){
 if(!valid(data)||data[5].length<3||check(data))return
 if(!data[6]||again){
  let v=data[6]===2147483647?1:data[6]+1
  let x=[...data.slice(0,6),v]
  if(!valid(x)){set('#bad',L('short'));return}
  data=x
 }
 pack=script(data);play();remember()
}
$('#send').onclick=()=>{
 if(!job&&!away&&!isDemo&&valid(data)&&!check(data)){
  clearShare();G.send(location.origin+'/es/heist/you/#'+G.write(data),{info:I,box:B})
 }
}
function description(q){
 if(q.end)return q.end===1?L('light'):q.end===3?L('gift'):L('end1')
 if(q.wait)return L('backDown')
 if(q.meet)return L(pack.crew.every(b=>b.role===5)?'onlyRoof':'meet')
 if(q.i<0)return L('plan')
 let b=pack.crew[q.i]
 return q.use?b.label:L(b.role===5?'above':'walk',{animal:L('a'+b.j)})
}
function reading(q){
 let parts=[]
 if(q.i===-1)parts.push(L('plan'),L('hush'))
 if(q.title&&!q.use)parts.push(q.title)
 if(q.end===1)parts.push(L('light'))
 if(!q.end&&!q.use&&q.i>=0)parts.push(description(q))
 if(q.prop)parts.push(iso(q.prop))
 parts.push(q.body)
 if(q.end===1)parts.push(L('chairs'))
 if(q.end===3)parts.push(L('gift'))
 return parts.join('\n')
}
function transcript(){
 let t=[L('obj',{label:L('belongs'),words:iso(data[4])}),...pack.scenes.map(reading),L('title')]
 if(mode==='play'&&!paused)toggle()
 hush()
 let first=!$('#bigger')
 G.bigger(t.join('\n\n'))
 let b=$('#bigger');if(first)G.fit(b)
 b.setAttribute('aria-label',L('big'));set('#bigger button',L('close'))
 let p=b.querySelector('p')
 p.dir='ltr';b.removeAttribute('aria-describedby')
 p.focus({preventScroll:true});b.scrollTop=0
 b.onclose=()=>{if(!b.open){p.textContent='';refresh()}}
}
function play(){
 page('play',L('clock'),'art')
 document.body.className='night'
 age=0;current=-1;timeline=[];let t=0
 for(let q of pack.scenes){
  timeline.push(t)
  if(q.end)t+=[0,1.95,2.05,3.65][q.end]
  else t+=max(3.45,1.17+.055*G.letters(q.body+(q.prop||'')).length)
 }
 timeline.push(t)
 paused=calm.matches
 let prop=add(W,'p','','prop');prop.dir='auto'
 add(W,'p','','beat')
 let r=row(W)
 btn(r,'previous',()=>turn(-1),'plain')
 btn(r,calm.matches?'step':'pause',toggle,'solid','pause')
 btn(r,'step',()=>turn(1))
 btn(r,'read',transcript,'plain')
 btn(row(M),'return',()=>isDemo?homePage(false,lang):board(),'plain')
 scene=g=>{
  let q=pack.scenes[current]
  if(!q)return
  let dt=age-timeline[current],u=dt/(timeline[current+1]-timeline[current])
  fit(g,600,480,blue,()=>{
   if(q.end)finale(pack,calm.matches?[0,0,2.1,5][q.end]:.68*(age-timeline[timeline.length-4]))
   else plan(pack,q.i,calm.matches||q.use?1:step(0,.8,u),age,!calm.matches,!!q.use,
    q.meet?(q.wait||calm.matches?1:u):0,calm.matches?1:u,q.wait?(calm.matches?1:u):0)
  })
 }
 tick(true);last=now()
 if(on){if(calm.matches)sound();else listenStory()}
}
function listenStory(){
 last=now()
 if(mode==='play'&&!paused&&!away&&on)sound()

}
function cue(i){
 current=i
 let q=pack.scenes[i]
 document.body.className=q.end?'end':'night'
 set('h1',q.title||L('subtitle'));set('#prop',q.prop||'');set('#beat',q.body)
 alt(description(q))
 let spoken=reading(q)
 set('#live',[L('leaf',{i:i+1,n:pack.scenes.length}),q.use?iso(pack.crew[q.i].name):'',spoken].filter(Boolean).join('. ').replace(/([^\n.!?。…»”\u2069])(\u2069?)\n/g,'$1$2.\n'))
 controlsForPage()
}
function controlsForPage(){
 let final=current===pack.scenes.length-1
 $('#previous').hidden=!paused
 $('#previous').disabled=current===0
 $('#step').hidden=calm.matches||!paused
 set('#step',L(final?'finish':'step'))
 set('#pause',L(calm.matches?(final?'finish':'step'):paused?'resume':'pause'))
}
function turn(d){
 if(mode!=='play'||!paused||away||job||G.reading())return
 let i=max(0,current+d)
 if(i>=pack.scenes.length)return finish()
 stop();age=timeline[i];cue(i);draw()
 if(on&&calm.matches)sound()
 let h=$('h1')
 if(h.getBoundingClientRect().top<0)h.scrollIntoView({block:'start'})
}
function tick(force=false){
 cancelAnimationFrame(raf);raf=0
 if(away||job||mode!=='play'||G.reading())return
 let t=now()
 if(!force&&!paused){
  if(t-last<1/26){raf=requestAnimationFrame(()=>tick());return}
  if(t-last>1){paused=true;stop();controlsForPage();draw();return}
  age+=t-last
 }
 if(!force||paused||current<0||!last)last=t
 if(age>=timeline[timeline.length-1])return finish()
 if(age>=timeline[current+1])cue(current+1)
 draw()
 if(!paused)raf=requestAnimationFrame(()=>tick())
}
function toggle(){
 if(job||away||mode!=='play')return
 if(calm.matches)return turn(1)
 paused=!paused;controlsForPage()
 if(paused)stop()
 else{tick(true);listenStory()}
}
function finish(){
 page('end',L('title'),'art');document.body.className='end'
 paper(()=>finale(pack,5),L('light')+' '+L('gift'))
 let r=row(W)
 if(isDemo)btn(r,'start',()=>start(),'solid')
 else{
  showTools()
  btn(r,'return',()=>board(),'plain')
  btn(r,'second',()=>go(true),'plain')
 }
 btn(row(M),'big',transcript,'plain')
 btn(row(M),'replay',play,'plain')
}
function refresh(){if(!job&&!away){if(mode==='play')tick(true);else draw()}}
function fresh(){
 if(job||away)return
 try{history.pushState(null,'',lang?'/es/heist/':'/heist/')}catch{}
 here=location.href
 homePage(false,lang)
}
function load(){
 told='';here=location.href;job?.abort();$('#bigger[open]')?.close();on=retry=authored=isDemo=false
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage(false,location.pathname.startsWith('/es/')?1:home)
 try{data=G.read();if(!valid(data))throw Error();data[5].sort(byTurn)}catch{return homePage(true)}
 lang=data[1]
 let k=check(data)
 if(k)return blocked(k)
 board()
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();job?.abort()
 if(mode==='play'){paused=true;controlsForPage()}
},()=>{away=false;navigate();refresh()})
function preference(){
 if(mode==='play'){stop();paused=true;controlsForPage();refresh()}
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})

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
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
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
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
let engine
setTimeout(()=>{if(engine===undefined)engine=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 engine=result.ok?{lib,how:result.how}:null
}).catch(()=>{engine=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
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
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||isDemo||!valid(data)||data[5].length<3||check(data))return
 if(file)return share(file)
 let ready=prepared,x=pack
 if(engine===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
 controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  let sound=ready?.sound,blob
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(signal.aborted)return
  }
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts])
   if(signal.aborted)return
   if(pack!==x)return
   if(engine&&engine.how!=='fast'){prepared={sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(ready?.live)blob=await live(x,rec,sound,mime,signal,progress)
  else if(engine)try{
   blob=(await engine.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!ready?.live&&mime&&C.captureStream){prepared={sound,live:true};return}
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
function localize(info,field){
 new MutationObserver(()=>{
 if(!lang)return
 for(let e of [info,...info.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!field.hidden)field.setAttribute('aria-label',L('manual'))
 }).observe(info,{subtree:true,childList:true})
}
localize(I,B)
load()
fonts.then(refresh)
window.HEIST={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else movie(ctx,Number.isFinite(t)?max(0,min(seconds,t)):0,example)
}}
})()
