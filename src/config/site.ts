/**
 * Site-wide settings. Change the public URL, analytics, and signup endpoint here.
 * Keep `url` in sync with the domain you will publish. Do not put secrets in this file.
 */
export const siteConfig = {
  name: 'AI Prompt Agent',
  url: 'https://aipromptagent.ai',
  locale: 'en-US',
  supportEmail: 'support@aipromptagent.ai',
  title: 'AI Prompt Packs for ChatGPT | AI Prompt Agent',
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
  ga4: {
    enabled: true,
    measurementId: 'G-M3Z0SYK6TZ',
  },
  /**
   * Newsletter and free-prompt signup POST here.
   * Leave the REPLACE_ME placeholder until the form provider is chosen.
   * Placeholder endpoints render as "Coming soon" and do not submit.
   */
  emailSignupEndpoint: 'https://example.com/REPLACE_ME_EMAIL_SIGNUP',
  /**
   * Pro, MEGA and All-Access include file updates for this many months.
   * All-Access also includes future packs (see catalog notes).
   */
  freeUpdateMonths: 12,
  freeUpdateSlugs: ['pro-prompt-pack', 'mega-prompt-pack', 'all-access-bundle'] as const,
} as const;

export function isPlaceholderUrl(url: string | undefined | null): boolean {
  if (!url) return true;
  return /REPLACE_ME|example\.com|TODO/i.test(url);
}
