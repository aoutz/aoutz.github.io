import type { UIKey } from '../i18n/ui';

/** Main navigation. Paths are written without language prefix. */
export const navigation: { key: UIKey; path: string }[] = [
  { key: 'nav.home', path: '/' },
  { key: 'nav.experience', path: '/experience/' },
  { key: 'nav.projects', path: '/projects/' },
  { key: 'nav.about', path: '/about/' },
  { key: 'nav.contact', path: '/contact/' },
];
