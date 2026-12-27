"""my working builder becomes the repository's: one file of words, one script. python3 es/pack.py"""
import re,json,subprocess
W='/home/claude/work/es/'; R='/home/claude/pointcast/scripts/es-presents/'
b=open(W+'build.cjs',encoding='utf-8').read().split('\n'); ex=open(W+'extract.js',encoding='utf-8').read(); al=open(W+'all.cjs',encoding='utf-8').read()
# the words, as my builder would say them
js="".join([
"const fs=require('fs');const L=fs.readFileSync('build.cjs','utf8').split('\\n');const cut=L.findIndex(l=>l.startsWith('const esc='));eval(L.slice(0,cut).filter(l=>!l.startsWith('const names=')).join('\\n').replace(/^const \\{EXTRACT\\}.*$/m,\"var {EXTRACT}=require('./extract.js'),acorn=require('acorn'),P='/home/claude/pointcast/public/',OUT='',ONLY=[]\").replace(/^const src=(.*),drop=/m,'var src=$1,drop=').replace(/^const back=/m,'var back=').replace(/^const fix=/m,'var fix='));",
"const pages={},use={};for(const g of G){const r=EXTRACT(fs.readFileSync(P+g+'/index.html','utf8'),fs.readFileSync(P+g+'/'+(FILE[g]||g)+'.js','utf8'),acorn.parse).filter(x=>!drop(x.s.trim())&&x.s!='pointcast');r.forEach((x,i)=>x.i=i+1);const D={};for(const x of r)if(back[g]?.[x.i]!=null)D[x.s]??=back[g][x.i];pages[g]={};for(const x of r){const s=fix[g]?.[x.s]??D[x.s];if(s!=null)pages[g][x.s]=s.trim();else{const c=fix['*']?.[x.s]??common[x.s];if(c!=null)use[x.s]=c.trim()}}}",
"const more=JSON.parse(fs.readFileSync('more-es.json','utf8')),lists={};for(const m of more)(lists[m.g]??=[]).push([m.s,m.es]);",
"process.stdout.write(JSON.stringify({common:use,pages,titles:JSON.parse(fs.readFileSync('you-es.json','utf8')),lists}))"])
open(W+'pack.tmp.cjs','w').write(js); w=json.loads(subprocess.run(['node','pack.tmp.cjs'],cwd=W,capture_output=True,text=True,check=True).stdout)
for g,d in json.load(open(W+'extra.json',encoding='utf-8')).items(): w['pages'].get(g,{}).update(d)  # sentences that are only on the page somebody is sent
w['titles']['coupon/used']=['alguien está usando un vale','ya está cortado y sellado. lo prometido es deuda.']
def line(d): return '{\n'+',\n'.join(json.dumps(k,ensure_ascii=False)+': '+json.dumps(v,ensure_ascii=False) for k,v in d.items())+'\n}'
out='{\n"common": '+line(w['common'])+',\n"titles": '+line(w['titles'])+',\n"lists": {\n'+',\n'.join(json.dumps(g)+': [\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in v)+'\n]' for g,v in w['lists'].items())+'\n},\n"pages": {\n'+',\n'.join(json.dumps(g)+': '+line(v) for g,v in w['pages'].items())+'\n}\n}\n'
json.loads(out); open(R+'words.json','w',encoding='utf-8').write(out); print('words',len(out),sum(len(v) for v in w['pages'].values()),len(w['common']))
# the script
find=ex[ex.index('var EXTRACT='):ex.index("if(typeof module")].rstrip().replace('var EXTRACT=','const find=',1)
drop=re.search(r'const drop=([\s\S]*?)\nconst all=',al)[1]
src='\n'.join(b); every=re.search(r'^// names the scripts use.*?(?=^// put right)',src,re.S|re.M)[0]; patch=re.search(r"^// put right by hand.*?(?=^const YOU=)",src,re.S|re.M)[0].replace("const DT=\"'es-MX'\",PATCH={","const PATCH = {").rstrip()
esc=[l for l in b if l.startswith('const esc=')][0]
loop=src[src.index('for(const g of G){if(ONLY'):src.index("fs.writeFileSync('left.txt'")]
loop=re.sub(r" const D=\{\};.*?return s==null\?null:edge\(e,s\)\}\n"," const say = e => { const s = W.pages[g]?.[e] ?? W.common[e]; return s == null ? null : edge(e, s); };\n",loop,flags=re.S)
loop=re.sub(r"for\(const c of \['\|'.*?\n  const before=.*?\n","\n",loop,flags=re.S)
loop=loop.replace("kept.push(g+'|'+x.c+'|'+x.s);","").replace("left.push(g+'|'+x.c+'|'+x.s);","").replace("for(const m of MORE)if(m.g==g){let hit;[o,hit]=swap(o,m.s,m.es);if(!hit)miss.push(g+' more '+m.s.slice(0,40))}","for(const [a,z] of W.lists[g]||[]){let hit;[o,hit]=swap(o,a,z);if(!hit)miss.push(g+' '+a.slice(0,60))}")
loop=re.sub(r"if\(t==null&&!isYou\)left\.push\(g\+'\|head\|'\+e\);if\(t==null&&isYou\)left\.push\(g\+'\|you head\|'\+e\);","if(t==null)left.push(g+' '+e.slice(0,60));",loop)
loop=loop.replace("if(e.trim()!='pointcast'&&!drop(e.trim()))left.push(g+'|<text>|'+e.trim());","if(e.trim()!='pointcast'&&!drop(e.trim()))left.push(g+' '+e.trim().slice(0,60));").replace("left.push(g+'|'+n+'|'+un(v));","left.push(g+' '+un(v).slice(0,60));").replace('YOU','W.titles')
loop=re.sub(r"if\(g=='coupon'\)\{fs\.mkdirSync.*?W\.titles\.coupon=y\}","if(g=='coupon'){mkdirSync(OUT+'coupon/used',{recursive:true});const t=W.titles.coupon;W.titles.coupon=W.titles['coupon/used'];writeFileSync(OUT+'coupon/used/index.html',page(read('coupon/used/index.html').split('/coupon/used/\"').join('/coupon/you/\"'),true).split('/coupon/you/\"').join('/coupon/used/\"'));W.titles.coupon=t}",loop,flags=re.S)
loop=loop.replace("fs.readFileSync(P+g+'/index.html','utf8')","read(g+'/index.html')").replace("fs.readFileSync(P+g+'/you/index.html','utf8')","read(g+'/you/index.html')").replace("fs.readFileSync(P+g+'/'+F+'.js','utf8')","read(g+'/'+F+'.js')").replace('fs.mkdirSync','mkdirSync').replace('fs.writeFileSync','writeFileSync').replace('EXTRACT(html,js,acorn.parse)','find(html,js,acorn.parse)').replace("if(ONLY.length&&!ONLY.includes(g))continue","if(ONLY.length&&!ONLY.includes(g))continue\n made[g]=createHash('sha256').update(PARTS(g).map(read).join('')).digest('hex').slice(0,16)")
assert 'fs.' not in loop and 'MORE' not in loop and 'odd.' not in loop and 'back[' not in loop,[x for x in re.findall(r'.{30}(?:fs\.|MORE|odd\.|back\[).{30}',loop)][:4]
head="""// The Spanish copies of the presents, in public/es/. Every sentence goes back exactly where its English stood, and nothing else changes.
//
//   npm install --no-save acorn        the one thing it needs that the site doesn't
//   node scripts/es-presents/build.mjs [name...]
//
// Run it after changing one of the pages in words.json, and add the Spanish of any new sentence there: it says which ones have none.
// The words are by GPT-6.3 Astra, each page read by a second one and by Claude. Nobody who grew up speaking Spanish has read them all: corrections are very welcome.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as acorn from 'acorn';

const P = new URL('../../public/', import.meta.url).pathname, OUT = P + 'es/', ONLY = process.argv.slice(2);
const W = JSON.parse(readFileSync(new URL('words.json', import.meta.url), 'utf8')), G = Object.keys(W.pages), read = f => readFileSync(P + f, 'utf8');
// these have one page and no other for whoever receives it, and newyear's script has a name of its own
const FILE = { painted: 'painted', midnights: 'midnights', newyear: 'midnight', everybody: 'everybody', answers: 'answers' };
const PARTS = g => [g + '/index.html', ...(FILE[g] ? [] : [g + '/you/index.html']), g + '/' + (FILE[g] || g) + '.js'], MADE = OUT + 'made-from.json', made = existsSync(MADE) ? JSON.parse(readFileSync(MADE, 'utf8')) : {};
const left = [], miss = []; let done = 0;
"""
tail="""writeFileSync(MADE, JSON.stringify(made, null, 1) + '\\n');
if (miss.length) console.log('Looked for and not found, so check these by hand:', miss);
const mine = JSON.stringify(HTM), still = [...new Set(left)].filter(l => !mine.includes(l.slice(l.indexOf(' ') + 1)));
if (still.length) console.log('Still in English:', still);
console.log(done, 'sentences put back in', ONLY.length || G.length, 'pages');
"""
full=head+'\n// where the words are in a page\n'+find+'\n// never words for people\nconst drop='+drop+'\n'+esc+'\n'+every+patch+'\n\n'+loop+tail
open(R+'build.mjs','w',encoding='utf-8').write(full); print('script',len(full))
