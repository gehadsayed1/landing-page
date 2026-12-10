import { Clock, Mail, MapPin, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { contactEmail, destinations, navItems, sectionIds, socialLinks } from '@/lib/content';

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-label mb-6 text-gold">{title}</h2>
      {children}
    </div>
  );
}

function ContactItem({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <Icon size={16} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-gold" />
      {children}
    </li>
  );
}

const linkClass = 'transition-colors duration-300 hover:text-ivory';

export function Footer() {
  const t = useTranslations();

  return (
    <footer id={sectionIds.contact} className="bg-navy-deep pt-[clamp(4rem,8vw,6rem)] pb-8 text-[0.9375rem] text-ivory/65">
      <div className="container-page">
        <div className="grid gap-12 pb-[clamp(3rem,6vw,5rem)] sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr_0.8fr] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo label={t('a11y.home')} size="large" className="text-ivory" />
            <p className="mt-7 max-w-xs">{t('footer.about')}</p>
          </div>

          <nav aria-label={t('a11y.footerNav')}>
            <FooterColumn title={t('footer.explore')}>
              <ul className="grid gap-3">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <a href={item.href} className={linkClass}>
                      {t(`nav.${item.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </nav>

          <FooterColumn title={t('footer.destinations')}>
            <ul className="grid gap-3">
              {destinations.map(({ key }) => (
                <li key={key}>
                  <a href={`#${sectionIds.destinations}`} className={linkClass}>
                    {t(`destinations.items.${key}.name`)}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={t('footer.contact')}>
            <address className="not-italic">
              <ul className="grid gap-3">
                <ContactItem icon={Mail}>
                  <a href={`mailto:${contactEmail}`} dir="ltr" className={`${linkClass} break-all`}>
                    {contactEmail}
                  </a>
                </ContactItem>
                <ContactItem icon={MapPin}>{t('footer.location')}</ContactItem>
                <ContactItem icon={Clock}>{t('footer.availability')}</ContactItem>
              </ul>
            </address>
          </FooterColumn>

          <FooterColumn title={t('footer.follow')}>
            <ul className="grid gap-3">
              {socialLinks.map(({ key, href }) => (
                <li key={key}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {t(`footer.social.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/12 pt-8 text-[0.8125rem] sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t('footer.rights')}
          </p>
          <p>{t('footer.credit')}</p>
        </div>
      </div>
    </footer>
  );
}
