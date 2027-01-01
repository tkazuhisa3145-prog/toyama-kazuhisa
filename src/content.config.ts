import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/blog' }),
  schema: z
    .object({
      no: z.number().optional(), // 30記事企画の番号
      title: z.string(),
      description: z.string(),
      category: z.enum(['training', 'development', 'welfare', 'staff', 'management']),
      // draft → fact_checked → approved → published（本人の承認後だけ published）
      status: z.enum(['draft', 'fact_checked', 'approved', 'published']),
      date: z.coerce.date().optional(), // 実際の公開日
      updated: z.coerce.date().optional(), // 実際の更新日
      related: z.array(z.string()).default([]),
    })
    .refine((d) => d.status !== 'published' || d.date, { message: '公開する記事には date（公開日）が必要です。' }),
});

export const collections = { blog };
