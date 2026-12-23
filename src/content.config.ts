import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diningOut = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dining-out' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    city: z.enum(['lucknow', 'hyderabad']),
    restaurant: z.string(),
    description: z.string().optional(),
  }),
});

const diningIn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dining-in' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    servings: z.number().default(1),
    macros: z.object({
      calories: z.number(),
      protein: z.number(),
      carbs: z.number(),
      fat: z.number(),
    }),
  }),
});

export const collections = { 'dining-out': diningOut, 'dining-in': diningIn };
