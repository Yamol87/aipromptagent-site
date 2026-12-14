// Post-build SEO/GEO acceptance check. Run: npm run build && node scripts/check-seo.mjs
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const errors = [];
const fail = (m) => errors.push(m);

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const f = path.join(dir, e);
    if (statSync(f).isDirectory()) walk(f, out);
    else if (e.endsWith('.html')) out.push(f);
  }
  return out;
}

const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot', 'Applebot-Extended'];
const robots = readFileSync(path.join(dist, 'robots.txt'), 'utf8');
for (const b of bots) if (!new RegExp(`User-agent: ${b}\\nAllow: /`).test(robots)) fail(`robots.txt missing allow for ${b}`);
if (!robots.includes('Sitemap: https://aipromptagent.ai/sitemap-index.xml')) fail('robots.txt missing Sitemap line');

for (const f of ['llms.txt', 'llms-full.txt']) {
  if (!existsSync(path.join(dist, f))) fail(`${f} missing in dist`);
  else {
    const t = readFileSync(path.join(dist, f), 'utf8');
    if (!t.startsWith('# AI Prompt Agent')) fail(`${f} must start with "# AI Prompt Agent"`);
    if (/\{\{[A-Z_]+\}\}/.test(t)) fail(`${f} has an unreplaced token`);
    if (/mateusz/i.test(t)) fail(`${f} contains a banned name`);
    for (const url of t.match(/https:\/\/aipromptagent\.ai\/[^\s)]*/g) ?? []) {
      const p = new URL(url).pathname;
      if (p.includes('.')) continue; // files like /llms-full.txt, /sitemap-index.xml
      const candidate = path.join(dist, p, 'index.html');
      if (!existsSync(candidate)) fail(`${f} links to ${url} but dist has no page for it`);
    }
  }
}

const noindexAllowed = ['404.html', 'thank-you', 'privacy', 'terms'];
const sitemap = readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8');
for (const f of walk(dist)) {
  const rel = path.relative(dist, f);
  const h = readFileSync(f, 'utf8');
  if (/<meta http-equiv="refresh"/.test(h)) continue; // legacy redirect stubs
  const title = h.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const desc = h.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '';
  const canon = h.match(/<link rel="canonical" href="(.*?)"/)?.[1] ?? '';
  const noindex = /<meta name="robots" content="noindex"/.test(h);
  if (noindex) continue; // noindex pages (404, thank-you, privacy, terms until legal review) are not checked for snippet quality
  if (!title) fail(`${rel}: no <title>`);
  if (title.length > 62) fail(`${rel}: title ${title.length} chars (max 62): ${title}`);
  if (desc.length < 70 || desc.length > 160) fail(`${rel}: meta description ${desc.length} chars`);
  if (!canon.startsWith('https://aipromptagent.ai/')) fail(`${rel}: bad canonical ${canon}`);
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1 && !rel.startsWith('404')) fail(`${rel}: expected exactly one <h1>`);
  if (/TODO|REPLACE_ME|Placeholder/.test(desc)) fail(`${rel}: placeholder text in meta description`);
  if (/"aggregateRating"|"review"/.test(h)) fail(`${rel}: aggregateRating/review markup is not allowed`);
  if (noindex && !noindexAllowed.some((n) => rel.includes(n))) fail(`${rel}: unexpected noindex`);
  if (!noindex && canon && !sitemap.includes(`<loc>${canon}</loc>`) && rel !== 'index.html' && !rel.startsWith('404'))
    fail(`${rel}: indexable page not in sitemap (${canon})`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch { fail(`${rel}: invalid JSON-LD`); }
  }
  if (rel.startsWith('packs/')) {
    const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
    const product = ld.find((x) => x['@type'] === 'Product');
    if (!product?.offers?.price || product.offers.priceCurrency !== 'USD') fail(`${rel}: Product offer missing price`);
    if (!Number.isInteger(Number(product?.offers?.price))) fail(`${rel}: price must be whole dollars`);
  }
  if (rel.startsWith('blog/') && rel !== 'blog/index.html') {
    if (!h.includes('"@type":"BlogPosting"')) fail(`${rel}: missing BlogPosting JSON-LD`);
  }
}

// Homepage H1 must contain the keyword phrase "AI Prompt Packs".
{
  const home = readFileSync(path.join(dist, 'index.html'), 'utf8');
  const h1 = home.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  if (!/ai prompt packs/i.test(h1.replace(/<[^>]+>/g, ''))) fail(`index.html: H1 does not contain "AI Prompt Packs" (${h1})`);
}

// Email signup forms: required consent checkbox, honeypot, action only when connected.
for (const rel of ['index.html', 'free-prompts/index.html']) {
  const h = readFileSync(path.join(dist, rel), 'utf8');
  const forms = [...h.matchAll(/<form[^>]*data-signup[\s\S]*?<\/form>/g)].map((m) => m[0]);
  if (forms.length === 0) fail(`${rel}: no signup form found`);
  for (const form of forms) {
    if (!/type="checkbox"[^>]*required/.test(form)) fail(`${rel}: signup form has no required consent checkbox`);
    if (!/class="honeypot"/.test(form)) fail(`${rel}: signup form has no honeypot`);
    if (/example\.com|REPLACE_ME/.test(form)) fail(`${rel}: signup form still points to a placeholder endpoint`);
    if (/action="http:/.test(form)) fail(`${rel}: signup form action is not https`);
  }
}

const driveUrl = /drive\.google\.com/;
for (const name of ['llms.txt', 'llms-full.txt', 'sitemap-0.xml', 'sitemap-index.xml', 'robots.txt']) {
  const file = path.join(dist, name);
  if (!existsSync(file)) continue;
  if (driveUrl.test(readFileSync(file, 'utf8'))) fail(`${name}: download URL must not be published here`);
}
for (const f of walk(dist)) {
  const rel = path.relative(dist, f);
  const h = readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    if (driveUrl.test(m[1])) fail(`${rel}: download URL in JSON-LD`);
  }
  if (driveUrl.test(h) && !rel.includes('thank-you')) fail(`${rel}: download URL outside the thank-you page`);
}
{
  const thanks = readFileSync(path.join(dist, 'thank-you', 'index.html'), 'utf8');
  if (!/<meta name="robots" content="noindex"/.test(thanks)) fail('thank-you: missing noindex');
  if (!thanks.includes('data-receipt-fallback')) fail('thank-you: missing receipt fallback');
  if (!thanks.includes('Your download link is shown on the Stripe confirmation and on your email receipt.')) {
    fail('thank-you: receipt fallback text changed');
  }
  const catalog = JSON.parse(readFileSync(path.resolve('src/data/products.json'), 'utf8'));
  for (const product of catalog.products) {
    if (!thanks.includes(`data-download-for="${product.slug}"`)) fail(`thank-you: missing download for ${product.slug}`);
    const nameInHtml = product.name.replace(/&/g, '&amp;');
    if (!thanks.includes(nameInHtml)) fail(`thank-you: missing pack name ${product.name}`);
  }
  if (!thanks.includes('Open your download folder')) fail('thank-you: folder button label missing');
  const driveCount = thanks.match(/drive\.google\.com/g)?.length ?? 0;
  if (driveCount !== catalog.products.length) fail(`thank-you: expected ${catalog.products.length} download URLs, found ${driveCount}`);
}

if (errors.length) {
  console.error(`SEO check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('SEO check passed.');
