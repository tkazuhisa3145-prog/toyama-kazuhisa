import { site } from '../site.config';

const profileUrl = `${site.url}/profile/`;
export const personId = `${profileUrl}#person`;
/** 本人が確認した情報だけを検索エンジンに伝える */
export const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  alternateName: [site.kana, site.romaji],
  url: profileUrl,
  ...(site.profilePhoto && { image: site.url + site.profilePhoto }),
  ...(site.links.length && { sameAs: site.links.map((l) => l.url) }),
};
