// node --experimental-strip-types --test tests/ether-tides-player.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { etherTidesResponse, isEtherTidesPlayer } from '../functions/_lib/ether-tides-player.ts';

const gallery = '/nouns-money/ether-tides/';
const headers = { 'X-Frame-Options': 'SAMEORIGIN', 'Content-Type': 'text/html', 'X-Content-Type-Options': 'nosniff' };
const read = path => readFileSync(new URL('../public' + path, import.meta.url), 'utf8');

test('the six published animation URLs can play without changing their contents', async () => {
  const excluded = JSON.parse(read('/_routes.json')).exclude;
  for (let n=1; n<=6; n++) {
    const path = new URL(JSON.parse(read(gallery+'metadata/'+n+'.json')).animation_url).pathname;
    assert.ok(isEtherTidesPlayer(path));
    assert.equal(excluded.some(p => p.endsWith('*') ? path.startsWith(p.slice(0,-1)) : p===path), false);
    const html = read(path+'index.html');
    for (const get of [true,false]) {
      const output = await etherTidesResponse(new Response(get ? html : null,{headers}),get);
      assert.equal(await output.text(), get ? html : '');
      assert.equal(output.headers.get('X-Frame-Options'),null);
      assert.equal(output.headers.get('X-Content-Type-Options'),'nosniff');
      assert.equal(output.headers.get('Access-Control-Allow-Origin'),'*');
      assert.match(output.headers.get('Content-Security-Policy'),/frame-ancestors 'self' https:\/\/opensea\.io /);
      assert.match(output.headers.get('Content-Security-Policy'),/connect-src 'none'/);
    }
  }
});
test('unknown routes, fallback HTML, errors and other types keep the site frame policy', async () => {
  for (const path of ['/',gallery,gallery+'play/other/',gallery+'play/beacon/extra/',gallery+'play/player.js',gallery+'metadata/1.json']) assert.equal(isEtherTidesPlayer(path),false);
  for (const res of [new Response('missing',{status:404,headers}),new Response('<p>home</p>',{headers}),new Response('{}',{headers:{...headers,'Content-Type':'application/json'}})]) {
    assert.equal(await etherTidesResponse(res,true),res);
    assert.equal(res.headers.get('X-Frame-Options'),'SAMEORIGIN');
  }
});
