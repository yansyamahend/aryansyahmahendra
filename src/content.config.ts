import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalDate = z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  z.union([
    z.date(),
    z.iso.date().transform((date) => new Date(`${date}T00:00:00Z`)),
  ]).optional(),
);

const entry = z.object({
  title: z.string().trim().min(1),
  date: optionalDate,
  draft: z.boolean().default(false),
});

const article = entry.extend({ summary: z.string().trim().min(1) });

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: ({ image }) => article.extend({
      status: z.string().trim().min(1).optional(),
      featured: z.boolean().default(false),
      role: z.string().trim().min(1).optional(),
      screenshot: z.object({ src: image(), alt: z.string().trim().min(1) }).optional(),
      design: z.array(z.object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
      })).optional(),
    }),
  }),
  achievements: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/achievements' }),
    schema: ({ image }) => entry.extend({
      rank: z.number().int().positive().optional(),
      rankLabel: z.string().trim().min(1).optional(),
      featured: z.boolean().default(false),
      summary: z.string().trim().optional(),
      logoAlt: z.string().trim().min(1).optional(),
      logo: z.union([z.url({ protocol: /^https$/ }), image()]).optional(),
      photo: z.object({ src: image(), alt: z.string().trim().min(1) }).optional(),
      evidenceUrl: z.preprocess(
        (value) => value === '' || value === null ? undefined : value,
        z.url({ protocol: /^https?$/ }).optional(),
      ),
    }).refine(data => data.rank !== undefined || data.rankLabel !== undefined, "Provide rank or rankLabel"),
  }),
  writeups: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/writeups' }),
    schema: ({ image }) => article.extend({
      authorTeam: z.string().trim().min(1).optional(),
      authors: z.array(z.string().trim().min(1)).min(1).optional(),
      cardTitle: z.string().trim().min(1).optional(),
      cardSummary: z.string().trim().min(1).optional(),
      cover: image().optional(),
      coverAlt: z.string().trim().min(1).optional(),
      topics: z.array(z.string().trim().min(1)).optional(),
    }),
  }),
};
