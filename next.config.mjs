// Public address of the site, used for canonical links, the sitemap and link previews.
// Vercel fills it in automatically; set NEXT_PUBLIC_SITE_URL when you connect your own domain.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:3000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
    localeDetection: false,
  },
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
  reactStrictMode: true,
};

export default nextConfig;
