import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
def tear(k,g,part=1):
    r=g.locator('#hit').bounding_box(); x,y=r['x']+r['width']*.3,r['y']+r['height']*.12; n=int(18*part); k.drag(g,[(x+i*r['width']*.03,y+i*r['height']*.012) for i in range(n)],step=14)
acts=lambda g:g.locator('#actions').inner_text().replace('\n',' / ')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/coupon/',film=True,wait=1300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',acts(g))
    g.locator('#hit').tap(); g.wait_for_timeout(500); print('opened:',acts(g)); tear(k,g,.45); g.wait_for_timeout(200); k.shot(g); tear(k,g); g.wait_for_timeout(900); k.shot(g); print('torn:',acts(g))
    if g.locator('#actions button').count()>1: g.locator('#actions button').nth(1).tap(); g.wait_for_timeout(700); k.shot(g); u=k.copied(g); print('used:',acts(g),'|',g.locator('#msg').inner_text(),'|',len(u or ''),(u or '')[:62])
    g.locator('#make').tap(); g.wait_for_timeout(500); g.locator('#promise').fill('one very long walk with the dog'); f=g.locator('section input[dir]'); f.nth(1).fill('rain or shine'); f.nth(2).fill('juniper'); f.nth(3).fill('أمل'); g.locator('#add').tap(); g.wait_for_timeout(150); g.locator('#promise').fill('taking the 6 am call'); g.wait_for_timeout(150); k.shot(g); print('maker wide',g.evaluate('document.documentElement.scrollWidth'),'tabs',g.locator('#tabs button').count())
    if film: k.film(g,'#film',f'/home/claude/work/coupon/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('status',g.locator('#status').inner_text(),'|',len(l or ''),(l or '')[:60],(l or '')[-8:]); g.locator('#back').tap(); g.wait_for_timeout(400); g.close()
    for name,x in (('as sent',l),('with ).',l+').'),('cut short',l[:-14]),('nothing','/coupon/you/'),('used',u),('used cut short',u[:-9])):
        q=k.new(x); print(name,'|',acts(q),'|',q.locator('#msg').inner_text(),'|',q.locator('#hit').get_attribute('aria-label'))
        if name in('as sent','used'):
            k.shot(q)
            if name=='as sent': q.locator('#hit').tap(); q.wait_for_timeout(500); k.shot(q); tear(k,q); q.wait_for_timeout(900); print('   ',acts(q),'| pages',q.locator('#pages button').count()); q.locator('#pages button').nth(1).tap(); q.wait_for_timeout(500); k.shot(q); print('   second:',q.locator('#hit').get_attribute('aria-label'))
        q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/coupon/try-{eng}-{w}.jpg',560,10); k.b.close()
