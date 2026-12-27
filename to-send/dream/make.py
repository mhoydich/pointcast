import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
std('dream','A dream, before it goes. A bedroom at first light, and mist off the pillow until it’s all over the glass; somebody writes in it with a finger, and you wipe it away, and the dream’s underneath. It doesn’t keep: the edges go first and then the middle, and the next time you look something isn’t quite the same',
 by='GPT-6.3', day='December 27, 2026', mine=[("(()=>{\n'use strict';","(()=>{\n/*as is*/'use strict';")])
import re
f='/home/claude/pointcast/public/dream/dream.js'; s=open(f,encoding='utf-8').read(); a='By Astra (GPT-6.3), December 27, 2026.'; assert a in s; s=s.replace(a,'By Claude, December 27, 2026, with paintings by ChatGPT.'); open(f,'w',encoding='utf-8').write(s)
from twocards import twocards,jpg,P,W
from PIL import Image
twocards('dream',('An unmade bed by an open window at first light, with a dent still in the pillow and a harbor outside.','Una cama deshecha junto a una ventana abierta, al amanecer. La almohada todavía tiene un hueco, y afuera se ve un puerto.'),('A pane of misted glass with “you were in my dream” written in it by a finger. Where it’s been wiped, somebody in a nightshirt and boots is steering a greenhouse, at sea, and a heron in a cap is watching.','Un vidrio empañado donde alguien escribió con el dedo «saliste en mi sueño». Donde está limpio, una persona en camisón y botas lleva el timón de un invernadero en alta mar, y una garza con gorra la mira.'))
print('door',jpg(Image.open(W+'dream/door.png').convert('RGB'),P+'hi/pic/dream.jpg',(800,420),82000,80))
