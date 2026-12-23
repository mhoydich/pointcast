import json,urllib.request,urllib.parse,time,os
from concurrent.futures import ThreadPoolExecutor
def get(u):
    for k in range(7):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8.5.0'}),timeout=60))
        except Exception as e: err=e;time.sleep(1.5+2*k)
    return {'error':str(err),'url':u}
A={}
for f in('dir.json','dir-url.json'):
    for x in json.load(open(f))['logs']: A[x['address']]=x
os.makedirs('logs',exist_ok=True)
def one(a):
    p='logs/'+A[a]['key']+'.json'
    if not os.path.exists(p): d=get('https://pointcast.xyz/api/loom?to='+urllib.parse.quote(a,safe=''));json.dump(d,open(p,'w'),ensure_ascii=False)
    return p
t=time.time()
with ThreadPoolExecutor(4) as e: list(e.map(one,A))
print(len(A),'threads in',round(time.time()-t),'s')
