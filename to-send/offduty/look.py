import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
W=lambda *x:B+'/offduty/'+x[0]+'/#'+g0.evaluate('x=>GIFT.write(x)',x[1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]; ims=[]
    c=b.new_context(viewport={'width':390,'height':844}); g0=c.new_page(); g0.goto(B+'/offduty/dog/'); 
    N=[('walrus',['mo','jo','this one made me think of you, i can’t say why. how did the interview go?']),('dog',['أمل','jo','صباح الخير يا أمل، هذا الكلب ينتظر مكالمتك منذ الفجر']),('everybody',['지우','','새해 복 많이 받으세요. 올해도 잘 부탁해.']),('bear',['','','WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW']),('heron',['mabel','','ok'])]
    for n,v in N:
        l=W(n,v); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto(l); g.wait_for_timeout(700); g.locator('#frame').click(); g.wait_for_timeout(1200); ims.append(g.screenshot()); g.close()
    d=b.new_context(viewport={'width':390,'height':844},color_scheme='dark'); g=d.new_page(); g.goto(B+'/offduty/'); g.wait_for_timeout(900); ims.append(g.screenshot()); g.goto(B+'/offduty/cat/'); g.wait_for_timeout(900); ims.append(g.screenshot()); g.locator('#write').click(); g.wait_for_timeout(300); ims.append(g.screenshot())
    e=b.new_context(viewport={'width':320,'height':640}); g=e.new_page(); g.goto(B+'/offduty/stork/'); g.add_style_tag(content='html{font-size:200%}'); g.wait_for_timeout(900); ims.append(g.screenshot(full_page=True)); print('large text wide',g.evaluate('document.documentElement.scrollWidth')); g.locator('#write').click(); g.wait_for_timeout(300); ims.append(g.screenshot())
    f=b.new_context(viewport={'width':844,'height':390}); g=f.new_page(); g.goto(B+'/offduty/swan/'); g.wait_for_timeout(900); ims.append(g.screenshot()); g.goto(B+'/offduty/everybody/'); g.wait_for_timeout(900); ims.append(g.screenshot())
    h=b.new_context(viewport={'width':1280,'height':800}); g=h.new_page(); g.goto(B+'/offduty/'); g.wait_for_timeout(900); ims.append(g.screenshot()); g.goto(B+'/offduty/goat/'); g.wait_for_timeout(900); ims.append(g.screenshot()); b.close()
import io
from PIL import Image
I=[Image.open(io.BytesIO(x)).convert('RGB') for x in ims]; x=0; R=[]
for i in I: s=560/i.height; R.append(i.resize((max(1,round(i.width*s)),560),Image.LANCZOS))
rows=[[]]; wd=0
for i in R:
    if wd+i.width>2300: rows.append([]); wd=0
    rows[-1].append(i); wd+=i.width+8
S=Image.new('RGB',(2300,568*len(rows)),'#777')
for r,row in enumerate(rows):
    x=0
    for i in row: S.paste(i,(x,r*568)); x+=i.width+8
S.save('/home/claude/work/offduty/look.jpg',quality=86); print(er,S.size)
