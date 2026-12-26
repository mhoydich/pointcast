import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/snap/',wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.locator('#say').text_content())
    for i,s in enumerate('lrllrl'):
        g.locator('#'+s).tap()
        if i==1: g.wait_for_timeout(70); k.shot(g)
        g.wait_for_timeout(330)
    k.shot(g); g.locator('#who').fill('juniper'); g.wait_for_timeout(200); print('send says:',g.locator('#send').inner_text(),'| film',g.locator('#film').is_visible()); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('link',len(l),l[:60]); g.close()
    g=k.new(l+'.',film=True,wait=1000); k.shot(g)
    for s in 'lrrlrl': g.locator('#'+s).tap(); g.wait_for_timeout(260)
    g.wait_for_timeout(1700); k.shot(g); g.wait_for_timeout(2600); k.shot(g); g.wait_for_timeout(4300); k.shot(g); print('end:',g.locator('#say').text_content().replace('\n',' | ')); print('send says:',g.locator('#send').inner_text())
    g.locator('#who').fill('أمل')
    if film: k.film(g,'#film',f'/home/claude/work/snap/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); m=k.copied(g); print('back link',len(m)); g.close()
    g=k.new(m,wait=1500); print('came back: sound button',g.locator('#hear').is_visible()); g.wait_for_timeout(8000); k.shot(g); print('  ',g.locator('#say').text_content().split('\n')[0],'| send',g.locator('#send').is_visible(),'| again',g.locator('#again').is_visible()); g.locator('#new').tap(); g.wait_for_timeout(700); print('   new:',g.locator('#say').text_content()); g.close()
    for name,u in (('cut short',l[:-9]),('nothing','/snap/you/')): q=k.new(u); print(name,q.locator('#say').text_content()); k.shot(q) if name=='cut short' else None; q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/snap/try-{eng}-{w}.jpg',560,10); k.b.close()
