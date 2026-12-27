"""type every search at the new door and see whether one of the presents its writer had in mind is first, or among the ones offered"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *; import re,json
D=sys.argv[1] if len(sys.argv)>1 else '/hi2/'; F=sys.argv[2] if len(sys.argv)>2 else 'asked/edits.txt'
Q=[l.rstrip('\n').split('\t') for l in open(F,encoding='utf-8') if '\t' in l]
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); g=k.new(D,wait=2500)
    R=g.evaluate("""async Q=>{const q=document.querySelector('#q'),out=[];for(const [s] of Q){q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,4));const n=document.querySelector('#notice');out.push([n.dataset.mode||'',[...document.querySelectorAll('#picks a')].map(a=>a.pathname.slice(1,-1).replace('/','-')),document.querySelector('#hint').textContent])}return out}""",Q)
    k.b.close()
first=any_=0; miss=[]; note=[]
for (s,w),(m,got,h) in zip(Q,R):
    W=w.split(',')
    if m: note.append((m,s))
    if got and got[0] in W: first+=1
    if any(x in W for x in got): any_+=1
    else: miss.append((s,w,got[:4],h[:20]))
print(len(Q),'searches; first',first,'somewhere',any_,'missed',len(miss)); print('NOTICE',note)
for x in miss: print(x[0],'| wanted',x[1],'| got',','.join(x[2]),'|',x[3])
json.dump([[*q,r[1],r[0]] for q,r in zip(Q,R)],open('asked/out.json','w'),ensure_ascii=False)
