(function () {
  // mark: the red pencil, drawn over the first try. Numbers are in a 780 by 1248 box, the size of the pictures.
  var JOBS = [
    { k: 'light', name: 'Hold it up to the light', url: '/nouns-money/light/', what: 'A banknote with six things hidden in the paper.',
      note: 'Everything that’s hidden works. But it’s cream on cream and nothing leads. Stand it up, lay it on something dark, and give it a color you could see from across a room.',
      a: 'A small pale banknote lying sideways on a cream page', b: 'The same note standing upright on dark blue leather, with a coffee bean Noun and a big green 2027',
      mark: ['M92 372C190 300 610 308 706 380 784 440 772 712 690 770 590 838 176 828 74 760 -4 694 10 440 118 354', 'M392 980C388 930 394 890 390 854M390 854C376 876 362 890 346 902M390 854C404 874 420 890 438 900'] },
    { k: 'eight', name: 'It takes eight', url: '/eight/', what: 'Eight phones, one song. Each phone plays a part.',
      note: 'The list of players is the best first screen of the lot. The instruments look like cartoons, though. Make them like the plates in an old instrument catalog, and half as big again.',
      a: 'A small Noun beside a cartoon French horn with thick outlines', b: 'A larger Noun above a finely painted brass French horn',
      mark: ['M430 420C500 350 720 350 758 470 792 590 740 760 600 768 460 774 396 690 398 570 400 480 452 412 520 392'] },
    { k: 'hold', name: 'One you can hold', url: '/hold/', what: 'Every Office Noun, ready for a 3D printer.',
      note: 'He looks like a plaque. Cut him out round his own outline and stand him on a windowsill. And he falls over: we did the sums, and somebody closing a drawer would do it. Lean him forward a little.',
      a: 'A Noun in relief against a square gray slab', b: 'The same Noun cut out round his own outline, standing on a small foot on a sunny windowsill',
      mark: ['M150 330C280 288 520 312 596 370 646 430 646 800 612 852 556 930 236 950 160 900 100 840 108 430 196 312'] },
    { k: 'desks', name: 'What was on the desk', url: 'https://officenoun.xyz/paper/desks/', what: 'Eight hundred desks in old photographs, 1900 to now.',
      note: 'The numbers are right. The snapshots aren’t, and they were our idea. Use one real photograph for each decade, with nobody sitting there, and line up the desks.',
      a: 'Tiny snapshots scattered on a brown rectangle', b: 'A photograph of a president’s desk in 1946 with an empty chair, and small labels pointing at the telephone, the ashtray and the water carafe',
      mark: ['M70 540C240 660 480 860 712 1030', 'M700 520C520 690 280 880 92 1040'] },
    { k: 'pop', name: 'A pop-up book of one year', url: '/pop-up/', what: 'Paper that really folds, and a card you can print.',
      note: 'This is wonderful. Come closer: the book is a quarter of the screen and the rest is tablecloth. And put one small Noun in the snow, in front of the church.',
      a: 'A pop-up winter town, small in the middle of a large tablecloth', b: 'The same town filling the screen, with fireworks, 2027, and a Noun standing in the snow',
      mark: ['M30 420C160 330 620 326 748 420 800 500 790 700 730 764 600 830 180 836 52 770 -14 690 -10 500 60 402', 'M390 100V270M390 270C372 246 356 232 340 222M390 270C406 248 424 232 440 224', 'M390 1046V884M390 884C372 908 358 922 342 932M390 884C406 906 422 922 440 930'] },
    { k: 'point', name: 'One point', url: '/one-point/', what: 'One real pickleball point, fourteen shots, in 3D.',
      note: 'The sentences are just right. But the court’s floating in gray, so give it somewhere to be: by the beach, late in the afternoon. And make the ball big enough to follow on a phone.',
      a: 'A court floating in pale gray, with a big card standing in the middle of it', b: 'The same court beside a beach, with palm trees, long shadows, and a bright ball leaving a red trail',
      mark: ['M96 110C240 50 560 52 694 124 744 196 704 322 562 350 380 380 164 360 92 292 50 232 62 152 136 96', 'M420 590C484 552 592 564 614 610 636 680 622 772 570 796 500 814 430 802 410 750 398 690 400 630 452 576'] },
    { k: 'glide', name: 'Glide', url: '/glide/', what: 'You’re a gull over El Segundo, in the light outside right now.',
      note: 'It’s beautiful at every hour of the day. But it says pelicans and there aren’t any. Don’t tell us about a thing until we can see it. And give that sea some surf.',
      a: 'A dark bird over a smooth evening sea, with a caption about pelicans', b: 'A white gull over rolling lines of surf, with seven pelicans flying in a line below',
      mark: ['M214 50C290 10 520 12 578 66 612 120 594 220 540 248 440 276 262 270 214 228 176 176 186 78 252 40', 'M560 300C610 390 560 450 470 490M470 490C496 468 506 448 508 426M470 490C496 490 518 496 536 506'] },
    { k: 'lw', name: 'The long way to midnight', url: '/long-way/', what: 'One marble sets off a whole office. It ends on a gong.',
      note: 'The gong is struck at 88 seconds exactly, and we believed the mug. But on a phone it’s cut in half right when it’s struck. End on the gong, all of it, with January 1 beside it.',
      a: 'A brass gong cut off by the right edge of the picture', b: 'The whole gong in its frame, with a calendar turned to January 1, 2027',
      mark: ['M560 250C640 230 730 236 776 262M560 250C470 330 450 760 540 850 610 900 720 890 776 860'] },
    { k: 'breath', name: 'One breath, eight ways', url: '/one-breath/', what: 'A frog takes one slow breath, and what he’s made of keeps changing.',
      note: 'He’s small in a big sheet of paper, and he jumps every time he turns into something else. Come closer. Then keep his eyes on the same spot the whole way through, so it’s one frog changing and not eight taking turns.',
      a: 'A small frog with his arms up, drawn in ink in the middle of a big sheet of paper', b: 'The same frog, much closer, made of wool felt on rough linen, with his hands together',
      mark: ['M212 556C292 466 500 458 566 544 624 646 610 828 528 882 430 934 270 928 208 856 150 768 150 638 246 526'] },
    { k: 'blue', name: 'The blue', url: '/the-blue/', what: 'A butterfly the size of your thumbnail, and the one plant it needs. They live on the dunes by our airport.',
      note: 'The butterfly’s right. The flower is a ball with a picture of flowers wrapped round it. Make it out of real little flowers, six petals each, with the pink tips on threads. Then put the bushes down on the sand, because they’re floating.',
      a: 'A blue butterfly on a smooth pink ball with flowers printed on it', b: 'The same butterfly with its wings open, on a flower made of a hundred small pale petals with pink tips, over real leaves',
      mark: ['M30 770C120 640 470 634 566 762 650 900 610 1130 470 1202 330 1256 96 1236 24 1130 -34 1010 -24 860 70 734'] }
  ];
  // The next night: the pictures that show up under a link, and what a second AI said about them.
  var CARDS = [
    { k: 'c-point', name: 'One point', url: '/one-point/', what: 'One real pickleball point, in 3D.', says: [
      ['In line for coffee', 'I skip it. This doesn’t give me a reason to want the game.'],
      ['As an art director', 'An enormous yellow ball is arriving at face height. The paddle enters from the bottom, visibly too far left.'],
      ['In line again, with the new one', 'I tap, mostly to see whether I’m slower than I think.']],
      a: 'Four characters on a pickleball court, seen from above', b: 'A pickleball filling the right side of the picture, the player who hit it, and a paddle that’s late. You have 0.52 seconds.' },
    { k: 'c-lw', name: 'The long way to midnight', url: '/long-way/', what: 'One marble, one office, one gong.', says: [
      ['As an art director', 'The gong promises an ending, but the marble gets lost.'],
      ['In line, with our first new one', 'Looks like an escape-room puzzle, possibly something about nuclear war.'],
      ['In line, with our second', 'I tap. I want to see how the marble gets all the way to the gong.']],
      a: 'A gong and a calendar, with the title running across the calendar', b: 'A long desk at night with a marble at the near end, a row of binders, and a gong at the far end. One marble. One gong. 88 seconds.' },
    { k: 'c-eight', name: 'It takes eight', url: '/eight/', what: 'Eight phones, one song.', says: [
      ['In line for coffee', 'Clever, but no tap right now. I’m by myself.'],
      ['As an art director', 'Eight phones form a tight sunburst on a dark wooden table. Screen light illuminates the wood; the room stays dark.'],
      ['At a party, six around the table', 'Wait, I think we can make an orchestra with our phones. Open this.']],
      a: 'Eight narrow colored columns with small type', b: 'Eight phones in a ring on a wooden table, joined by threads of light. Put your phones down. They’ll play.' },
    { k: 'c-hold', name: 'One you can hold', url: '/hold/', what: 'A little character for your birthday, to print.', says: [
      ['In line for coffee', '“Office Noun” means absolutely nothing to me, so no.'],
      ['As an art director', 'One coffee-cup character, red glasses facing us. A plain coin beside its foot establishes size.'],
      ['Two days after getting a printer', 'I’d tap. But the coin makes me wonder if someone’s selling me something.'],
      ['So', 'It’s a pencil now.']],
      a: 'A printed character with two smaller pieces and four lines of small type', b: 'A coffee mug in red glasses and a suit on a windowsill, with a pencil in front of him. New 3D printer? Start with him.' }
  ];
  var main = document.getElementById('jobs'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function pic(j, n) { return '<img src="img/' + j.k + '-' + n + '.webp" alt="' + (n === 1 ? j.a : j.b) + '" width="' + (j.says ? 1200 : 780) + '" height="' + (j.says ? 630 : 1248) + '" loading="lazy" decoding="async" draggable="false">'; }
  JOBS.concat(CARDS).forEach(function (j, i) {
    var s = el('article', j.says ? 'job wide' : 'job');
    var marks = j.says ? '' : '<svg class="wax" viewBox="0 0 780 1248" aria-hidden="true">' + j.mark.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</svg>';
    var name = j.url ? '<a href="' + j.url + '">' + j.name + '</a>' : j.name;
    s.innerHTML =
      '<div class="film" style="--x:0%">' +
        '<p class="edge" aria-hidden="true"><span>' + (j.says ? 'before' : 'first try') + '</span><span>' + (j.says ? 'after' : 'came back') + '</span></p>' +
        '<div class="frame">' +
          '<div class="two">' + pic(j, 2) + '</div>' +
          '<div class="one">' + pic(j, 1) + marks + '</div>' +
          '<span class="line" aria-hidden="true"></span>' +
          '<input type="range" min="0" max="100" value="0" step="1" aria-label="' + j.name + ': drag from the first one to the second">' +
        '</div>' +
      '</div>' +
      '<div class="words"><h2>' + name + '</h2><p class="what">' + j.what + '</p>' +
        (j.says ? j.says.map(function (q) { return '<p class="said-in-line"><b>' + q[0] + '</b>' + q[1] + '</p>'; }).join('') : '<p class="note">' + j.note + '</p>') +
        (j.url ? '<p class="open"><a href="' + j.url + '">Open it</a></p>' : '') + '</div>';
    (j.says ? document.getElementById('cards') : main).appendChild(s);
    var film = s.querySelector('.film'), r = s.querySelector('input');
    function set(v) { film.style.setProperty('--x', v + '%'); r.value = v; film.classList.toggle('past', v > 50); }
    r.addEventListener('input', function () { film.dataset.used = '1'; set(+r.value); });
    // a finger anywhere on the picture moves the line; up and down still scrolls the page
    var frame = s.querySelector('.frame'), sx = 0, sy = 0, on = false, live = false;
    frame.addEventListener('pointerdown', function (e) { on = true; live = e.pointerType === 'mouse'; sx = e.clientX; sy = e.clientY; if (live) go(e); });
    function go(e) { var b = frame.getBoundingClientRect(); film.dataset.used = '1'; set(Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100))); }
    window.addEventListener('pointermove', function (e) { if (!on) return; if (!live && Math.abs(e.clientX - sx) > 6 && Math.abs(e.clientX - sx) > Math.abs(e.clientY - sy)) live = true; if (live) go(e); });
    window.addEventListener('pointerup', function (e) { if (on && !live && Math.abs(e.clientX - sx) < 7 && Math.abs(e.clientY - sy) < 7) slide(film.classList.contains('past') ? 0 : 100); on = false; });
    window.addEventListener('pointercancel', function () { on = false; });
    function slide(to) { film.dataset.used = '1'; if (calm) return set(to); var a = parseFloat(film.style.getPropertyValue('--x')) || 0, t0 = 0; requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 520); k = 1 - Math.pow(1 - k, 3); set(a + (to - a) * k); if (k < 1) requestAnimationFrame(f); }); }
    // the first one shows how it works, once
    if (i === 0 && !calm && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; io.disconnect();
        setTimeout(function () { if (film.dataset.used) return; var t0 = 0; requestAnimationFrame(function f(t) { if (film.dataset.used) return; t0 = t0 || t; var k = (t - t0) / 2200; if (k >= 1) return set(0); set(34 * Math.sin(Math.PI * k) * Math.sin(Math.PI * k)); requestAnimationFrame(f); }); }, 900);
      }, { threshold: .6 }); io.observe(film);
    }
  });
})();
