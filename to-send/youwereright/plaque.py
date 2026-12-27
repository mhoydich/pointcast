"""a ceremony. python3 plaque.py chrome|webkit [es] [sorry] [hard|him|risk] [film]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from play import *
O='/home/claude/work/youwereright/'; kind=next((x for x in ('hard','him','risk','sorry') if x in A),'plain')
W={'plain':('lo del desvío.','about the left turn.'),'sorry':('debí ir.','i should have gone.'),'hard':('lo del corazón de papá.','about dad’s heart.'),'him':('sobre él.','about him. he did it again last night.'),'risk':('tenías razón, no estoy bien.','you were right, i’m not ok.')}[kind][0 if es else 1]
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/youwereright/',wait=1500,film=fl); tap(a,'#make'); a.locator('#name').fill('Juniper'); a.locator('#line').fill(W); a.wait_for_timeout(400)
    if kind in('sorry','hard'): a.locator('#sorry').check()
    a.wait_for_timeout(500); show('MAKE',a,k); tap(a,'#go',1400); show('SEE',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    q=k.other(); q.S=k.S; g=q.new(L,wait=1800); show('FRIEND',g,k); said=''
    if has(g,'#handle') or has(g,'#pull'):
        b=(g.locator('#pull') if has(g,'#pull') else g.locator('#handle')).bounding_box(); x,y=b['x']+b['width']*.5,b['y']+b['height']*.4
        k2=q; k2.drag(g,[(x,y+i*7) for i in range(12)],30,14) if eng=='chrome' else tap(g,'#handle' if has(g,'#handle') else '#pull',200)
        for i in range(16):
            g.wait_for_timeout(900); said=heard(g,said)
            if i%2==0: k.shot(g)
            if has(g,'#handle') and i in (3,6): tap(g,'#handle',200)
    show('DONE',g,k); bs=g.locator('#work button,#more button').filter(visible=True); names=[b.inner_text() for b in bs.all()]; print(names)
    if has(g,'#reply'):
        tap(g,'#reply',700); show('ANSWERS',g,k); which=next((x for x in ('first','again','writing') if x in sys.argv),'again'); tap(g,'#'+which,1500); show('ANSWER',g,k)
    elif has(g,'#quietReply'):
        tap(g,'#quietReply',700); g.locator('#line').fill('gracias por decirlo.' if es else 'thank you for saying it.'); g.wait_for_timeout(300); show('WRITING BACK',g,k); tap(g,'#go',1200); show('ANSWER',g,k)
    if has(g,'#go'): tap(g,'#go',1200)
    if has(g,'#send'):
        tap(g,'#send',900); R=q.copied(g); print('BACK',len(R or ''),(R or '')[:80])
        if R:
            h=k.new(R,wait=1800); show('HOME',h,k)
            if has(h,'#handle'): 
                for _ in range(3):
                    if has(h,'#handle'): tap(h,'#handle',2500)
                h.wait_for_timeout(5000); show('HOME AFTER',h,k)
    print(k.er,q.er); k.sheet(O+f'plaque-{kind}-{eng}.jpg',560,8); k.b.close()
