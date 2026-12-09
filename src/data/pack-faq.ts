import { getProduct } from './catalog';
import { upsellFor } from './offers';
import { deliveryLine, languageLine, refundShort } from './policies';

export type FaqItem = { question: string; answer: string };

export function packFaqs(slug: string): FaqItem[] {
  const product = getProduct(slug);
  const tools =
    slug === 'photo-to-video-prompt-pack'
      ? 'The text of the prompts works anywhere you can paste. The clips need your own image-to-video account, such as Runway, Kling, Luma, Pika, or Google Flow. That account is not included.'
      : 'ChatGPT, Claude, and Gemini. Free plans are enough for these text prompts. No AI subscription is included.';
  const next = upsellFor(slug);
  const nextAnswer = next
    ? [next.primaryText, next.alsoText].filter(Boolean).join(' ')
    : 'All-Access already includes every current pack plus future packs.';

  return [
    {
      question: 'What do I get after I buy?',
      answer: `${deliveryLine} Your download link is shown on the Stripe confirmation and on your email receipt. Pay once and keep the files.`,
    },
    {
      question: 'Which AI tools do these prompts work with?',
      answer: tools,
    },
    {
      question: 'Which language is the pack in?',
      answer: `${languageLine} ${product.name} is written for readers in the United States.`,
    },
    {
      question: 'What if a file is faulty or missing?',
      answer: refundShort,
    },
    {
      question: 'Is there a pack I should look at next?',
      answer: nextAnswer,
    },
  ];
}
