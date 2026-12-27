import sys,subprocess; sys.path.insert(0,'/home/claude/work/house'); from tools import *
O='/home/claude/work/calendar/'; L=[('es','Juniper',[[1,1,'desayuno largo'],[9,14,'cumple de sam'],[12,24,'los tamales']],'un año entero de domingos.'),('fil','Juniper',[[9,14,'birthday ni sam'],[1,1,'almusal']],'isang taon ng linggo.'),('pl','Juniper',[[10,3,'urodziny sama'],[11,11,'rogale'],[1,1,'śniadanie']],'cały rok niedziel.'),('ru','Юля',[[9,14,'день рождения'],[1,1,'завтрак']],'целый год воскресений.'),('ar-SY','أمل',[[1,1,'فطور طويل'],[9,14,'عيد ميلاد سام'],[12,31,'نبدأ من جديد']],'سنة كاملة من أيام الجمعة.'),('he','נועה',[[1,1,'ארוחת בוקר'],[9,14,'יום הולדת']],'שנה שלמה של שבתות.'),('hi','जूनी',[[9,14,'जन्मदिन'],[1,1,'नाश्ता']],'पूरे साल के रविवार।'),('th','จูน',[[9,14,'วันเกิด'],[1,1,'อาหารเช้า']],'วันอาทิตย์ทั้งปี'),('ko','지우',[[9,14,'생일'],[1,1,'아침밥']],'일요일로 가득한 한 해.'),('ja','ジュン',[[9,14,'誕生日'],[1,1,'朝ごはん']],'日曜日だらけの一年。'),('en','sam',[[9,14,'birthday']],'a whole year of sundays.')]
want=sys.argv[1:] or [x[0] for x in L]
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); P=[]
    q=k.new('/calendar/',wait=300); print('sample is',q.evaluate('GIFT.write.length')); src=q.evaluate("async()=>(await (await fetch('/calendar/calendar.js')).text()).match(/v=\\[.{0,200}/)?.[0]"); print(src); q.close()
    for a in L:
        if a[0] not in want: continue
        q=k.new('/calendar/',wait=150); v=[a[1],[d+[i%5] for i,d in enumerate(a[2])],a[3]]+([] if a[0]=='en' else [a[0]]); u=q.evaluate("v=>location.origin+'/calendar/you/#'+GIFT.write(v)",v); q.close(); q=k.new(u,wait=900); k.shot(q); N=q.locator('nav select'); N.select_option(index=1); q.wait_for_timeout(500); k.shot(q); N.select_option(index=9); q.wait_for_timeout(500); k.shot(q); print(a[0],'|',q.locator('header').inner_text().replace('\n',' ')[:40],'|',N.evaluate('s=>[...s.options].map(o=>o.text).join(" ")')[:200],'|',q.locator('#week').inner_text(),'|',[b.get_attribute('aria-label') for b in q.locator('section button').all()])
        q.evaluate('()=>{window.print=()=>{}}'); q.locator('#all').tap()
        for _ in range(60):
            if q.locator('#print').is_visible(): break
            q.wait_for_timeout(250)
        f=O+f'l-{a[0]}.pdf'; open(f,'wb').write(q.pdf(format='A4',print_background=False)); q.locator('#one').tap(); q.wait_for_timeout(900)
        for _ in range(60):
            if q.locator('#print').is_visible(): break
            q.wait_for_timeout(250)
        g=O+f'o-{a[0]}.pdf'; open(g,'wb').write(q.pdf(format='Letter',print_background=False)); n=[subprocess.run(['pdfinfo',x],capture_output=True,text=True).stdout.split('Pages:')[1].split()[0] for x in (f,g)]; print('   pages',n)
        for x,pg in ((f,2),(f,10),(g,1)): r=subprocess.run(['pdftoppm','-r','60','-f',str(pg),'-l',str(pg),'-png',x],capture_output=True).stdout; P.append(Image.open(io.BytesIO(r)).convert('RGB'))
        q.close()
    print('errors',k.er); k.sheet(O+'lang-phone.jpg',420,12); k.S=P; k.sheet(O+'lang-paper.jpg',560,12); k.b.close()
