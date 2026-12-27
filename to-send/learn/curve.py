"""what more sentences are worth, always tested on writers not trained on: mine.tsv and exam600 are never trained on"""
import sys,numpy as np; from train2 import *; from build import rows,plain,CN,WN
import loao; loao.B=1<<14
def report(name,s,Y,R=None):
    P=Y!='none'; out=[]
    for far in (.03,.06,.1):
        th=np.quantile(s[~P],1-far); f=s>th; g=f if R is None else f|(R>0); out.append(f"{far:.0%}: now {(g&(Y=='now')).sum()/(Y=='now').sum():.1%} after {(g&(Y=='after')).sum()/(Y=='after').sum():.1%} false {(g&~P).sum()/(~P).sum():.1%}")
    print(name,'|',' | '.join(out),flush=True)
if __name__=='__main__':
    ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); base=rows(['care2','care5','gen3','care260','gen4']); neg=plain('../plain700/edits.txt'); Re=np.array(rules([r[0] for r in ex])); Rm=np.array(rules([r[0] for r in me]))
    for nm,tr in (('three tests only',rows(['care2','care5','care260'])),('+ gen3 gen4',base),('+ 700 plain',base+neg)):
        m=fit(tr,O[:],CN,WN,6,augn=1); 
        for n2,te,R in (('exam',ex,Re),('mine',me,Rm)):
            Y=np.array([r[1] for r in te]); s=m.decision_function(X([r[0] for r in te],CN,WN)); report(f'{nm} · {n2} · model',s,Y); report(f'{nm} · {n2} · with rules',s,Y,R)
