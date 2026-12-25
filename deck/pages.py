import io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
J=[('/for/',390,844,0,''),('/for/?say=slice',390,844,0,''),('/for/',320,568,0,''),('/for/',844,390,0,''),('/cards/',1280,900,0,'brother'),('/cards/',1280,900,1500,'brother'),('/cards/sam?set=slice.cat&from=alex',1280,800,0,''),('/cards/bartholomew_%26_juniper?set=big&from=alexandria',320,568,0,''),('/cards/sam?set=nobody',844,390,0,'')]
ims=[]; er=[]
with sync_playwright() as p:
    b=look.browser(p)
    for path,w,h,y,pick in J:
        g=b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:er.append((path,str(e)[:200]))); g.goto('http://127.0.0.1:8799'+path); g.wait_for_timeout(1100)
        if pick: g.fill('#name','sam'); g.locator(f'fieldset label:has(input[value={pick}])').click()
        if y: g.evaluate(f'scrollTo(0,{y})')
        g.wait_for_timeout(500); ims.append((f'{path[:26]} {w}x{h}',Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); print(path,w,'wide:',g.evaluate('document.documentElement.scrollWidth')); g.close()
    b.close()
print(er)
S=Image.new('RGB',(1290,1950),'#333'); d=ImageDraw.Draw(S); pos=[(0,0,.62),(250,0,.62),(500,0,.8),(765,0,.62),(0,560,.5),(645,560,.5),(0,1030,.5),(645,1030,.8),(0,1450,.62)]
for (n,i),(x,y,k) in zip(ims,pos): S.paste(i.resize((int(i.width*k),int(i.height*k)),Image.LANCZOS),(x,y+14)); d.text((x+3,y+1),n,fill='#fff')
S.save('pages.jpg',quality=86)
