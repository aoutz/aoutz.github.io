/**
 * Privacy check for media and documents committed to the repository.
 *  - Fails if an image still contains EXIF/GPS metadata (camera, location, date).
 *  - Fails if a file in public/documents has a name that suggests a private document.
 * Fix image metadata with:  npm run media:strip
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const IMAGE_DIRS = ['src/assets/images', 'public/images'];
const DOC_DIR = 'public/documents';
const PRIVATE_NAME = /(transcript|releve|relevé|contract|contrat|payslip|salaire|salary|passport|passeport|permis|id[-_]?card|carte[-_]?identit|attestation|certificat|certificate|reference|référence|bank|iban)/i;
const ALLOWED_PRIVATE_NAME = /\.public\./i; // name a file "x.public.pdf" to confirm it was redacted and approved

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

let problems = 0;
for (const file of IMAGE_DIRS.flatMap((d) => walk(d)).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f))) {
  const meta = await sharp(readFileSync(file)).metadata();
  if (meta.exif || meta.xmp || meta.iptc) {
    problems++;
    console.log(`✗ ${file} contains embedded metadata (EXIF/XMP/IPTC). Run: npm run media:strip`);
  }
}
for (const file of walk(DOC_DIR).filter((f) => !f.endsWith('.gitkeep'))) {
  if (PRIVATE_NAME.test(file) && !ALLOWED_PRIVATE_NAME.test(file)) {
    problems++;
    console.log(`✗ ${file} looks like a private document. Keep it out of the repository, or rename it *.public.pdf once it is redacted and approved.`);
  }
}
console.log(problems ? `\n${problems} privacy problem(s) found.` : 'Media and documents: no privacy problems found.');
process.exit(problems ? 1 : 0);
