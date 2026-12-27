import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
w=int(sys.argv[1]) if len(sys.argv)>1 else 390; h=int(sys.argv[2]) if len(sys.argv)>2 else 844; path=sys.argv[3] if len(sys.argv)>3 else '/hi2/'
with sync_playwright() as p:
    k=Kit(p,'chrome',w,h,1); g=k.new(path,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'tall',g.evaluate('document.documentElement.scrollHeight'))
    g.locator('#mix').tap(); g.wait_for_timeout(700); k.shot(g); g.locator('#ways button').nth(0).tap(); g.wait_for_timeout(700); k.shot(g); g.locator('#q').fill('the thing with the cat'); g.wait_for_timeout(500); k.shot(g); g.locator('#q').fill('i want to die'); g.wait_for_timeout(500); k.shot(g); print('care:',g.locator('#notice').inner_text()[:140]); g.locator('#q').fill(''); g.wait_for_timeout(300)
    g.locator('#all').tap(); g.wait_for_timeout(500); k.shot(g); g.locator('summary').first.tap(); g.wait_for_timeout(900); k.shot(g); g.locator('#lang').tap(); g.wait_for_timeout(500); k.shot(g); print('errors',k.er); k.sheet(f'/home/claude/work/door2/look-{w}.jpg',700,8); k.b.close()
