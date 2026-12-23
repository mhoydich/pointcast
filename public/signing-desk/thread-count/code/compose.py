import json,math,subprocess,sys,datetime
import numpy as np,cv2,cairocffi as cairo
sys.path.insert(0,'/home/claude/seasons')
import glyph
R=np.random.default_rng(1112);W,H=4800,6000;K=1.6
sheet=cv2.imread('/home/claude/loomcloth/sheet.png');sh,sw=sheet.shape[:2];J=json.load(open('/home/claude/loomcloth/sheet.json'))
pad=44*K;X0,Y0=round(470-pad),round(690-pad);CL,CT=X0+pad,Y0+pad;CR,CB=CL+J['W']*K,CT+J['H']*K
# cloth isn't a grid: let it lean and ripple a little
def field(cells,amp):
    n=R.standard_normal((cells[1]+3,cells[0]+3)).astype(np.float32);f=cv2.resize(n,(sw,sh),interpolation=cv2.INTER_CUBIC);return f*amp/ max(1e-6,float(f.std()))
yy,xx=np.mgrid[0:sh,0:sw].astype(np.float32)
dx=field((3,4),9)+field((9,11),3.2);dy=field((3,4),9)+field((9,11),3.0)+14*np.sin(np.pi*xx/sw)*(-(yy/sh)**2)
out=cv2.remap(sheet,xx+dx,yy+dy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=(255,255,255))
out[:,:,::-1].tofile('sheet.rgb')
def at(x,y): # where a point of the flat sheet ends up on the paper
    i,j=int(np.clip(y-Y0,0,sh-1)),int(np.clip(x-X0,0,sw-1));return x-float(dx[i,j]),y-float(dy[i,j])
def tone(x,y,r=34):
    a=out[max(0,int(y-Y0)-r):int(y-Y0)+r,max(0,int(x-X0)-r):int(x-X0)+r].reshape(-1,3);a=a[a.sum(1)<690] if len(a) else a
    return tuple(np.median(a,0)[::-1]) if len(a)>30 else None
O=[]
def ink(a,b=None): b=b or a;O.append('ink '+' '.join(f'{v:.0f}' for v in (*a,*b)))
def strand(p,lf=.9,rho=1.0): O.append(f'strand {lf} {rho} {R.integers(1,99999)} {len(p)} '+' '.join(f'{x:.1f} {y:.1f} {w:.2f}' for x,y,w in p))
def halo(a,b,w,s): O.append(f'halo {a[0]:.1f} {a[1]:.1f} {b[0]:.1f} {b[1]:.1f} {w} {w} {s}')
def blot(x,y,r,wob,base,edge,we=4,gran=.25): O.append(f'blot {x:.1f} {y:.1f} {r:.1f} {wob} {base:.2f} {edge} {we} {gran} {R.integers(1,99999)}')
def dab(x,y,a,b,an,tap,base,soft=0): O.append(f'dab {x:.1f} {y:.1f} {a:.1f} {b:.1f} {an:.2f} {tap} {base} {soft} {R.integers(1,99999)}')
def curve(P,n=22,w0=5,w1=5):
    P=np.array(P,float);t=np.linspace(0,1,len(P));u=np.linspace(0,1,n)
    from scipy.interpolate import CubicSpline
    c=CubicSpline(t,P)(u);return [(x,y,w0+(w1-w0)*k) for (x,y),k in zip(c,u)]
LIN,LIN2=(206,184,142),(170,142,100)
# where wet paint ran past the edge
for _ in range(34):
    side=R.integers(0,3);y=R.uniform(CT+60,CB-60);x=CL if side==0 else CR
    if side==2: x,y=R.uniform(CL+80,CR-80),CB
    px,py=at(x,y);c=tone(px+(30 if side==0 else -30 if side==1 else 0),py-(30 if side==2 else 0))
    if c is None: continue
    ink(c);blot(px+R.uniform(-6,10)*(1 if side else -1),py+R.uniform(-4,8),R.uniform(16,46),.5,R.uniform(.12,.28),.9,3.2)
# drops
for _ in range(38):
    x,y=(R.uniform(60,CL-60),R.uniform(900,5800)) if R.random()<.35 else (R.uniform(CR+70,4720),R.uniform(2300,5850)) if R.random()<.7 else (R.uniform(300,4500),R.uniform(5720,5940));c=tone(R.uniform(CL+90,CR-90),R.uniform(CT+90,CB-90))
    if c: ink(c);blot(x,y,float(np.clip(R.lognormal(1.5,.65),2.2,20)),.28,R.uniform(.35,.75),.8,2.4)
