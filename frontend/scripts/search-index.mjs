import { writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';

const env = loadEnv('production', process.cwd(), 'VITE_');
const site = new URL(env.VITE_SITE_URL || 'https://techvistar.com').origin;
const api = new URL(env.VITE_API_BASE_URL).origin;
const paths = new Set(['/', '/about', '/services', '/approach', '/solutions', '/industries', '/work', '/insights', '/careers', '/contact', '/privacy']);
const collections = {
  services: 'services', industries: 'industries', solutions: 'solutions',
  portfolio: 'work', 'careers/jobs': 'careers',
};

await Promise.all(Object.entries(collections).map(async ([endpoint, section]) => {
  try {
    const response = await fetch(api + '/api/' + endpoint, {
      redirect: 'error', signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Unavailable');
    const { data } = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected catalog');
    for (const item of data) {
      if (item?.robotsIndex === false || item?.seo?.robotsIndex === false || item?.isDeleted) continue;
      if (typeof item?.slug !== 'string' || !/^[a-z0-9_-]+$/i.test(item.slug)) continue;
      paths.add('/' + section + '/' + item.slug);
    }
  } catch {
    console.warn('Sitemap omitted unavailable catalog: ' + endpoint);
  }
}));

const entries = [...paths].sort().map(path => '  <url><loc>' + site + path + '</loc></url>');
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n'));
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ' + site + '/sitemap.xml\n');
console.log('Sitemap entries:', paths.size);
