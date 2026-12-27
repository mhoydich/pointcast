"""one list of words for the page: no accents, no languages, one place on the map each. words that several languages share sit between them, nearer the commoner one"""
import numpy as np,unicodedata,re,math
from emb import WT,VV,RANK,strip
PRI={'en':3,'es':2}; 
def key(w): return strip(w.lower()).replace("'",'').replace('’','').replace('_','')
def build(cut):
    """cut: how many of the commonest words to take from each language"""
    G={}
    for i,(l,w,r) in enumerate(WT):
        if int(r)<cut.get(l,cut['*']): 
            k=key(w)
            if k: G.setdefault(k,[]).append(i)
    keys=[];V=[];g=[];sk={}
    for k,ii in G.items():
        p=np.array([PRI.get(WT[i][0],1)/(RANK[i]+30) for i in ii],np.float64); p/=p.sum(); v=(p[:,None]*VV[ii]).sum(0); keys.append(k); V.append(v/(np.linalg.norm(v)**.5+1e-9)); g.append(min(1,max(.05,(math.log1p(min(RANK[i] for i in ii))-2)/7)))
        for l in {WT[i][0] for i in ii}:
            for n in (5,6,7):
                if len(k)>n: sk.setdefault((l,k[:n]),[]).append(len(keys)-1)
    V=np.stack(V).astype(np.float32); g=np.array(g,np.float32); S={}
    for (l,s),ii in sk.items():
        if len(ii)<2: continue
        a=V[ii]/np.linalg.norm(V[ii],axis=1,keepdims=True); m=a.mean(0); c=np.linalg.norm(m)
        if c>.72 and (s not in S or c>S[s][0]): S[s]=(c,m,float(np.mean(g[ii])))
    st=[(s+'*',c,m,gg) for s,(c,m,gg) in S.items() if s not in G]; keys+= [x[0] for x in st]
    if st: V=np.concatenate([V,np.stack([x[2] for x in st]).astype(np.float32)]); g=np.concatenate([g,np.array([x[3] for x in st],np.float32)])
    return keys,V,g
CJ=re.compile(r'[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0e7f]')
def words(t,ix):
    t=strip(t.lower()).replace('’',"'"); out=[]
    for w in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)*",t):
        k=w.replace("'",'')
        if k in ix: out.append(ix[k]); continue
        if CJ.search(k):
            i=0
            while i<len(k):
                for n in range(min(8,len(k)-i),0,-1):
                    j=ix.get(k[i:i+n])
                    if j is not None: out.append(j); i+=n; break
                else: i+=1
            continue
        for part in (w.split("'") if "'" in w else [k]):
            if part in ix: out.append(ix[part]); continue
            part=re.sub(r'(.)\1{2,}',r'\1',part)
            if part in ix: out.append(ix[part]); continue
            for n in (7,6,5):
                if len(part)>n and part[:n]+'*' in ix: out.append(ix[part[:n]+'*']); break
                if len(part)>n and part[:n] in ix: out.append(ix[part[:n]]); break
    return out
if __name__=='__main__':
    for nm,cut in (('small',{'en':6000,'es':5000,'*':2500}),('middle',{'en':12000,'es':9000,'fr':6000,'de':6000,'it':6000,'pt':6000,'*':4000}),('all',{'*':10**9})):
        k,V,g=build(cut); print(nm,len(k),'of them stems',sum(x.endswith('*') for x in k))
