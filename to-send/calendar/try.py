import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/calendar/'
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#status').inner_text(); page=lambda g:g.locator('nav select').evaluate('e=>e.options[e.selectedIndex].text'); aside=lambda g:g.locator('aside').inner_text()
def pdf(g,name,size='Letter'):
    f=O+f'{name}.pdf'; open(f,'wb').write(g.pdf(format=size,print_background=False,prefer_css_page_size=False)); t=subprocess.run(['pdfinfo',f],capture_output=True,text=True).stdout; return re.search(r'Pages:\s+(\d+)',t).group(1)+' pages'
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/calendar/',film=True); g.wait_for_timeout(700); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),page(g),g.locator('main canvas').get_attribute('aria-label')); b=g.locator('main canvas').bounding_box(); pt=lambda x,y:(b['x']+x*b['width'],b['y']+y*b['height'])
    if eng=='chrome':
        P=[pt(.6,.85-.05*j) for j in range(9)]; k.touch(g,'Start',*P[0])
        for q in P[1:]: k.touch(g,'Move',*q); g.wait_for_timeout(25)
        k.shot(g); k.touch(g,'End'); g.wait_for_timeout(900)
    else: g.locator('nav button').last.tap(); g.wait_for_timeout(900)
    k.shot(g); print('lifted:',page(g),say(g)); d=g.locator('section button').first; print('marked:',d.get_attribute('aria-label')); d.tap(); g.wait_for_timeout(450); print('big:',g.locator('#bigger p').inner_text()); g.locator('#bigger button').tap(); g.wait_for_timeout(250)
    for n in ('may','june','october','december'): g.locator('nav select').select_option(label=n); g.wait_for_timeout(500); k.shot(g)
    g.locator('nav select').select_option(label='note'); g.wait_for_timeout(500); k.shot(g); print('note:',g.locator('main canvas').get_attribute('aria-label')); g.locator('nav select').select_option(label='october'); g.wait_for_timeout(300)
    g.locator('#keep').tap(); g.wait_for_timeout(1500); print('keep:',g.locator('#keep').inner_text())
    with g.expect_download() as d: g.locator('#keep').tap()
    d.value.save_as(O+f'keep-{eng}.png'); print(Image.open(O+f'keep-{eng}.png').size)
    with g.expect_download() as d: g.locator('#days').tap()
    d.value.save_as(O+'2027.ics'); t=open(O+'2027.ics',newline='').read(); print('ics',t.count('BEGIN:VEVENT'),'days, crlf',t.count('\r\n')==t.count('\n'),max(len(x.encode()) for x in t.split('\r\n')),'rrule' if 'RRULE' in t else 'once each'); print('week:',g.locator('#week').inner_text())
    if eng=='chrome' and w==390:
        g.evaluate('()=>{window.print=()=>{}}'); g.locator('#all').tap()
        for _ in range(100):
            if g.locator('#print').is_visible(): break
            g.wait_for_timeout(200)
        print('all:',aside(g),pdf(g,'letter'),pdf(g,'a4','A4')); g.locator('#one').tap()
        for _ in range(60):
            if 'one sheet' in aside(g): break
            g.wait_for_timeout(100)
        print('one:',aside(g),pdf(g,'one'),pdf(g,'one-a4','A4'))
    g.locator('#make').tap(); g.wait_for_timeout(300); D=g.locator('dialog:not(#bigger)'); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(150); print('empty:',info(g)); D.locator('input').first.fill('sam')
    for i,(m,dd,t,ic) in enumerate((('march','28','birthday. no speeches.','cake'),('july','4','the lake, if it’s dry','sun'),('november','19','jo lands at nine','star'))):
        g.locator('#add').tap(); r=g.locator('#dates>div').nth(i); r.locator('select').nth(0).select_option(label=m); r.locator('select').nth(1).select_option(label=dd); r.locator('select').nth(2).select_option(label=ic); r.locator('input').fill(t)
    g.locator('dialog textarea').fill('that’s the year. the rest is yours, but leave me a friday.'); g.wait_for_timeout(100); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('#look').tap(); g.wait_for_timeout(500); k.shot(g); print('look:',g.locator('main canvas').get_attribute('aria-label'),g.locator('#return').is_visible()); g.locator('#return').tap(); g.wait_for_timeout(300); print('mine again:',g.locator('main canvas').get_attribute('aria-label')); g.close()
    q=k.new(l); q.wait_for_timeout(500); print('there:',q.locator('main canvas').get_attribute('aria-label')); q.locator('nav select').select_option(label='july'); q.wait_for_timeout(400); k.shot(q); print([b.get_attribute('aria-label') for b in q.locator('section button').all()]); q.close()
    X=[['أمل',[[5,3,'عيد ميلادك',0],[8,14,'البحر معا',4]],'هذه سنتك. اتركي لي يوم جمعة.'],['지우',[[2,7,'새해 복 많이 받아',3]],'나머지는 네 거야.'],['W'*24,[[1+i%12,1+i%28,'W'*22,i%5] for i in range(24)],'W'*160]]
    for n,a in enumerate(X):
        q=k.new('/calendar/',wait=150); u=q.evaluate("v=>location.origin+'/calendar/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); q.wait_for_timeout(500); k.shot(q); q.locator('nav select').select_option(label=['may','february','january'][n]); q.wait_for_timeout(400); k.shot(q); print(len(u),say(q)); n==2 and (q.locator('nav select').select_option(label='note'),q.wait_for_timeout(300),k.shot(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/calendar/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
