"""the wall of little painted films, december 27. python3 next15.py"""
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[("/painted/","/films/","little painted films","a few seconds each. what you send is the film itself.",
"painted+film painted+films little+film little+films short+film short+films film+to+send films+to+send video+to+send videos+to+send video+to+text send+a+video text+a+video animated animation animated+card watercolor gouache linocut cut+paper felt three+kings three+kings+day epiphany lunar+new+year chinese+new+year seollal tet spring+festival year+of+the+sheep year+of+the+goat ramadan ramadan+mubarak eid eid+mubarak eid+al+fitr nowruz norooz persian+new+year newroz holi happy+holi festival+of+colors -good+morning -good+night -sorry -i+m+sorry -proud+of+you -so+proud+of+you -miss+you -i+miss+you -good+luck -new+baby -congratulations -thank+you -get+well -happy+birthday corto cortos cortos+pintados video+para+mandar videos+para+mandar mandar+un+video animacion acuarela dia+de+reyes reyes+magos ano+nuevo+lunar ano+nuevo+chino feliz+eid feliz+ramadan feliz+nowruz feliz+holi -buenos+dias -buenas+noches -perdon -te+extrano -suerte -felicidades -gracias -que+orgullo selamat+hari+raya selamat+berpuasa iyi+bayramlar ramazan bayram bonne+fete+de+l+aid bon+ramadan aid chuc+mung+nam+moi","painted clips","cortos pintados","duran unos segundos. lo que mandas es el video."),]
mark="body=before(body,'/clips/for/',li('/painted/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E:
    if f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',e[1])
if "'films':(" not in s: s=s.replace("CROP={","CROP={'films':(26,34,352),",1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
if '\nfilms |' not in s: s+='\nfilms | toaster sun window fridge museum guard paintings tostador sol ventana refri museo guardia cuadros'
open(p,'w',encoding='utf-8').write(s+'\n')
