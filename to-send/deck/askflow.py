import sys,io
from playwright.sync_api import sync_playwright
import look
eng=sys.argv[1]
with sync_playwright() as p:
    b=look.browser(p,eng); kw=dict(p.devices['iPhone 15']) if eng=='safari' else dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2); kw.pop('default_browser_type',None)
    c=b.new_context(**kw); c.add_init_script("window.__sent=[];Object.defineProperty(navigator,'share',{configurable:true,value:(d)=>{window.__sent.push(d);return Promise.resolve()}})")
    g=c.new_page(); er=[]; out=set(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:er.append('console '+m.text[:200]) if m.type=='error' else None); g.on('request',lambda r: out.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
    body=look.hook(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript')); ev=g.evaluate; go=lambda u:g.goto('http://127.0.0.1:8799'+u.replace('https://pointcast.xyz',''))
    def play(): g.locator('#play').tap(); g.wait_for_timeout(700); look.jump(g,ev('__f.CARD')-1.2); g.wait_for_timeout(2600); return ev("document.getElementById('said-it').textContent"),ev("[...document.querySelectorAll('.after button')].filter(b=>b.offsetParent).map(b=>b.textContent)")
    go('/icebreakers/'); g.wait_for_timeout(900); g.locator('#name').fill('Sam'); g.locator('#from').fill('Alex'); g.locator('ul a[data-id=hotdog]').tap(); g.wait_for_timeout(900); print('text it ->',ev("decodeURIComponent(document.getElementById('text').href)")); print('card says',ev("document.querySelector('#big .when').textContent"))
    g.locator('#copy').tap(); g.wait_for_timeout(200); q=ev('__sent.at(-1)'); print('shared',q)
    go(q['url']); g.wait_for_timeout(600); print('question:',play()); g.locator('#answers button',has_text='absolutely not').tap(); g.wait_for_timeout(300); a=ev('__sent.at(-1)'); print('answer ->',a,'|',ev("document.getElementById('sent').textContent"))
    go(a['url']); g.wait_for_timeout(600); print('answer film:',play(),'sings',ev('__f.singing()')); g.locator('#answers button',has_text='friends').tap(); g.wait_for_timeout(300); r=ev('__sent.at(-1)'); print('and back ->',r)
    go(r['url']); g.wait_for_timeout(600); print('last film:',play()); g.locator('#another').tap(); g.wait_for_timeout(1200); print('then',g.url,ev("[document.getElementById('name').value,document.getElementById('from').value]"))
    go('/for/sam?say=job&from=alex'); g.wait_for_timeout(500); print('open one:',play(),'|',ev("document.getElementById('sent').textContent"))
    go('/icebreakers/cake-or-pie'); g.wait_for_timeout(500); print('nobody in particular:',play()); g.locator('#answers button').first.tap(); g.wait_for_timeout(300); print('  ->',ev('__sent.at(-1)'))
    print('errors',er[:5],'hosts',out); b.close()
