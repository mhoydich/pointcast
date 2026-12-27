import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']); g=b.new_context(viewport={'width':390,'height':844}).new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.add_init_script("const G=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:G.call(this,t,...a)}"); g.goto('file:///home/claude/work/live/test.html'); time.sleep(.5); g.click('#play'); time.sleep(.2); g.evaluate('__film.seek(30)'); time.sleep(2); g.screenshot(path='plain-a.jpg',type='jpeg'); g.evaluate('__film.seek(52)'); time.sleep(3); g.screenshot(path='plain-b.jpg',type='jpeg'); print('errors',er); b.close()
from PIL import Image
s=Image.new('RGB',(2*300,650)); [s.paste(Image.open(f'plain-{k}.jpg').resize((296,640)),(i*300,0)) for i,k in enumerate('ab')]; s.save('plain.png')
