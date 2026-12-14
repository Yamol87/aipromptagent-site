/**
 * Per-pack files for /thank-you/?pack=<slug>.
 * The slug is read in the browser. These URLs are rendered only on that
 * noindex page: not on indexable pages, and not in the sitemap, llms.txt, or JSON-LD.
 */
export type PackDelivery = {
  downloadUrl: string;
  label?: string;
  note?: string;
};

const emailed = 'Also sent to the email you used at checkout.';

export const deliveryBySlug: Partial<Record<string, PackDelivery>> = {
  'basic-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1MQABRhgaEJqJgRWeYwDIW54qiFZ2Vith',
    note: emailed,
  },
  'pro-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1HjQy9GP1_v0Y6qEwLK8DCqc3lL67TB_2',
    note: emailed,
  },
  'mega-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1R92I0Lm-BhRZPPeLAYcy6wkrmH22hYQB',
    note: emailed,
  },
  'etsy-shopify-seller-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1LdTUpEQPFsgANKkZY6Y6NQIEUbkSn3Sl',
    note: emailed,
  },
  'ugc-creator-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1JWtoPK45hrXKn99rekIPpROxP-DQAaoh',
    note: emailed,
  },
  'real-estate-agent-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1G3sdH06g01hkRtOWWtjUuITRwnjUfUr3',
    note: emailed,
  },
  'photo-to-video-prompt-pack': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1vvAgolb9B3Q6LePNFm49KBO9GknblUlG',
    note: emailed,
  },
  'niche-trio-bundle': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1Dx7O3SoHcUAsPw8ssO7lGLfE7q5dTZss',
    note: emailed,
  },
  'all-access-bundle': {
    downloadUrl: 'https://drive.google.com/drive/folders/13hPmIUxIJUf3wjObJzY0-SbudxfvJLyJ',
    label: 'Open your download folder',
    note: `A folder with 7 ZIP files. ${emailed}`,
  },
  'ai-command-center-starter': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1iJ_leMo3UXBkTP70c1ogJZop8BxsTWdu',
    note: emailed,
  },
  'ai-command-center-pro': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1t1elKZrwE_mBypZCJGt2S9SoajhTkSEn',
    note: emailed,
  },
  'ai-command-center-ultimate': {
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1kOLDyYhjbVHS1wa69TMfHBpbCMqiXkzU',
    note: emailed,
  },
};
