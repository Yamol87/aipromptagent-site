import raw from './products.json';
import examples from './examples.json';
import { siteConfig, isPlaceholderUrl } from '../config/site';
import { stripePaymentLinks } from '../config/payments';

export type CategoryId = 'core' | 'niche' | 'video' | 'bundle' | 'tools';

export type ExamplePrompt = {
  id: string;
  packSlug: string;
  title: string;
  result: string;
  body: string;
};

export type CatalogProduct = {
  order: number;
  slug: string;
  legacySlug: string;
  name: string;
  type: 'pack' | 'bundle';
  category: CategoryId;
  regularPrice: number;
  /** Price charged today. Niche packs use the launch price until launchPriceEndsOn. */
  checkoutPrice: number;
  launchPrice: number | null;
  showLaunchPrice: boolean;
  /** Struck-through comparison: regular price (niche) or separate-purchase total (bundles). */
  compareAt: number | null;
  savings: number | null;
  promptCount: number | null;
  tagline: string;
  shortDescription: string;
  seoTitle: string;
  metaDescription: string;
  cta: string;
  includes: string[];
  coverPng: string;
  coverWebp: string;
  ogPng: string;
  ogWebp: string;
  stripePaymentLink: string;
  checkoutReady: boolean;
  freeUpdates: boolean;
};

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  {
    id: 'core',
    label: 'Core packs',
    blurb: 'Everyday work, marketing, sales and content. Basic, Pro and MEGA.',
  },
  {
    id: 'niche',
    label: 'Niche packs',
    blurb: 'Etsy and Shopify sellers, UGC creators, and real estate agents.',
  },
  {
    id: 'video',
    label: 'Photo to video',
    blurb: 'Turn one still photo into a short clip with an image-to-video tool.',
  },
  {
    id: 'tools',
    label: 'Dashboard kits',
    blurb: 'AI Command Center: one prompt that builds a command-center dashboard for your AI agents and projects.',
  },
  {
    id: 'bundle',
    label: 'Bundles',
    blurb: 'The three niche packs together, or every pack with All-Access.',
  },
];

const exampleList = examples as ExamplePrompt[];

function categoryFor(slug: string, type: string): CategoryId {
  if (type === 'bundle') return 'bundle';
  if (slug.startsWith('ai-command-center-')) return 'tools';
  if (slug === 'photo-to-video-prompt-pack') return 'video';
  if (
    slug === 'etsy-shopify-seller-prompt-pack' ||
    slug === 'ugc-creator-prompt-pack' ||
    slug === 'real-estate-agent-prompt-pack'
  ) {
    return 'niche';
  }
  return 'core';
}

/** Inclusive end date in America/New_York. */
export function isLaunchWindowOpen(now = new Date()): boolean {
  const ny = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  return ny <= siteConfig.launchPriceEndsOn;
}

