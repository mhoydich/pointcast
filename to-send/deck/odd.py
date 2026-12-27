import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
from look import browser,open_film,jump
# path, size, moments: o open, a number = that room (and how far in), e end
JOBS=[('/for/mom_%26_dad?say=slice&from=sam',(390,844),['o',1.5,2.5,3.5,4.5,5.6,'e']),('/for/bartholomew_%26_juniper?say=parking&from=alexandria',(390,844),['o',.5,2.5,5.6,'e']),('/for/a%2Bb%2Bc%2Bd?say=eid',(390,844),[3.5,5.6,'e']),('/for/wolfeschlegelstein?say=cancelled',(390,844),['o',2.5,'e']),('/for/sam?say=half&from=alex',(390,844),['o',.5,1.5,2.5,3.6,'e'])]
WIDE=[('/for/sam?say=brother&from=alex&box=brother',(1280,800),['o',.5,1.5,2.5,3.5,4.5,5.6,'e']),('/for/juniper?say=getwell&from=alex',(844,390),['o',1.5,3.5,4.5,5.6,'e']),('/for/mom_%26_dad?say=newyear&from=alex',(844,390),['o',.5,2.5,'e'])]
def run(jobs,out,cols,k):
    shots=[]; errs=[]
    with sync_playwright() as p:
        b=browser(p)
        for path,size,when in jobs:
            e=[]; g=open_film(b,path,size,1,e); snap=lambda n:shots.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
            if 'o' in when: g.wait_for_timeout(500); snap(path[5:30]+' open')
            g.click('#play'); g.wait_for_timeout(300); A=g.evaluate("()=>({a:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD})")
            for m in when:
                if m=='o': continue
                if m=='e': z=A['a'][-1][2]; jump(g,z-.5); g.wait_for_timeout(2300); jump(g,A['C']+.2); g.wait_for_timeout(1300); jump(g,A['C']+3); g.wait_for_timeout(900); snap('end'); continue
                i=int(m); n,f,t=A['a'][i]; jump(g,f-.1); g.wait_for_timeout(350); jump(g,f+(t-f)*(m-i)); g.wait_for_timeout(1500); snap(n)
            g.context.close(); errs+=[(path,x) for x in e[:2]]
        b.close()
    print('errors',errs); w=max(s.size[0] for _,s in shots); h=max(s.size[1] for _,s in shots); w,h=int(w*k),int(h*k); S=Image.new('RGB',(cols*(w+5),((len(shots)+cols-1)//cols)*(h+17)),'#222'); d=ImageDraw.Draw(S)
    for i,(n,im) in enumerate(shots): x,y=(i%cols)*(w+5),(i//cols)*(h+17); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); S.paste(im,(x,y+15)); d.text((x+4,y+2),n,fill='#fff')
    S.save(out,quality=85); print(S.size)
run(JOBS,'odd1.jpg',8,.62) if sys.argv[1]=='tall' else run(WIDE,'odd2.jpg',4,.42)
