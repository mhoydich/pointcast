import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    out=[]
    for eng,w,h in (('webkit',390,844),('webkit',320,568),('webkit',844,390)):
        k=Kit(p,eng,w,h); g=k.new('/hi/',wait=2500); k.shot(g); print(eng,w,'wide',g.evaluate('document.documentElement.scrollWidth'),'strong',g.locator('#intro strong').inner_text())
        g.locator('#q').fill('my dad is 70 on friday'); g.wait_for_timeout(600); k.shot(g); print([a.get_attribute('href') for a in g.locator('#picks a').all()][:4])
        g.locator('#q').fill('my kid just texted me that she wants to die'); g.wait_for_timeout(500); k.shot(g); print(g.locator('#notice').inner_text()[:120].replace('\n',' / '),'| presents',g.locator('#picks a').count())
        g.locator('#q').fill('just had to put our old dog to sleep'); g.wait_for_timeout(500); k.shot(g); print([a.get_attribute('href') for a in g.locator('#picks a').all()])
        g.locator('#q').fill(''); g.wait_for_timeout(300); s=g.locator('summary').nth(1); s.scroll_into_view_if_needed(); s.click(); g.wait_for_timeout(900); k.shot(g); g.locator('#lang').scroll_into_view_if_needed(); g.locator('#lang').click(); g.wait_for_timeout(500); k.shot(g)
        g.locator('#walk a').scroll_into_view_if_needed(); g.locator('#walk a').click(); g.wait_for_timeout(1500); print('walked to',g.url); print('errors',k.er); k.sheet(f'/home/claude/work/door2/webkit-{w}.jpg',600,9); out.append(k); k.b.close()
