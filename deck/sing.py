import sys,base64,subprocess,re,json,time
import numpy as np
from playwright.sync_api import sync_playwright
import look
JS='''async ([name,say])=>{ const S=window.__s, sr=44100; S.pick(name,say); const score=S.compose(S.singing()), end=S.CARD+3.2; const oc=new OfflineAudioContext(2,Math.ceil(sr*end),sr); const go=oc.resume.bind(oc); oc.resume=()=>Promise.resolve();
 window.AudioContext=function(){return oc}; S.fresh(); S.sound(); const q=128/sr, groups=new Map(); for(const e of score){ const t=Math.max(q,Math.floor((e.t+.05)/q)*q); (groups.get(t)||groups.set(t,[]).get(t)).push(e); }
 for(const [t,g] of [...groups].sort((a,b)=>a[0]-b[0])) if(t<end-.01) oc.suspend(t).then(()=>{ for(const e of g) S.fire(e,false); go(); });
 const buf=await oc.startRendering(), L=buf.getChannelData(0), R=buf.getChannelData(1), n=L.length, out=new Int16Array(n*2); let over=0; for(let i=0;i<n;i++){ for(const [k,c] of [[0,L],[1,R]]){ const v=c[i]; if(Math.abs(v)>1) over++; out[i*2+k]=Math.max(-32768,Math.min(32767,v*32767)); } }
 let s=''; const u=new Uint8Array(out.buffer); for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return {pcm:btoa(s),over,card:S.CARD,acts:S.ACTS.map(a=>[a.id,a.from,a.to])}; }'''
def src():
    s=look.SRC; i=s.rindex('})();'); return s[:i]+"window.__s={compose,singing,fire,sound,get CARD(){return CARD},get ACTS(){return ACTS},pick(n,s){dress();clearStage();},fresh(){audio.ctx=null;audio.ready=false;audio.hold=null;audio.amb=null;}};\n"+s[i:]
if __name__=='__main__':
    ids=sys.argv[1].split(','); name=sys.argv[2] if len(sys.argv)>2 else 'sam'; keep=len(sys.argv)>3; rows=[]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu'])
        for id in ids:
            g=b.new_page(viewport={'width':300,'height':500}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:160])); body=src(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript')); g.goto('http://127.0.0.1:8799'+(id if id.startswith('/') else f'/for/{name}?say={id}')); g.wait_for_timeout(300); g.evaluate("()=>{window.requestAnimationFrame=()=>0}")
            r=g.evaluate(JS,[name,id]); g.close(); raw=base64.b64decode(r['pcm']); a=np.frombuffer(raw,np.int16).reshape(-1,2).astype(np.float32)/32768; f='wav/'+re.sub(r'\W+','_',id)+'.wav'
            subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','44100','-ac','2','-i','-',f],input=raw,check=True)
            e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]); pk=float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1]); M=[(float(t),float(m)) for t,m in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)',e)]
            lv=lambda s,t:(lambda v:round(float(10*np.log10(np.mean(v))),1) if v else None)([10**(m/10) for x,m in M if s+.5<=x<t and m>-70]); acts=[(n[:6],lv(s,t)) for n,s,t in r['acts']]; z=r['acts'][-1][2]
            rows.append((id,I,pk,r['over'],round(r['card'],1),lv(z,r['card'])));print(f"{id[-34:]:12s} {I:6.1f} LUFS  peak {pk:5.1f}  song {rows[-1][5]}  {round(r['card'],1)}s  "+' '.join(f'{n}{v}' for n,v in acts),er[:1],flush=True)
            if not keep: subprocess.run(['rm','-f',f])
        b.close()
