"""python3 es/still.py: English that is still standing in a Spanish script although we have the Spanish for it"""
import json,re,glob,os
f=json.load(open('/home/claude/work/es/fix.json',encoding='utf-8')); P='/home/claude/pointcast/public/es/'
for n,d in f.items():
    for js in glob.glob(P+n+'/*.js'):
        t=open(js,encoding='utf-8').read(); hit=[]
        for a,b in d.items():
            if a==b or len(a)<2 or not re.search('[a-z]',a): continue
            for q in "'\"`":
                x=q+a.replace('\n','\\n').replace("'","\\'" if q=="'" else "'")+q
                if x in t: hit.append((a,t.count(x),re.sub(r'\s+',' ',t[max(0,t.index(x)-28):t.index(x)+len(x)+12]))); break
        if hit: print(n,[(h[0],h[1],h[2]) for h in hit][:12])
