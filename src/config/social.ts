/**
 * Brand social profiles. One source for the footer social-links row and the
 * Organization JSON-LD `sameAs` list. Leave empty until the real URLs are confirmed.
 * Use full https:// profile URLs, e.g.
 *   { name: 'X', url: 'https://x.com/<handle>' },
 *   { name: 'TikTok', url: 'https://www.tiktok.com/@<handle>' },
 *   { name: 'Pinterest', url: 'https://www.pinterest.com/<handle>/' },
 */
export interface SocialProfile {
  name: string;
  url: string;
}

export const socialProfiles: SocialProfile[] = [];

/** Only real, absolute https URLs are published (placeholders are skipped). */
export const publishedSocialProfiles = socialProfiles.filter(
  (profile) => /^https:\/\/[^\s]+$/.test(profile.url) && !/<|REPLACE_ME|example\.com|TODO/i.test(profile.url),
);
