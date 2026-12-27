import sys,time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
from look import browser,open_film,jump
ids=sys.argv[1].split(','); size=tuple(map(int,sys.argv[2].split('x'))); out=sys.argv[3]; name=sys.argv[4] if len(sys.argv)>4 else 'sam'; errs=[]; shots=[]
with sync_playwright() as p:
    b=browser(p)
    for id in ids:
        e=[]; g=open_film(b,f'/for/{name}?say={id}&from=alex',size,1,e); g.click('#play'); g.wait_for_timeout(250)
        A=g.evaluate("()=>({z:__f.ACTS.at(-1).to,a:__f.ACTS.at(-1).from,C:__f.CARD})"); jump(g,A['a']+.2); g.wait_for_timeout(300); jump(g,A['z']-.5); g.wait_for_timeout(2300); jump(g,A['C']+.2); g.wait_for_timeout(1500); jump(g,A['C']+3); g.wait_for_timeout(900)
        shots.append((id,Image.open(__import__('io').BytesIO(g.screenshot())).convert('RGB'))); g.context.close()
        if e: errs.append((id,e[:2]))
    b.close()
print('errors',errs)
w,h=shots[0][1].size; cols=min(len(shots),9 if w<h else 4); S=Image.new('RGB',(cols*(w+5),((len(shots)+cols-1)//cols)*(h+18)),'#222'); d=ImageDraw.Draw(S)
for i,(n,im) in enumerate(shots): x,y=(i%cols)*(w+5),(i//cols)*(h+18); S.paste(im,(x,y+15)); d.text((x+4,y+2),n,fill='#fff')
S.save(out,quality=84); print(S.size)
