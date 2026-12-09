export const bestFor: Record<string, string> = {
  'basic-prompt-pack': 'Everyday emails, offers, and posts',
  'pro-prompt-pack': 'Outreach, sales, and ads',
  'mega-prompt-pack': 'Includes Basic and Pro, plus more',
  'etsy-shopify-seller-prompt-pack': 'Listings, tags, and shop email',
  'ugc-creator-prompt-pack': 'Scripts, pitches, and brand deals',
  'real-estate-agent-prompt-pack': 'Listings, leads, and follow-ups',
  'photo-to-video-prompt-pack': 'Short clips from one photo',
  'niche-trio-bundle': 'All three niche packs',
  'all-access-bundle': 'Every current pack, plus future packs',
};

export const jobs = [
  {
    label: 'Seller',
    href: '/packs/etsy-shopify-seller-prompt-pack/',
    text: 'Listings, tags, and shop email',
  },
  {
    label: 'Creator',
    href: '/packs/ugc-creator-prompt-pack/',
    text: 'Scripts, pitches, and brand deals',
  },
  {
    label: 'Agent',
    href: '/packs/real-estate-agent-prompt-pack/',
    text: 'Listings, leads, and closings',
  },
  {
    label: 'Marketer',
    href: '/packs/pro-prompt-pack/',
    text: 'Outreach, sales, and ads',
  },
] as const;
