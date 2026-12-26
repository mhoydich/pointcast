"""the three with a real finger (Chrome's own touch events), at a phone's size"""
import sys,io,json,urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image
W,H=int(sys.argv[1]) if len(sys.argv)>1 else 390,int(sys.argv[2]) if len(sys.argv)>2 else 844; B='http://127.0.0.1:8799'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]; S=[]
    c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True,is_mobile=True); c.grant_permissions(['clipboard-read','clipboard-write'],origin=B)
    def new(u):
        g=c.new_page(); g.on('pageerror',lambda e:er.append(u[:40]+' '+str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.goto(u); g.wait_for_timeout(700); g.cdp=c.new_cdp_session(g); return g
    shot=lambda g:S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    def touch(g,kind,x=None,y=None): g.cdp.send('Input.dispatchTouchEvent',{'type':'touch'+kind,'touchPoints':[] if kind=='End' else [{'x':x,'y':y,'id':1}]})
    def drag(g,pts,hold=0,step=18):
        touch(g,'Start',*pts[0]); g.wait_for_timeout(hold)
        for q in pts[1:]: touch(g,'Move',*q); g.wait_for_timeout(step)
        touch(g,'End')
    def gate(g,name):
        up=g.evaluate("()=>!document.getElementById('startHere').hidden"); print(name,'gate up',up,'|',g.locator('#startHere').get_attribute('aria-label') if up else ''); shot(g)
        if up: g.locator('#startHere').tap(); g.wait_for_timeout(500); print('   after the tap: hidden',g.evaluate("()=>document.getElementById('startHere').hidden"))
    clip=lambda g:g.evaluate('()=>navigator.clipboard.readText()')
    # sparkler
    g=new(B+'/sparkler/'); gate(g,'sparkler'); import math
    drag(g,[(W*.25+i*W*.02,H*.38+40*math.sin(i*.5)) for i in range(26)]); g.wait_for_timeout(600); shot(g); g.locator('#send').tap(); g.wait_for_timeout(400); print('  note',g.locator('#note').inner_text()); l=clip(g); print('  link',len(l),l[:60],l[-8:])
    for name,u in (('as sent',l),('with a period and a quote',l+'.”'),('cut short',l[:-20]),('an old one','%s/sparkler/you/#AcAMhxsAbW9t'%B),('old with a period','%s/sparkler/you/#AcAMhxsAbW9t.'%B)):
        h=new(u); print('  ',name,'|',h.locator('#prompt').inner_text(),'|',h.locator('#note').inner_text(),'|',h.locator('#startHere').get_attribute('aria-label'))
        if name=='as sent': gate(h,'   there'); h.wait_for_timeout(1500); shot(h); h.wait_for_timeout(2500); print('   reply shown',h.locator('#reply').is_visible())
        h.close()
    g.close()
    # cookie
    g=new(B+'/fortune/'); gate(g,'fortune'); cx,cy=W*.45,H*.43; drag(g,[(cx,cy)]+[(cx+i*2,cy+i*9) for i in range(1,16)],hold=1500); g.wait_for_timeout(1300); shot(g); print('  read',g.locator('#read').text_content()); g.locator('canvas').tap(position={'x':cx,'y':cy+40}); g.wait_for_timeout(300); print('  bigger open',g.evaluate("()=>!!document.querySelector('#bigger[open]')")); shot(g); g.locator('#bigger button').tap()
    g.locator('#write').tap(); g.locator('#name').fill('ג׳וני'); g.locator('textarea').fill('it’ll be fine (really). 👨‍👩‍👧 “soon”'); g.locator('form .send button').first.tap(); g.wait_for_timeout(400); l=clip(g); print('  status',g.locator('#status').inner_text(),'link',len(l),l[-12:])
    old=B+'/fortune/you/#'+urllib.parse.quote(json.dumps(["you will find a good stick.","sam"]),safe="!'()*~")
    for name,u in (('as sent',l),('with ).',l+').'),('cut short',l[:-9]),('an old one',old),('old with a period',old+'.')): h=new(u); print('  ',name,'|',h.locator('#who').inner_text(),'|',h.evaluate("()=>document.getElementById('startHere').getAttribute('aria-label')")); h.close()
    g.close()
    # toast
    g=new(B+'/clink/'); gate(g,'clink'); x,y=W*.72,H*.5; drag(g,[(x-i*7*W/390,y-i*2) for i in range(20)]); g.wait_for_timeout(1500); shot(g); print('  read',g.locator('#read').text_content()); g.locator('#write').tap(); g.wait_for_timeout(200); print('  box open',g.evaluate("()=>document.querySelector('dialog').open"))
    g.locator('textarea').fill('sam, who said “it’s fine” (it was).'); g.locator('dialog input').first.fill('juniper'); g.locator('#send').select_option(label='milk'); g.locator('form .send button').first.tap(); g.wait_for_timeout(400); l=clip(g); print('  status',g.locator('#status').inner_text(),'link',len(l))
    old=B+'/clink/you/#'+urllib.parse.quote(json.dumps(["to the good scissors.","sam",3]),safe="!'()*~")
    for name,u in (('as sent',l),('with a period',l+'.'),('cut short',l[:-9]),('an old one',old),('old with a period',old+'.')):
        h=new(u); print('  ',name,'|',h.evaluate("()=>document.getElementById('startHere').getAttribute('aria-label')"))
        if name=='as sent': gate(h,'   there'); drag(h,[(x-i*7*W/390,y-i*2) for i in range(20)]); h.wait_for_timeout(1500); shot(h); print('   read',h.locator('#read').text_content())
        h.close()
    print('errors',er); K=620; ims=[i.resize((round(i.width*K/i.height),K),Image.LANCZOS) for i in S]; R=7; w=max(i.width for i in ims)+6; T=Image.new('RGB',(w*R,(K+6)*math.ceil(len(ims)/R)),'white')
    for k,i in enumerate(ims): T.paste(i,((k%R)*w,(k//R)*(K+6)))
    T.save(f'/home/claude/work/gift/touch-{W}.jpg',quality=87); print(T.size,len(ims)); b.close()
