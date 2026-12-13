#!/usr/bin/env node
// node scripts/smoke-paddle-watch.mjs --origin http://localhost:8788 [--expect-sales=open]
import assert from 'node:assert/strict';
import { parseArgs } from 'node:util';

const usage = 'node scripts/smoke-paddle-watch.mjs --origin <http(s)://host[:port]> [--expect-sales=paused|open]';
const canonical = 'https://pointcast.xyz';
const oracle = '/api/agent/oracle';

function advertisedRoute(raw, origin) {
  const link = new URL(raw, origin);
  assert.ok([canonical, origin].includes(link.origin) && !link.username && !link.password && !link.hash,
    'Watch manifest references an unexpected origin or credentials');
  assert.equal(link.pathname, oracle, 'Unexpected Watch oracle path');
  // Published manifests use canonical URLs even on preview deployments.
  const target = new URL(oracle, origin);
  target.search = link.search;
  return target;
}

async function smoke(origin, sales) {
  async function probe(url, { body, html } = {}) {
    let target = new URL(url, origin);
    for (let i = 0; i < 3; i++) {
      assert.equal(target.origin, origin, 'Smoke requests must stay on the selected origin');
      assert.ok(!target.username && !target.password, 'Credentialed URLs are unsupported');
      const headers = { 'User-Agent': 'pointcast-paddle-watch-smoke/1.0', Accept: html ? 'text/html' : 'application/json' };
      if (body) headers['Content-Type'] = 'application/json';
      const res = await fetch(target, {
        method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body),
        credentials: 'omit', redirect: 'manual', signal: AbortSignal.timeout(15_000),
      });
      console.log(`${body ? 'POST' : 'GET'} ${target.pathname}${target.search} → ${res.status}`);
      if (res.status >= 300 && res.status < 400) {
        assert.ok(html && res.headers.has('location'), 'Unexpected redirect from a Watch endpoint');
        target = new URL(res.headers.get('location'), target);
        continue;
      }
      assert.equal(res.headers.has('payment-response'), false, 'Unexpected settlement response to an unsigned request');
      return res;
    }
    throw new Error('Too many Watch page redirects');
  }

  const page = await probe('/paddles/watch/?nobeacon=1', { html: true });
  assert.equal(page.status, 200);
  assert.match(await page.text(), /\bid=["']paddle-watch["']/, 'Paddle Watch HTML marker missing');
  const manifestResponse = await probe('/paddles/watch.json');
  assert.equal(manifestResponse.status, 200);
  const manifest = await manifestResponse.json();
  const { preview, answer } = manifest.oracle;
  assert.equal(manifest.name, 'Paddle Watch');
  assert.equal(preview.method, 'GET');
  assert.equal(answer.method, 'POST');
  const previewUrl = advertisedRoute(preview.url, origin);
  const answerUrl = advertisedRoute(answer.url, origin);
  assert.equal(answerUrl.search, '', 'Expected an unfiltered answer route');
  const { watch, since } = answer.exampleBody;
  assert.ok(manifest.models.some(model => model.id === watch), 'Unknown example paddle');
  assert.match(since, /^\d{4}-\d{2}-\d{2}$/);
  const params = previewUrl.searchParams;
  assert.deepEqual([...params.keys()].sort(), ['preview', 'since', 'watch']);
  assert.deepEqual(Object.fromEntries(params), { preview: '1', watch, since });
  const expected = manifest.events.filter(event => event.paddle === watch && event.published > since);
  assert.ok(expected.length > 0, 'The advertised sample has no published changes');

  const freeResponse = await probe(previewUrl);
  assert.equal(freeResponse.status, 200);
  assert.equal(freeResponse.headers.has('payment-required'), false);
  const free = await freeResponse.json();
  assert.equal(free.preview, true);
  assert.equal(free.state, 'published_changes');
  assert.equal(free.paddle, watch);
  assert.equal(free.since, since);
  assert.equal(free.matched, expected.length, 'Preview count disagrees with manifest');
  assert.equal(free.salesEnabled, sales === 'open', 'Unexpected Watch sales flag');

  // The latest known event day is exclusive, so this window must be empty.
  const latest = expected.map(event => event.published).sort().at(-1);
  assert.equal(free.latestPublished, latest, 'Preview latest day disagrees with manifest');
  const empty = { watch, since: latest };
  const baseUrl = new URL('/api/oracle/paddles', origin);
  baseUrl.search = new URLSearchParams(empty).toString();
  for (const [url, options] of [[answerUrl, { body: empty }], [baseUrl, {}]]) {
    const response = await probe(url, options);
    assert.equal(response.status, 200);
    assert.equal(response.headers.has('payment-required'), false);
    const data = await response.json();
    assert.equal(data.state, 'no_published_changes');
    assert.equal(data.matched, 0);
    assert.equal(data.transactionSent, false);
  }

  const offer = await probe(answerUrl, { body: { watch, since } });
  if (sales === 'paused') {
    assert.equal(offer.status, 503);
    assert.equal(offer.headers.has('payment-required'), false);
    const data = await offer.json();
    assert.equal(data.code, 'watch_sales_paused');
    assert.equal(data.transactionSent, false);
  } else {
    assert.equal(offer.status, 402);
    const terms = JSON.parse(Buffer.from(offer.headers.get('payment-required') ?? '', 'base64').toString());
    assert.equal(terms.x402Version, 2);
    assert.ok(terms.accepts.some(t => t.scheme === 'exact' && t.network === 'eip155:42793' &&
      t.amount === '10000' && t.asset?.toLowerCase() === '0x796ea11fa2dd751ed01b53c372ffdb4aaa8f00f9'),
    'Expected a one-cent USDC quote on Etherlink');
  }
  const changes = expected.length === 1 ? 'change' : 'changes';
  console.log(`PASS ${watch} after ${since}, ${expected.length} published ${changes}, Watch sales ${sales}.`);
}

try {
  const { values } = parseArgs({ options: {
    origin: { type: 'string' }, 'expect-sales': { type: 'string', default: 'paused' }, help: { type: 'boolean' },
  } });
  if (values.help) console.log(usage);
  else {
    assert.ok(values.origin, usage);
    const origin = new URL(values.origin);
    assert.ok(['https:', 'http:'].includes(origin.protocol) && origin.pathname === '/' &&
      !origin.username && !origin.password && !origin.search && !origin.hash, usage);
    assert.ok(['open', 'paused'].includes(values['expect-sales']), usage);
    await smoke(origin.origin, values['expect-sales']);
  }
} catch (error) {
  console.error('Paddle Watch smoke failed:', error.message);
  process.exitCode = 1;
}
