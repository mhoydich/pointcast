# Hand

Put your hand on a cave wall for three breaths, find it again 67,800 years later, and send it to somebody at its real size.

A room nobody has built yet. These are the designer’s own notes from December 28, 2026, unedited except for file paths. Start at [the overview](README.md).

![Hand, drawn as a study](hand/storyboard.jpg)

## The one thing you do

Put your hand on the wall and keep it there for three breaths.

## What happens

1. 0:00 Nearly black, with a hint of rock and an ember low on the right. “It’s dark in here. Tap for a light.” The tap lights the wick. It also lets the phone make sound and keeps the screen awake, because a finger that’s still held down doesn’t count as a tap.
2. 0:03 The wick catches, and a pale, uneven limestone wall fills the screen at its real size. “Put your hand on the wall.” If nothing happens for seven seconds: “As many fingers as you like.”
3. 0:08 Fingers land. The words jump to the top, out from under the hand. The shadow of a hand closes round the real fingers, and the sound goes close and dry. “Keep it there, and breathe out.”
4. 0:10 to 0:37 Three slow breaths, about six seconds out and three in. Each one blows red paint from a different side, mist first and then drops, and it comes up between your real fingers. “And again.” On the third: “That’s red earth, water and a breath.”
5. 0:38 “Now take it away.” You lift, and your hand’s still there in bare stone, same place, same size. “There you are.” That’s the first surprise. If the code isn’t sure which hand it was, one small button shows for four seconds, “That’s my other hand”, and it turns the hand over. Lift early and you get a fainter hand. Nothing’s wrong.
6. 0:46 The picture draws back to show the whole hand, because a grown one doesn’t fit on a phone. “And a flame, so you could see it.” That’s earth, water, air and fire, all needed to make one thing, and nobody’s said the word element. Then the wick goes blue and goes out.
7. 0:56 Black. “Now it’s dark for 67,800 years.” Three drips, each with a longer echo. With the sound off, each drip is one small glint falling.
8. 1:08 A cool, steady white light comes in from one side, a little shaky. “Somebody’s come in with a phone.”
9. 1:15 It slides along the wall, and there are hands everywhere: big, small, red, brown, a few yellow and black. “You’ve had company.”
10. 1:27 It goes past yours, stops, and comes back. “There you are.” There’s something glassy over the paint now. “The rain’s put a skin of stone on it.”
11. 1:38 The light backs away until you’re one hand among all of them. “Nobody knows why you did it.” Two buttons: Send it to somebody, Again. The light’s yours to move for as long as you like.
12. If somebody sent you one, it takes about 45 seconds: dark, tap for a light, and there’s already a hand on the wall. It comes in to its real size, you put yours on it, three breaths, and what’s left bare is both of you.

## What it looks like

One wall, seen straight on, filling the phone. No horizon, no furniture, and the flame itself is never on screen, only its light. The stone is cream limestone with fine grain, small pits and a ledge or two. The lamp sits just off the lower right, so the light rakes across, throws a small shadow behind every bump, and falls from amber to near black at the top. The paint is iron red, thick at the edge of the hand and speckled further out, and the bare hand glows pale inside it. Your real hand blocks the lamp, so while you hold it there the drawn shadow meets your real fingers and the only bright parts are the gaps between them, going red.

The camera has three distances and no tricks: real size, the whole hand, everybody. The time jump is told by light alone. Before, it’s a warm flame that moves a little. After, it’s a cool, steady phone light with a hard falloff, and the same wall has gone gray, damp and glassy, with about 170 made-up hands coming up at the edge of the circle. The last picture is your red hand in the middle of all the others.

The words are one line at the lower left in the Seven Shrines type, and at the top while a hand’s down. With a mouse, the shadow of a hand follows the pointer and you press and hold. With a keyboard, arrows move it and space holds it. Anybody who can’t hold can tap once, and the hand stays by itself. On a desktop you see the whole hand and more wall. With reduced motion the lamp’s steady, and the camera moves become fades.

