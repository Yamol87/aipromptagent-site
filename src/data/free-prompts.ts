import batch01 from './free-prompts-batch-01.json';
import batch02 from './free-prompts-batch-02.json';
import batch03 from './free-prompts-batch-03.json';
import productsFile from './products.json';
import { siteConfig } from '../config/site';

const batches = [batch01, batch02, batch03];

const allowed = new Set(
  batches.flatMap((batch) =>
    Object.entries(batch.verified_urls)
      .filter(([, status]) => status === 200)
      .map(([url]) => url),
  ),
);

/** Paths this site actually builds. Pack URLs must match a catalog slug. */
const builtPaths = new Set<string>([
  '/shop/',
  '/free-prompts/',
  ...productsFile.products.map((product) => `/packs/${product.slug}/`),
]);

/** Same-site path for a URL that was checked and that this build can serve. */
export function verifiedPath(url: string): string {
  if (!allowed.has(url)) throw new Error(`Refusing unverified URL: ${url}`);
  const parsed = new URL(url);
  if (parsed.origin !== siteConfig.url) throw new Error(`Refusing off-site URL: ${url}`);
  if (!builtPaths.has(parsed.pathname)) throw new Error(`Refusing URL with no built page: ${url}`);
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}

function byOrder<T extends { order: number }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

// `order` restarts at 1 in each batch, so it is not a page-wide key.
// Render batch-01, then batch-02, then batch-03, and anchor every card on `slug`.
const combined = [...byOrder(batch01.items), ...byOrder(batch02.items), ...byOrder(batch03.items)];

const slugs = new Set<string>();
for (const item of combined) {
  if (slugs.has(item.slug) || item.id !== item.slug) {
    throw new Error(`Duplicate or mismatched free prompt slug: ${item.slug}`);
  }
  slugs.add(item.slug);
}

if (combined.length !== batch01.count + batch02.count + batch03.count) {
  throw new Error(
    `Expected ${batch01.count + batch02.count + batch03.count} free prompts, got ${combined.length}`,
  );
}

export const freePrompts = combined;

type Filter = { id: string; label: string };

/** Batch-01 filters, plus any category batch-02 (or a later batch) introduces. */
function mergeFilters(base: readonly Filter[], extras: readonly Filter[], items: typeof freePrompts): Filter[] {
  const seen = new Set(base.map((filter) => filter.id));
  const merged: Filter[] = [...base];
  for (const filter of extras) {
    if (seen.has(filter.id)) continue;
    seen.add(filter.id);
    merged.push({ id: filter.id, label: filter.label });
  }
  for (const item of items) {
    if (seen.has(item.category)) continue;
    seen.add(item.category);
    merged.push({ id: item.category, label: item.category_label });
  }
  return merged;
}

export const freePromptPage = {
  ...batch01.page,
  // Keep the batch-01 heading. Only the count changes: the previous intro said "Twenty-two".
  suggested_section_intro:
    'Thirty-two free, copy-and-paste prompts for ChatGPT, Claude, Gemini and top photo-to-video tools. Each one comes with an example output so you can see what to expect before you try it.',
  filters: mergeFilters(
    batch01.page.filters,
    batches.slice(1).flatMap((batch) => batch.page.filters),
    freePrompts,
  ),
};

export const freePromptFaq = freePromptPage.faq.map((item) => ({
  question: item.q,
  answer: item.a,
}));

for (const item of freePrompts) {
  verifiedPath(item.upsell_pack_url);
  verifiedPath(item.shop_url);
  if (item.related_pack) verifiedPath(item.related_pack.url);
}
verifiedPath(freePromptPage.shop_url);

export type FreePrompt = (typeof freePrompts)[number];

/** Tone for an example-preview chip. Unknown labels stay on the accent. */
export function chipClass(chip: string): string {
  const value = chip.trim().toUpperCase();
  if (value === 'HIGH' || value === 'UNCLEAR') return 'chip chip-warn';
  if (value === 'MEDIUM' || value === 'MED') return 'chip chip-mid';
  if (value === 'LOW' || value === 'CLEAR') return 'chip chip-ok';
  if (value.includes('YOUR')) return 'chip chip-input';
  return 'chip';
}

export function freePromptItemListJsonLd(): Record<string, unknown> {
  const itemListElement = freePrompts.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.title,
    description: item.hook,
    url: `${siteConfig.url}/free-prompts/#${item.slug}`,
  }));
  const positions = new Set(itemListElement.map((item) => item.position));
  const urls = new Set(itemListElement.map((item) => item.url));
  if (positions.size !== itemListElement.length || urls.size !== itemListElement.length) {
    throw new Error('Free prompt ItemList has duplicate positions or urls');
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: freePromptPage.suggested_section_heading,
    numberOfItems: freePrompts.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement,
  };
}
