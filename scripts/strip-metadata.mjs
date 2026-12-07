/**
 * Removes EXIF/GPS/XMP metadata from images in src/assets/images and public/images,
 * rewriting each file in place. Orientation is applied first so photos stay upright.
 *   npm run media:strip
 */
import { readdirSync, readFileSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

// Read files into memory so they are not locked while being rewritten (Windows).
sharp.cache(false);

const dirs = ['src/assets/images', 'public/images'];
const files = [];
for (const dir of dirs) {
  if (!existsSync(dir)) continue;
  (function walk(d) {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(jpe?g|png|webp|avif)$/i.test(p)) files.push(p);
    }
  })(dir);
}

let cleaned = 0;
for (const file of files) {
  const input = readFileSync(file);
  const meta = await sharp(input).metadata();
  if (!meta.exif && !meta.xmp && !meta.iptc) continue;
  const img = sharp(input).rotate(); // apply EXIF orientation, metadata is dropped by default
  const fmt = meta.format;
  const out =
    fmt === 'jpeg' ? await img.jpeg({ quality: 92, mozjpeg: true }).toBuffer()
    : fmt === 'png' ? await img.png().toBuffer()
    : fmt === 'webp' ? await img.webp({ quality: 92 }).toBuffer()
    : await img.avif({ quality: 70 }).toBuffer();
  writeFileSync(file, out);
  cleaned++;
  console.log(`✓ stripped ${file}`);
}
console.log(`${cleaned} of ${files.length} image(s) cleaned.`);
