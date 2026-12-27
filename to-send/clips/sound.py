"""Adds the music to the finished picture tracks. The page's own instruments play the same score into a buffer, no speakers involved.
python3 sound.py id [id ...]   writes {id}.mp4"""
import sys,os,re,json,base64,subprocess,time
import numpy as np
from playwright.sync_api import sync_playwright
import clip
JS='''async ([id,room,end,name])=>{ __clip(id,room,name); const S=window.__snd, sr=48000, score=S.compose(S.singing()); const oc=new OfflineAudioContext(2,Math.round(sr*end),sr), go=oc.resume.bind(oc); oc.resume=()=>Promise.resolve();
 window.AudioContext=function(){return oc}; S.fresh(); S.sound(); const q=128/sr, groups=new Map(); for(const e of score){ const t=Math.max(q,Math.floor((e.t+.05)/q)*q); (groups.get(t)||groups.set(t,[]).get(t)).push(e); }
 for(const [t,g] of [...groups].sort((a,b)=>a[0]-b[0])) if(t<end-.02) oc.suspend(t).then(()=>{ for(const e of g) S.fire(e,false); go(); });
 const buf=await oc.startRendering(), L=buf.getChannelData(0), R=buf.getChannelData(1), n=L.length, out=new Float32Array(n*2); for(let i=0;i<n;i++){ out[i*2]=L[i]; out[i*2+1]=R[i]; }
 let s=''; const u=new Uint8Array(out.buffer); for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return {pcm:btoa(s),card:S.CARD,first:score.filter(e=>e.k==='n'&&e.i!=null).slice(0,3).map(e=>+e.t.toFixed(2))}; }'''
def loud(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1])
if __name__=='__main__':
    body=clip.film()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu'])
        for id in sys.argv[1:]:
            t0=time.time(); f=json.load(open(f'{id}.json')); say,name=clip.split(id); m=clip.META[say]; end=f['N']/30; g=b.new_page(viewport={'width':300,'height':375}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:160])); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript'))
            g.goto('http://127.0.0.1:'+os.environ.get('PORT','8798')+(f"/icebreakers/{m['slug']}" if m.get('ask') else f'/for/a?say={say}')); g.wait_for_timeout(300); g.evaluate("()=>{window.requestAnimationFrame=()=>0}")
            r=g.evaluate(JS,[say,None if m.get('ask') else clip.room(id),end,name]); g.close(); assert abs(r['card']-f['CARD'])<.01,(r['card'],f['CARD'])
            raw=base64.b64decode(r['pcm']); wav=f'{id}.raw.wav'; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_f32le',wav],input=raw,check=True); I,pk=loud(wav); gain=-14.5-I
            subprocess.run(['ffmpeg','-v','error','-y','-i',f'{id}.v.mp4','-i',wav,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={gain:.2f}dB,alimiter=limit=0.8:attack=4:release=80:level=false,afade=t=in:d=0.05,afade=t=out:st={end-.9:.3f}:d=0.85','-c:a','aac','-b:a','160k','-movflags','+faststart',f'{id}.mp4'],check=True); I2,pk2=loud(f'{id}.mp4'); os.remove(wav)
            d=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,duration,width,height','-of','json',f'{id}.mp4'],capture_output=True,text=True).stdout)['streams']; print(f"{id:10s} was {I:6.1f}/{pk:5.1f}  now {I2:6.1f} LUFS peak {pk2:5.1f}  first notes {r['first']}  ",[(s['codec_type'][0],round(float(s['duration']),2)) for s in d],round(os.path.getsize(f'{id}.mp4')/1e6,1),'MB',round(time.time()-t0),'s',er[:1],flush=True)
        b.close()
