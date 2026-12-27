import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
lab=lambda g:g.locator('canvas').get_attribute('aria-label'); go=lambda g:(g.locator('#go').inner_text(),g.locator('#go').get_attribute('href')); say=lambda g:g.locator('#say').inner_text()
js=open('/home/claude/pointcast/public/one/one.js',encoding='utf-8').read()
paths=set(re.findall(r'^(?:lines=`|extra=.*?`)?(?:\d+ )?([a-z]+(?:/[a-z]+)?) .+?`?',js[js.index('lines=`'):js.index("'29 February'") if "'29 February'" in js else js.index('function page(')],re.M))
P='/home/claude/pointcast/'; print('pages it links to that are not there:',sorted(x for x in paths if not (os.path.isdir(P+'public/'+x) or os.path.isdir(P+'src/pages/'+x) or os.path.exists(P+f'src/pages/{x}.astro') or os.path.isdir(P+'functions/'+x))),len(paths))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/one/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),lab(g),go(g),say(g),'| tear shown',g.locator('#tear').is_visible())
    b=g.locator('canvas').bounding_box(); g.locator('canvas').tap(); g.wait_for_timeout(200); print('a tap reads it:',g.locator('#bigger p').inner_text()[:90]); g.wait_for_timeout(350); (g.wait_for_timeout(450),g.locator('#bigger button').tap()); g.wait_for_timeout(150)
    k.drag(g,[(b['x']+b['width']*.3,b['y']+b['height']*(.45+.012*i)) for i in range(6)],hold=30); g.wait_for_timeout(200); print('a small tug and let go:',lab(g)[:40]); k.drag(g,[(b['x']+b['width']*.2,b['y']+b['height']*(.45+.04*i)) for i in range(9)],hold=30); g.wait_for_timeout(250); k.shot(g); g.wait_for_timeout(500); k.shot(g); g.wait_for_timeout(1500); k.shot(g); print('pulled down:',lab(g),say(g),go(g),'| tear shown',g.locator('#tear').is_visible())
    g.reload(); g.wait_for_timeout(600); print('later the same day:',lab(g)[:40],'| tear shown',g.locator('#tear').is_visible())
    g.locator('#send').tap(); g.wait_for_timeout(250); l=k.copied(g); print(g.locator('#info').inner_text(),len(l)); g.locator('#rem').tap(); g.wait_for_timeout(250); k.shot(g)
    with g.expect_download() as d: g.locator('#save').tap()
    d.value.save_as('/home/claude/work/one/one.ics'); print(open('/home/claude/work/one/one.ics').read().replace('\r\n',' | ')[:420])
    if film: k.film(g,'#film',f'/home/claude/work/one/v-{eng}.mp4','#info')
    g.close(); q=k.new(l); print('there, the same day:',lab(q),say(q),go(q),'| back shown',q.locator('#tear').is_visible()); q.close()
    q=k.new('/one/',wait=200); q.evaluate("localStorage.one=String(Math.floor(Date.now()/864e5)-6)"); q.reload(); q.wait_for_timeout(500); print('five days behind:',lab(q)); b=q.locator('canvas').bounding_box(); k.shot(q); q.locator('#tear').tap(); q.wait_for_timeout(700); k.shot(q); q.wait_for_timeout(450); k.shot(q); q.wait_for_timeout(1300); print('  one torn:',lab(q)); k.drag(q,[(b['x']+b['width']*.2,b['y']+b['height']*(.5+.04*i)) for i in range(8)],hold=40)
    for i in range(3): q.wait_for_timeout(200); q.locator('#tear').tap() if q.locator('#tear').is_visible() else None
    q.wait_for_timeout(500); k.shot(q); q.wait_for_timeout(4500); print('caught up:',lab(q),'| tear shown',q.locator('#tear').is_visible()); q.evaluate("localStorage.one=String(Math.floor(Date.now()/864e5)-42)"); q.reload(); q.wait_for_timeout(400); print('six weeks behind:',lab(q)[:40],'| skip shown',q.locator('#jump').is_visible()); k.shot(q); q.locator('#jump').tap(); q.wait_for_timeout(300); print('  skipped to:',lab(q)[:40]); q.close()
    for d in ('2027-01-01','2027-02-14','2027-05-09','2027-06-20','2027-10-31','2027-11-25','2027-07-04','2027-08-15','2027-09-10','2027-03-20','2027-04-12'):
        q=k.new('/one/',wait=80); u=q.evaluate("v=>location.origin+'/one/you/#'+GIFT.write(v)",d); q.close(); q=k.new(u,wait=400); k.shot(q); print(d,lab(q),'→',go(q)[1]); (d=='2027-04-12' and (q.locator('#tear').tap(),q.wait_for_timeout(2300),print('  back to today:',lab(q)[:40],say(q)))); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/one/you/')): q=k.new(x,wait=500); print(name,say(q),'|',lab(q)[:50]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/one/try-{eng}-{w}.jpg',600,9); k.b.close()
