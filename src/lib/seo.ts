import type { CatalogProduct } from '../data/catalog';
import { absoluteUrl } from '../data/catalog';
import { siteConfig } from '../config/site';

export function productJsonLd(product: CatalogProduct): Record<string, unknown> {
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    url: absoluteUrl(`/packs/${product.slug}/`),
    priceCurrency: 'USD',
    price: product.checkoutPrice.toFixed(2),
    availability: product.checkoutReady
      ? 'https://schema.org/InStock'
      : 'https://schema.org/PreOrder',
    seller: { '@type': 'Organization', name: siteConfig.name },
  };
  if (product.showLaunchPrice) offer.priceValidUntil = siteConfig.launchPriceEndsOn;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: [absoluteUrl(product.ogPng), absoluteUrl(product.coverPng)],
    sku: product.slug,
    brand: { '@type': 'Brand', name: siteConfig.name },
    offers: offer,
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.supportEmail,
    logo: absoluteUrl('/icon-512.png'),
  };
}
