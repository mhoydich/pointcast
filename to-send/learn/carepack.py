"""the two lists, fifteen bent steps each, two to a byte. python3 carepack.py care-final.pkl -> learned.js, and the page's numbers against the model's"""
import sys,pickle,json,base64,subprocess,numpy as np,brotli; from teach import *; import loao; loao.B=1<<16
f=sys.argv[1]; a,b=pickle.load(open(f,'rb')); CN2,WN2=(3,4,5),(1,2,3); lv=7; pw=2
def bent(w):
    m=np.quantile(np.abs(w),.99985); i=np.clip(np.round((np.abs(w)/m)**(1/pw)*lv),0,lv).astype(int); tab=np.array([np.abs(w)[i==j].mean() if (i==j).any() else 0 for j in range(lv+1)]); tab[0]=0
    return (np.sign(w)*i).astype(int)+lv,np.array([-tab[lv-j] if j<lv else tab[j-lv] for j in range(2*lv+1)]+[0.])
wa,wb=np.ravel(a.coef_),np.ravel(b.coef_); qa,ta=bent(wa); qb,tb=bent(wb); by=(qa*16+qb).astype(np.uint8).tobytes(); r=lambda t:','.join(f'{x:.4g}' for x in t)
s=open('learned2.tpl.js',encoding='utf-8').read().replace('@BYTES@',base64.b64encode(by).decode()).replace('@S1@',r(ta)).replace('@S2@',r(tb)).replace('@I1@',f'{float(a.intercept_):.5g}').replace('@I2@',f'{float(b.intercept_):.5g}'); open('learned.js','w',encoding='utf-8').write(s); print('learned.js',len(s),'on the wire',len(brotli.compress(s.encode(),quality=11)))
t=[r_[0] for r_ in rd('../exam600/edits.txt')][:300]+[l.split('\t')[0] for l in open('../asked/edits.txt',encoding='utf-8') if l.strip()][:200]; x=X(t,CN2,WN2); P=np.stack([x@ta[qa]+a.intercept_,x@tb[qb]+b.intercept_],1); full=np.stack([a.predict(x),b.predict(x)],1)
json.dump(t,open('/tmp/lq.json','w')); subprocess.run(['node','-e',"const fs=require('fs'),vm=require('vm');const c=vm.createContext({window:{},atob});vm.runInContext(fs.readFileSync('learned.js','utf8'),c);fs.writeFileSync('/tmp/la.json',JSON.stringify(JSON.parse(fs.readFileSync('/tmp/lq.json')).map(c.window.LEARNED)))"],check=True); J=np.array(json.load(open('/tmp/la.json')))
print('page against packed',np.abs(J-P).max().round(4),'packed against whole',np.abs(P-full).mean(0).round(3))
