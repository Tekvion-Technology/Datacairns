// @ts-check
import { defineConfig } from 'astro/config';

// Pages are prerendered to ./dist and served by the Worker as static assets
// (free and unmetered on Cloudflare). Dynamic features live in worker/index.ts.
export default defineConfig({
  site: 'https://datacairns.com',
  output: 'static',
  trailingSlash: 'ignore',
  // `files` instead of the default `_astro`, so browsers that saved a "not found" there fetch the files afresh.
  build: { format: 'directory', assets: 'files' },
  // Use case photos uploaded in Strapi are optimized at build time.
  image: { domains: ['stripi.tekvion-me.com'] },
});
