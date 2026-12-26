import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; U='http://127.0.0.1:8799/newyear/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']) if eng=='chrome' else p.webkit.launch(); er=[]; S=[]
    def ctx(w,h,tz='America/Los_Angeles',**k): return b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,timezone_id=tz,**k)
    c=ctx(390,844,has_touch=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); shot=lambda q,full=False:S.append(Image.open(io.BytesIO(q.screenshot(full_page=full))).convert('RGB'))
    g.goto(U); g.wait_for_timeout(900); shot(g,True); print('wide',g.evaluate('()=>[document.documentElement.scrollWidth,innerWidth]'))
    def add(n,w,pick=None):
        g.locator('#who').tap(); g.locator('#who').fill(n); g.locator('#where').tap(); g.locator('#where').fill(''); g.keyboard.type(w); g.wait_for_timeout(150); opts=g.locator('#options div').all_inner_texts(); g.locator('#options div').nth(0).tap(); g.wait_for_timeout(120); print(n,w,'->',opts[:4],'|',g.locator('#sentence').inner_text(),'|',g.locator('#until').inner_text()); g.locator('#add').tap(); g.wait_for_timeout(200)
    add('mom','nj'); g.locator('#add').tap(); add('sam','auckland'); g.locator('#add').tap(); add('juniper','hawaii'); g.locator('#add').tap(); add('alex','london')
    print('list',[t.replace('\n',' ') for t in g.locator('.row').all_inner_texts()]); shot(g,True); print('video',g.locator('#video').get_attribute('href'))
    with g.expect_download() as d: g.locator('#remind').tap()
    print(d.value.suggested_filename,open(d.value.path()).read().replace('\r\n',' / ')[:520]); g.reload(); g.wait_for_timeout(500); print('after reload',g.locator('.row').count(),'rows')
    g.goto(U+'?now=2026-12-31T20:59:56-08:00'); g.wait_for_timeout(700); g.locator('.pick').filter(has_text='mom').tap(); g.wait_for_timeout(400); print('10 to',g.locator('#sentence').inner_text(),g.locator('#until').inner_text()); g.wait_for_timeout(5200); print('then',g.locator('#sentence').inner_text(),g.locator('#until').inner_text(),'lit',g.locator('.row.lit').count()); g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(300); shot(g); c.close()
    for w,h in ((320,568),(1280,800)): c=ctx(w,h); q=c.new_page(); q.on('pageerror',lambda e:er.append(str(e)[:200])); q.goto(U); q.wait_for_timeout(700); print(w,q.evaluate('()=>[document.documentElement.scrollWidth,innerWidth]')); shot(q); c.close()
    if eng=='chrome': c=ctx(1200,630); q=c.new_page(); q.goto(U+'?now=2026-12-31T21:07:00-08:00'); q.wait_for_timeout(900); q.add_style_tag(content='form,section,footer,figcaption{display:none!important}main{padding:30px 0 0!important}figure{width:1090px!important;margin-top:6px!important}h1{font-size:92px!important}header p{font-size:26px!important;margin-top:4px!important}'); q.evaluate("()=>dispatchEvent(new Event('resize'))"); q.wait_for_timeout(700); q.screenshot(path='card.png'); c.close()
    print('errors',er); H=760; ims=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in S]; T=Image.new('RGB',(sum(i.width+6 for i in ims),H),'white'); x=0
    for i in ims: T.paste(i,(x,0)); x+=i.width+6
    T.save(f'try-{eng}.jpg',quality=88); b.close()
