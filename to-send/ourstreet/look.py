import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
D=datetime.datetime; Z=datetime.timezone(datetime.timedelta(hours=-8))
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); c=k.b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,timezone_id='America/Los_Angeles')
    def at(t,path='/ourstreet/'):
        g=c.new_page(); g.on('pageerror',lambda e:k.er.append(str(e)[:200])); g.clock.install(time=D(*t,tzinfo=Z)); g.goto(B+path); g.wait_for_timeout(1300); return g
    g=at((2026,12,26,13,0,0)); k.shot(g); print(g.evaluate("document.documentElement.scrollWidth"),g.evaluate("document.body.innerText.replace(/\\s+/g,' ').slice(0,200)")); g.close()
    g=at((2026,12,26,20,0,0)); k.shot(g)
    for i in range(5): g.locator('nav button').last.tap(); g.wait_for_timeout(500); k.shot(g)
    g.close(); g=at((2026,12,31,22,0,0)); k.shot(g); g.close(); g=at((2026,12,31,23,59,50)); k.shot(g); g.wait_for_timeout(10500); k.shot(g); g.wait_for_timeout(3000); k.shot(g); g.wait_for_timeout(6000); k.shot(g); g.close()
    q=k.new('/ourstreet/',wait=300); u=q.evaluate("()=>location.origin+'/ourstreet/you/#'+GIFT.write([27,'juniper','the blanket’s up. come and find the good side.'])"); q.close(); g=c.new_page(); g.clock.install(time=D(2026,12,26,21,0,0,tzinfo=Z)); g.goto(u); g.wait_for_timeout(1300); k.shot(g); print(g.locator('#say').inner_text(),'|',g.locator('nav a').inner_text())
    for i in range(3): g.locator('nav button').last.tap(); g.wait_for_timeout(500)
    k.shot(g); print(g.locator('#say').inner_text(),'|',g.locator('nav a').inner_text(),g.locator('nav a').get_attribute('href')); g.close()
    print('errors',k.er); k.sheet('/home/claude/work/ourstreet/look.jpg',640,8); k.b.close()
