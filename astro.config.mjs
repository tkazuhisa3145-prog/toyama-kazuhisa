import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

if (site.published && site.url.includes('example.com')) {
  throw new Error('公開前に src/site.config.ts の url を本番のドメインに変更してください。');
}

export default defineConfig({ site: site.url, trailingSlash: 'always' });
