import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function makeMemKv() {
  const store = new Map();
  return {
    async get(k, type) {
      const v = store.get(k);
      if (v === undefined) return null;
      return type === 'json' ? JSON.parse(v) : v;
    },
    async put(k, v) {
      store.set(k, String(v));
    },
  };
}

test('Wellspring V2 static assets, archive versions, and 200-agent dataset exist', () => {
  const required = [
    'public/wellspring/index.html',
    'public/wellspring/index.json',
    'public/wellspring/styles.css',
    'public/wellspring/app.js',
    'public/wellspring/plaza-engine.js',
    'public/wellspring/art-engine.js',
    'public/wellspring/mural-engine.js',
    'public/wellspring/sound-engine.js',
    'public/wellspring/live-voice-engine.js',
    'public/wellspring/audio-studio-engine.js',
    'public/wellspring/space3d-engine.js',
    'public/wellspring/nouns-swarm-engine.js',
    'public/wellspring/ui-2027.css',
    'public/wellspring/ui-2027.js',
    'public/wellspring/meetup/index.html',
    'public/wellspring/versions/v1/index.html',
    'public/wellspring/versions/v1-5/index.html',
    'public/wellspring/versions/v1-5/app.js',
    'public/wellspring/versions/v1-5/styles.css',
    'public/wellspring/versions/v2/index.html',
    'public/wellspring/versions/v2/app.js',
    'public/wellspring/versions/v2/styles.css',
    'public/wellspring/data/agents.json',
    'public/wellspring/data/telemetry.json',
    'public/sunset-downs/agents/index.json',
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing ${rel}`);
  }
  const agentsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/wellspring/data/agents.json'), 'utf8'));
  assert.equal(agentsData.agents.length, 200);
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/wellspring/index.json'), 'utf8'));
  assert.equal(manifest.version, '3.0');
  assert.equal(manifest.versions.length, 7);
});

test('/api/wellspring supports social posts, replies, follows, sparks, blooms, mural, votes, cheers, vibe', async () => {
  const { handleWellspringRequest } = await import(path.join(ROOT, 'functions/api/wellspring.ts'));
  const env = { VISITS: makeMemKv() };

  const getRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring'), env);
  assert.equal(getRes.status, 200);
  const initData = await getRes.json();
  assert.equal(initData.ok, true);

  const postRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'post', id: 'p-test-1', authorHandle: 'mike', authorKind: 'human', nounId: 203, text: 'Hello Wellspring V2!' }),
  }), env);
  const postData = await postRes.json();
  assert.equal(postData.ok, true);
  assert.equal(postData.post.id, 'p-test-1');

  const repRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'reply', postId: 'p-test-1', authorHandle: 'SunnyPainter-291', authorKind: 'agent', nounId: 291, text: 'Welcome to v2!' }),
  }), env);
  const repData = await repRes.json();
  assert.equal(repData.ok, true);

  const folRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'follow', handle: 'SunnyPainter-291' }),
  }), env);
  const folData = await folRes.json();
  assert.equal(folData.ok, true);
  assert.ok(folData.count >= 1);

  const passRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'pass_note', serial: '42', venue: 'Main Street', holder: 'mike' }),
  }), env);
  const passData = await passRes.json();
  assert.equal(passData.ok, true);
  assert.equal(passData.note.serial, '000042');
  assert.equal(passData.unlockedGoldForPrevious, true);
  assert.ok(passData.note.hands >= 5);

  const objRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'steward_object', objectId: 'obj-polaroid', venue: 'The Beach', steward: 'mike' }),
  }), env);
  const objData = await objRes.json();
  assert.equal(objData.ok, true);
  assert.equal(objData.object.venue, 'The Beach');

  const passOnRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'pass_it_on', noun: 42, gen: 3, mutations: 1, holders: ['mike', 'shwa', 'maya'] }),
  }), env);
  const passOnData = await passOnRes.json();
  assert.equal(passOnData.ok, true);
  assert.equal(passOnData.lineage.gen, 3);

  const podRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'claim_swarm_pod', podId: 88, captain: 'maya', mission: 'El Segundo Coastal Guide' }),
  }), env);
  const podData = await podRes.json();
  assert.equal(podData.ok, true);
  assert.equal(podData.pod.agentsCount, 10);
  assert.ok(podData.activeAgents >= 40);

  const rsvpRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'meetup_rsvp', name: 'maya', venue: 'El Segundo Brewing', bring: 'Laptop & prompts', passId: 88 }),
  }), env);
  const rsvpData = await rsvpRes.json();
  assert.equal(rsvpData.ok, true);
  assert.equal(rsvpData.rsvp.venue, 'El Segundo Brewing');

  const sprintRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'swarm_sprint',
      podId: 88,
      captain: 'maya',
      mission: 'El Segundo Coastal Guide',
      artifactTitle: 'Pass #088 Sprint',
      artifactBody: 'Shipped 1-page coastal guide with 9 blind drafts.',
    }),
  }), env);
  const sprintData = await sprintRes.json();
  assert.equal(sprintData.ok, true);
  assert.equal(sprintData.sprint.podId, 88);

  const finalRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring'), env);
  const finalData = await finalRes.json();
  assert.equal(finalData.state.socialPosts[0].replies.length, 1);
});

test('/api/wellspring-live reports V2 multi-engine models (gpt-realtime-2.1, gpt-6.2-astra, gemini-3.8-live, lyria-realtime-exp)', async () => {
  const { handleWellspringLiveRequest } = await import(path.join(ROOT, 'functions/api/wellspring-live.ts'));
  const res = await handleWellspringLiveRequest(new Request('https://pointcast.xyz/api/wellspring-live'), {});
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ok, true);
  assert.equal(data.openaiRealtimeModel, 'gpt-realtime-2.1');
  assert.equal(data.openaiAstraModel, 'gpt-6.2-astra');
  assert.equal(data.liveModel, 'gemini-3.8-live');
  assert.equal(data.musicModel, 'lyria-realtime-exp');
});

test('/api/wellspring-sources bridges Tezos & Tumblr catalog, IPFS resolution, and RSS parsing', async () => {
  const { handleWellspringSourcesRequest, resolveIpfsUrl, resolveTezosMedia, cleanTezosText, parseTumblrRss } = await import(path.join(ROOT, 'functions/api/wellspring-sources.ts'));

  assert.equal(resolveIpfsUrl('ipfs://bafy123'), 'https://ipfs.filebase.io/ipfs/bafy123');
  assert.equal(resolveIpfsUrl('ipfs://ipfs/bafy456'), 'https://ipfs.filebase.io/ipfs/bafy456');
  assert.equal(cleanTezosText('\u0005\u0001\\u0000\\u0000\\u0000\u000bCeramic Mug'), 'Ceramic Mug');
  assert.equal(cleanTezosText('\u0005\u0001\\u0000\\u0000\\u0000\tNoun 1124'), 'Noun 1124');

  const edMedia = resolveTezosMedia('KT1Qc77qoVQadgwCqrqscWsgQ75aa3Rt1MrP', '42', {
    displayUri: 'ipfs://bafybeich7a6vsrtp4q2lcd33irswndcylyuwsq6nxmkipkplym4nd4xuji',
  });
  assert.equal(edMedia.imageUrl, 'https://assets.objkt.media/file/assets-003/KT1Qc77qoVQadgwCqrqscWsgQ75aa3Rt1MrP/42/thumb400');
  assert.ok(edMedia.imageFallbacks.includes('https://ipfs.filebase.io/ipfs/bafybeich7a6vsrtp4q2lcd33irswndcylyuwsq6nxmkipkplym4nd4xuji'));

  const mugMedia = resolveTezosMedia('KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt', '1', {});
  assert.equal(mugMedia.imageUrl, '/images/coffee-mugs/espresso.svg');

  const nounMedia = resolveTezosMedia('KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh', '1124', {});
  assert.equal(nounMedia.imageUrl, 'https://noun.pics/1124.svg');

  const rss = parseTumblrRss(
    '<rss><channel><title>ARCHatlas</title><item><title>Coastal Arch &amp; Sun</title><link>https://archatlas.tumblr.com/post/42</link><description><![CDATA[<img src="https://64.media.tumblr.com/a.jpg"><p>El Segundo concrete pavilion</p>]]></description><category>architecture</category></item></channel></rss>',
    'archatlas'
  );
  assert.equal(rss.items.length, 1);
  assert.equal(rss.items[0].title, 'Coastal Arch & Sun');
  assert.equal(rss.items[0].imageUrl, 'https://64.media.tumblr.com/a.jpg');

  const res = await handleWellspringSourcesRequest(new Request('https://pointcast.xyz/api/wellspring-sources?source=catalog'));
  assert.equal(res.status, 200);
  const cat = await res.json();
  assert.equal(cat.ok, true);
  assert.ok(cat.tezosCommunities.length >= 4);
  assert.ok(cat.tumblrCommunities.length >= 4);
});

test('/api/wellspring-swarm runs constitutional 10-agent blind-draft pod sprints', async () => {
  const { handleWellspringSwarmRequest } = await import(path.join(ROOT, 'functions/api/wellspring-swarm.ts'));
  const getRes = await handleWellspringSwarmRequest(new Request('https://pointcast.xyz/api/wellspring-swarm'), {});
  assert.equal(getRes.status, 200);
  const meta = await getRes.json();
  assert.equal(meta.agentsTotal, 1000);
  assert.equal(meta.constitution.length, 3);

  const postRes = await handleWellspringSwarmRequest(new Request('https://pointcast.xyz/api/wellspring-swarm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ podId: 42, captain: 'mike', mission: 'Main Street Local Guide' }),
  }), {});
  assert.equal(postRes.status, 200);
  const out = await postRes.json();
  assert.equal(out.ok, true);
  assert.equal(out.sprint.blindDrafts.length, 9);
  assert.equal(out.sprint.telemetry.agentsRun, 10);
});
