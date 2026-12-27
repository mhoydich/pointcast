"""a matinee. december 27. python3 next18.py matinee"""
import sys; want=sys.argv[1:]
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[
("/films/","/matinee/","a matinee.","five little films in a row, in a small cinema, with their name on the ticket.","matinee cinema movie+night movies movie+theater movie+theatre the+movies go+to+the+movies watch+a+movie watch+a+film watch+together something+to+watch film+night popcorn ticket tickets double+feature film+festival home+cinema day+in+bed long+week sick+day a+few+films several+films films+in+a+row all+the+films cine matine peliculas noche+de+peliculas ir+al+cine palomitas entrada+de+cine funcion+de+cine ver+una+pelicula algo+para+ver cortos+seguidos kino filmabend cinema+maison soiree+cinema bioscoop filmavond serata+cinema sessao+de+cinema","films pressplay staffpick","una matiné.","cinco cortos seguidos, en un cine chiquito, con su nombre en la entrada."),
]
mark="L6('/painted/','/films/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E:
    if e[1].strip('/') in want and f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',e[1])
C={'matinee':(395,0,420)}
for n,c in C.items():
    if n in want and f"'{n}':(" not in s: s=s.replace("CROP={",f"CROP={{'{n}':{c},".replace(' ',''),1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
for l in '''matinee | curtain velvet screen bear popcorn rabbit owl seats footlights telon terciopelo pantalla oso palomitas coneja buho butacas'''.split('\n'):
    n=l.split(' |')[0]
    if n in want and '\n'+n+' |' not in s: s+='\n'+l
open(p,'w',encoding='utf-8').write(s+'\n')
