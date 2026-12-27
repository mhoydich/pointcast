"""five pages of the calendar, side by side, for its link picture"""
import sys,io,base64,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
from PIL import ImageDraw,ImageFilter
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    k=Kit(p,'chrome',900,900,1); g=k.new('/calendar/',wait=2500); pages=[]
    g.evaluate("async()=>{for(let m of ['february','may','june','november'])document.querySelector('nav select').value=m;await new Promise(r=>setTimeout(r,1500))}")
    for t in (5.2,2.2,0.2,11.2,6.2):
        s=g.evaluate("t=>{const c=document.createElement('canvas');c.width=720;c.height=1280;CALENDAR.draw(c.getContext('2d'),t,720,1280);return c.toDataURL('image/png').split(',')[1]}",t); pages.append(Image.open(io.BytesIO(base64.b64decode(s))).convert('RGB'))
    k.b.close()
W,H=2400,1260; T=Image.new('RGB',(W,H),'#16232b'); G=Image.new('L',(W,H),0); ImageDraw.Draw(G).ellipse((300,-500,2100,1500),fill=70); G=G.filter(ImageFilter.GaussianBlur(260)); T.paste(Image.new('RGB',(W,H),'#4d7a85'),(0,0),G)
def put(im,cx,cy,h,a):
    w=round(im.width*h/im.height); i=im.resize((w,h),Image.LANCZOS).convert('RGBA'); r=i.rotate(a,Image.BICUBIC,expand=True); m=r.split()[3]; sh=Image.new('L',(W,H),0); sh.paste(m,(round(cx-r.width/2+6),round(cy-r.height/2+26))); sh=sh.filter(ImageFilter.GaussianBlur(24)).point(lambda v:v*.62); T.paste(Image.new('RGB',(W,H),'#05090e'),(0,0),sh); T.paste(r.convert('RGB'),(round(cx-r.width/2),round(cy-r.height/2)),m)
put(pages[0],296,690,940,5.5); put(pages[4],2104,690,940,-5.5); put(pages[1],676,665,1050,2.6); put(pages[3],1724,665,1050,-2.6); put(pages[2],1200,650,1170,0)
o=T.resize((1200,630),Image.LANCZOS)
for q in (90,86,82,78): 
    o.save(P+'calendar/card.jpg',quality=q,optimize=True,progressive=True)
    if os.path.getsize(P+'calendar/card.jpg')<190000: break
print(q,os.path.getsize(P+'calendar/card.jpg')); s=pages[2].crop((0,60,720,60+378)); 
o2=o.resize((800,420),Image.LANCZOS); o2.save(P+'hi/calendar.jpg',quality=80,optimize=True,progressive=True)
# the square one for the front door: the cover by itself
c=pages[1].crop((0,0,720,720)); os.makedirs('/home/claude/work/newdoor/sq',exist_ok=True); c.save('/home/claude/work/newdoor/sq/calendar.png')
