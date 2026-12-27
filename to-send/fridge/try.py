import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),g.locator('body>canvas').get_attribute('aria-label'))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/fridge/',film=True,wait=800); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); C=g.locator('body>canvas')
    C.tap(); g.wait_for_timeout(2600); k.shot(g); g.wait_for_timeout(6200); k.shot(g); print('spelled:',st(g),g.locator('#tools').is_visible())
    g.locator('#open').tap(); g.wait_for_timeout(1100); k.shot(g); print('inside:',st(g)); g.locator('#open').tap(); g.wait_for_timeout(1000)
    g.locator('#make').tap(); g.wait_for_timeout(250); k.shot(g); D=g.locator('dialog'); D.locator('textarea').fill('feed the cat. he lies.'); S=D.locator('#things select'); [S.nth(i).select_option(label=v) for i,v in enumerate(('list','cat','postcard'))]; I=D.locator('input:not(#link)'); I.nth(0).fill('cat food'); I.nth(1).fill('not eggs'); I.nth(2).fill('sam'); D.locator('select').last.select_option(label='snowman')
    if film: k.film(g,'#film',f'/home/claude/work/fridge/v-{eng}.mp4','#info')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#info').inner_text(),len(l)); D.locator('#look').scroll_into_view_if_needed(); D.locator('#look').tap(); g.wait_for_timeout(7600); k.shot(g); print('mine:',st(g)); g.close()
    q=k.new(l,wait=800); k.shot(q); q.locator('body>canvas').tap(); q.wait_for_timeout(8300); k.shot(q); print('there:',st(q)); q.locator('#help').tap(); q.wait_for_timeout(200); q.locator('dialog textarea').fill('zebra'); q.locator('#look').tap(); q.wait_for_timeout(200); print('no z:',q.locator('#info').inner_text()); q.locator('dialog textarea').fill('he lies'); q.locator('#look').tap(); q.wait_for_timeout(900); k.shot(q); print('spelled back:',st(q))
    r=q.locator('body>canvas').bounding_box(); s=min(r['width']/360,r['height']/450); at=lambda x,y:(r['x']+r['width']/2+(x-180)*s,r['y']+r['height']/2+(y-225)*s); k.drag(q,[(at(162+math.sin(0)*2,133)[0]+i*4,at(162,133)[1]+i*7) for i in range(14)],hold=40); q.wait_for_timeout(300); k.shot(q); print('pushed:',st(q)); q.locator('main,body>footer select').last.select_option(index=0); q.wait_for_timeout(200)
    q.locator('#reply').tap(); q.wait_for_timeout(250); k.shot(q); print(q.locator('#info').inner_text()); q.locator('#send').tap(); q.wait_for_timeout(300); m=k.copied(q); print('the door back',len(m)); q.close()
    q=k.new(m,wait=700); q.locator('body>canvas').tap(); q.wait_for_timeout(8300); k.shot(q); print('home again:',st(q)); q.close()
    q=k.new('/fridge/',wait=300); u=[q.evaluate("v=>location.origin+'/fridge/you/#'+GIFT.write(v)",v) for v in (['صباح الخير يا أمل',[3,4,5],4,'شكرا','','',''],['보고 싶어. 우유 사 와!',[6,7,8],5,'','','',''],['W'*60,[1,1,1],3,'W'*24,'W'*24,'W'*24,''],['HI',[0,0,0],1,'','','',''])]; q.close()
    for x in u: q=k.new(x,wait=500); q.locator('body>canvas').tap(); q.wait_for_timeout(8300); k.shot(q); print(st(q)[0][:90]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/fridge/you/')): q=k.new(x,wait=600); print(name,q.locator('#say').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/fridge/try-{eng}-{w}.jpg',600,8); k.b.close()
