import math
m=.4536; rg=2500; rw=1025; g=9.81; GV=m/rg
def geom(sec,rate=.3e-3):
    V=rate*sec; return V, ((V+GV)*3/(4*math.pi))**(1/3)
def cap(h,R): h=max(0,min(2*R,h)); return math.pi*h*h*(3*R-h)/3
def area(h,R): h=max(0,min(2*R,h)); return math.pi*(2*R*h-h*h)
print('sec air_L diam_cm | lifts at water depth cm | push needed kgf(lb) | release from 2cm under: breaks surface s, jumps above rest cm, 90% settled s, bob s')
for sec in (1,2,3,4,6,8):
    V,R=geom(sec); W=m*g
    lo,hi=0,2*R
    for _ in range(60):
        h=(lo+hi)/2
        if rw*cap(h,R)<m: lo=h
        else: hi=h
    heq=h; full=rw*(V+GV)-m
    # y = depth of the ball's lowest point under the surface (h). start fully under, top 2 cm below the surface
    y=2*R+.02; v=0; dt=1e-4; t=0; tb=None; peak=1e9; hist=[]; prevv=0; turns=[]
    while t<4:
        sub=cap(y,R); A=math.pi*R*R*(1 if y>=R else max(1e-6,area(y,R)/(math.pi*R*R)))
        F=W-rw*g*sub                      # + is down
        ma=.5*rw*sub                      # added mass
        # form drag plus the energy that goes away as rings on the surface (light, tuned)
        D=.5*rw*.45*A*v*abs(v)+ (2.2*rw*sub**(2/3)*.35*v if y<2*R else 0)
        a=(F-D)/(m+ma); v+=a*dt; y-=0; y+=v*dt; t+=dt
        if tb is None and y<2*R: tb=t
        peak=min(peak,y)
        if prevv*v<0: turns.append((round(t,2),round((y-heq)*100,1)))
        prevv=v; hist.append((t,y))
    set90=[t for t,y in hist if abs(y-heq)>.1*(2*R+.02-heq)][-1]
    per=2*(turns[2][0]-turns[1][0]) if len(turns)>2 else 0
    print(f'{sec}  {V*1000:.2f}  {2*R*100:.1f} | {heq*100:.1f} | {full:.2f} ({full*2.205:.1f}) | {tb:.2f}, {(heq-peak)*100:.1f}, {set90:.2f}, {per:.2f}  turns {turns[:4]}')
