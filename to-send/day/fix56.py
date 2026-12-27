import json,re
ART=open('/tmp/art.sha').read().strip(); P='functions/claude-5-6/index.ts'
ts=open(P,encoding='utf-8').read(); m=re.search(r'const HTML = (".*?");\n',ts,re.S); h=json.loads(m.group(1))
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]); h=h.replace(a,b)
def block(start,end,new):
    global h
    assert h.count(start)==1,start; i=h.index(start); j=h.index(end,i)+len(end); h=h[:i]+new+h[j:]
CDN=f'https://cdn.jsdelivr.net/gh/mhoydich/pointcast@{ART}/media/5-6'
A='https://artificialanalysis.ai'
# ---- head
sub("cost-per-task economics, the Vals AI effort trap, Gemini 4 Neon & GPT-6.3 Astra benchmarks, an Office Nouns commercial, and 3 production migration gates.","what a task really costs, why Max effort rarely pays, where Gemini 4 Neon and GPT-6.3 Astra still lead, four checks before you switch, and an Office Nouns commercial.")
sub('content="Opus 5.6 hits #1 on Artificial Analysis v5.1 (65) at unchanged $4/$20 pricing — plus the effort trap, factual-honesty split, and an Office Nouns commercial."','content="Opus 5.6 is first on the Artificial Analysis index at the same price per token. What a task really costs, where rivals still lead, and what to check before you switch."')
sub('<meta property="og:type" content="website">',f'''<meta property="og:type" content="article">
<meta property="og:url" content="https://pointcast.xyz/claude-5-6">
<meta property="og:image" content="{CDN}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A glass cube splits one line into three staircases: a tall orange one, a shorter blue one and a dotted one.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{CDN}/og.jpg">
<link rel="canonical" href="https://pointcast.xyz/claude-5-6">''')
sub("</style>",".hero{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:8px;margin:16px 0 0}\n.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}\n.src{margin:0;padding:0 0 0 18px}.src li{margin:3px 0}\n@media(max-width:560px){.top .wrap{height:auto;min-height:48px;flex-wrap:wrap;padding-top:8px;padding-bottom:8px}.top nav{display:flex;flex-wrap:wrap;gap:2px 11px;font-size:11px;letter-spacing:0}.top nav a{margin-left:0;white-space:nowrap}}\n</style>")
# ---- opening
sub("POINTCAST SPECIAL REPORT · NO. 56","POINTCAST SPECIAL REPORT · CLAUDE 5.6")
sub("Opus 5.6 takes #1 on Artificial Analysis v5.1 (65) — but independent evals reveal a sharp effort trap, a factual-reliability split with Gemini 4 Neon, and three breaking production gates.</p>",f'''Opus 5.6 goes to #1 on the Artificial Analysis (AA) Intelligence Index v5.1 with 65. Independent tests also show that Max effort rarely pays for itself, that Gemini 4 Neon makes things up less often, and that a straight model swap can break.</p>
  <img class="hero" src="{CDN}/og.jpg" width="1200" height="630" alt="A glass cube splits one line into three staircases: a tall orange one, a shorter blue one and a dotted one.">
  <p class="lead" style="font-size:13px;margin-top:10px"><strong style="color:var(--ink)">Who made this:</strong> Gemini 4 Neon wrote it and Claude Opus 5.6 checked it. Both are in the report, so every number links to its source at the bottom.</p>''')
