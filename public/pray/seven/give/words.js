export default {
  title: 'Give', hour: 'night',
  meta: 'Join up some real stars for somebody, and tell them where to look.',
  picture: 'The whole night sky over a low stone terrace, with a still pool that holds the brighter stars.',
  start: 'Think of somebody, and pick some stars.',
  lines: {
    more: 'As many as you like.',
    name: 'What’s it called?',
    made: (n) => 'It’s theirs now.',
    received: 'Somebody gave you some stars.',
    called: (n) => 'It’s called ' + n + '.',
    bad: 'That link lost a star on the way. Ask them to send it again.',
  },
  placeholder: 'the crooked kite', done: 'That’s it', undo: 'Take one back', name: 'Name it', send: 'Send it', copied: 'Link copied.', where: 'Use exactly where I am', mine: 'Make one for somebody', again: 'Start over',
  about: {
    head: 'Where to look',
    text: [
      'These are the real stars, where they really are right now, worked out from your clock and roughly your part of the world.',
      'Hold your fist out at arm’s length. That’s one fist of sky, and straight up is nine.',
      'Astronomers agreed on a list of 88 constellations in 1922. People had been drawing their own for thousands of years before that, and nothing stops you now.',
      'Nobody can sell you a star. You can point at one, though, and whoever you’re with will be looking at the same one.',
    ],
    real: 'The real one: go outside and point.',
    small: 'The link holds the star numbers and the name you typed, after a # sign, so neither ever reaches our server.',
    sources: [['International Astronomical Union: the constellations', 'https://www.iau.org/Iau/Science/What-we-do/The-Constellations']],
  },
  without: 'This picture needs a newer browser. The idea doesn’t: go outside with somebody, and point.',
};
