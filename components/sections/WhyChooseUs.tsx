import { Compass, KeyRound, Route, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';

const features: Array<{ key: 'curated' | 'stays' | 'planning'; icon: LucideIcon }> = [
  { key: 'curated', icon: Compass },
  { key: 'stays', icon: KeyRound },
  { key: 'planning', icon: Route },
];

export function WhyChooseUs() {
  const t = useTranslations('why');

  return (
    <section aria-labelledby="why-title" className="bg-sand py-[clamp(5rem,10vw,8rem)]">
      <div className="container-page">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          intro={t('intro')}
          titleId="why-title"
          className="mb-[clamp(3rem,6vw,5rem)]"
        />

        <ol className="grid md:grid-cols-3">
          {features.map(({ key, icon: Icon }, index) => (
            <li
              key={key}
              className="reveal border-t border-navy/15 py-9 md:border-t-0 md:border-s md:px-8 md:py-2 md:first:border-s-0 md:first:ps-0 lg:px-12"
            >
              <div className="mb-8 flex items-center justify-between md:mb-12">
                <Icon size={30} strokeWidth={1} aria-hidden="true" className="text-bronze" />
                <span className="font-logo text-lg text-bronze" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-display-card">{t(`items.${key}.title`)}</h3>
              <p className="mt-4 max-w-xs text-[0.9375rem] text-navy/70">{t(`items.${key}.text`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