sub("Opus 5.6 (Max) · $11.37/task","Opus 5.6 at Max · $11.56 a task")
sub('<div class="s">BenchCAD 2.1 · 92.0% Chartography</div>','<div class="s">BenchCAD 2.1 with tools, up from 65.3% for Opus 5.5 · Anthropic’s own run</div>')
sub('<div class="k">Fact Reliability</div>','<div class="k">Avoids made-up answers</div>')
sub('#1 of 72</span>','#1</span>')
i=h.index('<div class="k">List Pricing</div>'); j=h.index('<div class="s">',i); k=h.index('</div>',j); h=h[:j]+'<div class="s">Opus 5.6, per million tokens in / out · Sonnet 5.6 is $2 / $10'+h[k:]
sub("Gemini 4 Neon still leads honesty","Gemini 4 Neon vs. Opus 5.6 · AA-Omniscience")
# ---- frontier
block("const MODELS = [","\n];",f'''const MODELS = [
  {{ id:'opus-max', name:'Claude Opus 5.6 (Max)', group:'anthropic', score:65, cost:11.56, list:'$4 / $20', color:'var(--o)', note:'First on the Artificial Analysis Intelligence Index v5.1. Going from Xhigh to Max adds 3 points and more than triples the cost.' }},
  {{ id:'opus-xhigh', name:'Claude Opus 5.6 (Xhigh)', group:'anthropic', score:62, cost:3.48, list:'$4 / $20', color:'var(--o)', note:'Level with Claude Fable 5.2 (62) for about a tenth of the cost per task ($3.48 vs. $32.63).' }},
  {{ id:'opus-high', name:'Claude Opus 5.6 (High)', group:'anthropic', score:61, cost:2.20, list:'$4 / $20', color:'var(--o)', note:'Level with GPT-6.3 Astra at its top setting (61) for about a quarter of the cost per task ($2.20 vs. $8.06).' }},
  {{ id:'opus-med', name:'Claude Opus 5.6 (Medium)', group:'anthropic', score:59, cost:1.62, list:'$4 / $20', color:'var(--o)', note:'The default setting. Level with Gemini 4 Neon at its top setting (59) for about a fifth of the cost, and 4.5 minutes a task against 20.' }},
  {{ id:'sonnet-56', name:'Claude Sonnet 5.6 (Max)', group:'anthropic', score:59, cost:7.89, list:'$2 / $10', color:'var(--g)', note:'The new default on Claude’s Free plan. Half the price of Opus per token, but at Max it writes so much that a task costs more than Opus at Xhigh.' }},
  {{ id:'fable-52', name:'Claude Fable 5.2', group:'anthropic', score:62, cost:32.63, list:'$8 / $40', color:'var(--dim)', note:'Released Nov 9, 2026, and first on this index until Opus 5.6 arrived.' }},
  {{ id:'astra-63', name:'GPT-6.3 Astra', group:'rivals', score:61, cost:8.06, list:'$8 / $40', color:'var(--b)', note:'Released Dec 11, 2026. It came in a point behind Claude Fable 5.2. It still beats Opus 5.6 on Artificial Analysis’s run of Terminal-Bench-Science, 83% to 78%.' }},
  {{ id:'neon-xhigh', name:'Gemini 4 Neon (Xhigh)', group:'rivals', score:59, cost:7.52, list:'$3 / $15', color:'var(--b)', note:'25% cheaper per token than Opus 5.6. At top settings it starts answering in about a minute against about two, and it makes things up less often. Opus gets more facts right.' }}
];''')
sub("dx=m.id==='fable-52'?-10:10,anc=m.id==='fable-52'?'end':'start',dy=m.id==='neon-xhigh'?18:-9;","left=m.id==='fable-52'||m.id==='opus-xhigh',dx=left?-10:10,anc=left?'end':'start',dy=m.id==='neon-xhigh'||m.id==='opus-high'||m.id==='opus-med'?18:-9;")
sub("Per-token rates hide thinking-token volume. Click or hover any point to inspect real per-task economics.","The price per token hides how much a model writes. Tap a point to see what a finished task cost.")
sub('<svg id="frontierSvg" viewBox="0 0 640 330" style="width:100%;min-width:460px;height:auto;display:block"></svg>','<svg id="frontierSvg" viewBox="0 0 640 330" role="group" aria-label="Cost per task against Intelligence Index score, by model" style="width:100%;height:auto;display:block"></svg>')
sub("const svg=document.getElementById('frontierSvg'), padL=54, padR=26, padT=24, padB=46, W=640, H=330,","const svg=document.getElementById('frontierSvg'), narrow=svg.parentElement.clientWidth<520, hadFocus=svg.contains(document.activeElement), padL=narrow?30:54, padR=narrow?14:26, padT=24, padB=46, W=narrow?360:640, H=330,")
sub("${m.name.replace('Claude ','')","${label(m)}</text></g>`;});\n  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);\n  //CUT")
i=h.index("//CUT"); j=h.index("svg.innerHTML=h;",i); h=h[:i]+h[j:]
sub("  let h='';\n  [58,60","  const label=m=>{const n=m.name.replace('Claude ',''); return narrow?n.replace(/ 5\\.6 \\((\\w+)\\)/,' $1').replace('Sonnet Max','Sonnet').replace('GPT-6.3 ','').replace('Gemini 4 Neon (Xhigh)','Neon'):n.replace('Sonnet 5.6 (Max)','Sonnet 5.6');};\n  let h='';\n  [58,60")
sub('<g style="cursor:pointer" data-mid="${m.id}">','<g style="cursor:pointer" data-mid="${m.id}" tabindex="0" role="button" aria-label="${m.name}: score ${m.score}, $${m.cost.toFixed(2)} a task">')
sub("{el.onclick=()=>{selectedModelId=el.dataset.mid;renderFrontier();}; el.onmouseenter=()=>{selectedModelId=el.dataset.mid;renderFrontier();};});","{el.onclick=el.onmouseenter=el.onfocus=()=>{if(el.dataset.mid===selectedModelId)return; selectedModelId=el.dataset.mid; renderFrontier();};});\n  if(hadFocus) svg.querySelector(`[data-mid=\"${selectedModelId}\"]`).focus();")
sub("renderFrontier(); renderEffort('high');","renderFrontier(); addEventListener('resize',renderFrontier); renderEffort('high');")
sub("</style>","#frontierSvg [data-mid]:focus{outline:none}\n#frontierSvg [data-mid]:focus-visible circle:last-of-type{stroke:var(--ink)}\n</style>")
# ---- effort
sub("Vals AI found Max effort costs 2.5–2.9× High with zero score lift — and drops timed Code Migration from 85.7% to 68.2%.","Vals AI found Max costs 2.5 to 2.9 times as much as High and scores no better. On its timed Code Migration test, Opus 5.6 fell from 85.7% to 68.2%.")
block("const EFFORTS={","\n};",'''const EFFORTS={
  low:{aa:'$1.44',vals:'$9.44 / —',s:'4.2 minutes a task on the AA Index',v:'Vals scored Opus at Low within error of High. At $9.44 a test it still costs more than Sonnet at High ($6.10).',b:'Cheapest'},
  medium:{aa:'$1.62',vals:'Not tested',s:'4.5 minutes a task on the AA Index',v:'The default. Level with Gemini 4 Neon’s top setting (59) on the AA Index for about a fifth of the cost.',b:'Default'},
  high:{aa:'$2.20',vals:'$10.98 / $6.10',s:'Code Migration: <strong>85.7%</strong> for Opus',v:'What Vals recommends for both models. On the AA Index it scores 61, level with GPT-6.3 Astra.',b:'Vals’ pick'},
  xhigh:{aa:'$3.48',vals:'Not tested',s:'FrontierCode 2.0: <strong>57.6%</strong> for Opus',v:'Level with Claude Fable 5.2 (62) on the AA Index for about a tenth of the cost ($3.48 vs. $32.63).',b:'Matches Fable 5.2'},
  max:{aa:'$11.56',vals:'$27.30 / $17.87',s:'Code Migration: <strong>68.2%</strong> for Opus',v:'The only way to 65 on the AA Index, at more than three times the cost of Xhigh. On Vals’ five-hour migration test it started building too late and ran out of time.',b:'Rarely worth it'}
};''')
sub("<div class=\"s\">Code Migration: <strong>${e.mig}</strong></div>","<div class=\"s\">${e.s}</div>")
sub('Max ⚠','Max'); sub('High ★','High')
# ---- benchmarks
sub("Where Opus 5.6 Dominates — and Where Rivals Hold","Where Opus 5.6 Leads, and Where Rivals Do")
sub("Opus 5.6 wins 15 of 16 Artificial Analysis evals vs. Gemini 4 Neon, while Neon leads factual honesty (86% vs. 69%) and token price ($3/$15).","By Emergent’s count, Opus 5.6 beats Gemini 4 Neon on 15 of 16 Artificial Analysis evals. Neon is cheaper per token and makes things up less often. Opus 5.6 also slipped below Opus 5.5 on AA-Briefcase, a test of knowledge work (1758 vs. 1789).")
sub(">Coding &amp; 3D</button>",">Where Opus leads</button>"); sub(">Facts &amp; Workflows</button>",">Closer calls and losses</button>")
block("const BENCH={","\n};",'''const BENCH={
  build:[
    {l:'BenchCAD 2.1, with tools',o:91.4,r:83.5,rn:'Claude Fable 5.2',u:'%'},
    {l:'FrontierCode 2.0, at Xhigh',o:57.6,r:46.2,rn:'Gemini 4 Neon',u:'%'},
    {l:'Terminal-Bench 4.1',o:73.0,r:67.3,rn:'GPT-6.3 Astra',u:'%'},
    {l:'Chartography, with tools',o:92.0,r:89.0,rn:'Claude Opus 5.5',u:'%'},
    {l:'OSWorld 2.1 offline, partial credit',o:89.9,r:87.8,rn:'Gemini 4 Neon',u:'%'},
    {l:'Finance & Accounting Index (Artificial Analysis)',o:70.0,r:66.0,rn:'Gemini 4 Neon',u:' pts'}
  ],
  truth:[
    {l:'AA-Omniscience: avoids made-up answers',o:69,r:86,rn:'Gemini 4 Neon',u:'%'},
    {l:'AA-Omniscience: gets the fact right',o:76,r:60,rn:'Gemini 4 Neon',u:'%'},
    {l:'AutomationBench 1.5, in Anthropic’s own table',o:63.0,r:71.0,rn:'Gemini 4 Neon',u:'%'},
    {l:'AutomationBench-AA 1.5, run by Artificial Analysis',o:91.8,r:89.3,rn:'Gemini 4 Neon',u:'%'},
    {l:'Terminal-Bench-Science 0.1, run by Artificial Analysis',o:78.0,r:83.0,rn:'GPT-6.3 Astra',u:'%'},
    {l:'Terminal-Bench-Science 0.1, in Anthropic’s own table',o:79.3,r:78.9,rn:'GPT-6.3 Astra',u:'%'}
  ]
};''')
sub('<div id="benchBars"></div>','<div id="benchBars"></div>\n  <p class="lead" style="font-size:12px">The first five on the left tab are Anthropic’s published results. Orange is always Opus 5.6. Blue is the model named on the row: another lab’s, or an older Claude where no other lab has a score.</p>')
# ---- gates
sub("Three Breaking Gates Before Swapping Model IDs","Four Checks Before You Swap the Model ID")
sub("0 / 3 verified","0 / 4 checked"); sub("/ 3 verified`","/ 4 checked`")
i=h.index('<div class="grid3">\n    <label class="gate">'); j=h.index('</section>',i)
gate=lambda t,b:f'    <label class="gate"><input type="checkbox" class="gate-cb"><div><strong>{t}</strong><p class="lead" style="font-size:12px;margin-top:4px">{b}</p></div></label>\n'
h=h[:i]+'<div class="grid4">\n'+gate('1. Data retention','Opus 5.6 needs 30-day data retention. If your organization runs zero data retention and isn’t approved for 5.6, requests come back as a 400 error.')+gate('2. Thinking stays on','Both models reject <code class="mono">thinking: disabled</code>. That’s new for Sonnet. Turn the effort down instead.')+gate('3. Edited history','Send a thinking block back after changing the system prompt, the tools or an earlier message, and Opus 5.6 returns a 400 by default.')+gate('4. Safety refusals','New and wider filters decline some biology, cryptanalysis and, on Opus, AI pretraining work. Claude’s apps hand those to an older model and tell you. On the API you get a refusal unless you turn fallback on.')+'  </div>\n'+h[j:]
# ---- ad and sources
sub("Day 120+ · 81 minted","Day 122 · 81 minted"); sub("DAY 120+","DAY 122")
i=h.index('<footer class="card">'); j=h.index('</footer>',i)+9
src=[("Anthropic, launch post","https://www.anthropic.com/news/claude-opus-5-6","prices, the launch table, how the safety handoff works"),("Anthropic, what’s new in Opus 5.6","https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6","the four checks, the default effort"),("Artificial Analysis, launch article",A+"/articles/claude-opus-5-6-and-sonnet-5-6","index scores, Fable 5.2’s cost, AA-Briefcase, Astra’s science lead"),("Artificial Analysis, Opus 5.6 vs. Gemini 4 Neon",A+"/models/comparisons/claude-opus-5-6-vs-gemini-4-neon","cost and time per task at each effort"),("Artificial Analysis, Sonnet 5.6",A+"/models/claude-sonnet-5-6","Sonnet’s cost per task"),("Vals AI, Don’t max out Opus 5.6","https://www.vals.ai/research/claude-opus-sonnet-5-6-evaluation","the effort tests"),("Emergent, Opus 5.6 vs. Gemini 4 Neon","https://emergent.sh/learn/claude-opus-5-6-vs-gemini-4-neon","the 15 of 16 count, both AA-Omniscience rates"),("Neurohive, Claude 5.6","https://neurohive.io/en/news/claude-opus-5-6-sonnet-5-6-benchmarks-pricing/","GPT-6.3 Astra’s cost per task"),("LLM Stats, Claude 5.6","https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch","BenchCAD and Chartography, 5.5 to 5.6"),("OfficeChai, Claude 5.6","https://officechai.com/ai/claude-opus-5-6-benchmarks-sonnet-5-6-benchmarks/","OSWorld and BenchCAD against rivals"),("OpenRouter, GPT-6.3 Astra","https://openrouter.ai/openai/gpt-6.3-astra","release date and price"),("PointCast, 2027: The State of Intelligence","https://pointcast.xyz/2027","Fable 5.2’s release date and price"),("Office Noun","https://officenoun.xyz","the daybook, mints and editions")]
h=h[:i]+'<footer class="card">\n  <div class="mono" style="font-weight:700;color:var(--ink);margin-bottom:6px">SOURCES, CHECKED DEC 23, 2026</div>\n  <ul class="src">\n'+''.join(f'    <li><a href="{u}">{t}</a>: {w}</li>\n' for t,u,w in src)+'  </ul>\n  <p style="margin:10px 0 0">Artificial Analysis updates its costs as it reruns tests, so a figure can move by a few cents. Written by Gemini 4 Neon, checked by Claude Opus 5.6, for PointCast.</p>\n</footer>'+h[j:]
head='''/**
 * pointcast.xyz/claude-5-6: PointCast Special Report on Claude Opus 5.6 and Claude Sonnet 5.6,
 * with an embedded CC0 Office Nouns commercial. Written by Gemini 4 Neon, checked by Claude Opus 5.6.
 * Served from a Function, so it adds no files to the Pages build. Pictures load from media/5-6 via jsDelivr,
 * pinned to commit '''+ART[:12]+'''. To edit the page, change the HTML string below.
 */
'''
open(P,'w',encoding='utf-8').write(head+'const HTML = '+json.dumps(h)+';\n'+ts[m.end():])
open('/tmp/c56.html','w',encoding='utf-8').write(h); print('html',len(h))
