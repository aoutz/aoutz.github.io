/**
 * Drop-in media: files placed in conventional folders appear on the site
 * without editing any content file. Anything written explicitly in a YAML
 * file takes precedence; discovered files are added after it.
 *
 *   src/assets/images/projects/<project-id>/cover.jpg        list and featured image
 *   src/assets/images/projects/<project-id>/background.jpg   large image at the top of the page
 *   src/assets/images/projects/<project-id>/gallery/*.jpg    gallery, in file-name order
 *   src/assets/images/experiences/<experience-id>/cover.jpg
 *   src/assets/images/experiences/<experience-id>/gallery/*.jpg
 *   src/assets/images/companies/<experience-id>.svg|png      organisation logo
 *   src/assets/images/personal/<activity-id>/*.jpg           photos on the About page
 *   src/assets/images/profile/portrait.jpg                   portrait on the homepage
 *   public/documents/projects/<project-id>/*.pdf             public documents
 *   public/documents/experiences/<experience-id>/*.pdf
 *
 * File names become alternative text and titles: "02-wiring-the-motor.jpg"
 * gives "Wiring the motor". The leading number only sets the order.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { imagePaths } from './media';

type Localized = string | { en: string; fr?: string };
type Media = { src: string; alt: Localized; caption?: Localized; credit?: string; position: string };
type EvidenceType =
  | 'project-report'
  | 'academic-publication'
  | 'presentation'
  | 'award'
  | 'diploma'
  | 'source-code'
  | 'external-link';
type Doc = {
  title: Localized;
  type: EvidenceType | (string & {});
  visibility: 'public' | 'on-request';
  file?: string;
  url?: string;
  note?: Localized;
  preview: boolean;
};

const stem = (path: string) => path.split('/').pop()!.replace(/\.[^.]+$/, '');

/** "02-wiring_the-motor" → "Wiring the motor" */
export function humanize(fileName: string): string {
  const text = stem(fileName)
    .replace(/\.public$/i, '')
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

/** Images directly inside a folder (relative to src/assets/images), in name order. */
function imagesIn(folder: string): string[] {
  const prefix = `${folder.replace(/\/+$/, '')}/`;
  return imagePaths.filter((p) => p.startsWith(prefix) && !p.slice(prefix.length).includes('/'));
}

/** The first image in a folder whose name (without extension) is `name`. */
function named(folder: string, name: string): string | undefined {
  return imagesIn(folder).find((p) => stem(p).toLowerCase() === name);
}

function toMedia(src: string, fallbackAlt: Localized, index: number): Media {
  const text = humanize(src);
  const alt: Localized = text
    ? text
    : typeof fallbackAlt === 'string'
      ? `${fallbackAlt} — ${index + 1}`
      : { en: `${fallbackAlt.en} — photo ${index + 1}`, fr: `${fallbackAlt.fr ?? fallbackAlt.en} — photo ${index + 1}` };
  return { src, alt, position: '50% 50%' };
}

/** YAML items first, then discovered files that the YAML does not already mention. */
function mergeGallery(explicit: Media[], folder: string, label: Localized): Media[] {
  const known = new Set(explicit.map((m) => m.src));
  const found = imagesIn(folder)
    .filter((src) => !known.has(src))
    .map((src, i) => toMedia(src, label, explicit.length + i));
  return [...explicit, ...found];
}

function guessType(name: string): EvidenceType {
  const n = name.toLowerCase();
  if (/(slide|presentation|pitch|deck|poster)/.test(n)) return 'presentation';
  if (/(paper|publication|article|preprint)/.test(n)) return 'academic-publication';
  if (/(award|prize|prix|distinction)/.test(n)) return 'award';
  if (/(diploma|diplome|diplôme)/.test(n)) return 'diploma';
  return 'project-report';
}

/** PDFs in public/documents/<kind>/<id>/, as public documents. */
function mergeDocuments(explicit: Doc[], kind: 'projects' | 'experiences', id: string): Doc[] {
  const dir = join(process.cwd(), 'public', 'documents', kind, id);
  if (!existsSync(dir)) return explicit;
  const known = new Set(explicit.map((d) => d.file).filter(Boolean));
  const found = readdirSync(dir)
    .filter((f) => /\.pdf$/i.test(f))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((f) => `/documents/${kind}/${id}/${f}`)
    .filter((file) => !known.has(file))
    .map<Doc>((file) => ({
      title: humanize(file) || 'Document',
      type: guessType(stem(file)),
      visibility: 'public',
      file,
      preview: true,
    }));
  return [...explicit, ...found];
}

export function withProjectMedia<T extends { id: string; data: any }>(entry: T): T {
  const d = entry.data;
  const folder = `projects/${entry.id}`;
  return {
    ...entry,
    data: {
      ...d,
      cover: d.cover ?? (named(folder, 'cover') ? { src: named(folder, 'cover'), alt: d.title, position: '50% 50%' } : undefined),
      background:
        d.background ?? (named(folder, 'background') ? { src: named(folder, 'background'), alt: d.title, position: '50% 50%' } : undefined),
      gallery: mergeGallery(d.gallery, `${folder}/gallery`, d.title),
      documents: mergeDocuments(d.documents, 'projects', entry.id),
    },
  };
}

export function withExperienceMedia<T extends { id: string; data: any }>(entry: T): T {
  const d = entry.data;
  const folder = `experiences/${entry.id}`;
  const label: Localized = d.organisation;
  return {
    ...entry,
    data: {
      ...d,
      logo: d.logo ?? named('companies', entry.id.toLowerCase()) ?? null,
      cover: d.cover ?? (named(folder, 'cover') ? { src: named(folder, 'cover'), alt: label, position: '50% 50%' } : undefined),
      gallery: mergeGallery(d.gallery, `${folder}/gallery`, label),
      documents: mergeDocuments(d.documents, 'experiences', entry.id),
    },
  };
}

export function withActivityMedia<T extends { id: string; data: any }>(entry: T): T {
  return { ...entry, data: { ...entry.data, gallery: mergeGallery(entry.data.gallery, `personal/${entry.id}`, entry.data.title) } };
}

/** profile/portrait.* when no photo is configured in profile.ts. */
export function portrait(configured: { src: string; alt: { en: string; fr: string } } | null) {
  if (configured) return configured;
  const src = named('profile', 'portrait');
  return src ? { src, alt: { en: 'Portrait of Zyad Aoutir', fr: 'Portrait de Zyad Aoutir' } } : null;
}
