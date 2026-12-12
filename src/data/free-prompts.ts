import batch from './free-prompts-batch-01.json';
import { siteConfig } from '../config/site';

const allowed = new Set(
  Object.entries(batch.verified_urls)
    .filter(([, status]) => status === 200)
    .map(([url]) => url),
);

/** Same-site path for a URL that was checked and returned HTTP 200. */
export function verifiedPath(url: string): string {
  if (!allowed.has(url)) throw new Error(`Refusing unverified URL: ${url}`);
  const parsed = new URL(url);
  if (parsed.origin !== siteConfig.url) throw new Error(`Refusing off-site URL: ${url}`);
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}

export const freePromptPage = batch.page;

export const freePrompts = [...batch.items].sort((a, b) => a.order - b.order);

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
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: freePromptPage.suggested_section_heading,
    numberOfItems: freePrompts.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: freePrompts.map((item) => ({
      '@type': 'ListItem',
      position: item.order,
      name: item.title,
      description: item.hook,
      url: `${siteConfig.url}/free-prompts/#${item.slug}`,
    })),
  };
}
