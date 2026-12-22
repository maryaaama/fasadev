import { useTranslation } from 'next-i18next';
import {
  CodeBracketSquareIcon,
  ShoppingBagIcon,
  SwatchIcon,
  SparklesIcon,
  ChartBarIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

const services = [
  { key: 'svc_web', Icon: CodeBracketSquareIcon },
  { key: 'svc_shop', Icon: ShoppingBagIcon },
  { key: 'svc_ux', Icon: SwatchIcon },
  { key: 'svc_brand', Icon: SparklesIcon },
  { key: 'svc_seo', Icon: ChartBarIcon },
  { key: 'svc_care', Icon: WrenchScrewdriverIcon },
];

export default function Services() {
  const { t } = useTranslation('common');

  return (
    <section id="services" className="section bg-surface-container-low">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <span className="section-eyebrow">{t('services_eyebrow')}</span>
          <h2 className="section-title">{t('services_title')}</h2>
          <p className="section-subtitle">{t('services_subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ key, Icon }) => (
            <div
              key={key}
              className="reveal rounded-xl border border-outline-variant bg-surface p-7 transition-all duration-300 ease-emphasized hover:-translate-y-1 hover:border-primary hover:shadow-elev-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary-container text-on-primary-container">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-on-surface">{t(`${key}_title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{t(`${key}_desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
