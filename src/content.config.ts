import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['tutorial', 'practice', 'pitfall']),
    categoryLabel: z.string(),
    date: z.string(),
    readTime: z.string().default('3 分钟'),
    featured: z.boolean().default(false)
  })
});

export const collections = { guides };
