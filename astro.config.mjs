import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Override with SITE_URL when deploying to a preview/staging domain.
const site = process.env.SITE_URL || 'https://longboardswrapsandbowls.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  image: { layout: 'constrained' },
});
