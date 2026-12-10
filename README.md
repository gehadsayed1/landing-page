# Aurelia Escapes

Bilingual (English / Arabic) landing page for a fictional luxury travel brand.

Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS 4 · next-intl · Lucide

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build      # production build (both locales are statically generated)
npm run start
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://aureliaescapes.com`) in production so canonical, `hreflang` and Open Graph URLs are absolute.

## Structure

```
app/[locale]/        Localized layout (lang/dir, fonts, metadata) and page
app/globals.css      Design tokens (@theme) and typography utilities, incl. Arabic tuning
components/layout/   Navbar, Footer, LanguageSwitcher (client components)
components/sections/ One server component per page section
components/ui/       Button, SectionHeading, Logo
i18n/                next-intl routing, navigation and request config
messages/            en.json, ar.json — all visible copy, alt text and metadata
lib/content.ts       Non-text content: image sources, section ids, list keys
proxy.ts             Locale detection and /en · /ar routing
```

## Internationalisation

- Routes: `/en` (default, LTR) and `/ar` (RTL). The chosen locale is remembered in the `NEXT_LOCALE` cookie.
- Components read copy through `useTranslations`; message keys are type-checked against `messages/en.json`.
- Layout uses logical properties only (`ms-*`, `pe-*`, `start-*`, `border-s`, …), so it mirrors without per-direction overrides.
- Arabic uses IBM Plex Sans Arabic with its own display sizes and line heights, no letter-spacing or italics, and a slightly larger root size.

## Images

Photography from [Unsplash](https://unsplash.com). `lib/unsplash-loader.ts` lets `next/image` request correctly sized AVIF/WebP variants straight from Unsplash's CDN.

Contact details are placeholders (`.example` email domain); social links point to platform home pages.
