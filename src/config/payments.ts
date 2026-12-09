/**
 * Live Stripe Payment Links. No secret keys.
 * These links stay on Stripe's confirmation page, which shows the download link
 * and emails the receipt. They do not redirect to /thank-you yet.
 * When a redirect is added later, use https://aipromptagent.ai/thank-you/?pack=<slug>.
 * Buttons stay disabled while a value still contains REPLACE_ME.
 */
export const stripePaymentLinks: Record<string, string> = {
  'basic-prompt-pack': 'https://buy.stripe.com/5kQ14o7sGb6M2GEdvcaR200',
  'pro-prompt-pack': 'https://buy.stripe.com/28EfZifZc6Qwa961MuaR201',
  'mega-prompt-pack': 'https://buy.stripe.com/28E9AUeV87UA0yw9eWaR202',
  'etsy-shopify-seller-prompt-pack': 'https://buy.stripe.com/00w4gA28m8YEftq62KaR203',
  'ugc-creator-prompt-pack': 'https://buy.stripe.com/aFa8wQeV83Ek3KI4YGaR204',
  'real-estate-agent-prompt-pack': 'https://buy.stripe.com/7sY28scN0fn2epmaj0aR205',
  'photo-to-video-prompt-pack': 'https://buy.stripe.com/aFa00kfZcfn23KI0IqaR206',
  'niche-trio-bundle': 'https://buy.stripe.com/eVq28s14ideU4OMezgaR207',
  'all-access-bundle': 'https://buy.stripe.com/14AcN6aES6Qw1CAbn4aR208',
  'ai-command-center-starter': 'https://buy.stripe.com/fZu9AU8wKfn2che0IqaR209',
  'ai-command-center-pro': 'https://buy.stripe.com/4gM28s3cqa2Iepmaj0aR20a',
  'ai-command-center-ultimate': 'https://buy.stripe.com/7sY14obIWeiYftq4YGaR20b',
};
