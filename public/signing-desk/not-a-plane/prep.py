# everything the painter needs to know: the skyline, the town's lights, the spotter, the handwriting. Sheet is 4800 x 6000.
import numpy as np,math,sys,json; from PIL import Image,ImageDraw,ImageFont; import cairocffi as cairo
sys.path.insert(0,'/home/claude/busker'); import draw
Z=float(sys.argv[1]); W,H=round(4800*Z),round(6000*Z); PXD,PYD,BX,YH=130.,300.,2900.,2900.
rng=np.random.default_rng(20261223)
# ---- the skyline from Imperial Hill, from the peaks' own places and heights
def aim(lat,lon,ht):
    a,b=math.radians(33.9305),math.radians(lat); dl=math.radians(lon+118.4100); az=math.atan2(math.sin(dl)*math.cos(b),math.cos(a)*math.sin(b)-math.sin(a)*math.cos(b)*math.cos(dl)); d=math.acos(math.sin(a)*math.sin(b)+math.cos(a)*math.cos(b)*math.cos(dl))*6371
    return math.degrees(az),math.degrees(math.atan2((ht-40)/1000-d*d/14866,d))
PK=[(34.2434,-118.0975,1878),(34.2239,-118.0617,1740),(34.2128,-117.9664,1654),(34.3470,-117.8400,2514),(34.3428,-117.8053,2699),(34.3508,-117.7989,2786),(34.3586,-117.7647,2866),(34.3139,-117.6442,2941),(34.2883,-117.7131,2441),(34.2869,-117.6536,3045),(34.2891,-117.6463,3068),(34.2858,-117.6308,2911),(34.2747,-117.6092,2377),(34.2706,-117.5997,2618),(34.2622,-117.5986,2739),(34.2456,-117.5928,2530),(34.2275,-117.6243,2651),(34.2294,-117.6064,2567),(34.2228,-117.5853,2700),(34.2342,-117.5633,2640)]
A=[aim(*p) for p in PK]; az=np.linspace(60.2+(0-BX)/PXD,60.2+(4800-BX)/PXD,4800); sky=np.full(4800,.78)+.10*np.sin(az*1.7)+.06*np.sin(az*4.1+1)
for a,e in A: sky=np.maximum(sky,e-np.where(az<a,.21,.23)*np.abs(az-a)**.92*(1+.12*np.sin(az*5+a)))
def rough(n,s,seed): r=np.random.default_rng(seed); k=int(4800/s)+3; return np.interp(np.arange(4800),np.arange(k)*s,r.normal(0,1,k))*n
sky+=rough(.020,60,1)+rough(.013,24,2)+rough(.007,9,3); i=int(BX); sky[i-14:i+15]=np.maximum(sky[i-14:i+15],1.83-np.abs(np.arange(-14,15))*.0016)
near=.42+.10*np.sin(az*.9+2)+.07*np.sin(az*2.3)+.25*np.exp(-((az-66)/5)**2)+.16*np.exp(-((az-49)/4)**2)+rough(.016,50,5)+rough(.008,14,6)
sky.astype(np.float32).tofile('ridge.f32'); near.astype(np.float32).tofile('near.f32'); print('Baldy drawn at',round(float(sky[i]),2),'deg; skyline by azimuth',[(q,round(float(np.interp(q,az,sky)),2)) for q in(45,50,55,57,58,60.2,62,65,70)])
x=np.arange(4800); hill=(3560+.075*(x-280)+34*np.sin(x/520.)+14*np.sin(x/170.+1)+rough(5,40,8)).astype(np.float32); hill.tofile('hill.f32')
# ---- lights: runway edges run to one far point, 83 degrees true, like the real ones
V=(BX+(83-60.2)*PXD,YH); L=[]
for k,c in((.0215,0),(.0325,0),(.0520,0),(.0690,0),(.0905,1),(.1075,1)):
    D=1390.*rng.uniform(1,1.05)
    while D<5650:
        X=V[0]-D; Y=V[1]+k*D
        if 290<X<4510 and Y<hill[int(X)]-16: L.append((X,Y,2.6+8.0*(D/5600)*(1.0 if c==0 else .82),c))
        D*=1.052 if c==0 else 1.085
for k,c,st in((.1215,5,1.022),(.1300,4,1.026)):   # Imperial Highway, at the foot of the hill: headlights one way, tail lights the other
    D=1400.
    while D<5650:
        D*=1+rng.uniform(.006,.075)
        for q in(0,.0042):
            X=V[0]-D*(1+q); Y=V[1]+k*D
            if 290<X<4510 and Y<hill[int(X)]-10: L.append((X,Y,2.2+5.2*(D/5600),2 if c==5 else 3))
for _ in range(420):   # the city, end to end
    X=rng.uniform(300,4500); Y=YH-14+abs(rng.normal(0,26))+rng.uniform(-6,10); L.append((X,Y,rng.uniform(1.6,4.6),2 if rng.random()<.86 else 3))
