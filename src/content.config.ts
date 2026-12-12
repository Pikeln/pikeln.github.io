import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(5, 'El título debe tener al menos 5 caracteres.'),
      description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      category: z.string().min(2),
      tags: z.array(z.string().min(1)).default([]),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { blog };
