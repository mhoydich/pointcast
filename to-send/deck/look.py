import sys,time,json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
SRC=open('/home/claude/pointcast/public/weightless/film.js',encoding='utf-8').read()
def hook():
    s=SRC.replace("const clock = () => audio.ctx && !wall ? audio.ctx.currentTime : performance.now() / 1000;","const clock = () => (audio.ctx && !wall ? audio.ctx.currentTime : performance.now() / 1000) + (window.__skip || 0);")
    assert s!=SRC; i=s.rindex('})();'); return s[:i]+"window.__f={singing,get quick(){return quick},get S(){return SUN},get CARD(){return CARD},get ACTS(){return ACTS},get R(){return R},t:()=>clock()-zero,compose,readTune,get card(){return card},audio};\n"+s[i:]
def browser(p,engine='chrome'):
    return p.webkit.launch() if engine=='safari' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--mute-audio'])
def open_film(b,path,size,scale=1,errs=None):
    c=b.new_context(viewport={'width':size[0],'height':size[1]},device_scale_factor=scale); g=c.new_page()
    if errs is not None: g.on('pageerror',lambda e:errs.append(str(e)[:300])); g.on('console',lambda m:errs.append('console: '+m.text[:200]) if m.type=='error' else None)
    body=hook(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript')); g.goto('http://127.0.0.1:8799'+path); g.wait_for_timeout(500); return g
def jump(g,t): g.evaluate("t=>{window.__skip=(window.__skip||0)+t-__f.t()}",t)
if __name__=='__main__':
    path=sys.argv[1]; size=tuple(map(int,sys.argv[2].split('x'))); out=sys.argv[3]; errs=[]
    with sync_playwright() as p:
        b=browser(p); g=open_film(b,path,size,1,errs); shots=[]
        def snap(n): g.screenshot(path='s.png'); shots.append((n,Image.open('s.png').convert('RGB')))
        g.wait_for_timeout(900); snap('open'); g.click('#play'); g.wait_for_timeout(1800); snap('title')
        A=g.evaluate("()=>({A:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD,R:__f.R})")
        for i,(id,a,z) in enumerate(A['A']):
            jump(g,a-.1); g.wait_for_timeout(500); jump(g,a+(z-a)*.45); g.wait_for_timeout(2300); snap(id)
        z=A['A'][-1][2]; jump(g,z-.5); g.wait_for_timeout(3600); snap('song'); g.wait_for_timeout(max(0,int((A['C']-z-3.2)*1000))+2600); snap('after')
        print('card at',round(A['C'],1),'errors',errs[:6]); b.close()
    w,h=shots[0][1].size; k=min(1,330/w); cw,ch=int(w*k),int(h*k); cols=min(len(shots),5 if w<h else 4); S=Image.new('RGB',(cols*(cw+6),((len(shots)+cols-1)//cols)*(ch+20)),'#222'); d=ImageDraw.Draw(S)
    for i,(n,im) in enumerate(shots): x,y=(i%cols)*(cw+6),(i//cols)*(ch+20); S.paste(im.resize((cw,ch),Image.LANCZOS),(x,y+16)); d.text((x+4,y+3),n,fill='#fff')
    S.save(out,quality=86)
