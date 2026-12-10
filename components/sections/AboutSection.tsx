import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { images, sectionIds } from '@/lib/content';

export function AboutSection() {
  const t = useTranslations('about');

  return (
    <section id={sectionIds.about} aria-labelledby="about-title" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-[clamp(4rem,8vw,8rem)]">
        <div className="reveal relative w-full max-w-xl pe-[12%] pb-[18%] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image
              src={images.aboutMain}
              alt={t('mainImageAlt')}
              fill
              sizes="(min-width: 1024px) 40vw, 88vw"
              className="object-cover"
            />
          </div>
          <div className="absolute end-0 bottom-0 aspect-[4/3] w-[52%] overflow-hidden border-[clamp(0.5rem,1.2vw,0.875rem)] border-ivory bg-sand">
            <Image
              src={images.aboutInset}
              alt={t('insetImageAlt')}
              fill
              sizes="(min-width: 1024px) 22vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="reveal">
          <p className="eyebrow mb-5 text-bronze">{t('eyebrow')}</p>
          <h2 id="about-title" className="text-display-section max-w-[16ch] text-balance">
            {t('title')}
          </h2>
          <div className="mt-8 grid max-w-xl gap-5 text-[1.0625rem] text-navy/75">
            <p>{t('paragraphs.first')}</p>
            <p>{t('paragraphs.second')}</p>
          </div>
          <p className="mt-10 flex items-center gap-4 font-serif text-xl text-bronze italic rtl:text-base rtl:not-italic">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {t('signature')}
          </p>
        </div>
      </div>
    </section>
  );
}
