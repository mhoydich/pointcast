import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#make').inner_text(),'off' if g.locator('#make').is_disabled() else 'on',g.locator('#status').inner_text(),'places',g.locator('nav button').count(),'video',g.evaluate("()=>{const v=document.querySelector('video');return [v.readyState,Math.round(v.currentTime*10)/10,v.paused]}"))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/midnights/',film=True,wait=2600); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); n=g.locator('nav button').count()
    g.locator('input').fill('juniper'); g.keyboard.press('Enter'); g.wait_for_timeout(3000); k.shot(g); print('named:',st(g),g.locator('canvas').get_attribute('aria-label'))
    for i in range(1,n):
        g.locator('nav button').nth(i).tap(); g.wait_for_timeout(1500); g.evaluate("()=>{const v=document.querySelector('video');if(v.readyState)v.currentTime=8.6}"); g.wait_for_timeout(700); k.shot(g); print(i+1,st(g))
    g.locator('#hear').tap(); g.wait_for_timeout(900); print('hear:',g.locator('#hear').get_attribute('aria-pressed')); g.locator('#hear').tap(); g.locator('canvas').tap(); g.wait_for_timeout(300); print('big:',g.locator('#bigger').inner_text().replace('\n',' / ')); g.keyboard.press('Escape')
    for s in ('أمل','할머니','grandma & grandpa','👨‍👩‍👧 the parkers','W'*24,''):
        g.locator('input').fill(s); g.wait_for_timeout(350); k.shot(g)
    g.locator('input').fill('grandma'); g.locator('nav button').nth(min(1,n-1)).tap(); g.wait_for_timeout(1800); print('ready:',st(g))
    if film: k.film(g,'#make',f'/home/claude/work/midnights/v-{eng}.mp4','#status'); print('after:',st(g))
    g.close(); q=k.new(f'/midnights/#{min(3,n)}',wait=2200); k.shot(q); print('by link:',st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/midnights/try-{eng}-{w}.jpg',640,8); k.b.close()
