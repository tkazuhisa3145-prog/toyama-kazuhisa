import { site } from '../site.config';
export const GET = () => new Response(`User-agent: *\nAllow: /\n${site.published ? `\nSitemap: ${site.url}/sitemap.xml\n` : ''}`);
