/**
 * The cards that ask. "cake or pie, sam?" is a fifteen-second film with two ways out. Tap one and a film goes back the other way.
 * The question sings one name and ends up in the air. The answer sings both names, and lands. Some are to get talking, some to make a plan, some to check in.
 *
 * A question: its words, its answers, its paper, sky and weather, the one room it goes through, and what it sings when it isn't for anybody in particular.
 * Where the two answers each have a Noun, those two float through the film together. Otherwise it's the mug, and somebody who turns up.
 * mark is how it ends: "?" unless it isn't really a question.
 */
const two = (words, answers, paper, sky, weather, room, sings) => ({ kind: 'ask', words, answers, paper, sky, weather, room, sings, sides: true });
const open = (words, who, seed, paper, sky, weather, room, sings, mark = '?') => ({ kind: 'ask', words, who, seed, answers: [], paper, sky, weather, room, sings, mark });
const how = (words, who, seed, paper, sky, weather, room, sings, answers, mark = '?') => ({ kind: 'how', words, who, seed, answers, paper, sky, weather, room, sings, mark });
const plan = (...it) => ({ ...how(...it), kind: 'plan' });

/* answers: [key, what it says, who that is, their Noun] */
export const ASKS = {
  cake: two('cake or pie', [['cake', 'cake', 'a cake', ['cake', 'square-yellow-saturated', 'blue-sky', 'heart']], ['pie', 'pie', 'a pie', ['pie', 'square-teal', 'computerblue', 'none']]], '#ffd3b0', 'rose', 'confetti', 'kitchen', 'cake & pie'),
  window: two('window or aisle', [['window', 'window', 'a cloud', ['cloud', 'square-red', 'blue-sky', 'sunset']], ['aisle', 'aisle', 'a roll of toilet paper', ['toiletpaper-full', 'square-blue', 'orange', 'none']]], '#a9d4f5', 'blue', 'planes', 'ferry', 'window & aisle'),
  bird: two('early bird or|night owl', [['bird', 'early bird', 'a chicken', ['chicken', 'square-blue', 'yellow', 'sunset']], ['owl', 'night owl', 'an owl', ['owl', 'square-yellow-saturated', 'computerblue', 'moon-block']]], '#c3b8f0', 'dawn', 'stars', 'crickets', 'bird & owl'),
  cats: two('cats or dogs', [['cats', 'cats', 'a cat', ['cat', 'square-pink-purple-multi', 'teal', 'heart']], ['dogs', 'dogs', 'a dog', ['dog', 'square-red', 'blue-sky', 'tie-red']]], '#f7c0cf', 'lilac', 'hearts', 'record-shop', 'cats & dogs'),
  beach: two('mountains or|the beach', [['mountains', 'mountains', 'a mountain', ['mountain-snowcap', 'square-blue', 'green', 'leaf']], ['beach', 'the beach', 'a sandcastle', ['sand-castle', 'square-red', 'blue-sky', 'wave']]], '#9fdcc8', 'blue', 'bubbles', 'ferry', 'mountains & beach'),
  call: two('call or text', [['call', 'call', 'a telephone', ['cordlessphone', 'square-red', 'yellow', 'none']], ['text', 'text', 'a speech bubble', ['bubble-speech', 'square-magenta', 'green', 'think']]], '#a7b8f7', 'lilac', 'none', 'campfire', 'call & text'),
  hotdog: two('is a hot dog|a sandwich', [['no', 'absolutely not', 'a hot dog', ['hotdog', 'square-blue-med-saturated', 'yellow', 'none']], ['yes', 'of course', 'a sandwich', ['sandwich', 'square-green-blue-multi', 'red', 'none']]], '#ffc94d', 'gold', 'confetti', 'record-shop', 'hot dog & sandwich'),
  pineapple: two('pineapple|on pizza', [['yes', 'yes, please', 'a pineapple', ['pineapple', 'square-fullblack', 'teal', 'bling-sparkles']], ['no', 'we need to talk', 'a slice of pizza', ['pizza', 'square-blue', 'red', 'none']]], '#ff9c80', 'gold', 'confetti', 'subway', 'pineapple & pizza'),
  real: two('ufos or|bigfoot', [['ufos', 'ufos', 'a flying saucer', ['ufo', 'square-red', 'grayscale-7', 'robot']], ['bigfoot', 'bigfoot', 'bigfoot', ['bigfoot', 'hip-rose', 'blue-sky', 'none']]], '#9bd08c', 'dusk', 'stars', 'rain', 'ufos & bigfoot'),

  job: open('what was your|first job', 'a cash register', ['cash-register', 'square-red', 'teal', 'pocket-pencil'], '#cfe493', 'mint', 'bits', 'nouns-money', 'first job'),
  expert: open('what do you know|too much about', 'a brain', ['brain', 'square-black', 'teal', 'lightbulb'], '#f9bccb', 'rose', 'stars', 'bowls', 'way too much'),
  song: open('what song do you|know by heart', 'a boombox', ['boombox', 'square-pink-purple-multi', 'magenta', 'heart'], '#8ab4f8', 'dusk', 'hearts', 'record-shop', 'every word'),
  six: open('what did you want to be|when you were six', 'a pirate ship', ['pirateship', 'square-yellow-saturated', 'red', 'bling-anchor'], '#7fd0c8', 'blue', 'bubbles', 'ferry', 'when i was six'),
  taught: open('who taught you|something good', 'a wizard hat', ['wizardhat', 'square-honey', 'computerblue', 'bling-sparkles'], '#b9a5ea', 'gold', 'stars', 'bells', 'somebody good'),
  laugh: open('what made you|laugh last', 'a banana', ['banana', 'square-blue-med-saturated', 'orange', 'txt-lmao'], '#ffe15c', 'gold', 'confetti', 'subway', 'ha ha ha'),
  mugs: open('show me|your mug', 'another mug', ['mug', 'square-green-blue-multi', 'green', 'sunset'], '#f0a35e', 'gold', 'rays', 'kitchen', 'your mug', '.'),
  view: open("what's out|your window", 'a camera', ['rangefinder', 'square-orange', 'cold', 'cloud'], '#a8c7e6', 'blue', 'leaves', 'rain', 'your window'),

  tacos: plan('tacos', 'a chilli', ['chilli', 'square-yellow-saturated', 'green', 'none'], '#ff9a76', 'gold', 'confetti', 'campfire', 'tacos', [['obviously', 'obviously'], ['when', 'just say when'], ['rain', 'rain check']]),
  swim: plan('beach today', 'a wave', ['wave', 'square-red', 'yellow', 'sunset'], '#8fd0ea', 'blue', 'bubbles', 'ferry', 'beach today', [['way', 'on my way'], ['towel', 'bring a towel'], ['rain', 'next time']]),
  saturday: plan('are you free|saturday', 'a skateboard', ['skateboard', 'square-teal', 'orange', 'none'], '#ffd76e', 'gold', 'rays', 'record-shop', 'saturday', [['day', 'all day'], ['after', 'after lunch'], ['sunday', 'sunday?']]),
  pickleball: plan('pickleball', 'a pickle', ['pickle', 'square-fullblack', 'blue-sky', 'none'], '#bfe37f', 'mint', 'confetti', 'subway', 'pickleball', [['paddle', 'get your paddle'], ['dinks', 'only dinks'], ['knee', 'my knee says no']]),
  cafe: plan('coffee|this week', 'a cookie', ['cookie', 'square-blue', 'teal', 'none'], '#e2bd94', 'rose', 'leaves', 'kitchen', 'coffee', [['today', 'how about today'], ['tuesday', 'tuesday'], ['paying', "if you're buying"]]),
  dinner: plan('dinner|at ours', "a chef's hat", ['chefhat', 'square-red', 'green', 'none'], '#f6bba6', 'rose', 'petals', 'kitchen', 'dinner', [['there', "we'll be there"], ['bring', 'what do i bring?'], ['rain', 'rain check']]),
  walk: plan('want to go|for a walk', 'a boot', ['boot', 'square-orange', 'blue-sky', 'leaf'], '#aed6a4', 'mint', 'leaves', 'rain', 'a walk', [['five', 'give me five minutes'], ['dog', "i'll get the dog"], ['after', 'after lunch']]),
  movie: plan('movie|tonight', 'a roll of film', ['film-35mm', 'square-magenta', 'computerblue', 'none'], '#4a4d86', 'night', 'stars', 'nouns-money', 'movie tonight', [['pick', 'you pick'], ['popcorn', 'popcorn first'], ['sleep', "i'll fall asleep"]]),
  couch: plan('can you help me|move a couch', 'a box', ['box', 'square-blue-med-saturated', 'red', 'none'], '#d8c3a2', 'dusk', 'none', 'bowls', 'one couch', [['pizza', "if there's pizza"], ['way', 'on my way'], ['big', 'how big a couch?']]),
  ride: plan('need|a ride', 'a helicopter', ['helicopter', 'square-yellow-saturated', 'red', 'none'], '#ffc877', 'dusk', 'planes', 'crickets', 'need a ride', [['please', 'yes, please'], ['outside', "i'm outside"], ['helicopter', 'is it the helicopter?']]),
  board: plan('game night', 'a game console', ['console-handheld', 'square-pink-purple-multi', 'yellow', 'none'], '#bda8e6', 'lilac', 'confetti', 'record-shop', 'game night', [['in', "i'm in"], ['lose', 'prepare to lose'], ['snacks', "i'll bring snacks"]]),
  minutes: plan('got five|minutes', 'a bell', ['bell', 'square-blue', 'magenta', 'none'], '#a6c8f3', 'blue', 'bits', 'bells', 'five minutes', [['now', 'calling now'], ['hour', 'in an hour'], ['ten', 'for you, ten']]),

  how: how('how are you', 'a smile', ['smile', 'square-blue', 'blue-sky', 'none'], '#ffdf70', 'gold', 'rays', 'crickets', 'how are you', [['good', 'really good'], ['there', 'getting there'], ['call', 'call me']]),
  ate: how('did you eat', 'a bowl of macaroni', ['macaroni', 'square-red', 'blue-sky', 'sweater'], '#ffbf85', 'gold', 'none', 'kitchen', 'did you eat', [['yes', 'i did'], ['cereal', 'cereal counts'], ['over', 'come over']]),
  slept: how('did you sleep', 'a pillow', ['pillow', 'square-blue-med-saturated', 'computerblue', 'moon-block'], '#7d86d6', 'night', 'feathers', 'bowls', 'did you sleep', [['rock', 'like a rock'], ['cat', 'like a cat'], ['no', 'not yet']]),
  there: how('are you|home yet', 'a taxi', ['taxi', 'square-blue', 'red', 'taxi-checkers'], '#3b4478', 'night', 'stars', 'subway', 'home yet', [['safe', 'home safe'], ['almost', 'almost'], ['song', 'one more song']]),
  toolong: how("it's been|too long", 'a calendar', ['calendar', 'square-teal', 'orange', 'none'], '#f4b8a5', 'rose', 'leaves', 'ferry', 'too long', [['way', 'way too long'], ['lunch', 'lunch?'], ['call', 'call me']], '.'),
  went: how('how did it go', 'a thumbs up', ['thumbsup', 'square-teal', 'orange', 'none'], '#9ad9a0', 'mint', 'confetti', 'record-shop', 'how did it go', [['nailed', 'nailed it'], ['went', 'it went'], ['call', 'call me']]),
  store: how('need anything|from the store', 'a carton of milk', ['milk', 'square-blue', 'red', 'none'], '#c7e3f8', 'blue', 'none', 'nouns-money', 'need anything', [['milk', 'milk'], ['sweet', 'something sweet'], ['you', 'just you']]),
  tonight: how('still on|for tonight', 'a taco', ['taco-classic', 'square-magenta', 'green', 'none'], '#ffad9e', 'dusk', 'lanterns', 'campfire', 'still on', [['yes', 'yes'], ['late', 'yes, but late'], ['rain', 'rain check']]),
  patient: how("how's|the patient", 'a pill', ['pill', 'square-yellow-saturated', 'cold', 'none'], '#bfe5dc', 'mint', 'petals', 'rain', 'the patient', [['better', 'much better'], ['bored', 'bored'], ['soup', 'send soup']]),
  weather: how("how's the weather|over there", 'a snow globe', ['snowglobe', 'square-orange', 'redpinkish', 'snowflake'], '#b5d8ee', 'lilac', 'snow', 'bells', 'over there', [['nice', 'beautiful'], ['ask', "don't ask"], ['see', 'come see']]),
};

