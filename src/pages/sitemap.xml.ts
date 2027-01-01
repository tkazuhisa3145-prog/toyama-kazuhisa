import { site, categoryIds } from '../site.config';
import { getPosts, isoDate } from '../lib/posts';

/** 検索対象のページだけを載せる（公開前と、記事のない一覧は載せない） */
export async function GET() {
  const posts = site.published ? await getPosts() : [];
  const urls: { path: string; lastmod?: string }[] = site.published
    ? [
        ...['/', '/profile/', '/contact/', '/privacy/'].map((path) => ({ path })),
        ...(posts.length ? [{ path: '/blog/' }] : []),
        ...categoryIds.filter((c) => posts.some((p) => p.data.category === c)).map((c) => ({ path: `/category/${c}/` })),
        ...posts.map((p) => ({ path: `/blog/${p.id}/`, lastmod: isoDate((p.data.updated ?? p.data.date)!) })),
      ]
    : [];
  const body = urls.map((u) => `<url><loc>${site.url}${u.path}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
