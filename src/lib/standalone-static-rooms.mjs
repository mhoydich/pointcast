// Hand-built static rooms that carry their own strict Content-Security-Policy
// (script-src 'self') and have no wallet or account UI. The middleware's
// inline Tezos session bridge is refused by that policy (a console error on
// every load) and, where it does run, only adds an anonymous
// /api/auth/session 401. These rooms are served exactly as authored.
// /pray is a self-contained prayer site that promises no requests outside
// its own folder, so it gets no bridge either.
// /traveling-trapper keeps editable drafts in the browser and has no account UI.
// Block Organ is a read-only devnet instrument; it does not use accounts.
// /for is a one-minute film people text to each other. It has no account UI, and says it keeps nothing.
// /sparkler, /fortune, /clink, /fireworks, /twelve, /coupon, /scratch, /folded, /snap, /knit, /notyet, /noodles, /clover, /goodmorning, /goodnight, /tape, /plane, /candles, /drawers, /squeeze, /ovation, /snowglobe, /story, /flowers, /dial, /wordsearch, /cootie, /bottle, /maze, /puppets, /jigsaw, /napkin, /recipe, /itemized, /pact, /invite, /greetings, /arrivals, /pack, /porchlight, /sleeps, /overdue, /hunt, /rps, /dog, /smallparty, /truths, /straws, /extra, /weatherman, /lunchbox, /fridge, /windows, /jar, /slip, /glass, /crayon, /doorframe, /howareyou, /handshake, /pressone, /jam, /one, /museum, /snowman, /putt, /claw, /crossword, /exam, /trick, /awards, /karaoke, /fruit, /lost, /platform, /stars, /firstfoot, /bingo, /calendar, /telegram, /appraisal, /caption, /contraption, /elevator, /fort, /seat, /awake, /auction, /ourstreet, /grapes, /suitcase, /allday, /slice, /shoe, /snooze, /menu, /early, /photo, /resolved, /forehead, /nengajo, /textme, /late and /when are things somebody sends, /midnights and /painted make a video of a name, and /everybody sends one present to a whole list. What they made travels after the # in its link, so it never reaches a server.
// /hi is one page of pictures that leads to all of them. /es holds the Spanish copies of most of them, made by scripts/es-presents.
// /newyear keeps who is on somebody's list on their own phone.
// /sixscore is a game with no account UI. Your place in it stays in your browser.
const STANDALONE_PREFIXES = ['/make', '/home-next', '/pray', '/traveling-trapper', '/chain/block-organ', '/for', '/cards', '/icebreakers', '/clips', '/pass', '/sign', '/hi', '/es', '/sparkler', '/fortune', '/clink', '/fireworks', '/when', '/late', '/textme', '/nengajo', '/forehead', '/resolved', '/photo', '/early', '/menu', '/snooze', '/shoe', '/slice', '/allday', '/suitcase', '/grapes', '/answers', '/ourstreet', '/auction', '/awake', '/seat', '/fort', '/elevator', '/contraption', '/caption', '/appraisal', '/telegram', '/calendar', '/bingo', '/firstfoot', '/stars', '/platform', '/lost', '/fruit', '/karaoke', '/awards', '/trick', '/exam', '/crossword', '/claw', '/putt', '/snowman', '/museum', '/one', '/jam', '/pressone', '/handshake', '/howareyou', '/doorframe', '/crayon', '/glass', '/slip', '/jar', '/windows', '/fridge', '/lunchbox', '/weatherman', '/extra', '/straws', '/truths', '/painted', '/smallparty', '/midnights', '/dog', '/rps', '/hunt', '/overdue', '/sleeps', '/porchlight', '/pack', '/arrivals', '/greetings', '/everybody', '/invite', '/pact', '/itemized', '/recipe', '/napkin', '/jigsaw', '/puppets', '/maze', '/bottle', '/cootie', '/drawers', '/squeeze', '/ovation', '/flowers', '/story', '/snowglobe', '/dial', '/wordsearch', '/goodmorning', '/goodnight', '/plane', '/tape', '/candles', '/clover', '/noodles', '/notyet', '/knit', '/snap', '/folded', '/scratch', '/coupon', '/twelve', '/newyear', '/sixscore'];

export function isStandaloneStaticRoom(pathname) {
  const path = String(pathname || '');
  return STANDALONE_PREFIXES.some((prefix) => path === prefix || path.startsWith(prefix + '/'));
}
