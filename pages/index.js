import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowRightIcon, CheckCircleIcon, CheckIcon } from '@heroicons/react/24/outline';
import db from '../data/db';
import agency from '../data/agency';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Services from '../components/services';
import Project from '../components/project';
import Team from '../components/Team';
import DiscoveryForm from '../components/DiscoveryForm';

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}

const INITIAL_PROJECTS = 6;

// Adds .is-visible to .reveal elements when they scroll into view.
function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default function Home() {
  const { locale } = useRouter();
  const { t } = useTranslation('common');
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? db.projects : db.projects.slice(0, INITIAL_PROJECTS);
  const list = (key) => t(key, { returnObjects: true });

  useReveal([showAll, locale]);

  const stats = [
    { value: '7+', label: t('stat_years') },
    { value: db.projects.length, label: t('stat_projects') },
    { value: agency.team.length, label: t('stat_team') },
  ];

  const homeUrl = `${agency.siteUrl}/`;
  const deUrl = `${agency.siteUrl}/de`;
  const pageUrl = locale === 'de' ? deUrl : homeUrl;
  const pageTitle = `${agency.name} | ${t('site_title')}`;
  const ogImage = `${agency.siteUrl}${agency.ogImage}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: agency.name,
    description: t('meta_description'),
    url: pageUrl,
    image: ogImage,
    email: agency.email,
    areaServed: 'Worldwide',
    employee: agency.team.map((m) => ({
      '@type': 'Person',
      name: m.name,
      jobTitle: t(m.job),
      url: m.links.portfolio,
      sameAs: [m.links.linkedin, m.links.instagram].filter(Boolean),
    })),
    knowsAbout: ['Web Design', 'Web Development', 'E-commerce', 'UI/UX Design', 'Branding', 'SEO', 'Google Ads', 'Next.js', 'WordPress', 'Django'],
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={t('meta_description')} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" hrefLang="en" href={homeUrl} />
        <link rel="alternate" hrefLang="de" href={deUrl} />
        <link rel="alternate" hrefLang="x-default" href={homeUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={agency.name} />
        <meta property="og:locale" content={locale === 'de' ? 'de_DE' : 'en_US'} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={t('meta_description')} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <SiteHeader />

      <main id="top">
        {/* ============================ HERO ============================ */}
        <section className="relative overflow-hidden pt-[72px]">
          <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <div className="pointer-events-none absolute -right-[15%] -top-48 h-[640px] w-[640px] rounded-full bg-[#8750f7]/25 blur-[130px]" />
          <div className="pointer-events-none absolute -left-[12%] bottom-0 h-[380px] w-[380px] rounded-full bg-[#8750f7]/10 blur-[110px]" />

          <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.25fr_.75fr] lg:py-24 [&>*]:min-w-0">
            <div className="reveal">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-outline-variant bg-primary-container/60 px-4 py-1.5 text-xs font-semibold text-on-primary-container sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {t('hero_badge')}
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-on-surface sm:text-5xl lg:text-[56px]">
                {t('hero_title')}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg">{t('hero_text')}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#discovery" className="btn btn-filled h-12 px-7 text-[15px]">
                  {t('cta_call')}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a href="#portfolio" className="btn btn-outlined h-12 px-7 text-[15px]">{t('cta_work')}</a>
              </div>

              <ul className="mt-8 flex flex-col gap-2.5 text-sm text-on-surface-variant sm:flex-row sm:flex-wrap sm:gap-x-6">
                {list('hero_points').map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 shrink-0 stroke-[3] text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal rounded-xl border border-outline-variant bg-surface-container/80 p-7 shadow-elev-3 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-tertiary">{t('call_eyebrow')}</p>
              <h2 className="mt-2 text-2xl font-bold text-on-surface">{t('call_title')}</h2>
              <ul className="mt-6 space-y-4">
                {list('call_points').map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] text-on-surface-variant">
                    <CheckCircleIcon className="h-6 w-6 shrink-0 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href="#discovery" className="btn btn-tonal mt-7 h-12 w-full">{t('call_button')}</a>
            </div>
          </div>

          <div className="container-page relative pb-16">
            <dl className="reveal grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-outline-variant bg-outline-variant sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-surface-container-low px-3 py-6 text-center">
                  <dt className="mt-1 text-sm text-on-surface-variant">{s.label}</dt>
                  <dd className="text-4xl font-extrabold text-primary">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Services />

        {/* ============================ PORTFOLIO ============================ */}
        <section id="portfolio" className="section">
          <div className="container-page">
            <div className="reveal max-w-2xl">
              <span className="section-eyebrow">{t('work_eyebrow')}</span>
              <h2 className="section-title">{t('work_title')}</h2>
              <p className="section-subtitle">{t('work_subtitle')}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <div key={project.id} className="reveal min-w-0">
                  <Project {...project} />
                </div>
              ))}
            </div>

            {db.projects.length > INITIAL_PROJECTS && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => {
                    if (showAll) document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                    setShowAll(!showAll);
                  }}
                  aria-expanded={showAll}
                  className="btn btn-outlined h-12 px-8"
                >
                  {showAll ? t('Show less') : `${t('Show more')} (${db.projects.length - INITIAL_PROJECTS})`}
                </button>
              </div>
            )}
          </div>
        </section>

        <div className="bg-surface-container-low"><Team /></div>

        {/* ========================= DISCOVERY CALL ========================= */}
        <section id="discovery" className="section">
          <div className="container-page grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] [&>*]:min-w-0">
            <div className="reveal lg:sticky lg:top-28">
              <span className="section-eyebrow">{t('book_eyebrow')}</span>
              <h2 className="section-title">{t('book_title')}</h2>
              <p className="mt-5 text-base leading-relaxed text-on-surface-variant">{t('book_text')}</p>
              <h3 className="mt-8 font-bold text-on-surface">{t('steps_title')}</h3>
              <ol className="mt-4 space-y-3">
                {list('steps').map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-on-surface-variant">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-sm font-bold text-on-primary-container">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-on-surface-variant">
                {t('prefer_email')}{' '}
                <a href={`mailto:${agency.email}`} className="break-all font-semibold text-primary hover:underline">{agency.email}</a>
              </p>
            </div>
            <div className="reveal"><DiscoveryForm key={locale} /></div>
          </div>
        </section>

        {/* ============================ FINAL CTA ============================ */}
        <section className="pb-20 sm:pb-24">
          <div className="container-page">
            <div className="reveal rounded-[32px] bg-brand px-7 py-14 text-center shadow-elev-3 sm:px-14">
              <h2 className="text-3xl font-bold sm:text-4xl">{t('final_title')}</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{t('final_text')}</p>
              <a href="#discovery" className="btn mt-8 h-12 bg-white px-7 text-[#4a2199]">{t('cta_call')}</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
