// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://astro.build/config
export default defineConfig({
  site: 'https://pointcast.xyz',
  outDir: './.dist-build',
  integrations: [sitemap({
    // Include custom pointcast-authored sitemaps in the canonical Astro index.
    // robots.txt already advertises these individually; this keeps sitemap-index
    // (the one most crawlers start with) complete.
    customSitemaps: [
      'https://pointcast.xyz/sitemap-discovery.xml',
      'https://pointcast.xyz/sitemap-blocks.xml',
    ],
  })],
  vite: {
    plugins: [
      // Taquito + @airgap/beacon-sdk reference Node globals (process, Buffer,
      // etc.) that don't exist in the browser. Polyfill them so the on-chain
      // mint flow runs cleanly without "process is not defined" errors.
      nodePolyfills({
        include: ['buffer', 'process', 'util', 'stream', 'events', 'crypto'],
        globals: { Buffer: true, global: true, process: true },
        protocolImports: false,
      }),
      tailwindcss(),
    ],
    define: {
      // Belt-and-suspenders — some libs check this at module load time.
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
  },
});
