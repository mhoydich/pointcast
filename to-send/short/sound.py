import base64,json,time,wave,subprocess,re
import numpy as np
from playwright.sync_api import sync_playwright
A=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); g=b.new_page(viewport={'width':540,'height':960}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto('file:///home/claude/work/short/short.html'); time.sleep(1); F=g.evaluate("({N:__short.N,DUR:__short.DUR,ends:__short.ends})"); print(F,er); t=time.time(); r=g.evaluate('__short.sound()'); print('sound',r,round(time.time()-t,1),'s',er); d=b''
    while len(d)<r['bytes']: d+=base64.b64decode(g.evaluate('([a,n])=>__part(a,n)',[len(d),3145728]))
    w=wave.open('raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes(d); w.close(); b.close()
x=np.frombuffer(d,np.int16).reshape(-1,2).astype(np.float32)/32768; sr=48000; m=x.mean(1); hop=sr//30; e=lo=mi=hi=0; out=[]; win=np.hanning(1024)
for i in range(F['N']):
    s=m[max(0,i*hop-512):i*hop+512]; s=np.pad(s,(0,1024-len(s))); r=min(1,np.sqrt((s**2).mean())*2.2); e=e*.80+r*.20; sp=np.abs(np.fft.rfft(s*win))/256; db=np.clip((20*np.log10(sp+1e-6)+91)/70,0,1); f=lambda a,c:db[int(a*187.5/46.9):int(c*187.5/46.9)].mean()
    lo=lo*.86+f(1,6)*.14; mi=mi*.86+f(6,28)*.14; hi=hi*.86+f(28,72)*.14; out.append([round(float(min(.6,e*1.5)),4),round(float(lo),4),round(float(mi),4),round(float(hi),4)])
json.dump(out,open('levels.json','w')); json.dump(F,open('short.json','w'))
prev=2.9
for n,t in zip(['olivia','noah','mateo','mom & dad','yours'],F['ends']): s=x[int(prev*sr):int(t*sr)]; print(f"{n:10s} {prev:5.1f}-{t:5.1f}s {10*np.log10((s**2).mean()+1e-12):6.1f} dB"); prev=t
fo=round(F['DUR']-0.9,3); pre=f"highpass=f=28,highshelf=f=4200:g=2.5,afade=t=in:d=0.12,afade=t=out:st={fo}:d=0.9"
m=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','raw.wav','-af',pre+',loudnorm=I=-15:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(m[m.rindex('{'):m.rindex('}')+1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw.wav','-af',pre+f",loudnorm=I=-15:TP=-1.5:LRA=9:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','master.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','master.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; print(re.findall(r'(I:\s+\S+ LUFS|LRA:\s+\S+ LU|Peak:\s+\S+ dBFS)',r)[-3:])
