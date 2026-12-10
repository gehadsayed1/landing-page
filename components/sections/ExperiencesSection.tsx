import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experiences, sectionIds } from '@/lib/content';

export function ExperiencesSection() {
  const t = useTranslations('experiences');

  return (
    <section
      id={sectionIds.experiences}
      aria-labelledby="experiences-title"
      className="bg-navy pt-[clamp(5rem,11vw,9rem)] text-ivory"
    >
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        intro={t('intro')}
        titleId="experiences-title"
        tone="onDark"
        align="center"
        className="container-page mb-[clamp(3.5rem,7vw,5.5rem)]"
      />

      {/* Panel expansion on hover/focus is defined in globals.css (.experience-panels). */}
      <ul className="experience-panels flex flex-col gap-1 lg:h-[clamp(34rem,74vh,46rem)] lg:flex-row">
        {experiences.map(({ key, image }, index) => (
          <li
            key={key}
            className="group reveal relative isolate flex aspect-4/5 overflow-hidden sm:aspect-16/10 lg:aspect-auto"
          >
            <Image
              src={image}
              alt={t(`items.${key}.imageAlt`)}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="-z-20 object-cover transition-transform duration-[1.2s] ease-(--ease-soft) motion-safe:group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/90 via-navy-deep/40 via-40% to-navy-deep/5"
            />

            <article className="mt-auto w-full p-6 sm:p-8 lg:p-10">
              <span className="font-logo text-lg text-ivory/75" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-display-card mt-2">{t(`items.${key}.title`)}</h3>

              <div className="experience-panel__details grid">
                <div className="min-h-0 overflow-hidden">
                  <p className="mt-4 max-w-sm text-[0.9375rem] text-ivory/80">{t(`items.${key}.text`)}</p>
                  <a
                    href={`#${sectionIds.plan}`}
                    className="text-label mt-6 inline-flex items-center gap-2.5 border-b border-ivory/30 pb-1.5 transition-colors duration-300 hover:border-gold hover:text-gold"
                  >
                    {t('cta')}
                    <span className="sr-only">: {t(`items.${key}.title`)}</span>
                    <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" className="rtl:-scale-x-100" />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
