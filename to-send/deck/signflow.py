import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; base=sys.argv[2] if len(sys.argv)>2 else 'http://127.0.0.1:8799'; im=[]; er=[]; hosts=set(); size=(390,844)
def snap(g,n): im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((390,int(390*g.viewport_size['height']/g.viewport_size['width'])),Image.LANCZOS))); print('  ',n,'|',g.evaluate("['told','by','which','sent','said-it'].map(i=>document.getElementById(i)?.textContent||'').join(' / ')"),'|',g.url.replace(base,''))
with sync_playwright() as p:
    b=look.browser(p,eng); c=b.new_context(viewport={'width':size[0],'height':size[1]},has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
    g.add_init_script("window.__said=[];navigator.share=async d=>{window.__said.push(d.title+' -> '+d.url)};")
    last=lambda:g.evaluate('window.__said.at(-1)').split('pointcast.xyz')[1]; done=lambda:(g.wait_for_function("document.body.dataset.mode==='after'",timeout=120000),g.wait_for_timeout(1200))
    g.goto(base+'/sign/'); g.wait_for_timeout(1500); snap(g,'start'); g.tap('#make button[type=submit]'); g.wait_for_timeout(200); print('   empty:',g.evaluate("document.getElementById('told').textContent")); g.tap('#who'); g.keyboard.type('juniper',delay=50); g.locator('fieldset label',has_text='get well soon').tap(); g.wait_for_timeout(300); g.tap('#make button[type=submit]'); g.wait_for_timeout(200); print('   no signer:',g.evaluate("document.getElementById('told').textContent")); g.locator('fieldset label',has_text='happy birthday').tap(); g.tap('#from'); g.keyboard.type('alex',delay=50); g.wait_for_timeout(900); snap(g,'filled in'); g.tap('#make button[type=submit]'); g.wait_for_timeout(3500); snap(g,'playing'); done(); snap(g,'you signed'); g.tap('#on'); g.wait_for_timeout(400); print('   pass:',g.evaluate('window.__said')); 
    u=last(); g.goto(base+u); g.wait_for_timeout(1200); snap(g,'sam opens it'); g.tap('#play'); done(); g.tap('#on'); g.wait_for_timeout(300); print('   unsigned:',g.evaluate("document.getElementById('which').textContent")); g.tap('#mine'); g.keyboard.type('sam',delay=50); g.wait_for_timeout(900); snap(g,'sam signs'); g.tap('#again'); g.wait_for_timeout(1500); done(); snap(g,'with sam'); g.tap('#give'); g.wait_for_timeout(400); print('   give:',g.evaluate('window.__said'))
    u=last(); g.goto(base+u); g.wait_for_timeout(1200); snap(g,'juniper opens it'); g.tap('#play'); done(); snap(g,'juniper'); g.locator('.after a.go').tap(); g.wait_for_timeout(1500); snap(g,'thank you'); print('   thanks:',g.url.replace(base,''))
    b.close()
print('errors',er,'hosts',hosts); k=.62; w,h=int(390*k),int(844*k); per=5; S=Image.new('RGB',(per*(w+5),((len(im)-1)//per+1)*(h+17)),'#222'); d=ImageDraw.Draw(S)
for i,(n,x) in enumerate(im): S.paste(x.resize((w,h),Image.LANCZOS),(i%per*(w+5),i//per*(h+17)+15)); d.text((i%per*(w+5)+3,i//per*(h+17)+2),n,fill='#fff')
S.save(f'signflow-{eng}.jpg',quality=86); print(S.size)
