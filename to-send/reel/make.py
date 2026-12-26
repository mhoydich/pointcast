"""The whole page, start to finish. python3 make.py engine path [width height]"""
import sys,base64,subprocess,time,re,os
from playwright.sync_api import sync_playwright
eng,path=sys.argv[1],sys.argv[2]; W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (390,844)
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']) if eng=='chrome' else p.webkit.launch()
    c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=3,is_mobile=eng!='firefox',has_touch=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:400])); g.on('console',lambda m:m.type in('error','warning') and er.append(m.text[:300]))
    hosts=set(); g.on('request',lambda r:hosts.add(re.sub(r'^(\w+://[^/]+).*',r'\1',r.url)) if not r.url.startswith(('blob:','data:')) else None)
    g.expose_function('__ffaac',ffaac); g.add_init_script(path='aac.js'); t0=time.time(); g.goto('http://127.0.0.1:8799'+path); last=''; name='make-'+eng+'-'+re.sub(r'\W+','-',path).strip('-')
    shots=0
    while time.time()-t0<230:
        s=g.evaluate("()=>[document.getElementById('told').textContent,document.getElementById('give').textContent,document.body.className,document.getElementById('give').hidden]")
        if s!=last and (time.time()-t0<8 or 'done' in s[0] or 'link' in s[0]): print(round(time.time()-t0,1),s)
        if 'picture 91' in s[0] and shots==0: g.screenshot(path=name+'-working.png'); shots=1
        last=s
        if 'filmed' in s[2] or s[3]: break
        g.wait_for_timeout(300)
    print('took',round(time.time()-t0,1),'s','hosts',hosts,'errors',er[:5]); g.wait_for_timeout(700); g.screenshot(path=name+'-done.png')
    print(g.evaluate("()=>({wide:document.documentElement.scrollWidth,w:innerWidth})"))
    if 'filmed' in last[2]:
        d=g.evaluate("async()=>{ const v=document.getElementById('one'), b=await (await fetch(v.src)).blob(), u=new Uint8Array(await b.arrayBuffer()); let s=''; for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return [btoa(s),v.duration,v.videoWidth,v.videoHeight,v.error&&v.error.message]; }"); open(name+'.mp4','wb').write(base64.b64decode(d[0])); print(d[1:])
    b.close()
if os.path.exists(name+'.mp4'):
    print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,profile,level,width,height,duration,nb_frames,color_space,color_range,start_time:format=duration,size,bit_rate','-of','compact',name+'.mp4'],capture_output=True,text=True).stdout)
