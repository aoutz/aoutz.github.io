import type { ImageMetadata } from 'astro';

/**
 * Every image under src/assets/images is registered here, so content files can refer to
 * images by a simple path such as "projects/electric-vehicle-prototype/cover.jpg".
 * Astro then generates resized AVIF/WebP versions at build time.
 */
const images = import.meta.glob<ImageMetadata>('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
});

/** Paths of every image, relative to src/assets/images, in alphabetical order. */
export const imagePaths: string[] = Object.keys(images)
  .map((key) => key.replace('/src/assets/images/', ''))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

export function resolveImage(path: string): ImageMetadata {
  const key = `/src/assets/images/${path.replace(/^\/+/, '')}`;
  const image = images[key];
  if (!image) {
    throw new Error(`[media] Image "${path}" was not found in src/assets/images/. Check the path in your content file.`);
  }
  return image;
}

export function isSvg(path: string) {
  return /\.svg$/i.test(path);
}
