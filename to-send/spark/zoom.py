import sys,math,io
from playwright.sync_api import sync_playwright
from PIL import Image
def strokes(g,n,gap):
    pts=[(195+118*(16*math.sin(a)**3)/17, 330-118*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))/17) for a in [math.pi*2*i/n for i in range(n+1)]]
    g.mouse.move(*pts[0]); g.mouse.down()
    for q in pts[1:]: g.mouse.move(*q); g.wait_for_timeout(gap)
    g.mouse.up(); g.wait_for_timeout(2300)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); out=[]
    for n,gap in ((70,30),(170,14)):
        c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3); g=c.new_page(); g.goto('http://127.0.0.1:8799/sparkler/'); g.wait_for_timeout(300); strokes(g,n,gap); out.append(Image.open(io.BytesIO(g.screenshot(clip={'x':60,'y':230,'width':270,'height':120}))).convert('RGB'))
    S=Image.new('RGB',(810,725)); [S.paste(o,(0,i*365)) for i,o in enumerate(out)]; S.save(sys.argv[1]); b.close()
