import pickle,numpy as np,sys,re
from find1 import load,score
from table import words
d=pickle.load(open('/tmp/find-dense.pkl','rb')); M,b,L,sq,N,ks,ek=[d[k] for k in ('M1','b1','L','sq','N','ks','ek')]; ix={k:j for j,k in enumerate(ks)}; EM=re.compile('['+re.escape(''.join(ek))+']'); ST=np.array([.4,.8,1.2,1.8]); NQ=np.array([N[sq==s].mean() for s in range(4)])
test=load(['asked']); W=[(words(q,ix)+[ix[c] for c in EM.findall(q)])[:40] for q,_ in test]
def ev(M,nm):
    S=np.stack([(M[L[w]]*ST[sq[w]][:,None]).sum(0)/(np.sqrt((NQ[sq[w]]**2).sum())+.35)+b if w else b for w in W]); score(S,test,nm)
ev(M,'whole')
Mc=M-M.mean(1,keepdims=True); U,s,V=np.linalg.svd(Mc,full_matrices=False); print((s**2/np.sum(s**2)).cumsum()[[15,23,31,47,63]].round(3))
for r in (16,24,32,40,48,64): ev((U[:,:r]*s[:r])@V[:r],f'rank {r}')
def quant(Z,bits,q=.998):
    k=(1<<(bits-1))-1; sc=np.quantile(np.abs(Z),q,axis=0)/k; return np.clip(np.round(Z/sc),-k,k)*sc
for r in (32,48,64):
    for bits in (3,4,5):
        A=U[:,:r]*np.sqrt(s[:r]); B=np.sqrt(s[:r])[:,None]*V[:r]; ev(quant(A,bits)@quant(B.T,6).T,f'rank {r}, {bits} bits: {3000*r*bits//8//1024}+{100*r*6//8//1024} KB')
