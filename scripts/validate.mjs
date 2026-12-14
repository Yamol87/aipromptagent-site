import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const catalog = JSON.parse(readFileSync(path.join(root, 'src/data/products.json'), 'utf8'));
const examples = JSON.parse(readFileSync(path.join(root, 'src/data/examples.json'), 'utf8'));
const site = readFileSync(path.join(root, 'src/config/site.ts'), 'utf8');
const payments = readFileSync(path.join(root, 'src/config/payments.ts'), 'utf8');
const delivery = readFileSync(path.join(root, 'src/config/delivery.ts'), 'utf8');

const errors = [];
const fail = (message) => errors.push(message);

if (catalog.products.length !== 12) fail(`expected 12 products, found ${catalog.products.length}`);
if (!site.includes("launchPriceEndsOn: '2026-12-31'")) fail('launch end date missing from site config');

const banned = [/133\+/, /42 Opinions/, /\bGTA\b/i, /Rockstar/i, /Mateusz/i, /\[CONFIRM\]/];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') continue;
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full);
    else if (/\.(astro|ts|tsx|js|mjs|md|css|json|html)$/.test(entry)) {
      if (full.endsWith('products.json')) continue;
      const text = readFileSync(full, 'utf8');
      for (const pattern of banned) {
        if (pattern.test(text)) fail(`${pattern} found in ${path.relative(root, full)}`);
      }
    }
  }
}
walk(path.join(root, 'src'));

const slugs = new Set();
for (const product of catalog.products) {
  if (slugs.has(product.slug)) fail(`duplicate slug ${product.slug}`);
  slugs.add(product.slug);
  if (!product.legacy_hostinger_slug) fail(`missing legacy slug for ${product.slug}`);
  if (!payments.includes(`'${product.slug}'`)) fail(`missing stripe link for ${product.slug}`);
  const deliveryAt = delivery.indexOf(`'${product.slug}'`);
  if (deliveryAt === -1) fail(`missing download for ${product.slug}`);
  else if (!delivery.slice(deliveryAt, deliveryAt + 280).includes('https://drive.google.com/')) {
    fail(`download URL missing for ${product.slug}`);
  }
  if (/gta/i.test(product.slug) || /gta/i.test(product.name)) fail(`GTA product present: ${product.slug}`);
}

const bySlug = Object.fromEntries(catalog.products.map((product) => [product.slug, product]));
function total(includes) {
  return includes.reduce((sum, slug) => sum + bySlug[slug].price_usd, 0);
}
const trio = bySlug['niche-trio-bundle'];
const all = bySlug['all-access-bundle'];
if (total(trio.includes) !== 72) fail(`trio compare-at should be 72, got ${total(trio.includes)}`);
if (72 - trio.price_usd !== 23) fail('trio savings should be 23');
if (total(all.includes) !== 228) fail(`all-access compare-at should be 228, got ${total(all.includes)}`);
if (228 - all.price_usd !== 129) fail('all-access savings should be 129');

for (const product of catalog.products) {
  if (product.launch_price_usd != null && product.price_usd !== 24) {
    fail(`${product.slug} launch pack should have regular price 24`);
  }
  if (product.launch_price_usd != null && product.launch_price_usd !== 19) {
    fail(`${product.slug} launch price should be 19`);
  }
}

if ((delivery.match(/downloadUrl: 'https:\/\//g) ?? []).length !== 12) fail('expected 12 download URLs');
if (!delivery.includes("label: 'Open your download folder'")) fail('all-access folder button label missing');

if (examples.length !== 21) fail(`expected 21 examples, found ${examples.length}`);
const counts = {};
for (const example of examples) counts[example.packSlug] = (counts[example.packSlug] ?? 0) + 1;
for (const [slug, count] of Object.entries(counts)) {
  if (count !== 3) fail(`${slug} should have 3 examples, has ${count}`);
}

const requiredImages = [
  'public/images/hero/hero-background-1920x1080.webp',
  'public/images/hero/hero-1920x1080.png',
  'public/images/og/og-default-1200x630.png',
  'public/images/logo/logo-wordmark-transparent.webp',
  'public/favicon-32.png',
  'public/icon-512.png',
];
for (const product of catalog.products) {
  requiredImages.push(`public/images/covers/${product.slug}-1200x1200.webp`);
  requiredImages.push(`public/images/covers/${product.slug}-1200x1200.png`);
  requiredImages.push(`public/images/og/${product.slug}-1200x630.png`);
}
for (const file of requiredImages) {
  try {
    statSync(path.join(root, file));
  } catch {
    fail(`missing image ${file}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Catalog, copy and image checks passed');