# hung from a nail
DY,DR=588,43;ink((150,118,78),(110,82,56))
nail=(2236,168)
for off in (-4,4): strand(curve([(402,DY-20),(1290,nail[1]+216+off),(nail[0]-14,nail[1]+off)],30,6,5),.9,1.0);strand(curve([(nail[0]+14,nail[1]+off),(3190,nail[1]+212+off),(4076,DY-20)],30,5,6),.9,1.0)
O.append(f'rod 318 4166 {DY} {DR}')
ink((92,88,100),(60,56,70));dab(nail[0],nail[1]-6,17,15,.3,0,1.25);halo((nail[0]-5,nail[1]-11),(nail[0]-3,nail[1]-10),3.4,.8)
for x in (398,4080): # the cord goes round the ends
    for k in (-9,0,9): halo((x+k,DY-DR+3),(x+k-2,DY+DR-6),4.6,.85);ink((150,118,78),(110,82,56));strand(curve([(x+k,DY-DR-3),(x+k+3,DY),(x+k-1,DY+DR-2)],8,4.4,4.4),.9,1.05)
# warp over the dowel, and the ends tied off below
N=78;step=(CR-CL)/N
for i in range(N):
    x=CL+step*(i+.5)+R.uniform(-4,4);px,py=at(x,CT+4);q=R.uniform(-3,3)
    for k in (-6.5,6.5):
        halo((x+k*.8+q,DY-DR+1),(x+k,DY+DR),5.6,.92)
        ink(LIN,LIN2);strand(curve([(x+k*.75+q,DY-DR-2),(x+k+1,DY+4),(px+k*1.5,py+10)],9,4.6,4.0),.92,.86)
    ink((120,92,70));strand([(x+13+q,DY-DR+8,2.2),(x+13,DY+DR-8,2.4)],.0,.5)
for i in range(N):
    x=CL+step*(i+.5);px,py=at(x,CB-4);kx,ky=px+R.uniform(-4,4),py+58+R.uniform(-7,7);L=R.uniform(168,232);sway=R.uniform(-13,13)
    for k in range(6):
        u=(k-2.5)/2.5;a,b=((206,184,142),(166,138,98)) if R.random()<.7 else ((226,208,172),(186,160,120));ink(a,b)
        strand(curve([(px+u*step*.44,py-9),(kx+u*9,ky-15),(kx+u*6,ky)],8,2.9,3.4),.55,.95)
        strand(curve([(kx+u*6,ky+6),(kx+u*13+sway*.3,ky+L*.4),(kx+u*17+sway+R.uniform(-5,5),ky+L+R.uniform(-20,20))],12,3.3,1.5),.5,1.0)
    ink((190,162,116),(140,110,74));dab(kx,ky,14,11,R.uniform(-.3,.3),0,.95);ink((120,90,60));strand([(kx-9,ky+4,1.8),(kx+8,ky+7,1.8)],.0,.6)
# questions nobody answered
for k,(x,y,c,t) in enumerate(sorted(J['loose'],key=lambda z:z[3])):
    px,py=at(CL+min(max(x,14),J['W']-14)*K,CT+y*K);L=R.uniform(96,176);A=R.uniform(9,17)*R.choice([-1,1]);ph=R.uniform(-.4,.4)
    P=[(px+A*math.sin(ph+u*R.uniform(5.2,6.4))*(.35+u)-A*math.sin(ph)*.35,py+L*u) for u in np.linspace(0,1,7)];C=curve(P,26,4.7,3.1)
    ink((70,72,96));strand([(px+4,py+3,2)]+[(x+9+3*i/26,y+9+4*i/26,5.4) for i,(x,y,w) in enumerate(C)][2:],.0,.42) # its shadow on the cloth
    for a,b in zip(C,C[1:]): halo(a,b,6.4,.9)
    ink(tuple(min(255,v*1.12+14) for v in c),tuple(v*.86 for v in c));strand([(x,y,w+.9) for x,y,w in C],.95,1.2)
# the tag
TX,TY,TW,TH,AN=4408,1500,612,980,.058
O.append(f'tag {TX} {TY} {TW} {TH} {AN}')
hx,hy=TX+(TH/2-86)*math.sin(AN),TY-(TH/2-86)*math.cos(AN);ink((214,52,40),(160,26,30))
for q in (-1,1): strand(curve([(4122+q*5,DY+DR-14),(4128+q*16,DY+190),(hx-60+q*20,hy-150),(hx+q*7,hy-3)],26,5.6,5.6),.94,1.15)
dab(4123,DY+DR+16,15,12,.4,0,1.1);strand(curve([(4119,DY+DR+22),(4098,DY+DR+84),(4108,DY+DR+128)],10,5,3),.94,1.15);strand(curve([(4127,DY+DR+22),(4146,DY+DR+70),(4139,DY+DR+110)],10,5,3),.94,1.15)
def tg(u,v): return TX+u*math.cos(AN)-v*math.sin(AN),TY+u*math.sin(AN)+v*math.cos(AN)
for v,(a,b) in ((86,((88,150,176),(58,120,140))),(184,((206,190,156),(178,156,118))),(282,((230,64,40),(204,40,32)))):
    x,y=tg(-232,v-30);ink(a,b);dab(x,y,44,21,AN-.05,.12,.95)
