import json,time
from pull import get
t=time.time();out=[]
for c in('KT1AEVuykWeuuFX7QkEAMNtffzwhe1Z98hJS','KT1XCoGnfupWk7Sp8536EfrxcP73LmT68Nyr','KT1BJC12dG17CVvPKJ1VYaNnaT5mzfnUTwXv','KT1Xpmp15KfqoePNW9HczFmqaGNHwadV2a3b'):
    cur=0;n=0
    while True:
        r=get(f'https://api.tzkt.io/v1/operations/transactions?target={c}&entrypoint=mint_issuer&status=applied&id.gt={cur}&sort.asc=id&limit=2000&select=id,timestamp,sender,initiator,diffs')
        for o in r:
            iid=None
            for d in o.get('diffs') or []:
                if d['path']=='ledger' and d['action'] in('add_key','update_key'):
                    k=d['content']['key'];iid=int(k['nat'] if isinstance(k,dict) else k)
            out.append([iid,(o.get('initiator') or o['sender'])['address'],o['sender']['address'],o['timestamp'],c[:6]])
        n+=len(r)
        if len(r)<2000: break
        cur=r[-1]['id'];time.sleep(.1)
    print(c,n,round(time.time()-t),'s',flush=True)
json.dump(out,open('fx_projects.json','w'))
first={}
for m,c in((22788,'KT1KEa8z6vWXDJrVqtMrAeDVzsvxat3kHaCE'),(149771,'KT1U6EHmNxJTkvaWJ4ThczG4FSDaHC21ssvi'),(411401,'KT1EfsNuqwLAWDd3o4pvfUx1CAh5GMdTrRvr')):
    off=0;n=0
    while True:
        r=get(f'https://api.tzkt.io/v1/bigmaps/{m}/keys?value.iteration=1&limit=5000&offset={off}&sort.asc=id&select=key,value')
        for x in r: first.setdefault(int(x['value']['issuer_id']),[c,x['key']])
        n+=len(r);off+=len(r)
        if len(r)<5000: break
        time.sleep(.1)
    print('first prints',c,n,round(time.time()-t),'s',flush=True)
json.dump(first,open('fx_first.json','w'))
rg=[];off=0
while True:
    r=get(f'https://api.tzkt.io/v1/bigmaps/113218/keys?limit=5000&offset={off}&sort.asc=id&select=key,value,firstLevel');rg+=[[int(x['key']),x['value']['creater'],x['value']['rgb'],x['value']['creater_name'],x['value']['token_name'],x['firstLevel']] for x in r];off+=len(r)
    if len(r)<5000: break
json.dump(rg,open('bidou_rgb.json','w'));print('8bidou drawings',len(rg),round(time.time()-t),'s')
