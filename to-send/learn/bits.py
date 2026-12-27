import pickle,numpy as np,brotli,base64
from see import *
def sq(w,lv,q=.995,drop=0):
    k=lv; m=np.quantile(np.abs(w[w!=0]),q); a=np.clip(np.round(w/m*k),-k,k).astype(np.int8); return a,m/k
X_={k:X(S[k][0],CN2,WN2) for k in S}; wa=np.ravel(a.coef_); wb=np.ravel(b.coef_); print('zero buckets',(wa==0).mean(),(wb==0).mean())
base={k:(X_[k]@wa+a.intercept_,X_[k]@wb+b.intercept_) for k in S}
def rate(k,s,n):
    y=S[k][1]; none=np.sort(s[y=='none']); th=none[int(len(none)*(1-n))-1] if len(none) else 0; return round(float((s[y=='now']>th).mean()),3)
print('float',[rate('exam',base['exam'][0],n) for n in (.03,.06,.1)],[rate('mine',base['mine'][0],n) for n in (.03,.06,.1)])
for lv in (1,2,3,5,7,15):
  for q in (.98,.995):
    qa,sa=sq(wa,lv,q); qb,sb=sq(wb,lv,q); s={k:(X_[k]@(qa*sa)+a.intercept_,X_[k]@(qb*sb)+b.intercept_) for k in S}
    n=2*lv+1; ent=lambda z:-(lambda p:(p*np.log2(p)).sum())(np.unique(z,return_counts=True)[1]/len(z)); e=ent(qa)+ent(qb); y=S['exam'][1]
    # packed: both numbers of a bucket in base n
    v=(qa+lv).astype(np.int64)*n+(qb+lv); print('levels',n,'q',q,[rate('exam',s['exam'][0],x) for x in (.03,.06,.1)],[rate('mine',s['mine'][0],x) for x in (.03,.06,.1)],'now/after',round(float((((s['exam'][1]>0)==(y=='now'))[y!='none']).mean()),3),'KB at entropy',round(65536*e/8/1024,1),'off by',round(float(np.abs(s['exam'][0]-base['exam'][0]).mean()),3))
print('--- bent steps')
for lv in (3,4,5,7):
  for pw in (1.5,2,2.6):
    def bent(w):
        m=np.quantile(np.abs(w),.99985); i=np.clip(np.round((np.abs(w)/m)**(1/pw)*lv),0,lv); tab=np.array([np.abs(w)[i==j].mean() if (i==j).any() else 0 for j in range(lv+1)]); tab[0]=0; return (np.sign(w)*i).astype(np.int8),tab
    qa,ta=bent(wa); qb,tb=bent(wb); va=np.sign(qa)*ta[np.abs(qa)]; vb=np.sign(qb)*tb[np.abs(qb)]
    s={k:(X_[k]@va+a.intercept_,X_[k]@vb+b.intercept_) for k in S}; ent=lambda z:-(lambda p:(p*np.log2(p)).sum())(np.unique(z,return_counts=True)[1]/len(z)); e=ent(qa)+ent(qb); y=S['exam'][1]
    print('levels',2*lv+1,'bend',pw,[rate('exam',s['exam'][0],x) for x in (.03,.06,.1)],[rate('mine',s['mine'][0],x) for x in (.03,.06,.1)],'now/after',round(float((((s['exam'][1]>0)==(y=='now'))[y!='none']).mean()),3),'KB',round(65536*e/8/1024,1),'off by',round(float(np.abs(s['exam'][0]-base['exam'][0]).mean()),3))
