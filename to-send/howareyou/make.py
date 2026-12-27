import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('howareyou','how are you, on instruments','How are you, answered on an instrument panel: six dials out of twenty-four, from patience and social battery to laundry, hope and room for pie. One person sets theirs and sends it. The other throws the switch, watches the needles come up, sets their own, and the two panels go side by side with a green lamp wherever they agree. Which six somebody picked stays on their phone. If a line says somebody may not be safe, it shows who to call',
 'An old instrument panel with a brass plate that says how are you. Patience is at four out of ten and social battery at six.',
 {'':('how are you?','six dials. a low one’s allowed. set yours and send it.'),'you/':('how are you, on instruments','somebody set theirs. throw the switch, then set yours.')},
 mine=[('<div id="say" role="status"></div>','<div id="say" role="status"></div>\n<div id="care" role="status" hidden=""></div>'),
  ('width:min(52%,76dvh)','width:min(52%,68dvh)'),
  ('#say{margin:6px}','#say{margin:6px}\n#care{background:#243a46;border-radius:14px;padding:9px 12px;margin:6px 4px;font-size:17px}\n#care a{padding:0;text-decoration:underline}'),
  # a line that says somebody may not be safe gets a number, and the friend is told to call. sending it stays possible: telling a friend is good
  ("if(Y.textContent!=(bad||s))Y.textContent=bad||s\n","""if(Y.textContent!=(bad||s))Y.textContent=bad||s
let me=!!window.CARE?.(mine[1])?.lang&&mode>1,you=!!mode&&[first,second].some(p=>p&&window.CARE?.(p[1])?.lang),e=$('#care'),k=you?'you':me?'me':''
e.hidden=!k;V.hidden=me||you
if(k&&e.dataset.k!=k){
let [a,b,l]=[['988','tel:988'],['988','sms:988'],['findahelpline.com','https://findahelpline.com']].map(([s,h])=>Object.assign(document.createElement('a'),{textContent:s,href:h}))
e.replaceChildren(you?'call them now, and ask them straight out how bad it is. in the us either of you can call ':'it’s good that you’re telling somebody. send it. and in the us you can call ',a,' or text ',b,' at any hour. anywhere else, ',l,' has a number near you.')
}
e.dataset.k=k
""")],extra=['/hi/care.js'])
