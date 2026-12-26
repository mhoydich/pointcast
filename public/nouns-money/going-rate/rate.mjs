// The going rate: what favors are worth in each other. Pure functions, no DOM.
// Tests: tests/nouns-money-going-rate.test.mjs

export const MIN = 1;
export const MAX = 50;
export const TOPIC = '#going-rate';

// Each thing is held by a whole Noun (official CC0 Nouns parts, 32 x 32).
export const THINGS = {
  ride: { size: 'big', one: 'a ride to the airport', many: 'rides to the airport', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAA0MjX/uRMAAACctLhiYW3///80rIArg/YfHSnocFsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUT2s+AAAAQHRSTlMA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOWPx8QAAAH9JREFUeJzdktEOwBAMRSk19v8fPG1jlC6yt2UnEfQegnDuS4DCEmKMqRIJQ1C5ZYDKV2HIc86GAT2XpgUwmYXAtM4SUmJBulmgVZyEJ2G7w07YHhLnO+Io4IkGJ3ahcTD3dH1JEaw/UYrzFRFoRJWRWvEKqrwS2FHCit7kZ8IFQ20FpPWI9zMAAAAASUVORK5CYII=' },
  couch: { size: 'big', one: 'a couch carried upstairs', many: 'couches carried upstairs', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAA0rIDBaSPbgyOfSyfzMixuMgYAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACeGzWHAAAAQHRSTlMA//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAu/oNAQAAAHJJREFUeJzljsESgCAIRAkW9f+/OKTJEbVDU6d6F5zdJwPRr5CT9rroBbI0ngrMbIE6OIaIha0HYIaWkrMJPsTDJrD/80abwJ0AKBA2oN9Qb5iF7gY3gHAkQl+FBTeFNDAJGIgCpURboCYDgzDzhkDfFXYq2wVNG6UZbwAAAABJRU5ErkJggg==' },
  dog: { size: 'big', one: 'a week of dog sitting', many: 'weeks of dog sitting', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAABjoPl+UkNNJxv+UAzzi3wAAAD///80MjUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACaBmmbAAAAQHRSTlMA//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAu/oNAQAAAGlJREFUeJzd0bEOwCAIBFAqcvr/X1xq1UaoHRw6eIlhuKchkWivhCGuZs0g2PcG8PcDSyCWhDreQEqAgntYcN0qTZyB9oKsgr6kzJcMUgPkLAaUr3gAIGRTAaAb6JmCHgfoGOL7fwDtC06mNASoZk56bAAAAABJRU5ErkJggg==' },
  jump: { size: 'big', one: 'a jump start', many: 'jump starts', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAACApy3hGDNWSO2yqKUAAABQWlz///9joPn/8L4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3WHVhAAAAQHRSTlMA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApWf7YwAAAHFJREFUeJztkN0OgCAIRok/7f1fuERZw/Ciq7bWuYH5HRkK8PMYHCzzOlgYSEbtJZtPpYicgpVb3m5ZQrmA5BO8TLtmwj6/sG/n5RQwCqLqH4GqMn0IMyqzolhgLTIHAdopd1oLITdUs/ZiC7wlwHeFA8nwA4hc8RTQAAAAAElFTkSuQmCC' },
  dinner: { size: 'mid', one: 'a homemade dinner', many: 'homemade dinners', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAD////SIgkAAADWw77hGDOylY0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4O6lQAAAAQHRSTlMA////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG03QEgAAAGlJREFUeJzdkVEOgDAIQ5lU73/kJYCLgy76Z7Q/zdIH2TqRT6mZbuI1M1IADBwhGl81j1YgJ4Xwo5pOQ12hxiAs39KmfNqsPFfThlKHyuFJGOkKfrswBkxibe8XsQ9Ztfgc2Ca9Bch/gQ7aAANJZ0Yx4gAAAABJRU5ErkJggg==' },
  letter: { size: 'mid', one: 'a handwritten letter', many: 'handwritten letters', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAC4exGAf365GFz///+5KzwAAABmevkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEvX8AAAAQHRSTlMA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGFiQgwAAAGBJREFUeJzlkEEOgDAIBNEu9P8/lmJiApR6MPGgc4CkTDelRP+DB48Ec6bH+wWzlkJoBp9tKgAiKlhLwrhlk1YJIQHAjdCDEB+ZEtyaMFaCKIVgrBIcftXNkX/7HYG+Kxy/jAN0E9NPRgAAAABJRU5ErkJggg==' },
  nap: { size: 'mid', one: 'a proper nap', many: 'proper naps', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAD1+/9aZfqeteHX080AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC6LNGXAAAAQHRSTlMA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnEZmgAAAAGZJREFUeJzdksESgCAIRNnQ///lkmpGhILh0KG9oLPPxRGJPhOz3gMGmIQhGwElpwenAVkWEyaoktBEuIoHAL0fwFlWX04Npz0BYUIEZC6ZfOp7mpWE93GHH4Z5U3J6aMDYKYD+C+zqiwOe5KFLMwAAAABJRU5ErkJggg==' },
  sorry: { size: 'mid', one: 'a real apology', many: 'real apologies', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAAGiUD+4/P7RpTocFv/6TnMBZX5jzAAAAD///9NJxsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhWv1TAAAAQHRSTlMA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOWPx8QAAAI1JREFUeJzdkdsOgCAIhkGM0vd/4DhYW0Zx10X/3GT7P5EDwOciyvxnohQAVoA9vvsiBywMfSN4hDGwimIA3F5EjkQ1mG1IADCXalr8Yr71z7W1bRPArmkeRPrKnHoCdAXkTBmuKer7F3mReZvHoHrv8aDSUafLStetBKIDiJEPqFLAgicAhx8Dg/kjsAPqawV9+7gGEwAAAABJRU5ErkJggg==' },
  song: { size: 'small', one: 'a good song', many: 'good songs', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAD+UAz///8fHSlL6mliYW3Ww75LSUn/wRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACOBB+RAAAAQHRSTlMA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApWf7YwAAAGlJREFUeJzlzsEOgCAIgGEiMX3/Fw5Bm4CtW4f6L8zx6QT4U/siu8eQEQwCsQBXYgaZSxLq4HMEiLUykBGAXG6bdAceXxggr0Hh9HdjlBKAbwaHRFd69oAIdA1dOEAmB1qbCWKvAPguOAFN4QYP7eHhXAAAAABJRU5ErkJggg==' },
  slice: { size: 'small', one: 'a last slice of pizza', many: 'last slices of pizza', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAABWSO3/7xbocFsAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMycq7AAAAQHRSTlMA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnEZmgAAAAGdJREFUeJzdkLEOACEIQzmK///LhwzkjFgHE4djYeBBW0SuF3AIQJUTO8DnnIACDOgCVCQU1oB+qwRaM/NZtHKdA9sL7pACGWFpss+BpOao/sEEqnfmqoWP+cTooNR4hipSXAHkv8AL9ksCk/emZv4AAAAASUVORK5CYII=' },
  coffee: { size: 'small', one: 'a cup of coffee', many: 'cups of coffee', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAAD9/f5aQj/zMizl5d4AAACtyMzocFsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADiAMQbAAAAQHRSTlMA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGFiQgwAAAH1JREFUeJzdkUsOwCAIRKGgvf+Ni6DWD5qu2qSzGZN5IiDAq0KV+DJW06MDYUEy6FVY1X7e3qgWiDzFfANy3gKpu8iMpCrWApABxBCo2AjYLUnIAdITtKmgTc5AO6aNMTTZr9WbEzziFNkSpn+pxCLPu7Adujkcnb4C4L/ABYltA6DPI7H8AAAAAElFTkSuQmCC' },
  hug: { size: 'small', one: 'a long hug', many: 'long hugs', noun: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAwFBMVEUAAADzMiyAf37/Y43///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4gB86AAAAQHRSTlMA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnEZmgAAAAHZJREFUeJzdkUkSwCAIBNn8/5cTtIgi4yG3VOYCVd3iRvSlsCc1FXfyNICbrRWutxAsG1xjqwB4HoEEroL2REGCWWsaJd9jLO9Ep0AvBGKtW5SX3A95+It6x2zc8zHfZ1SeDcRFJheBQijeHQRXRj0KESjQf4ULYdUDWvcOVd4AAAAASUVORK5CYII=' },
};

const has = (id) => Object.hasOwn(THINGS, id);
export const count = (n, id) => (n === 1 ? THINGS[id].one : `${format(n)} ${THINGS[id].many}`);

/** Three different things, biggest first, so every question has an answer of one or more. */
export function pickThree(random = Math.random) {
  return ['big', 'mid', 'small'].map((size) => {
    const ids = Object.keys(THINGS).filter((id) => THINGS[id].size === size);
    return ids[Math.floor(random() * ids.length)];
  });
}

/**
 * rates = [b per a, c per b, c per a]. When b*c and the direct rate disagree, one
 * direction round the three always comes back with more than it left with.
 * Returns the stops of that lap, starting from 1 of a, and the gain per lap.
 */
export function lap([a, b, c], [ab, bc, ac]) {
  const long = ab * bc;
  if (long === ac) return { gain: 1, stops: [[1, a], [ab, b], [long, c], [1, a]] };
  if (long > ac) return { gain: long / ac, stops: [[1, a], [ab, b], [long, c], [long / ac, a]] };
  return { gain: ac / long, stops: [[1, a], [ac, c], [ac / bc, b], [ac / long, a]] };
}

/** 1.6, 12, 4,300, 2.1 million. Never rounds a gain down to "1". */
export function format(n) {
  if (!Number.isFinite(n) || n >= 1e15) return 'too many';
  for (const [size, word] of [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']]) {
    if (n >= size) return `${trim(n / size, 1)} ${word}`;
  }
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n > 1 && n < 1.1) return trim(Math.max(n, 1.01), 2);
  return trim(n, n < 10 ? 2 : 1);
}
const trim = (n, digits) => String(Number(n.toFixed(digits)));

/** ride-dinner-song-3-4-5, the form used in links and on the board. */
export const encode = (ids, rates) => [...ids, ...rates].join('-');
export function decode(text) {
  const parts = String(text ?? '').replace(/^#/, '').split('-');
  if (parts.length !== 6) return null;
  const ids = parts.slice(0, 3);
  if (!ids.every(has) || !['big', 'mid', 'small'].every((size, i) => THINGS[ids[i]].size === size)) return null;
  if (!parts.slice(3).every((p) => /^[1-9][0-9]?$/.test(p) && Number(p) <= MAX)) return null;
  return { ids, rates: parts.slice(3).map(Number) };
}

/** The three pairs a set of answers sets a rate for. */
export const pairs = ([a, b, c], [ab, bc, ac]) => [[a, b, ab], [b, c, bc], [a, c, ac]];

/** The public post: readable lines, then one machine line. */
export function postBody(ids, rates) {
  return [...pairs(ids, rates).map(([x, y, n]) => `${THINGS[x].one} = ${n === 1 ? THINGS[y].one : `${n} ${THINGS[y].many}`}`),
    `going rate: ${encode(ids, rates)}`].join('\n');
}

/**
 * Loom messages in, board out. Only the machine line is read and only known ids and
 * whole numbers from 1 to 50 pass, so nothing a stranger types can reach the page.
 * Desks and bots are left out; people are self-declared.
 */
export function board(messages) {
  const rates = new Map();
  let people = 0;
  for (const m of Array.isArray(messages) ? messages : []) {
    if (m?.hidden || m?.via || m?.parent || m?.from?.kind !== 'human') continue;
    const found = decode(/^going rate: (\S+)$/m.exec(m.body ?? '')?.[1]);
    if (!found) continue;
    people += 1;
    for (const [x, y, n] of pairs(found.ids, found.rates)) {
      const key = `${x}-${y}`;
      if (!rates.has(key)) rates.set(key, { from: x, to: y, all: [] });
      rates.get(key).all.push(n);
    }
  }
  const rows = [...rates.values()].map(({ from, to, all }) => ({ from, to, answers: all.length, rate: median(all) }));
  rows.sort((p, q) => q.answers - p.answers || q.rate - p.rate);
  return { people, rows };
}
export function median(list) {
  const s = [...list].sort((p, q) => p - q), mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
