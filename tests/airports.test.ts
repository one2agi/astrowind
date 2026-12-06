// 机场数据集中化：src/data/airports.ts 的契约测试。
// 期望值全部是手写的当前站点的真实文案（从详情页、对比区、搜索索引逐字抄来），
// 不是由被测代码算出来的——迁移时改错任何一个值，这些测试就应当变红。
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  AIRPORTS,
  AIRPORT_SEARCH_ORDER,
  GROUP_LABELS,
  getAirportBySlug,
  getAirportCardDescription,
  getAirportSearchEntry,
  getAirportsSortedByMonthlyValue,
  getGroupCounts,
  getRelatedAirports,
  getTop3,
} from '../src/data/airports.ts';

test('contains exactly 7 airports', () => {
  assert.equal(AIRPORTS.length, 7);
});

test('slugs are unique and match the expected set', () => {
  const slugs = AIRPORTS.map((a) => a.slug).sort();
  assert.deepEqual(slugs, ['erwan', 'jifeng', 'mesl', 'ssrdog', 'tag', 'wgetcloud', 'yangfan']);
});

test('group counts are top 2, premium 2, balanced 3', () => {
  assert.deepEqual(getGroupCounts(), { top: 2, premium: 2, balanced: 3 });
});

test('every airport groupLabel matches its group', () => {
  assert.deepEqual(GROUP_LABELS, { top: '顶级', premium: '高端专线', balanced: '性价比均衡' });
  for (const a of AIRPORTS) {
    assert.equal(a.groupLabel, GROUP_LABELS[a.group]);
  }
});

test('sorted by monthlyValue ascending, slugs and values match the live order', () => {
  const sorted = getAirportsSortedByMonthlyValue();
  assert.deepEqual(
    sorted.map((a) => a.slug),
    ['erwan', 'mesl', 'jifeng', 'yangfan', 'ssrdog', 'tag', 'wgetcloud']
  );
  assert.deepEqual(
    sorted.map((a) => a.monthlyValue),
    [11.9, 12.92, 15, 15.99, 22.5, 61.67, 99]
  );
});

test('every airport has an https invite link', () => {
  for (const a of AIRPORTS) {
    assert.ok(a.officialUrl.startsWith('https://'), `${a.slug} officialUrl must be https`);
  }
  assert.equal(getAirportBySlug('erwan')?.officialUrl, 'https://ewanwtt.net/auth/register?code=fq9y1j');
  assert.equal(getAirportBySlug('wgetcloud')?.officialUrl, 'https://invite.wgetcloud.ltd/auth/register?code=3JoxCs');
});

test('facts include 起步资费 for every airport; 场景分组 matches groupLabel except WgetCloud', () => {
  for (const a of AIRPORTS) {
    const labels = a.facts.map((f) => f.label);
    assert.ok(labels.includes('起步资费'), `${a.slug} must have a 起步资费 fact`);
    if (a.slug === 'wgetcloud') {
      assert.equal(a.facts.length, 5);
      assert.ok(labels.includes('解锁能力'));
      assert.ok(labels.includes('适用人群'));
      assert.ok(!labels.includes('场景分组'));
    } else {
      assert.equal(a.facts.length, 4);
      assert.equal(a.facts.find((f) => f.label === '场景分组')?.value, a.groupLabel);
    }
  }
});

test('price and traffic copy matches the live site', () => {
  const want: Record<string, [string, string]> = {
    erwan: ['¥11.90/月起', '50G'],
    mesl: ['¥155/年起', '50G/月'],
    jifeng: ['¥15/月起', '100G'],
    yangfan: ['¥15.99/月起', '100G'],
    ssrdog: ['¥67.5/季起', '150G/月'],
    tag: ['¥185/季起', '250G/月'],
    wgetcloud: ['¥99/月起', '230G'],
  };
  for (const a of AIRPORTS) {
    assert.deepEqual([a.price, a.traffic], want[a.slug]);
  }
});

test('billing and monthly labels match the live site', () => {
  assert.deepEqual(
    [getAirportBySlug('mesl')?.billing, getAirportBySlug('mesl')?.monthly],
    ['仅年付起', '折合约 ¥12.9/月']
  );
  assert.deepEqual(
    [getAirportBySlug('ssrdog')?.billing, getAirportBySlug('ssrdog')?.monthly],
    ['仅季付起', '折合约 ¥22.5/月']
  );
  assert.deepEqual(
    [getAirportBySlug('tag')?.billing, getAirportBySlug('tag')?.monthly],
    ['仅季付起', '折合约 ¥61.7/月']
  );
  for (const slug of ['erwan', 'jifeng', 'yangfan', 'wgetcloud']) {
    assert.equal(getAirportBySlug(slug)?.billing, undefined);
    assert.equal(getAirportBySlug(slug)?.monthly, undefined);
  }
});

test('related sets match the current site, resolve to real airports, exclude self', () => {
  const want: Record<string, string[]> = {
    erwan: ['mesl', 'yangfan'],
    jifeng: ['yangfan', 'ssrdog'],
    mesl: ['tag', 'ssrdog'],
    ssrdog: ['tag', 'jifeng'],
    tag: ['mesl', 'ssrdog'],
    wgetcloud: ['jifeng', 'tag'],
    yangfan: ['erwan', 'jifeng'],
  };
  for (const a of AIRPORTS) {
    const related = getRelatedAirports(a);
    assert.equal(related.length, 2, `${a.slug} must have exactly 2 related airports`);
    assert.deepEqual(
      related.map((r) => r.airport.slug),
      want[a.slug]
    );
    for (const r of related) {
      assert.notEqual(r.airport.slug, a.slug);
      assert.ok(r.blurb.length > 0);
    }
  }
});

