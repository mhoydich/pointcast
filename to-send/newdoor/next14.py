"""four more from december 27. python3 next14.py NAME…"""
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[
("/textme/","/noreply/","you don’t have to answer this.","a note, two moles, and the reply button going out of the door.","no+reply no+reply+needed no+need+to+reply no+need+to+answer don+t+have+to+answer dont+have+to+answer don+t+have+to+reply you+don+t+have+to+answer no+response+needed no+answer+needed no+pressure without+asking+a+question too+many+messages unread+messages inbox never+answers never+texts+back doesn+t+answer doesn+t+text+back left+on+read ghosting ghosted haven+t+heard+from quiet+lately gone+quiet new+parents moles mole reply+button trolley no+hace+falta+contestar no+hace+falta+que+contestes no+tienes+que+contestar no+me+contestes sin+respuesta no+contesta no+me+contesta nunca+contesta en+visto me+dejo+en+visto mensajes+sin+leer muchos+mensajes topos topo keine+antwort pas+besoin+de+repondre non+serve+rispondere nao+precisa+responder inget+svar","textme howareyou","no hace falta que contestes.","una nota, dos topos y el botón de contestar saliendo por la puerta."),
("/truce/","/youwereright/","you were right.","a small band, a heron’s speech and a plaque in cast iron.","you+were+right you+re+right you+are+right she+was+right he+was+right they+were+right was+right i+was+wrong i+got+it+wrong admit admit+it told+me+so told+you+so i+told+you+so should+have+listened didn+t+listen settle+an+argument lost+the+argument won+the+argument plaque certificate unveiling speech tuba heron tenias+razon tienes+razon tenia+razon tuvo+razon me+equivoque te+lo+dije me+lo+dijiste debi+hacerte+caso no+te+hice+caso placa diploma certificado garza ceremonia du+hattest+recht hattest+recht tu+avais+raison avevi+ragione tinha+razao je+had+gelijk du+hade+ratt","truce awards","tenías razón.","una banda chiquita, el discurso de una garza y una placa de hierro."),
("/afteryou/","/holdthis/","could you hold this a second?","it’s a goose. it comes back with a cello on top.","hold+this hold+this+for+me hold+on hold+on+a+second hold+it hold+my goose geese cello jelly ladder pile stack stacking tower balance balancing back+and+forth pass+it+back something+heavy carry+this carry+something help+me+carry share+a+worry small+worry a+worry brown+paper sujetar sujeta sujeta+esto sujetame sostener sosten+esto detenme+esto agarrame+esto cargar me+ayudas+a+cargar ganso gansos chelo violonchelo gelatina escalera pila torre equilibrio ida+y+vuelta una+preocupacion papel+cafe gans cello+und+gans oie oca pato gas","afteryou ducks","¿me sujetas esto un segundo?","es un ganso. y vuelve con un chelo encima."),
("/porchlight/","/hug/","this is a hug.","he asks first, and he lets go when you do.","hug hugs a+hug big+hug bear+hug send+a+hug sending+a+hug sending+hugs virtual+hug need+a+hug needs+a+hug could+use+a+hug wish+i+could+hug wish+i+could+hug+you give+you+a+hug give+her+a+hug give+him+a+hug hold+me cuddle bear walrus octopus hedgehog snow+at+the+door abrazo abrazos un+abrazo mandar+un+abrazo mandarle+un+abrazo te+mando+un+abrazo abrazo+de+oso abrazo+virtual abrazar abrazame quisiera+abrazarte quiero+abrazarte necesito+un+abrazo apapacho apapachos oso morsa pulpo erizo umarmung drucker calin bisou abbraccio abbracci abraco abracos knuffel omhelzing kram kramar","porchlight awake","esto es un abrazo.","primero pregunta, y te suelta cuando tú quieras."),
]
import sys; want=sys.argv[1:]
mark="L6('/dial/','/tincan/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E[::-1]:
    n=e[1].strip('/')
    if n in want and f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',n)
C={'noreply':(196,96,316),'youwereright':(190,10,400),'holdthis':(380,0,420),'hug':(395,0,405)}
for n,c in C.items():
    if n in want and f"'{n}':(" not in s: s=s.replace("CROP={",f"CROP={{'{n}':{c},".replace(' ',''),1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
for l in '''noreply | two+moles overalls red+button trolley open+door dos+topos overol boton+rojo carrito puerta+abierta
youwereright | iron+plaque red+curtain band pigeon bunting placa+de+hierro cortina+roja banda paloma banderines
holdthis | white+goose knitted+sleeves paving+stones cello jelly ganso+blanco mangas+tejidas adoquines chelo gelatina
hug | bear snow lamp green+door oso nieve farol puerta+verde'''.split('\n'):
    n=l.split(' |')[0]
    if n in want and '\n'+n+' |' not in s: s+='\n'+l
open(p,'w',encoding='utf-8').write(s+'\n')
