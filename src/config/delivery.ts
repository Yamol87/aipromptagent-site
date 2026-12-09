/**
 * Optional per-pack download info for /thank-you/?pack=<slug>.
 * Leave this empty until the files have a URL. Drop a slug in when ready:
 *
 * 'basic-prompt-pack': {
 *   downloadUrl: 'https://example.com/files/basic.zip',
 *   label: 'Download the PDF and TXT',
 *   note: 'Also sent to the email you used at checkout.',
 * },
 */
export type PackDelivery = {
  downloadUrl: string;
  label?: string;
  note?: string;
};

export const deliveryBySlug: Partial<Record<string, PackDelivery>> = {};
