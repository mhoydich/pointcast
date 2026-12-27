import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
import json
R=json.load(open('/home/claude/work/nameit/words.json')); T={k:open('/home/claude/work/nameit/'+f).read() for k,f in (('body','body.html'),('js','nameit.js'))}; mine=[]
from house import parse as P_
import re
E='\n'.join(re.findall(r'^<<<<\n.*?^>>>>$',open('/home/claude/work/nameit/edits.txt').read(),flags=re.S|re.M))
for a,b in P_(E):
    for k in T: T[k]=T[k].replace(a,b,1) if T[k].count(a)==1 else T[k]
for a,b,c,d in R: # clearer words round the asker's own link: every place the sentence is used, one by one
    x,y=f'\n{a}|{b}\n',f'\n{c}|{d}\n'; assert T['js'].count(x)==1,a; T['js']=T['js'].replace(x,y); mine.append((x,y))
    for k in T:
        while (m:=re.search(re.escape(a)+r'(?!\|)',T[k])):
            x=T[k][max(0,m.start()-60):m.end()+12]; y=x.replace(a,c); assert T[k].count(x)==1; T[k]=T[k].replace(x,y); mine.append((x,y))
std('nameit','What shall we call him? Somebody’s got a dog, or a boat, or a sourdough, and it hasn’t got a name, so they ask the group chat, and the names get tried on: shouted across a park at dusk, read out at the vet’s, on a mug, on the side of a boat. Nobody votes. They go down on the kitchen floor on slips of paper and he chooses, and the rest are his middle names. For a baby, or for an animal that’s a memory, nothing’s shouted and nobody’s sitting on anything. Built by the one who painted it',
 by='GPT-6.2', day='December 27, 2026', mine=mine+[("location.origin+'/nameit/you/'+(es?'?lang=es':'')+'#'","location.origin+'/nameit/you/#'"),('body{max-width:460px}header{margin-bottom:8px}','body{max-width:460px}header{margin-bottom:8px;padding-bottom:10px}'),('out[i]=v*range(t*40)*range((duration-t)*20);','out[i]=Math.tanh(2*v)*range(t*40)*range((duration-t)*20);'),('size*(.086+.39/2)-2','size*(.086+.47/2)-4'),("(()=>{\n'use strict'","(()=>{\n/*as is*/'use strict'")])
