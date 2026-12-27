"""pull this. december 27. python3 next16.py string [dream]"""
import sys; want=sys.argv[1:]
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[
("/crayon/","/string/","pull this.","red wool, a wooden floor, and a cat who says she’s asleep.","yarn wool red+wool ball+of+yarn ball+of+wool cat cats kitten kitty ginger+cat handwriting my+handwriting own+handwriting handwritten hand+written draw drawing doodle doodles scribble scribbles write+with+my+finger draw+with+my+finger signature hidden+message secret+message tangle tangled knot string pull pull+this lana lana+roja ovillo estambre hilo gato gata gatos gatito gatita letra+a+mano mi+letra a+mano escrito+a+mano dibujar dibujo dibujito garabato firma mensaje+escondido mensaje+secreto enredo nudo jalar wolle garn katze handschrift zeichnen zeichnung laine chat chaton ecriture dessin dessiner gomitolo gatto scrittura disegno disegnare novelo gato+laranja desenho desenhar kat wol tekening katt garn ritning","crayon telephone","jala.","lana roja, un piso de madera y una gata que dice que está dormida."),
("/goodmorning/","/dream/","you were in my dream.","wipe the glass, before it goes.","dream dreams dreamed dreamt dreaming i+had+a+dream i+had+a+dream+about+you i+dreamed+about+you i+dreamt+about+you you+were+in+my+dream you+were+in+my+dreams you+were+in+a+dream weird+dream strange+dream funny+dream crazy+dream last+night+i+dreamed somebody+was+in+my+dream someone+was+in+my+dream mom+was+in+my+dream dad+was+in+my+dream she+was+in+my+dream he+was+in+my+dream visited+me+in+a+dream misted+glass foggy+window wipe+the+glass sueno suenos sone sone+contigo sone+con+alguien sone+con+mi+mama sone+con+mi+papa tuve+un+sueno saliste+en+mi+sueno estabas+en+mi+sueno anoche+sone sueno+raro vidrio+empanado traum traume getraumt reve reves j+ai+reve sogno sognato sonho sonhei droom gedroomd","goodmorning sleeps weatherman","saliste en mi sueño.","limpia el vidrio, antes de que se vaya."),
]
mark="L6('/painted/','/films/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E:
    if e[1].strip('/') in want and f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',e[1])
C={'string':(118,0,420),'dream':(262,0,420)}
for n,c in C.items():
    if n in want and f"'{n}':(" not in s: s=s.replace("CROP={",f"CROP={{'{n}':{c},".replace(' ',''),1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
for l in '''string | ginger+cat chair red+yarn wooden+floor gata+anaranjada silla lana+roja piso+de+madera
dream | mist greenhouse heron ship+wheel nightshirt sea+view invernadero garza timon camison vaho'''.split('\n'):
    n=l.split(' |')[0]
    if n in want and '\n'+n+' |' not in s: s+='\n'+l
open(p,'w',encoding='utf-8').write(s+'\n')
