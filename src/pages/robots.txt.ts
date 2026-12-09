import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

/**
 * Every public page is open to search and AI crawlers. Allow rules do not boost rankings;
 * they document intent. Do not Disallow /thank-you/ here: it is noindex via meta tag,
 * and a robots block would stop crawlers from seeing that tag.
 */
const agents = [
  '*',
  // OpenAI: training, ChatGPT search, user-requested fetch
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Anthropic
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  // Google (control token) and Microsoft Bing (also feeds Copilot)
  'Google-Extended',
  'Bingbot',
  // Apple
  'Applebot',
  'Applebot-Extended',
];

export const GET: APIRoute = () => {
  const groups = agents.map((agent) => `User-agent: ${agent}\nAllow: /\n`).join('\n');
  const body = `${groups}\nSitemap: ${siteConfig.url}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
