import sys; from brain import *; from curve import *; from train2 import aug
G=['care2','care5','gen3','care260','gen4','gen4b']+[a for a in sys.argv[1:] if not a.startswith('-')]
K,V,g=build({'en':6000,'es':5000,'*':2500}); ix={k:i for i,k in enumerate(K)}; tr=rows(G); neg=plain('../plain700/edits.txt'); rng=np.random.default_rng(0); a=aug(tr,rng,1); al=tr+a+neg+O; lab={'none':0,'now':1,'after':2}; Y=np.array([lab[r[1]] for r in al]); wt=np.concatenate([np.full(len(tr),1.),np.full(len(a),.5),np.full(len(neg),1.),np.full(len(O),.35)])
W,Q=pack([r[0] for r in al],ix); ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); eW,eQ=pack([r[0] for r in ex],ix); mW,mQ=pack([r[0] for r in me],ix); Re=np.array(rules([r[0] for r in ex])); Rm=np.array(rules([r[0] for r in me])); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); print('words known in the exam',(eW>0).sum()/sum(len(r[0].split()) for r in ex))
for d,h in ((32,32),(16,16),(48,48)):
    p,V1,g1=train(V,g,(W,Q,Y,wt),d=d,h=h,steps=2500,verbose=d==32); e=ask_care(p,V1,g1,eW,eQ)[:,0]; q=ask_care(p,V1,g1,mW,mQ)[:,0]; print('d',d,'h',h); report('exam',e,Ye); report('mine',q,Ym); report('exam+rules',e,Ye,Re)
