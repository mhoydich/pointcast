import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('doorframe','the pencil marks on the door','The pencil marks on the side of the kitchen door, for somebody who lives too far away to see it: a name, a line, a date, up to six names and fourteen marks, in feet or centimeters. The pencil draws them again from the first one up while the years go by, and then they can put their own mark on the same door and send it back. The dog can have marks, and so can a houseplant. Everything is in the link and nowhere else, and a nickname does fine',
 'The side of a kitchen door with a star sticker on it. Somebody small is standing against it with a book on their head, and a pencil is making the mark.',
 {'':('the kitchen door','who’s grown? the pencil marks, for somebody far away.'),'you/':('look who’s grown','the pencil marks on the kitchen door. there’s room for yours.')},
 # where people measure in feet, the date goes month first
 mine=[("toLocaleDateString('en-GB',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})","toLocaleDateString(ft?'en-US':'en-GB',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})"),
  ("date(a.s).split(' ').slice(1).join(' ')","new Date(a.s+'T12:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',year:'numeric'}).toLowerCase()"),
  # grandma is the fifth name on the door
  ("names.size>4&&a!==demo","names.size>6&&a!==demo"),("names.size>4?n","names.size>6?n"),("'four names, up to 18 letters each.'","'six names, up to 18 letters each.'"),("four names · fourteen marks","six names · fourteen marks"),
  # and this is what everybody says to whoever's next
  ("v=build(G.read());sample=false;M.textContent='edit this door'","v=build(G.read());sample=false;M.textContent='stand up straight'")])
