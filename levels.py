import numpy as np,wave,json
F=json.load(open('film.json')); w=wave.open('raw.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768; sr=48000; m=x.mean(1); n=F['N']; hop=sr//30
# what the light follows: the same measures Tone Bloom uses live, taken from the finished sound
e=lo=mi=hi=0; out=[]; win=np.hanning(1024)
for i in range(n):
    s=m[max(0,i*hop-512):i*hop+512]; s=np.pad(s,(0,1024-len(s))); r=min(1,np.sqrt((s**2).mean())*4.4*.62); e=e*.80+r*.20; sp=np.abs(np.fft.rfft(s*win))/256; db=np.clip((20*np.log10(sp+1e-6)+91)/70,0,1); b=lambda a,c:db[int(a*187.5/46.9):int(c*187.5/46.9)].mean()
    lo=lo*.86+b(1,6)*.14; mi=mi*.86+b(6,28)*.14; hi=hi*.86+b(28,72)*.14; out.append([round(float(min(.62,e)),4),round(float(lo),4),round(float(mi),4),round(float(hi),4)])
json.dump(out,open('levels.json','w'))
if __name__=='__main__':
    print('room            loudness  bright(>3k)  low(<200)  left-right'); 
    for a,f,t in F['ACTS']+[['tail',F['MUSIC_END'],F['END']-.2]]:
        s=x[int(f*sr):int(t*sr)]; S=np.abs(np.fft.rfft(s.mean(1)))**2; q=np.fft.rfftfreq(len(s),1/sr); T=S.sum(); print(f"{a:14s} {10*np.log10((s**2).mean()+1e-12):7.1f} dB   {100*S[q>3000].sum()/T:5.2f}%     {100*S[q<200].sum()/T:5.1f}%    {10*np.log10((s[:,0]**2).mean()/(s[:,1]**2).mean()):+.1f} dB")
    d=np.abs(np.diff(m)); print('largest sample-to-sample jump',round(float(d.max()),4),'at',round(int(d.argmax())/sr,2),'s; 99.99th pct',round(float(np.quantile(d,.9999)),4))
    a=np.array(out); print('light: average',a.mean(0).round(3),'peak',a.max(0).round(3))
