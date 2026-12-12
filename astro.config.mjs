// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Static output: Vercel serves dist/ directly, no adapter needed.
// PUBLIC_SITE_URL is the production domain; set it in Vercel before launch (see CLIENT-TODO.md).
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://global-horizons.vercel.app',
  output: 'static',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
