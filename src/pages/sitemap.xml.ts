
import type { APIRoute } from 'astro';
import { publicEntries } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const projects = await publicEntries('projects');
  const writeups = await publicEntries('writeups');

  const paths = [
    '',
    'projects/',
    'achievements/',
    'writeups/',
    ...projects.map(({ id }) => `projects/${id}/`),
    ...writeups.map(({ id }) => `writeups/${id}/`),
  ];

  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

  const origin = site ??
    new URL('https://yansyamahend.github.io');

  const urls = [...new Set(paths)].map((path) => {
    const loc = new URL(`${base}${path}`, origin).href;

    return `<url><loc>${loc.replace(/&/g, '&amp;')}</loc></url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8'
      }
    }
  );
};
