"""the whole of it: a big one that knows the word map learns from every sentence, marks a hundred thousand variations, and the small one learns from the marks. two questions: does this person need somebody, and is it now"""
import pickle,sys,time; import teach; from teach import *; from pupil import pool,pupil
G=['care2','care5','gen3','care260','gen4','gen4b','gen3b','gen4c','gen4d']+sys.argv[1:]; tr=rows(G); neg=plain('../plain700/edits.txt')+[[l.split('\t')[0],'none'] for f in ('find2','find2b','find3') for l in open(f'../{f}/edits.txt',encoding='utf-8') if '\t' in l]
ex=rd('../exam600/edits.txt'); me=rd('mine.tsv'); Ye=np.array([r[1] for r in ex]); Ym=np.array([r[1] for r in me]); te=[r[0] for r in ex]; tm=[r[0] for r in me]; t0=time.time()
B1=Big(tr,neg,O[:],seeds=6); print('big',round(time.time()-t0),flush=True); report('big exam',B1(te),Ye); report('big mine',B1(tm),Ym)
P=[[t,'x' if l=='now' else 'none'] for t,l in tr if l!='none']; B2=Big(P,[],[],seeds=4,h=32); 
pn=B2(te); print('now or after, on the exam:',round(((pn>0)==(Ye=='now'))[Ye!='none'].mean(),3),flush=True)
rng=np.random.default_rng(1); T=pool(tr,neg,O[:],rng,k=(16,6,3)); loao.B=1<<16; M=np.concatenate([B1(T[i:i+20000]) for i in range(0,len(T),20000)]); N=np.concatenate([B2(T[i:i+20000]) for i in range(0,len(T),20000)]); print(len(T),'marked',round(time.time()-t0),flush=True)
a=pupil(B1,T,M,16,1); b=pupil(B2,T,N,16,1,w=np.where(M>-1,1,.05)); pickle.dump((a,b),open('/tmp/care.pkl','wb')); loao.B=1<<16; Xe=X(te,CN2,WN2); Xm=X(tm,CN2,WN2); report('small exam',a.predict(Xe),Ye); report('small mine',a.predict(Xm),Ym); print('now or after, small, exam:',round(((b.predict(Xe)>0)==(Ye=='now'))[Ye!='none'].mean(),3),round(time.time()-t0),flush=True)
