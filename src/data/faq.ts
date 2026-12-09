import { refundLong } from './policies';
import { siteConfig } from '../config/site';

export const faqs = [
  {
    question: 'What do I get after I buy?',
    answer:
      'A PDF and a plain-text file with every prompt. After payment, Stripe returns you to a thank-you page, and the download link arrives by email. Pay once and keep the files. A Notion version is coming soon. English only.',
  },
  {
    question: 'Which AI tools do the prompts work with?',
    answer:
      'ChatGPT, Claude and Gemini. The text packs work on free plans. The Photo to Video pack needs an AI video tool such as Runway, Kling, Luma, Pika or Google Flow. You bring your own account, and none is included.',
  },
  {
    question: 'I’m a beginner. Will I be able to use these?',
    answer:
      'Yes. Each prompt is a template with [PLACEHOLDERS]. You swap in your own details, paste it into your AI tool and edit the result. Start with the free prompts if you want to see how it feels.',
  },
  {
    question: 'How are the packs different?',
    answer:
      'Basic (50 prompts) covers everyday small-business tasks. Pro (150) goes deeper on outreach, sales, ads and content, and includes free updates for 12 months. MEGA (400) includes everything in Basic and Pro, then goes further, also with free updates for 12 months. Niche packs (50 each) are built for Etsy and Shopify sellers, UGC creators and real estate agents. Photo to Video (50) is for turning photos into short clips. The Niche Trio bundles those three niche packs. All-Access includes every current pack plus future packs, with free updates for 12 months.',
  },
  {
    question: 'What if something is wrong with my file?',
    answer: refundLong,
  },
  {
    question: 'Can I use the results for my business, and will they work?',
    answer:
      'You can use the drafts in your own work, subject to your AI tool’s terms. Review and edit every result before you publish it. AI output varies. Prompts help you draft faster. They do not guarantee sales, followers or income. Questions: ' +
      siteConfig.supportEmail +
      '.',
  },
];
