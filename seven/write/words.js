const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty'], ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
// 157 -> "two minutes and forty seconds" (to the nearest ten)
export function spell(s) {
  const r = Math.max(10, Math.round(s / 10) * 10), m = Math.floor(r / 60), t = (r % 60) / 10, a = m ? ones[m] + (m === 1 ? ' minute' : ' minutes') : '', b = t ? (t === 1 ? 'ten' : tens[t]) + ' seconds' : '';
  return a && b ? a + ' and ' + b : a || b;
}
export default {
  title: 'Write', hour: 'evening',
  meta: 'Write a name in the ash. It burns along your own handwriting.',
  picture: 'A black tray of pale, combed ash in a dark room, with one low lamp to the side.',
  start: 'Write a name in the ash.',
  lines: {
    light: 'Now touch where it starts.',
    burning: 'It burns the way you wrote it.',
    end: (s) => 'That was ' + spell(s) + ', all for them.',
  },
  again: 'Smooth the ash',
  about: {
    head: 'A clock made of smoke',
    text: [
      'In China and Japan people laid powdered incense in long winding lines in a tray of ash, and told the time by how far it had burned. On some Japanese ones the whole trail took about twenty hours.',
      'Here the line is your handwriting. It burns in the order you wrote it, slow where you were slow and quick where you were quick.',
      'The name stays on this screen. It isn’t read, kept or sent, and when it’s burned it’s gone.',
    ],
    real: 'The real one: write it somewhere that won’t last. A steamed-up window is good.',
    small: '',
    sources: [['National Watch and Clock Museum: a jokoban, about 1870', 'https://nawcc.pastperfectonline.com/webobject/DAF18D92-ECA8-49A1-BB36-184702983342'], ['Seiko Museum: clocks that burn', 'https://museum.seiko.co.jp/en/knowledge/ElementalTimepieces03/']],
  },
  without: 'This picture needs a newer browser. The idea doesn’t: write their name on a steamed-up window.',
};
