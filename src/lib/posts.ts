import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const statusLabel = { draft: '下書き', fact_checked: '事実確認済み', approved: '承認済み', published: '公開' } as const;

/** 本番では published の記事だけを返す。並びは公開日の新しい順、未公開は企画番号順 */
export async function getPosts() {
  const all = await getCollection('blog');
  for (const p of all) {
    if (p.data.status === 'published' && p.body?.includes('【')) {
      throw new Error(`${p.id}.md：未記入の【 】が残っているため公開できません。`);
    }
  }
  return all
    .filter((p) => !site.published || p.data.status === 'published')
    .sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0) || (a.data.no ?? 99) - (b.data.no ?? 99));
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const formatDate = (d: Date) =>
  d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
