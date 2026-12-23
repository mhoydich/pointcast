import json,urllib.request,time,collections
C='KT1AFq5XorPduoYyWxs5gEyrFK6fVjJVbtCj';last=0;O=[]
while True:
    u=f'https://api.tzkt.io/v1/operations/transactions?target={C}&entrypoint=mint&status=applied&limit=5000&offset.cr={last}&sort=id&select=id,sender,initiator,parameter,timestamp'
    for k in range(7):
        try: r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=120));break
        except Exception: time.sleep(2+2*k)
    if not r: break
    for o in r: v=o['parameter']['value'];O.append([int(v['token_id']),v['address'],(o['initiator'] or o['sender'])['address'],o['sender']['address'],o['timestamp']])
    last=r[-1]['id']
    if len(r)<5000: break
P={p['a']:p for p in json.load(open('people.json'))};sg=collections.defaultdict(list);to=collections.defaultdict(list)
for o in O: sg[o[2]].append(o);to[o[1]].append(o)
odd=[o for o in O if o[1]!=o[2]];print(len(O),'mints; first holder is not the signer in',len(odd),'; callers',collections.Counter(o[3] for o in O).most_common(4))
never=[a for a in P if a not in sg];print('in the picture but never signed a mint:',len(never),[(a,P[a]['t'][:10],P[a]['n'],collections.Counter(o[2][:10] for o in to[a]).most_common(2)) for a in never[:8]])
import json as j;ours=set(j.load(open('/home/claude/pc-type-in/public/feast/seats.json'))['ours']);miss=set(sg)-set(P)-ours;print('signed a mint but not in the picture:',len(miss),[(a,len(sg[a]),sg[a][0][4][:10],sg[a][0][1][:10]) for a in list(miss)[:8]])