for X,Y in((3862,2968),(3905,2965),(3948,2963),(3990,2960)): L.append((X,Y,6.5,4))
np.array(L,np.float32).tofile('lights.f32')
B=[]                   # low buildings, and downtown where downtown is
for _ in range(210): w=rng.uniform(14,60); B.append((rng.uniform(290,4500),YH+18,w,rng.uniform(16,46)))
np.array(B,np.float32).tofile('blocks.f32')
# ---- the spotter
im=draw.noun('body-teal-light','accessory-scarf-clown','head-plane','glasses-square-watermelon'); a=np.array(im).astype(np.int32); bg=np.array([0xe1,0xd7,0xd5]); m=(a!=bg).any(-1); cols=sorted({tuple(map(int,q)) for q in a[m]}); ix=np.zeros((32,32),np.uint8)
for n,c in enumerate(cols): ix[(a==c).all(-1)&m]=n+1
ix.tofile('noun.u8'); np.array(cols,np.float32).tofile('cols.f32'); print(len(cols),'colours',cols)
# ---- silhouettes: one plane, two palms
def surf(): s=cairo.ImageSurface(cairo.FORMAT_A8,W,H); c=cairo.Context(s); c.scale(Z,Z); return s,c
def save(s,p): s.flush(); np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W].tofile(p)
def plane(c,shade):
    c.translate(3450,2628); c.scale(1.5,1.5); c.rotate(math.radians(3.2))
    if shade: c.rectangle(-200,-1,420,90); c.clip()
    c.move_to(-150,4); c.curve_to(-140,-14,-112,-20,-84,-21); c.line_to(118,-19); c.curve_to(140,-17,152,-12,160,-8); c.line_to(118,8); c.curve_to(60,17,-60,18,-118,15); c.curve_to(-138,13,-150,9,-150,4); c.fill()
    c.move_to(96,-18); c.line_to(140,-74); c.line_to(166,-74); c.line_to(150,-12); c.close_path(); c.fill(); c.move_to(112,-8); c.line_to(176,-22); c.line_to(186,-20); c.line_to(146,-2); c.close_path(); c.fill()
    c.move_to(-34,8); c.line_to(48,56); c.line_to(76,58); c.line_to(40,8); c.close_path(); c.fill()
    c.save(); c.translate(-8,30); c.scale(27,10.5); c.arc(0,0,1,0,7); c.restore(); c.fill()
    for X in(-100,16,34): c.rectangle(X,14,4.5,20); c.fill(); c.arc(X+2,36,6.4,0,7); c.fill()
s,c=surf(); plane(c,0); save(s,'plane.u8'); s,c=surf(); plane(c,1); save(s,'planeshade.u8')
s,c=surf(); c.set_line_cap(cairo.LINE_CAP_ROUND)
for bx,by,tx,ty,r,sd in((4262,3985,4318,2210,164,1),(4118,3965,4092,2720,130,2)):
    pts=[]; 
    for k in range(41): t=k/40; X=bx+(tx-bx)*t+26*math.sin(t*3.1)*(1 if sd==1 else -.7); Y=by+(ty-by)*t; pts.append((X,Y))
    for k in range(40): c.set_line_width((23 if sd==1 else 19)*(1-.52*k/40)); c.move_to(*pts[k]); c.line_to(*pts[k+1]); c.stroke()
    q=np.random.default_rng(sd)
    for n in range(26):
        an=(-3.62+4.1*(n+q.uniform(-.3,.3))/20) if n<21 else q.uniform(.5,2.6); l=r*q.uniform(.72,1.08)*(1 if n<21 else .55); X,Y=pts[-1]; ex,ey=X+math.cos(an)*l,Y+math.sin(an)*l*.92+l*.20; mx_,my=X+math.cos(an)*l*.55,Y+math.sin(an)*l*.62-l*.10; nx,ny=-(ey-Y)/l,(ex-X)/l
        for u in np.linspace(.22,1,17): px=(1-u)**2*X+2*u*(1-u)*mx_+u*u*ex; py=(1-u)**2*Y+2*u*(1-u)*my+u*u*ey; g=r*.20*math.sin(u*2.9)*q.uniform(.55,1.1); c.set_line_width(2.6 if sd==1 else 2.3); c.move_to(px-nx*g,py-ny*g+g*.35); c.line_to(px,py); c.line_to(px+nx*g,py+ny*g+g*.35); c.stroke()
        c.set_line_width(3.6); c.move_to(X,Y); c.curve_to(X+(mx_-X)*.7,Y+(my-Y)*.7,mx_,my,ex,ey); c.stroke()
save(s,'palms.u8')
# ---- the log
I=Image.new('L',(W,H),0); d=ImageDraw.Draw(I); FN='/home/claude/moon/fonts/nothing-you-could-do.ttf'
def T(x,y,t,sz,track=0,sw=2.2,anchor='ls'): d.text((x*Z,y*Z),t,font=ImageFont.truetype(FN,max(4,round(sz*Z))),fill=255,anchor=anchor,stroke_width=max(0,round(sw*Z)))
R=json.load(open('log.json')); T(300,4440,R['where'],104); T(4500,4440,R['when'],104,anchor='rs')
y=4672; rows=[]
for tm,tx in R['rows']: T(300,y,tm,121,sw=4); T(740,y,tx,121,sw=4); rows.append(y); y+=208
T(740,y+16,R['last'],150,sw=5); rows.append(y+16); np.array(I).tofile('ink.u8'); np.array(rows,np.float32).tofile('rows.f32')
f=ImageFont.truetype(FN,121); print('longest line ends at',max(740+f.getlength(t) for _,t in R['rows']),'of 4500; last baseline',rows[-1]); open('seal.u8','wb').close(); open('gou.u8','wb').close()
