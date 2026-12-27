"""python3 es/second.py FILE NAME [NAME..]: corrections (English|Spanish) from a second reader, into the es.txt of the pages that have the line. says what it could not place"""
import sys
C={}
for l in open(sys.argv[1],encoding='utf-8').read().split('\n'):
    if '|' in l and not l.startswith('#'): a,b=l.split('|',1); C[a]=b
seen=set()
for n in sys.argv[2:]:
    p=f'/home/claude/work/{n}/es.txt'; L=open(p,encoding='utf-8').read().rstrip('\n').split('\n'); k=0
    for i,l in enumerate(L):
        a=l.split('|',1)[0]
        if '|' in l and a in C:
            seen.add(a)
            if l!=a+'|'+C[a]: L[i]=a+'|'+C[a]; k+=1
    open(p,'w',encoding='utf-8').write('\n'.join(L)+'\n'); print(n,k,'changed')
print('not placed:',[a for a in C if a not in seen])
