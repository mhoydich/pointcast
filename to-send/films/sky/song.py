"""the first two lines of the old song (traditional, 1700s), on a celesta: one note to a greeting. python3 sky/song.py"""
import numpy as np, subprocess, wave, sys
sys.path.insert(0,'/home/claude/work/films/sky'); from sky import *
R=48000; n=int(TOTAL*R)+R//2; L=np.zeros(n); Rr=np.zeros(n); rng=np.random.default_rng(7); f=lambda m:440*2**((m-69)/12)
def add(t,s,pan=0.0,g=1.0):
    i=int(t*R); e=min(n,i+len(s)); s=s[:e-i]*g; L[i:e]+=s*np.cos((pan+1)*np.pi/4)*1.2; Rr[i:e]+=s*np.sin((pan+1)*np.pi/4)*1.2
def bell(m,d=2.2,v=1.0): # celesta: a struck bar over a wooden box
    t=np.arange(int(d*R))/R; h=f(m); s=np.sin(2*np.pi*h*t)*np.exp(-t*2.3)+.42*np.sin(2*np.pi*h*2.003*t)*np.exp(-t*3.6)+.16*np.sin(2*np.pi*h*4.01*t+.3)*np.exp(-t*7.5)+.05*np.sin(2*np.pi*h*6.9*t)*np.exp(-t*22)
    a=np.minimum(1,t/.0022); k=rng.standard_normal(len(t))*np.exp(-t*420)*.05; o=s*a+k; o[-900:]*=np.linspace(1,0,900); return o*v
def felt(m,d=2.6,v=1.0): # a quiet piano with the felt down
    t=np.arange(int(d*R))/R; h=f(m); s=sum(np.sin(2*np.pi*h*k*t*(1+.00025*k*k)+k)*np.exp(-t*(1.15+.55*k))*a for k,a in ((1,1),(2,.34),(3,.13),(4,.05)))
    o=s*np.minimum(1,t/.008); o[-1800:]*=np.linspace(1,0,1800); return o*v
def chalk(d,v=1.0): # one word going onto the board: a few short strokes
    m=int(d*R); x=rng.standard_normal(m+400); X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/R); X*=np.exp(-((np.log2(np.maximum(q,1)/3100))/.85)**2); x=np.fft.irfft(X,len(x))[:m]; x/=np.abs(x).max()+1e-9
    e=np.zeros(m); p=0
    while p<m-1500:
        w=int(rng.uniform(.045,.1)*R); w=min(w,m-p); e[p:p+w]=np.maximum(e[p:p+w],np.sin(np.linspace(0,np.pi,w))**.8*rng.uniform(.45,1)); p+=w+int(rng.uniform(.004,.03)*R)
    return x*e*v
P={p[0]:p for p in T}
for i,(t,m) in enumerate(zip(ON,L1)):
    pan=(T[i][4]-540)/900 if i<13 else 0; add(t,bell(m+12,2.4),pan*.7,.30); add(t,bell(m,2.6),pan*.4,.15)
    if i<13: add(t-.06,chalk(.5 if len(T[i][1])<16 else .62),pan,.055)
for i,(t,m) in enumerate(zip(ON2,L2)):
    pan=(T[i][4]-540)/900 if i<13 else 0; add(t,bell(m+12,2.8 if i<13 else 4),pan*.7,.33); add(t,bell(m,3),pan*.4,.17)
    if i<13: add(t+.03,bell(m+24,1.4),pan*.8,.05)
C={'F':(41,48,57,60),'C7':(36,46,52,55),'F7':(41,51,57,60),'Bb':(34,50,53,58),'Dm':(38,50,53,57),'C':(36,48,52,58)}
b0=T0+Q # the first strong beat
def ch(beat,name,g=1): 
    t=b0+beat*Q; r,*u=C[name]; add(t,felt(r,3.2),0,.17*g)
    for k,x in enumerate(u): add(t+Q*(1+.0*k),felt(x,1.9),(-.35,0,.35)[k],.052*g); add(t+Q*3,felt(x,1.7),(-.35,0,.35)[k],.040*g) if name not in('Dm','C') else None
for beat,name in ((0,'F'),(4,'C7'),(8,'F7'),(12,'Bb'),(16,'F'),(20,'C7')): ch(beat,name)
ch(24,'Dm',.9); ch(26,'C',.9); t=b0+28*Q; add(t,felt(41,4),0,.2); add(t,felt(53,4),-.2,.08); add(t+.07,felt(57,4),.1,.07); add(t+.14,felt(60,4),.3,.07); add(t+.21,felt(65,4),-.1,.06)
for k,m in enumerate((77,81,84,89,93,96,101)): add(ON2[13]+.32+.115*k,bell(m,2.0),(-.6+.2*k),.085*(1-.07*k)) # the stars, last of all
S0=np.stack([L,Rr]); ir=rng.standard_normal((2,int(1.7*R)))*np.exp(-np.arange(int(1.7*R))/R*3.6); ir[:,:int(.012*R)]=0; N=1<<int(np.ceil(np.log2(n+ir.shape[1])))
wet=np.fft.irfft(np.fft.rfft(S0,N)*np.fft.rfft(ir,N),N)[:,:n]; wet*=np.sqrt((S0**2).mean()/((wet**2).mean()+1e-12)); mix=S0+wet*.30
o=subprocess.run(['ffmpeg','-v','error','-i','/home/claude/work/films/src/happy-new-year.mp4','-f','f32le','-ac','2','-ar',str(R),'-'],capture_output=True).stdout; o=np.frombuffer(o,np.float32).reshape(-1,2).T.astype(float)
a=int(4.55*R); w=int(.55*R); head=o[:,:a].copy(); head[:,-w:]*=np.cos(np.linspace(0,np.pi/2,w))**2; peak=np.abs(mix).max(); mix*=.455/peak; mix[:,:a]+=head*1.0
end=int(TOTAL*R); mix=mix[:,:end]; k=int(.5*R); mix[:,-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2
mix=np.tanh(mix*1.05)/1.05; w_=wave.open('/home/claude/work/films/sky/song.wav','wb'); w_.setnchannels(2); w_.setsampwidth(2); w_.setframerate(R); w_.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').T.tobytes()); w_.close(); print('peak',np.abs(mix).max().round(3),'long',round(end/R,2))
