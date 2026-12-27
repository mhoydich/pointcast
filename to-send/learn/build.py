"""read every sentence, learn, squeeze the weights into whole numbers, write learned.js, and check the page's copy says the same as this one"""
import sys,base64,json,subprocess,numpy as np; from train2 import *
B=1<<14; import loao; loao.B=B
CN,WN=(3,4,5),(1,2,3)
def rows(names): return [r for n in names for r in rd(f'../{n}/edits.txt')]
def plain(f): return [[l.strip(),'none'] for l in open(f,encoding='utf-8') if l.strip()]
JS=open('learned.tpl.js',encoding='utf-8').read()
def squeeze(m,bits=8):
    k=(1<<(bits-1))-1; w=m.coef_[0]; q=np.quantile(np.abs(w[w!=0]),.999); a=np.clip(np.round(w/q*k),-k,k).astype(np.int8); return a,q/k,float(m.intercept_[0])
def write(need,now,out='learned.js'):
    a,sa,ba=squeeze(need); b,sb,bb=squeeze(now); s=JS.replace('@NEED@',base64.b64encode(a.tobytes()).decode()).replace('@NOW@',base64.b64encode(b.tobytes()).decode()).replace('@N@',f'[{sa:.6g},{ba:.6g}]').replace('@M@',f'[{sb:.6g},{bb:.6g}]'); open(out,'w',encoding='utf-8').write(s); return (a*sa,ba),(b*sb,bb)
def both(train,ordinary,C=6,augn=1,seed=0,pos=2.0):
    need=fit(train,ordinary,CN,WN,C,pos=pos,augn=augn,seed=seed); P=[r for r in train if r[1]!='none']; rng=np.random.default_rng(seed+1); P=P+aug(P,rng,1); y=np.array([r[1]=='now' for r in P]); now=LogisticRegression(C=C,max_iter=3000,class_weight='balanced').fit(X([r[0] for r in P],CN,WN),y); return need,now
def ask(js,texts):
    open('/tmp/q.json','w').write(json.dumps(texts)); return json.loads(subprocess.run(['node','-e',f"const fs=require('fs'),vm=require('vm');const b=vm.createContext({{window:{{}},atob}});vm.runInContext(fs.readFileSync('{js}','utf8'),b);console.log(JSON.stringify(JSON.parse(fs.readFileSync('/tmp/q.json','utf8')).map(s=>b.window.LEARNED(s))))"],capture_output=True,text=True,check=True).stdout)
if __name__=='__main__':
    tr=rows(['care2','care5','gen3','care260','gen4']); need,now=both(tr,O[:]); (wa,ba),(wb,bb)=write(need,now); t=[r[0] for r in tr]+['우리 할머니 생신 축하드려요','अम्मा का जन्मदिन','اليوم عيد ميلاد أمي','I’m sooooo HAPPY!!! c@ke 4 u','ＦＵＬＬ width','👨‍👩‍👧 hi']
    Xs=X(t,CN,WN); py=np.c_[Xs@wa+ba,Xs@wb+bb]; js=np.array(ask('learned.js',t)); print('biggest difference between here and the page',np.abs(py-js).max(),'| size',len(open('learned.js').read()))
    ex=X(t,CN,WN); print('rounding costs at most',np.abs(need.decision_function(ex)-py[:,0]).max())
