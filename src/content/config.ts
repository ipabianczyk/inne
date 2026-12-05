import { defineCollection, z } from 'astro:content';

const ebookCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    category: z.string().optional(),
    icon: z.string().optional(),
    summary: z.string().optional(),
    checklist: z.array(z.string()).optional(),
  }),
});

export const collections = {
  'ebook': ebookCollection,
};
