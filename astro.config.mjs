// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Indexing gate. Unset or a *.vercel.app URL means a preview site: noindex, no sitemap, robots Disallow.
// Keep this rule identical to `indexable` in src/data/site.ts. Reads .env as well as the process environment.
const env = { ...loadEnv(process.env.NODE_ENV === 'development' ? 'development' : 'production', process.cwd(), 'PUBLIC_'), ...process.env };
const siteUrl = env.PUBLIC_SITE_URL || '';
const indexable = siteUrl !== '' && !siteUrl.includes('vercel.app');

// Static output: Vercel serves dist/ directly, no adapter needed.
export default defineConfig({
  site: siteUrl || 'https://global-horizons.vercel.app',
  output: 'static',
  // One stylesheet on a single page: inline it, so the render-blocking CSS costs no extra round trip.
  build: { inlineStylesheets: 'always' },
  integrations: indexable ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
});
