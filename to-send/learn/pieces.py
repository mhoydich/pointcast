import sys,numpy as np; from curve import *; import loao
G=['care2','care5','gen3','care260','gen4','gen4b','gen3b','gen4c','gen4d']; tr=rows(G); neg=plain('../plain700/edits.txt')+[[l.split('\t')[0],'none'] for f in ('find2','find2b') for l in open(f'../{f}/edits.txt',encoding='utf-8') if '\t' in l]
ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); Re=np.array(rules([r[0] for r in ex])); Rm=np.array(rules([r[0] for r in me])); print(len(tr),len(neg),len(O))
for bits in (14,15,16):
    loao.B=1<<bits
    for cn,wn,C,au in (((3,4,5),(1,2,3),6,1),((3,4,5),(1,2,3),20,2),((2,3,4,5),(1,2,3),10,1)):
        m=fit(tr+neg,O[:],cn,wn,C,augn=au); s=m.decision_function(X([r[0] for r in ex],cn,wn)); q=m.decision_function(X([r[0] for r in me],cn,wn)); print('buckets',1<<bits,cn,wn,'C',C,'aug',au); report('  exam',s,Ye); report('  exam+rules',s,Ye,Re); report('  mine',q,Ym)
