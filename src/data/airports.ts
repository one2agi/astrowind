// 机场数据唯一来源：本站 7 家机场的全部展示数据。
// 对比区、详情页、索引页、搜索索引、RSS 都从这里派生；增删改一家机场只改这里。
// 数据值从现有文件原样搬运（详情页、AirportCompare、搜索索引），不编新数据、不改文案。
// 唯一例外：WgetCloud 详情页的返回索引卡文案原先没有“（全部 7 个机场）”，
// 其余 6 页都有；[slug].astro 统一按“全部 N 个机场”生成（见相关测试注释）。

export type AirportGroup = 'top' | 'premium' | 'balanced';

export interface AirportFact {
  label: string;
  value: string;
}

export interface RelatedAirport {
  slug: string;
  blurb: string;
}

export interface AirportSearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export interface Airport {
  slug: string;
  name: string;
  group: AirportGroup;
  groupLabel: string;
  /** 折合月价（数值，单位元/月）：月付原价、季付÷3、年付÷12；对比区默认按它升序 */
  monthlyValue: number;
  price: string;
  traffic: string;
  line: string;
  description: string;
  facts: AirportFact[];
  officialUrl: string;
  /** 仅年付/季付起步的机场才填：起付周期标签 */
  billing?: string;
  /** 仅年付/季付起步的机场才填：折合月价文案 */
  monthly?: string;
  /** 同类机场对比的 2 张卡：slug + 当页文案（各页文案原样搬运） */
  related: RelatedAirport[];
  /** Top 3 精选标记：pick 角标 + 核心优势文案 */
  top3?: { pick: string; advantage: string };
  searchDescription: string;
  searchKeywords: string;
  /** 索引页卡片描述 = line + cardSuffix（仅 MESL、SSRDOG、TAG 有月价后缀） */
  cardSuffix?: string;
}

export const GROUP_LABELS: Record<AirportGroup, string> = {
  top: '顶级',
  premium: '高端专线',
  balanced: '性价比均衡',
};

