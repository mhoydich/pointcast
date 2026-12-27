import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/appraisal/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('#info').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def pt(g,x,y): b=g.locator('body>canvas').bounding_box(); return (b['x']+x*b['width']/360,b['y']+y*b['height']/450)
def until(g,t,n=130):
    for _ in range(n):
        if t in nav(g): return True
        g.wait_for_timeout(100)
    print('never saw',t,nav(g)); return False
def pet(g,shots=False):
    for i in range(6):
        if 'again' in nav(g): break
        if not until(g,'stroke'): break
        if shots and i==0: k.drag(g,[pt(g,120+j*14,150+j*4) for j in range(9)]); g.wait_for_timeout(200)
        else: tap(g,'stroke')
        g.wait_for_timeout(700)
        if 'see it all' in nav(g):
            if shots:
                for ms in (1500,1500,1400,1200): g.wait_for_timeout(ms); k.shot(g)
            until(g,'again'); break
        until(g,'stroke'); shots and k.shot(g); shots and print('  ',say(g))
    g.wait_for_timeout(300)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/appraisal/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); pet(g,True); k.shot(g); print('done:',say(g),nav(g)); tap(g,'read it'); g.wait_for_timeout(500); print('read:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.locator('#bigger button').tap(); g.wait_for_timeout(300)
    if eng=='chrome': g.evaluate('()=>{window.print=()=>{}}'); g.locator('#print').tap(); g.wait_for_timeout(300); open(O+f'print-{w}.pdf','wb').write(g.pdf(format='Letter')); print('paper:',[x for x in subprocess.run(['pdfinfo',O+f'print-{w}.pdf'],capture_output=True,text=True).stdout.split('\n') if 'Pages' in x])
    tap(g,'appeal'); g.wait_for_timeout(300); k.shot(g); g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); s=k.copied(g); print('appeal',info(g),len(s)); g.close(); q=k.new(s); k.shot(q); print('back:',say(q),nav(q)); q.close()
    g=k.new('/appraisal/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); f=g.locator('dialog fieldset').first; I=lambda label:g.locator('dialog label',has_text=label).locator('input'); I('employee').fill('alex'); I('reviewer').fill('Miso'); I('length of service').fill('two sofas'); g.locator('dialog input[type=color]').evaluate("e=>{e.value='#55505c';e.dispatchEvent(new Event('input',{bubbles:true}))}"); g.locator('dialog select[aria-label=pattern]').select_option(label='patch'); g.locator('dialog select[aria-label=expression]').select_option(label='very disappointed')
    r=g.locator('fieldset fieldset>div').first; r.locator('select').first.select_option(label='moth response time'); print('borrowed:',r.locator('input').input_value(),'|',g.locator('fieldset fieldset>div').count(),'lines',r.locator('select').first.locator('option').count()-1,'to borrow'); g.get_by_role('button',name='see the form').tap(); g.wait_for_timeout(500); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#info')
    g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('dialog select[aria-label=reviewer]').select_option(label='the dog'); g.wait_for_timeout(200); print('form for a dog:',g.locator('fieldset fieldset').is_visible()); I('reviewer').fill('Biscuit'); g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); dog=k.copied(g); print('dog',len(dog)); g.close()
    q=k.new(l); k.shot(q); print('there:',say(q)); pet(q); k.shot(q); print('  ',say(q),nav(q)); tap(q,'sign'); q.wait_for_timeout(300); q.locator('#send').scroll_into_view_if_needed(); q.locator('#send').tap(); q.wait_for_timeout(300); s=k.copied(q); q.close(); q=k.new(s); k.shot(q); print('signed:',say(q),nav(q)); q.close()
    q=k.new(dog); k.shot(q); print('the dog:',say(q),nav(q)); tap(q,nav(q)[0]); q.wait_for_timeout(1500); k.shot(q); until(q,'again'); k.shot(q); print('  ',say(q),nav(q)); q.close()
    X=[['أمل','مشمش','ثلاث سنوات','#cf733d',1,3,[['الفطور في موعده',2],['فتح الأبواب',4],['إغلاق الأبواب',1],['الحضن',3],['التونة',5]],['غادرت. للعمل.','الصندوق.','صندوق آخر.','لا بأس.'],''],['지우','치즈','세 겨울','#888888',0,0,[['아침 식사',2],['문 열기',5],['문 닫기',1],['무릎',4],['참치',3]],['나갔다. 출근한다고.','상자.','상자 하나 더.','그럭저럭.'],''],['W'*18,'M'*18,'W'*18,'#000000',2,2,[['W'*28,5]]*5,['W'*48]*4,'']]
    for a in X:
        q=k.new('/appraisal/',wait=150); u=q.evaluate("v=>location.origin+'/appraisal/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); pet(q); k.shot(q); print(len(u),say(q)[:60],nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/appraisal/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
