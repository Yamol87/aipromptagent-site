import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** <title> tag, 60 characters or fewer. Falls back to "<title> | AI Prompt Agent". */
    seoTitle: z.string().max(70).optional(),
    targetKeyword: z.string().optional(),
    secondaryKeywords: z.array(z.string()).default([]),
    /** Pack the post sells. Drives the end-of-post box with the live price. */
    packSlug: z.string().optional(),
    /** Public path when this post is not served at /blog/[id]/. Include the trailing slash. */
    permalink: z.string().startsWith('/').optional(),
    /** Slugs of related posts. */
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
