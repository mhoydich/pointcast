export default {
  title: 'Ask', hour: 'dusk',
  meta: 'Drop a stone in a well, and listen to how long it takes.',
  picture: 'Looking straight down an old stone well at dusk. A small disc of evening sky lies on the water at the bottom.',
  start: 'Think of a question, and hold the stone.',
  lines: {
    holding: 'Take your time.',
    ready: 'Let it go when you’re ready.',
    count: (s) => s + ' seconds.',
    after: 'You listened the whole way down.',
    ends: ['It doesn’t know either.', 'It’s a good question, though.', 'You could stay a while.', 'It doesn’t mind being asked twice.'],
  },
  again: 'Ask it again',
  about: {
    head: 'How deep is it?',
    text: [
      'Count the seconds until you hear it. Multiply that by itself, then by four, and you have roughly how many metres down the water is. The sound takes a moment to climb back up, so you see the splash just before you hear it.',
      'The deepest well ever dug by hand is at Woodingdean, outside Brighton in England: 391 metres, four years of digging, and they reached water on March 16, 1862. You’d wait more than ten seconds for that one.',
    ],
    real: 'The real one: ask somebody a question, then wait longer than feels polite.',
    small: 'Nobody hears the question, including this page.',
    sources: [['Guinness World Records: the deepest hand-dug well', 'https://www.guinnessworldrecords.com/world-records/761162-deepest-hand-dug-well']],
  },
  without: 'This picture needs a newer browser. The idea doesn’t: ask somebody a question, then wait longer than feels polite.',
};
