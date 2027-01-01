// サイト全体の設定。本人が確認した情報だけを書く。
export const site = {
  // true にすると検索対象になり、status: published の記事だけが表示される
  published: true,
  // 本番のドメイン（最後の / は付けない）
  url: 'https://toyamakazuhisa.com',

  name: '遠山和久',
  siteName: '遠山和久 公式ブログ',
  title: '遠山和久｜児童発達支援・放課後等デイサービス・AI福祉経営',
  description:
    '遠山和久の公式ブログ。児童発達支援・放課後等デイサービスの現場と制度、AIを活かす福祉経営、筋トレを通じた身体づくりと人づくりについて考えます。',
  copy: '身体を鍛え、人を育て、未来をつくる。',
  subCopy: '身体づくりから、人づくりへ。',

  // 本人がチャットで伝えた情報
  kana: 'とおやま かずひさ',
  romaji: 'Toyama Kazuhisa',
  activity: ['児童発達支援・放課後等デイサービスなど福祉施設を経営', '福祉施設経営コンサルティング・採用支援事業'],
  qualifications: '児童発達支援管理責任者　他多数あり',

  // 本人の実写で、公開の許諾があるものだけ。例：'/images/profile.jpg'
  profilePhoto: '',

  contactFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSdyTwqD9CRrc0Pe0vmi8mLfloh5_NluLAseJeJM8M785wux-w/viewform',

  // 本人が管理しているSNSだけ。例：{ label: 'Instagram', url: 'https://...' }
  links: [] as { label: string; url: string }[],
};
// 事業所名・所在地・対象年齢・営業日時は、本人の希望により載せない

export const author =
  '筋トレ・身体づくりと、子どもの発達支援、職員の健康、人材育成、AIを活かす福祉経営の接点をテーマに発信するブログの著者。';

export const categories = {
  training: {
    label: '筋トレ・自己成長',
    title: '筋トレと自己成長',
    description: 'トレーニングから考える継続、目標設定、自己管理について紹介します。',
    lead: '続ける工夫、目標の立て方、休み方。',
  },
  development: {
    label: '子どもの身体づくりと発達支援',
    title: '子どもの身体づくりと発達支援',
    description: '子どもの個性を尊重した遊び、運動、スモールステップの支援を考えます。',
    lead: '遊びや運動を、その子のペースで。',
  },
  welfare: {
    label: '放課後等デイサービスの現場と制度',
    title: '児童発達支援・放課後等デイサービスの現場と制度',
    description: '児童発達支援と放課後等デイサービスの支援の考え方、制度、安全管理について情報を整理します。',
    lead: '支援の5領域、制度、安全のこと。',
  },
  staff: {
    label: '職員の健康と人材育成',
    title: '職員の健康と人材育成',
    description: '福祉職員の身体を守る環境づくりと人材育成を考えます。',
    lead: '働く人の身体を守り、育つ環境をつくる。',
  },
  management: {
    label: 'AI福祉経営・経営哲学',
    title: 'AI福祉経営と組織づくり',
    description: '福祉の現場でのAIの活かし方、組織の成長、継続的な改善について考えます。',
    lead: 'AIも活かして、組織を育てる。',
  },
} as const;
export type CategoryId = keyof typeof categories;
export const categoryIds = Object.keys(categories) as CategoryId[];
