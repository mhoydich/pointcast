/**
 * Every card is also a video, a real file somebody can put in a text or a post: public/weightless/clips.
 * SHELVES is how pointcast.xyz/clips/ lays them out. BYTES is the exact size of each file, because an iPhone takes a video in pieces
 * and the pieces are cut by size (src/lib/server/film-slices.ts). tests/for-film.test.mjs checks both against the files.
 */
import { tidy } from './asks.mjs';
import { DECK, IDS, said } from './deck.mjs';

const FIRST = { great: ['gotthis', 'luck'], well: ['getwell'] }, moved = Object.values(FIRST).flat(); // three of the every-day cards belong with these
const shelf = (...kinds) => [...(FIRST[kinds[0]] || []), ...kinds.flatMap((kind) => IDS.filter((id) => DECK[id].kind === kind && !moved.includes(id)))];
export const SHELVES = {
  ask: ['to get talking', shelf('ask')],
  plan: ['to make a plan', shelf('plan')],
  how: ['to check in', shelf('how')],
  great: ['do great', shelf('great')],
  well: ['get well', shelf('well')],
  everyday: ['any day', shelf('everyday')],
  big: ['big days', shelf('big')],
  holidays: ['holidays', shelf('holidays')],
  nobody: ['nobody sells these', shelf('nobody', 'joker')],
  back: ['to answer with', shelf('back')],
};
export const BYTES = { cake: 1997671, window: 1820837, bird: 1409116, cats: 1417705, beach: 1423593, call: 1789451, hotdog: 1957049, pineapple: 1915952, real: 1465116, job: 1850323, expert: 1420682, song: 1477447, six: 1455068, taught: 1421222, laugh: 1530034, mugs: 1858265, view: 1843659, tacos: 1524217, swim: 1449214, saturday: 1415549, pickleball: 1512400, cafe: 1445724, dinner: 1437128, walk: 1451104, movie: 1460510, couch: 1466038, ride: 1475519, board: 1557608, minutes: 1449041, how: 1829818, ate: 1830798, slept: 1463958, there: 1835272, toolong: 1872526, went: 1546368, store: 1403456, tonight: 1471529, patient: 1427461, weather: 1430320, gotthis: 2242258, luck: 2053769, interview: 1855109, exam: 1645740, race: 1582487, stage: 2015246, date: 1707310, game: 1658481, unmute: 2273213, knew: 1782740, getwell: 2184440, soup: 2174105, rest: 1783642, mend: 2223251, hospital: 1725451, dentist: 2087656, quiet: 1730055, steady: 1588899, up: 1759177, hello: 1421957, because: 1489954, thanks: 2350382, thinking: 1729518, miss: 2218881, love: 1830955, sorry: 1898668, hard: 1668093, night: 1807896, birthday: 2529479, belated: 1910371, congrats: 1708517, graduation: 1947838, firstday: 1686477, home: 1925871, engaged: 1599001, wedding: 1735119, anniversary: 1670781, baby: 1557835, retirement: 1715956, travels: 1685640, newyear: 2594910, lunar: 1801070, valentine: 1838892, patrick: 1609509, passover: 1455420, easter: 1639599, eid: 1520248, mother: 1902584, father: 1723293, fourth: 1725749, halloween: 1794541, diwali: 1504422, thanksgiving: 1718949, hanukkah: 1755290, christmas: 1763524, kwanzaa: 1459042, slice: 1697337, nextyear: 1826552, nothing: 1837673, neither: 1557861, parking: 1767914, cancelled: 1691425, rain: 1698317, coffee: 1829827, password: 1685341, cat: 1712345, half: 1470727, waiting: 1668389, brother: 1997383, sister: 2007732, same: 1508135, friends: 1464785, calling: 1474350, deal: 1630509, seeyou: 1497625, nexttime: 1481800, 'newyear.mom': 2070032, 'birthday.mom': 1988803, 'thanks.mom': 1864193, 'love.mom': 1830749, 'getwell.mom': 1715525, 'miss.mom': 1703695, 'newyear.dad': 2069836, 'birthday.dad': 1986319, 'thanks.dad': 1862727, 'love.dad': 1829705, 'getwell.dad': 1712716, 'miss.dad': 1701904, 'newyear.grandma': 2063129, 'birthday.grandma': 1958090, 'thanks.grandma': 1845811, 'love.grandma': 1821700, 'getwell.grandma': 1710423, 'miss.grandma': 1715155, 'newyear.grandpa': 2063748, 'birthday.grandpa': 1967268, 'thanks.grandpa': 1852670, 'love.grandpa': 1820615, 'getwell.grandpa': 1706332, 'miss.grandpa': 1698816, 'newyear.brother': 2064042, 'birthday.brother': 1961006, 'thanks.brother': 1848453, 'love.brother': 1823876, 'getwell.brother': 1711621, 'miss.brother': 1715579, 'newyear.sister': 2066808, 'birthday.sister': 1975353, 'thanks.sister': 1859738, 'love.sister': 1830207, 'getwell.sister': 1717767, 'miss.sister': 1719167, 'newyear.everybody': 2048469, 'birthday.everybody': 1970383, 'thanks.everybody': 1850216, 'love.everybody': 1817704, 'getwell.everybody': 1709520, 'miss.everybody': 1695407 };
/** The ones people send most are also made out to somebody: 'birthday.mom' is "happy birthday, mom", and it sings mom. For any other name there's the film itself, /for/juniper */
export const PEOPLE = ['mom', 'dad', 'grandma', 'grandpa', 'brother', 'sister', 'everybody'], FOR_THEM = ['newyear', 'birthday', 'thanks', 'love', 'getwell', 'miss'];
export const madeOut = PEOPLE.flatMap((name) => FOR_THEM.map((say) => `${say}.${name}`));
export const split = (id) => { const [say, name = ''] = id.split('.'); return { say, name }; };
export const slugOf = (id) => { const { say, name } = split(id), card = DECK[say]; return name ? tidy(`${said(card)} ${name}`) : card.slug || tidy(said(card)); };
/** the video of a card, if it has one */
export function clipOf(id) {
  if (!Object.hasOwn(BYTES, id)) return null; const slug = slugOf(id);
  return { slug, page: `/clips/${slug}`, file: `/weightless/clips/${slug}.mp4`, play: `/clips/play/${slug}`, still: `/weightless/clips/${slug}.jpg`, bytes: BYTES[id] };
}
export const clipIds = () => [...madeOut, ...Object.values(SHELVES).flatMap(([, ids]) => ids)].filter((id) => Object.hasOwn(BYTES, id));
export const clipNamed = (slug) => clipIds().find((id) => clipOf(id).slug === slug) || '';
/** What a phone needs to play it right in the message: the file itself, and a still of the same shape, because it puts bars beside a video that doesn't match its picture. */
export function playsInMessage(id, site) {
  const c = clipOf(id); if (!c) return null; const tags = (o) => Object.entries(o).map(([key, value]) => `<meta property="og:${key}" content="${value}">`).join('');
  return { still: tags({ image: site + c.still, 'image:width': 720, 'image:height': 900 }), video: tags({ video: site + c.file, 'video:secure_url': site + c.file, 'video:type': 'video/mp4', 'video:width': 720, 'video:height': 900 }) };
}
