import sys,subprocess; sys.path.insert(0,'/home/claude/busker')
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from draw import part,paint
from band import S,F as LET
FPS=60; ST=60/104/4; BAR=16*ST; NF=1800
P=10;Z=1600;M=100;CW,CH=20,30;IN=2;COL=320;GAP=40;U=357;UH=532;VG=79
BG=np.array([0xe1,0xd7,0xd5]);INK=np.array([31,29,41]);OFF=np.array([210,199,197]);BEAT=np.array([199,187,185]);W=np.array([255,255,255])
mix=lambda a,b,k:tuple(int(round(x)) for x in(a+(b-a)*k))
def layer(items):                                                # one or more Noun parts on a clear ground, 10 px to the pixel
    im=Image.new('RGB',(32,32),(1,2,3))
    for kind,n in items: paint(im,part(kind,n))
    a=np.array(im);m=~(a==(1,2,3)).all(2);return a.repeat(P,0).repeat(P,1),m.repeat(P,0).repeat(P,1)
def box(a,m,extra=0):
    if extra: a=np.concatenate([a,a[-1:].repeat(extra,0)]);m=np.concatenate([m,m[-1:].repeat(extra,0)])
    ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];y0,y1,x0,x1=ys[0],ys[-1]+1,xs[0],xs[-1]+1;return a[y0:y1,x0:x1],m[y0:y1,x0:x1],y0,x0
