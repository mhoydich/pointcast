import ephem, math, datetime as dt
D=math.degrees; PT=dt.timezone(dt.timedelta(hours=-8))
def loc(t): return ephem.Date(t).datetime().replace(tzinfo=dt.timezone.utc).astimezone(PT).strftime('%a %b %d %H:%M:%S')
o=ephem.Observer(); o.lat,o.lon='33.9305','-118.4100'; o.elevation=40  # Imperial Hill, El Segundo
o.date=ephem.Date('2026/12/23 20:00:00')
m,s=ephem.Moon(),ephem.Sun()
r=o.next_rising(m); o2=o.copy(); o2.date=r; m.compute(o2); print('moonrise',loc(r),'az %.1f'%D(m.az))
x=o.next_setting(s); o2.date=x; s.compute(o2); print('sunset  ',loc(x),'az %.1f'%D(s.az))
for e in ('-6',): 
    o3=o.copy(); o3.horizon=e; print('civil dusk',loc(o3.next_setting(ephem.Sun(),use_center=True)))
f=ephem.next_full_moon('2026/12/20'); m.compute(f); print('full    ',loc(f),f,'geocentric km %.0f  miles %.0f'%(m.earth_distance*ephem.meters_per_au/1000,m.earth_distance*ephem.meters_per_au/1609.344))
# distance to somebody standing on the hill, at a few moments
for h in ('2026/12/24 00:29','2026/12/24 00:49','2026/12/24 01:00','2026/12/24 01:28','2026/12/24 08:00'):
    o2=o.copy(); o2.date=h; m.compute(o2); g=ephem.Moon(ephem.Date(h)); alt,az=float(m.alt),float(m.az); R=6371.0; dgeo=g.earth_distance*ephem.meters_per_au/1000
    dt_=math.sqrt(dgeo**2-(R*math.cos(alt))**2)-R*math.sin(alt); print(loc(h),'alt %.2f az %.2f'%(D(alt),D(az)),'size %.1f arcmin'%(float(m.size)/60),'geo %.0f km'%dgeo,'from here %.0f km %.0f mi'%(dt_,dt_/1.609344))
# every full moon since 2017, nearest first
L=[];t=ephem.Date('2017/1/1')
while t<ephem.Date('2030/1/1'):
    t=ephem.next_full_moon(t); g=ephem.Moon(t); L.append((g.earth_distance*ephem.meters_per_au/1000,str(t))); t=ephem.Date(t+1)
ref=[d for d in L if d[1].startswith('2026/12/24') or d[1].startswith('2026/12/23')][0]; print('tonight',ref); print('closer ones 2017-2029:',sorted([d for d in L if d[0]<ref[0]],key=lambda d:d[1])); print('nearest eight:',sorted(L)[:8])
# Mount San Antonio (Baldy) and downtown, from the hill
def aim(lat,lon,ht):
    a,b=math.radians(33.9305),math.radians(lat); dl=math.radians(lon+118.4100); az=math.atan2(math.sin(dl)*math.cos(b),math.cos(a)*math.sin(b)-math.sin(a)*math.cos(b)*math.cos(dl)); c=math.acos(math.sin(a)*math.sin(b)+math.cos(a)*math.cos(b)*math.cos(dl)); d=c*6371; up=(ht-40)/1000-d*d/(2*6371*7/6); return D(az)%360,d,D(math.atan2(up,d))
for n,p in {'Mount Baldy':(34.2892,-117.6462,3068),'Cucamonga Peak':(34.2228,-117.5853,2700),'Ontario Peak':(34.2275,-117.6243,2651),'Mount Wilson':(34.2239,-118.0617,1740),'San Gabriel Peak':(34.2434,-118.0975,1878),'Iron Mountain':(34.2886,-117.7131,2441),'Santiago Peak':(33.7105,-117.5342,1734),'Downtown LA tall ones':(34.0510,-118.2590,340),'LAX 25R threshold':(33.9399,-118.3799,30)}.items(): print('%-24s az %.1f  %.0f km  up %.2f deg'%((n,)+aim(*p)))
print('moon clearing the skyline:')
o2=o.copy()
for k in range(0,46,3):
    o2.date=ephem.Date(r+k*ephem.minute); m.compute(o2); print('  +%2d min %s alt %.2f az %.2f'%(k,loc(o2.date)[11:16],D(m.alt),D(m.az)))
print('north pole of the sky, tilt from straight up at 5:00pm: ',end=''); o2.date='2026/12/24 01:00'; m.compute(o2); print('%.1f'%D(m.parallactic_angle()), 'phase %.2f'%m.phase, 'libration lat %.1f long %.1f'%(D(m.libration_lat),D(m.libration_long)))
