import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('putt','one hole of crazy golf','One hole of crazy golf, by text message. Somebody builds a hole for one person with a windmill, planks, a hump, sand, a pond, a pipe, a rubber post and a cat, and has to get it in themselves before they can send it, which is what par is. Then the other one plays it, and the round goes back stroke by stroke with a hole built in return. Every stroke is an angle and a strength in the link, and the ball rolls in whole numbers so it does the same on every phone',
 'A crazy golf hole from above: a plank, a striped windmill, a pond with a lily pad, sand, and a ball on its way to the cup.',
 {'':('crazy golf, by text','build one hole for one person. you have to get it in first.'),'you/':('there’s a golf hole for you','somebody built it, and somebody had to get it in first. par’s on the card.')},
 # the thing to do next is the yellow one, and an instruction somebody would say out loud
 mine=[('e.textContent=s;e.onclick=f;N.append(e);return e','e.textContent=s;e.onclick=f;/^send (it|sc)/.test(s)?N.prepend(e):N.append(e);return e'),
       ("'pull down from mid-course to aim up'","'pull back from the middle and let go'")])
