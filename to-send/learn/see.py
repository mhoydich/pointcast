"""rules, plainest sentences and the small model together, on what none of them learned from"""
import json,pickle,subprocess,sys,numpy as np; from teach import *; import loao; loao.B=1<<16
a,b=pickle.load(open('/tmp/care.pkl','rb')); CN2,WN2=(3,4,5),(1,2,3)
def rules(t):
    json.dump(t,open('/tmp/rq.json','w')); subprocess.run(['node','rules.cjs','/tmp/rq.json','/tmp/ra.json'],check=True); return json.load(open('/tmp/ra.json'))
ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); asked=[l.split('\t')[0] for l in open('../asked/edits.txt',encoding='utf-8') if l.strip()]
S={'exam':([r[0] for r in ex],np.array([r[1] for r in ex])),'mine':([r[0] for r in me],np.array([r[1] for r in me])),'asked':(asked,np.array(['none']*len(asked)))}
if __name__=='__main__':
    D={}
    for k,(t,y) in S.items():
        x=X(t,CN2,WN2); D[k]=(rules(t),a.predict(x),b.predict(x),y); r=np.array([q[0] or q[2] for q in D[k][0]]); print(k,len(t),{l:(int((y==l).sum()),'rules say now/after/none',[int(((r==j)&(y==l)).sum()) for j in (1,2,0)]) for l in ('now','after','none')})
    pickle.dump(D,open('/tmp/see.pkl','wb'))
    for T in (-.4,-.2,0,.1,.2,.3,.4,.5,.6,.8): print(T,{k:{l:round(float((D[k][1][D[k][3]==l]>T).mean()),3) for l in ('now','after','none') if (D[k][3]==l).any()} for k in D})
