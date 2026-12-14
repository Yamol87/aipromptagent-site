import { getProduct } from './catalog';
import { upsellFor } from './offers';
import { deliveryLine, languageLine, refundShort } from './policies';

export type FaqItem = { question: string; answer: string };

export function packFaqs(slug: string): FaqItem[] {
  const product = getProduct(slug);
  if (slug.startsWith('ai-command-center-')) return commandCenterFaqs(slug);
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
      question: 'What file format do I get?',
      answer: deliveryLine,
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

/** FAQ for the AI Command Center dashboard kits (HTML + Markdown in a ZIP, not PDF + TXT). */
function commandCenterFaqs(slug: string): FaqItem[] {
  const tierItems: Record<string, string> = {
    'ai-command-center-starter':
      'Pro ($25) adds 8 follow-up prompts, 3 color themes, a mobile layout and live data from a JSON file or Google Sheet. Ultimate ($30) adds 4 ready boards, the Weekly Report Generator and KPI charts.',
    'ai-command-center-pro':
      'Ultimate ($30) adds 4 ready boards (main, agency client, solo founder, content pipeline), the Weekly Report Generator prompt and KPI charts, on top of everything in Pro.',
    'ai-command-center-ultimate':
      'Ultimate already includes everything in Starter and Pro.',
  };
  return [
    {
      question: 'What do I get after I buy?',
      answer:
        'A ZIP file with the Master Prompt, a ready HTML dashboard template and a step-by-step README, plus the extra prompts and templates of your tier. Your download link is shown on the Stripe confirmation and on your email receipt. Pay once and keep the files.',
    },
    {
      question: 'What file format do I get?',
      answer: 'A ZIP file: an HTML template and Markdown prompts, plus a README.',
    },
    {
      question: 'What if a file is faulty or missing?',
      answer: refundShort,
    },
    {
      question: 'Which AI tools does it work with?',
      answer:
        'ChatGPT (Canvas), Claude (Artifacts) and Gemini (Canvas) show the dashboard right in the chat. Any other AI that writes HTML works too: save the code as a .html file and open it in your browser. No AI subscription is included.',
    },
    {
      question: 'Do I need to know how to code?',
      answer:
        'No. You paste the prompt and answer five short questions. To change the content later you edit plain text in the DATA block at the top of the file, and the README shows how.',
    },
    {
      question: 'Does it connect to my AI tools and show live activity?',
      answer:
        'Not by itself. The dashboard shows the data you enter. On Pro and Ultimate it can also load data from a JSON file or a Google Sheet published as CSV, so you update the sheet and refresh the dashboard.',
    },
    {
      question: 'What is the difference between the tiers?',
      answer: tierItems[slug] ?? '',
    },
  ];
}
