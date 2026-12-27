import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('notyet','a letter that waits','A letter with a wax seal that can’t be opened before its time. The lock is a paper one, and the page says so',
 'An envelope on a dark table, sealed with thick red wax that has a star pressed into it.',
 {'':('a letter that waits','write a few words, press the wax, and say when. it stays shut until then.'),'you/':('don’t open this yet','somebody sealed it for you. it opens when it’s time.')},
 mine=[('>enable shake<','>shake it<'),('sealed. the link waits. the video shows the letter now.','sealed. the link waits. the video doesn\\\'t.'),
  ('shake.hidden=!!mode||!window.DeviceMotionEvent||','shake.hidden=!!mode||!window.DeviceMotionEvent||!matchMedia(\'(pointer:coarse)\').matches||')])
