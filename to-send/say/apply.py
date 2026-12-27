"""es-a.txt and es-b.txt with their readers' corrections -> scripts/say/es.txt"""
import re
out=[]; helps=[]
for h in 'ab':
    t=open(f'es-{h}.txt',encoding='utf-8').read().rstrip('\n')+'\n'; e=open(f'es-{h}.edits.txt',encoding='utf-8').read(); n=0
    for a,b in re.findall(r'^<<<<\n(.*?)\n====\n(.*?)\n>>>>$',e,flags=re.S|re.M):
        if t.count(a)!=1:
            if a.startswith(('si temes','si dice que','si es peor','y esta es')): helps.append(b); continue
            raise SystemExit((h,t.count(a),a[:120]))
        t=t.replace(a,b); n+=1
    print(h,n,'corrections'); out.append(t.strip())
t='\n\n'.join(out)+'\n'
# mine
for a,b in (('soy [alex], de la casa de al lado','soy [tu nombre], de la casa de al lado'),('## si este año murió alguien — aquí va el nombre de quien murió','## si este año murió alguien (aquí va su nombre)')):
    assert t.count(a)==1,a; t=t.replace(a,b)
open('/home/claude/pointcast/scripts/say/es.txt','w',encoding='utf-8').write(t); print(len(helps),'for the two safety blocks')
en=open('/home/claude/pointcast/scripts/say/en.txt',encoding='utf-8').read()
P=lambda t:{p.split('\n')[0][2:].strip():p for p in re.split(r'\n(?=# )','\n'+t.strip())if p.strip().startswith('# ')} 
P=lambda t:{x.strip().split('\n')[0]:x for x in re.split(r'^# ',t,flags=re.M) if x.strip()}
A,B=P(en),P(t); print(len(A),len(B),sorted(set(A)^set(B)))
for k in A:
    a,b=A[k],B.get(k,''); n=lambda s:(len(re.findall(r'^- ',s,flags=re.M)),len(re.findall(r'^## ',s,flags=re.M)),len(re.findall(r'^not:',s,flags=re.M)),re.findall(r'^send: (.*)$',s,flags=re.M))
    if n(a)!=n(b): print(k,n(a),n(b))
