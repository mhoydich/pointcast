import io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]
def shot(g,n): im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
Q=['/for/sam?say=tacos&from=alex','/for/sam?say=swim&from=alex','/for/sam?say=saturday&from=alex','/for/sam?say=pickleball&from=alex','/for/sam?say=movie&from=alex','/for/sam?say=couch&from=alex','/for/sam?say=minutes&from=alex','/for/alex?say=tacos&a=when&from=sam','/for/alex?say=ride&a=helicopter&from=sam','/for/sam?say=deal&from=alex','/for/sam?say=seeyou&from=alex','/for/sam?say=nexttime&from=alex']
with sync_playwright() as p:
    b=look.browser(p)
    for path in Q:
        g=look.open_film(b,path,(390,844),1,er); g.click('#play'); g.wait_for_timeout(300); C=g.evaluate('__f.CARD'); look.jump(g,C-.2); g.wait_for_timeout(2600); shot(g,path[5:].replace('say=','').replace('&from=',' < ')+f' {C:.0f}s'); g.context.close()
    b.close()
print('errors',er[:4]); w,h=312,675; S=Image.new('RGB',(6*(w+4),2*(h+16)),'#222'); d=ImageDraw.Draw(S)
for i,(n,x) in enumerate(im): S.paste(x.resize((w,h),Image.LANCZOS),(i%6*(w+4),i//6*(h+16)+15)); d.text((i%6*(w+4)+3,i//6*(h+16)+1),n,fill='#fff')
S.save('plans.jpg',quality=87)