/** 按折合月价升序排列（与对比区现行顺序一致）。 */
export const AIRPORTS: Airport[] = [
  {
    slug: 'erwan',
    name: '尔湾云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 11.9,
    price: '¥11.90/月起',
    traffic: '50G',
    line: 'IPLC 专线 + 隧道中转，原生住宅 IP，超低门槛月付。',
    description: '性价比均衡：极低月付门槛与原生住宅 IP。IPLC 专线 + 隧道中转，原生住宅 IP。',
    facts: [
      { label: '起步资费', value: '¥11.90/月（50G）' },
      { label: '物理线路', value: 'IPLC 专线 + 隧道中转' },
      { label: '核心亮点', value: '原生住宅 IP，超低门槛月付' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://ewanwtt.net/auth/register?code=fq9y1j',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥155/年 50G/月，10Gbps 超大带宽。' },
      { slug: 'yangfan', blurb: '性价比均衡：¥15.99/月 100G，4K/8K 极清。' },
    ],
    top3: { pick: '低价入门首选', advantage: '原生住宅 IP，超低门槛月付。' },
    searchDescription: '¥11.90/月 50G，IPLC + 隧道中转',
    searchKeywords: '尔湾 11.9 50G IPLC',
  },
  {
    slug: 'mesl',
    name: 'MESL',
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 12.92,
    price: '¥155/年起',
    traffic: '50G/月',
    line: 'BGP + IPLC / IEPL 专线，10Gbps 超大带宽，170+ 原生及家宽 IP。',
    description: '高端专线：10Gbps 超大带宽与纯净家宽 IP 专家。BGP + IPLC / IEPL 专线，170+ 原生及家宽 IP。',
    facts: [
      { label: '起步资费', value: '¥155/年（50G/月）' },
      { label: '物理线路', value: 'BGP + IPLC / IEPL 专线' },
      { label: '核心亮点', value: '10Gbps 超大带宽，170+ 原生及家宽 IP' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://dash.makemesl.com/#/register?code=qNIhSDbI',
    billing: '仅年付起',
    monthly: '折合约 ¥12.9/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'ssrdog', blurb: '高端专线：¥67.5/季 150G/月，深港 IEPL。' },
    ],
    top3: { pick: '年付大带宽', advantage: '10Gbps 超大带宽，170+ 原生及家宽 IP。' },
    searchDescription: '¥155/年 50G/月，10Gbps',
    searchKeywords: 'MESL 155 50G IPLC IEPL',
    cardSuffix: '年付折合约 ¥12.9/月。',
  },
  {
    slug: 'jifeng',
    name: '疾风云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 15,
    price: '¥15/月起',
    traffic: '100G',
    line: 'BGP 中转 + IPLC 专线，全节点 1.0x 透明倍率，每日签到领流量。',
    description: '性价比均衡：全节点 1.0x 透明倍率与每日签到领量。BGP 中转 + IPLC 专线，全节点 1.0x 透明扣费。',
    facts: [
      { label: '起步资费', value: '¥15/月（100G）' },
      { label: '物理线路', value: 'BGP 中转 + IPLC 专线' },
      { label: '核心亮点', value: '全节点 1.0x 透明倍率，每日签到领流量' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://j134.net/?code=uL6I',
    related: [
      { slug: 'yangfan', blurb: '性价比均衡：¥15.99/月 100G，4K/8K 极清。' },
      { slug: 'ssrdog', blurb: '高端专线：¥67.5/季 150G/月，深港 IEPL。' },
    ],
    searchDescription: '¥15/月 100G，全节点 1.0x 透明倍率',
    searchKeywords: '疾风 15 100G IPLC',
  },
  {
    slug: 'yangfan',
    name: '扬帆云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 15.99,
    price: '¥15.99/月起',
    traffic: '100G',
    line: '公网中转 + IPLC 专线，4K/8K 极清播放。',
    description: '性价比均衡：4K/8K 高清流媒体播放首选。公网中转 + IPLC 专线，高码率极清优化。',
    facts: [
      { label: '起步资费', value: '¥15.99/月（100G）' },
      { label: '物理线路', value: '公网中转 + IPLC 专线' },
      { label: '核心亮点', value: '4K/8K 极清播放，高码率极清优化' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://yftg1.com/register?code=7yRKVWba',
    related: [
      { slug: 'erwan', blurb: '性价比均衡：¥11.90/月 50G，IPLC + 隧道中转。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥15/月 100G，全节点 1.0x 透明倍率。' },
    ],
    top3: { pick: '均衡主力', advantage: '4K/8K 极清播放，高码率极清优化。' },
    searchDescription: '¥15.99/月 100G，4K/8K 极清',
    searchKeywords: '扬帆 15.99 100G IPLC',
  },
  {
    slug: 'ssrdog',
    name: 'SSRDOG',
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 22.5,
    price: '¥67.5/季起',
    traffic: '150G/月',
    line: '深港 IEPL 专线，500Mbps，AnyTLS，阅后即焚订阅保护。',
    description: '高端专线：AnyTLS 新协议与 500Mbps 极速专线。深港 IEPL 专线，阅后即焚订阅保护。',
    facts: [
      { label: '起步资费', value: '¥67.5/季（150G/月）' },
      { label: '物理线路', value: '深港 IEPL 专线' },
      { label: '核心亮点', value: '500Mbps 带宽，AnyTLS 协议，阅后即焚订阅保护' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://st2.hosbb.com/#/register?code=gbLC6Z1R',
    billing: '仅季付起',
    monthly: '折合约 ¥22.5/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥15/月 100G，BGP 中转 + IPLC 专线。' },
    ],
    searchDescription: '¥67.5/季 150G/月，深港 IEPL',
    searchKeywords: 'SSRDOG 67.5 150G IEPL AnyTLS',
    cardSuffix: '季付折合约 ¥22.5/月。',
  },
  {
    slug: 'tag',
    name: 'TAG Internet',
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 61.67,
    price: '¥185/季起',
    traffic: '250G/月',
    line: '海南-香港 IEPL 专线，全球 100+ 国家冷门节点，原生住宅 IP。',
    description: '顶级：全球 100+ 国家冷门节点漫游王。海南-香港 IEPL 专线，稀缺本地家宽原生 IP。',
    facts: [
      { label: '起步资费', value: '¥185/季（250G/月）' },
      { label: '物理线路', value: '海南-香港 IEPL 专线' },
      { label: '核心亮点', value: '全球 100+ 国家冷门节点，原生住宅 IP' },
      { label: '场景分组', value: '顶级' },
    ],
    officialUrl: 'https://tagss.pro/#/auth/IU7uKdqf',
    billing: '仅季付起',
    monthly: '折合约 ¥61.7/月',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥155/年 50G/月，10Gbps。' },
      { slug: 'ssrdog', blurb: '高端专线：¥67.5/季 150G/月，深港 IEPL。' },
    ],
    searchDescription: '¥185/季 250G/月，海南-香港 IEPL',
    searchKeywords: 'TAG 185 250G IEPL',
    cardSuffix: '季付折合约 ¥61.7/月。',
  },
  {
    slug: 'wgetcloud',
    name: 'WgetCloud',
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 99,
    price: '¥99/月起',
    traffic: '230G',
    line: '华为云 BGP + IEPL 专线，企业级 SLA。解锁 Netflix / Disney+ / HBO Max / ChatGPT / Claude。',
    description: '顶级：商务办公与企业级 SLA 标杆。华为云 BGP + IEPL 专线，企业级 SLA 保障，单节点严格限额 400 人。',
    facts: [
      { label: '起步资费', value: '¥99/月（230G）' },
      { label: '物理线路', value: '华为云 BGP + IEPL 专线，自建骨干 BGP / IEPL 跨境' },
      { label: '核心亮点', value: '企业级 SLA 保障，单节点严格限额 400 人' },
      { label: '解锁能力', value: '全系深度解锁 Netflix、Disney+、HBO Max、ChatGPT、Claude' },
      { label: '适用人群', value: '外贸企业跨境协作、SLA 高可用保障、跨国高频视频会议与核心商务团队' },
    ],
    officialUrl: 'https://invite.wgetcloud.ltd/auth/register?code=3JoxCs',
    related: [
      { slug: 'jifeng', blurb: '性价比均衡：¥15/月 100G，BGP 中转 + IPLC 专线。' },
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
    ],
    searchDescription: '¥99/月 230G，华为云 BGP + IEPL 专线',
    searchKeywords: 'WgetCloud 99 230G BGP IEPL Netflix',
  },
];

/** Top 3 精选的展示顺序（与现行 AirportCompare 的 TOP3 顺序一致）。 */
export const TOP3_ORDER = ['erwan', 'yangfan', 'mesl'] as const;

/**
 * 搜索索引里机场条目的现行顺序（按原 search-index.ts 的条目顺序原样保留，
 * 不按折合月价重排，避免搜索结果顺序无故变化）。
 */
export const AIRPORT_SEARCH_ORDER = ['wgetcloud', 'mesl', 'tag', 'ssrdog', 'erwan', 'yangfan', 'jifeng'] as const;

export function getAirportBySlug(slug: string): Airport | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getAirportsSortedByMonthlyValue(): Airport[] {
  return [...AIRPORTS].sort((a, b) => a.monthlyValue - b.monthlyValue);
}

export function getGroupCounts(): Record<AirportGroup, number> {
  const counts: Record<AirportGroup, number> = { top: 0, premium: 0, balanced: 0 };
  for (const a of AIRPORTS) counts[a.group] += 1;
  return counts;
}

export function getTop3(): { airport: Airport; pick: string; advantage: string }[] {
  return TOP3_ORDER.map((slug) => {
    const airport = getAirportBySlug(slug)!;
    return { airport, pick: airport.top3!.pick, advantage: airport.top3!.advantage };
  });
}

export function getRelatedAirports(airport: Airport): { airport: Airport; blurb: string }[] {
  return airport.related.map((r) => ({ airport: getAirportBySlug(r.slug)!, blurb: r.blurb }));
}

export function getAirportSearchEntry(airport: Airport): AirportSearchEntry {
  // 中文名直接拼（尔湾云机场测评），拉丁名中间留空格（WgetCloud 机场测评）——与现行搜索索引一致。
  const title = /[㐀-鿿]/.test(airport.name) ? `${airport.name}机场测评` : `${airport.name} 机场测评`;
  return {
    title,
    description: airport.searchDescription,
    href: `/reviews/airport/${airport.slug}/`,
    keywords: airport.searchKeywords,
  };
}

/** 索引页卡片描述 = 对比区线路文案 + 月价后缀（仅 MESL、SSRDOG 有后缀）。 */
export function getAirportCardDescription(airport: Airport): string {
  return airport.line + (airport.cardSuffix ?? '');
}
