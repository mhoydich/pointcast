import json,urllib.request,time,collections
C='KT1MxDwChiDwd6WBVs24g1NjERUoK622ZEFp';last=0;O=[];t=time.time()
while True:
    u=f'https://api.tzkt.io/v1/operations/transactions?target={C}&entrypoint=mint&status=applied&limit=1000&offset.cr={last}&sort=id&select=id,sender,initiator,parameter,timestamp'
    for k in range(6):
        try: r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=90));break
        except Exception as e: time.sleep(2+2*k)
    if not r: break
    for o in r: v=o['parameter']['value'];O.append([int(v['rgb']['token_id']),v['rgb']['creater'],o['sender']['address'],(o['initiator'] or {}).get('address'),v['mint_tx']['owner'],o['timestamp']])
    last=r[-1]['id']
    if len(r)<1000: break
json.dump(O,open('bidou_ops.json','w'));print(len(O),'mints in',round(time.time()-t),'s')