I built a test page and took real frames of it. The ten in order are the picture above. The code is in [hand/](hand/).

## What it sounds like

Everything’s made in Web Audio, no recordings. I haven’t built any of it, so this is a plan.

The cave: almost nothing. A drip every several seconds, a short falling tone between about 500 and 940 Hz, in a long dark echo, and the small flutter of a lamp.

Hand on: a soft pat, then the echo pulls in until the room’s close and dry, the way it is when you lean your face near a wall.

A breath: air through pressed lips. It’s noise in two bands, near 700 and 1,900 Hz, fluttering about 24 times a second, with tiny ticks for the drops of paint. One number drives the sound and the paint, so they can’t drift apart. A quiet breath in between each one tells you when to breathe without anybody saying so.

Under each breath, a low hum adds one note: root, fifth, octave. It’s built mostly from harmonics above 200 Hz so a phone speaker can carry it. A smaller hand hums higher. When you lift, the cave opens out again and your chord hangs in it.

The dark: only drips, each with a longer echo than the last. The echo’s made of eight short delays feeding each other, so its length can change while it’s playing.

The phone light: every hand it crosses hums its own note, so moving the light plays the wall. When it finds yours, your own chord comes back, and with the sound on that’s how you know it’s you before you’ve read a word. If somebody’s put their hand on yours, you hear both chords.

## How it ends

The light goes past you, stops, and comes back. “There you are.” It’s the same line you got when you took your hand away, but now it’s somebody else finding you. “The rain’s put a skin of stone on it.” Then the light backs off until you’re one hand among all of them. “Nobody knows why you did it.”

That’s the turn. Everybody looks at old hands and wonders why they did it. For a minute the hand is yours, and you’re the one they’re wondering about. It’s a room about prayer that never says the word and doesn’t answer the question.

It doesn’t shut the door. The light’s yours to move, your hand stays on the wall until you leave, and there are two buttons: Send it to somebody, Again.

For two people the ending is the last breath and the lift: “The bare part is both of you.”

## Every line it says

- It’s dark in here. Tap for a light.
- (with a mouse) It’s dark in here. Click for a light.
- Put your hand on the wall.
- (after seven quiet seconds) As many fingers as you like.
- (if one finger lands) One’s fine.
- Keep it there, and breathe out.
- And again.
- That’s red earth, water and a breath.
- Now take it away.
- (if they lift before the first breath) Not yet. It needs a breath.
- (if they only tapped, the hand stays by itself) Tap again to take it away.
- There you are.
- (small button, only when the code isn’t sure) That’s my other hand
- And a flame, so you could see it.
- Now it’s dark for 67,800 years.
- Somebody’s come in with a phone.
- You’ve had company.
- There you are.
- The rain’s put a skin of stone on it.
- Nobody knows why you did it.
- (a moment later) You can move the light.
- (buttons) Send it to somebody. Again.
- (after it’s sent) They’ll know whose it is.
- (the friend) Somebody’s lent you a hand.
- (the friend) They put it there on Monday.
- (the friend, only on a phone whose size we know) That’s how big it is.
- (the friend) Put yours on it.
- (the friend) Keep it there, and breathe out.
- (the friend) That’s soot, water and a breath.
- (the friend) The bare part is both of you.
- (the friend’s buttons) Send it back. Keep a picture. Do one of your own.
- (when it comes back) They put their hand on yours.
- (page description) Put your hand on a cave wall and breathe out. It stays.
- (title on a sent link) Put your hand here.
- (no WebGL2) This picture needs a newer browser. The idea doesn’t: draw round somebody’s hand, and put the date on it.

## The About panel

A mouthful of red earth

Mix red earth with water, put a hand on the rock, and blow. It’s been done on every continent where there are people. Somebody who tried it for a medical journal in 1982 says milk works as well as water, and tastes better.

