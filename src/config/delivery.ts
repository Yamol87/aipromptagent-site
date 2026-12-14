/**
 * Per-pack files for /thank-you/?pack=<slug>.
 * This map stays empty in the public site. Paid file links belong on the
 * Stripe confirmation page and in the email receipt, not in static HTML.
 */
export type PackDelivery = {
  downloadUrl: string;
  label?: string;
  note?: string;
};

export const deliveryBySlug: Partial<Record<string, PackDelivery>> = {};
