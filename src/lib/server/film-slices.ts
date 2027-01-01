// Films and sounds, handed over in slices.
//
// Pages answers every request for a file with the whole file, whatever Range asks for
// (https://developers.cloudflare.com/pages/configuration/serving-pages/#behavior), and an iPhone only
// plays a film it can take in slices. static-audio-range.ts does this for a few small audio files by
// holding the file in memory. A film is too big for that, so here it runs straight through.
//
// Any .mp4, .mp3 or .m4a in public/ that's asked for in slices comes through sizeOf(), at its own address.
// The prayer site's own films also play from /pray/films/play/<name>, which is where they started.
//
// The sizes are exact, because Pages adds Content-Length only after the Function returns.
// scripts/media-sizes.mjs writes them down at the start of every build. tests/film-slices.test.mjs checks them.
import SIZES from './media-sizes.json';

export type Film = { file: string; bytes: number };
const ELSEWHERE = /^\/(?:audio\/starjam|chime|pray\/open)\//;   // static-audio-range.ts looks after these
export const sizeOf = (pathname: string): number | undefined =>
  ELSEWHERE.test(pathname) || !Object.hasOwn(SIZES, pathname) ? undefined : (SIZES as Record<string, number>)[pathname];

export const FILMS = new Map<string, Film>([
  ['/pray/films/play/affirmations', { file: '/pray/films/media/affirmations.mp4', bytes: 21_123_041 }],
  ['/pray/films/play/all-the-poses', { file: '/pray/films/media/all-the-poses.mp4', bytes: 17_824_648 }],
  ['/pray/films/play/both-sides', { file: '/pray/films/media/both-sides.mp4', bytes: 25_436_661 }],
  ['/pray/films/play/long-tune-up', { file: '/pray/films/media/long-tune-up.mp4', bytes: 24_897_811 }],
  ['/pray/films/play/places-on-you', { file: '/pray/films/media/places-on-you.mp4', bytes: 24_567_825 }],
  ['/pray/films/play/six-moons', { file: '/pray/films/media/six-moons.mp4', bytes: 24_766_516 }],
  ['/pray/films/play/snow', { file: '/pray/films/media/snow.mp4', bytes: 12_310_338 }],
  ['/pray/films/play/when-you-blink', { file: '/pray/films/media/when-you-blink.mp4', bytes: 23_254_830 }],
]);

const PIECE = 4 * 1024 * 1024;
type Reader = ReadableStreamBYOBReader & {
  // Cloudflare only: fills the whole piece in one call.
  readAtLeast?: (least: number, into: Uint8Array) => Promise<ReadableStreamReadResult<Uint8Array>>;
};

async function take(reader: Reader, count: number, buffer = new ArrayBuffer(count)): Promise<Uint8Array> {
  if (reader.readAtLeast) {
    const { value } = await reader.readAtLeast(count, new Uint8Array(buffer, 0, count));
    if (value?.byteLength !== count) throw new Error('The film ended early');
    return value;
  }
  let got = 0;
  while (got < count) {
    const { value, done } = await reader.read(new Uint8Array(buffer, got, count - got));
    if (done || !value) throw new Error('The film ended early');
    got += value.byteLength;
    buffer = value.buffer as ArrayBuffer;
  }
  return new Uint8Array(buffer, 0, count);
}

export async function sliceFilm(request: Request, whole: Response, size: number): Promise<Response> {
  const told = whole.headers.get('content-length');
  const encoding = whole.headers.get('content-encoding');
  if (whole.status !== 200 || (told !== null && Number(told) !== size)
      || (encoding && encoding !== 'identity')) return whole;

  const headers = new Headers(whole.headers);
  headers.set('Accept-Ranges', 'bytes');
  const ask = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')?.trim() ?? '');
  const held = request.headers.get('if-range');
  if (request.method !== 'GET' || !whole.body || !ask || (!ask[1] && !ask[2])
      || (held && held !== whole.headers.get('etag'))) {
    return new Response(whole.body, { status: 200, headers });
  }

  const from = ask[1] ? Number(ask[1]) : Math.max(0, size - Number(ask[2]));
  const to = ask[1] && ask[2] ? Math.min(Number(ask[2]), size - 1) : size - 1;
  if (from > to) {
    await whole.body.cancel();
    headers.set('Content-Range', `bytes */${size}`);
    headers.delete('Content-Length');
    return new Response(null, { status: 416, headers });
  }
  const count = to - from + 1;
  let reader: Reader | undefined;
  if (from > 0 || to < size - 1) {
    // No byte reader, no slices: the page can still fetch the film whole.
    try { reader = whole.body.getReader({ mode: 'byob' }) as Reader; } catch { return new Response(whole.body, { status: 200, headers }); }
  }
  headers.set('Content-Range', `bytes ${from}-${to}/${size}`);
  headers.set('Content-Length', String(count));

  if (reader) {
    let buffer: ArrayBuffer | undefined;
    for (let left = from; left > 0;) {
      const piece = Math.min(left, PIECE);
      buffer = (await take(reader, piece, buffer ?? new ArrayBuffer(piece))).buffer as ArrayBuffer;
      left -= piece;
    }
    if (to < size - 1) {
      // Players that name an end ask for a little at a time, so this part can wait in memory.
      const part = await take(reader, count);
      await reader.cancel();
      return new Response(part, { status: 206, headers });
    }
    reader.releaseLock();
  }
  // From here to the end: let it run through, without this code touching it.
  const pipe = typeof FixedLengthStream === 'function' ? new FixedLengthStream(count) : new TransformStream();
  whole.body.pipeTo(pipe.writable).catch(() => { /* the player hung up */ });
  return new Response(pipe.readable, { status: 206, headers });
}
