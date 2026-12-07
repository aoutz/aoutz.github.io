import { profile } from '../data/profile';
import { localizePath } from '../i18n/utils';
import type { Lang } from '../i18n/ui';

const abs = (path: string) => new URL(path, profile.site).href;

export function personSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${profile.site}/#person`,
    name: profile.name,
    url: abs(localizePath('/', lang)),
    email: `mailto:${profile.email}`,
    jobTitle: lang === 'fr' ? 'Étudiant en master d’informatique' : 'MSc Computer Science student',
    description: lang === 'fr' ? profile.introduction.fr : profile.introduction.en,
    address: { '@type': 'PostalAddress', addressLocality: 'Lausanne', addressCountry: 'CH' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'EPFL', url: 'https://www.epfl.ch/' },
    knowsLanguage: ['fr', 'en', 'ar'],
    sameAs: [profile.links.linkedin, profile.links.github],
  };
}

export function creativeWorkSchema(opts: {
  lang: Lang;
  path: string;
  name: string;
  description: string;
  year?: number;
  keywords: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: abs(localizePath(opts.path, opts.lang)),
    inLanguage: opts.lang,
    ...(opts.year ? { dateCreated: String(opts.year) } : {}),
    keywords: opts.keywords.join(', '),
    author: { '@type': 'Person', '@id': `${profile.site}/#person`, name: profile.name },
  };
}

export function breadcrumbSchema(lang: Lang, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(localizePath(item.path, lang)),
    })),
  };
}
