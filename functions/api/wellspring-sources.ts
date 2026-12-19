/**
 * /api/wellspring-sources — Live Tezos Blockchain & Tumblr Community Content Bridge.
 *
 * Zero API keys required!
 * - GET ?source=tezos&community=pointcast-nouns|pointcast-editions|pointcast-mugs|tezos-live|KT1...
 *   Fetches live FA2 tokens from Tezos Mainnet via TzKT public API (https://api.tzkt.io),
 *   resolves IPFS display URIs, and returns normalized Wellspring Community feed items.
 *
 * - GET ?source=tumblr&blog=archatlas|thisiscolossal|butdoesitfloat|staff|<any-blog>
 *   Fetches public Tumblr RSS feeds (https://<blog>.tumblr.com/rss), parses posts/images/tags,
 *   and returns normalized Wellspring Community feed items.
 */

const HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60',
  'X-Content-Type-Options': 'nosniff',
};

export const TEZOS_COMMUNITIES: Record<string, { id: string; name: string; contract?: string; description: string; badge: string }> = {
  'pointcast-editions': {
    id: 'pointcast-editions',
    name: 'PointCast Editions (Tezos)',
    contract: 'KT1Qc77qoVQadgwCqrqscWsgQ75aa3Rt1MrP',
    description: 'Live PointCast & Mike Hoydich Tezos FA2 editions on mainnet.',
    badge: 'PointCast · KT1Qc7…',
  },
  'pointcast-nouns': {
    id: 'pointcast-nouns',
    name: 'Visit Nouns FA2 (Tezos)',
    contract: 'KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh',
    description: 'On-chain Visit Nouns seeds (0–1199) minted live on PointCast.',
    badge: 'Visit Nouns · KT1LP1…',
  },
  'pointcast-mugs': {
    id: 'pointcast-mugs',
    name: 'PointCast Objects & Mugs',
    contract: 'KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt',
    description: 'PointCast Coffee Mugs & collectible El Segundo objects on Tezos.',
    badge: 'Objects · KT1JQ3…',
  },
  'tezos-live': {
    id: 'tezos-live',
    name: 'Tezos Mainnet Live Art',
    description: 'Freshly active FA2 artworks across the global Tezos art community.',
    badge: 'Tezos Mainnet',
  },
};

