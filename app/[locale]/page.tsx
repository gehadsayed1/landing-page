import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AboutSection } from '@/components/sections/AboutSection';
import { CTASection } from '@/components/sections/CTASection';
import { DestinationsSection } from '@/components/sections/DestinationsSection';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import type { Locale } from '@/i18n/routing';

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

export default function HomePage({ params }: HomePageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('a11y');

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-[60] -translate-y-[200%] bg-navy px-5 py-3 text-ivory focus:translate-y-0"
      >
        {t('skipToContent')}
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <DestinationsSection />
        <WhyChooseUs />
        <ExperiencesSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
