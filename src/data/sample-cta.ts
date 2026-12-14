import { formatUsd, getProduct, type CatalogProduct } from './catalog';

export type SampleCta = {
  href: string;
  /** Button label. "50+" is used only when the catalog count is above 50. */
  label: string;
  detail: string;
};

/**
 * Honest pack CTA for a free sample. Counts come from the catalog.
 * Exactly 50 prompts: "Get 50 more like this".
 * More than 50: "Get 50+ more like this".
 * All-Access has no single confirmed total, but every included pack is at least 50, so "50+" is a true floor.
 * Command Center kits are under 50 prompts, so they never use that phrase.
 */
export function sampleCta(product: CatalogProduct): SampleCta {
  const price = formatUsd(product.checkoutPrice);
  const href = `/packs/${product.slug}/`;
  const count = product.promptCount;
  const once = 'One-time payment.';

  if (product.slug.startsWith('ai-command-center-')) {
    const noun = count === 1 ? 'prompt' : 'prompts';
    return {
      href,
      label: 'Get the full kit',
      detail: `${product.name}: ${count} ${noun} and templates · ${price}. ${once}`,
    };
  }

  if (product.slug === 'all-access-bundle') {
    return {
      href,
      label: 'Get 50+ more like this',
      detail: `Every current pack in the ${product.name} · ${price}. ${once}`,
    };
  }

  if (count != null && count > 50) {
    return {
      href,
      label: 'Get 50+ more like this',
      detail: `${count} prompts in the ${product.name} · ${price}. ${once}`,
    };
  }

  if (count === 50) {
    return {
      href,
      label: 'Get 50 more like this',
      detail: `${product.name} · ${price}. ${once}`,
    };
  }

  return {
    href,
    label: `Get the ${product.name}`,
    detail: `${price}. ${once}`,
  };
}

export function sampleCtaForSlug(slug: string): SampleCta {
  return sampleCta(getProduct(slug));
}
