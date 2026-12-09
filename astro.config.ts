import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import catalog from './src/data/products.json';
import { siteConfig } from './src/config/site';

const redirects: Record<string, string> = {};
for (const product of catalog.products) {
  redirects[`/${product.legacy_hostinger_slug}`] = `/packs/${product.slug}/`;
}

// /cookies/ has no page of its own: the cookie notice lives in the Privacy Policy.
redirects['/cookies'] = '/privacy/#cookies';

// lastmod for blog posts only (their pubDate / updatedDate). Other pages get none rather than a fake date.
const postDates = new Map<string, string>();
for (const file of readdirSync('./src/content/blog').filter((name) => name.endsWith('.md'))) {
  const text = readFileSync(`./src/content/blog/${file}`, 'utf8');
  const updated = text.match(/^updatedDate:\s*"?([0-9-]+)/m)?.[1];
  const published = text.match(/^pubDate:\s*"?([0-9-]+)/m)?.[1];
  const date = updated ?? published;
  if (date) postDates.set(`${siteConfig.url}/blog/${file.replace(/\.md$/, '')}/`, new Date(date).toISOString());
}

// Remove /privacy/ and /terms/ from this list once legal review is done and they are indexable.
const excluded = ['/404', '/thank-you', '/privacy/', '/terms/'];

export default defineConfig({
  site: siteConfig.url,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !excluded.some((part) => page.includes(part)),
      serialize(item) {
        const lastmod = postDates.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