export const TUMBLR_COMMUNITIES: Record<string, { slug: string; name: string; description: string }> = {
  archatlas: { slug: 'archatlas', name: 'ARCHatlas', description: 'Architecture, mid-century pavilions, spatial design & art.' },
  thisiscolossal: { slug: 'thisiscolossal', name: 'Colossal', description: 'Visual art, sculpture, craft, nature & generative wonders.' },
  butdoesitfloat: { slug: 'butdoesitfloat', name: 'But Does It Float', description: 'Surreal editorial imagery, fine art & playful aesthetics.' },
  staff: { slug: 'staff', name: 'Tumblr Staff', description: 'Community dispatches and internet culture from Tumblr HQ.' },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

const IPFS_GATEWAYS = [
  'https://ipfs.filebase.io/ipfs/',
  'https://magic.decentralized-content.com/ipfs/',
  'https://gateway.pinata.cloud/ipfs/',
];

const COFFEE_MUG_SLUGS: Record<string, string> = {
  '0': 'ceramic',
  '1': 'espresso',
  '2': 'latte',
  '3': 'paper',
  '4': 'bistro',
};

function extractIpfsPath(uri?: string): string {
  if (!uri || typeof uri !== 'string') return '';
  const clean = uri.trim();
  if (clean.startsWith('ipfs://ipfs/')) return clean.slice(12);
  if (clean.startsWith('ipfs://')) return clean.slice(7);
  return '';
}

export function cleanTezosText(raw: unknown): string {
  if (raw == null) return '';
  return String(raw)
    .replace(/^\u0005\u0001(?:\\u0000|\u0000){3}[\s\S]/, '')
    .replace(/^[\u0000-\u001f]+/, '')
    .trim();
}

export function resolveIpfsUrl(uri?: string): string {
  if (!uri || typeof uri !== 'string') return '';
  const clean = cleanTezosText(uri);
  const ipfsPath = extractIpfsPath(clean);
  if (ipfsPath) return `${IPFS_GATEWAYS[0]}${ipfsPath}`;
  if (clean.startsWith('ar://')) return `https://arweave.net/${clean.slice(5)}`;
  if (/^https?:\/\//i.test(clean)) return clean;
  return '';
}

export function resolveTezosMedia(
  cAddr: string,
  tokenId: string,
  meta: Record<string, unknown>,
): { imageUrl: string; imageFallbacks: string[] } {
  const urls: string[] = [];
  const add = (u?: string) => {
    if (u && !urls.includes(u)) urls.push(u);
  };

  // Canonical first-party PointCast contracts with instant local / SVG art
  if (cAddr === 'KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh' && /^\d+$/.test(tokenId)) {
    add(`https://noun.pics/${Number(tokenId) % 1200}.svg`);
    add(`/api/tezos-token-card/${tokenId}.svg`);
  }
  if (cAddr === 'KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt' && COFFEE_MUG_SLUGS[tokenId]) {
    add(`/images/coffee-mugs/${COFFEE_MUG_SLUGS[tokenId]}.svg`);
  }

  const rawUris = [meta.displayUri, meta.thumbnailUri, meta.artifactUri, meta.image]
    .map((u) => cleanTezosText(u))
    .filter(Boolean);

  const ipfsPaths: string[] = [];
  const directUrls: string[] = [];
  for (const raw of rawUris) {
    const ipfsPath = extractIpfsPath(raw);
    if (ipfsPath) {
      if (!ipfsPaths.includes(ipfsPath)) ipfsPaths.push(ipfsPath);
    } else {
      const direct = resolveIpfsUrl(raw);
      if (direct && !directUrls.includes(direct)) directUrls.push(direct);
    }
  }

  // Prefer Objkt's CORS-enabled asset CDN for IPFS-backed FA2 tokens (ipfs.io/dweb.link rate-limit with 429)
  const useObjktCdn = Boolean(cAddr && tokenId !== '' && (ipfsPaths.length > 0 || cAddr === 'KT1Qc77qoVQadgwCqrqscWsgQ75aa3Rt1MrP'));
  if (useObjktCdn) {
    add(`https://assets.objkt.media/file/assets-003/${cAddr}/${tokenId}/thumb400`);
  }

  for (const u of directUrls) add(u);

  for (const ipfsPath of ipfsPaths.slice(0, 2)) {
    for (const gw of IPFS_GATEWAYS) {
      add(`${gw}${ipfsPath}`);
    }
  }

  if (useObjktCdn) {
    add(`https://assets.objkt.media/file/assets-003/${cAddr}/${tokenId}/thumb288`);
  }

  return {
    imageUrl: urls[0] || '',
    imageFallbacks: urls.slice(1),
  };
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function parseTumblrRss(xml: string, blogSlug: string) {
  const channelTitleMatch = xml.match(/<channel>[\s\S]*?<title>([\s\S]*?)<\/title>/i);
  const channelTitle = stripTags(decodeHtmlEntities(channelTitleMatch?.[1] || blogSlug));
  const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 14);
  const items = [];

  for (let i = 0; i < itemMatches.length; i++) {
    const block = itemMatches[i][1];
    const titleRaw = block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '';
    const linkRaw = block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || `https://${blogSlug}.tumblr.com/`;
    const descRaw = block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || '';
    const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || new Date().toISOString();
    const guid = block.match(/<guid[^>]*>([\s\S]*?)<\/guid>/i)?.[1] || `${blogSlug}-${i}`;
    const categories = [...block.matchAll(/<category>([\s\S]*?)<\/category>/gi)]
      .map((m) => stripTags(decodeHtmlEntities(m[1])))
      .filter(Boolean)
      .slice(0, 5);

    const decodedDesc = decodeHtmlEntities(descRaw);
    const imgMatch =
      decodedDesc.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i) ||
      decodedDesc.match(/(https?:\/\/\d+\.media\.tumblr\.com\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp|gif))/i);
    const imageUrl = imgMatch?.[1] || '';
    const title = stripTags(decodeHtmlEntities(titleRaw)).slice(0, 110);
    const bodyText = stripTags(decodedDesc).slice(0, 260);
    const text = title && bodyText && !bodyText.startsWith(title.slice(0, 25))
      ? `${title} — ${bodyText}`
      : (title || bodyText || `Post from ${blogSlug}.tumblr.com`);

    items.push({
      id: `tumblr-${blogSlug}-${i}-${guid.replace(/[^a-z0-9]/gi, '').slice(-8)}`,
      source: 'tumblr',
      communityId: `tumblr:${blogSlug}`,
      communityName: channelTitle || blogSlug,
      blogSlug,
      title: title || `${channelTitle} #${i + 1}`,
      text,
      imageUrl,
      externalUrl: stripTags(decodeHtmlEntities(linkRaw)),
      tags: categories,
      at: new Date(pubDate).toISOString(),
    });
  }

  return { channelTitle, items };
}

