// Base URLs only; lib/unsplash-loader.ts adds size and format parameters per srcset entry.
function unsplash(photoId: string) {
  return `https://images.unsplash.com/photo-${photoId}`;
}

export const images = {
  hero: unsplash('1573843981267-be1999ff37cd'),
  aboutMain: unsplash('1499793983690-e29da59ef1c2'),
  aboutInset: unsplash('1566073771259-6a8506099945'),
  cta: unsplash('1507525428034-b723cf961d3e'),
} as const;

export const sectionIds = {
  home: 'top',
  destinations: 'destinations',
  experiences: 'experiences',
  about: 'about',
  plan: 'plan',
  contact: 'contact',
} as const;

export const navItems = [
  { key: 'home', href: `#${sectionIds.home}` },
  { key: 'destinations', href: `#${sectionIds.destinations}` },
  { key: 'experiences', href: `#${sectionIds.experiences}` },
  { key: 'about', href: `#${sectionIds.about}` },
  { key: 'contact', href: `#${sectionIds.contact}` },
] as const;

export const destinations = [
  { key: 'maldives', image: unsplash('1514282401047-d79a71a590e8') },
  { key: 'santorini', image: unsplash('1613395877344-13d4a8e0d49e') },
  { key: 'bali', image: unsplash('1537996194471-e657df975ab4') },
  { key: 'alps', image: unsplash('1530122037265-a5f1f91d3b99') },
] as const;

export const experiences = [
  { key: 'island', image: unsplash('1540202404-a2f29016b523') },
  { key: 'culture', image: unsplash('1518548419970-58e3b4079ab2') },
  { key: 'adventure', image: unsplash('1506905925346-21bda4d32df4') },
  { key: 'romance', image: unsplash('1570077188670-e3a8d69ac5ff') },
] as const;

export const contactEmail = 'hello@aureliaescapes.example';

export const socialLinks = [
  { key: 'instagram', href: 'https://www.instagram.com/' },
  { key: 'pinterest', href: 'https://www.pinterest.com/' },
  { key: 'youtube', href: 'https://www.youtube.com/' },
] as const;
