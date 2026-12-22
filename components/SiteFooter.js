import { useTranslation } from 'next-i18next';
import { ArrowUpIcon, EnvelopeIcon, ClockIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
import { socialLinks } from './SocialIcons';
import { navItems } from './SiteHeader';
import agency from '../data/agency';

export default function SiteFooter() {
  const { t } = useTranslation('common');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        {/* brand */}
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-sm font-black">{agency.initials}</span>
            <span className="text-base font-bold text-on-surface">{agency.name}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-surface-variant">{t('footer_tagline')}</p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* navigation */}
        <nav aria-label="Footer">
          <h2 className="text-sm font-bold text-on-surface">{t('footer_nav')}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-10 items-center text-sm text-on-surface-variant transition-colors hover:text-primary">
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* contact */}
        <div>
          <h2 className="text-sm font-bold text-on-surface">{t('footer_contact')}</h2>
          <ul className="mt-3 space-y-1 text-sm text-on-surface-variant">
            <li>
              <a href={`mailto:${agency.email}`} className="inline-flex min-h-10 items-center gap-2.5 break-all transition-colors hover:text-primary">
                <EnvelopeIcon className="h-5 w-5 shrink-0 text-primary" />
                {agency.email}
              </a>
            </li>
            <li className="flex min-h-10 items-center gap-2.5">
              <ClockIcon className="h-5 w-5 shrink-0 text-primary" />
              {t('footer_hours')}
            </li>
            <li className="flex min-h-10 items-center gap-2.5">
              <GlobeAltIcon className="h-5 w-5 shrink-0 text-primary" />
              {t('footer_location')}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-on-surface-variant sm:flex-row">
          <p>© {year} {agency.name}. {t('footer_rights')}</p>
          <a href="#top" className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 font-semibold text-primary hover:bg-primary/10">
            {t('back_to_top')}
            <ArrowUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
