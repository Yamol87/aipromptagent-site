import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const catalog = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8'));

const rules = catalog.products.map((product) => ({
  from: `/${product.legacy_hostinger_slug}`,
  to: `/packs/${product.slug}/`,
}));

const htaccess = [
  '# Generated from src/data/products.json (legacy_hostinger_slug). Do not edit by hand.',
  '# Apache 301 redirects from old Hostinger paths to /packs/[slug]/.',
  ...rules.flatMap((rule) => [
    `RedirectMatch 301 ^${rule.from}/?$ ${rule.to}`,
  ]),
  '',
].join('\n');

const netlify = [
  '# Generated from src/data/products.json. Do not edit by hand.',
  ...rules.flatMap((rule) => [
    `${rule.from}  ${rule.to}  301`,
    `${rule.from}/  ${rule.to}  301`,
  ]),
  '',
].join('\n');

mkdirSync(path.resolve('public'), { recursive: true });
writeFileSync(path.resolve('public/.htaccess'), htaccess);
writeFileSync(path.resolve('public/_redirects'), netlify);
console.log(`Wrote ${rules.length} legacy redirects`);
