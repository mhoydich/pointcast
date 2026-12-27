import io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]; T='alex/sam/jo/mom_%26_dad/robin/taylor/bartholomew'
with sync_playwright() as p:
    b=look.browser(p)
    for path,size in [('/sign/juniper/'+T+'?say=night',(390,844)),('/sign/juniper/alex/sam?say=newyear&sealed=1',(390,844))]:
        g=look.open_film(b,path,size,1,er); g.click('#play'); g.wait_for_timeout(300); A=g.evaluate('__f.ACTS.map(a=>[a.id,a.from,a.to])'); C=g.evaluate('__f.CARD')
        for i in ([1,4,6] if len(A)>5 else [1]): look.jump(g,A[i][1]+1.6); g.wait_for_timeout(1500); im.append((f'{A[i][0]}',Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
        look.jump(g,A[-1][1]+3.6); g.wait_for_timeout(1500); im.append(('they sing',Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); look.jump(g,C-.2); g.wait_for_timeout(2600)
        if 'sealed' not in path: g.click('#mine'); g.keyboard.type('ada',delay=30); g.wait_for_timeout(900)
        im.append(('the end',Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); g.context.close()
    b.close()
print('errors',er[:3]); w,h=270,584; S=Image.new('RGB',(len(im)*(w+4),h+15),'#222'); d=ImageDraw.Draw(S)
for i,(n,x) in enumerate(im): S.paste(x.resize((w,h),Image.LANCZOS),(i*(w+4),15)); d.text((i*(w+4)+2,2),n,fill='#fff')
S.save('signdark.jpg',quality=88)
