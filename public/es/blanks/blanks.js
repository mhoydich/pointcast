/* A possum with a typewriter, a deadline on Thursday and a word missing. Somebody gives him a noun, a noise, something that’s in the kitchen drawer, without being told what it’s for, and he reads it back to them. One person can do it, or a whole table, a slip each: those come back locked, and only the phone that started it can open them. The stories are his own. They are never about bodies, the dead, real people or brands, and if something’s really the matter he takes his glasses off and stops: pointcast.xyz/blanks/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#lamp'),I=$('#status'),B=$('#link'),W=$('#work'),R=$('#issue'),O=$('#out'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 {PI,sin,cos,round,max,min,floor,abs,exp}=Math,tau=PI*2,clip=t=>max(0,min(1,t)),E=t=>clip(t)**2*(3-2*clip(t)),
 now=()=>performance.now()/1000,seconds=12,
 table=`
title i need a word.|me falta una palabra.
home pointcast|pointcast
off effects off|sin efectos
on effects on|con efectos
retry retry sound|reintentar
resume resume|seguir
desk new story|otro cuento
alt a possum at a typewriter under a single attic bulb. a hole in the paper.|un tlacuache escribe a máquina en el desván bajo un foco. hay un hueco en la hoja.
intro quick. the issue goes to press on thursday. i’ve got the ending. i’m short a few words in the middle.|me urge. el jueves llevo la revista a la imprenta. ya escribí el final y con la cola borré lo de en medio.
pick pick a story|elige cuento
own write your own|inventa uno
play try a round here|juega aquí
shelf group desk|mi grupo
choice i won’t tell them which.|no les digo cuál.
signoff one last detail.|un detalle más.
by name or pen name · 12 letters|nombre o apodo · 12 letras
noName a name for the cover, up to 12 letters.|un nombre para la portada, hasta 12 letras.
players who gets the questions?|¿a quién le pregunto?
solo one friend · all the words|una persona · todas las palabras
team {n} friends · 2 words each|{n} personas · 2 por persona
extra i’ll do any that are left.|yo pongo las que sobren.
groupTip send one slip per friend. the link shows your name and questions. anyone with it can answer. replies are encrypted. open them here. clearing this browser’s site data can erase the key.|manda un papelito por persona. quien tenga el enlace verá tu nombre y las preguntas y podrá responder. las respuestas van cifradas. ábrelas aquí. si borras los datos del sitio, puedes perder la clave.
make invite them|invitar
back go back|volver
go send it|enviar
ready i’ll ask first and show the story later. the link includes your name and story. keep private details out.|primero pregunto y luego enseño el cuento. el enlace lleva tu nombre y el cuento. no pongas datos privados.
now play on this phone|juega aquí
custom your text · 240 letters|tu texto · 240 letras
taps tap a word to take it out. give me a question to ask instead. up to six gaps.|toca una palabra para quitarla. dime qué pregunto en su lugar. hasta seis huecos.
prompt ask for “{word}” · 60 letters|pista para «{word}» · 60 letras
tooMany six is my limit. tap a marked word to put it back.|solo caben seis. toca una palabra marcada para devolverla.
redo editing the text resets the gaps.|si editas el texto, se borran los huecos.
need tap at least one word and write a question for each gap, up to 60 letters.|toca una palabra como mínimo y escribe una pista para cada hueco, hasta 60 letras.
length write 1 to 240 letters.|escribe de 1 a 240 letras.
original From the Attic|Desde el desván
begin set the type|a imprenta
sent {name} needs a word.|a {name} le falta una palabra.
invited {name} sent slip {n}. i’ll encrypt your two words and cover name for their browser. anyone using that desk can read them and share the issue.|{name} te mandó el papelito {n}. voy a cifrar tus dos palabras y tu nombre de portada para su navegador. quien use esa mesa puede leerlos y compartir la revista.
q word {n} of {total}|palabra {n} de {total}
field make it up · 24 letters|invéntalo · 24 letras
safe skip real people, brands, body parts and secrets. i’ve got spare words if you need one.|sin gente real, marcas, partes del cuerpo ni secretos. si te atoras, me sobran palabras.
suggest i’m stuck|una pista
next next word|otra
last that’s my last word|ahí va la última
prev previous word|anterior
short one answer, up to 24 letters.|una respuesta de hasta 24 letras.
later something’s wrong|algo va mal
help i’ve put the paper away.|ya guardé la hoja.
personalPause that sounds personal. i left it out. we can pick another word or stop here.|eso suena personal. lo dejé fuera. podemos elegir otra palabra o dejarlo aquí.
listen this can wait. you don’t have to finish. you can tell someone you trust what’s happening. if you’re in immediate danger, call local emergency services now.|esto puede esperar. no hace falta terminar. puedes contarle a alguien de confianza lo que pasa. si hay peligro inmediato, llama ya a emergencias de tu zona.
say find the words|cómo decirlo
awake keep me company|hazme compañía
leave leave it here|hasta aquí
return back to my words|volver al juego
typer one moment. the ribbon’s in a knot.|un momento. se hizo un nudo en la cinta.
laugh i typed “thrusday.”|escribí «juebes».
throat ahem. who moved the keys?|ejem. ¿quién movió las teclas?
start open the issue|abrir revista
read read at my pace|a mi ritmo
all all at once|de golpe
speak phone voice|escuchar
voiceNote the phone may send words to its speech service.|el teléfono podría enviar el texto a su servicio de voz.
unheard no voice this time. you can still read along.|esta vez no hay voz. puedes leer a tu ritmo.
stop stop voice|parar voz
repeat read again|releer
nextLine next line|sigue
prevLine previous line|atrás
mast Attic Weekly|Semanario del Desván
price two buttons · one with thread|dos botones · uno con hilo
hat THE HAT FOR INDOORS|EL SOMBRERO DE CASA
advert so good at coming off, you’ll go outside just to come in again.|da tanto gusto quitárselo que vas a salir solo para volver a entrar.
print print the issue|imprimir
credits by {names}|por {names}
writer the possum|el tlacuache
film as a video|en video
record tap to record|grabar
movieNote the film shows the first blank filled in and all the cover names.|el video muestra la primera respuesta del cuento y todos los nombres de portada.
personal the finished link isn’t encrypted. anyone with it can read the story, questions, answers and names.|el enlace final no va cifrado. quien lo tenga puede leer el cuento, las preguntas, las respuestas y los nombres.
fold fold my slip|doblar
rest put the slips together|juntar papelitos
collect {n} · folded|{n} · doblado
give send slip {n}|manda el {n}
waiting your name and words are encrypted. send this link back to the person who asked.|tu nombre y tus palabras van cifrados. devuelve el enlace a quien te preguntó.
stored i opened the slip to check it and filed the encrypted copy.|abrí el papelito para revisarlo y guardé la copia cifrada.
sealed i can’t find the key here.|aquí no encuentro la clave.
recover copy the reply link. paste it into the original group on the same device and browser. if you started in your browser, leave the chat app first. if the key is gone, start a new group and send new slips.|copia el enlace de respuesta. pégalo en el grupo original, en el mismo dispositivo y navegador. si empezaste fuera del chat, vuelve ahí. si se perdió la clave, crea otro grupo y manda papelitos nuevos.
pass copy or send this slip|pasar el papelito
openFail i couldn’t open this slip. ask for the original reply link again.|no pude abrir el papelito. pide otra vez el enlace de respuesta original.
storeFail i can’t reach the saved desk. keep the reply link and try again here.|no pude acceder al grupo guardado. conserva el enlace de respuesta y vuelve a intentarlo aquí.
paste paste a reply link here|pega aquí una respuesta
add file the reply|guardar
duplicate there’s a slip in that place already.|ese lugar ya tiene papelito.
missing that slip is for another group. open its group first.|ese papelito es de otro grupo. abre ese grupo primero.
long too long for a link. you can still read or print this issue.|no cabe en un enlace. sí puedes leer o imprimir la revista.
refresh check for replies|actualizar
forget remove this group|borrar grupo
sure delete this group, its key and its replies here? save a finished link or print first. old slips will no longer open here.|¿borrar aquí el grupo, su clave y las respuestas? antes guarda el enlace final o imprime la revista. ya no podrás abrir esos papelitos aquí.
none no groups on this desk yet.|aquí aún no hay grupos.
local the key stays in this browser profile. keep its site data until you’re done.|la clave se queda en este perfil del navegador. conserva los datos del sitio hasta terminar.
volatile this group is only in this tab. paste replies here. if the tab closes or reloads, you’ll need a new group.|este grupo solo existe en esta pestaña. pega aquí las respuestas. si se cierra o se recarga, tendrás que crear otro grupo.
unable i couldn’t fold the slips here. try a different browser.|aquí no pude doblar los papelitos. prueba en otro navegador.
working folding the paper…|doblando el papel…
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
bad paste the whole reply link.|pega el enlace de respuesta completo.
full that won’t fit in a link. try shorter words.|no cabe en un enlace. prueba con palabras más cortas.
manual the link. use copy, or press and hold|el enlace. toca «copiar» o mantén el dedo sobre el enlace
box copy link|copiar
instruction use copy or press and hold|toca «copiar» o mantén presionado
show show the link|ver enlace
copyIt copy the link|copiar enlace
copied link copied |enlace copiado 
cancel cancel · {n}%|parar · {n}%
download send or save|enviar
fail no video this time. try the link.|no salió el video. prueba el enlace.
printInstead no video this time. you can still print the issue.|no salió el video. aún puedes imprimir la revista.
silent video without sound|video sin sonido
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 thursday.mp4|jueves.mp4
webm thursday.webm|jueves.webm
sign i need|me falta
sign2 a word|una palabra
sample a tapir|un tlacuache
sampleBy Pip|Pip
sampleWith Kit|Kit
loose a paper hat|un sombrero de papel
other the loose tile|la baldosa suelta
third a spoonful of fog|una cucharada de niebla
ing0 tiptoeing|caminando de puntitas
ing1 whistling|silbando
ing2 sneezing|estornudando
noun0 umbrella|paraguas
noun1 shoe|zapato
noun2 button|botón
q0 an animal, with “a” or “an”|un animal, con «un» o «una»
a0_0 a tapir|un tlacuache
a0_1 an enormous moth|una polilla enorme
a0_2 a part-time duck|un pato suplente
q1 something at the back of a drawer, with “a” or “an”|algo al fondo de un cajón, con «un» o «una»
a1_0 a spare key|una llave de nadie
a1_1 a bent teaspoon|un dedal torcido
a1_2 an old map|un mapa de la casa
q2 how many ducks are in the parade? just the number.|¿cuántos patos van en el desfile? solo el número.
a2_0 43|27
a2_1 17|17
a2_2 1,002|3 002
q3 a noise a door makes. spell it.|el ruido de una puerta, escrito
a3_0 krrree|ñiiic
a3_1 pock|clac
a3_2 hmmmm|fuuump
q4 a nickname for a missing TV remote|un apodo para el control de la tele cuando se pierde
a4_0 the clicker|el coso
a4_1 the other phone|el otro teléfono
a4_2 the volume|el sube y baja
q5 a compliment you’d give a horse|un cumplido para un caballo
a5_0 very tidy parking|qué elegancia al frenar
a5_1 nice work on that hill|qué bien subes
a5_2 you can really count|sabes contar muy bien
q6 what’s in your left pocket? say it like “some sand.”|¿qué traes en el bolsillo izquierdo? por ejemplo, «pura arena».
a6_0 a folded napkin|un papelito
a6_1 some gravel|pura arena
a6_2 a smaller pocket|otro bolsillo
q7 where would you hide a tuba? start with “in,” “on” or “under.”|¿dónde esconderías una tuba? empieza con «en» o «debajo de».
a7_0 under the good rug|debajo del tapete
a7_1 in a trombone|en un trombón
a7_2 on the top shelf|en la alacena
q8 a flavor you’d put on a menu in very small letters|un sabor que pondrías en letra chiquita en el menú
a8_0 warm cucumber|pepino tibio
a8_1 onion and mint|cebolla con menta
a8_2 toast crumbs|pan tostado
q9 what do you say when you’re late? five words or fewer.|¿qué dices al llegar tarde? en pocas palabras.
a9_0 the stairs moved|se movió la escalera
a9_1 I brought bread|traje pan
a9_2 I followed a bee|seguí a una abeja
q10 an oddly precise time of day|una hora sospechosamente exacta
a10_0 4:07|4:07
a10_1 9:13|9:10
a10_2 11:59|11:59 y un poquito
q11 something from a messy toolbox, with “a” or “an”|algo de una caja de herramientas, con «un» o «una»
a11_0 a tiny level|un nivel diminuto
a11_1 a pencil stub|un lápiz mordido
a11_2 a rubber mallet|un martillo de goma
q12 a weather forecast in two or three words|el pronóstico del tiempo en tres palabras
a12_0 patchy thunder|lluvia de lado
a12_1 very local fog|niebla muy local
a12_2 probably Tuesday|tal vez martes
q13 a warning you’d put on a very short fence|un aviso para una cerca bajita
a13_0 mind the peas|cuidado con las peras
a13_1 no diving|no saltar
a13_2 still growing|todavía crezco
q14 a name for a boat in a cartoon you just made up|¿cómo se llama el barco de una caricatura que acabas de inventar?
a14_0 The Damp Biscuit|La Galleta Mojada
a14_1 Nearly There|Ya Merito
a14_2 The Other Way|Por Acá No
q15 what’s in the picnic basket? say it like “a pear.”|¿qué llevas al día de campo? por ejemplo, «una pera».
a15_0 a thermos|un termo
a15_1 six hard pears|seis peras duras
a15_2 a folding piano|un piano plegable
q16 a thing too small to wrap, with “a” or “an”|algo tan pequeño que no se puede envolver, con «un» o «una»
a16_0 a sesame seed|una semilla de ajonjolí
a16_1 an earring back|una migaja
a16_2 a single sprinkle|un grano de sal
q17 something that makes a racket, with “a” or “an”|algo que haga mucho ruido, con «un» o «una»
a17_0 a trumpet|una trompeta
a17_1 a loose wheel|una rueda floja
a17_2 a bag of pans|una bolsa de ollas
q18 a color you’d name a paint after|¿qué nombre le pondrías a una pintura de pared?
a18_0 reluctant peach|durazno tímido
a18_1 bus seat blue|azul de autobús
a18_2 deep gravy|salsa oscura
q19 the first thing you’d teach a parrot to say|lo primero que le enseñarías a decir a un loro
a19_0 it was like that|ya estaba así
a19_1 hold the lift|no cierres
a19_2 please use the bell|toca el timbre
q20 something a raccoon can do, like “to wash a grape”|algo que sabe hacer un mapache, como «lavar una uva»
a20_0 to sort the mail|ordenar el correo
a20_1 to make a sandwich|abrir un paquete
a20_2 to fold a map|doblar un mapa
q21 a present for a giraffe, with “a” or “an”|un regalo para una jirafa, con «un» o «una»
a21_0 a long scarf|una bufanda
a21_1 an upstairs umbrella|un paraguas largo
a21_2 a kite|una cometa
q22 how long does a good nap last? give a duration.|¿cuánto dura una buena siesta?
a22_0 nine minutes|nueve minutos
a22_1 two songs|dos canciones
a22_2 half a winter|medio invierno
q23 something you’d whisper to a stubborn printer|algo que le dirías en secreto a una impresora
a23_0 just one more|una más y ya
a23_1 we had a deal|habíamos quedado
a23_2 I know you can|yo sé que puedes
q24 a silly word that opens a treehouse in a fairy tale|una palabra mágica que abra una casita en un árbol
a24_0 pancake|chilaquil
a24_1 socks twice|doble calcetín
a24_2 puddle inspector|vigía de charcos
q25 a room you’d add to a house, with “a” or “an”|un cuarto que le añadirías a tu casa, con «un» o «una»
a25_0 a toast library|una sala de tostadas
a25_1 a spare kitchen|otra cocina
a25_2 an indoor porch|un patio techado
q26 a job title for a cat, like “head of naps”|un cargo para un gato, como «gerente de siestas»
a26_0 chief of stairs|jefatura de escaleras
a26_1 deputy sunbeam|gerencia de rayos de sol
a26_2 head of string|dirección de hilos
q27 a thing you’d borrow from a neighbor, with “a” or “an”|algo que pedirías en la casa de al lado, con «un» o «una»
a27_0 a stepladder|una escalera
a27_1 a bowl of ice|un plato de hielo
a27_2 an extension cord|un cable
q28 a dish you’d take a train for, like “lemon pie”|¿por qué platillo cruzarías la ciudad? algo como «pay de limón».
a28_0 crispy potatoes|papas doradas
a28_1 lemon pie|pay de limón
a28_2 noodles at midnight|sopa de fideos
q29 advice you’d give a snowman on a trip|un consejo para dos muñecos de nieve que se van de viaje
a29_0 take the night train|viajen de noche
a29_1 pack light|lleven poco equipaje
a29_2 sit in the shade|busquen sombra
q30 something under a sofa, with “a” or “an”|algo debajo de un sofá, con «un» o «una»
a30_0 a red marble|una canica roja
a30_1 a raisin|una pasa
a30_2 a very flat hat|un sombrero plano
q31 why wear your best shoes? start with “to.”|¿para qué estrenarías zapatos? algo como «ir por pan».
a31_0 to fetch the mail|ir por pan
a31_1 to water the rug|regar la alfombra
a31_2 to meet a train|recibir un tren
q32 the last thing you’d want a talking elevator to say|lo último que te gustaría oír en un ascensor que habla
a32_0 guess which floor|adivina el piso
a32_1 my first day|hoy empecé
a32_2 your turn|te toca
q33 something you could build a tiny bridge out of|¿de qué harías un puente en miniatura? sin «de».
a33_0 uncooked spaghetti|espagueti crudo
a33_1 dry toast|pan tostado
a33_2 old postcards|postales viejas
q34 a pattern for a very expensive carpet|un dibujo que se repite en una alfombra elegante
a34_0 running carrots|zanahorias veloces
a34_1 checks on checks|cuadros con cuadros
a34_2 tiny umbrellas|paraguas diminutos
q35 a small object missing from a sewing box, with “a” or “an”|algo que falta en el costurero, con «un» o «una»
a35_0 a blue button|un botón azul
a35_1 a crooked pin|un alfiler chueco
a35_2 a tiny zipper|un cierre diminuto
q36 a move in a dance you’ve just invented, with “the”|un paso de baile inventado, con «el» o «la»
a36_0 the sideways shuffle|el paso de la escoba
a36_1 the careful turn|la vuelta con cuidado
a36_2 the wet umbrella|el paraguas mojado
q37 a small promise. start with “I’ll.”|una promesa pequeña que empiece con «voy a»
a37_0 I’ll label the jars|voy a poner etiquetas
a37_1 I’ll save you a seat|voy a guardar tu lugar
a37_2 I’ll bring string|voy a traer hilo
q38 the title of a song a snail might write|el título de una canción de caracol
a38_0 Halfway Up|A medio camino
a38_1 Leave the Gate Open|No cierres todavía
a38_2 Still on the Lettuce|Sigo en la lechuga
q39 what would a penguin keep in the freezer?|¿qué guardaría un pingüino en el congelador?
a39_0 a bag of peas|una bolsa de chícharos
a39_1 one ice cube|un cubito de hielo
a39_2 a mystery parcel|un paquete misterioso
g0 a nature documentary|un documental de naturaleza
t0 A Rare Glimpse|La temporada de nidos
b0 Behind the shed we’re filming {0}. Morning number {1}.~Movement {2}. A nest made with {3}. A soft “{4}.”~We offer {5}. Our photographer tries {6}.~A voice behind us says “{7}.”~Very slowly the camera turns. We are being filmed by {0}.|Día {1}. Buscamos {0}. Disfrazamos la cámara de maceta.~Hay un nido {2}. Dentro, {3}. Se oye «{4}».~Dejamos {5} y nos turnamos para {6}.~Desde la maceta alguien dice «{7}».~Revisamos el video del vivero. La maceta ya traía cámara. Y detrás de la cámara, {0}.
g1 a very small airline|un anuncio a bordo
t1 Both of Our Exits|Vuelo con escala en el patio
b1 Welcome aboard. Your ticket should say “{0}.” The captain will give the safety demonstration from the garden as we taxi past.~Please stow {1} securely {2}. If the bell rings, the shelf will deliver {3}.~We have two exits. We’ve just taxied past both. The gate number is {4}. Its sign says “{5}.”~You may exchange your seat cushion for {6}. Please retain the receipt.~You may now hear “{7}.”~That’s our other pilot. Could somebody stop and let him on at the sign marked “{0}”?|Si su boleto dice «{0}», van bien. Les habla la torre de control desde la ventana de la cocina.~Guarden {1} donde no estorbe. La salida más cercana se encuentra {2}. Para abrirla usen {3}.~En la curva número {4}, a la izquierda, verán un letrero. «{5}».~Al pasar frente a la sala, recibirán por la ventanilla {6}.~Si oyen «{7}», miren hacia abajo.~Vamos a pie. Acabamos de rebasar al avión que dice «{0}».
g2 a closing argument about soup|un alegato sobre la sopa
t2 The Case of the Ladle|Que conste en el plato
b2 Members of the jury, you have seen the bowl. You have seen {0}. Please keep the two exhibits separate.~Witness number {1} tasted the soup at {2}. The flavor was unmistakable. A hint of {3}.~The kitchen door went “{4}.” In walked {5}.~The cook remembers saying “{6}.” No one remembers stirring.~Consider the sign above the stove. “{7}.”~If, as the cook insists, the ladle is really {0}, why is the handle on the bowl?|Señoras y señores del jurado, en la cuenta de la sopa aparece un renglón que dice «{0}».~Declara el testigo número {1}. Hora de la comida, {2}. Sabor del caldo, {3}.~El mesero oyó «{4}». Por la puerta de la cocina vio pasar {5}. Mi cliente pidió otra ración con estas palabras exactas. «{6}».~Ahora lean la letra pequeña del menú. «{7}».~Y díganme, por favor, ¿desde cuándo se cobra dos veces por «{0}»?
g3 a museum audio guide|una audioguía de museo
t3 Object on Loan|Sala de objetos prestados
b3 Track seven. In the case ahead of you is {0}. Please resist the urge to straighten the case.~The base, carved from {1}, was finished on attempt number {2}. The first catalog lists it as “{3}.”~The smaller version reflected in the glass is kept {4}. We bring it in whenever the forecast says “{5}.”~To your right is {6}, a gift from the artist’s landlord.~Press the green button to hear the original packaging. “{7}.”~Now check your coat ticket. If it says “{0},” please put the case back.|Pista siete. Deténgase frente al rectángulo más claro de la pared. Aquí hubo {0}.~El marco se hizo con {1}. Al intento número {2} logramos colgar la obra, conocida en el barrio como «{3}».~La copia que se conserva {4} solo se exhibe cuando el pronóstico anuncia «{5}».~Gire un poco a la izquierda. Allí verá {6}. Es lo único que nos quedó del taller.~Cuando escuche «{7}», deje libre el paso.~Ya vienen por el pasillo. Alguien por fin leyó la nota. «Favor de devolver {0}».
g4 a love letter to a parking space|una carta de amor a un lugar para estacionarse
t4 Between the Lines|Junto a la banqueta
b4 My dear space, I passed you again at {0}. Fresh paint. How well you wear {1}.~I brought you {2}. A small green car was already there.~I waited {3}, rehearsing. “{4}.” Too formal, perhaps. I had brought {5} as well.~One promise. {6}.~If you hear a quiet “{7},” that’s me, driving on.~Yours until {0}. The meter won’t let me say forever.|Querido espacio junto a la banqueta, guardo el boleto de aquella tarde. Apenas se lee la hora, {0}.~Te reconocería hasta con las rayas de color «{1}».~Ayer te llevé {2}. Había una camioneta entre los dos. Dejé el regalo {3} con una nota. «{4}».~Hoy llevo {5}. Y una promesa. {6}.~Si oyes «{7}», ya me voy.~Iba a escribir «para siempre». El parquímetro imprimió «{0}».
g5 dishwasher commentary|la final del lavavajillas
t5 One Rack to Go|La última bandeja
b5 We’re live in the kitchen. One pan to go. The crowd has unfurled a banner. “{0}.”~The clock reads {1}. Out slides the bottom rack. Oh, beautiful. That’s {2}, just as we saw it in training.~A late substitution. The coach sends in {3}. There’s a gap {4}. Can they see it? They can.~In goes the dish from tonight’s special, {5}. A flag goes up. The captain appeals. “{6}.”~The door shuts. “{7}.”~And the replay shows it clearly. That banner saying “{0}” is on the outside. We’re on the inside.|¡Atención a la repetición! En la tribuna se lee «{0}». Ahí, congelen la imagen.~El reloj marca {1}. Parece imposible cerrar la puerta. La pareja local ensaya {2}. Se mueve una taza y descubrimos {3}.~Desde la tribuna señalan un hueco {4}. Allá va la fuente. En el menú de hoy, {5}. Entra limpia. Limpia en el sentido deportivo, por supuesto.~El técnico pide la hora. «{6}». Se cierra la puerta. «{7}».~¡Un momento! El letrero que dice «{0}» se ve al revés. ¡Estamos transmitiendo desde adentro!
g6 a lighthouse keeper’s log|la bitácora de un faro
t6 Light in Good Order|Sin novedad en la costa
b6 Dusk. Sighted the vessel “{0}.” Forecast, {1}. Put the kettle on.~Eight bells. Lights to the west, {2}. Same number {3}. Drew curtains. Second set disappeared.~Midnight. A shopping list arrived by basket. One item. “{4}.” Sounded the horn. Horn replied “{5}.” Must oil it.~At {6} a signal lamp spelled out “{7}.”~Dawn. Found the source of the signal. A little ship circling in the kettle.~Name on the stern, “{0}.”|Anochecer. A la vista el buque «{0}». Pronóstico, «{1}». Enciendo la luz del faro. Apago la de la cocina por si acaso.~Medianoche. Cuento las luces en el mar. Anoto el total, {2}. Una se detiene {3}. Bajo a investigar. Hay un recado. «{4}».~La sirena de niebla contesta «{5}». Anoto la hora en el margen. {6}.~Al amanecer recibo por radio el siguiente mensaje. «{7}». Pongo agua a hervir.~Sin novedad en el mar. En la tetera, haciendo círculos desde anoche, el buque «{0}».
g7 a recipe from a great-aunt|una receta de la tía abuela
t7 You Know Which Bowl|Lo que te vaya pidiendo
b7 For {0}, do as we did that Sunday, only half. Use the blue bowl. The blue one.~Measure with {1}. Wait {2}, or until the mail comes, whichever is right where you live.~On the freezer door there’s a note marked “{3}.” Ignore it. The mixture should be the color of {4}. If it isn’t, tell it “{5}.”~You’ll need {6} to open the drawer. The good plates are {7}.~Oh, and before you start on {0}, call me.~I want to hear which bowl you’re using.|Para hacer {0}, mide la harina con {1}. Hasta la rayita que ya no se ve.~Deja reposar la masa {2}. En el congelador hay una etiqueta que dice «{3}». Ni le hagas caso. Cuando la masa tome el color que en la tienda llaman «{4}», dile «{5}». A mí me funciona.~Para abrir el cajón vas a necesitar {6}. El plato bueno lo guardo {7}.~Rinde seis porciones. Si llegan más, haz los cortes en diagonal.~Al reverso te dejé la receta de la salsa. No se te ocurra servirla con {0}.
g8 the first page of a thriller|el principio de una novela de suspenso
t8 The Second Envelope|La copia al carbón
b8 The code word was “{0}.” At {1} I sealed it in an envelope in a room with no telephone.~By the time I reached the station I had found {2} in my bag. I hid the envelope {3} and took the stairs.~A figure in a tidy coat held up a card. “{4}.” We boarded separately. I counted the lit windows. My pencil stopped at {5}.~In the tunnel there was a soft “{6}.” A second envelope slid under my cup. On the front, “{7}.”~Inside, in my own handwriting, was tomorrow’s code word.~“{0}.”|La clave era «{0}». La escribí a máquina en una sola hoja. Miré el reloj. {1}.~Al levantar el papel encontré {2}. Cerré el despacho y escondí la llave {3}. Abajo me esperaba un coche con un letrero en el parabrisas. «{4}».~En la vuelta número {5} a la manzana se oyó «{6}». La radio nos dio un consejo. «{7}».~Pedí que pararan. Alguien había escrito algo en el cristal empañado, por fuera.~Pasé la mano por dentro. Se borró.~Volvió a aparecer, letra por letra. «{0}».
g9 a house listing with a considerate ghost|una casa en venta con un fantasma muy atento
t9 Ready to Move In|Se entrega con desayuno
b9 Set well back from its own echo, this delightful cottage offers {0} and a generous view of next door’s pear tree.~Original floors of {1}. The hall carpet features {2}. At {3} the kitchen table sets itself, laying an extra place for the viewer.~The breakfast menu includes {4}. The slippers wait {5}. On colder evenings the mirror offers a written assurance. “{6}.”~One hook upstairs bears the label “{7}.” At dusk the ghost hangs its shadow there.~Early viewing is recommended. Since we took the photographs, the house has added {0}.|Casa con buena luz, patio interior y {0}. La escalera, hecha con {1}, conserva su crujido original, salvo cuando alguien duerme.~El papel tapiz repite un solo motivo. «{2}». El desayuno se sirve en cuanto el reloj marca {3}. El servicio incluye {4}.~La primera noche encontrará las pantuflas {5} y un mensaje en el vapor del espejo. «{6}».~En el recibidor hay un gancho con una etiqueta. «{7}». Por las noches el fantasma cuelga ahí su sombra.~La casa se entrega vacía. Quien sirve el desayuno solo pide que le dejen {0}.
g10 a weather forecaster’s apology|una disculpa del servicio del tiempo
t10 A Correction|Fe de erratas con intervalos de sol
b10 Good evening. Yesterday, standing in front of this very map, I said, quite distinctly, “{0}.”~Since then we’ve received drawings of the weather. Drawing number {1} features {2}. I’ve hung it {3}.~The band of {4} behind me is the edge of my umbrella. What you can hear in the studio is {5}.~It would be easy to say “{6}.” That would be unfair to the map.~I apologize. Our new weather vane is modeled on {7}.~And now, with considerable care, the forecast for the inside of this umbrella.~“{0}.”|Debo una disculpa a quienes ayer salieron de casa después de oírme decir «{0}».~En el mapa número {1} dibujé {2}. Todavía guardo una copia {3}.~El aviso sí se emitió. Lo pinté de color «{4}». Luego me paré delante. El ruido que oyeron lo hice con {5}.~Desde la cabina me dijeron «{6}». Creí que ya no estábamos al aire.~Hoy traigo {7} para señalar desde lejos. ¿Ven ese puntito?~Perdón. Estoy tapando otra vez la zona de «{0}».
g11 a wedding toast without its notes|un brindis de boda sin apuntes
t11 If I Could Have the Room|Con permiso de la mesa siete
b11 If I could have your attention. I wrote my toast on the back of the instructions for {0}. I appear to have brought the front.~Step {1}. Stand {2}. Have {3} ready.~The next bit is lovely. “{4}.” The manufacturer adds, “{5}.”~While the band plays “{6},” one promise from me. “{7}.”~Oh, here’s the last line. May you always know, when the other asks, where you put {0}.|Según este papel, lo primero es buscar eso que en casa llamamos «{0}». Lo segundo es comprar limones. Cantidad, {1}.~Un momento. El brindis se quedó {2}. Esto es la lista del mercado. Voy a seguir porque aquí dice algo muy bonito sobre {3}.~«{4}». Y al margen, con letra de la frutería, «{5}».~Ya afina la orquesta para tocar «{6}». Antes de que empiece, una promesa. «{7}».~Y que nunca les falte lo único que aparece en esta lista entre signos de admiración.~¡{0}!
g12 instructions for a flat-pack mystery|un manual para armar algo sin nombre
t12 This Side In|Deje esta cara hacia dentro
b12 Before starting, locate {0}. Lay the panel of {1} on a level surface with the complicated side away from you.~Write “{2}” in box B. Turn to page {3}, retaining all spare letters for future use.~With a friend, perform {4}. When the two arrows meet, say “{5}” firmly and release the smaller arrow.~Apply the sticker marked “{6}” to the side that is now the top. For outdoor use add {7}.~Your unit is ready. To find out what it does, open the drawer.~Inside you will find {0}.|Antes de comenzar, consiga {0}. Extienda la pieza que se hizo con {1} sobre el piso, con la cara que dice «piso» hacia usted.~En el recuadro B escriba «{2}». Pase a la página {3} o a la primera donde la figura se parezca a la caja.~Con ayuda de otra persona, ensaye {4}. Al coincidir las flechas diga en voz baja «{5}». Ya puede soltar el dibujo.~Pegue la etiqueta «{6}» en la única superficie que sigue a la vista. Para uso en exteriores añada {7}.~Ha terminado. Si le sobra una pieza, consulte el primer paso.~Acaba de fabricar {0}.
g13 a farewell for a retiring door|la despedida de una puerta que se jubila
t13 A Word from the Hall|Palabras del pasillo
b13 Colleagues, the first word of every working day in this building has been “{0}.”~On day number {1}, at {2}, this door held the whole office together in a crosswind.~We chipped in for {3}. We left the gift {4}. Everybody signed the card. Somebody even drew {5}.~Your successor has made a solemn promise. “{6}.” Your little brass plate, the one that reads “{7},” will stay exactly where it is.~I believe you wanted to say a few words yourself.~“{0}.”|Esta mañana oímos «{0}» y supimos que había llegado el día. La puerta del pasillo se jubila.~Recibió el correo sin una sola queja. Incluso el paquete número {1}, aquel domingo cuando el reloj marcaba {2}. Según la etiqueta contenía {3}.~Guardamos la tarjeta {4}. La firmó toda la oficina. Alguien hasta dibujó {5}.~La puerta nueva ya hizo su juramento. «{6}». En la placa de bronce mandamos grabar «{7}».~Terminó el acto. Nos íbamos cuando, con toda suavidad, la homenajeada pidió la palabra.~«{0}».
`,
 dict=new Map(table.slice(1,-1).split('\n').map(row=>{let k=row.indexOf(' ');return [row.slice(0,k),row.slice(k+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 plans=[[0, 2, 7, 1, 3, 15, 20, 19], [14, 6, 7, 17, 2, 29, 27, 32], [1, 2, 10, 8, 3, 0, 23, 13], [30, 33, 2, 4, 7, 12, 21, 3], [10, 18, 27, 7, 5, 15, 37, 3], [27, 2, 36, 6, 7, 28, 9, 3], [14, 12, 2, 7, 35, 3, 10, 19], [28, 1, 22, 39, 18, 23, 11, 7], [24, 10, 6, 7, 26, 2, 3, 29], [25, 33, 34, 10, 15, 7, 37, 35], [12, 2, 0, 7, 18, 17, 9, 21], [4, 2, 7, 1, 5, 29, 38, 37], [11, 33, 16, 2, 36, 23, 13, 27], [3, 2, 10, 21, 7, 0, 37, 13]],
 iso=s=>'\u2068'+s+'\u2069',int=(x,n)=>Number.isInteger(x)&&x>=0&&x<n,
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=900&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 fit=x=>G.write(x).length<=4096,arr=(x,n)=>Array.isArray(x)&&x.length===n,
 num=s=>typeof s==='number'?8:s[1].length,
 ask=(s,i)=>typeof s==='number'?plans[s][i]:s[1][i],
 order=s=>num(s)<4?[2,1,0].filter(j=>j<num(s)):[3,0,5,1,7,2,6,4].filter(j=>j<num(s)),
 title=s=>L(typeof s==='number'?'t'+s:'original'),
 question=q=>typeof q==='number'?L('q'+q):q,
 choices=q=>{
  if(typeof q==='string'){
   let hint=q.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
   hint=hint.replace(/[^\p{L}]+/gu,' ')
   if(/\bing\b/.test(hint))return ['ing0','ing1','ing2'].map(k=>L(k))
   if(/\b(noun|sustantivo)\b/.test(hint))return ['noun0','noun1','noun2'].map(k=>L(k))
   let match=[
    [2,/number|numero|cuantos|cuantas/],[0,/animal|bicho/],[3,/noise|sound|ruido|sonido/],
    [8,/flavou?r|sabor/],[28,/food|comida|platillo/],[18,/colou?r/],[10,/time|hora/],
    [20,/verb|verbo|infinitivo/],[14,/name|nombre/],[1,/thing|objeto|cajon|drawer/]
   ].find(([,r])=>hint.split(' ').some(t=>t.match(r)?.[0]===t&&t))
   if(!match)return ['loose','other','third'].map(k=>L(k))
   q=match[0]
  }
  return [0,1,2].map(j=>L('a'+q+'_'+j))
 },
 validQ=q=>int(q,40)||word(q,60),
 sample=[home,tr(home,'sample'),tr(home,'sampleBy')+' · '+tr(home,'sampleWith')]
let lang=home
function validStory(s){
 if(int(s,14))return true
 if(!arr(s,2)||!Array.isArray(s[1])||!int(s[1].length-1,6)||!arr(s[0],num(s)+1))return false
 if(!s[1].every(q=>word(q,60))||!s[0].every(t=>typeof t==='string'&&t.length<=900))return false
 return word(s[0].join('x'),240)
}
function script(s){
 // Plain passages and numbered blanks are separate even in a handwritten story.
 if(typeof s!=='number'){
  return [s[0].flatMap((text,i)=>i?[i-1,text]:[text])]
 }
 return dict.get('b'+s)[lang].split('~').map(a=>a.split(/\{(\d)\}/g).map((v,j)=>j%2?+v:v))
}
const colors=['#a12d37','#075b65','#633c8a','#91411b'],
 alphabet=(s,n)=>typeof s==='string'&&s.length===n&&/^[\w-]+$/.test(s)
function valid(x,localReading=false){
 if(!Array.isArray(x)||!int(x[1],2))return false
 let [k,l,n,s,a,b,d]=x
 if(k===2)return arr(x,6)&&alphabet(n,87)&&int(s,4)&&word(a,12)&&arr(b,2)&&b.every(validQ)&&fit(x)
 if(k===3)return arr(x,7)&&alphabet(n,87)&&int(s,4)&&alphabet(a,87)&&alphabet(b,16)&&typeof d==='string'&&d.length>=24&&d.length<3600&&alphabet(d,d.length)&&fit(x)
 if(!word(n,12)||!validStory(s))return false
 if(k===1)return arr(x,4)&&fit(x)
 return k===4&&arr(x,6)&&Array.isArray(a)&&int(a.length-1,4)&&a.every(q=>word(q,12))&&
 arr(b,num(s))&&b.every(q=>word(q,24))&&(localReading||fit(x))
}
function filmData(x){return [x[1],x[5][0],[x[2],...x[4]].map(iso)]}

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
const ink='#1b1c30',coal='#101d2b',cream='#fff1c7',gold='#ffbf54',red='#c54233',rose='#f7987b',pine='#18706e'
function attic(t,light){
 box(grad(0,0,0,480,'#101c30','#234244','#131c2b'),0,0,480,600)
 for(let j=0;j<18;j++)box('#0b12233b',j*30,0,2,452)
 for(let j=0;j<2;j++){
  at(240,0,j?1:-1,0,1)
  p('#291e2b','-48 -10L250 248V-12Z')
  line('#ad5b3d','-39 -17L257 247',10)
  line('#563138','-3 -18L270 224',26)
  line('#ef9d584f','0 -16L270 224',3)
  pop()
 }
 at(93,207)
 o('#170f21',0,0,99);o('#c77954',0,-3,93);o('#542f32',0,-1,88)
 o(grad(0,-83,0,81,'#131e47','#334f80','#887193'),0,0,80)
 at();c.clip()
 for(let i=0;i<28;i++)star(i*47%152-77,i*i*13%132-65,i%4+1,'#fff6c7')
 o(cream,-26,-29,23);o('#24396a',-16,-38,22)
 for(let i=-4;i<5;i++){
  at(i*27,26+17*sin(7*i))
  box('#181d35',-17,0,35,90)
  p('#181d35','-20 2L0 -16L21 2')
  box('#181d35',-12,-19,6,17)
  box(i%2?gold:'#89584c',1,7,7,12)
  pop()
 }
 line('#35222d','0 -88V88M-86 0H86',11)
 line('#b4774c','-4 -85V85M-84 -4H84',2)
 pop();pop()
 for(let j=0;j<2;j++){
  let y=336+j*87
  for(let i=0;i<11;i++){
   let h=42+(i*37+j*41)%37
   at(325+i*16,y,1,i===2?.22:0)
   box([pine,'#8d3843','#df9253','#49667c'][i%4],0,-h,15,h,2,ink,1.5)
   for(let q of [-h+6,-h+11,-10])box('#e1ae67',2,q,11,2)
   pop()
  }
  box('#452330',312,y,176,10);box('#b16143',309,y,180,4)
 }
 box(grad(0,417,0,600,'#bf653b','#794035','#391c30'),0,421,480,190)
 for(let i=0;i<59;i++)box('#45243760',i*71%480,427+i*13%162,i%37+14,1.3)
 p('#ffbe5440','344 100L32 526Q259 635 545 530L373 92Z')
 for(let j=0;j<4;j++){
  at(406+j*3,451-j*4,1,-.25+.09*j);box(cream,-56,-37,132,84,2,ink,2)
  for(let k=0;k<6;k++)box('#987957',-40,k*10-21,70+17*sin(k),2);pop()
 }
 box('rgba(11,16,40,'+(.7*(1-light))+')',0,0,480,600)
 at(312,-16,1,.056*sin(2.8*t)*exp(-t*.43)-.22)
 line(coal,'0 -10V107',6);line('#b67345','-2 0V92',1.6)
 glow(0,119,179,'#ffb248'+(light>.6?'95':'18'))
 box(ink,-16,75,32,28,5)
 for(let i=0;i<3;i++)box('#955132',-13,81+i*7,27,4,2)
 let d='-12 101C-12 115 -28 115 -27 135C-26 169 26 170 27 135C29 115 12 115 12 101Z'
 p(light>.2?'#ffdf84':'#776054',d,'#ffc976',2.5)
 if(light>.2){glow(0,133,68,'#ffdf658e');o('#fffbd3',0,135,20,21)}
 line('#dd7a38','-8 109L-5 136L0 130L6 136L8 109',2)
 line('#fff6dd','-18 129Q-21 138 -14 146',4)
 pop()
}
function possum(t,glasses,laugh,type,look=0){
 let bob=sin(21*t)*laugh*5+type*2*cos(t*13),grin=laugh*abs(sin(12*t))
 // A tail around the ink bottle.
 line(ink,'137 371C30 297 -25 417 54 449C115 480 103 389 66 407C46 417 58 431 68 429',24)
 line('#eb8874','137 371C30 297 -25 417 54 449C115 480 103 389 66 407C46 417 58 431 68 429',17)
 for(let i=0;i<5;i++)line('#984450',(32+i*4)+' '+(386+11*i)+'l12 -5',2)
 at(202,342+bob,1,-.028)
 p(grad(-125,0,90,0,'#6c2930','#d55038','#993632'),'-120 89Q-115 -27 -67 -50L27 -56Q86 -32 108 99Z',ink,4)
 for(let i=-5;i<5;i++)line('#ffb25253',i*18+' 22l-9 57',2)
 p('#ffde92','-45 -32L-85 -11L-23 18L-9 -4L26 22L57 -20L28 -47Z',ink,3)
 p('#125956','-46 -7L-11 3L25 -9L16 26L-10 11L-40 26Z',ink,3)
 o('#22988a',-9,8,10,10,0,ink,2)
 at(-10,-103,1,.027+look*.14-laugh*.1)
 for(let i of [-1,1]){
  at(i*73,-56,1,i*.45)
  o('#171a28',0,0,39,45,0,ink,3);o('#aa5d60',0,1,27,33);o('#f38d75',0,-6,23,24)
  line(cream,'-16 -15Q-8 -30 10 -21',2.3);pop()
 }
 let face='-93 21Q-95 -82 -19 -90L-24 -106L-1 -95L9 -113L19 -92Q75 -94 85 -37Q91 -2 142 43Q85 92 8 93Q-69 93 -88 62L-101 64L-94 46L-111 41Z'
 p(grad(-71,-83,44,87,'#aec0bb','#717788','#414057'),face,ink,4)
 for(let i=0;i<9;i++)line('#c8d0c65c',(-80+i*4)+' '+(-22-i*6)+'l-6 12',2)
 p(grad(0,-54,0,90,'#fff3c9','#ffe6b5','#deaa87'),'-69 -6C-72 -66 3 -78 21 -24C32 -70 65 -55 75 -26Q86 2 144 43Q97 71 48 81Q-53 95 -69 -6')
 p('#fff4d1','-47 31Q36 4 123 39Q53 80 -47 31')
 o('#eb916b',-41,29,18,9,.24)
 for(let i of [0,1]){
  let x=i?58:-9,y=i?-6:-2
  if(laugh>.36||t%5.1<.11)line(ink,(x-10)+' '+y+'q10 -12 19 0',5)
  else{
   o(ink,x+2+look*4,y+3+look*6,8,12)
   o('white',x+5+look*4,y-2+look*6,3)
  }
  at(x-3,y-22-6*(i?laugh:1-look),1,i?.16:-.22)
  line('#403147','-14 1Q-1 -8 14 0',5);pop()
 }
 line(ink,'-43 34l-66 -15M-42 39l-69 3M-36 45l-61 16M114 49l63 22M114 52l54 37',1.7)
 p(ink,'117 35C117 20 150 25 151 37Q150 48 136 53Q117 53 117 35');o('#f48570',135,36,14,8);o('#ffe6b5',139,33,5,2)
 p('#702337','23 47Q55 59 87 48Q45 '+(70+32*grin)+' 23 47',ink,2.6)
 line(ink,'18 50l6 -7',2.5)
 at(22,76*(1-glasses),1,.22*(1-glasses))
 c.globalAlpha=glasses
 line('#523544','-62 -6L-104 -22M63 -4L70 -17M-5 1Q3 -8 9 1',6)
 for(let x of [-34,36]){
  o('#7fe0e82e',x,0,30,30,0,ink,7)
  o(null,x,-1,30,30,0,gold,3.6);line('#fffcdf',x-22+' -8q3 -11 14 -14',3.5)
 }
 pop();pop();pop()
 for(let i of [-1,1]){
  let x=i<0?110:345,y=442+type*10*sin(18*t+i*1.6)-glasses*(1-glasses)*520
  line(ink,(i<0?114:255)+' 373Q'+(i<0?51:354)+' 413 '+x+' '+y,45)
  line(red,(i<0?114:255)+' 373Q'+(i<0?51:354)+' 413 '+x+' '+y,38)
  at(x,y,1,i*.4);o(rose,0,0,23,18,0,ink,3)
  for(let j=-1;j<2;j++)o('#ffae86',j*12,10,6,11,0,ink,1.5);pop()
 }
}
function writer(t,type,txt='',fall=0){
 at(231,491)
 o('#190f2494',0,66,200,27)
 box(ink,-156,-67,312,126,18);box('#256f69',-150,-61,300,114,14)
 for(let i of [-1,1])box(ink,i*133-17,47,34,21,4)
 box(ink,-176,-85,352,21,9);box(gold,-171,-81,342,5)
 box(ink,-190,-91,22,36,6);box(ink,168,-91,22,36,6)
 at(-8*type*sin(t*6),-78)
 box('#b08b64',-110,-60,216,73,1,ink,2);box(cream,-107,-64,218,74,1,ink,2)
 let d=-43-4*max(0,sin(t*4))
 for(let y of [-50,-38,-26,-14]){
  for(let j=-5;j<6;j++)if(y!==-26||abs(j)>3)box('#756361',16*j-7,y,10+4*cos(y+j),2)
 }
 box(coal,-54,-32,108,13,2)
 if(txt&&fall>0){
  box(gold,-54,-33,108,16,1)
  text(txt,0,-25,14,103,ink,true)
 }
 pop()
 box(ink,-114,-70,228,21,6);box('#27645f',-95,-66,190,11,4)
 line('#eaad63','-172 -77l-30 -34h-19',5);box(ink,-228,-119,32,13,5)
 box('#185353',-155,-50,310,50,9,ink,4)
 box(gold,-33,-46,66,17,6,ink,2)
 for(let i=-1;i<2;i++)star(16*i,-37,5,ink)
 p(grad(0,-32,0,65,'#127778','#389d89','#164751'),'-140 -23H140L170 42Q175 59 157 59H-157Q-175 59 -170 42Z',ink,4)
 for(let j=0;j<3;j++)for(let k=-5;k<=5;k++){
  let x=k*25+(j%2?8:0),y=-12+19*j+(abs(floor(t*12)%11-k-5)<1?type*5:0)
  o(ink,x,y+4,11,9);o('#f5c884',x,y,10,8,0,ink,1.8);o(ink,x,y,6,5);o(cream,x,y,1.6)
 }
 box(ink,-75,36,150,17,6);box('#ffad58',-74,36,148,10,4)
 pop()
}
function room(t,g,l,type,look,light=1,txt=''){
 attic(t,light);possum(t,g,l,type,look);writer(t,type,txt,+!!txt)
}
function poster(l){
 box(grad(0,0,800,360,'#1b5252','#112339','#372036'),0,0,800,420)
 for(let j=0;j<44;j++)star(j*73%799,j*j*17%420,2+j%6,'#ffdc84')
 at(-84,-133,1.34);possum(3,1,0,0,.25);writer(3,0);pop()
 at(603,196,1,-.075)
 box('#111c2d',-167,-132,357,291,5)
 box(cream,-176,-144,352,289,5)
 box(null,-167,-135,334,271,4,red,3)
 text(tr(l,'sign'),0,-68,59,300,pine,true)
 text(tr(l,'sign2'),0,0,74,301,red,true)
 box(ink,-119,56,238,48,4)
 line('#edb967','-107 88H108',3)
 pop()
}
function film(ctx,t,x){
 let [l,a,n]=x
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,800,420,()=>poster(l))
 frame(ctx,480,600,()=>{
  let push=1-E((t-.25)/1.64),close=E((t-7.9)/1.15),snort=E((t-9.27)/.14)-E((t-9.74)/.34)
  if(t<4||t>=7.9){
   let z=1+push*1.6+close*.32
   at(240-(240+94*push-33*close)*z,300-(300-180*push-42*close)*z,z)
   room(t,E((t-8.2)/.87),snort,t>=1.34&&t<4?1:0,t<8.9?.95:.08,E((t-.25)/.27),t>=7.9?a:'')
   pop()
  }else{
   let drop=E((t-5.09)/1.21),ding=E((t-7.43)/.2)
   box(grad(0,0,400,500,'#78322b','#cb6a3d','#582e38'),0,0,480,600)
   at(236+6*ding,310,1,.036-.08*drop)
   box('#251e2e88',-202,-234,430,534,4)
   box(cream,-214,-246,428,527,3,ink,3)
   text(tr(l,'mast'),0,-195,42,382,pine,true)
   line(red,'-184 -160H184M-184 -154H184',2)
   for(let j=0;j<9;j++)if(j!==3)for(let i=0;i<7;i++)box('#785549',-177+i*51,-115+j*34+(j<3?-8:14),35+8*sin(j+i),4,1)
   box(ink,-181,-38,362,66,3)
   let cast=Array.isArray(n)?n:[n],last=floor((cast.length-1)/2)
  for(let i=0;i<=last;i++){
   box(cream,-188,200-(last-i)*29,376,30)
   text(cast.slice(i*2,i*2+2).join(' · '),0,216-(last-i)*29,22,369,ink,false,'ltr')
  }
   at(0,-6-410*(1-drop)+10*sin(PI*E((t-6.3)/.25)),1,.42*(1-drop))
   box(gold,-178,-30,356,59,2)
   text(a,0,1,43,336,'#862c31',true);pop();pop()
  }
  if(t>9.52&&t<11.51){
   box(ink,128,508,224,64,12,gold,2)
   text(tr(l,'laugh'),240,540,32,204,cream,true)
  }
 })
}
function hat(ctx){
 frame(ctx,180,114,()=>{
  at(90,61,1,-.15)
  o(ink,0,19,80,23);o('#a13727',0,14,79,22,0,ink,3)
  p('#d96232','-52 9Q-44 -62 -25 -46Q-2 -33 26 -45Q50 -57 52 10Q3 29 -52 9',ink,3)
  p(ink,'-49 -11Q0 9 51 -10L52 4Q8 25 -51 5Z')
  box(gold,-10,-1,20,15,2,ink,2);star(0,6,6,ink);pop()
 },'#fff2d4',false)
}
function track(){
 let r=48000,b=new AudioBuffer({length:r*seconds,numberOfChannels:1,sampleRate:r}),a=b.getChannelData(0),k=127
 function put(t,d,f){
  let j=round(t*r)
  for(let i=0;i<r*d&&i+j<a.length;i++){
   k=Math.imul(1664525,k)+1013904223>>>0
   a[j+i]+=f(i/r,i/(r*d),k/2147483648-1)*min(1,i/52,(d*r-i)/190)
  }
 }
 function key(t,h){
  put(t,.107,(s,u,v)=>.29*exp(-10*u)*(.54*v+.33*sin(s*h*7)+.64*sin(s*h)))
  put(t+.044,.118,(s,u,v)=>.092*exp(-9*u)*(sin(s*863)+.58*v))
 }
 key(.28,2577)
 for(let j=0;j<15;j++)key(1.65+j*.157+.053*sin(j*7),1310+111*(j%5))
 for(let j=0;j<4;j++)key(4.23+j*.144,1557)
 key(6.27,800);key(6.43,600)
 for(let i=0;i<10;i++)key(7.3+.035*i,1602)
 key(8.98,1400)
 // One small snort, then the slightest rasp as he clears his throat.
 function air(t,d,f,v){
  let h=0,phase=0
  put(t,d,(s,u,z)=>{
   h+=.155*(z-h)
   phase+=tau*f*(1+.28*sin(u*4.2))/r
   return v*sin(PI*u)**1.7*(h*.86+sin(phase)*.23+sin(phase*2)*.31+sin(phase*4)*.17+sin(phase*5)*.12)
  })
 }
 air(9.23,.44,224,.31);air(10.24,.28,136,.17);air(10.51,.36,119,.14)
 put(11.13,.87,(s,u,v)=>.17*exp(-4*u)*(sin(s*8732)+.53*sin(s*17342)+.27*sin(s*23701)))
 return b
}

let away=false,job=null,file=null,here,mode,epoch=0,muted=true,ac,sound,retry=false,raf=0,
 introTime=0,startTime=0,ticket,answers,writerName='',place=0,published,shown=-1,turns=[],speaking=false,speechId=0,timer,
 draft={n:'',s:0,body:'',holes:new Map(),count:1},goBack=null
const add=(p,t,s='',id='')=>{let b=el(t);b.textContent=s;if(id)b.id=id;p.append(b);return b},
 label=(s,t)=>$(s).textContent=t,hide=(s,q=true)=>$(s).hidden=q,
 row=p=>{let b=add(p,'div');b.className='row';return b},
 note=(k,p=W)=>{let b=add(p,'p',L(k));b.className='hint';return b},
 sayError=(k,i)=>{
  let b=$('#error')
  if(i){
   let previous=(i.getAttribute('aria-describedby')||'').split(' ').filter(t=>t!=='error').join(' ')
   ;(i.closest('label')||i).after(b)
   i.setAttribute('aria-invalid','true')
   i.setAttribute('aria-describedby',(previous+' error').trim())
   i.addEventListener('input',()=>{
    i.removeAttribute('aria-invalid');i.setAttribute('aria-describedby',previous)
    b.textContent=''
   },{once:true})
  }
  b.textContent=L(k)
  if(i)i.focus()
  b.scrollIntoView({block:'nearest'})
 },
 focus=b=>{b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}
function button(p,s,f,id='',cls=''){
 let b=add(p,'button',s,id);b.type='button';b.className=cls
 b.onclick=()=>{if(!job&&!away&&!b.disabled)f(b)}
 return b
}
function btn(p,k,f,id=k,cls=''){return button(p,L(k),f,id,cls)}
function field(p,k,id,value='',tag='input'){
 let b=add(add(p,'label',L(k)),tag,'',id)
 b.dir='auto';b.autocomplete='off';b.value=value
 b.oninput=()=>{label('#error','');clearShare()}
 return b
}
function clearShare(){I.replaceChildren();B.hidden=true;B.value=''}
window.visualViewport?.addEventListener('resize',()=>{
 let a=document.activeElement
 if(!a?.matches('input,textarea,select'))return
 requestAnimationFrame(()=>{
  if(a!==document.activeElement)return
  let v=window.visualViewport,r=a.getBoundingClientRect()
  if(r.bottom>v.offsetTop+v.height-10||r.top<v.offsetTop+10)a.scrollIntoView({block:'center'})
 })
})
function send(x){
 clearShare()
 if(!valid(x))return sayError('full')
 G.send(location.origin+'/es/blanks/you/#'+G.write(x),{info:I,box:B})
}
function page(m,h,compact=true){
 ++epoch;plan=null;stopVoice();hush();cancelAnimationFrame(raf)
 mode=m;clearShare();file=null
 $('#desk').append($('#share'))
 for(let p of [W,O,R])p.replaceChildren()
 R.hidden=true;$('#reading')?.remove()
 $('#spread').className=compact?'compact':''
 hide('#attic',false);hide('#homeDesk',['home','help','ask','sign'].includes(m));hide('#sound',m==='help')
 label('#homeDesk',L('desk'));label('h1',h)
 let error=add(W,'p','','error');error.setAttribute('role','alert')
 B.setAttribute('aria-label',L('box'))
 C.setAttribute('aria-label',L('alt'))
 soundLabel();draw()
 if(here){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function homePage(){
 lang=location.pathname.startsWith('/es/')?1:home;locale();label('#bad','')
 page('home',L('title'),false)
 add(W,'p',L('intro'))
 let r=row(W)
 btn(r,'pick',()=>maker(false),'pick','gold')
 btn(r,'own',()=>maker(true))
 let q=row(W)
 btn(q,'play',()=>start([1,lang,word(clean(draft.n),12)?clean(draft.n):L('sampleBy'),0],homePage),'try','plain')
 btn(q,'shelf',shelf,'shelf','plain')
}
function tokenize(s){
 return (s.match(/[\p{L}\p{M}\p{N}]+(?:[’'-][\p{L}\p{M}\p{N}]+)*|\s+|[^\s\p{L}\p{N}]+/gu)||[])
  .flatMap(t=>/^\p{L}|^\p{N}/u.test(t)?[t]:G.letters(t))
}
function maker(custom){
 page('maker',L(custom?'own':'choice'))
 let name=field(W,'by','author',draft.n)
 name.addEventListener('input',()=>draft.n=name.value)
 let setCount,parts=[]
 if(!custom){
  let list=add(W,'div','','choices')
  for(let i=0;i<14;i++){
   let b=button(list,L('g'+i),()=>{
    draft.s=i
    Array.from(list.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
    focus($('#players'))
   })
   b.dataset.num=String(i+1).padStart(2,'0')
   b.setAttribute('aria-pressed',String(i===draft.s))
  }
 }else{
  let body=field(W,'custom','text',draft.body,'textarea')
  note('taps');note('redo')
  let cut=add(W,'div','','cut'),questions=add(W,'div','','questions')
  cut.dir='auto'
  function rebuild(){
   let alert=$('#error')
   if(questions.contains(alert)||cut.contains(alert))W.prepend(alert)
   alert.textContent=''
   cut.replaceChildren();questions.replaceChildren()
   parts=tokenize(clean(body.value))
   if(!word(clean(body.value),240)){cut.textContent=body.value?L('length'):'';setCount?.();return}
   parts.forEach((t,i)=>{
    if(!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(t)){cut.append(t);return}
    let b=button(cut,t,()=>{
     label('#error','')
     let chosen=draft.holes.has(i)
     if(chosen)draft.holes.delete(i)
     else if(draft.holes.size===6)return sayError('tooMany')
     else draft.holes.set(i,'')
     rebuild()
     focus($(chosen?'#part'+i:'#gap'+i))
    },'part'+i)
    b.setAttribute('aria-pressed',String(draft.holes.has(i)))
    if(draft.holes.has(i)){
     let q=add(add(questions,'label',L('prompt',{word:iso(t)})),'input','','gap'+i)
     q.autocomplete='off';q.dir='auto';q.value=draft.holes.get(i)
     q.oninput=()=>draft.holes.set(i,q.value)
    }
   })
   setCount?.()
  }
  body.addEventListener('input',()=>{draft.body=body.value;draft.holes.clear();rebuild()})
  rebuild()
 }
 let sel=field(W,'players','players','','select')
 setCount=()=>{
  sel.replaceChildren()
  add(sel,'option',L('solo')).value=1
  for(let i=2;i<=(custom?floor(draft.holes.size/2):4);i++)add(sel,'option',L('team',{n:i})).value=i
  sel.value=min(draft.count,sel.options.length)
  sel.onchange()
 }
 sel.onchange=()=>{
  draft.count=+sel.value
  $('#info').textContent=+sel.value>1?L('groupTip')+((custom?draft.holes.size:8)>2*sel.value?' '+L('extra'):''):''
 }
 add(W,'p','','info');setCount()
 let r=row(W)
 btn(r,'back',homePage)
 btn(r,'make',async b=>{
  let n=clean(name.value),s=draft.s
  draft.n=n
  if(!word(n,12))return sayError('noName',name)
  if(custom){
   if(!word(clean(draft.body),240))return sayError('length',$('#text'))
   let a=[''],q=[]
   for(let [i,t] of parts.entries()){
    if(!draft.holes.has(i))a[a.length-1]+=t
    else{
     let k=clean(draft.holes.get(i))
     if(!word(k,60))return sayError('need',$('#gap'+i))
     q.push(k);a.push('')
    }
   }
   if(!q.length)return sayError('need',$('#cut button')||$('#text'))
   s=[a,q]
  }
  let x=[1,lang,n,s]
  if(sensitive(x))return quiet(()=>maker(custom))
  if(!valid(x))return sayError('full')
  if(+sel.value===1){
   page('invite',L('ready'))
   add(W,'p',title(s))
   let r=row(W)
   btn(r,'go',()=>send(x),'send','gold')
   btn(r,'now',()=>start(x,()=>maker(custom)))
   btn(W,'back',()=>maker(custom),'back','plain')
  }else{
   b.disabled=true;b.textContent=L('working')
   try{await createGroup(x,+sel.value)}catch{if(b.isConnected){b.disabled=false;b.textContent=L('make');sayError('unable')}}
  }
 },'make','gold')
}
// A small local check. The quiet way out is also there for words we don't recognize.
function sensitive(x){
 if(x[0]===2)return [x[4],...x[5]].some(q=>typeof q==='string'&&concern(q))
 let s=x[3]
 return concern(x[2])||typeof s!=='number'&&[s[0].join(' '),...s[1]].some(concern)
}
function concern(s){
 let t=s.normalize('NFD').replace(/[\p{M}\p{Cf}'’]/gu,'').toLowerCase().replace(/[^\p{L}]+/gu,' ').trim()
 if(/^(?:help me|please help)(?:$| (?!find |name |pick |choose |open ))/.test(t))return true
 if(/(?:^| )(?:im sad|i am sad|i miss (?:her|him|them|mom|dad)|my dead|my (?:\p{L}+ ){1,3}(?:died|passed away|is dead)|se murio|murio mi|fallecio|mi (?:mama|papa|perro|gato) (?:murio|muerto|muerta)|me siento triste|la extrano|lo extrano)(?: |$)/u.test(t)&&!/(help|suicid|morir|matar|peligro|ayuda|danger|hurt|kill|want to die|abuse|lastiman|pegan|unsafe)/.test(t))return 'personal'
 return /(?:^| )(?:i (?:am |m )?(?:not (?:ok|okay|safe|alright)|scared|unsafe|in danger|suicidal|being hurt|being abused|want to die|wanna die|need help|cant go on|cant cope|cant breathe)|im (?:not (?:ok|okay|safe|alright)|scared|unsafe|in danger|suicidal|being hurt|being abused)|im hurt|i am hurt|i feel unsafe|im in trouble|i am in trouble|something(?: is| s|s) (?:really )?wrong|kill myself|hurt myself|end my life|dont want to live|suicide|no estoy bien|estoy (?:en peligro|muy mal|mal|triste)|tengo miedo|me (?:pegan|hacen dano|quiero morir|quiero matar|lastiman)|quiero (?:morir|morirme|matarme)|no quiero vivir|necesito ayuda|no puedo mas|no me siento (?:bien|a salvo)|ayudame|no estoy a salvo|algo (?:anda|va|esta) (?:muy )?mal|estoy en problemas|estoy en riesgo|auxilio|suicidio)(?: |$)/u.test(t)
}
function quiet(back,personal=false){
 page('help',L('help'))
 hide('#attic');$('#spread').className='wide'
 add(W,'p',L(personal?'personalPause':'listen'))
 if(personal)btn(W,'later',()=>quiet(back))
 let r=row(W)
 for(let k of ['say','awake'])add(r,'a',L(k)).href='/'+k+'/'
 btn(W,'leave',()=>{
  answers=[];turns=[];writerName='';ticket=published=goBack=null
  draft={n:'',s:0,body:'',holes:new Map(),count:1}
  try{history.replaceState(null,'',lobby());here=location.href}
  catch{location.replace(lobby());return}
  homePage()
 })
 if(back)btn(W,'return',back,'return','plain')
}
function start(x,back=null){
 if(sensitive(x))return quiet()
 goBack=back
 label('#bad','')
 ticket=x;answers=Array(x[0]===1?num(x[3]):2).fill('');place=0;writerName=''
 askOne(false)
}
function askOne(keyboard=true){
 let [k,l,n,s,author,qs]=ticket,group=k===2
 let q=group?qs[place]:ask(s,order(s)[place])
 page('ask',L('title'))
 if(!place)add(W,'p',group?L('invited',{name:iso(author),n:s+1})+' · '+n.slice(-5):L('sent',{name:iso(n)}))
 if(place===0)note('safe')
 add(W,'small',L('q',{n:place+1,total:answers.length}))
 let prompt=add(W,'h2',question(q),'prompt');prompt.dir='auto'
 let form=add(W,'form')
 form.autocomplete='off'
 let b=field(form,'field','word',answers[place]);b.setAttribute('aria-describedby','prompt')
 b.autocapitalize='off'
 function interrupted(personal=false){
  answers[place]='';b.value='';quiet(()=>askOne(),personal===true)
 }
 let composing=false
 b.oncompositionstart=()=>{composing=true}
 b.oncompositionend=()=>{composing=false}
 let r=row(form)
 let suggest=btn(r,'suggest',()=>{
  let open=!helpers.childNodes.length
  suggest.setAttribute('aria-expanded',String(open))
  helpers.replaceChildren()
  if(open)for(let t of choices(q))button(helpers,t,()=>{
   b.value=t;b.dispatchEvent(new Event('input'));focus(b)
  })
 },'suggest','plain')
 suggest.setAttribute('aria-controls','helpers')
 suggest.setAttribute('aria-expanded','false')
 let done=add(r,'button',L(place===answers.length-1?'last':'next'),'next')
 done.className='gold';done.type='submit'
 let helpers=row(form);helpers.id='helpers'
 let links=row(W)
 if(place)btn(links,'prev',()=>{
  let t=clean(b.value)
  if(concern(t))return interrupted()
  answers[place]=t.length<=900?t:G.letters(t).slice(0,24).filter(q=>q.length<=900).join('')
  place--;askOne()
 },'prev','plain')
 else if(goBack)btn(links,'back',goBack,'back','plain')
 btn(links,'later',interrupted,'later','plain')
 form.onsubmit=e=>{
  e.preventDefault()
  if(composing||away||!form.isConnected)return
  let a=clean(b.value)
  if(concern(a))return interrupted(concern(a)==='personal')
  if(!word(a,24))return sayError('short',b)
  answers[place]=a
  if(++place<answers.length)askOne()
  else sign()
 }
 if(keyboard)focus(b)
}
function sign(){
 page('sign',L('signoff'))
 let f=add(W,'form'),b=field(f,'by','name',writerName)
 f.autocomplete='off'
 let notice=note('personal',f);notice.id='nameNote'
 b.setAttribute('aria-describedby','nameNote')
 let r=row(f)
 btn(r,'prev',()=>{writerName=b.value;place--;askOne()})
 let ready=add(r,'button',L(ticket[0]===2?'fold':'begin'),'ready');ready.className='gold'
 f.onsubmit=async e=>{
  e.preventDefault()
  let name=clean(b.value)
  if(!word(name,12))return sayError('noName',b)
  if(concern(name))return quiet(sign)
  writerName=name
  if(ticket[0]===2){
   if(ready.disabled)return
   ready.disabled=true;b.readOnly=true
   try{await wrap(ticket,name,answers.slice())}catch{
    if(ready.isConnected){ready.disabled=b.readOnly=false;sayError('unable')}
   }
  }else{
   let [_,l,n,s]=ticket,a=[]
   order(s).forEach((j,i)=>a[j]=answers[i])
   let x=[4,l,n,s,[name],a]
   if(valid(x,true))reveal(x);else sayError('full')
  }
 }
 focus(b)
}

// A separate slip per player. The editor's private key stays in this browser.
// Check each reply on arrival. Store its ciphertext and open it again for the reading.
const cache=new Map(),curve={name:'ECDH',namedCurve:'P-256'},bytes=s=>new TextEncoder().encode(s),
 pack=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
 unpack=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),j=>j.charCodeAt(0)),
 pair=()=>crypto.subtle.generateKey(curve,false,['deriveKey']),
 pub=async k=>pack(await crypto.subtle.exportKey('raw',k.publicKey))
async function key(privateKey,id){
 let publicKey=await crypto.subtle.importKey('raw',unpack(id),curve,false,[])
 return crypto.subtle.deriveKey({name:'ECDH',public:publicKey},privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
const sealParams=(l,id,j,iv)=>({name:'AES-GCM',iv,additionalData:bytes(JSON.stringify(['blanks',l,id,j]))})
const temporary=new Map()
let db,unavailable=false
async function transact(fn,write=false){
 if(!db)db=new Promise((resolve,reject)=>{
  let t=indexedDB.open('blanks',1)
  t.onupgradeneeded=()=>t.result.createObjectStore('desk',{keyPath:'id'})
  let blocked=false
  t.onblocked=()=>{blocked=true;reject()}
  t.onerror=reject
  t.onsuccess=()=>{
   let d=t.result
   if(blocked)return d.close()
   d.onversionchange=()=>d.close()
   resolve(d)
  }
 })
 let pending=db,d
 try{d=await pending}catch(e){if(db===pending)db=null;throw e}
 return new Promise((yes,no)=>{
  let tx,result
  try{tx=d.transaction('desk',write?'readwrite':'readonly')}
  catch(e){if(db===pending)db=null;throw e}
  tx.oncomplete=()=>yes(result);tx.onabort=no
  try{fn(tx.objectStore('desk'),v=>{result=v})}catch(e){tx.abort();no(e)}
 })
}
function good(g){
 return g&&alphabet(g.id,87)&&valid(g.x)&&g.x[0]===1&&g.privateKey?.type==='private'&&Array.isArray(g.slips)&&
 int(g.slips.length-2,floor(num(g.x[3])/2)-1)&&g.slips.every((s,i)=>s===null||valid(s)&&s[0]===3&&s[2]===g.id&&s[3]===i&&s[1]===g.x[1])
}
async function books(){
 try{
  let a=await transact((s,set)=>{let q=s.getAll();q.onsuccess=()=>set(q.result)})
  unavailable=false
  cache.clear();for(let g of a)if(good(g))cache.set(g.id,g)
 }catch{unavailable=true;cache.clear()}
 return [...temporary.values(),...cache.values()]
}
async function createGroup(x,n){
 let mark=epoch,k=await pair(),id=await pub(k),g={x,id,privateKey:k.privateKey,slips:Array(n).fill(null)}
 if(mark!==epoch)return
 try{await transact(s=>s.add(g),true)}catch{temporary.set(id,g)}
 if(mark===epoch)desk(g)
}
async function wrap(x,n,a){
 let mark=epoch,[_,l,id,j]=x,k=await pair(),iv=crypto.getRandomValues(new Uint8Array(12))
 let data=await crypto.subtle.encrypt(sealParams(l,id,j,iv),await key(k.privateKey,id),bytes(JSON.stringify([n,a])))
 let y=[3,l,id,j,await pub(k),pack(iv),pack(data)]
 if(mark!==epoch)return
 if(!valid(y)){place=answers.length-1;askOne();return sayError('full',$('#word'))}
 page('folded',L('waiting'),false)
 btn(W,'go',()=>send(y),'send','gold')
}
async function unwrap(g,y){
 let [_,l,id,j,ep,iv,data]=y
 if(l!==g.x[1]||id!==g.id||j>=g.slips.length)throw 0
 let raw=await crypto.subtle.decrypt(sealParams(l,id,j,unpack(iv)),await key(g.privateKey,ep),unpack(data))
 let v=JSON.parse(new TextDecoder('utf8',{fatal:true}).decode(raw))
 if(!arr(v,2)||!word(v[0],12)||!arr(v[1],2)||!v[1].every(s=>word(s,24)))throw 0
 return v
}
async function receive(y,paste=false){
 let mark=epoch,g=(await books()).find(g=>g.id===y[2])
 if(mark!==epoch)return
 function problem(k){
  if(mark!==epoch)return
  if(paste)return sayError(k,$('#reply'))
  page('sealed',L(k)+' · '+y[2].slice(-5))
  note('recover')
  btn(W,'pass',()=>send(y),'pass','gold')
  btn(W,'shelf',shelf)
 }
 if(!g)return problem(unavailable?'storeFail':'sealed')
 let i=y[3]
 try{await unwrap(g,y)}catch{return problem('openFail')}
 if(mark!==epoch)return
 try{
  if(!temporary.has(g.id)){
   let latest=await transact((store,set)=>{
    let req=store.get(g.id)
    req.onsuccess=()=>{
     let a=req.result
     if(!good(a))return
     if(!a.slips[i]){a.slips[i]=y;store.put(a)}
     set(a)
    }
   },true)
   if(!latest)return problem('sealed')
   cache.set(g.id,g=latest)
  }else if(!g.slips[i])g.slips[i]=y
  if(mark!==epoch)return
  if(!paste)try{
   history.replaceState(null,'',lobby());here=location.href
  }catch{}
  desk(g,JSON.stringify(g.slips[i])===JSON.stringify(y)?'stored':'duplicate')
 }catch{problem('storeFail')}
}
async function shelf(){
 page('shelf',L('shelf'))
 let mark=epoch,all=await books()
 if(mark!==epoch)return
 note(unavailable?'storeFail':'local')
 if(temporary.size)note('volatile')
 if(!all.length&&!unavailable)note('none')
 for(let g of all){
  let [_,l,n,s]=g.x
  button(row(W),iso(n)+' · '+tr(l,typeof s==='number'?'t'+s:'original')+' · '+g.id.slice(-5)+' · '+g.slips.filter(Boolean).length+'/'+g.slips.length,()=>desk(g))
 }
 btn(W,'back',homePage)
}
function desk(g,msg){
 let [_,l,n,s]=g.x
 lang=l;locale()
 page('group',title(s)+' · '+g.id.slice(-5))
 note(temporary.has(g.id)?'volatile':'groupTip')
 if(msg)requestAnimationFrame(()=>{if(mode==='group')I.textContent=L(msg)})
 let slips=add(W,'div','','slips')
 g.slips.forEach((r,j)=>{
  if(r)add(slips,'p',L('collect',{n:j+1}))
  else button(row(slips),L('give',{n:j+1}),()=>send([2,l,g.id,j,n,order(s).slice(j*2,j*2+2).map(i=>ask(s,i))]),'slip'+j)
 })
 if(g.slips.every(Boolean)){
  btn(W,'rest',async b=>{
   let mark=epoch;b.disabled=true
   try{
    let names=[],a=Array.from({length:num(s)},(_,i)=>choices(ask(s,i))[i%3])
    for(let [j,y] of g.slips.entries()){
     let [name,pair]=await unwrap(g,y)
     names.push(name);pair.forEach((t,k)=>a[order(s)[2*j+k]]=t)
    }
    if(mark!==epoch)return
    let x=[4,l,n,s,names,a]
    if(!valid(x,true))throw 0
    reveal(x)
   }catch{if(mark===epoch){b.disabled=false;sayError('openFail')}} },'join','gold')
 }else{
  let input=field(W,'paste','reply')
  input.type='url';input.spellcheck=false;input.autocapitalize='off'
  btn(W,'refresh',async()=>{
   let mark=epoch,latest=(await books()).find(a=>a.id===g.id)
   if(mark!==epoch)return
   if(!latest)return sayError(unavailable?'storeFail':'sealed',input)
   desk(latest)
   if($('#reply'))$('#reply').value=input.value
  })
  btn(W,'add',()=>{
   let old=location.href,y
   try{
    let u=new URL(input.value.trim())
    if(u.origin!==location.origin||!/^\/(?:es\/)?blanks\/you\/?$/.test(u.pathname)||!u.hash||u.hash.length>4097)throw 0
    try{history.replaceState(history.state,'',u.hash);y=G.read()}finally{history.replaceState(history.state,'',old)}
    if(!valid(y)||y[0]!==3)throw 0
   }catch{return sayError('bad',input)}
   if(y[2]!==g.id)return sayError('missing',input)
   receive(y,true)
  })
 }
 let r=row(W)
 btn(r,'shelf',shelf)
 btn(r,'forget',async()=>{
  if(!confirm(L('sure')))return
  let mark=epoch
  if(!temporary.delete(g.id))try{await transact(s=>s.delete(g.id),true)}
  catch{if(mark===epoch)sayError('storeFail');return}
  cache.delete(g.id);if(mark===epoch)shelf()
 },'forget','plain')
}

function soundLabel(){
 label('#sound',L(retry?'retry':muted?'off':'on'))
 $('#sound').setAttribute('aria-pressed',String(!muted&&!retry))
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function listen(){
 if(muted||away||job)return
 hush()
 let a
 function fail(){
  if(a&&ac!==a)return
  hush();retry=true;soundLabel()
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource(),started=false
  function state(){
   if(ac!==a)return
   if(a.state!=='running'){if(started||a.state==='interrupted'||a.state==='closed')fail();return}
   if(started||!s.buffer)return
   let t=mode==='intro'?introTime:0
   if(mode!=='intro'||t>=.95)s.onended=()=>{if(ac===a)hush()}
   if(mode==='intro'&&t>=.95)s.start(0,8.28+t,max(.01,3.68-t))
   else if(mode==='intro'){
    s.start(0,1.68+t,.95-t)
    let q=a.createBufferSource();q.buffer=s.buffer;q.connect(a.destination)
    q.start(a.currentTime+.95-t,9.23,2.7);q.onended=()=>{if(ac===a)hush()}
   }else s.start(0,1.66,.49)
   started=true;retry=false;soundLabel()
  }
  let clock=a.currentTime,ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  function attempt(){try{state()}catch{fail()}}
  a.onstatechange=attempt
  a.resume().then(attempt,fail)
  if(!sound)sound=track()
  s.buffer=sound;s.connect(a.destination)
  attempt();setTimeout(()=>{if(ac===a&&(!started||a.currentTime<=clock))fail()},1100)
 }catch{fail()}
}
$('#sound').onclick=()=>{
 muted=!muted&&!retry;retry=false;soundLabel()
 if(muted)hush();else listen()
}
function draw(){
 if(job||away)return
 if(mode==='issue'){artwork();return}
 let t=mode==='intro'?introTime:0
 frame(C.getContext('2d'),480,600,()=>room(3+t,E((t-1.42)/.72),E((t-.95)/.12)-E((t-1.26)/.17),mode==='intro'&&t<.95?1:0,mode==='intro'&&t<1?.87:.04))
}
function reveal(x){
 if(sensitive(x)||x[5].some(concern)||x[4].some(concern))return quiet()
 published=x;page('intro',L('title'),false)
 let a=add(W,'p','','aside');a.setAttribute('role','status')
 introTime=calm.matches?3:0;startTime=now()
 a.textContent=calm.matches?['typer','laugh','throat'].map(k=>L(k)).join('\n'):L('typer')
 btn(W,'start',()=>issue(),'start','gold')
 if(!calm.matches){listen();tick()}
 else draw()
}
function tick(){
 if(mode!=='intro'||away||job)return
 if(calm.matches){hush();label('#aside',['typer','laugh','throat'].map(k=>L(k)).join('\n'));introTime=3;draw();return}
 introTime=now()-startTime
 if(introTime>=3.8){issue();return}
 let s=L(introTime<1?'typer':introTime<2.15?'laugh':'throat')
 if($('#aside').textContent!==s)label('#aside',s)
 draw();raf=requestAnimationFrame(tick)
}
function artwork(){
 if(!$('#art'))return
 frame($('#art').getContext('2d'),480,600,()=>room(2,1,0,0,.2,1,$('#copy').hidden?'':published[5][0]))
 hat($('#hat').getContext('2d'))
}
function issue(){
 let x=published,[_,l,n,s,names,words]=x
 page('issue',title(s))
 hide('#attic');$('#spread').className='wide'
 let r=row(W)
 btn(r,'read',()=>read(0),'pace','gold')
 btn(r,'all',()=>read(-1))
 let warning=note('voiceNote')
 warning.id='voiceNote';r.before(warning)
 btn(r,'speak',()=>speak(0)).setAttribute('aria-describedby','voiceNote')
 let notice=add(W,'p','','heard');notice.setAttribute('role','status')
 let pad=add($('main'),'div','','reading');R.before(pad);pad.hidden=true
 let cover=add(R,'div','','cover')
 function canvas(p,id,w,h){let a=add(p,'canvas','',id);a.width=w;a.height=h;a.setAttribute('aria-hidden','true')}
 canvas(cover,'art',480,600)
 let titleBox=add(cover,'div')
 add(titleBox,'strong',L('mast'));add(titleBox,'span',L('price'))
 add(R,'h2',title(s))
 let by=add(R,'p');by.className='credit'
 let [before,after]=dict.get('credits')[lang].split('{names}')
 by.append(before,iso(n))
 names.forEach((name,j)=>{by.append(' · ');add(by,'bdi',name).style.color=colors[j]})
 by.append(after)
 let copy=add(R,'div','','copy')
 turns=script(s).map(parts=>{
  let p=add(copy,'p'),marks=[],line=''
  for(let piece of parts){
   if(typeof piece==='number'){
    let answer=words[piece],b=add(p,'bdi',answer)
    let who=names.length===1?0:floor(order(s).indexOf(piece)/2)
   b.className='answer';b.style.setProperty('--color',colors[who]&&who<names.length?colors[who]:'#725014')
   b.title=names[who]||L('writer')
   if(names.length>1){
    let credit=add(p,'span',' ('+iso(b.title)+')')
    credit.className='source'
   }
    marks.push({b,at:line.length,end:line.length+answer.length})
    line+=answer
   }else{line+=piece;p.append(piece)}
  }
  p.dir='auto'
  return {p,marks,line}
 })
 let ad=add(R,'div','','ad');canvas(ad,'hat',360,228)
 let pitch=add(ad,'div');add(pitch,'strong',L('hat'));pitch.append(L('advert'))
 copy.hidden=true;ad.hidden=true
 R.tabIndex=-1;R.hidden=false;shown=-1;artwork()
 let live=add(W,'div','','announce');live.setAttribute('role','status');live.setAttribute('aria-atomic','true')
 let share=$('#share')
 O.hidden=true
 if(fit(x))note('personal',O)
 else note('long',O)
 note('movieNote',O)
 let bar=row(O)
 if(fit(x))btn(bar,'go',()=>send(x),'send','gold')
 let f=btn(bar,'film',()=>{},'film');f.onclick=encode
 btn(bar,'print',printIssue,'print')
 O.append(share)
}
function sheet(i,voice=false){
 R.hidden=false
 if($('#copy').hidden){$('#copy').hidden=false;artwork()}
 shown=i
 turns.forEach(({p,marks},j)=>{
  p.hidden=i>=0&&j>i
  marks.forEach(m=>m.b.classList.toggle('lit',!voice&&j===i))
 })
 O.hidden=$('#ad').hidden=i>=0&&i<turns.length-1
}
function positionReader(){
 let bar=$('#reading'),p=turns[shown]?.p
 if(!bar||bar.hidden||!p)return
 R.before(bar);bar.classList.remove('inline')
 let height=bar.offsetHeight+12
 if(height>innerHeight*.34&&!speaking){
  p.after(bar);bar.classList.add('inline');height=0
 }
 R.style.setProperty('--bar',height+'px')
}
function follow(p){
 positionReader()
 p.scrollIntoView({block:'start',behavior:'instant'})
}
addEventListener('resize',positionReader)
function read(i){
 stopVoice()
 sheet(i)
 let box=$('#reading');box.hidden=i<0
 if(i<0){R.before(box);R.focus({preventScroll:true});R.scrollIntoView({block:'start'});return}
 box.replaceChildren()
 let r=row(box)
 let prev=btn(r,'prevLine',()=>read(shown-1))
 prev.disabled=!i
 let next=btn(r,i===turns.length-1?'all':'nextLine',()=>read(shown===turns.length-1?-1:shown+1),'forward','gold')
 btn(r,'speak',()=>speak(i),'readVoice').setAttribute('aria-describedby','voiceNote')
 follow(turns[i].p)
 next.focus({preventScroll:true})
 $('#announce').replaceChildren(turns[i].line)
}
function stopVoice(){
 speechId++;clearTimeout(timer)
 if(speaking)try{speechSynthesis.cancel()}catch{}
 speaking=false
}
function speak(i){
 stopVoice();hush()
 let mark=speechId,id=0,engine
 try{engine=window.speechSynthesis}catch{}
 label('#heard','')
 function fail(){
  if(mark!==speechId)return
  read(i);label('#heard',L('unheard'))
  let hint=add($('#reading'),'small',L('unheard'))
  hint.id='voiceError';$('#forward').setAttribute('aria-describedby',hint.id)
  positionReader()
 }
 if(!engine||!window.SpeechSynthesisUtterance)return fail()
 speaking=true
 let bar=$('#reading');bar.replaceChildren();bar.hidden=false
 let r=row(bar)
 let stop=btn(r,'stop',()=>read(i))
 btn(r,'all',()=>read(-1),'voiceAll')
 function line(){
  if(mark!==speechId||away)return
  if(i===turns.length){
   stopVoice();sheet(-1);bar.hidden=true;R.focus({preventScroll:true});return
  }
  sheet(i)
  let part=turns[i],scope=++id,u
  try{u=new SpeechSynthesisUtterance(part.line);u.lang=lang?'es-MX':'en-US';u.rate=.91}
  catch{return fail()}
  follow(part.p);stop.focus({preventScroll:true})
  const current=()=>mark===speechId&&scope===id
  u.onboundary=e=>{
   if(current()&&e.name==='word')for(let m of part.marks)
    m.b.classList.toggle('lit',m.at<=e.charIndex&&m.end>e.charIndex)
  }
  u.onstart=()=>{
   if(!current())return
   clearTimeout(timer);timer=setTimeout(()=>{if(current())fail()},65000)
  }
  u.onerror=()=>{if(current())fail()}
  u.onend=()=>{if(current()){clearTimeout(timer);i++;line()}}
  timer=setTimeout(()=>{if(current())fail()},5000)
  try{engine.speak(u)}catch{fail()}
 }
 line()
}
function printIssue(){preparePrint();window.print()}
addEventListener('beforeprint',preparePrint)
function preparePrint(){
 if(mode!=='issue')return
 stopVoice();sheet(-1);R.before($('#reading'));hide('#reading')
 // Fit the actual words, including long unbroken answers, at the ink width.
 let proof=R.cloneNode(true)
 proof.setAttribute('aria-hidden','true')
 proof.style.cssText='visibility:hidden;position:absolute;left:-5000px;top:0;width:184mm;max-width:none;padding:5mm 6mm;border:1px solid;margin:0;line-height:1.32'
 document.body.append(proof)
 proof.querySelector('#cover canvas').style.width='30mm'
 proof.querySelector('strong').style.fontSize='26pt'
 proof.querySelector('h2').style.cssText='font-size:1.4em;margin:8px 0 4px'
 proof.querySelector('#hat').style.width='27mm'
 for(let e of proof.querySelectorAll('#ad,.credit,#cover span'))e.style.fontSize='.8em'
 let size=16
 for(;size>10;size-=.25){
  proof.style.fontSize=size+'pt'
  if(proof.offsetHeight<=240*96/25.4)break
 }
 proof.remove();R.style.setProperty('--size',size+'pt')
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
const support=import('/weightless/movie.js').catch(()=>null)
let plan=null
async function encode(){
 if(job)return job.abort()
 if(away||mode!=="issue")return
 if(file)return share(file)
 stopVoice();hush();clearShare();if(!$('#copy').hidden){sheet(-1);hide("#reading")}
 let x=filmData(published),me=job=new AbortController(),signal=me.signal,F=$('#film'),
 buttons=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 buttons.forEach(b=>b.disabled=true)
 function onProgress(q){if(!signal.aborted)F.textContent=L('cancel',{n:round(100*clip(q))})}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30,bitrate:4200000}
  if(!plan){
   let lib=await support,pcm,test
   if(signal.aborted)return
   try{pcm=track();test=await lib?.canFilm({...spec,sound:pcm})}catch{}
   await document.fonts?.ready
   if(signal.aborted)return
   if(!test?.ok&&pcm&&window.VideoEncoder&&window.AudioEncoder)try{
    let blob=await fixedWebm(x,pcm,signal,onProgress)
    if(!signal.aborted)file=new File([blob],L('webm'),{type:blob.type})
    return
   }catch{if(signal.aborted)return}
   if(!test?.ok){pcm=null;test=await lib.canFilm({...spec,sound:false})}
   if(signal.aborted)return
   if(!test.ok)throw 0
   plan={lib,pcm}
   if(test.how!=='fast')return
  }
  let {lib,pcm}=plan,withAudio=!!pcm
  let {blob}=await lib.film({...spec,sound:pcm,signal,seconds,onProgress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted){
   file=new File([blob],L('mp4'),{type:'video/mp4'})
   if(!withAudio)I.textContent=(L('silent'))
  }
 }catch{if(!signal.aborted)I.textContent=L(fit(published)?'fail':'printInstead')}
 finally{
  buttons.forEach(b=>b.disabled=false);if(job===me)job=null
  F.textContent=L(file?'download':plan?'record':'film')
  draw()
 }
}
async function share(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}
 catch(e){if(e.name==='AbortError')return}
 if(f!==file||mode!=="issue")return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing')
}

function locale(){
 document.documentElement.lang=lang?'es':'en'
 document.title=L('title')
}
function lobby(){return lang?'/es/blanks/':'/blanks/'}
$('#homeDesk').onclick=()=>{
 if(job)return
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname))try{
  history.pushState(null,'',lobby());here=location.href
 }catch{location.assign(lobby());return}
 homePage()
}
function broken(){
 lang=home;locale();start([1,lang,L('sampleBy'),0],homePage)
 label('#bad',L('broken'))
}
function load(){
 job?.abort();here=location.href;label('#bad','')
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage()
 let x
 try{x=G.read();if(!valid(x))throw 0}catch{return broken()}
 lang=x[1];locale()
 if(x[0]===3){page('opening',L('working'));receive(x)}
 else if(x[0]===4)reveal(x)
 else start(x)
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let b of [I,...I.querySelectorAll('button')])for(let n of b.childNodes)
  if(n.nodeType===3&&messages.has(n.data))n.data=messages.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
G.nap(()=>{
 away=true;hush();cancelAnimationFrame(raf);job?.abort()
 if(speaking)read(shown)
},()=>{
 away=false;navigate()
 if(mode==='intro'){
  cancelAnimationFrame(raf);draw()
  if(calm.matches)tick()
  else if(!muted&&!$('#resume')){
   btn(W,'resume',b=>{
    b.remove();startTime=now()-introTime;listen();tick()
   })
  }else if(muted){startTime=now()-introTime;tick()}
 }
 else draw()
})
load()
Promise.all([400,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.BLANKS={seconds,draw:(ctx,t)=>film(ctx,clip(t/seconds)*seconds,sample)}
})()
