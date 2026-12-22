import agency from '../data/agency';

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'text/plain');
  res.write(`User-agent: *\nAllow: /\n\nSitemap: ${agency.siteUrl}/sitemap.xml\n`);
  res.end();
  return { props: {} };
}

export default function Robots() { return null; }
