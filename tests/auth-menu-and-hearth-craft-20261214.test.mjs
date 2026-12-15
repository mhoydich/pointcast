import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('AuthMenu keeps working sign-in methods upfront and tucks preview wallets into a disclosure without id attributes', () => {
  const menu = read('src/components/AuthMenu.astro');
  assert.doesNotMatch(menu, /\sid=/);
  const detailsMatch = menu.match(/<details class="auth-menu__more[^"]*">([\s\S]*?)<\/details>/);
  assert.ok(detailsMatch, 'expected collapsible details block for preview providers');
  const details = detailsMatch[1];
  for (const provider of ['apple', 'metamask', 'phantom', 'temple', 'umami']) {
    assert.match(details, new RegExp(`data-provider="${provider}"`));
  }
  const beforeDetails = menu.slice(0, menu.indexOf('<details class="auth-menu__more'));
  for (const liveProvider of ['passkey', 'kukai', 'google', 'github', 'x']) {
    assert.match(beforeDetails, new RegExp(`data-provider="${liveProvider}"`));
  }
});

test('Hearth front door and Campfire Toss log page link back to PointCast alongside Full Loom', () => {
  for (const page of ['src/pages/loom/hearth/index.astro', 'src/pages/loom/hearth/log.astro']) {
    const src = read(page);
    assert.match(src, /href="\/loom#directory"[^>]*>Full Loom/);
    assert.match(src, /href="\/"[^>]*>PointCast/);
  }
});
