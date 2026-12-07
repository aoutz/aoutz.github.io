/**
 * Checks every internal link, image and script in the built site (dist/).
 * Run after `npm run build`:  npm run check:links
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const ids = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

function resolve(target) {
  const clean = decodeURIComponent(target.split('#')[0].split('?')[0]);
  const p = join(DIST, clean);
  if (clean.endsWith('/')) return join(p, 'index.html');
  return p;
}

let broken = 0;
let checked = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const urls = [...html.matchAll(/\s(?:href|src|srcset|data)="([^"]+)"/g)].flatMap((m) =>
    m[1].split(',').map((s) => s.trim().split(/\s+/)[0]),
  );
  for (const url of urls) {
    if (!url || /^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    checked++;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.get(f).has(url.slice(1))) {
        broken++;
        console.log(`✗ ${relative(DIST, f)} → missing anchor ${url}`);
      }
      continue;
    }
    if (!url.startsWith('/')) continue;
    const target = resolve(url);
    if (!existsSync(target)) {
      broken++;
      console.log(`✗ ${relative(DIST, f)} → ${url}`);
      continue;
    }
    const hash = url.split('#')[1];
    if (hash && target.endsWith('.html') && ids.has(target) && !ids.get(target).has(hash)) {
      broken++;
      console.log(`✗ ${relative(DIST, f)} → missing anchor ${url}`);
    }
  }
}
console.log(`\n${files.length} pages, ${checked} internal references checked, ${broken} broken.`);
process.exit(broken ? 1 : 0);
