import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Tag phải có ít nhất một chữ cái hoặc số để tạo được đường dẫn.
      tags: z.array(z.string().trim().regex(/[\p{L}\p{N}]/u)).default([]),
      cover: image().optional(),
      coverAlt: z.string().default(''),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string().min(1),
    description: z.string().min(1),
    url: z.url().optional(),
    repo: z.url().optional(),
    tech: z.array(z.string()).default([]),
    /** Số nhỏ đứng trước. */
    order: z.number().default(0),
  }),
});

export const collections = { blog, projects };
