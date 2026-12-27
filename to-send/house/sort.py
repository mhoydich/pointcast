"""A reader's corrections come in one file: page, Spanish and small print together. Sort them.
python3 sort.py NAME  -> edits.txt keeps what belongs to the page; es.txt and small.txt are corrected in place (first copies kept as es0.txt, small0.txt)"""
import sys,os,re
n=sys.argv[1]; W='/home/claude/work/'+n+'/'; R=lambda f:open(W+f,encoding='utf-8').read()
if not os.path.exists(W+'edits-all.txt'): os.rename(W+'edits.txt',W+'edits-all.txt')
for a,b in (('es.txt','es0.txt'),('small.txt','small0.txt')):
    if os.path.exists(W+a) and not os.path.exists(W+b): open(W+b,'w',encoding='utf-8').write(R(a))
T={'body':R('body.html'),'css':R(n+'.css'),'js':R(n+'.js')}; E=R('es0.txt') if os.path.exists(W+'es0.txt') else ''; S=R('small0.txt') if os.path.exists(W+'small0.txt') else ''
out=[]; k={'page':0,'es':0,'small':0,'both':0,'lost':0}
for m in re.finditer(r'^<<<<\n(.*?)\n?====\n(.*?)\n?^>>>>$',R('edits-all.txt'),flags=re.S|re.M):
    a,b=m.group(1),m.group(2)
    hit=[x for x in T if T[x].count(a)==1]
    if hit: T[hit[0]]=T[hit[0]].replace(a,b); out.append(m.group(0)+'\n'); k['page']+=1; continue
    e,s=E.count(a),S.count(a)
    if e==1 and a.count('|'): E=E.replace(a,b); k['es']+=1; continue
    if s==1 and a.count('|') or (s==1 and not e): S=S.replace(a,b); k['small']+=1; continue
    if e==1: E=E.replace(a,b); k['es']+=1; continue
    k['lost']+=1; print('LOST',{x:T[x].count(a) for x in T},'es',e,'small',s,'|',a[:200].replace('\n','/'),'=>',b[:200].replace('\n','/'))
open(W+'edits.txt','w',encoding='utf-8').write(''.join(out)); open(W+'es.txt','w',encoding='utf-8').write(E); open(W+'small.txt','w',encoding='utf-8').write(S); print(n,k)
