import { MapPin } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/ui/Button';
import { images, sectionIds } from '@/lib/content';

export function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section
      id={sectionIds.home}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(38rem,100svh)] items-end overflow-hidden text-ivory"
    >
      <Image
        src={images.hero}
        alt={t('imageAlt')}
        fill
        preload
        sizes="100vw"
        className="hero-image -z-20 object-cover object-[50%_60%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(16_33_42/0.5),transparent_30%),linear-gradient(to_top,rgb(16_33_42/0.8),rgb(16_33_42/0.15)_65%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-deep/30 lg:hidden" />

      <div className="hero-content container-page pt-40 pb-[clamp(4.5rem,12vh,8rem)]">
        <p className="eyebrow mb-6 text-sand">{t('eyebrow')}</p>
        <h1 id="hero-title" className="text-display-hero max-w-[18ch]">
          <span className="block">{t('titleLead')}</span>
          <em className="block text-sand italic rtl:font-light rtl:not-italic">{t('titleEmphasis')}</em>
        </h1>
        <p className="mt-7 max-w-xl text-[1.0625rem] text-ivory/85 sm:text-lg">{t('text')}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href={`#${sectionIds.destinations}`}>{t('explore')}</ButtonLink>
          <ButtonLink href={`#${sectionIds.plan}`} variant="outline">
            {t('plan')}
          </ButtonLink>
        </div>
      </div>

      <p className="text-label absolute end-(--gutter) bottom-[clamp(4.5rem,12vh,8rem)] hidden items-center gap-2 text-ivory/75 lg:flex">
        <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
        {t('caption')}
      </p>
    </section>
  );
}