The oldest one with a date is on Muna, an island in Indonesia. It’s at least 67,800 years old. Water had left a skin of stone over the paint, with a little uranium in it. Uranium turns into thorium at a steady rate, so the skin’s a clock.

Nobody knows what that one was for. In the 1960s two painters in northern Australia signed a wall with theirs. If you knew somebody, you could often tell it was them by the shape.

The real one: draw round somebody’s hand, and put the date on it.

The other hands on this wall are made up. Yours is your own fingertips and a good guess at the rest. It can’t hear you breathe. Nothing’s kept here. If you send it, the link holds where your fingertips were and the date, after a # sign, so neither reaches our server.

Sources: Griffith University, January 2026. Medical History, 1982. University of Western Australia, April 2021.

(With a mouse or keyboard, the second sentence of the small print is “With a mouse, so is yours.”)

## Sending it

What they send: one link, through the phone’s own share sheet. After the # are their fingertips to the nearest millimeter, the color of the paint and the day, about 20 characters. The preview is one fixed picture for everybody, a bare hand in red, titled “Put your hand here.” It can’t show their own hand, because the part after the # never reaches a server.

What the friend sees: the same dark and the same tap for a light, but there’s already a hand on the wall. “Somebody’s lent you a hand.” “They put it there on Monday.” The picture comes in to real size. “That’s how big it is.” “Put yours on it.” So their hand lies on the glass exactly where the other hand lay.

Three breaths, this time soot, in a coat about a third as thick, so the first hand still shows through. They lift. Bare stone is left only where both hands were. Red shows where the friend’s hand covered the sender’s paint. The rest of the sender’s hand stays as a darker ghost round it. “The bare part is both of you.” A child’s hand in a grown-up’s comes out as a small hand inside a big one. That’s the last frame above, and it’s the best picture in the room.

They can send it back, and the first person gets “They put their hand on yours.” It stops at two hands, so it can’t turn into a chain letter. Keep the link, and in ten years it’s still the size that hand was, with the date.

## Why it isn’t one we have

The act is new here. Nothing in the prayer rooms asks you to lay a hand on something and leave it there, and I found no room that uses rock art, paint, ochre or true life size. The folder /pray/hand/ is free (it’s a 404 today).

The near ones: Elemental Shrine is four switches with names on them, and here all four elements are needed to make one mark and none is ever labeled. Five stones, a draft in the project folder, is a stack of element shapes on a beach. Write burns a mark away, and this one stays. The breathing rooms give you a circle to follow, and here the breath is what throws the paint. The candle and fire rooms show you a flame, and here you never see it, only what it lights. Outside the prayer rooms, Squeeze sends the rhythm of one finger on a drawn fingerprint, and Shadows makes hand-shadow animals. I looked at both live, and they don’t look or feel like this.

It also doesn’t look like its neighbors. Wait and Ask are dark stone. This is a pale wall and red paint, very close up.

One search turned up no web piece quite like it. The nearest were art installations about hands on screens.

## What’s true, and where that comes from

- The oldest dated cave art published so far is a hand stencil on Muna, off Sulawesi in Indonesia, dated to a minimum of 67,800 years ago from tiny mineral deposits. People went on painting in that cave for at least 35,000 years.
  Source: Griffith University release, January 2026, https://www.eurekalert.org/news-releases/1112900 (read through a page-reading tool). The Nature paper itself wasn’t opened. Check nobody’s found an older one before this goes live.
- What was dated was the calcium carbonate that formed on top of the paint, so the hand is at least that old. The red is an iron oxide. What it was for is only guessed at.
  Source: National Geographic, https://www.nationalgeographic.com/history/article/worlds-oldest-rock-art-indonesia-hand-stencil (read through a page-reading tool)
