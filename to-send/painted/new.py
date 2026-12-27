import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1)
    for n in (19,20,21,22,23,24):
        g=k.new(f'/painted/#{n}',wait=1500); g.locator('input').first.fill('juniper' if n%2 else 'mariam & jo'); g.keyboard.press('Enter'); g.wait_for_timeout(1200); g.evaluate("()=>{const v=document.querySelector('video');if(v.readyState){v.currentTime=8.8;v.pause()}}"); g.wait_for_timeout(900); k.shot(g); print(n,g.evaluate("[...document.querySelectorAll('nav button')].findIndex(b=>b.getAttribute('aria-pressed')=='true')+1"),g.evaluate('document.documentElement.scrollWidth')); g.close()
    print('errors',k.er); k.sheet('/home/claude/work/painted/new.jpg',760,6); k.b.close()
