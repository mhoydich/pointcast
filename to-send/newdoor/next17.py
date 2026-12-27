"""first light. december 27. python3 next17.py firstlight [matinee]"""
import sys; want=sys.argv[1:]
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[
("/firstfoot/","/firstlight/","first light.","bring up the sun with your thumb. it’ll wait.","first+light sunrise sun+rise sun+up dawn daybreak new+year+s+day new+years+day new+year+day new+year+s+morning new+years+morning new+year+morning good+morning+new+year happy+new+year+morning first+morning first+morning+of+the+year first+day+of+the+year january+1 jan+1 morning+after+new+year bring+up+the+sun bakery -good+morning amanecer alba aurora primera+luz salida+del+sol dia+de+ano+nuevo primer+dia+del+ano primera+manana primera+manana+del+ano buenos+dias+ano+nuevo 1+de+enero sonnenaufgang neujahr neujahrsmorgen neujahrstag lever+du+soleil jour+de+l+an le+jour+de+l+an capodanno nascer+do+sol primeiro+dia+do+ano zonsopgang nieuwjaarsdag soluppgang nyarsdagen","firstfoot goodmorning newyear","primera luz.","sube el sol con el pulgar. te espera."),
]
mark="L6('/midnights/','/firstfoot/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E:
    if e[1].strip('/') in want and f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',e[1])
C={'firstlight':(40,0,420)}
for n,c in C.items():
    if n in want and f"'{n}':(" not in s: s=s.replace("CROP={",f"CROP={{'{n}':{c},".replace(' ',''),1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
for l in '''firstlight | sunrise bakery crow chimney rooftops bicycle baguettes amanecer panaderia cuervo chimenea techos bicicleta'''.split('\n'):
    n=l.split(' |')[0]
    if n in want and '\n'+n+' |' not in s: s+='\n'+l
open(p,'w',encoding='utf-8').write(s+'\n')
