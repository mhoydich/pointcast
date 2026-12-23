import json,glob,collections,datetime
rows={}
for p in glob.glob('logs/*.json'):
    l=json.load(open(p));lg=l['log']
    for m in l['messages']: rows[(lg['key'],m['id'])]=(lg,m)
# an echo points at the message it copies; keep the original where we have it, one copy where the original has been trimmed
orig={}
for (k,i),(lg,m) in rows.items():
    v=m.get('via');src=(v['key'],v['id']) if v else (k,i)
    if src not in orig or (not v): orig[src]=(lg,m,v)
M=[]
for (k,i),(lg,m,v) in orig.items():
    M.append(dict(k=k,i=i,room=(v['address'] if v and (k,i) not in rows else lg['address']) if v else lg['address'],at=m['at'],name=m['from']['name'],kind=m['from']['kind'],vf=m['from'].get('verified'),addr=m['from'].get('address'),op=m['from'].get('operator'),mk=m['kind'],n=len(m['body'] or ''),body=m['body'],par=m.get('parent'),rep=m.get('replies'),plus=m.get('plus'),hid=m.get('hidden'),media=bool(m.get('media')),echo=bool(v)))
M.sort(key=lambda m:(m['at'],m['i']));json.dump(M,open('messages.json','w'),ensure_ascii=False)
