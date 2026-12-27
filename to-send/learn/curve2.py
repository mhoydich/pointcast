import sys,numpy as np; from curve import *
tr=rows(['care2','care5','gen3','care260','gen4','gen4b']+[g for g in sys.argv[1:]]); neg=plain('../plain700/edits.txt'); ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Re=np.array(rules([r[0] for r in ex])); Rm=np.array(rules([r[0] for r in me]))
print(len(tr),'sentences and',len(neg)+len(O),'plain ones')
m=fit(tr+neg,O[:],CN,WN,6,augn=1)
for n2,te,R in (('exam',ex,Re),('mine',me,Rm)):
    Y=np.array([r[1] for r in te]); s=m.decision_function(X([r[0] for r in te],CN,WN)); report(f'{n2} · model',s,Y); report(f'{n2} · with rules',s,Y,R)
