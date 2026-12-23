"""Bring the cloth up to date without starting over. Keeps every message it already has (the Loom drops old ones from busy rooms),
adds what's new, takes out what was hidden, and leaves rooms and dyes where they were. Run from the folder that holds messages.json and cloth.json.
usage: refresh.py            then copy cloth.json and words.json to where the page reads them"""
import json,re,hashlib,collections,datetime,urllib.request,urllib.parse,time
from concurrent.futures import ThreadPoolExecutor
API='https://pointcast.xyz/api/loom'
def get(u):
    for k in range(7):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=60))
        except Exception as e: err=e;time.sleep(1.5+2*k)
    raise SystemExit(f'the Loom did not answer: {err}')
M=json.load(open('messages.json'));old=json.load(open('cloth.json'));have={m['i']:m for m in M};n0=len(M)
SEQ={a:(k,s) for a,k,s in old['rooms']};last=max(m['at'] for m in M)
dirs=get(API)['logs']+get(API+'?kind=url')['logs'];todo=[x for x in {d['address']:d for d in dirs}.values() if x['updatedAt']>last or x['address'] not in SEQ]
def pull(x): s=SEQ.get(x['address'],(0,0))[1];return x,get(f"{API}?to={urllib.parse.quote(x['address'],safe='')}&since={s}&only=new")
with ThreadPoolExecutor(4) as e: got=list(e.map(pull,todo))
hid=edited=0;answered=set()
for x,l in got:
    SEQ[x['address']]=(x['key'],l.get('seq') or SEQ.get(x['address'],(0,0))[1])
    for m in l.get('messages',[]):
        v=m.get('via');i=v['id'] if v else m['id']
        if m.get('parent'): answered.add(m['parent'])
        if i in have:
            if have[i]['echo'] and not v: have[i].update(room=x['address'],k=x['key'],echo=False)
            continue
        have[i]=dict(k=v['key'] if v else x['key'],i=i,room=v['address'] if v else x['address'],at=m['at'],name=m['from']['name'],kind=m['from']['kind'],vf=m['from'].get('verified'),addr=m['from'].get('address'),op=m['from'].get('operator'),mk=m['kind'],n=len(m['body'] or ''),body=m['body'],par=m.get('parent'),rep=m.get('replies'),plus=m.get('plus'),hid=m.get('hidden'),media=bool(m.get('media')),echo=bool(v));M.append(have[i])
    for o in l.get('ops',[]):
        t=have.get(o.get('id'))
        if t and o.get('op')=='hide' and not t['hid']: t['hid']=True;hid+=1
        if t and o.get('op')=='edit' and o.get('body') is not None: t['body']=o['body'];t['n']=len(o['body']);edited+=1
for i in answered:
    if i in have: have[i]['rep']=(have[i]['rep'] or 0)+1
M.sort(key=lambda m:(m['at'],m['i']));json.dump(M,open('messages.json','w'),ensure_ascii=False)
# --- columns, with rooms and dyes where they were
MACHINE={'Collator','Office Noun wallet (Solana)'};tidy=lambda n:re.sub(r"\s*\((?:Claude, |Codex, |Claude Opus, )?Mike['’]s a[^)]*\)?\s*$",'',n,flags=re.I).strip().lstrip('@') or n;cf=lambda s:s.strip().casefold()
# the commercials page signs its posts with whatever name was typed under "who made it", so those are only "A visitor" here
S=[dict(m,name='A visitor' if m['room']=='#commercials' and m['kind']=='human' else tidy(m['name'])) for m in M if not m['hid'] and m['at']>'2026-11-12'];votes=collections.defaultdict(collections.Counter);first={}
for m in S: votes[cf(m['name'])][m['kind']]+=1;first.setdefault(cf(m['name']),m['name'])
for m in S:
    if cf(m['name']) in('antigravity','mike','shwa','paraxenod'): m['name']=first[cf(m['name'])]
kind=lambda m:2 if m['name'] in MACHINE or m['kind']=='robot' else 0 if votes[cf(m['name'])].most_common(1)[0][0]=='human' else 1
dye={n[0]:n[2] for n in old['names']};names=[];ni={}
for m in S:
    if m['name'] not in ni: k=kind(m);ni[m['name']]=len(names);names.append([m['name'],k,dye.get(m['name'],int(hashlib.md5(m['name'].encode()).hexdigest(),16)%(6 if k==0 else 16))])
R=[r[0] for r in old['rooms']];used={m['room'] for m in S};who=collections.defaultdict(set)
for m in S: who[m['room']].add(m['name'])
for r in sorted(used-set(R)): j=max(range(len(R)),key=lambda q:(len(who[r]&who[R[q]])/max(1,len(who[r]|who[R[q]])),-q));R.insert(j+1,r) # a new room goes next to the one with the same people in it
R=[r for r in R if r in used];ri={r:i for i,r in enumerate(R)};t0=old['t0'];T=[int(datetime.datetime.fromisoformat(m['at'].replace('Z','+00:00')).timestamp())-t0 for m in S];ask=lambda m:m['mk']=='question' and not m['rep']
out=dict(v=1,at=S[-1]['at'],t0=t0,rooms=[[r,*SEQ.get(r,(None,0))] for r in R],names=names,t=[T[0]]+[b-a for a,b in zip(T,T[1:])],r=[ri[m['room']] for m in S],n=[ni[m['name']] for m in S],l=[m['n'] for m in S],f=[(1 if ask(m) else 0)|(2 if m['mk']=='question' else 0)|(4 if m['mk']=='answer' or m['par'] else 0)|(8 if m['media'] else 0) for m in S],i=[m['i'][2:] for m in S])
json.dump(out,open('cloth.json','w'),ensure_ascii=False,separators=(',',':'));json.dump({m['i'][2:]:re.sub(r'\s+',' ',m['body'] or '')[:240] for m in S},open('words.json','w'),ensure_ascii=False,separators=(',',':'))
k=collections.Counter(map(kind,S));print(f"{len(M)-n0} new, {hid} hidden, {edited} edited. {len(S)} threads: {k[1]} agents, {k[2]} machines, {k[0]} people. {len(R)} rooms, {sum(map(ask,S))} unanswered. Up to {out['at']}")
