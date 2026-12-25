# The town band, 104 bpm. Eight bars, each played by the Noun who wrote it on its own instrument, then four bars all together, then one last hit. 52 beats, 30 seconds.
import numpy as np, wave
SR=48000; BPM=104; ST=60/BPM/4; BAR=16*ST; TOT=13*BAR; N=int(round(TOT*SR)); rng=np.random.default_rng(1224)
PAT=[r.split() for r in ('1000001010001001 0000100000001000 0010001000100010 0000000000001111','1010000010100010 0000100000001010 1010101010101011 0000000000001111','1010000010100010 0000100010001000 1010101010101010 0000000000100010','1000000000100000 0000100010001000 0010000000000010 0000000000001010',
 '1000001000100000 0000100000001010 0010000000000010 0000001000000010','1000000000000000 0000000010000000 0000000000000010 0000001000000010','1000000000000000 0000000010001010 0010001000100010 1000100000000101','1001001000101000 0000000010001010 1010101110101010 0000100000001111')]
when=lambda bar,s:(bar*16+s+(0.10 if s%2 else 0))*ST            # a little swing on the off steps
hits=lambda who,row:[s for s in range(16) if PAT[who][row][s]=='1']
T=lambda d:np.arange(int(d*SR))/SR
def hp(x,fc,o=2):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(1/(1+(fc/np.maximum(f,1e-6))**(2*o))**.5),len(x))
def lp(x,fc,o=2):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/fc)**(2*o))**.5,len(x))
def edge(x,a=.002,r=.01):
    x=x.copy();n=int(a*SR);m=int(r*SR);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
osc=lambda f:np.sin(2*np.pi*np.cumsum(f)/SR)
hz=lambda n:440*2**((n-69)/12)                                  # midi numbers: F2=41 F3=53 A4=69
noise=lambda d:rng.standard_normal(int(d*SR))
def kick(d=.42,lo=50,p=120,t1=.17): t=T(d);return edge(osc(lo+p*np.exp(-t/.032))*np.exp(-t/t1)+.25*hp(noise(d),2500)*np.exp(-t/.003),.0008)
def snare(d=.3): t=T(d);return edge(.62*hp(noise(d),1400)*np.exp(-t/.075)+.5*osc(185+60*np.exp(-t/.02))*np.exp(-t/.07)+.2*np.sin(2*np.pi*332*t)*np.exp(-t/.04),.0008)
def hat(d=.09,tau=.022): t=T(d);return edge(hp(noise(d),7500,3)*np.exp(-t/tau),.0006)
def tom(f,d=.42): t=T(d);return edge(osc(f*(1+.45*np.exp(-t/.035)))*np.exp(-t/.17)+.07*hp(noise(d),1200)*np.exp(-t/.02),.001)
def crash(d=2.2): t=T(d);return edge(hp(noise(d),3800,2)*(np.exp(-t/.6)*.7+.3*np.exp(-t/.05)),.001,.2)
def rhodes(n,d=.55): t=T(d);f=hz(n)*(1+.0012*np.sin(2*np.pi*5.1*t));p=2*np.pi*np.cumsum(f)/SR;return edge(lp((np.sin(p+1.1*np.exp(-t/.25)*np.sin(p))+.22*np.exp(-t/.05)*np.sin(14*p))*np.exp(-t/.42),3400),.003,.04)
def sub(n,d=.5): t=T(d);return edge(np.tanh(1.7*osc(hz(n)*(1+1.6*np.exp(-t/.014)))*np.exp(-t/.26)),.001,.05)
def clap(d=.28):
    t=T(d);e=sum(np.where(t>=k,np.exp(-(t-k)/.006),0) for k in(0,.011,.022))+.7*np.where(t>=.03,np.exp(-(t-.03)/.07),0);return edge(lp(hp(noise(d),900),5200)*e,.0006)
def zap(d=.16,a=1900,b=420): t=T(d);return edge(osc(b+(a-b)*np.exp(-t/.03))*np.exp(-t/.05),.001)
def piano(n,d=1.1,cents=0,v=1):
    t=T(d);f=hz(n)*2**(cents/1200);x=0
    for k in range(1,11):
        fk=k*f*(1+.00035*k*k)**.5
        if fk<15000: x=x+(np.sin(2*np.pi*fk*t)+.55*np.sin(2*np.pi*fk*1.0009*t))*np.exp(-t/(1.05/k**.62))/k**1.25
    return edge(v*x+.05*lp(noise(d),1800)*np.exp(-t/.012),.0015,.12)
def pluck(n,d=.34): t=T(d);f=hz(n);x=sum(np.sin(2*np.pi*k*f*t)*np.exp(-t/(.3/k**.8))/k**1.1 for k in range(1,9));return edge(np.tanh(1.2*x),.002,.05)
def brass(ns,d=.2):
    t=T(d);x=0
    for n in ns:
        for det in(-4,5):
            f=hz(n)*2**(det/1200);x=x+sum(np.sin(2*np.pi*k*f*t+k)*np.exp(-k/(1.5+7*np.exp(-t/.09)))/k**.5 for k in range(1,15))
    return edge(x*np.minimum(1,t/.014)*np.exp(-t/.16),.004,.05)
