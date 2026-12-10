'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations();
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t('a11y.language')} className={cn('flex items-center font-[family-name:var(--font-inter)]', className)}>
      {routing.locales.map((locale) => {
        const isActive = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            scroll={false}
            lang={locale}
            hrefLang={locale}
            aria-label={t(`languages.${locale}`)}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'px-2.5 py-2 text-xs font-medium tracking-[0.14em] transition-opacity duration-300 not-first:border-s not-first:border-current/40',
              isActive ? 'opacity-100' : 'opacity-55 hover:opacity-100',
            )}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
