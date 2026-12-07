import type { APIRoute } from 'astro';
import { profile } from '../data/profile';

/**
 * robots.txt, generated from `profile.indexing`.
 *
 * Pages stay crawlable on purpose: a crawler must be able to read a page to see its
 * "noindex" tag. Documents and photos are always blocked, so they never appear in
 * web or image search. The social sharing image (/og/) stays readable for link previews.
 * Note: robots.txt is a request to well-behaved crawlers, not access control.
 * Anything in public/ can still be opened by someone who has the exact link.
 */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(profile.site);
  const lines = [
    'User-agent: *',
    'Allow: /og/',
    'Disallow: /documents/',
    'Disallow: /*.pdf$',
    ...['avif', 'webp', 'jpg', 'jpeg', 'png', 'gif'].map((ext) => `Disallow: /*.${ext}$`),
    'Allow: /',
    '',
    // Google's image crawler: no images at all, whatever the path.
    'User-agent: Googlebot-Image',
    'Disallow: /',
    '',
  ];
  if (profile.indexing) lines.push(`Sitemap: ${new URL('/sitemap.xml', base).href}`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
