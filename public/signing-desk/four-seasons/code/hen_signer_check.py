import json,urllib.request,time,sys,collections
from concurrent.futures import ThreadPoolExecutor
def get(u):
    for k in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=120))
        except Exception as e: time.sleep(1.5+2*k)
    raise SystemExit('gave up '+u)
M='KT1Hkg5qeNhfwpKW4fXvq7HGZB9z2EnmCCA9'
b=[x for x in get(f'https://api.tzkt.io/v1/contracts/{M}/bigmaps?limit=20')];print([(x['ptr'],x['path'],x['totalKeys']) for x in b])
ptr=[x for x in b if x['path']=='royalties'][0];n=ptr['totalKeys'];t=time.time()
def page(o): return [(int(k['key']),k['value']['issuer']) for k in get(f"https://api.tzkt.io/v1/bigmaps/{ptr['ptr']}/keys?limit=10000&offset={o}&sort=id&select=key,value")]
with ThreadPoolExecutor(3) as e: R=[r for p in e.map(page,range(0,n,10000)) for r in p]
open('hen_issuer.tsv','w').write(''.join(f'{a}\t{b}\n' for a,b in R));print(len(R),'makers on record of',n,'in',round(time.time()-t),'s')
