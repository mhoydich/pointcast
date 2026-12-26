import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
from look import browser,open_film,jump
# strips of a quick film: python3 strip.py out.jpg WxH path path ...
out=sys.argv[1]; size=tuple(map(int,sys.argv[2].split('x'))); rows=[]; er=[]
with sync_playwright() as p:
    b=browser(p)
    for path in sys.argv[3:]:
        e=[]; g=open_film(b,path,size,1,e); im=[]; snap=lambda n:im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); g.wait_for_timeout(500); snap('open'); g.click('#play'); A=g.evaluate("()=>({a:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD,s:__f.singing()})")
        r=A['a'][0]; z=A['a'][-1]
        for n,t in [('room',r[1]+2.6),('room 2',r[1]+6),('words',z[2]+.9),('words 2',A['C']-1.4),('after',A['C']+.4)]: jump(g,t-.35) if n!='after' else None; g.wait_for_timeout(420 if n!='after' else 2600); snap(n)
        C=g.evaluate("__f.CARD"); print(path,'| sings:',A['s'],'| runs',round(C,1),'s |',g.evaluate("[document.body.dataset.mode,document.getElementById('said-it').textContent,document.getElementById('tune').textContent,[...document.querySelectorAll('.after button')].filter(b=>b.offsetParent).map(b=>b.textContent).join(' / '),document.getElementById('sent').textContent].join(' | ')")); rows.append((path,im)); er+=[(path,x) for x in e[:3]]; g.context.close()
    b.close()
print('errors',er); k=min(1,250/size[0]) if size[0]<size[1] else 300/size[0]; w,h=int(size[0]*k),int(size[1]*k); S=Image.new('RGB',(6*(w+5),len(rows)*(h+17)),'#222'); d=ImageDraw.Draw(S)
for y,(p,im) in enumerate(rows):
    for x,(n,i) in enumerate(im): S.paste(i.resize((w,h),Image.LANCZOS),(x*(w+5),y*(h+17)+15)); d.text((x*(w+5)+3,y*(h+17)+2),(p[:34]+' ' if x==0 else '')+n,fill='#fff')
S.save(out,quality=86); print(S.size)
