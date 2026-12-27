from playwright.sync_api import sync_playwright
og=open('/tmp/og56.jpg','rb').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for n,w,h,m,cs in (('d',1280,900,False,'light'),('m',390,800,True,'light'),('k',1280,900,False,'dark'),('s',340,700,True,'light')):
        c=b.new_context(viewport={'width':w,'height':h},is_mobile=m,has_touch=m,color_scheme=cs)
        c.route('https://cdn.jsdelivr.net/**',lambda r:r.fulfill(status=200,content_type='image/jpeg',body=og)); pg=c.new_page(); e=[]; pg.on('pageerror',lambda x:e.append(str(x)))
        pg.goto('http://127.0.0.1:8793/c56.html'); pg.wait_for_timeout(600)
        if n=='d':
            pg.evaluate("()=>{window.__n=0;new MutationObserver(()=>window.__n++).observe(document.getElementById('frontierSvg'),{childList:true})}")
            pg.evaluate("document.getElementById('frontierSvg').scrollIntoView({block:'center'})")
            for x in ('neon-xhigh','opus-high','fable-52','astra-63','sonnet-56','opus-med','opus-xhigh','opus-max'):
                bb=pg.locator(f'[data-mid={x}] circle').last.bounding_box(); pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2,steps=3); pg.wait_for_timeout(250); pg.mouse.down(); pg.mouse.up(); pg.wait_for_timeout(120)
                print(x,'|',pg.inner_text('#frontierDetail').replace('\n',' ')[:230])
            print('chart redraws after 8 hovers + clicks:',pg.evaluate('window.__n'))
            pg.mouse.move(5,5); pg.click('[data-filter=rivals]'); print('rivals first |',pg.inner_text('#frontierDetail').split('\n')[0]); pg.click('[data-filter=all]')
            pg.keyboard.press('Tab'); pg.keyboard.press('Tab'); seq=[]
            for _ in range(5): seq.append(pg.evaluate("document.activeElement.dataset.mid||document.activeElement.textContent")); pg.keyboard.press('Tab')
            print('keyboard |',seq)
            for t in ('build','truth'):
                pg.click(f'[data-bench={t}]'); print(t,'|',pg.inner_text('#benchBars').replace('\n',' '))
            pg.click('[data-bench=build]')
            for i in (0,3): pg.locator('.gate-cb').nth(i).click()
            print('gates |',pg.inner_text('#gateScore')); 
            for i in (0,3): pg.locator('.gate-cb').nth(i).click()
            links=pg.eval_on_selector_all('a[href]','a=>a.map(x=>x.href)'); print(len(links),'links'); open('/tmp/links56.txt','w').write('\n'.join(sorted(set(links))))
        if n=='m':
            bb=pg.locator('[data-mid=fable-52] circle').last.bounding_box(); pg.touchscreen.tap(bb['x']+3,bb['y']+3); pg.wait_for_timeout(200); print('phone tap |',pg.inner_text('#frontierDetail').split('\n')[0]); pg.touchscreen.tap(*(lambda q:(q['x']+3,q['y']+3))(pg.locator('[data-mid=opus-xhigh] circle').last.bounding_box()))
        small=pg.evaluate("()=>[...document.querySelectorAll('#frontierSvg text')].map(t=>t.getBoundingClientRect()).filter((r,i,a)=>a.some((q,j)=>j>i&&r.left<q.right-1&&q.left<r.right-1&&r.top<q.bottom-2&&q.top<r.bottom-2)).length")
        pg.evaluate('scrollTo(0,0)'); pg.screenshot(path=f'c56-{n}.png',full_page=True); print(n,'| sideways scroll',pg.evaluate('document.documentElement.scrollWidth-innerWidth'),'| labels touching',small,'| errors',e); c.close()
    b.close()
