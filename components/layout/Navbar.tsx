'use client';

import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { navItems, sectionIds } from '@/lib/content';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';

const DESKTOP_QUERY = '(min-width: 1024px)';

export function Navbar() {
  const t = useTranslations();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const close = () => setIsMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && close();

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', close);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', close);
    };
  }, [isMenuOpen]);

  const isSolid = isScrolled && !isMenuOpen;
  const closeMenu = () => setIsMenuOpen(false);
  const planHref = `#${sectionIds.plan}`;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500',
        isSolid ? 'bg-ivory text-navy shadow-[0_1px_0_rgb(23_43_53/0.12)]' : 'text-ivory',
      )}
    >
      <div className="container-page relative z-10 flex h-(--header-height) items-center gap-8">
        <Logo label={t('a11y.home')} />

        <nav aria-label={t('a11y.mainNav')} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-9">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="relative text-[0.8125rem] font-normal tracking-[0.06em] after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 lg:rtl:text-[0.9375rem] lg:rtl:tracking-normal"
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-3 lg:ms-0 lg:gap-6">
          <LanguageSwitcher />
          <div className="hidden lg:block">
            <ButtonLink href={planHref} variant={isSolid ? 'dark' : 'outline'} className="min-h-11 px-5">
              {t('nav.plan')}
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={t(isMenuOpen ? 'a11y.closeMenu' : 'a11y.openMenu')}
            className="-me-2.5 grid size-11 place-items-center lg:hidden"
          >
            {isMenuOpen ? <X size={24} strokeWidth={1.25} /> : <Menu size={24} strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={cn(
          'fixed inset-0 flex flex-col bg-navy px-(--gutter) pt-[calc(var(--header-height)+2.5rem)] pb-10 text-ivory transition-opacity duration-500 lg:hidden',
          isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <nav aria-label={t('a11y.mainNav')}>
          <ul className="grid gap-2">
            {navItems.map((item, index) => (
              <li key={item.key} className="border-b border-ivory/12">
                <a href={item.href} onClick={closeMenu} className="flex items-baseline gap-5 py-4">
                  <span className="font-logo text-sm text-gold" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-display-card">{t(`nav.${item.key}`)}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={planHref} onClick={closeMenu} className="mt-auto w-full">
          {t('nav.plan')}
        </ButtonLink>
      </div>
    </header>
  );
}
