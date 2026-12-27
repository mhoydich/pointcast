"""One card as a real video, 1080 by 1350, for a message or a post. The page plays on a clock I turn by hand, a thirtieth of a second at a time.
python3 clip.py look id t t t ...   a few frames, to look at      python3 clip.py make id [id ...]   the finished files
An id is a card, like birthday, or a card with somebody's name on it, like birthday.mom"""
import sys,os,io,re,json,time,base64,subprocess
sys.path.insert(0,'/home/claude/work/deck'); os.chdir(os.environ.get('CLIPS','/home/claude/work/clips'))
import numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image
SRC=open(os.environ.get('FROZEN','/home/claude/work/frozen')+'/film.js',encoding='utf-8').read(); META=json.loads(subprocess.run(['node','-e',"import('"+os.environ.get('FROZEN','/home/claude/work/frozen')+"/_lib/for-film/deck.mjs').then(({DECK})=>console.log(JSON.stringify(DECK)))"],capture_output=True,text=True).stdout)
ROOM={'getwell':'kitchen','stage':'record-shop','soup':'campfire','gotthis':'campfire','luck':'bells','birthday':'kitchen','thanks':'record-shop','miss':'ferry','newyear':'bells','mend':'subway','dentist':'kitchen','unmute':'crickets'}
def split(id): # 'birthday.mom' is the birthday card with mom's name on it
    say,_,name=id.partition('.'); return say,name
def room(id): # a longer card goes through one of its rooms, not always the first, so a shelf of them doesn't look the same
    say,name=split(id); way=META[say]['way']; return (not name and ROOM.get(say)) or way[sum(map(ord,id))%len(way)]
def sub(s,a,b):
    assert s.count(a)==1,(s.count(a),a); return s.replace(a,b)
def film():
    s=sub(SRC,"let at0 = quick ? 1.1 : INTRO;","let at0 = quick ? 2 : INTRO;"); s=sub(s,"float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.028;","float grain = (hash(gl_FragCoord.xy) - 0.5) * 0.008;"); s=sub(s,"slow += ms - last > 26 ? 1 : -.5;","slow = 0;"); s=sub(s,"tall ? Math.min(330, .215 * H / U)","tall ? .318 * H / U"); s=sub(s,"up = tall ? .255","up = tall ? .275"); s=sub(s,"[at(0, .3), .34, y, 250,","[at(0, .3), .34, y, 330,"); s=sub(s,"[at(0, .72), .62, y, 262,","[at(0, .72), .62, y, 340,"); s=sub(s,"[at(0, .3), .21, y, 238,","[at(0, .3), .22, y, 312,"); s=sub(s,"[at(0, .72), .23, y, 244,","[at(0, .72), .24, y, 320,"); s=sub(s,"y = tall ? .7 : .7;","y = .71;"); s=sub(s,"both = big * (tall ? .88 : .92)","both = big * .94"); s=sub(s,"off = (h) => Math.min(flat ? .052 : .34, .47 * h * U / W)","off = (h) => Math.min(.34, .5 * h * U / W)"); i=s.rindex('})();')
    return s[:i]+"""window.__clip=(id,room,name)=>{ if(room) CARDS[id].way=[room]; night={name:name||'',from:'',say:id}; dress(); return {CARD:0}; };
window.__play=(where)=>{ play(); const words=(cls)=>{ const {rows,size}=wordSize(), el=document.createElement('div'); el.className='spell words solo '+cls; el.style.fontSize=size+'px'; rows.forEach((row,r)=>{ const d=document.createElement('div'); for(const c of row+(r===rows.length-1?ending():'')){ const s=document.createElement('span'); s.textContent=c===' '?'\\u00a0':c; s.className='on'; s.style.transition='none'; d.append(s);} el.append(d); }); return el; };
 const both=()=>{ const el=document.createElement('div'); el.className='first'; const {rows,size}=wordSize(), top=document.createElement('div'); top.className='spell words'; top.style.fontSize=size+'px'; rows.forEach((row,r)=>{ const d=document.createElement('div'); for(const c of row+(r===rows.length-1?ending():'')){ const s=document.createElement('span'); s.textContent=c===' '?'\\u00a0':c; s.className='on'; s.style.transition='none'; d.append(s);} top.append(d); }); const low=document.createElement('div'); low.className='spell sunbreak'; low.style.fontSize=bigFor(night.name)+'px'; for(const c of night.name){ const s=document.createElement('span'); s.textContent=c; s.className='on'; s.style.transition='none'; low.append(s);} el.append(top,low); return el; };
 const first=night.name?both():words('first'); spellBox.append(first); const sign=document.createElement('p'); sign.className='sign'; sign.textContent=where; document.body.append(sign); return {zero,CARD,words:ACTS[SUN].to,first:()=>first.classList.add('gone'),sign:()=>sign.classList.add('on'),dark:document.body.dataset.sky}; };
window.__snd={compose,singing,fire,sound,fresh(){audio.ctx=null;audio.ready=false;audio.hold=null;audio.amb=null;},get CARD(){return CARD}};
"""+s[i:]
CLOCK="""(()=>{ let q=[],raf=[],id=1; const anim=new Map(); window.__T=1000; performance.now=()=>window.__T; window.setTimeout=(f,ms=0)=>{ q.push([window.__T+ms,f,id]); return id++; }; window.clearTimeout=(i)=>{ q=q.filter(x=>x[2]!==i); }; window.requestAnimationFrame=(f)=>{ raf.push(f); return id++; }; if(!window.__keepAudio) { window.AudioContext=undefined; window.webkitAudioContext=undefined; }
let seed=11; Math.random=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
window.__step=(ms)=>{ window.__T+=ms; const due=q.filter(x=>x[0]<=window.__T); q=q.filter(x=>x[0]>window.__T); for(const x of due) x[1](); const f=raf; raf=[]; for(const cb of f) cb(window.__T);
 for(const a of document.getAnimations()){ if(!anim.has(a)){ a.pause(); anim.set(a,+a.currentTime||0); } const t=anim.get(a)+ms, end=a.effect.getComputedTiming().endTime; if(t>=end){ a.finish(); anim.delete(a); } else { a.currentTime=t; anim.set(a,t); } } }; })();"""
