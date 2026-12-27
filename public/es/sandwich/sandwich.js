/* There’s one sandwich. A kitchen at ten to midnight, one light, one sandwich and somebody else in the house who’s also awake. It’s a small choosing story with forty-one endings, and nobody loses in any of them. The two people’s endings are compared by the numbers in the link; there’s nothing kept anywhere else. It isn’t about how much anybody eats: pointcast.xyz/sandwich/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=q=>document.querySelector(q),el=n=>document.createElement(n),C=$('#kitchen'),
 {PI,min,max,cos,sin,round,floor,abs,exp}=Math,T=2*PI,clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),root=es?'/es':'',
 calm=matchMedia('(prefers-reduced-motion: reduce)'),iso=s=>'\u2068'+s+'\u2069'
const table=`
title|there’s one sandwich.|queda una torta.
begin|ten to midnight. you’re in the kitchen in your socks. a thread of light under your friend’s door. one sandwich in the fridge. on the paper, {name}. twice.|faltan diez para las doce. estás en la cocina, en calcetines. por debajo de la puerta de tu amiga se cuela un hilito de luz. en el refri queda una torta. en el papel dice {name}. dos veces.
lift|lift the sandwich|levantar la torta
chair|move the chair|mover la silla
lamp|try the stove light|prender la luz
lifted|it’s warm underneath. on the shelf, in pencil, somebody has traced round it. even the bit where the string sticks out.|por debajo está tibio el paquete. alguien dibujó su contorno a lápiz en el estante. hasta la puntita del hilo.
back|put it back|dejar el paquete en su sitio
knot|loosen the knot|aflojar el nudo
hip|shut the fridge with your hip|cerrar el refri con la cadera
moved|the chair makes a noise like a chair being moved at ten to midnight. the cat takes the new stairs to the counter.|la silla hace el ruido exacto de una silla a las once cincuenta de la noche. el gato estrena la escalera a la barra.
take|take the sandwich|tomar la torta
pickle|borrow a pickle|pedir prestado un pepinillo
window|move the chair to the window|llevar la silla a la ventana
lit|the little stove light comes on. so does a goose, in the doorway. “do you want the whole house or just the people on this floor?”|prendes el foquito de la estufa. se prende también el ganso. «¿les aviso a todos o nada más a los de abajo?»
off|turn it straight back off|apagarla de inmediato
pencil|pick up the pencil|tomar el lápiz
traced|it fits the outline exactly. a mouse in shirtsleeves puts a little tick on a drawing. a wet footprint arrives beside your sock.|encaja a la primera. un ratón en mangas de camisa le pone una palomita al plano. junto a tu calcetín aparece una huella mojada.
loose|the bow comes undone. there are seven more bows underneath, in order of size. a mouse unrolls a drawing across a wet footprint.|se deshace el moño. abajo hay otros siete, de mayor a menor. un ratón extiende un plano sobre una huella mojada.
closed|in the dark, a mouse switches on a very small desk lamp. there’s a drawing underneath it. something with wet feet has walked across the ink.|a oscuras, un ratón prende la lámpara de su escritorio. sobre el plano alguien ha firmado con las patas mojadas.
up|the cat folds its paws on the counter, exactly where you were going to put it. a mouse is drawing round a wet footprint.|el gato pone las dos patas justo donde ibas a dejar la torta. un ratón calca una huella mojada.
jar|one pickle in your hand. one conspicuous vacancy in the jar. the cat looks away. a mouse measures a wet footprint in the brine.|en tu mano, un pepinillo. en el frasco, un hueco del tamaño de un pepinillo. el gato mira al techo. un ratón mide una huella en el vinagre.
sill|the cat follows the chair to the window. a very large white feather comes in. a mouse blots a wet footprint with a drawing.|el gato se muda con todo y silla a la ventana. entra una pluma blanca enorme. un ratón seca una huella con un plano.
dark|the goose whispers “never mind” up the stairs at full volume. a mouse holds a drawing up to the fridge light. one corner has webbed toes.|el ganso susurra «¡YA NADA!» a todo pulmón. un ratón mira su plano a contraluz. en una esquina le han salido dedos de pato.
beam|the goose announces a change of address for the sandwich. a mouse amends a drawing. there’s a wet footprint where the eraser ought to be.|el ganso anuncia el cambio de domicilio de la torta. el ratón corrige el plano. donde iba la goma hay una huella mojada.
lead|the pencil is warm. a mouse at your feet has been hopping up and down to write with it. his drawing has a wet footprint on it.|el lápiz está caliente. a tus pies hay un ratón que escribe a saltitos. en su plano hay una huella mojada.
plans|look at the mouse’s plans|ver los planos del ratón
prints|follow the wet footprints|seguir las huellas
draft|feel for a draft|ver por dónde entra el aire
architect|“a week’s work,” says the mouse. on the plan the bread lifts off like a roof. the stairs go all the way up to the mustard.|«me tomó una semana». el ratón levanta el techo de pan. hay tres puertas. una dice «torta», otra «sánguche» y otra «bocadillo». «las tres dan a la misma cocina».
redraw|“that was a supporting pickle.” the mouse, who’s worked on the sandwich all week, props up a corner of the drawing with his shoulder.|«ese pepinillo era de carga». el ratón lleva una semana con el plano. ahora sostiene una esquina con el hombro.
test|inspect the filling|ver qué lleva
write|use the pencil|usar el lápiz
fold|fold the drawing|doblar el plano
inspector|the footprints end at a heron in the sink. “i washed my feet,” she says. “now. did you come down here for the sandwich?”|las huellas llegan hasta una garza en el fregadero. «ya me lavé las patas. a ver. ¿bajaste por la torta?»
inspector2|a heron is drying one foot on the dish towel. the other is booked in for twelve. “did you come down here for the sandwich?”|una garza se seca una pata con el trapo. la otra tiene cita a las doce. «¿bajaste por la torta?»
truth|tell the truth|decir que sí
blame|say the goose sent you|«me mandó el ganso»
witness|call a witness|buscar testigo
inspect|two moles in little hard hats are holding up a thread. it points at the fridge. “we only came about the draft.”|dos topos con casco sostienen un hilo. apunta al refri. «a nosotros solo nos reportaron una corriente de aire».
sealed|two moles with a thread and a clipboard. the thread hangs straight down. “you’ve fixed it. could you break it again? we’ve come quite a way.”|dos topos, un hilo, una tabla. el hilo ni se mueve. «ya lo arreglaste. ¿lo puedes descomponer tantito? venimos desde muy lejos».
seal|keep the fridge shut|dejarlo cerrado
prop|wedge it wide open|dejarlo abierto
signal|test the stove switch|probar el apagador
taste|the mouse lends you a hard hat. you have to hold it on with one finger. he calls this part of the job “going inside.”|te presta un casco. te lo tienes que sujetar con un dedo. a esta parte del trabajo el ratón le dice «obra interior».
tied|the mouse ties the loose end to the spoon. “left end, right end, or shall we take the roof off?” from under the bread comes a very small “please knock.”|el ratón ata el hilo a la cucharita. «¿por la izquierda, por la derecha o quitamos el techo?». debajo del pan se oye una vocecita. «toquen antes de entrar, por favor».
left|start at the left end|por la izquierda
right|try the other end|por la derecha
middle|lift the roof off|quitar el techo
notes|the mouse tears a clean square off the plan. you have the whole back of the dining room to write on.|el ratón te da un cuadrito de papel. puedes escribir en todo el reverso del comedor.
ownpen|it’s a very good pencil. it even does the little curl of steam from the cup you haven’t made yet.|qué buen lápiz. hasta le sale el humito de la taza que todavía no te preparas.
note|write your friend a note|dejarle una nota
draw|draw what you see|hacer un dibujo
copy|copy the name down|copiar el nombre
letter|“still up?” fits nicely. the mouse licks the envelope all the way across, stopping for a glass of water halfway.|«¿sigues despierta?» cabe justo. el ratón va lamiendo el sobre de punta a punta. a medio camino pide agua.
post|slide it under the door|por debajo de la puerta
stick|stick it on the fridge|pegarlo al refri
paper|the mouse creases one edge with his thumbnail. “we can always build another kitchen. i’ve kept a copy.”|el ratón marca el doblez con la uña. «siempre podemos hacer otra cocina. tengo copia».
boat|make a boat|un barquito
plane|make a paper plane|un avioncito
water|the boat draws half an inch of water. the mouse draws the other half in pencil. all it needs now is a port.|el barco pide medio vaso de agua. el ratón le dibuja otro medio. ya solo le falta un puerto.
sink|sail to the sink|al fregadero
port|sail to the window|a la ventana
air|you fold down the wings. the mouse goes back inside for his scarf. this appears to be a scheduled flight.|doblas las alas. el ratón regresa por su bufanda. al parecer el vuelo sale a su hora.
low|fly it low|vuelo bajo
high|aim for the landing|hacia la escalera
record|“good. a fact.” the heron puts it in a saucer to keep it separate from the opinions. there are already three saucers of those.|«muy bien. un hecho». la garza lo pone en un platito para que no se mezcle con las opiniones. de esas ya lleva tres platos.
vote|ask for a vote|a votar
receipt|ask for a receipt|pedir recibo
minutes|“shall we cut the sandwich?” the heron seats everyone in order of height. she has to sit in the sink again for it to work.|«¿partimos el pan?». la garza los acomoda por estatura. para que le salgan las cuentas se tiene que volver a meter al fregadero.
aye|put up a hand|alzar la mano
count|count the chairs|contar sillas
gossip|the goose has heard this from three different people, all of them the goose. he would like to run it past you before the second edition.|el ganso ya lo confirmó con tres fuentes. las tres son él. antes de la segunda edición quiere saber tu versión.
loud|the goose is awake and delighted to have been involved from the start. he asks if he can quote you, and does.|al ganso le encanta haber participado desde el principio. «¿te puedo citar?», pregunta, y te cita antes del signo de interrogación.
correct|correct the story|corregir la nota
print|let it go to press|que se publique
press|a badger asleep on his feet has ironed the first edition flat with his dressing gown. “where shall i deliver it?” asks the goose.|un tejón que duerme de pie acaba de planchar la primera edición con la bata. «¿adónde la llevo?», pregunta el ganso.
small|just here|aquí mismo
big|the whole street|a toda la calle
slow|the tortoise saw everything. she’s on her way to say so. she left at a quarter to, allowing ten minutes for the mat.|la tortuga lo vio todo. ya viene a declarar. salió a las doce menos cuarto. calculó diez minutos para cruzar el tapete.
wait|give her nine seconds|darle nueve segundos
walk|walk beside her|ir a su lado
waiting|the tortoise has reached the fringe. it’s the long fringe. you can hum, turn the mat or sit very still with her for nine seconds.|la tortuga llegó a los flecos. justo a los largos. puedes tararear, girar el tapete o quedarte ahí, sin moverte, nueve segundos.
sing|hum her a tune|tararear
mat|turn the mat round|girar el tapete
nothing|wait nine seconds without moving|no hacer nada nueve segundos
stroll|you take one step. she suggests a rest. she has brought a folding stool for you, strapped to her upstairs.|das un paso. propone un descanso. te trajo un banquito plegable. lo lleva amarrado en la planta alta.
rest|take a seat|sentarte
pace|match her pace|ir a su paso
hush|the seal holds. you hear two things. a page turning in the pantry and the soft snoring of a dish towel.|el refri cierra bien. se oyen dos cosas. en la despensa alguien pasa una página. un trapo de cocina ronca bajito.
listen|listen at the pantry door|acercar la oreja a la despensa
towel|look under the dish towel|levantar el trapo
page|the mouse rents the bottom shelf. a stripe of lamplight comes under the door. followed by a bookmark. it has a good look at your socks.|el ratón alquila el estante de abajo. por debajo de la puerta sale una rayita de luz. luego se asoma un separador. te mira bien los calcetines.
knock|knock very softly|tocar despacito
reply|send a page back|pasar una hoja
wind|the moles’ thread stands straight out. so does the belt of a badger’s dressing gown. the badger sleeps on, quite vertical.|el hilo de los topos queda horizontal. el cinturón de la bata también. el tejón sigue durmiendo en perfecta posición vertical.
belt|tie the belt|atar la bata
follow|follow the thread|seguir el hilo
tail|at the end of the thread, a knot. at the end of the knot, a mole, leaning back with both boots on the baseboard.|al final del hilo, un nudo. al final del nudo, un topo. tiene las dos botas apoyadas en el zócalo.
pull|pull gently|jalar suave
letgo|let it out a little|darle más hilo
switch|beside the switch is a brass plate. “one flash for the house across the street. two for whoever takes out the trash.” underneath, a very small calendar.|junto al apagador hay una placa. «un destello para la casa de enfrente. dos para quien saca la basura». abajo hay un calendario diminuto.
replylight|there’s a warm thumbprint on the first switch. on the second, a pencilled arrow. the mouse has drawn it exactly the length of your thumb.|en el primer interruptor queda una huella tibia. en el segundo, una flecha a lápiz. el ratón la dibujó justo del largo de tu pulgar.
on|leave the light on|dejarla prendida
out|leave the light off|dejarla apagada
date|consult the calendar|ver el calendario
calendar|a whole page for thursday. the other six days have to share the back. someone has pinned a tiny laundry ticket to it.|el jueves tiene una hoja entera. los otros seis días se amontonan al reverso. hay un recibito de lavandería prendido con un alfiler.
laundry|collect the laundry|recoger la ropa
pin|unpin the ticket|quitar el papel
knots|the badger’s belt has a label sewn in. “if found, please return to the badger.” it’s still attached to the badger.|la etiqueta del cinturón dice «si lo encuentra, devuélvaselo al tejón». por el otro extremo sigue unido al tejón.
bow|tie a big bow|hacer moño
sendbelt|return it by air|por vía aérea
ribbon|the kettle whistles without making a sound. the cat on the counter has taken the little silver ball out of the whistle. it rolls toward the belt.|la tetera silba en silencio. el gato sacó la bolita de plata del silbato. la bolita rueda hacia el cinturón.
catch|catch the ball|atraparla
roll|let it roll|que ruede
swan|a swan glides up to the window. “you rang?” the mouse looks at the boat. “i thought that was a bell. it’s the anchor.”|un cisne se asoma a la ventana. «¿me llamaron?». el ratón mira el barco. «yo creía que era la campana. era el ancla».
ring|ring for a trip back to the sink|tocar para volver al fregadero
hand|give the swan the boat|darle el barco al cisne
shutcat|the cat got the jar out just in time. on the counter it fits a cork into the gap the pickle left. the lid rolls across the floor.|el gato alcanzó a sacar el frasco. en la barra tapa con un corcho el hueco del pepinillo. la tapa rueda por el piso.
cork|take the cork out|sacar el corcho
lid|pick up the lid|recoger la tapa
clatter|the lid gives the plate a third tap. “that’s three votes for a speech,” says the goose. the fridge keeps its mouth shut.|la tapa da el tercer toque en el plato. «tres votos a favor de un discurso», dice el ganso. el refri no abre la boca.
soundOff|sound off|sin sonido
soundOn|sound on|con sonido
retry|retry sound|reintentar sonido
play|play again|otra vez
yourTurn|your turn|te toca
album|stamp book|álbum
total|{n} of 41 in this browser.|{n} de 41 en este navegador.
complete|all forty-one. the tortoise has asked for a second book.|los cuarenta y uno. la tortuga ya pidió otro álbum.
missing|there’s room here for a swan.|aquí cabe un cisne.
missing2|one pair of socks is still at the laundry.|hay unos calcetines en la lavandería.
join|the endings you find stay in this browser on this phone. sending an ending shares its name and route, never the book.|los finales que descubres se guardan solo en este navegador de este teléfono. si mandas un final, compartes el nombre del papel y el camino. el álbum se queda aquí.
saveFail|this browser couldn’t save the stamps. they may disappear when you close this page.|este navegador no pudo guardar los sellos. si cierras la página, podrían perderse.
notfound|no. {n} · still to find|n.º {n} · por descubrir
number|no. {n} · {title}|n.º {n} · {title}
share|send it|enviar
film|as a video|en video
openMap|see the route|ver el mapa
path|footsteps show the way taken. open doors are the things nobody tried on this trip.|las huellas marcan el camino. las puertas abiertas son las opciones que quedaron para otra vuelta.
took|step {n} · {choice}|paso {n} · {choice}
other|left ajar · {choice}|sin probar · {choice}
hint|a pencil arrow points from the draft under the fridge to the stove light.|una flecha a lápiz va de la corriente de aire bajo el refri a la luz de la estufa.
thurs|the moles open on thursdays, by your clock. follow the draft to the calendar.|los topos abren los jueves, según tu reloj. sigue la corriente de aire hasta el calendario.
invite|put a name on it|ponerle un nombre
maker|whose sandwich is it?|¿de quién es la torta?
name|name on the paper · up to 14 letters|nombre en el papel · hasta 14 letras
privacy|anyone with the link can read the name and any ending and route you send. your stamp book stays in this browser on this phone.|quien tenga el enlace podrá leer el nombre y, si mandas un final, ver cómo llegaste. tu álbum se queda en este navegador, en este teléfono.
start|wrap it up|envolver
try|try it first|jugar antes de enviar
edit|change name|cambiar el nombre
ready|it says {name}. twice. send it to someone you’d trust with the kitchen.|dice {name}. dos veces. manda el enlace a alguien a quien le confiarías la cocina.
error|a name that fits on the paper, please. up to 14 letters.|un nombre que quepa en el papel. hasta 14 letras.
lost|part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
close|close|salir
large|large print|ampliar
bigger|in large letters|en letra grande
read|read aloud|leer en voz alta
stopRead|stop reading|parar la lectura
noVoice|no local voice available. here it is in large print.|no hay una voz disponible en el dispositivo. aquí está en letra grande.
copyLink|copy link|copiar
copyUrl|copy the link|copiar enlace
show|show the link|ver enlace
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
copied|link copied |enlace copiado 
use|use copy or press and hold|toca copiar o mantén el dedo encima
cancel|cancel · {n}%|parar · {n}%
save|send or save|compartir
fail|no video this time. try the link.|no salió el video. prueba con el enlace.
download|nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
movie|sandwich.mp4|torta.mp4
webm|sandwich.webm|torta.webm
recordMovie|tap to record|grabar
advance|in your socks. at 11:50.|en calcetines. a las 11:50.
poster|one sandwich.|una torta.
alt|a midnight kitchen. a parcel marked {name} in the blue fridge light. a heron in gold glasses has a pencil ready.|una cocina a medianoche. en la luz azul del refri, un paquete que dice {name}. una garza con lentes dorados tiene el lápiz listo.
altStep|back in the kitchen. {door} {light} {chair} {animal}|en la cocina. {door} {light} {chair} {animal}
cold|the fridge is open.|el refri está abierto.
warm|the fridge is shut.|el refri está cerrado.
lampOn|the stove light is on.|la luz de la estufa está prendida.
lampOff|the stove light is off.|la luz de la estufa está apagada.
cat|a cat on the counter.|un gato sobre la barra.
cat2|the cat is on the windowsill.|el gato está en la ventana.
heron|the heron holds a clipboard.|la garza lleva una tabla con pinza.
mouse|the mouse has the plans.|el ratón trae los planos.
badger|the badger sleeps standing up.|el tejón duerme de pie.
moles|two moles with hard hats.|dos topos con casco.
goose|the goose is reporting live.|el ganso transmite en vivo.
tortoise|the tortoise is on her way.|la tortuga viene en camino.
from|on the paper · {name}|en el papel · {name}
resting|the nine seconds start when you choose to wait. the clock stops if you leave.|los nueve segundos empiezan cuando eliges esperar. si sales, se para el reloj.
counting|the tortoise is counting. the clock stops if you leave.|la tortuga está contando. si sales, se para el reloj.
onHold|the tortoise has stopped the clock.|la tortuga paró el reloj.
home|pointcast|pointcast
birds|the goose has borrowed a pair of reading glasses. he wears them sideways. “comments before i go to press?”|el ganso consiguió unos lentes para leer. se los pone de lado. «¿alguna declaración de última hora?».
public|tell everybody|que se sepa
local|tell one person|a una persona
flight|the wind has caught the flight plan. the mouse puts on a pair of goggles. “in case of onions.”|el aire levanta el plan de vuelo. el ratón se pone unos lentes protectores. «por si hay cebolla».
land|land on a slipper|a la pantufla
rise|keep climbing|subir más
kitty|the cat looks down at the kitchen, then up at a window latch that’s exactly one paw away. the goose asks for an exclusive.|el gato mira la cocina. mira el seguro de la ventana, a una pata de distancia. el ganso pide la exclusiva.
catchair|let in some air|que entre aire
keep|keep the window shut|dejarla cerrada
hint13|leave the chair by the window. the swan likes boats.|deja la silla junto a la ventana. al cisne le gustan los barcos.
pictures|hide pictures|sin dibujos
showPic|show pictures|con dibujos
fresh|start over|reiniciar
shared|their ending|su final
yours|your ending|tu final
albumSend|the link shows the name, this ending and your steps. the stamp book stays on this phone.|el enlace muestra el nombre, este final y los pasos del mapa. tu álbum se queda en este teléfono.
paused|pause the nine seconds|pausar la cuenta
resume|resume the count|seguir contando
stepNo|step {n}|paso {n}
hint39|send this ending. ask them to leave the light on.|manda este final y pide que dejen la luz encendida.
again|the mouse put the clock back. he kept the drawing they left you. he calls it “{picture}.”|el ratón atrasó el reloj. guardó el dibujo que te dejaron. le puso «{picture}».
feather|on the glass, just below the swan’s signature, the mouse is practising his own.|en el vidrio, justo debajo de la firma del cisne, el ratón ensaya la suya.
duet|she’s humming the second part of a tune. you know the first.|viene tarareando la segunda voz de una canción. tú te sabes la primera.
stepMap|the tortoise’s map · {n}|mapa de la tortuga · {n}
refold|the window is shut. the mouse makes two quick folds. the boat has wings. “the fare’s the same. you don’t get the soup.”|la ventana está cerrada. el ratón le hace dos dobleces al barco y le salen alas. «cuesta lo mismo, pero no dan sopa».
popped|pop. the goose wants to know if that was a cork or the start of a speech. the closed fridge declines to comment.|¡poc! el ganso pregunta si fue un corcho o el principio de un discurso. el refri se cierra a los comentarios.
announce|give a short speech|dar un discurso
hide|keep the secret|guardar secreto
ticket|a long white thread unravels from the ticket. the moles grab the loose end. it appears to be attached to a little bit of weather.|del recibo se suelta un hilo blanco. los topos lo agarran de la punta. del otro lado hay un cachito de clima.
soundtrack|the kitchen at night|la cocina de noche
coldplans|the mouse slips his drawings under the fridge. they come out the other side neatly ironed. “i use it for maps and good shirts.”|el ratón pasa los planos por debajo del refri. salen planchaditos. «aquí hago los mapas y las camisas de los domingos».
pressplan|open the plans|ver el plano
pressnote|iron some writing paper|planchar una hoja
highplans|the architect has to stand on a sugar cube to see over the cat. “please ask the mountain to move.”|el arquitecto se sube a un terrón de azúcar. «¿le puedes pedir a la montaña que se haga tantito para allá?».
askcat|ask the mountain nicely|pedirle el favor
raise|raise the architect|subir al ratón
highmouse|from your shoulder the mouse can see his entire week’s work. “the roof lifts off. would you mind leaning over the mustard?”|desde tu hombro se ve su semana entera de trabajo. «el techo se levanta. ¿te puedes inclinar tantito hacia la mostaza?».
looseplans|one loop of string has sprung loose. the mouse ties it to his waist. “if i tug twice, pull me out. if i tug three times, send a spoon.”|el ratón se amarra el hilo a la cintura. «si doy dos jalones, me sacas. si doy tres, me pasas una cuchara».
spoon|fetch a teaspoon|traer una cucharita
rope|hold the line|sujetar el hilo
spooned|three tugs. you lower the teaspoon. up comes the mouse, sitting in it. “second floor. mustard.” he spreads out the plans on your knee.|tres jalones. bajas la cucharita. sube el ratón, sentado en ella. «segundo piso. mostaza». te extiende los planos sobre la rodilla.
hauled|two tugs. out comes the mouse, whiskers first. “i’ve found the way in.” he points to the left end. then the right. then the roof.|dos jalones. asoman los bigotes. luego el ratón. «ya sé por dónde entrar». señala la izquierda. luego la derecha. luego el techo.
inky|the heron sees the pencil. “excellent. someone to take the minutes.” she hands you a watch and points to the two minutes she’d like taken.|la garza ve tu lápiz. «qué suerte. puedes levantar el acta». te señala una hoja en el piso. «se me cayó».
give|give her the pencil|darle el lápiz
keepPen|keep it for the minutes|quedarte con él
press2|the goose already has a headline. it’s the word “goose” in very large letters. “there’s space under it if anything happens.”|el titular dice «GANSO» en letras enormes. «abajo dejé espacio por si pasa algo», explica el director. también es el ganso.
delivery|ask where it goes|preguntar adónde va
editors|call for a vote|a votación
stickto|stick to your story|no cambiar nada
ballot|the heron sets out two jars. “one for yes. one for no.” a pickle knocks on the glass from the inside.|la garza pone dos frascos en la mesa. «uno para el sí y otro para el no». un pepinillo toca el vidrio desde dentro.
free|let the pickle vote|que vote el pepinillo
jars|find chairs for the jars|buscarles sillas a los frascos
brine|“our instruments are picking up a pickle,” says one mole. the instrument is a fork. the other mole is holding a little plate.|«el aparato detecta un pepinillo», dice un topo. el aparato es un tenedor. el otro topo ya sacó un platito.
plate|tap the plate twice|dar dos toques al plato
hidep|hide the pickle behind your back|esconder el pepinillo detrás de ti
ledge|the two moles borrow the chair by the window. the cat charges them one warm spot, payable on departure.|los topos alquilan la silla de la ventana. el gato les cobra un lugar calientito. se paga al salir.
measure|measure the breeze|medir el viento
cable|follow the light cord|seguir el cable
curled|the cat has made a nest of the warm part of the counter. the heron draws a dotted line around it and adds “island.”|el gato se hizo bolita en la parte tibia de la barra. la garza le dibuja una costa. «isla con gato».
boatcat|ask the island to vote|que vote la isla
countland|count the other seats|contar los lugares
prism|the goose puts a glass of water under the stove light. a small rainbow falls across the calendar. he sends for a weather reporter. it’s him.|el ganso pone un vaso bajo el foco. cae un arcoíris en el calendario. van por el del pronóstico. regresa el mismo ganso con corbata.
glass|move the glass aside|quitar el vaso
rain|check the forecast|ver el tiempo
chairs|one of the cat’s front paws is in favor. the other hasn’t heard the question. the heron clears her throat in two languages.|una pata del gato está a favor. la otra pide que repitan la pregunta. la garza se aclara la garganta en dos idiomas.
repeat|repeat the question|repetirla
rollcall|take attendance|pasar lista
rainy|the forecast is for scattered socks, clearing by thursday. the moles open an umbrella barely big enough for one. it has two handles.|«se esperan calcetines aislados hasta el jueves». los topos abren un paraguas para uno. tiene dos mangos.
receipt2|look for a laundry ticket|buscar el recibo
thread2|pull the umbrella cord|jalar el cordón
guard|the cat steps aside by exactly the width of a mouse. the mouse checks with a ruler. just room for his whiskers. he unrolls a week’s worth of plans.|el gato deja un espacio del ancho de un ratón. el ratón saca el metro. sí, contó los bigotes. extiende los planos de toda la semana.
recorded|“i see,” says the heron. she writes down what you said, then what the goose said you said. “we’ll need the long paper.”|«ya veo». la garza apunta tu versión y la versión del ganso sobre tu versión. «tráiganme un rollo de papel».
penned|“question one. did you come down here for the sandwich?” the heron turns the sheet over. “that’s all. the other side is for doodling.”|«primera pregunta. ¿bajaste por la torta?». la garza voltea la hoja. «ya. atrás puedes dibujar lo que quieras».
quote|the goose points to your pencil. “i never said that. could you write down that i never said that? i’d like a copy.”|el ganso señala tu lápiz. «yo nunca dije eso. ¿puedes poner ahí que yo nunca dije eso? con copia para mí».
closeFridge|shut the fridge|cerrar el refri
answerHint|your turn. can you leave the stove light on?|te toca. ¿puedes dejar encendida la luz de la estufa?
a1|two cups steaming beside two triangles of bread and a little red flag.|dos tazas humeantes, dos triángulos de pan y una banderita roja.
a2|the cat inspects a tea service scaled for paws.|el gato revisa un juego de té a la medida de sus patas.
a3|a sailboat rides a wave on a slice of bread.|un velero monta una ola sobre una rebanada de pan.
a4|the mouse has the moon on a string.|el ratón tiene la luna atada con un hilo.
a5|a little red engine runs right past the mouse.|una locomotora roja pasa frente a las narices del ratón.
a6|a pickle hovers above the piano keys.|un pepinillo flota sobre las teclas del piano.
a7|the mouse studies a tomato nearly as big as his ear.|el ratón estudia un tomate casi del tamaño de su oreja.
a8|a red seal holds the envelope shut.|un sello rojo mantiene cerrado el sobre.
a9|a horseshoe magnet points straight up. the cat watches.|el imán de herradura apunta al techo. el gato lo vigila.
a10|the tortoise poses beside a blue drawing and a yellow pencil.|la tortuga posa junto a un plano azul y un lápiz amarillo.
a11|the mouse has three sheets fanned out like cards.|el ratón tiene tres hojas en abanico, como si fueran cartas.
a12|the heron meets a little boat flying a gold pennant.|la garza recibe un barquito con banderín dorado.
a13|the crowned swan looks a smaller swan in the eye.|el cisne con corona mira a los ojos a otro más chico.
a14|a red slipper with a star. the badger sleeps on.|una pantufla roja con una estrella. el tejón sigue dormido.
a15|the mouse watches a paper plane bank to the right.|el ratón mira cómo el avión de papel gira a la derecha.
a16|one paw print nearly as tall as the cat.|una huella de gato casi del tamaño del gato.
a17|the heron holds a checklist beside an enormous pencil.|la garza lleva una lista junto a un lápiz enorme.
a18|a chair tall enough for two moles, one on top of the other.|en la silla caben los dos topos, uno encima del otro.
a19|a pink receipt in two pieces. the heron checks her list.|un recibo rosa en dos partes. la garza repasa la lista.
a20|a pencil crosses out the news in red.|un lápiz tacha la noticia en rojo.
a21|two ears turn pink beside the goose.|junto al ganso se ponen rosadas dos orejas.
a22|a crescent moon makes the front page.|la luna creciente sale en primera plana.
a23|three little houses with their lights on.|tres casitas con las luces prendidas.
a24|the tortoise has drawn level with the clock.|la tortuga ya está a la altura del reloj.
a25|the tortoise looks up at two gold notes.|la tortuga alza la vista hacia dos notas doradas.
a26|a red rug with long white fringe tilts toward the tortoise.|un tapete rojo con flecos blancos se inclina hacia la tortuga.
a27|one green button and one red one, each with four holes.|un botón verde y otro rojo. cuatro agujeritos en cada uno.
a28|the tortoise admires a single blue tile.|la tortuga admira un solo mosaico azul.
a29|a drawing of a house sticks out of the rent envelope.|del sobre de la renta asoma una casita dibujada.
a30|a paper rabbit with a red nose faces the mouse.|un conejo de papel con nariz roja frente al ratón.
a31|a green pickle in a splendid black mustache.|un pepinillo verde luce un espléndido bigote negro.
a32|a little red robe beside the badger in his big one.|una batita roja junto al tejón con su bata grande.
a33|a golden bell as big as the cat’s head.|un cascabel de oro del tamaño de la cabeza del gato.
a34|a red bow to match the badger’s robe.|un moño rojo a juego con la bata del tejón.
a35|two hard hats just visible over a spool of thread.|dos cascos asoman junto a un carrete de hilo.
a36|a red and gold kite lifts two moles off the ground.|un papalote rojo y dorado levanta a dos topos del suelo.
a37|a yellow ticket with a hole punched through it.|un boleto amarillo con un agujerito.
a38|a golden bulb shines on the goose.|un foco dorado ilumina al ganso.
a39|a crescent moon on the light switch.|una luna creciente en el apagador.
a40|a striped lighthouse sends a beam each way.|un faro a rayas alumbra hacia los dos lados.
a41|a red sock and a green one, both with stars.|un calcetín rojo y otro verde. los dos tienen estrellas.
t1|still talking|todavía
e1|you slip “can’t sleep” under her door. the little strip of light grows two feet. “me neither.” at two you’re still at the kitchen table, talking over the little paper flag.|pasas una nota por debajo de su puerta. «no puedo dormir». en la rayita de luz aparecen dos pies. «yo tampoco». a las dos siguen en la mesa de la cocina, hablando. en medio, la banderita de papel.
t2|the upstairs café|el café de arriba
e2|the cat, up on the counter thanks to your chair, lifts the crust. inside, six tables set for tea. at the one by the window, a cat.|gracias a tu silla, el gato ya está arriba. levanta la orilla. hay seis mesas puestas para la merienda. en la de la ventana, un gato.
t3|the coast of bread|la costa de pan
e3|it’s an inch of sea between two slices of toast. the mouse rolls his trousers up. “we used to come here in august.”|entre los panes hay tres centímetros de mar. el ratón se arremanga el pantalón. «aquí veníamos de vacaciones. antes llegaba el agua hasta acá».
t4|the eighth bow|el octavo moño
e4|the last string runs all the way to the moon. you pull. a little butter comes off on the knife. that settles one question about the moon.|el último hilo llega hasta la luna. jalas. al cuchillo se le pega un poquito de mantequilla. una duda menos sobre la luna.
t5|the overnight train|el tren nocturno
e5|between two rows of peas a sleeper train is pulling out. the mouse runs alongside in his socks to give someone a magazine through the window.|sale un tren de entre dos filas de chícharos. el ratón corre en calcetines junto a la ventanilla. alcanzó a pasarle a alguien su revista.
t6|one spare part|la pieza que faltaba
e6|a grand piano, green, with one key missing. your pickle clicks into place. the mouse plays the bit they always leave out of happy birthday.|un piano de cola verde. falta una tecla. tu pepinillo encaja con un clic. el ratón toca la parte del cumpleaños feliz que siempre se saltan en casa.
t7|the top garden|la azotea
e7|there’s a garden under the bread. tomato plants, a deck chair, a man reading the seed packet. he takes his hat off to you. it’s a mushroom.|abajo del pan hay un jardín. tomates, una silla y un señor leyendo el sobre de las semillas. se quita el sombrero para saludarte. es un champiñón.
t8|under the door|por debajo de la puerta
e8|the envelope slides back. “yes.” then, very slowly, a whole hot water bottle comes through. she’s taken the water out to make it fit.|vuelve el sobre. «sí». luego, muy despacito, pasa una bolsa de agua caliente. para que cupiera, tu amiga le sacó el agua.
t9|north by fridge|el polo del refri
e9|the magnet is stronger than it looks. by morning the fridge has turned to face your friend’s room. so have the spoons.|el imán tiene más fuerza de la que parece. por la mañana el refri apunta al cuarto de tu amiga. las cucharas también.
t10|a very still life|naturaleza casi muerta
e10|you draw the kitchen. in the time it takes to do the tiles, the tortoise moves one square. you put a dotted line where she’s been.|dibujas la cocina. en lo que tardas con los mosaicos, la tortuga avanza uno. con una línea de puntos le haces su biografía.
t11|three copies|por triplicado
e11|twice on the paper and once in your handwriting. the mouse files the third copy under “people i know well enough to draw from memory.”|dos veces en la envoltura y otra de tu puño y letra. el ratón guarda la tercera en «gente que ya me sale sin mirar».
t12|a port of call|puerto de escala
e12|the heron lowers a ladder made of teaspoons. the mouse steps ashore, buys a postcard of the sink and sails back across the sink to post it.|la garza baja una escalera de cucharitas. el ratón desembarca, compra una postal del fregadero y vuelve a cruzarlo en barco para echarla al buzón.
t13|the swan signs for it|el cisne firma de recibido
e13|the window’s open just enough. a swan takes the boat in the very tip of its beak. on the glass, a long wet signature.|por la rendija cabe el barco. el cisne lo recoge con la puntita del pico. en el vidrio deja su firma. le sale de un solo trazo.
t14|incoming mail|correo a ras del suelo
e14|the plane slides under the badger’s slipper. in his sleep he lifts his heel, stamps the drawing and sends it on its way.|el avión se mete bajo la pantufla del tejón. sin despertarse, levanta el talón, sella el plano y lo despacha.
t15|an extra floor|un piso más
e15|the plan lands upstairs. the house takes it literally. there’s another kitchen up there now, with one sandwich in the fridge.|el plano aterriza arriba. la casa se lo toma al pie de la letra. ya hay otra cocina en el piso de arriba. en el refri queda una torta.
t16|the casting paw|voto de calidad
e16|the cat votes from the counter. both front paws. the heron measures the distance between them and allows one and a half.|desde la barra el gato levanta las dos patas. la garza mide la distancia entre una y otra. le concede voto y medio.
t17|the heron takes it to committee|la garza lo pasa a comisión
e17|a committee of one is appointed to cut the sandwich. the heron appoints a second committee to hold the other end. both elect you.|la garza nombra una comisión para partir la torta. te toca a ti. nombra otra para sujetar el otro extremo. también te toca a ti.
t18|a seat for the draft|un lugar para el aire
e18|one chair too many. the moles pull it out for the draft. the draft sits down. for the first time in years the kitchen is warm all over.|sobra una silla. los topos se la ofrecen a la corriente de aire. el aire toma asiento. por primera vez se calienta hasta la última esquina.
t19|one fact, paid in full|un hecho con recibo
e19|the heron writes “one fact” on a long pink slip. she tears off the little perforated end and gives you that too. “that’s the truth of it.”|la garza anota «un hecho» en un recibo rosa. corta el talón y te lo da también. «para que tengas la verdad completa».
t20|a small correction|fe de erratas
e20|the goose prints “i didn’t send anybody.” at the bottom he adds, in much smaller type, “i was very pleased to be asked.”|el ganso publica «yo no mandé a nadie». y al pie, en letra chiquita, «pero qué bonito que pensaran en mí».
t21|the evening edition|la edición de las once
e21|the goose goes from ear to ear whispering “i take it all back.” at the badger’s second ear he has to get a ladder.|el ganso va de oreja en oreja susurrando «retiro lo dicho». para llegar a la otra oreja del tejón tiene que ir por una escalera.
t22|a circulation of one|un solo ejemplar
e22|the goose delivers the paper to you. you turn the page. he leans over your shoulder. he hasn’t seen how it ends either.|el ganso te entrega el único ejemplar. das vuelta a la página. se asoma por encima de tu hombro. él tampoco sabe en qué acaba.
t23|news travels in socks|última hora en calcetines
e23|all down the street, little squares of yellow appear. in each one, somebody carefully unfolding a newspaper the size of a slice of cheese.|se encienden cuadritos amarillos por toda la calle. en cada uno, alguien desdobla con cuidado un periódico del tamaño de una rebanada de queso.
t24|nine seconds later|nueve segundos después
e24|the tortoise arrives. “i saw you,” she says. “you waited for me.” she unpacks two little stools. you sit together.|llega la tortuga. «sí te vi», dice. «me esperaste». saca dos banquitos. se sientan lado a lado.
t25|the long version|la versión larga
e25|you finish humming. a minute later the tortoise comes in with the harmony. you go back to the beginning to meet her.|terminas de tararear. un minuto después, la tortuga entra con la segunda voz. vuelves al principio para que canten a dúo.
t26|an express mat|el tapete exprés
e26|you turn the mat. the tortoise finds herself at the other end. she buys a return ticket immediately.|giras el tapete. la tortuga aparece del otro lado. compra de una vez el boleto de regreso.
t27|a bench with a view|una banca con vistas
e27|from the stool you can see under the fridge. a whole winter’s worth of lost buttons. the tortoise knows which coat each one came from.|desde el banco se ve bajo el refri. botones perdidos de todo un invierno. la tortuga sabe de qué abrigo salió cada uno.
t28|a record for the house|récord de la casa
e28|you cross a tile together. “personal best,” says the tortoise. she means yours.|cruzan un mosaico a la par. «nuevo récord», dice la tortuga. «¿tuyo?» «tuyo».
t29|the lodger|la renta
e29|a rent envelope comes out. it contains twelve beautiful drawings of the kitchen, one for each month. in december there’s a new pair of socks.|sale el sobre de la renta. trae doce dibujos preciosos de la cocina, uno por mes. en diciembre aparece un par de calcetines que antes no estaba.
t30|page two|página dos
e30|your page comes back with a corner turned down. you turn down the opposite corner. by breakfast the two of you have made a very good rabbit.|la hoja vuelve con una esquina doblada. doblas la otra. para la hora del desayuno, entre los dos ya hicieron un conejo bastante convincente.
t31|the perfect hiding place|a simple vista
e31|a thread from the towel tickles your thumb. the pickle in your hand now has a little mustache. the cat looks straight at it. “good evening, sir.”|un hilo del trapo te hace cosquillas en el pulgar. al pepinillo que llevas en la mano le ha salido un bigotito. el gato lo mira de frente. «buenas noches, caballero».
t32|a portable bedroom|recámara de viaje
e32|under the towel is a pocket of the badger’s dressing gown. in the pocket, a smaller dressing gown, also asleep standing up.|debajo del trapo hay un bolsillo de la bata del tejón. en el bolsillo, otra bata más chica. también duerme de pie.
t33|a bell for the cat|el cascabel
e33|from the counter the cat slips a bell onto the belt. the badger turns over in his sleep. somewhere upstairs a very small school lets out.|desde la barra el gato cuelga un cascabel del cinturón. el tejón se da vuelta sin despertar. arriba, en una escuela diminuta, ya salieron al recreo.
t34|the double knot|el nudo doble
e34|the ends meet in a perfect bow. still asleep, the badger takes a perfect bow too. you supply the applause in sign language.|le haces un moño de gala. dormido y todo, el tejón hace una reverencia de gala. le aplaudes con las manos en alto, sin hacer ruido.
t35|six inches of weather|quince centímetros de clima
e35|the moles wind the draft onto a spool. “that should do the bathroom.” they put it in a little tin marked march.|los topos enrollan el aire en un carrete. «con esto nos alcanza para el baño». lo guardan en una latita que dice marzo.
t36|a kite indoors|un papalote de interior
e36|you let out a little more thread. up goes the kite, both moles hanging on. “i can see our house!” “where?” “under your left sock.”|sueltas un poquito más de hilo. el papalote se lleva a los dos topos. «¡ya veo nuestra casa!» «¿dónde?» «debajo de tu calcetín izquierdo».
t37|open on thursdays|abrimos los jueves
e37|the ticket is for a pair of socks. yours. “thursdays only,” says a mole. he takes a tracing of your feet so you can keep walking.|el recibo es por un par de calcetines. los tuyos. «solo los jueves». el topo te calca los pies para que puedas seguir caminando.
t38|a light for the boats|luz para los barcos
e38|the stove light reaches across the water. one by one the little boats in the dish rack turn their bows toward home.|la luz de la estufa llega hasta el agua. uno por uno, los barquitos del escurridor ponen proa a casa.
t39|lights out|se apaga la luz
e39|you leave the stove light off. at the other end of the kitchen, a finger waits on the second switch. the goose raises a wing for silence. with the other he conducts the crickets.|dejas apagada la luz de la estufa. al otro lado de la cocina hay un dedo en el segundo interruptor. con un ala el ganso pide silencio. con la otra dirige a los grillos.
t40|the other half of the signal|la otra mitad de la señal
e40|one of you left the light off. the other leaves it on. across the street, a little paper boat turns in a bedroom window. between you, you’ve made a lighthouse. the goose takes the first watch.|alguien apagó la luz. tú la dejas encendida. en una ventana de enfrente, un barquito de papel da la vuelta. entre los dos hicieron un faro. el ganso pide el primer turno.
t41|thursday’s socks|los calcetines del jueves
e41|it is, at last, thursday. the moles return your socks, washed, pressed and still on your feet. they won’t say how they did the heels.|por fin es jueves. los topos te devuelven los calcetines lavados, planchados y todavía puestos. lo de los talones es secreto del oficio.
`.slice(1,-1).split('\n').map(r=>r.split('|'))
const language=es?([...(navigator.languages||[]),navigator.language].find(x=>/^es-[a-z]{2}(?:-|$)/i.test(x))||'es-MX'):'en-US'
const region=language.split('-')[1].toUpperCase()
function localWords(k,v){
 if(!es||k==='architect')return v
 const spain=region==='ES',south=['AR','CL','PE','UY'].includes(region)
 if(!spain&&!south)return v
 const item=spain?'bocadillo':'sánguche'
 v=v.replace(/\bde la torta\b/g,'del '+item).replace(/\ba la torta\b/g,'al '+item)
    .replace(/\buna torta\b/g,'un '+item).replace(/\bla torta\b/g,'el '+item)
    .replace(/^torta\./,item+'.').replace(/\bapagador\b/g,'interruptor')
 if(spain||region==='AR'||region==='UY'){
  const fridge=spain?'nevera':'heladera'
  v=v.replace(/\bdel refri\b/g,'de la '+fridge).replace(/\bal refri\b/g,'a la '+fridge)
     .replace(/\bel refri\b/g,'la '+fridge).replace(/\bla (nevera|heladera) está cerrado\b/g,'la $1 está cerrada')
     .replace(/\bla (nevera|heladera) está abierto\b/g,'la $1 está abierta')
  if(k==='seal')return 'dejarla cerrada'
  if(k==='prop')return 'dejarla abierta'
 }
 if(spain||region==='PE'){
  v=v.replace(/\bun papalote rojo y dorado\b/g,'una cometa roja y dorada')
     .replace(/\bel papalote\b/g,'la cometa').replace(/\bun papalote\b/g,'una cometa')
 }else v=v.replace(/\bpapalote\b/g,region==='CL'?'volantín':'barrilete')
 if(spain&&k==='pull')return 'tirar con cuidado'
 if(spain&&k==='thread2')return 'tirar del cordón'
 if(spain)v=v.replace(/\bla estufa\b/g,'la campana').replace(/\bprende\b/g,'enciende')
   .replace(/\bel foquito\b/g,'la luz').replace(/\bprendes\b/g,'enciendes')
   .replace(/\bprender\b/g,'encender').replace(/\bprendida(s?)\b/g,'encendida$1')
   .replace(/\bchícharos\b/g,'guisantes').replace(/\bjalas\b/g,'tiras')
   .replace(/\bjalones\b/g,'tirones')
 return v
}
const translated=table.map(([k,en,v])=>[k,en,localWords(k,v)])
const spanish=new Map(translated.map(([,en,v])=>[en,v])),words=new Map(translated.map(([k,en,v])=>[k,es?v:en]))
const say=(id,vars={})=>words.get(id).replace(/\{(\w+)\}/g,(_,k)=>vars[k])
const story=(id,name)=>say(id,{name:iso(name)}),heading=i=>say('number',{n:i,title:say('t'+i)})
if(es){
 document.documentElement.lang=language;$('#home').href='/es/hi/'
 for(let e of document.querySelectorAll('button,h1,label,a'))if(spanish.has(e.textContent))e.textContent=spanish.get(e.textContent)
 $('#link').setAttribute('aria-label',say('copyLink'))
}
// Each choice is replayed from the beginning. A saved map has no authority to set kitchen state.
function kitchen(route,signal=false,thursday=false){
 const s={door:true,light:false,chair:0,hand:'',awake:new Set(['heron']),noise:0,honest:null,
  back:false,carried:false,loose:false,missing:false,wet:false,focus:'heron',history:[],end:0}
 let node='begin'
 const change=(id,effect,next)=>[id,next,effect], path=(id,next)=>[id,next],
  take=()=>{s.carried=true;s.hand='parcel'},cat=()=>s.chair===1
 function choices(){
  switch(node){
   case 'begin':return [change('lift',take,'lifted'),change('chair',()=>{s.chair=1;s.noise++;s.awake.add('cat')},'moved'),change('lamp',()=>{s.light=true;s.awake.add('goose')},'lit')]
   case 'lifted':return [change('back',()=>{s.back=true;s.carried=false;s.hand=''},'traced'),change('knot',()=>s.loose=true,'loose'),change('hip',()=>{s.door=false;s.noise++},'closed')]
   case 'moved':return [change('take',take,'up'),change('pickle',()=>{s.hand='pickle';s.missing=true},'jar'),change('window',()=>{s.chair=2;s.noise++},'sill')]
   case 'lit':return [change('off',()=>{s.light=false;s.noise+=2},'dark'),change('take',()=>{take();s.noise+=2},'beam'),change('pencil',()=>s.hand='pencil','lead')]
   case 'traced':case 'loose':case 'closed':case 'up':case 'jar':case 'sill':case 'dark':case 'beam':case 'lead':
    return [path('plans',s.missing?'redraw':cat()?'highplans':!s.door?'coldplans':s.loose?'looseplans':'architect'),
     path('prints',s.hand==='pencil'?'inky':s.light?'inspector2':'inspector'),
     path('draft',s.missing?'brine':s.chair===2?'ledge':s.door?'inspect':'sealed')]
   case 'coldplans':return [path('pressplan','architect'),path('pressnote','notes')]
   case 'highplans':return [path('askcat','guard'),path('raise','highmouse')]
   case 'guard':return [path('test','taste'),path('write','notes')]
   case 'highmouse':return [path('test','taste'),change('fold',()=>s.hand='plan','paper')]
   case 'looseplans':return [path('spoon','spooned'),path('rope','hauled')]
   case 'hauled':return [path('left',3),path('right',4),path('middle',7)]
   case 'inky':return [change('give',()=>s.hand='','inspector2'),path('keepPen','penned')]
   case 'brine':return [change('plate',()=>s.noise+=2,'inspect'),change('hidep',()=>s.hand='hidden','inspect')]
   case 'ledge':return [path('measure','inspect'),path('cable',signal?'replylight':'switch')]
   case 'spooned':case 'architect':case 'redraw':
    return [change('test',()=>{if(!s.door)s.door=true},s.loose?'tied':'taste'),path('write',s.hand==='pencil'?'ownpen':'notes'),change('fold',()=>s.hand='plan','paper')]
   case 'taste':case 'tied':return [path('left',cat()?2:3),path('right',s.loose?4:5),path('middle',s.hand==='pickle'?6:7)]
   case 'notes':case 'ownpen':return [change('note',()=>s.hand='letter',s.back?1:'letter'),path('draw',10),path('copy',11)]
   case 'letter':return [path('post',8),path('stick',9)]
   case 'paper':return [change('boat',()=>s.hand='boat','water'),change('plane',()=>s.hand='plane',s.door?'flight':'air')]
   case 'water':return [path('sink',12),path('port',s.chair===2?'swan':'refold')]
   case 'swan':return [path('ring',12),path('hand',13)]
   case 'flight':return [path('land',14),path('rise',15)]
   case 'refold':case 'air':return [path('low',14),path('high',15)]
   case 'penned':case 'inspector':case 'inspector2':return [change('truth',()=>s.honest=true,'record'),change('blame',()=>s.honest=false,s.hand==='pencil'?'quote':s.awake.has('goose')?'loud':'gossip'),path('witness','slow')]
   case 'record':return [path('vote',cat()?'curled':s.noise>=2?'ballot':'minutes'),path('receipt',19)]
   case 'curled':return [path('boatcat','minutes'),path('countland',18)]
   case 'chairs':return [path('repeat',16),path('rollcall',18)]
   case 'ballot':return [path('free','minutes'),path('jars',18)]
   case 'minutes':return [path('aye',cat()&&s.honest?'chairs':17),path('count',18)]
   case 'quote':case 'gossip':case 'loud':return [change('correct',()=>s.honest=true,s.noise>=2?21:20),path('print',cat()?'kitty':'press2'),path('stickto',cat()?'minutes':'recorded')]
   case 'recorded':return [path('vote','minutes'),path('correct',s.noise>=2?21:20)]
   case 'press2':return [path('delivery','press'),path('editors','minutes')]
   case 'kitty':return [path('catchair','birds'),path('keep','press')]
   case 'birds':return [path('public',23),path('local',22)]
   case 'press':return [path('small',22),path('big',23)]
   case 'slow':return [path('wait','waiting'),path('walk','stroll')]
   case 'waiting':return [path('sing',25),path('mat',26),path('nothing',24)]
   case 'stroll':return [path('rest',27),path('pace',28)]
   case 'inspect':case 'sealed':return [change(s.door?'closeFridge':'seal',()=>s.door=false,s.missing?'shutcat':'hush'),change('prop',()=>s.door=true,'wind'),path('signal',s.light?'prism':signal?'replylight':'switch')]
   case 'shutcat':return [change('cork',()=>s.noise++,'popped'),path('lid',s.noise<2?'hush':'clatter')]
   case 'clatter':case 'popped':return [path('announce','birds'),path('hide',31)]
   case 'hush':return [path('listen','page'),path('towel',s.missing&&!s.door?31:32)]
   case 'page':return [path('knock',29),path('reply',30)]
   case 'wind':return [path('belt',cat()?'ribbon':'knots'),path('follow','tail')]
   case 'knots':return [path('bow',34),path('sendbelt','tail')]
   case 'ribbon':return [path('catch',34),path('roll',33)]
   case 'ticket':case 'tail':return [path('pull',35),path('letgo',36)]
   case 'prism':return [path('glass',signal?'replylight':'switch'),path('rain','rainy')]
   case 'rainy':return [path('receipt2','calendar'),path('thread2','tail')]
   case 'switch':case 'replylight':return [change('on',()=>s.light=true,signal?40:38),change('out',()=>{s.light=false;s.door=false},39),path('date','calendar')]
   case 'calendar':return [path('laundry',thursday?41:37),path('pin','ticket')]
   default:throw Error()
  }
 }
 for(let i=0;i<=route.length;i++){
  if(Number.isInteger(node)){
   if(i!==route.length)throw Error()
   s.end=node;return s
  }
  const options=choices()
  if(i===route.length){s.node=node;s.options=options;return s}
  const index=route[i],sel=options[index]
  if(!Number.isInteger(index)||!sel)throw Error()
  const [id,next,effect]=sel
  s.history.push({node,index,options:options.map(o=>o[0])})
  effect?.()
  if(id==='cork'||id==='lid')s.hand='pickle'
  if(next==='refold')s.hand='plane'
  if(i===1){s.wet=true;s.awake.add('mouse');s.focus='mouse'}
  const actor=({stickto:'heron',editors:'heron',glass:'moles',rain:'moles',signal:s.light?'goose':'moles',cork:'goose',lid:next==='clatter'?'goose':'moles',announce:'goose',prints:'heron',plans:'mouse',draft:'moles',witness:'tortoise',blame:'goose',print:'goose',prop:'badger',follow:'moles',sendbelt:'moles',pin:'moles',vote:'heron'})[id]
  if(actor){s.focus=actor;if(actor!=='badger')s.awake.add(actor)}
  if(s.noise>=2)s.awake.add('goose')
  if(i===0&&id==='lamp')s.focus='goose'
  node=next
 }
}
// Midnight enamel, tile and brass. All coordinates are in the same 800 by 560 room.
let g
const ink='#15152e',deep='#202341',cream='#fff0c8',white='#fff9e9',honey='#ffbc53',red='#db4c39',leaf='#519984',sea='#6bd5cb',blue='#395383',violet='#69527d',rust='#90443b'
function at(x=0,y=0,z=1,r=0,v=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,v)}
function up(){g.restore()}
function fill(f,b,n=3){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke()}}
function R(f,x,y,w,h,r=0,b,n){g.beginPath();if(g.roundRect&&r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);fill(f,b,n)}
function O(f,x,y,w,h=w,r=0,b,n){g.beginPath();g.ellipse(x,y,w,h,r,0,T);fill(f,b,n)}
const shapes=new Map()
function path(d){
 let p=shapes.get(d)
 if(!p){p=new Path2D('M'+d);if(shapes.size<700)shapes.set(d,p)}
 return p
}
function P(f,d,b,n=3){let p=path(d);if(f){g.fillStyle=f;g.fill(p)}if(b){g.strokeStyle=b;g.lineWidth=n;g.stroke(p)}}
const L=(d,b=ink,n=3)=>P(null,d,b,n)
function gradient(a,colors){colors.forEach((f,i)=>a.addColorStop(i/(colors.length-1),f));return a}
function grad(x,y,u,v,...f){return gradient(g.createLinearGradient(x,y,u,v),f)}
function halo(x,y,r,f){O(gradient(g.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']),x,y,r)}
function star(x,y,z,f=cream,r=0){at(x,y,z,r);P(f,'0 -1Q.1 -.07 .78 0Q.1 .07 0 1Q-.1 .07 -.78 0Q-.1 -.07 0 -1');up()}
function clip(x,y,w,h){R(null,x,y,w,h);g.clip()}
function word(t,x,y,n,w,f=ink,font='Jost,system-ui,sans-serif'){
 g.font='700 '+n+'px '+font;g.fillStyle=f;g.textAlign='center';g.textBaseline='middle';g.direction=G.way(t);g.fillText(t,x,y,w)
}
function draw(ctx,w,h,fn){
 if(!ctx)return
 g=ctx;at();g.setTransform(1,0,0,1,0,0);g.lineCap=g.lineJoin='round'
 let {width:W,height:H}=ctx.canvas,z=min(W/w,H/h)
 R(ink,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,z);clip(0,0,w,h);fn();up();up()
}
function rand(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const grain=el('canvas')
{
 grain.width=grain.height=192
 let a=grain.getContext('2d')
 if(a){let m=a.createImageData(192,192),r=rand(163)
 for(let i=0;i<m.data.length;i+=4){m.data.fill(r()>.5?255:0,i,i+3);m.data[i+3]=r()*32}
 a.putImageData(m,0,0)}
}
function paper(w,h){at(0,0,.58);R(g.createPattern(grain,'repeat'),0,0,2*w,2*h);up()}
function pattern(x,y,z,col){at(x,y,z);star(0,0,9,col);for(let i of [-1,1])for(let j of [-1,1])O(col,i*6,j*6,1.4);up()}
function clock(x,y,z){
 at(x,y,z,-.045);O(ink,2,6,43);O('#a5694a',0,0,43,43,0,ink,4);O(cream,0,0,36,36,0,'#de944b',3)
 for(let i=0;i<12;i++){at(0,0,1,T*i/12);R(rust,-1.5,-32,3,5,1);up()}
 L('-22 -13L0 0L-2 -21',ink,4);O(red,0,0,4);up()
}
function moon(x,y,z){
 at(x,y,z);halo(0,0,67,'#fff6b94f');P('#fff5bc','5 -24C-33 -20 -21 33 13 20Q24 14 25 5C6 18 -10 -5 5 -24');up()
}
function kettle(x,y,z){
 at(x,y,z)
 L('-31 -21C-45 -91 49 -96 34 -18',ink,13);L('-31 -21C-45 -91 49 -96 34 -18','#a66245',5)
 P('#cf5a35','-32 -18Q-56 -13 -61 -43L-76 -40Q-62 4 -38 8Z',ink,4)
 P(grad(-43,0,36,24,'#ffbd54','#ef6333','#9d3331','#61253a'),'-43 13Q-52 -8 -29 -37L28 -36Q51 -11 43 13Q1 22 -43 13Z',ink,4)
 O(ink,0,-38,33,6);O('#fb9350',-1,-40,28,5);O(ink,0,-46,8,6)
 L('-31 -7Q-30 -16 -23 -22',cream,6);L('-38 9Q0 14 39 9',honey,2);up()
}
function leafPair(x,y,z){
 at(x,y,z)
 for(let k of [-1,1]){at(0,0,k,0,1);P(leaf,'0 0Q-5 -35 37 -39Q33 -6 0 0Z',ink,3);L('0 0L22 -25','#a9cb70',2);up()}
 up()
}
function kitchenWall(light,upstairs){
 R(grad(0,0,800,520,'#101634','#34416a','#271f40'),0,0,800,560)
 for(let i=0;i<15;i++){R('#18204455',i*64,0,4,336);pattern(i*64+30,132,.7,'#7589aa77')}
 // A row of roofs through the sash window.
 R('#1a1732',518,-20,233,257,9,ink,6);R(grad(0,0,0,216,'#121933','#245088','#ec8e65'),530,0,205,216)
 moon(658,60,1)
 for(let i=0;i<33;i++)star(537+i*57%191,7+i*31%125,1.4+i%4,'#ffe6ab')
 for(let i=0;i<5;i++){
  at(549+i*41,156+12*sin(i*4));P('#233356','-19 4V-19H-9V-12L0 -23L23 1V57H-19Z',ink,3)
  for(let j of [-1,1])R((i===1&&upstairs||j===1&&i===3)?honey:'#0f1935',j*9-4,6,9,15,1)
  up()
 }
 R('#141b35',625,0,11,210);R('#141b35',528,105,208,9)
 for(let k of [-1,1]){
  at(632+107*k,0,-k,0,1)
  let d='-13 -9H66Q59 68 17 126Q39 150 31 210L-13 206Z'
  P('#aa4050',d,ink,4);g.clip(path(d))
  for(let i=0;i<5;i++){at(11*i,0);L('0 0Q-5 73 -31 125L0 218',i%2?'#de6b5a':'#712f4b',8);up()}
  for(let j=0;j<9;j++)for(let i=0;i<3;i++)O('#ffd9919c',6+19*i,12+j*23,2.6)
  R(honey,-5,119,32,12,3);up()
 }
 R('#84454a',495,204,275,14,5,ink,4)
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  let x=399+55*i,y=222+j*44
  R(i%2?'#46547b':'#48597f',x,y,53,42,4);pattern(x+27,y+22,1.2,'#8297ac77')
 }
 // Small pool of heat from the pilot light.
 R('#1a203c',394,344,412,124,3,ink,5)
 R('#bd7657',394,336,420,16,4,ink,5);R('#f3b46a',401,336,406,4)
 R('#334765',399,357,213,102,6,ink,4)
 for(let i=0;i<2;i++){R('#203050',406+103*i,365,96,87,4,ink,2);O(honey,478+i*69,408,6)}
 R('#586681',613,353,198,112,4,ink,4);R(ink,628,391,151,67,6)
 for(let j=0;j<4;j++)O(j===2?red:ink,642+j*40,372,11,11,0,cream,2)
 R('#453552',620,328,150,8,4,ink,4);halo(678,327,148,'#ff802465')
 kettle(690,310,1.05)
 clock(458,87,.94)
 // Range light, crock, wooden spoons.
 R('#21233b',400,176,123,22,8,ink,4)
 R(light?'#fff7bf':'#dd8849',413,195,98,5,2)
 P(grad(0,201,0,363,light?'#ffdb68a1':'#ffa95335','#f7973300'),'410 199H511L599 363H346Z')
 halo(471,224,light?236:119,light?'#ffb438ae':'#ff943577')
 for(let i=0;i<3;i++){at(462,302,1,(i-1)*.35);L('0 22V-47','#693441',10);L('0 20V-47','#ed9b50',5);O('#c87843',0,-53,10,17,0,ink,3);up()}
 R('#e5ad65',428,281,71,54,10,ink);R('#315577',423,277,80,13,5,ink);star(463,311,14,red)
 R(grad(0,464,0,560,'#1d1b38','#483755'),0,464,800,96)
 for(let i=-2;i<10;i++){at(400+(i-3)*98,465);let k=(i-3)*21;P('#17182f9e','0 0H97L'+(98+k)+' 49H'+k+'Z');g.translate(k+98,50);P('#17182f9e','0 0H120L'+(120+k)+' 55H'+k+'Z');up();i++}
}
function jar(x,y,z,f,pickles=0){
 at(x,y,z);R('#daf8f4a6',-23,-57,46,57,9,'#264265',3)
 R(f,-19,-42,38,38,6)
 for(let i=0;i<pickles;i++){at(-12+i*11,-20,1,i*.4-.4);R('#b6cf5d',-5,-18,10,31,5,'#385752',2);O('#627836',0,-9,1.8);up()}
 R(cream,-14,-28,28,15,3);star(0,-20,6,red)
 L('-17 -47V-25','#f8ffffb5',3);R('#db6044',-25,-61,50,10,3,ink,2);up()
}
function packet(x,y,z,name,r=0,loose=false){
 at(x,y,z,r)
 O('#14234688',0,47,144,17)
 let d='-139 -20L-111 -54L-90 -50L-72 -61L95 -53L119 -58L143 -11L137 34L91 48L-108 46L-145 33Z'
 P(grad(0,-55,0,47,'#fff4d5','#ffd990','#db905e'),d,'#673841',4)
 P('#f3b76e','-138 -20L-83 6L-115 33L-140 29Z');P('#fff3ca','-110 -50L-81 -23L-45 -28L-71 -56Z')
 L('-138 -15L-100 -5L-123 27M-114 37L-92 -2L-133 -14M140 -8L105 14L130 32M112 -42L97 -14','#ad6045',2)
 L('-141 6Q-4 21 138 2M-29 -57L-31 47','#9b2d30',9);L('-139 3Q-4 17 139 -1M-31 -55L-33 45','#ff6643',4)
 at(6,-3,1,-.06)
 P(cream,'-107 -20L-87 -36H103L108 32H-89L-107 19Z','#985437',3)
 L('-83 -30H97V26H-87','#da9161',1.6)
 O('#873934',-93,0,5)
 let label=name
 word(label,6,-8,37,173,'#37253a');word(label,6,16,14,170,'#903d38')
 up()
 if(!loose){L('-86 -33C-143 -85 -157 -12 -86 -33C-36 -96 -32 -30 -86 -33L-60 -17M-87 -33L-99 -7','#8f2c34',9)
 L('-86 -35C-143 -87 -157 -14 -86 -35C-36 -98 -32 -32 -86 -35L-60 -19M-87 -35L-99 -9','#fa5033',5)}
 else L('-89 -30Q-148 -69 -162 0T-194 35',red,5)
 up()
}
function fridge(s,name,open=1){
 let body=grad(80,0,413,0,'#284c68','#7fcac4','#c6f5dc','#43949c','#233b5b')
 O('#0e1028a1',230,491,226,27)
 for(let x of [112,358])R(ink,x,460,39,37,7)
 R(body,67,20,350,461,38,ink,7)
 R('#d2fff0',78,25,314,440,33);R('#244968',83,35,312,431,32,ink,4)
 if(open>0){
  R(grad(0,45,0,450,'#239aad','#9ff9f7','#80dce9','#356990'),93,45,290,408,24)
  P('#307e9a','97 68L126 90V421L97 441Z');P('#477e99','378 67L353 91V420L378 440Z')
  halo(235,114,215,'#d0ffffcb');R('#faffef',173,51,138,11,6)
  P(grad(0,50,0,287,'#eafffff0','#9dffff00'),'168 57L306 57L410 336H61Z')
  for(let y of [165,324,422]){
   P('#adeef6','98 '+y+'l27 -17h228l27 17Z','#22618b',2);R('#4d9fbe',98,y,282,10,3,ink,2);R('#e6fffc',100,y,280,3)
  }
  jar(158,162,1.21,'#468169',s.missing?2:3);jar(219,158,.97,'#c04b43')
  at(309,159,.89)
  R('#fbf2ce',-33,-75,68,78,2,blue,3);P('#ff8361','-33 -73L-19 -97H18L35 -73Z',blue);R(red,-20,-103,40,9,3,blue,2);R('#469dcc',-32,-54,66,43);star(0,-32,15);up()
  for(let i=0;i<4;i++)O(i%2?cream:'#f8b873',146+i*32,382,17,24,.2,blue,2)
  R('#5395b9',120,382,148,32,9,blue);R('#81d4d8',117,383,153,8,3)
  jar(316,414,1.13,'#d68b24')
  halo(226,263,209,'#b9ffffa8')
  if(!s.carried)packet(238,256,.9,name,-.012,s.loose)
  else{O('#18436155',235,302,115,13);L('136 298Q206 274 343 294L313 305H156Z','#28718e',3)}
  halo(255,477,227,'#54deff60')
 }
 // The hinge remains at the left edge of the door.
 at(74,24,1,0,1)
 if(open<.86){
  at(0,0,max(.02,1-open/.86),0,1)
  R(body,-5,-3,343,461,34,ink,6);R('#e2fff185',4,9,315,437,24,cream,2)
  L('4 139H333',ink,7);R(cream,261,195,25,117,12,ink,4)
  for(let j=0;j<3;j++){at(84+74*j,62+j%2*23,1,.2-j*.19);R(cream,-23,-24,54,65,4,ink);O(j===0?red:sea,0,-21,9,9,0,ink);star(2,7,12,rust);up()}
  up()
 }else{
  at(0,0,(open-.86)/.14,0,1)
  P(body,'6 6L-114 -22V500L8 450Z',ink,6);P('#40829a','-7 24L-79 13V448L-7 427Z',ink,3)
  for(let y of [137,350]){jar(-37,y,1.05,'#975d3c');R('#8fded7',-94,y-10,88,26,5,ink,3)}
  up()
 }
 up()
}
function eye(x,y,z=1,dir=-1,blink=false){
 at(x,y,z)
 if(blink)L('-12 -2Q-1 10 12 -2',ink,4)
 else{
  O(white,0,0,14,17,0,ink,3);O(ink,dir*4,2,8,11)
  O(white,dir*4-2,-3,3.4)
 }
 up()
}
function blush(x,y){O('#fa896c',x,y,11,6);L((x-5)+' '+y+'l2 -3m3 5l2 -3','#b44745',1.4)}
function foot(x,y,r=0){
 at(x,y,1,r);P('#ed8c43','5 -5Q-18 -4 -33 5L-26 10L-13 7L-8 12L5 6Z',ink,3);up()
}
function glasses(x,y,z=1){
 at(x,y,z)
 L('-68 -8L-47 -4M-7 -3Q0 -9 9 -3M49 -3L70 -9',ink,6)
 for(let i of [-1,1]){at(27*i,0);O('#c9fffe1c',0,0,22,22,0,ink,6);O(null,0,0,22,22,0,honey,3);L('-16 -6Q-13 -14 -7 -15',white,3);up()}
 up()
}
function tie(x,y,z=1){
 at(x,y,z,.12);P(red,'0 0Q-31 -25 -26 10Q-22 26 0 5Q29 25 26 -8Q25 -21 0 0Z',ink,4)
 L('-17 0L-6 3M9 1L18 -4','#ffb36d',3);O(honey,0,1,8,8,0,ink,3);up()
}
function pencil(x,y,z=1,r=0){
 at(x,y,z,r);R(honey,-5,-57,10,62,1,ink,2);R('#f77468',-5,-63,10,10,2,ink,2);P(cream,'-5 5H5L0 18Z',ink,2);O(ink,0,15,2);up()
}
function bird(kind,t){
 let h=kind==='heron',swan=kind==='swan',coat=h?'#799fc1':swan?'#fffdfa':'#ffedbf',b=sin(t*2)*2
 for(let j of [-1,1]){
  let x=j*31
  L(x+' -76L'+(x+7)+' -41L'+x+' -3',ink,9)
  L(x+' -76L'+(x+7)+' -41L'+x+' -3','#ffac42',4)
  foot(x,0,j*.08)
 }
 P(grad(-99,-100,47,-50,white,coat,h?'#476494':'#e0aa6e'),'-62 -89Q-83 -124 -32 -157Q6 -181 55 -127L109 -100L82 -98L95 -88Q7 -21 -62 -89Z',ink,5)
 at(0,b)
 let neck='-27 -122C-73 -178 38 -186 -18 -245'
 L(neck,ink,54);L(neck,h?'#add7e1':cream,45);L('-41 -122C-84 -184 19 -199 -27 -241',white,12)
 P(h?'#334e77':coat,'32 -134Q48 -160 71 -141Q85 -118 108 -122Q99 -107 70 -106Q95 -97 103 -100Q87 -82 54 -86Q59 -74 39 -70Q10 -68 0 -95Z',ink,4)
 L('36 -124Q52 -106 73 -114M32 -113Q47 -96 64 -100',h?'#799ebc':'#dab37d',4)
 if(h){
  at(-41,-104,1,.22);R('#874032',-55,-45,98,109,5,ink,5);R(cream,-48,-37,83,92,3)
  for(let y=0;y<3;y++){L('-22 '+(y*16-10)+'h41','#915745',2);L('-40 '+(y*16-12)+'l4 4l7 -9',red,3)}
  R('#516084',-28,-49,44,21,5,ink);O(honey,-6,-47,4);up()
  pencil(-11,-100,1.3,.63)
  O('#6188ae',0,-88,28,17,-.52,ink,4);L('-17 -84Q-7 -76 7 -93',ink,2)
 }
 tie(-35,-165,.97)
 at(-23,-247,1,-.12+.035*sin(t*1.4))
 if(h){
  P('#162342','-45 -25Q4 -70 68 -23Q83 -16 105 -21Q76 -6 46 -16Q81 -7 92 8Q36 1 12 -7Z',ink,4)
  L('13 -40Q40 -81 68 -63Q73 -54 66 -53',ink,5)
 }
 O(grad(-40,-45,4,51,white,h?'#e1faf2':cream,coat),0,0,64,50,.03,ink,5)
 if(h)P('#304268','-58 -23Q-32 -76 49 -35L79 -24Q26 -32 17 -19Q-4 -43 -58 -23Z',ink,3)
 if(h)P(grad(0,6,0,45,'#ffdb62','#ff8b33','#cc4529'),'-41 -4L-163 48Q-74 44 -21 27Z',ink,4)
 else P(swan?red:'#ff962f','-42 -2Q-71 4 -102 17Q-112 36 -78 38Q-28 39 -17 19Z',ink,4)
 L(h?'-149 45L-33 17':'-98 26Q-63 28 -28 17','#7f342d',2.7)
 O(ink,-48,7,4,2.4,-.4)
 eye(-32,-6,1,-1,t%5>4.85);eye(17,-5,1.09,-1,t%5>4.85)
 if(h)glasses(-7,-3,.95)
 L('-44 -26L-29 -30M7 -31Q21 -40 34 -26',ink,4);blush(35,20)
 if(swan){P(honey,'-26 -44L-31 -76L-8 -59L1 -86L14 -57L31 -73L23 -43Z',ink,4)}
 up();up()
}
function mouse(t){
 L('15 -28C120 8 110 -112 70 -80Q56 -63 78 -54',ink,11)
 L('15 -28C120 8 110 -112 70 -80Q56 -63 78 -54','#f69083',5)
 for(let j of [-1,1])O('#feae8b',j*24,-6,21,10,0,ink,4)
 O('#cf6946',0,-54,47,50,-.16,ink,4)
 P('#3f778b','-42 -60L-45 -99L-24 -103L-18 -69L17 -72L20 -103L35 -101L37 -61L49 -23Q9 2 -53 -19Z',ink,4)
 O(honey,25,-66,5)
 at(0,-135+2*sin(t*2),1,-.12)
 for(let i of [-1,1]){O('#c18b75',46*i,-33,38,41,0,ink,5);O('#ffaf95',46*i,-32,28,29)}
 P(grad(-10,-55,11,45,'#efb87b','#b67159'),'-55 -6C-46 -69 68 -71 62 1Q65 53 2 52Q-34 56 -84 10Z',ink,5)
 P('#ffe8b2','-76 17Q-32 5 -18 23Q-9 6 18 23Q33 47 0 49Q-39 47 -76 17Z')
 O(ink,-78,9,12,10);O(cream,-82,6,4);eye(-34,-6,.85);eye(12,-6,.93);glasses(-11,-4,.85);blush(35,19)
 for(let j of [-1,1]){L((j*35-16)+' 22l'+j*49+' -8M'+(j*35-16)+' 26l'+j*38+' 10',ink,2)}
 L('-30 29Q-11 47 7 25',ink,3);up()
 at(-8,-40,1,-.1);R('#426893',-61,-28,110,56,4,ink,4);R(null,-55,-23,98,45,1,sea,2);L('-34 6L-4 -15L25 6V15H-34Z M-12 14V1H3V14',white,2);up()
 pencil(47,-49,1.04,.48)
 for(let j of [-1,1])O('#f4ae83',j*48,-39,14,12,0,ink,4)
}
function mammal(kind,t){
 let cat=kind==='cat',bad=kind==='badger',coat=cat?'#de7a37':bad?'#56526c':'#574456'
 if(cat){L('29 -28Q119 8 86 -91Q76 -126 64 -92',ink,32);L('29 -28Q119 8 86 -91Q76 -126 64 -92','#ed9749',24)}
 for(let j of [-1,1])O(bad?'#c77558':coat,j*36,-5,26,11,0,ink,4)
 O(coat,0,-66,64,67,0,ink,5)
 if(bad){
  P('#913149','-49 -132L49 -132L78 -19Q34 2 -74 -15Z',ink,5)
  for(let j of [-1,1]){at(0,0,j,0,1);L('46 -112L-9 -49','#d76654',17);L('55 -99L52 -58',ink,6);up()}
  R('#e7a758',-62,-59,124,15,3,ink);L('8 -52Q-44 -70 -23 -34L11 -53L51 -27',honey,8)
 }else O(cat?cream:'#927474',0,-60,39,48)
 at(0,bad?-165:-135,1,bad?.1+.03*sin(t*2):-.05)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  if(cat){P(coat,'16 -33L52 -77Q65 -63 58 4Z',ink,5);P('#f49f83','34 -36L49 -61L54 -27Z')}
  else O(coat,46,-38,19,20,0,ink,5)
  up()
 }
 O(coat,0,0,70,53,0,ink,5)
 if(bad){
  P(cream,'-58 -26Q-18 -61 0 -53Q38 -58 58 -26L34 35L0 58L-35 42Z')
  for(let j of [-1,1])O(ink,32*j,0,16,44,j*.45)
 }else if(cat)for(let j=-1;j<=1;j++)L((j*16)+' -44l'+(-4*j)+' 16','#98472d',7)
 else{
  P('#eca634','-65 -16Q-64 -73 0 -68Q60 -74 65 -16Z',ink,5)
  R(honey,-77,-22,154,15,6,ink,4);R('#ffcb65',-10,-74,20,53,5,ink);O(cream,0,-38,16,16,0,ink,4)
 }
 for(let j of [-1,1]){
  if(bad)L((j*31-11)+' 0q12 10 22 -3',cream,4)
  else eye(j*28,2,.96,-1,t%6>5.8)
  O(cat||bad?cream:'#d29a89',j*14,27,22,15)
  for(let i of [-1,1])L((j*40)+' 27l'+(j*47)+' '+i*11,ink,2)
 }
 O(bad?ink:'#ff9584',0,20,14,9,0,ink);L('0 30Q-4 38 -15 31M0 30Q9 38 17 32',ink,3);up()
 for(let j of [-1,1])O(cat?cream:bad?'#9b4053':'#d7987a',48*j,-65,17,17,0,ink,4)
}
function turtle(){
 for(let j of [-1,1])O('#92ac58',55*j,-12,21,18,0,ink,4)
 O('#456c57',7,-64,87,65,0,ink,5)
 P('#6c9661','-34 -92L-5 -125L36 -106L43 -73L3 -51L-36 -61Z','#203b40',4)
 L('3 -51L4 -29M43 -73L84 -89M36 -106L45 -113','#1d3640',4)
 R('#dcaa4b',-79,-43,181,18,9,ink,4)
 O('#acc86d',-82,-86,51,43,0,ink,5);eye(-106,-87,.83);eye(-69,-91,.85);glasses(-87,-88,.69)
 L('-116 -67Q-103 -54 -85 -68',ink,3);blush(-52,-72)
 L('-42 -126L-26 -149H48L56 -116M-29 -141L50 -127','#ae6d43',8);L('-30 -151H48',cream,6)
}
function animal(k,x,y,z,t=1){
 at(x,y,z);O('#10122b66',0,1,100,16)
 if(k==='heron'||k==='goose'||k==='swan')bird(k,t)
 if(k==='mouse')mouse(t)
 if(k==='tortoise')turtle()
 if(k==='moles'){at(-62,-3,.73,-.08);mammal('mole',t);up();at(62,0,.67,.09);mammal('mole',t);up();L('-40 -50Q0 -31 40 -50',cream,2)}
 if(k==='cat'||k==='badger')mammal(k,t)
 up()
}
function stool(x,y,z){
 at(x,y,z)
 for(let j of [-1,1]){L(j*42+' -63l'+j*14+' 62',ink,17);L(j*42+' -63l'+j*14+' 62','#c4794b',9)}
 R('#d88c4d',-66,-78,132,24,10,ink,5);R('#f8c46c',-60,-73,120,5,3);up()
}
function wet(x,y,z=1){
 at(x,y,z,-.5,.48*z)
 P('#85cfdf99','-30 -18L-6 -10L4 -36L13 -9L33 -14L11 19L-4 23Z')
 L('-24 -13L-9 -6L3 -29','#cefffe9c',3);up()
}
function domestic(s,name,t,opening=s.door?1:0,stairs=false){
 kitchenWall(s.light,stairs)
 fridge(s,name,opening)
 if(s.chair){
  stool(s.chair===1?470:704,500,1)
  animal('cat',s.chair===1?465:635,s.chair===1?334:204,.62,t)
 }
 evidence(s)
 if(s.wet){wet(460,506,1.05);wet(545,471,.8);wet(351,548,1.16)}
 if(s.light){halo(504,208,190,'#ffc05260');star(470,212,11)}
 if(s.focus==='heron')animal('heron',651,505,1.17,t)
 else{
  if(s.awake.has('goose')&&s.focus!=='goose')animal('goose',763,317,.57,t)
  animal(s.focus,606,496,s.focus==='tortoise'?1.36:s.focus==='moles'?1.19:s.focus==='goose'?1.07:1.26,t)
 }
 if(s.awake.has('mouse')&&s.focus!=='mouse')animal('mouse',387,523,.58,t)
 if(s.focus==='heron'&&!s.wet)animal('mouse',416,523,.71,t)
 if(s.hand&&s.hand!=='hidden'){
  at(219,510,1,-.05)
  O(ink,0,90,206,91);O('#ab5c42',0,79,204,86);O('#efa754',0,62,199,70)
  if(s.carried&&s.hand!=='parcel')packet(-42,-50,.83,name,-.1,s.loose)
  if(s.hand==='parcel')packet(0,-12,1.19,name,0,s.loose)
  else if(s.hand==='pickle')gherkin(0,-4,1.04)
  else if(s.hand==='pencil')pencil(0,0,1.66,1)
  else icon(({plan:10,boat:12,plane:15,letter:8})[s.hand],0,-19,.78)
  up()
 }
 for(let [x,y,z] of [[95,213,9],[330,196,6],[427,180,5],[300,23,6],[69,432,8],[725,152,6]])star(x,y,z*(.86+.14*sin(t*2+x)))
}
// Things that stay where the last visitor left them.
function evidence(s){
 const n=s.node
 if(['minutes','chairs','curled','ballot','record','recorded','press','press2','kitty','birds','loud','quote','gossip'].includes(n)){
  at(219,147,1,-.08)
  R('#392642',-124,-92,248,189,12,ink,5);R('#bc865e',-114,-84,228,170,8)
  if(['minutes','chairs','curled','ballot','record','recorded'].includes(n)){
   for(let i=-1;i<2;i++)icon(n==='ballot'?31:19,i*68,0,.59)
   pencil(64,55,1.3,.6)
  }else{icon(22,-42,2,1.13);icon(23,48,-4,.68)}
  up()
 }
 if(['calendar','rainy','ticket','switch','replylight','prism'].includes(n)){
  at(233,152,1,.07)
  R(cream,-100,-89,200,171,10,ink,5);R(red,-100,-89,200,44,8,ink)
  for(let i of [-1,1])R(honey,61*i-6,-101,12,33,6,ink,4)
  if(n==='switch'||n==='replylight')icon(s.light?38:39,0,16,.84)
  else{icon(37,-25,16,.88);sock(50,12,-.3,leaf)}
  up()
 }
 if(['hush','page','notes','ownpen','letter','guard','highplans','highmouse','architect','redraw','coldplans','looseplans','penned','inky'].includes(n)){
  at(217,144,1,.16)
  if(n==='page'||n==='letter')icon(n==='page'?29:8,0,0,1.47)
  else icon(['notes','ownpen','inky','penned'].includes(n)?17:10,0,0,1.53)
  up()
 }
 if(['slow','stroll','waiting'].includes(n)){
  at(520,513,.77,-.026,.24);icon(26,0,0,2.1);up()
 }
 if(['wind','ribbon','tail','knots','inspect','sealed','ledge','brine'].includes(n)){
  icon(s.door?35:34,228,137,1.08)
  L(s.door?'251 145Q362 147 428 117T638 121':'256 166V382',cream,3)
 }
 if(n==='swan'){at(557,196,.48);bird('swan',1);up()}
 if(n==='sill')P(white,'483 136Q493 56 592 57L570 78L566 94Q532 129 483 136Z',ink,3)
}
function gherkin(x,y,z){
 at(x,y,z,.6);P('#a8c64f','-59 -20Q-7 5 45 -24C70 -37 90 9 54 20Q0 46 -61 16Q-85 1 -59 -20Z',ink,5)
 for(let j=0;j<7;j++)O('#5a7841',16*j-47,8*cos(j-3)+j%2*7,3)
 L('-52 -10Q-24 3 -9 0','#e9ee88',5);up()
}
function wedge(x,y,z,r=0){
 at(x,y,z,r);P('#c3743f','-61 6L9 -44L61 1V25L-38 37L-60 30Z',ink,5)
 P('#64a55c','-63 1L57 -3Q74 12 54 12L40 20L26 14L0 25L-9 17L-37 28L-61 19Z',ink,3)
 P('#ffbe62','-66 -2L7 -54Q23 -46 64 -4L59 6L-45 17L-66 9Z',ink,4)
 P('#ffefaf','-58 -4L7 -48L54 -6L-45 7Z')
 for(let i=0;i<7;i++)O('#d38143',-29+i*10,-7-(i*7%17),2.5,1.5,.4)
 up()
}
function cup(x,y,z,f){
 at(x,y,z)
 O(f,30,0,19,16,0,ink,4);O(cream,31,0,10,9,0,ink,3)
 P(f,'-32 -21H31L23 24Q-7 34 -26 24Z',ink,4);O('#663139',0,-21,31,7,0,cream,4)
 star(-3,2,11,cream);L('-11 -36q-9 -7 0 -17t0 -15M9 -40q-9 -7 0 -17',white,4);up()
}
function boat(x,y,z){
 at(x,y,z);P(red,'-63 8H62L40 35H-43Z',ink,4)
 L('0 9V-61',ink,5);P(cream,'-6 -51L-50 -1H-6ZM7 -44V-2H44Z',ink,3)
 P(honey,'0 -61H32L0 -44Z',ink)
 for(let i=0;i<3;i++){at(-52,40+11*i);L('0 0q13 -10 27 0t27 0t27 0t27 0',i===0?white:sea,5);up()}
 up()
}
function envelope(x,y,z,f=cream){
 at(x,y,z,-.13);R(f,-65,-40,130,80,6,ink,5);L('-63 37L-15 -3M64 37L14 -3',rust,3)
 P(white,'-65 -35L0 12L65 -35Z',ink,4);O(red,0,10,13,13,0,ink,3);star(0,10,8);up()
}
function pageIcon(f=cream){
 R(f,-47,-61,94,121,5,ink,5);R(red,-34,-45,68,11,3)
 for(let j=0;j<5;j++){R('#54465a',-34,-22+j*14,j===4?29:66,4,2)}
}
function sock(x,y,r=0,f=red){
 at(x,y,.84,r);P(f,'-23 -58H26L25 18Q24 53 -16 58L-53 58Q-83 45 -60 15L-20 8Z',ink,6)
 R(cream,-28,-63,59,20,5,ink,4);L('-21 -29H25',cream,7);star(2,-1,12);up()
}
function spool(){
 R(red,-36,-39,72,78,4,ink,4)
 for(let j=-3;j<=3;j++)L('-32 '+j*10+'l64 -7','#ff9884',3)
 for(let j of [-1,1])R(honey,-53,j*43-9,106,18,6,ink,4)
 L('32 14Q85 15 64 49T29 52',cream,4)
}
// A stamp is the object from the ending, redrawn at the scale of a thumbnail.
function icon(i,x,y,z){
 at(x,y,z)
 switch(i){
 case 1:wedge(-26,19,.72,-.14);wedge(35,19,.66,.18);L('31 -3V-71',ink,4);P(red,'32 -69H75L59 -56L75 -43H32Z',ink,4);break
 case 2:cup(-26,1,.92,red);cup(29,17,.84,leaf);O(honey,0,50,70,7);break
 case 3:wedge(0,35,.96);boat(0,-19,.75);break
 case 4:moon(10,-5,2.65);star(-50,-39,12);L('31 40Q-60 49 -33 81',cream,4);break
 case 5:R(red,-58,-23,116,55,8,ink,5);R(honey,-57,-48,50,52,4,ink,4);R(sea,-48,-38,32,25,2,ink);R(ink,22,-49,18,26);O(cream,38,-61,12);for(let j of [-1,1])O(blue,j*34,34,17,17,0,ink,5);break
 case 6:R(ink,-67,-30,134,80,9);for(let j=-3;j<=3;j++){R(cream,j*18-8,-23,16,67,2);R(ink,j*18+5,-23,8,31)}
 gherkin(-6,-30,.67);break
 case 7:leafPair(0,8,1.45);R('#d26946',-38,9,76,54,8,ink,5);R(honey,-45,3,90,14,4,ink);O(red,-30,-21,20,20,0,ink,3);break
 case 8:envelope(0,4,1);break
 case 9:L('-44 -38V10C-44 70 44 70 44 10V-38',ink,34);L('-44 -38V10C-44 70 44 70 44 10V-38',red,23)
 for(let j of [-1,1])R(cream,j*44-14,-56,28,27,3,ink);break
 case 10:R(blue,-57,-52,114,108,6,ink,4);L('-45 -5L0 -42L45 -5L29 -5V36H-30V-5ZM-9 33V10H10V33',cream,4);pencil(28,20,1.35,.59);break
 case 11:for(let j=-1;j<=1;j++){at(j*19,0,.81,j*.3);pageIcon();up()}break
 case 12:boat(0,0,1.06);break
 case 13:P(white,'-57 -3Q-8 17 21 6C61 -9 -5 -54 31 -65Q63 -72 62 -42L42 -32C52 -12 74 18 42 41Q-7 67 -57 -3Z',ink,5);P(red,'54 -48L76 -31L47 -36Z',ink);O(ink,44,-53,5);L('-33 11Q-3 51 27 20',blue,4);break
 case 14:P('#b64e41','-70 22Q-60 -23 17 -11L23 -40Q64 -51 64 29Q-12 60 -70 22Z',ink,5);O('#681f39',33,-15,20,13);star(-16,11,15);break
 case 15:P(white,'-73 -5L71 -58L26 54L-6 26L-28 48L-31 10Z',ink,5);P('#96c5db','-31 10L71 -58L-7 24L-28 48Z',ink);break
 case 16:O('#fa9f66',0,25,43,31,0,ink,4);for(let j of [-1,0,1])O('#ffbd7d',j*41,j?-19:-38,17,22,j*.4,ink,4);break
 case 17:at(0,0,.86,-.15);pageIcon();pencil(19,25,1.6,.59);up();break
 case 18:L('-39 -14V-53H39V-12',ink,12);L('-39 -14V-53H39V-12',honey,5);stool(0,66,.94);break
 case 19:at(0,-8,.79,.13);pageIcon('#ffb3a7');up();R('#ffb3a7',-32,50,74,17,2,ink);break
 case 20:pencil(-8,43,1.68,.65);L('-52 53H48M-12 14L34 -17M-12 -17L34 14',red,6);break
 case 21:for(let j of [-1,1])O('#ffafa5',47*j,-6,21,42,.28*j,ink,4);star(0,-3,20);break
 case 22:at(0,0,.94,-.2);pageIcon();R(blue,-34,-23,39,39);moon(-15,-4,.6);up();break
 case 23:for(let j of [-1,0,1]){at(j*43,j?14:-10,.85);R('#314867',-24,-18,48,66,3,ink,3);P(red,'-31 -17L0 -54L31 -17Z',ink,4);R(honey,-11,0,22,23);up()}break
 case 24:clock(0,0,1.43);break
 case 25:L('-26 23V-37L42 -53V13',ink,13);L('-26 -22L42 -38',cream,6);for(let j of [-1,1])O(honey,j*34-5,32-6*j,22,16,-.3,ink,4);break
 case 26:at(0,0,1,.3);for(let j=-3;j<=3;j++)L('-70 '+j*13+'h140',cream,5);R(red,-55,-49,110,98,4,ink,4);R(null,-47,-42,94,84,3,honey);star(0,0,34);up();break
 case 27:for(let j of [-1,1]){O(j===1?red:leaf,30*j,16*j,38,38,0,ink,4);O(null,j*30,j*16,29,29,0,cream);for(let a of [-1,1])for(let b of [-1,1])O(ink,30*j+a*8,16*j+b*8,5)}break
 case 28:at(0,0,1,.74);R('#7388a5',-49,-49,98,98,8,ink,4);pattern(0,0,4,cream);up();break
 case 29:envelope(0,22,.88);R(cream,-36,-63,76,65,6,ink);P(red,'-25 -28L0 -52L26 -28Z',ink);R(leaf,-19,-28,39,19);break
 case 30:for(let j of [-1,1])O(cream,26*j,-33,15,43,j*.3,ink,4);P(white,'-43 -5L23 -11L59 32L32 54L-28 54L-52 25Z',ink,4);O(ink,-25,16,5);O(red,-49,24,6);break
 case 31:gherkin(0,-5,.92);P(ink,'0 15Q-26 -7 -61 39Q-12 52 0 26Q12 52 61 39Q26 -7 0 15Z');break
 case 32:P(red,'-23 -57H22L57 -15L43 3L28 -12L38 58H-38L-28 -12L-43 3L-57 -15Z',ink,4);L('-22 -54L8 -1M21 -53L-7 1M-31 4H31',cream,7);break
 case 33:O(honey,0,-43,14,16,0,ink,4);O(honey,0,42,15,16,0,ink,4);P(honey,'-51 34C-28 8 -46 -34 0 -38C46 -34 28 8 51 34Z',ink,5);L('-34 16H34',cream,6);break
 case 34:tie(0,-10,2.3);P(red,'-11 -4L-38 53L-10 44L0 61L12 1Z',ink);break
 case 35:spool();break
 case 36:L('0 27Q61 35 25 56T-27 57',cream,4);P(red,'0 -69L55 -29L0 40L-55 -29Z',ink,4);P(honey,'0 -65V-29H-50ZM0 35V-29H50Z');break
 case 37:at(0,0,1,-.26);R(honey,-62,-34,124,68,6,ink,5);O(ink,-41,0,10);star(15,0,29,red);L('-17 -30V28',ink);up();break
 case 38:halo(0,-12,99,'#ffe985ad');O('#ffe092',0,-20,39,41,0,ink,4);R(blue,-19,13,38,36,7,ink,4);star(0,-19,28,white);break
 case 39:R(cream,-42,-59,84,118,14,ink,4);R(ink,-26,-40,52,80,7);R('#647194',-19,0,38,34,4);moon(0,-20,.57);break
 case 40:for(let j of [-1,1]){at(0,0,j,0,1);P('#ffeba1','0 -26L76 -57V-16Z');up()}
 P(cream,'-29 54L-17 -43H17L29 54Z',ink,4);P(red,'-28 44L25 19V1L-26 24ZM-15 -14H17L0 -33Z');R(honey,-24,-42,48,26,3,ink);P(red,'-30 -42L0 -69L30 -42Z',ink);break
 case 41:sock(-18,-4,.21,leaf);sock(36,3,-.22);break
 }
 up()
}
const cast='mouse cat mouse mouse mouse mouse mouse mouse cat tortoise mouse heron swan badger mouse cat heron moles heron goose goose goose goose tortoise tortoise tortoise tortoise tortoise mouse mouse cat badger cat badger moles moles moles goose goose goose moles'.split(' ')
function endingScene(s,name,t){
 let i=s.end
 kitchenWall(s.light||i===1,i===40||i===23)
 fridge(s,name,i===1||i===31||i===39||i>=2&&i<=7?0:s.door?1:0)
 R(i===39?'#111333c9':'#151536a5',0,0,800,560)
 halo(357,320,427,i===1?'#ffaf50fb':'#f8aa4a8a')
 let k=cast[i-1]
 if(i===1){
  for(let j of [-1,1]){at(395+245*j,401,1.8,j*.16);icon(14,0,0,1);up()}
 }else if(i===36){
  L('241 343Q369 375 462 241',cream,5)
  animal('moles',579,302,1.36,t)
 }else animal(k,k==='moles'?579:598,462,k==='moles'?1.36:k==='tortoise'?1.44:['heron','goose','swan'].includes(k)?1.27:1.58,t)
 P(grad(0,431,0,562,'#fead63','#a24b3c','#5d3043'),'48 426Q393 401 752 429L858 572H-58Z',ink,7)
 for(let a=0;a<9;a++){at(a*116-78,432);L('0 0L-49 140','#67344865',3);up()}
 if(i===1){
  cup(171,364,1.75,red);cup(613,365,1.75,leaf)
  O(cream,400,465,212,58,0,rust,6);icon(i,398,410,2.61)
 }else{
  O('#3a1e3a83',243,458,198,45)
  O('#f4d098',242,438,190,42,0,ink,6);O('#c57651',242,437,156,26)
  halo(243,276,236,'#ffe8a280');icon(i,241,275,2.49)
 }
 for(let j=0;j<9;j++)star(66+j*91,82+65*(1+sin(12.9*j)),5+j%4*2,cream)
}
function thumbnail(ctx,i){
 draw(ctx,180,180,()=>{
  R([blue,'#376665','#79405a','#604981'][i%4],0,0,180,180,24)
  R(null,7,7,166,166,19,'#ffe7acaa',3)
  star(21,23,7);star(160,156,7);icon(i,90,90,.94);paper(180,180)
 })
}
// No guest appears in the film. The cuff is the only identifying evidence.
function paw(x,y,z,r){
 at(x,y,z,r)
 P(grad(-44,0,0,256,'#ffbf68','#db6f3c','#883948'),'-44 296L-38 66Q-70 48 -54 4Q-47 -12 -28 -9Q-18 -33 5 -21Q27 -30 36 0Q61 -9 62 18Q66 48 37 76L52 296Z',ink,6)
 L('-28 -6L-23 21M5 -18L7 13M37 1L33 24',rust,4)
 for(let j=0;j<3;j++)L('-38 '+(74+j*26)+'l32 11l-33 1',rust,6)
 R('#236074',-56,133,112,252,16,ink,6)
 R(sea,-61,122,122,46,11,ink,5)
 for(let j=-3;j<=3;j++)L(j*15+' 128v31','#2e8787',4)
 for(let j=0;j<4;j++)pattern(j%2?22:-21,198+j*36,1.32,honey)
 up()
}
function poster(){
 drawRoom()
 function drawRoom(){
  at(451,-183,2.06);fridge(initial,'MO');up()
  R(grad(0,0,644,0,'#15142b','#262443','#211c3b','#15142b00'),0,0,650,630)
  paw(928,447,1.59,-.33)
  for(let j=0;j<13;j++)star(34+j*44,79+463*(j%2),j%3*3+4,honey)
  let [one,item]=say('poster').split(' ')
  word(one,291,210,159,471,cream,'Georgia,serif')
  word(item,303,361,140,558,honey,'Georgia,serif')
  star(602,212,17);star(1133,235,25);star(1057,281,12);paper(1200,630)
 }
}
const seconds=14,initial=kitchen([])
function movie(ctx,t,name,no){
 if(ctx.canvas.width>ctx.canvas.height)return draw(ctx,1200,630,poster)
 draw(ctx,800,1000,()=>{
  let door=ease((t-.7)/1.7),zoom=ease((t-1.9)/2.4)*(1-ease((t-6.4)/1.5)),reach=ease((t-4.1)/2.3)-ease((t-7.4)/.95)
  let z=1+1.17*zoom,X=400-(400-162*zoom)*z,Y=494-263*z
  R(grad(0,0,0,1000,'#10162e','#2c3152','#11172e'),0,0,800,1000)
  at(X,Y,z)
  R('#191d37',-3,-251,806,253)
  for(let i=0;i<10;i++)for(let j=0;j<3;j++)pattern(i*84-5,j*69-201,.73,'#393a59')
  R('#14172d',0,-18,800,22);R('#4a3c53',0,-9,800,6)
  R('#393352',573,-207,150,169,12,ink,6)
  R('#141932',591,-192,115,137,10,ink,6)
  L('649 -190V-53M594 -123H703','#423357',8)
  R('#655063',560,-57,177,13,5,ink,3)
  kitchenWall(false,t>7);fridge(initial,name,door)
  if(t>6.95)halo(597,158,140,'#ffba5488')
  paw(516-204*reach,754-439*reach,1.15,-.45)
  up()
  if(t<1.9){
   g.globalAlpha=1-ease((t-1.1)/.8);word(say('advance'),292,120,49,500,cream,'Georgia,serif');g.globalAlpha=1
  }
  if(t>=7.15){
   let u=ease((t-7.15)/.23)
   at(X,Y,z);g.translate(0,-231);g.globalAlpha=u;halo(648,119,155,'#ffbe47aa');R('#ffe8a8',593,39,111,133,9,ink,7)
   L('649 39V172M594 108H703',ink,8);star(577,65,15);star(725,144,11);up();g.globalAlpha=1
  }
  let finish=ease((t-8.6)/.68)
  if(finish){
   g.globalAlpha=finish
   R(grad(0,0,0,1000,'#161932','#373256','#151732'),0,0,800,1000)
   let f=no?heading(no):say('title')
   word(name,400,117,75,682,honey)
   if(no)icon(no,400,407,2.7+.15*ease((t-9.2)/3))
   else packet(400,400,2.16,name,-.07)
   for(let j of [-1,1]){star(400+j*294,402,23,honey);star(400+j*236,242,12)}
   let rows=G.fold(f,17,3)
   rows.forEach((r,i)=>word(r,400,766+(i-(rows.length-1)/2)*78,68,717,cream,'Georgia,serif'))
   g.globalAlpha=1
  }
  paper(800,1000)
 })
}
function soundtrack(){
 const rate=48000,b=new AudioBuffer({numberOfChannels:1,length:seconds*rate,sampleRate:rate}),a=b.getChannelData(0),r=rand(51)
 function note(t,f,d,v,to=f,air=0){
  let phase=0,wind=0
  for(let j=0,i=round(t*rate);j<d*rate&&i+j<a.length;j++){
   let x=j/rate,u=x/d
   phase+=T*(f+(to-f)*u+.8*sin(23*x))/rate
   wind+=.34*(r()*2-1-wind)
   a[i+j]+=min(1,x*170)*ease((1-u)*9)*v*exp(-4*u)*((sin(phase)+.24*sin(2.01*phase))*(1-air)+air*wind)
  }
 }
 for(let i=0;i<8;i++)note(i*.44,76,.25,.074,65,.76)
 note(.73,210,.33,.21,74,.6);note(.9,251,1.3,.045,477,.28)
 for(let i=0;i<30;i++)note(4.45+r()*2.07,1070,.065,.056,550,.95)
 for(let [t,n] of [[2.2,60],[2.68,64],[3.15,67],[3.82,74],[5,72],[6.13,71],[7,81],[7.26,76],[9,67],[9.35,71],[9.7,74],[10.17,76],[10.86,72],[11.53,64],[11.53,60],[11.53,72]]){
  let f=440*2**((n-69)/12);note(t,f,1.75,.091);note(t,f*2.005,.53,.021)
 }
 note(7,590,.085,.14,125,.25);note(7.1,149,.19,.16,77,.41)
 for(let j=0;j<a.length;j++)a[j]=Math.tanh(a[j]*1.55)*.97             // loud enough for a phone
 return b
}
let ac=null,enabled=false,retry=false,asleep=false
function badge(){
 $('#audio').textContent=say(retry?'retry':enabled?'soundOn':'soundOff')
 $('#audio').setAttribute('aria-pressed',String(enabled))
}
function hush(failed=false){
 enabled=false;retry=failed;G.close(ac);ac=null;G.loud(false);badge()
}
function pluck(n=0){
 if(!enabled||!ac||asleep)return
 let a=ac
 try{
  const before=a.currentTime
  setTimeout(()=>{
   if(ac===a&&!asleep&&(a.state!=='running'||a.currentTime<=before))hush(true)
  },1200)
  let notes=n===-1?[60,64,67,72]:[60+[0,4,7,9,12,7,4,2][n%8]]
  notes.forEach((m,i)=>{
   let o=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.15
   o.type='sine';o.frequency.value=440*2**((m-69)/12);v.gain.setValueAtTime(0,t)
   v.gain.linearRampToValueAtTime(.085,t+.011);v.gain.exponentialRampToValueAtTime(.0001,t+.71)
   o.connect(v).connect(a.destination);o.start(t);o.stop(t+.74)
  })
 }catch{hush(true)}
}
$('#audio').onclick=()=>{
 if(enabled)return hush()
 if(asleep||job)return
 try{
  G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),ran=a.state==='running'
  a.onstatechange=()=>{if(ac===a){if(a.state==='running')ran=true;else if(ran||a.state==='interrupted')hush(true)}}
  a.resume().catch(()=>{if(ac===a)hush(true)})
  enabled=true;retry=false;badge();pluck()
 }catch{hush(true)}
}
// A route is a list of button indices. Only the last route travels. The album is a set of numbers.
const box=$('#box'),panel=$('#panel'),info=$('#status'),link=$('#link'),film=$('#film'),
 base=location.origin+'/es/sandwich/you/#',sample='mo',memo=new Map(),
 set=(q,t)=>{let e=$(q);if(e.textContent!==t)e.textContent=t},
 show=(q,on)=>$(q).hidden=!on,tuple=(a,n)=>Array.isArray(a)&&a.length===n,
 number=n=>Number.isInteger(n)&&n>=1&&n<=41,clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 validName=s=>typeof s==='string'&&s.length<=512&&clean(s)===s&&G.letters(s).length<=14&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s),
 randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),v=>v.toString(16).padStart(2,'0')).join(''),
 isId=id=>typeof id==='string'&&/^[a-f0-9]{20}$/.test(id),
 collection=a=>Array.isArray(a)&&a.length<=41&&a.every((n,i)=>number(n)&&(!i||n>a[i-1])),
 sorted=a=>Array.from(a).sort((a,b)=>a-b),
 thursday=()=>new Date().getDay()===4
let visitor=0,name=sample,id,found,arrived=false,state=initial,route=[],received=false,signal=false,mode='story',here='',
 pictures=!!C.getContext('2d',{alpha:false}),screen='none',job=null,file=null,prepared=null,voice=null,timer=0,remaining=0,since=0,paused=false,
 raf=0,last=0,stored=true,turn=0
function check(a){
 if(!tuple(a,5)||![1,2].includes(a[0])||!isId(a[1])||!validName(a[2])||!collection(a[3]))throw Error()
 const legacy=a[0]===1,trail=a[4]
 if(!legacy&&a[3].length)throw Error()
 if(trail===null)return null
 if(!(tuple(trail,2)||tuple(trail,3)&&trail[2]===39))throw Error()
 let [end,r]=trail
 if(!number(end)||!Array.isArray(r)||r.length<5||r.length>8)throw Error()
 if(legacy&&(!a[3].includes(end)||trail.length===3&&!a[3].includes(39)))throw Error()
 let s=kitchen(r,trail[2]===39,end===41)
 if(trail[2]===39&&!s.history.some(h=>h.node==='replylight'))throw Error()
 if(s.end!==end)throw Error()
 return s
}
function storageKey(){return 'sandwich.1.'+id+'.'+name}
function merge(numbers=[]){
 let key=storageKey(),cached=memo.get(key)
 if(cached&&cached.name===name)for(let n of cached.ids)found.add(n)
 for(let n of numbers)found.add(n)
 try{
  let raw=localStorage.getItem(key)
  if(raw&&raw.length<5000){
   let data
   try{data=JSON.parse(raw)}catch{}
   if(tuple(data,2)&&data[0]===name&&collection(data[1]))for(let n of data[1])found.add(n)
  }
  let next=JSON.stringify([name,sorted(found)])
  if(next!==raw)localStorage.setItem(key,next)
 }catch{stored=false}
 memo.set(key,{name,ids:sorted(found)})
 set('#storage',stored?'':say('saveFail'))
 set('#tally',found.size+' / 41')
 $('#book').setAttribute('aria-label',say('album')+'. '+say('total',{n:found.size}))
}
function share(){
 if(job||asleep)return
 merge()
 let trail=state.end?[state.end,route]:null
 if(trail&&state.history.some(h=>h.node==='replylight'))trail.push(39)
 G.send(base+G.write([2,id,name,[],trail]),{info,box:link})
}
if(es)new MutationObserver(()=>{
 for(let e of [info,...info.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&spanish.has(n.data)&&spanish.get(n.data)!==n.data)n.data=spanish.get(n.data)
 if(!link.hidden)link.setAttribute('aria-label',say('link'))
}).observe(info,{childList:true,subtree:true})
function resetShare(){info.replaceChildren();link.hidden=true;link.value=''}
function clearMedia(){
 job?.abort();file=prepared=null;film.textContent=say('film');resetShare()
}
function btn(parent,text,fn,cls=''){
 let b=el('button');b.type='button';b.className=cls;b.textContent=text
 b.onclick=()=>{if(!asleep&&!job)fn()};parent.append(b);return b
}
function para(parent,text,cls=''){let p=el('p');p.className=cls;p.textContent=text;parent.append(p);return p}
function describe(){
 if(state.end)return say('a'+state.end)
 if(!route.length)return story('alt',name)
 return say('altStep',{door:say(state.door?'cold':'warm'),light:say(state.light?'lampOn':'lampOff'),chair:state.chair?say(state.chair===1?'cat':'cat2'):'',animal:say(state.focus)})
}
function paint(t=1){
 if(!pictures||asleep||job)return
 let w=10*round(min(1600,max(640,C.clientWidth*min(3,devicePixelRatio||1)))/10)
 if(C.width!==w){C.width=w;C.height=w*.7}
 let ctx=C.getContext('2d',{alpha:false})
 if(!ctx)return
 draw(ctx,800,560,()=>{
  if(state.end)endingScene(state,name,t)
  else{
   domestic(state,name,t)
   if(visitor&&!route.length&&mode==='story'){
    at(232,112,.83,-.06)
    R(cream,-95,-87,190,184,5,ink,4);icon(visitor,0,-8,.75);O(red,0,-79,9)
    word(say('t'+visitor),0,74,20,175,ink,'Georgia,serif')
    up()
   }
  }
  paper(800,560)
 })
}
function animate(ms,start=ms){
 raf=0
 if(asleep||!pictures||calm.matches||job||G.reading()||state.end)return
 if(ms-start>=4000)return
 if(ms-last>=110){last=ms;paint(1+(ms-start)/1000)}
 raf=requestAnimationFrame(t=>animate(t,start))
}
function repaint(){
 cancelAnimationFrame(raf);raf=0;paint()
 if(!calm.matches&&!asleep&&pictures&&!G.reading()&&!job&&!state.end&&mode==='story'){
  const pageTurn=turn
  raf=requestAnimationFrame(ms=>{if(pageTurn===turn){last=ms;animate(ms)}})
 }
}
calm.onchange=repaint
addEventListener('resize',repaint)
function countPause(){
 if(since){remaining=max(0,remaining-performance.now()+since);since=0}
 clearTimeout(timer)
}
function countGo(){
 if(paused||since||asleep||document.hidden||G.reading()||voice||state.node!=='waiting'||mode!=='story')return
 since=performance.now()
 timer=setTimeout(()=>{
  countPause()
  if(document.hidden||asleep||G.reading()||paused)return
  if(remaining>1)return countGo()
  choose(2,true)
 },remaining)
}
function choose(i,automatic=false){
 if(asleep||job||state.end||mode!=='story'||!state.options[i]||G.reading())return
 if(state.node==='waiting'&&i===2&&!automatic)return
 route=route.concat(i)
 state=kitchen(route,signal,thursday())
 if(state.end){found.add(state.end);merge()}
 pluck(state.end?-1:route.length+i);render()
}
function restart(){
 route=[];mode='story';received=false;state=kitchen([]);render()
}
function render(focus=true){
 turn++;stopVoice();countPause();clearMedia();paused=false
 let end=state.end,making=mode==='wrapped',opts=$('#options'),tools=$('#tools')
 opts.replaceChildren();tools.replaceChildren();show('#ending',!!end);show('#post',!!end||making)
 show('#below',!making);show('#art',true);show('#kitchen',pictures)
 $('main').classList.toggle('plain',!pictures)
 set('#head',say('title'));set('#pics',say(pictures?'pictures':'showPic'))
 set('#invite',say('invite'))
 set('#disclosure',end?say('albumSend'):making?say('privacy'):'')
 let message=making?story('ready',name):end?say('e'+end):story(state.node,name)
 let hint=''
 set('#para',message);set('#ending',end?heading(end):'')
 set('#over',end?say(received?'shared':'yours')+' · '+story('from',name):route.length?say('stepNo',{n:route.length+1}):'')
 C.setAttribute('aria-label',describe())
 if(making){
  btn(tools,say('try'),restart);btn(tools,say('edit'),()=>maker(true))
 }else if(end){
  hint=end===39?say(received?'answerHint':'hint39'):end===37?say('thurs'):say('total',{n:found.size})
  btn(tools,say(received?'yourTurn':'play'),restart)
  btn(tools,say('openMap'),map)
  btn(tools,say('album'),album)
 }else{
  if(!route.length&&visitor)hint=say('again',{picture:say('t'+visitor)})+(signal?' '+say('hint'):'')
  if(visitor===13&&state.node==='sill')hint=say('feather')
  if(visitor===25&&state.node==='slow')hint=say('duet')
  let current=turn
  state.options.forEach(([id],i)=>{
   if(id==='nothing'){
    remaining=9000;paused=true;hint=say('resting')
    let b=btn(opts,say(id),()=>{
     if(turn!==current)return
     paused=!paused
     b.textContent=say(paused?'resume':'paused')
     set('#clue',say(paused?'onHold':'counting'))
     if(paused)countPause();else countGo()
    })
   }else btn(opts,say(id),()=>{if(turn===current)choose(i)})
  })
  if(route.length)btn(tools,say('fresh'),restart)
 }
 set('#clue',hint);repaint()
 if(focus){
  let dest=end?$('#ending'):$('#para')
  dest.focus({preventScroll:true});scrollTo(0,0)
  let view=window.visualViewport,h=view?.height||innerHeight
  if(dest.getBoundingClientRect().bottom>h){
   let top=$('#over')
   if(!top.textContent||dest.getBoundingClientRect().bottom-top.getBoundingClientRect().top>h)top=dest
   top.scrollIntoView({block:'start'})
  }
 }
 countGo()
}
function returnBox(){
 resetShare();$('#post').after($('#shareBox'));screen='none';panel.replaceChildren()
}
function shut(){
 if(box.open)box.close()
 returnBox();repaint();countGo()
}
function modal(kind,title){
 stopVoice();countPause();cancelAnimationFrame(raf)
 resetShare();screen=kind;panel.replaceChildren();set('#heading',title);show('#maker',kind==='maker')
 $('#dispatch').append($('#shareBox'))
 if(!box.open)box.showModal()
 box.scrollTop=0
}
G.fit(box)
if(window.ResizeObserver)new ResizeObserver(()=>{if(box.open)box.dispatchEvent(new Event('focusin'))}).observe(box)
box.onclose=()=>{if(!box.open&&screen!=='none')shut()}
$('#close').onclick=shut
function maker(edit=false){
 if(job)return
 let a=$('#who');a.value=edit?name:'';set('#warning','');a.removeAttribute('aria-invalid')
 modal('maker',say('maker'));set('#label',say('name'));set('#privacy',say('privacy'));set('#wrap',say('start'))
 if(!matchMedia('(any-pointer:coarse)').matches)a.focus()
}
$('#invite').onclick=()=>maker()
let composing=false
$('#who').oncompositionstart=()=>{composing=true}
$('#who').oncompositionend=$('#who').onblur=()=>{composing=false}
$('#who').oninput=()=>{set('#warning','');$('#who').removeAttribute('aria-invalid')}
$('#maker').onsubmit=e=>{
 e.preventDefault()
 if(job||asleep||composing||screen!=='maker')return
 let a=$('#who'),n=clean(a.value)
 if(!validName(n)){
  set('#warning',say('error'));a.setAttribute('aria-invalid','true');a.focus()
  requestAnimationFrame(()=>{
   if(!box.open||screen!=='maker')return
   const warning=$('#warning'),height=warning.getBoundingClientRect().bottom-a.getBoundingClientRect().top
   if(height<=box.clientHeight-16)warning.scrollIntoView({block:'nearest'})
   else a.scrollIntoView({block:'start'})
  });return
 }
 shut();visitor=0;name=n;id=randomId();found=new Set();stored=true;signal=received=false
 route=[];state=kitchen([]);mode='wrapped';set('#bad','')
 let url=base+G.write([2,id,name,[],null])
 try{history.pushState(null,'',url);here=location.href}catch{}
 merge();render()
}
function map(){
 modal('map',say('stepMap',{n:state.end}))
 if(pictures){
  let a=el('canvas');a.width=800;a.height=160;a.style.width='100%';a.setAttribute('aria-hidden','true');panel.append(a)
  draw(a.getContext('2d'),800,160,()=>{
   R('#292d4a',0,0,800,160,22)
   for(let j=0;j<13;j++){
    let x=54+j*43,y=78+25*sin(j*.76)+(j%2?14:-14)
    O('#e6af6b',x,y,14,8,.32*sin(j*.61))
    for(let k=-1;k<=1;k++)O('#ffdb9c',x-18,y+k*7,3)
   }
   animal('tortoise',698,146,.83);pencil(619,119,1.85,.95);paper(800,160)
  })
 }
 para(panel,say('path'))
 let list=el('ol');panel.append(list)
 state.history.forEach(({node,options,index},j)=>{
  let li=el('li'),title=el('strong');list.append(li)
  title.textContent=say('took',{n:j+1,choice:say(options[index])})
  li.append(title);para(li,story(node,name))
  options.forEach((id,i)=>{if(i!==index)para(li,say('other',{choice:say(id)}),'door')})
 })
 para(panel,heading(state.end))
 btn(panel,say(received?'yourTurn':'play'),()=>{shut();restart()},'yolk')
}
function album(returnTo=0){
 if(job)return
 if(!number(returnTo))returnTo=0
 merge();modal('album',say('album'))
 let n=found.size
 para(panel,say(n===41?'complete':'total',{n}))
 if(n>0&&n<41){
  let hint=!found.has(13)?(n>21?'hint13':'missing'):!found.has(41)?'missing2':''
  if(hint)para(panel,say(hint))
 }
 para(panel,say(stored?'join':'saveFail'))
 let grid=el('div');grid.id='stamps';panel.append(grid)
 for(let i=1;i<=41;i++){
  let known=found.has(i),b=btn(grid,'',()=>stamp(i))
  b.disabled=!known;b.setAttribute('aria-label',known?heading(i):say('notfound',{n:i}))
  if(known&&pictures){let a=el('canvas');a.width=a.height=180;a.setAttribute('aria-hidden','true');b.append(a);thumbnail(a.getContext('2d'),i)}
  b.append(String(i))
 }
 if(returnTo){
  const tile=grid.children[returnTo-1]
  tile.focus({preventScroll:true});tile.scrollIntoView({block:'nearest'})
 }
}
function stamp(i){
 modal('stamp',heading(i))
 if(pictures){
  let a=el('canvas');a.width=900;a.height=630;a.style.width='100%';a.setAttribute('role','img');a.setAttribute('aria-label',say('a'+i));panel.append(a)
  draw(a.getContext('2d'),800,560,()=>{endingScene({...initial,end:i},name,1);paper(800,560)})
 }
 para(panel,say('e'+i));btn(panel,say('album'),()=>album(i))
 $('#heading').tabIndex=-1;$('#heading').focus({preventScroll:true})
}
$('#book').onclick=album
$('#send').onclick=share
$('#pics').onclick=()=>{
 pictures=!pictures&&!!C.getContext('2d');show('#kitchen',pictures);$('main').classList.toggle('plain',!pictures)
 set('#pics',say(pictures?'pictures':'showPic'));repaint()
}
function transcript(){
 return [route.length?'':'#head','#over','#ending','#para','#clue','#disclosure'].filter(q=>q&&$(q).getClientRects().length).map(q=>$(q).textContent).filter(Boolean).concat([...document.querySelectorAll('#options button')].map(b=>b.textContent)).join('\n\n')
}
function large(unavailable=false){
 stopVoice();countPause();G.bigger((unavailable===true?say('noVoice')+'\n\n':'')+transcript())
 let d=$('#bigger');d.setAttribute('aria-label',say('bigger'));d.querySelector('button').textContent=say('close')
 d.onclose=()=>{countGo();repaint()}
}
$('#big').onclick=large
function stopVoice(){
 if(voice){voice.cancel?.();voice=null;try{speechSynthesis.cancel()}catch{}}
 set('#voice',say('read'))
}
try{window.speechSynthesis?.getVoices()}catch{}
$('#voice').onclick=()=>{
 if(asleep||job)return
 if(voice){stopVoice();countGo();return}
 countPause()
 const q=voice={},synth=window.speechSynthesis
 let timer,limit
 function done(failed){
  if(voice!==q)return
  stopVoice()
  if(failed)large(true);else countGo()
 }
 function speak(wait){
  if(voice!==q)return
  try{
   const list=synth.getVoices(),local=list.filter(v=>v.localService&&v.lang.split(/[-_]/)[0].toLowerCase()===(es?'es':'en'))
   if(!local.length){
    if(wait&&!list.length){timer=setTimeout(()=>speak(false),650);return}
    return done(true)
   }
   let u=new SpeechSynthesisUtterance(transcript())
   u.voice=local.find(v=>v.lang.replace('_','-').toLowerCase()===language.toLowerCase())||local[0]
   u.lang=u.voice.lang;u.rate=.95
   u.onstart=()=>clearTimeout(timer)
   u.onend=()=>done(false);u.onerror=()=>done(true)
   timer=setTimeout(()=>{if(!synth.speaking)done(true)},3000)
   limit=setTimeout(()=>done(true),Math.max(60000,u.text.length*350))
   synth.speak(u)
  }catch{done(true)}
 }
 q.cancel=()=>{clearTimeout(timer);clearTimeout(limit)}
 set('#voice',say('stopRead'));speak(true)
}
// Encode offscreen. On phones without an AAC encoder the second tap starts a local recording.
const spec={width:864,height:1080,fps:30,bitrate:4100000}
let engine
const movieLib=import('/weightless/movie.js').then(async lib=>{
 let test=async sound=>{try{return (await lib.canFilm({...spec,sound})).ok}catch{return false}}
 let audio=await test({sampleRate:48000,numberOfChannels:1})
 return engine={audio,lib}
}).catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
fonts.then(repaint)
async function give(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(file!==f||asleep)return
 let a=el('a')
 try{
  const url=URL.createObjectURL(f)
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  a.href=url;a.download=f.name;document.body.append(a);a.click()
 }catch{}finally{a.remove()}
 info.textContent=say('download')
}
// A short, single-cluster WebM for browsers that offer Opus but cannot write AAC.
async function fixed(p,sound,signal,progress){
 const clock=()=>performance.now()/1000,bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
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
 let sheet=el('canvas');sheet.width=v.width;sheet.height=v.height
 let g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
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
   check();movie(g,i/30,p.name,p.end)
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
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
  let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
function record(a,q,signal,progress){
 return new Promise((resolve,reject)=>{
  let sheet=el('canvas');sheet.width=spec.width;sheet.height=spec.height
  let ctx=sheet.getContext('2d',{alpha:false}),chunks=[],rec,video,bus,finished=false,all=false,frame
  function abort(){finish(false)}
  function finish(ok){
   if(finished)return
   finished=true;cancelAnimationFrame(frame);signal.removeEventListener('abort',abort)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   for(let tr of [...(video?.getTracks()||[]),...(bus?.stream.getTracks()||[])])tr.stop()
   sheet.width=sheet.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:q.mime.split(';')[0]}));else reject()
  }
  try{
   if(signal.aborted)return abort()
   signal.addEventListener('abort',abort,{once:true})
   movie(ctx,0,q.name,q.end)
   bus=a.createMediaStreamDestination();video=sheet.captureStream(spec.fps)
   video.addTrack(bus.stream.getAudioTracks()[0])
   let src=a.createBufferSource();src.buffer=q.sound;src.connect(bus)
   rec=new MediaRecorder(video,{mimeType:q.mime,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onerror=abort;rec.onstop=()=>finish(all);rec.start()
   let zero=a.currentTime+.08
   src.start(zero)
   function tick(){
    if(finished)return
    try{
     if(a.state!=='running')return abort()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){all=true;rec.stop();return}
     movie(ctx,t,q.name,q.end);progress(t/seconds);frame=requestAnimationFrame(tick)
    }catch{abort()}
   }
   tick()
  }catch{abort()}
 })
}
film.onclick=async()=>{
 if(job)return job.abort()
 if(asleep||!state.end&&mode!=='wrapped')return
 if(file)return give(file)
 let q=prepared||{name,end:state.end},token=job=new AbortController(),{signal:stop}=token,rec,timeout
 let controls=Array.from(document.querySelectorAll('button')).filter(b=>!b.disabled&&b!==film)
 cancelAnimationFrame(raf);stopVoice();resetShare();controls.forEach(b=>b.disabled=true)
 function finish(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  film.textContent=say(file?'save':prepared?'recordMovie':'film');repaint()
 }
 stop.addEventListener('abort',finish,{once:true})
 let lastProgress=-1
 function progress(x){
  if(stop.aborted||!Number.isFinite(x)||x===lastProgress)return
  lastProgress=x
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(job===token){token.abort();info.textContent=say('fail')}},40000)
  film.textContent=say('cancel',{n:round(100*clamp(x))})
 }
 progress(0)
 try{
  let blob
  if(prepared){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(stop.aborted)return
   blob=await record(rec,q,stop,progress)
  }else{
   await Promise.all([fonts,movieLib])
   if(stop.aborted)return
   q.sound=soundtrack()
   if(engine?.audio)try{
    blob=(await engine.lib.film({...spec,seconds,signal:stop,sound:q.sound,onProgress:progress,draw:(ctx,t)=>movie(ctx,t,q.name,q.end)})).blob
   }catch{if(stop.aborted)return}
   if(stop.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder){
    try{blob=await fixed(q,q.sound,stop,progress)}catch{if(stop.aborted)return}
   }
   if(stop.aborted)return
   if(!blob?.size){
    q.mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
    if(!q.mime||!C.captureStream)throw Error()
    prepared=q;return
   }
  }
  if(stop.aborted)return
  if(!blob?.size)throw Error()
  file=new File([blob],say(blob.type.startsWith('video/webm')?'webm':'movie'),{type:blob.type})
  prepared=null
 }catch{if(!stop.aborted){prepared=null;info.textContent=say('fail')}}
 finally{finish()}
}
function load(){
 here=location.href
 clearMedia();countPause();stopVoice();if(box.open)box.close();$('#bigger[open]')?.close();returnBox()
 stored=true;set('#bad','');set('#storage','')
 visitor=0;state=initial;route=[];mode='story';received=signal=arrived=false
 let data=null
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read(),s=check(a)
   data=a;arrived=true;visitor=s?.end||0
   if(s){route=a[4][1];state=s;received=true;signal=s.end===39}
  }catch{set('#bad',say('lost'))}
 }
 if(!data){
  let k='sandwich.sample.1',v
  try{v=localStorage.getItem(k)}catch{}
  if(!isId(v)){v=randomId();try{localStorage.setItem(k,v)}catch{}}
  data=[1,v,sample,[],null]
 }
 id=data[1];name=data[2];found=new Set();merge();render(false)
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
addEventListener('storage',e=>{
 if(e.key===storageKey()){
  let before=found.size;merge()
  if(found.size!==before){
   if(screen==='album')album([...panel.querySelectorAll('#stamps button')].indexOf(document.activeElement)+1)
   if(state.end&&![37,39].includes(state.end))set('#clue',say('total',{n:found.size}))
  }
 }
})
G.nap(()=>{
 asleep=true;countPause();cancelAnimationFrame(raf);job?.abort();hush(enabled||retry);stopVoice()
},()=>{
 asleep=false;navigate();merge();repaint();countGo()
})
load()
window.SANDWICH={seconds:14,draw:(ctx,t)=>movie(ctx,max(0,min(seconds,Number(t)||0)),sample,17)}
})() 
