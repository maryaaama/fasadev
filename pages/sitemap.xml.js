import agency from '../data/agency';

export async function getServerSideProps({ res }) {
  const en = `${agency.siteUrl}/`;
  const de = `${agency.siteUrl}/de`;
  const links = `
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="de" href="${de}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />`;
  res.setHeader('Content-Type', 'application/xml');
  res.write(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[en, de].map((loc) => `  <url>\n    <loc>${loc}</loc>${links}\n  </url>`).join('\n')}
</urlset>`);
  res.end();
  return { props: {} };
}

export default function Sitemap() { return null; }
