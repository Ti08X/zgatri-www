import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['tutorial', 'practice', 'pitfall', 'enterprise']),
    categoryLabel: z.string(),
    date: z.string(),
    updatedDate: z.string().optional(),
    readTime: z.string().default('3 分钟'),
    featured: z.boolean().default(false),
    showProductCards: z.boolean().default(true),
    products: z.array(z.string()).optional(),
    skus: z.array(z.string()).optional(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string()
        })
      )
      .optional()
  })
});

export const collections = { guides };
