import ephem,math,datetime as dt
PT=dt.timezone(dt.timedelta(hours=-8)); L=lambda t:ephem.Date(t).datetime().replace(tzinfo=dt.timezone.utc).astimezone(PT).strftime('%H:%M:%S')
o=ephem.Observer(); o.lat,o.lon='33.9305','-118.4100'; o.pressure=0; o.horizon='-0:34'; o.date='2026/12/23 20:00'   # the almanac office's convention
print('almanac moonrise',L(o.next_rising(ephem.Moon())),'sunset',L(o.next_setting(ephem.Sun())))
# independent check with another library
from astropy.time import Time; from astropy.coordinates import get_body,EarthLocation,AltAz; import astropy.units as u; from astropy.utils import iers; iers.conf.auto_download=False; iers.conf.auto_max_age=None; iers.conf.iers_degraded_accuracy='warn'
import numpy as np,warnings; warnings.filterwarnings('ignore')
loc=EarthLocation(lat=33.9305*u.deg,lon=-118.41*u.deg,height=40*u.m)
for h in('2026-12-24T00:29:30','2026-12-24T00:42:00','2026-12-24T00:58:00'):
    t=Time(h); m=get_body('moon',t,loc).transform_to(AltAz(obstime=t,location=loc,pressure=1013*u.hPa,temperature=16*u.deg_C,obswl=.55*u.um)); print(h,'alt %.2f az %.2f'%(m.alt.deg,m.az.deg))
ts=Time('2026-12-24T00:00:00')+np.arange(0,180,1)*u.min
a=get_body('moon',ts); s=get_body('sun',ts); from astropy.coordinates import GeocentricTrueEcliptic as G; d=(a.transform_to(G(obstime=ts)).lon.deg-s.transform_to(G(obstime=ts)).lon.deg-180+180)%360-180; k=int(np.argmin(abs(d))); print('full, second library',ts[k].iso,'distance km %.0f'%a[k].distance.to(u.km).value)
