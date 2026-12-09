import { siteConfig } from '../config/site';

/**
 * TODO(legal): Final legal review before launch.
 * Refund wording mirrors the existing policy (effective October 17, 2026).
 * Do not add a "money-back guarantee" or a "30-day refund" unless counsel approves it.
 */
export const refundShort =
  'Digital product, instant download. If a file is faulty or missing, we fix or replace it, or refund you.';

export const refundLong = `Because packs are delivered instantly as digital files, all sales are final once the download is available. If a file does not open, is missing or is not as described, email ${siteConfig.supportEmail} and we will fix it, replace it or refund you.`;

export const deliveryLine =
  'Instant download of a PDF and a plain-text file after payment. A Notion version is coming soon.';

export const languageLine = 'English only.';

export const updatesLine = `Free updates for ${siteConfig.freeUpdateMonths} months.`;

export const futurePacksLine = 'Includes every pack in the store today, plus future packs.';

export const megaOverlapLine = 'Includes every prompt from the Basic and Pro packs.';
