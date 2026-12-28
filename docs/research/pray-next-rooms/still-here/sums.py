# How a 1836 drop shrinks. Units: mm, s.
import math
grain=64.79891e-3 # g
m=.45*grain; rho=.958e-3 # g/mm3 at the boil
oz=29.5735e3/8/128 # mm3: 1/8 US fl oz / 128
V=oz; R0=(3*V/4/math.pi)**(1/3); print('one drop: %.1f mm3 (%.1f mg by weight), radius %.2f mm'%(V,m*1e3,R0))
# modern check: tau = a V^0.4045 (Sobac et al. chapter, 300 C, V in m3)
print('modern fit at 300 C: %.0f s (their model runs 25-38%% long)'%(1.5647e5*(V*1e-9)**.4045))
T=152.; Ri=.367 # below this the gap grows as the drop shrinks (l_i, Sobac et al. 2024, for 400 C iron)
# V' = -a V^.6 (R^1.2 falls evenly) down to Ri, then R^2 falls evenly, slope matched
A=(R0**1.2-.4*Ri**1.2)/T; t1=(R0**1.2-Ri**1.2)/A; t2=.6*Ri**1.2/A
def R(t): return (R0**1.2-A*t)**(1/1.2) if t<t1 else Ri*math.sqrt(max(0,(T-t)/t2))
def when(r):
    return (R0**1.2-r**1.2)/A if r>Ri else T-t2*(r/Ri)**2
print('switch at %.1f s, then %.1f s'%(t1,t2))
for n,r in [('rolls by itself from 1.3 mm',1.3),('to 0.7 mm',.7),('half as wide',R0/2),('gap starts to grow',Ri),('0.1 mm',.1),('hair, 0.04 mm radius',.04),('0.02',.02)]: print('%-30s %6.2f s   %.2f s left'%(n,when(r),T-when(r)))
print('harmonics (width 1/n):',[(n,round(when(R0/n),1)) for n in (1,2,3,4,5,6,8,10,12,16,24,32)])
# slowest wobble, Rayleigh l=2, water at the boil
for r in (R0,R0/2,.5,.1,.04): print('wobble at R=%.2f mm: %.0f Hz'%(r,math.sqrt(8*.0589/(958*(r*1e-3)**3))/2/math.pi))
# two together
for a,b in ((1.3,R0),(R0,R0)): r=(a**3+b**3)**(1/3); print('%.2f + %.2f -> %.2f mm, lasts %.0f s against %.0f s alone'%(a,b,r,(r**1.2-.4*Ri**1.2)/A,(max(a,b)**1.2-.4*Ri**1.2)/A))
