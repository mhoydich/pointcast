import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/answers/'
SHARE="""()=>{window.__shared=[];navigator.canShare=()=>true;navigator.share=async d=>{const f=d.files?.[0];window.__shared.push(f?[f.name,f.type,f.size]:['link',d.url||d.text]);}}"""
with sync_playwright() as p:
    k=Kit(p,eng,w,h); k.c.add_init_script('('+SHARE+')()'); g=k.new('/answers/',film=True,wait=2500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'cards',g.locator('main article').count()); shared=lambda:g.evaluate('window.__shared')
    def send(i):
        a=g.locator('main article').nth(i); a.scroll_into_view_if_needed(); g.wait_for_timeout(900); b=a.locator('button').first; b.tap()
        for _ in range(40):
            if len(shared())>send.n: break
            if 'tap again' in g.locator('#say').inner_text(): b.tap()
            g.wait_for_timeout(250)
        send.n=len(shared()); return shared()[-1] if shared() else None
    send.n=0; print('gif:',send(0),send(5)); k.shot(g); g.locator('header label input').first.check(force=True); g.wait_for_timeout(300); print('video:',send(1),send(8)); k.shot(g); print('says:',g.locator('#say').inner_text())
    a=g.locator('main article').nth(5); a.scroll_into_view_if_needed(); a.locator('button').nth(1).tap(); g.wait_for_timeout(700); k.shot(g); g.locator('dialog form input').fill('you did WHAT, grandma?'); g.wait_for_timeout(400); k.shot(g); print('dialog:',g.locator('#title').inner_text(),'|',g.locator('dialog form small').inner_text(),'|',g.locator('#make').inner_text())
    if film:
        g.locator('#make').tap(); 
        for _ in range(200):
            t=g.locator('#make').inner_text()
            if '%' not in t and t!='make video': break
            g.wait_for_timeout(200)
        print('made:',t,'|',g.locator('#info').inner_text()); g.locator('#make').tap(); g.wait_for_timeout(500); print('shared:',shared()[-1]); k.shot(g)
    g.locator('#link').tap(); g.wait_for_timeout(400); print('link:',shared()[-1],k.copied(g),g.locator('#info').inner_text()); g.locator('#back').tap(); g.close()
    for u in ('/answers/#06','/answers/#77'): q=k.new(u,wait=2000); k.shot(q); print(u,q.evaluate("[...document.querySelectorAll('article')].filter(a=>{const r=a.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}).map(a=>a.id)"),q.locator('#bad').inner_text()); q.close()
    q=k.new('/answers/',wait=800); q.emulate_media(reduced_motion='reduce'); q.reload(); q.wait_for_timeout(1200); k.shot(q); print('still:',q.evaluate("[...document.querySelectorAll('video')].filter(v=>!v.hidden&&!v.paused).length"),'videos moving'); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',640,9); k.b.close()