def modal(f,rs,ds,am,d): t=T(d);return edge(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/q) for r,q,a in zip(rs,ds,am)),.0008,.05)
clank=lambda n,d=.7:modal(hz(n),(1,2.76,5.4,8.93),(.34,.2,.09,.05),(1,.7,.45,.25),d)+.0
def tank(d=1.1): return modal(58,(1,1.62,2.41,3.9),(.42,.28,.16,.08),(1,.6,.4,.22),d)+.3*lp(noise(d),500)*np.exp(-T(d)/.03)
def steam(d=.34): t=T(d);return edge(hp(noise(d),2600)*np.minimum(1,t/.02)*np.exp(-t/.1),.002,.05)
def bell(n,d=1.7): return modal(hz(n),(.5,1,2.0,3.0,4.2,5.43),(1.1,1.2,.7,.5,.25,.15),(.18,1,.32,.36,.14,.12),d)
def choir(ns,d):
    t=T(d);x=0
    for n in ns:
        for s in range(3):
            f=hz(n)*2**(rng.uniform(-7,7)/1200)*(1+.0035*np.sin(2*np.pi*rng.uniform(4.7,5.6)*t+rng.uniform(0,6)));p=2*np.pi*np.cumsum(f)/SR
            for k in range(1,int(4200/hz(n))+1):
                fk=k*hz(n);a=sum(g/(1+((fk-c)/w)**2) for c,w,g in((730,120,1),(1090,150,.55),(2440,260,.22)))+.03;x=x+a/k**.55*np.sin(k*p+rng.uniform(0,6))
    return edge(x*np.minimum(1,t/.1),.01,.22)
def tuba(n,d=.27): t=T(d);f=hz(n)*(1+.02*np.exp(-t/.02));p=2*np.pi*np.cumsum(f)/SR;return edge(sum(np.sin(k*p)*np.exp(-(k-1)*(.42+.5*np.exp(-t/.02))) for k in range(1,12))*np.minimum(1,t/.018)*(.75+.25*np.exp(-t/.06)),.004,.06)
def sleigh(d=.16): t=T(d);e=sum(np.where(t>=k,np.exp(-(t-k)/.018),0) for k in(0,.028,.06));return edge(sum(np.sin(2*np.pi*f*t) for f in(4870,5630,6420,7310,8150))*.2*e+.25*hp(noise(d),6000)*e,.001)
L=np.zeros(N+SR*3);R=np.zeros(N+SR*3)
def put(x,t,g=1,pan=0):
    i=int(round(t*SR));a=(pan+1)*np.pi/4;L[i:i+len(x)]+=g*np.cos(a)*x*1.414;R[i:i+len(x)]+=g*np.sin(a)*x*1.414
PAN=[-.5,-.17,.17,.5]*2
KIT=[(kick,.62),(snare,.42),(hat,.17),(None,.4)]
def kit(bar,who,g=1):
    for r in range(4):
        for j,s in enumerate(hits(who,r)):
            t=when(bar,s);v=g*(1 if s%4==0 else .82)
            if r==0: put(kick(),t,.62*v)
            if r==1: put(snare(),t,.42*v,.06)
            if r==2: put(hat(),t,.17*v,.22)
            if r==3: put(tom([196,165,147,110][j%4]),t,.42*v,[-.35,-.1,.15,.35][j%4])