/** what you can say to an answer: the names of cards in deck.mjs, small ones made for it and one that was there already */
export const REACTS = { ask: ['same', 'friends'], plan: ['deal', 'seeyou', 'nexttime'], how: ['calling', 'thinking'] };

export const tidy = (words) => words.replace('|', ' ').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-');
/** a question, in the shape of every other card */
export const asking = (id, a) => ({ id, kind: a.kind, words: a.words, when: '', who: a.who || a.answers.map(([, , who]) => who).join(' and '), seed: a.seed || a.answers[1][3], paper: a.paper, sky: a.sky, weather: a.weather, way: [a.room], song: '', tune: null, ask: true, mark: a.mark || '?', answers: a.answers.map(([key, say]) => [key, say]), sides: Boolean(a.sides), sings: a.sings, slug: tidy(a.words) });
/** the answer to it: whoever that answer is, both names, and somewhere else to go */
const ELSEWHERE = { kitchen: 'campfire', ferry: 'crickets', crickets: 'bells', 'record-shop': 'subway', campfire: 'record-shop', subway: 'kitchen', rain: 'campfire', 'nouns-money': 'kitchen', bowls: 'crickets', bells: 'ferry' };
export function answering(id, key) {
  const a = ASKS[id], hit = a && a.answers.find(([k]) => k === key); if (!hit) return null; const [, say, who, seed] = hit;
  return { id, a: key, kind: 'answer', words: say, when: '', who: who || a.who, seed: seed || a.seed, cast: seed ? `${id}-${key}` : id, paper: a.paper, sky: a.sky, weather: a.weather === 'none' ? 'confetti' : a.weather, way: [ELSEWHERE[a.room]], song: '', tune: null, both: true, to: a.words, slug: tidy(a.words), answers: REACTS[a.kind] };
}
