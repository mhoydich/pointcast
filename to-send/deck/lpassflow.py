import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; size=tuple(map(int,(sys.argv[2] if len(sys.argv)>2 else '390x844').split('x'))); im=[]; er=[]; hosts=set()
def snap(g,n): im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); print('  ',n,'|',g.evaluate("['told','which','sent','said-it'].map(i=>document.getElementById(i)?.textContent||'').join(' / ')"),'|',g.url.replace('https://pointcast.xyz',''))
with sync_playwright() as p:
    if eng=='safari': b=p.webkit.launch(); c=b.new_context(viewport={'width':size[0],'height':size[1]},device_scale_factor=1,has_touch=True,is_mobile=True)
    else: b=look.browser(p); c=b.new_context(viewport={'width':size[0],'height':size[1]},device_scale_factor=1); c.grant_permissions(['clipboard-read','clipboard-write'],origin='https://pointcast.xyz')
    g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:160])); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
    g.add_init_script("window.__said=[];const w=navigator.clipboard&&navigator.clipboard.writeText;if(navigator.clipboard)navigator.clipboard.writeText=async t=>{window.__said.push(t)};if(navigator.share)navigator.share=async d=>{window.__said.push(d.title+' -> '+d.url)};")
    g.goto('https://pointcast.xyz/pass/'); g.wait_for_timeout(1500); snap(g,'start')
    g.click('#make button[type=submit]'); g.wait_for_timeout(200); print('   empty:',g.evaluate("document.getElementById('told').textContent"))
    g.click('#first'); g.keyboard.type('alex',delay=60); g.wait_for_timeout(900); snap(g,'typed'); g.click('#make button[type=submit]'); g.wait_for_timeout(3500); snap(g,'playing')
    g.wait_for_function("document.body.dataset.mode==='after'",timeout=60000); g.wait_for_timeout(1500); snap(g,'after 1'); g.click('#on'); g.wait_for_timeout(500); print('   shared:',g.evaluate('window.__said'))
    for i,n in enumerate(['sam','juniper']):
        u=g.evaluate('window.__said.at(-1)').split('pointcast.xyz')[1]; g.goto('https://pointcast.xyz'+u); g.wait_for_timeout(900); g.click('#play'); g.wait_for_function("document.body.dataset.mode==='after'",timeout=90000); g.wait_for_timeout(900)
        if i==0: g.click('#on'); g.wait_for_timeout(300); print('   no name:',g.evaluate("document.getElementById('which').textContent"),g.evaluate('window.__said.length'))
        (g.tap('#mine') if eng=='safari' else g.click('#mine')); g.keyboard.type(n,delay=50); g.wait_for_timeout(900); snap(g,f'{n} joins')
        if i==1: g.click('#again'); g.wait_for_timeout(1200); snap(g,'again, with you'); g.wait_for_function("document.body.dataset.mode==='after'",timeout=90000); g.wait_for_timeout(700); snap(g,'after again')
        g.click('#on'); g.wait_for_timeout(500); print('   shared:',g.evaluate('window.__said')); snap(g,'sent')
    b.close()
print('errors',er,'hosts',hosts); k=230/size[0] if size[0]<size[1] else 400/size[0]; w,h=int(size[0]*k),int(size[1]*k); per=5 if w<300 else 4; S=Image.new('RGB',(per*(w+5),((len(im)-1)//per+1)*(h+17)),'#222'); d=ImageDraw.Draw(S)
for i,(n,x) in enumerate(im): S.paste(x.resize((w,h),Image.LANCZOS),(i%per*(w+5),i//per*(h+17)+15)); d.text((i%per*(w+5)+3,i//per*(h+17)+2),n,fill='#fff')
S.save(f'lpassflow-{eng}.jpg',quality=86); print(S.size)
