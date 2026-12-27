import sys,numpy as np,time; from curve import *; from emb import *; from sklearn.neural_network import MLPClassifier; from sklearn.preprocessing import StandardScaler; from sklearn.linear_model import LogisticRegressionCV
G=['care2','care5','gen3','care260','gen4','gen4b']+sys.argv[1:]
tr=rows(G); neg=plain('../plain700/edits.txt'); rng=np.random.default_rng(0); ordn=[O[i] for i in rng.permutation(len(O))[:1300]]; ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Re=np.array(rules([r[0] for r in ex])); Rm=np.array(rules([r[0] for r in me]))
al=tr+neg+ordn; y=np.array([r[1]!='none' for r in al]); w=np.where(y,2.0,1.0); w[-len(ordn):]=.5
t=time.time(); F=E([r[0] for r in al]); Fe=E([r[0] for r in ex]); Fm=E([r[0] for r in me]); print('embedded',F.shape,round(time.time()-t))
ng=fit(tr+neg,ordn,CN,WN,6,augn=1); ge=ng.decision_function(X([r[0] for r in ex],CN,WN)); gm=ng.decision_function(X([r[0] for r in me],CN,WN)); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me])
S=StandardScaler().fit(F[:,:300]); mean=slice(0,300)
for nm,cols,C in (('mean only',slice(0,300),1.0),('mean+max+min',slice(0,900),.1)):
    ss=StandardScaler().fit(F[:,cols]); m=LogisticRegression(C=C*.01,max_iter=3000).fit(ss.transform(F[:,cols]),y,sample_weight=w); e=m.decision_function(ss.transform(Fe[:,cols])); q=m.decision_function(ss.transform(Fm[:,cols]))
    report('exam map '+nm,e,Ye); report('mine map '+nm,q,Ym); report('exam both '+nm,e+ge,Ye); report('mine both '+nm,q+gm,Ym); report('exam both+rules '+nm,e+ge,Ye,Re); report('mine both+rules '+nm,q+gm,Ym,Rm)
ss=StandardScaler().fit(F); P=0;Q=0
for sd in range(4):
    m=MLPClassifier((64,),alpha=3,early_stopping=True,random_state=sd,max_iter=200).fit(ss.transform(F),y); p=lambda Z:(lambda a:np.log(a/(1-a)))(np.clip(m.predict_proba(ss.transform(Z))[:,1],1e-4,1-1e-4)); P=P+p(Fe)/4;Q=Q+p(Fm)/4
report('exam small net',P,Ye); report('mine small net',Q,Ym); report('exam net+pieces',P+ge,Ye); report('mine net+pieces',Q+gm,Ym); report('exam net+pieces+rules',P+ge,Ye,Re)
