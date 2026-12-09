/** Which guide (blog post) supports which pack page. Used for the "Related guide" link. */
export const guideForPack: Record<string, { slug: string; label: string }> = {
  'etsy-shopify-seller-prompt-pack': {
    slug: 'chatgpt-prompts-for-etsy-listings',
    label: 'Free guide: ChatGPT prompts for Etsy listings',
  },
  'real-estate-agent-prompt-pack': {
    slug: 'chatgpt-prompts-for-real-estate-listing-descriptions',
    label: 'Free guide: ChatGPT prompts for real estate listing descriptions',
  },
  'ugc-creator-prompt-pack': {
    slug: 'chatgpt-prompts-for-ugc-creators',
    label: 'Free guide: ChatGPT prompts for UGC creators',
  },
  'photo-to-video-prompt-pack': {
    slug: 'photo-to-video-ai-prompts',
    label: 'Free guide: image to video prompts with examples',
  },
  'pro-prompt-pack': {
    slug: 'ai-agent-prompts-for-small-business',
    label: 'Free guide: AI agent prompts for small business',
  },
  'basic-prompt-pack': {
    slug: 'chatgpt-prompts-for-beginners',
    label: 'Free guide: how to write ChatGPT prompts',
  },
};
