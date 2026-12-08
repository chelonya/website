import type { APIRoute } from 'astro';
import { routes, languages, defaultLang, type Lang, type PageKey } from '../i18n';

const siteUrl = 'https://www.asvpa.org';
const langs = Object.keys(languages) as Lang[];

const pageUrl = (page: PageKey, lang: Lang) =>
  `${siteUrl}/${lang === defaultLang ? '' : `${lang}/`}${routes[page][lang]}`;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();

  // One entry per page per language, each listing its translations
  const urls = (Object.keys(routes) as PageKey[]).flatMap((page) =>
    langs.map(
      (lang) => `  <url>
    <loc>${pageUrl(page, lang)}</loc>
${langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(page, l)}" />`).join('\n')}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page === 'home' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${page === 'home' ? '1.0' : '0.8'}</priority>
  </url>`
    )
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
