import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
  }),
});

const governance = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/governance' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    ratified: z.coerce.date().optional(),
  }),
});

export const collections = { journal, governance };
