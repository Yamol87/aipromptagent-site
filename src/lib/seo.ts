import { publishedSocialProfiles } from '../config/social';
import type { CatalogProduct } from '../data/catalog';
import { absoluteUrl } from '../data/catalog';
import { siteConfig } from '../config/site';

const orgId = `${siteConfig.url}/#organization`;
const siteId = `${siteConfig.url}/#website`;

/** Same Offer object on pack pages and the shop list, so the structured price matches the visible price. */
export function offerJsonLd(product: CatalogProduct): Record<string, unknown> {
  const url = absoluteUrl(`/packs/${product.slug}/`);
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    '@id': `${url}#offer`,
    url,
    priceCurrency: 'USD',
    price: String(product.checkoutPrice),
    availability: product.checkoutReady
      ? 'https://schema.org/InStock'
      : 'https://schema.org/PreOrder',
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@id': orgId },
    // GSC merchant listings fix (10.12.2026): digital delivery, free, instant; sales final per /refund/.
    validFrom: '2026-12-09',
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
        transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
      },
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'US',
      returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      merchantReturnLink: absoluteUrl('/refund/'),
    },
  };
  if (product.showLaunchPrice) {
    offer.priceValidUntil = siteConfig.launchPriceEndsOn;
    // Strikethrough "was" price during the launch window only. Removed automatically after it.
    offer.priceSpecification = [
      {
        '@type': 'UnitPriceSpecification',
        priceType: 'https://schema.org/ListPrice',
        price: String(product.regularPrice),
        priceCurrency: 'USD',
      },
    ];
  }
  return offer;
}

export function productJsonLd(product: CatalogProduct): Record<string, unknown> {
  const url = absoluteUrl(`/packs/${product.slug}/`);
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.shortDescription,
    image: [absoluteUrl(product.ogPng), absoluteUrl(product.coverPng)],
    sku: product.slug,
    url,
    brand: { '@type': 'Brand', name: siteConfig.name },
    category: 'Digital product > AI prompt pack',
    offers: offerJsonLd(product),
  };
  if (product.includes.length > 0) {
    node.isRelatedTo = product.includes.map((slug) => ({
      '@id': `${absoluteUrl(`/packs/${slug}/`)}#product`,
    }));
  }
  return node;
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
      item: {
        '@type': 'Product',
        name: product.name,
        url: absoluteUrl(`/packs/${product.slug}/`),
        offers: offerJsonLd(product),
      },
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
    '@id': orgId,
    name: siteConfig.name,
    url: siteConfig.url,
    description:
      'AI Prompt Agent sells copy-paste prompt packs for ChatGPT, Claude and Gemini: small business, Etsy and Shopify sellers, UGC creators, real estate agents and photo-to-video. One-time payment, instant PDF and TXT download.',
    email: siteConfig.supportEmail,
    logo: { '@type': 'ImageObject', '@id': `${siteConfig.url}/#logo`, url: absoluteUrl('/icon-512.png'), width: 512, height: 512 },
    image: absoluteUrl('/images/og/og-default-1200x630.png'),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteConfig.supportEmail,
      areaServed: 'US',
      availableLanguage: 'English',
    },
    areaServed: 'US',
    ...(publishedSocialProfiles.length > 0 ? { sameAs: publishedSocialProfiles.map((profile) => profile.url) } : {}),
    knowsAbout: [
      'AI prompts',
      'ChatGPT prompts',
      'prompt packs',
      'Etsy listing prompts',
      'real estate listing prompts',
      'UGC script prompts',
      'image to video prompts',
    ],
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  // No SearchAction: the site has no search.
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': siteId,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.locale,
    description: siteConfig.description,
    publisher: { '@id': orgId },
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

export function blogPostingJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  published: Date;
  modified?: Date;
  keywords?: string[];
  image?: string;
}): Record<string, unknown> {
  return articleJsonLd({ ...post, path: `/blog/${post.slug}/`, type: 'BlogPosting' });
}

/** Article (or BlogPosting) JSON-LD. `path` is the public path, including the trailing slash. */
export function articleJsonLd(article: {
  path: string;
  title: string;
  description: string;
  published: Date;
  modified?: Date;
  keywords?: string[];
  image?: string;
  type?: 'Article' | 'BlogPosting';
}): Record<string, unknown> {
  const url = absoluteUrl(article.path);
  const day = (d: Date) => d.toISOString().slice(0, 10);
  return {
    '@context': 'https://schema.org',
    '@type': article.type ?? 'Article',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title.slice(0, 110),
    description: article.description,
    inLanguage: siteConfig.locale,
    image: [absoluteUrl(article.image ?? '/images/og/og-default-1200x630.png')],
    datePublished: day(article.published),
    dateModified: day(article.modified ?? article.published),
    author: { '@type': 'Organization', '@id': orgId, name: siteConfig.name, url: siteConfig.url },
    publisher: { '@id': orgId },
    isPartOf: { '@id': siteId },
    ...(article.keywords && article.keywords.length > 0 ? { keywords: article.keywords.join(', ') } : {}),
    articleSection: 'AI prompts',
  };
}

function plain(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Reads the "## FAQ" section (### question, then answer paragraphs) from a post's markdown. */
export function faqFromMarkdown(body: string | undefined): { question: string; answer: string }[] {
  if (!body) return [];
  const match = body.match(/^## FAQ\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!match) return [];
  return match[1]
    .split(/^### /m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [question, ...rest] = chunk.split('\n');
      return { question: plain(question), answer: plain(rest.join(' ')) };
    })
    .filter((item) => item.question && item.answer);
}
