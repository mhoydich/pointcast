"""three more, after onemoresong"""
p='/home/claude/work/newdoor/build.py'; s=open(p,encoding='utf-8').read()
E=[
("/sign/","/signhere/","sign my cast.","a flamingo, sixteen signatures and one marker on its last legs.","sign+my+cast cast plaster+cast plaster broken+leg broke+a+leg broke+his+leg broke+her+leg broken+arm broke+an+arm broken+wrist sprained+ankle crutches surgery after+surgery operation tonsils get+well get+well+soon get+well+card get+well+soon+card feel+better recovery recovering in+the+hospital group+card sign+a+card sign+a+cast everybody+sign everyone+signs signatures signature markers draw+on+it doodle stamp pillowcase flamingo stork from+all+of+us from+the+team from+the+class classmates teammates skiing ski+accident fell+off ladder trampoline yeso firmar+el+yeso firma+mi+yeso enyesado enyesada escayola escayolado pierna+rota brazo+roto se+rompio+la+pierna se+rompio+el+brazo fractura muletas esguince operacion que+te+mejores firmar firmas tarjeta+para+firmar de+parte+de+todos funda+de+almohada flamenco ciguena gips gipsbein gute+besserung platre jambe+cassee bon+retablissement gesso gamba+rotta buona+guarigione perna+quebrada melhoras gipsbeen beterschap","sign visiting","firma mi yeso.","un flamenco, dieciséis firmas y un plumón que ya casi no pinta."),
("/porchlight/","/welcomehome/","he heard the gate.","one slipper, a whole cushion and a letter on the mat.","welcome+home welcome+back coming+home came+home back+home home+from+a+trip home+from+the+hospital home+from+college back+from+vacation first+night+home long+day after+a+long+day long+week rough+day bad+day tired dog dogs puppy terrier happy+dog excited+dog dog+greeting belly+rub good+boy good+dog letter+on+the+mat letter front+door key keys doormat slipper cushion soup missed+you we+missed+you glad+you+re+home bienvenido bienvenida bienvenido+a+casa bienvenida+a+casa ya+llegaste llegaste regreso+a+casa de+vuelta+en+casa volviste dia+largo semana+pesada perro perrito cachorro perro+feliz carta tapete llave puerta pantufla cojin te+extranamos willkommen+zuhause willkommen+daheim hund bienvenue+a+la+maison chien bentornato bentornata cane bem+vindo+de+volta welkom+thuis hond","porchlight dog","te oyó llegar.","una pantufla, un cojín entero y una carta en el tapete."),
("/newhome/","/houserules/","house rules.","one sock, the good scissors and a hedgehog with the last word.","house+rules rules family+rules our+rules the+rules roommate roommates flatmates housemates living+together moving+in+together new+house new+home new+apartment housewarming housewarming+gift cross+stitch cross+stitch+pattern crossstitch embroidery sampler needlework stitch stitching sewing needle thread pattern free+pattern printable print+it wall+art home+sweet+home kitchen+rules cabin+rules dorm dorm+room family+sayings things+we+say inside+joke inside+jokes things+my+family+says hedgehog sock scissors grandmas+house reglas reglas+de+casa reglas+de+la+casa reglas+de+la+cocina roomies companeros+de+piso casa+nueva departamento+nuevo piso+nuevo regalo+para+la+casa punto+de+cruz bordado bordar patron patron+de+punto+de+cruz hogar+dulce+hogar cuadro+para+la+cocina frases+de+mi+familia dichos+de+la+familia eriza erizo calcetin tijeras hausordnung hausregeln kreuzstich point+de+croix regles+de+la+maison regole+di+casa punto+croce regras+da+casa ponto+cruz huisregels borduren","newhome petition","reglas de casa.","un calcetín, las tijeras buenas y una eriza que tiene la última palabra."),
]
import sys; want=sys.argv[1:]
mark="L6('/karaoke/','/onemoresong/'"; i=s.index(mark); j=s.index('\n',i)+1
for e in E[::-1]:
    n=e[1].strip('/')
    if n in want and f"'{e[1]}'" not in s: s=s[:j]+'L6('+','.join("'"+x.replace("'","’")+"'" for x in e)+')\n'+s[j:]; print('added',n)
C={'signhere':(150,0,330),'welcomehome':(330,20,400),'houserules':(190,0,420)}
for n,c in C.items():
    if n in want and f"'{n}':(" not in s: s=s.replace("CROP={",f"CROP={{'{n}':{c},".replace(' ',''),1)
open(p,'w',encoding='utf-8').write(s)
p='/home/claude/work/door2/see.txt'; s=open(p,encoding='utf-8').read().rstrip('\n')
for l in '''signhere | flamingo armchair cast marker paw+print clock flamenco sillon yeso plumon huella reloj
welcomehome | green+door ears lantern night puerta+verde orejas farol noche
houserules | cross+stitch needle red+thread linen hedgehog punto+de+cruz aguja hilo+rojo lino eriza'''.split('\n'):
    n=l.split(' |')[0]
    if n in want and '\n'+n+' |' not in s: s+='\n'+l
open(p,'w',encoding='utf-8').write(s+'\n')
