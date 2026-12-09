/**
 * "See it in action" promo video on the homepage (AI Command Center).
 * Two web encodes are served: 16:9 on wider screens, 9:16 on phones (max-width 719px).
 * Both are H.264 + faststart, about 3 MB each, with a WebP poster each.
 * Set `enabled` to false to hide the section.
 */
export const promoVideo = {
  enabled: true,
  mobileQuery: '(max-width: 719px)',
  landscape: {
    src: '/assets/video/ai-command-center-promo-16x9.mp4',
    poster: '/assets/video/ai-command-center-promo-poster-16x9.webp',
    width: 1280,
    height: 720,
  },
  portrait: {
    src: '/assets/video/ai-command-center-promo-9x16.mp4',
    poster: '/assets/video/ai-command-center-promo-poster-9x16.webp',
    width: 720,
    height: 1280,
  },
  eyebrow: 'New · AI Command Center',
  title: 'See it in action.',
  body: 'One prompt turns ChatGPT, Claude or Gemini into a black, minimalist dashboard for your agents, projects or clients. One HTML file, works offline.',
  label: 'Promo video: AI Command Center, a dashboard built from a single AI prompt.',
  /** Slugs of the products linked under the video. */
  tiers: ['ai-command-center-starter', 'ai-command-center-pro', 'ai-command-center-ultimate'],
};
