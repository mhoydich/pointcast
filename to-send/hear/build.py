"""the second listener: python3 hear/build.py [emergency.txt] -> public/hi/hear.js"""
import re,json,sys,os,brotli
W='/home/claude/work/'; OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/pointcast/public/hi/hear.js'
floor=open(W+'learn/floor.tpl.js',encoding='utf-8').read().replace('window.PLAINLY=plainly;','').strip(); lang=open(W+'brain/lang2.js',encoding='utf-8').read().strip(); learned=open(W+'learn/learned.js',encoding='utf-8').read().replace('window.LEARNED=','const learned=').strip()
L=json.load(open(W+'notices40/read.json',encoding='utf-8')); D=json.load(open(W+'notices40/danger.json',encoding='utf-8')) if os.path.exists(W+'notices40/danger.json') else {}
N={k:{c.split('|')[1]:v[2] for c,v in L.items() if c.startswith(k+'|')} for k in ('aid','gone')}; PAGE='en es fr de nl it pt sv'.split(); N={k:{l:w for l,w in v.items() if l not in PAGE} for k,v in N.items()}; N['danger']={l:w for l,w in D.items() if l not in PAGE}
s='''/* The second listener at the front door. care.js knows what people write in eight languages when they, or somebody they love, may not be safe. This knows more of the
 * ways to say it, in about forty others too, and it's here as soon as somebody taps the box. Everything happens on this phone, and nothing typed is kept or sent. */
(()=>{
'use strict'
const rules=window.CARE
if(!rules||window.HEAR)return
'''+floor+'\n'+lang+'\n'+learned+'''
// what the phone is set to, for when the words could be two languages
const phone=(window.navigator?.languages||[]).map(x=>x.toLowerCase().split('-')[0]).map(x=>({no:'nb',nn:'nb',fil:'tl'})[x]||x)
/* 1.7 and .5: about six ordinary searches in a thousand bring a notice nobody needed. One too many costs somebody a second. */
const hear=text=>{
 const r=rules(text),lang=()=>speaks(text,r?.lang||phone[0]||'en',phone)
 if(r&&!r.after)return {...r,lang:lang()}
 const p=plainly(text),[need,now]=learned(text)
 if(p==1||need>1.7&&now>0)return {lang:lang(),after:false}
 return r?{...r,lang:lang()}:p==2||need>.5?{lang:lang(),after:true}:null
}
window.HEAR=hear
/* What it says then, in forty more languages, written by one model, corrected by a second and read back by a third. Nobody who grew up with them has checked them yet. */
window.NOTICES='''+json.dumps(N,ensure_ascii=False,separators=(',',':'))+'''
})()
'''
open(OUT,'w',encoding='utf-8').write(s); print('hear.js',len(s.encode()),'on the wire',len(brotli.compress(s.encode(),quality=5)))
