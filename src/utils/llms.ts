// llms.txt / llms-full.txt 的生成器：内容全部从站内已有数据源派生——
// 机场取 src/data/airports.ts，问答取 src/data/faq.ts，页面取 src/data/search-index.ts。
// 不编机场、不编数据、不编评分；链接一律用构建时站址（PUBLIC_SITE_URL）拼绝对地址，
// 邀请链接只出现在详情页里，llms 文件只链详情页，不泄露邀请码。
import { METADATA } from 'astrowind:config';

import { getAirportsSortedByMonthlyValue } from '~/data/airports';
import { FAQ_GROUPS } from '~/data/faq';
import { SEARCH_INDEX } from '~/data/search-index';

const stripHtml = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const cleanBase = (siteBase: string): string => siteBase.replace(/\/+$/, '');

/** llms.txt 重点页面：只链搜索索引里已有的内容页，描述用索引原文。 */
const KEY_PAGE_HREFS = [
  '/',
  '/airport/',
  '/reviews/',
  '/reviews/airport/',
  '/reviews/airport-method/',
  '/tutorials/',
  '/clients/',
  '/ip-check/',
  '/faq/',
  '/search/',
] as const;

export function buildLlmsTxt(siteBase: string): string {
  const base = cleanBase(siteBase);
  const airports = getAirportsSortedByMonthlyValue();
  const lines: string[] = [];

  lines.push('# jichang.world', '');
  lines.push(`> ${METADATA?.description || ''}`, '');
  lines.push(`## 机场推荐（${airports.length} 家，按折合月价升序）`, '');
  for (const a of airports) {
    lines.push(
      `- [${a.name}](${base}/reviews/airport/${a.slug}/): ${a.groupLabel}，${a.price}，${a.traffic}。${a.line}`
    );
  }
  lines.push('', '## 重要页面', '');
  for (const href of KEY_PAGE_HREFS) {
    const entry = SEARCH_INDEX.find((e) => e.href === href);
    if (!entry) continue;
    lines.push(`- [${entry.title}](${base}${entry.href}): ${entry.description}`);
  }
  lines.push(
    '',
    '## 说明',
    '',
    '- 价格与流量：尔湾云、疾风云、MESL 为官网登录核实；TAG、WgetCloud、扬帆云、SSRDOG 为第三方资料整理，未经官网逐家核实。退款与试用政策各家不同，下单前请在官网确认。',
    `- 完整版见 [llms-full.txt](${base}/llms-full.txt)。`,
    ''
  );
  return lines.join('\n');
}

export function buildLlmsFullTxt(siteBase: string): string {
  const base = cleanBase(siteBase);
  const airports = getAirportsSortedByMonthlyValue();
  const lines: string[] = [buildLlmsTxt(base).trimEnd(), '', '## 各机场详情', ''];

  for (const a of airports) {
    lines.push(`### ${a.name}`, '');
    for (const f of a.facts) {
      lines.push(`- ${f.label}：${f.value}`);
    }
    lines.push(`- 详情页：${base}/reviews/airport/${a.slug}/`, '');
  }

  lines.push('## 常见问题（全文）', '');
  for (const group of FAQ_GROUPS) {
    for (const item of group.items) {
      lines.push(`### ${item.title}`, '', stripHtml(item.description), '');
    }
  }

  lines.push('## 全站页面', '');
  for (const entry of SEARCH_INDEX) {
    lines.push(`- [${entry.title}](${base}${entry.href}): ${entry.description}`);
  }
  lines.push('');
  return lines.join('\n');
}
