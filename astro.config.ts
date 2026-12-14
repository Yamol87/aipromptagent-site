import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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

// Old root URLs that Search Console still shows. GitHub Pages has no server 301,
// so Astro emits a static page and the build hook below also writes the no-slash file.
const legacyRedirects = [
  { from: '/chatgpt-prompts-for-etsy-seo', to: '/blog/chatgpt-prompts-for-etsy-listings/' },
  {
    from: '/chatgpt-prompts-for-real-estate-listing-descriptions',
    to: '/blog/chatgpt-prompts-for-real-estate-listing-descriptions/',
  },
  { from: '/store', to: '/shop/' },
] as const;
for (const rule of legacyRedirects) redirects[rule.from] = rule.to;

const redirectPathnames = new Set<string>();
for (const from of Object.keys(redirects)) {
  const base = from.split('#')[0];
  const withSlash = base.endsWith('/') ? base : `${base}/`;
  redirectPathnames.add(withSlash);
  redirectPathnames.add(withSlash.slice(0, -1));
}

// lastmod for articles only (their pubDate / updatedDate). Other pages get none rather than a fake date.
const postDates = new Map<string, string>();
for (const file of readdirSync('./src/content/blog').filter((name) => name.endsWith('.md'))) {
  const text = readFileSync(`./src/content/blog/${file}`, 'utf8');
  const updated = text.match(/^updatedDate:\s*"?([0-9-]+)/m)?.[1];
  const published = text.match(/^pubDate:\s*"?([0-9-]+)/m)?.[1];
  const date = updated ?? published;
  if (!date) continue;
  const permalink = text.match(/^permalink:\s*"([^"]+)"/m)?.[1];
  const route = permalink
    ? permalink.endsWith('/')
      ? permalink
      : `${permalink}/`
    : `/blog/${file.replace(/\.md$/, '')}/`;
  postDates.set(`${siteConfig.url}${route}`, new Date(date).toISOString());
}

// Remove /privacy/ and /terms/ from this list once legal review is done and they are indexable.
const excluded = ['/404', '/thank-you', '/privacy/', '/terms/'];

function redirectDocument(to: string): string {
  const absolute = new URL(to, siteConfig.url).href;
  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<title>Redirecting</title>
<link rel="canonical" href="${absolute}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${to}">
<script>location.replace(${JSON.stringify(to)})</script>
</head>
<body>
<p><a href="${to}">Continue</a></p>
</body>
</html>
`;
}

/** Directory index (slash URL) plus a sibling .html file (no-slash URL on GitHub Pages). */
function ensureSlashVariants() {
  return {
    name: 'slash-variants',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL | string }) => {
        const root = typeof dir === 'string' ? dir : fileURLToPath(dir);
        for (const rule of legacyRedirects) {
          const name = rule.from.replace(/^\//, '');
          const html = redirectDocument(rule.to);
          mkdirSync(path.join(root, name), { recursive: true });
          writeFileSync(path.join(root, name, 'index.html'), html);
          writeFileSync(path.join(root, `${name}.html`), html);
        }
        const article = path.join(root, 'ai-reward-hacking-examples', 'index.html');
        if (!existsSync(article)) {
          throw new Error('Missing dist/ai-reward-hacking-examples/index.html');
        }
        copyFileSync(article, path.join(root, 'ai-reward-hacking-examples.html'));
      },
    },
  };
}

export default defineConfig({
  site: siteConfig.url,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (redirectPathnames.has(pathname)) return false;
        return !excluded.some((part) => page.includes(part));
      },
      serialize(item) {
        const lastmod = postDates.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    ensureSlashVariants(),
  ],
});
