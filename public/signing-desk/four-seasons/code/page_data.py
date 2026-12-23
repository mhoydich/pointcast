"""people.bin for pointcast.xyz/four-seasons: everyone in the four pictures, 16 bytes each.
Header: four uint32 counts (spring, summer, autumn, winter). Then one block per picture, people in the order they arrived:
  uint16 x[n], y[n]      where they are, in pixels on the 4800x6000 picture
  uint16 day[n]          first day there, counted from March 1, 2021
  uint16 more[n]         spring: projects; summer: table*16+seat, 0 in the river; autumn and winter: days they minted
  uint8  key[n][5]       first five bytes of the wallet's public key hash
  uint8  first[n][3]     id of the first thing they made there"""
import csv,json,datetime,struct,sys,numpy as np
SITE='/home/claude/pc-type-in/public/';B='/home/claude/pointcast/public/signing-desk/four-seasons/'
AB='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';D0=datetime.date(2021,3,1)
def key(a):
    n=0
    for c in a: n=n*58+AB.index(c)
    b=n.to_bytes(27,'big');assert b[:3] in(b'\x06\xa1\x9f',b'\x06\xa1\xa1',b'\x06\xa1\xa4'),a
    return b[3:8]
def day(t): return (datetime.date.fromisoformat(t[:10])-D0).days
def rows(f,first,when,more): return [(r['wallet'],int(float(r['x'])),int(float(r['y'])),day(r[when]),int(r[more]),int(r[first])) for r in csv.DictReader(open(B+f))]
spring=rows('spring/plants.csv','first_project','first_published_utc','projects')
autumn=rows('autumn/drops.csv','first_objkt','first_minted_utc','days_minted')
winter=rows('winter/patches.csv','first_drawing','first_minted_utc','days_minted')
F=json.load(open(SITE+'feast/seats.json'));tp=lambda s:(datetime.datetime.fromtimestamp(s+28800,datetime.timezone.utc).date()-D0).days   # Taipei days, like the seating
S=[(p[1],p[0],p[5],p[6],tp(p[3]),(i//10+1)*16+i%10+1,p[2]) for i,p in enumerate(F['guests'])]+[(p[1],p[0],p[4],p[5],tp(p[3]),0,p[2]) for p in json.load(open(SITE+'feast/water.json'))]
S.sort();assert [s[0] for s in S]==list(range(1,11292));summer=[(a,round(x),round(y),d,m,f) for _,a,x,y,d,m,f in S]
out=struct.pack('<4I',*map(len,(spring,summer,autumn,winter)));seen={}
for name,R in(('spring',spring),('summer',summer),('autumn',autumn),('winter',winter)):
    K=[key(r[0]) for r in R];assert len(set(K))==len(K),name
    for k,r in zip(K,R): assert seen.setdefault(k,r[0])==r[0],('two wallets share a key',r[0],seen[k])
    a=np.array([r[1:5] for r in R],np.int64);assert a.min()>=0 and a[:,0].max()<4800 and a[:,1].max()<6000 and a.max()<65536
    assert (np.diff(a[:,2])>=0).all(),name+' out of order'
    out+=a.T.astype('<u2').tobytes()+b''.join(K)+b''.join(r[5].to_bytes(3,'little') for r in R)
    print(name,len(R),'days',a[0,2],'to',a[-1,2],'biggest more',a[:,3].max())
open(SITE+'four-seasons/people.bin','wb').write(out);print('people.bin',len(out),'bytes;',len(seen),'wallets')
