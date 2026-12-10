import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/ui/Button';
import { contactEmail, images, sectionIds } from '@/lib/content';

export function CTASection() {
  const t = useTranslations('cta');

  return (
    <section
      id={sectionIds.plan}
      aria-labelledby="cta-title"
      className="relative isolate grid min-h-[clamp(34rem,86vh,48rem)] place-items-center overflow-hidden px-(--gutter) py-24 text-center text-ivory"
    >
      <Image src={images.cta} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-deep/55" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-ivory/25 sm:inset-8" />

      <div className="reveal flex max-w-3xl flex-col items-center">
        <p className="eyebrow mb-7 text-sand">{t('eyebrow')}</p>
        <h2 id="cta-title" className="text-display-hero max-w-[14ch] text-balance">
          {t('title')}
        </h2>
        <p className="mt-6 mb-11 max-w-md text-lg text-ivory/85">{t('text')}</p>
        <ButtonLink href={`mailto:${contactEmail}`}>{t('button')}</ButtonLink>
      </div>
    </section>
  );
}
