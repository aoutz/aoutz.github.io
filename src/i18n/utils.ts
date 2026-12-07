import { defaultLang, ui, type Lang, type UIKey } from './ui';

export type Localized = string | { en: string; fr?: string | undefined };

/** Interface string lookup with English fallback. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Pick the right language from a content field. French falls back to English. */
export function tr(value: Localized | undefined | null, lang: Lang): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return (lang === 'fr' ? value.fr : value.en) || value.en;
}

export function trList(values: Localized[] | undefined, lang: Lang): string[] {
  return (values ?? []).map((v) => tr(v, lang));
}

/**
 * Build a URL for a route expressed without language prefix,
 * e.g. localizePath('/projects/', 'fr') → '/fr/projects/'.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') || clean.includes('#') || clean.includes('?') ? clean : `${clean}/`;
  if (lang === defaultLang) return withSlash;
  return withSlash === '/' ? '/fr/' : `/fr${withSlash}`;
}

/** Remove the language prefix from a pathname. */
export function stripLang(pathname: string): string {
  if (pathname === '/fr' || pathname === '/fr/') return '/';
  return pathname.startsWith('/fr/') ? pathname.slice(3) : pathname;
}

export function getLangFromUrl(url: URL): Lang {
  return url.pathname === '/fr' || url.pathname.startsWith('/fr/') ? 'fr' : 'en';
}

const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthsFr = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** "2025-12" → "Dec 2025" / "déc. 2025" */
export function formatMonth(value: string, lang: Lang): string {
  const [y, m] = value.split('-');
  if (!m) return y;
  const months = lang === 'fr' ? monthsFr : monthsEn;
  return `${months[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string, end: string | null | undefined, lang: Lang): string {
  const t = useTranslations(lang);
  return `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : t('exp.present')}`;
}
