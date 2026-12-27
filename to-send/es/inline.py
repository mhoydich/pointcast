"""python3 es/inline.py NAME: a page whose script carries its own Spanish; its list wins over es.txt wherever they differ"""
import re,sys
n=sys.argv[1]; js=open(f'/home/claude/pointcast/public/{n}/{n}.js',encoding='utf-8').read(); p=f'/home/claude/work/{n}/es.txt'; es=dict(l.split('|',1) for l in open(p,encoding='utf-8').read().strip().split('\n') if '|' in l); tab={}
for block in re.findall(r'`([^`]*)`',js):
    ls=[l for l in block.split('\n') if l.count('|')==1]
    if len(ls)>12:
        for l in ls: a,b=l.split('|'); tab[a]=b
dif=[(k,es.get(k),v) for k,v in tab.items() if es.get(k)!=v]; print(n,'es.txt',len(es),'in the script',len(tab),'different',len(dif)); [print('  ',d) for d in dif]
open(p,'w',encoding='utf-8').write('\n'.join(f'{k}|{v}' for k,v in {**es,**tab}.items())+'\n')