async function fetchTezosItems(communityParam: string) {
  const clean = communityParam.trim() || 'pointcast-editions';
  const preset = TEZOS_COMMUNITIES[clean];
  const isCustomKt1 = /^KT1[1-9A-HJ-NP-Za-km-z]{33}$/.test(clean);
  const contract = preset?.contract || (isCustomKt1 ? clean : '');

  let tzktUrl = 'https://api.tzkt.io/v1/tokens?standard=fa2&metadata.displayUri.null=false&sort.desc=lastLevel&limit=14';
  if (contract) {
    tzktUrl = `https://api.tzkt.io/v1/tokens?contract=${encodeURIComponent(contract)}&sort.desc=id&limit=16`;
  }

  const r = await fetch(tzktUrl, {
    headers: { Accept: 'application/json', 'User-Agent': 'PointCast-Wellspring-V2/2.0' },
  });
  if (!r.ok) {
    return { ok: false, error: `tzkt_${r.status}`, items: [] };
  }
  const rawTokens = (await r.json()) as Array<Record<string, unknown>>;
  const items = [];

  for (const tok of rawTokens) {
    const meta = (tok.metadata || {}) as Record<string, unknown>;
    const cObj = (tok.contract || {}) as Record<string, string>;
    const cAddr = cObj.address || contract || '';
    const tokenId = String(tok.tokenId ?? '0');
    const name = cleanTezosText(meta.name) || (cAddr === 'KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh' ? `Visit Noun #${tokenId}` : `Tezos FA2 #${tokenId}`);
    const desc = cleanTezosText(meta.description) || `On-chain Tezos FA2 token #${tokenId} on ${cAddr.slice(0, 10)}…`;
    const { imageUrl, imageFallbacks } = resolveTezosMedia(cAddr, tokenId, meta);
    const creators = Array.isArray(meta.creators) ? meta.creators.map(String) : [];
    const minterObj = (tok.firstMinter || {}) as Record<string, string>;
    const artist = creators[0] || minterObj.alias || (minterObj.address ? `${minterObj.address.slice(0, 8)}…${minterObj.address.slice(-4)}` : 'Tezos Creator');

    items.push({
      id: `xtz-${cAddr.slice(-8)}-${tokenId}`,
      source: 'tezos',
      communityId: `tezos:${preset?.id || cAddr}`,
      communityName: preset?.name || `Tezos ${cAddr.slice(0, 8)}…`,
      contract: cAddr,
      tokenId,
      title: name.slice(0, 96),
      text: `${name} — ${desc.slice(0, 220)}`,
      artist: String(artist).slice(0, 48),
      imageUrl,
      imageFallbacks,
      holdersCount: Number(tok.holdersCount || 1),
      totalSupply: String(tok.totalSupply || '1'),
      objktUrl: `https://objkt.com/tokens/${cAddr}/${tokenId}`,
      tzktUrl: `https://tzkt.io/${cAddr}/tokens/${tokenId}`,
      tags: Array.isArray(meta.tags) ? meta.tags.map(String).slice(0, 5) : ['tezos', 'fa2'],
      at: String(tok.lastTime || tok.firstTime || new Date().toISOString()),
    });
  }

  return {
    ok: true,
    source: 'tezos',
    community: preset || { id: contract, name: `Contract ${contract.slice(0, 10)}…`, contract, description: 'Custom Tezos FA2 contract', badge: contract.slice(0, 10) },
    communities: Object.values(TEZOS_COMMUNITIES),
    items,
  };
}

async function fetchTumblrItems(blogParam: string) {
  const slug = blogParam
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\.tumblr\.com.*$/, '')
    .replace(/[^a-z0-9-]/g, '') || 'archatlas';

  const rssUrl = `https://${slug}.tumblr.com/rss`;
  const r = await fetch(rssUrl, {
    headers: { Accept: 'application/rss+xml, application/xml, text/xml', 'User-Agent': 'PointCast-Wellspring-V2/2.0' },
  });
  if (!r.ok) {
    return { ok: false, error: `tumblr_${r.status}`, blog: slug, items: [] };
  }
  const xml = await r.text();
  const parsed = parseTumblrRss(xml, slug);

  return {
    ok: true,
    source: 'tumblr',
    blog: slug,
    channelTitle: parsed.channelTitle,
    communities: Object.values(TUMBLR_COMMUNITIES),
    items: parsed.items,
  };
}

export async function handleWellspringSourcesRequest(request: Request): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: HEADERS });
  }
  if (request.method !== 'GET') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  const url = new URL(request.url);
  const source = (url.searchParams.get('source') || 'catalog').toLowerCase();

  try {
    if (source === 'tezos') {
      const community = url.searchParams.get('community') || 'pointcast-editions';
      const data = await fetchTezosItems(community);
      return json(data, data.ok ? 200 : 502);
    }
    if (source === 'tumblr') {
      const blog = url.searchParams.get('blog') || 'archatlas';
      const data = await fetchTumblrItems(blog);
      return json(data, data.ok ? 200 : 502);
    }
    return json({
      ok: true,
      tezosCommunities: Object.values(TEZOS_COMMUNITIES),
      tumblrCommunities: Object.values(TUMBLR_COMMUNITIES),
    });
  } catch (err) {
    return json({ ok: false, error: err instanceof Error ? err.message : 'source_fetch_failed', items: [] }, 502);
  }
}

export const onRequest: PagesFunction = async (ctx) => {
  return handleWellspringSourcesRequest(ctx.request);
};
