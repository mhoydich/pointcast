import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]
def run(b,name,size,phone,eng):
    c=b.new_context(viewport={'width':size[0],'height':size[1]},device_scale_factor=1,has_touch=phone,**({'is_mobile':True} if phone else {})); g=c.new_page(); hosts=set(); g.on('pageerror',lambda e:er.append((name,str(e)[:160]))); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
    if phone: g.add_init_script("window.__shared=[];navigator.canShare=()=>true;navigator.share=async d=>{const f=d.files&&d.files[0];window.__shared.push(f?[f.name,f.type,f.size]:d)};")
    snap=lambda n,full=False:im.append((f'{name} {n}',Image.open(io.BytesIO(g.screenshot(full_page=full))).convert('RGB')))
    g.goto('https://pointcast.xyz/clips/'); g.wait_for_timeout(1200)
    g.evaluate("()=>{for(const i of document.images)i.loading='eager'}"); g.wait_for_timeout(1500); snap('all',True); print(name,'width',g.evaluate("[document.documentElement.scrollWidth,innerWidth]"),'tiles',g.evaluate("document.querySelectorAll('.clip').length"),'broken',g.evaluate("[...document.images].filter(i=>!i.naturalWidth).length"),g.evaluate("[...document.querySelectorAll('.send')].slice(0,2).map(a=>a.textContent)"))
    t=g.locator('.clip').nth(8); t.scroll_into_view_if_needed(); t.click(); g.wait_for_timeout(3500); print('  playing',g.evaluate("(()=>{const v=document.querySelector('.clip video');return v?[v.currentTime.toFixed(1),v.paused,v.videoWidth,v.error&&v.error.code]:location.pathname})()")); snap('playing')
    if g.evaluate("location.pathname")=='/clips/':
        t.click(); g.wait_for_timeout(300); print('  paused',g.evaluate("document.querySelector('.clip video')?.paused")); g.locator('.clip').nth(9).click(); g.wait_for_timeout(1200); print('  one at a time',g.evaluate("document.querySelectorAll('.clip video').length"))
        if phone: s=g.locator('.send').nth(12); s.scroll_into_view_if_needed(); s.click(); g.wait_for_timeout(1500); print('  sent',g.evaluate("window.__shared"),s.text_content())
    g.goto('https://pointcast.xyz/clips/get-well-soon'); g.wait_for_timeout(1500); snap('one'); print('  one:',g.evaluate("[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerHeight]"),g.evaluate("(()=>{const r=document.querySelector('.send').getBoundingClientRect();return [r.top|0,r.bottom|0,document.querySelector('.send').textContent]})()"),'hosts',hosts); c.close()
with sync_playwright() as p:
    b=look.browser(p); run(b,'phone',(390,844),True,'chrome'); run(b,'laptop',(1280,800),False,'chrome'); run(b,'small',(320,568),True,'chrome'); b.close()
    b=p.webkit.launch(); run(b,'safari',(390,844),True,'safari'); b.close()
print('errors',er)
full=[x for x in im if x[0].endswith(' all')]; rest=[x for x in im if not x[0].endswith(' all')]
W=1900; S=Image.new('RGB',(W,1500),'#222'); d=ImageDraw.Draw(S); x=0
for n,i in full[:2]: h=1480; w=int(i.width*h/i.height); 
x=0
for n,i in full[:2]:
    w=520 if i.width<500 else 760; h=int(i.height*w/i.width); S.paste(i.resize((w,h),Image.LANCZOS).crop((0,0,w,min(h,1480))),(x,16)); d.text((x+2,2),n,fill='#fff'); x+=w+8
S.crop((0,0,x,1496)).save('lclips-all.jpg',quality=86)
H=520; T=[(n,i.resize((int(i.width*H/i.height),H),Image.LANCZOS)) for n,i in rest]; S=Image.new('RGB',(sum(i.width+6 for n,i in T),H+16),'#222'); d=ImageDraw.Draw(S); x=0
for n,i in T: S.paste(i,(x,15)); d.text((x+2,2),n,fill='#fff'); x+=i.width+6
S.save('lclips-rest.jpg',quality=86); print(S.size)
