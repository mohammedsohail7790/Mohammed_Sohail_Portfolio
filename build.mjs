// Copies src/ to dist/ and fills in the site's address, which link previews and search engines need in full.
// Vercel supplies the address; set SITE_URL to override it.
import { cp, readFile, rm, writeFile } from 'node:fs/promises';

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
const site = host && `${/^https?:/.test(host) ? '' : 'https://'}${host}`.replace(/\/+$/, '');

await rm('dist', { recursive: true, force: true });
await cp('src', 'dist', { recursive: true });

let page = await readFile('dist/index.html', 'utf8');
page = site
  ? page.replaceAll('{{SITE_URL}}', site)
  : page.split('\n').filter(line => !line.includes('{{SITE_URL}}')).join('\n');
await writeFile('dist/index.html', page);

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`);
}
console.log(site ? `Built dist/ for ${site}` : 'Built dist/ without a site address, so link previews will have no image');
