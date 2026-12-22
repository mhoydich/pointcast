import assert from 'node:assert/strict';
import test from 'node:test';
import { checkProof } from '../functions/api/x-proof.ts';

const ADDRESS = 'tz1bNj15i76rA4U6fLXoV46C9kd8AcvfPef6';
const POST = 'https://x.com/ana/status/2135412892975722785';
const x = (over = {}, status = 200) => async (url) => {
  x.asked = url;
  return new Response(JSON.stringify({ author_url: 'https://x.com/Ana', author_name: 'ana',
    html: `<blockquote><p lang="en">my pocket is ${ADDRESS}. <a href="https://t.co/a">https://t.co/a</a></p>&mdash; ana (@ana) <a href="${POST}">Dec 22</a></blockquote>`, ...over }), { status });
};
const ask = async (post, address, fetcher) => { const r = await checkProof(post, address, fetcher); return { status: r.status, cors: r.headers.get('access-control-allow-origin'), ...await r.json() }; };

test('a post by the handle that holds the address proves it', async () => {
  const r = await ask(`${POST}?s=20`, ADDRESS, x());
  assert.deepEqual([r.proven, r.handle, r.post, r.cors], [true, 'Ana', 'https://x.com/Ana/status/2135412892975722785', '*']);
  assert.match(x.asked, /^https:\/\/publish\.x\.com\/oembed\?url=https%3A%2F%2Fx\.com%2Fana%2Fstatus%2F2135412892975722785&/);
});

test('someone else’s post, a display name and part of an address prove nothing', async () => {
  assert.equal((await ask(POST, ADDRESS, x({ author_url: 'https://x.com/mallory' }))).reason, 'different-author');
  assert.equal((await ask(POST, ADDRESS, x({ html: `<blockquote><p>hello</p>&mdash; ${ADDRESS} (@ana)</blockquote>` }))).proven, false);
  assert.equal((await ask(POST, ADDRESS, x({ html: `<blockquote><p>${ADDRESS}x</p></blockquote>` }))).proven, false);
});

test('only X posts and wallet addresses are looked up', async () => {
  const never = async () => { throw new Error('should not fetch'); };
  for (const post of ['https://evil.example/ana/status/21354128', 'https://x.com.evil.example/ana/status/21354128', 'http://x.com/ana/status/21354128', 'https://x.com/ana', '']) {
    assert.equal((await ask(post, ADDRESS, never)).status, 400, post);
  }
  assert.equal((await ask(POST, '<script>', never)).status, 400);
});

test('a missing post is a no, and an outage is not', async () => {
  assert.deepEqual([(await ask(POST, ADDRESS, x({}, 404))).proven, (await ask(POST, ADDRESS, x({}, 500))).status], [false, 502]);
  assert.equal((await ask(POST, ADDRESS, async () => { throw new Error('down'); })).reason, 'x-unavailable');
});