function money(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUsd(amount: number): string {
  return money(amount);
}

const bySlug = new Map(raw.products.map((product) => [product.slug, product]));

function separateTotal(slugs: string[]): number {
  return slugs.reduce((sum, slug) => {
    const product = bySlug.get(slug);
    if (!product) throw new Error(`Bundle includes unknown slug: ${slug}`);
    return sum + product.price_usd;
  }, 0);
}

function buildProduct(product: (typeof raw.products)[number]): CatalogProduct {
  const launchOpen = isLaunchWindowOpen();
  const showLaunchPrice = product.launch_price_usd != null && launchOpen;
  const checkoutPrice = showLaunchPrice ? product.launch_price_usd! : product.price_usd;
  const includes = product.includes ?? [];
  let compareAt: number | null = null;
  let savings: number | null = null;

  if (showLaunchPrice) {
    compareAt = product.price_usd;
  } else if (product.type === 'bundle' && includes.length > 0) {
    compareAt = separateTotal(includes);
    savings = compareAt - product.price_usd;
  }

  const link = stripePaymentLinks[product.slug] ?? '';
  const noun = product.type === 'bundle' ? 'bundle' : 'pack';
  const isTool = product.slug.startsWith('ai-command-center-');

  return {
    order: product.order,
    slug: product.slug,
    legacySlug: product.legacy_hostinger_slug,
    name: product.name,
    type: product.type === 'bundle' ? 'bundle' : 'pack',
    category: categoryFor(product.slug, product.type),
    regularPrice: product.price_usd,
    checkoutPrice,
    launchPrice: product.launch_price_usd,
    showLaunchPrice,
    compareAt,
    savings,
    promptCount: product.prompt_count,
    tagline: product.tagline,
    shortDescription: product.short_description,
    seoTitle: product.seo_title,
    metaDescription: product.meta_description,
    cta: isTool ? product.cta : `Get the ${noun}: ${money(checkoutPrice)}`,
    includes,
    coverPng: `/images/covers/${product.slug}-1200x1200.png`,
    coverWebp: `/images/covers/${product.slug}-1200x1200.webp`,
    ogPng: `/images/og/${product.slug}-1200x630.png`,
    ogWebp: `/images/og/${product.slug}-1200x630.webp`,
    stripePaymentLink: link,
    checkoutReady: !isPlaceholderUrl(link),
    freeUpdates: (siteConfig.freeUpdateSlugs as readonly string[]).includes(product.slug),
  };
}

export const products: CatalogProduct[] = raw.products
  .map(buildProduct)
  .sort((a, b) => a.order - b.order);

export function getProduct(slug: string): CatalogProduct {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown pack: ${slug}`);
  return product;
}

export const featuredProduct = getProduct(siteConfig.featuredPackSlug);

export function examplesFor(slug: string): ExamplePrompt[] {
  return exampleList.filter((example) => example.packSlug === slug);
}

const examplePackOrder = [
  'basic-prompt-pack',
  'pro-prompt-pack',
  'mega-prompt-pack',
  'etsy-shopify-seller-prompt-pack',
  'ugc-creator-prompt-pack',
  'real-estate-agent-prompt-pack',
  'photo-to-video-prompt-pack',
];

/** Round-robin so the public 10 prompts cover every pack. */
export function allExamplesRoundRobin(): ExamplePrompt[] {
  const grouped = new Map(examplePackOrder.map((slug) => [slug, examplesFor(slug)]));
  const ordered: ExamplePrompt[] = [];
  for (let index = 0; index < 3; index += 1) {
    for (const slug of examplePackOrder) {
      const prompt = grouped.get(slug)?.[index];
      if (prompt) ordered.push(prompt);
    }
  }
  return ordered;
}

export function publicExamples(): ExamplePrompt[] {
  return allExamplesRoundRobin().slice(0, siteConfig.freePromptsPublicCount);
}

export function lockedExamples(): ExamplePrompt[] {
  return allExamplesRoundRobin().slice(siteConfig.freePromptsPublicCount);
}

export function heroExamples(): ExamplePrompt[] {
  return ['basic-prompt-pack', 'pro-prompt-pack', 'mega-prompt-pack'].map(
    (slug) => examplesFor(slug)[0],
  );
}

export function bundlePreviewExamples(product: CatalogProduct): ExamplePrompt[] {
  if (product.slug === 'niche-trio-bundle') {
    return product.includes.map((slug) => examplesFor(slug)[0]);
  }
  if (product.slug === 'all-access-bundle') {
    return ['basic-prompt-pack', 'pro-prompt-pack', 'photo-to-video-prompt-pack'].map(
      (slug) => examplesFor(slug)[0],
    );
  }
  return examplesFor(product.slug);
}

export function relatedProducts(product: CatalogProduct): CatalogProduct[] {
  const same = products.filter((item) => item.slug !== product.slug && item.category === product.category);
  const rest = products.filter((item) => item.slug !== product.slug && item.category !== product.category);
  return [...same, ...rest].slice(0, 3);
}

export function categoryLabel(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.label ?? id;
}

export const defaultOg = {
  png: '/images/og/og-default-1200x630.png',
  webp: '/images/og/og-default-1200x630.webp',
};

export const heroBackground = {
  png: '/images/hero/hero-background-1920x1080.png',
  webp: '/images/hero/hero-background-1920x1080.webp',
};

export function absoluteUrl(pathname: string): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(path, siteConfig.url).href;
}
