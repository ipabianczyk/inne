import { defineCollection, z } from "astro:content";

const blogCollection = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      author: z.string().optional(),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().url().optional(),
    }),
});

export const ebookSchema = z.object({
  title: z.string(),
  order: z.number(),
  category: z.string().optional(),
  icon: z.string().optional(),
  summary: z.string().optional(),
  checklist: z.array(z.string()).optional(),
});

export type EbookChapterData = z.infer<typeof ebookSchema>;

const ebookCollection = defineCollection({
  type: "content",
  schema: ebookSchema,
});

export const collections = {
  blog: blogCollection,
  ebook: ebookCollection,
};
