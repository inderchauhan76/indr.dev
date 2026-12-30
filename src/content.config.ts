import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    category: z.string().default('Technology Experiments'),
    summary: z.string().optional(),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    aiAssisted: z.boolean().default(true),
    demo: z.boolean().default(false),
    updated: z.coerce.date().optional(),
  }),
});
export const collections = { articles };
