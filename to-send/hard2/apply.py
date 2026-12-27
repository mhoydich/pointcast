import re,os
R=lambda f:open(f,encoding='utf-8').read(); t=R('hard2/edits.txt'); parts=re.split(r'^## /(\w+)/ · \d+ ·.*$',t,flags=re.M)
ex=lambda t:re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M)
for n,b in zip(parts[1::2],parts[2::2]):
    bl=ex(b)
    if n=='goodnight': bl=[x for x in bl if '[http' not in x]
    p=f'{n}/fold.txt'; old=R(p).rstrip('\n') if os.path.exists(p) else ''; new=[x for x in bl if x not in old]; open(p,'w',encoding='utf-8').write((old+'\n' if old else '')+'\n'.join(new)+'\n'); print(n,len(bl),'new',len(new))
