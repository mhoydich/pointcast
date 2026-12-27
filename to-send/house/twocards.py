"""two link pictures for one page: whoever finds the page gets the funny one, a link somebody is sent gets a plain one, because it might not be a funny day.
twocards(name, plain=(en,es), front=(en,es), title=(plain title, front title)) after std(); pictures in work/NAME/card-front.png and card-plain.png"""
import json,os,re
from PIL import Image
P='/home/claude/pointcast/public/'; W='/home/claude/work/'
def jpg(i,f,size,most,q=88):
    i=i.resize(size,Image.LANCZOS)
    while True:
        i.save(f,quality=q,optimize=True,progressive=True)
        if os.path.getsize(f)<most or q<50: return os.path.getsize(f)
        q-=6
def twocards(n,plain,front,title=None):
    i=Image.open(W+n+'/card-front.png').convert('RGB'); a=jpg(i,P+n+'/card.jpg',(1200,630),185000),jpg(i,P+'hi/pic/'+n+'.jpg',(800,420),82000,80)
    b=jpg(Image.open(W+n+'/card-plain.png').convert('RGB'),P+n+'/card-you.jpg',(1200,630),185000); print('two pictures',a,b)
    f=P+n+'/index.html'; s=open(f,encoding='utf-8').read()
    if front[0] not in s: assert plain[0] in s; s=s.replace(plain[0],front[0])
    if title and f'<title>{title[1]}' not in s:
        assert title[0] in s,title; s=re.sub(r'(<title>|<meta (?:property="og:title"|name="twitter:title") content=")'+re.escape(title[0]),lambda m:m[1]+title[1],s)
    open(f,'w',encoding='utf-8').write(s)
    f=P+n+'/you/index.html'; s=open(f,encoding='utf-8').read(); s=s.replace(n+'/card.jpg',n+'/card-you.jpg'); assert s.count('card-you.jpg')>=2; open(f,'w',encoding='utf-8').write(s)
    p=W+'es/fix.json'; d=json.load(open(p,encoding='utf-8')); d.setdefault(n,{}).update({front[0]:front[1]}); json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    p=W+'es/extra.json'; d=json.load(open(p,encoding='utf-8')) if os.path.exists(p) else {}; d.setdefault(n,{}).update({plain[0]:plain[1]}); json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
