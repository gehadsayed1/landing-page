import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { destinations, sectionIds } from '@/lib/content';
import { cn } from '@/lib/utils';

type DestinationKey = (typeof destinations)[number]['key'];

const HALF_WIDTH_SIZES = '(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw';

// Asymmetric editorial composition: each destination gets its own placement and crop.
const layout: Record<DestinationKey, { item: string; image: string; sizes: string }> = {
  maldives: {
    item: 'md:col-span-2 lg:col-span-7',
    image: 'aspect-[4/5] md:aspect-[16/10] lg:aspect-[5/4]',
    sizes: '(min-width: 1024px) 56vw, 100vw',
  },
  santorini: {
    item: 'lg:col-span-4 lg:col-start-9 lg:self-end',
    image: 'aspect-[4/5] md:aspect-[3/4]',
    sizes: HALF_WIDTH_SIZES,
  },
  bali: {
    item: 'lg:col-span-4 lg:col-start-2',
    image: 'aspect-[4/5] md:aspect-[3/4]',
    sizes: HALF_WIDTH_SIZES,
  },
  alps: {
    item: 'md:col-span-2 lg:col-span-6 lg:col-start-7 lg:mt-40',
    image: 'aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3]',
    sizes: '(min-width: 1024px) 48vw, 100vw',
  },
};

export function DestinationsSection() {
  const t = useTranslations('destinations');

  return (
    <section
      id={sectionIds.destinations}
      aria-labelledby="destinations-title"
      className="py-[clamp(5rem,11vw,9rem)]"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          intro={t('intro')}
          titleId="destinations-title"
          className="mb-[clamp(3.5rem,7vw,6rem)]"
        />

        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
          {destinations.map(({ key, image }, index) => (
            <li key={key} className={cn('reveal', layout[key].item)}>
              <article className="group relative">
                <div className={cn('relative overflow-hidden bg-sand', layout[key].image)}>
                  <Image
                    src={image}
                    alt={t(`items.${key}.imageAlt`)}
                    fill
                    sizes={layout[key].sizes}
                    className="object-cover transition-transform duration-[1.2s] ease-(--ease-soft) motion-safe:group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-6 flex flex-col items-start">
                  <div>
                    <p className="text-label mb-2 text-navy/60">
                      <span className="font-logo me-3 text-bronze">{String(index + 1).padStart(2, '0')}</span>
                      {t(`items.${key}.region`)}
                    </p>
                    <h3 className="text-display-card">{t(`items.${key}.name`)}</h3>
                    <p className="mt-1 font-serif text-xl text-bronze italic rtl:text-base rtl:not-italic">
                      {t(`items.${key}.tagline`)}
                    </p>
                    <p className="mt-3 max-w-md text-[0.9375rem] text-navy/70">{t(`items.${key}.text`)}</p>
                  </div>

                  <a
                    href={`#${sectionIds.plan}`}
                    className="text-label mt-5 inline-flex items-center gap-2.5 border-b border-navy/20 pb-1.5 transition-colors duration-300 after:absolute after:inset-0 hover:border-bronze hover:text-bronze"
                  >
                    {t('cta')}
                    <span className="sr-only">: {t(`items.${key}.name`)}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                    />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
