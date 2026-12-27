"""could you hold this a second? python3 pile.py chrome|webkit [es] [parcel|risk|join] [film]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from play import *
O='/home/claude/work/holdthis/'; kind=next((x for x in ('parcel','risk','join') if x in A),'pile')
W={'pile':[('es solo hasta el viernes.','it’s only till friday.',0),('sujeta también mi chelo.','hold my cello too, then.',1),('no te muevas.','don’t move.',2),('casi casi.','nearly there.',3)],
   'parcel':[('mamá no contesta desde el martes.','the test results come thursday.',9)],'risk':[('me pega cuando bebe.','he hits me when he drinks.',9)]}
W['join']=W['pile']
def hold(g,k,s=2600):
    b=g.locator('#hold')
    if not b.is_visible(): g.wait_for_timeout(1500); print('    (nothing to hold)',re.sub(r'\s+',' ',g.locator('#speech').inner_text())[:160]); k.shot(g); return
    b.scroll_into_view_if_needed(); b.tap(); g.wait_for_timeout(s); print('    HELD:',re.sub(r'\s+',' ',g.locator('#speech').inner_text())[:160],'| tag:',(g.locator('#tag').inner_text() if g.locator('#tag').is_visible() else '-')[:80]); k.shot(g)
def pick(g,k,row,n):
    g.locator('#choices button').nth(row[2] if row[2]<g.locator('#choices button').count() else 0).tap(); g.wait_for_timeout(300); g.locator('#words').fill(row[0 if es else 1]); g.wait_for_timeout(600)
    if n==0 or kind=='risk': show('MAKER',g,k)
    tap(g,'#done',1500)
def btn(g,rx): return next((b for b in g.locator('#actions button,#tools button').filter(visible=True).all() if re.search(rx,b.inner_text(),re.I)),None)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/holdthis/',wait=1800,film=fl); show('FIRST',a,k); hold(a,k)
    btn(a,'make one|preparar').tap(); a.wait_for_timeout(700); rows=W[kind]; pick(a,k,rows[0],0); show('READY',a,k)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:70]); first=L; prev=a
    q=k.other(); q.S=k.S; f=q.new(L,wait=1800); show('FRIEND',f,k); hold(f,k)
    if kind in('parcel','risk'):
        print([b.inner_text() for b in f.locator('#actions button,#tools button').filter(visible=True).all()]); btn(f,'got it|lo tengo').tap(); f.wait_for_timeout(1200); show('GOT IT',f,k); tap(f,'#send',900); B=(k if False else q).copied(f); print('BACK',len(B or '')); g=k.new(B,wait=2000); show('FIRST AGAIN',g,k); hold(g,k)
    else:
        who=[(k,None),(q,f)]; link=L
        for n,row in enumerate(rows[1:],1):
            K,page=(q,f) if n==1 else ((k,None) if n%2==0 else (q,None))
            g=page or K.new(link,wait=1800); 
            if n>1: hold(g,k)
            btn(g,'hold on|un segundo').tap(); g.wait_for_timeout(700); pick(g,k,row,n); 
            if n==1: show('ADDED',g,k)
            if fl and n==3: print(K.film(g,'#film',O+f'v-pile4-{eng}.mp4','#status'))
            tap(g,'#send',900); link=K.copied(g); print('  link',n,len(link or ''))
        g=q.new(link,wait=2200); show('ALL FOUR',g,k); hold(g,k,4200); tap(g,'#tag',700); show('THE LIST',g,k); g.keyboard.press('Escape'); g.wait_for_timeout(300)
        if kind=='join':
            h=k.new(first,wait=1500); btn(h,'hold on|un segundo').tap(); h.wait_for_timeout(500); pick(h,k,('y una escalera.','and a ladder.',4),9); tap(h,'#send',800); other=k.copied(h); btn(h,'join|juntar').tap(); h.wait_for_timeout(500); h.locator('#other').fill(link); tap(h,'#done',1200); show('JOINED',h,k)
        else: btn(g,'here. thanks|gracias').tap(); g.wait_for_timeout(1500); show('GIVEN BACK',g,k); tap(g,'#send',900); B=q.copied(g); z=k.new(B,wait=2500); show('BACK HOME',z,k); hold(z,k,3000)
    print('errors',k.er,q.er); k.sheet(O+f'pile-{kind}-{eng}{"-es" if es else ""}.jpg',420,8); k.b.close()
