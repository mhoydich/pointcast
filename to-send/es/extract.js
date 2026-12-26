// what a person can read or hear on one page, in the order it comes in the files. Runs in node and in the browser's console.
// parse is acorn's. returns [{i, k:'t'|'h'|'j', s, c}] : k where it is (t the head, h the body, j the script), s the English, c what's around it
var EXTRACT=(html,js,parse)=>{
const out=[],put=(k,s,c='',x={})=>{out.push({k,s,c,...x})},un=s=>s.replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')
const get=(re)=>{const m=html.match(re);return m?un(m[1]):''}
put('t',get(/<title>([^<]*)<\/title>/),'title');put('t',get(/name="description" content="([^"]*)"/),'line');put('t',get(/og:image:alt" content="([^"]*)"/),'picture')
const body=html.slice(html.indexOf('.css">',html.lastIndexOf('rel="stylesheet"'))+6,html.lastIndexOf('<script src'))
const tag=/<(\/?)([a-z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*\/?>|([^<]+)/gi
let m,open=[]
while(m=tag.exec(body)){
if(m[4]){const s=un(m[4]);if(/\p{L}{2}|\p{L}/u.test(s)&&s.trim())put('h',s.trim(),'<'+(open.at(-1)||'')+'>')}
else if(!m[1]){
for(const a of m[3].matchAll(/([\w:-]+)="([^"]*)"/g))if(['aria-label','placeholder','title','alt','aria-description','label'].includes(a[1])&&/\p{L}/u.test(a[2]))put('h',un(a[2]),a[1])
if(!/^(input|br|img|link|meta|path|circle|hr)$/i.test(m[2])&&!/\/>$/.test(m[0]))open.push(m[2])
}else open.pop()
}
const ast=parse(js,{ecmaVersion:'latest',ranges:false}),skip=new Set,lits=[]
const visit=(n,p,key)=>{
if(!n||typeof n.type!='string')return
if(n.type=='Literal'&&typeof n.value=='string'){lits.push([n.start,n.end,n.value,p,key]);return}
if(n.type=='TemplateLiteral'){for(const q of n.quasis)lits.push([q.start,q.end,q.value.cooked,n,'quasi']);for(const e of n.expressions)visit(e,n,'expr');return}
for(const k in n){if(k=='type'||k=='start'||k=='end'||k=='loc')continue;const v=n[k];if(Array.isArray(v))v.forEach(x=>visit(x,n,k));else if(v&&typeof v=='object')visit(v,n,k)}
}
visit(ast,null,'')
lits.sort((a,b)=>a[0]-b[0])
const css=/^(#[\da-f]{3,8}|[\d.]+(px|em|%|vw|dvh|s|ms)?|[\d.]+px .*|\d+ \d+px .*|(bold|italic|normal|\d{3}) .*(px|serif|Jost).*|source-over|lighter|multiply|screen|destination-\w+|evenodd|nonzero|center|left|right|middle|alphabetic|round|butt|bevel|ltr|rtl|white|black|transparent|none|auto|smooth|block|nearest|start|end)$/i
const name=/^(use strict|2d|lowpass|highpass|bandpass|sine|square|triangle|sawtooth|suspended|running|closed|interrupted|visibilitychange|pointer\w+|key\w+|click|change|input|resize|pageshow|pagehide|Arrow\w+|Enter|Escape|Space|Tab|Home|End|AbortError|NotAllowedError|video\/mp4|image\/\w+|audio\/\w+|text\/\w+|canvas|button|div|span|select|option|label|p|a|b|i|em|small|section|article|dialog|header|footer|nav|main|h1|h2|img|video|audio|input|textarea|path|svg|string|number|object|function|undefined|boolean|aria-\w+|role|hidden|disabled|tabindex|lang|dir|href|src|class|id|value|type|max|min|step|width|height|title|alt|true|false|polite|numeric|2-digit|long|short|narrow|full|medium|always|UTC|NFD|NFC|NFKD|en|en-US|en-GB|sv-SE|h23|month|day|year|weekday|hour|minute|second|grapheme|word|data-\w+|\w+=\w*)$/
for(const [a,z,s,p,key] of lits){
if(!/\p{L}/u.test(s)||css.test(s.trim())||name.test(s.trim()))continue
if(/^[MmLlHhVvCcSsQqTtAaZz\d\s.,+-]+$/.test(s)&&/\d/.test(s))continue
if(/^[#.\[]?[\w-]+([\s>:.#\[\]="'()*,~+-]|\w)*$/.test(s)&&/[#.\[>:=]/.test(s)&&!/ [a-z]+ [a-z]/.test(s)&&!/\.$|: $|\. /.test(s))continue
if(p&&p.type=='MemberExpression')continue
if(p&&p.type=='Property'&&key=='key')continue
if(p&&p.type=='CallExpression'&&p.callee&&(p.callee.name=='$'||/^(querySelector|querySelectorAll|closest|addEventListener|removeEventListener|getContext|createElement|matchMedia|matches|setProperty|getPropertyValue|getElementById|load|check|setAttribute|toggle|add|remove|contains)$/.test(p.callee.property?.name||'')&&(key!='arguments'||p.arguments[0].start==a)))continue
const n=js.slice(Math.max(0,a-26),a).replace(/\s+/g,' ')+'['+']'+js.slice(z,z+22).replace(/\s+/g,' ')
put('j',s,n,{at:a})
}
out.forEach((x,i)=>x.i=i+1)
return out}
if(typeof module!='undefined')module.exports={EXTRACT}
