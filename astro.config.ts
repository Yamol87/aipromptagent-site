import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import catalog from './src/data/products.json';
import { siteConfig } from './src/config/site';

const redirects: Record<string, string> = {};
for (const product of catalog.products) {
  redirects[`/${product.legacy_hostinger_slug}`] = `/packs/${product.slug}/`;
}

export default defineConfig({
  site: siteConfig.url,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/thank-you'),
    }),
  ],
});
