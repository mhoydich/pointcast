"""more everyday words for telling nine languages apart, taken from the lessons themselves; measured on lines it didn't take them from"""
import json,re,unicodedata,subprocess,collections,sys
strip=lambda t:re.sub(r"['’]",'',''.join(c for c in unicodedata.normalize('NFKD',t.lower()) if unicodedata.category(c)[0]!='M')).replace('ı','i').replace('ø','o').replace('æ','ae').replace('ł','l').replace('đ','d')
rd=lambda f:[l.rstrip('\n').split('\t') for l in open('../care6/'+f,encoding='utf-8') if l.count('\t')==2]
TR=rd('gen7.tsv')+rd('gen8.tsv')+rd('gen10.tsv'); TE=rd('exam3.tsv')+rd('exam4.tsv')
if 'all' in sys.argv: TR+=TE
L='en es fr de it pt nl sv pl'.split(); D={l:collections.Counter() for l in L}; N=collections.Counter()
for k,g,t in TR:
    N[g]+=1
    for w in set(re.split(r'[^\w]+',strip(t),flags=re.U)):
        if w and not re.search(r'\d',w): D[g][w]+=1
s=open('lang.built.js',encoding='utf-8').read(); m=re.search(r'fromEntries\(`(.*?)`',s,re.S)[1]; H={l.split(':',1)[0]:l.split(':',1)[1].split() for l in m.split('\n')}
add={l:[] for l in L}
for l in L:
    c=[]
    for w,n in D[l].items():
        if n<3 or w in H[l]: continue
        r=n/N[l]; o=max(D[k][w]/N[k] for k in L if k!=l)
        if r>o*1.6 or r>.02: c.append((r-o*.5,w))
    c.sort(reverse=True); add[l]=[w for _,w in c[:int(sys.argv[1]) if len(sys.argv)>1 and sys.argv[1].isdigit() else 70]]
out='\n'.join(f'{k}:{" ".join(v+add.get(k,[]))}' for k,v in H.items())
open('lang2.js','w',encoding='utf-8').write(s.replace(m,out)); print({l:len(v) for l,v in add.items()},len(out)-len(m),'letters more'); print(add['es'][:40],add['pl'][:30])
json.dump([t for t in TE],open('/tmp/te.json','w'))
open('/tmp/lt.cjs','w').write("const fs=require('fs');const T=JSON.parse(fs.readFileSync('/tmp/te.json','utf8'));for(const f of ['lang.built.js','lang2.js']){const speaks=new Function(fs.readFileSync(f,'utf8')+';return speaks')();for(const ph of [0,1]){let n=0,ok=0;const C={};for(const [k,g,t] of T){const r=ph?speaks(t,g,[g]):speaks(t);n++;if(r==g)ok++;else C[g+'→'+r]=(C[g+'→'+r]||0)+1}console.log(f,ph?'phone in that language':'nothing known',ok+'/'+n,JSON.stringify(C))}}")
print(subprocess.run(['node','/tmp/lt.cjs'],capture_output=True,text=True).stdout)