CSS="main,#mute,#title,#stage{display:none!important}.sign{position:fixed;left:0;right:0;bottom:7.2%;text-align:center;font-size:19px;opacity:0;transition:opacity .9s;color:var(--ink)}.sign.on{opacity:.78}[data-sky=dark] .sign{color:var(--cream)}.spell.words.first{transition:opacity .8s}div.first:not(.spell){transition:opacity .8s}div.first.gone:not(.spell){opacity:0}.first .spell{color:var(--cream);text-shadow:0 .03em .3em rgba(20,14,30,.5)}:root{--mid:67%!important}.spell{top:19%}.spell.sunbreak{top:var(--mid)}"
def page(b,id):
    say,name=split(id); m=META[say]; g=b.new_page(viewport={'width':540,'height':675},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.add_init_script(CLOCK); body=film(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript'))
    g.goto('http://127.0.0.1:'+os.environ.get('PORT','8798')+(f"/icebreakers/{m['slug']}" if m.get('ask') else f'/for/a?say={say}')); g.add_style_tag(content=CSS); g.evaluate('document.fonts.ready.then(()=>1)'); g.evaluate("for(let i=0;i<12;i++)__step(33.3)")
    if not m.get('ask'): g.evaluate('([a,b,c])=>__clip(a,b,c)',[say,room(id),name])
    else: g.evaluate("a=>__clip(a,null)",id)
    g.evaluate("for(let i=0;i<40;i++)__step(33.3)"); f=g.evaluate("w=>{ const p=window.__p=__play(w); return {zero:p.zero,CARD:p.CARD,words:p.words,T:__T}; }",'pointcast.xyz/'+('icebreakers' if m.get('ask') else 'cards')); f['N']=round((f['CARD']+.05+1.5)*30); return g,f,er
def step(g,n,f):
    t=n/30; g.evaluate("([ms,a,b])=>{ if(a)__p.first(); if(b)__p.sign(); __step(ms); }",[1000/30,abs(t-1.25)<.0167,abs(t-(f['CARD']-1.1))<.0167])
if __name__=='__main__':
    A=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']; what,ids=sys.argv[1],sys.argv[2:]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        if what=='look':
            id,T=ids[0],[float(x) for x in ids[1:]]; g,f,er=page(b,id); print(id,f); ims=[]; n=0; t0=time.time()
            for t in T:
                t=t if t>=0 else f['N']/30+t
                while n<=round(t*30): step(g,n,f); n+=1
                s=time.time(); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=93))).convert('RGB'))
            print('steps',n,round(time.time()-t0,1),'s; one picture',round(time.time()-s,2),'s',er[:3]); w,h=324,405; S=Image.new('RGB',(len(ims)*(w+5),h)); [S.paste(i.resize((w,h),Image.LANCZOS),(k*(w+5),0)) for k,i in enumerate(ims)]; S.save(f'look-{id}.jpg',quality=88)
        else:
            for id in ids:
                g,f,er=page(b,id); out=f'{id}.v.mp4'; tmp=out.replace('.v.mp4','.part.mp4'); t0=time.time()
                ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','slow','-crf','23','-profile:v','high','-g','90','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
                for n in range(f['N']): step(g,n,f); ff.stdin.write(g.screenshot(type='jpeg',quality=93))
                ff.stdin.close(); assert ff.wait()==0; os.replace(tmp,out); json.dump(f,open(f'{id}.json','w')); print(id,f['N'],'frames',round(time.time()-t0),'s',os.path.getsize(out),er[:2],flush=True); g.close()
        b.close()
