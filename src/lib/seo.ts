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
    inLanguage: siteConfig.locale,
    url: absoluteUrl(`/packs/${product.slug}/`),
    brand: { '@type': 'Brand', name: siteConfig.name },
    offers: offer,
  };
}

export function itemListJsonLd(products: CatalogProduct[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AI prompt packs',
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: absoluteUrl(`/packs/${product.slug}/`),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.supportEmail,
    logo: absoluteUrl('/icon-512.png'),
    areaServed: 'US',
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.locale,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
