/**
 * /pairings/{mood}.json — agent payload for one mood pairing.
 *
 * Mirrors the /pairings/{mood} HTML page with a lightweight JSON
 * representation of the blocks + products keyed to a mood slug.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { checkoutHost, isPublicProduct, productPage } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

export const getStaticPaths: GetStaticPaths = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((b) => {
    if (b.data.mood) moods.add(b.data.mood);
  });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => moods.add(mood));
  });

  return Array.from(moods).map((mood) => {
    const matchingBlocks = blocks
      .filter((b) => b.data.mood === mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
    const matchingProducts = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());
    return {
      params: { mood },
      props: {
        mood,
        blocks: matchingBlocks,
        products: matchingProducts,
      },
    };
  });
};

type Props = {
  mood: string;
  blocks: CollectionEntry<'blocks'>[];
  products: CollectionEntry<'products'>[];
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { mood, blocks, products } = props;
  const template = resolveMoodTemplate(mood);

  const vibeProfile = products.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    mood,
    prettyMood: template.label,
    template,
    home: `https://pointcast.xyz/pairings/${mood}`,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: {
      mode: 'outbound-only',
      summary:
        'PointCast is a discovery and routing layer. Product checkout stays outbound at canonical shop surfaces.',
    },
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    vibeProfile,
    blocks: blocks.map((b) => ({
      id: b.data.id,
      channel: b.data.channel,
      type: b.data.type,
      title: b.data.title,
      dek: b.data.dek ?? null,
      timestamp: b.data.timestamp.toISOString(),
      url: `https://pointcast.xyz/b/${b.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${b.data.id}.json`,
      author: b.data.author,
    })),
    products: products.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      dek: p.data.dek ?? null,
      category: p.data.category ?? null,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      canonical: productPage(p.data.slug),
      image: p.data.image ?? [],
      pairsWithMood: p.data.pairsWithMood ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      author: p.data.author,
      source: p.data.source ?? null,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
};

