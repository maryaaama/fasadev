import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { InstagramIcon, LinkedInIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';
import agency from '../data/agency';

const LINKS = [
  { key: 'linkedin', name: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'instagram', name: 'Instagram', Icon: InstagramIcon },
  { key: 'whatsapp', name: 'WhatsApp', Icon: WhatsAppIcon },
  { key: 'telegram', name: 'Telegram', Icon: TelegramIcon },
];

export default function Team() {
  const { t } = useTranslation('common');

  return (
    <section id="about" className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] [&>*]:min-w-0">
        <div className="reveal">
          <span className="section-eyebrow">{t('about_eyebrow')}</span>
          <h2 className="section-title">{t('about_title')}</h2>
          <p className="mt-6 text-base leading-8 text-on-surface-variant sm:text-lg">{t('about_text')}</p>
          <a href="#discovery" className="btn btn-filled mt-8 h-12 px-7">{t('cta_call')}</a>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {agency.team.map((m) => (
            <li key={m.name} className="reveal flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low">
              <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-primary-container to-surface-container-high">
                <Image src={m.photo} alt={`${m.name} – $${agency.name}`} fill sizes="(max-width: 640px) 90vw, 300px" className="object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-on-surface">{m.name}</h3>
                <p className="text-sm font-bold text-primary">{t(m.job)}</p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{t(m.bio)}</p>
                <ul className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {m.skills.map((s) => <li key={s} className="chip chip-tonal h-7 px-2.5">{s}</li>)}
                </ul>
                <div className="mt-auto border-t border-outline-variant pt-4">
                  <a href={m.links.portfolio} target="_blank" rel="noopener noreferrer" aria-label={`${t('member_portfolio')} – ${m.name}`} className="btn btn-tonal w-full">
                    <GlobeAltIcon className="h-5 w-5" />
                    {t('member_portfolio')}
                  </a>
                  <ul className="mt-3 flex justify-center gap-2">
                    {LINKS.filter(({ key }) => m.links[key]).map(({ key, name, Icon }) => (
                      <li key={key}>
                        <a href={m.links[key]} target="_blank" rel="noopener noreferrer" aria-label={`${name} – ${m.name}`} title={name} className="icon-btn">
                          <Icon className="h-5 w-5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
