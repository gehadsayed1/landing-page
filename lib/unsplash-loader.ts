import type { ImageLoaderProps } from 'next/image';

// Unsplash's CDN resizes and serves AVIF/WebP itself, so next/image only needs to build the URLs.
export default function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'crop');
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 75));
  return url.href;
}
