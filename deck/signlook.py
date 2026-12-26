import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
size=tuple(map(int,sys.argv[1].split('x'))) if len(sys.argv)>1 else (390,844); rows=[]; er=[]
ALL=[('/sign/juniper/alex/sam?say=birthday','kit'),('/sign/juniper/alex/sam/jo/mom_%26_dad/robin?say=getwell','taylor'),('/sign/grandma/alex/sam/jo/mom_%26_dad/robin/taylor/bartholomew/kit/max/lee/ada?say=thanks&sealed=1','')]
with sync_playwright() as p:
    b=look.browser(p)
    for path,add in ALL if len(sys.argv)<3 else [(sys.argv[2],sys.argv[3] if len(sys.argv)>3 else '')]:
        e=[]; g=look.open_film(b,path,size,1,e); im=[]; snap=lambda n:im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); g.wait_for_timeout(900); snap('open'); g.click('#play'); g.wait_for_timeout(500); A=g.evaluate("()=>({a:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD})"); k=len(A['a'])-1; print(path[:60],'runs',round(A['C'],1),'s',[round(a[1],1) for a in A['a']])
        look.jump(g,A['a'][min(1,k-1)][1]+.1); g.wait_for_timeout(2300); snap('second'); look.jump(g,A['a'][k][1]-.05); g.wait_for_timeout(4300); snap('their name'); look.jump(g,A['a'][k][2]+1.2); g.wait_for_timeout(2600); snap('the song'); look.jump(g,A['C']-.2); g.wait_for_timeout(1900); snap('after')
        if add: g.click('#mine'); g.keyboard.type(add,delay=30); g.wait_for_timeout(1200); snap('you')
        print('  ',g.evaluate("['which','sent','by','said-it'].map(i=>document.getElementById(i)?.textContent||'').join(' | ')"),g.evaluate("(()=>{const r=i=>{const e=document.getElementById(i);if(!e||e.hidden)return null;const q=e.getBoundingClientRect();return [q.top|0,q.bottom|0]};return {H:innerHeight,mine:r('mine'),again:r('again'),on:r('on'),give:r('give'),sent:r('sent')}})()")); rows.append((path,im)); er+=[(path[:30],x) for x in e[:3]]; g.context.close()
    b.close()
print('errors',er); k=250/size[0] if size[0]<size[1] else 420/size[0]; w,h=int(size[0]*k),int(size[1]*k); S=Image.new('RGB',(max(len(im) for _,im in rows)*(w+5),len(rows)*(h+17)),'#222'); d=ImageDraw.Draw(S)
for y,(p,im) in enumerate(rows):
    for x,(n,i) in enumerate(im): S.paste(i.resize((w,h),Image.LANCZOS),(x*(w+5),y*(h+17)+15)); d.text((x*(w+5)+3,y*(h+17)+2),n,fill='#fff')
S.save('sign.jpg',quality=86); print(S.size)
