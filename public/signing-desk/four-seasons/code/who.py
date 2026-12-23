import json,collections,datetime as dt
OURS={'tz1QUMmgeZiPqULEiWDzoW6nB3P58HPy5UoH','tz2FjJhB1gb9Xc2qNB7QgFkdBZkGCCRMxdFw','tz1bNj15i76rA4U6fLXoV46C9kd8AcvfPef6','tz1UWibBbQXvuSkThsLUGAaL4R5j7X3PSCKj','tz1PTUzbDzkddTh2uXMuxrGtRL6ty8aoeysY','tz1ZAf6Jth6P5QpvKLaj8cEstPrcrb8hLeeQ','tz1TzHijbxUGXyaM7bmCQpV52TnKGy24gVGF','tz1cyyggfy9dKyWd1gufVUGDESEZWqKuWZFR','tz1ZHgxVyoZ6saSuFvJ7ECqqVj4hARzAx7YW','tz1XJX3v4ePDZBbRseG1xD4RABk4zkiY6SYL'}
def summary(name,rows):
    # rows: (address, iso time, ref) any order
    first={};days=collections.defaultdict(set);n=collections.Counter()
    for a,t,ref in rows:
        if not a: continue
        n[a]+=1;days[a].add(t[:10])
        if a not in first or t<first[a][0]: first[a]=(t,ref)
    P=[dict(a=a,t=v[0],id=v[1],n=n[a],days=len(days[a])) for a,v in first.items()];P.sort(key=lambda p:p['t'])
    print(f'== {name}: {len(P)} makers, {sum(p["days"]>1 for p in P)} came back another day; first {P[0]["t"]} last {P[-1]["t"]}; KT1 makers {sum(p["a"][:2]=="KT" for p in P)}; ours {[p["a"][:9] for p in P if p["a"] in OURS]}')
    y=collections.Counter(p['t'][:7] for p in P);print('   ',' '.join(f'{k}:{v}' for k,v in sorted(y.items())));json.dump(P,open(name+'.json','w'));return P
H=summary('hen',[(l[1],l[2],l[0]) for l in (x.rstrip('\n').split('\t') for x in open('hen.tsv'))])
d=collections.Counter(p['t'][:10] for p in H);print('   new makers a day around the closing:',[(k,d[k]) for k in sorted(d) if '2021-11-05'<=k<='2021-11-25'])
al=collections.Counter(x.split('\t')[2][:10] for x in open('hen.tsv'));print('   pieces a day around the closing:',[(k,al[k]) for k in sorted(al) if '2021-11-05'<=k<='2021-11-22'])
F=json.load(open('fx_projects.json'));print('projects with id',sum(f[0] is not None for f in F),'of',len(F))
summary('fx',[(f[1],f[3],f[0]) for f in F])
R=json.load(open('bidou_rgb.json'));T={int(l[0]):l[2] for l in (x.rstrip('\n').split('\t') for x in open('bidou8.tsv'))};print('8bidou without a mint time',sum(r[0] not in T for r in R))
summary('bidou',[(r[1],T[r[0]],r[0]) for r in R if r[0] in T]);print(R[0][:3],len(R[0][2]))
