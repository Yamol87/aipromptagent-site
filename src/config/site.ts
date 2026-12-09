/**
 * Site-wide settings. Change the public URL, analytics, and signup endpoint here.
 * Keep `url` in sync with the domain you will publish. Do not put secrets in this file.
 */
export const siteConfig = {
  name: 'AI Prompt Agent',
  url: 'https://aipromptagent.ai',
  locale: 'en-US',
  supportEmail: 'support@aipromptagent.ai',
  title: 'AI Prompt Packs for ChatGPT & Claude | AI Prompt Agent',
  description:
    'AI prompt packs and ChatGPT prompts for real work, including AI agent prompts. Fill in the blanks, paste, and get a usable draft in minutes. From $19.',
  /** Featured pack for the homepage buy button. */
  featuredPackSlug: 'pro-prompt-pack',
  /**
   * Niche launch price ($19) is charged through this calendar day, inclusive,
   * in America/New_York. After it, rebuild the site to show the regular $24.
   */
  launchPriceEndsOn: '2026-12-31',
  /** How many of the 21 sample prompts are visible on /free-prompts without signup. */
  freePromptsPublicCount: 10,
  /** GA4 loads only when enabled AND measurementId is a real G-XXXXXXX id (see gaMeasurementId below). */
  ga4: {
    enabled: true,
    measurementId: 'G-M3Z0SYK6TZ',
  },
  /** Newsletter and free-prompt signup: configured in src/config/forms.ts (one value). */
  /**
   * Pro, MEGA and All-Access include file updates for this many months.
   * All-Access also includes future packs (see catalog notes).
   */
  freeUpdateMonths: 12,
  freeUpdateSlugs: ['pro-prompt-pack', 'mega-prompt-pack', 'all-access-bundle'] as const,
} as const;

/** The GA4 id to load, or null when analytics is off or the id is empty/invalid. Nothing is loaded when null. */
export function gaMeasurementId(): string | null {
  const id: string = siteConfig.ga4.measurementId ?? '';
  return siteConfig.ga4.enabled && /^G-[A-Z0-9]{4,}$/.test(id) ? id : null;
}

export function isPlaceholderUrl(url: string | undefined | null): boolean {
  if (!url) return true;
  return /REPLACE_ME|example\.com|TODO/i.test(url);
}
