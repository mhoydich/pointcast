import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('glass','break the glass','A small red box on a wall with one thing behind the glass, sent today for some other day: in case of monday, in case nobody texts back. They leave it whole until they need it. Then a hammer, a crack from exactly where they hit, and the pane comes down. Broken or whole is remembered on that phone only, and there is always a new pane',
 'Behind the glass of a red box on a wall, a small dog is asleep. A hammer hangs next to it on a chain.',
 {'':('in case of a bad day','a small red box for somebody. they break the glass when they need it.'),'you/':('in case you need it','somebody hung a small red box here for you. don’t break it yet.')},
 mine=[# the front door's own check decides first, and the answer is who to call
  ("return window.CARE?.careful?.(text)||/danger|","return !!window.CARE?.(text)?.lang||/danger|"),("|abuse|todie|feellikedying","|abuse|feellikedying"),
  ("""if(b)I.textContent="if someone’s in immediate danger, call local emergency services. otherwise, reach out to someone you trust.\"""","""if(b){
let a=[['988','tel:988'],['988','sms:988'],['findahelpline.com','https://findahelpline.com']].map(([s,h])=>Object.assign(document.createElement('a'),{textContent:s,href:h,style:'text-decoration:underline;padding:0'}))
I.replaceChildren('this one needs a person, not a box. in the us you can call ',a[0],' or text ',a[1],' at any hour, about yourself or somebody else. anywhere else, ',a[2],' has a number near you. if somebody’s in danger right now, call emergency services.')
}""")],extra=['/hi/care.js'])