test('related blurbs match the current copy', () => {
  const erwanMesl = getRelatedAirports(getAirportBySlug('erwan')!).find((r) => r.airport.slug === 'mesl');
  assert.equal(erwanMesl?.blurb, '高端专线：¥155/年 50G/月，10Gbps 超大带宽。');
  const wgetcloudTag = getRelatedAirports(getAirportBySlug('wgetcloud')!).find((r) => r.airport.slug === 'tag');
  assert.equal(wgetcloudTag?.blurb, '顶级：¥185/季 250G/月，海南-香港 IEPL。');
  const tagMesl = getRelatedAirports(getAirportBySlug('tag')!).find((r) => r.airport.slug === 'mesl');
  assert.equal(tagMesl?.blurb, '高端专线：¥155/年 50G/月，10Gbps。');
  const yangfanErwan = getRelatedAirports(getAirportBySlug('yangfan')!).find((r) => r.airport.slug === 'erwan');
  assert.equal(yangfanErwan?.blurb, '性价比均衡：¥11.90/月 50G，IPLC + 隧道中转。');
});

test('top3 is erwan, yangfan, mesl in order with the live pick labels', () => {
  const top3 = getTop3();
  assert.deepEqual(
    top3.map((t) => t.airport.slug),
    ['erwan', 'yangfan', 'mesl']
  );
  assert.deepEqual(
    top3.map((t) => t.pick),
    ['低价入门首选', '均衡主力', '年付大带宽']
  );
  assert.deepEqual(
    top3.map((t) => t.advantage),
    ['原生住宅 IP，超低门槛月付。', '4K/8K 极清播放，高码率极清优化。', '10Gbps 超大带宽，170+ 原生及家宽 IP。']
  );
});

test('search entries derive titles, descriptions, hrefs and keywords', () => {
  assert.deepEqual(AIRPORT_SEARCH_ORDER, ['wgetcloud', 'mesl', 'tag', 'ssrdog', 'erwan', 'yangfan', 'jifeng']);
  const want: Record<string, { title: string; description: string; href: string; keywords: string }> = {
    wgetcloud: {
      title: 'WgetCloud 机场测评',
      description: '¥99/月 230G，华为云 BGP + IEPL 专线',
      href: '/reviews/airport/wgetcloud/',
      keywords: 'WgetCloud 99 230G BGP IEPL Netflix',
    },
    mesl: {
      title: 'MESL 机场测评',
      description: '¥155/年 50G/月，10Gbps',
      href: '/reviews/airport/mesl/',
      keywords: 'MESL 155 50G IPLC IEPL',
    },
    tag: {
      title: 'TAG Internet 机场测评',
      description: '¥185/季 250G/月，海南-香港 IEPL',
      href: '/reviews/airport/tag/',
      keywords: 'TAG 185 250G IEPL',
    },
    ssrdog: {
      title: 'SSRDOG 机场测评',
      description: '¥67.5/季 150G/月，深港 IEPL',
      href: '/reviews/airport/ssrdog/',
      keywords: 'SSRDOG 67.5 150G IEPL AnyTLS',
    },
    erwan: {
      title: '尔湾云机场测评',
      description: '¥11.90/月 50G，IPLC + 隧道中转',
      href: '/reviews/airport/erwan/',
      keywords: '尔湾 11.9 50G IPLC',
    },
    yangfan: {
      title: '扬帆云机场测评',
      description: '¥15.99/月 100G，4K/8K 极清',
      href: '/reviews/airport/yangfan/',
      keywords: '扬帆 15.99 100G IPLC',
    },
    jifeng: {
      title: '疾风云机场测评',
      description: '¥15/月 100G，全节点 1.0x 透明倍率',
      href: '/reviews/airport/jifeng/',
      keywords: '疾风 15 100G IPLC',
    },
  };
  for (const slug of AIRPORT_SEARCH_ORDER) {
    const airport = getAirportBySlug(slug)!;
    assert.deepEqual(getAirportSearchEntry(airport), want[slug]);
  }
});

test('index card descriptions derive from line plus suffix', () => {
  const want: Record<string, string> = {
    erwan: 'IPLC 专线 + 隧道中转，原生住宅 IP，超低门槛月付。',
    mesl: 'BGP + IPLC / IEPL 专线，10Gbps 超大带宽，170+ 原生及家宽 IP。年付折合约 ¥12.9/月。',
    jifeng: 'BGP 中转 + IPLC 专线，全节点 1.0x 透明倍率，每日签到领流量。',
    yangfan: '公网中转 + IPLC 专线，4K/8K 极清播放。',
    ssrdog: '深港 IEPL 专线，500Mbps，AnyTLS，阅后即焚订阅保护。季付折合约 ¥22.5/月。',
    tag: '海南-香港 IEPL 专线，全球 100+ 国家冷门节点，原生住宅 IP。季付折合约 ¥61.7/月。',
    wgetcloud: '华为云 BGP + IEPL 专线，企业级 SLA。解锁 Netflix / Disney+ / HBO Max / ChatGPT / Claude。',
  };
  for (const a of AIRPORTS) {
    assert.equal(getAirportCardDescription(a), want[a.slug]);
  }
});

test('getAirportBySlug returns undefined for unknown slugs', () => {
  assert.equal(getAirportBySlug('nexitally'), undefined);
  assert.equal(getAirportBySlug(''), undefined);
});