CH=[(53,57,60,64),(50,57,60,65),(46,53,58,62),(48,55,60,64)]; ROOT=[41,38,34,36]   # F, D minor, B flat, C
def voice(who,bar,ch=0,g=1,solo=True):
    p=PAN[who];c=CH[ch];k,sn,h,to=(hits(who,r) for r in range(4))
    if who==0: kit(bar,0,g)
    if who==1:                                                   # the roadie: a tape of an electric piano, in and out with the loading
        for s in k: [put(rhodes(n,.42),when(bar,s),.13*g,p) for n in c]
        for s in sn: put(clap(.12),when(bar,s),.16*g,p)
        for s in h: put(hat(.05,.012),when(bar,s),.09*g,p+.2)
        for j,s in enumerate(to): put(rhodes(c[j%4]+12,.2),when(bar,s),.16*g,p)
    if who==2:                                                   # the sound tech: check, one, two
        for s in k: put(sub(ROOT[ch]-(0 if ROOT[ch]<36 else 12) if solo else ROOT[ch]),when(bar,s),.4*g if solo else .06*g)
        for s in sn:
            for e,v in((0,1),(3,.42),(6,.2)): put(clap(),when(bar,s)+e*ST,.3*g*v,p+(-.5 if e==3 else .3 if e else 0))
        for s in h: put(hat(.06,.014),when(bar,s),.12*g,p)
        for j,s in enumerate(to): put(zap(.16,2100,[660,880][j%2]),when(bar,s),.22*g,p)
    if who==3:                                                   # the piano tuner: strikes one note, listens, strikes it again. It starts 38 cents flat and ends up right
        al=sorted([(s,0) for s in k]+[(s,1) for s in sn]+[(s,2) for s in h]+[(s,3) for s in to])
        for j,(s,r) in enumerate(al): put(piano(69+{0:-12,1:0,2:12,3:0}[r],1.0,(-38*(1-j/(len(al)-1))**1.3 if solo else 0),1),when(bar,s),.2*g,p)
    if who==4:                                                   # the record store clerk: something from the back bins
        for j,s in enumerate(k): put(pluck(ROOT[ch]+[0,7,12][j%3]+(0 if solo else 12)),when(bar,s),.34*g,p*.3)
        for s in sn: put(rhodes(c[1]+12,.16),when(bar,s),.1*g,p)
        for s in h: put(hat(.16,.05),when(bar,s),.1*g,p)
        for s in to: put(brass([c[0]+12,c[1]+12,c[2]+12]),when(bar,s),.052*g,p)
        if solo:
            d=T(BAR);cr=np.zeros(len(d));cr[rng.integers(0,len(d),70)]=rng.uniform(-1,1,70);put(hp(lp(cr,5200),900)*1.0+.006*hp(noise(BAR)[:len(d)],3000),bar*BAR,.42)
    if who==5:                                                   # the refinery operator: the tank, the steam, two pipes
        for s in k: put(tank(),when(bar,s),.42*g if solo else .09*g,p*.4)
        for s in sn: put(steam(),when(bar,s),.2*g,p)
        for s in h: put(clank(84),when(bar,s),.1*g,p+.3)
        for j,s in enumerate(to): put(clank([72,67][j%2]),when(bar,s),.17*g,p)
    if who==6:                                                   # the choir director: counts everyone in, then lets them carry it
        put(choir([c[0],c[1]+0,c[2],c[1]+12] if solo else [c[1],c[2]],BAR+.12),bar*BAR,.016*g if solo else .008*g,p*.4)
        for s in sn: put(clap(.16),when(bar,s),.16*g,p)
        for j,s in enumerate(h): put(bell([77,84,81,84][j%4]),when(bar,s),.085*g,p)
        for j,s in enumerate(to): put(bell([65,60,62,60][j%4]),when(bar,s),.12*g,p-.2)
    if who==7:                                                   # the busker: a corner and a tuba
        r=ROOT[ch]
        for j,s in enumerate(k): put(tuba([r,r+7 if r<40 else r-5,r,r+7 if r<40 else r-5,r][j%5]),when(bar,s),.24*g,p*.4)
        for s in sn: put(snare(.18),when(bar,s),.13*g,p)
        for s in h: put(sleigh(),when(bar,s),.11*g,p)
        for j,s in enumerate(to):
            if s<8 or solo or bar==11: put(tuba([r+12 if r<40 else r,36,38,40][j%4] if solo or bar==11 else r,.15),when(bar,s),.2*g,p*.4)
SC=[0,0,0,0,1,2,3,0]
for w in range(8):
    voice(w,w,SC[w],[1,1.1,.92,.66,1.05,1.25,1.3,.9][w])
    if w: kit(w,w,.5 if w not in(5,6) else .3)
for b in range(4):
    for w in range(8): voice(w,8+b,b,[.66,.44,.5,.3,.42,.6,.66,.66][w],False)
t=12*BAR
put(kick(.6,44,130,.25),t,.8);put(crash(),t,.16,.1);put(tuba(41,.9),t,.3);[put(rhodes(n,1.4),t,.12,-.2) for n in CH[0]];put(piano(69,2.2),t,.24,.5);put(tank(),t,.2,-.2);put(brass([65,69,72],.5),t,.06,-.5);put(choir([53,57,60,69],1.5),t,.014);[put(bell(n,2.2),t,.08,.17) for n in(77,84)]
put(bell(89,1.9),t+4*ST,.05,.3)                                 # one more, after everybody's stopped
n=len(L);irn=int(1.1*SR);ti=np.arange(irn)/SR;wet=[]
for x in(L,R): ir=lp(hp(rng.standard_normal(irn),250),5200)*np.exp(-ti/.24);ir[:int(.011*SR)]=0;ir/=np.sqrt((ir**2).sum());m=n+irn;wet.append(np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(ir,m),m)[:n])
L=L+.13*wet[0];R=R+.13*wet[1];X=np.stack([L,R],1)[:N];X=np.stack([hp(X[:,0],28),hp(X[:,1],28)],1);f=int(.25*SR);X[-f:]*=np.linspace(1,0,f)[:,None]**1.5
raw=X.copy();X=np.tanh(.95*X);X*=.8/np.abs(X).max()
with wave.open('band.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((X*32767).astype('<i2').tobytes())
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);B=int(BAR*SR)
print('seconds',N/SR,'raw peak %.2f'%np.abs(raw).max());print('loudness by bar',[float(round(db(X[i*B:(i+1)*B]),1)) for i in range(13)])