- Rain picks up carbon dioxide in the soil, turns weakly acid, dissolves limestone on the way down, and leaves calcium carbonate behind when it runs over a cave wall. That’s the skin of stone.
  Source: Wikipedia, Speleothem and Flowstone, https://en.wikipedia.org/wiki/Speleothem and https://en.wikipedia.org/wiki/Flowstone (read through a page-reading tool)
- Uranium dissolves in water a little and thorium hardly at all, so new cave stone starts with uranium and almost no thorium. The thorium grows back at a known rate. It works to a bit over 500,000 years.
  Source: Wikipedia, Uranium–thorium dating (read through a page-reading tool)
- The Indonesian stencils were made by blowing pigment over hands placed against the cave wall.
  Source: AP on PBS News, January 21, 2026, https://www.pbs.org/newshour/arts/these-handprints-may-be-the-oldest-cave-art-found-yet (read through a page-reading tool)
- The recipe works. Red ochre with water or with milk, held in the mouth and blown through tightly pressed, vibrating lips, made acceptable hand pictures. There was no noticeable difference in use between milk and water, though milk gave “a more bearable taste”. A reed gave the best pictures.
  Source: Wildgoose, Hadingham and Hooper, Medical History, 1982, 26:205-207, https://doi.org/10.1017/S0025727300041193 (all three pages read)
- Hand stencils and prints are found on every continent where people live.
  Source: Gunn, Rock Art Research, 2026, abstract only, https://rockartresearch.com/index.php/rock/article/view/723
- In parts of Australia this is a living custom, and somebody who made a hand stencil could often be identified by the hand’s shape. That’s why sending yours to somebody who knows you makes sense.
  Source: Goldhahn and Taçon, University of Western Australia, April 2021, https://www.uwa.edu.au/news/Article/2021/April/How-Aboriginal-rock-art-can-live-on-even-when-gone (read through a page-reading tool; “living custom” is my reading of this and the next source)
- In the wet season of 1963–64 two painters in Kakadu, northern Australia, signed a wall of new paintings with their hand stencils.
  Source: Goldhahn, May and Lee, Aboriginal History, volume 47, ANU Press, https://press-files.anu.edu.au/downloads/press/n12954/html/01_goldhahn_et_al.xhtml?page=5 (read through a page-reading tool)
- About three in four old hand stencils in France and Spain are left hands, 77% of about 350. So most of the made-up hands on this wall are left hands too.
  Source: Stonepages, October 13, 2003, https://www.stonepages.com/news/archives/000361.html (second hand; the study by Faurie and Raymond wasn’t opened)
- A fat lamp gives about as much light as a candle, reaches up to three meters, and burns for well over an hour. That sets how dark this room is.
  Source: ScienceDaily on a 2021 PLOS ONE study, https://www.sciencedaily.com/releases/2021/06/210616143034.htm (read through a page-reading tool)
- Up to a quarter of the hand stencils in five Spanish caves are child-sized, so there are children’s hands on the wall.
  Source: History.com on a 2022 study, https://www.history.com/articles/prehistoric-cave-art-children (read through a page-reading tool)
- Real size is possible on a phone. An iPhone 15 screen is 2556 by 1179 at 460 pixels an inch, so 6.04 CSS pixels to a millimeter and a piece of wall 65 by 141 mm.
  Source: Apple, https://support.apple.com/en-us/111831, and my arithmetic
- Not known, and not claimed in the room: whether the Muna hand was blown by mouth or through a tube, whether it needed a lamp, and what it meant.
  Source: None of the sources above settle it

## The hard parts

