import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    venueShort: z.string(),
    date: z.coerce.date(),
    year: z.number(),
    category: z.enum(['journal', 'conference', 'preprint', 'thesis']),
    firstAuthor: z.boolean().default(false),
    featured: z.boolean().default(false),
    doi: z.string().optional(),
    image: z.string(),
    imageAlt: z.string(),
    imageFit: z.enum(['cover', 'contain']).default('cover'),
    summary: z.string(),
    abstract: z.string(),
    keywords: z.array(z.string()).default([]),
    links: z
      .object({
        paper: z.string().url().optional(),
        scix: z.string().url().optional(),
        pdf: z.string().url().optional(),
        arxiv: z.string().url().optional(),
        ads: z.string().url().optional(),
        poster: z.string().url().optional(),
        code: z.string().url().optional(),
      })
      .default({}),
    bibtex: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    status: z.enum(['Active', 'Prototype', 'Completed']),
    period: z.string(),
    affiliation: z.string(),
    order: z.number().default(10),
    featured: z.boolean().default(true),
    image: z.string(),
    imageAlt: z.string(),
    tags: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .default([]),
  }),
});

const news = defineCollection({
  loader: file('src/data/news.yaml'),
  schema: z.object({
    id: z.string(),
    date: z.string(),
    displayDate: z.string(),
    category: z.enum(['Paper', 'Conference', 'Milestone', 'Award']),
    title: z.string(),
    summary: z.string(),
    link: z.string().optional(),
    linkLabel: z.string().optional(),
  }),
});

const conferences = defineCollection({
  loader: file('src/data/conferences.yaml'),
  schema: z.object({
    id: z.string(),
    date: z.string(),
    displayDate: z.string(),
    year: z.number(),
    format: z.enum(['Oral', 'Poster', 'Invited', 'Workshop']),
    selected: z.boolean().default(true),
    title: z.string(),
    event: z.string(),
    location: z.string(),
    affiliation: z.string(),
    notes: z.string().optional(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .default([]),
  }),
});

const timeline = defineCollection({
  loader: file('src/data/timeline.yaml'),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    period: z.string(),
    kind: z.enum(['Education', 'Research', 'Fellowship']),
    role: z.string(),
    organization: z.string(),
    location: z.string(),
    description: z.string(),
    logo: z.string().optional(),
    logos: z.array(z.string()).default([]),
    url: z.string().url().optional(),
  }),
});

export const collections = {
  publications,
  projects,
  news,
  conferences,
  timeline,
};
