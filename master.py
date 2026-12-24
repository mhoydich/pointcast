import numpy as np,wave,json,subprocess,re
F=json.load(open('film.json')); w=wave.open('raw.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768; sr=48000; t=np.arange(len(x))/sr
G=dict(zip([a[0] for a in F['ACTS']],[1.5,4.5,-1.5,3.5,.6,.6])); pts=[(0,1.5)]
for i,(a,f,e) in enumerate(F['ACTS']): pts+=[(f+.8,G[a]),(e-.8,G[a])]
pts+=[(F['MUSIC_END']+1.2,-3.5),(F['END'],-1)]; g=np.interp(t,[p[0] for p in pts],[p[1] for p in pts]); x=x*(10**(g/20))[:,None]
fade=np.minimum(1,t/.25)*np.clip((F['END']-.15-t)/2.6,0,1)**1.3; x*=fade[:,None]; x/=max(1,np.abs(x).max()/.98)
o=wave.open('bal.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
eq='highshelf=f=4200:g=3.5,lowcut=f=28' if False else 'highpass=f=28,highshelf=f=4200:g=3.5'
m=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','bal.wav','-af',eq+',loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(m[m.rindex('{'):m.rindex('}')+1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','bal.wav','-af',eq+f",loudnorm=I=-16:TP=-1.5:LRA=9:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','pcm_s16le','master.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','master.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; print(re.findall(r'(I:\s+\S+ LUFS|LRA:\s+\S+ LU|Peak:\s+\S+ dBFS)',r)[-3:])
