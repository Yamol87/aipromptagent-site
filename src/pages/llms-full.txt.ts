import type { APIRoute } from 'astro';
import template from '../data/llms/llms-full.txt?raw';
import { renderLlms, textHeaders } from '../lib/llms';

export const GET: APIRoute = () => new Response(renderLlms(template), { headers: textHeaders });