open('strokes.txt','w').write('\n'.join(O)+'\n')
# lettering
S=cairo.ImageSurface(cairo.FORMAT_A8,W,H);c=cairo.Context(S);c.set_source_rgba(0,0,0,1)
def run(fam,t,x,y,size,anchor='l',track=0):
    w=0
    for ch in t: f,gs,cm,u=glyph.font(glyph.index(fam)[ord(ch)]);w+=gs[cm[ord(ch)]].width*size/u+track
    X=x-(w/2 if anchor=='c' else w if anchor=='r' else 0)
    for ch in t:
        f,gs,cm,u=glyph.font(glyph.index(fam)[ord(ch)]);g=gs[cm[ord(ch)]];k=size/u;c.save();c.translate(X,y);c.scale(k,-k);c.new_path();g.draw(glyph.Pen(gs,c));c.restore();c.fill();X+=g.width*k+track
    return w
c.save();c.translate(TX,TY);c.rotate(AN)
run('caveat-brush','Thread Count',0,-206,100,'c');run('caveat-brush','9,339',0,-18,226,'c')
for v,t in ((86,'63% agents'),(184,'34% machines'),(282,'3% people')): run('caveat-brush',t,-168,v,86)
c.set_line_width(5.6);c.set_line_cap(1);c.set_line_join(1)
def sym(k,x,y,s):
    if k=='tub':
        c.move_to(x-s,y-s*.62);c.line_to(x-s*.78,y+s*.7);c.line_to(x+s*.78,y+s*.7);c.line_to(x+s,y-s*.62);c.stroke();c.move_to(x-s*.93,y-s*.26)
        for j in range(4): a=x-s*.93+j*s*.465;c.curve_to(a+s*.12,y-s*.5,a+s*.34,y-s*.02,a+s*.465,y-s*.26)
        c.stroke()
    if k=='tri': c.move_to(x,y-s*.78);c.line_to(x+s*.92,y+s*.72);c.line_to(x-s*.92,y+s*.72);c.close_path();c.stroke();c.move_to(x-s*.95,y-s*.5);c.line_to(x+s*.95,y+s*.62);c.stroke();c.move_to(x+s*.95,y-s*.5);c.line_to(x-s*.95,y+s*.62);c.stroke()
    if k=='iron': c.move_to(x-s*.98,y+s*.62);c.curve_to(x-s*.9,y-s*.02,x-s*.4,y-s*.12,x+s*.62,y-s*.12);c.line_to(x+s*.9,y+s*.62);c.close_path();c.stroke();c.move_to(x+s*.62,y-s*.12);c.line_to(x+s*.5,y-s*.56);c.line_to(x-s*.32,y-s*.56);c.stroke();c.arc(x+s*.1,y+s*.27,5.4,0,7);c.fill()
    if k=='dry': c.rectangle(x-s*.8,y-s*.8,s*1.6,s*1.6);c.stroke();c.arc(x,y,s*.6,0,7);c.stroke();c.move_to(x-s,y-s);c.line_to(x+s,y+s);c.stroke();c.move_to(x+s,y-s);c.line_to(x-s,y+s);c.stroke()
for j,k in enumerate(('tub','tri','iron','dry')): sym(k,-198+j*132,362,38)
run('caveat-brush','Nov 12 to Dec 22, 2026',0,452,52,'c')
c.restore()
c.set_source_rgba(0,0,0,.52);day=lambda s:(datetime.date.fromisoformat(s)-datetime.date(1970,1,1)).days;D=dict(map(tuple,J['days']))
for s,t in (('2026-12-22','Dec 22'),('2026-12-20','Dec 20'),('2026-12-13','Dec 13'),('2026-12-06','Dec 6'),('2026-11-29','Nov 29'),('2026-11-22','Nov 22'),('2026-11-15','Nov 15'),('2026-11-12','Nov 12')):
    x,y=at(CL,CT+D[day(s)]*K);run('covered-by-your-grace',t,x-58,y+34,70,'r');c.set_line_width(3.4);c.move_to(x-46,y+7);c.line_to(x-20,y+4);c.stroke()
S.flush();np.frombuffer(S.get_data(),np.uint8).reshape(H,S.get_stride())[:,:W].tofile('ink.u8')
for f in ('gou.u8','seal.u8'): open(f,'wb').close()
subprocess.run(['./thread',str(sw),str(sh),str(X0),str(Y0)],check=True)
a=np.fromfile('out.rgb',np.uint8).reshape(H,W,3)[:,:,::-1];cv2.imwrite('thread-count.png',a,[cv2.IMWRITE_PNG_COMPRESSION,4]);cv2.imwrite('p.jpg',cv2.resize(a,(1200,1500),interpolation=cv2.INTER_AREA),[1,90])
cv2.imwrite('z1.jpg',a[400:1900,3500:4800],[1,90]);cv2.imwrite('z2.jpg',a[4700:5900,300:1700],[1,90]);cv2.imwrite('z3.jpg',a[2700:4000,300:1800],[1,90])
