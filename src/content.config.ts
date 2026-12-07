import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { categoryIds, domainIds } from './data/skills';

/* ------------------------------------------------------------------ */
/*  Shared building blocks                                              */
/* ------------------------------------------------------------------ */

/** A string in English with an optional French translation. A plain string is used for both. */
const localized = z.union([
  z.string(),
  z.object({ en: z.string(), fr: z.string().optional() }),
]);

const IMAGE_ROOT = join(process.cwd(), 'src', 'assets', 'images');
const PUBLIC_ROOT = join(process.cwd(), 'public');

/** Path relative to src/assets/images, e.g. "projects/electric-vehicle-prototype/cover.jpg". */
const imagePath = z
  .string()
  .regex(/\.(jpe?g|png|webp|avif|gif|svg)$/i, 'Images must be .jpg, .png, .webp, .avif, .gif or .svg')
  .refine((p) => existsSync(join(IMAGE_ROOT, p)), {
    message: 'Image not found. Paths are relative to src/assets/images/ (e.g. "projects/my-project/cover.jpg").',
  });

/** Path of a public file, e.g. "/documents/projects/my-project/report.pdf". */
const publicFile = z
  .string()
  .startsWith('/', 'Public file paths start with "/", e.g. "/documents/projects/x/report.pdf"')
  .refine((p) => existsSync(join(PUBLIC_ROOT, p)), {
    message: 'File not found in public/. Upload it first, or remove this line.',
  });

const media = z.object({
  src: imagePath,
  alt: localized,
  caption: localized.optional(),
  credit: z.string().optional(),
  /** CSS object-position, e.g. "50% 30%" to keep a face in frame. */
  position: z.string().default('50% 50%'),
});

const evidenceTypes = [
  'employment-certificate',
  'professional-reference',
  'official-website',
  'project-report',
  'academic-publication',
  'diploma',
  'award',
  'presentation',
  'demo-video',
  'source-code',
  'project-website',
  'external-link',
] as const;

const document = z
  .object({
    title: localized,
    type: z.enum(evidenceTypes),
    visibility: z.enum(['public', 'on-request']).default('public'),
    /** A file you uploaded under public/, e.g. /documents/projects/x/report.pdf */
    file: publicFile.optional(),
    /** An external link. */
    url: z.url().optional(),
    note: localized.optional(),
    /** Show an inline PDF preview (only for PDF files). */
    preview: z.boolean().default(true),
  })
  .refine((d) => d.visibility === 'on-request' || d.file || d.url, {
    message: 'A public document needs either "file" or "url". Use visibility: on-request if there is nothing to publish.',
  })
  .refine((d) => !(d.visibility === 'on-request' && d.file), {
    message: 'An on-request document must not have a "file": anything in public/ is downloadable by anyone.',
  });

const metric = z.object({
  /** The figure itself. Can be translated, e.g. { en: '92.3%', fr: '92,3 %' }. */
  value: localized,
  label: localized,
  context: localized.optional(),
});

const flowDiagram = z.object({
  kind: z.literal('flow'),
  title: localized,
  caption: localized.optional(),
  steps: z.array(z.object({ label: localized, detail: localized.optional() })).min(2),
});

const imageDiagram = z.object({
  kind: z.literal('image'),
  title: localized,
  caption: localized.optional(),
  image: media,
});

const diagram = z.discriminatedUnion('kind', [flowDiagram, imageDiagram]);

const growth = z.object({
  title: localized,
  unit: localized,
  from: z.object({ value: z.number().int().min(0).max(200), label: localized }),
  to: z.object({ value: z.number().int().min(0).max(200), label: localized }),
  caption: localized.optional(),
});

const video = z.object({
  title: localized,
  /** youtube | vimeo: an embed is shown after the visitor clicks; file: a file in public/; link: a plain link. */
  provider: z.enum(['youtube', 'vimeo', 'file', 'link']),
  url: z.string(),
  poster: imagePath.optional(),
});

const comparison = z.object({
  before: media,
  after: media,
  caption: localized.optional(),
});

const details = z.object({
  title: localized,
  body: localized.optional(),
  items: z.array(z.string()).default([]),
});

