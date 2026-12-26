import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
size=tuple(map(int,sys.argv[2].split('x'))) if len(sys.argv)>2 else (390,844); rows=[]; er=[]
with sync_playwright() as p:
    b=look.browser(p)
    for path,add in [('/pass/alex/sam/juniper','kit'),('/pass/alex','sam'),('/pass/alex/sam/juniper/mom_%26_dad/jo/bartholomew/taylor','robin')] if len(sys.argv)<4 else [(sys.argv[3],sys.argv[4])]:
        e=[]; g=look.open_film(b,path,size,1,e); im=[]; snap=lambda n:im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); g.wait_for_timeout(900); snap('open'); g.click('#play'); g.wait_for_timeout(500); A=g.evaluate("()=>({a:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD})"); k=len(A['a'])-1; print(path,'runs',round(A['C'],1),'s',[a[0] for a in A['a']])
        look.jump(g,A['a'][0][1]+1.6); g.wait_for_timeout(1100); snap('first'); m=A['a'][k-1]; look.jump(g,m[1]+.1); g.wait_for_timeout(2300); snap('last one'); look.jump(g,A['a'][k][1]-.05); g.wait_for_timeout(4200); snap('together'); look.jump(g,A['C']-.2); g.wait_for_timeout(1800); snap('after'); g.fill('#mine',add); g.wait_for_timeout(1300); snap('you'); print('  ',g.evaluate("[document.getElementById('which').textContent,document.getElementById('sent').textContent,document.getElementById('said-it').textContent].join(' | ')")); rows.append((path,im)); er+=[(path,x) for x in e[:3]]; g.context.close()
    b.close()
print('errors',er); k=250/size[0] if size[0]<size[1] else 420/size[0]; w,h=int(size[0]*k),int(size[1]*k); S=Image.new('RGB',(6*(w+5),len(rows)*(h+17)),'#222'); d=ImageDraw.Draw(S)
for y,(p,im) in enumerate(rows):
    for x,(n,i) in enumerate(im): S.paste(i.resize((w,h),Image.LANCZOS),(x*(w+5),y*(h+17)+15)); d.text((x*(w+5)+3,y*(h+17)+2),(p[:30]+' ' if x==0 else '')+n,fill='#fff')
S.save('pass.jpg',quality=86); print(S.size)
