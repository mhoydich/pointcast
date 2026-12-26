from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8799/fireworks/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3,has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto(B); g.wait_for_timeout(900); cd=c.new_cdp_session(g)
    g.evaluate("()=>{const f=draw;let n=0;draw=(...a)=>{n++;return f(...a)};window.painted=()=>{const k=n;n=0;return k}}")
    print('canvas',g.evaluate('[sky.width,sky.height]'),'clips',g.evaluate('clips.length')); g.wait_for_timeout(1000); print('paints in a second at rest',g.evaluate('painted()'))
    t=lambda k,x=0,y=0: cd.send('Input.dispatchTouchEvent',{'type':'touch'+k,'touchPoints':[] if k=='End' else [{'x':x,'y':y,'id':1}]})
    t('Start',60,300)
    for i in range(1,26): t('Move',60+i*11,300-i*3); g.wait_for_timeout(12)
    t('End'); g.wait_for_timeout(150); print('a string:',g.evaluate('shells.length'),'times',g.evaluate('shells.map(s=>+s.t.toFixed(2))'),'ac',g.evaluate('ac.state'),'voices',g.evaluate('voices.size'),'sea',g.evaluate('!!source'))
    g.evaluate('painted()'); g.wait_for_timeout(1000); print('paints in a second while they burn',g.evaluate('painted()')); g.wait_for_timeout(6500); g.evaluate('painted()'); g.wait_for_timeout(1000); print('paints in a second after',g.evaluate('painted()'))
    # asleep for a while in the middle of making one
    n=g.evaluate('first'); g.evaluate("()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"); g.wait_for_timeout(1500)
    g.evaluate("()=>{Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"); print('slept, first moved by',round(g.evaluate('first')-n,2)); g.touchscreen.tap(200,250); g.wait_for_timeout(300); print('after waking: shells',g.evaluate('shells.length'),'last two',g.evaluate('shells.slice(-2).map(s=>+s.t.toFixed(2))'),'ac',g.evaluate('ac.state'))
    link=g.evaluate('build()'); h=c.new_page(); h.on('pageerror',lambda e:er.append('there '+str(e)[:300])); h.goto(link); h.wait_for_timeout(1500); h.touchscreen.tap(195,500); h.wait_for_timeout(1500); a=h.evaluate('position()'); h.evaluate("()=>ac.suspend()"); h.wait_for_timeout(500); print('a call: state',h.evaluate('state'),'at',round(a,2),h.locator('#title').inner_text()); h.touchscreen.tap(195,500); h.wait_for_timeout(500); print('tap again:',h.evaluate('state'),round(h.evaluate('position()'),2)); 
    h.evaluate("()=>{const f=draw;let n=0;draw=(...a)=>{n++;return f(...a)};window.painted=()=>{const k=n;n=0;return k}}"); h.wait_for_timeout(int((h.evaluate('duration()')-h.evaluate('position()')+.6)*1000)); h.evaluate('painted()'); h.wait_for_timeout(1000); print('end:',h.evaluate('state'),'paints in a second',h.evaluate('painted()')); print('errors',er); b.close()
