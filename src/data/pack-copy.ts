import { deliveryLine, languageLine, megaOverlapLine, futurePacksLine, updatesLine, refundLong } from './policies';

export type PackCopy = {
  benefit: string;
  audience: string[];
  includes: string[];
  steps: string[];
  notes: string[];
  finePrint: string[];
};

const sharedFine = [
  'Digital product. You need your own AI account. No AI tool, credits or subscription are included.',
  'AI output varies. Review and edit before you use it. Prompts help you draft faster. They do not guarantee sales, followers or income.',
  'Not affiliated with OpenAI, Anthropic, Google, Etsy, Shopify, TikTok, Meta, YouTube or any other brand mentioned.',
  refundLong,
];

const filesNote = `${deliveryLine} ${languageLine}`;

export const packCopy: Record<string, PackCopy> = {
  'basic-prompt-pack': {
    benefit:
      'Fifty copy-paste prompts that help a small business or side hustle draft content, offers and emails faster.',
    audience: [
      'Small business owners who want faster marketing and emails',
      'Side-hustlers looking for ideas and first-customer plans',
      'Beginners who want a proven structure instead of a blank chat box',
    ],
    includes: [
      '50 fill-in-the-blank prompts in 5 categories, 10 each: Making Money & Side Hustles, Social Media Content, Viral Hooks & Short Video Scripts, Small Business Marketing, Email & Copywriting',
      'Every prompt uses [PLACEHOLDERS] you replace with your own details',
      filesNote,
      'Works with ChatGPT, Claude and Gemini. Free plans are enough for these text prompts.',
    ],
    steps: [
      'Pick a prompt that matches your task.',
      'Replace the [PLACEHOLDERS] with your details.',
      'Paste it into ChatGPT, Claude or Gemini.',
      'Read the draft, edit it, and make it yours.',
    ],
    notes: [],
    finePrint: sharedFine,
  },
  'pro-prompt-pack': {
    benefit:
      'One hundred fifty expert-level templates for outreach, sales emails, landing pages and ads, so you stop rewriting prompts from scratch.',
    audience: [
      'Marketers and copywriters shipping campaigns weekly',
      'Freelancers and consultants who write their own outreach',
      'Sales pros who want sharper emails, DMs and objection handling',
    ],
    includes: [
      '150 advanced prompt templates with placeholders',
      'Cold outreach and LinkedIn DMs',
      'Sales email sequences, follow-ups and closing lines',
      'Landing pages, sales pages and product descriptions',
      'Social posts and ads for Meta, TikTok, X and LinkedIn',
      'Objection handling, content repurposing, SEO and AI-search optimization, personalization at scale',
      'Bonus: mega-prompts built for AI agents and automations',
      filesNote,
      updatesLine,
    ],
    steps: [
      'Choose the template for your task.',
      'Fill in 2 to 3 key fields (offer, audience, proof).',
      'Paste into ChatGPT, Claude or Gemini.',
      'Edit the draft and send.',
    ],
    notes: [updatesLine],
    finePrint: sharedFine,
  },
  'mega-prompt-pack': {
    benefit:
      'Four hundred advanced prompts covering outreach, funnels, ads, content, SEO and productivity, all in one library.',
    audience: [
      'Agencies and freelancers who produce marketing for several clients',
      'Founders who handle sales, content and ads themselves',
      'Anyone who wants one large, organized prompt library',
    ],
    includes: [
      '400 advanced prompts with smart placeholders',
      megaOverlapLine,
      'Cold outreach and LinkedIn DMs',
      'Sales emails: sequences, follow-ups and objection handling',
      'Landing pages, ads and hooks, including Facebook, Instagram and Google Ads copy',
      'Social posts, carousels, Reels hooks, X threads and TikTok scripts',
      'Product descriptions for Etsy, Shopify and Gumroad',
      'Business ideas, strategy and SEO: brainstorming, content pillars, keyword research',
      'Productivity, automation and content repurposing',
      filesNote,
      updatesLine,
    ],
    steps: [
      'Browse by category in the PDF or search the text file.',
      'Fill in 2 to 3 fields.',
      'Paste into ChatGPT, Claude or Gemini.',
      'Refine with one follow-up message, then edit before you publish.',
    ],
    notes: [megaOverlapLine, updatesLine],
    finePrint: sharedFine,
  },
  'etsy-shopify-seller-prompt-pack': {
    benefit:
      'Fifty prompts that write your listing titles, tags, descriptions, emails and customer replies so you spend less time at the keyboard.',
    audience: [
      'Handmade and print-on-demand sellers',
      'Small Shopify store owners',
      'Anyone writing listings, emails and replies by hand every day',
    ],
    includes: [
      '50 prompts for sellers, grouped as delivered:',
      'Product research and strategy',
      'Listings and SEO: titles plus 13 tags',
      'Photos and visuals: shot lists and image briefs',
      'Marketing, email and social',
      'Customer service and growth',
      'Includes the Shop Seller Cheat Sheet',
      filesNote,
    ],
    steps: [
      'Open the prompt for your task.',
      'Add your product details.',
      'Paste into ChatGPT, Claude or Gemini.',
      'Check the result against the marketplace rules, then publish.',
    ],
    notes: [],
    finePrint: sharedFine,
  },
  'ugc-creator-prompt-pack': {
    benefit:
      'Fifty prompts that help UGC creators and influencers write scripts, pitch brands and plan content without starting from a blank page.',
    audience: [
      'UGC creators pitching brands',
      'Influencers and short-form video creators',
      'Creators building a business around their content',
    ],
    includes: [
      '50 prompts in 5 categories, 10 each: UGC Scripts & Hooks, Brand Pitches & Deals, Content Strategy & Growth, Platform Playbooks (YouTube, TikTok, Instagram), Creator Business',
      'Includes the Creator Business Essentials guide',
      filesNote,
    ],
    steps: [
      'Pick the prompt for the job (script, pitch or plan).',
      'Add your niche, brand and deliverables.',
      'Paste into ChatGPT, Claude or Gemini.',
      'Record, send or schedule after your own edit.',
    ],
    notes: [],
    finePrint: sharedFine,
  },
  'real-estate-agent-prompt-pack': {
    benefit:
      'Fifty prompts that turn ChatGPT, Claude or Gemini into your listing writer, lead-gen helper and follow-up assistant.',
    audience: [
      'Residential agents writing their own listings and follow-ups',
      'New agents building a lead pipeline',
      'Teams that want consistent client communication',
    ],
    includes: [
      '50 prompts in 5 categories, 10 each: Listings & Property Marketing, Lead Generation, Social Media & Video, Client Communication, Negotiation & Closing',
      'Includes the guide Smart & Compliant AI Use for Agents',
      filesNote,
      'Not legal advice. Check Fair Housing, MLS and brokerage rules before you publish.',
    ],
    steps: [
      'Choose the prompt for the task.',
      'Add the property or client details.',
      'Paste into ChatGPT, Claude or Gemini.',
      'Review for accuracy and compliance, then use.',
    ],
    notes: [],
    finePrint: [
      ...sharedFine,
      'Not legal, brokerage or Fair Housing advice. You are responsible for checking MLS, brokerage and fair-housing rules before you publish.',
    ],
  },
  'photo-to-video-prompt-pack': {
    benefit:
      'Fifty image-to-video prompts that tell your AI tool exactly what moves and what the camera does, so your photos become Reels, ads and listing videos.',
    audience: [
      'Creators making Reels and TikToks from photos',
      'Sellers who want product and listing videos',
      'Small businesses animating menus, homes and hero banners',
    ],
    includes: [
      '50 fill-in-the-blank image-to-video prompts in 10 styles: cinematic camera moves, slow motion, neon and night, product spins, splash and ad effects, portraits and memories, real-estate walkthroughs, food and drink, travel and landscape, seamless loops',
      'For every prompt: who it is for, which photo to use, the camera move, the motion level, and the best clip length and format',
      'Per-tool tips for Google Flow, Runway, Kling, Luma and Pika',
      'How-to rules, including cropping to 9:16 first, locking the camera and muting AI audio',
      'A fix-it table for warping, face changes, flicker, garbled labels and broken loops',
      '5 workflows: product listing video, a Reel from 3 photos, a home tour from 5 photos, a menu-board loop, a website hero banner',
      'A plain-English guide to which free plans allow commercial use, plus a rights and safety page',
      'Files: a dark-theme PDF and plain text. A Notion version is coming soon. English only.',
      'Requires your own AI video tool account (not included). Free plans may add watermarks or limit commercial use. Results vary from run to run.',
    ],
    steps: [
      'Crop your photo to 9:16, or to your target format.',
      'Upload it to your AI video tool.',
      'Paste the prompt and fill in the brackets.',
      'Generate, pick the best take and export.',
    ],
    notes: [],
    finePrint: [
      ...sharedFine,
      'Requires a third-party AI video tool, which is not included. Free plans may add watermarks or restrict commercial use. Use only photos you own or have permission to use. Do not animate a real person without consent.',
    ],
  },
  'niche-trio-bundle': {
    benefit:
      'Get the Etsy & Shopify Seller, UGC & Creator and Real Estate Agent packs together for $49.',
    audience: [
      'Anyone who works across more than one of these niches',
      'Agencies and assistants serving sellers, creators and agents',
      'Buyers who want the three niche packs at one price',
    ],
    includes: [
      'Etsy & Shopify Seller Prompt Pack (50 prompts)',
      'UGC & Creator Prompt Pack (50 prompts)',
      'Real Estate Agent Prompt Pack (50 prompts)',
      '150 prompts in total',
      filesNote,
      'Save $23 versus $72, the regular price of the three packs bought separately.',
    ],
    steps: [
      'Download the three packs after checkout.',
      'Open the pack that matches the job in front of you.',
      'Fill in the brackets and paste.',
      'Edit the draft before you publish it.',
    ],
    notes: ['Save $23 versus $72 at regular prices, bought separately.'],
    finePrint: sharedFine,
  },
  'all-access-bundle': {
    benefit: 'Every prompt pack in the store, in one download, for $99.',
    audience: [
      'Power users and agencies who want the full library',
      'Anyone who would otherwise buy several packs separately',
      'Teams that want one shared prompt library',
    ],
    includes: [
      futurePacksLine,
      'Basic Prompt Pack (50 prompts)',
      'Pro Prompt Pack (150 prompts)',
      'MEGA Prompt Pack (400 prompts, which already includes Basic and Pro)',
      'Etsy & Shopify Seller Prompt Pack (50 prompts)',
      'UGC & Creator Prompt Pack (50 prompts)',
      'Real Estate Agent Prompt Pack (50 prompts)',
      'Photo to Video Prompt Pack (50 prompts)',
      filesNote,
      updatesLine,
      'Save $129 versus $228, the regular price of these packs bought separately.',
    ],
    steps: [
      'Download the library after checkout.',
      'Start with the pack that matches today’s job.',
      'Fill in the brackets and paste.',
      'Future packs are added to All-Access when they are released.',
    ],
    notes: [futurePacksLine, updatesLine, megaOverlapLine],
    finePrint: sharedFine,
  },
  'ai-command-center-starter': {
    benefit:
      'See your AI agents, projects or clients on one black, minimalist screen.',
    audience: [
      'People who run several AI agents, automations or projects and want one overview',
      'Freelancers, agencies and solo founders who track clients, projects or content',
      'Anyone who wants a polished dashboard without designing or coding it',
    ],
    includes: [
      'MASTER_PROMPT.md: the one prompt that builds your dashboard in any AI',
      'template/command-center.html: a ready dashboard with sample data you can edit right away',
      'README.md: step-by-step setup',
      'Instant download of a ZIP file (HTML template + Markdown prompts) after payment. English only.',
    ],
    steps: [
      'Paste the Master Prompt into ChatGPT (Canvas), Claude (Artifacts) or Gemini (Canvas), or open the ready template.',
      'Answer 5 short questions: your agents or projects, their statuses, your stages, your 4 headline numbers, your accent color.',
      'Save the result as a .html file and open it in your browser. It works offline. Edit the DATA block any time to update it.',
    ],
    notes: [],
    finePrint: [
      'Digital product. You need your own AI account. No AI tool, credits or subscription are included.',
      'The dashboard shows the data you enter. It does not connect to or monitor your AI tools by itself.',
      'AI output varies. If the AI cuts off or makes a mistake, ask it to return the complete corrected file.',
      'Not affiliated with OpenAI, Anthropic, Google or any other brand mentioned.',
      'For your own business use. Please do not resell or redistribute the files.',
    ],
  },
  'ai-command-center-pro': {
    benefit:
      'See your AI agents, projects or clients on one black, minimalist screen.',
    audience: [
      'People who run several AI agents, automations or projects and want one overview',
      'Freelancers, agencies and solo founders who track clients, projects or content',
      'Anyone who wants a polished dashboard without designing or coding it',
    ],
    includes: [
      'Everything in Starter',
      'FOLLOW_UP_PROMPTS.md: 8 prompts to extend the dashboard (add items, themes, charts, weekly report, mobile, live data, search, in-browser editing)',
      'Ready template with 3 color themes (Blue, Emerald, Amber)',
      'Mobile layout with a bottom tab bar',
      'Live data from a JSON file or a Google Sheet published as CSV',
      'Instant download of a ZIP file (HTML template + Markdown prompts) after payment. English only.',
    ],
    steps: [
      'Paste the Master Prompt into ChatGPT (Canvas), Claude (Artifacts) or Gemini (Canvas), or open the ready template.',
      'Answer 5 short questions: your agents or projects, their statuses, your stages, your 4 headline numbers, your accent color.',
      'Save the result as a .html file and open it in your browser. It works offline. Edit the DATA block any time to update it.',
    ],
    notes: [],
    finePrint: [
      'Digital product. You need your own AI account. No AI tool, credits or subscription are included.',
      'The dashboard shows the data you enter. It does not connect to or monitor your AI tools by itself.',
      'AI output varies. If the AI cuts off or makes a mistake, ask it to return the complete corrected file.',
      'Not affiliated with OpenAI, Anthropic, Google or any other brand mentioned.',
      'For your own business use. Please do not resell or redistribute the files.',
    ],
  },
  'ai-command-center-ultimate': {
    benefit:
      'See your AI agents, projects or clients on one black, minimalist screen.',
    audience: [
      'People who run several AI agents, automations or projects and want one overview',
      'Freelancers, agencies and solo founders who track clients, projects or content',
      'Anyone who wants a polished dashboard without designing or coding it',
    ],
    includes: [
      'Everything in Pro',
      '4 ready HTML boards: main dashboard with charts, Agency Client Board, Solo Founder Project Board, Content Pipeline Board',
      'Weekly Report Generator prompt, and a Weekly report button in every template',
      'KPI chart add-on prompt (sparklines and trend chart)',
      '3 Board Preset prompts',
      'Instant download of a ZIP file (HTML templates + Markdown prompts) after payment. English only.',
    ],
    steps: [
      'Paste the Master Prompt into ChatGPT (Canvas), Claude (Artifacts) or Gemini (Canvas), or open the ready template.',
      'Answer 5 short questions: your agents or projects, their statuses, your stages, your 4 headline numbers, your accent color.',
      'Save the result as a .html file and open it in your browser. It works offline. Edit the DATA block any time to update it.',
    ],
    notes: [],
    finePrint: [
      'Digital product. You need your own AI account. No AI tool, credits or subscription are included.',
      'The dashboard shows the data you enter. It does not connect to or monitor your AI tools by itself.',
      'AI output varies. If the AI cuts off or makes a mistake, ask it to return the complete corrected file.',
      'Not affiliated with OpenAI, Anthropic, Google or any other brand mentioned.',
      'For your own business use. Please do not resell or redistribute the files.',
    ],
  },
};

export function getPackCopy(slug: string): PackCopy {
  const copy = packCopy[slug];
  if (!copy) throw new Error(`Missing pack copy: ${slug}`);
  return copy;
}
