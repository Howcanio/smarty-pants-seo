import { defineConfig } from 'astro/config';
import { remarkAccessTokens } from './src/data/access.mjs';
import { REDIRECTS } from './src/data/archive.mjs';

// Canonical origin for every URL. On Render, RENDER_EXTERNAL_URL is the onrender address.
// Set SITE_URL to the Smarty Pants origin (e.g. https://somenodes.com; the old smartypants.network value is mapped to somenodes.com) when pages go live there.
const site = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://somenodes.com').replace(/\/+$/, '').replace('https://smartypants.network', 'https://somenodes.com');

export default defineConfig({
  redirects: { '/groups/pro/': '/groups/#roadmap', ...REDIRECTS, '/': 'https://somenodes.com/' },
  site,
  trailingSlash: 'always',
  build: { format: 'directory', assets: '_seo/astro' },
  markdown: { shikiConfig: { theme: 'github-dark' }, remarkPlugins: [remarkAccessTokens] },
});
