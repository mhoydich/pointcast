"""The reel's one-canvas copy next to the browser's own picture of the page, at the same instants. python3 cmp.py engine name say t t t ..."""
import sys,io,base64,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
eng,name,say,T=sys.argv[1],sys.argv[2],sys.argv[3],[float(x) for x in sys.argv[4:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']) if eng=='chrome' else p.webkit.launch()
    g=b.new_page(viewport={'width':540,'height':675},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:400])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:300]))
    g.goto(f'http://127.0.0.1:8799/for/{name}?say={say}&reel'); t0=time.time()
    o=g.evaluate("""async()=>{ const o=await REEL.open('pointcast.xyz/cards'); window.o=o; const c=document.createElement('canvas'); c.width=1080; c.height=1350; window.cx=c.getContext('2d',{alpha:false}); window.cc=c; let pk=0; if(o.music){ for(const d of [o.music.getChannelData(0),o.music.getChannelData(1)]) for(const v of d) pk=Math.max(pk,Math.abs(v)); } return {total:o.total,seconds:o.seconds,music:o.music&&o.music.length,quiet:o.quiet,peak:pk}; }"""); print(o,round(time.time()-t0,1),'s to open')
    n=0; pairs=[]; t0=time.time()
    for t in T:
        k=round((t if t>=0 else o['seconds']+t)*30)
        g.evaluate("k=>{ while(k-->0) o.take(cx,1080,1350); }",k-n+1); n=k+1
        a=Image.open(io.BytesIO(base64.b64decode(g.evaluate("()=>cc.toDataURL('image/jpeg',.93).split(',')[1]")))).convert('RGB'); s=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=93))).convert('RGB'); pairs.append((a,s))
        d=ImageChops.difference(a.resize((270,338)),s.resize((270,338))).convert('L'); h=d.histogram(); tot=sum(h); print(f't {t:6.2f}  mean difference {sum(i*c for i,c in enumerate(h))/tot:.2f}  worst {max(i for i,c in enumerate(h) if c)}  over 24: {100*sum(h[24:])/tot:.2f}%')
    print('drew',n,'frames in',round(time.time()-t0,1),'s', er[:4])
    w,hh=300,375; S=Image.new('RGB',(len(pairs)*(w+4),hh*2+6),'white')
    for i,(a,s) in enumerate(pairs): S.paste(a.resize((w,hh),Image.LANCZOS),(i*(w+4),0)); S.paste(s.resize((w,hh),Image.LANCZOS),(i*(w+4),hh+6))
    S.save(f'cmp-{eng}-{name}-{say}.jpg',quality=88); b.close()
