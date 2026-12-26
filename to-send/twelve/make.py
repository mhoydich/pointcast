import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build
build('twelve','the year in twelve','Twelve small things from a year on the paper strip of a music box, to send somebody',
 'A wooden music box with a paper strip running through it. On the strip, a small picture and a few words for each month.',
 {'':('the year in twelve','twelve small things from the year, on a paper strip that plays. pull it through, then make yours.'),'you/':('somebody’s year, in twelve','it’s on a paper strip, and it plays. turn the crank.')})
exec(open('/home/claude/work/twelve/pictures.py').read())
