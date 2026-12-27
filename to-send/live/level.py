import sys,subprocess,re
import numpy as np
ACT=[('title',0,4.2),('crickets',4.2,11.5),('bells',11.5,18.7),('campfire',18.7,26),('bowls',26,33.3),('desk',33.3,44.2),('sunbreak',44.2,55.1),('after',55.1,59)]
for f in sys.argv[1:]:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout; a=np.frombuffer(raw,np.float32).reshape(-1,2)
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; I=re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]; pk=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1]
    M=[(float(t),float(m)) for t,m in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)',e)]
    out=[]
    for n,s,t in ACT:
        v=[10**(m/10) for x,m in M if s+.6<=x<t and m>-70]; out.append(f'{n} {10*np.log10(np.mean(v)):.1f}' if v else n+' -')
    print(f'{f}: {len(a)/48000:.1f}s, {I} LUFS, peak {pk} | '+', '.join(out)); 
    m=np.abs(a).max(1); q=np.convolve(m[::480]<1e-4,np.ones(20),'valid'); print('   silent stretches over 0.2 s at', [round(i/100,1) for i in np.flatnonzero(q==20)[::20]][:8], '| samples at full scale', int((m>.985).sum()))
