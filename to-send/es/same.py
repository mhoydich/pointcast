"""what a Spanish copy still says in the same words as the English page: every text, option, value, label and drawn word of both, compared. python3 es/same.py page..."""
import sys,json,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
HOOK="""(()=>{const f=CanvasRenderingContext2D.prototype.fillText,h=CanvasRenderingContext2D.prototype.strokeText;window.__drawn=new Set;const add=s=>{const t=String(s).trim();if(t.length>1&&__drawn.size<6000)__drawn.add(t)};CanvasRenderingContext2D.prototype.fillText=function(s,...r){add(s);return f.call(this,s,...r)};CanvasRenderingContext2D.prototype.strokeText=function(s,...r){add(s);return h.call(this,s,...r)}})()"""
SEEN="""()=>{const o=new Set([...__drawn].map(x=>'drawn: '+x));const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(['SCRIPT','STYLE'].includes(n.parentElement.tagName))continue;const t=n.textContent.trim();if(t)o.add(n.parentElement.tagName.toLowerCase()+': '+t)}document.querySelectorAll('*').forEach(e=>{for(const a of ['aria-label','placeholder','title','alt','aria-valuetext','label'])if(e.getAttribute(a))o.add(a+': '+e.getAttribute(a).trim());if(/INPUT|TEXTAREA/.test(e.tagName)&&e.value&&!/checkbox|radio|range|color|hidden/.test(e.type))o.add('value: '+e.value.trim())});o.add('title: '+document.title);return [...o]}"""
OPEN=['#make','header button','main button','footer button','dialog button','body button']
def words(k,u):
    got=set(); g=k.new(u,wait=1200); got|=set(g.evaluate(SEEN))
    # press every button that opens something, one page load each
    n=g.locator('button:visible').count(); g.close()
    for i in range(min(n,7)):
        g=k.new(u,wait=700)
        try:
            b=g.locator('button:visible').nth(i); b.tap(timeout=600); g.wait_for_timeout(700); got|=set(g.evaluate(SEEN))
        except Exception: pass
        g.close()
    return got
KEEP=re.compile(r"^(drawn|p|span|button|option|label|value|title|aria-label|placeholder|small|h1|h2|a|b|div|dt|dd|li|summary|text|legend|header|footer|section|output|em|i|strong|time|figcaption|label|alt|aria-valuetext): (pointcast|[^A-Za-zÀ-ÿ]*|jo|sam|bea|kit|juniper|alex|marco|min|dot|mo|leo|ben|mia|[A-Z]|ok|no|h1)$",re.I)
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); k.c.add_init_script(HOOK)
    for n in sys.argv[1:]:
        try: a=words(k,f'/{n}/'); b=words(k,f'/es/{n}/'); s=sorted(x for x in a&b if not KEEP.match(x)); print(n,len(a),len(b),'|',' ; '.join(s)[:900] or '-',flush=True)
        except Exception as e: print(n,'!!',str(e)[:160],flush=True)
    k.b.close()
