import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from '../data/profile';
import type { Lang } from '../i18n/ui';

/** True if a file exists in public/ (checked at build time). */
export function publicFileExists(path: string | undefined | null): boolean {
  if (!path) return false;
  return existsSync(join(process.cwd(), 'public', path));
}

/** CV links that actually exist, the requested language first. */
export function availableCvs(lang: Lang): { lang: Lang; href: string }[] {
  const order: Lang[] = lang === 'fr' ? ['fr', 'en'] : ['en', 'fr'];
  return order.filter((l) => publicFileExists(profile.cv[l])).map((l) => ({ lang: l, href: profile.cv[l] }));
}

/** The best CV to offer in a given language, or null if none has been uploaded. */
export function primaryCv(lang: Lang) {
  return availableCvs(lang)[0] ?? null;
}
