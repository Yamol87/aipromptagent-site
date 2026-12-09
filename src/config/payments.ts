/**
 * Stripe Payment Links only. No secret keys.
 * Replace each placeholder with the live Payment Link for that pack.
 * Set the link's success URL to https://aipromptagent.ai/thank-you/?pack=<slug>
 * and the price to that pack's checkout price (see catalog).
 * Buttons stay disabled while the value still contains REPLACE_ME.
 */
export const stripePaymentLinks: Record<string, string> = {
  'basic-prompt-pack': 'https://buy.stripe.com/REPLACE_ME_basic-prompt-pack',
  'pro-prompt-pack': 'https://buy.stripe.com/REPLACE_ME_pro-prompt-pack',
  'mega-prompt-pack': 'https://buy.stripe.com/REPLACE_ME_mega-prompt-pack',
  'etsy-shopify-seller-prompt-pack':
    'https://buy.stripe.com/REPLACE_ME_etsy-shopify-seller-prompt-pack',
  'ugc-creator-prompt-pack': 'https://buy.stripe.com/REPLACE_ME_ugc-creator-prompt-pack',
  'real-estate-agent-prompt-pack':
    'https://buy.stripe.com/REPLACE_ME_real-estate-agent-prompt-pack',
  'photo-to-video-prompt-pack': 'https://buy.stripe.com/REPLACE_ME_photo-to-video-prompt-pack',
  'niche-trio-bundle': 'https://buy.stripe.com/REPLACE_ME_niche-trio-bundle',
  'all-access-bundle': 'https://buy.stripe.com/REPLACE_ME_all-access-bundle',
};
