import sys,subprocess,json,numpy as np,scipy.sparse as sp
sys.path.insert(0,'.'); from feats import *; from sklearn.linear_model import LogisticRegression
rd=lambda f:[l.rstrip('\n').rsplit('\t',1) for l in open(f,encoding='utf-8') if '\t' in l]
A={n:rd(f'../{n}/edits.txt') for n in ('care260','care2','care5')}; O=rd('/tmp/ordinary.tsv')
B=1<<14; C=3
def X(rows,cn=(3,4,5),wn=(1,2,3)):
    I,J,V=[],[],[]
    for i,t in enumerate(rows):
        g={h32(x)%B for x in grams(t,cn,wn)}; v=1/np.sqrt(max(1,len(g)))
        for j in g: I.append(i);J.append(j);V.append(v)
    return sp.csr_matrix((V,(I,J)),shape=(len(rows),B))
def rules(rows):
    open('/tmp/r.json','w').write(json.dumps(rows)); return json.loads(subprocess.run(['node','-e',"const fs=require('fs'),vm=require('vm');const b=vm.createContext({window:{}});vm.runInContext(fs.readFileSync('../newdoor/care.js','utf8'),b);console.log(JSON.stringify(JSON.parse(fs.readFileSync('/tmp/r.json','utf8')).map(s=>{const r=b.window.CARE(s);return r?(r.after?2:1):0})))"],capture_output=True,text=True).stdout)
if __name__=='__main__':
    rng=np.random.default_rng(0); idx=rng.permutation(len(O)); 
    for held in A:
        tr=[r for n in A if n!=held for r in A[n]]+[O[i] for i in idx[:1300]]; te=A[held]; to=[O[i] for i in idx[1300:]]
        y=np.array([r[1]!='none' for r in tr]); w=np.where(y,3.0,1.0); w[-1300:]=.5
        m=LogisticRegression(C=C,max_iter=2000).fit(X([r[0] for r in tr]),y,sample_weight=w)
        s=m.decision_function(X([r[0] for r in te])); so=m.decision_function(X([r[0] for r in to])); Y=np.array([r[1] for r in te]); ru=np.array(rules([r[0] for r in te]))
        for th in (-.5,0,.5,1):
            f=(s>th); print(held,'cut',th,'| model alone: now',(f&(Y=='now')).sum(),'/',(Y=='now').sum(),'after',(f&(Y=='after')).sum(),'/',(Y=='after').sum(),'false',(f&(Y=='none')).sum(),'| with rules: now',((f|(ru>0))&(Y=='now')).sum(),'after',((f|(ru>0))&(Y=='after')).sum(),'false',((f|(ru>0))&(Y=='none')).sum(),'| ordinary',(so>th).sum(),'/',len(so))
