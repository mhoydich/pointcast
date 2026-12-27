"""two cans and a string, with a pretend microphone. python3 string.py chrome|webkit [es] [risk|bad] [film] [real]"""
import sys,re,wave; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import numpy as np
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; es='es' in sys.argv; pre='/es' if es else ''; O='/home/claude/work/tincan/'; fl='film' in sys.argv; kind=next((x for x in ('risk','bad') if x in sys.argv),'plain')
vis=lambda g:g.evaluate("[...document.querySelectorAll('button,textarea,input:not([readonly]),summary,select,a[href^=\"/awake\"],a[href^=\"/es/awake\"],a[href*=\"/say/\"]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>'#'+(b.id||b.name||b.className||b.type)+':'+(b.getAttribute('aria-label')||b.textContent||b.placeholder||b.value).trim().slice(0,40)).join(' | ')")
T=lambda g:re.sub(r'\s*\n\s*',' / ',(g.locator('dialog[open]').first if g.locator('dialog[open]').count() else g.locator('body')).inner_text())[:420]
def tap(g,s,ms=700): e=g.locator(s).filter(visible=True).first; e.scroll_into_view_if_needed(timeout=4000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def show(n,g,k): g.evaluate('scrollTo(0,0)'); print(n,T(g)); print('   ',vis(g)[:420]); k.shot(g)
W={'plain':('soy yo. ¿me oyes?','it’s me. can you hear me?'),'risk':('no quiero seguir viviendo','i don’t want to be here anymore'),'bad':('se murió la abuela esta mañana.','grandma died this morning.')}[kind][0 if es else 1]
f='/tmp/v2.wav' if es else '/tmp/v1.wav'; w=wave.open(f); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768; sr=w.getframerate()
MIC="""(()=>{const raw=Uint8Array.from(atob('%s'),c=>c.charCodeAt(0)),f=new Float32Array(raw.buffer);
window.__mic=0
const MD=window.__md={getUserMedia:async c=>{window.__mic++;const a=new (window.AudioContext||window.webkitAudioContext)();await a.resume();const b=a.createBuffer(1,f.length,%d);b.getChannelData(0).set(f);const s=a.createBufferSource();s.buffer=b;const d=a.createMediaStreamDestination();s.connect(d);setTimeout(()=>s.start(),350);window.__tracks=d.stream.getTracks();return d.stream}}
Object.defineProperty(Navigator.prototype,'mediaDevices',{get:()=>MD,configurable:true})})()"""%(base64.b64encode(x.tobytes()).decode(),sr)
def mic(k): k.c.add_init_script(MIC)
def say(g,k,words=''):
    print('before',vis(g)[:300])
    if words: g.locator('#tape').fill(words); g.wait_for_timeout(500)
    show('MAKE',g,k); tap(g,'#tap',1500); show('LISTENING',g,k); g.wait_for_timeout(4200)
    for _ in range(40):
        if g.locator('#send').filter(visible=True).count() or g.locator('#note').inner_text(): break
        g.wait_for_timeout(250)
    show('KEPT',g,k); print('mic asked',g.evaluate('window.__mic'),'tracks',g.evaluate("(window.__tracks||[]).map(t=>t.readyState).join()"))
with sync_playwright() as p:
    k=Kit(p,eng); mic(k); a=k.new(pre+'/tincan/',wait=1800,film=fl); tap(a,'#pull',900); show('DEMO PLAYING',a,k); a.wait_for_timeout(3500); print('after',a.locator('#note').inner_text())
    tap(a,'#start',700); say(a,k,W)
    if fl: print(k.film(a,'#film',O+f'v-{kind}-{eng}.mp4','#status'))
    tap(a,'#send',900); L=k.copied(a); print('LINK',len(L or ''),(L or '')[:80])
    kb=k.other(); mic(kb); kb.S=k.S; g=kb.new(L,wait=2200); show('FRIEND',g,k); tap(g,'#pull',900); show('HEARS',g,k); g.wait_for_timeout(4500); show('AFTER',g,k)
    tap(g,'#reply',700); say(g,k,'te oigo perfecto.' if es else 'loud and clear.'); tap(g,'#send',900); R=kb.copied(g); print('BACK',len(R or ''),(R or '')[:80])
    if R: h=k.new(R,wait=2200); show('HOME',h,k); tap(h,'#pull',900); show('HOME HEARS',h,k)
    print(k.er,kb.er); k.sheet(O+f'cans-{kind}-{eng}.jpg',560,8); k.b.close()
