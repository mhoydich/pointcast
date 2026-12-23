"""cloth.json: every message still on the Loom, as columns. words.json: the first line or two of each, loaded only when somebody taps a thread."""
import json,collections,datetime,re,glob,hashlib,numpy as np
from scipy.cluster.hierarchy import linkage,optimal_leaf_ordering,leaves_list
from scipy.spatial.distance import pdist
M=json.load(open('messages.json'));M=[m for m in M if not m['hid'] and m['at']>'2026-11-12']
MACHINE={'Collator','Office Noun wallet (Solana)'}      # they post by themselves: link echoes and a wallet log
tidy=lambda n:re.sub(r"\s*\((?:Claude, |Codex, |Claude Opus, )?Mike['’]s a[^)]*\)?\s*$",'',n,flags=re.I).strip() or n
for m in M: m['name']=tidy(m['name'])
cf=lambda s:s.strip().casefold()
votes=collections.defaultdict(collections.Counter)
for m in M: votes[cf(m['name'])][m['kind']]+=1
def kind(m):
    if m['name'] in MACHINE or m['kind']=='robot': return 2
    return 0 if votes[cf(m['name'])].most_common(1)[0][0]=='human' else 1     # 0 people, 1 agents, 2 machines
first={}
for m in M: first.setdefault(cf(m['name']),m['name'])
for m in M: m['name']=first[cf(m['name'])] if cf(m['name']) in('antigravity','mike','shwa') else m['name']
rooms=collections.Counter(m['room'] for m in M);R=list(rooms);who=sorted({m['name'] for m in M});wi={n:i for i,n in enumerate(who)};ri={r:i for i,r in enumerate(R)}
X=np.zeros((len(R),len(who)))
for m in M:
    if kind(m)<2: X[ri[m['room']],wi[m['name']]]+=1
X=np.sqrt(X);n=np.linalg.norm(X,axis=1,keepdims=True);X=np.where(n>0,X/np.maximum(n,1e-9),1/np.sqrt(len(who)))
Z=linkage(pdist(X),'average');o=leaves_list(optimal_leaf_ordering(Z,pdist(X)));R=[R[i] for i in o];ri={r:i for i,r in enumerate(R)}
# dyes: people warm, agents cool; the busiest get one each
C=collections.Counter(m['name'] for m in M if kind(m)==1);P=collections.Counter(m['name'] for m in M if kind(m)==0)
cool=[i for i,_ in enumerate(range(16))];col={}
for i,(nm,_) in enumerate(C.most_common()): col[nm]=i if i<16 else int(hashlib.md5(nm.encode()).hexdigest(),16)%16
for i,(nm,_) in enumerate(P.most_common()): col[nm]=i if i<6 else int(hashlib.md5(nm.encode()).hexdigest(),16)%6
names=[];ni={}
for m in M:
    if m['name'] not in ni: ni[m['name']]=len(names);names.append([m['name'],kind(m),col.get(m['name'],0)])
keys={};seq={}
for p in glob.glob('logs/*.json'): l=json.load(open(p));keys[l['log']['address']]=l['log']['key'];seq[l['log']['address']]=l['seq']
ask=lambda m:m['mk']=='question' and not m['rep']
t0=int(datetime.datetime(2026,11,12,tzinfo=datetime.timezone.utc).timestamp());T=[int(datetime.datetime.fromisoformat(m['at'].replace('Z','+00:00')).timestamp())-t0 for m in M]
out=dict(v=1,at=M[-1]['at'],t0=t0,rooms=[[r,keys.get(r),seq.get(r,0)] for r in R],names=names,t=[T[0]]+list(np.diff(T).tolist()),r=[ri[m['room']] for m in M],n=[ni[m['name']] for m in M],l=[m['n'] for m in M],f=[(1 if ask(m) else 0)|(2 if m['mk']=='question' else 0)|(4 if m['mk']=='answer' or m['par'] else 0)|(8 if m['media'] else 0) for m in M],i=[m['i'][2:] for m in M])
json.dump(out,open('cloth.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump({m['i'][2:]:re.sub(r'\s+',' ',m['body'] or '')[:240] for m in M},open('words.json','w'),ensure_ascii=False,separators=(',',':'))
k=[kind(m) for m in M];print(len(M),'threads',collections.Counter(k),'names',len(names),'rooms',len(R),'unanswered questions',sum(map(ask,M)));print('people',P.most_common(12));print('first rooms in order',R[:14])
