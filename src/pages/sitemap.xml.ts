import type { APIRoute } from 'astro';
import { getAllCourses } from '../data/learning';

const SITE_URL = 'https://ramantiwari.me';

function toDateOnly(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso.includes('T') ? iso : `${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString().slice(0, 10);
}

export const GET: APIRoute = () => {
  const courses = getAllCourses();
  const latestCourseDate = courses
    .map((c) => toDateOnly(c.lastUpdated))
    .filter((d): d is string => Boolean(d))
    .sort()
    .reverse()[0];

  const today = new Date().toISOString().slice(0, 10);

  const entries: Array<{ loc: string; lastmod?: string; changefreq: string; priority: string }> = [
    {
      loc: `${SITE_URL}/`,
      lastmod: latestCourseDate || today,
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      loc: `${SITE_URL}/work/`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.9',
    },
    {
      loc: `${SITE_URL}/MyUpdates/`,
      lastmod: latestCourseDate || today,
      changefreq: 'weekly',
      priority: '0.8',
    },
    {
      loc: `${SITE_URL}/writing/`,
      lastmod: '2026-10-24',
      changefreq: 'monthly',
      priority: '0.8',
    },
    ...courses.map((course) => ({
      loc: `${SITE_URL}/MyUpdates/${course.slug}/`,
      lastmod: toDateOnly(course.lastUpdated) || today,
      changefreq: course.status === 'active' ? 'daily' : 'monthly',
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ''}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
