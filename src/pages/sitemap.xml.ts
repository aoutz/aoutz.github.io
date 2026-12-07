import type { APIRoute } from 'astro';
import { getExperiences, getProjects } from '../lib/content';
import { localizePath } from '../i18n/utils';

/** XML sitemap with English/French alternates for every page. */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://aoutz.github.io');
  const [experiences, projects] = await Promise.all([getExperiences(), getProjects()]);
  const paths = [
    '/',
    '/experience/',
    '/projects/',
    '/about/',
    '/contact/',
    ...experiences.map((e) => `/experience/${e.id}/`),
    ...projects.map((p) => `/projects/${p.id}/`),
  ];
  const url = (path: string, lang: 'en' | 'fr') => new URL(localizePath(path, lang), base).href;
  const entries = paths.flatMap((path) =>
    (['en', 'fr'] as const).map(
      (lang) => `  <url>
    <loc>${url(path, lang)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${url(path, 'en')}"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${url(path, 'fr')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(path, 'en')}"/>
  </url>`,
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
