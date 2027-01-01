// 木の人形をモチーフにしたイラスト。人物は実在の人を表さない。
import type { CategoryId } from '../site.config';

export const ink = { deep: '#1d4537', green: '#376b54', lime: '#b9d83c', warm: '#f2a45c', light: '#f4f4f0', dark: '#11181d', sky: '#a9cfc0' };
type Arms = 'none' | 'up' | 'out' | 'left' | 'right';
interface Look { body: string; skin?: string; hair?: string; arms?: Arms; delay?: number }

/** 足元の中心 (x, y) と身長 h から人形を描く */
export function doll(x: number, y: number, h: number, { body, skin = '#f3c9a5', hair = '#3b2a22', arms = 'none', delay }: Look) {
  const r = h * 0.165, w = h * 0.42, top = -(h - r * 1.75), head = -(h - r);
  const n = (v: number) => +v.toFixed(1);
  const arm = (side: 1 | -1, pose: 'up' | 'out') => {
    const [dx, dy] = pose === 'up' ? [h * 0.3, -h * 0.9] : [h * 0.42, -h * 0.44];
    return `<path d="M${n(side * w * 0.36)} ${n(-h * 0.5)}L${n(side * dx)} ${n(dy)}" stroke="${body}" stroke-width="${n(h * 0.1)}" stroke-linecap="round"/><circle cx="${n(side * dx)}" cy="${n(dy)}" r="${n(h * 0.05)}" fill="${skin}"/>`;
  };
  const armsSvg = arms === 'up' ? arm(1, 'up') + arm(-1, 'up') : arms === 'out' ? arm(1, 'out') + arm(-1, 'out') : arms === 'left' ? arm(-1, 'out') : arms === 'right' ? arm(1, 'out') : '';
  const inner = `${armsSvg}<path d="M${n(-w / 2)} 0V${n(top + w / 2)}a${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(w)} 0V0Z" fill="${body}"/><circle cy="${n(head)}" r="${n(r)}" fill="${skin}"/><path transform="translate(0 ${n(head)}) scale(1.05)" d="M${n(-r)} 0a${n(r)} ${n(r)} 0 0 1 ${n(r * 2)} 0q${n(-r * 0.7)} ${n(-r * 0.1)} ${n(-r * 1.1)} ${n(-r * 0.55)}q${n(-r * 0.3)} ${n(r * 0.5)} ${n(-r * 0.9)} ${n(r * 0.55)}Z" fill="${hair}"/>`;
  return `<g transform="translate(${x} ${y})"><g class="doll"${delay === undefined ? '' : ` style="--d:${delay}"`}>${inner}</g></g>`;
}

/** 人から外へ広がっていくアーチ（背の高い枠では上まで見える） */
const ripples = (color: string, radii: number[], cy: number) =>
  `<g fill="none" stroke="${color}" stroke-width="12">${radii.map((r) => `<path d="M${100 - r} 250V${cy}a${r} ${r} 0 0 1 ${r * 2} 0V250"/>`).join('')}</g>`;

const tan = '#d9a077', brown = '#96623f', grey = '#8d8a84', black = '#211a18';

/** カテゴリーごとの情景（200 × 250、足元は y=250） */
export const scenes: Record<CategoryId, { bg: string; svg: string }> = {
  training: {
    bg: ink.warm,
    svg:
      `<rect x="22" y="98" width="156" height="7" rx="3.5" fill="${ink.dark}"/><rect x="26" y="72" width="15" height="59" rx="7" fill="${ink.deep}"/><rect x="45" y="82" width="11" height="39" rx="5" fill="${ink.light}"/><rect x="159" y="72" width="15" height="59" rx="7" fill="${ink.deep}"/><rect x="144" y="82" width="11" height="39" rx="5" fill="${ink.light}"/>` +
      doll(100, 250, 164, { body: ink.deep, arms: 'up', hair: black }),
  },
  development: {
    bg: ink.lime,
    svg:
      `<ellipse cx="136" cy="246" rx="24" ry="5" fill="${ink.green}" opacity=".45"/>` +
      doll(62, 250, 160, { body: ink.green, arms: 'right', skin: tan }) +
      doll(138, 222, 92, { body: ink.light, arms: 'up', hair: '#6b4630' }),
  },
  welfare: {
    bg: ink.sky,
    svg:
      `<g fill="none" stroke-width="13"><path d="M14 250V146a86 86 0 0 1 172 0V250" stroke="${ink.green}"/><path d="M32 250V146a68 68 0 0 1 136 0V250" stroke="${ink.light}"/></g>` +
      doll(68, 250, 92, { body: ink.warm, skin: tan, arms: 'left' }) +
      doll(134, 250, 104, { body: ink.deep, hair: brown }) +
      doll(102, 250, 74, { body: ink.lime, arms: 'up', skin: '#f3c9a5' }),
  },
  staff: {
    bg: ink.green,
    svg:
      ripples('#4f8a70', [92, 126, 160, 194], 120) +
      doll(64, 250, 168, { body: ink.light, arms: 'right', hair: grey }) +
      doll(136, 250, 148, { body: ink.warm, arms: 'left', skin: tan, hair: black }),
  },
  management: {
    bg: ink.deep,
    svg:
      ripples(ink.green, [104, 138, 172, 206, 240], 136) +
      `<circle cx="100" cy="136" r="80" fill="${ink.warm}"/>` +
      doll(46, 250, 122, { body: ink.sky, skin: tan }) +
      doll(154, 250, 126, { body: ink.light, hair: grey }) +
      doll(100, 250, 158, { body: ink.green, arms: 'up', hair: black }) +
      doll(74, 250, 74, { body: ink.lime, arms: 'left' }) +
      doll(128, 250, 82, { body: ink.warm, arms: 'right', skin: brown, hair: black }),
  },
};

/** 一列に並ぶ人たち（幅1440、足元は y=230） */
const line: [number, number, Look][] = [
  [70, 120, { body: ink.sky, skin: tan }],
  [150, 84, { body: ink.warm, arms: 'up' }],
  [250, 168, { body: ink.light, hair: grey, arms: 'right' }],
  [335, 98, { body: ink.lime, skin: brown, hair: black }],
  [430, 176, { body: ink.warm, skin: tan, hair: black }],
  [520, 76, { body: ink.light, arms: 'up', hair: '#6b4630' }],
  [610, 182, { body: ink.sky, hair: '#5a3d2c', arms: 'left' }],
  [700, 110, { body: ink.lime, arms: 'up', skin: tan }],
  [800, 190, { body: ink.light, hair: black, arms: 'right' }],
  [888, 92, { body: ink.warm, hair: brown }],
  [985, 180, { body: ink.lime, skin: brown, hair: black }],
  [1075, 104, { body: ink.sky, arms: 'up' }],
  [1170, 186, { body: ink.warm, hair: grey, arms: 'left' }],
  [1262, 82, { body: ink.light, skin: tan, arms: 'up', hair: black }],
  [1355, 170, { body: ink.sky, hair: '#5a3d2c' }],
];
export const crowd = line.map(([x, h, look], i) => doll(x, 230, h, { ...look, delay: i })).join('');
