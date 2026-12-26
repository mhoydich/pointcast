export default {
  title: 'Look', hour: 'morning',
  meta: 'Every round spot of light under a tree is a picture of the sun.',
  picture: 'Old stone paving under a tree, covered in round spots of sunlight that sway with the leaves, and a shallow basin of water.',
  start: 'Look down.',
  lines: {
    touch: 'Move a branch, if you like.',
    fact: 'Every round spot under a tree is a picture of the sun.',
    count: (n) => 'There are ' + n + ' of them here.',
    keep: 'Keep looking.',
    bite: 'There.',
    total: 'This is where everybody goes quiet.',
    back: 'And here it is again.',
    end: 'On August 2, 2027, it does this for real.',
  },
  about: {
    head: 'The sun, a few hundred times',
    text: [
      'When the gaps between leaves are small, each one works like a pinhole camera. What lands on the ground is a picture of the sun, and it’s round because the sun is round, whatever shape the gap is.',
      'A very old book of questions, probably Aristotle’s, asks what happens to them in an eclipse. Under a plane tree, it says, they all turn into crescents.',
      'On August 2, 2027 the moon covers the whole sun along a path from southern Spain across North Africa to Egypt and Arabia. Near Luxor it lasts 6 minutes and 23 seconds, the longest on land until 2114.',
      'Never look at the sun itself, or at its reflection, without proper eclipse glasses. Looking at the ground is fine. That’s what this one is for.',
    ],
    real: 'The real one: any leafy tree, around noon.',
    small: 'Nothing here is kept or sent.',
    sources: [['Arnold Arboretum, Harvard: Aristotle, an eclipse and a beech', 'https://arboretum.harvard.edu/stories/aristotle-a-solar-eclipse-and-the-tortuosa-european-beech'], ['Space.com: the 2027 eclipse', 'https://www.space.com/total-solar-eclipse-2027-everything-you-need-to-know-where-when-to-see']],
  },
  without: 'This picture needs a newer browser. The idea doesn’t: stand under a tree at noon and look down.',
};
