/**
 * PointCast's two plain-text maps for AI readers, written when the site is built.
 *
 *   /llms.txt          src/data/llms-short.txt as it is: what PointCast is and where to start, on one page.
 *   /llms-catalog.txt  public/llms.txt under the catalog's own heading: every page, with a line about each.
 *
 * public/llms.txt keeps its name and place, because every desk adds its page's line there and about 140
 * tests read it. An assistant reads /llms.txt whole, though, and that file had grown to 210 KB by
 * December 30, 2026, so that address answers with the short guide.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const CATALOG_SOURCE = new URL('../../public/llms.txt', import.meta.url);
const SHORT_SOURCE = new URL('../data/llms-short.txt', import.meta.url);

export const CATALOG_HEAD = `# PointCast page catalog

> Every room, project and data file on PointCast, with a line about each. It is long, so search it. The short guide is https://pointcast.xyz/llms.txt.

`;

/** The catalog as it is published: the source file's sections, with everything above the first one replaced. */
export function catalogText(source) {
  const first = source.indexOf('\n## ');
  if (first === -1) throw new Error('public/llms.txt has no "## " section, so there is no catalog to publish');
  return CATALOG_HEAD + source.slice(first + 1);
}

/** Runs after the build has copied public/ into dir, so the short guide replaces the copied file. */
export function writeLlmsFiles(dir) {
  writeFileSync(new URL('llms-catalog.txt', dir), catalogText(readFileSync(CATALOG_SOURCE, 'utf8')));
  writeFileSync(new URL('llms.txt', dir), readFileSync(SHORT_SOURCE));
}

/** The one line in astro.config.mjs. */
export const llmsFiles = () => ({
  name: 'pointcast-llms-files',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      writeLlmsFiles(dir);
      logger.info('/llms.txt is the short guide and /llms-catalog.txt the page catalog');
    },
  },
});
