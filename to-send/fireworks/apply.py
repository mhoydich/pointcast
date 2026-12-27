import re,sys; sys.path.insert(0,'/home/claude/work/house'); from house import parse
P='/home/claude/pointcast/public/fireworks/'; F=['index.html','you/index.html','fireworks.css','fireworks.js']
import subprocess
T={f:subprocess.run(['git','-C','/home/claude/pointcast','show','origin/main:public/fireworks/'+f],capture_output=True,text=True,check=True).stdout for f in F}
t=open('/home/claude/work/fireworks/edits.txt',encoding='utf-8').read(); t='\n'.join(re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M)); pairs=parse(t)
for i,(a,b) in enumerate(pairs):
    n={f:T[f].count(a) for f in F}; hit=[f for f in F if n[f]]; ok=(hit==['fireworks.js'] and n['fireworks.js']==1) or (hit==['fireworks.css'] and n['fireworks.css']==1) or (hit==F[:2] and n[F[0]]==n[F[1]]==1)
    assert ok,(i,n,a[:100])
    for f in hit: T[f]=T[f].replace(a,b)
for f in F: open(P+f,'w',encoding='utf-8').write(T[f])
print(len(pairs),'edits in',{f:len(T[f]) for f in F})