N=[]
for i,(num,a,b,bo,ac,he,gl,col,bars) in enumerate(S):
    N.append(dict(body=box(*layer([('bodies','body-'+bo),('accessories','accessory-'+ac)]),40),head=box(*layer([('heads','head-'+he)])),gl=box(*layer([('glasses','glasses-'+gl)])),
      col=np.array([int(col[k:k+2],16) for k in(0,2,4)]),bars=bars.split(),x=M+(i%4)*(COL+GAP),y=U+(i//4)*(UH+VG),name=(a,b),bar=23+i))
base=Image.new('RGB',(Z,Z),tuple(BG));d=ImageDraw.Draw(base);f=ImageFont.truetype('/home/claude/fonts/jost-600.ttf',36);fs=ImageFont.truetype('/home/claude/fonts/jost-500.ttf',20)
cols=[]
for w,word in enumerate('THE TOWN BAND'.split()):
    if w: cols+=['0'*7]*3
    for i,ch in enumerate(word):
        if i: cols+=['0'*7]
        cols+=[''.join(LET[ch][r][c] for r in range(7)) for c in range(5)]
cols+=['0'*7]*(70-len(cols))
pad=lambda x,y,c:d.rectangle([x+IN,y+IN,x+CW-IN-1,y+CH-IN-1],fill=tuple(int(v) for v in c))
for x in range(70):
    for r in range(7): pad(M+x*CW,M+r*CH,OFF)
for i,n in enumerate(N):
    g=n['y']+320
    for r in range(4):
        for s in range(16): pad(n['x']+s*CW,g+r*CH,BEAT if s%4==0 else OFF)
        if i%4==0: d.text((n['x']-10,g+r*CH+CH//2),('kick','snare','hat','tom')[r],font=fs,fill=(120,108,108),anchor='rm')
    for k in(0,1):
        d.text((n['x']+IN,g+120+14+k*39+19),n['name'][k],font=f,fill=tuple(INK),anchor='lm');d.text((n['x']+COL-IN,g+120+14+k*39+19),('bar',str(n['bar']))[k],font=f,fill=tuple(INK),anchor='rm')
base=np.array(base)
when=lambda bar,s:(bar*16+s+(0.10 if s%2 else 0))*ST
for i,n in enumerate(N):                                         # every hit this Noun plays, by row
    n['h']=[sorted(when(b,s) for b in [i]+list(range(8,12)) for s in range(16) if n['bars'][r][s]=='1') for r in range(4)]
last=lambda h,t:max([x for x in h if x<=t],default=-9)
even=lambda v:int(round(v/2))*2
hop=lambda dt,T,H:-H*4*(dt/T)*(1-dt/T) if 0<=dt<T else 0
def put(fr,spr,dx,dy,n,floor):
    a,m,y0,x0=spr;y=n['y']+y0+dy;x=n['x']+x0+dx;h=min(len(a),floor-y);v=fr[y:y+h,x:x+a.shape[1]];mm=m[:h];v[mm]=a[:h][mm]
def cell(fr,x,y,c,g=0): fr[y+IN-g:y+CH-IN+g,x+IN-g:x+CW-IN+g]=c
def frame(k):
    t=k/FPS+1e-6;b=int(t/BAR);p=(t-b*BAR)/BAR;fr=base.copy();end=t-12*BAR
    stp=int((t%BAR)/ST);bt=int(t/(4*ST));dB=t-bt*4*ST
    for r in range(7):                                           # the sign
        pass
    fl=np.exp(-end/.22) if end>=0 else 0
    for x in range(70):
        lead=0
        if b<8:
            q=(b+p)*70/8-x;c=N[int(x/8.75)]['col'] if q>0 else INK
            if 0<q<3: lead=.75*(1-q/3)
        elif b<12: c=N[int(x/8.75-(bt-32))%8]['col'];lead=.35*np.exp(-dB/.09)
        else: c=N[int(x/8.75)]['col'];lead=.9*fl
        cc=mix(c,W,lead)
        for r in range(7):
            if cols[x][r]=='1': cell(fr,M+x*CW,M+r*CH,cc)
            elif b<8 and lead: cell(fr,M+x*CW,M+r*CH,mix(OFF,W,lead*.8))
    for i,n in enumerate(N):
        play=(b==i) or 8<=b<12;g=n['y']+320;hx=dyb=dyh=dyg=0
        if play or (b<12 and t-last(n['h'][0]+n['h'][1]+n['h'][2]+n['h'][3],t)<.4):
            dk,ds,dh,dt=(t-last(n['h'][r],t) for r in range(4))
            dyb=11*np.exp(-dk/.085);dyh=hop(ds,.21,22);dyg=hop(dh,.115,8)
            if dt<.4: hx=11*np.exp(-dt/.1)*(1 if sum(x<=t for x in n['h'][3])%2 else -1)
        elif b<12: dyh=6*np.exp(-dB/.1)*(1 if bt%2==0 else .6)
        if end>=0:
            j=hop(end,.36,34);dyb=j;dyh=hop(end-.03,.36,12)
            if end>.36: dyb=9*np.exp(-(end-.36)/.07)
            if i==6: dyh+=hop(end-4*ST,.22,22)
        dyb,dyh,dyg,hx=map(even,(dyb,dyh,dyg,hx))
        put(fr,n['body'],0,dyb,n,g);put(fr,n['head'],hx,dyb+dyh,n,g);put(fr,n['gl'],hx,dyb+dyh+dyg,n,g)
        for r in range(4):
            for s in range(16):
                on=n['bars'][r][s]=='1'
                if on:
                    lit=[when(q,s) for q in([i]+list(range(8,12)))];z=last(lit,t);e=np.exp(-(t-z)/.11) if z>=0 else 0
                    if end>=0: e=max(0 if end>=0 and z<12*BAR-.2 else e,fl)
                    c=mix(mix_np(OFF,n['col'],.3),W,0) if z<0 else mix(n['col'],W,.72*e)
                    cell(fr,n['x']+s*CW,g+r*CH,c,2 if e>.45 else 0)
                elif play and s==stp: cell(fr,n['x']+s*CW,g+r*CH,mix(BEAT if s%4==0 else OFF,W,.62))
    return fr
mix_np=lambda a,b,k:a+(b-a)*k
if __name__=='__main__':
    if sys.argv[1]=='sheet':
        T=[float(x) for x in sys.argv[2].split(',')];im=[Image.fromarray(frame(int(round(t*60)))).resize((640,640),Image.LANCZOS) for t in T];c=Image.new('RGB',(640*3+20,650*((len(im)+2)//3)),(255,255,255))
        for j,x in enumerate(im): c.paste(x,((j%3)*650,(j//3)*650))
        c.save('contact.png')
    else:
        a,z=int(sys.argv[1]),int(sys.argv[2]);o=sys.argv[3]
        p=subprocess.Popen(['ffmpeg','-y','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{Z}x{Z}','-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','15','-tune','animation','-g','120','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv',o],stdin=subprocess.PIPE)
        for k in range(a,z): p.stdin.write(frame(k).tobytes())
        p.stdin.close();sys.exit(p.wait())