- A hand from fingertips. A flat grown hand doesn’t fit on a phone: of 4,000 made-up hands laid on iPhone 15 glass, only 15 in 100 landed all five tips, so expect three or four. The code tries both sides and every likely set of fingers, finds the size, turn and place that fit best in about a quarter of a millisecond, then puts each drawn tip exactly where the real one was. A finger that should have touched and didn’t is left out. One that fell off the edge is drawn where it has to be. It got left or right correct for 100, 97, 89 and 85 in 100 with five, four, three and two fingers down. It’s unsure about 30 times in 100, which is when “That’s my other hand” shows, and it’s sure and wrong about 2 in 100. Those hands follow my own guesses about hands, so the first job is ten real ones.
- Many fingers at once. The Seven Shrines code follows one finger, so this room needs its own list of touches. From searches, not tested: on an iPhone a sixth touch, such as a palm, can cancel all of them, so a cancel has to mean “still there” and only a real lift means “gone”. Some Android phones read three still fingers as a screenshot, so one finger must always be enough. Turn off text selection and the long-press menu on the picture.
- Starting the sound. For touch, browsers count the lift and not the press, so a first touch that’s held would be silent for 30 seconds. That’s the reason for the opening tap, and it’s also how the fire gets in.
- Paint, in WebGL2. Each breath is 90 small steps of mist plus up to 230 drops a step, kept off by the shape of the hand as seen from beside the mouth, so every breath leaves a slightly different edge, as a real one would. Ordinary blending does the layering. The second person’s coat has to be thin, about a third. At full strength the first hand vanished in my test.
- The wall and the lights. The stone’s bumps are worked out once at the start. After that it’s one lamp and one phone light, each with a short shadow search. In headless Chrome on an M4 Mac at 786 by 1704, that’s 0.55 ms a frame by lamp, 0.40 ms by phone light and 0.20 ms for a step of paint. The other 170 hands are drawn once, in about 85 ms, hidden by the dark.
- Memory. My test page holds about 83 MB of textures, which is too much for older phones. Smaller stone textures, 8-bit paint and a two-channel crowd bring it to about 23 MB on paper. I haven’t tried it.
- Real size. A browser won’t say how big its screen is. Recent iPhones can go in a short table by screen size. Other phones will be out by up to about a tenth, from memory and not checked. Leave out “That’s how big it is.” when the phone isn’t in the table.
- Steady and calm. Keep the lamp’s flicker slower than three a second and under a tenth of its brightness. Never leave the dark part empty: the line stays up and the drips glint, or with the sound off it looks broken.
- The rule about no people in the art. Nobody’s drawn here. A stencil is where a hand wasn’t painted, and it’s the visitor’s own. It’s still the closest this comes to the line, so it’s the owner’s call.
- Respect. Hand stencils are family to some people alive today. So copy no real wall, use no animals, narrowed fingers or missing fingers, claim no meaning, and don’t print the two Australian painters’ names on the page.
- Privacy. Hand measurements count as biometrics in at least one US law. Illinois lists “scan of hand or face geometry”, though I read that in a search result and not at the statute. So the fingertips stay after the #, and are never sent or counted. The three prayer pages I fetched load no outside counters. This one shouldn’t either.
- Fitting the place. It needs its own ending, because the shared one is hard-wired to the seven and would offer Wait next. My test code for the wall, paint, hands and lights is 31 KB before shrinking. With the shared frame, the scene, words and sound I’d expect 75 to 80 KB. Leave the microphone out of the first version, since it adds a permission box and the room works without it.
- Not tried at all: a real hand, a real phone, Safari, and any sound. The pictures are from Chrome on a Mac, posed with made-up fingertips.

## What it beat

- Under the floor: at night the sun’s under your feet, so point the phone at the floor and find it, straight through the ground, with everybody it’s shining on. Set aside because it needs a permission box, compasses are poor indoors, and some faiths say not to bow to the sun.
- Touch wood: the end of a log at its real size, one ring a year. Put a finger on a year somebody was here, because that ring’s made from that year’s air, then send them the year. (Rings taking carbon straight from the air: Turney and others, Scientific Reports, 2018, seen in a search and not opened.)
- First rain: hold one drop, let go, and watch it land on dry ground, slowed right down. The fizz it makes may be how the smell of rain gets into the air. (MIT, January 2015, https://news.mit.edu/2015/rainfall-can-release-aerosols-0114.)
