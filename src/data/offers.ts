import { formatUsd, getProduct } from './catalog';

const nicheSlugs = new Set([
  'etsy-shopify-seller-prompt-pack',
  'ugc-creator-prompt-pack',
  'real-estate-agent-prompt-pack',
]);

export type Upsell = {
  primarySlug: string;
  primaryText: string;
  alsoSlug?: string;
  alsoText?: string;
};

function describe(slug: string): string {
  const product = getProduct(slug);
  if (slug === 'niche-trio-bundle' && product.compareAt != null && product.savings != null) {
    return `${product.name} is ${formatUsd(product.checkoutPrice)} versus ${formatUsd(product.compareAt)} for the three niche packs at regular prices.`;
  }
  if (slug === 'pro-prompt-pack') {
    return `${product.name} is the step up from Basic: ${product.promptCount} prompts for outreach, sales, and ads, ${formatUsd(product.checkoutPrice)}, with free updates for 12 months.`;
  }
  if (slug === 'all-access-bundle' && product.compareAt != null && product.savings != null) {
    return `${product.name} is ${formatUsd(product.checkoutPrice)} versus ${formatUsd(product.compareAt)} if you buy every current pack separately. It includes future packs.`;
  }
  return `${product.name} is ${formatUsd(product.checkoutPrice)}. ${product.tagline}`;
}

/** Next honest offer after a purchase or as the “buy this instead” line on a pack page. */
export function upsellFor(slug: string): Upsell | null {
  if (slug === 'all-access-bundle') return null;
  // AI Command Center tiers: suggest the next tier up, never All-Access.
  if (slug === 'ai-command-center-starter' || slug === 'ai-command-center-pro') {
    const nextSlug = slug === 'ai-command-center-starter' ? 'ai-command-center-pro' : 'ai-command-center-ultimate';
    return { primarySlug: nextSlug, primaryText: describe(nextSlug) };
  }
  if (slug === 'ai-command-center-ultimate') return null;
  const primarySlug = nicheSlugs.has(slug)
    ? 'niche-trio-bundle'
    : slug === 'basic-prompt-pack'
      ? 'pro-prompt-pack'
      : 'all-access-bundle';
  const alsoSlug = primarySlug === 'all-access-bundle' ? undefined : 'all-access-bundle';
  return {
    primarySlug,
    primaryText: describe(primarySlug),
    alsoSlug,
    alsoText: alsoSlug ? describe(alsoSlug) : undefined,
  };
}
