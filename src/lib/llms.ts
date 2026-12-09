import { siteConfig } from '../config/site';
import { isLaunchWindowOpen } from '../data/catalog';

/**
 * Fills the tokens in src/data/llms/*.txt so the niche price flips from $19 to $24
 * on the first rebuild after the launch window (2026-12-31, America/New_York).
 */
export function renderLlms(template: string): string {
  const open = isLaunchWindowOpen();
  const end = siteConfig.launchPriceEndsOn;
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  return template
    .replaceAll('{{NICHE_LONG}}', open ? `$19 launch price until ${end}, then $24` : '$24')
    .replaceAll('{{NICHE_SHORT}}', open ? `$19 until ${end}, then $24` : '$24')
    .replaceAll('{{NICHE_SENTENCE}}', open ? `$19 launch price through ${end}, then $24.` : '$24.')
    .replaceAll('{{BUILD_DATE}}', today);
}

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' };
