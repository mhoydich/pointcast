import json,sys,time,urllib.request
def get(u):
    for k in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=90))
        except Exception as e: err=e;time.sleep(1.5+2*k)
    raise err
def tokens(c,out,extra=''):
    cur=0;n=0;f=open(out,'w');t=time.time()
    while True:
        r=get(f'https://api.tzkt.io/v1/tokens?contract={c}&id.gt={cur}&sort.asc=id&limit=10000&select=id,tokenId,firstMinter,firstTime{extra}')
        for x in r: f.write('\t'.join([x['tokenId'],(x.get('firstMinter') or {}).get('address') or '',x['firstTime']])+'\n')
        n+=len(r)
        if len(r)<10000: break
        cur=r[-1]['id'];time.sleep(.12)
    f.close();print(out,n,'tokens',round(time.time()-t),'s',flush=True)
if __name__=='__main__':
    tokens('KT1MxDwChiDwd6WBVs24g1NjERUoK622ZEFp','bidou8.tsv');tokens('KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton','hen.tsv')
