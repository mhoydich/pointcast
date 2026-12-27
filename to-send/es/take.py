"""python3 es/take.py NAME PICTURE [PICTURE..]: the Spanish of a page, from a chat, into fix.json and more-es.json"""
import sys,json; sys.path.insert(0,'/home/claude/work/carry'); from read import *
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'; n=sys.argv[1]
x=text(3,[D+a+'.jpg' for a in sys.argv[2:]]) if len(sys.argv)>2 else open(f'/home/claude/work/{n}/es.txt',encoding='utf-8').read(); open(f'/home/claude/work/{n}/es.txt','w',encoding='utf-8').write(x.rstrip('\n')+'\n')
p='/home/claude/work/es/fix.json'; f=json.load(open(p,encoding='utf-8')); mp='/home/claude/work/es/more-es.json'; more=json.load(open(mp,encoding='utf-8')); d=f.setdefault(n,{}); k=0
for l in x.strip('\n').split('\n'):
    if '|' not in l: print('?',l); continue
    e,s=l.split('|',1); e,s=e.replace('\\n','\n'),s.replace('\\n','\n'); d[e]=s; k+=1
    if '{' in e:
        for m in more:
            if m['g']==n and m['s']==e: m['es']=s; break
        else: more.append({'g':n,'s':e,'es':s})
json.dump(f,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1); json.dump(more,open(mp,'w',encoding='utf-8'),ensure_ascii=False,indent=0); print(n,k,'lines')