const website = z.object({ url: z.url(), label: localized.optional() });

const artwork = z.enum([
  'routes',
  'growth',
  'marketplace',
  'outreach',
  'trajectory',
  'language',
  'matrix',
  'network',
  'storage',
  'compiler',
  'signal',
  'mobile',
  'planning',
  'adoption',
  'blueprint',
]);

/* ------------------------------------------------------------------ */
/*  Collections                                                         */
/* ------------------------------------------------------------------ */

const competencies = defineCollection({
  loader: file('src/content/competencies.yaml'),
  schema: z.object({
    domain: z.enum(domainIds),
    label: localized,
    description: localized,
    /** practice: applied in work or projects; familiar: conceptual familiarity only. */
    mode: z.enum(['practice', 'familiar']).default('practice'),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/experiences' }),
  schema: z.object({
    order: z.number(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    featuredOrder: z.number().default(99),
    headline: localized.optional(),

    organisation: localized,
    organisationShort: z.string().optional(),
    organisationDetail: localized.optional(),
    role: localized,
    employment: localized,
    location: localized,
    startDate: z.string().regex(/^\d{4}(-\d{2})?$/, 'Use YYYY-MM, e.g. 2025-12'),
    endDate: z.string().regex(/^\d{4}(-\d{2})?$/, 'Use YYYY-MM, e.g. 2026-11').nullable().default(null),
    dateNote: localized.optional(),
    website: website.optional(),

    logo: imagePath.nullable().default(null),
    /** Background behind the logo: 'dark' for logos made for dark backgrounds (e.g. a light-coloured logo). */
    logoTone: z.enum(['light', 'dark']).default('light'),
    cover: media.nullable().default(null),
    artwork: artwork.default('routes'),

    opening: localized,
    overview: localized,
    challenge: localized,
    responsibility: localized,
    actions: z.array(localized),
    outcome: localized,
    note: localized.optional(),

    metrics: z.array(metric).default([]),
    growth: growth.optional(),
    diagrams: z.array(diagram).default([]),
    details: z.array(details).default([]),
    technologies: z.array(z.string()).default([]),
    skills: z.array(reference('competencies')).default([]),
    relatedProjects: z.array(reference('projects')).default([]),

    gallery: z.array(media).default([]),
    documents: z.array(document).default([]),
    references: z.object({ availableOnRequest: z.boolean().default(false) }).default({ availableOnRequest: false }),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    featuredOrder: z.number().default(99),
    headline: localized.optional(),

    title: localized,
    category: z.enum(categoryIds),
    secondaryCategories: z.array(z.enum(categoryIds)).default([]),
    when: localized,
    year: z.number().int().optional(),
    status: z.enum(['completed', 'ongoing', 'paused']).default('completed'),
    context: localized.optional(),
    layout: z.enum(['standard', 'workshop']).default('standard'),

    opening: localized.optional(),
    summary: localized,
    achievement: localized.optional(),
    built: localized,
    why: localized.optional(),
    approach: z.array(localized).default([]),
    outcome: localized.optional(),
    learned: localized.optional(),
    note: localized.optional(),

    metrics: z.array(metric).default([]),
    specs: z.array(metric).default([]),
    timeline: z.array(z.object({ label: localized, detail: localized.optional() })).default([]),
    technologies: z.array(z.string()).default([]),
    skills: z.array(reference('competencies')).default([]),
    relatedProjects: z.array(reference('projects')).default([]),

    artwork: artwork,
    cover: media.nullable().default(null),
    background: media.nullable().default(null),
    gallery: z.array(media).default([]),
    comparisons: z.array(comparison).default([]),
    videos: z.array(video).default([]),
    diagrams: z.array(diagram).default([]),
    details: z.array(details).default([]),
    documents: z.array(document).default([]),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/activities' }),
  schema: z.object({
    order: z.number(),
    draft: z.boolean().default(false),
    title: localized,
    organisation: z.string(),
    place: localized,
    period: localized.optional(),
    role: localized.optional(),
    body: localized,
    skills: z.array(reference('competencies')).default([]),
    website: website.optional(),
    gallery: z.array(media).default([]),
  }),
});

export const collections = { competencies, experiences, projects, activities };
