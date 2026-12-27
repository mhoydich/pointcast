import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
Z=datetime.timezone(datetime.timedelta(hours=-8)); D=datetime.datetime
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); c=k.b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,timezone_id='America/Los_Angeles')
    q=k.new('/firstlight/',wait=300); u=q.evaluate("()=>location.origin+'/firstlight/you/#'+GIFT.write(['juniper','the kettle’s on. come over when you’re up.',3])"); q.close()
    g=c.new_page(); g.on('pageerror',lambda e:k.er.append(str(e)[:200])); g.clock.install(time=D(2027,1,1,5,40,tzinfo=Z)); g.goto(u); g.wait_for_timeout(1300); k.shot(g); print(g.locator('header').inner_text().replace('\n',' | '),'|',g.locator('#sky').inner_text(),'|',g.locator('#say').inner_text())
    b=g.locator('body>canvas').bounding_box(); s=c.new_cdp_session(g); T=lambda t,x=0,y=0:s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y,'id':1}]})
    x=b['x']+b['width']/2; y=b['y']+b['height']*.9; T('touchStart',x,y)
    for j in range(24):
        T('touchMove',x,y-j*b['height']*.031); g.wait_for_timeout(60)
        if j in (6,12,17,20): k.shot(g)
    T('touchEnd'); g.wait_for_timeout(400); k.shot(g); print(g.locator('#say').inner_text(),'|',g.locator('#go').inner_text())
    y=b['y']+b['height']*.45; T('touchStart',x-80,y)
    for j in range(22): T('touchMove',x-80+j*8,y+(20 if j%2 else -20)); g.wait_for_timeout(50)
    k.shot(g); T('touchEnd'); g.wait_for_timeout(2200); k.shot(g); g.wait_for_timeout(4500); k.shot(g); print(g.locator('#say').inner_text(),'|',g.locator('#go').inner_text()); g.locator('#go').tap(); g.wait_for_timeout(1500); k.shot(g); g.close()
    print('errors',k.er); k.sheet('/home/claude/work/firstlight/look.jpg',620,11); k.b.close()
