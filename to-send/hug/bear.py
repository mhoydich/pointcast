"""this is a hug. python3 bear.py chrome|webkit [es] [sad|risk|quiet|ways] [film]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from play import *
O='/home/claude/work/hug/'; kind=next((x for x in ('sad','risk','quiet','ways') if x in A),'plain')
W={'plain':('te debo uno desde agosto.','i’ve owed you this since august.'),'ways':('para el lunes.','for monday.'),'quiet':('hoy no hace falta que hables.','you don’t have to talk today.'),'sad':('siento mucho lo de tu papá.','i’m so sorry about your dad.'),'risk':('tengo miedo de volver a casa con él.','i’m scared to go home to him.')}[kind][0 if es else 1]
said=''
def hear(g):
    global said; t=re.sub(r'\s+',' ',g.locator('#spoken').inner_text()+' · '+g.locator('#notice').inner_text()).strip(' ·')
    if t and t!=said: print('      “'+t[:160]+'”')
    said=t
def press(g,ms): # one finger down on the picture for a while, then up
    b=g.locator('#picture').bounding_box(); x,y=b['x']+b['width']*.5,b['y']+b['height']*.55
    if eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(ms//2); hear(g); k.shot(g); g.wait_for_timeout(ms//2); hear(g); k.touch(g,'End')
    else: g.evaluate("([x,y,k])=>{const e=document.elementFromPoint(x,y);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:5,pointerType:'touch',clientX:x,clientY:y,isPrimary:true,button:0}))}",[x,y,0]); g.wait_for_timeout(ms); hear(g); k.shot(g); g.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:5,pointerType:'touch',clientX:x,clientY:y,isPrimary:true,button:0}))}",[x,y])
    g.wait_for_timeout(900); hear(g); k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/hug/',wait=2500,film=fl); show('FIRST',a,k); tap(a,'#make',700); a.locator('#line').fill(W); a.wait_for_timeout(900)
    if kind=='quiet': a.locator('#gentle').check(); a.wait_for_timeout(300)
    show('MAKER',a,k); print('     animals',a.locator('#animal').evaluate("e=>[e.disabled,e.offsetParent!==null,[...e.options].map(o=>o.text).join(', ')]"))
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:70])
    q=k.other(); q.S=k.S; g=q.new(L,wait=2600); show('FRIEND',g,k)
    if kind=='ways':
        tap(g,'#wave',2600); hear(g); show('A WAVE',g,k)
        for s in ('#again','#leave'): 
            if has(g,s): tap(g,s,1500); break
        if has(g,'#stand'): tap(g,'#stand',3500); hear(g); show('STAND HERE',g,k)
    else:
        tap(g,'#yes',900); hear(g); k.shot(g); g.wait_for_timeout(1500); hear(g); g.wait_for_timeout(1800); hear(g); show('INSIDE',g,k); press(g,2600); g.wait_for_timeout(1500); hear(g); show('AFTER THE PATS',g,k)
        if has(g,'#words'): tap(g,'#words',700); show('THE WORDS',g,k); g.keyboard.press('Escape'); g.wait_for_timeout(400)
        if has(g,'#leave') and has(g,'#awake') or kind in('sad','risk','quiet'): tap(g,'#leave',1800); hear(g)
        else: g.wait_for_timeout(2600); hear(g) # he lets go by himself after the pats
        show('STEPPED BACK',g,k)
        if has(g,'#snow'): tap(g,'#snow',2600); hear(g); show('THERE’S ROOM',g,k)
        if has(g,'#join'):
            tap(g,'#join',700); show('JOIN',g,k); g.locator('#animal').select_option(index=2); g.wait_for_timeout(500); tap(g,'#send',900); B=q.copied(g); print('BACK',len(B or '')); z=k.new(B,wait=2600); show('THREE NOW',z,k)
            if has(z,'#yes'): tap(z,'#yes',3500); hear(z); k.shot(z)
            if has(z,'#leave'): tap(z,'#leave',1500)
            if has(z,'#snow'): tap(z,'#snow',2600); show('THE HEAP',z,k)
    print('errors',k.er,q.er); k.sheet(O+f'bear-{kind}-{eng}{"-es" if es else ""}.jpg',420,8); k.b.close()
